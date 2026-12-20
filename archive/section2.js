// Archive Studio · 편집 설정
const SETTINGS = {
  "rim": 187,
  "depth": 164,
  "spokes": 147,
  "n0": 58,
  "n1": 17,
  "rpm": 1.5,
  "sync": true,
  "other": -8,
  "hover": 12,
  "down": 0.8,
  "up": 1.2,
  "x": 14,
  "y": 76,
  "scale": 139,
  "angle": -34,
  "gap": 0,
  "size": 100,
  "mx": 12,
  "my": 23,
  "mscale": 135,
  "mangle": 47,
  "tx": 94.6,
  "ty": 49.1,
  "mtx": 13.4,
  "mty": 81.8,
  "text": "Archive",
  "subtitle": "Explore. Experience. Experiment.",
  "subfs": 12,
  "msubfs": 8.5,
  "subweight": 150,
  "subgap": 6,
  "subink": "#0c1835",
  "url": "https://seungjinjung.com/archive/",
  "font": "Pretendard",
  "weight": 600,
  "fs": 18,
  "mfs": 13,
  "space": 0.125,
  "ink": "#2d3852",
  "bg": "#dce3ef",
  "end": "#8bc6a1",
  "tilt": 242,
  "light": 1.7,
  "quality": "자동",
  "ease": "부드럽게",
  "area": "기어만",
  "zoom": 1,
  "camX": 0,
  "camY": 0,
  "shadow": 0.26,
  "color0": "#17264a",
  "metal0": 1,
  "rough0": 0.58,
  "glass0": 0.19,
  "opacity0": 0.94,
  "coat0": 0.97,
  "iri0": 0.11,
  "ior0": 1.27,
  "thick0": 0.55,
  "env0": 1.3,
  "phase0": 0,
  "rx0": 0,
  "ry0": 0,
  "dx0": 0,
  "dy0": 0,
  "dz0": 0,
  "color1": "#b73462",
  "metal1": 0.04,
  "rough1": 0,
  "glass1": 0.13,
  "opacity1": 0.92,
  "coat1": 0.98,
  "iri1": 0,
  "ior1": 1.49,
  "thick1": 0.55,
  "env1": 1.3,
  "phase1": 0,
  "rx1": 0,
  "ry1": 0,
  "dx1": -0.9,
  "dy1": -13,
  "dz1": 0,
  "chrome": 91,
  "metalTitle": false,
  "display": true,
  "film": true,
  "grain": 7,
  "layout": "오른쪽 세 줄",
  "tint": 99,
  "power": 26,
  "bluePower": 84,
  "flare": "#809fff",
  "sky": "#e6c7ce",
  "blue": "#171a44",
  "shade": "#080d31",
  "mist": "#8fdb9e",
  "indent": 0.3,
  "tracking": 0.014,
  "leading": 1.3,
  "mtext": "Archive",
  "msubtitle": "Explore. Experience. Experiment.",
  "mlayout": "왼쪽 세 줄",
  "mfont": "Pretendard",
  "mweight": 350,
  "mspace": 0.11,
  "mink": "#0e1b3a",
  "msubweight": 150,
  "mtracking": -0.02,
  "msubink": "#0c1835",
  "mindent": 0,
  "mleading": 1.32,
  "msubgap": 6,
  "mmetalTitle": false,
  "mdx0": 0,
  "mdy0": 0,
  "mdx1": 13.3,
  "mdy1": -2.8,
  "mgap": 0,
  "msize": 100,
  "mzoom": 1,
  "mcamX": 0,
  "mcamY": 0,
  "typeUnit": "px"
};
/*The MIT License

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
var ArchiveThree=(()=>{var wa=Object.defineProperty;var md=Object.getOwnPropertyDescriptor;var gd=Object.getOwnPropertyNames;var _d=Object.prototype.hasOwnProperty;var xd=(s,e)=>{for(var t in e)wa(s,t,{get:e[t],enumerable:!0})},yd=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of gd(e))!_d.call(s,i)&&i!==t&&wa(s,i,{get:()=>e[i],enumerable:!(n=md(e,i))||n.enumerable});return s};var vd=s=>yd(wa({},"__esModule",{value:!0}),s);var Ix={};xd(Ix,{ACESFilmicToneMapping:()=>Uo,Box3:()=>Ut,CanvasTexture:()=>Zs,Color:()=>Ie,CylinderGeometry:()=>er,DirectionalLight:()=>Mi,EquirectangularReflectionMapping:()=>hs,ExtrudeGeometry:()=>sr,FrontSide:()=>Gt,GLTFLoader:()=>ba,Group:()=>Ht,HemisphereLight:()=>hr,Mesh:()=>_t,MeshBasicMaterial:()=>Wt,MeshPhysicalMaterial:()=>Ct,OrthographicCamera:()=>Fn,Path:()=>_i,Raycaster:()=>mr,SRGBColorSpace:()=>ut,Scene:()=>ks,Shape:()=>cs,TorusGeometry:()=>or,Vector2:()=>oe,Vector3:()=>C,WebGLRenderer:()=>Ma});var Lh=0,xc=1,Dh=2;var yc=1,Uh=2,vn=3,Gt=0,Nt=1,Qt=2,Bn=0,hi=1,vc=2,Mc=3,Sc=4,Nh=5,Kn=100,Fh=101,Oh=102,Bh=103,zh=104,kh=200,Vh=201,Hh=202,Gh=203,to=204,no=205,Wh=206,Xh=207,qh=208,Yh=209,Zh=210,Kh=211,Jh=212,$h=213,jh=214,wo=0,Ro=1,Co=2,ui=3,Io=4,Po=5,Lo=6,Do=7,bc=0,Qh=1,eu=2,zn=0,tu=1,nu=2,iu=3,Uo=4,su=5,ru=6,ou=7,nc="attached",au="detached",Ac=300,Si=301,bi=302,hs=303,No=304,gr=306,Jn=1e3,fn=1001,Ki=1002,bt=1003,Fo=1004;var Ai=1005;var Dt=1006,us=1007;var un=1008;var Mn=1009,Tc=1010,Ec=1011,ds=1012,Oo=1013,Qn=1014,en=1015,fs=1016,Bo=1017,zo=1018,Ti=1020,wc=35902,Rc=1021,Cc=1022,Yt=1023,Ic=1024,Pc=1025,li=1026,di=1027,ko=1028,Vo=1029,Lc=1030,Ho=1031;var Go=1033,_r=33776,xr=33777,yr=33778,vr=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,Zo=36196,Ko=37492,Jo=37496,$o=37808,jo=37809,Qo=37810,ea=37811,ta=37812,na=37813,ia=37814,sa=37815,ra=37816,oa=37817,aa=37818,ca=37819,la=37820,ha=37821,Mr=36492,ua=36494,da=36495,Dc=36283,fa=36284,pa=36285,ma=36286;var fi=2300,pi=2301,eo=2302,ic=2400,sc=2401,rc=2402,cu=2500;var Uc=0,Sr=1,ps=2,lu=3200,hu=3201;var Nc=0,uu=1,kn="",ut="srgb",At="srgb-linear",Ds="linear",it="srgb";var ci=7680;var oc=519,du=512,fu=513,pu=514,Fc=515,mu=516,gu=517,_u=518,xu=519,io=35044;var Oc="300 es",pn=2e3,Us=2001;var Ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wl=1234567,Cs=Math.PI/180,mi=180/Math.PI;function $t(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[s&255]+Et[s>>8&255]+Et[s>>16&255]+Et[s>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function He(s,e,t){return Math.max(e,Math.min(t,s))}function Bc(s,e){return(s%e+e)%e}function Md(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Sd(s,e,t){return s!==e?(t-s)/(e-s):0}function Is(s,e,t){return(1-t)*s+t*e}function bd(s,e,t,n){return Is(s,e,1-Math.exp(-t*n))}function Ad(s,e=1){return e-Math.abs(Bc(s,e*2)-e)}function Td(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ed(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function wd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Rd(s,e){return s+Math.random()*(e-s)}function Cd(s){return s*(.5-Math.random())}function Id(s){s!==void 0&&(Wl=s);let e=Wl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pd(s){return s*Cs}function Ld(s){return s*mi}function Dd(s){return(s&s-1)===0&&s!==0}function Ud(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Fd(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var zc={DEG2RAD:Cs,RAD2DEG:mi,generateUUID:$t,clamp:He,euclideanModulo:Bc,mapLinear:Md,inverseLerp:Sd,lerp:Is,damp:bd,pingpong:Ad,smoothstep:Td,smootherstep:Ed,randInt:wd,randFloat:Rd,randFloatSpread:Cd,seededRandom:Id,degToRad:Pd,radToDeg:Ld,isPowerOfTwo:Dd,ceilPowerOfTwo:Ud,floorPowerOfTwo:Nd,setQuaternionFromProperEuler:Fd,normalize:nt,denormalize:cn},oe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],E=i[1],b=i[4],y=i[7],P=i[2],w=i[5],R=i[8];return r[0]=o*_+a*E+c*P,r[3]=o*m+a*b+c*w,r[6]=o*p+a*y+c*R,r[1]=l*_+h*E+u*P,r[4]=l*m+h*b+u*w,r[7]=l*p+h*y+u*R,r[2]=d*_+f*E+g*P,r[5]=d*m+f*b+g*w,r[8]=d*p+f*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new Be;function kc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ji(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yu(){let s=Ji("canvas");return s.style.display="block",s}var Xl={};function ei(s){s in Xl||(Xl[s]=!0,console.warn(s))}function vu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Mu(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Su(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ql=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yl=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){let s={enabled:!0,workingColorSpace:At,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?Ds:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[At]:{primaries:e,whitePoint:n,transfer:Ds,toXYZ:ql,fromXYZ:Yl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:e,whitePoint:n,transfer:it,toXYZ:ql,fromXYZ:Yl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),s}var Xe=Od();function Pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Di,so=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Di===void 0&&(Di=Ji("canvas")),Di.width=e.width,Di.height=e.height;let n=Di.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Di}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ji("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bd=0,$i=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=$t(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ca(i[o].image)):r.push(Ca(i[o]))}else r=Ca(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ca(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?so.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zd=0,gt=class s extends Ln{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fn,i=fn,r=Dt,o=un,a=Yt,c=Mn,l=s.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=$t(),this.name="",this.source=new $i(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jn:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Ki:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jn:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Ki:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gt.DEFAULT_IMAGE=null;gt.DEFAULT_MAPPING=Ac;gt.DEFAULT_ANISOTROPY=1;var Je=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(f+1)/2,P=(p+1)/2,w=(h+d)/4,R=(u+_)/4,L=(g+m)/4;return b>y&&b>P?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=w/n,r=R/n):y>P?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=L/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=R/r,i=L/r),this.set(n,i,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends Ln{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new $i(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ns=class extends gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bt,this.minFilter=bt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bt,this.minFilter=bt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,E=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let P=Math.sqrt(b),w=Math.atan2(P,p*E);m=Math.sin(m*w)/P,a=Math.sin(a*w)/P}let y=a*E;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ia.copy(this).projectOnVector(e),this.sub(Ia)}reflect(e){return this.sub(Ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ia=new C,Zl=new jt,Ut=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ms),Rr.subVectors(this.max,Ms),Ui.subVectors(e.a,Ms),Ni.subVectors(e.b,Ms),Fi.subVectors(e.c,Ms),Hn.subVectors(Ni,Ui),Gn.subVectors(Fi,Ni),si.subVectors(Ui,Fi);let t=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-si.z,si.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,si.z,0,-si.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-si.y,si.x,0];return!Pa(t,Ui,Ni,Fi,Rr)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,Ui,Ni,Fi,Rr))?!1:(Cr.crossVectors(Hn,Gn),t=[Cr.x,Cr.y,Cr.z],Pa(t,Ui,Ni,Fi,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},An=[new C,new C,new C,new C,new C,new C,new C,new C],rn=new C,wr=new Ut,Ui=new C,Ni=new C,Fi=new C,Hn=new C,Gn=new C,si=new C,Ms=new C,Rr=new C,Cr=new C,ri=new C;function Pa(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ri.fromArray(s,r);let a=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),c=e.dot(ri),l=t.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var kd=new Ut,Ss=new C,La=new C,Ot=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ss,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(La.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(La)),this.expandByPoint(Ss.copy(e.center).sub(La))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new C,Da=new C,Ir=new C,Wn=new C,Ua=new C,Pr=new C,Na=new C,$n=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Da.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Da);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ir),a=Wn.dot(this.direction),c=-Wn.dot(Ir),l=Wn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Da).addScaledVector(Ir,d),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,i,r){Ua.subVectors(t,e),Pr.subVectors(n,e),Na.crossVectors(Ua,Pr);let o=this.direction.dot(Na),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,e);let c=a*this.direction.dot(Pr.crossVectors(Wn,Pr));if(c<0)return null;let l=a*this.direction.dot(Ua.cross(Wn));if(l<0||c+l>o)return null;let h=-a*Wn.dot(Na);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,g,_,m)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),o=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vd,e,Hd)}lookAt(e,t,n){let i=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Xn.crossVectors(n,kt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Xn.crossVectors(n,kt)),Xn.normalize(),Lr.crossVectors(kt,Xn),i[0]=Xn.x,i[4]=Lr.x,i[8]=kt.x,i[1]=Xn.y,i[5]=Lr.y,i[9]=kt.y,i[2]=Xn.z,i[6]=Lr.z,i[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],E=n[3],b=n[7],y=n[11],P=n[15],w=i[0],R=i[4],L=i[8],S=i[12],v=i[1],I=i[5],H=i[9],O=i[13],k=i[2],Z=i[6],V=i[10],ne=i[14],G=i[3],ae=i[7],me=i[11],Se=i[15];return r[0]=o*w+a*v+c*k+l*G,r[4]=o*R+a*I+c*Z+l*ae,r[8]=o*L+a*H+c*V+l*me,r[12]=o*S+a*O+c*ne+l*Se,r[1]=h*w+u*v+d*k+f*G,r[5]=h*R+u*I+d*Z+f*ae,r[9]=h*L+u*H+d*V+f*me,r[13]=h*S+u*O+d*ne+f*Se,r[2]=g*w+_*v+m*k+p*G,r[6]=g*R+_*I+m*Z+p*ae,r[10]=g*L+_*H+m*V+p*me,r[14]=g*S+_*O+m*ne+p*Se,r[3]=E*w+b*v+y*k+P*G,r[7]=E*R+b*I+y*Z+P*ae,r[11]=E*L+b*H+y*V+P*me,r[15]=E*S+b*O+y*ne+P*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],E=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,b=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,P=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,w=t*E+n*b+i*y+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=E*R,e[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*R,e[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*p+n*c*p)*R,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*R,e[4]=b*R,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*R,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*R,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*R,e[8]=y*R,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*R,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*R,e[12]=P*R,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*R,e[14]=(g*a*i-o*_*i-g*n*c+t*_*c+o*n*m-t*a*m)*R,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,E=c*l,b=c*h,y=c*u,P=n.x,w=n.y,R=n.z;return i[0]=(1-(_+p))*P,i[1]=(f+y)*P,i[2]=(g-b)*P,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(d+p))*w,i[6]=(m+E)*w,i[7]=0,i[8]=(g+b)*R,i[9]=(m-E)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Oi.set(i[0],i[1],i[2]).length(),o=Oi.set(i[4],i[5],i[6]).length(),a=Oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],on.copy(this);let l=1/r,h=1/o,u=1/a;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=pn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===pn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Us)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=pn){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h,g,_;if(a===pn)g=(o+r)*u,_=-2*u;else if(a===Us)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Oi=new C,on=new Fe,Vd=new C(0,0,0),Hd=new C(1,1,1),Xn=new C,Lr=new C,kt=new C,Kl=new Fe,Jl=new jt,ln=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var ji=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gd=0,$l=new C,Bi=new jt,En=new Fe,Dr=new C,bs=new C,Wd=new C,Xd=new jt,jl=new C(1,0,0),Ql=new C(0,1,0),eh=new C(0,0,1),th={type:"added"},qd={type:"removed"},zi={type:"childadded",child:null},Fa={type:"childremoved",child:null},at=class s extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=$t(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new ln,n=new jt,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Be}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(jl,e)}rotateY(e){return this.rotateOnAxis(Ql,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return $l.copy(e).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jl,e)}translateY(e){return this.translateOnAxis(Ql,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(bs,Dr,this.up):En.lookAt(Dr,bs,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),Bi.setFromRotationMatrix(En),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};at.DEFAULT_UP=new C(0,1,0);at.DEFAULT_MATRIX_AUTO_UPDATE=!0;at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new C,wn=new C,Oa=new C,Rn=new C,ki=new C,Vi=new C,nh=new C,Ba=new C,za=new C,ka=new C,Va=new Je,Ha=new Je,Ga=new Je,Zn=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),an.subVectors(e,t),i.cross(an);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){an.subVectors(i,t),wn.subVectors(n,t),Oa.subVectors(e,t);let o=an.dot(an),a=an.dot(wn),c=an.dot(Oa),l=wn.dot(wn),h=wn.dot(Oa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rn.x),c.addScaledVector(o,Rn.y),c.addScaledVector(a,Rn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Va.setScalar(0),Ha.setScalar(0),Ga.setScalar(0),Va.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,n),Ga.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Va,r.x),o.addScaledVector(Ha,r.y),o.addScaledVector(Ga,r.z),o}static isFrontFacing(e,t,n,i){return an.subVectors(n,t),wn.subVectors(e,t),an.cross(wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),an.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ki.subVectors(i,n),Vi.subVectors(r,n),Ba.subVectors(e,n);let c=ki.dot(Ba),l=Vi.dot(Ba);if(c<=0&&l<=0)return t.copy(n);za.subVectors(e,i);let h=ki.dot(za),u=Vi.dot(za);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ki,o);ka.subVectors(e,r);let f=ki.dot(ka),g=Vi.dot(ka);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Vi,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return nh.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(nh,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(ki,o).addScaledVector(Vi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function Wa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=Bc(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wa(o,r,e+1/3),this.g=Wa(o,r,e),this.b=Wa(o,r,e-1/3)}return Xe.toWorkingColorSpace(this,i),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Xe.fromWorkingColorSpace(wt.copy(this),e),Math.round(He(wt.r*255,0,255))*65536+Math.round(He(wt.g*255,0,255))*256+Math.round(He(wt.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(wt.copy(this),t);let n=wt.r,i=wt.g,r=wt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=ut){Xe.fromWorkingColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,i=wt.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(Ur);let n=Is(qn.h,Ur.h,t),i=Is(qn.s,Ur.s,t),r=Is(qn.l,Ur.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Ie;Ie.NAMES=bu;var Yd=0,Bt=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=$t(),this.name="",this.type="Material",this.blending=hi,this.side=Gt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=no,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==Gt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==to&&(n.blendSrc=this.blendSrc),this.blendDst!==no&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Wt=class extends Bt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new C,Nr=new oe,Zd=0,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=io,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==io&&(e.usage=this.usage),e}};var Fs=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Os=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kd=0,Jt=new Fe,Xa=new at,Hi=new C,Vt=new Ut,As=new Ut,vt=new C,Rt=class s extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=$t(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kc(e)?Os:Fs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Vt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(vt.addVectors(Vt.min,As.min),Vt.expandByPoint(vt),vt.addVectors(Vt.max,As.max),Vt.expandByPoint(vt)):(Vt.expandByPoint(As.min),Vt.expandByPoint(As.max))}Vt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)vt.fromBufferAttribute(a,l),c&&(Hi.fromBufferAttribute(e,l),vt.add(Hi)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new C,c[L]=new C;let l=new C,h=new C,u=new C,d=new oe,f=new oe,g=new oe,_=new C,m=new C;function p(L,S,v){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[L].add(_),a[S].add(_),a[v].add(_),c[L].add(m),c[S].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,S=E.length;L<S;++L){let v=E[L],I=v.start,H=v.count;for(let O=I,k=I+H;O<k;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new C,y=new C,P=new C,w=new C;function R(L){P.fromBufferAttribute(i,L),w.copy(P);let S=a[L];b.copy(S),b.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(w,S);let I=y.dot(c[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,I)}for(let L=0,S=E.length;L<S;++L){let v=E[L],I=v.start,H=v.count;for(let O=I,k=I+H;O<k;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new mt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new Fe,oi=new $n,Fr=new Ot,sh=new C,Or=new C,Br=new C,zr=new C,qa=new C,kr=new C,rh=new C,Vr=new C,_t=class extends at{constructor(e=new Rt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(qa.fromBufferAttribute(u,e),o?kr.addScaledVector(qa,h):kr.addScaledVector(qa.sub(t),h))}t.add(kr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),oi.copy(e.ray).recast(e.near),!(Fr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Fr,sh)===null||oi.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(ih.copy(r).invert(),oi.copy(e.ray).applyMatrix4(ih),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,P=b;y<P;y+=3){let w=a.getX(y),R=a.getX(y+1),L=a.getX(y+2);i=Hr(this,p,e,n,l,h,u,w,R,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let E=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);i=Hr(this,o,e,n,l,h,u,E,b,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,P=b;y<P;y+=3){let w=y,R=y+1,L=y+2;i=Hr(this,p,e,n,l,h,u,w,R,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let E=m,b=m+1,y=m+2;i=Hr(this,o,e,n,l,h,u,E,b,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Jd(s,e,t,n,i,r,o,a){let c;if(e.side===Nt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Gt,a),c===null)return null;Vr.copy(a),Vr.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Vr);return l<t.near||l>t.far?null:{distance:l,point:Vr.clone(),object:s}}function Hr(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Or),s.getVertexPosition(c,Br),s.getVertexPosition(l,zr);let h=Jd(s,e,t,n,Or,Br,zr,rh);if(h){let u=new C;Zn.getBarycoord(rh,Or,Br,zr,u),i&&(h.uv=Zn.getInterpolatedAttribute(i,a,c,l,u,new oe)),r&&(h.uv1=Zn.getInterpolatedAttribute(r,a,c,l,u,new oe)),o&&(h.normal=Zn.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new C,materialIndex:0};Zn.getNormal(Or,Br,zr,d.normal),h.face=d,h.barycoord=u}return h}var Qi=class s extends Rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function g(_,m,p,E,b,y,P,w,R,L,S){let v=y/R,I=P/L,H=y/2,O=P/2,k=w/2,Z=R+1,V=L+1,ne=0,G=0,ae=new C;for(let me=0;me<V;me++){let Se=me*I-O;for(let Oe=0;Oe<Z;Oe++){let je=Oe*v-H;ae[_]=je*E,ae[m]=Se*b,ae[p]=k,l.push(ae.x,ae.y,ae.z),ae[_]=0,ae[m]=0,ae[p]=w>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(Oe/R),u.push(1-me/L),ne+=1}}for(let me=0;me<L;me++)for(let Se=0;Se<R;Se++){let Oe=d+Se+Z*me,je=d+Se+Z*(me+1),Y=d+(Se+1)+Z*(me+1),se=d+(Se+1)+Z*me;c.push(Oe,je,se),c.push(je,Y,se),G+=6}a.addGroup(f,G,S),f+=G,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ei(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function It(s){let e={};for(let t=0;t<s.length;t++){let n=Ei(s[t]);for(let i in n)e[i]=n[i]}return e}function $d(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Vc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Au={clone:Ei,merge:It},jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Bt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=$d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Bs=class extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new C,oh=new oe,ah=new oe,Mt=class extends Bs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mi*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,oh,ah),t.subVectors(ah,oh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gi=-90,Wi=1,ao=class extends at{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Mt(Gi,Wi,e,t);i.layers=this.layers,this.add(i);let r=new Mt(Gi,Wi,e,t);r.layers=this.layers,this.add(r);let o=new Mt(Gi,Wi,e,t);o.layers=this.layers,this.add(o);let a=new Mt(Gi,Wi,e,t);a.layers=this.layers,this.add(a);let c=new Mt(Gi,Wi,e,t);c.layers=this.layers,this.add(c);let l=new Mt(Gi,Wi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zs=class extends gt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Si,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},co=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new zs(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:Bn});r.uniforms.tEquirect.value=t;let o=new _t(i,r),a=t.minFilter;return t.minFilter===un&&(t.minFilter=Dt),new ao(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ht=class extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ks=class extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=io,this.updateRanges=[],this.version=0,this.uuid=$t()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$t()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$t()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Lt=new C,ns=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ch=new C,lh=new Je,hh=new Je,tf=new C,uh=new Fe,Gr=new C,Ya=new Ot,dh=new Fe,Za=new $n,Vs=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nc,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ut),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gr),this.boundingBox.expandByPoint(Gr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ot),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gr),this.boundingSphere.expandByPoint(Gr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(i),e.ray.intersectsSphere(Ya)!==!1&&(dh.copy(i).invert(),Za.copy(e.ray).applyMatrix4(dh),!(this.boundingBox!==null&&Za.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Za)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===au?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;lh.fromBufferAttribute(i.attributes.skinIndex,e),hh.fromBufferAttribute(i.attributes.skinWeight,e),ch.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=hh.getComponent(r);if(o!==0){let a=lh.getComponent(r);uh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(tf.copy(ch).applyMatrix4(uh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},is=class extends at{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hs=class extends gt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=bt,h=bt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fh=new Fe,nf=new Fe,Gs=class s{constructor(e=[],t=[]){this.uuid=$t(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:nf;fh.multiplyMatrices(a,t[r]),fh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hs(t,e,e,Yt,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new is),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},jn=class extends mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xi=new Fe,ph=new Fe,Wr=[],mh=new Ut,sf=new Fe,Ts=new _t,Es=new Ot,Ws=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ut),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),mh.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(mh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ot),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),Es.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),e.ray.intersectsSphere(Es)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xi),ph.multiplyMatrices(n,Xi),Ts.matrixWorld=ph,Ts.raycast(e,Wr);for(let o=0,a=Wr.length;o<a;o++){let c=Wr[o];c.instanceId=r,c.object=this,t.push(c)}Wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(i*this.count),i,this.count,ko,en));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ka=new C,rf=new C,of=new Be,dn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ka.subVectors(n,t).cross(rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ka),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||of.getNormalMatrix(e),i=this.coplanarPoint(Ka).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ai=new Ot,Xr=new C,ss=class{constructor(e=new dn,t=new dn,n=new dn,i=new dn,r=new dn,o=new dn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],E=i[13],b=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,m-f,y-p).normalize(),n[1].setComponents(c+r,d+l,m+f,y+p).normalize(),n[2].setComponents(c+o,d+h,m+g,y+E).normalize(),n[3].setComponents(c-o,d-h,m-g,y-E).normalize(),n[4].setComponents(c-a,d-u,m-_,y-b).normalize(),t===pn)n[5].setComponents(c+a,d+u,m+_,y+b).normalize();else if(t===Us)n[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xr.x=i.normal.x>0?e.max.x:e.min.x,Xr.y=i.normal.y>0?e.max.y:e.min.y,Xr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rs=class extends Bt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lo=new C,ho=new C,gh=new Fe,ws=new $n,qr=new Ot,Ja=new C,_h=new C,gi=class extends at{constructor(e=new Rt,t=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)lo.fromBufferAttribute(t,i-1),ho.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=lo.distanceTo(ho);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;gh.copy(i).invert(),ws.copy(e.ray).applyMatrix4(gh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),E=h.getX(_+1),b=Yr(this,e,ws,c,p,E,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Yr(this,e,ws,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=Yr(this,e,ws,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Yr(this,e,ws,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yr(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(lo.fromBufferAttribute(a,i),ho.fromBufferAttribute(a,r),t.distanceSqToSegment(lo,ho,Ja,_h)>n)return;Ja.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ja);if(!(l<e.near||l>e.far))return{distance:l,point:_h.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var xh=new C,yh=new C,Xs=class extends gi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)xh.fromBufferAttribute(t,i),yh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xh.distanceTo(yh);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qs=class extends gi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},os=class extends Bt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vh=new Fe,ac=new $n,Zr=new Ot,Kr=new C,Ys=class extends at{constructor(e=new Rt,t=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=r,e.ray.intersectsSphere(Zr)===!1)return;vh.copy(i).invert(),ac.copy(e.ray).applyMatrix4(vh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);Kr.fromBufferAttribute(u,m),Mh(Kr,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Kr.fromBufferAttribute(u,g),Mh(Kr,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mh(s,e,t,n,i,r,o){let a=ac.distanceSqToPoint(s);if(a<t){let c=new C;ac.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zs=class extends gt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ks=class extends gt{constructor(e,t,n,i,r,o,a,c,l,h=li){if(h!==li&&h!==di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===li&&(n=Qn),n===void 0&&h===di&&(n=Ti),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bt,this.minFilter=c!==void 0?c:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new oe:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],r=[],o=[],a=new C,c=new Fe;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(He(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(He(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},as=class extends Xt{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new oe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uo=class extends as{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Jr=new C,$a=new Hc,ja=new Hc,Qa=new Hc,fo=class extends Xt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Jr.subVectors(i[0],i[1]).add(i[0]),l=Jr);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Jr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),$a.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),ja.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),Qa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&($a.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ja.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Qa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set($a.calc(c),ja.calc(c),Qa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function af(s,e){let t=1-s;return t*t*e}function cf(s,e){return 2*(1-s)*s*e}function lf(s,e){return s*s*e}function Ps(s,e,t,n){return af(s,e)+cf(s,t)+lf(s,n)}function hf(s,e){let t=1-s;return t*t*t*e}function uf(s,e){let t=1-s;return 3*t*t*s*e}function df(s,e){return 3*(1-s)*s*s*e}function ff(s,e){return s*s*s*e}function Ls(s,e,t,n,i){return hf(s,e)+uf(s,t)+df(s,n)+ff(s,i)}var Js=class extends Xt{constructor(e=new oe,t=new oe,n=new oe,i=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new oe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(e,i.x,r.x,o.x,a.x),Ls(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends Xt{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(e,i.x,r.x,o.x,a.x),Ls(e,i.y,r.y,o.y,a.y),Ls(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$s=class extends Xt{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Xt{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends Xt{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ps(e,i.x,r.x,o.x),Ps(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Xt{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ps(e,i.x,r.x,o.x),Ps(e,i.y,r.y,o.y),Ps(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Xt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Sh(a,c.x,l.x,h.x,u.x),Sh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new oe().fromArray(i))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:fo,CubicBezierCurve:Js,CubicBezierCurve3:po,EllipseCurve:as,LineCurve:$s,LineCurve3:mo,QuadraticBezierCurve:js,QuadraticBezierCurve3:go,SplineCurve:Qs}),_o=class extends Xt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new cc[i.type]().fromJSON(i))}return this}},_i=class extends _o{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $s(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new js(this.currentPoint.clone(),new oe(e,t),new oe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Js(this.currentPoint.clone(),new oe(e,t),new oe(n,i),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new as(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var er=class s extends Rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function E(){let y=new C,P=new C,w=0,R=(t-e)/n;for(let L=0;L<=r;L++){let S=[],v=L/r,I=v*(t-e)+e;for(let H=0;H<=i;H++){let O=H/i,k=O*c+a,Z=Math.sin(k),V=Math.cos(k);P.x=I*Z,P.y=-v*n+m,P.z=I*V,u.push(P.x,P.y,P.z),y.set(Z,R,V).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-v),S.push(g++)}_.push(S)}for(let L=0;L<i;L++)for(let S=0;S<r;S++){let v=_[S][L],I=_[S+1][L],H=_[S+1][L+1],O=_[S][L+1];(e>0||S!==0)&&(h.push(v,I,O),w+=3),(t>0||S!==r-1)&&(h.push(I,H,O),w+=3)}l.addGroup(p,w,0),p+=w}function b(y){let P=g,w=new oe,R=new C,L=0,S=y===!0?e:t,v=y===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let I=g;for(let H=0;H<=i;H++){let k=H/i*c+a,Z=Math.cos(k),V=Math.sin(k);R.x=S*V,R.y=m*v,R.z=S*Z,u.push(R.x,R.y,R.z),d.push(0,v,0),w.x=Z*.5+.5,w.y=V*.5*v+.5,f.push(w.x,w.y),g++}for(let H=0;H<i;H++){let O=P+H,k=I+H;y===!0?h.push(k,k+1,O):h.push(k+1,k,O),L+=3}l.addGroup(p,L,y===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cs=class extends _i{constructor(e){super(e),this.uuid=$t(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new _i().fromJSON(i))}return this}},lc=class{static triangulate(e,t,n=2){let i=t&&t.length,r=i?t[0]*n:e.length,o=Tu(e,0,r,n,!0),a=[];if(!o||o.next===o.prev)return a;let c,l,h,u,d,f,g;if(i&&(o=xf(e,t,o,n)),e.length>80*n){c=h=e[0],l=u=e[1];for(let _=n;_<r;_+=n)d=e[_],f=e[_+1],d<c&&(c=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-c,u-l),g=g!==0?32767/g:0}return tr(o,a,n,c,l,g,0),a}};function Tu(s,e,t,n,i){let r,o;if(i===Cf(s,e,t,n)>0)for(r=e;r<t;r+=n)o=bh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=bh(r,s[r],s[r+1],o);return o&&ga(o,o.next)&&(ir(o),o=o.next),o}function xi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ga(t,t.next)||ct(t.prev,t,t.next)===0)){if(ir(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function tr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&bf(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?mf(s,n,i,r):pf(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),ir(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=gf(xi(s),e,t),tr(s,e,t,n,i,r,2)):o===2&&_f(s,e,t,n,i,r):tr(xi(s),e,t,n,i,r,1);break}}}function pf(s){let e=s.prev,t=s,n=s.next;if(ct(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&qi(i,a,r,c,o,l,g.x,g.y)&&ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mf(s,e,t,n){let i=s.prev,r=s,o=s.next;if(ct(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=hc(f,g,e,t,n),E=hc(_,m,e,t,n),b=s.prevZ,y=s.nextZ;for(;b&&b.z>=p&&y&&y.z<=E;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==o&&qi(a,h,c,u,l,d,b.x,b.y)&&ct(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&qi(a,h,c,u,l,d,y.x,y.y)&&ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==o&&qi(a,h,c,u,l,d,b.x,b.y)&&ct(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&qi(a,h,c,u,l,d,y.x,y.y)&&ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gf(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!ga(i,r)&&Eu(i,n,n.next,r)&&nr(i,r)&&nr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ir(n),ir(n.next),n=s=r),n=n.next}while(n!==s);return xi(n)}function _f(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ef(o,a)){let c=wu(o,a);o=xi(o,o.next),c=xi(c,c.next),tr(o,e,t,n,i,r,0),tr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function xf(s,e,t,n){let i=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Tu(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Tf(l));for(i.sort(yf),r=0;r<i.length;r++)t=vf(i[r],t);return t}function yf(s,e){return s.x-e.x}function vf(s,e){let t=Mf(s,e);if(!t)return e;let n=wu(t,s);return xi(n,n.next),xi(t,t.next)}function Mf(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&qi(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),nr(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Sf(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function Sf(s,e){return ct(s.prev,s,e.prev)<0&&ct(e.next,s,s.next)<0}function bf(s,e,t,n){let i=s;do i.z===0&&(i.z=hc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Af(i)}function Af(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function hc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Tf(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function qi(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ef(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!wf(s,e)&&(nr(s,e)&&nr(e,s)&&Rf(s,e)&&(ct(s.prev,s,e.prev)||ct(s,e.prev,e))||ga(s,e)&&ct(s.prev,s,s.next)>0&&ct(e.prev,e,e.next)>0)}function ct(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ga(s,e){return s.x===e.x&&s.y===e.y}function Eu(s,e,t,n){let i=jr(ct(s,e,t)),r=jr(ct(s,e,n)),o=jr(ct(t,n,s)),a=jr(ct(t,n,e));return!!(i!==r&&o!==a||i===0&&$r(s,t,e)||r===0&&$r(s,n,e)||o===0&&$r(t,s,n)||a===0&&$r(t,e,n))}function $r(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function jr(s){return s>0?1:s<0?-1:0}function wf(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Eu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function nr(s,e){return ct(s.prev,s,s.next)<0?ct(s,e,s.next)>=0&&ct(s,s.prev,e)>=0:ct(s,e,s.prev)<0||ct(s,s.next,e)<0}function Rf(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function wu(s,e){let t=new uc(s.i,s.x,s.y),n=new uc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bh(s,e,t,n){let i=new uc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ir(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function uc(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cf(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Zi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ah(e),Th(n,e);let o=e.length;t.forEach(Ah);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Th(n,t[c]);let a=lc.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ah(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Th(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var sr=class s extends Rt{constructor(e=new cs([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new dt(i,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:If,b,y=!1,P,w,R,L;p&&(b=p.getSpacedPoints(h),y=!0,d=!1,P=p.computeFrenetFrames(h,!1),w=new C,R=new C,L=new C),d||(m=0,f=0,g=0,_=0);let S=a.extractPoints(l),v=S.shape,I=S.holes;if(!Zi.isClockWise(v)){v=v.reverse();for(let j=0,$=I.length;j<$;j++){let T=I[j];Zi.isClockWise(T)&&(I[j]=T.reverse())}}let O=Zi.triangulateShape(v,I),k=v;for(let j=0,$=I.length;j<$;j++){let T=I[j];v=v.concat(T)}function Z(j,$,T){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector($,T)}let V=v.length,ne=O.length;function G(j,$,T){let Te,Q,_e,ie=j.x-$.x,Pe=j.y-$.y,de=T.x-j.x,A=T.y-j.y,x=ie*ie+Pe*Pe,F=ie*A-Pe*de;if(Math.abs(F)>Number.EPSILON){let X=Math.sqrt(x),J=Math.sqrt(de*de+A*A),q=$.x-Pe/X,Ae=$.y+ie/X,le=T.x-A/J,ge=T.y+de/J,We=((le-q)*A-(ge-Ae)*de)/(ie*A-Pe*de);Te=q+ie*We-j.x,Q=Ae+Pe*We-j.y;let te=Te*Te+Q*Q;if(te<=2)return new oe(Te,Q);_e=Math.sqrt(te/2)}else{let X=!1;ie>Number.EPSILON?de>Number.EPSILON&&(X=!0):ie<-Number.EPSILON?de<-Number.EPSILON&&(X=!0):Math.sign(Pe)===Math.sign(A)&&(X=!0),X?(Te=-Pe,Q=ie,_e=Math.sqrt(x)):(Te=ie,Q=Pe,_e=Math.sqrt(x/2))}return new oe(Te/_e,Q/_e)}let ae=[];for(let j=0,$=k.length,T=$-1,Te=j+1;j<$;j++,T++,Te++)T===$&&(T=0),Te===$&&(Te=0),ae[j]=G(k[j],k[T],k[Te]);let me=[],Se,Oe=ae.concat();for(let j=0,$=I.length;j<$;j++){let T=I[j];Se=[];for(let Te=0,Q=T.length,_e=Q-1,ie=Te+1;Te<Q;Te++,_e++,ie++)_e===Q&&(_e=0),ie===Q&&(ie=0),Se[Te]=G(T[Te],T[_e],T[ie]);me.push(Se),Oe=Oe.concat(Se)}for(let j=0;j<m;j++){let $=j/m,T=f*Math.cos($*Math.PI/2),Te=g*Math.sin($*Math.PI/2)+_;for(let Q=0,_e=k.length;Q<_e;Q++){let ie=Z(k[Q],ae[Q],Te);re(ie.x,ie.y,-T)}for(let Q=0,_e=I.length;Q<_e;Q++){let ie=I[Q];Se=me[Q];for(let Pe=0,de=ie.length;Pe<de;Pe++){let A=Z(ie[Pe],Se[Pe],Te);re(A.x,A.y,-T)}}}let je=g+_;for(let j=0;j<V;j++){let $=d?Z(v[j],Oe[j],je):v[j];y?(R.copy(P.normals[0]).multiplyScalar($.x),w.copy(P.binormals[0]).multiplyScalar($.y),L.copy(b[0]).add(R).add(w),re(L.x,L.y,L.z)):re($.x,$.y,0)}for(let j=1;j<=h;j++)for(let $=0;$<V;$++){let T=d?Z(v[$],Oe[$],je):v[$];y?(R.copy(P.normals[j]).multiplyScalar(T.x),w.copy(P.binormals[j]).multiplyScalar(T.y),L.copy(b[j]).add(R).add(w),re(L.x,L.y,L.z)):re(T.x,T.y,u/h*j)}for(let j=m-1;j>=0;j--){let $=j/m,T=f*Math.cos($*Math.PI/2),Te=g*Math.sin($*Math.PI/2)+_;for(let Q=0,_e=k.length;Q<_e;Q++){let ie=Z(k[Q],ae[Q],Te);re(ie.x,ie.y,u+T)}for(let Q=0,_e=I.length;Q<_e;Q++){let ie=I[Q];Se=me[Q];for(let Pe=0,de=ie.length;Pe<de;Pe++){let A=Z(ie[Pe],Se[Pe],Te);y?re(A.x,A.y+b[h-1].y,b[h-1].x+T):re(A.x,A.y,u+T)}}}Y(),se();function Y(){let j=i.length/3;if(d){let $=0,T=V*$;for(let Te=0;Te<ne;Te++){let Q=O[Te];we(Q[2]+T,Q[1]+T,Q[0]+T)}$=h+m*2,T=V*$;for(let Te=0;Te<ne;Te++){let Q=O[Te];we(Q[0]+T,Q[1]+T,Q[2]+T)}}else{for(let $=0;$<ne;$++){let T=O[$];we(T[2],T[1],T[0])}for(let $=0;$<ne;$++){let T=O[$];we(T[0]+V*h,T[1]+V*h,T[2]+V*h)}}n.addGroup(j,i.length/3-j,0)}function se(){let j=i.length/3,$=0;be(k,$),$+=k.length;for(let T=0,Te=I.length;T<Te;T++){let Q=I[T];be(Q,$),$+=Q.length}n.addGroup(j,i.length/3-j,1)}function be(j,$){let T=j.length;for(;--T>=0;){let Te=T,Q=T-1;Q<0&&(Q=j.length-1);for(let _e=0,ie=h+m*2;_e<ie;_e++){let Pe=V*_e,de=V*(_e+1),A=$+Te+Pe,x=$+Q+Pe,F=$+Q+de,X=$+Te+de;Ye(A,x,F,X)}}}function re(j,$,T){c.push(j),c.push($),c.push(T)}function we(j,$,T){Ee(j),Ee($),Ee(T);let Te=i.length/3,Q=E.generateTopUV(n,i,Te-3,Te-2,Te-1);$e(Q[0]),$e(Q[1]),$e(Q[2])}function Ye(j,$,T,Te){Ee(j),Ee($),Ee(Te),Ee($),Ee(T),Ee(Te);let Q=i.length/3,_e=E.generateSideWallUV(n,i,Q-6,Q-3,Q-2,Q-1);$e(_e[0]),$e(_e[1]),$e(_e[3]),$e(_e[1]),$e(_e[2]),$e(_e[3])}function Ee(j){i.push(c[j*3+0]),i.push(c[j*3+1]),i.push(c[j*3+2])}function $e(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Pf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new cc[i.type]().fromJSON(i)),new s(n,e.options)}},If={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new oe(r,o),new oe(a,c),new oe(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new oe(o,1-c),new oe(l,1-u),new oe(d,1-g),new oe(_,1-p)]:[new oe(a,1-c),new oe(h,1-u),new oe(f,1-g),new oe(m,1-p)]}};function Pf(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var rr=class s extends Rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let E=p*d-o;for(let b=0;b<l;b++){let y=b*u-r;g.push(y,-E,0),_.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let b=E+l*p,y=E+l*(p+1),P=E+1+l*(p+1),w=E+1+l*p;f.push(b,y,w),f.push(y,P,w)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var or=class s extends Rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let _=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,E=(i+1)*f+g;o.push(_,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yi=class extends Bt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ct=class extends yi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xo=class extends Bt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends Bt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Lf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Df(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Eh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Ru(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Dn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vo=class extends Dn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case sc:r=e,a=2*t-n;break;case rc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sc:o=e,c=2*n-t;break;case rc:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,E=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+E*o[l+P]+b*o[c+P]+y*o[u+P];return r}},Mo=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},So=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},qt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qr(t,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qr(e.times,Array),values:Qr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fi:t=this.InterpolantFactoryMethodDiscrete;break;case pi:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fi;case this.InterpolantFactoryMethodLinear:return pi;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Lf(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===eo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};qt.prototype.TimeBufferType=Float32Array;qt.prototype.ValueBufferType=Float32Array;qt.prototype.DefaultInterpolation=pi;var Un=class extends qt{constructor(e,t,n){super(e,t,n)}};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=fi;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends qt{};ar.prototype.ValueTypeName="color";var gn=class extends qt{};gn.prototype.ValueTypeName="number";var bo=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)jt.slerpFlat(r,0,o,l-a,o,l,c);return r}},_n=class extends qt{InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};_n.prototype.ValueTypeName="quaternion";_n.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends qt{constructor(e,t,n){super(e,t,n)}};Nn.prototype.ValueTypeName="string";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=fi;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var xn=class extends qt{};xn.prototype.ValueTypeName="vector";var cr=class{constructor(e="",t=-1,n=[],i=cu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$t(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Nf(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(qt.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Df(c);c=Eh(c,1,h),l=Eh(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new gn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];Ru(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let E=0;E!==d[g].morphTargets.length;++E){let b=d[g];m.push(b.time),p.push(b.morphTarget===_?1:0)}i.push(new gn(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(xn,f+".position",d,"pos",i),n(_n,f+".quaternion",d,"rot",i),n(xn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Uf(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gn;case"vector":case"vector2":case"vector3":case"vector4":return xn;case"color":return ar;case"quaternion":return _n;case"bool":case"boolean":return Un;case"string":return Nn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Nf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Uf(s.type);if(s.times===void 0){let t=[],n=[];Ru(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var In={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ao=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Cu=new Ao,yn=class{constructor(e){this.manager=e!==void 0?e:Cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cn={},dc=class extends Error{constructor(e,t){super(e),this.response=t}},ls=class extends yn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=In.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Cn[e]!==void 0){Cn[e].push({onLoad:t,onProgress:n,onError:i});return}Cn[e]=[],Cn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Cn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){E();function E(){u.read().then(({done:b,value:y})=>{if(b)p.close();else{_+=y.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let w=0,R=h.length;w<R;w++){let L=h[w];L.onProgress&&L.onProgress(P)}p.enqueue(y),E()}},b=>{p.error(b)})}}});return new Response(m)}else throw new dc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{In.add(e,l);let h=Cn[e];delete Cn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Cn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Cn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var To=class extends yn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=In.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ji("img");function c(){h(),In.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var lr=class extends yn{constructor(e){super(e)}load(e,t,n,i){let r=new gt,o=new To(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},vi=class extends at{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},hr=class extends vi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ec=new Fe,wh=new C,Rh=new C,ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(wh),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fc=class extends ur{constructor(){super(new Mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=mi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},dr=class extends vi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ch=new Fe,Rs=new C,tc=new C,pc=class extends ur{constructor(){super(new Mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rs),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),i.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch)}},fr=class extends vi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fn=class extends Bs{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends ur{constructor(){super(new Fn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends vi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var On=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var pr=class extends yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=In.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return In.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),In.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});In.add(e,c),r.manager.itemStart(e)}};var Eo=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Gc="\\[\\]\\.:\\/",Ff=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",Of="[^"+Gc.replace("\\.","")+"]",Bf=/((?:WC+[\/:])*)/.source.replace("WC",Wc),zf=/(WCOD+)?/.source.replace("WCOD",Of),kf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),Vf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Hf=new RegExp("^"+Bf+zf+kf+Vf+"$"),Gf=["material","materials","bones","map"],gc=class{constructor(e,t,n){let i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ff,"")}static parseTrackName(e){let t=Hf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=gc;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);var Ih=new Fe,mr=class{constructor(e,t,n=0,i=1/0){this.ray=new $n(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ji,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(e,t=!0,n=[]){return _c(e,this,n,t),n.sort(Ph),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)_c(e[i],this,n,t);return n.sort(Ph),n}};function Ph(s,e){return s.distance-e.distance}function _c(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)_c(r[o],e,t,!0)}}function Xc(s,e,t,n){let i=Wf(n);switch(t){case Rc:return s*e;case Ic:return s*e;case Pc:return s*e*2;case ko:return s*e/i.components*i.byteLength;case Vo:return s*e/i.components*i.byteLength;case Lc:return s*e*2/i.components*i.byteLength;case Ho:return s*e*2/i.components*i.byteLength;case Cc:return s*e*3/i.components*i.byteLength;case Yt:return s*e*4/i.components*i.byteLength;case Go:return s*e*4/i.components*i.byteLength;case _r:case xr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yr:case vr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xo:case Yo:return Math.max(s,16)*Math.max(e,8)/4;case Wo:case qo:return Math.max(s,8)*Math.max(e,8)/2;case Zo:case Ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Jo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ea:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ta:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case na:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ia:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case sa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ra:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case oa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case aa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ca:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case la:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ha:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Mr:case ua:case da:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Dc:case fa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case pa:case ma:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wf(s){switch(s){case Mn:case Tc:return{byteLength:1,components:1};case ds:case Ec:case fs:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case Qn:case Oo:case en:return{byteLength:4,components:1};case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Qu(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function qf(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,Kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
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
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gp=`#define PI 3.141592653589793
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
} // validated`,_p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`struct PhysicalMaterial {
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
}`,qp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pm=`float getShadowMask() {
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
}`,Lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,eg=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,hg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,dg=`#define NORMAL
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
}`,fg=`#define NORMAL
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
}`,pg=`#define PHONG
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
}`,mg=`#define PHONG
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
}`,gg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,yg=`#define TOON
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
}`,vg=`uniform float size;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,bg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Yf,alphahash_pars_fragment:Zf,alphamap_fragment:Kf,alphamap_pars_fragment:Jf,alphatest_fragment:$f,alphatest_pars_fragment:jf,aomap_fragment:Qf,aomap_pars_fragment:ep,batching_pars_vertex:tp,batching_vertex:np,begin_vertex:ip,beginnormal_vertex:sp,bsdfs:rp,iridescence_fragment:op,bumpmap_pars_fragment:ap,clipping_planes_fragment:cp,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:hp,clipping_planes_vertex:up,color_fragment:dp,color_pars_fragment:fp,color_pars_vertex:pp,color_vertex:mp,common:gp,cube_uv_reflection_fragment:_p,defaultnormal_vertex:xp,displacementmap_pars_vertex:yp,displacementmap_vertex:vp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:Ap,envmap_fragment:Tp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:wp,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:zp,envmap_vertex:Cp,fog_vertex:Ip,fog_pars_vertex:Pp,fog_fragment:Lp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Np,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Op,lights_pars_begin:Bp,lights_toon_fragment:kp,lights_toon_pars_fragment:Vp,lights_phong_fragment:Hp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:Yp,lights_fragment_end:Zp,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:jp,map_fragment:Qp,map_pars_fragment:em,map_particle_fragment:tm,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphinstance_vertex:rm,morphcolor_vertex:om,morphnormal_vertex:am,morphtarget_pars_vertex:cm,morphtarget_vertex:lm,normal_fragment_begin:hm,normal_fragment_maps:um,normal_pars_fragment:dm,normal_pars_vertex:fm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:xm,iridescence_pars_fragment:ym,opaque_fragment:vm,packing:Mm,premultiplied_alpha_fragment:Sm,project_vertex:bm,dithering_fragment:Am,dithering_pars_fragment:Tm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Cm,shadowmap_vertex:Im,shadowmask_pars_fragment:Pm,skinbase_vertex:Lm,skinning_pars_vertex:Dm,skinning_vertex:Um,skinnormal_vertex:Nm,specularmap_fragment:Fm,specularmap_pars_fragment:Om,tonemapping_fragment:Bm,tonemapping_pars_fragment:zm,transmission_fragment:km,transmission_pars_fragment:Vm,uv_pars_fragment:Hm,uv_pars_vertex:Gm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:qm,background_frag:Ym,backgroundCube_vert:Zm,backgroundCube_frag:Km,cube_vert:Jm,cube_frag:$m,depth_vert:jm,depth_frag:Qm,distanceRGBA_vert:eg,distanceRGBA_frag:tg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:og,meshbasic_frag:ag,meshlambert_vert:cg,meshlambert_frag:lg,meshmatcap_vert:hg,meshmatcap_frag:ug,meshnormal_vert:dg,meshnormal_frag:fg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:_g,meshtoon_vert:xg,meshtoon_frag:yg,points_vert:vg,points_frag:Mg,shadow_vert:Sg,shadow_frag:bg,sprite_vert:Ag,sprite_frag:Tg},ce={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Sn={basic:{uniforms:It([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:It([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:It([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:It([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:It([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:It([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:It([ce.points,ce.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:It([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:It([ce.common,ce.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:It([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:It([ce.sprite,ce.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:It([ce.common,ce.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:It([ce.lights,ce.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Sn.physical={uniforms:It([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var _a={r:0,b:0,g:0},wi=new ln,Eg=new Fe;function wg(s,e,t,n,i,r,o){let a=new Ie(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1,P=g(b);P===null?p(a,c):P&&P.isColor&&(p(P,1),y=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,y){let P=g(y);P&&(P.isCubeTexture||P.mapping===gr)?(h===void 0&&(h=new _t(new Qi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Ei(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),wi.copy(y.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(wi)),h.material.toneMapped=Xe.getTransfer(P.colorSpace)!==it,(u!==P||d!==P.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new _t(new rr(2,2),new hn({name:"BackgroundMaterial",uniforms:Ei(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(P.colorSpace)!==it,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=P,d=P.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(_a,Vc(s)),n.buffers.color.setClear(_a.r,_a.g,_a.b,y,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:m,dispose:E}}function Rg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(v,I,H,O,k){let Z=!1,V=u(O,H,I);r!==V&&(r=V,l(r.object)),Z=f(v,O,H,k),Z&&g(v,O,H,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(v,I,H,O),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,I,H){let O=H.wireframe===!0,k=n[v.id];k===void 0&&(k={},n[v.id]=k);let Z=k[I.id];Z===void 0&&(Z={},k[I.id]=Z);let V=Z[O];return V===void 0&&(V=d(c()),Z[O]=V),V}function d(v){let I=[],H=[],O=[];for(let k=0;k<t;k++)I[k]=0,H[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,I,H,O){let k=r.attributes,Z=I.attributes,V=0,ne=H.getAttributes();for(let G in ne)if(ne[G].location>=0){let me=k[G],Se=Z[G];if(Se===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor)),me===void 0||me.attribute!==Se||Se&&me.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(v,I,H,O){let k={},Z=I.attributes,V=0,ne=H.getAttributes();for(let G in ne)if(ne[G].location>=0){let me=Z[G];me===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(me=v.instanceColor));let Se={};Se.attribute=me,me&&me.data&&(Se.data=me.data),k[G]=Se,V++}r.attributes=k,r.attributesNum=V,r.index=O}function _(){let v=r.newAttributes;for(let I=0,H=v.length;I<H;I++)v[I]=0}function m(v){p(v,0)}function p(v,I){let H=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;H[v]=1,O[v]===0&&(s.enableVertexAttribArray(v),O[v]=1),k[v]!==I&&(s.vertexAttribDivisor(v,I),k[v]=I)}function E(){let v=r.newAttributes,I=r.enabledAttributes;for(let H=0,O=I.length;H<O;H++)I[H]!==v[H]&&(s.disableVertexAttribArray(H),I[H]=0)}function b(v,I,H,O,k,Z,V){V===!0?s.vertexAttribIPointer(v,I,H,k,Z):s.vertexAttribPointer(v,I,H,O,k,Z)}function y(v,I,H,O){_();let k=O.attributes,Z=H.getAttributes(),V=I.defaultAttributeValues;for(let ne in Z){let G=Z[ne];if(G.location>=0){let ae=k[ne];if(ae===void 0&&(ne==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),ne==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),ae!==void 0){let me=ae.normalized,Se=ae.itemSize,Oe=e.get(ae);if(Oe===void 0)continue;let je=Oe.buffer,Y=Oe.type,se=Oe.bytesPerElement,be=Y===s.INT||Y===s.UNSIGNED_INT||ae.gpuType===Oo;if(ae.isInterleavedBufferAttribute){let re=ae.data,we=re.stride,Ye=ae.offset;if(re.isInstancedInterleavedBuffer){for(let Ee=0;Ee<G.locationSize;Ee++)p(G.location+Ee,re.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ee=0;Ee<G.locationSize;Ee++)m(G.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,je);for(let Ee=0;Ee<G.locationSize;Ee++)b(G.location+Ee,Se/G.locationSize,Y,me,we*se,(Ye+Se/G.locationSize*Ee)*se,be)}else{if(ae.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)p(G.location+re,ae.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let re=0;re<G.locationSize;re++)m(G.location+re);s.bindBuffer(s.ARRAY_BUFFER,je);for(let re=0;re<G.locationSize;re++)b(G.location+re,Se/G.locationSize,Y,me,Se*se,Se/G.locationSize*re*se,be)}}else if(V!==void 0){let me=V[ne];if(me!==void 0)switch(me.length){case 2:s.vertexAttrib2fv(G.location,me);break;case 3:s.vertexAttrib3fv(G.location,me);break;case 4:s.vertexAttrib4fv(G.location,me);break;default:s.vertexAttrib1fv(G.location,me)}}}}E()}function P(){L();for(let v in n){let I=n[v];for(let H in I){let O=I[H];for(let k in O)h(O[k].object),delete O[k];delete I[H]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let H in I){let O=I[H];for(let k in O)h(O[k].object),delete O[k];delete I[H]}delete n[v.id]}function R(v){for(let I in n){let H=n[I];if(H[v.id]===void 0)continue;let O=H[v.id];for(let k in O)h(O[k].object),delete O[k];delete H[v.id]}}function L(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Cg(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ig(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Yt&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Mn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==en&&!L)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:P,maxSamples:w}}function Pg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new dn,a=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,b=E*4,y=p.clippingState||null;c.value=y,y=h(g,d,b,f);for(let P=0;P!==b;++P)y[P]=t[P];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Lg(s){let e=new WeakMap;function t(o,a){return a===hs?o.mapping=Si:a===No&&(o.mapping=bi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===hs||a===No)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new co(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var gs=4,Iu=[.125,.215,.35,.446,.526,.582],Ii=20,qc=new Fn,Pu=new Ie,Yc=null,Zc=0,Kc=0,Jc=!1,Ci=(1+Math.sqrt(5))/2,ms=1/Ci,Lu=[new C(-Ci,ms,0),new C(Ci,ms,0),new C(-ms,0,Ci),new C(ms,0,Ci),new C(0,Ci,-ms),new C(0,Ci,ms),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Dg=new C,va=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Dg}=r;Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yc,Zc,Kc),this._renderer.xr.enabled=Jc,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Si||e.mapping===bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:fs,format:Yt,colorSpace:At,depthBuffer:!1},i=Du(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ug(r)),this._blurMaterial=Ng(r,e,t)}return i}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,n,i,r){let c=new Mt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Pu),u.toneMapping=zn,u.autoClear=!1;let g=new Wt({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),_=new _t(new Qi,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Pu),m=!0);for(let E=0;E<6;E++){let b=E%3;b===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):b===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let y=this._cubeSize;xa(i,b*y,E>2?y:0,y,y),u.setRenderTarget(i),m&&u.render(_,c),u.render(e,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Si||e.mapping===bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,qc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lu[(i-r-1)%Lu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _t(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ii-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ii;m>Ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ii}`);let p=[],E=0;for(let R=0;R<Ii;++R){let L=R/_,S=Math.exp(-L*L/2);p.push(S),R===0?E+=S:R<m&&(E+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let y=this._sizeLods[i],P=3*y*(i>b-gs?i-b+gs:0),w=4*(this._cubeSize-y);xa(t,P,w,3*y,2*y),c.setRenderTarget(t),c.render(u,qc)}};function Ug(s){let e=[],t=[],n=[],i=s,r=s-gs+1+Iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-gs?c=Iu[o-s+gs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,L=w>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];E.set(S,_*g*w),b.set(d,m*g*w);let v=[w,w,w,w,w,w];y.set(v,p*g*w)}let P=new Rt;P.setAttribute("position",new mt(E,_)),P.setAttribute("uv",new mt(b,m)),P.setAttribute("faceIndex",new mt(y,p)),e.push(P),i>gs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Du(s,e,t){let n=new mn(s,e,t);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ng(s,e,t){let n=new Float32Array(Ii),i=new C(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Uu(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Nu(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function Fg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===hs||c===No,h=c===Si||c===bi;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new va(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new va(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Og(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ei("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Bg(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let E=f.array;_=f.version;for(let b=0,y=E.length;b<y;b+=3){let P=E[b+0],w=E[b+1],R=E[b+2];d.push(P,w,w,R,R,P)}}else if(g!==void 0){let E=g.array;_=g.version;for(let b=0,y=E.length/3-1;b<y;b+=3){let P=b+0,w=b+1,R=b+2;d.push(P,w,w,R,R,P)}}else return;let m=new(kc(d)?Os:Fs)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function zg(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function kg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Vg(s,e,t){let n=new WeakMap,i=new Je;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*P*4*u),R=new Ns(w,y,P,u);R.type=en,R.needsUpdate=!0;let L=b*4;for(let v=0;v<u;v++){let I=m[v],H=p[v],O=E[v],k=y*P*4*v;for(let Z=0;Z<I.count;Z++){let V=Z*L;f===!0&&(i.fromBufferAttribute(I,Z),w[k+V+0]=i.x,w[k+V+1]=i.y,w[k+V+2]=i.z,w[k+V+3]=0),g===!0&&(i.fromBufferAttribute(H,Z),w[k+V+4]=i.x,w[k+V+5]=i.y,w[k+V+6]=i.z,w[k+V+7]=0),_===!0&&(i.fromBufferAttribute(O,Z),w[k+V+8]=i.x,w[k+V+9]=i.y,w[k+V+10]=i.z,w[k+V+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new oe(y,P)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Hg(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ed=new gt,Fu=new Ks(1,1),td=new Ns,nd=new oo,id=new zs,Ou=[],Bu=[],zu=new Float32Array(16),ku=new Float32Array(9),Vu=new Float32Array(4);function xs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ou[i];if(r===void 0&&(r=new Float32Array(i),Ou[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Sa(s,e){let t=Bu[e];t===void 0&&(t=new Int32Array(e),Bu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Gg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Wg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2fv(this.addr,e),yt(t,e)}}function Xg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;s.uniform3fv(this.addr,e),yt(t,e)}}function qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4fv(this.addr,e),yt(t,e)}}function Yg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Vu.set(n),s.uniformMatrix2fv(this.addr,!1,Vu),yt(t,n)}}function Zg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;ku.set(n),s.uniformMatrix3fv(this.addr,!1,ku),yt(t,n)}}function Kg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;zu.set(n),s.uniformMatrix4fv(this.addr,!1,zu),yt(t,n)}}function Jg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $g(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2iv(this.addr,e),yt(t,e)}}function jg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3iv(this.addr,e),yt(t,e)}}function Qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4iv(this.addr,e),yt(t,e)}}function e_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function t_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2uiv(this.addr,e),yt(t,e)}}function n_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3uiv(this.addr,e),yt(t,e)}}function i_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4uiv(this.addr,e),yt(t,e)}}function s_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Fu.compareFunction=Fc,r=Fu):r=ed,t.setTexture2D(e||r,i)}function r_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||nd,i)}function o_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||id,i)}function a_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||td,i)}function c_(s){switch(s){case 5126:return Gg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return Zg;case 35676:return Kg;case 5124:case 35670:return Jg;case 35667:case 35671:return $g;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(s,e){s.uniform1fv(this.addr,e)}function h_(s,e){let t=xs(e,this.size,2);s.uniform2fv(this.addr,t)}function u_(s,e){let t=xs(e,this.size,3);s.uniform3fv(this.addr,t)}function d_(s,e){let t=xs(e,this.size,4);s.uniform4fv(this.addr,t)}function f_(s,e){let t=xs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function p_(s,e){let t=xs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function m_(s,e){let t=xs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function g_(s,e){s.uniform1iv(this.addr,e)}function __(s,e){s.uniform2iv(this.addr,e)}function x_(s,e){s.uniform3iv(this.addr,e)}function y_(s,e){s.uniform4iv(this.addr,e)}function v_(s,e){s.uniform1uiv(this.addr,e)}function M_(s,e){s.uniform2uiv(this.addr,e)}function S_(s,e){s.uniform3uiv(this.addr,e)}function b_(s,e){s.uniform4uiv(this.addr,e)}function A_(s,e,t){let n=this.cache,i=e.length,r=Sa(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||ed,r[o])}function T_(s,e,t){let n=this.cache,i=e.length,r=Sa(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||nd,r[o])}function E_(s,e,t){let n=this.cache,i=e.length,r=Sa(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||id,r[o])}function w_(s,e,t){let n=this.cache,i=e.length,r=Sa(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||td,r[o])}function R_(s){switch(s){case 5126:return l_;case 35664:return h_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return v_;case 36294:return M_;case 36295:return S_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return w_}}var jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}},el=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function Hu(s,e){s.seq.push(e),s.map[e.id]=e}function C_(s,e,t){let n=s.name,i=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),o=$c.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Hu(t,l===void 0?new jc(a,s,e):new Qc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new el(a),Hu(t,u)),t=u}}}var _s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);C_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Gu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var I_=37297,P_=0;function L_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wu=new Be;function D_(s){Xe._getMatrix(Wu,Xe.workingColorSpace,s);let e=`mat3( ${Wu.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(s)){case Ds:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Xu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+L_(s.getShaderSource(e),o)}else return i}function U_(s,e){let t=D_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function N_(s,e){let t;switch(e){case tu:t="Linear";break;case nu:t="Reinhard";break;case iu:t="Cineon";break;case Uo:t="ACESFilmic";break;case ru:t="AgX";break;case ou:t="Neutral";break;case su:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ya=new C;function F_(){Xe.getLuminanceCoefficients(ya);let s=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function B_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function z_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function br(s){return s!==""}function qu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(s){return s.replace(k_,H_)}var V_=new Map;function H_(s,e){let t=Ve[e];if(t===void 0){let n=V_.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tl(t)}var G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(s){return s.replace(G_,W_)}function W_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ku(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function X_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Uh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vn&&(e="SHADOWMAP_TYPE_VSM"),e}function q_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Si:case bi:e="ENVMAP_TYPE_CUBE";break;case gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===bi&&(e="ENVMAP_MODE_REFRACTION"),e}function Z_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bc:e="ENVMAP_BLENDING_MULTIPLY";break;case Qh:e="ENVMAP_BLENDING_MIX";break;case eu:e="ENVMAP_BLENDING_ADD";break}return e}function K_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function J_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=X_(t),l=q_(t),h=Y_(t),u=Z_(t),d=K_(t),f=O_(t),g=B_(r),_=i.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==zn?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,U_("linearToOutputTexel",t.outputColorSpace),F_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),o=tl(o),o=qu(o,t),o=Yu(o,t),a=tl(a),a=qu(a,t),a=Yu(a,t),o=Zu(o),a=Zu(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=E+m+o,y=E+p+a,P=Gu(i,i.VERTEX_SHADER,b),w=Gu(i,i.FRAGMENT_SHADER,y);i.attachShader(_,P),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(I){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(P).trim(),k=i.getShaderInfoLog(w).trim(),Z=!0,V=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,P,w);else{let ne=Xu(i,P,"vertex"),G=Xu(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+ne+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||k==="")&&(V=!1);V&&(I.diagnostics={runnable:Z,programLog:H,vertexShader:{log:O,prefix:m},fragmentShader:{log:k,prefix:p}})}i.deleteShader(P),i.deleteShader(w),L=new _s(i,_),S=z_(i,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,I_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=w,this}var $_=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new il(e),t.set(e,n)),n}},il=class{constructor(e){this.id=$_++,this.code=e,this.usedTimes=0}};function j_(s,e,t,n,i,r,o){let a=new ji,c=new nl,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,v,I,H,O){let k=H.fog,Z=O.geometry,V=S.isMeshStandardMaterial?H.environment:null,ne=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),G=ne&&ne.mapping===gr?ne.image.height:null,ae=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Se=me!==void 0?me.length:0,Oe=0;Z.morphAttributes.position!==void 0&&(Oe=1),Z.morphAttributes.normal!==void 0&&(Oe=2),Z.morphAttributes.color!==void 0&&(Oe=3);let je,Y,se,be;if(ae){let tt=Sn[ae];je=tt.vertexShader,Y=tt.fragmentShader}else je=S.vertexShader,Y=S.fragmentShader,c.update(S),se=c.getVertexShaderID(S),be=c.getFragmentShaderID(S);let re=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Ye=O.isInstancedMesh===!0,Ee=O.isBatchedMesh===!0,$e=!!S.map,j=!!S.matcap,$=!!ne,T=!!S.aoMap,Te=!!S.lightMap,Q=!!S.bumpMap,_e=!!S.normalMap,ie=!!S.displacementMap,Pe=!!S.emissiveMap,de=!!S.metalnessMap,A=!!S.roughnessMap,x=S.anisotropy>0,F=S.clearcoat>0,X=S.dispersion>0,J=S.iridescence>0,q=S.sheen>0,Ae=S.transmission>0,le=x&&!!S.anisotropyMap,ge=F&&!!S.clearcoatMap,We=F&&!!S.clearcoatNormalMap,te=F&&!!S.clearcoatRoughnessMap,ye=J&&!!S.iridescenceMap,Le=J&&!!S.iridescenceThicknessMap,De=q&&!!S.sheenColorMap,ve=q&&!!S.sheenRoughnessMap,qe=!!S.specularMap,ke=!!S.specularColorMap,rt=!!S.specularIntensityMap,D=Ae&&!!S.transmissionMap,he=Ae&&!!S.thicknessMap,W=!!S.gradientMap,K=!!S.alphaMap,pe=S.alphaTest>0,fe=!!S.alphaHash,ze=!!S.extensions,lt=zn;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(lt=s.toneMapping);let Tt={shaderID:ae,shaderType:S.type,shaderName:S.name,vertexShader:je,fragmentShader:Y,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:be,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&O._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&O.instanceColor!==null,instancingMorph:Ye&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:At,alphaToCoverage:!!S.alphaToCoverage,map:$e,matcap:j,envMap:$,envMapMode:$&&ne.mapping,envMapCubeUVHeight:G,aoMap:T,lightMap:Te,bumpMap:Q,normalMap:_e,displacementMap:d&&ie,emissiveMap:Pe,normalMapObjectSpace:_e&&S.normalMapType===uu,normalMapTangentSpace:_e&&S.normalMapType===Nc,metalnessMap:de,roughnessMap:A,anisotropy:x,anisotropyMap:le,clearcoat:F,clearcoatMap:ge,clearcoatNormalMap:We,clearcoatRoughnessMap:te,dispersion:X,iridescence:J,iridescenceMap:ye,iridescenceThicknessMap:Le,sheen:q,sheenColorMap:De,sheenRoughnessMap:ve,specularMap:qe,specularColorMap:ke,specularIntensityMap:rt,transmission:Ae,transmissionMap:D,thicknessMap:he,gradientMap:W,opaque:S.transparent===!1&&S.blending===hi&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:pe,alphaHash:fe,combine:S.combine,mapUv:$e&&_(S.map.channel),aoMapUv:T&&_(S.aoMap.channel),lightMapUv:Te&&_(S.lightMap.channel),bumpMapUv:Q&&_(S.bumpMap.channel),normalMapUv:_e&&_(S.normalMap.channel),displacementMapUv:ie&&_(S.displacementMap.channel),emissiveMapUv:Pe&&_(S.emissiveMap.channel),metalnessMapUv:de&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:le&&_(S.anisotropyMap.channel),clearcoatMapUv:ge&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:We&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:De&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(S.sheenRoughnessMap.channel),specularMapUv:qe&&_(S.specularMap.channel),specularColorMapUv:ke&&_(S.specularColorMap.channel),specularIntensityMapUv:rt&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:he&&_(S.thicknessMap.channel),alphaMapUv:K&&_(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(_e||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&($e||K),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:we,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Oe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:$e&&S.map.isVideoTexture===!0&&Xe.getTransfer(S.map.colorSpace)===it,decodeVideoTextureEmissive:Pe&&S.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(S.emissiveMap.colorSpace)===it,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Qt,flipSided:S.side===Nt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ze&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&S.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(E(v,S),b(v,S),v.push(s.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function E(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function b(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let v=g[S.type],I;if(v){let H=Sn[v];I=Au.clone(H.uniforms)}else I=S.uniforms;return I}function P(S,v){let I;for(let H=0,O=h.length;H<O;H++){let k=h[H];if(k.cacheKey===v){I=k,++I.usedTimes;break}}return I===void 0&&(I=new J_(s,v,S,r),h.push(I)),I}function w(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:L}}function Q_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ex(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ju(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function $u(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||ex),n.length>1&&n.sort(d||Ju),i.length>1&&i.sort(d||Ju)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function tx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new $u,s.set(n,[o])):i>=r.length?(o=new $u,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function nx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ie};break;case"SpotLight":t={position:new C,direction:new C,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function ix(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var sx=0;function rx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ox(s){let e=new nx,t=ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let i=new C,r=new Fe,o=new Fe;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,b=0,y=0,P=0,w=0,R=0;l.sort(rx);for(let S=0,v=l.length;S<v;S++){let I=l[S],H=I.color,O=I.intensity,k=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*O,u+=H.g*O,d+=H.b*O;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],O);R++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,G=t.get(I);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=I.shadow.matrix,E++}n.directional[f]=V,f++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(H).multiplyScalar(O),V.distance=k,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[_]=V;let ne=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,ne.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=ne.matrix,I.castShadow){let G=t.get(I);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=Z,y++}_++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(H).multiplyScalar(O),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=V,m++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let ne=I.shadow,G=t.get(I);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,G.shadowCameraNear=ne.camera.near,G.shadowCameraFar=ne.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=V,g++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(O),V.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==y||L.numSpotMaps!==P||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=y,L.numSpotMaps=P,L.numLightProbes=R,n.version=sx++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let b=l[p];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function ju(s){let e=new ox(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ax(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new ju(s),e.set(i,[a])):r>=o.length?(a=new ju(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`;function hx(s,e,t){let n=new ss,i=new oe,r=new oe,o=new Je,a=new xo({depthPacking:hu}),c=new yo,l={},h=t.maxTextureSize,u={[Gt]:Nt,[Nt]:Gt,[Qt]:Qt},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:cx,fragmentShader:lx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let p=this.type;this.render=function(w,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=s.getRenderTarget(),v=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Bn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=p!==vn&&this.type===vn,k=p===vn&&this.type!==vn;for(let Z=0,V=w.length;Z<V;Z++){let ne=w[Z],G=ne.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ae=G.getFrameExtents();if(i.multiply(ae),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ae.x),i.x=r.x*ae.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ae.y),i.y=r.y*ae.y,G.mapSize.y=r.y)),G.map===null||O===!0||k===!0){let Se=this.type!==vn?{minFilter:bt,magFilter:bt}:{};G.map!==null&&G.map.dispose(),G.map=new mn(i.x,i.y,Se),G.map.texture.name=ne.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let me=G.getViewportCount();for(let Se=0;Se<me;Se++){let Oe=G.getViewport(Se);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),H.viewport(o),G.updateMatrices(ne,Se),n=G.getFrustum(),y(R,L,G.camera,ne,this.type)}G.isPointLightShadow!==!0&&this.type===vn&&E(G,L),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,v,I)};function E(w,R){let L=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new mn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(R,null,L,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(R,null,L,f,_,null)}function b(w,R,L,S){let v=null,I=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)v=I;else if(v=L.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=v.uuid,O=R.uuid,k=l[H];k===void 0&&(k={},l[H]=k);let Z=k[O];Z===void 0&&(Z=v.clone(),k[O]=Z,R.addEventListener("dispose",P)),v=Z}if(v.visible=R.visible,v.wireframe=R.wireframe,S===vn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let H=s.properties.get(v);H.light=L}return v}function y(w,R,L,S,v){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===vn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let O=e.update(w),k=w.material;if(Array.isArray(k)){let Z=O.groups;for(let V=0,ne=Z.length;V<ne;V++){let G=Z[V],ae=k[G.materialIndex];if(ae&&ae.visible){let me=b(w,ae,S,v);w.onBeforeShadow(s,w,R,L,O,me,G),s.renderBufferDirect(L,null,O,me,w,G),w.onAfterShadow(s,w,R,L,O,me,G)}}}else if(k.visible){let Z=b(w,k,S,v);w.onBeforeShadow(s,w,R,L,O,Z,null),s.renderBufferDirect(L,null,O,Z,w,null),w.onAfterShadow(s,w,R,L,O,Z,null)}}let H=w.children;for(let O=0,k=H.length;O<k;O++)y(H[O],R,L,S,v)}function P(w){w.target.removeEventListener("dispose",P);for(let L in l){let S=l[L],v=w.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var ux={[wo]:Ro,[Co]:Lo,[Io]:Do,[ui]:Po,[Ro]:wo,[Lo]:Co,[Do]:Io,[Po]:ui};function dx(s,e){function t(){let D=!1,he=new Je,W=null,K=new Je(0,0,0,0);return{setMask:function(pe){W!==pe&&!D&&(s.colorMask(pe,pe,pe,pe),W=pe)},setLocked:function(pe){D=pe},setClear:function(pe,fe,ze,lt,Tt){Tt===!0&&(pe*=lt,fe*=lt,ze*=lt),he.set(pe,fe,ze,lt),K.equals(he)===!1&&(s.clearColor(pe,fe,ze,lt),K.copy(he))},reset:function(){D=!1,W=null,K.set(-1,0,0,0)}}}function n(){let D=!1,he=!1,W=null,K=null,pe=null;return{setReversed:function(fe){if(he!==fe){let ze=e.get("EXT_clip_control");he?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let lt=pe;pe=null,this.setClear(lt)}he=fe},getReversed:function(){return he},setTest:function(fe){fe?re(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(fe){W!==fe&&!D&&(s.depthMask(fe),W=fe)},setFunc:function(fe){if(he&&(fe=ux[fe]),K!==fe){switch(fe){case wo:s.depthFunc(s.NEVER);break;case Ro:s.depthFunc(s.ALWAYS);break;case Co:s.depthFunc(s.LESS);break;case ui:s.depthFunc(s.LEQUAL);break;case Io:s.depthFunc(s.EQUAL);break;case Po:s.depthFunc(s.GEQUAL);break;case Lo:s.depthFunc(s.GREATER);break;case Do:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=fe}},setLocked:function(fe){D=fe},setClear:function(fe){pe!==fe&&(he&&(fe=1-fe),s.clearDepth(fe),pe=fe)},reset:function(){D=!1,W=null,K=null,pe=null,he=!1}}}function i(){let D=!1,he=null,W=null,K=null,pe=null,fe=null,ze=null,lt=null,Tt=null;return{setTest:function(tt){D||(tt?re(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(tt){he!==tt&&!D&&(s.stencilMask(tt),he=tt)},setFunc:function(tt,nn,bn){(W!==tt||K!==nn||pe!==bn)&&(s.stencilFunc(tt,nn,bn),W=tt,K=nn,pe=bn)},setOp:function(tt,nn,bn){(fe!==tt||ze!==nn||lt!==bn)&&(s.stencilOp(tt,nn,bn),fe=tt,ze=nn,lt=bn)},setLocked:function(tt){D=tt},setClear:function(tt){Tt!==tt&&(s.clearStencil(tt),Tt=tt)},reset:function(){D=!1,he=null,W=null,K=null,pe=null,fe=null,ze=null,lt=null,Tt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,b=null,y=null,P=null,w=null,R=new Ie(0,0,0),L=0,S=!1,v=null,I=null,H=null,O=null,k=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ne=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=ne>=1):G.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=ne>=2);let ae=null,me={},Se=s.getParameter(s.SCISSOR_BOX),Oe=s.getParameter(s.VIEWPORT),je=new Je().fromArray(Se),Y=new Je().fromArray(Oe);function se(D,he,W,K){let pe=new Uint8Array(4),fe=s.createTexture();s.bindTexture(D,fe),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<W;ze++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(he,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(he+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return fe}let be={};be[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),be[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),be[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(s.DEPTH_TEST),o.setFunc(ui),Q(!1),_e(xc),re(s.CULL_FACE),T(Bn);function re(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function we(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ye(D,he){return u[D]!==he?(s.bindFramebuffer(D,he),u[D]=he,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=he),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=he),!0):!1}function Ee(D,he){let W=f,K=!1;if(D){W=d.get(he),W===void 0&&(W=[],d.set(he,W));let pe=D.textures;if(W.length!==pe.length||W[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,ze=pe.length;fe<ze;fe++)W[fe]=s.COLOR_ATTACHMENT0+fe;W.length=pe.length,K=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,K=!0);K&&s.drawBuffers(W)}function $e(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let j={[Kn]:s.FUNC_ADD,[Fh]:s.FUNC_SUBTRACT,[Oh]:s.FUNC_REVERSE_SUBTRACT};j[Bh]=s.MIN,j[zh]=s.MAX;let $={[kh]:s.ZERO,[Vh]:s.ONE,[Hh]:s.SRC_COLOR,[to]:s.SRC_ALPHA,[Zh]:s.SRC_ALPHA_SATURATE,[qh]:s.DST_COLOR,[Wh]:s.DST_ALPHA,[Gh]:s.ONE_MINUS_SRC_COLOR,[no]:s.ONE_MINUS_SRC_ALPHA,[Yh]:s.ONE_MINUS_DST_COLOR,[Xh]:s.ONE_MINUS_DST_ALPHA,[Kh]:s.CONSTANT_COLOR,[Jh]:s.ONE_MINUS_CONSTANT_COLOR,[$h]:s.CONSTANT_ALPHA,[jh]:s.ONE_MINUS_CONSTANT_ALPHA};function T(D,he,W,K,pe,fe,ze,lt,Tt,tt){if(D===Bn){_===!0&&(we(s.BLEND),_=!1);return}if(_===!1&&(re(s.BLEND),_=!0),D!==Nh){if(D!==m||tt!==S){if((p!==Kn||y!==Kn)&&(s.blendEquation(s.FUNC_ADD),p=Kn,y=Kn),tt)switch(D){case hi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vc:s.blendFunc(s.ONE,s.ONE);break;case Mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,b=null,P=null,w=null,R.set(0,0,0),L=0,m=D,S=tt}return}pe=pe||he,fe=fe||W,ze=ze||K,(he!==p||pe!==y)&&(s.blendEquationSeparate(j[he],j[pe]),p=he,y=pe),(W!==E||K!==b||fe!==P||ze!==w)&&(s.blendFuncSeparate($[W],$[K],$[fe],$[ze]),E=W,b=K,P=fe,w=ze),(lt.equals(R)===!1||Tt!==L)&&(s.blendColor(lt.r,lt.g,lt.b,Tt),R.copy(lt),L=Tt),m=D,S=!1}function Te(D,he){D.side===Qt?we(s.CULL_FACE):re(s.CULL_FACE);let W=D.side===Nt;he&&(W=!W),Q(W),D.blending===hi&&D.transparent===!1?T(Bn):T(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Pe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function Q(D){v!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),v=D)}function _e(D){D!==Lh?(re(s.CULL_FACE),D!==I&&(D===xc?s.cullFace(s.BACK):D===Dh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),I=D}function ie(D){D!==H&&(V&&s.lineWidth(D),H=D)}function Pe(D,he,W){D?(re(s.POLYGON_OFFSET_FILL),(O!==he||k!==W)&&(s.polygonOffset(he,W),O=he,k=W)):we(s.POLYGON_OFFSET_FILL)}function de(D){D?re(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+Z-1),ae!==D&&(s.activeTexture(D),ae=D)}function x(D,he,W){W===void 0&&(ae===null?W=s.TEXTURE0+Z-1:W=ae);let K=me[W];K===void 0&&(K={type:void 0,texture:void 0},me[W]=K),(K.type!==D||K.texture!==he)&&(ae!==W&&(s.activeTexture(W),ae=W),s.bindTexture(D,he||be[D]),K.type=D,K.texture=he)}function F(){let D=me[ae];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function X(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function We(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(D){je.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),je.copy(D))}function ve(D){Y.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function qe(D,he){let W=l.get(he);W===void 0&&(W=new WeakMap,l.set(he,W));let K=W.get(D);K===void 0&&(K=s.getUniformBlockIndex(he,D.name),W.set(D,K))}function ke(D,he){let K=l.get(he).get(D);c.get(he)!==K&&(s.uniformBlockBinding(he,K,D.__bindingPointIndex),c.set(he,K))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ae=null,me={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,b=null,y=null,P=null,w=null,R=new Ie(0,0,0),L=0,S=!1,v=null,I=null,H=null,O=null,k=null,je.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:we,bindFramebuffer:Ye,drawBuffers:Ee,useProgram:$e,setBlending:T,setMaterial:Te,setFlipSided:Q,setCullFace:_e,setLineWidth:ie,setPolygonOffset:Pe,setScissorTest:de,activeTexture:A,bindTexture:x,unbindTexture:F,compressedTexImage2D:X,compressedTexImage3D:J,texImage2D:ye,texImage3D:Le,updateUBOMapping:qe,uniformBlockBinding:ke,texStorage2D:We,texStorage3D:te,texSubImage2D:q,texSubImage3D:Ae,compressedTexSubImage2D:le,compressedTexSubImage3D:ge,scissor:De,viewport:ve,reset:rt}}function fx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return f?new OffscreenCanvas(A,x):Ji("canvas")}function _(A,x,F){let X=1,J=de(A);if((J.width>F||J.height>F)&&(X=F/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(X*J.width),Ae=Math.floor(X*J.height);u===void 0&&(u=g(q,Ae));let le=x?g(q,Ae):u;return le.width=q,le.height=Ae,le.getContext("2d").drawImage(A,0,0,q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+Ae+")."),le}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,x,F,X,J=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=x;if(x===s.RED&&(F===s.FLOAT&&(q=s.R32F),F===s.HALF_FLOAT&&(q=s.R16F),F===s.UNSIGNED_BYTE&&(q=s.R8)),x===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.R8UI),F===s.UNSIGNED_SHORT&&(q=s.R16UI),F===s.UNSIGNED_INT&&(q=s.R32UI),F===s.BYTE&&(q=s.R8I),F===s.SHORT&&(q=s.R16I),F===s.INT&&(q=s.R32I)),x===s.RG&&(F===s.FLOAT&&(q=s.RG32F),F===s.HALF_FLOAT&&(q=s.RG16F),F===s.UNSIGNED_BYTE&&(q=s.RG8)),x===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RG8UI),F===s.UNSIGNED_SHORT&&(q=s.RG16UI),F===s.UNSIGNED_INT&&(q=s.RG32UI),F===s.BYTE&&(q=s.RG8I),F===s.SHORT&&(q=s.RG16I),F===s.INT&&(q=s.RG32I)),x===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGB8UI),F===s.UNSIGNED_SHORT&&(q=s.RGB16UI),F===s.UNSIGNED_INT&&(q=s.RGB32UI),F===s.BYTE&&(q=s.RGB8I),F===s.SHORT&&(q=s.RGB16I),F===s.INT&&(q=s.RGB32I)),x===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),F===s.UNSIGNED_INT&&(q=s.RGBA32UI),F===s.BYTE&&(q=s.RGBA8I),F===s.SHORT&&(q=s.RGBA16I),F===s.INT&&(q=s.RGBA32I)),x===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),x===s.RGBA){let Ae=J?Ds:Xe.getTransfer(X);F===s.FLOAT&&(q=s.RGBA32F),F===s.HALF_FLOAT&&(q=s.RGBA16F),F===s.UNSIGNED_BYTE&&(q=Ae===it?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(A,x){let F;return A?x===null||x===Qn||x===Ti?F=s.DEPTH24_STENCIL8:x===en?F=s.DEPTH32F_STENCIL8:x===ds&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Qn||x===Ti?F=s.DEPTH_COMPONENT24:x===en?F=s.DEPTH_COMPONENT32F:x===ds&&(F=s.DEPTH_COMPONENT16),F}function P(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==bt&&A.minFilter!==Dt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function w(A){let x=A.target;x.removeEventListener("dispose",w),L(x),x.isVideoTexture&&h.delete(x)}function R(A){let x=A.target;x.removeEventListener("dispose",R),v(x)}function L(A){let x=n.get(A);if(x.__webglInit===void 0)return;let F=A.source,X=d.get(F);if(X){let J=X[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(A),Object.keys(X).length===0&&d.delete(F)}n.remove(A)}function S(A){let x=n.get(A);s.deleteTexture(x.__webglTexture);let F=A.source,X=d.get(F);delete X[x.__cacheKey],o.memory.textures--}function v(A){let x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let J=0;J<x.__webglFramebuffer[X].length;J++)s.deleteFramebuffer(x.__webglFramebuffer[X][J]);else s.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)s.deleteFramebuffer(x.__webglFramebuffer[X]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=A.textures;for(let X=0,J=F.length;X<J;X++){let q=n.get(F[X]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(F[X])}n.remove(A)}let I=0;function H(){I=0}function O(){let A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A}function k(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Z(A,x){let F=n.get(A);if(A.isVideoTexture&&ie(A),A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){let X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,A,x);return}}t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+x)}function V(A,x){let F=n.get(A);if(A.version>0&&F.__version!==A.version){Y(F,A,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+x)}function ne(A,x){let F=n.get(A);if(A.version>0&&F.__version!==A.version){Y(F,A,x);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+x)}function G(A,x){let F=n.get(A);if(A.version>0&&F.__version!==A.version){se(F,A,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+x)}let ae={[Jn]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[Ki]:s.MIRRORED_REPEAT},me={[bt]:s.NEAREST,[Fo]:s.NEAREST_MIPMAP_NEAREST,[Ai]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[us]:s.LINEAR_MIPMAP_NEAREST,[un]:s.LINEAR_MIPMAP_LINEAR},Se={[du]:s.NEVER,[xu]:s.ALWAYS,[fu]:s.LESS,[Fc]:s.LEQUAL,[pu]:s.EQUAL,[_u]:s.GEQUAL,[mu]:s.GREATER,[gu]:s.NOTEQUAL};function Oe(A,x){if(x.type===en&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Dt||x.magFilter===us||x.magFilter===Ai||x.magFilter===un||x.minFilter===Dt||x.minFilter===us||x.minFilter===Ai||x.minFilter===un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,ae[x.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ae[x.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ae[x.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,me[x.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,me[x.minFilter]),x.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===bt||x.minFilter!==Ai&&x.minFilter!==un||x.type===en&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function je(A,x){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",w));let X=x.source,J=d.get(X);J===void 0&&(J={},d.set(X,J));let q=k(x);if(q!==A.__cacheKey){J[q]===void 0&&(J[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),J[q].usedTimes++;let Ae=J[A.__cacheKey];Ae!==void 0&&(J[A.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(x)),A.__cacheKey=q,A.__webglTexture=J[q].texture}return F}function Y(A,x,F){let X=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=s.TEXTURE_3D);let J=je(A,x),q=x.source;t.bindTexture(X,A.__webglTexture,s.TEXTURE0+F);let Ae=n.get(q);if(q.version!==Ae.__version||J===!0){t.activeTexture(s.TEXTURE0+F);let le=Xe.getPrimaries(Xe.workingColorSpace),ge=x.colorSpace===kn?null:Xe.getPrimaries(x.colorSpace),We=x.colorSpace===kn||le===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let te=_(x.image,!1,i.maxTextureSize);te=Pe(x,te);let ye=r.convert(x.format,x.colorSpace),Le=r.convert(x.type),De=b(x.internalFormat,ye,Le,x.colorSpace,x.isVideoTexture);Oe(X,x);let ve,qe=x.mipmaps,ke=x.isVideoTexture!==!0,rt=Ae.__version===void 0||J===!0,D=q.dataReady,he=P(x,te);if(x.isDepthTexture)De=y(x.format===di,x.type),rt&&(ke?t.texStorage2D(s.TEXTURE_2D,1,De,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,De,te.width,te.height,0,ye,Le,null));else if(x.isDataTexture)if(qe.length>0){ke&&rt&&t.texStorage2D(s.TEXTURE_2D,he,De,qe[0].width,qe[0].height);for(let W=0,K=qe.length;W<K;W++)ve=qe[W],ke?D&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ve.width,ve.height,ye,Le,ve.data):t.texImage2D(s.TEXTURE_2D,W,De,ve.width,ve.height,0,ye,Le,ve.data);x.generateMipmaps=!1}else ke?(rt&&t.texStorage2D(s.TEXTURE_2D,he,De,te.width,te.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,te.width,te.height,ye,Le,te.data)):t.texImage2D(s.TEXTURE_2D,0,De,te.width,te.height,0,ye,Le,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ke&&rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,he,De,qe[0].width,qe[0].height,te.depth);for(let W=0,K=qe.length;W<K;W++)if(ve=qe[W],x.format!==Yt)if(ye!==null)if(ke){if(D)if(x.layerUpdates.size>0){let pe=Xc(ve.width,ve.height,x.format,x.type);for(let fe of x.layerUpdates){let ze=ve.data.subarray(fe*pe/ve.data.BYTES_PER_ELEMENT,(fe+1)*pe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,fe,ve.width,ve.height,1,ye,ze)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ve.width,ve.height,te.depth,ye,ve.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,De,ve.width,ve.height,te.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ve.width,ve.height,te.depth,ye,Le,ve.data):t.texImage3D(s.TEXTURE_2D_ARRAY,W,De,ve.width,ve.height,te.depth,0,ye,Le,ve.data)}else{ke&&rt&&t.texStorage2D(s.TEXTURE_2D,he,De,qe[0].width,qe[0].height);for(let W=0,K=qe.length;W<K;W++)ve=qe[W],x.format!==Yt?ye!==null?ke?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(s.TEXTURE_2D,W,De,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?D&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ve.width,ve.height,ye,Le,ve.data):t.texImage2D(s.TEXTURE_2D,W,De,ve.width,ve.height,0,ye,Le,ve.data)}else if(x.isDataArrayTexture)if(ke){if(rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,he,De,te.width,te.height,te.depth),D)if(x.layerUpdates.size>0){let W=Xc(te.width,te.height,x.format,x.type);for(let K of x.layerUpdates){let pe=te.data.subarray(K*W/te.data.BYTES_PER_ELEMENT,(K+1)*W/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,te.width,te.height,1,ye,Le,pe)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,Le,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,te.width,te.height,te.depth,0,ye,Le,te.data);else if(x.isData3DTexture)ke?(rt&&t.texStorage3D(s.TEXTURE_3D,he,De,te.width,te.height,te.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,Le,te.data)):t.texImage3D(s.TEXTURE_3D,0,De,te.width,te.height,te.depth,0,ye,Le,te.data);else if(x.isFramebufferTexture){if(rt)if(ke)t.texStorage2D(s.TEXTURE_2D,he,De,te.width,te.height);else{let W=te.width,K=te.height;for(let pe=0;pe<he;pe++)t.texImage2D(s.TEXTURE_2D,pe,De,W,K,0,ye,Le,null),W>>=1,K>>=1}}else if(qe.length>0){if(ke&&rt){let W=de(qe[0]);t.texStorage2D(s.TEXTURE_2D,he,De,W.width,W.height)}for(let W=0,K=qe.length;W<K;W++)ve=qe[W],ke?D&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ye,Le,ve):t.texImage2D(s.TEXTURE_2D,W,De,ye,Le,ve);x.generateMipmaps=!1}else if(ke){if(rt){let W=de(te);t.texStorage2D(s.TEXTURE_2D,he,De,W.width,W.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,Le,te)}else t.texImage2D(s.TEXTURE_2D,0,De,ye,Le,te);m(x)&&p(X),Ae.__version=q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function se(A,x,F){if(x.image.length!==6)return;let X=je(A,x),J=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+F);let q=n.get(J);if(J.version!==q.__version||X===!0){t.activeTexture(s.TEXTURE0+F);let Ae=Xe.getPrimaries(Xe.workingColorSpace),le=x.colorSpace===kn?null:Xe.getPrimaries(x.colorSpace),ge=x.colorSpace===kn||Ae===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let We=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,ye=[];for(let K=0;K<6;K++)!We&&!te?ye[K]=_(x.image[K],!0,i.maxCubemapSize):ye[K]=te?x.image[K].image:x.image[K],ye[K]=Pe(x,ye[K]);let Le=ye[0],De=r.convert(x.format,x.colorSpace),ve=r.convert(x.type),qe=b(x.internalFormat,De,ve,x.colorSpace),ke=x.isVideoTexture!==!0,rt=q.__version===void 0||X===!0,D=J.dataReady,he=P(x,Le);Oe(s.TEXTURE_CUBE_MAP,x);let W;if(We){ke&&rt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,he,qe,Le.width,Le.height);for(let K=0;K<6;K++){W=ye[K].mipmaps;for(let pe=0;pe<W.length;pe++){let fe=W[pe];x.format!==Yt?De!==null?ke?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,0,0,fe.width,fe.height,De,fe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,qe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,0,0,fe.width,fe.height,De,ve,fe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,qe,fe.width,fe.height,0,De,ve,fe.data)}}}else{if(W=x.mipmaps,ke&&rt){W.length>0&&he++;let K=de(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,he,qe,K.width,K.height)}for(let K=0;K<6;K++)if(te){ke?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ye[K].width,ye[K].height,De,ve,ye[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qe,ye[K].width,ye[K].height,0,De,ve,ye[K].data);for(let pe=0;pe<W.length;pe++){let ze=W[pe].image[K].image;ke?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,0,0,ze.width,ze.height,De,ve,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,qe,ze.width,ze.height,0,De,ve,ze.data)}}else{ke?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,De,ve,ye[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qe,De,ve,ye[K]);for(let pe=0;pe<W.length;pe++){let fe=W[pe];ke?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,0,0,De,ve,fe.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,qe,De,ve,fe.image[K])}}}m(x)&&p(s.TEXTURE_CUBE_MAP),q.__version=J.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function be(A,x,F,X,J,q){let Ae=r.convert(F.format,F.colorSpace),le=r.convert(F.type),ge=b(F.internalFormat,Ae,le,F.colorSpace),We=n.get(x),te=n.get(F);if(te.__renderTarget=x,!We.__hasExternalTextures){let ye=Math.max(1,x.width>>q),Le=Math.max(1,x.height>>q);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,q,ge,ye,Le,x.depth,0,Ae,le,null):t.texImage2D(J,q,ge,ye,Le,0,Ae,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),_e(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,J,te.__webglTexture,0,Q(x)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,J,te.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(A,x,F){if(s.bindRenderbuffer(s.RENDERBUFFER,A),x.depthBuffer){let X=x.depthTexture,J=X&&X.isDepthTexture?X.type:null,q=y(x.stencilBuffer,J),Ae=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=Q(x);_e(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,q,x.width,x.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,q,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,q,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,A)}else{let X=x.textures;for(let J=0;J<X.length;J++){let q=X[J],Ae=r.convert(q.format,q.colorSpace),le=r.convert(q.type),ge=b(q.internalFormat,Ae,le,q.colorSpace),We=Q(x);F&&_e(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,We,ge,x.width,x.height):_e(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We,ge,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ge,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);let J=X.__webglTexture,q=Q(x);if(x.depthTexture.format===li)_e(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(x.depthTexture.format===di)_e(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ye(A){let x=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let X=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=X}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");we(x.__webglFramebuffer,A)}else if(F){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=s.createRenderbuffer(),re(x.__webglDepthbuffer[X],A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),re(x.__webglDepthbuffer,A,!1);else{let X=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,J)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(A,x,F){let X=n.get(A);x!==void 0&&be(X.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Ye(A)}function $e(A){let x=A.texture,F=n.get(A),X=n.get(x);A.addEventListener("dispose",R);let J=A.textures,q=A.isWebGLCubeRenderTarget===!0,Ae=J.length>1;if(Ae||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=x.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[le]=[];for(let ge=0;ge<x.mipmaps.length;ge++)F.__webglFramebuffer[le][ge]=s.createFramebuffer()}else F.__webglFramebuffer[le]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let le=0;le<x.mipmaps.length;le++)F.__webglFramebuffer[le]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let le=0,ge=J.length;le<ge;le++){let We=n.get(J[le]);We.__webglTexture===void 0&&(We.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&_e(A)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let le=0;le<J.length;le++){let ge=J[le];F.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[le]);let We=r.convert(ge.format,ge.colorSpace),te=r.convert(ge.type),ye=b(ge.internalFormat,We,te,ge.colorSpace,A.isXRRenderTarget===!0),Le=Q(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,ye,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,F.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),re(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Oe(s.TEXTURE_CUBE_MAP,x);for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)be(F.__webglFramebuffer[le][ge],A,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ge);else be(F.__webglFramebuffer[le],A,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(x)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let le=0,ge=J.length;le<ge;le++){let We=J[le],te=n.get(We);t.bindTexture(s.TEXTURE_2D,te.__webglTexture),Oe(s.TEXTURE_2D,We),be(F.__webglFramebuffer,A,We,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,0),m(We)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(le=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,X.__webglTexture),Oe(le,x),x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)be(F.__webglFramebuffer[ge],A,x,s.COLOR_ATTACHMENT0,le,ge);else be(F.__webglFramebuffer,A,x,s.COLOR_ATTACHMENT0,le,0);m(x)&&p(le),t.unbindTexture()}A.depthBuffer&&Ye(A)}function j(A){let x=A.textures;for(let F=0,X=x.length;F<X;F++){let J=x[F];if(m(J)){let q=E(A),Ae=n.get(J).__webglTexture;t.bindTexture(q,Ae),p(q),t.unbindTexture()}}}let $=[],T=[];function Te(A){if(A.samples>0){if(_e(A)===!1){let x=A.textures,F=A.width,X=A.height,J=s.COLOR_BUFFER_BIT,q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=n.get(A),le=x.length>1;if(le)for(let ge=0;ge<x.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ge=0;ge<x.length;ge++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[ge]);let We=n.get(x[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,We,0)}s.blitFramebuffer(0,0,F,X,0,0,F,X,J,s.NEAREST),c===!0&&($.length=0,T.length=0,$.push(s.COLOR_ATTACHMENT0+ge),A.depthBuffer&&A.resolveDepthBuffer===!1&&($.push(q),T.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,T)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let ge=0;ge<x.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[ge]);let We=n.get(x[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,We,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let x=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Q(A){return Math.min(i.maxSamples,A.samples)}function _e(A){let x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ie(A){let x=o.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Pe(A,x){let F=A.colorSpace,X=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==At&&F!==kn&&(Xe.getTransfer(F)===it?(X!==Yt||J!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function de(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=V,this.setTexture3D=ne,this.setTextureCube=G,this.rebindTextures=Ee,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=be,this.useMultisampledRTT=_e}function px(s,e){function t(n,i=kn){let r,o=Xe.getTransfer(i);if(n===Mn)return s.UNSIGNED_BYTE;if(n===Bo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return s.BYTE;if(n===Ec)return s.SHORT;if(n===ds)return s.UNSIGNED_SHORT;if(n===Oo)return s.INT;if(n===Qn)return s.UNSIGNED_INT;if(n===en)return s.FLOAT;if(n===fs)return s.HALF_FLOAT;if(n===Rc)return s.ALPHA;if(n===Cc)return s.RGB;if(n===Yt)return s.RGBA;if(n===Ic)return s.LUMINANCE;if(n===Pc)return s.LUMINANCE_ALPHA;if(n===li)return s.DEPTH_COMPONENT;if(n===di)return s.DEPTH_STENCIL;if(n===ko)return s.RED;if(n===Vo)return s.RED_INTEGER;if(n===Lc)return s.RG;if(n===Ho)return s.RG_INTEGER;if(n===Go)return s.RGBA_INTEGER;if(n===_r||n===xr||n===yr||n===vr)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Ko||n===Jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Ko)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===jo||n===Qo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ea)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===na)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ia)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ra)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===aa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ca)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ha)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mr||n===ua||n===da)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mr)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===fa||n===pa||n===ma)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ti?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new gt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rl=class extends Ln{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new sl,m=t.getContextAttributes(),p=null,E=null,b=[],y=[],P=new oe,w=null,R=new Mt;R.viewport=new Je;let L=new Mt;L.viewport=new Je;let S=[R,L],v=new Eo,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=b[Y];return se===void 0&&(se=new es,b[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=b[Y];return se===void 0&&(se=new es,b[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=b[Y];return se===void 0&&(se=new es,b[Y]=se),se.getHandSpace()};function O(Y){let se=y.indexOf(Y.inputSource);if(se===-1)return;let be=b[se];be!==void 0&&(be.update(Y.inputSource,Y.frame,l||o),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<b.length;Y++){let se=y[Y];se!==null&&(y[Y]=null,b[Y].disconnect(se))}I=null,H=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,E=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",k),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,re=null,we=null;m.depth&&(we=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=m.stencil?di:li,re=m.stencil?Ti:Qn);let Ye={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ye),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new mn(d.textureWidth,d.textureHeight,{format:Yt,type:Mn,depthTexture:new Ks(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new mn(f.framebufferWidth,f.framebufferHeight,{format:Yt,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),je.setContext(i),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(Y){for(let se=0;se<Y.removed.length;se++){let be=Y.removed[se],re=y.indexOf(be);re>=0&&(y[re]=null,b[re].disconnect(be))}for(let se=0;se<Y.added.length;se++){let be=Y.added[se],re=y.indexOf(be);if(re===-1){for(let Ye=0;Ye<b.length;Ye++)if(Ye>=y.length){y.push(be),re=Ye;break}else if(y[Ye]===null){y[Ye]=be,re=Ye;break}if(re===-1)break}let we=b[re];we&&we.connect(be)}}let V=new C,ne=new C;function G(Y,se,be){V.setFromMatrixPosition(se.matrixWorld),ne.setFromMatrixPosition(be.matrixWorld);let re=V.distanceTo(ne),we=se.projectionMatrix.elements,Ye=be.projectionMatrix.elements,Ee=we[14]/(we[10]-1),$e=we[14]/(we[10]+1),j=(we[9]+1)/we[5],$=(we[9]-1)/we[5],T=(we[8]-1)/we[0],Te=(Ye[8]+1)/Ye[0],Q=Ee*T,_e=Ee*Te,ie=re/(-T+Te),Pe=ie*-T;if(se.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Pe),Y.translateZ(ie),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),we[10]===-1)Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let de=Ee+ie,A=$e+ie,x=Q-Pe,F=_e+(re-Pe),X=j*$e/A*de,J=$*$e/A*de;Y.projectionMatrix.makePerspective(x,F,X,J,de,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ae(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let se=Y.near,be=Y.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(be=_.depthFar)),v.near=L.near=R.near=se,v.far=L.far=R.far=be,(I!==v.near||H!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,H=v.far),R.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,v.layers.mask=R.layers.mask|L.layers.mask;let re=Y.parent,we=v.cameras;ae(v,re);for(let Ye=0;Ye<we.length;Ye++)ae(we[Ye],re);we.length===2?G(v,R,L):v.projectionMatrix.copy(R.projectionMatrix),me(Y,v,re)};function me(Y,se,be){be===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=mi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Se=null;function Oe(Y,se){if(h=se.getViewerPose(l||o),g=se,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let re=!1;be.length!==v.cameras.length&&(v.cameras.length=0,re=!0);for(let Ee=0;Ee<be.length;Ee++){let $e=be[Ee],j=null;if(f!==null)j=f.getViewport($e);else{let T=u.getViewSubImage(d,$e);j=T.viewport,Ee===0&&(e.setRenderTargetTextures(E,T.colorTexture,d.ignoreDepthValues?void 0:T.depthStencilTexture),e.setRenderTarget(E))}let $=S[Ee];$===void 0&&($=new Mt,$.layers.enable(Ee),$.viewport=new Je,S[Ee]=$),$.matrix.fromArray($e.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray($e.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(j.x,j.y,j.width,j.height),Ee===0&&(v.matrix.copy($.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),re===!0&&v.cameras.push($)}let we=i.enabledFeatures;if(we&&we.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){let Ee=u.getDepthInformation(be[0]);Ee&&Ee.isValid&&Ee.texture&&_.init(e,Ee,i.renderState)}}for(let be=0;be<b.length;be++){let re=y[be],we=b[be];re!==null&&we!==void 0&&we.update(re,se,l||o)}Se&&Se(Y,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let je=new Qu;je.setAnimationLoop(Oe),this.setAnimationLoop=function(Y){Se=Y},this.dispose=function(){}}},Ri=new ln,_x=new Fe;function xx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,E,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),b=E.envMap,y=E.envMapRotation;b&&(m.envMap.value=b,Ri.copy(y),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),m.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(Ri)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yx(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){let y=b.program;n.uniformBlockBinding(E,y)}function l(E,b){let y=i[E.id];y===void 0&&(g(E),y=h(E),i[E.id]=y,E.addEventListener("dispose",m));let P=b.program;n.updateUBOMapping(E,P);let w=e.render.frame;r[E.id]!==w&&(d(E),r[E.id]=w)}function h(E){let b=u();E.__bindingPointIndex=b;let y=s.createBuffer(),P=E.__size,w=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,P,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,y),y}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let b=i[E.id],y=E.uniforms,P=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let w=0,R=y.length;w<R;w++){let L=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,v=L.length;S<v;S++){let I=L[S];if(f(I,w,S,P)===!0){let H=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],k=0;for(let Z=0;Z<O.length;Z++){let V=O[Z],ne=_(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,H+k,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,k),k+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,b,y,P){let w=E.value,R=b+"_"+y;if(P[R]===void 0)return typeof w=="number"||typeof w=="boolean"?P[R]=w:P[R]=w.clone(),!0;{let L=P[R];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return P[R]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(E){let b=E.uniforms,y=0,P=16;for(let R=0,L=b.length;R<L;R++){let S=Array.isArray(b[R])?b[R]:[b[R]];for(let v=0,I=S.length;v<I;v++){let H=S[v],O=Array.isArray(H.value)?H.value:[H.value];for(let k=0,Z=O.length;k<Z;k++){let V=O[k],ne=_(V),G=y%P,ae=G%ne.boundary,me=G+ae;y+=ae,me!==0&&P-me<ne.storage&&(y+=P-me),H.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=ne.storage}}}let w=y%P;return w>0&&(y+=P-w),E.__size=y,E.__cache={},this}function _(E){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){let b=E.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let E in i)s.deleteBuffer(i[E]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ma=class{constructor(e={}){let{canvas:t=yu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this.toneMapping=zn,this.toneMappingExposure=1;let y=this,P=!1,w=0,R=0,L=null,S=-1,v=null,I=new Je,H=new Je,O=null,k=new Ie(0),Z=0,V=t.width,ne=t.height,G=1,ae=null,me=null,Se=new Je(0,0,V,ne),Oe=new Je(0,0,V,ne),je=!1,Y=new ss,se=!1,be=!1;this.transmissionResolutionScale=1;let re=new Fe,we=new Fe,Ye=new C,Ee=new Je,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function $(){return L===null?G:1}let T=n;function Te(M,U){return t.getContext(M,U)}try{let M={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),T===null){let U="webgl2";if(T=Te(U,M),T===null)throw Te(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Q,_e,ie,Pe,de,A,x,F,X,J,q,Ae,le,ge,We,te,ye,Le,De,ve,qe,ke,rt,D;function he(){Q=new Og(T),Q.init(),ke=new px(T,Q),_e=new Ig(T,Q,e,ke),ie=new dx(T,Q),_e.reverseDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),Pe=new kg(T),de=new Q_,A=new fx(T,Q,ie,de,_e,ke,Pe),x=new Lg(y),F=new Fg(y),X=new qf(T),rt=new Rg(T,X),J=new Bg(T,X,Pe,rt),q=new Hg(T,J,X,Pe),De=new Vg(T,_e,A),te=new Pg(de),Ae=new j_(y,x,F,Q,_e,rt,te),le=new xx(y,de),ge=new tx,We=new ax(Q),Le=new wg(y,x,F,ie,q,f,c),ye=new hx(y,q,_e),D=new yx(T,Pe,_e,ie),ve=new Cg(T,Q,Pe),qe=new zg(T,Q,Pe),Pe.programs=Ae.programs,y.capabilities=_e,y.extensions=Q,y.properties=de,y.renderLists=ge,y.shadowMap=ye,y.state=ie,y.info=Pe}he();let W=new rl(y,T);this.xr=W,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let M=Q.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Q.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(V,ne,!1))},this.getSize=function(M){return M.set(V,ne)},this.setSize=function(M,U,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=M,ne=U,t.width=Math.floor(M*G),t.height=Math.floor(U*G),B===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(V*G,ne*G).floor()},this.setDrawingBufferSize=function(M,U,B){V=M,ne=U,G=B,t.width=Math.floor(M*B),t.height=Math.floor(U*B),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(Se)},this.setViewport=function(M,U,B,z){M.isVector4?Se.set(M.x,M.y,M.z,M.w):Se.set(M,U,B,z),ie.viewport(I.copy(Se).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Oe)},this.setScissor=function(M,U,B,z){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,U,B,z),ie.scissor(H.copy(Oe).multiplyScalar(G).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(M){ie.setScissorTest(je=M)},this.setOpaqueSort=function(M){ae=M},this.setTransparentSort=function(M){me=M},this.getClearColor=function(M){return M.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,B=!0){let z=0;if(M){let N=!1;if(L!==null){let ee=L.texture.format;N=ee===Go||ee===Ho||ee===Vo}if(N){let ee=L.texture.type,ue=ee===Mn||ee===Qn||ee===ds||ee===Ti||ee===Bo||ee===zo,xe=Le.getClearColor(),Me=Le.getClearAlpha(),Ue=xe.r,Ne=xe.g,Re=xe.b;ue?(g[0]=Ue,g[1]=Ne,g[2]=Re,g[3]=Me,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=Ue,_[1]=Ne,_[2]=Re,_[3]=Me,T.clearBufferiv(T.COLOR,0,_))}else z|=T.COLOR_BUFFER_BIT}U&&(z|=T.DEPTH_BUFFER_BIT),B&&(z|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Le.dispose(),ge.dispose(),We.dispose(),de.dispose(),x.dispose(),F.dispose(),q.dispose(),rt.dispose(),D.dispose(),Ae.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ol),W.removeEventListener("sessionend",Bl),ni.stop()};function K(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let M=Pe.autoReset,U=ye.enabled,B=ye.autoUpdate,z=ye.needsUpdate,N=ye.type;he(),Pe.autoReset=M,ye.enabled=U,ye.autoUpdate=B,ye.needsUpdate=z,ye.type=N}function fe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ze(M){let U=M.target;U.removeEventListener("dispose",ze),lt(U)}function lt(M){Tt(M),de.remove(M)}function Tt(M){let U=de.get(M).programs;U!==void 0&&(U.forEach(function(B){Ae.releaseProgram(B)}),M.isShaderMaterial&&Ae.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,B,z,N,ee){U===null&&(U=$e);let ue=N.isMesh&&N.matrixWorld.determinant()<0,xe=ld(M,U,B,z,N);ie.setMaterial(z,ue);let Me=B.index,Ue=1;if(z.wireframe===!0){if(Me=J.getWireframeAttribute(B),Me===void 0)return;Ue=2}let Ne=B.drawRange,Re=B.attributes.position,Ze=Ne.start*Ue,Qe=(Ne.start+Ne.count)*Ue;ee!==null&&(Ze=Math.max(Ze,ee.start*Ue),Qe=Math.min(Qe,(ee.start+ee.count)*Ue)),Me!==null?(Ze=Math.max(Ze,0),Qe=Math.min(Qe,Me.count)):Re!=null&&(Ze=Math.max(Ze,0),Qe=Math.min(Qe,Re.count));let ft=Qe-Ze;if(ft<0||ft===1/0)return;rt.setup(N,z,xe,B,Me);let ht,Ke=ve;if(Me!==null&&(ht=X.get(Me),Ke=qe,Ke.setIndex(ht)),N.isMesh)z.wireframe===!0?(ie.setLineWidth(z.wireframeLinewidth*$()),Ke.setMode(T.LINES)):Ke.setMode(T.TRIANGLES);else if(N.isLine){let Ce=z.linewidth;Ce===void 0&&(Ce=1),ie.setLineWidth(Ce*$()),N.isLineSegments?Ke.setMode(T.LINES):N.isLineLoop?Ke.setMode(T.LINE_LOOP):Ke.setMode(T.LINE_STRIP)}else N.isPoints?Ke.setMode(T.POINTS):N.isSprite&&Ke.setMode(T.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ei("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ke.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Ke.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ce=N._multiDrawStarts,St=N._multiDrawCounts,et=N._multiDrawCount,sn=Me?X.get(Me).bytesPerElement:1,Li=de.get(z).currentProgram.getUniforms();for(let zt=0;zt<et;zt++)Li.setValue(T,"_gl_DrawID",zt),Ke.render(Ce[zt]/sn,St[zt])}else if(N.isInstancedMesh)Ke.renderInstances(Ze,ft,N.count);else if(B.isInstancedBufferGeometry){let Ce=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,St=Math.min(B.instanceCount,Ce);Ke.renderInstances(Ze,ft,St)}else Ke.render(Ze,ft)};function tt(M,U,B){M.transparent===!0&&M.side===Qt&&M.forceSinglePass===!1?(M.side=Nt,M.needsUpdate=!0,Er(M,U,B),M.side=Gt,M.needsUpdate=!0,Er(M,U,B),M.side=Qt):Er(M,U,B)}this.compile=function(M,U,B=null){B===null&&(B=M),p=We.get(B),p.init(U),b.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),M!==B&&M.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let z=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ee=N.material;if(ee)if(Array.isArray(ee))for(let ue=0;ue<ee.length;ue++){let xe=ee[ue];tt(xe,B,N),z.add(xe)}else tt(ee,B,N),z.add(ee)}),p=b.pop(),z},this.compileAsync=function(M,U,B=null){let z=this.compile(M,U,B);return new Promise(N=>{function ee(){if(z.forEach(function(ue){de.get(ue).currentProgram.isReady()&&z.delete(ue)}),z.size===0){N(M);return}setTimeout(ee,10)}Q.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let nn=null;function bn(M){nn&&nn(M)}function Ol(){ni.stop()}function Bl(){ni.start()}let ni=new Qu;ni.setAnimationLoop(bn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(M){nn=M,W.setAnimationLoop(M),M===null?ni.stop():ni.start()},W.addEventListener("sessionstart",Ol),W.addEventListener("sessionend",Bl),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,U,L),p=We.get(M,b.length),p.init(U),b.push(p),we.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(we),be=this.localClippingEnabled,se=te.init(this.clippingPlanes,be),m=ge.get(M,E.length),m.init(),E.push(m),W.enabled===!0&&W.isPresenting===!0){let ee=y.xr.getDepthSensingMesh();ee!==null&&Ta(ee,U,-1/0,y.sortObjects)}Ta(M,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ae,me),j=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,j&&Le.addToRenderList(m,M),this.info.render.frame++,se===!0&&te.beginShadows();let B=p.state.shadowsArray;ye.render(B,M,U),se===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let ee=U.cameras;if(N.length>0)for(let ue=0,xe=ee.length;ue<xe;ue++){let Me=ee[ue];kl(z,N,M,Me)}j&&Le.render(M);for(let ue=0,xe=ee.length;ue<xe;ue++){let Me=ee[ue];zl(m,M,Me,Me.viewport)}}else N.length>0&&kl(z,N,M,U),j&&Le.render(M),zl(m,M,U);L!==null&&R===0&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(y,M,U),rt.resetDefaultState(),S=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],se===!0&&te.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Ta(M,U,B,z){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)B=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Y.intersectsSprite(M)){z&&Ee.setFromMatrixPosition(M.matrixWorld).applyMatrix4(we);let ue=q.update(M),xe=M.material;xe.visible&&m.push(M,ue,xe,B,Ee.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Y.intersectsObject(M))){let ue=q.update(M),xe=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ee.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ee.copy(ue.boundingSphere.center)),Ee.applyMatrix4(M.matrixWorld).applyMatrix4(we)),Array.isArray(xe)){let Me=ue.groups;for(let Ue=0,Ne=Me.length;Ue<Ne;Ue++){let Re=Me[Ue],Ze=xe[Re.materialIndex];Ze&&Ze.visible&&m.push(M,ue,Ze,B,Ee.z,Re)}}else xe.visible&&m.push(M,ue,xe,B,Ee.z,null)}}let ee=M.children;for(let ue=0,xe=ee.length;ue<xe;ue++)Ta(ee[ue],U,B,z)}function zl(M,U,B,z){let N=M.opaque,ee=M.transmissive,ue=M.transparent;p.setupLightsView(B),se===!0&&te.setGlobalState(y.clippingPlanes,B),z&&ie.viewport(I.copy(z)),N.length>0&&Tr(N,U,B),ee.length>0&&Tr(ee,U,B),ue.length>0&&Tr(ue,U,B),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function kl(M,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new mn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?fs:Mn,minFilter:un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let ee=p.state.transmissionRenderTarget[z.id],ue=z.viewport||I;ee.setSize(ue.z*y.transmissionResolutionScale,ue.w*y.transmissionResolutionScale);let xe=y.getRenderTarget();y.setRenderTarget(ee),y.getClearColor(k),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),j&&Le.render(B);let Me=y.toneMapping;y.toneMapping=zn;let Ue=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),se===!0&&te.setGlobalState(y.clippingPlanes,z),Tr(M,B,z),A.updateMultisampleRenderTarget(ee),A.updateRenderTargetMipmap(ee),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Re=0,Ze=U.length;Re<Ze;Re++){let Qe=U[Re],ft=Qe.object,ht=Qe.geometry,Ke=Qe.material,Ce=Qe.group;if(Ke.side===Qt&&ft.layers.test(z.layers)){let St=Ke.side;Ke.side=Nt,Ke.needsUpdate=!0,Vl(ft,B,z,ht,Ke,Ce),Ke.side=St,Ke.needsUpdate=!0,Ne=!0}}Ne===!0&&(A.updateMultisampleRenderTarget(ee),A.updateRenderTargetMipmap(ee))}y.setRenderTarget(xe),y.setClearColor(k,Z),Ue!==void 0&&(z.viewport=Ue),y.toneMapping=Me}function Tr(M,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ee=M.length;N<ee;N++){let ue=M[N],xe=ue.object,Me=ue.geometry,Ue=z===null?ue.material:z,Ne=ue.group;xe.layers.test(B.layers)&&Vl(xe,U,B,Me,Ue,Ne)}}function Vl(M,U,B,z,N,ee){M.onBeforeRender(y,U,B,z,N,ee),M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(y,U,B,z,M,ee),N.transparent===!0&&N.side===Qt&&N.forceSinglePass===!1?(N.side=Nt,N.needsUpdate=!0,y.renderBufferDirect(B,U,z,N,M,ee),N.side=Gt,N.needsUpdate=!0,y.renderBufferDirect(B,U,z,N,M,ee),N.side=Qt):y.renderBufferDirect(B,U,z,N,M,ee),M.onAfterRender(y,U,B,z,N,ee)}function Er(M,U,B){U.isScene!==!0&&(U=$e);let z=de.get(M),N=p.state.lights,ee=p.state.shadowsArray,ue=N.state.version,xe=Ae.getParameters(M,N.state,ee,U,B),Me=Ae.getProgramCacheKey(xe),Ue=z.programs;z.environment=M.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(M.isMeshStandardMaterial?F:x).get(M.envMap||z.environment),z.envMapRotation=z.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ue===void 0&&(M.addEventListener("dispose",ze),Ue=new Map,z.programs=Ue);let Ne=Ue.get(Me);if(Ne!==void 0){if(z.currentProgram===Ne&&z.lightsStateVersion===ue)return Gl(M,xe),Ne}else xe.uniforms=Ae.getUniforms(M),M.onBeforeCompile(xe,y),Ne=Ae.acquireProgram(xe,Me),Ue.set(Me,Ne),z.uniforms=xe.uniforms;let Re=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Re.clippingPlanes=te.uniform),Gl(M,xe),z.needsLights=ud(M),z.lightsStateVersion=ue,z.needsLights&&(Re.ambientLightColor.value=N.state.ambient,Re.lightProbe.value=N.state.probe,Re.directionalLights.value=N.state.directional,Re.directionalLightShadows.value=N.state.directionalShadow,Re.spotLights.value=N.state.spot,Re.spotLightShadows.value=N.state.spotShadow,Re.rectAreaLights.value=N.state.rectArea,Re.ltc_1.value=N.state.rectAreaLTC1,Re.ltc_2.value=N.state.rectAreaLTC2,Re.pointLights.value=N.state.point,Re.pointLightShadows.value=N.state.pointShadow,Re.hemisphereLights.value=N.state.hemi,Re.directionalShadowMap.value=N.state.directionalShadowMap,Re.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Re.spotShadowMap.value=N.state.spotShadowMap,Re.spotLightMatrix.value=N.state.spotLightMatrix,Re.spotLightMap.value=N.state.spotLightMap,Re.pointShadowMap.value=N.state.pointShadowMap,Re.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Ne,z.uniformsList=null,Ne}function Hl(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=_s.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Gl(M,U){let B=de.get(M);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function ld(M,U,B,z,N){U.isScene!==!0&&(U=$e),A.resetTextureUnits();let ee=U.fog,ue=z.isMeshStandardMaterial?U.environment:null,xe=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:At,Me=(z.isMeshStandardMaterial?F:x).get(z.envMap||ue),Ue=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ne=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!B.morphAttributes.position,Ze=!!B.morphAttributes.normal,Qe=!!B.morphAttributes.color,ft=zn;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ft=y.toneMapping);let ht=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ke=ht!==void 0?ht.length:0,Ce=de.get(z),St=p.state.lights;if(se===!0&&(be===!0||M!==v)){let Pt=M===v&&z.id===S;te.setState(z,M,Pt)}let et=!1;z.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==St.state.version||Ce.outputColorSpace!==xe||N.isBatchedMesh&&Ce.batching===!1||!N.isBatchedMesh&&Ce.batching===!0||N.isBatchedMesh&&Ce.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ce.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ce.instancing===!1||!N.isInstancedMesh&&Ce.instancing===!0||N.isSkinnedMesh&&Ce.skinning===!1||!N.isSkinnedMesh&&Ce.skinning===!0||N.isInstancedMesh&&Ce.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ce.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ce.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ce.instancingMorph===!1&&N.morphTexture!==null||Ce.envMap!==Me||z.fog===!0&&Ce.fog!==ee||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==te.numPlanes||Ce.numIntersection!==te.numIntersection)||Ce.vertexAlphas!==Ue||Ce.vertexTangents!==Ne||Ce.morphTargets!==Re||Ce.morphNormals!==Ze||Ce.morphColors!==Qe||Ce.toneMapping!==ft||Ce.morphTargetsCount!==Ke)&&(et=!0):(et=!0,Ce.__version=z.version);let sn=Ce.currentProgram;et===!0&&(sn=Er(z,U,N));let Li=!1,zt=!1,vs=!1,ot=sn.getUniforms(),Zt=Ce.uniforms;if(ie.useProgram(sn.program)&&(Li=!0,zt=!0,vs=!0),z.id!==S&&(S=z.id,zt=!0),Li||v!==M){ie.buffers.depth.getReversed()?(re.copy(M.projectionMatrix),Mu(re),Su(re),ot.setValue(T,"projectionMatrix",re)):ot.setValue(T,"projectionMatrix",M.projectionMatrix),ot.setValue(T,"viewMatrix",M.matrixWorldInverse);let Ft=ot.map.cameraPosition;Ft!==void 0&&Ft.setValue(T,Ye.setFromMatrixPosition(M.matrixWorld)),_e.logarithmicDepthBuffer&&ot.setValue(T,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ot.setValue(T,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,zt=!0,vs=!0)}if(N.isSkinnedMesh){ot.setOptional(T,N,"bindMatrix"),ot.setOptional(T,N,"bindMatrixInverse");let Pt=N.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ot.setValue(T,"boneTexture",Pt.boneTexture,A))}N.isBatchedMesh&&(ot.setOptional(T,N,"batchingTexture"),ot.setValue(T,"batchingTexture",N._matricesTexture,A),ot.setOptional(T,N,"batchingIdTexture"),ot.setValue(T,"batchingIdTexture",N._indirectTexture,A),ot.setOptional(T,N,"batchingColorTexture"),N._colorsTexture!==null&&ot.setValue(T,"batchingColorTexture",N._colorsTexture,A));let Kt=B.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&De.update(N,B,sn),(zt||Ce.receiveShadow!==N.receiveShadow)&&(Ce.receiveShadow=N.receiveShadow,ot.setValue(T,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Zt.envMap.value=Me,Zt.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Zt.envMapIntensity.value=U.environmentIntensity),zt&&(ot.setValue(T,"toneMappingExposure",y.toneMappingExposure),Ce.needsLights&&hd(Zt,vs),ee&&z.fog===!0&&le.refreshFogUniforms(Zt,ee),le.refreshMaterialUniforms(Zt,z,G,ne,p.state.transmissionRenderTarget[M.id]),_s.upload(T,Hl(Ce),Zt,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_s.upload(T,Hl(Ce),Zt,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ot.setValue(T,"center",N.center),ot.setValue(T,"modelViewMatrix",N.modelViewMatrix),ot.setValue(T,"normalMatrix",N.normalMatrix),ot.setValue(T,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Pt=z.uniformsGroups;for(let Ft=0,Ea=Pt.length;Ft<Ea;Ft++){let ii=Pt[Ft];D.update(ii,sn),D.bind(ii,sn)}}return sn}function hd(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function ud(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,U,B){de.get(M.texture).__webglTexture=U,de.get(M.depthTexture).__webglTexture=B;let z=de.get(M);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){let B=de.get(M);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};let dd=T.createFramebuffer();this.setRenderTarget=function(M,U=0,B=0){L=M,w=U,R=B;let z=!0,N=null,ee=!1,ue=!1;if(M){let Me=de.get(M);if(Me.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(T.FRAMEBUFFER,null),z=!1;else if(Me.__webglFramebuffer===void 0)A.setupRenderTarget(M);else if(Me.__hasExternalTextures)A.rebindTextures(M,de.get(M.texture).__webglTexture,de.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Re=M.depthTexture;if(Me.__boundDepthTexture!==Re){if(Re!==null&&de.has(Re)&&(M.width!==Re.image.width||M.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(M)}}let Ue=M.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ue=!0);let Ne=de.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?N=Ne[U][B]:N=Ne[U],ee=!0):M.samples>0&&A.useMultisampledRTT(M)===!1?N=de.get(M).__webglMultisampledFramebuffer:Array.isArray(Ne)?N=Ne[B]:N=Ne,I.copy(M.viewport),H.copy(M.scissor),O=M.scissorTest}else I.copy(Se).multiplyScalar(G).floor(),H.copy(Oe).multiplyScalar(G).floor(),O=je;if(B!==0&&(N=dd),ie.bindFramebuffer(T.FRAMEBUFFER,N)&&z&&ie.drawBuffers(M,N),ie.viewport(I),ie.scissor(H),ie.setScissorTest(O),ee){let Me=de.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,B)}else if(ue){let Me=de.get(M.texture),Ue=U;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Me.__webglTexture,B,Ue)}else if(M!==null&&B!==0){let Me=de.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Me.__webglTexture,B)}S=-1},this.readRenderTargetPixels=function(M,U,B,z,N,ee,ue){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=de.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){ie.bindFramebuffer(T.FRAMEBUFFER,xe);try{let Me=M.texture,Ue=Me.format,Ne=Me.type;if(!_e.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-z&&B>=0&&B<=M.height-N&&T.readPixels(U,B,z,N,ke.convert(Ue),ke.convert(Ne),ee)}finally{let Me=L!==null?de.get(L).__webglFramebuffer:null;ie.bindFramebuffer(T.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(M,U,B,z,N,ee,ue){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=de.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){let Me=M.texture,Ue=Me.format,Ne=Me.type;if(!_e.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-z&&B>=0&&B<=M.height-N){ie.bindFramebuffer(T.FRAMEBUFFER,xe);let Re=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Re),T.bufferData(T.PIXEL_PACK_BUFFER,ee.byteLength,T.STREAM_READ),T.readPixels(U,B,z,N,ke.convert(Ue),ke.convert(Ne),0);let Ze=L!==null?de.get(L).__webglFramebuffer:null;ie.bindFramebuffer(T.FRAMEBUFFER,Ze);let Qe=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await vu(T,Qe,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Re),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ee),T.deleteBuffer(Re),T.deleteSync(Qe),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,B=0){M.isTexture!==!0&&(ei("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);let z=Math.pow(2,-B),N=Math.floor(M.image.width*z),ee=Math.floor(M.image.height*z),ue=U!==null?U.x:0,xe=U!==null?U.y:0;A.setTexture2D(M,0),T.copyTexSubImage2D(T.TEXTURE_2D,B,0,0,ue,xe,N,ee),ie.unbindTexture()};let fd=T.createFramebuffer(),pd=T.createFramebuffer();this.copyTextureToTexture=function(M,U,B=null,z=null,N=0,ee=null){M.isTexture!==!0&&(ei("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,M=arguments[1],U=arguments[2],ee=arguments[3]||0,B=null),ee===null&&(N!==0?(ei("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let ue,xe,Me,Ue,Ne,Re,Ze,Qe,ft,ht=M.isCompressedTexture?M.mipmaps[ee]:M.image;if(B!==null)ue=B.max.x-B.min.x,xe=B.max.y-B.min.y,Me=B.isBox3?B.max.z-B.min.z:1,Ue=B.min.x,Ne=B.min.y,Re=B.isBox3?B.min.z:0;else{let Kt=Math.pow(2,-N);ue=Math.floor(ht.width*Kt),xe=Math.floor(ht.height*Kt),M.isDataArrayTexture?Me=ht.depth:M.isData3DTexture?Me=Math.floor(ht.depth*Kt):Me=1,Ue=0,Ne=0,Re=0}z!==null?(Ze=z.x,Qe=z.y,ft=z.z):(Ze=0,Qe=0,ft=0);let Ke=ke.convert(U.format),Ce=ke.convert(U.type),St;U.isData3DTexture?(A.setTexture3D(U,0),St=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),St=T.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),St=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);let et=T.getParameter(T.UNPACK_ROW_LENGTH),sn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Li=T.getParameter(T.UNPACK_SKIP_PIXELS),zt=T.getParameter(T.UNPACK_SKIP_ROWS),vs=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ht.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ht.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ue),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ne),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Re);let ot=M.isDataArrayTexture||M.isData3DTexture,Zt=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let Kt=de.get(M),Pt=de.get(U),Ft=de.get(Kt.__renderTarget),Ea=de.get(Pt.__renderTarget);ie.bindFramebuffer(T.READ_FRAMEBUFFER,Ft.__webglFramebuffer),ie.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ea.__webglFramebuffer);for(let ii=0;ii<Me;ii++)ot&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,de.get(M).__webglTexture,N,Re+ii),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,de.get(U).__webglTexture,ee,ft+ii)),T.blitFramebuffer(Ue,Ne,ue,xe,Ze,Qe,ue,xe,T.DEPTH_BUFFER_BIT,T.NEAREST);ie.bindFramebuffer(T.READ_FRAMEBUFFER,null),ie.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(N!==0||M.isRenderTargetTexture||de.has(M)){let Kt=de.get(M),Pt=de.get(U);ie.bindFramebuffer(T.READ_FRAMEBUFFER,fd),ie.bindFramebuffer(T.DRAW_FRAMEBUFFER,pd);for(let Ft=0;Ft<Me;Ft++)ot?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Kt.__webglTexture,N,Re+Ft):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Kt.__webglTexture,N),Zt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Pt.__webglTexture,ee,ft+Ft):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Pt.__webglTexture,ee),N!==0?T.blitFramebuffer(Ue,Ne,ue,xe,Ze,Qe,ue,xe,T.COLOR_BUFFER_BIT,T.NEAREST):Zt?T.copyTexSubImage3D(St,ee,Ze,Qe,ft+Ft,Ue,Ne,ue,xe):T.copyTexSubImage2D(St,ee,Ze,Qe,Ue,Ne,ue,xe);ie.bindFramebuffer(T.READ_FRAMEBUFFER,null),ie.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Zt?M.isDataTexture||M.isData3DTexture?T.texSubImage3D(St,ee,Ze,Qe,ft,ue,xe,Me,Ke,Ce,ht.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(St,ee,Ze,Qe,ft,ue,xe,Me,Ke,ht.data):T.texSubImage3D(St,ee,Ze,Qe,ft,ue,xe,Me,Ke,Ce,ht):M.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ee,Ze,Qe,ue,xe,Ke,Ce,ht.data):M.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ee,Ze,Qe,ht.width,ht.height,Ke,ht.data):T.texSubImage2D(T.TEXTURE_2D,ee,Ze,Qe,ue,xe,Ke,Ce,ht);T.pixelStorei(T.UNPACK_ROW_LENGTH,et),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,sn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Li),T.pixelStorei(T.UNPACK_SKIP_ROWS,zt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,vs),ee===0&&U.generateMipmaps&&T.generateMipmap(St),ie.unbindTexture()},this.copyTextureToTexture3D=function(M,U,B=null,z=null,N=0){return M.isTexture!==!0&&(ei("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,M=arguments[2],U=arguments[3],N=arguments[4]||0),ei('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,B,z,N)},this.initRenderTarget=function(M){de.get(M).__webglFramebuffer===void 0&&A.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?A.setTextureCube(M,0):M.isData3DTexture?A.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?A.setTexture2DArray(M,0):A.setTexture2D(M,0),ie.unbindTexture()},this.resetState=function(){w=0,R=0,L=null,ie.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};function al(s,e){if(e===Uc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ps||e===Sr){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ps)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ba=class extends yn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pl(t)}),this.register(function(t){return new ml(t)}),this.register(function(t){return new Al(t)}),this.register(function(t){return new Tl(t)}),this.register(function(t){return new El(t)}),this.register(function(t){return new _l(t)}),this.register(function(t){return new xl(t)}),this.register(function(t){return new yl(t)}),this.register(function(t){return new vl(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new Ml(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new bl(t)}),this.register(function(t){return new Sl(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new wl(t)}),this.register(function(t){return new Rl(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=On.extractUrlBase(e);o=On.resolveURL(l,this.path)}else o=On.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ls(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===cd){try{o[Ge.KHR_BINARY_GLTF]=new Cl(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Ge.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Fl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ge.KHR_MATERIALS_UNLIT:o[u]=new dl;break;case Ge.KHR_DRACO_MESH_COMPRESSION:o[u]=new Il(r,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:o[u]=new Pl;break;case Ge.KHR_MESH_QUANTIZATION:o[u]=new Ll;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function vx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ul=class{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ie(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],At);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Mi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new fr(h),l.distance=u;break;case"spot":l=new dr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Vn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},dl=class{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,n){let i=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],At),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ut))}return Promise.all(i)}},fl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},pl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(a,a)}return Promise.all(r)}},ml=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},gl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},_l=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],At)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},xl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},yl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],At),Promise.all(r)}},vl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ml=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],At),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ut)),Promise.all(r)}},Sl=class{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},bl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Al=class{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Tl=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},El=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wl=class{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Rl=class{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==tn.TRIANGLES&&l.mode!==tn.TRIANGLE_STRIP&&l.mode!==tn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new Fe,m=new C,p=new jt,E=new C(1,1,1),b=new Ws(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&E.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,_.compose(m,p,E));for(let y in c)if(y==="_COLOR_0"){let P=c[y];b.instanceColor=new jn(P.array,P.itemSize,P.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);at.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},cd="glTF",Ar=12,sd={JSON:1313821514,BIN:5130562},Cl=class{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ar),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ar,r=new DataView(e,Ar),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===sd.JSON){let l=new Uint8Array(e,Ar+o,a);this.content=n.decode(l)}else if(c===sd.BIN){let l=Ar+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Il=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Ul[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ul[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=ys[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},a,l,At,d)})})}},Pl=class{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ll=class{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}},Aa=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,E=1-m,b=p-d+u;for(let y=0;y!==a;y++){let P=o[_+y+a],w=o[_+y+c]*h,R=o[g+y+a],L=o[g+y]*h;r[y]=E*P+b*w+m*R+p*L}return r}},Mx=new jt,Dl=class extends Aa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Mx.fromArray(r).normalize().toArray(r),r}},tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rd={9728:bt,9729:Dt,9984:Fo,9985:us,9986:Ai,9987:un},od={33071:fn,33648:Ki,10497:Jn},cl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ul={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ti={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sx={CUBICSPLINE:void 0,LINEAR:pi,STEP:fi},ll={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new yi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gt})),s.DefaultMaterial}function Pi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ax(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Tx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ex(s){let e,t=s.extensions&&s.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hl(t.attributes):e=s.indices+":"+hl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+hl(s.targets[n]);return e}function hl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Nl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Rx=new Fe,Fl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new lr(this.options.manager):this.textureLoader=new pr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ls(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Pi(r,a,i),Vn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(On.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=cl[i.type],a=ys[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new mt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=cl[i.type],l=ys[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(E);b||(_=new l(a,p*f,i.count*f/h),b=new ts(_,f/h),t.cache.add(E,b)),m=new ns(b,c,d%f/h,g)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),m=new mt(_,c,g);if(i.sparse!==void 0){let p=cl.SCALAR,E=ys[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,P=new E(o[1],b,i.sparse.count*p),w=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,L=P.length;R<L;R++){let S=P[R];if(m.setX(S,w[R*c]),c>=2&&m.setY(S,w[R*c+1]),c>=3&&m.setZ(S,w[R*c+2]),c>=4&&m.setW(S,w[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=rd[d.magFilter]||Dt,h.minFilter=rd[d.minFilter]||un,h.wrapS=od[d.wrapS]||Jn,h.wrapT=od[d.wrapT]||Jn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==bt&&h.minFilter!==Dt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new gt(_);m.needsUpdate=!0,d(m)}),t.load(On.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Vn(u,o),u.userData.mimeType=o.mimeType||wx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ge.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new os,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new rs,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return yi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ge.KHR_MATERIALS_UNLIT]){let u=i[Ge.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],At),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,ut)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Qt);let h=r.alphaMode||ll.OPAQUE;if(h===ll.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ll.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Wt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new oe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Wt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Wt){let u=r.emissiveFactor;a.emissive=new Ie().setRGB(u[0],u[1],u[2],At)}return r.emissiveTexture!==void 0&&o!==Wt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ut)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Vn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Pi(i,u,r),u})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ad(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Ex(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=ad(new Rt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?bx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=o[f],p,E=l[f];if(m.mode===tn.TRIANGLES||m.mode===tn.TRIANGLE_STRIP||m.mode===tn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Vs(_,E):new _t(_,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===tn.TRIANGLE_STRIP?p.geometry=al(p.geometry,Sr):m.mode===tn.TRIANGLE_FAN&&(p.geometry=al(p.geometry,ps));else if(m.mode===tn.LINES)p=new Xs(_,E);else if(m.mode===tn.LINE_STRIP)p=new gi(_,E);else if(m.mode===tn.LINE_LOOP)p=new qs(_,E);else if(m.mode===tn.POINTS)p=new Ys(_,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Tx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Vn(p,r),m.extensions&&Pi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Pi(i,u[0],r),u[0];let d=new Ht;r.extensions&&Pi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mt(zc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Fn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Fe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Gs(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,E=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",E)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let E=0,b=d.length;E<b;E++){let y=d[E],P=f[E],w=g[E],R=_[E],L=m[E];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let S=n._createAnimationTracks(y,P,w,R,L);if(S)for(let v=0;v<S.length;v++)p.push(S[v])}return new cr(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Rx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new is:l.length>1?h=new Ht:l.length===1?h=l[0]:h=new at,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Vn(h,r),r.extensions&&Pi(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ht;n.name&&(r.name=i.createUniqueName(n.name)),Vn(r,n),n.extensions&&Pi(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Bt||d instanceof gt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ti[r.path]===ti.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ti[r.path]){case ti.weights:l=gn;break;case ti.rotation:l=_n;break;case ti.position:case ti.scale:l=xn;break;default:n.itemSize===1?l=gn:l=xn;break}let h=i.interpolation!==void 0?Sx[i.interpolation]:pi,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+ti[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Nl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof _n?Dl:Aa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Cx(s,e,t){let n=e.attributes,i=new Ut;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let h=Nl(ys[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Nl(ys[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Ot;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ad(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Ul[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Xe.workingColorSpace!==At&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Vn(s,e),Cx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ax(s,e.targets,t):s})}return vd(Ix);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

const archiveAssets = {"files":["",""],"poster":["data:image/webp;base64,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t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK19/0rfHluhpWvv+lb48t0NK1AAAD+/gJ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANf4wnXaNJMxQAHMqXvxqtkjwOCkDlNjxmqURSe8fdzATEPplraJhhCIYG0LQyMd/v/1NuBo3kiCk+A3eum4QFEAmCdNHxwnRVuWKLUAAAAAAAAAAAAOvxf6B2XyWztFgZHmrIIFP9HCtKOU+735nvwOzWR9R4sAJTBGZIyub/xNdRB8qP5+BhMv6raXWFtgExEeMJx1P3x/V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","data:image/webp;base64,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"]};
(() => {
  const T = ArchiveThree;
  const GLTFLoader = T.GLTFLoader;
  const $ = (id) => document.getElementById(id);
  const A = $("scene");
  const L = $("label");
  const I = $("still");
  const config = {s: SETTINGS, ...archiveAssets};
  const live = true;
  const rad = Math.PI / 180;
  const alphaHex = (n) => Math.round(n * 2.55).toString(16).padStart(2, "0");
  let noiseURL;
  function noise() {
    if (noiseURL) return noiseURL;
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d"), im = ctx.createImageData(256, 256);
    let seed = 1973;
    const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) >>> 24;
    for (let j = 0; j < im.data.length; j += 4) {
      const base = (rand() - 128) * 0.68;
      for (let k = 0; k < 3; k++) im.data[j + k] = 128 + base + (rand() - 128) * 1.08;
      im.data[j + 3] = 255;
    }
    ctx.putImageData(im, 0, 0);
    return noiseURL = "url(" + c.toDataURL("image/png") + ")";
  }
  function effects() {
    return s.film ? "blur(.6px) drop-shadow(-2px 1px 1px " + s.flare + alphaHex(s.power * 0.65) + ") drop-shadow(8px 11px 9px " + s.shade + alphaHex(s.shadow * 100) + ")" : "drop-shadow(4px 8px 6px rgba(22,24,26," + s.shadow + "))";
  }
  let s = { ...config.s };
  let files = config.files || ["", ""];
  let mobile = false;
  let paused = false;
  let hovered = false;
  let render;
  let cam;
  let world;
  let parts = [];
  let mats = [];
  let theta = 0;
  let phi = 0;
  let mult = 1;
  let start = 1;
  let goal = 1;
  let elapsed = 0;
  let duration = 0;
  let active = false;
  let visible = true;
  let dirty = true;
  let low = false;
  let fail = false;
  let frames = 0;
  let period = 0;
  let bad = 0;
  let last = 0;
  let raf;
  let token = [0, 0];
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  const small = () => live || document.body.classList.contains("full") ? A.clientWidth < 680 : mobile;
  function info(x) {
    if (!live) $("status").textContent = x;
  }
  function update() {
    let m = small(), w = A.clientWidth, h = A.clientHeight;
    if (!w || !h) return;
    for(const k of ["text", "subtitle", "layout", "font", "weight", "space", "ink", "subweight", "tracking", "subink", "indent", "leading", "subgap", "metalTitle", "dx0", "dy0", "dx1", "dy1", "gap", "size", "zoom", "camX", "camY"])s[k]=SETTINGS[m?"m"+k:k];
    A.style.setProperty("--noise",noise());
    if (config.poster) {
      const base = Math.min(h, w * (s.film ? 0.565 : 0.66)) / (s.film ? 678 : 792);
      Object.assign(I.style, { objectFit: "fill", width: (m ? Math.min(w, h * 0.54) : base * 1200) + "px", height: (m ? Math.min(w, h * 0.54) * 2 : base * 1440) + "px", left: (m ? s.mx : s.x) + "%", top: (m ? s.my : s.y) + "%", transform: "translate(-" + (m ? s.mx : s.x) + "%,-" + (m ? s.my : 50) + "%)" });
      if (I.getAttribute("src") !== config.poster[+m]) I.src = config.poster[+m];
      I.style.filter = effects();
    }
    if (!render) return;
    let dpr = Math.min(devicePixelRatio, { 높음: 2, 보통: 1.4, 낮음: 0.85 }[s.quality] || (m ? 1.2 : 1.5));
    if (render.getPixelRatio() != dpr) render.setPixelRatio(dpr);
    render.setSize(w, h, false);
    cam.left = -w / 2;
    cam.right = w / 2;
    cam.top = h / 2;
    cam.bottom = -h / 2;
    cam.updateProjectionMatrix();
    let unit = (m ? Math.min(w, h * 0.54) * s.mscale : Math.min(h, w * (s.film ? 0.565 : 0.66)) * s.scale) * 5e-3 * s.zoom, r = s.n1 / s.n0 * s.size / 100, dist = 1 + r + s.gap / 100, a = (m ? s.mangle : s.angle) * rad;
    world.position.set(w * ((m ? s.mx : s.x) / 100 - 0.5), h * (0.5 - (m ? s.my : s.y) / 100), 0);
    world.rotation.set(s.camX * rad, s.camY * rad, 0);
    world.scale.setScalar(unit);
    parts.forEach((g, i) => {
      let ratio = i ? r : 1;
      g.position.set(i * dist * Math.cos(a) + s["dx" + i] / 100, i * -dist * Math.sin(a) - s["dy" + i] / 100, s["dz" + i] / 100);
      g.scale.set(ratio, ratio, i ? ratio : s.depth / 100);
      g.children[0].rotation.set(rad * s["rx" + i], rad * s["ry" + i], 0);
      for (let mat of mats[i]) {
        let v = (k) => s[k + i];
        mat.userData.tint.value = s.tint / 100;
        mat.color.set(v("color"));
        mat.metalness = v("metal");
        mat.roughness = v("rough");
        mat.transmission = v("glass");
        mat.thickness = v("thick");
        mat.ior = v("ior");
        mat.iridescence = v("iri");
        mat.clearcoat = v("coat");
        mat.opacity = v("opacity");
        mat.transparent = mat.opacity < 1 || mat.transmission > 0;
        mat.envMapIntensity = v("env");
        mat.userData.gloss.value = s.chrome / 100;
        mat.needsUpdate = true;
      }
    });
    if (lidMaterial) lidMaterial.color.set("#ffffff").lerp(new T.Color(s.color0), s.tint / 100);
    world.updateMatrixWorld(true);
    parts.forEach((g, i) => {
      const v = g.getWorldPosition(new T.Vector3());
      mats[i][0].userData.axis.set(v.x, v.y);
    });
    render.domElement.style.filter = effects();
    render.toneMappingExposure = s.light;
    dirty = true;
    wake();
  }
  let lidMaterial;
  function capSurface() {
    if (lidMaterial) return lidMaterial;
    const tile = document.createElement("canvas");
    tile.width = tile.height = 256;
    const ctx = tile.getContext("2d"), grad = ctx.createLinearGradient(25, 0, 231, 256);
    ["#999b9d", "#ebeced", "#fafafa", "#c9cacc", "#f0f0f0", "#b5b6b8"].forEach((color, j) => grad.addColorStop(j / 5, color));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    for (const [r, c] of [[122, "#a4a5a6"], [119, "#ffffff"], [50, "#b1b2b3"], [47, "#ffffff"]]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(128, 128, r, 0, 2 * Math.PI);
      ctx.stroke();
    }
    const tex = new T.CanvasTexture(tile);
    tex.colorSpace = T.SRGBColorSpace;
    lidMaterial = new T.MeshBasicMaterial({ map: tex, toneMapped: false });
    return lidMaterial;
  }
  function meshShape(n, big) {
    let sh = new T.Shape(), u = 2 * Math.PI / n;
    for (let j = 0; j < n; j++) for (let [k, t] of [[-0.5, -1.16], [-0.34, -1.16], [-0.28, -0.82], [-0.16, 0.94], [-0.12, 1], [0.12, 1], [0.16, 0.94], [0.28, -0.82], [0.34, -1.16]]) {
      let a = (j + k) * u, r = 1 + t * 2 / n;
      sh[j === 0 && k === -0.5 ? "moveTo" : "lineTo"](r * Math.cos(a), r * Math.sin(a));
    }
    let rootR = 1 - 2.32 / n, inner = rootR - 0.105333333 * s.rim / 100, rod = (inner + 0.07) / 2, span = inner - 0.07 + 0.026, th = s.spokes / 100;
    let cut = new T.Path();
    cut.absarc(0, 0, big ? inner : 0.22, 0, Math.PI * 2, true);
    sh.holes.push(cut);
    let g = new T.Group(), bevel = big ? 0.012 : 0.045, depth = big ? 0.046 : 0.21;
    let geo = new T.ExtrudeGeometry(sh, { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 80 });
    geo.translate(0, 0, -depth / 2);
    g.add(new T.Mesh(geo));
    function ring(r, b, z) {
      let a = new T.Mesh(new T.TorusGeometry(r, b, 12, 128));
      a.position.z = z;
      g.add(a);
    }
    if (big) {
      for (let j = 0; j < 12; j++) {
        let a = j * Math.PI / 6, o = new T.Mesh(new T.CylinderGeometry(0.012 * th, 0.018 * th, span, 20));
        o.position.set(-rod * Math.sin(a), rod * Math.cos(a), 0);
        o.rotation.z = a;
        g.add(o);
      }
      let hub = new T.Mesh(new T.CylinderGeometry(0.098, 0.098, 0.105, 72));
      hub.rotation.x = Math.PI / 2;
      g.add(hub);
      for (const side of [-1, 1]) {
        const lid = new T.Mesh(new T.CylinderGeometry(0.099, 0.099, 0.012, 96), capSurface());
        lid.rotation.x = side * Math.PI / 2;
        lid.position.z = side * 0.054;
        lid.userData.isLid = true;
        g.add(lid);
        ring(0.098, 35e-4, side * 0.059);
        ring(0.039, 3e-3, side * 0.061);
      }
      ring(inner + 4e-3, 6e-3, 0.037);
      ring(rootR - Math.min(0.0203, (rootR - inner) * 0.22), 4e-3, 0.037);
    } else {
      ring(0.245, 0.027, 0.15);
      ring(0.687, 0.013, 0.15);
    }
    return g;
  }
  function install(i, obj) {
    let pivot = parts[i].children[0], old = pivot.children[0];
    if (old) {
      old.traverse((o) => {
        if (o.isMesh) o.geometry.dispose();
      });
      pivot.remove(old);
    }
    let material = mats[i][0];
    obj.traverse((o) => {
      if (o.isMesh && !o.userData.isLid) o.material = material;
    });
    pivot.add(obj);
    dirty = true;
  }
  async function model(i) {
    let id = ++token[i];
    if (!files[i]) {
      install(i, meshShape(s["n" + i], !i));
      return;
    }
    let buf = await (await fetch(files[i])).arrayBuffer(), obj = (await new GLTFLoader().parseAsync(buf, "")).scene;
    if (id !== token[i]) return;
    let b = new T.Box3().setFromObject(obj), v = b.getSize(new T.Vector3()), r = Math.max(v.x, v.y, v.z) / 2;
    if (!r) throw Error();
    let root = new T.Group();
    root.add(obj);
    obj.position.sub(b.getCenter(new T.Vector3()));
    root.scale.setScalar((1 + 2 / s["n" + i]) / r);
    install(i, root);
  }
  function envmap() {
    let c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    let g = c.getContext("2d");
    let grad = g.createLinearGradient(0, 0, 0, 512);
    ["#eeeeee", "#ffffff", "#999999", "#111111", "#eeeeee", "#383838", "#ffffff"].forEach((v, i) => grad.addColorStop(i / 6, v));
    g.fillStyle = grad;
    g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 12; i++) {
      g.fillStyle = i % 3 ? "#ffffff" : "#141414";
      g.fillRect(i * 89, 70 + i % 4 * 42, i % 3 ? 26 : 43, 220);
    }
    let tex = new T.CanvasTexture(c);
    tex.mapping = T.EquirectangularReflectionMapping;
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }
  function finish(mat, index) {
    const axis = new T.Vector2();
    mat.userData.tint = { value: 0 };
    mat.userData.axis = axis;
    mat.userData.gloss = { value: 0 };
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.gearTint = mat.userData.tint;
      shader.uniforms.axisPos = { value: axis };
      shader.uniforms.gloss = mat.userData.gloss;
      shader.fragmentShader = "uniform float gearTint; uniform vec2 axisPos; uniform float gloss;\n" + shader.fragmentShader.replace("#include <opaque_fragment>", `
 vec2 delta = -vViewPosition.xy-axisPos;
 float alpha=atan(delta.y,delta.x);
 float bands=0.5+0.5*cos(alpha*6.0+0.7*sin(3.0*alpha)+1.0);
 float spec=pow(bands,10.0);
 float variation=0.32+0.82*bands;
 float finishAmount=clamp(0.12+metalness*0.80+clearcoat*0.15,0.,1.)*(1.-roughness*.75);
 outgoingLight*=mix(1.,variation,finishAmount);
 outgoingLight+=vec3(1.)*finishAmount*(spec*.82+pow(bands,48.)*1.2+.1*bands);
 #include <opaque_fragment>
 #ifdef USE_TRANSMISSION
 float tilt = 1.0-abs(normal.z);
 float edge = smoothstep(.002,.08,tilt);
 float strip = dot(normal.xy,vec2(-.8,.6));
 float sky = smoothstep(-.06,.14,strip);
 float sheen = pow(.5+.5*cos(tilt*17.+strip*4.+sin(alpha*3.)),3.);
 float ref = .007 + 3.4*sheen+.45*sky;
 float grad = .22+.47*bands+1.6*pow(bands,16.);
 float brightness=mix(grad,ref,edge);
 float clarity=material.transmission*(1.-roughness*.6);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,diffuseColor.rgb*brightness,clarity*.92);
 gl_FragColor.a=opacity*mix(1.,mix(.25+.48*spec,1.,edge),clarity);
 #endif
 if(gloss>0.){
 float nv=1.-abs(normal.z);
 float f=alpha+0.36*sin(2.*alpha)-.55;
 float pos=dot(normal.xy,vec2(.76,-.65));
 float phase=f*4.+pos*8.+nv*3.;
 float reflection=.5+.5*sin(phase+sin(phase*1.5)*.55);
 float ridge=pow(.5+.5*sin(phase*3.+.6),14.);
 float keyLight=pow(.5+.5*cos(alpha*3.-.65+pos*5.),18.);
 float val=.006+.035*reflection+pow(reflection,6.)*1.15+ridge*.8+keyLight*2.6;
 float edgeMix=smoothstep(.001,.035,nv);
 float stripLight=pow(.5+.5*cos(pos*13.+nv*3.+alpha*2.),4.);
 val=mix(val,.015+2.65*stripLight+.27*abs(pos),edgeMix);
 vec3 silver=diffuseColor.rgb*val+vec3(.033,.042,.056)*reflection;
 gl_FragColor.rgb=mix(gl_FragColor.rgb,silver,gloss*(1.-roughness*.25));
 gl_FragColor.a=mix(gl_FragColor.a,opacity,gloss*.9);
 }
 `.replace("clearcoat*0.15", "0.1")).replace("#include <colorspace_fragment>", `
 #include <colorspace_fragment>
 float luma=dot(gl_FragColor.rgb,vec3(.299,.587,.114));
 vec3 dye=linearToOutputTexel(vec4(diffuseColor.rgb,1.)).rgb;
 vec3 pigment=mix(dye*(.36+.78*luma),vec3(1.),.24*pow(clamp(luma,0.,1.),6.));
 gl_FragColor.rgb=mix(gl_FragColor.rgb,pigment,gearTint);
 `);
    };
    return mat;
  }
  let stage;
  let ray = new T.Raycaster();
  let pointer = new T.Vector2();
  function target(on) {
    hovered = on;
    start = mult;
    goal = on ? s.hover / 100 : 1;
    duration = on ? s.down : s.up;
    elapsed = 0;
  }
  // 실제 메시와 포인터가 겹칠 때만 감속한다. 회전 중인 바퀴살도 다시 검사한다.
let point=null
const hits=[]
function hitGear(x,y){
  if(!active||!cam||fail||!visible)return false
  const b=A.getBoundingClientRect()
  if(!b.width||!b.height||x<b.left||x>b.right||y<b.top||y>b.bottom)return false
  if(s.area==='전체')return true
  pointer.set(2*(x-b.left)/b.width-1,1-2*(y-b.top)/b.height)
  ray.setFromCamera(pointer,cam)
  hits.length=0
  ray.intersectObjects(parts,true,hits)
  return hits.length>0
}
function checkPoint(){
  const on=!!point&&hitGear(point.x,point.y)
  if(on!==hovered)target(on)
  A.dataset.gearActive=on?'yes':'no'
}
function trackPoint(e){
  if(e.isPrimary===false)return
  if(e.pointerType==='touch'&&e.type!=='pointerdown'&&!point)return
  point={x:e.clientX,y:e.clientY,id:e.pointerId}
  if(e.type!=='pointermove'||paused||low||mq.matches)checkPoint()
}
function clearPoint(e){
  if(e?.pointerId!=null&&point&&e.pointerId!==point.id)return
  point=null;checkPoint()
}
A.onpointerdown=A.onpointermove=trackPoint
A.onpointerenter=e=>{if(e.pointerType!=='touch')trackPoint(e)}
A.onpointerleave=A.onpointercancel=clearPoint
window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')clearPoint(e)},true)
window.addEventListener('blur',()=>clearPoint())
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearPoint()})

function draw() {
    parts[0].rotation.z = theta + s.phase0 * rad;
    parts[1].rotation.z = phi + s.phase1 * rad + Math.PI / s.n1 + (s.n1 % 2 ? Math.PI : 0) - (small() ? s.mangle : s.angle) * rad * (1 + s.n0 / s.n1);
    render.render(stage, cam);;if(point)checkPoint()
  }
  function wake() {
    if (!raf && render && active && visible && !document.hidden && !fail) raf = requestAnimationFrame(frame);
  }
  function frame(now) {
    raf = 0;
    if (!visible || document.hidden || fail || !active) {
      last = 0;
      return;
    }
    let dt = last ? (now - last) / 1e3 : 0;
    last = now;
    let still = paused || s.quality === "정지 이미지" || low || mq.matches;
    if (!still) {
      elapsed += dt;
      let k = duration ? Math.min(1, elapsed / duration) : 1;
      if (s.ease === "부드럽게") k = k * k * (3 - 2 * k);
      mult = start + (goal - start) * k;
      let da = -Math.min(dt, 0.08) * mult * Math.PI / 30;
      theta += da * s.rpm;
      phi += da * (s.sync ? -s.rpm * s.n0 / s.n1 : s.other);
      if (live && s.quality === "자동" && dt > 0) {
        frames++;
        period += dt;
        if (period >= 2) {
          bad = frames / period < 24 ? bad + 1 : 0;
          period = frames = 0;
          if (bad >= 2) {
            low = true;
            dirty = true;
          }
        }
      }
    }
    if (!still || dirty) {
      draw();
      dirty = false;
    }
    if (!live) {
      info(low ? "저속 · 정지" : mq.matches ? "동작 줄이기" : still ? "정지" : hovered ? "감속" : "회전");
      $("speed").textContent = [s.rpm, s.sync ? -s.rpm * s.n0 / s.n1 : s.other].map((v) => (v * (still ? 0 : mult)).toFixed(2)).join(" / ") + " rpm";
    }
    if (!still) wake();
    else last = 0;
  }
  async function init() {
    if (render || fail) return;
    if (live && (mq.matches || s.quality === "정지 이미지" || navigator.connection?.saveData)) return;
    try {
      render = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
      render.transmissionResolutionScale = 0.25;
      render.toneMapping = T.ACESFilmicToneMapping;
      render.domElement.addEventListener("webglcontextlost", () => {
        fail = true;
        render.domElement.hidden = true;
        info("WebGL 중지");
      });
      cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 2e4);
      cam.position.z = 9e3;
      stage = new T.Scene();
      stage.environment = envmap();
      world = new T.Group();
      stage.add(world);
      let key = new T.DirectionalLight(16777215, 2.4);
      key.position.set(-4, 6, 3);
      stage.add(key, new T.HemisphereLight(16777215, 10000536, 1.1));
      for (let i of [0, 1]) {
        let g = new T.Group();
        g.add(new T.Group());
        world.add(g);
        parts.push(g);
        mats.push([finish(new T.MeshPhysicalMaterial({ side: T.FrontSide }), i)]);
      }
      await Promise.all([model(0), model(1)]);
      active = true;
      update();
      draw();
      A.insertBefore(render.domElement, L);
      I.hidden = true;
      wake();
    } catch (err) {
      fail = true;
      console.warn(err);
      info("WebGL 사용 불가 · 정지 화면");
    }
  }
  new ResizeObserver(() => update()).observe(A);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    last = 0;
    if (visible) {
      init();
      wake();
    }
  }).observe(A);
  document.addEventListener("visibilitychange", () => {
    last = 0;
    wake();
  });
  mq.onchange = () => {
    init();
    wake();
  };
  update();
})();
