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
  "tx": 95.3,
  "ty": 50.9,
  "mtx": 18.8,
  "mty": 81.7,
  "text": "Archive",
  "subtitle": "Explore. Experience. Experiment.",
  "subfs": 12,
  "msubfs": 11.5,
  "subweight": 150,
  "subgap": 6,
  "subink": "#0c1835",
  "url": "https://seungjinjung.com/archive/",
  "font": "Pretendard",
  "weight": 600,
  "fs": 18,
  "mfs": 16,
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
  "sky": "#f2c0cb",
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

const archiveAssets = {"files":["",""],"poster":["data:image/webp;base64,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","data:image/webp;base64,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"]};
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
