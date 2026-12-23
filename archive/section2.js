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
  "mx": 17,
  "my": 33.9,
  "mscale": 112.8,
  "mangle": -20,
  "tx": 94.3,
  "ty": 89.2,
  "mtx": 85.2,
  "mty": 90.7,
  "text": "Archive",
  "subtitle": "Explore. Experience. Experiment.",
  "subfs": 14.5,
  "msubfs": 11.5,
  "subweight": 150,
  "subgap": 6,
  "subink": "#ffffff",
  "url": "https://seungjinjung.com/archive/",
  "font": "Pretendard",
  "weight": 600,
  "fs": 21.5,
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
  "rx1": 179.7,
  "ry1": 0,
  "dx1": -0.9,
  "dy1": -13,
  "dz1": -100,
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
  "mlayout": "오른쪽 세 줄",
  "mfont": "Pretendard",
  "mweight": 350,
  "mspace": 0.11,
  "mink": "#0e1b3a",
  "msubweight": 150,
  "mtracking": -0.02,
  "msubink": "#ffffff",
  "mindent": 0,
  "mleading": 1.32,
  "msubgap": 6,
  "mmetalTitle": false,
  "mdx0": 0,
  "mdy0": 0,
  "mdx1": 0,
  "mdy1": 0,
  "mgap": 0,
  "msize": 125.2,
  "mzoom": 1,
  "mcamX": 0,
  "mcamY": 0,
  "typeUnit": "px",
  "sprayOn": true,
  "sprayColor": "#d6ff14",
  "sprayW": 40,
  "sprayR": 2,
  "sprayY": 40,
  "sprayAlpha": 100,
  "sprayTilt": 0,
  "sprayBlur": 0,
  "msprayOn": true,
  "msprayColor": "#d6ff14",
  "msprayW": 77,
  "msprayR": 6,
  "msprayY": 65,
  "msprayAlpha": 100,
  "msprayTilt": 0,
  "msprayBlur": 0,
  "ringColor0": "#c0aaff",
  "ringColor1": "#ffc2d6",
  "ringWidth": 1.1,
  "ringOpacity": 68,
  "freeXY": false,
  "mfreeXY": true,
  "littleX": 55.7,
  "littleY": 16.8,
  "mlittleX": 88.7,
  "mlittleY": 13.3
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

const archiveAssets = {"files":["",""],"poster":["data:image/webp;base64,UklGRgTtAQBXRUJQVlA4WAoAAAAwAAAABwcA8wMASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIdr4AAA0kBm3bCEpS/qjv/p5CRExArOLcvdNrsC3ALz41Twpa23o0YYFW7XxZoYusncVd8QBiH/wVXbUqf2IYwuXV4ZxDxSdPEMAL+RPYUCCNRw2gAK8vqgMWAoa8B7ZxjfV29yL24olTQ4Xyfboc0G1s23Zqrr0PkmN7/CbgDiyH5swmLNjdWX+G/6ZDY+JyOPtc7zAhiSIpkhrULO0LRAQs2laqWl7QbBu3rAOJj/4t17YdtqHzM0xPKTCFpaeMSQJ4j8A9F4+CBxEBC5KsoBG3T8Al7xQJIPE9/z1p++TIcW9bEYmsRYBqra2GIokcAhqcyhbFB721dg8PlxzKFtXczawazVJgkX+ABJDxuLv5z8x+5pFkukcjIhwBAAs3loxG3EdQ9K/NtbXpcSvpZSg+yiZVV/JcqlWo+vqZjYdSnYzs81/CkCdzuyE4VN1QUoAVLjFkk6Eg3vc5z3ma9/l4E7YvEBGwINuJKjHkgWwmYbmCwvxPA+z3j5Lu8dxaO589XG0cjAA3yEIvSbjtV4pfEMDi8lxbbUp4ykNnQukQtLhJ4ltp8aq1dvtl+yX/3zevk9nsqEbBdXMeWGygrYV5nbHaVsMsCosPEJv2eLVBHVwFZLZ1A+mkCtov+s2br1prV4+CQa5po3cyN3BOcaVQVjGzAsV5lXDeMA9MKIcCA0qwHxDYDW5b//uFvwMTxkwH8wE4W/wE+F9DcnYnTV0DSWS5fxTgIHi6HR8/Ed7WGtA9jDIVYbh/JOAErIMRVZKwoNDOyTNys7bkhCa5f0zg5OKdBjsTcFeeHJZhN4mzT8aA/PyxhuPyZRS9ks9W0x4DBlQb7h8F/FHHZ9NmdRdI5Ym3kdn4L/6NQM8m5DgBWeHyOotLexZI5u2X7GFftZczDmUp4FzQ2Sk+bhjXqXX6/uNff9xMm87t3a+/eZOd+FzFuRBuCmuUhVz39nb5x9v3UzJspU2ttdc3HSQKHOqWDrRuBL9MCSw3sVK/+8dSpsKwkTZpkJhxqJvTuh0z7wV3E3MlU4lCbdhAmzhIpB7qVhQML9SCrekm+zbLBg4JL4dPTRE1SLx9k7+HP9eZj7jrRXzLTXu0qct0QoW6VT7m8WuNELKRXf7jg7rH7D38JiCn572I7tscWsDQJuV6vkS1KtS/3iqj9rUrOPGarRuWcLzsXCRwzeDM3rufmUsWpyhUGaGtrZb13qxjhPapA6+5J8sJ2SzHYhzEuEgATXU8rrN9KAZFm3/cIjMBKR/xJL5Bm3bK9wVC10QuSeqEm0ATzPKpgg0yzQRERGN9j6/6fv7ooW4FHGeii7deK27mTWY15yXPNhkf+0yJ5OdzJ7WfP3sqZwOulxuLZWR81W4CY/oGxM3MVYcyzVWeiwL/fnPMhFMlBRXAguseCYe6FcuFaHzR5qTDTfSB/K7yvBStuOHtxy0y01h9lbwKMlyeL0OHujHEdANuXnGXzdVMEDd0dpvtqwu1gMKzPaYx0h52D/SMY78DTgTA3HjsxLdc7remOa4AnwkD2g3dREgUpCxJrUxnzLM9RgKRDs/jFb2H3xETBNywlvJQd9vaAnGPNkcYcDrOgOI47vueC+K5CAETLoQSkTTxlzybYyYTJMgSrUCdcY8QRAlMBazJhs2M8OxCPVresm3t8XGoocc5wVlgGZjbHls7lJ+YynXWZzmGAhXFM5dilTybZCbKFXy66rtH/2Q1Ol8r9H6QpV22o7wR55mtBoB4L1lPx2Mh12RD6uA25bMcyzCj5i3uJM9WmQmwwnkPsp/f9R6OSZjteIHUmH0+Plp587IKz9ujzEhLfLxjsKCXp7/0VIBZjixPW4bLGJXof/q4SWYK3YMf+21x3+deOFcL2xjKORiXqeTemn1OSgoz0lgUqix7Eq8fRXoFpNzEmvvYg80xU8SjGDAzqe9XhXB5MY5kvvmYFwu3y7J1v388ApaeBgNGmeO7nXGDwYIv6b61dggWmwrPWEnapt0Ex6POcMSzYWYyUYNkMjyKBUSdx75gG5ptIksRfdjlyhqso7xjO7Vj23aIVWCrWRIoJpB83La2DN6MAGFyvz06A+ChIUyG9rAqel3AFLyrP3gTPedxHLbAPBo53Yny7qGYJ5wp/tMdE+h27dko18479mHAS0rXNNOCaYkaTPbioGyzWAiY5I/Yrn6YSpoHeVt1YBDHw4znfrqfpiNWORqC79gVlCYGlln3IMd+f9luKSnwCSJuXLxl2dshH9rpKHnN8hKKG3dTST0BDoCdB8c4ifyqjWNrNOZSnyPbBxlPsZsep+mAVY6G5Hs49g2mhAQEZGEO1lr/Rw56hyPhPmgtLkxedsvGWoU9tEPbG2mnJG0SZbykHK8ok/HWZEPfoGtMPYe8a0aoXQWGmIwSHsBJgctMz+IywHT/mEyeBN13BENGIg+CKJRpADOCGyZNVIOsw+7Gu0gKnafTcd/2RL/zo7Z2cgqwk0geJ8x6UYo3OMIxMUOpBJ9Gg9BVVwChhX5/OCZ5yTZJSt8waOy0E6UE2p4weVDI4gLzQfqxDmuUK5mVjotEHbc9wJ18Etlq7IzEyQaCr9wFMAYsBGYV6MKVjZdH4uvED9LUnEEMCY4XKFqwMMEj7zMT/Ck4JD4j/X37QMutFAUBPPmHAyJsFu+ER6VlVCNTKOfBULezfMUYSMAgeJPYcTMEfofDdEeTk480cXpk7/Z5FHHN23suvlA8uMCRM/9Dnc5BeqwXlj7f05DT6bDTIfUDnu2Dn60iOEd0RvN1BpE8NaCViVkud23l40ONBTzQkCanj0xKec9ZrxcfLslQ+nZDNkmKgqYHTRQDgMVpxIS0U+x5+vvrZS+oxxGwXIB8rkOLvv/RYbjQJhuGBjGfhIg+HbVILtdBYMqRoTnFit6hUGBsQCgi6vkF5wX4NwUeBHY7C7poTbPk3g8fW4e93+2ccFvOM77WYZ5duze+Wg2jsWF1vmyyREwwDgBXSezR/8RmB61TTF1kdKYYvEvxKlt9LjkyTTvFo/nIJktW8bH0u7aL6LxcctuTA7j90cCpwgTyloLgGwAP7yW0kEUmeSpbHzfvZpPmkrBpbOCP2f3x4fJSeqeFmsBO9xB/qvX6dhTlWPbKbyj32y3xnA455FKhVqUJts4qsSZNxvaPJ3y8hyccfRf3a6y/ipo2EaoJAXeQAIuGdtheHsRsKJS2nQ12OteAlt4vFMbk8u32eSGqMhaPgkZyooT3x2QieBsmWon0WxW1IxEHs7PKJ3q1NHMEf5xU+Jq9vLyLLFvFHJlCvNA4FaZI+05DOEcfGQ1ceM8DGdYr5EtU5jvszA9TV1n0i3GPSU8wM0kUfOGbT/35JaPjyqFjOFKgO0YzyAdmjtGchh6h/iM904h3l5h6+xJHfmJnBmzy2UWivgFUHJNg8llb+2x3yKHttr57WKJHFCFDRQXqy7xl8CaxV9fr/e4BjeEIQNcnGNC4fwzFzpVlyt1syhf7aZJLzPhm89qwE2Welksvih52z7T+15rgfnjYPVIo0qVNPiYu/vXSjXmZKfjXKwNlIubD1ZV7BZX8Rxj/sp/Rbp85v4cSXYo9lB4CbNv8mfn2+3BXmT0nTQBA8PStkvrBYOmZEkUPoC3p/GTsw7ziYNN2uN2XlVIeb+u/KN3QK9QaS5zLm0pQNyNDKVZpHa6vADs8ZoQyH/QSJy6tBJCUAk5moCF3hhJQebOpB/N6TzRMQUymp2TFEOeeqfAiduzvugx80X36/1j0Ig28Wo3iDVjlmVhgfZLl3Ckx4qtKrazvRMNMMGWunxL6MrZrwsvKK75iZos8KbSWUD3366ugzm4iKVYHRyoTCxySp48NJh/NQZasxdh9b5+ZJRCFFkBnpJh/ls7E0M3w5WltvLebRgYxPSO0ojI/HJ7teV/w9JYBgWXx2CGOXh1+QQLfm/wldHRHx/95gIxnGoZ6LFgOrRVhAZUknImpaHQJ++Oj3LN+EFNdDe7poPqhmjb7jlGX6EypkQkDX3x3Whd13Ru5I15vDqDz3iM24pqSjNSJsk91Vhc2X1HHrUHlixlPBa0n1G6/0IjZxLM0JFHhfJnUbv6+c2NN1HOp6qmHbcyK3cozKX2WKk7JKaw17rM9jvVD3IvOa7PKDVp/6p8foy1NLDQGUyzpyoBJvy19gQzstodTOulu+lM6acseL02NHXXlGY4S1jyzILNOB4+TpdxZwi8wWiaroOaovVfoSaDKyUio7h68N0B/qQnFUVkcge9Vkcu+W6/EAbhVTxU/CedgzabUZbmf4ISF1S6gxedW9r2OLo961G7KZScp6Urb+qFZ4LjmIrc7kiqnj/9ET9qy4qvoIVEWZmYZ78yRlsT6j/fMUbxbUkd3PAtUmr7bGp+nch6g9xVPagrlZ+jDab+oVO+76D+TUF927FeYBplZhsVJU23kCPUYpMmVvJdPZjwHVHDPPkn2xdZqtvnOag797oEq1ftwt7PYaD89E0n2fB9YilQAkqeOfkHqB9Kq88qe6xyh6Mwde9T3loFPZjyXhLsfRhk6WfhRrhocRwUJMCQ32yj7/O4UI/th9Kds/7DC8KTsrgvSQeJ0pxFkSovPvmxh3lsul+PxuDRHtrbUU0BlydPfbD5WmdwU1brt8/tTXfp+6sY/m1BLjkBZbuonCBNkelEwdK5hSy+/ubMb9KxQpTKWR/wA9Lu+WdHsD2uLM6Xy86NTvX+xoD3dF6a+DmGYy8PUOhk+kdnqs7fPBA9+gc6k1OIy0ONSIUnEkwAWKl+Fnr5wN9wwiq37tlh8uw9pjPSmGTQIfp5hJw3nKJyERNYy0ycuQYfYoECXq6FB7Mej2vTF1ScEiTLkL4O2a9LEXdPFatNSJoWfH8rDoREbINY7f5ojrRuu6f44HY+p02/2r6xiPVEgYJ9oSlGqa8sK7eNRf/wBSnosSFk9kCFuac37yeDh3mPN3pPdOzH2RkqZHj0eyrcXDtNxumsLrKZYMFrJMNSATCJEwc37KYJ4Ph51eUB1ot2EPOytCGezWLs/PefWVBDVV5awELsjBR8pP0yHh7PGHNoXYQ4GqwBzOmTmpQYDeEsSQJQuD6hAnk37Gf2GAZYg5cpcygIWf0+s0dnM/pIj09T90H4+7gApaPF0bWD7Bk7ECECmNplCZlKEU/pcUGEvyeUBVWi/jXcD0ipX4+awY1tLO1RXaaL2RhSf3Mtf31O/2FTP8qipNLRMzhl7XTTlOvPpJOW6YskXFhQns6eQjuMGzRWgMueB2Lvni7IhiitWw15IuX/MFPsS7UOLFnZDf8aVlP7xQ3muDJmLu3mmgoucXRYwl3C7Ij/CLaedcxQsCbsiSjJndzttnZShy2k3KdgJX0VmO1/kOeLhakeclTPwoZpoJiJGVIS2STX+t4gZ+iCAWsctXe1lYpxOh7FdMaPxmm25sL6Drd7oAE7LlJLbyecuiNrBcPgq0qGtlTlCSH6sIDJUuLamtG45tP7q0rKsTwBq9eKCj3kp5LYmhXykp3VJ1PmxVKi3lTbqSbQQjpkvwxhgpo6GTqW0a1+n2bRyZQG4xaVZOfB40P2sPkaQUNCQ4OaaJqR+e7AoR4N9Eo3H5ZZ5WuarJoG7FOcMwa4oZs4xCdeZek9z29ppXOun1dDHcTvqjkUlxL0ZR3ovRmlZPUG39RXCa4py79R9Ngeuq4A2rX7WGbFsyzG0j2VZdvMsYtDU6inT6OJsejRz7sS47PFLY3k4d0W3HZY21Jh7Y2iO9DKuZyXp7a+VFdPOE/6zBaF0uUnnWeXck4gas6cTw1a/8hhnstS6JgqReyq3abYpLHXmxtOJmgVelErNaXPk1CKEprXeLovQ12pfEsQHazGL336j7RwQNGi2A2Lnm2jrdjJjSRnZv/jive6SKZrslKgJoOk0p4s0FfHG0Gz0gtGl+L2caymqpAzhpaYJcuRMa1tJTHGuqx6u673seAboi/5/DnP9kUZeC4hTBxOvPbxQFrUUV2PTnHVHxJQiCYAsiNVikW2Tr8IXMGT2GPyapg6cs+R5hK7esYyEeISTqdwSOsFZptuJsdJECebWw1cvM0TMgDYeTjsxy/aQQIoxWWJii5MoyC7km4CpId6Qs5tm76yxpXQzwSATaXRptgjztEF4S3XbOnnDnpLOMbuIhAACKJhcuus/W0xqwTWjwhTSymGzwwI+9HErrMLmo874faeyDlu1s/a08UsJZTQ9IJc21yPcVbomDwV1XGWfzcDFaM5qMUfrCGK8fU2DMkvXNKNfEQak0Zddbp3Z58WqwuM+S9apJLYvocQYdtrJhm3UWrrmW2p6Wcgyu4rwjwxbeWNdaEo7d97oejJA3VKDtKHitcAS/lOALMSQvES4b/+0L4SYHD3ru6FuKna7wOdHYhK6PtZWSQ3AvvjolDfBC55T+HiJFJGUeabKlDZnxugV57h3jUhM6QJrJ1zeqXQu20Jr+QPPozn79klDJwxIq5+DuwlNO0pxhbzXBUR01zacX9R++6LCLdooLdGtbmcGTAQr8UlNjWsXe66XnFBvzp5ONyXOhUfdsaJ08/IdNCxsNXklqA2LpaaJ606kdU4srjn7vFg97k75vhM9SH6ZbWrirkCaWScmDGbsrkIL4VifzIfb0JSbQHm6AJVTK2pZqhuy46hzUDW0EKa03WYaghnvNKRkJtKlT+ulhAHpjGsZdaIk8lMeTn2dGYKay4qqHIyAQeIPP0ZUln84/t1pZ6Yb06j2YgoHs+bTvoFhwEXMfCiv56aNNf4bbDQXQ7Tc4yjF14Rk8H/Zbm7b29vWi8vFbO5mhbES5lsTGzWAVoTkBDJ4OLS9M42vckSpCb4ymJl/5Po3fXd7/Lf/dvzDvz2fMoaWbNRaeo8oGcRxWXbB8QXRK1OAxCcNomDfNQ652Q8yU926c43QudvC/CeRFoHP7wacypCOxfWs6W5+CWW6bDboZjfsuEykJ5s8HJataUmfd7It12AC/Mt0eiIn3GbVUAC0k5JgEVHLK8yLaAlnumBHn6KPaeunFuRXKDnEDfHAqnaw9LoKrJlQxd00LC7HhXSbdk5KhP/bYm7PIu10La9n/EBsio9PIiqNI4g9p8xzclVA/oEI0ebraRURxWVAinQREoKzMXMQSB21tPkLWQKVcLl6xf8lVnrwyuK5NdlVOz6V6ueGHK/BMBvNjLu4qKtng7UTRcCvQIIg7wlksgDPFxh0OkY6vMGRaHaeqaf0r/yD6tFTQOPbuHLN3I0ahjGKcnMk6HNaCYcp3h2D8hpTRqQaQpNG93du5xJwB1LNVLg4p0u6xaadw6d667DZmOsLoXepNvZMIUkD2/jvKVMJ2hSeGPwrpWvxDzX9jk6mBMilNWuK4HgRoQ5bB8qLTRmZGUJ2M0Cf1oKhlrCael0FipNXllCc00Wezyn3+mKanngTLdZcCcbOJ+aoW0W7O4hVacbSE+3lY559mt3mp5LUMkyio7MPDniJiqEwo2rG+wVREDMLGPLKb5VuLTN5bhRaj9fc6/BDUiTgySrEixiAC/AFT2t9cmS6it1zJGwOhZsOwcdRbu0lKbfgBENVPTmCsIknKbFUgdtpkjNPx9QTjJTmxNd6HCiVAcanUlS3NXOrQ916pFJfCDcJRGhRGY8uDaEOHyXmW/bKL3OYJG8APS43R3IXSxLp3BvC4DUsQ/Trd+Z8sldIvLixTijG0V4Up+dgWJuZiPdC0iNLgWxqO8eqsqX3BOmqCQtQt/KizP6hpYLUnpT2Tx6ef3vSJQ0CN8uCyjuupAuQ81Y6m006Mcs3ERFqKDwNMEAy2nQzqmyXIMisx4+jZ9binQii2DJ7BXJ5LhymlBHpjuM2lQDZKwoV2pLfFTT+40Wmkhn+wWjB5tUm/58+u4wNmCAu0SF+dReno0Wve8gYmBrzP0Gj4J1/2ewnI3mVsMhJAChHmnSzAL+yGnsPzzjIbwZnnbmsliwMnj2uCqs7WIzxYjrn88kMch/07ZTBNl5MZQf9s9YI5nxPriKGFg169mantt0euwsdMY7YPSEf7639m5QaJq3P0+GJfH5U0h0z6elHqU2DtNReW/5qeoS67HwN1ihwKPhxdVl7574Oq6InfYMh9Rqfx1HZZgN3BCVbLRr5SaYHDHMt8crJrfvJSZNVUc+kYG1vzV/zbfXztD5NGepwVGBjw2aOwA/Sy1U4sE7wMhvGyaExHe6sOSPowthVxHWv93jVyA/XCuSxXZN8ql48NaVgAZqJcDF4iaxGDMaMmt02tXP/kq0+ORgJUnBMQBXDKvT5kGSq7kIEkN2VkrXFTzyJeFWJ7n9idQzxiQRz94KSDn+7Dy7lfuJzN1EkXHX90e2x9/tLTPhfg1JR3/aj5vDzo0y37gkZbgw9vBhTdnNTVW3U+2BHcYX16qlbi80zDZuycz/YFfUNBguqUY52OReP51FANYdnYD8k69FQmFV8Cj1HKcfKlgGnV3C26EqGvAWmgVYfAmvsU0SW3uTDo1evJGoQ6sSo2eINgpuXOP5ELQPCNl34x3015isOSH1FGg3nkrmzzzP1SDulSVUSmokf6KCbw/lZQhCKv6+hy5KfjfHty/2L/3zKhPRTNVxxCTyxVfKjNnbkp4yq3T5TqSNqnAtnPl+0dwxycSIyfXlHOkkf6wMtX3Gm0qXgGxUGXRVWEgoHds2GXcW13/WBpTki+FiDoFxHL2tBLwlDifNAi06lUDXkdYUw2HCqA9Vaqy8/39/MVi57i/FD/bPVh/xZ1zuO86Eup5ka/UDYYxAUruHOJNwC89RtrL4RYzYca0l8Erv7i1EZsPyc6sByKrEoMU9FSiwDIvTkyjqgHcWZDOH3SOPaA1g7AYEHY1ZYYu9HLTQ5N9gsk1SKIzjinzO6CGc00Hcpa8ui3GpPbaqkgYMlxheTDf+wI0OBJbifs3wHx5qYkUKdn5zffbL18XYtTzJbicaJ3KXgt0ltXmi6LFEKXA4sSGEtQ5T0PCUwtFCxRAAf3rnJ5Mdwii/iMELPLlEcTbEstxO1XxOqlmeN8WPqFki9PjB0i0sYYs1z9F5Dd6Jv94yk2rXSGUkA2DHqZ6Ccnace8qiShuZI3nlAa7LhlkJLKEo3xwaLH9NZxfNtg88pJyxo0Su65rtqqXpsVq32x814rnAMWeKw1lWLblzu3rBl56ecIN7IgFIvwIb57YxlGDjdc8VbFqejcYjslm3w43FW8DBFwhl1GFvTRP2vNOGbGhi5xjqz1MOVTlr9QFPDyHCNOGkjG8QLpaOFcIR1M5bobrbnQkZ3a1XS4GCiHxn2cpNNUgnAT2XH7emJCCvmpaMI18osLnMyT64pn/WxD/c4JVVf5+5mrqqEpv9CUxuFaxnoBEtp4/6WhlReQbMCzlnu/U54rGc9DYoC8UQ0ziCnFrAzeZ0VWBKdVAn3VjdOV1dDUFYmndjQDowFwDXwVg971vDnwWTgWKGyQPEAZ4DkqlNSScpcOZXdKs2NUz0NrRGnusrb21sSTBAlUtvYXoN8RV11C+Gxs1gUgYbebNxNbs8mF5YMrG6cDdtVdaWi2Z6eVkG2aZfGfaaJ/JfaGKLfp2B+qNPYXJVvjG44wCldnbOE8aEyB3MTjsuMGJJ0F0KjBGEa2bD2QutGGlIzqmk04SBfna0Ml7BYxyToLBGM08glqz3G5DnFdH9OeVo5w1nY0zMLV1+PW/tG0zztzWogGZtLrhLkLAXHDxJeoqm06cYmdGxWaGAjj99iUsAstrZk6z7xVISggUJ6zJgyzCTwIlolFAZBd/RKCj3t5i4eHAlYTISYvtbgJDa36bC6vw9lq1T4mPdqFZzaQ1sVEINL1Z16tGskc28GNur0DfBSk3FqNPMwW749i8yd7vHingmbZtYpYOyWzwBaDzhzSdZVCPtza/BJNXGR25a1L6dBArG5ZP/jUX/rRXkBuVOiDgBjiepgnHeXmfXomixarOs99izZfEDqcVxoGxfZoNXyPWTATG/1MbY6Vz4jP2PrvtGXK2lM9/CZiGswofRi14u6Qdc8Fz3CzCr3LpJw4iWDqiGCPNrie5DYWmchGI53iV4+xuKqKeIwhCXhI/ku6hmh/kotOCFjCILRhcM3W1KvbybcX9HjUvtSa0+qbgM8kg5Xo3KjXFlhas+izV/vRQUfIWpAu+bdJZOzjljFZTjrKPR8W8jG9xKMMwW+jleu4WlVCbAyOpAPEVYAlMCszYcCYs62AZkogL6LguNMIIaJ6SguJ2vYxuDDQ3ql2ALNpBD/MY5uJQLVxit+qcUCOlPOvfs1PE74c/qsh4CjT02aU4MJm3kUSiNtYHRJcsrbEytySmNw7k75i3g8HpeLhy1o1qs0PBnHq6nNHXhN4LKOxhHQPXCcgsaivVpZLZO/KU//HP4F835lWEh4wJgNubX6il/qnIAgU1bJWy975ypWK89sWdttW/CzoMctfCLUTseez9EeJ5GrxjKi11Ho2TVx0QlKrCwp5ndsbXiO29zuODObWxCORz5IKkC8kqxolol3pt4f6ugYYow5K1kWhzMLI4cJ7VvJ4cBtlMdKstNvGeSrBXSezJLdnkrwo5sUpF02+/b42Mav5kyQeNm27fF01FEIthmEJXVFc2EVLwm1toKT7Oizc0L9xUAA7Pfj+PzL8LGtw6/t721uMblzVzd5ASkYK+Fpc9JyxbYdpbHosa/n8ULyEnHsWB363sWt4JCyh2agTwfQGE+s5Ah35xLww24AE762l7ROLgWat9vj4ZgqFWJcwJfk1L88owB1KCpHphxoL70N82h8Vh1Uyw7b3a7dp7O6awdimRLTiWnZrMZOkO79sPlkhvggORTSrEtONrgVHBALePuySkDvNgGeFuaGPXWyLsuexvmj9hLgd01xXC1esZKqGXXK90/Af24ojh8yZvXFuPHZckONz2LXqG2ztLuXY2IKSBvN+jEnKa/LY48xj2wLKTcUZZIXGyo5xzPzsUzfYLd7fFQhCQENksdI1LmhDd7kiClmlYnVLOsq7ExJ592okOF42GLFBDUrVJVO0Tvjjled2xWhIYa55hLM+nkgKVPCmrpEu6eqD7aFlBufoNPtDfSwQgGu9tVnhNIQo11HhC9giY8ym5H8w/3ZQVaobtCx0NTE9UfJcthpVITVPwS2xmqThhqf1HD1DU/49/BEs4aSvr68ctVp3uXO0CwNP1nXm3GhgWtlBQAOGgUKBThcmIU96wzFee6czZDbFnL4UlmFmeHuwCDRRUmhlyEx9yJ1Gk1cjKnMtlgpq9c0X2qOtlCFO5nKoc6k+3eOCal17lf62LQ8akb7yKyQqho0thkbkAF/NQNGDDS9BRgqK7qCyP34JmcOaC/3R9UWIxTzZScu2mguDy46PfsuS5OrG4g60Pgk3ZR8red1aGhCyutsp9Ni8PbHo2xbBgOL2Qa/Di4Yzp4VFwAnBvzVCxipcQ4WlGy+6PrbVMOXWsyudQ954HaSY9Fpknbwsq6v1dwZwIjFjnC75oG1a3zmeGhkQsr0FhN+lH5hhzoaLcRekZkxB32g4akUoK8hhvLjYbiA6DLBw9B5ntNBjy4mzIqiKNoajEy+LFTDtYSoGU+2Cfzk15ANM2t85nnopl0v184JqWSlrsxq2cpkju0zmAMi6b0ycRH5qyXFx+nCcBHGNaaOI6zF1xzqTZBpaVomD+Gc02zrXaMo27zLcunLbWLOoVX9vz9XXbDFvlQLJDc+Uy76IHBrZ81WvJXZMlvGg3VBmI7/YTcH5IVT/ZAzGnYp/hWaI5Frkx2vaFTyKaHu1n2SswNO2Jxl537P5w88nLzkzTX1stjrSOZevZQ3kJPJZpo+clcvd7SxBFvk1VYWOak1uMkw48zrsLZXlWX2/kTz1m0FWbNCFiq3z0DezUCP4l8JsfRZbkaptmiBLp4f6o07nhYBXYW5AsWndlq2i7PPvzjde4kz0xTNvKz0cANNLw/aKVt3n43tz2I89Fjzz67GXXqpJ6SmYDybdizTA6fIo5DKluA+WtbvXjP9PSp0GSUVCdDXW0MIJlqwLpPJF3J/vWwXXzM/nk7LfnE9LLR7ZYZOehVgPmfrnn1ZsOyu/Dmz79UynKWtBcw/9S5YLbYODVLJatu0wznl7xOMClk0cLEjb765ea0TXLVPUCkKAQsYcpabF2wpNxZTSu5pBKJ+vF52sWZ+aN3jsctdTmiBy2pls1v/7tQxuA9wEa58LuHRtUrE8fe5/8xxwRJsZYpejuqd1blmw0HV1JHE9PtlU63gfdO0R6bcjx34wAgC1rm2C1tf2vLk/qKX4fDd7+ljLkHNITn3nPYdoe0GvruzifKs2Fj3pawRyFReFXQdU/R6gjoG94/iwLb5j2J3DxNXn/H+Z8gCUUrvbDkT2k0ZKGqLqcvD39ABMKD3/iOj+4DA2S3J5TOMjB9phtg55PDtdtKy4Ap0RwWRp2MCh/fd47Eu4lzUuGzK75SLtd/F1H2guCu3lnjaG83f6GDukSS/BFukG9LfP2u7KWNwLTPtTBaaW0jgL3BLi+5TG632lo46akVJCdC4SzJSMZlKLlSpCWT6Dru9ZrpjlSwKmYIgM9rzYnHYMeQwlbMKqNE+Wve7B8F9WYflzF58/uZ+hhzdftaMIiNYo3ZT1srMFHJPavnsYTaiizQgk+ssybJQtUQl4kmm817w87zZjFGis+wVZQijYez9uJ1p328CoRUuYy1SVmYTzLuOZIJ+40jz/c1wK5dgS/IEax2zo5zJ4Xuxbhr+ehTDRswkIrpQqSZJkkSjR86mcSRLm51cod0ni7Deh2U2RX3sfIFW7vuHPFar3h444IoYXU+XIX3OAeV8BvC7T524sL+Pcvib23MfTxFbAFWQA67ZsiNmJu/RgpWPk4ae8xBdxgMusTGLk9RgLTHxN5PAjexQsmrJdPmW7OW7aS/H84VW6/CATPfNsrvNoZPPVymipfMZXeqYImxy+XVUanXejiC9bzT7+2ZP9ZZmNZDnjtS/1sL26GWKEeXZiC5Rai4yHoEwksGPHEqjtaLWVpc9gSc9Sbu95Tptb29vhlqZB2ar96fn9v7FUrlsGfZbO68je5dpMs8/ICV9tcntb1GpOnpV3OHXSQmUlynmOXnRZsHiIzgYcXs8iYZK+AaM/oZRHe+pyyXwZETBXJtoFZc6PieTZevF4blpqhMhmstL7IU1KFv7FiUPPFObY1Co/hZzaZZAcidlJsT9JbHpYmKlRQwpiZ4YI8ZN70IIXk+cVKhOH37CQLB227qhv/1ZA37X2dq/KM7WcGWlvOfq+TOl1w7bS8jD8eHoYeI8iJyT6N7TpgvJJ/g9VgkGvVChaqUyRa2o1L7sJG3n+265aWLPQyEVjbCI97tz8ReKePto7232+0Ih+lvcpVnNjon0krKeYECROyVDEJOso71Us8lBxVBXWw10g8AASY64lBYsbIgEmw8Xd50ZlihG5yy1MogTazh52m1+YIL97jOmqT2x9Gla6nmHk6IfzzfY1VmtopdS7Jfi7tfBhqMQn/gOhzd5YrGBy9xkd+9x7bzApfkLUfRXL11Fq7lRHJ/g7pkogmbDZEYh5KP1vk8R4lOaWm9es2eo8/eqMCXWh5I+sWtXnlzkFQT0u2+dz8g1XFRztA4rNStF9dd+PL/UK7MeO+ALJ+VC2+L1B4zcTBhtWmrcva1obf4i/Ddv3lpF036pwWF2KeEXnWCy4eFt8DL+h1N/W8pv1HPgIwKGZmr11+SBYtPunltBYCoGkwvB4nffWob181+bKMjf8u9IV91oBHGKI4j98Oi/ztQmDAyuTej1FM6itH7hih75ubp5VpsCSCcEKlbDP3dlzbf/I0N8wyh6+jJPqcDkr2/wgUJUdCJLx/hvmcpa4RWpStdr4X3INOmmxEl5t7dRLoRK07Tm64thvw6DcFp2hspWAor4yJMt8v4hL6D0WrsocYpWmyGMpRo7qzWhIQSLCwdj+56H/yPDPeIVPC5ky/hlT0XUeNjsjH/LtGYjRxO1P53G7+U9QN27IIrG/zz9iUOp9/M6AYTlNO0s0kKjkU8tGrHmVMhBKEUTXOC16cyqcDZJGK4R9gKfDOBclwkq3bxG8D63Tf9/TIaz+klBNd4B/D3u56E8XRMpX+DR1cVtSLdbqquuiIk5UDNlZvVcxUE4RStIiEOHiF7ibMx592QQnFozxWIDkqeF8o5YoObcZIM2RVWmXkup/KOreyp7rlcKO/zWIXO9ogu2LB50bTthdlDabIYqNQtQQY4mdNj14THBdjwgABYEVOwki/NrCOJO1YTcm2wqU8ejzNeZgo9mvCLKhUUQG1fZXp+mxNSi6r+lgmpn4gaH8Gt8Za5YKoKoBHOsFQ8QFrAUfi+yLj5Km2RvbnSaHuRwVn6Sjdx32+9M18ukUvb7TKl3JlxEBO0Mh9ewzIkA4/G2Sz60p9rsjA/JETz9zjBJ9RVRXiqm5kYsnMYSKAvyf6SMEgGYDcpHOJVGglbhMB6U0v2x11Gm68VC0avORUTQQiKwgw2s+cAiVcVgmQDYOYLZtXTg/U/9D5PepTYB+Wxw2gJh8bpzYvVR2a+BeY9TtAKdCg1wQGF/7Hb8VsqlRRA7V5WQXl9evQbARtVrX02YWzacXunlRT4oi1uP3h3CxUeD0yiCmRrmjVD/RgkzC4APay/HQw9SXY7fRfE/fhEjDsWwf5dD8no9IaHIvszNgrkxsEUuM3US7UHZuXwusyQVrDEELhLMG8m9Zi80YxZx+GXtjL3wZ7mxrfDDbakvk8n9RRiS9ygjPYHVszGz1/lJ3gkwkx/sZRVO8wOuHzmYaVdN1mamAQ7A4ZdrTIJKtpRud1PX+ynx47MZz9d7ud8REi7IkDyJossC+4qEuGiqxPxYoE8XyVDDo5ckGFUeBFDpV1tOXdf7sxh0Zzssun4NSq+Yhf2pq/Erpufr6RrE0/V4yYXUWNqK1RxezFQxI5Kzx7XpyxPUA0JILBYclbXqxpwaexY3yDN5dzexQBpNL1ddVA/kvyZI2Qtw36qTEHCZmwmrRv/0/1MgiPYWkDKMxOB27/acSm6emrnzHftF8yV4fdjXHv+CwX8hhlS+h4EvewtnlyO0aOT+JxfuOAWEgTRL0cqnKAE/GM6t/vEpZxmHXeJ5M4U3LvZHZyo/q8UzDd/ifRg3RENDtW+I+f9pnABrGrnnpnSnTl5l8z5rS5tr7VYwt3hYHZs9X47PSTuZSeU3StlLMyTs9VPaqxOrapvBxUz1LP5PZjAPNPrqXe7+ffFglcRM6R3kU092K/wA6zdyWd0EJeh/p693dD7+Szikm7JXJ1RVD8as/rIGl8DC2subBPKxWCUx3am1a/Gj3lBVBJ/evoTGJB/QXJpJ/+3724+fPnYsK+PbSJvmitHlFpLmdZyiIKNIH8qVAdjVbWCRjP83EtfyQxELSRJnZFW4zsVi1zUumbYKO2LTUkjRf3d7+3H66zTQ6Gj8FzJ7NihHGZ+Cn4c+bcH1PWqXS2VncjC77nCw1+8krsCnk9GS2CE2/BMNxUOHpSIG/9sFICRNuOb0MptRFZjeTz1rQvqvpI2pF+obStDH7m+q8xvsy9y4d3obrhpepvDjccHC9JNpMHTWj3JssQ1J7BSIswi84eysRmZi6lYqnuCSymCZ0lHX7jYhZT9eiOzhu1arhwjczEj/yQwUzU+Z9MgSrIUGcvDrjKlYM5LYigGYrDvWlL7Arz1ZhqX6Opg6Ie1XVgHsF6khyMbm0xYmrdo+hYDh9NPGwvN5078x4qnWisR058a9GB1To9DV9QvCEj0kpAxXa0eyKhPSPmV1mXt9k3atxl1vUwtMmzW9bZo/XQTBBfvOGddnQ4QNTiuSxB7of451W3KmuJaNi97yK4UNQyolPxkmpF1icVZ0ccYTowuvZqEt/w3sWg3HeFywY6fJGPdlRXCCr4WTD95g1kyWe+z/dX7Wgq8LiJI503AZ40gU1srKsmtnC8LONsR82sI0P+1InMgSLKzBct8FaDM0qB2GGvo8rNgjd+ILz4wqiBoc2MrZMiHtbrt2LuZD/TfK9Tak8xvgfMX4py1MFHnR1F2Kp/lpcyNKvCx2M/M/E6Zh7HR4jTEYCluNiUiwY0LaAx8/nVH/Uzq/Aa+3uUkG5tLr9XWMazPONgUyEsfUFw75F6TFsCby8dI2dc+BSL+cV4dC+V/u2jFNSL/fenjNM+ji9v3tbYjNXvMiRdQLMx07cVzD/8VqL//s//8B6xiOAZB/187tj51FsXrGi95AJN5eWcPpy7Ol/0hZgpW0F24+d31hvbZDly1OSHvb4f6L9Xobl8Fzg+nxdlev6Y0s//4f9SVYx2B/0YZ10jxaJas1fb7cE9KqQqWDnJuQXatEg7YIWzc0bKXxi76fNC2B5CQ7l2Al7aVsKQ+f1/kixXNWjqV9AeaLFlUiU6zKvuM+9dgbDPgchm54PW436dMW6FI5g7lMcW7QszRyf2oPm3bd/sv/rbM+LXJFUJbVh4XJ6y4OpcqUpVlRib771NkeL2bDi3KQEV1WOiWDulHnXrfYNb3jPsChzE1ahrWG9CJx5FtgoogGirCOBKANpF2raVe9EYWJBmKmYnIdzVWxoqpTV6RbeeXp5sSbd+lIP88gM7bSgpY6b2MkX+2Myq6JML+GqmrVBOwzbZtrubB1EQZXPeuM+Vt9AqS9YhMJRZfo9qvHC96ALrchGoQvPKHLSx0H8Ly41JPcuPI2WSC69W8ors7yo7D/TqnFQsg8LKYIZRlTJfJLU6y5EpWScDN3KcncBQzSF5CkT1ugKy0VpFrdRHNu5wg8KE2WH9e1rcKnQ64spZTBEla8KRX9S+sWDKW7+/HC2Fp+MVPLdG68WXlbyZV9dVnL3JpAdL2Hq/JEMpAPV0zdJ5TnYnGUYPeUU1Tv152C6x2GR7G2YuO0sOnr3VxLe+vCK4Y1Bg6VvG0wq5yAuMdDTcWpVBNSFtcoV2QpLA5NiCtFs4hLj3N8kRvsYfD22JonXNq7CXlrg4PpU0+ryAF4egC0KXKcgYb1R64+pWda3GwsBixtCuWl44nZH0Lik84/a/ulJ7D2ds0q+PCM/ZeLex3R/9NRmWvQKKczqFmrH5U+GTFT5OU5kNal5actjDcvT0YJ9b2Y3W7xGmt1zESG39V4i9Fm/XhLE7gIOfP2LTZaI2hmElHilFctTHtkRwTssBZQ9zWyluVeQ2k2Kos722MHuNtGcsP2ey3zDnx83I7r/X6/g2lorunhsOf4TvYnVCg19MEST2pmbagLa00Uf+xwYvabJ/ZmR4+y5fBI93k7JksEXK/X6/3+5hyh/j4FRy7MD71k+xPKXEsMe4ho6inCrqOMrHEu9XTF9JJbmD2reMtqI7OPomANU371cArN3Ze57gg7MzhVjjMwrgcgE2g1MXHw48nKezB87qlBWbwRMsQqLS4hXljsouTFnJMpixAwmtb4ycXZDrD9Do3k5mu/HfQAVwNJ87OW0yCWwVqILPY/dKv3j461jy+egBt12qjQXWTG8pkUimRsq4hMHrWcIsclODVOtwN8NEVUAaGkNqe0nrARWbzdYYAfg2oepVbnh8pBy/IiYvhY58i1FTwWcX7dS1FAvjOIQBxAajAp1al4aEoWQ1Hcj3THfLMrGN7d4I06UfJG8rVW+e6MlXzDjp3O5s3cQ16RfftaM8eKjSa1OqU9rMTTTYlgfnq6uYkPgyrm0m7oUmPWlAo64f1dmwpP4qTDdWhnDJrpQlgHSnATcseTmp0CJfS2u8Ju580nT7xqG3UCpKbcGkyXi0CJK7Kvrm+arQL2WTaAol/ODFPML1vDdYIsBCQktTvFDaNjXWPDntw9+QN1Aitz9Uc5p4FvD1+WORGwcI724iw/8oJhKVVWVW/eTCtRueNIU4cbCchI6mSoIzycj1N1dBSCvts9ngMDdX56bRDxTBPjaSqyphgUL+Kcte1V6UvqbCBIpZlD507AOexZTPnSFkAO5pRZSc0YwOe6c9KapYdtWf1RPKjzbXYU+uwPUmMDjrCEvjueiWLh8IUZqzqOoI5maCeRnsm+6MSv4/hKIDQO1N6Hk/74NTtrt5xvnioDdaqOd6l0th9wQqod3OD/raZJVXWMIEyDdjKZoqWgazzKnHWa/+2JZW2qg+x3gvlUGKhD1ysV47+FK93udn5kZLmEfI64bD1Byk4gViIPO4GbEwXomZaU5PRm7avaj+NBHXJFrhU7SA20293OTWMqmNF4aei2N9/c5t6oE0m09YSlBmQx2H94We6sTZA3OzfbwPP8EegN0oRKTPDBjbuzw1jaOT/j9nRCK/d53W1e6GtOo0S7lNyAOHDqa5Bq4Tw65qT99Y3lGTBQB4bxOYDbd5Opdk4D9cnYC0h8CGgzZ5bRO0+UN4oHtDi5bN2Tl8wgpzu52CDICpcJWdm1qNY7mZz9TTyo8y1w9A3h7EbVsYI/J9okrc4F1Tm4yIZveCgolfH9jGmlEjpeYeDbN0mhtEI7GUJtZ+msN6YgZso5OTjJNZJSnG6nfj9lR/DsBveZek6DAkEDy6bVsw/dlA2y7eYMhUORX33zJsFHZvfg72GePNOi8gDTSLoWp71rgnoe/A9ymPUzzX+991XiFPq4joZTt0DD3h/Rqz23vZi4D9dwgQz3uy9EJyUD9Ck2/qSRTkX1Ade5dT45ewr8DxgmoRJXeiTipVoDEN+Oii69oRZlvdvDXYW1bOjd4fPT/eZ8RoTCYprjBSWc+vbyZvgIySLp2ExYibRIFla6di36k5KceupzIXdBR0//LEZ+mDz09smpP45QP/4ANJgsRRSHy+X67z2PY4u9ddPzpj22/jRC/o3T65vbt7cdjkjaJnHiU8k2V8BvR0VXohpRFlDKv9HIOimOlCJrjL3YxSaoZ8FB34Awn3y3ftMv9M4dcovw1++nadqlqZvaiJRIKMK4ksnULTQqon4aPf1fPp4IrGrMfXnT9MaUd+/GFapRs+ejzYREcTjN/G6pLloQW1uNq8rf0QX+dQeTs78QK8bP3+JDjJQH94Xe4hgCp0GEaPN7drMDPi3EBgj/82kNVj/07E6HDUKre+bu8fUyvFQratQZVkHDf3KRWs/Wrs5L2wrtWOWEqd0+4w0yLS8yxoVYdh+pJKlFDESFFeXFodq5uBoLrxhl4wZoZRObwp03V2cW6im9cEBe2jkXbNgM4fsutvCav0E9M/6nvaaiw4npZm6vH+RUlyvd6CSp6JOeJCCMsbRXHov/yJzuzOESPjltygMbWVilGcod/KhQmw5fVFGRS17ZHIlH5CRxyatvKYLApzTNVWnbojBJRBbaZTkShuKSb6Z2m1/ZpXmu1pNXSRDi1SuZear2A/Gh9Xmj2yMzufMIIPqEdF3NmufPwWfFnoqRJ2c2XuccM0hZJYJ6PSm0Pvh8tvxPREwQi6oedpeNoadX4gL6+LxOWKeXcrXp5EKTVC7W6VGa6rpS0ARA3BWo+N2pf2th51gDHXa9SuP6RBmlS1lvYVd613s8If7njc2RsvdU+2ohuNA7AHMvXXfL1TefWnZS6HOZ352BG91A2xDZ+vcuLk8PIO9DPWwtu8exdrkygjPjVGVIU0nQqlgoN0xcebgpcuQJszpUoHK5z2k4Rn4mnXp4MUbwpU0tctDJ87T6s/BhY3z4qSq7T09ljsqj9PPQ5vNHSe+l6j/kmQQCwgfAs+2qILsh7VT5n6flKsdCCexevdCbJIkUPSB3/sM0iXN9wKdqhbb+GJRz3YX4WJT0DTaH067/I0FngHwkezwxRs7bpT2eCbBZp9dsV0DG6TujsYwoftEWESvvbKsjYRC6ve/xTPmfoP99u5oV4kFlI7WDUukBRuSP6L6t/bpBMoso4OTyHouTwPz9Yu8FZJi7VdgMi5tYri/08MVYPF7JtWp7zmJxqYri/1TVghAxuzUK0/cdqDdlwTWfVoxDhmpDMoso3Kb7QpEd77E0DRakiOOLTDkCyepfG08krFirVSlkyhHEbnl32ynxP+vvQCWioRK/TVjMhqBsCjW2npOVLE5LteQ2iJe1CUDs4f1uFoLCGunhmZwts5JrWzvgLSV5s03XlMtnyP+8Tl7avlrYAq5ISSNt84iCG9i6WJ1ke+L5/rSbtKIqLy4hdE3X/gAla8MXYDdKYaINq5oYES/Lkqw1CWWWFJKqCQy4/UZKfs6jmHasTcpzvG8zPLKvo+/uEB3WNqB7x7VzZbZkgVAZe+eE80djuoE2rMIaDKStAcntoFZra36lDTLvNq1KOkTV04/3bb/Nz7Xfq/GkvEuvg1Ezo3frnXL5PNkJKqpyMgOf06BVdOEuzV4gruaRGEuYeUHiokTChkclOOR5cOv/h+7D2lpDanWmaZ5yO6nNj2en08vTkg7tE8d7ytH9cnZ/XRacMSesQCYmTtM354E4Wk7xLNttku+wa8+UFKDEdaROruDuOeH8BakU1VcFwZ9NxNpv0ddjIT1ltEGEnHK9njAweNAh6gb6e5tj2/cJX7QZnE6n3c4eUFaROkezojr5sHvK5TNl52etlpbAhECZ5rhKXszre+QeXTwfKhNxWfIhpUS549r9siyLMVqsJnWOZm3P27MNq+Awv4krm6jiyKqvzFPenW51/arKkIyk8ArwIHi3bFsvjrByapvjadn2E8HtOIXFlVPPuR5VE85rZRzDobqH8PWPLfGb+jD/b8/Gqh+qrwxE2t1NUKPeEc+yKUIOvY8UPpkZ4h5HPuS1beVk06dLbEQpnzrpuh5W3XbcRyS2dsCsQC7FWzJjYdpxAXKJbBHJJZQsmYU8/oN5rc23MLDQGg70dQbxwz/+I7utYeISHZthlBGGd7lco4U8fSg3WQ3/+/sOKmhN3Wd2yNV5x7AsIzOOzlOUhFJQAkDi+A+hMP4pcVXV5OblObLe6/rKcPlHYjwV7IBTmKYOII4RZaWpLWvzOwF/3emMrldZF8grOKshNzyGzITjkkTBWgTxH8WTG2FyyKCvyvQ+masr55jM6BQjC7KiWUM8igiGrVoyqj9DJ/WkeprL4/tPPw4SuftLe2WV3npek8AlvYogXrF/FkLURIRBXxu1QiknUp1ixNxCTW0FqbMeDuDo5v1tjySmZ6v8S+wEZpC0Odt+andVZneNQEygr+W/rNRT+/QSTbToq6KqmO3M1THhwkUj67QBBIYLY+xYd8miLAFUxEEx8XzQGEiFVC8teSmo/6U0S9fp0NenPSS2oK+KWl03AHGWk6/sGgAZQWrDVi45z9bX+tXEMaCa1S3y+oYntOqptZProavHkucXeJifLYlM+oqoJkx2atAcNxVya7pYclJqWZ6ydBGxwz5GPVaWB/PQZXlkdeI3n1+5FT5Wvz88HEO3p4JdlEhMZDt1iIFuMjE+WT260Ljw3v18C4mdf/Lpfuyn1joIciaED7eYWF3leBSf/tA6FcT6MP83iYspiUw60XT/+Hh/OCZCMPU0QwzWEpVNWUB8DJQ3D+Atu263LtOeSXzxHQ3c+PSxuR3wAGx7SQNACbAKmiqgdRooJUWsZeRzLLE4DnT6pRRdigcWlfXnbyK4TDoRp8fi00EQQqlQRARok2qKsgBseMLmDiD1W9oX2W7tn4XYWa+ymabxKZtLzCsoiVg5gLaEHpPcNIjjq0KnO/39+Py1tUgX5MH8jAJLwQbqTGqJQ0V4eAimpoQXmdeAlqRrR6Up0C09elQ7woa5swP7+AJsMVLmZZtF/Nb2k3lih9z6uhHpLJJ4X1KZQqGytqZ1a5AuxcNWBQaCpcgFHIdaJ1K1eKRdPVFUiE1oKbqmLAAfhGa5ilUbceva7ULdAoF98lGOsytLW5xtP20TXq9S6zLdKRQwMbVrkHbe2UV4WkFgVd1bngmRtsXhjkmNADEDslOjtPyKsvmwvVPiggNIwTyg9C24FQI79uPnZpVsMOJx7RqetB1oUs3rmpjWdqmpd/Zb1k+lMTB0lt8baVMkkhBlUi1Aon6XTmkYqVHa+ZBdUZwH4YOAKC2uSIswQblanhO4RQJ79hKswW+9GTlqd0nDE1MVfiNVQw818s7SBmnSL2cGIuBKl9owU8BQ4C2koBohkhqjYVAVEtwt3kRK/r/DSYFg7NN3iOLfUJElWKuyxaxZ2139zkq9t6IlhYZpi7tYp1YN0vkgE3MXExc4uOGq54qyolHMHgqaYTVUAKGzCipAQwOapLgCA4gJuMXy0FvMC5TDn90MiL300dIFa9T4JGUtLS4B3fQv8nNELe4KIdOluyCn40XbDShLe2b7SJq4lhtwcMMRaS0StWKyAfmpAJ8aKu1OCzqZ9eSts3npEzlHPK6VZ66GclHL+906FDH6KvPWYH83ccH+reasjkWg/HYK5GZJVOjJXSWMhSzOopjr9NdSdPzfpNFPSejRvcGCS22skcaRSPW2RnZoIr55ZoOBTQ1spTIdOyonr54MHhxhetwo0SDsZoF8FPl3h8z9KTnw9RfURC7xwZo0Pn89Sm74OqhhbNhqNC1FvOAr3pVQOE7/1hUd7qdM1TVr9wJw0ep4qXMBVOGTAp7LvDFVxBfLutac+FTNeWC6nwu7eZBdKA+Y774Q/n8qC1z7bdQblofkDvpgi6nqeyCNmp3B7a4/5TLtZVramqYmRS/Hp8+fTFyzyb6uaWf5EZcpzladQLWwWcB8mbdOTfNX2EKjnSRVE+cBGGEjReqowVmMNwy7oRQ4wYZTwcCuqAnpLW3PaqNKa220LDG6td05W9UzMoK2S6u4cfcsbZAOu2YrlONDaj24wQ72yDulAaWuDSKo8U5SqonzAIwwHBUs1Q/PVdqEu6lMJx5WMrBjal5yq2Fqzc9BB2yxusTOSfcOy38hFUMPNfDOlgbpKJSuaxbfc4outXEKglpnUeE00gxUasskS9MOLCw42qwhjOapGtg9HSvkjrtgh5qfxLBJ8kAeOmRm+gZpcq5Zs/xwc8FLbQhxTsOxAKoDiNR2SPFa8lRZCXcG6M8l4wSbsoHdTkt8P+foNXDBGh4L81DaaL4et3LoaIO0QkNiwe8g9eTuS208YoF6ZB9OI33AojZCgqXK76K1ZDABnFhUsFn4m8vkEtkJNoUCq3rQGYlv9zQDMog1F2wKZQeq7ngrbdLRoh006JlNzTFrvtQGcdmxfnYe2TfIWi+sg4rLk7ihLxK0aUEiqpt7Fz/c1tq5XyDMVlcq6EpEox/LfY1H9/yNYlZl8yiqh9oI1l9HxM67g9SxR1z4HXRknwAEakMklSZQRxYXUG3mMFFgnMlsMBN37vOw6oHd0vFvxx91z9BYnF8LZlQ2o6J63ywZs4N4x+pe3HWpDeLyxfn+gXlKgwJuakukWJqhZ4sLYIUip6Dn7LsQrh3Seip5VHuJsPqB/U/L7SHHj8gdGItzv/NlMyt61Y/ZIa7ZJHaw+nDvpTb1wY23xZOMw4e7Y0Bo1jith6qWKPFWOWSPDytqavPvpbYsFhsjQZ1Qid93QU2zRz8gdUButUwsll5R2iAdcc3qd9BZHCkvauOr6h8ejpxTGj7Ak9r3yVTNcXRqq6QMciQ13GIDiAfwFSdzEtUl6XBWidPH7qdl9gzI1c7NV4+0SK5B2mq5QXrXbIUGZnFg3OHvwWkHN+raDKEWihCODwwqD6DM1qgNkrT1VJHFBfJCRwcJXGGzmZqo4ChpWCboTLtSm6HY7ab8JpJRTGsBuQhpYfbc40TDDR+oG2vAAi2D6kqEL7S4PR7tKgpVm5W2ABDHkXzujkWFaQ3EkyEV+DLG9a5+isVOtpwl3UeBNlpkDcFbSuPSrIsgDnH8rl5qc73/2TINUQCd0tCppAZHGr9mhE1xCttli2lMMtkASLZBs/BjknoEcD1AzSrhl8ZolrrXU90Lf42t522e59Q9ognEPdd7xtQNq4chhOWMfR/qRe+9pNS7a+n99fOraRqCpO6d58g+Gygz0ClMW2z3Ik7YvjNqyKww4IUrSGgyEDOms5tOdgn1icXmKrSl7nVF07WD8vb6xReuJp07AaxWwA9gI9j3ruZb8nJI5xJXHvLTpIJBPlb+3ZmP7PMV5br02A6TtOMztY2f1pBZYc6WyWglDWVSCYBpFb8++Nmn6+l68VDSdhxfI5dJ/f1WesQXxKjOyS3zLnX6xr2rmdBYSEgbsM8Jqj799dkJx8lyVpEpcAj/75xaLV+Anygz2EkBdWs/KYVYyjIyJyXOrevdkZ9KeZge/hW26NKF/v4r9R5NdKz1Bf5kQtm3Ci9dfMTPr19TvM/3qeftqSpG1bl1WlVBZn2Fai0fiCPMe5uKr/lkEvSh22p0fheFeDj/d565f05CK73u5VwnGs/fvtW1/bY9x5+vgfcesMSImjUdrckDoutrqeIFKAsVZNcXMmO7q2skU25Y+9DR+R0Uk791DO5hr6d0J2nnTfIJounXQrCHhIuXHjKCygsKVDtMY3BtR0io3e3qfukkPbZ4a/G1oMQbSh/WVLVPpIAaNZPfejTDSrE2G5nSPyx/d8dDOsphI+TrT40hufRQYvTjijdc+8r7r39+NezZN7WeKUo29f6hJUZUXonF7zoPJy8VH2MmNIQskhn6Vfs+yLoh1KlX3n4+0U3J93rC9qx1lYvAuIgeCsF0/ensYUeUahwx9N4S7i6WigUt9JBvXpsj+goKV/bo5DDkVm4nfs1n05qq9qk0fR81awo/nWJRWhtHWsb5gDkCQr7qxnae8RyyNwOZxhFL70GIvsNr9YgukPbmq9ba1SMytJICUKEv7o+G1lH3Dio50OS2ohwKDpBfZUQlaa9N59nxcj1sb+R/ezVS1Lc8wAK259Kl/HEY+Ji7/HJrp41QNq7a2L+Uaf3Z3JfaC1+IAVRTi5BnRdtZp0Wxg8JLd13r41R8337COsC16acZXO0TnBK/bUfOsrdRKK1ZJvT3/G/sMaAggvu3NIG3EAxnOIwh/d6m9SeRqvn889fuEEurYJvkkAeWdAWnq0BJc55ibXK462gqkSaT4A9AWU9K+aYyDtZPtt7IxcZfduS4KX6LiacuWvsVrxSBhWAL6Tx53ffhGkcMvbfeaZMrr+iLK/5QmuHMiRM5QBGD8URmD+e9tmGi7npbUjA2zjxXQ5YuqMOmbTU5+N3uGRZQ5Ss14IoSIBEyu3LV0y8+7yFnaf6qeO+AUm5BMglP/Cc7XfChLsbosIk6PjRigeHVjTN2nbv0RrVZiWTJwkgUQpR+nnVHZpP5cIbeiWlrqgQLIXm4sBiz980EI7tm1dPfZx+12gwkIgeshQi892VNRP8P/cV2JoSY0JKnY2ph/2J1dzb3NUklROgn2WI219M+tQnLByzglhywovXA72dlMrmwDqwOY9RDHFaCUvTkLHcu6uVujaEsnjidzBCP3tMqh9vT/ZkwTRslDAcrbDdZrUk9Eb0L9C2EIOuEUEU/zyYp2vgN67CQwnyUHQtXOHWp2oPX+eFgCUm9MTOvPGLv5W5NAR7vuJwZIRtEkE+o+SQVG3bfDhbLjrwAxdUbTJgt71mmOvJEaN5tXXzKvZvmnBfzrqQbmjd8HWnnd25LZVr83hf1BKpmTfmKWFtI5eNaUb6Esf5lXN4tpw2kMPX5cNrvdlJCGBtXg4eBHYTpFBWbdrc5iOpdgwFlYeUNoBrlIsoxEE+5i9MI3U/HJiu/82VkiAUXZS5V6a/RaMYbkj4w0oueMxU5YGeIP7dFczlxvoW1M2Njs+koZKFD5ypBxR67fQ8SU7itg7ku/kGk/IYxnfSygeWmEEqpcvSu9bmL+sIaI7/+MjK2kxZdy4rcedKsPpd4dk7zGjWbQwTQSt7I82OyAwwhPPjAQ5juTIAS4yrm9vQCm8n+cNLG0S2hn66gzcT5cpTPdwHLKw9Z1NJTy7bv6aKHs5kM67BYuLRhkbdUrav3FieM3kPjhnMwfSWE20QSxTJKjuOdI40W0+HW2tML6I1qjKnYPuP0fr9AK9md7qtirkOa7EYQKL+6y/TPzGiXoCBpH2+9BKfetUxf3ORKbzipbzFladmYWocj0aiGFpJm1KpuY9pU9D+GAx7ulHfqGY71zswKaTiZgknRm9b+EVWPXAeqxiPP8dAtpmpoHZ0SeulFeEiyksnRw7/8G+JdpqJEULl8P32cbt/feghpQazP6dc3tteRr+mkvultZDPARcshlRSSrrh2YyJeeMDEW07Bdy8CkwhLOeKkhyimIShiQSYfJ++1XaRRYpeEjrk6fNXNIKA0Txkv/8aZNIsAlbRagn7862nSCVphm/WeZTK/jrTwRyrUkGXvwk5dTF2qWpBk9luZwRF3Y73TV3+INYQlEQ92chzgYRMLIUxvDOvVsJeT99sdtpHnd6oI7JiUhzLGJcqck0xZGexiR/hRiNAiSQkEm97ZTA7+Zh7ZkPR4KK1HZuW94Q2xTrRqYw4zuvJ4uVBfadMALeIgi8iqsHG2QxR2vH1joTdP49SwgxMl3OH0HBl53ovg0Hh5HLJpfxpV7gqtREchQJk76YQKgd71TGXNtGWVtVRrX9eC1xNuNBUof7xVn49O8oemsQwlYw4O9LkhgCm/5iiTrOHT/U6nuj/2Dkm7JfJwUVYMJHRC+YoArVEjvJ8qQi5uE6HEF+jdymQ7pWg5ntEiTBLZXItUZ/n8vTo2G7juVBxEFLJWxpFoNeqnhTBu/EEBRFYlKYu3fThAp1x5b/CxhKFkm8Yv2f9AJq3QqleUTkKOBNC7mWlKryMdxzNas+AKL8FibsHsVhuxVfa64w2FWJpP033RFyLoYQOAO42pYJfOeUl3Sy9C7eXnWxihh843phiBNpBQdftxWAHZrRiJlgSaduuUqOLCQ9K7T5lsm3Ksfrf8mPCRovVpVjppyiCHcOupyQZGZlxpUwM9jd4pv/m1KTuvzQyRaVDUPvoU7GLF4uj+1APVXv7Th/J9Err9hOawl1C9aT8imXWRyJIzEz7eKq8oEQFt7elSJs7ryKYVl837U0/UUqXcejrpRlN/QsdLOskPgJxG+8q36yOb1rskO68tLQT3pEOTknRtYyjYpQeLI0nFAu+PaCo+p878PHUZjyEq2bP9LLw/7aZp+lSKjk2QUcjp7kw61V6zweR7Hdm8xQLkQRHHeq3aUCz9/eWL+W1ofRE3HMJoPk2/B9O7B+jejATpXr8DwPQoOKxzHdhvq7BudzoQWmE78IbKyTXsBLcpRvCVwskSlE9YRFUQ2J30m8VoggIBCcVVWKSZ91Mp5GYN8vP2uRQIqLcXXr8GgJk3rJHOm7d95FeBV1ZIinA3DQ30Kl4vLjXYLOG5MHcvFg13PXDdT0aeXGZoqPZDLkMqQQ6EElW+u+xPX7dwm6BAXIVFpnmvFWOdhgzyB6GCihkPL+uONxbq7z/x0ggm/ISev4/76hBqOyTDpcREblmE3L5vL3Rg657KnVMkcrWESC72nzlCEtOK51N+t0gjoCyRW6M6nGkdio2yR8qcvy2D3NkcffaGonA/e0GnuUtYNtXdvNZz9rZ8/Ie0EJlfvcNrW705xIp8/3xLPUXLy2kUZi7lO+yfnSeKK9Nck/gEscG1w5lWAxy8ICH4orfb+MbXp5bk6EJpBUiJVN//EriANj+erv4d9sKcsJdAbQPpiHrTVA/9EPLdtR3xHO/X2Fs8uWgoNpi5l6WEbm1jGu8hjnLqv7+ZmleiDTclxYd8F7HROrImsl16eOqc/oENYltuGtmos6w7fnrxpj57EYAcrs+f/nD3tD199Rdj525q2PnKUq9TDR6e4HGU/A+oZU/2y384pJhKz1KMA+ojoZhsopHlUopo9oF+yY0k/PWPPcyEuqc1LIzivgd7NGUoMt0JZD7I9ba8VmxEHaijKLzPXiBoiqamPH/9H+9+VP/kJc3z63csvm20ep06jzZJgbpTD6SeVaZw+ua2GVgmNYlL6GvvI9ukKMm6h4q8eLMhYalqga/EoPkfLQhSyesY8f0nd96A8uVVkb+4u8NK0p4/SSmR5g2SwRRti9giVWCr66GNP1pZ6GPf5cxua7JQZHIrD8mETufPOi0Sljop3diZNcCueNmorQcWMk12m3n1ddxVYYgzSrtOLWjVB9BQecYXq8RzPBxXtz6APk+uNQZ1vBMa7VtI4dP0FB9ylgoe1mP4XuYxhhmo040wCw+3Efj5a/D9p4Zof9H6+2MXNx28w4QAM5NUVup5vxvPF+pLnX07rGsf466ZPrPdlLB/3Q2ValqrdGJD7mt7N88gzugPNVBHTwJv+351zaeBzkSnDd6Lh6WSndzg4v7DfrrHLV3ct39svhT1gvrgz2r6g2sRMLnY12ZwG6gT1Q3nOm8t1JaOZNalS3PlZ6lPY0P3MsJQu04daNWHIZGAn+HZjqJX8GyE6euUY8nfElRHJJmUWOER/nylKqW9NsMfIf7H2qpThTVzEI1kiuDi7/8kci8VlkABWFJZLWaUZ7ulyY+nGgFKTG96r69akLzOpvsptZx1WgC91VqTcXOEPq7Q8GecIauCo3bQ95+84dR6hOnxvBnHS1MbCRMuO4u0UWWrXpGPC1mG3TPPdmmHViS7K2SRE2uMFNVaT+lqqsLpgTxg+iPZKGdkVQzXW6yBOlE5l6/v8CttABjTWY9yIkxXm3Y+d0sLDx5gw8mvcuTKUV5UJ8eDeGhyCagZQn337bDfVX34hNfZdEjTKi2IzuLhTKWaMaupZGWVt/H/sRYUxB5YutC/K8flQwa6pQV4wwBSVKI5ZGVVXBge2TfIA2B+WuqzVAxhvsOub1QMN6BGgurNHFE9MVEybMhV6mZCKmf4eg2xl50ul0Y98ywqE9Dnc1ln2DyyANehGtMzkjM+tm2/PZ6OGDUXCpdlWR7bCOHpd3tsJfWakCwb6U6Q+qFptZoQQJLSSTxfxh1rNeQby9SzGz9pAszZ/Spc1RYDhccXLSfwXa5MH76NpJa9NYiEsRpJrSfoe05mAgE0atluj6HbRCTl808o10yf1Uj6cFBroxr7nmy/+WSb1Va3exmoM7SyzbekMA35NnPQVob9qxdwMdUXiIG3HUwZIzDHpAVED7AJk7Dl6np5T6LHpu5k3qadjukvKpeltX2D+acRcjrtdryd/CQeJP5WbXE8iNphs8lJNck8ElrLllV+oI7FUePIghSJEGjbcgQKTUuns7EDbES3IY1bbHHcdXPjTC4BBi/btmwbZu3FOaUwJq+t4feojxZ3p9PptFsWs3UUtQqpK/+iOmOqGdiCGaYw7ngu1md4F/9HxPcv4pAGWbMhkEzOtkKZdx5gQ3Tr1ThXfR7ghgLUwqwn6yhOoLQXp3nU7C0SLrgNeVVa/i7yXl5QrqjriUGNIPV7DXZKRO+wITeEDsjrJe5SX8v/0M7zq4cYPxMkaRhSoC+mQtlJ2Jxq4aC3gMABNpuWTNDvFGWjsbyN3I5iPSx1XhBoNReCtF0bMOmU5VcUwlVuG22PaIe2lWhL6lTX2WzYll3OJCgVR2kw6HmtYTjO85fu+5sUZqOojnTzGQUYm1P9lh7s5j7Apqs2RfVhoE0u9iiJEyvLG5dWbu3jbLr/X3k9lgtnKdWNResPQw+zxdIlA8pO1+ZUEwwjBfjCpDVNQSmvmxclhW7lPeWstMeHZenlRhG24mO3LCqZv92cx9u0iapJWmqjF+s2KGc39DCb6pO1pxwo754r2ONAReVGsvPhaDPJeTUCCXnWF3YVIKp6j0IyOl/G2mx//agS5aH25nhqyzK+1XG3kczW1Mh1Nt3fIt3IOdZqi9ArvOMNEy1htoYgXE8QhGycsey8n8q2nJRQm3ny1XFvLSoMQGQ+ediZkVRKka9xJIcAsY+18d0OfLrTYVfyJjaYn6GCCJ1NYhxyTWOOtZ3njwgzDH3g8OjdlhNKw16h8wNsQLIUinS9WT3Rj7EdiCUnSzpwV9gQbIZPd9bb6/WqINItzrx8Px4s8gp82AnA0Xo36lDDjMmzrp75gO+IjaYk6zzWexJBj6uNgSOpMmOddkI74W0m3KSGQ1AxvXKiUWDMsuzNXeUpRleYidhMf2sEXlM4DXlQlDCVCDpPAJ2yqws64gUePcRBlSWMVAXV+S0SjSgMhDFsnacYPyhhGo5uNNFFO4HxfWQmNpJLKRFAJErR6qiLtyVaSmarSQUqD6skQwDI+iA8HAMW7NTFrFKuZWtAOxMjjru8Y9VHjBGlwbHCkq/XLrBsTs1uSsSQY72DCmeqNxnCktrZoNpwPFW6FMoB0A2y0EQW9DSSmdse0dXX/Q/RBWxIUGroYu07VrUb3jDxOm1YjUZaJT5PDrBTMy8dx3oDmGWo3uBinCCeUycXDohx51GiUBsiSV1fPRRRgkeadE7CVA8xqmcYoxEMVdaogUzAnqtH/Uj1r98hekU1TsiqCAu9TDy8nJcoT5VsDAJBGgEWbMhv0qKFRZp4Or/uqKU7v6cmdRqJ+PN8XnR5+s/FnNsGIDOBLN4HpyCDluWC9ykt9+psDCTtAIAtnFJekCqpqK6agRzkI0YMHJiXDSybyzIt0050/BPdJ9c/0jC/wr3cCKddamEBpKDtEIRYA8rOaTsBhqRPu2WaT0udi+Q+h7wXdbs2AJDvNBUxg+QgJ/EtCGfffIXzZ2k3S+k3j1Ccu19BfwkqnKneBqwhuHS4q/YozEvlrPvpN7/B0FGjykUxkthlQxWLwOtszn6gqCM2yih/WCIYJjF6iL89B+Hk9DW86xvU8TA8k7D7zQLb+QG/3Aqnqjf6mawEdwkUovPA9TyJKglnNh+tK0AVuSfGE3UB+ZRaEbqbR8qc+kAKnmdbZSNVNe2GhTOJ0UWk3e8mPFYwqJZvsajDTj/sGHK4Fc5Uz7kRTq86cFFhOhMazS7xako97cTOqkwcJBd94x6J6jA2yV0qjkmMFqL8gMQ3n1/5ODdVX39qCwEsOsGx3qmEqGTQ7Y2GLMJW18uFAVijBUVCq1wMAnL/+H91tmftkKZUVYDzP+3Ebyb6ld9z035fff2pKvUprHorRCFI/MMWtjAmsAuNjLLABfjmTbt5rVYx+/LlBX61Tn1VLk7vb8UwhQjsr5E+FGTXTgBSlcrOToHzPz3EG/fJDb7xMr1d+Rnd7BY5yCOrjqT1HJ9iXwFZ3Ap38qKASWZtgjNv3r5Wk7cVe7A+As0mpTIkLiUr03hCQu19VFCnP8BOXUwnP76YG8SdXyrw8sxEHGTHKY8Sf/q7lhDm40D5AK/kg0wFWTrTBZx5Uk7M0CIzy3hifq96H6H9p/MfmGkKP3vGT1Ww8IoEbOcH+Bmor/TD/LE46VrfgaixhL22/V+vQashhfs4QD5w2obsqEBVSRe5M9UmlIv/W/UioAcqQk9/gA2pSZXrn3s20A1Y/SVxUYmjFmXStb5f3sLRsXSQR4hETsKF2e5Z7cNgStMJtqM6E3EupkzUgOaW4/N/5mJ+Ea1dSSfBqmEw40pnGNs5uTH3/5P7ij43gzLd+gp2HPowCXhhHBAGVEkEsQzM+vVF70vf52goYPOeyVpKnvXE6jC2cJ5SSQWj2xkVGDFNSZBCEVIT/ZFJUAIv3fpmHBAGVEmIWLHnwtXPSMMtKQmQde9J5UrKkXQDJIlKlWoN7U4Wl6Z6Z5++KPMpBhSGkGN+xhOT6Tj07aoCCuK3l4PKQO4tFJkh3nd3hE9PfaC9CvNRrlLh7sRcj7+GFDeSqnt6Vx9fjBBCroUD6oCCTR4pC/oGigu8pQvC3v2BQGPsfT1sqQYe9tR059XfmB0Q8ZSjVOw7GcFiqF1c2p9v9tV4Id53U7moYr/qNbpYZfgM9LtLC7laVd99qiKkei/Oc6T7vitg4smfpSGtKfyjCOSd2ll+jHf76WYKAoUeRjtRlzjR4vCCjYpxoEuKkkAY/qwo6QQpqVoZz5AOPAR5358TvYc0vwuSJL9xwWWA7sSH+aeKi4560YgglTt/gIVdRg1P38QA/EuKnsh4XCKXalsCqpnom2neXb7759w20vVWirUi8DxhCpi9J0B3Rl0nZpfuBiAjpKlYMejmpUBb3w1zKQc38HGBl8r48hqAvHTm3NwYVuk7o/yLF5PehpCyeK+GaEd6dt0ad7sgYqcuJnU0VTiDjwm29d0Q1/WV9ukLUKxU5uflpgqPjVefWOnuiRaqGvRNy3OVH1UQaX6XDo0DEQEh0l9h13/Z35jTH8gyiAqMa23DXN8N3mqjckFjAzBjLcjAWklgooXzrKFvqnrMx8sI1Mbr3JiLUqWCz/LHutytjhFtozI3ZhckbEhNKt4MmoglLnzjt1BqKk7FzyzPMJCOL/KG8uSRlx6wQ9cyz6KqB7zxUSTnqsklMm9HFhcmu2aQC9D/23G5W1UwMu8CgA0pSr1jLoVv/Lb6t7PbFAz7+vgiLdqCqXTNIGI7kCC8MIIW5qIapQJoiZTnGjVlgOsMSQxKW7TWQ/TjDgDkwhlGtGqxl5IWtel0OAhFahRp6PgiCeWVGmkjCd+gAOT6KOPDkzRjYtembVo7d0irUTW6yQQbjW5Xngjq5W5e3A5AKkfzumrQOgGdwmji6qwaPKYeX0R446VHX70NFCRKVxwgP5RqxnTtoGyTK3tIC5z7mg02JXfFan887124J4Cc1vYeywCdwgi5/r+8qA02lscX6/AYsd64Szf/RwU/umyonYVjPvL9ZZUYAl6cC7gSVs7Z2K27O2XG3XACnJ12AHje1z7B8ipLvZ7nf4xGndaBXCh6cozRTmG0X2rz/QHiLttkWXV8sfacEWtX6bETW7TtTQubFzQyNsfKiUklHzeZRgGil/2zj5Wo6uAAw3i5m+J9yeQUhxGAqFe7DQJZLGIzojmZisX8zxyX2kAIJnlmCO/62RXpNrg2S0+0LorrKcM4Gq/GTwdQzqwbUbbSly23Q7qQwtyXu4EMqy6vYWft72VgUKkn8OYEhw731kttfjv+wnGPPeDj0a3fVXrwY0w2b6VE5lh5Mck0pnOAZGdvRSVPbEdFiQRaY9HqZXqqs05KUIr3IEVVNChvhkA1EBvlJJVVltThnEUplj7/X0B79fBqz0Ncm6VnwIvh5f/kME9VuYQrmciEStpykVOxqBkXpgfDbsZ98ngjSN7LtMjLa051pvYHRAPxcFKz9wdenRDP5edK8SJ+m50scswQHvDAyzUChVV6ArwoC01Lta+UE8oEuto7UVVqL+UbHxiGbjqaZbdrUK/ktQRK4N7BF1Is76u8SjnH3pkNAfAhO6lsOxv2vxVKcfSP/+/UU/ktsswUXu2Bi+kmXBs3xPaRNc+SOZmKSt2FkGhAJc2FkBT8I+yn4CznfIrKWN7nsi1XHuBzGpsBUIRkpYKey69d8PsffwsmYiYeEDxwMi0l9BvSEtKs4mB7agMiDXCJ7lqclRTmcK/bjQNScw8vR4NKare/piKgoJQRkw07gup9jnWZ5RtwY8xczE5qFqXYRW0mF28TYhQPfExL++CUaEGW3bl93zmBXQi52hJKywtzTgAvAc2bm5c9aX4dGeq9fdvaG2FAbcH0YmJGBOf1bZ2wTo5xvQG1UmzhZKTyui0pEQhIEWJ0D0ijhx2LrkXzjDdvr/9L253PbfnV9yf93UmZGF/zvR2QByW9bbftH9llGudgBBQBORUQ41yas28y4uRLKNpkHcbir8urBLG52wFI7tf4ONRIBiLY1d2E/zjp3UWCjO6BgCDtAnMax799cnf9CZalf9U+/kPmdyc5hqpEvzVl+C5MvIanuxkwfmvhI7A/awCgQsm1PPU9Rf/Qy2lsNhupykwKIvjV3dj/+FcU8UVgzHPD6UfONHHziHaSV39xd9cefvx0/eT6SVuuTjKVLRcDLVeno/guXGBkEnoGOWTsx5lGXZX8ghaUEC12u+JgNiQgVeSDC/dcSnHiJZqXWTzVt58sprF5aJP4pPWq3d0p5X96+HT9pP39X/xJVtNCGEsk1Iu89TTNtMrquOlzwNqAHImgpVMe5PxBoewSIDOpmsFH2Fd3Y8UL/3FeZnuAzZ26um3k+f7iTvt01NPWfv+14jt6qmlmjIGMOO+zIXJO5Vn2q2kMM6WqglsESE9qDg8P01y76cXPynQPgOd57l+0UTblyPH4GD7cW1SVSagXRDHTmWl8LzjDUoCQA+tHWgT8km6p1CbRWIqQiAg9TcghPIpnUgp7IZCTvn+MHHhV+XVGDP6TixTFqbzSfH17Qd6+zNY7eb3pcBBcEwEXWLDV4LDo1BALpyM1Heaq8fX9qv6PINj+7SdcN/5gisCe/yalp8+PeUpjistKCh/B+iAyW/dDAJcTlcIeJoTFgOEgteh5pvCzFgtFfca3sPOYuKH/j3NxDM9y/ZGbx0bg5Pd/kpTe4nqzoTYvJn/rfqzzJvVwxmGqE40g/o0Qi7yQgwbFA5SNiOn+o1WtFQR50JiFaRVdUQ1szyDpDZYf5cTsq402/TkrHpOsKmy82q2Sca4z0izAS1WkXD4pGviPU+wNg8+a1zIA9W/P8KV/vLoSPTw+IR0nwYDeZrmBjYt5SC6vMyNOesV/l5IwlDSijfhsGlKp/tQ8QWmKj86RUW4f1Hk2dhADUPf2DF/6zi4B8BwroPWOPHWmaE/TbZmZoYgQdkyxbDFB0Zcb3QYMv6f7oPqUD9ClKiyEHsllKr+aYnNslE8P+n8/Bazjmxx/eoNvFhSNyUqLj2+QbsSX/CTUd6pbWrULvqFkQX7zJKQUEdXJP0N5EfsfBYrM0VH+2FQBkSDzm5xgepczOYb3SUjH3MkbF4kMcd7CbJW09n1r9QU2NmSRp7pMhaT2H//8R594AsVoo2m+/Zan97B/VukDNiEmjeAZjvwfKc/GxblVlHOqm2Dtz24RbGHceSlo39fTE/+bQFE5MMbTDI7x63954b9VLP25bZjPHTQ/BvICGgbDgLHUBi6u/1S31ArcLQPLAlW7emVXT4MKSfA/RiWCWkEo67by7Sf4J03fW2mot71q/u0Zapdi0MmMSUgq/+6wSP8WnJ5+qpvmavRYoMXJK/97JoGPgC9io0m5TKb/MeySNvic1kiUpQAs3B8kjSj0TU6GTYlJd6NFpZeVcQcmUrD2h48SftKzL2WjumhIVZeKU/yP7Ex+Z3IN/IExnkCUg2ko7+FvcuJBwV2LqUnJBzVFNvAPKeZt4mdcFfrAsuBDBlI7NcaGvCkYV+L443Id273oTZ8hHnP8MUyJs09yY2CZX6tFnMFlkeI3D3P7j1oKxbU4/v5Xvt2L/Z1janrXB6w0KPYjSpyzv6LIf3yq5BQYWxZ5sCYkJ15J//j/foPDunD37kXv9oyIhCZ+s6Dw9RQ39h+fEuE84tz09V3B88SKFGpwWSQglapQnpMkbiY/u8hpWe07Cs9jeAIxNvNYM8mU7RlZWWZrUFMU4AAwE2sBxIjBOZPFEMwhaaGPMYuEpKY5gZH7AJREMbgSw2z3ojONY3tGXEoLv2O95zWNyT3JLSMqgTHgLnUTf1jHI8uCD0lIFd6q0qcIbzRTcdsB3lsxLG1ZZbsXdCMXMMcMGIKBJlX5j09ROfKGCtmuBpVFGhGtQ0pcJmeK8P0nNmmrg9vuW1nvFtu5/wrLG5iTTrCk97h2LWKDxGbpNYSnIb7MDcGkbFzM27YYNG8Nhwnl1suAslAUzk1qejP51YucOnMZhk1BqXPdzBeR45fIOsGJvRQUwLw6A3xtekk+A8gGCFjx/1vQ15zzTnWrmhSYSX8cQEf4eXUj6dgEjhxDEpzA+K5e5BQB24JSQcVWIdyrKXJO968bsTLP7QHzTnLjs8QJSks+1Q144PqYahQXjw8gxf66NVEKLDxQa0DzszMoh6nxuBC1KnmGW2PjIkgi88bkTfxenVRRq6fJw8niYPRsQlKzfaJe369amom1eszhqWIRvPxv1wX+vqE2kBzbLVnszNm4uIpN/FKRIrtksyqRXAaRkn/pcNb41r1v2qFLm3S3m/WzF0HYRun7PCwXdHVCQskFQuoC9iTXrDe50QS+NnP0JFtIdJamJ62iDG6fezlOEMwWeqlVVTUlyiMpE/jsRQzgMowcBNGhEKHt1ua9oHL+iQ1TFmiqwCt7X9qaGxcZHaeVdqRm0kBONaHV441k9ujk1AqrYyOTCvn9p+SlhJvzbE6yA3lcSboSC1Vv5ItPlV+EQ/y2ZGiT5pGcKUKYughaKq2+Md6oAaMZojBabNOCmn7aTqltV28LGoO4AAtdJNqqcaiqN3KAXzSFgGzMmSAjouXTWA4VwYdcjlwJen1dI64lqFLZdm8TRgd8ep/lpo29xuSOtwmUW8eFTCdqgAAyZa5yqKmT9ot1qAgh4GcWWQHCV7utD6lB1SKvZx9vESFLWyzNSrVFSPAqaKzHPMRfkgXWYcGr1d67zrEi+ABfKp9J/LmyAg+jTBOIbwhPNfISJmyYAAuotU3IONOWH/YhfiP/yHXNuSKEwmAjhdlIm2HFyYVhhiCMkdoBHtYjP7stpCSMIa3Rg4vUEKqzJZOIg8iNu/zZCqLKRY3TlwjSkMg/3JcTLFEghmKRGAxzCd5gUEWWwn77HXJeUxbSTW641ZZpozNiFV9ODDGEuuhTG0LxEZQTBiHCGgarN3H2QPNsqyLVc7UZIrHJFDH7CYZUy7raDcdhWK2hXvON+Q9XUL5Fg82zJoC2Jh5syJt90CCa1jHWERRYsjxZkRiSGhniuz/YdP3xqo4tkg/xDx9+F+1BjJeQAOVDUXIN2Ac/rwLDgqpJzM06SG/lTxfrRK3X8e/6if4bH4gGhV2Xg1LTZgvsryCsAAODKkNB7B/TTLFEIul0/garzn+YbqfpdhK7f5TTGUeOQC1VUohpH6EJRstXL/bXPzclR7UljEgeFVSB4ghqbNs4uBiZDfmpXr8dZ6qpkE738lMXgSI8y/mcWZOMkxUaQ8UU7uEMQosObVUztlf5wIfNO9kOar4k4YflT0F8QC1VahcsAOdSMEOL2AxpJq240cJ7UfHgR/g3yeiE43Cz4APOPK8NFcgCcBqV0KBEMBhbIKEzkc7AINZYKnVrCJ18jjgLJEt8rxoJ6Iv/UmxXXb8J9s8xVIfQbop0GYjoUN40szBu2QlSI86C6lKhMEypClPAIovAGsCvP7XD1g7oXfwXwU/0CnyIyWdaSv7k7TZj86f3Fz1j6YdHByL4aoLQELZGurSxwOAx1eSRasFHiKUqajZxzqOQCtWR1Z++xBAhSA0SvkB7pEtK36eT/+CKcGvhJFN1J0BLj2fNxzdwqcXysJl8GRbCIlFfYHj9TYFAhLW0SdJq/VF34Hgvs6lNy8i1gLu2N7U4i8FT6fZd8PraAq6VdLVotms3UEzD9HdRaAjEeVp9bMifRbdvAnizmxh1xWKrpAQ6Le2tusdegfPDe5Jp02LBhd7khAiGV6XvzajUssOhgjd813eIIIUyu2FSAp2Zl88//vUP35mU2J2aTSP0pyF+6iJoqWxYDM7nOdBHL9A5/s+x1JZJyXQeDN7TGKNUI45MasSEKfyY06R5YmC5/foDAniOPxLbJqXR3XQ2f+PVgg9oEcXbxWqwBaSkW7igDNJaJQX/4UXJ0au3c46j9mpT9FJXgwUcgeX+CkIAtW21XKMTOhttI4LS+/1oYchS2cxKMIhAcgBudsPQDjb2wYvLS0PYgqps2deGMB+WrVb9gYUAkGfS82rxk4krqJenh1iW3QnjpuUnZOF983AUSXJFbxYqYDm++M1njkkdnq3RCapUxS2KRRfxAR7zhkFheJaCVQDHFyGEUVs/vOhzwTLD3UZl2sl5MwUAaUprjs2vBBvAEt7N5xhs//Cih8TXJOSeWyFztzIWWPPyC8RKsAkCji/iGrkqkscdh7i5Hh5vxKey6XlbDVZvdrMdX2RR1026Aj6eaxymn3zqIx4GKlVRoyvCaGfLB+PxRQ6umIRKrTGqpI7HLYQi/kyqafmAUmpvezLnlO1WtIPx+CIDV0gy87AVbECHw+FxOqRl3C2FBdJozDykytXqAQvrC22044umAxKGZGVYKYm3LvSigF1I94+P6Qp0ccxzK7G7VRNQMmd9mI6rFWH68UXL6Gb9pMdpBxSZkkoJ1NYPd8ftgoUiEQojy/P2pzuSzSwIO44vYs99uEKSx+5QeyDZlRJKZaTE5UPi2jgoYsA6fYu4BheF/eDw3JCqlYLOwi3Q0kIDy181PpJr+/WtC75CimpNNbVmUo8B6A/PeMMpYzDW/gcvgo5/O06m2CP1sMmwgFlVhNiwGOwIDwDiYeIKLvpeMIvfErbjeCL2sMmwACpViBaAyYBvODXjSp3A29IHdxaXvxuQE/ydSu+rC6zUdWFKeH/6UvdAq4Drtl6u/Q7JX5yLUNs+WBCdJkQIWWGCinpdCOZ5jj0wUc+KE6T5/VXmr6d5mndbiZkpp3cFGKLU9J4IsuuOh1SweWDD8xQCzd9lWXZpHVcs5iJt+2ABuXBng9h8WpxHHWzkeA5uOEU8pkHNuQqB5e88z5a3mlsLC5RS5e0lYcYNp1+BuFw/W6krvc3G5aATiHlhnuGvFudtA4wCqPzHQ0cWZ1vyzAfgAeJ5OidDGt8d0DCM46/yVnMTobEtOymLT6rixWEVmOc58kCRd+dMQ1NLlr9mbbugeHUuBHhHJreIDVt7zKYGPJBw1pzQ/PVoGwkLPiCSOprmxC2NosDgwbc/iRw/Y05cFOjvtkNTRfCkUuKRLDnTVQw8uap5IAXemdOMdmWlFq3VMrTthAVKRUXbY0ImRRZDjjJYcg876Be7YZ4zoqkVYsN6/aVpmwXVefiA1dPo8UQhQ6pxLTjEA8CD4Xw4wWPdToZxbcchaNsIVXQ6p+EZPQUIETyT9K2BDclxzmE3/p54oD6gvXY8D+Tb2UAxKNtxtiRa1eoaGFjgJpqzISXmil5oGHefjZVn1d99enDdocr0PBZB/m5ONNq6wxm6lA+pczs81QcmzoeTlOeBKG2DwMgnivYdvvSyBNwC2I7xn50Q2oENg9IyKjVVF3QZo7fcuTkPfg+1zYUF1PxasRb78wZqXry90R7HBVdgFjbj28t8JkdWZpAgpxvwwHR68Vyo9jmK0ZDaMPw0u/gAbhGbYo6y4vcPI47vpSTM+Pl/hSbZTMBCj14axrXEt2SSDgWSMEs1P2y7ymphK2HB9N9AWcRmFEmbdcowsxe5f4XmkG2Nop5OdLXFN5b5fMashn6lb7YMmmT78tPs4iMsUseifFlwYV5TBkZYrqtooRTffJq2GBYQF3NjkaRZvgyKZd2WOmY3v20tHvkEh1Rd6pmxNccwZ7UysP7Vx6aCGsDptNlgRCc1I64+ZxcWsl5U/as04FJ6u+W0dbBQJogW/ODziteFjBmzCwtFs6VPZMDV+82DRWcUhKmL0KSyCjV9lnNwyv0rFKFaHo5m03FzcaUbpFRVe/lwe7ugrxmHljFlYJCIeDDiottOWAgBmdQw7KJi+QFI3VsQ09rOjx2If4UmCTPtTieYu8cthQWfQSaVDRms6G3NpDI4kubYNhMWfGGMUpNl3C4sSRTiu8w3Fg4RSR1GEmUM/vyD/VcgkriWdKWwFfNGQqMmDo5Q0Th1UcZMaoTfvnO7wCTBV9ck09bi5CIbgZEqeI55vZosq5fR/SsQSUN+bLgsdOmkqKFkGVBGtZwN7ORqwcc0sh+bij9qARgThUkqZTafN3P8uqFIIo5pvC2WYxqbDgs8UuUoUwbvgpIEs20xLPipi5608ro1a1b26wYrkVkQe3XNBsNCCva0ZsrgMiCSKgtYxzT0q2s2GH/UDICKSJV0EYukydhd3UQJJEnUMY1NhdbpftrcQxLSjZ9p3e/3D0PGAV0ScHXN5uIneT35wvS8TeebGZkyWiHKRBTcbmFcXbNV+NSFKsL3ZsBmcmQLu5AkbrYTLLls2lSo8YjuxAZz9jYqZ4YpxJYEHNPYdljASjsbxYYU2cQuKAn96poticWW3nEBv7e2Zh+7gCTsq2s2IxZopJLJlUKAzHWBOlOedhe2hMq2MbGwopVQLlyN7iAj2YUkYV5ds+2w6FpG/NRFtG9vkw3f2kDNQmXyo44UFgTArs+fuF1AEiOO1qtrPP+ORu3NLLNjzT3Mj7Hs+vwNSOLHSr5uQiykiKxVsemjABnyffXVmCHs+vad++AFqkSU23wyXF2zEbEohChSlQa8lKknW3Dr9vUbjsSgnwxX12xBLFSFbWilxDrekmMku/rNrwDCu70EFRdQcA/bkJeQioYemm8eKqolOYawC9HkxZd3UulMGm5AHpuFI9FREj4LFtMfm8+NQe1CAitMOm4/LARzxwdXWrNktBU/KMJRqYZkFtyIOEbwzSfveIBRt2myGbduiAqfduBk4nZEKXv+fGjtKoXNJMbYdsGjDYoFhMhms7Ksa+hrCFSC2sc2xYKH8Vp15ioxBrWLS8DRJsVCCA4+qUHQc23pl9cJRU3Cou9leVOGMAkejirbJ7gmpAAV2x+bgc7k/tI7zC9Ehil0y7pBSKoseDFopylMS0czc7UYZFffQP92TQjBgFb6ZgCZ3z/seXEOKcn3aVTew6FUicfcM4wzcE0IjWnkRsuDRkKaEIMKR0/sf4Axhx87Rg2E4rY8PT7mJxnZoQb+CXaetIpVUUYMNJmfqltWMYAVE7LbAQc+Q2fmGklZZHD/Qeb2ZjPASAlEsn/3ZFOHB8/yK3Y77sBllpq5LkIRSB3Q9nEKXGrQlPGs840kkVFRzvBTJp++nuFwN8zAXxCI2AoJwEna3OkWC8kwumdSk2CbumhzS6no9xsEKNYBQaXocitIdeCmEBGI85Cv36DRcTqWqfO9dMsc8aWdz8MMvIa2S4rgWmWzBUBXciY2qe8nI0yYjo1BEawrq5M8hxFQUQaUcv0IAE+ERe1kRms2jI8g/QeDx/PMiLxaE5ZpWXb4qMc4A29dLB+OBzUYQmBr1dRTOoxvFw2fP6E4xJB6MV7kui1P8zzN82m5GnLgLQvmFlWradqgYAW2+b7UPh8o6GmqNOzYpfDdb9OyCLeyRhQiuuJ0oIHJUGwE92Y/50u6TXQ1uwUKsb4b4yLIpP8PeBIMnMnnbhK8ji2u48yBV+IxWRan0bS7olguqI8X3QwV5pL5py5aNMryaxWtIQg2CdLTIw3jc7IprzHpMOhDEM3hN7nNK7DY7WBTb/1lWCWkgNZKiM8kwoATpiLmP1gfBYgx46xNPovYdb92FAPN8QST/GWYC7ytEzN0Z25Z8dolBjF6EoWcK6m2/EpRI0rgplaJjDqO4omoJaqYBpN0ulY+ZMFwg+IQTHP4yzitUCxdw5h7jMaPBIwS00q1cQshPYb3XOIgZ+KHI8jLkQzMEri+ySC/OvPFh2VmaUjUDVbS2m+0AUBAg4cRTda6XXE1P2P+Axpq7m/sG514B0HrLpQ/AwRatyCWw70/BMQkfnjX+EiFQyMMLwDW2lXDsHntR6wb8SOI9sxvTw25o4txR/yA/H+IHfRNXK3P+DXObEVc/wc0hccqFF2sIFyJQjz1E2RhWpXkLQzKe/nYnviojfFGop8oCr/8gHqAw/bHhiBgtNr2GsECxpdI9fUY4g1EqRUeV+oYIYBAu0w/O5BdRFAageMXEDqSrR+i4LNAkN+A7CFKJqveYz/kACYwmKOjAl8Prn1acoXfQMHNXbu4BTBy6wJA5GYJw6spR/ZsxJ9TIoeaow/gASv/ITDmJiM+O3UZVi92bcSfpJDR7EBkes6LPbzsSHajBMPfEAZ0wIUgAjmx8a8Gm5c9QJPgj0Q1mapactwKGLl1/IA/OWZ2IDVVEt8tzG9D0Ajok08G7AUbogzGMQf3CZr7cDXm0kbRfcLulDuFIfZHVPJlhIAEixd0IqsuWF7ZsbhxZarnUmkqLm4UPTQeZjxUJw8ROIBu3Xzf0I2DP+mb8BreT3QAOaQJ6jCDvnGC8wCFImv4MSugI5rhwspmtNm6GJqk9eH4giAKN4HnMQaXxwhBAjSKmNn4lk1FXC0goDhXWpYmNf4AGRAVZjGgmE1IZaOXd1KFUZUMLXd7D0DAAiggUbBixZmbbSlt9DrtJUSc0VhUauVg/FkiqqWz64cnAWxLeaMwV6kL6JjUPfVVlgQJcFhGnot7yThvTMqxQ7y1CAowIF2FizymBAdQRPHx7RfYZLpujfDeIkYwPlIb/2RxNRYBDuBwYFoVoo27SYsyotc3Z7sIoTDXTwN1ewBaRWoxFAi6UWF+04rmzT4jCIWZrgxnNAYkgAIi00VlxgI1T4xlqXJEPqpo2Z06JgETEAWMc+9L9fP+YcypJgiAsH052wbQkKIQJggs6XY8oG1BNvS6CyzEMSmNrLgamAAj4fPAINC0jjM7kB297gLJKt/vXviuMo5NAANQCvtXgS885ZtMH+1fI1yNQ2h6W0NIAkLhNRiCtY6DVUlSt1PCMoeffnvbWIQfF3CU24gzptTzAmKCoOZaTsM5/o7YhFi/r9+mDvKRfHvbuIPrdYBkTf96RwYIl7SQDaVet7GfisgLgq5y2s1Juo3TEdMvOPXcxb14HJWuYt9etxGSPX9l6AA2ABD0AvClpzQLY1vLRtSMncnVSAVkAEJQ6r7OyUdNq+m8CUDW6Odp0ambDMhtCFo95Dy9VaduALLGQxqGMxrjEZoOHyIYQMp0UbRkmQvNycHVifMU/PkTQwCybiwcgxDeRfXwGCMoQBSYpdmuTK0506RvAzJZCELVlZ6T6mrQAoTQygX1YK53anDjwGZZVnkOPxgECJLq25tye9v4+7FK4A01AVx8x3/MSqKFFYKnzsqEq6j5OXLBCCFY2ED0jnFxZfiQ+pAMcuIJaQb+8mX+rIa6q62F0fNz1QjlVEFIhW+9Ni6Pv/NNj3G+iWJRNyhZWDGKafgCslNVhqNgSBC0IrqxAdSlJJ4wB6PIVm1lTCI/UOAmUl10cYTw2V6CoKjVZY0LY5K/jhcJQHZsKoWqvilmVw0ROSAOtoiIikjei/V2guF89Uk24139jbKtBvgoGOf08w5bKMHO1b5/w7C6qekR/AYxwIkWbXXIzustV4lrwFulhNtGQWXB33iFanZ05EFpROtp9cwejAuvkv8cfizZcQu1+aUkuAU/x4RfTXgR9NdHdl3fTaI1EIwqO9pBbVg0RrIoEJy5cWNQliBBlx3I4IAIMjTn3t5kBVR7R+iyWxDjYMQJoP+qJ8NYlKUojCY7oC1ZkUFdVxYFZa2g9fNlpZXI0o9NoMpuNoweCEIU1Di3PozjKi1AK/C1i+kJP5IbirYHbdgBUfGXMYIT/4o6J3GtFs7RZHwuNJWWZ3FTWHNiN5QDoot92o/Hh+EGgrG7oNlMjIbCC1yobk382pgshIKWafqIwlgJWhRAGgYCehoRyqhOvQ727RmSP49qf0qzb4iMEFJMHPGdyXr8dEBl60Z7PIKJZha4taCtArA2ieNQs3y9XcVd5asXIA5w4VCwkdUK6j4bMFcywfl76KK+4PENUvagTDatcdXb+d00MIFNRLSM1oQx2p4sSmEokTkdPNgWGLuxJwwyWovEqNTBqym0CoVRTeGXw8bgyevDyAQk0Q2O4xPUzDvBjiQtndYikYVkMIW/8mCwwfuB8YCQ0Mm7rDG4l09g0zUEWaliHu0ejEywQWgF1LKeMxgXnmRBfj5i4YkLvu6jk52amGwA8wg7xq+zMW/oNi8dRQ6SucfIXyX79Rf5st92aVjnFriyiVetXNb8K6iOJqZLQkXSuR86RLojoLgiABIU9vU0LfM8y9YLBG2mo1YtK1hu4FBqX0F15JMvZ+y0AiIrpt7iCQEUlyiaN0OvWnyKlkVU6gUI2ooOm4Ae090ohQnmZI+roCiu3mgJheNKFcIyMqCdihUwv1CVSbXJWw/MSJ023G/GNJE+pUaR6iT+6mIilKByJXzZTC/UaqBskDpwb3+ypikBMYrEpHpL5ZIKfgjmDhNXKTuvUOcJI/igB1DnGQJzc+nqA+ZVdxsW16jwxEIDTRgZpVC+yzYZMM03n5rJ4zNTcrnHA1yc745MswuNlT2NkC1HMQdzA/Gkcm2/4Cy/xXwQFtvDRlwPVzZyBUwvNFY4oJgPKBQuUpFg8QBxabJohMYCDj/ebXrNFB9ZTxZfuEBS2BU2vnc4opgAkMyRGOIv5oaKy2K5CKQafA+23gx+RDGRPqWJFOJJFa08Hi5PNhWhWvM6hGg2YXYihpFyISF452XDTmjY6EXSqs5cJZ9ukwsNBRzD5MtjkCInKcTsseGuqNm9+JlOqQrmn95VGy6WktmFhgJOKaIH1iZFk6qN5uSujW3DxbJcnF1oLOCUYqaoXHXgiFSpYOTBcNGyWKUBo4OH69WYZi0cUKps96Bw1bJ0pSGS8/f3erOmORLK4ht6MKnN9MXMyPfp6sBly3JPnx4cKjmoCB0Yw6SKQjC9mt748Rx4RW8HLlwWrjRGdGCTcKPqEdWRcN1AuHJZ50plK+uVHn+oVFJ/yb1m8ou0iBCWlzUbqnywe6W5Gp7B5PthTBMknRmVQhyc1OVDCMvLohM2mdhKI3Df/A4masNNQ9MAYYIUUQOPiauV7WZMzJ/phgf1y1+5pvVvI/R4UdEsgBTi5AkJxg8EFy36/qkGagKtKtXb+DS/9VPB84pZAKlwoIxo/1BwvbI4BPsfvCvOajyxyQkB/zxt2/IX1is9EFzBLFxpoGlekmnoWoY1GoyJItZSjIJIbddV6hPM9rL9XOQsXGmYaXdKn1jDVfDMIlqrgj+LnnkKJ5VXegvNai1VcTBcaZTpNCY9u9+sKT5QWUpcccm849lexSxaqf/W6CMrTIE5zQa45aWoM4Khdd77hwM/bdnO/lMgxGRo93cjPJWo9mqSzdHZMnaKJoHWPqaXobPuiLhwL31iEwEmvQY2bfBcohiOUZoA8Ji6KJwp5xql9lx3xfPzM5glxKRMJlPzgaOLWYAoix/3drBWJJ+BwKt3MNiZi6Xxnkx+n1/EC5KJFEMMqdUKYuF1zDbvmyBbLrZg+juQFK+WXKqcCbOYm1lwuEoXXsds+/5BZB0wjWDW60iraZhCbRUOUWxALhxFqhAicW312vMqZrlAjdyHpo5UuPwYo8hCC4eRSi+CWkIxmpvXMctk2FGYadBCPQcVRQSauaLkWFBvDJ8Ellu7YAqTLfjDTOMWHpfAxF0qNZOUpRBR6qy8jKq3L9hfNtyCP+SY4oCGoECYKfxyDQq2cGJexaiHe6FYgjiDA44pjlG4XmWzVezWBJsS0bZjuMXcmilUZ3yv8Kpk5o4tifqVWcPvD2bTvfGnHtAYqL/Xm0yXxyApRUzjTRfFkxpmRW8lM1sKXskgC3VDpBZqNg1t0N2IsLdUhSkMzd1rhIqXMshC2YSFOi9G0+gGJUJqPkrBUWqXSs3ClWeZZ5tloWwX3xY2u2lbYWQsl5NQnUWkFyPk5+ZVFcp28W1Ak2nMwvthTTqdaW+7SPtRjDylqqz63LyaQvEnT7M6WkzDHLQ2HEuF/RAVl4qamddVqA+PblfJD1zfco0brD/JXflmT2KLa/QCD/H6LIN4+p1JFDLhWXEjmXGxT6TQ7rKB7K/T/4YqXWU32EEs6qyqlHUIfHM2KEt2foxXQxFLLALcmC+L4JVqst/g94gHkag3YNR0SsEjT89epf+DsHx5Y7yWWLvr5b4zwOCdT2wC13ONuukw9lxMpwQEklrq6Olgu1erK4/JQtkEVgiHPYi88ol/o5eUtGvUbKKQmY1XEWs+2HLHVSfG8W1qf8nDFjRjSm7mpBMYGyZFXqW7K4nE7x/mvJDYsFAT0Wk3oOHtsCdBwgMu350wqdDJeBXbn3M3Bk2u2XbjxBYDxKvruZCvQiMmvEsPvmU72/biYdergKmTnqa6+DZotRr7RlnCZRGb3oR3LGSm4tXDyl02OdPBh324+B7gQGzZMUhoYsiEPzuseXxtMI1QtItvXNWBGtwOXh6jJEO0Czu662IUmiUyZM6NvcbShTvwsmHHCMYbOlko24LfOOTbWIDSYPa6TAqei7kFcRFW427NK4u1h5576nvYsOCv/4Y/aBFS8ODOnAv5iXhpsfbEl6eqW9p0kEVb8NvU+DcuD1WxluvqSAp+UmfdXirsdlhjpSx5KrtPXdBrzsS4HQCFd10Ue0bYtTA5796aC1cYh5vRHeLFwg5bjHms5G8++Sm4AXHQ2bNq3yJIbbZRyDiZic7TK1/WCK/R1PwlHPdoHpfygUH5m09OCm4GPHMBfCBY4QdsBTrsuUbuaZwwUdbJvpQ3UIN3XbjIgr8RDdermtpxOvINQ5IulHqmN0e0CqWuhYrLpWpZIlRKW7ew4cmmXsJ/mMYz4fWmI6puLkoKMIUfyTQFcva14nVQnTndwocnmxqmQ2UQPsk4JJk82sEvKMzUEGoM7rmkAbJrx5JvFVQZN6VeWFWB5lzGml392FenjYJKblc+iThUMRGy2CCWty1V3ThKMZd0y7j2jIMrpMq4KXXFShEvqaKbo9xH2Kxa30klYRPL/3zLUtWPw+QVCLDhWDbxkwcCkZZZA1WOk7NMh53nalN05UbukTXe3btH6f2ITz6kyzHqQd7+URBpmH/ikUsj3hIrIrZIW6OdN5WDD0I3lhvdIotpV5Nv0ib/yFCuBTBMfaqHi7bo2Bqv+E79Kmqq8oNZ0xgXB/KMNLaZZsZhbmujKnIiEiQ7Dy6+4Z9sg8s07eatAUQAzOFpcs6+3FWeisDV+2WLJVGr25Xakl9Rco7Txhb85A8q2TmdCiGItHmJHBeOFNxZo1gOUYZtjCxPdeAOWyxVV5Mdo5Yej8fp+KGz4KcT9RTYQBBVv8pRprZ1iZTTknPBMUKbo1N6qR0lJ168f9jz9k3zLbFmYssdbM+p9iIyF2a2Y0T7AVXnDuQMEP22zC3uqkjIrDW42+nkDyT+rJ+2757GFKs3sLY4lYNxOHb48yixi2+uRzdWlhvd1RvQvLdc2KR0v9mTIyCyaEnI6BQga6hTSGngZF8drk0F5EiLsPoQKiaseHQjimXyA3vZouuCSzZsHtJAypkOXRsjWpcfNGKN6cX99eOo/uK/2MU3vWCoVSHu+xj7mmIBc+fQpWnTbkrnxuxXfDOzMbG3fB6D/frT5t80hekoZ1jHU7rFjgUEBCpnQcvNgTftos0e4x+qS7mDFItZhDVZkK9FE69Eux9YH+1yGtKlShSCcwaFRicfWHqgsj8GFKZice002hkZYcSxWx+hPbo18Nvgm9dXJwAE6WJYZmqpeXSsAGvv7hEIs3m6kx2lqsJdfAc3wQ397WTS2LRXI8CJjkkXXkxYC+2UOzwwoSOy3rWGmTlh6VWVfDfY3t/2J1OSDnXexFEC0bvgqApjqK9LheI8OyLP3xXfzZD7ZHeTHzChVIKWplhVaX9cXZ7GDqONzAHMxQnLrKt0C37haUNqe286AjmFOm38wvMC1YG3yJkZkGZhm7F1xZK/gVNBE9nNhGUIwF9qFToceGem+bEwTycso6qGFvxuDReln0sf/UxwgAJQPS6lOHHb1/lq0s7c03hj5Cwo5umEJTNa8Og2rJXNd+fsyQnoNjumSww6MMf+mrQIWLG0Cqzd9NJHGR5TP3VhoeC4/73eHGgcyPlJLNW6qEirgJXnS8Da49KwaE5Yxk028Gwz5d8nW5yGgaThKVoqgcz6lPYypfSpelBM0RHZzslMbsQbB74dbMXhbt6s6tftAFuELoEamEzjKNUGTQ9k9sG+IOWzRJsp1u6ICgvbEekessUfJHt0i1dMtHFJ0sQ/Bsl0FlqHPQ6DacMTAU1DfeWoNKKWBLN1wkYK/SufTPyNfAfvRyCiEnAIHWQZUxKCnRaX1nU5esX1yBi/dATDJnbCdug/uAXPptucDBMCfGah4WEMhLcQoR5lsUTb3FjALHv3kPdK00EXc5NAn3DfeZ9QqomZfeivRquAkXM6ZnDCsvd07UHVPqcRwP2Ebv2ES0VrXRQj6FitZidMuKcd1vZYfbxwKp/ov/+/BVUbmapuNt/0gqiLypX6/uHA6LHDHav3tGITdkR6hmwmCkpti2As/VWjNJC4reWESnXaYpQtpnLCGmL3dWpQST+V+16nYY1E8G/GjwhqQUSfDIVIY3tGGfHyNI6YZjBOnI7ImEL7jGXDxe63sjfZTN3eHMgwAo/1w+OT9JJDzCUOMuol2uz2tGdlrP0ZygkbaQY/26NbQ2l+OX70t21TgnYq14GMLJkm+wOGgIsSduCsS8lh5bY1W6vFTJ2w+XYPtkF5+VF+pcwB251sgSTDodMwXoCaQlCXKQ2FBXXCZrKiG0hwJIXs5fI/FWwSEEQyjfsQGwae1hDtxKjxZY89Q12iLQJWzqlhnk7Y+XY7MFyMpvT5Lb8Z245NgVTwIWNjlwHUlilDOWGtpiWsnQa921GxCVZ0oxouBlLOepsnZ+kLn1zGL6IzsQmiAp8iYQeOPzQ06Vocblh5IESs1DnFQjphg6/o5vCNT1oBY8o2yds3mFSrV36x2GlWhD8GRTOxs0+SqlAmS7QR86rD2nNS6rxhyOSahmwuOgw6ZVmKe03YNUkxeU0N3lM6gCAhkD3/Dpba0TOOV69mUCpYs7EXHdYej7InJjbZim5gw0UuxTqpp/dy30DX5hWDTXMjrNkkw8/Ao71it80gVFidmh8Foyfl7oSdvqBLw8Vdp6VYfUD//lacOZhpVoQLXARZFH4WJGDYEQGjZ2WJCXKXISP/GJR5Ppk25BBf0r4ZKKoxZQeBANOEiORSO1qUoAQxw8dK31bCciA14lDyKX0rpdvaSRB5pU3iAA6HAh4pP07sKkFglqfR4kotNyyAEzb/A+sEe6+qiaFsn27KCk1MV9k/1jT9KAUjCLZa0YFSLQDt8/IKBGaJtmWcdDN7zM8Jiy7LNFykHFCMm9jv0iE7GnN1uyr0z2OYUkZT2/hK9UFoBcoVQ28jDEQtUjbSkB2UNONo07RS+xA3n1AsUyrC1fOg9WyKYfQWxm+6AKsybUuNpeynITsgyOEAjomCJpZxlepjvCt9OqFYom0+V2ytCiOnFagjEpEovodvoymSsqmG7ACklIhIYo3QIlPHl1xqNneMQWAz95AhIKUi6601xTBbCGUF38I9sP1jhnGUvTVkBx35h9OOin5t2j+aS8PEqRp2JDyupCVcrftqbHVYqVRjrMhF+/PCv+oCTIANVNcp/YFnNYFrVupctKf+fGBahovCbGfVSujXYEdRy0ymuZdoE+NQO2HdeWUYsfWGi+A3PqnUUUapSrUaMpduyjlU4tu7krjq0lFwfa0jpWXsGJRloKhlyFnodzMIPEYqcwhz8hSinLiIVaUU+y7d2qaXaqGMKVXVbtWt1Zh5dFPOT48X7lQJQnZ12AYR1UHXAlSHQ8OBVrFFcLQQ4cbaedAqfaixBe0ts0j+VJGtp/RHldZ0bT2uqF+Xbsr5qNXOOKkIt33a2rX+EuIv4C4S8PCp56PWQpWpNBt2rxcLcf29PTycsOCjgeGig4oxU8aXVSnnATWtOxWRmjEgf8Tn58XDKAZcP2nXD5sfnIPuVJoQuxqbjFFGqcaGJSs3JBwYLqY6bVmHHWJWTfUSyGWGPxpyOdfLws/L8ha3W07t42lo35J9nTT52ktyZU+qWNNO139MfBo62Dai1i0KVa3sMmQnquq531zINE/bLkVMmAW0z5eHj7zYrk/U7RSaBbtqZBkXNC96HqUmG2brhM3ES2jBcNGhxpfMpfZWA5VyDUIwZKddzOFDwzDfZ6ak8ds8be1HEtBnWfMIMNbOyxbjnLC5JFYc2aR6XR8sGl+q07sy1DRygbyG7AAhld7nS1iZfco8SG0CTbBMqSZn6oTNqzHIPXFwk9wwO5VvE2ZU/7LKmm6V45qudhmyA4GSUvnp7MUg1sLCcIIl2gJie1+EHS3gDz7GHPsdf+PMqmpgUk5U2k09k9NyGbIzPT0cKlO4IQxRYeK9a3V31dps7tJb1i4AHRQZbD8nohWzpoDaGXl1U1ZoarqTpgYMD2cEb0cwjNbeMXsRdosPyXgZBwfx0iwdsjMtfSFO/jdh+I//MwTDLk/jgJEbxD8w/YmUinPAgidS95SxYLioV+9UYerHEWdVtTIpJ2mCdkalnFs35RSkY8mfRgx/+fpLAILA6M0pD4p8s2qddScWaVbGZgwXD/6fzrJRJS3p9HpGtJxPN+VcJF21Y/jql1c2BsWsF2lrZnYQ83XC1pew/Q08q6qmSTlBs1PFTk7LZ4Z/cMLU1srgq+kXLgbC6vI0PtjjUiumPhriPWonU+ppbbDQcPHPgdohyGWGf1zK2aBSmyMSMRZ2xMFqfbVKqnv8lqjZYrYr2BcBOzYdk1ZVZVPt3Wt6xtx1Ns9lhn9IKtsxZ4XaHPH11/Xg9RoMI/XTsBByt1fQUV2kKj4WCQTS7GianZyXz5AdJ7peR6lgsz3W9dUvOiaJZsIwS7R59EPqMXJn8sE26kMHkIehFd2hhuIO2dFYt9s4fWXM+laObqTT/AqaZFqxXLNh1LTWe18fijEslBO2kIaL02etx+6mCrEMpTR09ThRnRP1T8t5dFNWKBi9+zoVUOPgxwkxWgfsTacnwmLGcnf/BXRw/jo51fL6OorURkcTIbeCeNNrHoWtqyq9GrxArlk6ZCcGyTXT5u9m/ur5zYuOS3VHw4jidsAK3j2seNS7VO1h5Z3057d7/XWbiw3XTRmDbub2i+jr1+cqqSbhViyY4zKlPlhtag5hEZ2wmzXgb58XtfOSjdw15BFr8e54TE5HlVWxHUNilQavHCcq+XoanWEqdtCpm9Kb2kc5052fmsGmSp0x+fa2EynuYg/sS+iF70O93pXl+8MkvRtV3hruKFvjYh3cTXbQm/j/SiKFaEylsxKwo8fyNOEwemYD16GqKg1WDMKDY1Ovd/WkdD9Bb/faKHQRq4d8ZvhbVM67qgr2uetaDVgRBGbshF0RrY3wbDq9tZ1281CalM7ul13E6qBqptoOj27KCllS34mUL69ZDby92jA8Rn2t9T7Kt72dTXHCLiEWNOXWnww4i2GCBtakdCeJJQN2LMUykF6s05CdQVJ8lwmVygo8e361oA1Wl6fxwap5rQa2mFoFRu91vbWhnLB1UMXfaTcQJ6X3rTRgx1psd5wOchyyY0fNo5rIX1VVLJoZZq96O/OqwurtLGbZBVsdvezDsaluWHbyskKqd0Vx7KPDi1/USawGqudEy7l0U1bIgtLtNWtbL7v6lYm1ZRATa/fX3An73LVNTssyT/NMbbu3LuwmsdaQakezGe3ErHcU01Wh2k2psyY3zfaKeJZfFYy2PA2xrMQD+xjFjJ2wT4g6XtAWyxXupc7tcvOlwrYTS7eoiQjWTamwKDemXZiur1k1FMsWDuvuUDG1ij3tbKplDoAtzO7OiJ4ZWEkuNe40TdWklKQ2n1g9VM+JlvPqphSJ27dCeEbpnwWjt7G+wCyxE3bg4Jv7gCxtUjpJ78Zo/03vr1qBGFq9WKduSgLxJPHaPKhRt0xpQKwe27B4cp9DH23fKB0Lm2p6v4PYMchphj9HTKHVkpKEs11T6oQVA6vF6AmVUwuPfRnHpuxJ6d4hawcf8czaQ6L1IOdRjUrb4TXDv6Ou0GpJScjB3u7ww7pGZlWeintWTTJVsAdiJ2zp1oFjJ6V1lqM+7L4BO2XLQqzXkJ1GJF0rKaNyPY0X1mp+GLOWu3Za14xj0zCnP8p6dGraVAN2zMWOQn5Ddt7+axO2XtJDm3bkTKoHtp7VBNi6LGzqvt5+vBzS344US48TLBE9G3JK9pd+vR11KOGK4a+AnUtroXpgq5VVYge1zKGdsAuzoFvo2HQfYYOL/XXuWv/L/xZlV2uZeFsVtXwhp+ODVbmnyt/emscxK8R+3WKdhxcbtKunFtQJu1wT+O0bTJbndxTaXfM4jKFiZLrjtNDFMV3bRd9nwM7ECbt08/f/Cqg17xaLIrZa5l6sUTp7QrWjrtZanYob0E6nOGEbZt8ReXoog+t914klA3ZsIWpsdTt6aDzFlGgqsRxb7WuxtDqsnVit4nBO2POhl3LTDdjxEauH6o7BdP6EYtdeJLRYZ5cDOGEXdPe+sltuHkccqFovPVSHUSBIouxqfTbsCOqEffLm7w9qb00hamx1O3pIl8eVVMPaPLDFxOoxemrHWeWELY/1hhQbzTUrp5CSzrBSI6vZc55gmwVv+xOpFg1LSrerx9bmacMcnLDP7+9VvUCnHWc7d3o/NVL1OB3Uu2b7CEPWHDsL5W6+eRzBXLONUWR7rB6rxtoZRcPW9bDOv/cfmJVZa6jZWYXRqicyvWRTPlD7elFj1T5HcMKePYdvyAE7gVyzCEa2y2HAF9LCNMCepvW6yS+6qK5U3V54WxUVjOwXFVZOhWDFNDfM3wn7dw5if8cRHjqsnk/riHy6nbBOvgq7WyyF4ER//CnWT+2i9MLOBbnNe7Vz53F0e3pL/BlL75XcEYndCfsVfg8d8Oc4rlcXCIa7CdwC7Y+NOWGXW9Qfkl8pHTrizMXSZAKp7JxgsaevI3IThosvP3bu9H5rsc3QAQH+OroBqU+9E1Z/OhjfKrf1gJ3PYF77H4eTE/Y56h8kGi62gJc+vW/weRxwAB8n7DlRvgm7y+Xxo3sZLG6ODS52po4jTiZ8fxqdsPZ/jTwul8fjUT0icrqzxUJZ9soaO6+an8fL8eMomPSYDwxe3azT+6FmAjhhnwhBNhb4A6afBzM01TjdptP7cQYTuSdX81P7sKvmNG7deRzazJPthCW+bcLjkzjq9HMw2sWeWVRMW4Q9u0biROHWnceBLrtE63WbNsQBhpd3AUuwps/8Nh6wA9YJe041P+USrL/KG/o+tu70fphO2FNqT9j08ycWsZQe8JzaOp0aGvXt5Hkc9TsEaBaywemEfYaWUl3MpqaWYHfyPI73SYtTusDzqsSo42PT/12v1+tfgN4ITp2f2fjA1DIgZ+ydb8v/Nfy4fXx8fAB6JbgfNprwKZ/Hr/H2Jn3zc+djx8fxAalGvv/LW1GJp9L4CJuRODvfCVsxxuB9AlUzp9J/GnTB7n4nLMS3hNv1/lY8s0/da94HXb/mgWpPdcH+LOCExbijKsrnTyysre3vhFV+iABbdR1E7HkCmf2synicze+Ehakvzy2xP0c4YRGKPX+gnwqcsACyxExQi/17DEzphFUCYMWeNTt2fkckJicsZzBgMY+jTbr+ewknLOKOSHSbwBk2vb/0b+9xzGFE6t9+xVzDZ8eAnW7pgJ8qZmU8juMyUQh6SXomDdi5PHY41pywLtjj8ji+/4KEP5W3AZd5HH9X0BHpIZdgl8fl+IYkfP1UK4I0jJdRrJMWNdHD/ZOFE7Z6pghWbF0ThSR8PsprQasPJ7FPx/reP9ssUeOL9U0EKK2VzkfsJLbO4/iLb5Xh2BGpaef9+QcQ5qqHHMqKfdrmcXx6QPrRFpfFznfCkgZeLa8xaqXBh6NCv/zON5cv5NBaLdjmcTxp/aHv97dt74RVY/RU/vxtmioOGjFUqOzwGLDz6/j23tpb2n53wtZjtVasnUozcjAKv14+lzpSQZ1YjwE73/s7bP2WRh7NfeuE9cGo+VJjzcJFDuwbdX4jVaGAfMV+h0/qn5nykIWDPB7N/eqEdcHUTbh2KqR5V9Xf5Eu6ufJDVtL1bNqZPWti+UlBM9vlH5eL8tGs0E52wsr2itixYq/UWLPPrIr76zcMKnqqOprUFLG2RQNr67JVnENb43t98mlbUwbm6d/GH5eX+mhqIPrtlB388UJlm20YQ1PLcDbcaqxVT6tBDVRfKupJuYj9IN1rOMN8fZPmJB8vF/1cH+Ky2LkfL9QaKFOMZkG47MRqai8SCuhBzqZWYdXEpvM43txqfMhxOfuai/LkSjuPsjHqstiNmL0TljGsjGXijRk5nWrNZGzWrD3phh611R+tLbGG28mQqrxEmd7/ccdlxUHcw6rvptyL63U7YrIVYzBuD6bk7crYe9LKFCutnUirSnpiDtP7C/7uwSkXz2WuV3NQfW/roaFuyt03K8OxI1KPlRMTMX0CoLR9J2Orz77yBipcs+Ptqtv3dO89/Zv6eFzqb7LV2mA35d50wqqbY1bYvElAwvWVWOpQVKXkZApUtantgJ0y967YoPLEEmj0Ra0+nXvSCWtme9p51AaaiI0nGNJBSF2X9UTo+VxWqK1wps9P6Qo2gcrjPOqapU/n5nTCVt1BsGJ0dBg9NeN2IKhUrtNWoRSSb8OlHNpehi+iFp1r1qKb8p/vsyVqgmNzJgGJ3ouJihlEba1iRzuZ+6Dmq72fxfimu/sGsCU0ohzeNtgSNR5YMzHhsGaDjv/4H+KFpmbBuipu1lYF9Vfl+9tx/PLwHrKzGZ2wsnWhVueixso5uWFvx3H9X1Mn//8f7g/sqHZ1r4TuS3NfhrsznW/HsbafH0Tgm7XrptRFe8sJ64JRuyNbIgYre3ywzgJ9/O3T9XoXzf7rF39xTC+AIqy4t46BmzT9gZ2VzHTrmmLJW7pmFbTvnLA2TavewLhh3STlnic+pCT4voi+h3u7KfY72v1oFa+Enms1kbpmAFTsE6oZvCAhbCfMxQlL7Aq1IwExlttL+8NnK85zn/Khyo7r7TCARm5AdM2eg7mv2QK1S7kDiSCfbkqOttN63XEwcjrOmMSkPTiC1jk2v5X574ck9KpsaarOA2q35xluldQubh5kN2Udu7rnnLAqwzGCtVMzx8i6HGRygpbn2wUTWwDN/khnqUk3pe5+eFb7PIwL0iyB+sJEG8kJ64A1kxISG2C6a6VbFiH0kF835XNRWip7JeeqXcp5HFPmgxS49E/hfYs5YZWtppiYmtk24fmzdYbZoO+mDOiaze3IX5Nl/OSBdKeLZZzgb+9+vLCzrNTKFhshYp1R8cQMuC+zNvr1qxQJAK+aE6s9hEaQ6jY9VylB3QdzH9hMqjaFm2d2wXbLn3saMMYoxwXdd8963RGwZix6rGorB4x0qNjwPGUsyXQBP2THxzWbmrE8V68ZnOv6wI7J4zFgjE+zXreOSIqprIgvZsezlvnli72WDQLJ3ZQu0HMtr0uWoJ4r2V7V2Q/srNSypl7GGDkW760laqyx3hgEwqoDlmCmLJRZ27HeXtAM2fF0zeYv92y1q/y5p3FruL93S4qECuVh2yzh5tERyWE6s+GKmbFqjPoPbbcemrKo94PTkJ30ROa+hjH1XN35atdPG/sb4wO616kjUo21M3PDnHnTfjivxf5pukmCzwsj3ZQO0OhaRld/ndrlyUxkjF/7z9lyltoJK2o/DNZNLPBnwaGP3a6D5mxOUs+QHVeTVwjynlG6KT1dswpql2ceR7eOzVQt1Ls1iZ972vdYCAYMErsKuikFoMq81sIU2tIG3ZRxXLP3uEzPy+q21StejOn9lOngbLY4ypV0p3/fQkHT5ImJBWL9xnANlHKZAxbdlK6u2ahNUKiuZml376hndmmWNWXcotPa/W45t/Jb3oztT66tozYI9nri7SBOwVisFPGxskUCPgZCzPBvT7WZBj1tIdM2yKNhPGDn6fnNC09R+XF7hPsmCs20Nr1ezayo2DtN74oFZQHIh31xyrZRMDTDX25p1njAzvKqaCFF4mM++msvz99mktuMTGtqVksTDIvLoIqHH/ve+sLb9vfZHAfeM/zTKwAqaldmOTeMLVT517/LMHI2nlhoxpEIbNXQX7/ap9TRwXbIzsKl2RhiFyPMe/0udl9++h8bKTSNXlT7AHZ5HA97jFqlGVhNF598VpPmL0D66vJJMo4AsYfsNHX+jLdF62oenMfFXuxC/AAnTUdMv4MxZh7D+14JGtXdVDsATGHaLJic7fbQAysmS1d6oxRWhbTsyGA0w38Bdc+U6AMjP0DdaZmKXWV9fUAtE6Nh1QHrjwkfkyir7VgxpOqBBZOlYuCDk2u2oWbvILkh16yh2GubRbMEguZFmP7QzRYkXV01dW3ShMOCsaKuWi2JJrFKoOEjGoItCObppqS10R4Q4daQcyGnZWSByNUuv9gtiBUtLSl1ejJu2ATcaobWj3ABmMkD/9d/qRP6VtjiwLWbcs3S7JhY4wE7azh9/3C+5sKyqqnGeu3tgs3HLuV8/eN/7WuoNXz/66+KiQ4x1Oc9Ck6hUq2FQtoRO4s1YGfKsNUyFkkmquWqpnvjYtt26n7UsiHt93eH1jMVuMln/+/bjkb5dugG+Mzw9xixU6H61Ag3qtWUh9i0v3KBxwySK15RF5vGGIfCnIjKNDyzfU/bqz9pcaupqaFGXMQZ/qpaUbtml0csjmmL4eqxJzLmapuq6TEVpLJ1zcONZgSmFdoz1YdSlLBBhuz4uWYjiE12+n6f4rX95Ukj+38wT+uewWju4YX5EvA8XPeAKd+mat9ffB23tRIsKNCQHR/XbACxdR7HU6Mz2N9BecI4X8yew8ywfLu/St6usz9Nbf3bVII/34ZttWXWNNEM/+6BumjE0tzFTGxtA7fp/fnthlqyND1U+/mf38YJL54YKP4Twj31PJ6vlyUt/8Onz56MMZCaSZa7/miuWQLFcc0+LkepM6vp/Rl6ZkFO30+VCNR53OxUP7/9Euwx+oaLjl+1O4vZh4fTadmFi314aB+vrxcHcyVsyG7KYK5Z0wE7eR6JzevKqJsbZm6HBwaDy/SZPPw+fbz6dN2eXENWc7RtD+3T6cl1+5yzpCKyrMZaCU2BmN2UcVyz5LQu+Q/Y6abvz50xVRlZJ6rKQcyUoh+2VagOWPKbxsJpR54FyWngFrsaXARmB9aK50lr3wJ8fQI+BJg5l/xyoo3+KFRDaA+RqqLQiogFtNsxzmToewuDyN7VNZl+AbMEdR4Edr/9+vfdDCAm89KOS068GYMZIM7va9lgM/ydXLOrIBbV1K4tiCQj6oFSP5j6vsIgsSWLKFkMKwoNZMiXYtIPdcVsvBn+MVyz9UTsxS7kkUDuq/z0Stheisrsmk2F4eSgjlz26/b1X3g04IqYaa/ifUMyZIdY2U4sD5mLTWUeB5zp+3LEyBS7pNyO8sF238BDxem2DjO6Yzq/rtHMOVopr3k50d7kF5joQ3Y8uilLFTej6yz22h7RpYzIdQ2K3Y2FAeO8SmU1u2OQXVmApJyOUWv8uJ/7bXOxrK72ByFNrbX7Qe6IDrISW9u/zTMLn8XD5lzNLWjVdXdhCbBlXeg6gHFk1kilGFNsOvDtolnlLSjdlN6u2VaVNUfFJjlgp+d+KaPfJt6Nh4M2sStKd3QdS6TvtoAZZkFOE8LTPowZxuTUiihm5xmyYw+RyhahVpMEshywgz8PKnoAYneY2cHmMZhGf4BvzvAYzsBkQVsFOyfk5pqV7k93GhdbsTnImjiy6HkL1Fizg862sZhGGvzGjAnRllPKouumbLe3VWJ/A7izmEvs1H2DmK75OMgoxDhkww5sQesZ1HSh9rzVAWql7JTdlHFcs01sGvM4zHUVQTruVCocOMwNf/yDmtNj/eTaUknDNG83ZQTXbC/Wch7Hai1rOvZ+OXAUSok1yYxQKO3Fs1T742JNsGb4k9pzFlsvs4lFmY4dOf8js8FA9b+eHD/A+tnmFyP8ZDm17Vwz/O27KenLy8NTLNx5HHOn8jrVzYY5UBZ1xpMjLqgdrrFqDccgVW02SCm2zu83HbCzTkduGlDKAS9mH+ZmzYycHuunjoUBtXowFltvhgqyE1s6RalYaAFO1yBsKmkWv5HABCBVY1m3FseuH8TpAIbNL0werYJ2yM6kYrNsDday39ACKrUVwFqyWZFi48dVM9pmz3IyLVNhioqVrQ+KITvGrtlSqSqo3duLqVhMRSAcaX/YSmDCwqoTerjJ4ramBTFkx7qbsqvNh7yDumYNxS7SkfXf1gHvcgKMNiaUIuud8ZAenB7rX12UtGC6KSvk75qtJ2MqdkGsikPfTGDWYW6OKWxChGnqWTiuWQJZ7iBVqoB6sYbT+1fhyGpvkF3fSuCsw9xmRJSxQn1h6qa0Fttcs25i6yU2zyyaMP3fJsPsUOayqptmRNS08Lspi6VtrtkBsYYDdvB4RT+RSp25ZNVWwCLItgFZzzJVEpDo1viyxzYRDxkD51m5Xm5Tk9E7RTWIthCxs3qxlgN24BzJPO2XiSy/VBBBwaQXx1sG5P9ZeOM2Lh7ZXKCYxQeRbkpr1+zl4S8WB3/5fcZDr10t4/6QdjNtAtAgHJyYgS440PPESRG5ttWWFaHrpiyQrWuW1HR5TlTz+1FP75/qULAxyLGbKRE2B4hWp5iXuXXuJ4y4nsE22V5+WBK+ITv+rllDsbHNjK+yWh1JH95LwFAlWiRYaTLq+CR/PmtjgE4hmhMGnMcK5R7ykUQpexU7mjAO2bF2zWrEEgjXPA7LI2l9lhqcou2rJq6MgxL7xgDDbb51RIcu2ceCU63c8BFeAWB2U1pBrZZrRbuO2KkN34hiSZWVmbVoeGjs1dxyQaVSsoW0McGUQu2IP7xWvFkEMhVb7rfriB06YGciVq5qOsmhJvKr6UppspRIZh//CLsex2VuCXYm9BW2qXVTEtesSiyYATvykS6HbsrktIGNffQjvWNUIlgCyPRmUkRpC7eb0sM1qxRrMWAnjFj/oC3CyWPT7qqcwLxrJdjKNfQ268TXe4vF/K2nFAQZrMyK+INqB+u42kQC4REbPxVkdvsfOjGnLSlLVTwDebNOYgCSTGfFpEWswwKHfLopvcVOVHL+NqmR3RzSkEf2ypoM7gNCZdjvNsHkDNN6rEvfyG9GsLsp9ZDmFtRcFaub328pNnrJYNej9LuZkdPDbtyss+u33S4L/ChOldc0U2yxOKaU3ZAdQuVtSAPZiSUNrylKxjs0pFNzBhzGvum5lcvcso50M80KbIpDdjpL+1CJNZzeH20Vm/Afe4JeBFnTTjWNYK/O6q3MaaDtwqBeD+XoUkyQQLmrs/i7KStkucNPLGn0Rmt6dYHZPeGhIMUkgnGxuhTfyLyr+6fUL6uxElIqwkZNKpN+3B7T1LYZuGYJZO2aVYglkI1n1qrtRVq96DI8T9AmjeYMC2mPcys2GYO2Bdpx4/kfHO9XV0q4m1Iltj0uxcSYDdiJwRLy9ZcpbpBSdVS7MZt1fm5gWwavY5LPJI1urzdzEiZip9JNaSlWhNpNMhXbULH10US3aChbGqLqMp59dzOL02NldJ84PG6KWnk1n5RUZjWL5lC1KQHF0hbxlbP3JynK2qJMcQi75VtiO5VTfYkLU4dCVMawpoDOoDFpSfhR3CqPaVZi0xiyY9xNWa2to1gx/WpH/1QudMJbdFOyO+c5Ocl5iCILRV6Hfp9ybnGJgCS/EtEicwu/aSZbRsmaUhIz/G1H7CjFeszjoNZWYfY+ffSrJZztLsm/3OooaVbKxVImO5uDbbooxtpuglGTV7eZbBnfswFlNGTHDGq21ktsTlvxNh7//KO73GYII9u2WM6c6/5EK8VSdkg/js3NMZe5eYC0f8wR/zExfD1W7k3KfchOE9ug8fn9qgEqYMNOI4sX5dIngIJCm1Nta7l82Prsxk7bjqE5xSh+iccY21ZiE+umtIDoM9huUn0m6TNDb1aN6yNaDJLVgB2mUpRUmsHQobh0HBRJ2SGSzWHngA3MhkOA3AmFRyj4cXzyGkhs8evWcR07NL4wNdes5ZAdYlDUYg2eQOkt/48fKzpdUa/LnPci3U4C9063ofkheDVro4C0hObYI/56bH7dlJZiNVA7HzOxbX3kolx9gwIfSUq3OeWdy6SPtjQH2vRxCuQxpBlTk9hPYEzjL31WYzPspjR2zdaYf1rLA1Ef2GKJrMTSOS1sYLngsFGgU/nHsZm31zycVhNY5TGHtn+6Wc1jRSDXETuHoViXsn7kIn7RlFNN6eOAnwfQV0QuBZvemBxHcezW9apslkN2LMXWR9VNbCJQVDOCx2dDCzi9ARRtVTjd2xx0kM9h+/TFgtGpC1X6nU8lWzWnbAyuQ11KKzDDvz2mbmLlyqzPxssAEvtXJ2c7Tu/7loVIskwYg21QJgdViKhhmYpX3B6RlmLITv+MlncqAmnEklZmCR+5mLWoeIiek5ZL38B8UiNVS6H4c9hecVK2LirsVh7z24eV2XSH7NhBhXQTOQgrs9Jbc23tG4OuLdLKOTnl0Z3+TwOMoKmFssakuEkazlZhs4aqbSSQ34gdqrdAtfWRi66FSVHgjWgrWB7cncz+obVKWBPKOKrGo3d12BuF8ZDzkJ2Jau9L5yiWpEqf6GqKy1pvkm3rt5U5SETILXRH3ZwBP7k0Q3aei+YtliL/qI2AMhkzGZ9uIlX3G+t3b1bu9aeOnaIhZhWTfeFhovcSQsECQFOWZptRrt1DAgliCWQg9qP/SQys97WKFqtV6ZuWGSsUh1U2s+llL83Ujt75frG0GDeTe810LtXsLvfctfvZ7u74FcqIWt3JnHAn/t3SWJL3MoeVahbFQ3l3hr3XSB4WoJvyptY8sdPua7ungxAjazwGihaNvsXGmfHdj6yLtjAHszu6a4Kx2SlkG1oC12xDzVNb7a6pWOWsRemixOeYNtKFbcyhkM7AMYrJJnmV7F8jIIOXhxctzQx/amoHxeosYBjEi5rSLznbsf25gIvFZFuR/ft5pBSPtZnh3wxce6YJxDyI9c42u3wZCpzfBnNuFFZ4er+9v03MjohEnf2UrsoyCs+iO8f+tXIU3EVFugxDdqZSh1KsBUIr2k6a9yr/OIZ4+CMPUZqRBlMXjSTfh5Y4X4EZ/nOf2BmZ3y9/8xBWgylDilV7nJuUSzMgKF/LJUoNx14l8e/nZiHq0/pkFDnAIszwn6a23FT2Ia/3mYrlpRKrEOVD/ZGLZrC48fcvB1Jpra3RLu5wiiZdC02UmjKgRRuy095rtGIVK4uqmg66Ty1KtU+1rhXftjAHQgRV1r+fG4f4PKKNHrrbYkHLMmTHYEd71DXQi2IxN2oQDyL1ibWBv/su3g6+mJtR4bBbS47oIAh9tSvTTWkHNbvLPVP90z9gkEGzEbkSVcf3KlN7cxSWlQbD0RZz89NLmS46jJhYG9csHbJjudaNejE3fSGd3s+5wmC11N3HZkVpY0BuSviOKdCor6K7eNvZD1uIBihDfLW4CbRA3ZRmYssrYH06y80WpbJqTZ8CB7O2OuyjbcpFtWjZGzHR426hy0eD4v/AWKRuSrMROz3D6+pLU7Llck0RqtZss6hH+VpMH3YvB0Q67cWrJW8gCrKox60XZVqxDVR+B/VLYxiQeg6s5co8zyebSdZNX6v5qYA7RK7EYIAoyF2xplWb4Y8EqU/vY3/LS8aw14xl7aN9y9yMhOiLuZlGk66ND6zdDH8ISH16H2OaIHuT4dM3KpsojFgNSKa7xhYOTyBHqIHelRG6inp18YbsyIu54fOKkgsoYxrrPOlxDpcpF0i0mKDHiL30OzhHCCSvfHOX3haexLspa9b1G7LDLuaGoqSuwmi7kjtrMgGLdlKXNw6ihKLK49ACzvAn6rJcJNeI/rp3OSLir67/M+kagbFqrtkKyd2UilmLJsz3txtYrlRZWrhK4qcyFTqFoGPtuin1CFVkmiHnyd5aCIutu5+vhxwRr1ZIwx4FOpavm5JH8M69cdUTLabOIb2abR1QvtRitrRIQEAeLVjSgs3wL67ZPs9864kaxFowtgF7bcY7xlnMTTKakisrJqCPx8tikf2jpVjMzYD1vtJUBjvGPlLSZRGBbwcuzyHs0timVpsPpEi50BhXORzKm0QQyp4U+jG7i+aWapP9Yx2DWhHZSDpH6R78A0BoEV/Bbqz3h7WtaoJVeETxTm8O50b2OGCxqnksYz69n2rXgMZLWbJfNc84bqZcLdFiBXEPuZuDOFCR/QBGPRsfJrLDjGgsGiU6S23FPorSx9OfRZ+MAhXv5csgC5kvN5fJU7U6bMY4Bg29idTqsjiADaxoHhuk8LfYDHIMHtHrFdVYhGwztseBjAXNw60WTTbjGWW7Vtcgjh6xL/OSLvOfwt8kooDGeuapjPzmoclmeGNdqzF42i6YkNDH4x2CAT0KZLwuZ56qtVImm0GO80mNERnCU5dHibbbbCpQ7S9lpUpdPEGXdGNBuubb6zOYT+k2YF2tDg/DGwNniH3sKbKBjwIcK/jzYfLYk/Z88/A+MQ9vnFGqexSN6FGgY+XyFMGwmJu93dwf0h6sQY1EncyCFJMlXlIM2BMWMs925gZTfZpnWK1yUx3QGNW9JF93uWrSZpQuOPjMRRTqPVXQ6v2A5l/T1BKXt12qW5phPGP8AYe9dVRQAA32csWXhQfTSuFGcSxenrl+uDM3Dea02qAaBrk5nHFUchQgV/f/BUK88HJD1+yHw+apRxQb0GIwtJzSsrtmuBvOGBVRRvwlRwfqC9HfshVH0525GUCr2x8eHgYtXo6R7TkWcyvtC/GiggMOsIJ5OmMCtW7dJ8OIxfqZwwGOv5ibyohGCP3NbZawgPVKuwyT52qVk2ATLMl7i2H84mT2gVy+dOGBMknik6Hn6Sfvm8+KiMp1mmyGEYzTIHQgje6q3ZZ0yx1amDWB1cvznbk5DcqB/kGMUyzmFk/qHMIE1mryPoij4STYadAPb4xgnHkxN0+hc4iaQryxcqNjuq8t4Z250Q3DFyddzM3fLk0hagr1ORuKUF8lF2IYsBh96rF8/eXqKaLMR/nmU+4K+8DC5edHQgxDFmdCVEYymKLq82FkBItVevqjYaoJhnzDm8UwXnEyhNSBGGICppL3LHSyfltlpPbfuICDmI4xnnY2w3C1nVEqH8WcuhhufOC9qOQ1Cgqe/VtPsYZBipMsS6yjsKE9qVxsBUuWB7CYW6xhTKJouV6n0KVCFfRmkUcmWcrGC5Zs0uLki7lxDVezyTA+cc7RIqQa+AroLj7Y0qb2ksuT79L5JQetBr+lq21shgGKQBDnJd1mbLwA/zfyOE90cQGUVPslbzbD3QA1TyZVRdFe0dvTysVg6DnKw5eiLRg+9KOLv4tk73XFxsQo6vIxohnR7CS2S15Xa9Li/FKDDGMtVFGtW/J2fiqZQ7jB2vyKZKkT5+UsONCg3TF/KKVZHQIyVy00NRHnIYQfLEwexqRFPAsONGB1MAXIXLWQPFsMQUc60CbTM5WPNUA4++JDx2tIylSBmku3ZERFzmQ7LFNpCPng4Mahi5dDw9Aw0pL4pKIJv5HkfJInu48XeTDV26JMWpx+aW/bWZFgwxX4O3nS9l/0TPzkG63SrmwG3Z8f3MoDsCjcIUwNTJwPVIMxoDokpFP/ChuBCoYqnvvCdCUouzYd3QZYwpLke+4nLc68tncTyRbVv/47dFL7wUaYzqRuMRRcuk0hPGGJSs+7tndDWVqr0yiwmwrrgbyVhBMbVaVNMmoFZQOtpSqkzru2d6j4tw0GD704wVB+OIySqfsAOKpwNLQaqWbS4vT5hlrAkRTQJ70/43pQ2uTicD0MDvpEqGg10nzyu6rpp/p13KQNSx1lE1oFF6mmEDUDraUqlvYGn9ea2FGTfu0wLfNeOjNU4rNRnyQV5ZJRa2Cj2BTMxJuwKSYtThyFLQfr9S0NJYY++qDwGoIS45TsyNMO86kHBbmoLhOCTLgJW59yyPTcVE08iUJ82ML5XB6NeDDCGFZDMlt6+nxDNoPfHInp1qjUTBdzxLdC/RXRo/HncQOon0c+dq04bSpouzaNLKh94X5fg9KaNWxS4EoNP+x//sw22JlbVyPiIUjmPIn4wvvbfU1Kp5Cv1ShExt/HcubmhUzlTS4OPWp5wwKUVklOoOR4xDmDEeZz9QrnCFuo90BBS1G6+8QE9rzSzgYizpk3qE8J4+EJ8lDKdbpR8IDuKdHQakj+8jvqvGkUmPZfDTakCv5QMa4ISLjDsyA5J7xBzrGGvXoHxRQSh30SkHADecG5p0FyGiW2gNVwcyDivI2boRq/Ha1RMQhzEB+nVxC/JfZ87dfyuDCl58/bBGqSqEGVb8ghol++DFobBYryp5xLRsEeMk+770twKYC8dvJC1JdqbrkIPuYlNgMRAcji1K1RSbp0C88yl/WHlZA8fx7Wk5142S8adTbkp8RnkcSmdlY/D0LEUjpzsgCXbmEwiIWYuz9/3lmHTZI40VG7koOJt7FonhcxCKaDyUrRdunmGsl/4QLK0eZ1VYckFoIYSuKr01K/FBn4OHQT+RkuUiGUXkN/FPzh+rYKklHkDe2FJIlFXAtWDyMR5/3Wk2NRK+iTIErD9uIPt9JsyTxl83An71ua2fhHFwa2Ddq4WhBKY9NAk8g47aVwpedfzC10u6l+cHjkY1eQMRXUgAgc/VPZqoDfSumkRS6dmw3P0e3lbhQimlVsxmtUCCJTIajFMf0ihXdTyjbVfPAQQN72zabjdJwO0yHn1GjEHwdMdj7OWybC1+VsKddUI3nu0nIAYJekxUp4V0niMYiXAxO7ITBRM1jCJ1JNFZJxpMq4Ea9gJFaWJE4r60PIh/A1CGOsefeFgjTjp+vMYMN/kPWJhFPuQ08IqsXyjCuCWxJjHFE/D8awmBsdtDJCcOnWVkkUqgEHjVROv/6CIO9tKxxJXOgDEOEh19iiTM8gjCLblCuNKs+tXmUzT47q6EMIwYC/bj1zQkAYnWr8ckGryHvuPphJi5FLq6MM6VdoVAwncpD+BD2VDLJu0B6gAco6xcGwveRJ5djER3l7l7R7Gx6OB3H62YQVsE9PKydScepliKtSAPkhi/LSUYjS5vh57q/YhCf0z5M0NvntnuHK3ooUQGnj84hFBFJN8GOmn9TDCW8orwoyZYyDKj04XYgM5F05IUZ9Yz15vCgoO1alANY0tT0PTSzL74/w7N968hDOM/q1LfkQJFORXaQr5SeI0nQwo55B6OnwHDDqzCAu3Qax9WSyUn6OyDd1oGcoStVQFP9hdmapjT/I9ZRsCmnSYr6VJl1JMzwR1zA6c1XU0BFAqf+kuLD7a6opkLysrvCe2YGKqBBlTWSjFY5v7Awj0xRIXu4bxjBEEUxVGaSSOK61lWZj88klTlOZW5L+doVy6ZAOkQ5RhIQI8mlau2biH/osY6lTDWDhp53gw9SMazG3PsJaagIQW0ruMkaA6PvCUwUYjMQGVlA4IJgsAQDQHgadASoIB/QDPh0OhkIhJAjEulQgAOJZ278GAcbNL5fN9hFxFsR/0T8FvBWBxt/4j/WT+Z/6TZf8mcuPqBpXNRdEHkX8k/nX4Ffsz/KP/dylMxT+a/zj8AP3B/l3RioFf+LZ0uVTpB/yv9X/Aj93/5Ve8e+fn/33+V/c7yZ5n9X/uv8Z+5/+Y/dH5qeV/Cv4H+F/zX/R/wn7Q/cp/V/bDwA9y/53mu+ifvH/H/wH7p/6H///+77uf8f/zf6//Yf9L5ff0j/Vf9r/L/v7/5fsF/Vv/g/37/Sf8v/Ff///4/lD/q/9r/b++H/Bf93/v/6X/e/BH+xf4f/vf6D/q//P5mv+P/7f9V+//y0/wf/D/9H+k/6P//+gP+uf4n/wfuN/6vnS/8X/79zj/Q/9////8X4Cv5l/of+z/rvbb/9v/W/5H/9/4n2if13/pf/P/i/8n///Qt/Sf7r/2/8v/ov/9/tvoA/+/qAf8b///9f4UP4B+6PtL+PfrB+HnwU+Z/aj8m/7x/6f3/+j/zf3Lfb396frE/eP8T8oe+a/df9v01/n35V/Z/4j8j/nF/nf8D8vP8F7I/tf9j/zvuc+RT2b/qvzP/xn0Ad1PHP4D91fUU91PtX+i/wX7Q/2z4957vzV7m/cn9gP61f5j/Aftj/kf///yfjp8kv1v2B/5x/Z/85/jf3M/tn/////5G/43/S/z/+r/bL36/U//S/zX+o/Z77Ef5v/X/9p/e/9B/5/85////r98///9zP70////3fEt+7X//F752PA2xOBticDbE4G2JwNsTgbYnA2xN9YXxmAmbzOqPMswzgjxzfkkmhp18rOSnSoipYt7wAF3bWLZ/z//7aClELCZnP44aLEFPsIYdp6pOMjpR70naBkaaKfg5gJasZKotEWsfdTY6iTOtQTTm4tWsR9gz4Ml5wZLzgyXnBkvODJecGS84Ml5wZLzgyXnBkvODJecGS84Ml5wZHC12GyX5VthTqIckWc8nVEadG79Grx4GW5XGjrZ3+7qHo87KV5xDD1+GGCFfX122b34eNwQhtVOOjfo8qwi18M5iTkzIu1g4K3Oih7Nu7K7hLg4iAnhTHo/1lufqIHM2gp1r1nINOSBr03P30Z9Hj+Xv9DCJD7DGj2OrTclAWvgwNsTgbYnA2xOBticDbE4G2JwNsTPdpaPE9zWyW8XmWXcndIWFjZiy4RpwP06KwfiZYZvj9qWw0n4dWYMjBAv8ACfG8hR9pOc9iKLknYnA2xOBticDbE4FhgMBheZMmH4YpZr5ELEj72NXok7/vABiZ6ikKY8XJGZc2YLr2Si9tvAEUYdDfznTYH+Alw/Wq/q4OZTQGXU5oJdaV6QfGuW4CL7c/JP+ipZUfSt+bv/xDm/PQefJzJzxO+ldIE2Zs1Op/waq7SnO12KxW3hKXm9IfsWwnYOx4G2JwNsTgbYnA2xOBticDbE3005d5Ya2hVBkWlNHzkTxJ3U2/6Nnlo5nmK4EIq65iYbThDeFmaHjI/aeFUBT9884pbgQizV0iGdjiJwdgACdNiFLFM4Ml5wZLzcEROG6c27RehguU5Bnsv/JuvPwZkUM/Pu5PDrLtoyQ6QZV9yrLq9wwvTzf87LFqMHrBepOp0YTIn7mTC2SaA1cpo7CUCb70I7qTDcAzNb7wk2CAO+zNsznGO1Rkjg+FUCYmYeHMjG8AR0oZPA2xOBticDbE4G2JwNsTgbYgKAkPpM+cbwiR9R3IpxANTGfxdGQDKZpMphIPd3i+pbX/IflfZmMwYLCb6UeX+EO2wZo/KZJS2BBmGYD3s41aGYFrNGjkudpwsWOOahppKch7riWjo1XyxTODJecGHKBeIqmTI1qHqVCVTW9cWh3/CmqY9HQavxi3jm9tE7LTSfhs+qh68spSxgep2LGvAsvhJCSov8bY3R2XPr4Nko7V0u9x2GFh5nenL49GY0Lkc1C/qQTwajqqrzwellZePvNJSbu/APCeBticDbE4G2JwNsTgbYnA2xNBp9yvmhYhnMCmIZEcRx+OeCzVgowhAS5FEnCLr4bh5oCuJTQlUbOKPqRZp0sc5fPxlpISoHkFOdEsOICkA9iud/X5MnSLs5flb9TeaZqoAWuSvO/H5RxuMibXDseBticDa1JrjIu49RwfFvTr26+qUEDnSt1al9txUQ5ICjsm8G+icGwpzFzXMIGxlAgtRzgDPilodqLrCkTZngoo89HR+Wjbi/zCeah4IbLTFAscCBbJsQAE2rG6bsKcaTTxrLL4Gwkv0dTauBxmevoQ5NyNv63Nu+R/+p8aRyHtEozV4jbj472oatmAcqe/Q6GWvcYFYxCIG2JwNsTgbYnA2xOBticDYgAE+wMyIdkL8zzn5VUFa2AqGg/bxjpDtkpnOOAsDKEcF/EIU9/9cl1ozV3VTLVa8nEA8JdupZryLiQeK9BGfjj5NL8HPEc2zsczHIamXZxefPry7uNQiG4H5AlPv6SaGA2SlSyX45PDztpsSscGfBkuGfA+QVwpq+3XdJ2IFvbIAOq8VtMZ/ZZLflbCF1M1wf4Cu1Tzq7kfWvkulDJGbSBEY0oZ8D57i/EAiRmjRq92yk4qdij5S98DyK/dfSQc8MLJsB8mO/KalPVofYk5v8WiN3dSx22ZxLr96TJC5qmkIanHslTxb+ujkrC4n5iOQ46/BTWHwZLzgyXnBkvODJecGS84MMLuFoauilQ6VamaKQmdxAklGo5lXATohP/tRSTEnm5wAckMkkBcdOF5ORJPzUOw+Xoa4m3hIRceqORcY4h6WL3SaA1R8fma3y0bjGn2qS1WuxYNtCSl2NQGbhRhz/CucqCM2qAHH0vlpUr6+pPGns6u1ygmJwNewQLjuWbHpUI+atLaqvBOkrHMb+jp5aSu5M21JT6YPmwWtNuKAkdU6j4jwZWo6iJ3d6wILaLM0LH6Eg4nvvHbP4OotwkL/yy3VaRLYRtzFlmeDBwGdHO+pvUFspc9ExHhEbWqYoBn7vf9iLYYRXOCPNjDNO5ebqUFcQvu4bftk5PQs0Fvw3vhxigev6GR2PA2xOBticDbE4G2JwNsTNGiS/GSud8Fw6irsqSW5zrGLJlglyS4eNN8b2O4rguy2nBrIl8FphAhyJpA+qkoj7Nvrwn9rwYdjk3ZJMYg6jfyvESVN8C64qA8Z6ovyOuIeoKNuUwR8jrGn3Sh9akj7+LvnV8Ugb7NeIlxvFURpn2G2IL8Lkt9ru5Z+IU6IdBfOA1E1LJ9nqTDFt2dui/+G/GgY6AgDgE1uFkzX8rNM5qyWNavjYGYzxWySNnhzAgzRgC/dzRcb/CgamgIA7k+OmFiF7KVVrDyAeqHFFL3j415/hZy/Vjvyu/ys/haf+tAtfDpYIZU4rPIl2CQodlwC725NmfCZpug/vXK89wI8AR4CsXav+8N++djwNsTgbYnA2xOBticDa/MHF+fTAn73GmMVARozZOFMtT3xrulgXVIUakZmKkLMIwPwHfNiYpkXwaL+/FYuMVhb46wwL+qEaDBtT10PXOxSCEayc6YTKqH6IcKHfwh9Zn39QaZYViYCeUo6xTX0cE4RAzXvzh0hsS8uJRNdRHXTJP+B5egz4K1Lxj2l6OzKf1RAU1eAVs7HNiCtAuSU4xCYng2pbcxifK63MaijMvZ6kQ/cWRdUu0yKDMEYa+vPwlc35/oBzSGOn/nsK+2lbqZt1ASBZnjWmTZy9oW8PSi0tzOH/t9VdtuZAOUCmDwZ8GS84Ml5wZLzgyXnBkvOCtk5CAwOEFA9aadmxGyGwphEn4MA1N/MKH2XHhKjjkF08i5BDv7ucTRjaUrY84HRibvSm8ZZlvQiohLm+JVfyvzkf1SxKKSFPFH2jZwFCVcv60sBpq2tvJq5NGYjPV1cJtLKyWs/1/HTfFFeBeG6AXGFbs9N3x7raF1TWrNFMuI10zk9AfurGkyCYUlaxbcFTZymoT3xcw2xHq0/ZtG30Mi+O9HEXscp1w8jcOPks4VcQd1KLk8lGXY/ulTSXkXT1bYGy/bTlbzrQlyvfsBUxBV/JfTp/RUKhFn68/bF6X3/EWnnnpMi8twdCdOi1U0Hd/0x8xHCNOOGqqL+ERTUfV50qrQYVtKMs8ydHGTGBticDbE4G2JwNsTgbYnA17t8p70dP6f/HbXqYKtd3wBF3X/7Ezj7NvvIVQ9MXz2TX8WWczJOYkliuPplsaMxba57ofKZHlxYfZdzexqFGf4m5cmIkZ0YcRePih8TW9vIIzlhCGe6fBG2ctSxVeRX614R0iy0sHLNiYtgYzRad8mNRqP0bKKA1JxTdaPVJ8KkHppWOR/THxd6zP5lENISvkGDN6AjKBuVM1gSZBoHS3rzXMJAAjBpNdzQPtC+TpgWT9V1cR1c79BfSpa50pSt4rEN2bfr+LaiEexYxuSJ3BxcT1erSF+7CkxTODJecGS84Ml5wZLzgyXkQeO3GCu/qmBL/8j7X/MKrOMQU0M2umbXaGXbzlEaOR2ncxoorWGXq9KGO9fj2kN2Aw43QaAn2aM7t/OCkvnXlYkrAjrurJfPkckHGoUyFTfHBrBn57uVZIeS6+P2/FUBgCvCvb3bidxcasQ7y/8k1sVf65+PezneeBgItVK1nn+gtIUZN3ySfpMffYMHKbF4kKtNkzPSygnPygfCPQVRbf+orwEemRLgBNO+NEO2sWI1hBPt4/8qFh2/W1XrDKqcRVFmkIZimZXNXm45xWZa1o3YLVRMUzgyXnBkvODJecGS84MlvvXx3PwirgTRYBmQVXqrErDuR/mqomjD74aVRk0lSyKh6TzHlnJ0Ho9tIXOlDHevo73+XWtEPp/Jn2R/EH0NeHHNPMx02QHUHMcPJz/hBcsxeR//Yey0x7WH5I3n4OHVv3zpkgM6HOP67SUS/jiDXtStmz+XbRZxHaElXf631tHM7WTg5Jhlrkkwbbd1rthC6jhzJmNfAuaZFY5MkwWs0dORW/xcPPnaDKEmKPlpdb482KFkuCaIjV/gPU9BCEMzEDn2Z+XLDf6lqEX18LyC8C0TOytDncKOY9KNQXDz/8SFrJdyJkg7nU4zawRyZwZLzgyXnBkvODJecGS83tPbX8zyv5c/YWkorfbCDlgoAyazoiVQyNvz0bgt9vx9GU8i7gme4YIHYWiNWwPU1Z6XqULJTPPfJwSnNOdizREspyR8DIlLL0lsqKHZtX2AnEQCuwmawlp6Ru4aEjlmYf7CHdTeCYJsM8CHrblGkX260Sa35gzdOHRGAXvw8TASScnbEjPeMvVi4vUBRhmYlPvP29i/7zEyz9TD3IpLpBROQL9dDR2sqawXNN2GmzCdJvfKVQimtaMpuX3oJICcomA1/qtjzhHXf+F5getn5reWMB/ihqkn+wrZVwkNQFl+N5lgp3bDpdizk2Za02NbUJ4pJgxybmRUl+WKZwZLzgyXnBkvODJecGPWl10XTj+bjC3YanfTmSmFaFvxhkab6ydH5i9WqA9rd3Hi9EUpJ41QpxMaU6daH3IN1Nc0M0cq7pr1TV76CWNzlLDxfA28LSLj5LCnksmkmt+lF28o+j0TGZ6Fk+AKZOuSfT3Cv25bbU1jQ/gscjq/09aye13KfiLzjAMAyuQRxq1zOV42q94CfQySbvBNuO4OriMZZU4AQrOAT9ZF6IOpr425mLEJgtVhFH3/kusIhN9OeU/VIpw/DCrWoNWXEtfOSYV5Aln6+B8SQZGnGRFcCPv9fa5cVL4GOzmctujuPIosNvN3jFopnp8zCu2AFPj/3+Edx6CE58mgCo+P+7I1z6ZBrCsVFb4pSmHeKJ4G2JwNsTgbYnA2xOBticDaMiD28L0qRzsh+MEaJmYqIZ6hNh9833wmLqq3rVYWOwfVOLNfSGMzAwnSaoxdxDJlP2Z8GS83CBcEGh2tR50VL8jnRROsOFV33b6vI/E/KZijGL72l3NIs8wLWS3YfW0ubUjE+5dOVL7jm33cOqwlOY5o3LSZpgtDnqBDreleVGYwH8Ug97VEWQtmlxddW3WKUoFFU3vsWakCtSa2RJonCk6E78xloWbWMU99y+n+Mzz3cX1C1giARcktJjSLqokMUyQSsl/PWC1fyotUc9UCzNvA/WCTAI8SxqRfvK8zpTKP9chTpesRah+I/Wf5SZVreIWlimcGS84Ml5wZLzgyXnBkpoPe7fErR+r+FqrsKMUyy7eXppx6CPe+EUXZPl/3H33ncKVrl2B4rhbO0blrfaq8e1V4wZP7uSbGfkUE091hoU6EMnPce07IqrMbaxyFQpsejAaxz65OTEHCIslgxZDdqZg6Pit9qXcnOqkl5ZPCHVYKE3OAy3Vi4NEl7i+4WhaeNK1AtU+JTZf2MsTTBdYW4E7GMsAuiHOm6CFYJqJy/8TRze6vuG+HQSc+qxeQA36f6o9z/dGLOp8sg33XiYrMEXFzjdYwAaa4WCD82hGlTwb1+WnRmA+mPbnQNgREfnCDVP38A6sTN4MIHstpBLS9to5nOzeSGO0JLzgyXnBkvODJecGS84Ml5qQUT+VNYE0P6+ulm8cJPT6oy40pocPKVwPt5z750/2OF3D3AbYnA2w+/+neiEeI216mh7gC2troAlhvvW4WJWAx2W+TFRkkCbzmkl3YIaHqRwzcaspl/qm9mHggGsFuePJmviDmK6klCK8JygWvajMc3Fnla7t48KNEF3DMUXV56/cDMaD8iU4wzhVYxJy9cc5QV6sB+EbtACNdwzFXnQocTNWCes002cRXlZ2FGayoBbtyqCSIM/ZACLEP4fTuPXdiRktj1hxYhqLJJSqQ4U4AWMbygskH9D5eQT3+gNGxmd8UF3ow+7o9MDaUmtv8e1V49qrx7VXj2qvHtVePam6Ahx7NUox5CgIb2WM07v7v8EDbE4G1wZ++WUZugkz4SHvNaVVRCmgxdyWzsK9SN16iZf8dQBL1VrG9MS0QU/JwJKRvIWi2nzrc08NV9iSlyyLyzBcAo10eM+ujBpVA0kU2N9gKOAUYpyPHuGSCvsbCwSdePYWSgU1CRgpL52o4bSJcdr5z+NeVuxbJtHZgr9ty6DmRngzUA5BKy2HzTuZFLMSXp2G1f/4wFDEKbZYgxBZ83vtAbMBD3Sm6RRob/VDRGfBkvODJecGS84Ml5wZLzgyXnBkvJTptE04alxHZCjkDp9hY+kFLFM4MkAdor7CiafKrZMXrJ/QIfhrnXSFwybFt/qmVupu/UUaIs5XnTm48jayH1NQORG5se7rvM/tDPcWy0YAhKiBrVHKD2SPPsYD4cSkphJMHRv8to21BBTJ+AjXgXB1d44/rCloUUpQxGJvnWqAV0okQgPL6IHDjM80lu9ouechzEVL+2dTTfPL5Gi+vOxApI8C1BXQUpm6Iatlih2NjpI8Vt/rP/FyVghSK0hMO1SMhtk2q8e1V49qrx7VXj2qvHtVePaq8e1VN64PK7+AS9X3MhmRl4telV49qrsC3hOtOjw6TX5ROjpVePZxLNBUK3v/NpRzK1mtt0zuQ11BxKROPD8dDCf6ot96Opcg8ary5mdI/OcYaXXokn2uqvX04JIN+FJQwvOc/sVbXTo90TrYUN9XvmI15uCf+UQwid8I781KKBzHqq9YiLoBc6d+dTgLoTPJl5sZfGWfpgvuH/BuTQfYmzouAu3lGWdtsZBMDKWSNVvFBPmjtPBrwkeIACXDL57It/drY3gv9obAvx5ls3+2JwNsTgbYnA2xOBticDbE4G2JwNrjVIMsfQwYC69merWlWQ2xOBaiUErS5tokRSZwZLye6Zj/l7N/mg0Gp/pfNlmlpKs/opsAD772JbKaEHPLQE2DxQDKpHmb7wW5zj+CmXI0t6VIT6ZOj6LxbNEaidPJ/6SdASp0rCpRPx3/nvGD/4gKMB8THKiVWPZBtL+iussKbtWpl4Ud67rmDbXFYQIfLOzkeVKRkbVRDwxRyXNNlQ+zcqOA8e+jiZHarcjd2G4oVtLUhticDbE4G2JwNsTgbYnA2xOBticDa457ZKwWe2okaacOc77HUROSQmcGS8lYXsO68cBIT8tgqHdKmMS8e1V4825ruKL3I3Be7bzRCc/FsbH6Nt5uqltfRziQ3gRKHqmzLCZvD4Brt8dBCSnl8jWn8imPvf/fu1YJeCyOJgmItod9AFGcsjBhcG4qMX75IewcMQsKGWhNZxFrvqVrOYRfdIQdfoYM+Yf4Pg2jZfmPUs6n8EUGgFxYO3Wzh/whUGvQKC42HtVePaq8e1V49qrx7VXj2qvHtVePaq8X/gCo3NfS1N7rTVGp1w5OxOBtcWVHOpb3tp3qTlpbXhMuoFWmcGS84MOVxD9ZEuxL/8D8n/fY6jQo6Yh8HcjgOw6YRjayBcfCxYpjbPnhRhuexg4/URfFb3uvl0/2yBfE3YaO6pgwkEfj46POaTFrZqxHnSBh1aoGxL+nUsvmCcst1uCNZh+b+uDxr1oTfBPmFQe1V49qrx7VXj2qvHtVePaq8e1V49qrx5fxac25xYYarklWXWsI77E4GwLuS7Vo8P9KGJKzPNuAddIbYnA1820eTyb20IZ2IeWOg1eQ7rhjzytm4SDFbUIMVbF80aYJKixOoNMRA5dGV9JEOM7h47flHdIEXe8Wi2pfNadLxe8A53bK4JMxcJf6S84Ml5wZLzgyXnBkvODJecGS84Ml5wZLySaDNVUDkpqHaTU10TnBkuJ/b8Kv9ZT9sIBT1se1V49qqSIzyqObUd5KkPalYM8jpXjjToJHY1I84VSvC1H8U+FotZPAUHxy3XElmWixhA2NG0dmf0G1suBOMDcJIdrXwPA2xOBticDbE4G2JwNsTgbYnA2xOBticDbE31Qum7WGHOR03yEtX0tPc5sesUzbTj3YRnFcdhmHN9j+2bwHOxOBtiZuNz2uMB8JFMIuHIooh3jV0skZnBURI78x1kpXkPWK6Vlij7QGCA9OG4LG5NatJPC03HdA5peciWlimcGS84Ml5wZLzgyXnBkvODJecGS84Ml5wZLzgcaMrfid79Ypm2wQyXZgK7lwocuZV2fj2qvF+nKpaxw9VadcBnnqf2cuKH7dZmE4tPYT4k7DrSwf1phwQm3EeIeGSK5LjFY5wNsTgbYnA2xOBticDbE4G2JwNsTgbYnA2xOBtib6hnb2F4iZE5gSot9yuTXlZKwKtdIWo46WX1yHgg4NN7JKtX439MTgbW9WiBxgKwQWj22iI0L7GDzqQ2FwCuDC3wP5w2mxFbSpLUOW5Kgrfm0/z4pq3UzqXlJ4rlD3VIE2JwNsTgbYnA2xOBticDbE4G2JwNsTgbYnAtGx7zf3nBkuShE7p1seAjS6SoWg/5vRR662ukLOOrGOqwFFSTGWiim6CS84MJpyo8ro52aNj8BVH1I2cOW3yH3zsPudPj7DJjYmWgnojRvca1NNwDRfJiJ/SQezWqK4j/4knirnJb52PA2xOBticDbE4G2JwNsTgbYnA2xOBth/ZBmDRH60htCtyyXnBhup2bixK4TjX8Zs4i/ODC6aZ28wUuR945xC466Q2Bd2vsyx8k4B3b3rJ4ITYNlMNPjB4G10EkYT2cOSTbGpMwK77YujlbHRI2wDqIS9ust2Vo/WQ3ZZYZPCiZZpijQFRZLno9YqZEDbE4G2JwNsTgbYnA2xOBticDbE4G2JwNpb+ZnuksrQLjqzVk4H2DPcKoHBsKc/4Qr52VG0DYF3ctTGqquuN4Wv9LOdYah7VXXhNr7MpSI+xXl1QYTepYFn9JecGSCPcxld5R2GM2RF9cQ1U4ERYYNc9yJdB2FpxWknm8l6MPa1lrqIBQTODJecGS84Ml5wZLzgyXnBkvODJecGS83r/x1P7KABlNrVk9of+uyG0d487HP5sF310JDUAv2+eFiY3/GwSTSqm/tWd29Axv6tC3+CgmrNwZLhnurlpDmhMJOOU0tpcaD8Tz/HtVePNvdw8QUzWZ4eIJQoAPAGGSCGYDbdNErEMaRS8Km7dAMljgvOx4G2JwNsTgbYnA2xOBticDbE4G2JwNsP8oKpnUTgDWZQjKDNqwFr0iiuzX0HUf2zSYgv5pmuFgQGxUqquiPCiVL5M8brsQLM8zErqKie4Dw1smiG6I8g2t6tEDUwTURil8Z8yMT1+7w4ik90vRYmKZwZLybIt+4angbNdt+GrkKMR0qlJomNawHyMn0JyzNFZDBzseBticDbE4G2JwNsTgbYnA2xOBticDbE31fwdqO3VaEfvMUkKcBgtfgsRwXCVn4Ggr8gjQgYtih+tBPbFy9ip727+2HWEkAugTAPwkoszMEcVFzB3zyk0H+xIDiFsZwLepUyQWqT4weBticDa52IrLqL7KAZMWHzwU/JlFe1DRC8EUy2w7TVgMzK8ORqcSA5DQMXz95vsTgbYnA2xOBticDbE4G2JwNsTgbYnA2xN9XcVGlpy4aTKaRyupkCO+h2PDe+HwaFnmGdiCmEO5ITHthzaPlQ3YGN94v/CbIXKADjYaU8BhmIShzVqpmuyQYJo7GOOEYV5kdZsIosTFM4Ml5wYcY5PnoBm17vf9bue1U5freZA7d5JYOi9au+MRbV9Nw+WEiWUmJwNsTgbYnA2xOBticDbE4G2JwNsTgbYm+okj7+SVs/ZRAKPF1jbVOO/yJdfA0FbL+fpo9YNaBdOgKCt8CFVGypkdW8HxK9MbgZCbYExLEFL/BCtLSaipy7fr4SysyLExTODJecGR6jG2I8EFJOXj4+CR7h7S2q7IJuoA3OquWpLD067NL7BI8DbE4G2JwNsTgbYnA2xOBticDbE4G2JwNrnVYDT5UeAzDHLIx6r8JoDCMPSAG18T8DQSJvPAWLpi9WqE83sIkDih/6pi0PeAnh6LBfZCExp9HzXhJm/Wsy/BwE7voLA71WC58u8OXutuBVSZwZLzgyXnBXt4MS8sYHvEXPGJiOVv2l4d1z3FhNv3xrwfgSqTODJecGS84Ml5wZLzgyXnBkvODJecGS84MkOlXcj7vlfOQRO4sIqhbI92NOxmPUS+8FHLRScUuMMV1GwJaQoJ/VOXqBeS4LX4W4ax+wnSjSO9SERZlnDGSQpzBrnAzCD4e0IaRLaEQxooXxchticDbE4FhgWAhyZq9GG6nJ6n40OttaZMj5K31NHqPqJsjUzdU5AtlHYUCK8aJLNU5g8DbE4G2JwNsTgbYnA2xOBticDbE4G2JwNsTfbxLQbrVTXW9/UVD+sByupx+LlucMAbCA4jcqRDob33L0pbu1/MIO2RtMZeq6fRHzedlY70NvdEM+RnfuTYAh+QZr+eU63Fp+c0suOukNsTgWGBX88kejD5uqKHzl5j9OpxKbbuCvAvvNTrHC+cdr2Rf9F3r0N/jeUKNf4AgnBeeKD/bl4qPYgmhhUG3uOmPgp5bBLNLoGNE3NxDKBRS+zkE/nY8DbE4G2JwNsTgbYnA2xOBticDbE4G2JwNiXsifICkqagzkuuU55WGaE1roYA2OmFp9vyU7nGuNCtBH+hC6Ugb4IQjnEbgk/3++BisHiZuNxkLzuS7fey1dovYYbJn1SdSPtANBV4YPA2xM92k6HRadhVlg/5v+KVR2e2WLpoog3Ke9baV8qbf99i+mnvHDUZDabDuH9WqJ71kxXoCWE2buDLJQf2E5sfivUKyHRXlFuvZVs9VjatAuZq2mcGS84Ml5wZLzgyXnBkvODJecGS84Mlv3YR9FBRDY77eLYDzu9llKcGKxY64OCe5TD9fRhtNMTsxZtGxA6o4cog/0vWDmZ/l3Wr7T4SU17yZrpTTkLmaEMEj6IZiPR1AYzGXgUQOwXTmhxfpImKZILemsQddq6+iL6mpsaipX70DYTYvreKHdFYZws9RTTwvfhIp7qS6m+DVT1IYHEv+Xr8H/EzwGbspVRM0p/WxbtBmNEtrKV4+ytUqg//ZJsqVjmf6TODJecGS84Ml5wZLzgyXnBkvODJecGSkUVnswqrhui7HJYx35twbb3AshsW/CT8enIr5NZJ+EvpzBqCI70Y9oVPfryb0qUzYWFU+GuPyf3P3NUMQp6AaVwKhOo5CefgzFMLu9fZLCLrR2CyjZPxAOmKlUj5aK8YXyTJEr8xio16YhieVLj/akicOicvfqsSbzeN48jvKHPU+d3z1x7omsz6df6FJG7H4QG01YV4LdsTFMlNqxAbpDRgKece/H+7nsnQGGzrjN7fXlme1n5z/0GvdsJLzgyXnBkvODJecGS84Ml5wZLzgyXnBZ73Nxv3R+rOVMf1+1X/iNWc5WFbNyW6BDgejyzTSuJ9SPQN9fl4AlTFhOtQdVWL06nDUrshMphmlpvOKf/ssU61VgsNk4YBSfU6K5qw31hi9egjHrXDrg/U59+SWLSanKH7bcNTNmpCECTTNkdIr5vux+oEWCKGz/txh0Q4rTX/ulw0o/tr7Jfqz+P/RQ9GfaOJtZePaq8YiTngL+Y6TLFiUCmVDjs851M1yn8BQt1/rQGpsgR0Phhxv/jseBticDbE4G2JwNsTgbYnA2xOBticDbD3Hl//JqNJq+FvW0xB9TgZJ+dqG9rHDmrYNjhgz4bBLmsPM8eAiFhmHUFHxAObaz7SwYV58l71EIsL++estfVmErFwOEXF7S6WeJJhzlIhD9jg7xGh5dJ7nitQp2AVQHKBK6u+d++qv9T23jOXHMl/25Fevc+NGT+6fgFP65vFAUoj22q4BN87HgbYm+oLPZ7nEYTzVRqzqCn1yB464TUssT753SojrXBFZLGYXp8t5VN8fP5wZLzgyXnBkvODJecGS84Ml5wZLzgyXnA6gpJp3I1Uj7TQSX2fhXXdboDnSF38Z56ofeILdaUruXnNI39XH/grs7QlWVMhI49aqWhi8Wi9068huVQDamxlSiFf/hb9YN0rECwQaprsIbaJylOfoaCqAMZ42kU9lixapkIoyqGa15VJnBkvODJebaXSrRK5yX275WN5TaAKHXPpdHn29mQ4ExqjkUA1G4qrB0hticDbE4G2JwNsTgbYnA2xOBticDbE4GxMFHE8gX/+pSXEColzzNFGF+a2JG5rb7HScoB9Wa9XqsVmCVFS/VLz+R5mUqgM5/kjLzE6WhGgmPE+HsnhJVXcfYX6B4G2JwNsTgbYmkR0o3oieaZ19uY17v9DMbn+DorVwSEw9CzC1+khCPClfMxnRnwZLzgyXnBkvODJecGS84Ml5wZLzgyXnBkuGe780xHBeSp8T/SXh/gjxeiHHmRaWbra0thNy5QqlpMcZDZfPbK2xAsctntfbpTVX6tTj87zCS84Ml5wZLzgyXI3SQuiKkRncNQdIEROeD6C6Bnz3KaLU6gOfMNTWz5uDJecGS84Ml5wZLzgyXnBkvODJecGS84Mlw5mrrlrai0rnIqiuOridOwEqdqRsJZvAvZmkqP9CE4W+yqFBmQVcUhwaVWtryyWZTlnC17fWwckeB9cdkolxIrkbzdzsjvybdvmjyNqCed0Md8vA4WjHH4wZbUgz3DBcbDdgCiwNsTgbYnA2xN8yJ+ttaYoulkEsG6Q0LxhgZ3/u4h9WTINZ6JYE3spGcyALCbDk57CS84Ml5wZLzgyXnBkvODJecGS84Ml5wNnnuBTl4EjyeclMJSCuwqULW/7cbqx/5iUu4zxM+fyTUt/UG9HH3XUStn19V3JvjH/+ofBOJimoWhKzmMPhNPjXFQWy8Ab3zWPCX1xboqexF9ZGzUbX9EBemEo8h/4nFB9JVC7L+fgYlBqG4eOcbXeyw3qF7kDQ0qTz3qJJewZ8GS84MlxKz31smylaT0DiIQTLRxOt6LFyvlguQPROGyyUV7rfTH86DH+EXvIL0BCS84Ml5wZLzgyXnBkvODJecGS84Ml5wNSuRfb5vOVfUz0uBGeZOZZ8Y8WiufEmPYX+04mA/z67991EnS9xAFr6cZcKrzK2X6suuVczBDax9j0je6WATd9QflZltLR73ChZ17QfXOP7vVnvaBP4jT4VX+uwsbPkqmpjWFg+ds8w8nULejcCwbDFA1O/oKVtsKR+J9PJGQkDH0KQwIOSEhn8+BGc7HgbYnAqwW6M1XEjwFStjRcUqXGAEvo5+JyhN3Y4lCy4r9WTxpAvbnYnA2xOBticDbE4G2JwNsTgbYnA2xOBtMam76HE1V18/hrt8FcTR/Pq6YANo/uSOQBNHpp4lciNKrno5FvvYZA1+3bVKT5Qq8or1TbR3Ek7YfqHjHqk3SmtUP2/u9IH0zLxlUeWGuTke86LhUs8Sy90JY0BznPjyO4wFeB0X+r8PEJkuLAFF4HSWX0rUISebsychDVAyaDWnubmib3GZa3CD/f44KhHaW/gSxzaT5vjwNsTNk3oWWx48b8Ylq/RdVgBxugr+tfQq8SsjOMF7k1QGv4tQH0NOxr9YUvPSqLbG5a6Vxw2xOBticDbE4G2JwNsTgbYnA2xOBtib7KEmP8eX/D8SZPTIqKXQOkkJTydLYfDAF+OgtTGQIDLUB4K42Pu0if3S4eZiylFxbc0e/R8KG0VAQk0zXmqE64npZdcGWmnvE5NnkzzFgz29Gg/5+Z844Js1/Oyb2FCU/FfFfWsYzKFRttrPwp7Zcp1uh4MMTt63Q9SXLxdS0l1rESfa3S0sUiHdk4tRgvKbZ1t1qjrgXgZL9FwKVgMRDj44wuq9dUuf1ZkvODJecGS84Ml5wZLzgyXnBkvODJecGS84MlxulMUuZSS8iolkSqkxxowm9xgFXpcU0Y0mFa88/+eipBS05WbCAwp/v/a4i4DSeTiP3QVRSs7s3t9V8sRfsYJLBaF2kVwM9PWYA8CElCZza7TOLeT9+i1V4UnXJbYmazfaRfQAuw0hYhmZ+99yLAtVKWLVcjz+RhANppet2CGJfYRTd0qwqNek6PWknikWIm19xziUXPREogPlYgJROsbCIEJLzgyXnBkvODJecGS84Ml5wZLzgyXnBkvODCzWtGtzYdzffGVB5uRHyhw8xLvA3GiN4KW+uTDjYj1N0NMlcj1FpRKeo1osrWxsSyglbVTHUGnPoweGsTkWVy/98ihbI5MA+ner79NtirvsTgbXO5zvCl8cqYB3XwDp7jTVAhiHh8FabJILX7VwylYTaihPc7YkvgIKV5PoXsc4o1AOud3DhzzO4mGWGje6q4c3Iz7pejn724VgeKWF4eUIgwJCxdKD9gyrmyKg9nBkvODJecGS84Ml5wZLzgyXnBkvODJecGS4po1TLobht3rC5p245pmfP7ft9s7UNLRvRiOUSrsBzyV6tjtmeAC8glYgPMnxWZZCnmNsvTuxk24qZZ0zQH3rwkHUjjbiYvQ3b2OcDbE4GxMziWpyx8A84KIfVTDpk5zzPSM5m8NhdoMFGoElNj5Dw1NABytjS2EmK8gJt1Mr+bXGITubCLqPr8Z0VhPaLKpEtLFM4Ml5wZLzgyXnBkvODJecGS84Ml5wZLjezzP4TlELfrwYXl15A4HxDGQ6WnLzOBZ2Z2ZXKva+nwS9Gl1T0IYFGXqCLxLawKGB7bSylJ7cdw9lN/dHXn3T/WA8m2LKNJ5rBClimcGS84HT79yRf35zJH5HorbtbDXOdy0t9Tl5pI5wWZ9Adjlz/1VY4lBCKOS+QtLeo716JePaq8e1V49qrx7VXj2qvHtVePaq8e1V49mzm+2bF7LU02S4lo1D8nuWHn9l9Laio5rczMcxetZTzuylD91Jbj249YjivJGe0ScowXuprjQNKQHuiBUj/6dLrXeKWxYG2JwNsTgbXOxFyz40KuhkhHAjDlLjnl/NB+nqxLQObPQlE3m7InKkkNVCTHXSG2JwNsTgbYnA2xOBticDbE4G2JwNsTfXEeGYv5VXE6ukXikTwonwh4L0LeRLTh+UvJMldqo9/SCTLHLCUtLpDbfyuDVRAKAVZdLAXThJOHzPeu+fd5TyKHJuszJEFMC0BSU3CS84Ml5wZLkha78AfCtRCChMOQXaYiTdWVXKSVzzu/Odz37ptdIbYnA2xOBticDbE4G2JwNsTgbYnA2xN9cOKsQxxi3vj9SmFReZd9q0ffOllpSDqmOFHbE89Xii24KRqjNPWgSswQqdFeXZy+kmRfS47iSzdEPg3XZFqdjMXpAR6/IJ4e10ZwZLzgyXk1RLLWBDyoXCrNtzBbVsHuJFPbIDN1vKy0GojPgyXnBkvODJecGS84Ml5wZLzgyXnBkvJeEAJcgvh1UqcHMd13krou5AQ7kJjxvFJm3bCiX7dyVuUGKnBMn3q8R12RXjTxRH+wzOLeSrdpNi86QuGTZnqhDnwmQ7FFvguciDwNgxzrdygrA2xOBtiaJwh4HGBLzBp7S2pKlnGxhR3gKlNhZq70csIYp7w0kZ6KyNezCQeBticDbE4G2JwNsTgbYnA2xOBticDbE4DKslj3ckdCZQc6mprzXgxo9987EO5MElSXx79NqnixSZKXVpxC1F/Y8t2FhlAcyOzSdiaUbmoCmlgNX33Ze+J5/VPhLY0aya0ysDbE4G2IEy4kxq5mjUtL6njmyh0EAkBmS3LfVg3iTaUjLbDzXMJLzgyXnBkvODJecGS84Ml5wZLzgyXnBku7LTC0FJ+lANsTfUn9ppIvFa8lMn5DIViG7F+3PrxS4AsD26CliknKIL0Sk7YXLIjY3BKHq0DbE4G2ICmj9ptkki6/UyCOT+TpnChcydmjT2cGS84Ml5wZLzgyXnBkvODJecGS84Ml5wZLeAA/vATwAAAAAAAKP282FUZ49D4tDhbaj4bzAfi2YQhZVfLp37z6mg+cbbjABYIpEfy/ZFK6uN/YLoDj0W/ObvsllKbBqjaKgydk4/eRhD5zxO2fOVBqwVvlImRFU+Nze0sSZ/Oe/3rodRHZxRHxegsCWtU2efV9nE20n8us/i27b5MpwtvB9p7nd9/44zKZqAWEyF2hn2pwsGNGDStBQ6xfQaDG7H3qNkMMZi9IF+YSEuFfop+0+u5bFDEMf8el3wMsJVSEvjm29DQc4EXZEXqshzqWA1FvfkHaiE8HAiPF+VEQ+OR5a7Pwt/PRt3LfbT2DbetDXH9Fx+Nbls/Fcr7uPgfRlWbPx3sSMhi+UogxDRK9i543o9RaJCgrWq3y0rIgyLur+srjCRnkbdEJUa5o41FfgWZZREsh5X0M823iTZDMCBFdYzNDit7+CRAbl9Qx74Vie3pwxkZ0aLB/FiOBREqLR09AKWl5wy3HO3/30MWrP7czRcwf0GxpkAsYDhxcwr0r0WMU9FSDztkyo6jpkpxGa/Duxj92Ho0AtH3duFdRdb6h969AY3/q9XA2Ddpux/OlMOGqHBSRqxhylNyzs/FOu/JiJ3XLY6wlG8le8Mk6aSBHn0pwP9tVLujDyZcflTgxMSERXFVGLQj6Tu31Ew7DqDLERfZ4kSQT0I309ozXqSkr5AjN9h35ZimToCOJBccuWi/0EulzZ5LnS0QU7YNGu2XjmeTXe2gAAAAAAAAAAAAAEdMG3gdqBCBs5ZpjyM5yH3cDEflmnKgpaIhqXQNN7LVnlJ9TTujsE3htHU97la9Y60AiPbia+fsXHXzpuRltNPcqxDmrMcHQKX+w8Gay9tBOjNtFRYXn9XUixnNqg4++7fQkQTEETNWuNJt1uUVWxWOnN/rLR97muPYfIg8WUfhakx+sevfEeO5hXEq27iOBXYeqAtyuYiJ5xB5wz2Ei9pVkipak6Val7BD71d0z4+M3jQOosnKOkpkXxIfIpK+8GoOqlWvny9MljmuZjn2aRq+NTjDgcmwje7RXMQfKpGW8l3pGpZDMpzHqPLS+FemS8gPlkrKiygpbjOhFkGamS6a+9TaXxEwOWEpImFCXgyrr/+bgEzz8yY5Nfu9mqk95BRXu91BHKuCD4AITkW8Ynf7fntefHbcfykupMzv687MNDY9r5xHBR8GjlDCJRM8axdLqmo8PhzOwqNUggkyeq/cZwBYDT3MNi/UMBPShXwzQW2EowVk+rsg7jYbLOWCVeCFz+/WUpZjDcb/9lOQst4XvMG9YiKFwd1X93fyrMUUPC7+GbT6Lb2NzwyMPGoe9s3dQiC8DJSmh9lwqHt3IJPShFoa41znQ2L44dc+wKEse1NllNZBPgHSXolSijl+C9CrLQa5inbpJE+dottVN/2Pq+H7WqKyyaJlwG6lDubwYtE4kmWt2dUL0snn9DuEbTD05+SXU9Fcs6/0eLTliAVrU06BsG/YA2AdjLF/pycPKzEw4zgy2xzeGqst0XdFELZ6JScRJ/JRfBsrJFK3cA9FHX3UPeegA9hmwEnAlIz7vvlCfw/qXpRvxVP9+aMrj3W8J7R9vAxJrl/mabAeO7qzvhNjFz2BEuH8CVz0lsbPsWi6Ix+igxvSabnKHPn4i84feGux02dT7pSoDnmcPXWDMRdl/Hi6r2K4Ve8tPKvZAarq/4HWet+5EndhrkaZp4jHpBLmiHFkoC/lZvNMcTE0SK+cl1hHckwJ7nUObLLFVh5PAgy5uSGtIWo2vzN4dkrUD2MSaRxCHdp/F3dB7bHPbZ0L637jgLrFlv6M3pR+4IIvKbW+Zctyv7TtBLXBc3OtJ6ikR/HeX9EkW7NJcakt5F3T6XIye2mVqtSU8cOM589N9vPqj2CX6HD2iV0y38kMzhGUUxFSi3nr2YMacGq/+RmrrHcAUSTh863uKEEHYlNsZGiEf3lbkXU9L6wZqccfhwDGnu3LuVbdJMQTpzRtstgZ372suEIutZmsszWWZrLM1lmawgjBNUE7NmJD0/y3/WCtyl12l44H4WPueHkpOgHJAEwS480pfcI9cRARc3wKrTIn8pdom4qMNzwMJdq/W5Rt8xHEDaYxzn5O4JwmVV2pScKwN1SmhBPW1nM/C92IJ1ooBa9GeuPsWuASC0teqw6+L71+wPVZSZ/v1FFrSSHbMnAMKD6w/aU80pk7IfpPEzfT4q/WAmaYEpFwgYAadheLlSgeTVrJcNYYLIeQ+mDFy4HinGMEGibNgIMzGnIz/7AWFxPVKtA6DBI2L9emyyEv7+ZU5fmCJsEkkaTkeUIxNKSyNuaYFksAZ8lCa1Qwrs5DiPF61vKV6rkmh44aePIBQfzg9uZsWVWGxwQf6msBTM8wceK7545iJUuhnAH5i3SKoM/NGFsrFPYYtFPUcwo3PJy/q2smokug5e1qIOCFwoyTwSSPykOCpWOWewXvsQAAAUfjyu1aqDuZ2aYzvb2is9He96I4Bv8OeAId6lj3xx5Jm+jvciOB2eJtGabbxUef/zlbau3v57Et9hWe20G1gokgh0kaSHIrAf4D4JK+uWuexecOBYFsln7fW5l35fOSyjigVW6YB6R5wqh25hNGQUqQhzXwgHeFk1X50glGvyhxv0ap+lo5IdGwhYx48hqhlr4lgHN/V54OlmvZDOX6j61OtQ8fVDMogu1fplyxGcWq025vjEu56n+WcPliftKVjmC+ZtpqYCDirSpETYuA9Zj4Nn1TpAtOL5EuZeQ647NfuRNe6zqcScvCI+X4vpgUMsoDUgR6nGLBnP5HVUxUsrLMzdG3Yx0c8reISiRrV623zMhtej8alXlNwUqiLPkud/5uOAn9ndSqOaIZ1/+3GfUEOK/kUidZjEP2bSadfOLHvquUagIU7SF8tCtevqrQ4BKMX6ivS9gNPJ72T4dtQPPM2oZRkVLdbN0We0FoN9PRFSW8rFJVWM9BRi3K0z6ejh2SUMFKbmXSfctyYaBWmgwVnJk1VKxxTiUqK5RwQ1UuwaeHn4KqKZKMeh58GUyxz39+L3tihGWUumTzrIPFpx93gvkemOYWx0JvL2M05s+Zn2Wfqe7GCA2eBcp3yb3yIpa/CvwYiZ9bVsAtLRNv3JkomYgZxNJJvFUDg8iJTR7BsliSRYtwZUCKU7km28ZlV7vGeFndn+X8cqA29mnXuhaIoxLI2f4GHWwEAXL0fv9KWLNM+eKT1jPaXnxKRZq3UeU+IQgxuAjPYjJpjB291mlhI70qbHG6mlEP63BNQ4YMCtkyFI9c2vpORuc0O6+V52IzzoXujVjFyEJB+6xysjqtUYJr09fslKpL4Ng8OOVtToOeX6eImZQsIFOL5Ccihp51dKVZNtxLQfl0lCWZ9a9r605xTRSuQSBjR2tWFp69EJfSB1WGZOej/u7aPSjLxV6PUFIBaoDwV2P+zQRTNpmeC5ScVJ/IpWgIhKAaIoyKvE6hS4BSBB25c8fT3LIu3RMcs2pRtpE/aNCJi700nTKqONffk1qjmnGA7il8bMlc7yqiE+7XsTvBWeQc+bGUaGob1KbW7HTvnEHLeJ4mL+l4B9OcHx4+YJ9hC8RoWKg4xhephFfyLr6E/+4iZ/FuM6QAOXFUy2P4bfKIWMD8F8TAWVmFK9YSaIEoWux41xg0nLAGb7yJNlK4zvG4C8d1ik35gBFNXtR1AbJlV8viCyGah8yFFjzjIOr0RhLTKMJzkuoIVNKyJTYYshlKDi1YoEpxrMg2I/smExJ8VbqIPkRmd0//zwQk8ciUyIx4kt9BBengFagOMYlthvT9Xjxs3HhaYgS9ycbk+vRU6Klzd40IQy3RGo4wWsT4NheHz5C/zejAu9fLO86y9Zr9o3Nl+0FlDEL9HWxiwOdQrtNM90DrQ30ZjPT6Kj4q0+l3FK18BV7HSi52vRGOgYJA2ZK/lH7x2P+kISf8fiwG0gi/gz6MPUqH5SyWovjCMcUoauCSEHrA50rTUFrewlS2n05DgfqL1Vzajb72w4/wjQ7HCzc8/F1realQZO6Oic/l0IboLvEwbslPHwWdvH7mJ+ZxwPOxh8AAAr1wOWUfD1OR+Jp++kNf71Ooa70ZF12SkPD16eO33KiqvELyeXl94nMSG0n35dJzL1B6T4VIkphjI9znD/9aInsDeh/Ub5JvKsTZLei+ra1nuQAQU3Qc35nY2iTWSMiwucV2gnivJuWWZT6LGbDEYyNpftFCoVaAlCXzLMGZ08mj8e+cFIWtcUJTKLzF3BqYUPXSPqFa2GjkXaMBBhJFx74F0LDVmiF9J0KkxOzWtsVdki61yJE/3MvJWPD8ygDmGdrrEsZnIWW57uQ0n4HyxwoufoSXyqAD/TwJkRPlnPr77673ptxsg/a0QfZKq0ZsNITcIhgtslPM2y23NZGbvuztM5XaBQD7BAHoWSZ4/aZP3Be5PP9u/KJbO84QB/VC8dghjtFC8JAsXBc15ezjPwrwMb568KUR86eY+G68b5NRCviCunSUeeBQwFYzeeCP050skmSFtVuCcZWKLROR9NkSL7gaAEhUAw1MMBIKeUSldn36YFwFiIwN1sL2Nm2rS414lVsTyvBXu31uVak/Mpx4L52TF6vxnkSXL/ysrB+MH5RD/wQjyIdaR+I1ec+yFuaIlViujLj1Qc58BPyjT7wqJSqpJ57u76eD7sm+8baLJ7YISl/xRHKW07hCJ6MXQbVtzmUslRsmjeEP5d6mEDaltS2pbUtqW1IoGMR4YHK5xFhzntMXT90KJU2KkNMDSXFHOrgfc4+IR7eWeFZzXeQ+YI+mazmf1w1PPbyJWfqQ7LOtRFU9wTRHKg41WXXaSFiHHCHhHmeeA0iKFIdzLk/+M56M/EOu9PfqDiEAXRGDDsnnkLJvjR6x0dXpLpYlIDQjmZYFq7r59GD7vje2gUCs7VYesU3Ycy4twWPhMMrlX0uowjY2lH4OTIweUvZisFPUawlZ8tCCf6vaMXh3EiRdkTKsTn09mNGiCUt+NgR0hNNbEQVZ245wFcF0yhC/gfsxZ18FOxBRp6eFJZ1PC1M96GToDNkEW6jFzZYgvYPEy1KUHBmg37UXbEZBifnZXlUnd7A1WR7o07AugVFML9C1FB58w95bkQLcvyJpDDtntiNmmCOx3NPFVvvKHm3yn847QWerWdSaeen4zIMzk8tlxWpLrtgoeckFiVRZxvnd6H8pzuG0pEeFlB/3mezq+yS8nThIbzPdkF41pmlzVOaImaXbEg3nZKl0o1op1hX/Tpcl1KUmAJHTpqruY9P9wN7p2icr51qa6DqLz2BwX+GkvEmBZDdoJD0Orkw7BtR9+JcMQ1ZEykGRma2D/5C5Y8fZG0OSsIhGRX9E4DDjaMvTsE7qK1TZcRjLkSrk25zlKj2AcTOknG6CuQnyVALJFziCp5LZEw5tPSe7iBJ/9cIAadVBtN7OmEGo7KnVCZarEAAVcnYS3vTqAsuW0wAXqorhbdSxED4byH3/U26+af3vq1vL2c1Oe84W9mTc7Xp47fcqKqCDF6BmXbHJ92FbTvpXENSpx/T6h5S0oPP9Ke+e1PQh82qwxK7iD0Bpn3VL1RX7H348RbxpJM81WS/OO7LVmQsSyqVm93jWgRtMveBsrnbUNUu9epG9s+CAon3Uu8hdkBEnyTM8zuVSbZIDDZ8DQineTt1JDiLFDBoBhHOiVqllorYwiOelg/hUypyT2CvxDirJXXY7URumvI+0wBaLQmvUubFAvItd1TZNUa2Qt1tZXyhNneGG5HjHMBvPU08mWfPg0kd2ril77fFTPBsVyN9Mo9Z5FAxjSxghwFOvGZFQztfBD4YcIcAkGuv3XhGmLqtI/o+XBE968vZYBKUgr05A/0GaDnlVZYqin05E+xR/YfBk/FFYHSj+5LBbvyYDgqaGZLE03HuyIB2BfGh5p4xZrEeoUtpUhUoK2jfRidn246Qv4+l8NcTuuVRmG2BnBlrJx6EbUYXn9q2RtA8i4LE7j60SMs/6sav+tfVUxzEXKbslib3trsKWi07wh1gYOTYnp5sb70FvvKDhAADKkBUyAgYlBldkZN0e571F1iE59nsUYqLaVa0PMHzBvji7kRqdvVx5t0N8gAXl6BeEa5mwKIwYMY6OE3aZojb0qzd4fMs54phMcwptrxMA7jTZEIRDRnD8slTgHHErs1Z5VqmF6U0BeeC6iz+JY3wV2ecliV0oDx1P6bApVRDuKbXLcdoCgvWmpT/+awjHhnl1iKfMjKiaDHIrcQpLLBfeWwZS6CoAvi2g71vgy3GSIwRxwcoprWUAgEuVezrApTi09f6PlwtNbj4RxSV6qVKTdmgB2SkbyqAeCW4SZsPMdvLzcnfdF+qrnoCfeqNVEFzo48cmaOYpJkIaqThK42gfmIL7Ge0KZWG6+QZdRe+ga8siTrAok836IFPvMWMSfP5W9U6NKbkyO/BiOPxjJjk0tp2MVuPi4HaFduGlIAtuEwVeA02edLb+AFW0ZmhFsBpeoVQ6WHUlEuPQAn6mvzl24GpF0mdtjFuyuWEfYxUdKldTay/Ppe5kNu2ZntHoP0/bLGzGVkI32S0GscXGYtPZX6UtycPmMzZwVqcTIEgeAiVpKclBAb0bE+b8bbPC6FEgqbFmEzhKbwrlTlpn1feFbF94iyWa2rKpasnA+LaW8hczPYwEDaOLWaX8A+u7HeYBMtZ8BT7HNdKEiIyG2GmyEqOo3Twct4SPnV0jUBBuMh7lU9iP/5LDe06n5UAKpv/Di7IBlsvJLZIUEQx6DgUGVMXKmNF9uT6pSoTiLBZs/qGLCeWOKtnY7U/kuj3etv/2D2JJ954NdUY6D/k//z/OC98kxZgG+GZ6LXvotKtHB5gNjD+G9a71eVXC4czpJgl7lkuF7dHsM5txjFVG0UlNWVQv9Wakrv9mQ4I5P4gTYycvnBD8YRlSJ8B4xvkQJLP2gpE8WaNdyVAjU/B/q2isi1pkerxccGefuVKhMzNRFFMkFgSVceO2WQA/HfBwIGGA2Q8N/w3mFlrCUTEHQnxK/d+OZh79yOhC2I4szcWK9dyHOWOe3AaRC9Cl6SNJg88fofQj6wizIk7yKmDX1sMjBe7eM6wlTEAYO5Xn2P3yuzjlH653RNYtb+QdGYhlztM4R3IVaIhuzHZBe4ICNygstf1/NYcdqbg2cxqYiI7THhmFpu7g4dL8D0qwI7rK/QgDhRsDZqOwhM23WcbBQ44BBNzhtHfzdDGFOji1dUucse2CzLEGgjPF6b0j7KYNbEnWiclkw//TVSif1QPuaiFK15YlHHv1PFC36xw7qZXRE7J+2AE/LulozeNzeL5VWUQ3qHD0knd/Sge1rcQxZ3TUwYmDhN34uKMKJDbDUNIMCpwi9pYjjak88Q388GofFsi0EiwZOHA10oC1fZEOMd6T7Gw+K4vZDP0KA9PInSfaAZQzevCZAEf302UTQ64+r+F6WU90Vj7rWp8IXXqbG0hd5OPaYTrfjaP37W3lGZ0Ex6UKTm4KpkelAHFfdDFk0eaB8NPZfXcRHKGBFPtoGFIGRRGxXxuhftSMt3/suV0280EE8eo/vaqp8eZ/v0Iw5pm4rKO+sB2UFKVj5aW7ALccnsIMpWdR/McDtAPhYIs/nXkKnhpgGwa8qfwz6hboiDZJXvAGF+jNnDQfuzHLyKannWIP2e+n7//gB30NYvRtUoxjW5fZd5g9NlIWXX0NOS2hNNwPqXYsbUmdi2rnC8Rnndh6XuyRplqwegyswLmHwCBApGPU/RTeKgCQxfomQQpWH1UYatTgSvNy0WhKt/+HI/U00Fg727Fh1FI/GKkLB6D1JOdR5vrItn2T1sVKAALfTyTz7l0OhK4lPpTXspbNslsZcwFYdCbwRWGyM0flIterRfCZWYsGPSzLDiVKOOBj3hfd+epSkz/p4miCJ3FpIg+aMDi/IgqgG8mnsHNINJ2XKIUv6oAWSYCIa6xDcEx7Jwa/epMLqwBGGeBqJBQXyJeBE9XyV8iE88Ndz+I9PFxpYG+Ja2iFsSgm4D3ByGUUnkJQoD8gKx2l1t0/5Kd6nZZj5Ta5hxTbV4dk29QaIuRUfZodaJ+pJFpHi7AhZp2SVBTezB9EEX415cOzms8W0BO/7L9B4H5xaYg81OozR6RyrNLisarkeIn+9zSxDFGC/n/2VV08W1vm8yKweGOGgfYQck0WijhHuH/irRy5TarEAzbmxexoro2am7mwRBnM3PVYWxFIljv3ZE3tFrI+QUsSK2y1XtpQvbqifrZb6AAcmvg9FNkE5/V0hGCDZ4Tzd7rjh7GVV4IUwaqFnUYZt0W4gxlwXN/MjxAN+EmJo5xkHlkxJNEwjyBCtdyiqdkdtySBNvjctMU8NgeNrl2L6F9yJfM8Eh+DZodNoFSDTsGIyhwdronWEXnD/4U2Uj2Ea+GDSZtxYMWGykIkarGbuj8iSx+bUhFIXiJSYqn26+3cEgFMFa9MnLVfeEeNdezLyu0Y+xkQtz4xJJMHH7kOC7FiO73XSqUVvj6/tuRhog+a3SJgR/5rWRBM376vrmgjCBivixK5GyDY25rbAYs5FdRPTtt0vfyPlOhXD+NfUIEo4LjzW3sQ3dZtlglfahcA2id4QdX6BvoIFpCEASS9KpRnokZjBy/JCWxFPdNWGCjc9fMtl7Yx7QvPYbUB76Cg8LSP5g+ol0nbUSvE9SxgvJ9DzD5txcDAQbO6Aw5oi1Hv6/RxoEwhQScGp82IT3/2gP1Xb9yNjT5A7/5h543NIhv9CGfB/phwUTVeAscb2q8Cc8apipKFiFF+q9S16vsPnYxNXtCTcpq0mLdOQO3Zt4573UIYWQgUy9yNoj3zSk8MSJR1m1HeUbNnnJt1pdZJidYBjdp57dSsIIrpgMbuKQlA2rYtUqwPfTiPL5ad17fkB/+HyVEyJ0oNiXecqrLN3m3sYYeaGDdRbp92PPj667HiJuhi4OBNiZQ5SShr7SjNomN+0fBHvKd59qSV5RSAmyDWmy2oOP8t9HjjlG59EJgQAMBBHo11innuGomSRZBLp/WHkBz0Q0ML5A5EQakEGhKTUKSXAdFnoq0UCLxGf7a6Mel9FbJoxIcNTMTFgWdktJ4eoAHZEV5D+d8yI1PGmC0uvZ8/jNyrznf8ktdyFb8bOx8A5XVAET1kyL23Qv7sERysWI/9rnus5yz4+WTz7ro3oA6L0lBiBx4lqKtNAV6LUzZw/tbsrZ1yUhOGeDTakpoVPJcXa3yqKaudpr0GvGnI2DyS07S13lRe8A2UIlEX4aY6c2+fhDweIsMQY+7ntmYM49SHlonDOlA1uswAfJkTlFfiOJsRq2YfdV52UviCPZvrbJk9aK5tnPoEKVFlhBrjU8iNiNZ4nFrkaemrzCJYyXH/gqGWHjLPzRQrfACV4OXb9thPVQWK2o8zqqNsOrO0jrdpfL2Qg0Sxxmk6ddvettTGfsYqpD6P6Mve9uIOrFRlwtGydQYQKJfO1HKj1VM8nwh3DaLbSX5yKNZq8NrhNjo8j016xzP5srNouOH7IOqUV8/buWrpuO6NmsOiU5ZhKCTNYUZSbtZHSWBSdde2sr73AepA/TG3wznGFrIbDMsgi0pp1iQHe7VP4AoPOsrPx8oB+QjAJkn2tq/ZztOVBlNG01ePYk+gYUJfdV/KFGhuscxWDJ5+GtWYf1du/SgSK4PN0sKe3UV1b86WUjkbbqwcUM1SLTybxkfP7NL9Bnm7GTMBMoZvEnqlvHjfUhdTQuGSD1KXy1hI8or9K9b2HRfEh4Ssv9G8pLcSEKSbqqbSBiVL3IN89xIif3AGJ1U+Hoc2gj/SDONQIJlQQGA3eUDXmUaJxrPEYaexQ07fE8nncKBUKcqh7sIb6NPZYWlp4CaJXMjDcbhfSOR5kHIY0+0DjQeJd4n9WfpUOVA2x1R43wjfDa9ffwzPIwABnFhTU6TV3bzUYDTg9Yc2R+XSAakHCyy76jFJ1WcWKLuKZxvKTfX/RNKQed/z+Mk8k3pgjHgerkY4UuA9uRFklKLrQmxvAtNGV8IBW2NHAhX5Z6HIst4EZJ1DFhSvGaO+ey2RX+WigqVhHeb0hmbg1vCrIz8JEq1S+NycRqTaR3IE+Q+NxKUpYfq5GQlm2C9qbGhkgB5SsSegK8atquwrBsiAb6GmKbREFkK4uhbkI4Ga096CluwDP7mNq+3ouh2FjfX4QPRM9L4EgqrlZsS01TJAsO1RmorSnhRzOUy67GoxjVAScX7bcSaRQK2X4kPDWjtTZQnRefpa+WBRKFBB8ICZObe+oelEtqF8KXNgvvv16XpT6X1YDnW08EC+oua3HT6kY+7SB/jB34IeSX3Ll0JPlfk5+icZepSlf3e3pLgnI4JwnHUBnSYgjuB9cKehiJoiM2ut+ZblSsf6VBTKb8MsRROBv9X5IVvXEH6o37pF+2oY7mVCRnGQSfzTsV98ABXb1sDvY8AoOXt2rxicS/z1XliTt5A1cDY7L1PRYLHXVtL7vqQhxnM93A5ZmhW7l3xgSwgxYObEcGSYAMuH49/Lbcjccswra8HiYzlDtsXvw3AjwxyOboLU5rYTSwwLRxvwJPQnMXpkicp8PXiobX91Bd9E2ePWmzIPUdjvJQrpPl4tzg9sQ/e0sLFYEeCmrtXSAofYQDw/39cow55ScJ94ddB9DfYHFXZYLL47IMFtKMYw0nVkRPqK/iXmj4n5gCsDsxdISRWV7SZ2HX3BbsWi2vT3n482+BwE5NsbBp0Ma0sgLCj59hqUypduZdR332NyS6A3FhPCbyksK9jHlQBQjSVqan6cXGRPAR28as69MXOKEH0YKFOQ8yaGeT2h269LYfLZWi4er4gxKbdB5KsYG8ORh6j6SxMHj30VqK2P0+CR+YYACjKJPzME+QLAiHPYccsiBGvktAOLthElc2M/j33gdfBIFNR56bj54EOfOF5ZB0YcehFraGliBbpUWQgtm7hFdQcqlWHgu6/7ZVMUxOJ3zJU3jOYke0NF1gr5CtOiWr4/w3+FcnzoQi9ofknWcEfG9wwDGqU5Ekx/bv2b0CYPKP6rnkRPXdyi9K1c739aavwWpCOUa01kI74JVrETQAIXS1qeo2VcFeeryeG9ys2KlUKpDt5DwGwpx7xjoQ8wuoX8KCUokaCQfLEvQbb49HW4EJlBTHTDgZ0ELnxHzFcNyKnySd1cqmpXCekwDeJL8DldThbMhcd8U+Wu16cgeAcHAXpm50fl4rH7VvGqWuCjoZB0n35Xa6DkvUMBbPi3Tp/ZsXQRiQC9O0lkOZE+clX+zMzRAmxndTk/IoiMCMr/3tpcPMZR12Akup3iNFjUzgWwfHf2Szyg2mlZ0Plw9zbfZMqvlg3kZcfcaFZvp41r2IlucdE0H0rg3pUwDYuV09zOUGrkmJMA0inCJQSgNHTcGhfzc5+c/smf8Jd4UwECHt4BTaARuM0wkxKjQTkdkidV0OhJJnmtOL3RSoywvC1+gtzjMNEmKLP7M2K1YmuBgMJjKclipLxWoQ02SOOZnQrb4Q3uUQ7K/887662/TOA32CiAN/ORxXNlNvTY8dcQznumW5S15hErpKCV0O2sFq3s5ChkyO4BD7t220CiqcCJ2haiu/w06YKqIhgeNnzmds1xQkEF1Ta802ok/3CQPiAeEXUT8S5iuiH5wcnajn/EvVuigW0kF/+tXjFgKkB9qJPJ+DpzpIIxdJeM2yyCRfNsXtbwnwfbzx9ZmeGv02Ng5FFBeKMpQ/BDSQ2qsEfC+sAYenOXyiQBQoTgeagiXS2Lh4ofY2cKoHxjADD4cjkwStlMaiFr7ATq+U053MaAQjo6FiToOH4AxAnUq+rLFjI3d0Hua5XNTSjs0rx+BeuyyDDtIYwH4V/k6xk8IJfhcweV9LurVTpnW/dMXM8ID3oNAkyn7ntL6ds1xjHt+h8uWjZ6YyNqzq/9VcnzKU6oRn/bdKmdJe4M7VUeqfO0JIXC1q/zMkXaESUUfuClUHGlbQSN/LcMyo/ecJKFFVDfLws5dcEvrQQNaNAqKnK4jTtpIfC66pZV+HxaCJoi6St/1tfNpACvAVDbHxmt+kT7MSunvX+BIuaTfrGi8bvMzf9JNlRYuAK8wwTKSdEPL7b6UThHDzCOgBS+Txf6y4ynBmqBBpx2bMOUJSE+z/07GCbgP02K2TLZlLac4Z3XSEchF85HYHIYN8as5hLhoIx7FWhDUNaDjrxqb/CMxY12Nl3Vm4G51D2lwimr5ZQY6DbZmPYKXC1ElvU+Bdnt7cZ75OBTjHttuC2BDaZhTaprvfElG4E8rzrX9rPoQ6UtmDVNQsMkLi8UueFxcaHuMqBIXYvEc2e6kjNyBI6NLLwXmhXxGaNCzjHqEvHB6VhY4Lkb8EOfuD35BQU8jJXlQv5OGaTiQkgACWJhM/DkNzxBQ5MxZANTBBD92l0Q5zrnJ+mZuzMyogBEQbXIbpSmUtRxZDzM58bcGEOM9IVdEtPp/STbyIfn2AZTPJCtzUBURA+Bm9Qot1X9dydkmCNQ1YlHKXFqI2eA496DGispXzyAzGYwmhocDD9PZLzvP4QBEU6nUJl3TxVDh07CszONZVfCmiuaCms/m0/hLPAc27pSY9U0Ag1dsntA6aEaKfvQjOxP46TTd4391FHuMWGOpnFvQlIxXUI8meUZ/v4UuL4BZ5v/qy2MPUtu5xc3qBLyzQZy+MGuTCml5cHUcpm3Cfqj8zdm0+gf1drOThVNZvpwGG2VB7McI2yO0Yaz00AZnfqF/JLrIdJ2wxvpKlGqiYODyjB5Zrk8pqnQ1rQWeWj/SuBiULm16ni6vToqzCJZ5Ad0vUSJkCZGTDWeBP3Su8iN9iF12DPv7Ki7/QIdWrCsLpqn25kGpJ9erCcLiHrDJGm2YNC242PCkxCsgb1AdbDv4JdnYKsSyeyE63CvdlnHdO6Rx6Q2SF5XlvDlKotcT3HQJq7Ae0J1OhHxojMEUSGIqM9KQW2Usn0ZSI8il2ReJWvawExvheNVyiQJ7TDoo55VVVRBh9B5Sbry3S624kU3pi9kl5YgPbghuk/1AEsGVlT1fGYdXtZvJtn1dNialp5fPCXayQsfTxqLHZCTuBiFBOi8QnVXOKjBa9SI4LNILbb0oDWN2Z3RrcEpUJKKua9+g5hdQR1bc0ycwlKl0Viefyym8nFp0vzhDmo4vjq5eSIeAhtGvktBcDt+Bxg8uRiuY02vFADBW7fU+O1cj/veSFJyUAM7XRe6bSvLwQGfZvGaCaD3bLvjys5EZ04Ciq3WfWxaNNFnqrDtNm8biYAb0gYN7YSkmpP7Z1kR55We/E7LUMlFaZ+hm4owK1aW7gMnDI3U6tXm/N9D6GD8R9X8Pei7kN7fIpy0TXAF+Tjd9xFeZc6LCwtmX9bqxJ1i++dckufEJJPL484uQtEUbASqJs1fc1X+3Xe9Z+fykbhzOB7/jO9Nx7iGNjC0pZ6xh5CuH9F9P8PKFTPjJJw+BupL3vubnLl2OwWrdiqffUk2+kUKcCqFR/lsRqpqGL2LLXknCPrRwaQyyGMxQWaMSfa0BZbl7u1bdMpQt+o7P2DgRZJCKN5EV1EBiVFZ5DbftreUXsRfd1jMyL7sr18mR8qx5pe/kM9mEruuEfid3PXkIJb9+hUDKV/071PkEOC/8dD/WcTk/bpoD2IYzUkzTaLwMpGwaz4RM0nhy5GmKmhyn9R4wKMIqCV0OsEb/PBy+K920tsXaMynMXlYSrKw9vKePWSxzvbGhJ7gCyabRzhfGuOBmpVC9+7Bxca9DFf+mj2JpJATYuO93gAAjFokv0GpHdcPiwXbcwfeoMVRDKJppumYzeY3cnuBFAe/eXJH08iqKK9pNn3wQOtQusSFO3vWUjb3CCnmAmUd/hm4A977Wx+tz9CC9Cs9knMt/nuJ0pezB+IXL5RRdOHYbQ5x+oPFhI3tlCaRKl1AMA+yz2Uunz5M8TYaFvGS2bAFeIEZGTAqZGIeOTpRO8Odyh7PoHsYtjaK2N5JMUrtkfFxHdhpsbR1LVErnn5qZgobsbERpX07Ved0vpS+0IXO2dhfJaYsj9XMiuz6W/6b+Ifcdfdl2aloJbHVi5WRKIjcCT46iwxpApMAUSoCzW74aqFyhEcCj/s0QK8ike4HnuDwb3/zekxank66Ykn366BNd3HfyaSwfxHV9ki+N4pubmsylZYHFMLKK2UByVMSzGF7aFM0ZLV1og6v8B+zx/mSpmMZJwitTKWbLzA07zOAq2TGwo3JuXiN6JMiAuQ65SnkSxhSVkvhPsWIQ5e8jn4OrH1crLWlbH3ZvFuDo1eKYdEbVU5tDwcgoevwOt2C41oizT1iVBqQfjpWrfZjNeHwQInc4xyZALAkRIyLS0+T4Ciqj5NF8AoXXdfCv9gIYi7WuZcVSC7Go5kaKIN2Z/fAhQmb8WM6XQTvxbcxHyCmxPu+LZXFteOOsBi+74K6V3+9qyQU6VE1uh4Ynema8FgA2lS4VmPI01TyAZha2+Nbgu0+Oh6HmHedUtGqD1aze1VNp3BNxAm7CEy2p6hKWqN/7t/ZdBlHpPHNuvkWY+v2DWvGQtzKYgvXBS23VzFwzpyviwsIF4rj7dszXJaHDLwphsLt/QXEiEp9xq87u/SFusUfqSmnHJ5Ijff2g/P3S9bz4naQriO8WtC2yf63HuaDxQNJ04KGLDsfBQCOpnJgd0OgHHWuc8wKVuvUdOUZ8Q/pVLj4y6MZJHzoWpiqQF/7K/nx74VvGHDqWdUGpan24QMWGi1fLgdd8E6YDCkqObyV17yFdsRwWE6o6IBRhmFKdBTPLsHSQH/n9PtG8t/r+WeYb7I/P3lXczWZnuiLPfeiUwHRxHIvOboZ3jlmh1uf0nebqhweRpD6M7rN6V/nFXqJrwAGKNnFyBNinyDHmt1hI6Q2RkbZjfcdxBUDNVIensbLGRv7VPu0VVGYwNWYmOMgpPUJdROCXtdXyeUnApLyhTYhuRB3Jf0ab9XwNfxeXXPj2z7/TyGYKOOof3X3xrYaEDyjHkHQPgvyHAfikCJwUUJmor4hBLBx0qB9Uy2MDwyKDvoGjiPgidquA0Es3dEkMA3Eanf1Cgh1nK7aZgMQ1tvk4ALMEHJM2h+iSPlb24h5S4fKtXcHiS5bHOFE7rweq8pdZTDQiDSFCygF/bOFqQZppnOSEdUj+70V9dsNhsOgj4+aI2RXlNwVTPq7ccCuLlA3dDpDlNs2cP5BI/iRRTDnUpvZTU2IdO9jfNTGvQsBCBk4aigTHlI6YvY5IHxOPJ1D0MakuiSOt1/RAVe2ALgGqA5AeamoB08y6PFLlAvtob7PZzOsAy3Xqifsl9gYSqdPU7ZeMm2ap26KcDQlFyiSvX9Ys2JHKzkGJOhL/SVd9l8+A4N+pgxlDOX7c5jJqbibwlpHBp5hmZRTPyCt2uHCvGZxBVqKLpfu9AIpLmVJsqBPSbMkm6L5TMDa1OMVkedG2q0LHma30DoL6hnRGlhw0zdOoNUXki/UosTMNLaqtrTGIkh/hVC7/C0gqyV5K9ZzJqhV+P1o0rjRn8LJyi6KqjtjUikjKWauwWOZoifnmvS/W2Gty6Lds05D1J2YxCRcVu3A50rYQWhsHrso3ujpM47CaVIbePFgT0J5H6QO9gtFWjl8+JMnntB36JFQEDZJQTiYyj9CaTT6TKT6YTs9cxm+dZKfHkexZxxhtmcoVxB5YGLRUcMwuI/d2KTihNq6DXY8IACIVke4tMTXg18ajlfOWUx7ivWbCvtqAbD802ZxbE97CBLCDYetsKPOpZ+Dx0TbyK8MAqXeiXsUtm11R9t27Lv5apHM8rp+tiR+jPbQ1OqUOvz9xBbbhLT5kzuPnu151G9nhM2GPKhlS+JQZXrmvAtusfuU3+Uc/LBswkubwNwSSXK3BOgtaVzqMDjF8hJACxuyRkx5ObOWerfeceUFTLoSreP7XipIJk+dvoPqELR6p3X9NV48HLnQRhOSiNJgmKg8Jz4B8thtqRYcNLDS5dyW/IYCHjaXBj392NB3yJFaOR0zvkIb1QQqsJJqLoxZC4Ycw9ybn1Vy18UYF/dpGa74pv8w/cJoSM0sSWF1dZIsQI2Sp3kBJRoSiLn+t4U7oUNXOfjtdf+wuyZedt9TydjJRN53ta+zPvl9TSxENs1LV7YYn7e5vde7ZqbtEdfcbqTjNClp0SmVaQefQLtNkp3GRAAAFDjU7CzAAgcooxuvs4CTAFv+WlQkAuydYTfiqtSfxEm5izdmvlmF/bFTq6j4uHbVdXyWIJf2REJY1wr1eqKUm0ULUYrB5NuXeN/0UdkAO37x5pt1Z5G1GriP1hT+Ja+UpufY3V8xgUykuJJ24E+zu/XypioOXftpmbVj2B53vwrn0W27PCV1ShPBwbDXV4BHHNExxiel61l4gNcv8dEWHYrcOURME8jhEgCgB3cfvQHcLLHAksJ0d32jGmUhYTBZVg8F/olifqC+N7WIsQ8AwOPpWw536SedX57dTSvws3T/NbumgpDLJPBU8+KgT2UweUXOS4lbQlRmeOeHBu+J1EFwIaWl4KEx8n1Pq2cSzkhXNzsMmlXIJYf4DVCdywn3obm5/UXqhCnmxUu6iIhquevxfY1IlONdpFU/ZfDmMFTqmXjxM8ttDc8otaZN7+YqLmmKgJiuUDdATiD0R8jc7C8GolppmMq4aIqqm8I0NG6bmPuxsP9kXecffwtwZH3RwN8V11Hn7ogTIap9nMmKf6pkebxyMjdxBY1gsp3TOeQyp7YxW6LXdfGzDtyrnRV7iCXc2flMZYqNTpwnPmpYRtbDAYw0af7VKOd/npbtO63At5r7eP5PV9kuZuYHYeMCDrdNEEMNS3KhjsgebuKOeZQWTRdWvCmc3HNWm8RGhEbgLVf4VoeX7JTKZSNWODngsW434Sq5ohYUX1/ghn9HZtLJaGWTBvYS3XKQz9udbEaVEbPcXlvy1xrjqW7AJ5iKNHFSeGbPQccITBTz7jLZAGB2QZCR5cnaOVjep+ScuJy2yOQCWuRwXyEz39VHqhbcz/zusUJLAhWSmMc41liEXD0QpADm7bLEiFvbnAnCWx5eImhdVhICrVHzadhxIuo85i2zPI3lBDRSGn3Tflal61gpXpoQmKzVDJ+EvoPzcGKvQx4ojsTASnV9GGsob20EfyWG3gxOcIvAaC/0MocL5wCNHaVx7SUslYBqa4bZ75p7fvcopMLxMnMKvd1OJITpOb73u5qcgNIs6hx2bdjy3oX7VGk280p9K0BDWIjEDDZgK7Yn/7tZNuYSg36q7frSwM6OEwhJMj/1hBdvmFDl02N9J2gF29ioInM5q7bKYx6uqUuXvTPpz5R17GdpAogkht7Vrf9c2ygAFlCfmpg86oMM+P3ZVoSqqGG93X90IUX+gVgf3DOFR6CM3E+CMEBqD/ncFj5ibeEkQ9QZsRIVhJww2t4RFI06S7kiqVdWrCsr2/lraZT/EXsr/d0w9e8YOMplxGJ/G4v+jz+rPAzEhSC6a2tYuOyFyx3CTN7b7HgVYz+CJ13w4rdnvy7MTmwq3JKuGks+jjQJ5wP0AvL127RbijdTqOe1aN5hB4v/zZnpxn382bdU/7clLsNiXQ8yYOJPcDRnTAdWHPXCPXIuPGvBVehMGscVf0k48dGDojNHj4dWLhu8vtt7aim+cIL6BOu5Wj5kClEhBR6DWVWr0U6EnIeIUSzTKKIyILhx3bvWxczLTCg7ixGuZHtCIpl/oZXXZP19WHy0SRj3jyxvxpOBrhjWdJsQCg3IhuFoEgC8iH66CIeMZweoA0aO9ZRYJVeKBfibgBdv3ipaAbNQU8t2DyRO/2AFpmHtNgEV9LAlZef0/5ViYhbCInuGewMgQkIKgZeXOBCQwH1uCUGtqSzXyVzYM4UubBUS5FHW6kd4L4/ipbt6eo3GW924N2pjtVCahzsiWVOD5hxct1Gv6EYSHkQHQv31x1z1VHkBR0JgbNQiXlQoam5aer1X18TSqdYeIiwDoEojtfMCqfBb7m0P4oFs+OLqXn2mVru/LiNSFMkuKptEb0g/UWw8LNbad+j/RG1a5RfUvsxuIJJ3BNhZeSQqeBTze657HnEB2NOIZfPTBKqoDS6QuTk4ki6wrj7smnsMSLvEmH0ia/3OHCeMnf5fIWB45p9mwRqY8E1EtB/P367RM1WbLDh8JTLRzEGKBJof4TjD7xOXhvwN+6QvjwMekIqrkKCNpkJcApUWWMhwpuMuhmjxTLKEXzedIzhY2MYf9cALBnSdotvIKpnVi2DtYYtHpZpgJgYJy3ElHtooPZF8to7qnKRfBqY6Fci75LJ2p3M8TZ6wm/K42ic2c72OGr0GjA2CJmNBvQSkhjRqkDlpXS42Pwok1k8YfvP8qAIW/83iwStGQwdpqmbzWnM2q/fFZmHpF4fhGTOCaWePKbEkyZmDuukZLAKv9kggJjmofeogKeYBlQv7T4D7+J/YpTg/wVlu4ihc4GQWTMdOB35qlVgUEZNUfhrXKLZ2/d3mmh5ItTzJCEsSrLVkVx1WEmWqIGC7+2hsUR/zUkum6+b/tS+t67BPxiaKp6zgvfYEb1WYbtXCM5udJyscnhWQ67QPX5p+IcGhRb7Ts0Qnj1/T+CJ7kZQj59JE/XpIxTwCx44gdc0dEadJ5HU8DWZssW8qkkQwu4UpJu6jHVb6VrMvRTaZXCVNWeMiaeLzkvm4qN/HkPOzNxvqJvTwoyCkcW2fuwJzgejokcdqpPkykI7FfgGUweTGcK07Jlk+3IF7dfErC0Y/5xSFVpTTkbTeox/f7xltq2IHIU5OlybI9ucOVHEVu9HghgPhan2HejVy3xrDTqqCe2UkHaT1zh9D+ePl3nqAxVVzLIRWG2Gu/My5bDWkFIiR3JAaR4z9vmcZ6nU8BdGLcM5QmcjhmEcs6viOVaqYkkME9gtEznFSf4gIipXIrFziRMQRPnZvRoQ2iAhCCzGWhLD2ggC0olrq/jYyYT1lHbRwyu28ldjaKkP9lokc0gNwwvtRAM6cY10UUJaimz3Nsdg8UFBBhapSz60Mz4HlfPyF7ViyUtiv2z79OUzmo4YNx5WSH8xUG/xDiyG9hco5TAq5/p6SDR4TW46CsPqBT6BqJ4xHNwgjTJWxqRrsvaKj+bmu8ApHVG7HakRLJhfa3jzCY+ykmBYot6474bzeDrpO0UcytETewHch9nmJaVYqFWfZuGLuhgL5MfMHYUuEmYe2cUJdtQ5QZVbpIhgChLwnj+5yhZFWF+sXuvHHqXHk9nWgBTD2USZ2CrNvO0IQRc2sTHK817GgWVrw+uLLkFXVXl9u3pjjieuSapPmAgCnZD/nhluYhmd0VcmJxXJTSu4Ny08zXkYg2mY2YtuZkdtsisbfasHbRXxW0/557foPYQ5jWoLwTPGNQosVLkF4C56avQjfWOHNCaI+QvCKSA40wrZyG+aZcbZmDjOmLE98VLcAmPCYr7Wu6PWQj+4HV3L5ZE8UM+CEX4VXIOAd+S3u+TlS49RrLgjNRxiNkGrhkSj6ONQ47p4ID1cH5kPBUatoLaOBvpBtoNnQ6MioJK7KuVdQjdivYPBW1HpaQGWFHNOXRhsajEiDfN6T5ogcpiGgH7x1HJaBNZJNqfOP8NtlGp8kenMdC4N9ttmDYDFTZUYk+EG4xmOCN0TBMYwxW83ZV9DcGWARGbYl34H5xE8CpZnJcIR/WBcpLDvLLd1ClZyYeC74AIa1D0fTAwBlqL4vu5HrwBp4Y+5O3xi/HHr7b3vVrUasusSHs7kIpcjoB8OHjAQniwUKS2QStQk6ZQEJkNNFJlsSgpL5cWF2b3Dyp4xeGhRBiXpevaO7rnddqwf7fLQwrE44HIJzE1oCfYLi6MUYoHfryPMPFNcQq/3qDMLk1C/Bx82dW06y2sXR0Y3N4vKeafYDt9G8J8ICF1bcjNrb73Zx0hQIdvp7xcpzCdSw1S2KVbe2koZssAFuUgzGvcJYcT9YjR9aD8Ic74CT+RS1eMnbDNWvkrXP2XFL9zrjWPzZDryzXnSp+z+kYHj2z8hIcrrAk19Iuz/un7Dw7GHyeSiipknTZR4OM879cfWOcBdcTP0neU6KdxhsbZc7cU14sXGCvLzztIGM5sVum+G1leshE/YTn/x/zjrrFLBxK1Tvgg0iULyqt92kKTm9YNk64pW1USRgYULe9rFYw5bgCqM66RMoFzDYnbHOKZeuGZlYbBnmTTRFffvJLr6Y4WAJzaqI1b+5YRrBCXVpjvR/E/g19oAUakoeAddokLT1Zj8EuEHgWPv+ZBnpY9PYlg2cuQfjkc3w0y1ryHMEPwdYS027kpWMY/sc3m403xuPVcB2LLmpkgMHqNE5OI5/1R2PoPgKctoaLggqWGagyQ+vxLMXjAf2YhMRpeUE7hMT4ZQexNf7xEK4CWI6ouEJ/k9l1p0eMtnj1XEFSM8NUiR2AA0rgIK9wjV1xEIrvPmhWbVPfW5bxqVYYA1Mz7b171CJt6R3XmxQ6tdRntegPnAZQ/Hd8INF2ue3A2cGhgZVgUR4htGOTUgPMMBPxit4W4gT7gkdx6YwyV6xr0JgD0QaGDvQsqzblsPDl9WtZF6aSuu2Wbf0CV6o/3c0pmE9TbMdMGPT7vTjC+48uq/RJxpWuTf4wJn4NVLdWQQp8Hn6eJ9Ix7B1sn0uLBF/BP7YR96Fd4nNIpmlPtBDpxXT5mxxZgi3zrcdSTaU0klzNzyobCu9TKwruP/W8/oYe1wR96uFPjRYF/TummPZd43y3gYU0lMZgTne0lmzblzFgCEdcBHp5pVORF6TDnrCNZ1Kb06LoGKpQfKP7bDunoD+1s43pjd7ni7HeW+Qb+4R5BGpGXL0YDvysHZ/tgMXwYB781MCnb0dIEsXPZ26wQ60dR5Kr0R4oaH4HeGheutkNNEk3JdIivh5UXt/FoeD0rmoMBo5FeoHhdqgAkEDvIXUybmG4tAvtcdSLXDCobDg70/295fXowrH9kHZo3q+vZyk8V4WlSv96hfDrRv77P3sVH6qbs/tNM0se+OIJf7m5FBv6KgO0sveb5gW/2RBPaWhHOyfO0llTb9ooNEoVzOSU9n3s0tR6yBEorKH/yripPe53V3XPg/52Q0k/K+oymt85byTPwZ0G4B6tmLP/SVInrUJ6goPDbpnTVH6xwsGn9SD9Ik3LNL4A9RGxIaQMLAoy+YWb7QZkwomTGHp4ZWMOhjviXmq9/PctnPkvHrcXyo3FLHj9VBBS8S5wCnuWaxeeW7BnHDB6C9EfqHuP3K6DTNPI4iuTsVuQysFCrppOSF1zZ33tgXjHwSJtvuJfywphEiUcEAJJHTg1kmBEK/aAeuW/LNbKRw5DG8uc4VmnLT2hP3lYtvmhYOHFevVcdvIic759hJhYdiFEjA+D+QmWpf+pKOlYXdAXX+8XvfeY3Bho58Dn7m16LFDjyvgMXwsRPUjhXh0ikNVD7JJ33umRJHjqc50zDYD5MDm5RqfWOTCHfUCyxCAj4G/9cXw3r//HX7Y9ya8hkrj+LfTtrawuguSFWoL2W1xAZYYHLTqQWeBmC3SIfS6375HWHJkeA41vfYTfimaH5Gq8z9SS54VeDYZ3DkDLHaea732H8GW1xsc9Lm8+iB3IeAQyEuuqhmm5j869H5CC1R7v20O57wzca8yjVoBQUbiwZMsoN9ZNZ/1cCgHPLRJ5bgz2YhxwyoPKp65TPBeT8PH9WHpDL1CpZIsCbPskykMvE8mm18AbKS9h4L9CvwE0TSEhyPlNupYlxYly6EpvB3CfLNHITWbiV1M7jGdsOBhkGp4ZOFSUbNn0/FgbNHjmo8QGRvzGrjQ5gTKZHRc/11Oh8ZVEPSJH3kx9NSujRCYhuBMa4QOa03+rmRRVzsiuieu8hdEa6+0deGZEoE0SLNHdn0m7eH38N30W1pDjqJBp8BQPzFwgMvOiePpgr4J3SgrB2Es5kmDwpylte80U5qPxP5xf7fXDPqeXp5Eo73Ec1k0jaQwk4I/0Fj5+4TC4SPBWrgeDcAmYqu4ah5zxNwwFoqRGpP8lJ5qX5FTa973zKhc2cw7FMZS+rM4mJ+gp3vGWiWwAZOHbobCpOrAdAQC3Q/iEqn8Ikc9UVnZAnxpkB7RWBMVgwZdRzTSYsyIXaIuLs5IZy13OYXTs9dHvQl/0Rsp32sfAuCWOjDCaUoUxoBNnVELAerlqTpIilkrfG4AWiME+FcoQ+2spalDxrNK/Swdi+dcA2fxGLizgeWRC47/lqnsfO20rRQVPA/R9WmeFdkyexEggo3t8nuZQq9UBIUje10YXw6kS7IPolOQve/0FGs7MryX06bWZlmZD0DAXcJJStCxWAAm87wCh3mqtsO9p7CNlL3G8PMjsA9lUxhkw3r2K9pQQfgu8O1tmBNQ7UfsxmQq6FhJ47A/VVpX5W8oTL3B9MWIc7aTfONIIH+AofnYyq1rW1ARawyQoGQsk2C4QmHfzxo1eUpEeeJD7IiKDvKP7jpI6HqFcz6mVkZnqobjtKaZhfpCKn6vOsYa+i0bNBwH04RFaHiIEXd/uP4BLGdO3yWV28FZl8bQSOxJq1080ehXU+xYrsQ/vCQLjVjdCtSwEJX2Wo3bC2PyQAZGmICgGA59EnFQmk3yfVXtGVQddrKLU1k+6wIy+7usAiQiLSfV6GeHsEjBiyqR+yhYGordgwl+YnRlhicxBE/0eN6iBm+5X2PZlgVp7Q5HmcwrYqoeHF/o4+6oRLbRnYdH/ilnZB4jhn2WeQ4gOKU2jT6O29YYcvX2v53QXxRMxNY5i8vYD6DYnRv0Cq5C0WWvz91FY9hSgT4BDYiUw5JHgbPZe1cZXxcepiz/X0WfCJUEpSYBdevJTMtqGjUOXqSkEhJK6aFtpSex5f5I5eO3bGAlg40b3Bjoguc+CMmfxx8q3VQQN89rfkKP6B7uHuSU7JtHdLe8ngj5FJV75reUbhG0m9aOFiDYNaPAbe5PQys9vOTKNAj8q0vycuWmmVzaBe+yYsEqVpdXELIyi2hAB67L77Fgvc49HTHwkqgy3KETpr1kLzKtU47X4L3LzQ816Lgor+9nllP/xOKtKZ7U/Le4ChRkorLnMC62OOQSGwptZRSHCQXnmp3DUM7yP/NH1PmvK6ySs4kbcwGDT27WOn3Pjzm38xXaJX81//LHrRi75FwYq/Xfs8xBdCG2fDb14Y8K/2Q53DVFVR2Gkuhctf0bR/kfTFmj9Pai/4UMXqIT4Ck9PzY4n6b1gAAm8JmNbJKTgZ6mqSSq9R2KR6Fs6jsDF7NKNG5zJDxD+/gaPF91LAY+gX0HuNjEUGXXNqqRXzN/HRI7aKJIa+X4R8lA5QYjD1NzEKnvj3ESDBKbHTuHJkTt/iO/nFrMtJQnW+kpUBsVKgvR24PRr5nAgEE1E46RlybnS2IQfTRIN0NvQ6rQC20GuJSxUZ3IEOahldhi4aKEt6N25uInii10e93zS006PdVxWacALo+kMGQnJlJ7i92dsFLToj7dMTuPkTwRCxbOcLU65Zk5+aVYWUsXwQs58JzK0E36D9WziUKgHKBFhcrGwWqDhXVGyYvWq70Qn/xrDDOKB1DCFtDw2wf7QH9mwFnewi9wWyqA17ylc8DWkPp3wm54y2oUZ+pYJf4x8IdvPZVzVz0Im6/ABzcHAnb+IyxnIKNycGH+ZgpkHDyQAN8VCZ3EWWIAh7qasTc5bUA3RVXEkpMZETmWmQEiwt1MZlxyXE1Zx2n9gOOX7TSpWgR5EeafXklzAujJUV5UEomNE1hbVmaIClPzCY14jVHG6My2RMMIaVyQ/7yCYlHw/yNi1xJOpP2DrOzw0JHOGA6q3Vm79jCVevtI6fbimbYyrUZ1cFwxxD13txQt85DF43iXz4s39C5kQQ5E8Z8qEq2o0tt4BFBTeqOE9kAUtKxM3cqamXLnvIY1dr9iYtDKXcDK2wH/LxLWwG+KhLWHNlDHIqun6/cDjZmp1/lbFvdkFD4fw0MkgPyBYBQqSGm9ZNebLPZA4xElMgXUhCC0MOzQMkA44vTvR0+pxKAemj7UzRWeFt3LwgyUvA5UioVNwa/PeGeiMnq/4kWvnzMxZKN3wltATSpUYiZ/+4Z/brgNSIOeGBSINe2DztjiDPM6DouPMhH1P38G9gPzF4a+dqv7+IeXFfDMz/W/MbMYdOut7SB35FNYiVKsatbvtL7606IcYKaWp4RXtNRbHNMN4dYPCqeliY36qZqEYnybdJ4XLr+7r2IhltFiEfESRdIzB7cWenBoefsWFxegNb2d+CDf65A8sn4R5mqYXozaZqE6zB10cuVmzpt2NU55Nf2Xwli1F3w4J3XBfAzJsfq2X+BkKkaYooEl0a3jyDCkKzv3nWp/ocwDY2nZEehXxH97dSvv81cQYOyMebccGrUaRNz61sG/cjb/fVV4V7IXcrONOwFMKiDP4rG2K+7nvZqaAAkHEUEXlpdni9Ni/q2QcRboSIbTVk/ugisPkAPU4FfyuGbcVBdmGzPXvA0K/Z6AnRrpfkLMxASThaQW2nY6Eh/cUa2Jr/Aqd56SXCv5emIToQAbSPrhe1m5iIRg3xotFoB4RatCR5n8zrc2PIPlF7UQukYpjgslBP8wfDNJAxqDO+V4EA7cY1vbgEjhXSl80mU4wJfLF0xDT0ebfjHvjHECe8xM4Felae9ZBb1PmyYYq/tTLK1spea6u4m6RcWd6/X0c31VRnbwZHaewzCx92MXbptiXrgAiCaCcUbwWT7Rlnv3yWHX1sMQPcb+Ax/zORQb1g6LyVLFRLwj3GPE2jm6S6BtsASi+bUSr3U8O5Cn9aLFvx9ZBWlaxEkoroB6oOIiXHWr9D4J/6EWmcElDM2KuaivjfXHLXDIry22hTwAitGFipYrIZi59HrwEK/y7wvX8jiyix0Y4D1CUSNJyoYC/taPvnRV1v5wzG6OMHr250Bn78p2o1ztijbPyuBacyb/jaWqYTc/P8QQZDRSlGbwBSO1seHDSSWo4blwKIqwoe1ssEzIAJsMWpqv/P7KAKa1C3B+uZz+Q0O0s8SRT1OmXqVtf3Fjpk44OQ2Xl6EdfJ0FiL+wiiLF0YJN0VAEc0r9tbZlwBvYP5AgDsaMmQZW1v/MbBlxlMB5gwPmKwTESVxvMwQVGaFovqMDyT0neK+XIW4TKRzU36yXgFkfC/0A7QKyGRpO6C/qykw9A6By7PtdKfitNec55F8GtoXVbGuIMhbC1QLUSvDkb8iYVZ7/0n0xNagVy1TqSrPp0oX2aKEizm19Im7MjHA3MydbS0FxBnaXjMfP3NBcytGjtTyHSXWCjOb6aPZd/xX5hU074XqwKgqznoUTqVXEZxAxqnXMngsXVWVMOZbudCy9Ois9jWBwMEqWjAQrSVvPM51D7DVEcRk3DBqeNQkQBfwypWswJLutPDLFeIHjVqMCYk7+ioflWNjZuF6ozeJnDKQuZNQLolyyC9ETGXVyPDq0t+czug3mMuV5Zjc90N/lk6PA0TZonAPoZqnziqiA6e5EgronJqKrtojbXpcqQRlz6uH+FrAzYovrkDMooPJ6y7yvTT6wS5nvVtsDSgZLLwQGnlEiArg4oguPCIOtQ8oqGNtiwPVvUg83v+TEjgAnMGYNWBRbgW7xGvekTSYMKCseamZePeGwQJKv/yAzlb9wBd2Q2PiS1iGI8je55Yt+x61fSVd4dIKr3IbWq6mDl+O/P6cqXjKDLvJzrWU+L/tat35t/dqnFqQPaKLLQU9uOzcSpkxWN8EeEQljjKMHkZTDWNLjTG8BMZB0rdbpor3CGXNRWlBNHAiWKGzS/hFTpu7mU6MGqNLl8Mip6cW6dYJEkONuUmshj5gHTOWs5wKt2ZyS5/Oytd1qWYYh6w6YK6cW0PuO7AjTiziuOA5conUO4W7DYIAvJu2zJS9/OS3ysR1m7KwOfVBf+gILEoJ1LUvXg2hsZgk6usIlJj8lQmINvHIuCV8tys0DpggdYqNandn8afYI+mgzd5eZnR3L6sUf1Qd/YyoeC7nJLomIlxQpvJUybbPKKGtvuA/duL1+aSmd8aQUzADng+KGfPVTOPS0G46cCMg7fnhvpYqmanJJY97wDKkm2f+gfYrNRyqXmjeCHMA6jsfvFnL3BJubsfq6dksW7PHoEyom5rRwNMrenAfa0hF1y0qZZV9A9JF6ndoYpUz3B1Z2Cyiwt3w7Dc81GHEM3x/xIvsk8u7uXuUEJWWRXyMOy6O0R3bQVntcDlu994usSeNnH69s//qeVKCTTINzLsVia0RfyDHCYJWvZYNXAWbJYOoSbwDKQocMK2XeTtAbC2y7CTibwzudecgJ2O8TBsg5txMpjyjipWxdA6tb8Fdc4JK+2ue6EpvQKinimjbqi6LEAAL9yJruig+k4Qdw7allFY650KPIWP303+ysYLtG6Jd7AThmVoBojYbwhB6n8/GjsKIukNvzVdlvXMa3dzKZNc4+HekXQnLesLFyUjvWI9/wW6PKt3Edz511KQB6ngMFBiLLA7l+hvWk3pYzjaosJhUUPsYfASmYwUTjje2ApHOVdrEwcDIk2k7SaaJ/KiTgD+7hS965kQ60YcoURLGtgUuHchKhmo8ztSQ4mk51Z7wM54TWRImAIqMGKDBW3PUa2g0FxYyuY4zjbqauVegdX2SRO21sGjHA9ytuPppwFc0W6oj8agl33937EuqSXDxPOtR0a/iZxm8xeZjf1jf2xckljdIYuxpCM+UUibdGBsECZqBh5JOCUXcxzEnK+6/000LQqFG05qs+mwM5IbS8R4/Bkg9m5a4IVitVDhZ3vOHeCd9mzIKazRyeNtXmN8Jayr0aIK1CAxX7huE5ARcRLQcYXgDn9MIqkoGSvdchKj4pPC6eGfcxuy9NX6t4/HHQa996n7sLRuZEBACXlXf2vDfUwgZdO7CiZdBVx84t/z0MPNBykiXEHziBwLVh9JorhaS1+QyssVY0F9J+O0gA/583oHhsUyetSpa8L7jRt9qsi0qA4R4UYjJ0B8WYQ4+vbV7nWAqRS/imiHPncOnk8TSt4OIfUMFqT4Z4Xrm3ziUMzTWi5JrANAOObmfY2Yb4Ko+GdUumR3SuNC33ZljRVPMeRc6wjDe243921Jv1/5h4QI2Ra4P6Urn7VMRkbnQRSyeMFrpqZSGwecKsYoIk0ER93f9SdGz7iubmGbFm7bZYoky2QVFIJUv488klFffy1KTe7eHbnQstPQkFoTGIAcGHUBE2uk3Guv+rXEIfRy9ipT68+Hx0uVY26vZkTncvP9wGXOw9KqzG+I4kJmCg5vfAWfHB2VIOL2/VlLNoOKcP9yCBjuJDKZvHnNxuLO4/LMgzMKO8s73q4VBw73fmutqzuFogU8xPnGrEb0RCs2axyAjKQwc0GDMdBeC0a8nekRXJrvyAg1r9yvNrPxs6ng9len+Nqi5CJZBUuOpJNZAkcs4BoAq7rtgyslzyB/wqK4HAt+OvfLgBDNEkF/H8MHt3o1A1MxpalaAG1410wFKH/jCX5vf3uc/V7GDqpx51M6BGSkqs8AXkEnrJ3EtAmIh6S004h7YZVvEPu8q0Sz9H+6lZ1EXvA/KO5dhoC9pdXAnXXHAVeUaQnOUgZW2WoJf5q/G9jeIQ+3rxglFOwzrfr7z+oPDFYL/Cn64RDIst9byylQrWtLB+eYP2Wnk8NY1aHkpJtBFol5qlhwXYfEniHxLKXSFm9xuByuGu92y46DdAn4Y1XMb2OaiubPIFkdkLo5OE+r3EZ0tx7rnWqovjQNi3fH2FUO9dMNr6HdwWABQnFLupv2nWOyagxtqLrnOSiZyR4XLNfZqelLQbtUcQH5g1PxGDyfYKhqWHOmsjSodyuvr0r4qHnbQiNXRsNbRTjJ4B8MOYFkATTFGBNEiLiNsiIf5SM+oftsWBGOVjzw86cEf99dKgacnFdyav3OuCOodDWtROpnOP5t4J7t6XTrfwQVP0n2bq7zPfPIgM0dTuP0KJo3810OKEaVLN/7hKyYHtvIoU4Ar9ookyYuFCQrxC0InnBGZeFfV1FYe9kdLWRqVRbWBGcF2zcsLW0xy9xiOjAlpkAapqd6uRP8G+WPUERx4bFN7R21l4yPs6lPnpTiOX1ptR38wtIQyMiDJhbijx08YPgf5SDB/EwwUBYHh47Y++EslSA8DOZOPCLkbynTbl3s4k9JmH6prAl3zbE0oZAtvwwgH7yqR+yKzQQNB8YJHkFShHoL3Tnmp3cOeAWsk0HBWGHBk8xQP/FWA/dk8vc4qMYaJnhuSqTmvuPZzZlsQKFKZWcNwoZtFU1cWSQWU8MMT0Y36XxpFjdSnCw/9HdZcwaGkphkCzQA3SbhWdvQ9trKhZyKj+yVn1eFtO+b+NdSWTNyw56X8W5eYUevgbMdkiwNc4rao6t23yL1cR/nVfdOAn8UkTwuBtxPdZO+yPdeg2EvROtVCgdjvdLnijPN4W81BpiTCL5VxmWor2Ac1T1MBYoqSrVhE7iSbyuJg01Zt8pOHx2HBukotwobrMw+Nzqldel0r7/wbwoEf+MAZn1JuhKITHwMCSJVQuqVRIglvZXuSv5REso4f9BdT/c5dFERYNSOTJL+ZA2Sr+eHYnivkF8Ry3zGh8x/Y8lOr23Ev235gu9tUv2Y6abetNJn8u5cY23K9Q8d1MfvUvR7DioH8dbOL+NEbuz/T41w5mlR4Ns6WcMO6txRBKwPEFY76NwKtw3bYh+jaDo8sVsg9cIykLdtz6laq3/IKh+OmkR1IzWvFQPOeiaRu17hckkB762KXE3xeu9+sWY1+TVO7GU/Q9xvSDfshIFi/w/l6buWNLWFqU/s2fTLZDJMrXPqt1wfbtk/mDUu6nKe1isfQsu29BbkpEMa17ohlWz6mu4GFrClxxIHxN3XPmihhkmK8Z4J2qPbad8XhWDnrj/f91j22E8pSxSwk15OEB17Io4ilr3weNWaNYRFjR6QeuEDDIh8SKmnNLC1FoZpMhL3D5wTs502fdKBTevMr0lGiLKZUFunoWtc72PpPvxDiqOwm3VzwgceqiV1d/M/X0QXGtLLaHlJqvnZabqC1LgGlsJx07QFSsKvj7CgfOusPmswsES2jX7suOJYljsEvXzXG5lOKvOfodIQka3elS2WMIVOpt5ckM/p8RypAvDhv/8vcFKznZ+5rPzIQhrda/OHIVA1aeLtA591Ah8Sp8gSZsQ+jFze3qOCJzpsVilrMqxQQkfw6xbCa3lOVX65xC5Dl/qXHngJhbjasW4RkW1DnKp/WFuaZNMqBz9Xf+fjLHnWfAuAk3vCeSxHb+14zM0ad9vROyvNgqS4+tor4Ct7TdmalqZB3l4aNX7l8zrVqmKoub73VtcijHl5rGQ+MMKM7JXTX4LjKMVDPBo1DDjhA7EAAIsQPzz0dBC7mrESxN96CcuyltFRfAlWp/3Z3ispP4T6hbVatGTLHK5X9dwWXS/aetE3cepzM6PcIg3kN9OVp1n0SSup+7aWjOtbG9dppwhQPSdZY/m4I2gO6SVGg4IKdLfu8QuvMqqF8a6orvSuY8Ga14/zpZKxFxAHE9jfVjplfCmtJn6YtGKDlUT35d7tZ0eiWPsg10uF0mq0A2QeCRqUoODtz4oLS3/oOYBcS84DK/l9SQBXmmWW9bLHi3lT7Ad0KHZj9mEzVZbJe3JDmMLW5VSumPy7QQoDgg53Ud2zvCoRzAOJvmubMZQB1HryHRUbQWipKzsfjPezZsmqYLv+XRxL8ZGRkQ/e3SbvSmA5iEiPAO6K0LKw/o7mwnsfTFNoStOlzspeGD/DMGcin1O5uMQxS2QrZCAlJRPj8Zxzjp2oHGme+KYrJgfpMqD8S7iE285Z+CGMwKWkbNDiO5AeRxF0YSoXUwwLbOKHfMbEOMDb8d9fc7l+gJGRq4zOvrN6o0TICMaNT3ifSThY+oZs92UwgNdFbLr1uuM2H5ZYdl1ylMKQBnnWYCyt7P93WQNguXWBuiGR+6kPF2HoSWPBH2LgGMl/o5wZUNSKplOf6rgpROHwr2A1ECREv1R1+/7SVNzkpZYA8FeAvhL2xCmUl3PY1t+irZ74XohaCKsOr0Xf6ZEAkAWuo4IQ41Eq0tdsBKrIMu7WQKkLjyjgiMVc1qvkTNFRYR/scK0NYYj6co5MJXQ7o+q74nWEE5MrlGN1yBw8bmXuremPYwR6fSO6CyxR8PgemQ3GcGSwRfWrkACytix3ZGUv7+1a2cQV4ktdnpPNqpo7My70OFAZQw6wGThwV+xbztw4yZB9/8VaiZ9I7MdvDKY3eX3HdaTTi65Ud2VF/FLtAgJNJP3mlyiseXZd0MEJMyF4njWbmAAKaQW1rXMyIpI5p03Snq42YtXek1oXcvg4JiT1ERlZeTkaETERKuVJtSCmLDIS9xpzXc7D+GtCLqhbUq2+MExiPjg5Amqfmm3n9XbaP18nIq000HUVIXOrjcxJdKoWr08PVdSF/fow8lHSq5FeukAzgbL0QNpPI+L3yCTVbdXLq5qbNFRw36PCPSyZzgQjRtyPY87P9A+azq53tnQaGWqifsE7sP4DW/khHyI8gGIyfOnNLVc61th3dFWf28Rh8/aPjZ7FiVfkNHPDN0rzGoki/YxcREbbZsZfl3tdH3WK9F8lqwpvn+whCQo7OGGQ1pqDG/vht63j36UF52I4Bf9x8SJPjVUnHPq5299FhpDnM+XGNvyU8JoUq38kHpdgp75XB9apAFYZUm9WypWpGD5PWmaZS+0z2pGKINHTr6lEgcAqPxkXueXZt+ia1OkcyRlhmVcHba0T9SNndkBHGNjokIoM31V3tUfrNsA/q5cQjR+/p8Z6qFTX1179gApIPKTgcXj2eMlmACUN9rpaVld10oTfJNLQle3G94BKKG1IGnpcXCPDJbQJ1mTrpXb+0MJV+rW/f/cocqNxNLkkblbXdIyE8DrA69pyXGBgJI7M9riyWS1Acw+o0r/MMQXMtDD8OCB37MEMi2i51j0fRawfgkI1MOHKC3WZATW8HQg7BsYYYGPd/uYS4i7ik0+giJtm7snaf9J6X//yGOBaG5VzLD7V/VaxdFx/fgWYQ7M9S4hEXiKJz9el2JgEkWUmni7+s8ipvhQ6tQN1Mb2tXUA3QbgaPAKf6z+YyuM3Jt4Qp9rozeqRA12382m377/IQcT9TikUhqJGYXmiutL0iBRA9RsMXcT2XDtX7CTFvTgQCcBKSrrW21SPdwJVskEeVG+pb+6mX+tfrf6YqaiiOXsdvbCFXmQj82TEalbOcXUNqtXCnRfNlSs7S5FQC48pXmiqTJaqfOUiUhkvDUP8BDKmGGJcmwWQ5xo9pq+ejZEmnVa0pl+hlad/zpgIgc+Tp73TFcdzvenGFPbG+pNl6iMI4HrrDUv+1v1ta2XFSRSrPy2Fi2OWj5hUfXirbOPMFYxWPlRmaJ61HTPLXymwmRSvQAhjRUqrR7AY8tEykB2nVIc7ulRMqUOBzypW/xIF/pNNW7a0mODgL/zD80Rgrb5tOSXXeY0Zwdm1k/mRIi9dxiA3MB/SwrOTebnYnq7m76VOWC4YR/47XOKGOq1njS+LDMVjRMphFfNw2Ysydg4C86MHvdNRUqr1+Kdmdp8aVHqmNz5UFzO9fbWB2ECwiKCYJiqQhTjyadpIeOkEtGdITL98pGp0Tk1nTJaxsyT/8d37P/KbDJ6nz29o7zPQwgEkPbWuT2dD6ylcw+ZwapT8J8JsDhKXIYAWOMb7QOQc0yiHrAEX+BFtOAHhaq7O3zeyUHaAb5wqAas+qIS319clCwGujItK0XxyCUbtGLCliJiObQM4flIrLEUjyq0QflhUeNAbFPI3T2RJEc13N3vqZCaey2iHS4NOSbDgka5T6g3lHG8JV/9MES0WuqONX1dzkqeSjjvggOdTSwYsnUtnnVYupGn5Bq6qY1g9EeKHaUfdi8pw5lctcbYUxnCldr/eSqcKsd9j7UF+fkjgcp5tv4bB1CWZD7w2XKPXWTFf3/1WPMYGW4A0EQPCWPq/plg+6V7elDEeLrrWG2xrGY3BT5vQ4Ax8UuLNaO1wDFpnc7cyOBs5KNWjeTx6/S2LIMDJu72qkTbFhHWDFai+byMe1QI7i22tarGC7xzWkc79JM2i4DQrtklISaItkQhZIqjrkadfqZVQhGllsGoTwg8X27Bujcag1Hv1kicQfGjfAHvgNrg8apalpXLSntJ2AFlwNN6MVGxclqbrChF7+MdJ3wKvrlguD8Y7FJ+9MPpYdkY8Ha8Q9QnUZjvJmIDO8OAYIyVxQFdn2i6ru8BlWnCfp1p5NhyD8qg7/KOqMH4OVOx+CK44mmz/GNphfzSORNBIo3kgxXig6QC2DkvQSk35TmEGH88b2j92D1PZ6Q9tende7kganJ2aE+EWkxkb3eOs1ZMVIiXfh6MM5QnUafeSVAdI6X1hz2vxIgKTJ+6hNqEi2qGyoPmYBzvjLzUDVoqa+YJwLU5H+ovAN5W+AuiWFxI40MTe0ncO0muFhchLZ/+DSQ6y3pqhS+L+cKSHzOZ/psYe5gB/cik/+YdMaBzC+oQNrvxp6tbmspbTTrxC1NzgE72+x54ZV3mD2dFi1x/HsRDqK0Igk6d4bF8DbIb15WtnHiKUzUMEmpj00Jz7yZ5cuBss5T9onNy2iExmeQsMCdOUpQDcYLxmw4JpWSI/9Q4fqQmFDOV6rM73C821CgWNSFhw6k67PuNcfmEf7fbfdvaVjWrqN/oMd/TbdC+8QKoyiH7yDz+MAF8eVn0jMZaaTjNXcZI2LLRxhTw0EBPyOYb76cLQE5EfeRbHmOtPnot4HiJw2dk6eyuzFN8pay5BOeRdM5lC8n73ef/UijSykmXQSTWCckUc5y0iTB0rvOQ9JFbUQIc0x0LxpxRCYgqUlXdV5MHsoIpkPeZOm68OpfrUsvrPl1LiBdJdBq6b/622b3jKZuw936Hrz4bP+ulARhlRNV6pRva6NCsSF75anUeaqUU3toizvorRj5WiBlsfvoxaHYUJlrav8nOokkMFjyma5Rc3icps9vuh+vtG9Rdlaqst2tv4Eyqisk8qSE2I2AkPsfxQNrA3yEIj3AXcVPGelnUSGDgNy4YkTzqbG3KNR/oBp21ZrPQFd52fcy0/S2PPuW0KPzQJuoWalY0E0lTsRZwxk6zTLtrlMLh/TGTj+hAF+VRt7oo62aTSL5/OMWnymDsbuZYzo4+qzOyytTe7KL+flWAQd1NkH75LEppLIUaWnyKNUK1N4Und1z7THAL04ApsmXIIpd5HEc0LjEqaRKNxSmjeRGOfrwHGB/av5L6GzqM5/IOAaosykaxFpwTwoVDpuAzYcjeZ2PCLfdp2BIikgv/7f+pdqDhR/i9Lm35VLxjr+r8LHDQfWP8wsPxa7VZmt1Uiw9DnAiJytKAMoFkpTFYcNOdIxvcgDsz/vuu2xTglwNIncy90dwTYEZHUE+OhmP97APQ+aKIfWiM30BoI7389Xo9EyyWzL4Vs7477+Q1y78MmeoXEJ4BcAggiol578wey1IXPQTzvwFzqHo8NbO8JR3TQquyrxSfkZPIn5zApxtBaRSHDeyhmcMToNSVa1OW37Ycy2MleZ5AzRYs2qGk8EyeI11x/TaL6WqcmqxxyS7TPyLAkJUzLljre8shnmbNV6b1J7ii56K/UwoBqJxuT60FSGp/zq3qbeu3jjFNtTkuTxaScdk1pSM1hyjesu7TloV8/cEuou6/6KlWchxBJNUQdTq6Q8lyN6pckXk5qXJJazXq4nQpMW8u9YdPjDxp8kEPE0sZxdHxVK1PAZb3bX65EqXo/trcgCjcI9rWdrQSiL3rfUJrwy3LdVYdxjsuScdA4Q6YJcG7t8T000H+CJchfPr9JUfrd/kuDlgsqM3evyjX/RXYLKuYUQcs5NdFFdy5wXdgh0Qaj2P5usCEHgtuhcyf9btqiDVevrzNRsygSRhC1OGbzGi3XUASiGec9EaFWV45OJE9/ROU+6848OdcEuHUN1xmzFWDFCeK3qwe/GabMGg1Cv5heV1WngkovHWpF431D6b/9exXKXC3SVaKoA3uzzteKZrw7y3ha8d6EnM/qWvKiBkPkBuwMhML4y3KfqX9N35DYAt73+j4c4rKf5cEC/65D2f2MgVi4zz6mviUFxX2qwf6y11e+vn3Ofi94ebmuHWXa5tSmlKNzRcGWULt/OrAZyZJlNBAVws8cT7hZEsqBdZppu5ZqGEdiUBZq3dm2zuFIRvI91zfQ4ffeaLRNV7ERPsz4PrAHlvyT0hJgdisusWsPgq8dX4SJgQHwHkQFFxo6H/q//AkErUZHFZMs27x1RRbnJWZ2u5u5xxlZbfLZfOaV1lxj2yn/qgASxFXFZOpaf5A1NkSgfB1BmjDicUJb2/KsnECIryj/Fe8ZKGfCCwREMez7xQwkXg6tkJ8A+qoKGTZcgs4gAVtPztcavpCSZsFhhrn4UcSrjttzJi0zhoVcxWKKmkjMd5/4LJQmUwmIRqQCA5ShlgogBh/yDw3R5VnL1prTbh5d7GHy+k+pin0Apu4DWtWRXIV9oMlv6gPdD20ti1zb6K5FT0mlaH5jxPnbQDo6DdUKcWW3yzoMH5hocidH6uFBKGpGTOj4DDFzHQWAcVa+Rwn191Vv2Ogamb94bgBkvi///SkqM8MJVr4xLYbje8PjX2+WoXBpjbAco3V6flykcuHPdZA530bUOlELwYZ9Liz9rxorwE2Wd8Q+vxqbOLQJ8TA5WgnwmBjyNTqqXAfRQYlXMUX4Qu3dv/RH6CVS2yunp/Xj+ICDf+UlnYCBvwUWyXZHBLhsjGBIoYw+Mhpvy0SLE51KIpZYnMDfFDcF/gjfuWINl/zNwaGAaxl6RgJIi6Fhi7LQ9qgM+zHNl3zCATutNY4wF09yjnEtyeajFRXMXASDphhm0crwY2QgMUSplRhn0cD1x+Azm16OEBbX5tBibPaCy820FDXAoEez2zC+vPwRU9JQXx7kTGmM9cEJvQ4S7nzTQaRDaJ7IloB01otMnFLmGSCJUfasL5bQY0/XZCBwwoD4NDCwBRaI2umWZ7DX1KHjVRL9puCgSRofD+mI9DUS55GNfDtFQYPbmctJwKzfm9VQlxsNNZzkzj0qY9JJHg7UjwmPIa1hVtud5zbaPd/x5B0BmSkgvw/li8UMNtgX/sULYPHdAxaAdVD70SZCm8uDOFLAkOGubDg5a4WeMJth2/IxWZesicS6a35Xw3kAG3mqtZqynWCvTDv52WvWq8ONb723GAJaTplLOzh+K2RkPfMVInqDbiRX+fgZPqFPPlCncR0XaN8kLf25SNAUsXPXyXVH9SBpQl+saudUI+U560JUhZhZ9Han6pgHjFU55NcfX/QBMG8L//Yp/uYXILR/drz9QN+J5LgmwybCbc6MensgqLgF8v/yktg8iadNATuXzmhrVXkrjkCogBTnXZ/k8a+atbBVV2goJ6xZzTu28u+CRDPRBftkAx3Qr0gITqqoI9F+fVMUP5l7OVyvhvA4ZGKzYZDsKuH4V+pUSVZOtsdmpF4Lo1CGVUleejFghW5APqFalQz1rY+BVlMsycA+fyXKrpjNiHn8vV8IDejHHSPVI3t3D5koCNNYlehQXCYHLhoy5r9/N+e6aRJqRsh1A3KeZoBK0XPVRWTdFBTo+lVADi7G2L5+zzD6OufOTe3C5oMbwzBQQR7TAjEcdkQDw+TxoRdklcVqNZr0hdGR24IfK/ZXNte2hsSGkczMqcQ7yHskha3LQXjdPB8DfkFSfjSY41Sh1VNY8b4WrO5VYF0iEaLdcW32Q/7+phGTDYb1Rt7Hla9Gf9hwyTL792w2JDUt4N2T4ydrEjkhz3o9H3+s+1B+3Dj2zob2PiF7r8fzD+mwqNHXlYNTJT7EtMuJO47viCUUUcr6QqrGyr23bdqzR5Kt8tL1yrSPeqUXcGDyVCWbvxmdNkOipqzGXr7BStN430qOBQgvNoFUnveGphXXwIIDJJ8u8OxdKr66UPYO9jWfx2NfBd1LR8BxwgizFl+xmPyOov7KSuGLQgeLKSq3shSWKCRzFnCyrbcEVpLLUUSkp1A/Ay9qGXvExvDA8DzBZ8ioinBb4O+MrKYktXm/pp4TeuAHLdWPU3//z54XAyRAwYmD3XZDWJkracvrbmMzxvG8cQXwMBnl6CS2/PAPlMQ7upFHw7meLRhv7C0pRV0UQRLfQPf39vq6GFvCLYx04i/m+bG5m5CiueHF5XmG0dgb9KmxzzwzagH393DUs7a3b/CB3MR5ga7PPAFg39/4tG/BoLzJAOeQU9y0m0rVzNOaAPOu+YCZcnBpy+itEbg+FAZ069ExJfwnwEKTD38vbMPOsGeHZVsxp2noBcPloYfOW9IhoIpZZ8pQhHKpt1o2bZyXZsiFtZYtU1NWi/QXLw0NiVcoD8epU0QL6O1EsDmTI18b89z6kC9CQ6N8F8WIYCISbZo5edcUakzZ6QdGHfx37ioaj2kNdUcInr1TzUp4wgTQFqpJjhDR08rqOoWpRJycWB6M7hfDW6eyUBnZ7AExqo9tFIfwK+w3PYtDiGP2aF3oJXB/XqGmwkUz7pQiCajhOfy60c/EvAAUZH0/v1ABQJJgbDneTUD7LwB7AC78djAxuxTR75bQgO2lSMdBLjZCn11zR2hDv01Z2N14bVlEyNoAAFnHnNrUO18m61lg/hGJlX8k9ni5qoZgkkjV5cp06wGAJLEbqYtOlM3oCUBNpTQkXKMEbakVfqnXSeDfqpJgDgOj061OtqjqOyxokAqKzM6qCfVj/4l4aqXfeoTQgiGsLUNZpGNpMlTEwmwZ15yFA0+Gv/EFQPR48H46VPmLbm3pG0riONAg/bSJkK1OSjNgiOC9UtBkdtXK/mzYSD0oikIBDptgNdXKxTLVrYh4w/dMT1hDhEsInmR/v4+pIrHiJbGNRCektgWLUoYJS3rCjGRH5ZEbztLt7TiAUuXAYq1uO5gKiZRop6FVlck/L9PTOt7JJQzVEv6I00/qb64qb93/NiYE+sXnWtq5joKoqgmJlCK2l1OlHMgF5sVafylMhp3jEYKvgu/ETWJwf3OlvkfWEoLzRZLwTveMLn6I7OOJthjAV5/gc5IRd4IoZf4R0uZwcDrKyzY2Jg8zTO2jbKQDMHu1jmwJ0MBPv4CcH7VRKW0zgB3POa+q6Dz1/k67o7iz1ds40k7l2wP0pUEmVQPgRUgykxeKJ4B6wWeOo1H7uuUWUarZ2zABnAVC7NTyX/v5ptb98BMtyJtXpxxpyL4LOyjp8eZvPS6eMNVERNjkNazNVCiMRdXjFjvI1bDJ4kBNV4X4g1zMBzrl5sGGXViEMLR49SuLCGpGn9P35je0kpwQ2FzFdQVdVV6atfFC8IX9KjQoxIr2ansKlrZcbyDnGpilE+hjEGFP7aD55G0IDyW8DGQPP2SbZna0Za82Am0lS0avpR+ScyN+Rk71jiPrAZVxSV7BxpJEwg9FyURGz7wRVnp8VGjQGCB6H1zPB5b0cDmApakodrEK3cBvVmVGKqgm60gHpk9FKkxhtw3cpwEXYngeUAKfbyeLjjhD2kShArfHvyWlzJmbW3Bmt/fs2+I0hcA1td1BZkaaRt7cdKNcQWKZtOthDhfoTRQdv6oXXMWvuDz/ICK+ln3X3QTTQHPO8Zp2z8a9oXpLtXNW1vvnN4+R6GzSydymERB3mPzwfxSccIPYjo4NBdrW4ym+q974oNKIKmqkviffRV0GcJB+1sR+GTS08FXptZWYUNevVZLrEH4W/yoDSWN6JDt6Y6W6Z0PrqLbwmYp/dl8x0davJjwZGQB1GNp90sW+5M6Sxgup47643sc0LU1IZqF9WMfuMG+gq2yrGHX/fnKEii1x1Mr8/dxm+G1/R7+iu35U/HqgdmBw2nkKJkAlUbe/lplOXfFgM418O/tv5AhlaOkUvvCGUBNiTEVEAW+0i4DkIZWSKWCL+sMXY6Xu3u7RIBmMPGP92bpFybuetvISz9zafRYEZqgyR8hqk4Q4WLWartIfuCdSY9YCePl/qLNWzUI0XDrhjg4rAUoagRh4+sC3UwXuNyESXSTVM17ma0rfsRLiZjIFGaAab/0GBYqI8cpONjjbg/Ef8KPeyeYo2oUQXvYe6Gjw8yCj/xxVnsH2Qz8qpz10JD0G8148/o2eNi7pHlzgIRbNsnibChUJufUWcLKuyRw6ZCLg2Ny3SH5IazkoOqVvH5gn9RBVDduY0W7AMR8/EGYT+YT3BtmUQQKk2WVLzCo5KNe56Gx+fWJ5pCsm3+YmDqJpYmqOLWlC4bj8YTmQ7huy6u0y273d7BcMPgC2iBRD4uQyo/pwDPfl8FjQimdt25XhJs0nvLj5ay1PsdovS644WqFuDjNmcCp+sRjbdMgnIPku51KGjMeCiA1CruKZnzHVjDtWDMIgtdvKJ8OY6Xv7Ry0NMJgzBgsbb0tAjIRDm8AXeMpvTctd02k/dxqpTqsS+mp5l9EWu49A5G2DhCo5yqEwMMY7YSpaAriA/U/dmmbS11vimWYJk8teO4S1/F/2aRcFiS0XlqyesX8IlYXoAPjgw+U86GIxgOgd3eVkAwgP0ayuaO+MvL6fSzk3haNw5QdoJlBMIzt8alBWr6jqedFf8QfmcjdAh9pEcXwv2BT/UR8pXPlkbZPJS4bVmZ4lFp+8kztJadiPvpiyn8rgDuX+EMF2E/T+rqwinXRoGHvQsNQYX0AJDJc1kHTdEOIr1rewiQNEPGqJFpxx65sjSkklpmxzyg2GiSjj6p0SYvhrMl2YaM0sZhY9z435eE9JayRoI4SwtrphYri+MZ9F1LO5A88NB1RoFxZELW/7Fc7qSyT+9ucvQH6MhFfVssXG93PmALWa6vh6ZgHmtgHom/74dWwTjH3Sj1ty66VKSl4iJaJW2K/sXAgvKApuSGxRg6FnSepm0qFoY7ylHbvLnhRgspDfVn3NO2DryUufTVe47tf8yv6uDT9u8r0dpddb5cu4L4pcDEmMxMOYcLyW/mHXS4M4OxaykaXFfESPFIqwBZDUdkXW8OhBWyEUOeVbgobnz+4naMhwBgojPMn8LvbXnwkNNxZoYCW4klXeTypwOAXFDgdWDdCf+pXhJlwIG7qAAIT2NAQWs7UnIMCJG7qWT7k0USWmQ8eizZaSb2Rj01WDkZkMnmimBY3KbAEv/5SP5Aokr1Nd1s3TMCIxI+eh1tPQKE4TZRlhuAo2uM0aOR7S7kJRR8TyN7XjpiQdRZabLT+/QfFNtcA/TQjbgV2v7ZT8Sw08QhPoArJf4drDUxkN/v5t6iwJ/Fl7R2IrrmYc6L7YgL1KBDomVUqme4mWE5SR/rbUHkd4Zcs56gkQrlDO1IuZoSkQhVyLBE8bs6nds0L9Qd3gbNX8sVD7I4SkoqFfDl2FGx8PqOa06VusLBOeNcneShocw51ZFG57omhuGRnB0Pr4UaqnXGY8K1JGN4NnSfNbYKOM/9FdzXqGF1zSrZwV1v5s03ndW7B09DlmZ6UjRf7Zr85KkGN2Q/rPDxsbyz3fKibZVbJGVIdFZgTtSmgtZ55NVZw6I9Ad39ENHXFX/m/u5YhpMjJN7mOlcs+Hfn6ndqWxATDs8Uuo/WQFsRNa//B9PSQVnppCeFGsfjaXmGF1RzjsNkwEN058t1hj2n2VG9GdD09TXtnSFTogX+JlwLOYF7RtXO9U2hc0jtJZPj9xPlfzPk0/KFefrcPOLdnNvMW907fuc+hzPKCA8lUvmeOJvdJX1kMskqONwMHOmniCABjMQTvlukE1QE2knLtbrrMpYJ9xgIAXn+2kuUnyEnj5oSlgiF9tjglEC8xOym6ao4qOynzBooaYCgPebfmGIJLQhsDPjmuw/9spxbHUmSsT6vT6zvLUpE8YkkrMKYw7N1+xEYlfWFVuuVwbQE2yTODAr+7FagndwTd9vRiLClsTvuT8l/ICKNC9zp36W24piQDTGp6B/UU0u0VQmb8s4/CZz1QCir6usWPz8GZpmvTsraz76stL552g6siMKwmDO03SNBxPI8I+qRW/TQJS9Mv1FolCk2WqS2czlYrcqHY9w/vvokeV/DG5GmBvCKQHyfZhPePPXHApZ2WH0ocPeyA97Y2RakVMBCGJTRKFKRKlwNh8HmwPi0isWTsNtGky+htzoN5X97kQtvhHiYidpdTQosGUcYcnhx1fpe40/F0Vcjg4lCxp7/EDSHQRs+Xaan9gJErgqW2yD73begd0ZAQiR5AblEhAvv1KRGD8OXavGVvZERTsagift9ItCq0j8dAJeGWaZTXONQdnY1zUq8Ax3rZiuKG//ls+QuE/QKv+WuVdDi5w1ESyiAeo/xjlNrSZ9IlDmf7gnCfZa4UkDYdIwOMcqCQUFBQRSSotEiiXxt4Q60GAf47exbPvOJQ9ByxywbWvduz5KMB9fz7UrdSsm7VN7SdBSDEJlevHhKhRyIXYtzGX1JwDH8tBI3tZlnbC5vvGCtyyVaGFuT3om5ggE9UG+eXyqJzvkSU/ryi58OH1hG6qfCJcPASyCU2O3Kma1+7RMev3K3loA3sa9Wg2KtZcMBEcWHOi5VW1ZOKURwHLtm2z0BNqhw1ksEdENKEnkxK/nlkOkevw2f7WcjiWJJWG89sXb5nhdyj+QFRBMDNFRL8TUtqxkyKLpPbCpHPlzUetIMIGC/KwpQhBj6FLpI2d0tbz75OhtFaF14ADgr/rMxibCucVb8sQyMN4Jom2DiDZ85kFN5sCcP0jk6I5X4A+PFcF1aTX9Ja6A7bI939BiNvNY+ewkPzlIWK7fB9tfeSW7aOIWo0GWxG+fqMa7l6T1Bq95fAg9DD0eaP0P4FoRn469I9KDCWai6ckd5TiO2wyDOfFrLXfa6ja8DqLyrkD/Pi8Z4Vvhvp2nLZSzfkjD2tygxPsFCn7dvKY4FFMKK6N+3F6uEpoUegEzCqGUPZ/itoIte9lXszfHl46NHo3Ii6asxcah8y08Wvpq5B68QO6N30kU9NPe//a5sSp/YpPKgS/ONTM2wcuMAVuEEAdnz2lfB5wbT+cCyB4ClnMOhHx5TjXEIiG51yt7oHCRn2Er3JUgp90y7hqa8HaYeOjnzhwwhsMNZ6VW/4M4hPTJvXMmOcN1rlMCuqRfc0iac/AjZM+FHAq0viTdDMqsHxydsmU8WBjgUNtFurcVyAkEoEwSK14d1QRGzyckN/nOiFXoGDObb+6jDGuUXlNfgAqPFnrOFt1tXALCFBHDEtSQVlH2kGv5c3AYbUCkuGPY8q3RXnvZ4O4lQtKV0TO8Y19OqPP/4p6O88Gm9ZAwWNOpn44j+uQsNqQoKlHKrCEyDK0cSszMiknX7knn2UQ0v3GOFteUhPwVr0zYjLSB7hvAz5K7gQ7SdjavtCas4H5fNVU+WnZ5HN4AuHgYL5eB4yDAOigBl2GL9ABW+Z8P/1PJkLgyyMM6ZNWet0ASz7j3CWmYZwTFopvfOqabEFIBkcTAPsgX1ikro1YjwZQnJb5N1pkcStILYmbu5pGGWRYTymiiuBvhp4pFz03ADB4capMRfx0YEV1TxZ0XwoeUHk/3GE4Eilyx68amE65Mssw4ba8zO2Sfiw9K3BnJ3W3+Topl/pPyBfk4EbXj0uAC5gm3QrX5gq2RCJs+n97IeaQ2nLRO2r2uWjdPN0xkZVIdcddqhGkMZ6yZjhoA4ZnW9cFZOfwfEjgmleJGny5nJxrAyYEXBLScGsmkZa8QtmjgKeVRBpqRBtJxDYGifd0sdEBHqGXQJt6rgwx+mBjlwWaJxxhmxVUmAZ1DMeZ4jovNOuRx1ac7GGBsWWuRWEjiHaLYtYkzUfczSR9PzSzyRpGyINNxIKrILdTm8/w3/I0fes0SRHOmFdJygo+jTS+9EoUopfeIp8qh7oX7hKVvNh8cTRhJSfmyIEpvj+gVKGMkrcJfaMJ0CuFRgjjM+l8hD1QK7GNNxtnqTC/dLEZ5oco1MTRkDytVrtHN9Y3508n/el+6gX1VHWKkpiP9BnYMKxU8lhcF2N2JMIGFSoTcSYe/TkTay/cP9x7xPwNxGPE5s0VYavboLMw77milc+4vx6sUpx9tAjxa49t5prXZSepcwkaSiv41n+7wj/oFouU9jEFiN17g8Yg8nnP+vngLZs8f2zlT/aPKd9EeyFcKi+NhSHzEQEp1n7IcXnEUctQDz20MoNCB3rIZ9M3BQJrRmzhqOkKzOMebHFF6NRHpU4OmtYasZ+Tq7seVQ9Emv51AfIZQvXQz8RA4vuohf+ZfoPJxGHgAf5AAjskCLblyiNsXhwyXhROsyCOXyBm0MliV8qedpPRDBXp3kGMqWzGnFaGB55pyhhX2ZgGr/kvTuO28Zxji2oGzbinLveCNzII1op4kfyUb8Drq7tyOog7vQdYnAjXi2tXfVI3MqfjgOME+Hy5Fg7W4197hVJ0OWigz2JbFxO26N7bURgVSeyik9fxlWUNBTC1ugam+9Cf6/ZJ7RwL9KrYOLHuVguNj3ioSaiXJjEqGFqKCMUR+f4HOFo2daTNgV2ELe34Ou+vcjufw5/Lch6Ea6ssXWyFppoi+sZr9PSnnzymzeHwvhRqLpKPptpHA26mcXQK+mRxAJq/LrhfI5cFOJ/nOU03/+XfxdKDYDAKFfXcYhumDV9+NNc30815g5qk3/R2SP9hC/GZ6tiCZlTTg4qo/3TJK0y0FVqT8vaZvXOWaUiDMNYOAlfWYUMYasZE+tNXEtCcF2Z/3fZnwDiiBMIwmckWZkBG5vf21E7xKhEzi2jSvqFTNldI80xJk+51DkRo7UMm/gOqQLsYhQbOwEYWhnEnQ79ZgCdT/4fblcoQZYaROjDYTApmb5IdBlt2Os+nGW9ODsV999kf5xAZblEBVGZzUOfzah++IgwwH5dg6I/c3n/UmXovqkFTnVRylVPdspXc2J/viyL/DIfxHQvnyl8ZLP5XGyt5RD1zPBltJxtgAi8IRDdyEyaxG/9uyQNETInvK7oB6vuciArvlFtn8s7MbI9dbTny0txLIC1IoVFZQRwcFMCM7lAR92wOV7L1DhUwJdtlSjG6Jltdj2scz3+tcZ0xfmiLwhExXcxhGSjmrH0MQYQaUaBIjgIfZU+QQdL9KWKxeocYdTy8g90Ymb3A/vDteEZg9n3Jy162m/dHAysNBgQokfForAGVMK5anZPy7X+C8KtM4kkfhUAkyDibzhQkbVyska9CsZkugZobjfy938QMcEbHdsiYt4h3Jwbaf86Minb95dEWOokGNyp2nWyCmEiE6D11a+vTB73jfzme2urawXOL6ObMpsBettHV8AUdJHZqLl+JQJl0f0CFvMzcAfo+VVqfmop7a5JBfVopj81AeEsZfy8nSN31Wk0GYp+yz3NPJAzrJgOUJkKtcfIPA8PEV41bH9lHJg/qZVWSDSfhG/VjAs9KacOVn1ue28B9OTf/KVeOk7E86jCmlQkTzkP2bFXkOJidQK2xr1nYYUQrhp+mk3FGP0HQ+g+H02suqjpFTHz3Nh+5cYd01eWtw3pBeHYtoDlTCe7+A0YKr8mKOWYOVzLYPXMloQ/arUuGA2bgua66Hx4UBNcsMNG7qX9AFNMq/9r98+PM4ARJ4EvzNGbhJcNIfONS1tavmmU2YFdkLEB11oaOgg+WW+y9ilbsGMItn+QGOAE1/szXjbGslEvOyUnrh70obRZHxaHC21Ipdmm75t3ikbr4JhXffOFKwMWg6p7ZmFN1yUbg7x7Iyhg/ryOVtTB0aA1kBj0KpJwPnBEaXnRLWOR8DZbEWu0PlGUckpQLicADgQtvGaHY7NsyuIZz3d1At54IkIGWNIxJAA/X5lGG3iisVsHk1kSqQvlu8/8xnUl882I08r/UUHO/VY6I5Erjiuauzp9/z09XlMlvm/PxY/LiPTYudDEj8xE3JuFvp5Ufm9pzBmdnwHvqUFIWUixpyh2sQP1wO2vAAEnpwyaRATSvN+0Vp9Tv6vD9181J+jK2/ovT5F9+m4HOz1q3SL1iKk4Sy040XwresnxOwECkE8pORIppl42K7MHmjAfdEroqFZHZVgMOkgF0vZvnP+qVAmXb1FJ9mJYUPSSsHQoTPR+u7oyuGESo9SCwnrwLFQJ4/w+DxDF+H2Iu+tjmQSKciWD126R7b37dSVjHQIWXCEtkQ/3Dbu0y6L/mQaXdjRgQh71H3MOnmRbZ7vobO7H6KvdCtoPhJq4TPYiVd3vuyNBSWvHP+39BmhcRIh3vsKffUtNoRrsgsUfoAjUjq/Puztpfae+FF0XDTcUm4woxEX2Ae4STQpnrLdDjfan94yD36R9cJuPXoHqn7ZvvOCBQY1vBtSbXBkG1gUgCFNM5ZxeiGosD+IxuGZKGI3QUjlQ+nHRE7T4Q0SEUy+PUmetB6wG5t8zAMldtVLXP1JG4XJsvhvpyXSoYL2rTaIce61I+vXxNNUGBUV1s4xqr17l3WWgPpNe6r8BpYC+u1S3BHW8BDWQJygzuH15wBiRSRw3VUzFX3Xq25wy4OL8pH772njAokChiJNVLJ98Ofuo8g44t07YoN8SOUpxAGRVlMfeHsndPYC/BXhC4biUUuMLX9SWhIHwQNaK9tERBKf5XUxoiYFElD7zmVzgS/RB32wJyVFm3UOMMyDs77lm+SHXZWrSEWKhSlda5myMKNYJ4Xov+/lPVYW9ZURS+3w9+pd1pFBlZr9t4JZ/COp/pKLaxIhSfXfHQDpBAMaSxq1lxRTyS5kEAJiqROFEy2oYwQytNb7qv7+MWRtb7Ut6/uaZImkO5melX4PJKMxzSlCPJknBy9ovw/RyWKH3IhX3rkJLHjRMBF3xQ07mW0diFo0xcsvO5jQSKKMjyknmvDm3bOdlQiCH2O2TJdh507jiWCl4+RrkFQG74pjqXxQ1/CdvyXoNdQNH/vsvg85T29++9Hmp3bqEw7ualklgUvCom0RgU04AA/Qh4EjizSvV9G2SEkOTDZ8oT0dPAtl+xnyJ0xEuN+28Su+Gyt0Ese381O7y9WrzQw3W504X9GILwoLZuq6iayLRw4+UyYeCqWMnhhXzPkgDSC71MPD5FE7/Ba7kHfQOFvwD3UgvIQNQ/XxYWbr2l7Xv3pAzBLAisK9bbOk1QRgOmOk58FB64u0KLzqBPtIgkSKezh/J4GI0gxq2XC5u7hXAu5kJ5aGbLiAfv3evcYnJu5vmhPiwWrRw2q5yvHaBqFY/D5kyOrfW9BbhW8519qN1XmpLVHI4DihmY15tPaHwxV1LZjWGm6nPXhbeTVKbLPQfVOeWq2v4/+Sf/Xyw/SAFGwt+juuezFuvAc2uQ+0Y3V6HGzd1Z+lAg0j3cSM9GLJB4RWt9lMp848Sw9G00pQPZyTpeDXeH9a3L5xx9r2+VrB8D9ZEDlb70mBr+IuHgrcnAJRVmtnvKnzSnunVZQREAvGdgy6Zw70LmNftxQb3xkzC5QQE0Xqy0yaYtSHWanJALqjYJAD8/SI5y49aIlmBjtbcgySyLUAGVP8JgXDc/N6XyW7DYu9vKoSlK2Lt9qbUdtd58h+OXRKs1OzufO/ZxqQYX5ejpqvOwaW3bbm0551X/oCQbt7CUoQ/2fqXw3F8gfV+1269IBvur+bhBncQ9RnPrCzFZH/1wIBWiewSl1dWX+3P/afzaAfh8LRFUDnhAJCbArRktRvqBQdUE3/zBYMoni8DZ3G/vB5BQtVqmc2c7cE/ATvgEr+ZSqkj9ha29scwzi+L1QQ5pGMG9Yyx3lEzK8E1vU+VTfxH2tH/IN79CNgXgU1909T5VAiI1d2/rF2zyAAGvL1yEmawiZNZVRBsI4Gprh5lkEg9goerYSVZT6NdP4IAO4hjtY3PZs09YkUM51m9y9zoFsUnnU3t/wDBxaWbAQGxpzBnTdj/Fros6zh+iCWq0irYSHGrbTlYeupJUFf2bdbfo3KoCvB9/edErLr/DA79TdZeB0vT4qV2sMWzgkHV91ngeQF9WfnX0jyT2JPMzg/CXBjsaRRmIwaR20v7JMMT5zRbfdAwHBhOYZUIRSgbxhfoFjjq6z2M1RaxwsY9/SQLRXTe8d5lNt17bzndup/gQr19g6GdxVLNtCTkuRtzZ+Jyyuxgo/OmOIsM0yNGFRWQJNgMPm1Q0DY9/WKh/9oRzQeDEZhQEfrfjClz0DrSHxYV8v6t4rVpYnZqiMLVfoUNib8lw/8Nug1EUuD1GpUvjYvXYSBp89D+DCFOxBpwA9i1yuf0/N+Dz8fTHb84bW6N6n56xaQmeyjWsjVKbOiXU7dQv4cfBnnAUlHuOwILtv0bABdL2IUB/ORH41lrXHty/JdVaYC+GWsF+Iw2TeBCxuS0HavC1nT+KCkn6zr6kO/Pu3UVG28McxYQEIgeBDWUwfvbH+jGx/T53RBE3iN62fJyYBGwnU0PzZjfMtsZ5CO1cot4gxOgq70WXGVwA41bLAe9Ya9Q4B0eg8PnSOQMD/daQbj8M1bp7cuf/wnLZ120zbemCYlyKFe+i6QX/PH1uCax8AABaaiZ7MsIKvphO6Y/8MSkxMneq8jL+rZ2B71soPwMlsUNRPHguDZ67P9X71rgvxya8vqDTraOeLFn3xwDLO6Q5hFOI/D6xMTO/n2c1Vz0TqN4MwBWhdHLIcy69jqc6RquEMUVYLU7/r9nQPFLxHQR4jCjFb7WG3EJnvYI8IBEvdsgKq32LTdIbGs0IT0RKud3j4J99B73cH7LrGAAAAbUgbAkmawmgIA8JaeM+g0+sUUxxRh4daaivysXD9vqrwzoD/5SE/IZ9DrHmRoojJ9NV/MWPIDiiJiNHDrIct/o848oTnt7cBEZ7PZzIDIdpGwdnP/kVdYac9IYcAhuJFdmcZiuuasurdzmrrilmctjaPXUyZI2RM3zEjKWBiCa6jZHp+EzP7rXBz2tyyrNJo5zAP6V2Sbg+FF6X8fBWXAQ8CluNGkfYSGfus7yQeOXyfKnoQEE3At9cUByxYr9r3hanPGtLdwAc0trUbGF/F5uSUK6oqW2B5wdBbvgBKG3YHTzE60K4qBid05HeKVpiXSv7lWmpE7hDhedGcXzGkSL2DyhDStrrYerOsBjsqsks+ByJ4apWuzSE1mCUy1Qu53nIlEVwdTZeiPGPC5wChGIr+HZh3P6Q+PIB1fOBhh5APT0/JBITsd6y7Y1wrUpxATprFXEs+zfbT3fw/bgEqTg5SF1b4CiGQGOtYUVsS3D+m5Jh70xwxIG4kYhf0LBuMvr8YyxSMqYiF6Tp0zL4yi2zSL2cji7GjIdpUDH4vXtGr3wuI1R5uk84hsxNrZdfoiq7Xnp3l6GvSDXMifkpFxIh+qDvp/4YXYkd4CJnDE7sG+s6KyX79loMs+/L2+jpdV7DSVCZWJU23IXQgv3qe0Ii/qGRHm6LrtI0YSqu6Ykq0BPWTfycZSCF7nlaUZfeX3TIqqbZRW/TpgnuNsSOf1Y5RSEmtYb1L/Ww9DPIqIX2MBs/4Ukw4re8BvsuO5kla+F4du8OTLKX4YIs8q12B+B7DbjgdG2Syy1tW4CQUJf9pbXGqsvo9F9T8rjk6snK+maqk8rBVp6UIIZ/kyxX7/CSJPgi818Byih9ucMdDkNmytbo4HJ2J2iWTqbEvpHFFW4DihRq+kAAAbVwZXXfMBMnzUQzUDDGIyMusVkTw4kaD+brn2dpEjdQyWnIZnA8ACnLhEWy2XPHdyX5vUnhOEypy9jMveOqyi5MKYk/J7Ekb2njWPKWc1zIICN3cocEDgyCIdiyq5tQSE58SooJ+LAatkhAI//okPDC4bICY7D+F0svdMBN75cOzEecnCDFpZUATshtX0WCCGIFAnuNAu6m+8Lng2nDyPkJZJ1pNmC6o4ucsD4dfH8zPyP1XMqAJby65D92Q/Lyjf8/G1xqrQKcow2qbAGb3UtXRKJIwlF6i7F1w1YQqKIfhAyi/RaAOw6ly21A84vLR8Ft5wVUJ6XHmFfo+gPga7XkXyebGPcWBB2zWWWhbAHhhCor87U5WluTDYPanGFaconrqgByzk5NNkViWNn2RakhYGmwjAmKFYo82wGeYrDqZJO1cmCImn2hPpVxYJVN1J9Nk4cAYpQbvHPBYsdErXK6utbsBel8WQkAPLGrpN9W4P04YFS94UNPeAXK7bzoXBQT+sc8m+JLVFA/8m6drmBdB/JPpxljguXNugJM2sXY5rLyYllLxf6SJhQyOGCP0BpCzp8vrTT5wJZ4KGnIHpLRFfeGZbyJ0KRrM0bTehBTvoTfEcdmhPmwPR0prwTvUheIdzqGyBKv8dGpjoc+1w9Rfrk8g2/+WrePXBD1XRjawjDAKDTE17zckVAs26rfBfEAHRTuiQXQ9vRggkjjotA8YURBIpjmSGrr4Uli5vJGypaFPI2nMJeKcTumthUYVngBb55QpZwBnaBu8rktzUsTY39qMva75/eSSfnvXo9zZd2HXNmYN7xeM49Jhk7GH1kzW7Nbs1uzW7Nbs1ucckl/io66FWGsg2HagYEFgzTInVq1Hmn2UFRGIA1XLOhdiDGwiiBlZKwnMQ/+Ih5xpVPgccjxTqKm0qro5bUvu+IBJkGwWI7mPZ7tJJ8OixfraXmcL2AqwAESx5cgKvGvGe3U0Q7FSPatfDW5j5VKDhvyYWrNzEhuNZUEzf/NUDLe42mPy/scx27WW53YthKTjvdpq/xArGdkTlxXU05MTUKMZXIc1IbkWH8I214BRGYwtYnYCKXeBWWnTQ6F6wtNTWnt/gnBAM8564QPXmMdRwWxUIyMOvkRL/EbIohhlusMjphxgBQTt1i2h/XTxSvS9kUi1nfcB3r1IMNmNZ2Z59wNuwOnhVgWN31tMQM0UkybtusVkYHy6HqZ0UcAPpBwAdg4r20KqtvmfGq3R5mp2Frf05EzzPf1U3sWenQAqyH9yGigRYWqF3MleAA2/3L2XFwtr+XmqwYewK/+taiGlA7ol/gTmxJBZmSFE3eKatFHSIDMC81zNVB/B2NXAwluTr6COTE9GcUY3eZjszLxnjf06APPcwdEaTArogrwoPOe5kJZHExABNuzfw+/MiFPVFVASas3W1VQJGYCYOUdOBemawk5nSHHvkLAfbE71pqtbCKLmlXhx1FrY1n9KgdOYoPAuk2b0qujNT5j8X5/eh3qN69sSwDUQ5/p016awK9xIoNegCbkC74q0MPc+k6ef8rAHGDyYgXQAn4cMul22PGoJN8CuAiuSiOjOYcJ5fTGfFkmTZAsf+n4CZwFForM2f1RgKxNkBpLXQrB00YCc/xiK5Ghp31hDKD7EzVnKkVI7CNGQHcsLzUd+T7z/lsMQhA+q4qnosBcwzBpFV5JD6XeGqPua+XYv3oA0B7FZE4NOHPG72RCxzH2dcuzjn9dMDhuNccRFQcFtqXUXjFgDVSnu2/4WARLmkKP/eLXRZ1oVB0kX8Bw6NIhm6ux1ecbBGj+h/r6me+TnJDixIZfW/cyw0XGCAEc8n8B/PjMiUgZBPiBsCAo5CQuzG/I2EN8IG7ePo7VZEiVnGB1e8TLjI880qRgDYFiYYG7VMbKv3Ul8xpL46MytIrtpsIuWKnlWy2IoVPKwnWr90KNhGpEADSkNDQ/tiRhilnds6McCAAvl8edjbVk0QlDBgV1/swRGVbjClorNT0jQPgwone4yu3CSX6zpyAr5SNqvQuIxBGK41qYC2pq6cGgirT28TYo8tREbhhDA+ksdHKrW69SEVVvHvjUxB0UKftYQSTQTTt194kIxYy+wtdQGU7Y7t/68AyePOoA+9L6/TyyIcUlYA2UjsICi9KPXvMoODaeVjQJgn2iISNRjtpMklztOldJYezjxMLUREwWHvy+LCFSQOIGckA8rICIq9vNc5u4QPktwotwTagFDVTUW2rh2F8nG2uxZ2fR3U0+k77/Zi1HrkPue6lZMwnpa8K8tAE6YKIgS+ePcFnW+CaIdRwZybsNpcGqKG/WagS8ptVxdAgvBhwFamaw4mst1aqB2LZWBytUI6Q0WX9rocPlaOZgbk+IqLvRPeuBv6mVESAQXynU05vEEaaTalsCICPoRllSg9qc/1Smx6EclH580hCfG5JI5hsbgzX+OyTYj/ypOV2hmtY8zjGcXc8nbA3R2Ry4kb5Auswj1Vz45RCmuicDD2JDWMNcs8fsiFnIyKMKfTCS9dFyDHV5XY9A2nxJhBtwEIn0GoqxHDVH1Ra0oxtVrzGkLLoIz56dsZseHG2EZppjEZi6ivPzBloaZH1swAN5kbL7Wufg67VEPRkQe+WNnzYcr80K7r0ldm2nf540ZJ3uHMqSWutlMsU7cAAAGjg+nPvlB0mzJXIV/fhJAGHFS3KxbuyZSp+nLdkyo/dZ8O1/SFeGt5G+INNpEI0TtvHZ5TmmEh2zXlBPSfioytVko3VVu4Bc8dJQkcU7tzwKYO7riymbGfQEbldiyyW4ObW7wEQMBliDph+ACRH84KcLnZnVAkGdeHEvGmXRC0t0J0buOKW17BvcDx6qXuqQsiBnoB/uuJA8QDlSg+SsFISAFYLJ8eL3QU3P3vzqdQDZsAwkMChzGk5E9yRi5rqAA2US8vY/0frsBuSZJuCz/xLQjyxCnC+IWtKjTH+ShvTMEFBS8xjjeE/g5la4Fmxc4Yqk3IybeYyA4MRP5afEMYg76qX8tH2PVqe/D3MBcVpVVfzwtCJeObi0qLRX1XtrlsJKvBFav8KIMgrYVxHbThcDQzBwsJ0xHVwhL38NUw54yNM5AEvT+DF9Vo+c0HH4XYOTVNJKP2jZbsGxvD1SySWQhOQgyUphywY6Vy1MSWGnxb031o9ChqbVoh6BVRmuRmHSL7DL2820OV6GjZRETQNOR26yTLAySJPyVxBSy60jsuoIi4CbQZUkDwRyq9ROGklTFlsLQkRfyxIRYf8s//ObNGd5unn2XQGq+evQpbmQ6jSljM2TfKUu2q39bCp1Pk9irMfxueqITM3ccKnK20vZOb2xdNLd5YPZ2kWRhjis9Brys/c/0KCKcY9SQQH2oAhb2MS6SfRrvz61/vEb7ElNZxUVGQpNEblmP8ciqK0p/FJ869yXTJ+44kyUz4purtW5TH3W1E6yxDZUIKLdJ6+irM91rAIUEMKXK1rNBzzvdEt3DHj73XANBmahrTH60tnT5kDe9BqDxHQdPAzUDpeyoIEct1N/3oqhIC7isr9LT2u4rz+yxpo9ywHVnm6XQ4tk6hD7YwKaqN1MF11dvJ9DnCSE/wibL7hI9OPdyOdJhLM0YFU32UkLvRsduvLDLBDeiWYf2DGblMgmZGA3vKrS9tZRErR0NvEFy1fHIn9w/PJZvOsG1K9Xc83AesiWPQwemjBcLV4Gc9N2TkgSwFGz9fr8ioeMLyQK6AACAGsYWyUgpjsGf5ts9ZBt49J7CPLmmTpgO4TZt+sTYGJx4VdkHkUyjpsIdEhpdoBzOsCM+zRV8tsLHf3U3tb9FRTV/gX0JRfQe50IA1xfX2RIVfadMvpQ6tjSqX2tDyJBF8gVA58BVYSjA7U3S6uV4qttl3Vpsn7sO7LCODnUIx0a7HGMVIQSPtJ3I1cDkLfQOIfYLPHbGfk2pCyEqMxt+vGz/aZZD/UMo/y6p8xP7SrYGYcEpseHbh5ULy9WyyRnOli9/4t7NTAXR35g0SPc/FHZFlr30G0CwZZ/2oL2z/IAU5CxFd8XEkdbqnHTIUbGFINSuMMYQEGCyhhmfgWYeCpunuEBEDVHPvMFw3M61dw6KdJSTYs9xJ6i9LfbarawuBWLUQbOsBqGHLixxZW4Q53Q2QVt2rfMO04+crC7YlCkQODZMDGYvK6D48kYJsIQMboR7TESOND14raM/d4KjzgjBfSqd8zeYhLA+VNif0YzkSkDb2ZIzRsAborgO4NQUfNfPWKzVbmYAoseZehbEbBCuHScNGCeyc3A6+Gq9WjAUpdPn0mZepBgKoQqXIsblNw5YImSofH1R5xdQVIKzeEdYx5wpG2B8NCNBkKdL2mOMTClhHQzuFD09FMo1lf5lJ10x561676nuQPFbNqnLCNaps8UNxKaVM6AAclS8NYmBdwN7jGVgmHdojcjsCb3T9tdSTOpvKRetnwJdk1uMibFIRrxzqdAGmjQJlqNu2vD8UhBawAL5FpFvn8Fknumu0zjDrbxYBwYArgcCfHC5FzoeDl7+/IG3CtFHJatpgA+6kkANznb9kKQyNS1MkmnDvTz29+gNfdlaOOI69LgLjZvHHhV857WxQjtbvuwgIr54EDwS+cwKzmOTEtiEcOF0qnU8uRz0q48HXJQW9vUw2I/aSlTa30sagABAvXEi6W2BoLsEPXfr9chyg81HLH0DIniQTS2VStrxAqic/yUW1HC9XBAQz9SCzrYU2LCBuC6yxMIF8MDds9K2iulPb4XLd0OjA9O5YrrUDABB1J4FpZ6ZFD0AbCfz6pbUFjPN4zHh9vxMycCuiQvdrROQXqUenup+O2OZBdhx1ARv8RQ5ODblEG0RwhQ5RohWaJyXMZknHsZJ8jYXS/xy6+Uh2FVMTNaaz6ET7UZZp3AVqT1OqhpFspXRXSVjBafFSy+7mZBOMo7vf/ge9iEhkCvj55ey7vkUeNcDJad2CN1y2CAb/hC4wG4gKISh9hAJVVMcbca7hoVJczLX3Kk2I3ktKLs2eZ/7p5dS32ESCCzNu1Bw+Y4bn/sF7cEMSASc2BMgmZuDpo0iDNGIDpvmAdOtkZFMlXyNewMGvkLx2h+5lcnTtb6ROwyWpdw+9vaCQZBKCjCcLhps6v+1h6DmbnfdqTXI60CObey0G96NW9GdUhqm40P5/ZAlX7g6mGok0EWd0kANaKDaYTy6CqMCLZbn92aoIhtcdI6BIwqjQ6Okliq9rkHpJpN1BrB5kgbw/3m3UzA2sRmsJyqMDuLNgy2mGf+CHWOF/85Jn4p/EtFAi6594NLZBlZixUB5YqdkSPEClu2FkDAfpsJzerRj0MDOCwV/2i1mRobkLeZv50To25j9yuh2Ggksbhs7c+3SKlNzB99VRmIqbsaR3HJCAaJl4t5Nxqp/uKv3hl6+Xl1feGcBjmY2j/IeUeKqdCGBHgNtYA2/WKys7Xtnli1eTZvcGkGQpWTGjSfC1lL7B5K6fejkJTePNDZZCTASF+YtfuXDLmWt4xTfitDDSHLUtT0EqOh/OKmGFH/IVWlS9UaaIWZQJJN28kEsedJVElT+ywrnSX9/lDEXG7M6HZWGUO0a4SWe7AxtzSaTRc5Qeajlj6BkTxABcuaLlQW6J0fVzPzseTEhbU1FSf5wVyP3OfhloIqEwRFC4g7TzwVRJJBjIwYvB030yHHV+QbtXu7fct+SkOYQiPRHXM1F7q0Nvq28vhODBzIKr+F2A/tb5AYWfSpBOqA//YWyBJZBBuEnslNqWbR7Alvu2BLIFzbjxUCY0vQipfozCat5gqO+CBsjUQn/ZP2fDM7pVs79wLqD6Jnbn0cbZwd3unNPNKFoemTOXZia8Pci5BJRu+INe4Vgb15paIpBYI1flpNgOV8+zQ9qQFbOaSyFhZqxkpMdHxZEGS/BB0JG3VzqJ49ZFkJIb95KgxNYFn3I7KRiXNOfBGtTFaZketZ5qisVrjSTqx9AtK75NwKdUWfTTuFMuZuFd1IKbK+X+elYpXpY4+5zEKG24PhDTW2aMAWlqBhFl7UlsRjUDA5swRFvbsVzRKihadUTsgEatO374iAlgnyO167EYZmV8OOZkD+u+AirplXaVq0mRI1CN1S/ExYZOg14sbmVIe4CqNh/v3L2Y7hB9D7PCFMjUL5wGZwJch0bT24+tvwXqsy99Keqiou+IEZer6mYT9y+I6ov/i+xXUByHq3JGL4YHA7YyHC3wvDUocZH8TK/erWa7IsmXxSnBPMfFUBmlVdvCDq4aQchp1+RmMbTDIhLEbfmkhYOmF0AWGGgZi4c6JveM3SkkhJKHGc6vU/Fh19CNXReZ5GHC3uisE5ZEPLpo5tK0oqyAQMrhsVcKUvX8P3CR8VsGhCzSR3LMZ5Cdd8AAhcnafVCEyACUDEtDna73NoyPFw/bpA7eop7IXxeNiMs79CLjdmdDYvWUbuiS8D++xccqSnpoNIhn/E0ev3bS1ET06ebJZz27Xk1SebFjsWotQMHxf/UTK15cEHCrEo4AqmNuaTSaLnKDzUcsfQMieICmqgO9yDal+SCo+F4c5mWBEEfuciGMI4CB8wXjwTSEMJ6CHRwaBPlqJzrERHGgUM6cVgVvSUe0xJHEvTgIgz8pQMd4vI1Jgpwk/FZoP/pBYn1G3RwGhAXyFMh9h9zz/VhbH2dgQddN4PaE/fG0V3CVpk9GN9Rk/ECMHnm4yGHn2nK3QxFgyhFQN5sXWrA6HvTm9fPV3IOavFhHw3MZ5dJ7F6pWGmzTOUBK9EceD+pdn4LGVEm4XLbHLfXFgk6A4xPE5Q7BOAKlst2/tRVBB5H9QfvRZogPXhM+s2broCTI1WPSZm8gyg8+ajZA5pocFpRJ0EzgilpAc7GuRW+/hZSPwoasNSzdAEaY3UfTq01Uhe3UKpdxeo7mAABJzasEpsMQYJPZyCjGjEicPBAgwaYAmN37V23y2b3b/MutqP+Tck9sZ+j959CAK1FwnWhhcJg3WUIE7dtrykvSJJL7nzB4DM9B7m1NwoCIEPkfQIfTnluNoG1ugUdYQibcYbDXYEUmB/HEYaJIxu4cZ5nZ0mM/XlJDnRM0FcH4ejmdoqdml//X7+XjI3d2I3jJ42Xjwfc4/LgHWEPoBtoS6gqmNz/1UFIgx3x1iKlPz6ja4ADQAPTqEH6umg9cJURXLuIMSQWbfTxwa22e3NJnl75j+VPVr8jBxMxQiNlxw4ujw4j4Wbf29MA8/avUgJbrJpSyCZvRH6G4UsHeUWPkyARfCGoxQ73UTY9sIYT0Bd/kGjBCALsd86yzl+FahYmpZoczpXN4WlNpYGPV7vf063OcbszoM19PjHtvIBq8gSDrtN7b+N5Lx0+nhV0zm5ZSn6cVN7C/7Cg0X5Ss143qk0CGBURdB0qivxL9g3uB17jeVRJU9UV7bo+Bzi2cZxJVo+RUQItberWX2NiIv42UlNDp9kd5S7kQcKAAJsQ1UTLGLZAU7HMHIhUF4nft/6x8F6f7j+l0hkLaSCoaE1VCi/KH1dmjhGQbHjM9PTI2Dk+lk01Ph/eZikZVIUOTTdsY4fuWd0wNdj3v3P6YGCRJKngbg3Sk+OZCiLCm+SQHA7xox9uzajviFYlKmsJ1zcfELTLnlP/oJFUbBSA2MuOyns7Ef4UeFA0Tkid1rzLrVyUsPLAT4yPW+vxC4Of3m8xdEoprBGi9fQ/+Ogu9JlXGxANLIpolAS4IeYhdjnHW4+xyieYGqRU90GWDTDzr9N0YkcqhyhqU8iAmcZhHppEIYTUTJFgRSCaCT0cKOqFfL625b7pMKbsghpn5EYX9MGxo0yQUh8LbRorBdwkSk1GAuMQA9gsz+1CIN/qOmClngtld+ZPpSlyj40x06+14LHxbN4U1bs8mvfQodG3jVTVVuiAFmVaY2F5LVgCBQbkRdMpifAygcFx0vX5ZXLWuxGGZJHvfPK8j9AeRU2+VQagdepObdkPfuPlFT9r53hxcH8cexN8uNLlqQqOP720FbFd76XFAIKzQii+fURowRz0yYxNznec3ChZbyYcC+nlFUn2Mr/y4jWD5S8zXB6V8A0vhI/eaiORRvNnkZ9szge+BMFt0sXbZsdyABBkftUBfZJj3BEwC32ZX+wP2arzHsr7f7lEK+gVLcCj3hnxH9hsKpZwHqEUhEL2RNIOzP3EQfwSdqz6+YZIEF8j6GmE+PG6809Q7YDKTRmRwXHR+tUd3/vCOXdcxvS4EwrxR+0nF0MJr1800Sb/HvFuVAV3NqZgm2VTo904vJOVUlzSdW89dP8+ZMbkwwrBUae/jeUNnSjlVdrZesaVyyf9lk0UNIvTF4xB71nMn2tHiPXEIlda0zDr+jZ0Lb878ux3YkNMxxKJlcRFvEWFRT8jON5VElT0QVukw8DAScc8+Fj4V19o5Hyf4E0ZK8s1l7kWhVhn5SRAAACmqWHLU3HugrSYN6oGeEwlGuJAubYg/bncwQgZjc1AUGBFyVXoktuRk3s0msNaqbqxGZNRKhkLBDlBMw8PdfItfkSDghEs8v4ZVu+6bASfEY1RNk0VIVbUVVMVUvbOUEXOS4VPi/MnZxU6kAFYux93ES62AePSx1aXCzDRMCgywHPpPlmLNbDPggkkaQwdZDJ72bihiqJAiNo0r5tz6ODOA1wqwR1LIL/P1np070ARrjgjZnech94vBRl+NjGAGKGchZ4Iem9pwww4MPtsjBxenHFkNSTCmfRmhVirVD1VMvvM7i/vXvhEngoEWvbKIjmH1JXlryGX+qzErfOv8Xd0A8VZqs9sRFA31ddEr7aIQco0iqzyOFd4Ikxqm8ESGTNYjsk/rwxEoTd9lmGQVDV62IkTI69RW/77LkJcmbFw4E2PgRgoX2HdIhAqMCNkB1I1CThDhFmpn6ACJFna9BTigEAIjE3aWp90Y3a7Tw0uLPC1ryS+uP0q8pKOXpBActqtecDx6Tdm1dx4VtDM5id/2qZuQ4vHls7w7E/cWUqdxws2J5D3W+GNn7xzlAbMOInqM5kyggCbTzF2ntSKpuIs9Cxqd/Oht9MumWueCYrK1O4LYiyeQ8U57FYaZLd7o93OQCFynpkGxnnrsqDf4LmaDCM7u7+DLUygPaDFw6ivRFzfby6WQ4kzagANUB5C7SNZJHmWcyBNqaRQtujoRCkB3ljzYgQAHjxeJYazqo7gxKoI2+8y074QKKseK4YDSQerXX0lS8NywH1jeH/O5c22gm0/HC42YHLMDzg6CzfQCJYW5vnPDVmzod94irj+q1Wa/QIXNHaQarREujpn4gfwJ3TOSKt7T7I/IYSGrV9uqUHbA4oaBfQXHpQe+/MohP0GANqQq8lun+4HMK5t5AgoJzAMCz0XU1s13KcqllfNxhy1b3wzF6PwHV2cOynCc9FAKIMJldy4+dnEaVVR9av/OrFMV+MMoLeqeZzr+EiCHLqhVV00cuNHzlNVUHb+61Aij1KufqPtU9oEM6k9lk2WuDRPGWDU74eStLqFf/POe/bxeisnhJkcydd0gK9jrcY4OOZJiG/idXDw4kRoYPVmqRdLKZhJsENhnll4bC33EGZVYO9v7ryapvqCKIsVrMkLI9YoC1AAj8YCuzTaeurNzoqmMY/JojCeB16WIuMRhCIQJJWCpqESe3mkNAQQcSVS08iQy34cGkhQzmUwVL2WIrAZ+w2uX0hjScudNMo0kKGshXB/CivQRmEi2ltmosXlUgk/LJRdy+xcuAy9h9gV44QOoxwX/Ys4ED9RHJlQTfIqLmhViP1p8Z2WRIDgFSKHrtBY62N1A+yYrdQqrWLiPn5RlarkPBbE6LoK9pa8LIrUDSaGRGqHWAmHCqtNLX1ZwKUJciVgymvbdLdALMczBADUe0zfGIJIAWVAQZeISLby9iHZfJdQCYlo6GCNgSGx3OxCTAMOUCz9SDkgmRzQdiwjpnnB+0aD1e9Sqnfy3OArIchNpLrgL5WUqQMdCNGiCeQTOJzlhbmESJHyikQkAPHt7orz9un00RyeYE5VPbfFy+/uOGa8hFCfOouBhs8rLgN1AhTiNAldPEdhxadrteLTgwUofF5+6PnQJUpq3SNdYG88f58obL4tLbvsEOCgN8w98IMrZutbOyoyRhgcG5z72iT3PovsbERiWyL0UelB78AbkAKapqzNZZsrX2JnnLfEYhHZ6ppLOOSAnfAulgs9VjMgm3Y+rBjrAYy8kuvL+Mz0MrSkWa3DBIOMKQYAIScRbKdn1b7cZBsUnWErOO15JDPEnLE3UmfhItNibczKOyPJ5ZZUx502Wb/47QHl8kDmqMgCRvYdaC+Cps5l4dryjN2gi1NqedMHllvQ9m59FvlCjzPALQnvsg3qRtBKImkj4kAAvM/6gpFFZGZN0m6Dfo2gEbLzpYYxUzIqgCzsV32J8GaKf+O0d0bJ2Be8iU2KK4YULQX0N7IVZ91Z2tLwFUJf3n+0dd84HJcHWkMdkCTA6d+iVeyj7KxTzm1YM0TPgGrtZ0FRadsP9UUurgvxYPasaKU1FaVvNMiIFsHFFWrydIRTzCb2vF5s29F6QbCDdcxO60CTpChIwSgv065qok7pNIJqh52WRvwaSE/CpyDkvV/Q2oeOx6d3jIJ4YjYfKWeGukciOVypRY1Xm/WIrMB6qplp/hrzVLXak5UZcf+hkCOBhOQsZ5TwR+K1u0jeXgsDxvUBSJpRjbWWz5pWtywderFkPIFUGMsNNCmoQIjb2zJNMYn0skg1u/LNeZ1Rgqic5AW7vLKLUy1QWukY9ayrPWY3HCpLtMa2XFhuMh+5HUMuGXwHNUtgYFPeknQPJUYECN47E8QWlgLO7DQxm04RGz24dzK8dCqP6uIMlipJOcmne1TOX+ZOdpL+DpGY40iGdPUJE6YubG2ZURbdSn0v9VXDphRG4BM7MoMrhafdeHti9/IC8KxLumwfPbG2NUKUd+PPZFxNn3ItIowtTYwmjMRFF+8Ab0i1mLpiIxVN9+OoMfm0I3VoPFNq2gSuniOw4tO12vFpwYKUPjI652qwLWGKcttOcF5SsEHL7BP9H12sxrVoca7x+ozRpZlYGfHvLACTG3pwKw+Yk9er1MogAhoq8a4ipKmTTsmpVv1ftC+AGpFJMhKfR26ZM5Tf2E6btq4r3UckLx6Y6GqDVF8Cbd6HSgZ7gvnQwGLEOlVmc0+hT9UFfCQkyStTudkbheB7mfi92NNkqCHU6tYGNKmDM7ZaSmOiDSBebGGE9CBDTg9mdss9oMp0gg6A+G3BzpQ24Bf4F6W0pSJBRvIkNFjS/S6p3hGSpa5CNbuW4k9+9nid8ttRwUOH5FRQLCcFgpL2Eslz3NU0OrjkEInkLAaAYG6GKqgcijx73SroC1P0axXpv1e4MKVQYBgCd2WASP9fagahZrks+/8EQRKUESkAfyU/esXDS8r3QeB4xMd8UhVuMmAZJ1RYMmYK8fbI4gFBiWhXVOIKLK6PvOfnc4p6XoqtcqwgQ8FIH4IQ7PS9h5NgFpXRb0wXXZPzA29WN6DJo+mCdQNBR17deMgtdzOfpJrCkc2TKaAAOw+hOvkIAClqkOBJxSKCTNfWmeVECpe0PMWO8Tv3kxhAOKcqw3R5cvL1uvtsf9Au0elEfROgpOw2d9Du1YLL4Rm9kckIAFDHlho3FodFVWs6rGyJu03K6t6fOSsAFEQi1Q+pY+MRTmYXZG99eJDCLNtTGlbm3OxyDHVAVdJZ4Ke0G6ifW1NLbvtfFoOnvwr752h3FsE40Ob2P5Ze+oixwN3oR64OfvJGPZSwhj7mjhMjxWoKYqEkO/wz2/JvQMNwCwczK8EdFELspeHBYxW6DAO1/RqA3ujorqygTHmfMEK2cBY85EJ1LyvSxoYRuFqa5snpsjqKhUowICWjn53OuZKvIVxXbOJN5tnt3eMoFvZunBLIp5yLVLzG8XKY21XfLqRp9ARo9AzNHjWvuR1MramGE60umxCRFooxrOj3Aa1rTas+mu3/DmTV0qBy6RvduYdKLifupdF5E4/nxWNFl5tUmYI7xOmEjlOwBB3AE2Kv4QsvYQ6WLH86/t3pIdoYNbMVOsGR/fQsqM8/z0SHfa75kEgi3XyilUqB8gEZ83LDNROmi6mH/ahEHA64Py64GS2MpWJ0u7pLwloZOMdsWgOxX8mg4E6jCz8mvFxGVhLZRgpPYxkkO1FPsD/d8wUOddLUk3D1AfX7R48WA18iZpLQBn4WOtyvP1YzIkNPlIOm/3WFnyMKeY7RCTVnyVzWLH29lALH2skxOddl1bwgTCauh9nGpJzhMd+txsVjBO8k+ycDKgAavF1XM0TZZyri77s56DJPlB135gdDNzRygNWforkrvorISsZqsI87HFovFihjW66lxJAZJWZre7M6WLUXuoCxrSIzRlTOW6VAcTx9z/+WUqga/1cMIlGszUYo6iGJhH0xo5nYEZjJWZPVrAulk0cnLT6Nvma/DWBD+L+2b2sJ+ckMDNa1pib5j55lG/b6McvFtrMWvUlDyvP1Xmb9+G0G7dKmnEj5GzJYSTOWf/zOLVvJmTt/SPZKb4xi8ppA3fSbf20Npdb8eC1TYFwT4NQp5oKamZh6Wu+oXeURtUPJXjIf0vwH0rpu39XnlH+z+ZABg8ssbsRzFQ8TKt/MY3EEzEWNMYLO+z6DerrtSB8Ujm7Bbpp84gxyghGkRRCuw4rwhapBprvH2hWQxo2w1JV9Exuguh4vAmlOnGQtqfFv6m+z/0pMQZXWRxp0/RJoFGWwfDhAxEZZdgc2nMr/07H7MJuSAYzBy/esE2qUKdTmChzwhtuNNOoXao5IRJHEtVUHBvF850l5THgoJU5nICB+bmuoJYcTDCY1wjQjAK5ZdAl2YHGl7uQUMn+Fco3jcaACIjydjrCKRyZsFdiJvuKTnlX63A0N1RDAVWdvY9OJFsBn5dMija3rPgkMACt+5EbvVFbPEDjd+XDeAavQUWYGEnvInwAJiD47tluLtOM0OhVyrWk1INsnRGyl5g9j0jin4QrupTtmMVXckRBCyzVNlLsnsddEhrCV7ALM7JRl69pFYxltD3ZHMU/DiPZ8f5q7s/XNiH6pcAWUejofRR0L3Cor9ByMdDNX08RAsiOgrvy2Xc3V6Wt1H5ymtMuRGL4xSL42YB4rxL9an03804+IvfQnbf5z9l15+ISFwIuAaD0JHU5hg21O2tPfvdn5I59WaIFcdmq+Y4D0C8Od4oqjxBFefjxmZBXImUUNHnrXIPPUXI4hHAkm0me5IQXj07L7+OnaEYYmoRQrED4kKGKeTKUaiIcumkdXT8lpyDmABxDWg7T4AqVwKicuTvHzHgl1NedIgr62cAjyfC/DyO6oQWY0acfBxrt10UqvnSjAAppjKfKLGZOB+g2HEPQx7fyjn3QUeRr0pLjSxhEmIoYcGnLhlVrrMakoQmtbThO05iKwMqDMD+EY84dctIQGIKI2lZa3zwpKi2+l9iYBFgAxrn4zYxjJyn7liwiVU0IiiFkjVZA70xU+ZCdRwT7tqbA3kU+RRnAiNBMub+BFB8LMfqYv96KhyHqmnY9VQEh1stzJb38V7spkQCIXOFgG4MuETSIBbtRaimZDnjL17u0R9sNSt367BbYebAsBdCKYGcW1eBlJTcqrOssuaQgf66oXqnLZM1+sktU7tqxmHzEkEa6RWx5iqFARc7TuCmhmQJkz5w+cQBCV1uHSKhrle0Z/dOiLf8rc5OpmK0X++fPsmB6aZQ7iozNvAXvykWe/zaOI87Ht8q26Qnwsfuk1QQYG9x3PDYizXbkJoWlZSzPBQHLffCdwzPrJ/ArgW0A62T3uIEeOuCJbBZvKG1ltagEGTgaQUEc+l/7YzOJjZ5E/9t3OewqAz3HEddEha9hFOyEQsZBlYfd5BC1xhG/hGQP2glAf8RSfb34IHJnq+oMi0+31ja+F8gCubBN5GzR03tC6soHtK2KVoi1iYVnLFOLqsrWja7CJITQSVxR8j7AtH6QLXbjRgYE3AvzSnW8q1BoRjdCk/AIRVwDZsq8XXnl2I/Jy4nPKI9ZGhRGZP9ahI4OfX0dGoqUySSLgrMtMp5P+jb0peurRvUKonSJTsaRTJ81BAAl1YmSMDqL2pE8BGqta/lrzrGMqITLHsmnvYT1vFqjQ5qQ7sSOl6/HtY+2KXsDaioWuuxbYQH835HC4lz9onNmVaF+x+okTt/nCtO9GSXkEbB3qG7/BmtTqxlBFqOoihjOWYvEufzXEdfm5bhISRR6GYmRizLFD0TeyQKA08t1kX0jEXKiR5ncdUa0PIg0RN+GLBWP6lkvv4tEU5IXN+77ogVDj2ZBo/veoGWxRoHTk3q4AusxCzRU59ihSyf3p1KoQrma3tpcIrGb9HZh3xnGjNlI6kEYxJ/MN7fZ6ZHNLCG4DYIEWZjNQ13MsPcXRuKFFq88vVskOOyICjVg21QhTsgn0ahLpa38BhaV01JjH6yQ24MKLHN8dfuzQZFTvfA1YWV/Gsif2wqc2FWAWVepFGAY0Et5QmXlEzXoVxTdnmhVRWlBwboZ8AB3yVmnUD5+zO7naCjOLwYCVtVma/0sg1AvGonMoCTaTtaBSoMReY2FIzQmGbzHU0EE+jGT0ELQzt1Sg7YHEEWG9t0+yOnNuMAba6QcYkozK8kFsiQMB/vfHnaUd8WIYEo/Zjc8m2zFUkpQJLWuRFX2tRrh8hJJ1Xm/PWRefnxKGIWY/uL39rKrNYKleu8rPRXvBQxFVlJnwwWE8hOZ523MVNkH8dfbwQFm79fJK5EJnlp2JQNOXjgEyfjAUOHQcLA7MaH8Zo0D1ZQnurb+PHRMU4iZpwZySyOaufeoAUfy9owH5/9ge667SMTi8HOYhlQnb8/Gy1aJ0PpzrZMMj4fQmJ1x37KuJNUqxZfEXOpjOyq5csbUSmQsAng3qqVamnZ6gFTOygg3KPSfouZgxkkA0wTOarXkhLV20XTeSXxm+zJkWTXP7JfhxnsiL4eZ1838cB4ONuyF1WW4fLJ7Wgv8KlMfAo7JDyLFlj5+2Q+wt0EvuH98wW140NYYqp2fdDKALBmLaDmVCU6/2z/TXwDgm6bbs2wruufXLra6R535hVFUtvNiyIFR4soqAFxvRT/lzJtmY4l7afYOUWPnwwew/qkb72bmPaPRfqIqzMmr2BRDsexJmdgyK+ctYv+yPZJAQLHmVIVEaVsWMagJ2aAWO/RHKg6yXbF6fHTE+MbgEeRVFBR3jm/1PJPHrSuN7fuL+HbsW/PDev3D+21qkPtjpRRuh50vnXMiBWIfYZZZHunMfbX1Zi1q3MmJsBGwy8/Cy0CIo1rnd2LFswBpwXdHPhN0+AGwUTxbKKqXXd0xaFbCaisshk7lZ9Y6nADmvzO+LWmKfCJBk6oSXYH5avn7bTFNmWAuzIB34CoiUm1YIAKbciDr61FDUo5MZQDuhh57ikO9vTs45GFKuCxVu7jMPVm+fFiAeqb2TsbUESmAx2fBlhqJiVABLcLuFuUZtgYfsJJbisOxhFKyfV5+S6DEBdQK2lq/pV0jKEAzquT1MSRi8rBtRaBFobSfKSlJuBElDqAfPXE5FOMbw5JcWMYO6yByRRKcMPJGE+iwz4hbrCMujIhv0gAOmUAYsG2BO/U0FmRV3bRuSqhYwTCmh7CBwVqCkQYN9bwJFhW/VaLmUmJozgoq04yCcddNNDBUP9E9CTxEKispgkFNlb2ZmWMRLGQsx+jtJ6o1BZ5F0JymRXhN50fkbCZMSU/+1AW6OYwxVyTjUI5NNFBEWR5+uP+UO2LxeoIZYtlvuu6rdQAyveCcxWZ2CUb+KKddui7/zBh+WFVTukAEF8ZIww21nkXF3wOYdVCawIdNdBMvgiYuxVX33GJpsm2cMdMWzXQIt66dLmPTlYu5Era0og0XoCC2pd32m90kyJsAyoFrIQac/t1tThOUbhJbe03bkCzcB11V2o/Zd1vIdM3mOBF+MSD1xeZzxFZc/qp4Fh8Z/d9ImCJ4/Pt6GJ8H+kyxgtpMZC+64ml+u1Ns6Pd0oIsrdzfQrLCH/qwDCCfRjdJwM1he2AEmexSqkzw4dsGH8yGwACy1MdpByGnPiLI2/yKKSFicpjBdirIRlVflkWK05k9t618QkliHWnn3DKyDTRZ9gJxyGmkXmrjtgvQIGOYgIZjCxyRYkon1TVqFTmBEV8+tlWWZo9s8LW1GmpAOmAGSWN71a8wMboKNmDzZz9JjurG3U8hpDmq1wBXkDv69urV85v37Fv+j1/Ug9uwp26VIsaX30X5mnRP1bQvs8kOqhw2OmKfDziXg18bO3yuEF7gZ+cB19qlRz6MWqJIV6yl/rfElTq21iHjMtR0mnF8aEfsqyA71+C09OHuuu+qZQQucIYOPRfg8gQghzpjVSEPPDs3UGKkodDnwxbAlszpYLb74tRUwGIkCM7aCPq7DnVohjwCmFrr76I3CwIiKqMiqQmqgDKckpb0EuUi3LOm4ijKCgRXLipDEkXTao5AgLnNoqGRBlDmoSSSqyVxTKsODnChojmTJD/kH2jPLXbWX1CAAABQTnGga6xjgLct+A0IVUwXrIXKa1mXV3aludlyGXXAIeCoPTjMqU1Kg21awaS/cmOFEQrQBo6SJS2lK8slqLTd2QflKINuSgM4jPrWB+OT7UAN/vsQLzG+FbiERSQvVJ3f8EOmcMLQMtpvDji5MZsNJ8WEfj/5NM9PZYrFRzZB3pCW7fNZfVYAGcceQiJBPN8BRAP9HehciygTbTehuSInP/LIIn/W7yagrMlbx5NJbCqRWM3wLmKOb9zJzXXVIXZ/iO+UuZrBj3DaPY8cj79lAcHF7Fu/TOSuLM6FBNAc4Wq+RoJGxMU0pUa6MRy7IfhW9e4kCUOWJyd249JXDRxHLjFGhqG+5m375HZvakVt4c4Hv13xCg9TtbKBRVx9bhmdfknaZekmFcuCxKif75ZwyqbkFjmAA5rxL+0VHaKjklnSl6RrovRjVLUE6ATnQITLZYeuFKjgF3XQHf8r4a3U+Ko8lY8YXRwNKjhbO7LtXOxfh+ZL/ppG3HKCUfIZTgrdAaeAR+DfnkiJ+6YO2Bra5bClSpq+ks41xKMhGWKu1ERnC3D+eEbC2qh4D8oW+fjwgkxnj8PTPxFTy/vMLpO3mRVOONgl88XrNzEKrck2j+QVHAyXeNnHxDiIa+YaowsxSSZ1Tidc/hFC4pruq++62nQWD496sHIgmScRCK57wJGlvQr8xE9xPmWARHIrqPFy3GKH/Ixa6qCd4ScvUNdZJQNQpS5Ur1NNCa/O0fI080Z+CNHFXd1UVzH6UBjjrT00QRIXycQCktCHGrQ3kRkk1kO3E+fmNS/t3BZfE4Ws5lVwSAerFR30eVdXmZlaKsLYBwL8cPaWlZllBYFx4sb3Hvmez8lHt6ahZ1t/8tEvjown3VY/JYxWCJBzphu2RZbLIZDyeuJfFAHu1PRysVXJ1nVF/AnIOFDOoR1ryTvsImXq4AzG8BQ9V8ezr+OnyO9QJPaURK4AGhQK7C8rBVqE4M0nUfwy/wFkVcKt+98edAx0Dmz2xX1ajryoQWWThFbYMIW1WflZ45Fa0L6+lHEehGPw+xWx08Qb/R5YW4e680eh0xh9/B6NAgEkbKc+D5AAJTplp+0sj26PPYoPKkXTrQTICMP5Qa9K73yECj0aIsbze1SfgYOexb5leJUpc0OMIIGL0kfz9OfrI7dHUefpmA1i5BqQZ4wx6ZNkxvCQN2uJM1w7jXQ9MlKzfvmNk+1HqYKFVAbyMCvobInSkoAlKUcRlldHRMY7B10HDJgErLFJ3cVe5XKbiVxPl+cjjYsj5N0yT9Hig4IJfRLb1xBX7EjAtthXHP0P8fBT7/zwGJCjd2vHeRdfIavyHF3RKF4RuCmXjVycGzy4LLRG6Q62T7qW2Q4jID8hsHBSeqOve806hMrgaXbJ5jrDmFgfdL4OG9gXMn6TVmGctEDHMe2dLUjHadGmAAABVGt+E3+rQRDfrrgMRmA5TtcMNT97gdWNoag4gnmj7/vafEwG89phZcGG4dxOq2xLeszChi87cpw6jRQ3bsKoiagocBSOMI7mESdHuh79TAemvcYbdoE/ij6i+gh88f1DuAF073WDK6ZuUgdpJmxvs5v7iRTwF9rjeER47Vz82NPWWucDhvvlLnIyPX7ZboqFb1a/w2Y0pwJ+zCvqJUUgLmLaQPP5XzJXH8beQn01E4iqMcTztya4sJIW2j5qj3fO+BhKEBiBFRVPx+AF1uPfRgRP6e2VRQ0L1dXCFYkunTSiIiL+z4CA8D/I2owqvKYiIlGk6hUE6y0/27VqXEMvo35bNXus4jZqSdYDZM/zLI9v2nnzIaljdk9aFVbVYG/nUvGNgunqjtlW/ukqsmVDI6eUGy9P9F49JLKOxg0aZjKMZhgKPyRltWLQJ/e4v9kLL+eRLtYZdXBqzZJTFnl2MquhkP7RzIiWfJkYbzT8hKIHj2+5gHI3qRv5ZbGlIBENnLhoIFfr0KKxZZj2FZpNTfaHyG4sHJSyTLfD783cEmaHwXSEbh14Pepv4ZZ+tQTVU9nJ/snqUNAC4GS6SIgCIjBj56a0XcHlNwFgkY7TOfqys4KZT7ibNyJzLGYT3V/hnPLqtpvgsx412vn+ZkM+s28rhsdbF8FytlZ5jYwKxPL+71AEscFF5mP4bJ0L0jY0fg30nAiEW8PJyFSZwCVf89OJHWSN3PisgGtM4EUhZH0Uy0+kMj4AwkAnmM/M2umEvV1ytqbnKXCx8T0m254Mshhnz+j/cK3+2IasLK77Q0cQo2Ilv7Gg0FEdGWFJOFusaJbCI1K0XhLyCxm4m1Uuovh0dnWVUhgdWu7zExp6L8qEFcBaRh3zdz2OOJpAlBmafT6xTkCfNtQLXTl5iiwJ8FsdCO2gmw9xDQ5kmX3oJKy/pyHeAOV+AfsDwckLInPSogIBMNwPwFO0NHw8fkOinYS0uupExNf6wJH9VaOZCe33At6ASKzBAUZ6mcMdWOBlite1vo2lXTUJXC14YL8SMM3lBrUA1TBdzof9oGEKToRU8MCh/ZjeajfEq1BZ1IDc5syn+TH8SEqEyNvSZeGJIC6NCw7hubfpRhoaiTA1yg29Xteevd1OKLcQuhbMutb7IbrsNEfxlg0hhScyrB6WStBebvFuwVE+XM/4jMwvo6z+y2T6jWjAQ7TIBHHG2R4YmtcF4PFJcCMUlA9smejbJvi00h+AADWWYkUoZPC8W6e4V/7o7Maf37dUzliocCy5XYOiKknaLYz6HMNkcy4rFMNW4V5wOZW20XmY1bk5flG24rNM+O95Oe7eYPuRM2tHe4pzXMOHa5q021CU41iltvRbU/WVyuOUD4fm7mVJc+k1OAUk/79FkGpGMuEnefNyLq4hQ2RqjVhMefuI8RAEO+BFIJQ2plY0EfodlsCxIcU3FBPsmhbN6eUgM6cWwI/ACgvLHgI4oKI3tq2W8W22wo7e9yV1V3HCj2wqmoMg22IcRsycTIucaAqGuwywg8r8aZCIX00ZxESCwhbbH6YgKO2wUEqWWxLxE0SIuLXqCJyQA0+itSSpZWQGoEm70eJJSyqzD9/XpLz8AmYi0LdF/sTpR/dEnBEE/h8pXPGim7wDlln+hw3CyR6RrsGnNoCo+VvoXlLS0geg7cnBTq6t2xZcXv8nrX3oib2hbkFt2G5flI0sTGRb74clvJ3hXvHr/iOJVGDqTdNV/4HN892IsHj+YWh3nugbSfKTfcd5DhgaA1QerPzFYc3/k6ifUSa3J1Zd6bvkr4dE77e8mKMzHD18NnNUDsNiyVKKCV8ky5XJs3v/SwWbwjM2BK4Vpb9ZQXuJdu6X0itLHux9pAz7Ec0SjU7oK93sMGtnsuQPbY5q8Ru1hHZ1XhH2IJsPTP4QdSREvQO2lMGJYkBBT0r10uiaFStM3kPBNgSdZsz5AuAd3dyw4AuYYRxrh7yj6DRa8yqdvDvg+X6CvtQ4D3W1lWdQdnGNAPUw5o1FPXf9o2wM6adW6rVpBEX2LZdMuKK1gvvXZg/Xabsy0cXnkE1i5gk7pKb+rxglT+1wB4oyq/RrDnCJD5kdoktOwL6J2Y8ustXB4yvO9KvdTXF0gpG/01wdogMbGx5zC9R1chYvzKUbWXH1t1H6/WMBcU8GtBDhcFfx4Q1iM4ZnE1f4iR3+jL1HRz/1fVNzY/lFEMTOJ05wZbgFB8Do8W3lWZYxalVwg19hXkXOn3TIy+UMpNEC3lyyXJTF/+9/K3zhWzpjDbxNJrXQ71CqXFuz23UsPsZqtWOA2zVNtqOAW7yw0Sz4swAGHo7rEK8hJZgzDMFBRhwIVsnd3MOf59w+2HSQOcZny3ywxfZg5WlyNaaQii+FBPaUE/aBzwHJQ9bBpCOcGKqlu0meHi4SKM8GjAqj/fyzDjbADl0gdTWGl1/FuuTQlmQoi4fHHOT2Awa0S4bi9k6aiKxWipI9MOKn1JvVpPkksawHdGXxZkXtd4XfQfDcVhdlKeExDqORLmGLVISxMLyFNYvlYd3iBZ/hTrcUlBxK7iKJtUYAiONAtaeOku0pU9StDPduIqdF0wCmqC8g/2leWjHFIH1EiRHTmsgOkEdOawocR+blJmaidPsxcKlmGIC6uVux2JVuCTyyU8BlzkFHEjLB9+jC34KLwdfDcUgs4l7QB/ZUIUFVxYLTpgycFCg6EQaKICihGGCnafaJvmLvY0Zlp7xYRUalljtJ4kfJfV9yfBC6eDSNAEs/coYJZItznoI9BHOzXKUNpoL2nhc08kvUSopBmbgZuaENlDzoOEyqgRYDioQAY8wnb+dgfSsu5Sozid49KjwRfxva8eqsbUb+serTLEA92+Doeo3IR0bp0A82ot66/VYLYEiP2AH5Sq/+b3qXTHDjnUHPE5wcAqcg24mu2T+S5ljxXZh69rIpQcKiczfRb5S493Sa4Vs7wAStAZ7IUWIBZjqpZaBsTt+fPr9BRnNn7Hc4VLxvI0yy5HY1iLmNJCFZ6sTjfPPSJtIWfxue6ySgZpRrowOtpSj5SWONoOK0ty3/f2Pgf+bymlDhJUt4zNvxptTO9hgZ1j7pxFtTyCRPEIHF11elEOLa7ykeqqFlXWYaek3RFyMQ5t+aWT1W2zXksAAJsAzah+44iP3uhOY4KnJSwoRnnRQX5D4Zfocmk6NDpttJn7slOFnrLxhfugBbWmTVUTUVU8GBkwdE62EU6akkt/gD0Ib4784mrOfUzPmHfpwvfn7cNIeeqS07vakKSuZBgkNLMNGBbcxq3iN0tv0AARECf/qgqobYEcq9Lelo+3lBUz7ewrm/WoD+7zpbftMiAD3kBSwfia+pVdobam0rKJ5UN4l67xuea2Ita+WUa8CuiZzYTQpI+4U8DCOIvq9vFUDCwXzXIQC8FOWyYfCoAm1erG5NNscFfE4qOm+ZKifGylINtgLoB1TEVg3OOvokdB8IRQVNl4lkIAWmpy7kBoRAvgGSEgtqevdmp4b70mhlZ6X89dtn7Xp4HTerqlAZffsTfID/0U2QoMY4GwutQzOTqTSq8BqZ+OKpT1kdiFnYM1A/UlBidbYkNczQ1sMK8muq8KFERxDmG1BuPQSE4VxqVniqQ8CMzOCvzjfhQFBXLLcM6eKf4ImO/FNeqK+0NVRgSYs8hFKHWaEGLxrUDRhd07CphykmRaq0Y7nIMGiLj79gHlKl46DUMI9NMirX9MhR9quYYYFPTIsKcVcVPd3GagzwlX2xgtHDfPSpceikfIFDnc7cJ9WuHHDNOT/S967YH4QZt+5XQssiMfrd1W4UNwL4pCq+urKFrXWM5IF0ET2cyDyVkWr+DBPnGBKg0u9ZyXtCdgpHAmUoXw9bNDQFvuvWxHTcCah1BxWIZWyhaXrlPt6inQfkcLC+YGF/CU6RKMi3sVjiduAQnS9epntHz4Ia+RaFT4v6i4BsLQkCTmwHUgUYuVlcml1yaRN3bJDtpTwzV3JJGZMFfnwb6sqVbUgvUJ/Ry5ZiIQ0JPIM6iTI3ni6LCr6HiNYxs0/MKmsLBcupYYRqCG01wBBwDa0IweW3Uzns+gMr2CuTkpcueDrmkZ5KsCdbQPkSfYLXuzaTbWcIBFd3uW+fBNvaySiUHlCLAYRvSqqYukjirOd9YfHfZJSCgqtQf2/N7VNHfUPErAaGeQEa2sTe1+MEZvPAEgBovgmQm1ws8mKnoOE8HwJNhliWWplzTr9ib5IZSNp0M28FIOxNgMZN/mySmYZXe4om9Z14yki6hrYA4jhKcEowGiQYdVjmDZQ+Jzql/Wls07zEmBzMFzRc9U8Sl9FI6j+zew20b7jhvkRrVrbO1wOhScuT7S5h0LsRETwKLk37+cHKRSJvnHxX0DZIxdJMw9JcWA9a/gCLZqaog9kCTMKNzkVFODopJXoYDzwqnpS3KW/PG9ptj2vdrupLKQsRGJzqFm7w4tpx8z7xGdRmnmDdgE+z7rSOogMXlH6YKdLGRaxO3tYOr9MzCFBawTJQTFZ+99B7QuBhEXGmhwb/hKLDJh6tl8KwermMV5gzTuM8XsdU8FsY+6pIFRvaGYFOEhQSQy4/rilbp/6ZjlEdUEG7lRmbOM+F3xXIG6BgmWkK8UyDZejKrhSQ++sNb5pUvsSC/XtOGZCPvsOD2sCutTrnqROWCO4sE88dTyYQ3yUrDoEVyqihDPJmd191Hkbzj2xRkIBwaFkVJQ/gT+fuOrRNVweOIxIz2O1GRTxuFr342QFBqPNovw2/dyMHVOOyt29hHjKfbh4sZ8O79I5TOq+1b6fzUjehwHwZkTN6Od5DmUY+rpbZgDfLWLG8izeZVWQNWxTrkvBfkSJr82Sfuvpb2w71JBbeXCdTDOFQheouFFSigASLylyUY5r12s5LzdGbVszESNgrS+DePzH0SMKP53yhx4yNkJPwRSIAO7N52nNNJwfIpa4BCGj/ayr8rwelvqkSd0jbx9Oyb1G0enqAN+cV74BnBR5tW/a8UgRijWoXi30gAyJ7WwBcek++HvC3RUIr3JLzsvh3gZUtIiCSWWS3TaN7qaLZoCXzy5Z8wqM6rshrfymg9EfUt5vsDnKxqJZEVLOPicqT+Op3S82JD7tT8yZkGNkTETw1NwjqSEaxdf1LF8hY0LTHmGgkSj7ORZiTdwlHScV+ae+tKUoPUFbNBGXmAaEJHEDxcokq6q/YzR8mB4cPQFq//Ub/+MZWSxCWru+uTRT0Ts8tGNI8WqTQ0NROvNIQfCZrc6yMMyohkSFN/6OcG1AJ7zASLTYRchShDPkig8v2HDCHDqaGgvA9RCaqbofWjJzeipkgYr2WH3BGSnzv9ejAM1LtTkkEQ0le0bqm8B6qZ1RfnrIaKDO4vJLI2itNYEuJW/qOr4MOUdG/SbApuBJjC5gKg4vBEE3GL4Z9DjCJvxCLk+eExo5ByovkdJbgdIzvZHVOhdpOVQgtl7KNDpk1vOz2MpyEqv6toyHxlSCfS24k2R5R5qXNnFVvhcH+27XHHGqBZjzRGp15WPn13yj3FCyzhWVD7adacy6lSOhG6DEhSTYa8phgmB0PBDupZdoA+HqPaz4V5NQRvB25iybp/yZXWoKGI1t8jhHAoLsJgL+Ocer2qpqRrI/azS5TRZioGZK53nYLOA0SsBQ8F1GbB84aYLqrcx7N8sH5iN33hGuAjrP+EE6Jx0pnKBH40nr/YqRUDwlwtHJJ35ofHV5X1lIWXgpempGXGbaNJ5KKWDilfn/mOODn87i89jbQWokjb+nOnVROhccsUFaRQsp07r7a1gHcRiBXPZ8cHLG1sbbo4WK9QDVmSCkTGLB5YwZ8Fyt0hNRNkeqR6rxdeHrW/sJ3gSWewyDPD7ZWT4Nf+Gq1+JlKQsNiljyfTmMbIDDI2EmO79Ub4rC+AL4eyhnD4hlW7gnPt6igI91VPEaZ77H+OQSSDjGOnRvmqmnqFbA0iQD0TVcb6G4wfARmVUJ/TYDw2J9gGMVjfe0CaGnVFIg+5uwNPxWq0twyDy04Vyb7Spxi9zRA2odZzRiAi3KIp3H2eci+fyXm7EGJ9FBfaVbjtXGFoBej3UvBkVTC7ZmG5KXYhnBgPlQV0YOOGAUUUIJgHqBmK1Z2BxIOq0Jl/Mx1/L402ClUN3qTdzjoCz5f9wfqAuQT7rLacgY2a+xD7ml/NrowK/1CU8aHhv+qDoTsd2dYDGCd0JjZEiN3qinNQpZdWlOn3qc9rTV8aI52Rcz+XsaKom6zswrXLmXcmG7DyPw7f7Wulalfm7UaZn7+AwcLYjgg/BbCHnUkIcF/635vr7lvDHG3GeChekkpTxRrJb2bHpjlkTySOci2qz7xkNRiZi2SQSpTXb+Tk+WuR6YLbgOWA0ybYYH2DBsQhdYtc1Wfm0Th5KlGHgY9ayjiZ/sUQmy3yKmcJN/BVTJq7O38VG3jZa60RMdpbRKyQQK8NTvn3nqe+FoL6keB2vXY+JQz1lSEBNBBF1Y3NtNAqPQDYhfmZ1bQJ/LENtbop8HgAJ3wy4yIC3bjtadJqkezkEW0Gw7UTwB6Sm4WamERZc1gztQMvYvJVFC7YE05g0z/Qpz9CzcjFoZjyWIfo3nZ9LxvT6u6r/pZfPHKyksybYtX4DqcyWInHP3p1fkXMwsigduA1TMORInvDcy/HRdzgwQ77zdilNqB/iT76CY/pC9/msU3hvFltu81vtRrhNtEgAoQbWPWgCHb2qDEp8hm8+ymp0aG/dpo+n+K98UrYrJwZaFe5yJOgomvIe0XrZkJCQaqS9GX4kLI9k+6rER5604M8LlsOUdl0NhBzlco5X4mgr8KJga91Lq7/lOCxzO2y/dWXKcL1r0OPlNgdMh7w/2AKsj7Nu07GU3jQA2W5+fOTGuU1zQih4/xbg71tw82OUobhQiAtGcml+InKAjFGyYbw8x1nR6OlEHZ2O5ZiSnth7L84xz4Vqx7PF0ki6DZ0fSC/wK64lZa/J6eyU4e42mUD+L/jw9JIoNQ0/+vyR+dm/zKk1eEdY2PMWq858GvhCXU024mxjGT5RsAZqZ4K60vV743HbuZd1HgbLaZ1OgDuek3cIwfeyy5INrWMd64Z3l9o+Cge0hUTMRHXpaT7MJWGYvUnqRQ73ptgucBbrX20H8Q1rGkmH4n2A3yGKMALbamIGDIsFuEMKytv8ZL3928ml1hf+KeeA3WeChwjbngHXDrVNpKsowr8aU5Gc0ytRapNaTVToiO2hh08XlPzDV3RVxsZLaPfaoj1pVwDimm2w2w3Oj0V2NuUA+Ref24PLpLmDzt6l0FDi3OpN/rzHfxIcwYZaKTJB3O+K7tC6N7xzkRafF37pkUuH5sNlcIDqvAkTOK9jyFdzlac0Ue+zd9+g7tmQ0KFAWaCXKT2B3MeugElfr4sK2NAQKtCSyTC2/cpXYkO9Vvv4uGcULY0+jSoCDZM2+ATWfo/K+iNToPQ4yl15Uyf0wH/ev00MGbyxNzKfHJQAb0fVUm99FRYMTOGRJeqycHZzjzqdU8Ms7zySXMsvT7lsq6Qo6KgGVEXcrOGEFClV7w4WZ8hE1+VMHro7GKzDbOYpl1Ctmv85mNIAEOyNBAIynbSjG6ZAu3aCcsxsq2QgQW1b7towSOKhwf2IgdRgcxRzjIx/qEY4Wv06EgFzfYt42/aLjT0zRfWGwJWUE2YkXlUvXH8Z0aXOpCqGDqdduYSrjXL5FxDPbWnLMq9TLZ3dDvLkwaquqPspvOqmerjKVjyyu1ZzymMkk7ZJ2x0odNJyODRUZbCcOSrZdvVDU2+KsliCIwFUTMTkOXWgLiLjH9ZYnGkmijKTfJaQkL3kK5NnnS8U6EFAkKdsLZ6nQeXVbIMo/0lbXVuxpzZpDMIJGjrFA7c006DuqIYnBVonFdZpZt0vc5WAUxG5eLMLOMq7gynrYmoQV3FZHt4H2qiNIFXCPdKazbeZ7hE3TdP5HgMnB5wPP86nxT1lxEwOARmROcJv8uqHde5gMSOE+YA9phxJ/MrJLVDYUdbTY4PlQnYeLwB6PQNWT7l/GFF9Ab6J3T4vNmxcJmJQ/nAt8VxTlnX/2gQYiWk77gf0DJNPjlEH8GDSJNeUcM/YpCpu2AtmqR7HzuOYSvO5aHBKfRg3K2c9LjuAABhqbSD7XRpdj1Cj0LOMeoUPAc44M6/QmAioFBlPlAiH9WYdL6vhQuca7oNjOArPceeBixlleERTJd1G+j/ImyYhjZUJno6EX5Sd56Aj9AQ/EfOWVDtUc4FaCJxHcDRMqZ3xkoUwEGeZ/zuVLyBrKxbJfKD231+xXaBx3LPBUHUP+PxaGu7JK7/3kRJ8vIxBjoInFnnYdTVkpuFaVt7MSgDhajSgxq7t3Hl45tGg21JFfQ5OOXkKzXR5VcpDdQoumU3yUkc4A2AB2Nwrf/+nilkOTGzal0dAVpznMWEK3DERL0ZDjr9v5yR8ZbC526qgOpD0CkSOPEsIF+k9hf3Mk4FvHB1fnrBRERipUcF5oL5uxBVPRhNXn2Pb0d4Ow7mAo0hzgdbw/8qjuap/KKn+xl4rJqgeCJXosjYSMJ9FLzRw3O3KyuUNM0wnhtgy96kVrdoBMY5QkSZwrRVxDM/f0tTdTMqwJJ0VpISF4g9IrO9uliJzMaqPOEmZKe9/zG7mKzhqUrn2Lj5g5x6v7lIFUP9VO9ns6iIJ1XYaInQXPvRNfSgVCPWpfA8Z5keQRUFJmIoP3X3SSqE/pr0IzJlLumeq1z+yPRkouY1wJfjpKwYqqBR9faqa5twrPKW0Tg/k/fxWFlkAx2t4y5/hq7VQGXJiu0qjmMjEDKb63L2OTq2Yne0e1FXJWRBTNeC+KsgqVEXdkgRnMQIs6aV33Ok7xPjjlHjCYMEOdEtZ9rpBGHdFRc6iFBn8Zw2vfLysHlKW+SX5Hsn7P0Fv81BzxfvmNNB2lLJuAUrOA2liAHE0ffBvUPvwaCB382Kq75RM/LveUTJ8lhWwgXpMtHdRdWhSwbOA/WH7pdd2dp4mQub6w4tRx//GPE0XIhOImLM81yj9h86UwCEV4ZiI20SoIruM3Sr7AKUeDNoI7oIEtbr4+ilf+73FIT9BjQdfZstshsuUoAZHR3L6aV3q8W+lSoGBcVxWUdY73XdJID2BrEA4/I1QaQ3XkZyB597GNZ/vPT4MJd98VqygDoazMSFlucsZOVfYvXjF0SKJNt/0jNF+IDuGSgcSC9jWebW0AdYu+qeCmSaUJWobZ+kDFu5V7rnr9DLKvYTdgQxefWTAHA7Uymp4aDHeAgo8Wot4CVxx5PhvA5CH7siTgu6EFofVjSk39xhPNMMTyhMhwSImNEcAy9oNwKpIMEpBRKDlXyYHOKvYqNhdIT96VvMGlOW+ymkuXVFcNwAACbpSqQcq/MqydO5bno9r6dpxar23nOv0TqEbagGJ2ERRmTNvaWNc/+G2swHz3yQ4pPM342I8rxyRT28aFAtOzaOmUDl2NmPs1MfFAdoU1wqTdIFtM8XREb8+ytLcmGxjgmITFeo6uXyjnC7Etm0YSrojTfNjU3LsAQjZfkViDahuJt9jZ4cayE7seK9Due9IziwGxFEcByzBsyXB4VZjEVb1ADQ8cSqFi3I/p2jtXLDnOQKRZm7fjODmDB/Jt8abotESk7YdmgESArvZVqDjRrqqihtowYrLkkbLsMcS1oGm2rnFjo0OfvecuCzpLeqLw+6Qv5l0CL6LzR0uUC0dLcZEalN3YEcPvFt9IHMBWcsTL0S90D+tjVdsnJDmm9qZ8D9uFF6GElSCFzJjMw9jS+G53VndmfnwFcBpHZN32eN2+FRYe4fZOlH8Ft+2yN67b9QCfegHTggTICWY3QRiXn0sbwNPe2NzS53mrP+OJGJq5/Wsw70PTA+l5DmMJy22DjhoLCJMjkoxMCnf+O6E6wBg21URiiOX8EZ5Vbq8hiUtzq1EsuLXzxbNfLQ6gqs4y6xJsOymtms27IfEqjqb/0LXuN3ru72YXG7iA3mfY0Wji0/rdoV9XlYR15R4WczzeUEgU/qrvWti/tYqgiSBetSUb/4S9EiEMSo+ikPQiQVkVoaHUZgEYUtqKoTwO6HY1DdyiGEkdi3I7vjJTnWJ9uqvY91gL2wUSi6wbU2A4lvJueV1vFX0LXrWnjXcaC//cV3cyhjzYrg9De6ZETOFitKHhiwKkhx2A9GMU0fdytoNjnWOeM+2sjIKZxR42zhPLNXu7yv22eqDx/xoFHw8tI35Ivph6beXuKIJTJCtaYvlE9B8uTm5drN36kSgNdv8vSFC9nKx3RezMpgNA1weu6d/xQquQGmrFRLRveXmlLOA6wrkh56NYmE1X7CuFmIh6azaOTqHs2EJ0Vsx9WJqWA5W3mOaracXxSjURErD7MiPUR0yPM/i4EYquqpP91qmowMVgFAukcIPMnt0b31brZfzhQPmX5fUU60qpP6uGqExNkPgvJtSo993mRA+e4AADYWhIi5wcapogNqYzhCFORhNlu3HbgCEiSRMe6E6uLOIJ9AE8nmNULOMePx0LOMePvQIWX6JJMB2DWhiqFq1NuvBgkkrmLM1PCq/rP8dQ5bo1R3PV+9wEEcKKsunK91+EbaVp27Af2Z90qrNzr4rqNHHQUkj57MAAtql2gvKmSoYxzJIHM/jI7nvy1xCveHH4rTFvcb0VJAsfmWVpcjXuYC1sn5OGPKQT843BeVrWhFTjCsocWaVcyxGH0pPVNTBWJw19xWu+kmiU/B6BZUKkJYUIbB8M0564xd6TkK7jAqfFV8SiCRftQKps2GH9+G0C2XdreIhU2vctcHvteAYBlFE+BMzlHX0bEn8R6JW74XmubbwJJBZ6WGsG+lOJA8nFnvkUFsOBkAR9qXzTspjF7ZdDiRLGUlC6s/yejfGRo7V6mpvIrXHhsovpDICzRQVYtYmeh7sHU+G6KdaFpyv/Es49g/yEGGQvsl10Jbu81dGIUquHUXvkXPb2hY26it/2wb9kSEPt7IMPiI84Kvwu5Mk+a86HYPqoHppnDjhq+5PgJcEaPDwCojlXgoZeGaf6/HAztnKFodEkVYJrrOhl0Tw3NYwU83zqLAaaMLYWpRJiEwpev/6d6ukBwOsRSFxItQvHNRBFLHR7+z+dt20O0EHbGcUvfI4dJaJ/Nk/9nBFnQ9xPaOgUAj2CVB1un9egoNDmJdphzElfHaC4uxFa7zKM58QS2Lxxvlf+82+isPKRvGHbXjh1cXfoFVgaXnMqmgn96/9kFyB0vzP1NMJFF/KbXdX/yX7yupsQcMGCyhknaEza2T2OPIiSWhwHiThXCElxUSRNQXFq4f629YY7KMdqTGLEU8d+zpQVAasQQSmO+y6GWv51dtYCddxoNrEKfbGnf31Veq4Ifi24U1hz0BWB2UkCkOlolY2Ae4FlDZlg655DKakPeOn1UtkaMSrlwMhgl9Kz4X//1Jt2jea0yiAQJurT+tksh9TtaMHNRmd8kgz9SwC275AVuZMf+h2X73kT+AY67ceJBeKXSdyXSzqOEWDFxLyBOP/2EdwnCXI40p0l5WWzbxrYDIjvOiethzZguJfXoPZh89G4JZwbz/pyfwliJw2I1u2Xmit8YeYMkOD9ZKf7wZdr124HFf8uEj7HMRrFlxt2rnJGaLv9CzZubbaUzREdGebPP9kvbbqTw/iU6OEfCKYE8t6R0xJSZ+gUw1/AIip6sIukdRcXXGx2FPSCBLyYhNIZ72gRWNfEebiZSiMRbjLGUq7VTo8CooP4UAnuEn731mQKUiMmDE6kQiTSIE0boJw0YBI6m8BMiQyjY6okrhhGUzY3BSSecm3z86WSaMZiKyTR6t6qvns8UJeB/dKqCdadoS5NGmYdL/mgzOAb6WBj54GJq/NuZvUSjR30BNloexxYQlmwuEagAUAAdHZikQa3WVIx9Qh4JKgfI5sSm139E/4lLK0PEzXXxLj+lqAmozg35Wy4oVpScZaxuwFtLmnR6nnmhTbBlXWaACKS/jL0uy+5VR2b1Q8t+8i0c7QQ60uvm+k1FdqmiQnh/t2n2P0Iy/JnCsnpQus2Ij0rFRNEjIpoYVcoGAVElmpcAi3iqdqUsIaEjZiSML849M+YiHIAyNj4rUEfGArhvkQQPVVH1r5/djG1em8ZN3P5HUGfIIHeCpDXRR6RanEaD184BtULblQpQA20+ABRFhctrMhGdDVNT1x8WHzP/i7K3kV6VjeIQVitkwJ/uUFkwxuvutCmzt45V7XTU0EZDXnfzviLpT/tCbuL3jQbfYgrR2AdU33lBzA/neLd3cM4EDMpzbJ+V2CpcksOAjzFYdV8szcfqTIr9awF+ptDyLW2Pt0WOksonajta4HPVOXWpIS0Wc/TRC85rgzACgkf32Fp57CTS6Yu7Hzf7FKz90ZM8T799mlhkWEHza976tWTlIkCBmzL9RVA0uk9UifVvZxnGBMw8Tx5gbpmwhdpaDn+cMHLPUuokCJxlvKMQyHN9Dhlwst18w0/2ZyVbPonGCYF7hMPUKfmy50KZTpYCb/BexVv4RNtLEZn+LM/OMuB0Ze//T8haz4YJnrTxZ+lLvfmw24hgONRq7ntzFAVN4+xNpKUxZZXfQHxWWDWk5K57SeWtHftW5EHA1cvOzYXsl6X0sU3MdGr/1cCWTg6Lj/l1IeUEP115AS9BP2S7HB485c1nymAs3//FkWjXjkZDfdr+LXRZ1mfPg6QjTIbjOWqUMu5mYW1/SbJ69CdE0LYf+UNrmDW3ztcNeYg/hsq/aSnhC33Lif+AAA2u5AhRwMahxPnM28Pj3lxPApHgS7nxRzaMNr86lVOmbmhcm4uVvLl3PeecDFeyQg/UqhqO96C236Gm4BZDWaSZ3jz4OcrBdZTAqRVDsghHVAL3D0awLX7qKgcJE6/f7QON91yjLkmtX4qd8oGpdIcFNsq6nm/5vPRgJeoHJdwibmqmAxhR/745gx59+I5dPQ4YQd6hsHNRqoZQv6ca7zvempaW6hu4o8QDz8+z2BcX/f6h82doI3ww883BP0tzeXYCTcKbB4/8yB8Y2pmRpKKIxLmkOoRswBGwKaJOn8AjquXuiGtIuUzmoAYv0nkNdowwBFQk6VdS7KwZnSpbFGR8SbVBWt2NbQDUo3B43PsGR61WkNmCbGLNDtRdtxQD68cjaHNiZQWkRG4yt6oQLB78nVzFp4cysZbxhhCfi/cU9ObNk+FwXiPacv3LDKRlLu71S7UzOqrOP2hCNuabBlXWaAKeadJtrfFsk0iSBZEc10dXNIE+gwa4u1yDqnYggVIBTBCpvfR2XnMGVTUzdIPIqq2X6u4ezSVMEP23XRKlxZFZ3hBqnKA9i7BlYhbMlHgywGY8Fy83QQoAIzWtgG5tnyrfZPerzVKmkP60EKBlZs9fPRTImhXnwycWCe/MqAEadcsYy30FBAWL16hiCnipYhgPT8wIAyWLJQ99Po+pTKRA8VYNZbKGI0elZvTbdrtimyvlDjxj4BuY68NXEH7W66aFZumxWsU2IThv1YVakMp2avMKrh1F75Fz29odmdvof1uUQthun7rTUQFO9W5E88HOlNY+hnpFShwFX7b8iQ5lET5iD2Pj8zx6y+mhHNwcQEToaPdWBXepzGUoePDXx+uIXsW1mWUnnLRkbbPv/yWUE0I9cnFs6pBOWjVWxWz2GJ4yMeyKhFiGI/VbuTtrDcYywMm3WscmxC6neFXb+Vl4Sqh2rzqm1TJsVdyHrCANxK9ieAOOIu+VTdm+CnuX0WZbeYrTG10D0wJE3gscMe43H8QU3SrhBYqjnMRaVNNFqo33j5cBJlyaVS6BB43KefGIvv83dWInS8ov1h4mOrsRIm/5yhxltSrYqBkclWV5vBv8MgOsgg9KAjrbgOYWr/KE0qCySJ6IT8AKNs6h3q0dSX+7XvJ5w27eFVxKF1xJx4fcx55b0YfPXu/R2pCrYdfQt+E6u5a4CLFDx8usIZT2FDZh5QhPmEAfjiDRhZO9Thjtc1S9oCp4Rza/JcUuLqjkFqrsZaQK70z9QpbaqXB5lRKtLgI5ni7pZ+FjjC5FYCxneNT9dHn+9qj252ro4e4YagTwXTkYv5TFw9xF+zknUFcMWCsHlMp3Cv0zds8asQDxz78LDRQTRz5SAZazMwR2Goa9QY9Exq/M5tts7wsnA6gn3IT4+EAT495l7rXsptb8IFy8b0V4eNQl8iT1JHRnN4BJbmFELnmxskP5Rxmxq6PvXwJbsQlc24bk0WKAh0noIeqC7foweoIBOZ1WS27ng/JgHJXQp4igIgSJSmTotAxaAftV4gNCdGNkZaz2E2U9iwQ6rjNa6716B6KduDj3ACWJTGDPWCDZUrb4/qVzsEaFxVSZpwFMlRaIYDDpQIkcYaZRCGoRVlClZimhxasDpDh80XFhmQJ8bqui9lCxgPWQlcHf1bFAB34dKrxcNFElY7S6o1Cq89jkXSFL8Z8ALR6Y1x6oAmmj+j87fT0KMyMMfEHBQ6ZzWOXgjjUa6hPn4XsqfSdL9X1jrCfteh1kR3W8eocOSVTPYbTSGfsC1bjgAKJZcQQEBsXN2QKLbpoUzwxlIjhZZAFKEUV3qGwCsxZandSZFewXZk0rvu13yyEK3AFfH9pLcA9ZQYdJbgH/uHn8BdoTsBC6cSZr1BDs3OvY6CpewnqI4IR0SPOk3rt/eLo3olChypMuufuBVDXzHfXeadjT6ZgwT0cIDguJLP1Ee4slC6sJWwSDBASechQOr9TLqiO5dLVrEUhRea4nzIQ7ZfLF49IE1QyJ/GQWQd4Q3NgzRTNLdOdOqevIuVUFK1O6WdNj3DZtQALpO2hYjGd0Pjez1gV98kzOqLKEnoDj3gqG6+6Qx2qUCptHCyy/1b9jTZK8SfPlwml9yEHLFMfr4M48eZh+RhLOOHm+3zxl1XEUDhl12ppzEvH/kb2u11rVzTxt2+2LthhnXRp8rL+FKW5/1XyAY/NmT/rD0x5M53E8oq7y4EW1DwiFc3HRiXDpq7p3LsEh5458c3z74P853d3YAu+VXIcJSA83j2trCA+bEcIWcgQ04kM9mvyD83WZftRYOU8fKESqxJ6Tk0nZuoZ2pYjKAUX2cPKcpAr1Rw6bVLBHDOr28aje1rbPgRYR7Shx22jHh5oanq3vguTci/4Y0g6COwOiIIGJ1ETm1YJqEvCdXFnKE+5CfHwgeAfdkvTc9HtVxbrXsptbQnDQOD49OmqwZaxxvch0U7Ze4U/0GyyoyvOpRe1puPhl2luRNzFbbteAK3jqx2whEGFEMHPBMTgY9j7x7XiRW1nmf8hpKr/p9A/ON0yjiBjRoXPi0A/arxAZsBVkc9yp09y4q4OEYYuapx5CUwTuPcAjf6eE/ONwj+Wx9ZiCY8hvbg+Cf0408e7m2VD9eOBODfn6mABHwFdmFey2+WfkEJ+fVQBWRiueV8JIEvE3ZQfFGYRO4qS+uznHQrz6z0yWw/0Kfj8DObAFS3583o/g5o/xHx92vsk+n/LDSJl8LbwhCkEl0ZeJ4I6/oRwDNwUFEZ0zgsYe9NuB/JkwHWjKpO3jRKZ2G/Ne9smljhOdI38sLvObO5jsuZeeHQnnrQ7NGVTSd7KAOK1IjhYlEcLz9mHi3G5BW4RiWkWP7VBcwSDl4uoGMaGqiNQo3sr9Mf7c/51ppMEeC8j6x7HFBIrqiJYBLkfA6+EhKBloUjNsKLv7lvPKXHQZxoKgI5JJmAw07AI3qE4iXMJ271Quxhh6359pqA0UdmfXGLBHtqF/CNKai+4KZ9q0S9Uk9Jq4T0G9CP7e0fC74kvAj9HATz57HGM0Enb1zmb+GaoiYM8mb3q+pJYNOziyXZJp1dQYLaTwy49qmfvY6snbugzVKnS9/m4Ha9EtpNHUa/dghTT1ZdTzD7iy2TI7blCZWO+UOgKvu7EKeEGMwxoUIolQOEAnFuBomhO9vjkjoCFtyMY3wHLx1l3jD9+bZJWSohoQKfSv4KJcu6/DLuGsCuZJo5gmjawqGPdmFS1oL556SNQQ/rF9hSliY9JAGdVnAMSax4IDJGR2F5lQ0M8K7LxpCMMnbO8LJwOoJ9yE+PhAE+PeZe617KbW/CBcvG9FdhBfonUI9SR0ZzcYgRcPi3OCOKh9a0VfgKMErmGg9dqUo5nMuznpwnf0KZAHWdPYlArCuyDNAYZGlBZa6DMllkMJ7UpjuJ0GhBBYTf+EmFtkJ8BCdPGRWCT4+H7wva2LPnC2HIGpFpwnJLQ6mR59H9ZIALw07MOi61iMFDz24XSy9kXhvxepWtIbw8oNICn8VVUVjwwXVxkZS54/UR8Xr+85Y/jE8Ohn4fAtl99TSaeJLjUoT0kL7h/G4LV2gFPZx+bQvvEuRSGZjNOvhlEtvARJZ1TwWt88++oeBxTAEd6Gj9Za2Hvn7H9khEjGTxEaLpe3Tfp7tFtVaesCGpS79Qi/yz2araGmBmsBPWu05VSUkv5gKMw/QDrSuM40eF45o30JAgTRbG/vW0qi5gJeblv0c0ztlFSrukVV1VLiV5wezclzqj+yZck5zKYntLHfbhCmR2YgNSu02pbyGvX2+2U5AEZhG4PhG/BmaOItx8UYGk1V1kBe2NFXDCKvaQ+LjIX2Kn4KYRUCXlb8aIrIiFoWN/AAINcIhQv2jO2Pfpck/NWf9MhzNXmD4VHbrMeIWyvVqp0Wg6V4skSqzUm0RhRwFtNslZ46KSY39oybOFETjl/495UuPHbI0ir8hsBmZ2QkvaYy/vxyiWDiZTXeUTzdLSFc4cURgXOtN2hVBHtjuUSisG8S85UqlyMXGqJxc0LE62ZinLP62QLGhFPqEdLRgrVd5gLaAXMOg8A1QpfrCVXDzcrDdYjxUv3gB463k8rCEUIPdzf7CY7w+/XxSOeZpeq6v22lzqDnr53lVAg+KdLPMoQdO9zzHok/f8unykBmVD97oS8rQz8N2YTwWYSYiq+xrCtAcxhRYNHnvb8owb8oxpy0r8ovDeOVr8yrJNKtz0e1XC3VvEZxNxtg1Z+f4ev6HyZVz0RRe3iSZYPSUfPhQwUYFMCASL+BAcxUM3r8B09A1QkMzJlSL4DSkxwXzJmjKIJ8MfCDKpF3zaFv3AdjWQXrAI2ietts4BY1dXNC/BZUeADmfRrSIF7PCfdBy6/z/P4Ou+M2asnbfhDV1inRCFjtrRruoXnCEutiocCOiLGmBk8EmijqV7Mh9wVSOYe/3Mf57XKfDQE3n76rnag2i9AFpT80LB4pLd9JzMhwHJ7Tciy5/uJpI9I4cl7OhVn9mn3BcxGKV6MOKi86SyvFDvF6RGLrVp0b7/ZWbHOs2q9n3BN6+TrBYcjuvBsUeajMifW5190DBDPe6wnpF3steI4Xn7MPFuiCfIf13OhbCUQ/ZxxB35DVd2gDyUlivxthSGmfwb67cYm1xBSH3aCD/iesOUzQUUsiPbJBiJgO1Uw6wY8TbGlSEK8heMnUovHvFbMYLOmUze2Daj4I02rfUCQG5si5DJQnM5BBely45uDMAukp68Ng6J8HLO6Y8dbLGvVzvnnabrZA5rynnMZ/whD1ykiSJ8S9XIhIWQWjjkk5eixBOgG+UFlGDLO6PKZOhO9vgExM5qF4a1qO+aQhwyY+k4QLo9PScR17KnnsA3X8YNv9ezRbA9lfYv4NDSJvIxb0qj1mYCxf1f738pQIaJ+z7hWodjTznAva4Serle/6otXYT1vkqBzNdq/3IQr1jNmqnKHo6xdGYhU3Oo4cz6k0kTRlNe5DSesZgfB8QECwRjga2ycuGvJXku5k+s7CwMVvMnQSYbsEgoJLduIzIkclfRGJo/lMgyp1/TxXX7Xiy6Rn1wz2T/oyX5FAv40LOMePv6uf8N5XbC4s1//q0edUtVZvbxI9vYpUkPocI1nSVaKKzqtviNYQQ0ZC4x/RpKa5EDqGTaIVzQrwLAlUu0zWDr8DiHIIhlFA4tQGPxWOHeb5w3TPQwmJJl69cv2iDs54ASAvnTLoN44hHAkj0AILQTQj4azEUMNz5Y1AjW5ownbD1VDtF37mPAsNeXRf8BUwxiKTRDpMAA9YGZSVK6i3gGz3L7DszkT22rXSvKd8l9KnfDqBWkeN3P0Nxl6Esl1zPvM2NO10xrj1X3SlKMBm8B4///cGiibyrxy6BeIlRJY6JYTE2cctuLYaYOS69zC1+EMH73WoHXmA6Niiubyuzj17WXEGhIwjgq8HLE+T2gg27umQkGKiXRixEa3ZnMJgccKGwBWYVoMS4JjlJ2+ry1KvA/tE8+3j6NiXMqgj94NwCe4i5eGWgzoqp1nECItSzwOXzG+8K9S2wccZG9pdsL1wa8IPM+xpJ6a9qHwN4JoHDiVxgEvPTY/o8AzNCwQ4Xq/eaCswFB5Rr7yb1zMP+TnxYpsOH8KjO9ezPPTiMwNJb04M7W3VHoPND6I9YAbPqS/R3vTEgaV0ruAHXXkOgeAeUyKXZMID2Ri6Ow8MiOsOH3smU0F/3zvhgENZR6DzScB9oyBIGQvl88KvazWMuJQeNHD6kYPhNoUPPEidhtiheIS0sg9x43GxLlwnuo6GTHCB6FQ4EUMk95efBDT5ndg+ypfk1JXh29Ph/mpZjqdagd3JLxylMGSSTbaUjOFywJcJ3yehXgy9cvqDCA5pCSe1VuNs5bpwgmapFN5RFxY3uzV0nabdCUXxxtT2rv0J6mPWexHbjUQAHoVdYECbILrOY9CQZUSGpxUeO9iE6rJQOQpqlu5Rws8mhpyUEqbGt2DwEX4YhcznI2XWaF0zrgaGBIWDp4gUK8jrrJGXMJNqIF2SlrNPppRB/qBLAiVYTk1QWQdNMW5CWUUC0EkEfqoyGfTududx3Zvl+UlH6pPC76B7t0d/IUCjdVDNzx9TdjUiQUh2sc2TKaAAqVW2gLlwm2Ly7O2hHjLPtMGOn+x2VYqqlV7+RjQBUaIdSiyApPhlmQuMZlprcc41NhbFlSg+Ks/TrM+TmyBdXuooWgbsqbVoU/9+x2e81F1qCUCiBq5SdqpMROKkaEC6Q7Dco7qBCcWslLi71Pkv2cVfAZskKYEmo0YghEnILr0F3FbNciXVM0saU+TjnyThbVkIUy0G92FogpBZL4xQ4Ab6E/bsdLMB9EGz2/m0qKAa2ph2pGsZEKH2UpCmvdj8OWzN4M6iCZHlkMe5fAG4Xf5q/chKNFE8ELAFZhWZZ2hNN0ewR9qvK7L3MfjKBQN3owa9sv5sIs0hZKvA3LcQjlQPviadZg5ZJgI02lxS7M7123J7mZ8h7zJWhWT18VectpceqLvMoCg1MdiNp2pnKT15pwJ08faounRpOZ1gVhTdXib3rgtmFBu/0fPIVLBec02M1acsyUkFs3K/kFB25RVvlrul4MCMyDcYc/X3LGe5tyaoBXVKckjhvj3i14FJLG9SVn3RrFLMKsWs9oP5Rn64QaXYQScQF2oCxoe37q72lVzR8rDAgdrcYVqCw9Hjjcjxa5cGlCsULmQibmSXAWmhD5UVpdozDG6CekXTlyRp2ZX1O8gBTXqK3ULbwm52YMwsLMAVFZADmCYwnVglze7fWi6SzqalTmz5TgPhWfpcdb0Bdr2IV0NhHqFIqrfMb7t56L9OoMRMsWpNkXeHjIcwOlKbVo+4dKMMlkS53tcuSo6Rg4ri0iwEJ13KE+iy3w7FONqAi0Q1LZvorfGL2iI4kdTdwM0tNILyKMqZUiGYCcAoKxSJAHUjC9qWocuGDovmA1DAAvBm5O6zj3BgYmd21njKk57Y5GrEgj+aNGydpdy28mPAU7pvd/q260sNGzl3OAAADDq8m+ashMHipVG41mSGd/LXEIYOVzxyH7H97JMy6Un9fpYarfhm4r8ClkXot19fV6c5O6bFz9WlZAAoHhv0ngcEfoMVes/mvC52Z49zkfNNvPVJ4zJ2CZqjnuYBNwcbtYvbO7ezIgmbwCz9D39JE1Ov+ORBRAgteuYillQ7e82gMfEU+2Hd3uQ4kgHCu8DfVSeTRBkFPAf9E3BttW5lowOn2LgmvAO7M9uAsBWLwAyHVlrBCFGW3jMApL6GLN3SIm4bqizDdUIpVcubEU7ojJz3sI4C53lhH/ntO4ejY2kqCJUMQv+ej8JiaCK7dbANvCFM4QRaI5aI/ectxtm4dLeMn7OMq0mbFN4RHYqAyEEtyl4KrpE0Ik025y4Vo7sqH7P+NX1GC2OmjY0CWCAAA==","data:image/webp;base64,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"]};
(() => {



// Both gears use one top-aligned design rectangle. Keep its proportions on resize.
function gearFrame(width,height,phone){
 const aspect=phone?0.5:16/9;
 const w=Math.min(width,height*aspect);
 return {w,h:w/aspect,left:(width-w)/2};
}
function centerGear(group,object,settings,index,width,height,unit,frame){
 if(!settings.freeXY)return;
 const target=object.position.clone().applyQuaternion(group.quaternion);
 target.x=((index?settings.littleX:settings.x)/100-.5)*frame.w/unit-group.position.x/unit;
 target.y=(height*.5-(index?settings.littleY:settings.y)*frame.h/100)/unit-group.position.y/unit;
 object.position.copy(target.applyQuaternion(group.quaternion.clone().invert()));
}
function sprayLayout(scene,o){
 let el=scene.querySelector('.sprayTag');
 if(!el){el=document.createElement('span');el.className='sprayTag';el.setAttribute('aria-hidden','true');scene.append(el)}
 scene.dataset.spray=o.sprayOn?'yes':'no';
 el.hidden=!o.sprayOn;
 if(!o.sprayOn)return;
 if(!el.dataset.ready){
 const ink=o.sprayColor,paper=document.createElement('canvas');paper.width=1500;paper.height=680;
 const ctx=paper.getContext('2d');
  let seed=218;
 const random=()=> (seed=seed*16807%2147483647)/2147483647;
 const strokes=['M85 570 Q145 350 233 176 L293 554','M118 417 L294 372',
 'M360 563 L352 189 Q555 110 482 241 Q450 287 351 340 L543 557',
 'M671 208 C551 96 446 690 695 487','M715 155 L781 542 M748 354 L903 310 M897 123 L930 521',
 'M985 107 Q975 290 1012 510','M1054 135 L1163 495 Q1204 309 1256 93',
 'M1412 103 L1297 138 Q1263 345 1293 502 L1423 439 M1287 311 L1395 265'];
 ctx.fillStyle=ctx.strokeStyle=ink;ctx.lineCap=ctx.lineJoin='round';
 for(const d of strokes){
   const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',d);
   for(const [blur,width,opacity] of [[25,54,.48],[6,32,.96]]){
     ctx.filter='blur('+blur+'px)';ctx.globalAlpha=opacity;ctx.lineWidth=width;ctx.stroke(new Path2D(d));
   }
   ctx.filter='none';
   const length=path.getTotalLength();
   for(let i=0;i<length;i+=2){
     const p=path.getPointAtLength(i);
     for(let j=0;j<25;j++){
       const a=random()*6.283,r=Math.sqrt(-Math.log(random()))*45;
       ctx.globalAlpha=random()*.54;ctx.fillRect(p.x+r*Math.cos(a),p.y+r*Math.sin(a),2,2);
     }
   }
 }

 const mask='url('+paper.toDataURL()+')';
 Object.assign(el.style,{maskImage:mask,webkitMaskImage:mask,maskSize:'100% 100%',webkitMaskSize:'100% 100%',aspectRatio:'1500/680'});
 el.dataset.ready='1';
 }
 Object.assign(el.style,{backgroundColor:o.sprayColor,width:o.sprayW+'%',right:o.sprayR+'%',top:o.sprayY+'%',opacity:o.sprayAlpha/100,transform:'rotate('+o.sprayTilt+'deg)',filter:'blur('+o.sprayBlur+'px)'});
}
function ringStyle(mat,settings,k,radius){
 const data=mat.userData;
 data.arcSize.value=radius;
 data.arcParams.value=[k,settings.ringWidth,settings.ringOpacity/100];
 const hex=settings['ringColor'+k];
 data.arcColor.value=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
}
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
    if (!w || !h) return;const frame=gearFrame(w,h,m);
    for(const k of ["x","y","freeXY","littleX","littleY","sprayOn","sprayColor","sprayW","sprayR","sprayY","sprayAlpha","sprayTilt","sprayBlur","text", "subtitle", "layout", "font", "weight", "space", "ink", "subweight", "tracking", "subink", "indent", "leading", "subgap", "metalTitle", "dx0", "dy0", "dx1", "dy1", "gap", "size", "zoom", "camX", "camY"])s[k]=SETTINGS[m?"m"+k:k];
    sprayLayout(A,s);A.style.setProperty("--noise",noise());
    if (config.poster) {
      Object.assign(I.style,{objectFit:"fill",width:frame.w+"px",height:frame.h+"px",left:frame.left+"px",top:"0px",transform:"none"});
      if (I.getAttribute("src") !== config.poster[+m]) I.src = config.poster[+m];
      I.style.filter = effects();
    }
    if (!render) return;
    let dpr = Math.min(devicePixelRatio, { 높음: 2, 보통: 1.4, 낮음: 0.85 }[s.quality] || (m ? 1.2 : 1.5));
    if (render.getPixelRatio() != dpr) render.setPixelRatio(dpr);
    if(render.domElement.width!==Math.floor(w*dpr)||render.domElement.height!==Math.floor(h*dpr))render.setSize(w,h,false);
    cam.left = -w / 2;
    cam.right = w / 2;
    cam.top = h / 2;
    cam.bottom = -h / 2;
    cam.updateProjectionMatrix();
    let unit = (m ? frame.w * s.mscale : frame.h * s.scale) * 5e-3 * s.zoom, r = s.n1 / s.n0 * s.size / 100, dist = 1 + r + s.gap / 100, a = (m ? s.mangle : s.angle) * rad;
    world.position.set(frame.w * (s.x / 100 - 0.5), h*.5 - frame.h*s.y/100, 0);
    world.rotation.set(s.camX * rad, s.camY * rad, 0);
    world.scale.setScalar(unit);
    parts.forEach((g, i) => {
      let ratio = i ? r : 1;
      g.position.set(i * dist * Math.cos(a) + s["dx" + i] / 100, i * -dist * Math.sin(a) - s["dy" + i] / 100, s["dz" + i] / 100);
      centerGear(world,g,s,i,w,h,unit,frame);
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
      ringStyle(mats[i][0],s,i,unit*(i?r:1));mats[i][0].userData.axis.set(v.x, v.y);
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
    mat.userData.axis = axis;mat.userData.arcSize={value:null};mat.userData.arcColor={value:null};mat.userData.arcParams={value:null};
    mat.userData.gloss = { value: 0 };
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.arcSize=mat.userData.arcSize,shader.uniforms.arcColor=mat.userData.arcColor,shader.uniforms.arcParams=mat.userData.arcParams,shader.uniforms.gearTint = mat.userData.tint;
      shader.uniforms.axisPos = { value: axis };
      shader.uniforms.gloss = mat.userData.gloss;
      shader.fragmentShader = "uniform float arcSize; uniform vec3 arcColor,arcParams; uniform float gearTint; uniform vec2 axisPos; uniform float gloss;\n" + shader.fragmentShader.replace("#include <opaque_fragment>", `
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
 float arcR=length(delta)/max(.001,arcSize);
 float gapArc=arcParams.x>.5?min(abs(arcR-.686),abs(arcR-.245)):min(abs(arcR-.865),abs(arcR-.895));
 float arcLine=1.-smoothstep(.03,1.,gapArc/max(.00001,arcParams.y*fwidth(arcR)));
 gl_FragColor.rgb=mix(gl_FragColor.rgb,arcColor,arcLine*arcParams.z);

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
