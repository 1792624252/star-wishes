/*! Three.js 0.160.0 and included examples
The MIT License

Copyright © 2010-2023 three.js authors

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

*//**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ro="160",cr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ur={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Id=0,hl=1,Ud=2;var Zh=1,Nd=2,mi=3,ei=0,xt=1,Tt=2;var gi=0,Dr=1,$i=2,cl=3,ul=4,Dd=5,Yi=100,Od=101,Bd=102,dl=103,pl=104,Fd=200,zd=201,Hd=202,kd=203,Vn=204,Wn=205,Gd=206,Vd=207,Wd=208,Xd=209,jd=210,qd=211,Yd=212,Zd=213,Jd=214,Kd=0,Qd=1,$d=2,ms=3,ep=4,tp=5,ip=6,rp=7,Jh=0,ap=1,sp=2,Pi=0,Kh=1,Qh=2,$h=3,ws=4,np=5,ec=6;var tc=300,zr=301,Hr=302,Xn=303,jn=304,Ts=306,pa=1e3,Jt=1001,qn=1002,Pt=1003,ml=1004;var nn=1005;var Gt=1006,op=1007;var ma=1008;var Li=1009,lp=1010,hp=1011,ao=1012,ic=1013,Ri=1014,Ci=1015,vi=1016,rc=1017,ac=1018,Ji=1020,cp=1021,Kt=1023,up=1024,dp=1025,Ki=1026,kr=1027,pp=1028,sc=1029,mp=1030,nc=1031,oc=1033,on=33776,ln=33777,hn=33778,cn=33779,fl=35840,gl=35841,vl=35842,_l=35843,lc=36196,xl=37492,yl=37496,Ml=37808,bl=37809,Sl=37810,El=37811,wl=37812,Tl=37813,Al=37814,Rl=37815,Cl=37816,Pl=37817,Ll=37818,Il=37819,Ul=37820,Nl=37821,un=36492,Dl=36494,Ol=36495,fp=36283,Bl=36284,Fl=36285,zl=36286;var fs=2300,gs=2301,dn=2302,Hl=2400,kl=2401,Gl=2402;var hc=3e3,Qi=3001,gp=3200,vp=3201,cc=0,_p=1,Vt="",dt="srgb",_i="srgb-linear",so="display-p3",As="display-p3-linear",vs="linear",rt="srgb",_s="rec709",xs="p3";var dr=7680;var Vl=519,xp=512,yp=513,Mp=514,uc=515,bp=516,Sp=517,Ep=518,wp=519,Wl=35044;var Xl="300 es",Yn=1035,fi=2e3,ys=2001,ir=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jl=1234567,Or=Math.PI/180,fa=180/Math.PI;function rr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+"-"+Et[t&255]+Et[t>>8&255]+"-"+Et[t>>16&15|64]+Et[t>>24&255]+"-"+Et[i&63|128]+Et[i>>8&255]+"-"+Et[i>>16&255]+Et[i>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function pt(e,t,i){return Math.max(t,Math.min(i,e))}function no(e,t){return(e%t+t)%t}function Tp(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Ap(e,t,i){return e!==t?(i-e)/(t-e):0}function ha(e,t,i){return(1-i)*e+i*t}function Rp(e,t,i,r){return ha(e,t,1-Math.exp(-i*r))}function Cp(e,t=1){return t-Math.abs(no(e,t*2)-t)}function Pp(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Lp(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Ip(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Up(e,t){return e+Math.random()*(t-e)}function Np(e){return e*(.5-Math.random())}function Dp(e){e!==void 0&&(jl=e);let t=jl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Op(e){return e*Or}function Bp(e){return e*fa}function Zn(e){return(e&e-1)===0&&e!==0}function Fp(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Ms(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function zp(e,t,i,r,a){let s=Math.cos,n=Math.sin,o=s(i/2),l=n(i/2),h=s((t+r)/2),c=n((t+r)/2),u=s((t-r)/2),d=n((t-r)/2),m=s((r-t)/2),g=n((r-t)/2);switch(a){case"XYX":e.set(o*c,l*u,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*g,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*g,o*h);break;case"ZYZ":e.set(l*g,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Pr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Rt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Ii={DEG2RAD:Or,RAD2DEG:fa,generateUUID:rr,clamp:pt,euclideanModulo:no,mapLinear:Tp,inverseLerp:Ap,lerp:ha,damp:Rp,pingpong:Cp,smoothstep:Pp,smootherstep:Lp,randInt:Ip,randFloat:Up,randFloatSpread:Np,seededRandom:Dp,degToRad:Op,radToDeg:Bp,isPowerOfTwo:Zn,ceilPowerOfTwo:Fp,floorPowerOfTwo:Ms,setQuaternionFromProperEuler:zp,normalize:Rt,denormalize:Pr},Q=class dc{constructor(t=0,i=0){dc.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(pt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),s=this.x-t.x,n=this.y-t.y;return this.x=s*r-n*a+t.x,this.y=s*a+n*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class pc{constructor(t,i,r,a,s,n,o,l,h){pc.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,l,h)}set(t,i,r,a,s,n,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=s,c[5]=l,c[6]=r,c[7]=n,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],m=r[5],g=r[8],v=a[0],f=a[3],p=a[6],_=a[1],x=a[4],y=a[7],L=a[2],b=a[5],C=a[8];return s[0]=n*v+o*_+l*L,s[3]=n*f+o*x+l*b,s[6]=n*p+o*y+l*C,s[1]=h*v+c*_+u*L,s[4]=h*f+c*x+u*b,s[7]=h*p+c*y+u*C,s[2]=d*v+m*_+g*L,s[5]=d*f+m*x+g*b,s[8]=d*p+m*y+g*C,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*n*c-i*o*h-r*s*c+r*o*l+a*s*h-a*n*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*n-o*h,d=o*l-c*s,m=h*s-n*l,g=i*u+r*d+a*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(a*h-c*r)*v,t[2]=(o*r-a*n)*v,t[3]=d*v,t[4]=(c*i-a*l)*v,t[5]=(a*s-o*i)*v,t[6]=m*v,t[7]=(r*l-h*i)*v,t[8]=(n*i-r*s)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,s,n,o){let l=Math.cos(s),h=Math.sin(s);return this.set(r*l,r*h,-r*(l*n+h*o)+n+t,-a*h,a*l,-a*(-h*n+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(pn.makeScale(t,i)),this}rotate(t){return this.premultiply(pn.makeRotation(-t)),this}translate(t,i){return this.premultiply(pn.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pn=new qe;function mc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Hp(){let e=bs("canvas");return e.style.display="block",e}var ql={};function ca(e){e in ql||(ql[e]=!0,console.warn(e))}var Yl=new qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Zl=new qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ia={[_i]:{transfer:vs,primaries:_s,toReference:e=>e,fromReference:e=>e},[dt]:{transfer:rt,primaries:_s,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[As]:{transfer:vs,primaries:xs,toReference:e=>e.applyMatrix3(Zl),fromReference:e=>e.applyMatrix3(Yl)},[so]:{transfer:rt,primaries:xs,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Zl),fromReference:e=>e.applyMatrix3(Yl).convertLinearToSRGB()}},kp=new Set([_i,As]),tt={enabled:!0,_workingColorSpace:_i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!kp.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,i){if(this.enabled===!1||t===i||!t||!i)return e;let r=Ia[t].toReference,a=Ia[i].fromReference;return a(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return Ia[e].primaries},getTransfer:function(e){return e===Vt?vs:Ia[e].transfer}};function Br(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function mn(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var pr,fc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pr===void 0&&(pr=bs("canvas")),pr.width=e.width,pr.height=e.height;let i=pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=pr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Br(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Br(t[i]/255)*255):t[i]=Br(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gp=0,gc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=rr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,n=r.length;s<n;s++)r[s].isDataTexture?a.push(fn(r[s].image)):a.push(fn(r[s]))}else a=fn(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function fn(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?fc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vp=0,ai=class us extends ir{constructor(t=us.DEFAULT_IMAGE,i=us.DEFAULT_MAPPING,r=Jt,a=Jt,s=Gt,n=ma,o=Kt,l=Li,h=us.DEFAULT_ANISOTROPY,c=Vt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=rr(),this.name="",this.source=new gc(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=n,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(ca("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Qi?dt:Vt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case Jt:t.x=t.x<0?0:1;break;case qn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case Jt:t.y=t.y<0?0:1;break;case qn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ca("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dt?Qi:hc}set encoding(t){ca("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Qi?dt:Vt}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=tc;ai.DEFAULT_ANISOTROPY=1;var at=class vc{constructor(t=0,i=0,r=0,a=1){vc.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=this.w,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a+n[12]*s,this.y=n[1]*i+n[5]*r+n[9]*a+n[13]*s,this.z=n[2]*i+n[6]*r+n[10]*a+n[14]*s,this.w=n[3]*i+n[7]*r+n[11]*a+n[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,s,n=t.elements,o=n[0],l=n[4],h=n[8],c=n[1],u=n[5],d=n[9],m=n[2],g=n[6],v=n[10];if(Math.abs(l-c)<.01&&Math.abs(h-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+m)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let p=(o+1)/2,_=(u+1)/2,x=(v+1)/2,y=(l+c)/4,L=(h+m)/4,b=(d+g)/4;return p>_&&p>x?p<.01?(r=0,a=.707106781,s=.707106781):(r=Math.sqrt(p),a=y/r,s=L/r):_>x?_<.01?(r=.707106781,a=0,s=.707106781):(a=Math.sqrt(_),r=y/a,s=b/a):x<.01?(r=.707106781,a=.707106781,s=0):(s=Math.sqrt(x),r=L/s,a=b/s),this.set(r,a,s,i),this}let f=Math.sqrt((g-d)*(g-d)+(h-m)*(h-m)+(c-l)*(c-l));return Math.abs(f)<.001&&(f=1),this.x=(g-d)/f,this.y=(h-m)/f,this.z=(c-l)/f,this.w=Math.acos((o+u+v-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wp=class extends ir{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(ca("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Qi?dt:Vt),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ai(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new gc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Wp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_c=class extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xp=class extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var At=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,n){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[s+0],d=a[s+1],m=a[s+2],g=a[s+3];if(n===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(n===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(c!==g||o!==u||l!==d||h!==m){let v=1-n,f=o*u+l*d+h*m+c*g,p=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let y=Math.sqrt(_),L=Math.atan2(y,f*p);v=Math.sin(v*L)/y,n=Math.sin(n*L)/y}let x=n*p;if(o=o*v+u*x,l=l*v+d*x,h=h*v+m*x,c=c*v+g*x,v===1-n){let y=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=y,l*=y,h*=y,c*=y}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,s){let n=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[s],u=a[s+1],d=a[s+2],m=a[s+3];return e[t]=n*m+h*c+o*d-l*u,e[t+1]=o*m+h*u+l*c-n*d,e[t+2]=l*m+h*d+n*u-o*c,e[t+3]=h*m-n*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,n=Math.cos,o=Math.sin,l=n(i/2),h=n(r/2),c=n(a/2),u=o(i/2),d=o(r/2),m=o(a/2);switch(s){case"XYZ":this._x=u*h*c+l*d*m,this._y=l*d*c-u*h*m,this._z=l*h*m+u*d*c,this._w=l*h*c-u*d*m;break;case"YXZ":this._x=u*h*c+l*d*m,this._y=l*d*c-u*h*m,this._z=l*h*m-u*d*c,this._w=l*h*c+u*d*m;break;case"ZXY":this._x=u*h*c-l*d*m,this._y=l*d*c+u*h*m,this._z=l*h*m+u*d*c,this._w=l*h*c-u*d*m;break;case"ZYX":this._x=u*h*c-l*d*m,this._y=l*d*c+u*h*m,this._z=l*h*m-u*d*c,this._w=l*h*c+u*d*m;break;case"YZX":this._x=u*h*c+l*d*m,this._y=l*d*c+u*h*m,this._z=l*h*m-u*d*c,this._w=l*h*c-u*d*m;break;case"XZY":this._x=u*h*c-l*d*m,this._y=l*d*c-u*h*m,this._z=l*h*m+u*d*c,this._w=l*h*c+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+n+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(s-r)*d}else if(i>n&&i>c){let d=2*Math.sqrt(1+i-n-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+l)/d}else if(n>c){let d=2*Math.sqrt(1+n-i-c);this._w=(a-l)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-n);this._w=(s-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+s*n+r*l-a*o,this._y=r*h+s*o+a*n-i*l,this._z=a*h+s*l+i*o-r*n,this._w=s*h-i*n-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,n=s*e._w+i*e._x+r*e._y+a*e._z;if(n<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,n=-n):this.copy(e),n>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let o=1-n*n;if(o<=Number.EPSILON){let d=1-t;return this._w=d*s+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,n),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=s*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class xc{constructor(t=0,i=0,r=0){xc.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Jl.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Jl.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[3]*r+s[6]*a,this.y=s[1]*i+s[4]*r+s[7]*a,this.z=s[2]*i+s[5]*r+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=t.elements,n=1/(s[3]*i+s[7]*r+s[11]*a+s[15]);return this.x=(s[0]*i+s[4]*r+s[8]*a+s[12])*n,this.y=(s[1]*i+s[5]*r+s[9]*a+s[13])*n,this.z=(s[2]*i+s[6]*r+s[10]*a+s[14])*n,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,s=t.x,n=t.y,o=t.z,l=t.w,h=2*(n*a-o*r),c=2*(o*i-s*a),u=2*(s*r-n*i);return this.x=i+l*h+n*u-o*c,this.y=r+l*c+o*h-s*u,this.z=a+l*u+s*c-n*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a,this.y=s[1]*i+s[5]*r+s[9]*a,this.z=s[2]*i+s[6]*r+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,s=t.z,n=i.x,o=i.y,l=i.z;return this.x=a*l-s*o,this.y=s*n-r*l,this.z=r*o-a*n,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return gn.copy(this).projectOnVector(t),this.sub(gn)}reflect(t){return this.sub(gn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(pt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,r=Math.sqrt(1-t**2);return this.x=r*Math.cos(i),this.y=r*Math.sin(i),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new w,Jl=new At,xi=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,n=a.count;s<n;s++)e.isMesh===!0?e.getVertexPosition(s,qt):qt.fromBufferAttribute(a,s),qt.applyMatrix4(e.matrixWorld),this.expandByPoint(qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,qt),qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Na.subVectors(this.max,ta),mr.subVectors(e.a,ta),fr.subVectors(e.b,ta),gr.subVectors(e.c,ta),bi.subVectors(fr,mr),Si.subVectors(gr,fr),Gi.subVectors(mr,gr);let t=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Gi.z,Gi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Gi.z,0,-Gi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Gi.y,Gi.x,0];return!vn(t,mr,fr,gr,Na)||(t=[1,0,0,0,1,0,0,0,1],!vn(t,mr,fr,gr,Na))?!1:(Da.crossVectors(bi,Si),t=[Da.x,Da.y,Da.z],vn(t,mr,fr,gr,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hi=[new w,new w,new w,new w,new w,new w,new w,new w],qt=new w,Ua=new xi,mr=new w,fr=new w,gr=new w,bi=new w,Si=new w,Gi=new w,ta=new w,Na=new w,Da=new w,Vi=new w;function vn(e,t,i,r,a){for(let s=0,n=e.length-3;s<=n;s+=3){Vi.fromArray(e,s);let o=a.x*Math.abs(Vi.x)+a.y*Math.abs(Vi.y)+a.z*Math.abs(Vi.z),l=t.dot(Vi),h=i.dot(Vi),c=r.dot(Vi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var jp=new xi,ia=new w,_n=new w,yi=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_n.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(_n)),this.expandByPoint(ia.copy(e.center).sub(_n))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new w,xn=new w,Oa=new w,Ei=new w,yn=new w,Ba=new w,Mn=new w,Ma=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){xn.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(xn);let a=e.distanceTo(t)*.5,s=-this.direction.dot(Oa),n=Ei.dot(this.direction),o=-Ei.dot(Oa),l=Ei.lengthSq(),h=Math.abs(1-s*s),c,u,d,m;if(h>0)if(c=s*o-n,u=s*n-o,m=a*h,c>=0)if(u>=-m)if(u<=m){let g=1/h;c*=g,u*=g,d=c*(c+s*u+2*n)+u*(s*c+u+2*o)+l}else u=a,c=Math.max(0,-(s*u+n)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(s*u+n)),d=-c*c+u*(u+2*o)+l;else u<=-m?(c=Math.max(0,-(-s*a+n)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=m?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(s*a+n)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=s>0?-a:a,c=Math.max(0,-(s*u+n)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(xn).addScaledVector(Oa,u),d}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let i=ci.dot(this.direction),r=ci.dot(ci)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),n=i-s,o=i+s;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,n,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),c>=0?(n=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(n=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||n>r)||((n>i||i!==i)&&(i=n),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,r,a){yn.subVectors(t,e),Ba.subVectors(i,e),Mn.crossVectors(yn,Ba);let s=this.direction.dot(Mn),n;if(s>0){if(r)return null;n=1}else if(s<0)n=-1,s=-s;else return null;Ei.subVectors(this.origin,e);let o=n*this.direction.dot(Ba.crossVectors(Ei,Ba));if(o<0)return null;let l=n*this.direction.dot(yn.cross(Ei));if(l<0||o+l>s)return null;let h=-n*Ei.dot(Mn);return h<0?null:this.at(h/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class Jn{constructor(t,i,r,a,s,n,o,l,h,c,u,d,m,g,v,f){Jn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,l,h,c,u,d,m,g,v,f)}set(t,i,r,a,s,n,o,l,h,c,u,d,m,g,v,f){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=s,p[5]=n,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=v,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jn().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/vr.setFromMatrixColumn(t,0).length(),s=1/vr.setFromMatrixColumn(t,1).length(),n=1/vr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*n,i[9]=r[9]*n,i[10]=r[10]*n,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,n=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=n*c,m=n*u,g=o*c,v=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=m+g*h,i[5]=d-v*h,i[9]=-o*l,i[2]=v-d*h,i[6]=g+m*h,i[10]=n*l}else if(t.order==="YXZ"){let d=l*c,m=l*u,g=h*c,v=h*u;i[0]=d+v*o,i[4]=g*o-m,i[8]=n*h,i[1]=n*u,i[5]=n*c,i[9]=-o,i[2]=m*o-g,i[6]=v+d*o,i[10]=n*l}else if(t.order==="ZXY"){let d=l*c,m=l*u,g=h*c,v=h*u;i[0]=d-v*o,i[4]=-n*u,i[8]=g+m*o,i[1]=m+g*o,i[5]=n*c,i[9]=v-d*o,i[2]=-n*h,i[6]=o,i[10]=n*l}else if(t.order==="ZYX"){let d=n*c,m=n*u,g=o*c,v=o*u;i[0]=l*c,i[4]=g*h-m,i[8]=d*h+v,i[1]=l*u,i[5]=v*h+d,i[9]=m*h-g,i[2]=-h,i[6]=o*l,i[10]=n*l}else if(t.order==="YZX"){let d=n*l,m=n*h,g=o*l,v=o*h;i[0]=l*c,i[4]=v-d*u,i[8]=g*u+m,i[1]=u,i[5]=n*c,i[9]=-o*c,i[2]=-h*c,i[6]=m*u+g,i[10]=d-v*u}else if(t.order==="XZY"){let d=n*l,m=n*h,g=o*l,v=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+v,i[5]=n*c,i[9]=m*u-g,i[2]=g*u-m,i[6]=o*c,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Yp)}lookAt(t,i,r){let a=this.elements;return Nt.subVectors(t,i),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),wi.crossVectors(r,Nt),wi.lengthSq()===0&&(Math.abs(r.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),wi.crossVectors(r,Nt)),wi.normalize(),Fa.crossVectors(Nt,wi),a[0]=wi.x,a[4]=Fa.x,a[8]=Nt.x,a[1]=wi.y,a[5]=Fa.y,a[9]=Nt.y,a[2]=wi.z,a[6]=Fa.z,a[10]=Nt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],m=r[13],g=r[2],v=r[6],f=r[10],p=r[14],_=r[3],x=r[7],y=r[11],L=r[15],b=a[0],C=a[4],U=a[8],S=a[12],E=a[1],O=a[5],k=a[9],J=a[13],P=a[2],R=a[6],B=a[10],z=a[14],G=a[3],V=a[7],Z=a[11],Y=a[15];return s[0]=n*b+o*E+l*P+h*G,s[4]=n*C+o*O+l*R+h*V,s[8]=n*U+o*k+l*B+h*Z,s[12]=n*S+o*J+l*z+h*Y,s[1]=c*b+u*E+d*P+m*G,s[5]=c*C+u*O+d*R+m*V,s[9]=c*U+u*k+d*B+m*Z,s[13]=c*S+u*J+d*z+m*Y,s[2]=g*b+v*E+f*P+p*G,s[6]=g*C+v*O+f*R+p*V,s[10]=g*U+v*k+f*B+p*Z,s[14]=g*S+v*J+f*z+p*Y,s[3]=_*b+x*E+y*P+L*G,s[7]=_*C+x*O+y*R+L*V,s[11]=_*U+x*k+y*B+L*Z,s[15]=_*S+x*J+y*z+L*Y,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],n=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],m=t[14],g=t[3],v=t[7],f=t[11],p=t[15];return g*(+s*l*u-a*h*u-s*o*d+r*h*d+a*o*m-r*l*m)+v*(+i*l*m-i*h*d+s*n*d-a*n*m+a*h*c-s*l*c)+f*(+i*h*u-i*o*m-s*n*u+r*n*m+s*o*c-r*h*c)+p*(-a*o*c-i*l*u+i*o*d+a*n*u-r*n*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],m=t[11],g=t[12],v=t[13],f=t[14],p=t[15],_=u*f*h-v*d*h+v*l*m-o*f*m-u*l*p+o*d*p,x=g*d*h-c*f*h-g*l*m+n*f*m+c*l*p-n*d*p,y=c*v*h-g*u*h+g*o*m-n*v*m-c*o*p+n*u*p,L=g*u*l-c*v*l-g*o*d+n*v*d+c*o*f-n*u*f,b=i*_+r*x+a*y+s*L;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return t[0]=_*C,t[1]=(v*d*s-u*f*s-v*a*m+r*f*m+u*a*p-r*d*p)*C,t[2]=(o*f*s-v*l*s+v*a*h-r*f*h-o*a*p+r*l*p)*C,t[3]=(u*l*s-o*d*s-u*a*h+r*d*h+o*a*m-r*l*m)*C,t[4]=x*C,t[5]=(c*f*s-g*d*s+g*a*m-i*f*m-c*a*p+i*d*p)*C,t[6]=(g*l*s-n*f*s-g*a*h+i*f*h+n*a*p-i*l*p)*C,t[7]=(n*d*s-c*l*s+c*a*h-i*d*h-n*a*m+i*l*m)*C,t[8]=y*C,t[9]=(g*u*s-c*v*s-g*r*m+i*v*m+c*r*p-i*u*p)*C,t[10]=(n*v*s-g*o*s+g*r*h-i*v*h-n*r*p+i*o*p)*C,t[11]=(c*o*s-n*u*s-c*r*h+i*u*h+n*r*m-i*o*m)*C,t[12]=L*C,t[13]=(c*v*a-g*u*a+g*r*d-i*v*d-c*r*f+i*u*f)*C,t[14]=(g*o*a-n*v*a-g*r*l+i*v*l+n*r*f-i*o*f)*C,t[15]=(n*u*a-c*o*a+c*r*l-i*u*l-n*r*d+i*o*d)*C,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,n=t.x,o=t.y,l=t.z,h=s*n,c=s*o;return this.set(h*n+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*n,0,h*l-a*o,c*l+a*n,s*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,n){return this.set(1,r,s,0,t,1,n,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,n=i._y,o=i._z,l=i._w,h=s+s,c=n+n,u=o+o,d=s*h,m=s*c,g=s*u,v=n*c,f=n*u,p=o*u,_=l*h,x=l*c,y=l*u,L=r.x,b=r.y,C=r.z;return a[0]=(1-(v+p))*L,a[1]=(m+y)*L,a[2]=(g-x)*L,a[3]=0,a[4]=(m-y)*b,a[5]=(1-(d+p))*b,a[6]=(f+_)*b,a[7]=0,a[8]=(g+x)*C,a[9]=(f-_)*C,a[10]=(1-(d+v))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,s=vr.set(a[0],a[1],a[2]).length(),n=vr.set(a[4],a[5],a[6]).length(),o=vr.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],Yt.copy(this);let l=1/s,h=1/n,c=1/o;return Yt.elements[0]*=l,Yt.elements[1]*=l,Yt.elements[2]*=l,Yt.elements[4]*=h,Yt.elements[5]*=h,Yt.elements[6]*=h,Yt.elements[8]*=c,Yt.elements[9]*=c,Yt.elements[10]*=c,i.setFromRotationMatrix(Yt),r.x=s,r.y=n,r.z=o,this}makePerspective(t,i,r,a,s,n,o=fi){let l=this.elements,h=2*s/(i-t),c=2*s/(r-a),u=(i+t)/(i-t),d=(r+a)/(r-a),m,g;if(o===fi)m=-(n+s)/(n-s),g=-2*n*s/(n-s);else if(o===ys)m=-n/(n-s),g=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,s,n,o=fi){let l=this.elements,h=1/(i-t),c=1/(r-a),u=1/(n-s),d=(i+t)*h,m=(r+a)*c,g,v;if(o===fi)g=(n+s)*u,v=-2*u;else if(o===ys)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},vr=new w,Yt=new He,qp=new w(0,0,0),Yp=new w(1,1,1),wi=new w,Fa=new w,Nt=new w,Kl=new He,Ql=new At,Rs=class yc{constructor(t=0,i=0,r=0,a=yc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],n=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],m=a[10];switch(i){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-n,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-n,h));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kl,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rs.DEFAULT_ORDER="XYZ";var Mc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zp=0,$l=new w,_r=new At,ui=new He,za=new w,ra=new w,Jp=new w,Kp=new At,eh=new w(1,0,0),th=new w(0,1,0),ih=new w(0,0,1),Qp={type:"added"},$p={type:"removed"},Ut=class ds extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ds.DEFAULT_UP.clone();let t=new w,i=new Rs,r=new At,a=new w(1,1,1);function s(){r.setFromEuler(i,!1)}function n(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new He},normalMatrix:{value:new qe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=ds.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ds.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return _r.setFromAxisAngle(t,i),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,i){return _r.setFromAxisAngle(t,i),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,i){return $l.copy(t).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?za.copy(t):za.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(ra,za,this.up):ui.lookAt(za,ra,this.up),this.quaternion.setFromRotationMatrix(ui),a&&(ui.extractRotation(a.matrixWorld),_r.setFromRotationMatrix(ui),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Qp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent($p)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++){let s=i[r];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){let a=this.children;for(let s=0,n=a.length;s<n;s++){let o=a[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxGeometryCount=this._maxGeometryCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(t.animations,l))}}if(i){let o=n(t.geometries),l=n(t.materials),h=n(t.textures),c=n(t.images),u=n(t.shapes),d=n(t.skeletons),m=n(t.animations),g=n(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),m.length>0&&(r.animations=m),g.length>0&&(r.nodes=g)}return r.object=a,r;function n(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};Ut.DEFAULT_UP=new w(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=new w,di=new w,bn=new w,pi=new w,xr=new w,yr=new w,rh=new w,Sn=new w,En=new w,wn=new w,Ha=!1,la=class ji{constructor(t=new w,i=new w,r=new w){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Zt.subVectors(t,i),a.cross(Zt);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){Zt.subVectors(a,i),di.subVectors(r,i),bn.subVectors(t,i);let n=Zt.dot(Zt),o=Zt.dot(di),l=Zt.dot(bn),h=di.dot(di),c=di.dot(bn),u=n*h-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(h*l-o*c)*d,g=(n*c-o*l)*d;return s.set(1-m-g,g,m)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getUV(t,i,r,a,s,n,o,l){return Ha===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ha=!0),this.getInterpolation(t,i,r,a,s,n,o,l)}static getInterpolation(t,i,r,a,s,n,o,l){return this.getBarycoord(t,i,r,a,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(n,pi.y),l.addScaledVector(o,pi.z),l)}static isFrontFacing(t,i,r,a){return Zt.subVectors(r,i),di.subVectors(t,i),Zt.cross(di).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zt.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Zt.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ji.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ji.getBarycoord(t,this.a,this.b,this.c,i)}getUV(t,i,r,a,s){return Ha===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ha=!0),ji.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}getInterpolation(t,i,r,a,s){return ji.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return ji.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ji.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,n,o;xr.subVectors(a,r),yr.subVectors(s,r),Sn.subVectors(t,r);let l=xr.dot(Sn),h=yr.dot(Sn);if(l<=0&&h<=0)return i.copy(r);En.subVectors(t,a);let c=xr.dot(En),u=yr.dot(En);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return n=l/(l-c),i.copy(r).addScaledVector(xr,n);wn.subVectors(t,s);let m=xr.dot(wn),g=yr.dot(wn);if(g>=0&&m<=g)return i.copy(s);let v=m*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(yr,o);let f=c*g-m*u;if(f<=0&&u-c>=0&&m-g>=0)return rh.subVectors(s,a),o=(u-c)/(u-c+(m-g)),i.copy(a).addScaledVector(rh,o);let p=1/(f+v+d);return n=v*p,o=d*p,i.copy(r).addScaledVector(xr,n).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Tn(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=no(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Tn(s,a,e+1/3),this.g=Tn(s,a,e),this.b=Tn(s,a,e-1/3)}return tt.toWorkingColorSpace(this,r),this}setStyle(e,t=dt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],n=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let i=bc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}copyLinearToSRGB(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return tt.fromWorkingColorSpace(wt.copy(this),e),Math.round(pt(wt.r*255,0,255))*65536+Math.round(pt(wt.g*255,0,255))*256+Math.round(pt(wt.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(wt.copy(this),t);let i=wt.r,r=wt.g,a=wt.b,s=Math.max(i,r,a),n=Math.min(i,r,a),o,l,h=(n+s)/2;if(n===s)o=0,l=0;else{let c=s-n;switch(l=h<=.5?c/(s+n):c/(2-s-n),s){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=dt){tt.fromWorkingColorSpace(wt.copy(this),e);let t=wt.r,i=wt.g,r=wt.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(ka);let i=ha(Ti.h,ka.h,t),r=ha(Ti.s,ka.s,t),a=ha(Ti.l,ka.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Re;Re.NAMES=bc;var em=0,Vr=class extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Dr,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vn,this.blendDst=Wn,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(i.blending=this.blending),this.side!==ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vn&&(i.blendSrc=this.blendSrc),this.blendDst!==Wn&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let n in a){let o=a[n];delete o.metadata,s.push(o)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ar=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fy=tm();function tm(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let s=new Uint32Array(2048),n=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,s[l]=h|c}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)n[l]=l<<23;n[31]=1199570944,n[32]=2147483648;for(let l=33;l<63;++l)n[l]=2147483648+(l-32<<23);n[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:s,exponentTable:n,offsetTable:o}}var ut=new w,Ga=new Q,Je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Pr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),r=Rt(r,this.array),a=Rt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wl&&(e.usage=this.usage),e}};var Sc=class extends Je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ec=class extends Je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var De=class extends Je{constructor(e,t,i){super(new Float32Array(e),t,i)}};var im=0,kt=new He,An=new Ut,Mr=new w,Dt=new xi,aa=new xi,_t=new w,et=class wc extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mc(t)?Ec:Sc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new qe().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kt.makeRotationFromQuaternion(t),this.applyMatrix4(kt),this}rotateX(t){return kt.makeRotationX(t),this.applyMatrix4(kt),this}rotateY(t){return kt.makeRotationY(t),this.applyMatrix4(kt),this}rotateZ(t){return kt.makeRotationZ(t),this.applyMatrix4(kt),this}translate(t,i,r){return kt.makeTranslation(t,i,r),this.applyMatrix4(kt),this}scale(t,i,r){return kt.makeScale(t,i,r),this.applyMatrix4(kt),this}lookAt(t){return An.lookAt(t),An.updateMatrix(),this.applyMatrix4(An.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let i=[];for(let r=0,a=t.length;r<a;r++){let s=t[r];i.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new De(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];Dt.setFromBufferAttribute(s),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Dt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Dt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Dt.min),this.boundingBox.expandByPoint(Dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new w,1/0);return}if(t){let r=this.boundingSphere.center;if(Dt.setFromBufferAttribute(t),i)for(let s=0,n=i.length;s<n;s++){let o=i[s];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(Dt.min,aa.min),Dt.expandByPoint(_t),_t.addVectors(Dt.max,aa.max),Dt.expandByPoint(_t)):(Dt.expandByPoint(aa.min),Dt.expandByPoint(aa.max))}Dt.getCenter(r);let a=0;for(let s=0,n=t.count;s<n;s++)_t.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(_t));if(i)for(let s=0,n=i.length;s<n;s++){let o=i[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)_t.fromBufferAttribute(o,h),l&&(Mr.fromBufferAttribute(t,h),_t.add(Mr)),a=Math.max(a,r.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.array,a=i.position.array,s=i.normal.array,n=i.uv.array,o=a.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let E=0;E<o;E++)h[E]=new w,c[E]=new w;let u=new w,d=new w,m=new w,g=new Q,v=new Q,f=new Q,p=new w,_=new w;function x(E,O,k){u.fromArray(a,E*3),d.fromArray(a,O*3),m.fromArray(a,k*3),g.fromArray(n,E*2),v.fromArray(n,O*2),f.fromArray(n,k*2),d.sub(u),m.sub(u),v.sub(g),f.sub(g);let J=1/(v.x*f.y-f.x*v.y);isFinite(J)&&(p.copy(d).multiplyScalar(f.y).addScaledVector(m,-v.y).multiplyScalar(J),_.copy(m).multiplyScalar(v.x).addScaledVector(d,-f.x).multiplyScalar(J),h[E].add(p),h[O].add(p),h[k].add(p),c[E].add(_),c[O].add(_),c[k].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:r.length}]);for(let E=0,O=y.length;E<O;++E){let k=y[E],J=k.start,P=k.count;for(let R=J,B=J+P;R<B;R+=3)x(r[R+0],r[R+1],r[R+2])}let L=new w,b=new w,C=new w,U=new w;function S(E){C.fromArray(s,E*3),U.copy(C);let O=h[E];L.copy(O),L.sub(C.multiplyScalar(C.dot(O))).normalize(),b.crossVectors(U,O);let k=b.dot(c[E])<0?-1:1;l[E*4]=L.x,l[E*4+1]=L.y,l[E*4+2]=L.z,l[E*4+3]=k}for(let E=0,O=y.length;E<O;++E){let k=y[E],J=k.start,P=k.count;for(let R=J,B=J+P;R<B;R+=3)S(r[R+0]),S(r[R+1]),S(r[R+2])}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Je(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,m=r.count;d<m;d++)r.setXYZ(d,0,0,0);let a=new w,s=new w,n=new w,o=new w,l=new w,h=new w,c=new w,u=new w;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),v=t.getX(d+1),f=t.getX(d+2);a.fromBufferAttribute(i,g),s.fromBufferAttribute(i,v),n.fromBufferAttribute(i,f),c.subVectors(n,s),u.subVectors(a,s),c.cross(u),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,f),o.add(c),l.add(c),h.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,m=i.count;d<m;d+=3)a.fromBufferAttribute(i,d+0),s.fromBufferAttribute(i,d+1),n.fromBufferAttribute(i,d+2),c.subVectors(n,s),u.subVectors(a,s),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)_t.fromBufferAttribute(t,i),_t.normalize(),t.setXYZ(i,_t.x,_t.y,_t.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),m=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*c;for(let p=0;p<c;p++)d[g++]=h[m++]}return new Je(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new wc,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],m=t(d,r);l.push(m)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let h=n[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let m=h[u];c.push(m.toJSON(t.data))}c.length>0&&(a[l]=c,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(t.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let s=t.morphAttributes;for(let h in s){let c=[],u=s[h];for(let d=0,m=u.length;d<m;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let n=t.groups;for(let h=0,c=n.length;h<c;h++){let u=n[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ah=new He,Wi=new Ma,Va=new yi,sh=new w,br=new w,Sr=new w,Er=new w,Rn=new w,Wa=new w,Xa=new Q,ja=new Q,qa=new Q,nh=new w,oh=new w,lh=new w,Ya=new w,Za=new w,Be=class extends Ut{constructor(e=new et,t=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let n=this.morphTargetInfluences;if(a&&n){Wa.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=n[o],c=a[o];h!==0&&(Rn.fromBufferAttribute(c,e),s?Wa.addScaledVector(Rn,h):Wa.addScaledVector(Rn.sub(t),h))}t.add(Wa)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(a),Wi.copy(e.ray).recast(e.near),!(Va.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Va,sh)===null||Wi.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(ah.copy(a).invert(),Wi.copy(e.ray).applyMatrix4(ah),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,n=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(n!==null)if(Array.isArray(s))for(let m=0,g=u.length;m<g;m++){let v=u[m],f=s[v.materialIndex],p=Math.max(v.start,d.start),_=Math.min(n.count,Math.min(v.start+v.count,d.start+d.count));for(let x=p,y=_;x<y;x+=3){let L=n.getX(x),b=n.getX(x+1),C=n.getX(x+2);r=Ja(this,f,e,i,l,h,c,L,b,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),g=Math.min(n.count,d.start+d.count);for(let v=m,f=g;v<f;v+=3){let p=n.getX(v),_=n.getX(v+1),x=n.getX(v+2);r=Ja(this,s,e,i,l,h,c,p,_,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(s))for(let m=0,g=u.length;m<g;m++){let v=u[m],f=s[v.materialIndex],p=Math.max(v.start,d.start),_=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=p,y=_;x<y;x+=3){let L=x,b=x+1,C=x+2;r=Ja(this,f,e,i,l,h,c,L,b,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=m,f=g;v<f;v+=3){let p=v,_=v+1,x=v+2;r=Ja(this,s,e,i,l,h,c,p,_,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function rm(e,t,i,r,a,s,n,o){let l;if(t.side===xt?l=r.intersectTriangle(n,s,a,!0,o):l=r.intersectTriangle(a,s,n,t.side===ei,o),l===null)return null;Za.copy(o),Za.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Za);return h<i.near||h>i.far?null:{distance:h,point:Za.clone(),object:e}}function Ja(e,t,i,r,a,s,n,o,l,h){e.getVertexPosition(o,br),e.getVertexPosition(l,Sr),e.getVertexPosition(h,Er);let c=rm(e,t,i,r,br,Sr,Er,Ya);if(c){a&&(Xa.fromBufferAttribute(a,o),ja.fromBufferAttribute(a,l),qa.fromBufferAttribute(a,h),c.uv=la.getInterpolation(Ya,br,Sr,Er,Xa,ja,qa,new Q)),s&&(Xa.fromBufferAttribute(s,o),ja.fromBufferAttribute(s,l),qa.fromBufferAttribute(s,h),c.uv1=la.getInterpolation(Ya,br,Sr,Er,Xa,ja,qa,new Q),c.uv2=c.uv1),n&&(nh.fromBufferAttribute(n,o),oh.fromBufferAttribute(n,l),lh.fromBufferAttribute(n,h),c.normal=la.getInterpolation(Ya,br,Sr,Er,nh,oh,lh,new w),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new w,materialIndex:0};la.getNormal(br,Sr,Er,u.normal),c.face=u}return c}var Wt=class Tc extends et{constructor(t=1,i=1,r=1,a=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:n};let o=this;a=Math.floor(a),s=Math.floor(s),n=Math.floor(n);let l=[],h=[],c=[],u=[],d=0,m=0;g("z","y","x",-1,-1,r,i,t,n,s,0),g("z","y","x",1,-1,r,i,-t,n,s,1),g("x","z","y",1,1,t,r,i,a,n,2),g("x","z","y",1,-1,t,r,-i,a,n,3),g("x","y","z",1,-1,t,i,r,a,s,4),g("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(l),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2));function g(v,f,p,_,x,y,L,b,C,U,S){let E=y/C,O=L/U,k=y/2,J=L/2,P=b/2,R=C+1,B=U+1,z=0,G=0,V=new w;for(let Z=0;Z<B;Z++){let Y=Z*O-J;for(let F=0;F<R;F++){let K=F*E-k;V[v]=K*_,V[f]=Y*x,V[p]=P,h.push(V.x,V.y,V.z),V[v]=0,V[f]=0,V[p]=b>0?1:-1,c.push(V.x,V.y,V.z),u.push(F/C),u.push(1-Z/U),z+=1}}for(let Z=0;Z<U;Z++)for(let Y=0;Y<C;Y++){let F=d+Y+R*Z,K=d+Y+R*(Z+1),ue=d+(Y+1)+R*(Z+1),xe=d+(Y+1)+R*Z;l.push(F,K,xe),l.push(K,ue,xe),G+=6}o.addGroup(m,G,S),m+=G,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function Ct(e){let t={};for(let i=0;i<e.length;i++){let r=Gr(e[i]);for(let a in r)t[a]=r[a]}return t}function am(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Ac(e){return e.getRenderTarget()===null?e.outputColorSpace:tt.workingColorSpace}var ga={clone:Gr,merge:Ct},sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},oo=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},It=class extends oo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Or*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*i/l,r*=s.width/o,i*=s.height/l}let n=this.filmOffset;n!==0&&(a+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Tr=1,om=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It(wr,Tr,e,t);r.layers=this.layers,this.add(r);let a=new It(wr,Tr,e,t);a.layers=this.layers,this.add(a);let s=new It(wr,Tr,e,t);s.layers=this.layers,this.add(s);let n=new It(wr,Tr,e,t);n.layers=this.layers,this.add(n);let o=new It(wr,Tr,e,t);o.layers=this.layers,this.add(o);let l=new It(wr,Tr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,n,o]=t;for(let l of t)this.remove(l);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,n,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,n),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Rc=class extends ai{constructor(e,t,i,r,a,s,n,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:zr,super(e,t,i,r,a,s,n,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lm=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(ca("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Qi?dt:Vt),this.texture=new Rc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wt(5,5,5),a=new lt({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xt,blending:gi});a.uniforms.tEquirect.value=t;let s=new Be(r,a),n=t.minFilter;return t.minFilter===ma&&(t.minFilter=Gt),new om(1,10,this).update(e,s),t.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Cn=new w,hm=new w,cm=new qe,Ai=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Cn.subVectors(i,t).cross(hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Cn),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cm.getNormalMatrix(e),r=this.coplanarPoint(Cn).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new yi,Ka=new w,Cs=class{constructor(e=new Ai,t=new Ai,i=new Ai,r=new Ai,a=new Ai,s=new Ai){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(i),n[3].copy(r),n[4].copy(a),n[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi){let i=this.planes,r=e.elements,a=r[0],s=r[1],n=r[2],o=r[3],l=r[4],h=r[5],c=r[6],u=r[7],d=r[8],m=r[9],g=r[10],v=r[11],f=r[12],p=r[13],_=r[14],x=r[15];if(i[0].setComponents(o-a,u-l,v-d,x-f).normalize(),i[1].setComponents(o+a,u+l,v+d,x+f).normalize(),i[2].setComponents(o+s,u+h,v+m,x+p).normalize(),i[3].setComponents(o-s,u-h,v-m,x-p).normalize(),i[4].setComponents(o-n,u-c,v-g,x-_).normalize(),t===fi)i[5].setComponents(o+n,u+c,v+g,x+_).normalize();else if(t===ys)i[5].setComponents(n,c,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ka.x=r.normal.x>0?e.max.x:e.min.x,Ka.y=r.normal.y>0?e.max.y:e.min.y,Ka.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cc(){let e=null,t=!1,i=null,r=null;function a(s,n){i(s,n),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function um(e,t){let i=t.isWebGL2,r=new WeakMap;function a(h,c){let u=h.array,d=h.usage,m=u.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,u,d),h.onUploadCallback();let v;if(u instanceof Float32Array)v=e.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(i)v=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=e.SHORT;else if(u instanceof Uint32Array)v=e.UNSIGNED_INT;else if(u instanceof Int32Array)v=e.INT;else if(u instanceof Int8Array)v=e.BYTE;else if(u instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,c,u){let d=c.array,m=c._updateRange,g=c.updateRanges;if(e.bindBuffer(u,h),m.count===-1&&g.length===0&&e.bufferSubData(u,0,d),g.length!==0){for(let v=0,f=g.length;v<f;v++){let p=g[v];i?e.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):e.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}c.clearUpdateRanges()}m.count!==-1&&(i?e.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):e.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),c.onUploadCallback()}function n(h){return h.isInterleavedBufferAttribute&&(h=h.data),r.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=r.get(h);c&&(e.deleteBuffer(c.buffer),r.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let d=r.get(h);(!d||d.version<h.version)&&r.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=r.get(h);if(u===void 0)r.set(h,a(h,c));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(u.buffer,h,c),u.version=h.version}}return{get:n,remove:o,update:l}}var ba=class Pc extends et{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,n=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,m=[],g=[],v=[],f=[];for(let p=0;p<c;p++){let _=p*d-n;for(let x=0;x<h;x++){let y=x*u-s;g.push(y,-_,0),v.push(0,0,1),f.push(x/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let x=_+h*p,y=_+h*(p+1),L=_+1+h*(p+1),b=_+1+h*p;m.push(x,y,b),m.push(y,L,b)}this.setIndex(m),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pc(t.width,t.height,t.widthSegments,t.heightSegments)}},dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Dm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Wm=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,ef=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,nf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uf=`PhysicalMaterial material;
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
#endif`,df=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,pf=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,Ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Rf=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Pf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Df=`#ifdef USE_NORMALMAP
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
#endif`,Of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,n0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,o0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,y0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,w0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,T0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,I0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,N0=`#define PHONG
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
}`,D0=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,O0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,F0=`#define TOON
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
}`,z0=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,H0=`uniform float size;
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
}`,k0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,G0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,V0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,X0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ke={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:fm,alphatest_fragment:gm,alphatest_pars_fragment:vm,aomap_fragment:_m,aomap_pars_fragment:xm,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:bm,beginnormal_vertex:Sm,bsdfs:Em,iridescence_fragment:wm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Lm,color_pars_fragment:Im,color_pars_vertex:Um,color_vertex:Nm,common:Dm,cube_uv_reflection_fragment:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:Fm,displacementmap_vertex:zm,emissivemap_fragment:Hm,emissivemap_pars_fragment:km,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:jm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:nf,envmap_vertex:Ym,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:Km,fog_pars_fragment:Qm,gradientmap_pars_fragment:$m,lightmap_fragment:ef,lightmap_pars_fragment:tf,lights_lambert_fragment:rf,lights_lambert_pars_fragment:af,lights_pars_begin:sf,lights_toon_fragment:of,lights_toon_pars_fragment:lf,lights_phong_fragment:hf,lights_phong_pars_fragment:cf,lights_physical_fragment:uf,lights_physical_pars_fragment:df,lights_fragment_begin:pf,lights_fragment_maps:mf,lights_fragment_end:ff,logdepthbuf_fragment:gf,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:xf,map_fragment:yf,map_pars_fragment:Mf,map_particle_fragment:bf,map_particle_pars_fragment:Sf,metalnessmap_fragment:Ef,metalnessmap_pars_fragment:wf,morphcolor_vertex:Tf,morphnormal_vertex:Af,morphtarget_pars_vertex:Rf,morphtarget_vertex:Cf,normal_fragment_begin:Pf,normal_fragment_maps:Lf,normal_pars_fragment:If,normal_pars_vertex:Uf,normal_vertex:Nf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:Of,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:Ff,iridescence_pars_fragment:zf,opaque_fragment:Hf,packing:kf,premultiplied_alpha_fragment:Gf,project_vertex:Vf,dithering_fragment:Wf,dithering_pars_fragment:Xf,roughnessmap_fragment:jf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:Zf,shadowmap_vertex:Jf,shadowmask_pars_fragment:Kf,skinbase_vertex:Qf,skinning_pars_vertex:$f,skinning_vertex:e0,skinnormal_vertex:t0,specularmap_fragment:i0,specularmap_pars_fragment:r0,tonemapping_fragment:a0,tonemapping_pars_fragment:s0,transmission_fragment:n0,transmission_pars_fragment:o0,uv_pars_fragment:l0,uv_pars_vertex:h0,uv_vertex:c0,worldpos_vertex:u0,background_vert:d0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:f0,cube_vert:g0,cube_frag:v0,depth_vert:_0,depth_frag:x0,distanceRGBA_vert:y0,distanceRGBA_frag:M0,equirect_vert:b0,equirect_frag:S0,linedashed_vert:E0,linedashed_frag:w0,meshbasic_vert:T0,meshbasic_frag:A0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:I0,meshnormal_frag:U0,meshphong_vert:N0,meshphong_frag:D0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:F0,meshtoon_frag:z0,points_vert:H0,points_frag:k0,shadow_vert:G0,shadow_frag:V0,sprite_vert:W0,sprite_frag:X0},de={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ri={basic:{uniforms:Ct([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Ct([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Re(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Ct([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Ct([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Ct([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Re(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Ct([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Ct([de.points,de.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Ct([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Ct([de.common,de.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Ct([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Ct([de.sprite,de.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Ct([de.common,de.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Ct([de.lights,de.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};ri.physical={uniforms:Ct([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Qa={r:0,b:0,g:0};function j0(e,t,i,r,a,s,n){let o=new Re(0),l=s===!0?0:1,h,c,u=null,d=0,m=null;function g(f,p){let _=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?i:t).get(x)),x===null?v(o,l):x&&x.isColor&&(v(x,1),_=!0);let y=e.xr.getEnvironmentBlendMode();y==="additive"?r.buffers.color.setClear(0,0,0,1,n):y==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,n),(e.autoClear||_)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ts)?(c===void 0&&(c=new Be(new Wt(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Gr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=tt.getTransfer(x.colorSpace)!==rt,(u!==x||d!==x.version||m!==e.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,m=e.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new Be(new ba(2,2),new lt({name:"BackgroundMaterial",uniforms:Gr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=tt.getTransfer(x.colorSpace)!==rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,m=e.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null))}function v(f,p){f.getRGB(Qa,Ac(e)),r.buffers.color.setClear(Qa.r,Qa.g,Qa.b,p,n)}return{getClearColor:function(){return o},setClearColor:function(f,p=1){o.set(f),l=p,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,v(o,l)},render:g}}function q0(e,t,i,r){let a=e.getParameter(e.MAX_VERTEX_ATTRIBS),s=r.isWebGL2?null:t.get("OES_vertex_array_object"),n=r.isWebGL2||s!==null,o={},l=f(null),h=l,c=!1;function u(P,R,B,z,G){let V=!1;if(n){let Z=v(z,B,R);h!==Z&&(h=Z,m(h.object)),V=p(P,z,B,G),V&&_(P,z,B,G)}else{let Z=R.wireframe===!0;(h.geometry!==z.id||h.program!==B.id||h.wireframe!==Z)&&(h.geometry=z.id,h.program=B.id,h.wireframe=Z,V=!0)}G!==null&&i.update(G,e.ELEMENT_ARRAY_BUFFER),(V||c)&&(c=!1,U(P,R,B,z),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i.get(G).buffer))}function d(){return r.isWebGL2?e.createVertexArray():s.createVertexArrayOES()}function m(P){return r.isWebGL2?e.bindVertexArray(P):s.bindVertexArrayOES(P)}function g(P){return r.isWebGL2?e.deleteVertexArray(P):s.deleteVertexArrayOES(P)}function v(P,R,B){let z=B.wireframe===!0,G=o[P.id];G===void 0&&(G={},o[P.id]=G);let V=G[R.id];V===void 0&&(V={},G[R.id]=V);let Z=V[z];return Z===void 0&&(Z=f(d()),V[z]=Z),Z}function f(P){let R=[],B=[],z=[];for(let G=0;G<a;G++)R[G]=0,B[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:z,object:P,attributes:{},index:null}}function p(P,R,B,z){let G=h.attributes,V=R.attributes,Z=0,Y=B.getAttributes();for(let F in Y)if(Y[F].location>=0){let K=G[F],ue=V[F];if(ue===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(ue=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(ue=P.instanceColor)),K===void 0||K.attribute!==ue||ue&&K.data!==ue.data)return!0;Z++}return h.attributesNum!==Z||h.index!==z}function _(P,R,B,z){let G={},V=R.attributes,Z=0,Y=B.getAttributes();for(let F in Y)if(Y[F].location>=0){let K=V[F];K===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let ue={};ue.attribute=K,K&&K.data&&(ue.data=K.data),G[F]=ue,Z++}h.attributes=G,h.attributesNum=Z,h.index=z}function x(){let P=h.newAttributes;for(let R=0,B=P.length;R<B;R++)P[R]=0}function y(P){L(P,0)}function L(P,R){let B=h.newAttributes,z=h.enabledAttributes,G=h.attributeDivisors;B[P]=1,z[P]===0&&(e.enableVertexAttribArray(P),z[P]=1),G[P]!==R&&((r.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,R),G[P]=R)}function b(){let P=h.newAttributes,R=h.enabledAttributes;for(let B=0,z=R.length;B<z;B++)R[B]!==P[B]&&(e.disableVertexAttribArray(B),R[B]=0)}function C(P,R,B,z,G,V,Z){Z===!0?e.vertexAttribIPointer(P,R,B,G,V):e.vertexAttribPointer(P,R,B,z,G,V)}function U(P,R,B,z){if(r.isWebGL2===!1&&(P.isInstancedMesh||z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let G=z.attributes,V=B.getAttributes(),Z=R.defaultAttributeValues;for(let Y in V){let F=V[Y];if(F.location>=0){let K=G[Y];if(K===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let ue=K.normalized,xe=K.itemSize,Ee=i.get(K);if(Ee===void 0)continue;let we=Ee.buffer,Le=Ee.type,Me=Ee.bytesPerElement,ze=r.isWebGL2===!0&&(Le===e.INT||Le===e.UNSIGNED_INT||K.gpuType===ic);if(K.isInterleavedBufferAttribute){let I=K.data,le=I.stride,te=K.offset;if(I.isInstancedInterleavedBuffer){for(let ie=0;ie<F.locationSize;ie++)L(F.location+ie,I.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ie=0;ie<F.locationSize;ie++)y(F.location+ie);e.bindBuffer(e.ARRAY_BUFFER,we);for(let ie=0;ie<F.locationSize;ie++)C(F.location+ie,xe/F.locationSize,Le,ue,le*Me,(te+xe/F.locationSize*ie)*Me,ze)}else{if(K.isInstancedBufferAttribute){for(let I=0;I<F.locationSize;I++)L(F.location+I,K.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let I=0;I<F.locationSize;I++)y(F.location+I);e.bindBuffer(e.ARRAY_BUFFER,we);for(let I=0;I<F.locationSize;I++)C(F.location+I,xe/F.locationSize,Le,ue,xe*Me,xe/F.locationSize*I*Me,ze)}}else if(Z!==void 0){let ue=Z[Y];if(ue!==void 0)switch(ue.length){case 2:e.vertexAttrib2fv(F.location,ue);break;case 3:e.vertexAttrib3fv(F.location,ue);break;case 4:e.vertexAttrib4fv(F.location,ue);break;default:e.vertexAttrib1fv(F.location,ue)}}}}b()}function S(){k();for(let P in o){let R=o[P];for(let B in R){let z=R[B];for(let G in z)g(z[G].object),delete z[G];delete R[B]}delete o[P]}}function E(P){if(o[P.id]===void 0)return;let R=o[P.id];for(let B in R){let z=R[B];for(let G in z)g(z[G].object),delete z[G];delete R[B]}delete o[P.id]}function O(P){for(let R in o){let B=o[R];if(B[P.id]===void 0)continue;let z=B[P.id];for(let G in z)g(z[G].object),delete z[G];delete B[P.id]}}function k(){J(),c=!0,h!==l&&(h=l,m(h.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:k,resetDefaultState:J,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:O,initAttributes:x,enableAttribute:y,disableUnusedAttributes:b}}function Y0(e,t,i,r){let a=r.isWebGL2,s;function n(c){s=c}function o(c,u){e.drawArrays(s,c,u),i.update(u,s,1)}function l(c,u,d){if(d===0)return;let m,g;if(a)m=e,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,c,u,d),i.update(u,s,d)}function h(c,u,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(c[g],u[g]);else{m.multiDrawArraysWEBGL(s,c,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];i.update(g,s,1)}}this.setMode=n,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function Z0(e,t,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let n=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",o=i.precision!==void 0?i.precision:"highp",l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=n||t.has("WEBGL_draw_buffers"),c=i.logarithmicDepthBuffer===!0,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),f=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),p=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,y=n||t.has("OES_texture_float"),L=x&&y,b=n?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:n,drawBuffers:h,getMaxAnisotropy:a,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:f,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:L,maxSamples:b}}function J0(e){let t=this,i=null,r=0,a=!1,s=!1,n=new Ai,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||r!==0||a;return a=d,r=u.length,m},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,p=e.get(u);if(!a||g===null||g.length===0||s&&!f)s?c(null):h();else{let _=s?0:r,x=_*4,y=p.clippingState||null;l.value=y,y=c(g,d,x,m);for(let L=0;L!==x;++L)y[L]=i[L];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,m,g){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let p=m+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<p)&&(f=new Float32Array(p));for(let x=0,y=m;x!==v;++x,y+=4)n.copy(u[x]).applyMatrix4(_,o),n.normal.toArray(f,y),f[y+3]=n.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function K0(e){let t=new WeakMap;function i(n,o){return o===Xn?n.mapping=zr:o===jn&&(n.mapping=Hr),n}function r(n){if(n&&n.isTexture){let o=n.mapping;if(o===Xn||o===jn)if(t.has(n)){let l=t.get(n).texture;return i(l,n.mapping)}else{let l=n.image;if(l&&l.height>0){let h=new lm(l.height/2);return h.fromEquirectangularTexture(e,n),t.set(n,h),n.addEventListener("dispose",a),i(h.texture,n.mapping)}else return null}}return n}function a(n){let o=n.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:r,dispose:s}}var lo=class extends oo{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,n=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,n-=h*this.view.offsetY,o=n-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,n,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ir=4,hh=[.125,.215,.35,.446,.526,.582],Zi=20,Pn=new lo,ch=new Re,Ln=null,In=0,Un=0,qi=(1+Math.sqrt(5))/2,Ar=1/qi,uh=[new w(1,1,1),new w(-1,1,1),new w(1,1,-1),new w(-1,1,-1),new w(0,qi,Ar),new w(0,qi,-Ar),new w(Ar,0,qi),new w(-Ar,0,qi),new w(qi,Ar,0),new w(-qi,Ar,0)],Ss=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ln=this._renderer.getRenderTarget(),In=this._renderer.getActiveCubeFace(),Un=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ln,In,Un),e.scissorTest=!1,$a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zr||e.mapping===Hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ln=this._renderer.getRenderTarget(),In=this._renderer.getActiveCubeFace(),Un=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:vi,format:Kt,colorSpace:_i,depthBuffer:!1},r=dh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q0(a)),this._blurMaterial=$0(a,e,t)}return r}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Pn)}_sceneToCubeUV(e,t,i,r){let a=new It(90,1,t,i),s=[1,-1,1,1,1,1],n=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(ch),o.toneMapping=Pi,o.autoClear=!1;let c=new ar({name:"PMREM.Background",side:xt,depthWrite:!1,depthTest:!1}),u=new Be(new Wt,c),d=!1,m=e.background;m?m.isColor&&(c.color.copy(m),e.background=null,d=!0):(c.color.copy(ch),d=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,s[g],0),a.lookAt(n[g],0,0)):v===1?(a.up.set(0,0,s[g]),a.lookAt(0,n[g],0)):(a.up.set(0,s[g],0),a.lookAt(0,0,n[g]));let f=this._cubeSize;$a(r,v*f,g>2?f:0,f,f),o.setRenderTarget(r),d&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===zr||e.mapping===Hr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Be(this._lodPlanes[0],a),n=a.uniforms;n.envMap.value=e;let o=this._cubeSize;$a(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Pn)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=uh[(r-1)%uh.length];this._blur(e,r-1,r,a,s)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,n){let o=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Be(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Zi-1),g=a/m,v=isFinite(a)?1+Math.floor(h*g):Zi;v>Zi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Zi}`);let f=[],p=0;for(let b=0;b<Zi;++b){let C=b/g,U=Math.exp(-C*C/2);f.push(U),b===0?p+=U:b<v&&(p+=2*U)}for(let b=0;b<f.length;b++)f[b]=f[b]/p;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=s==="latitudinal",n&&(u.poleAxis.value=n);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-i;let x=this._sizeLods[r],y=3*x*(r>_-Ir?r-_+Ir:0),L=4*(this._cubeSize-x);$a(t,y,L,3*x,2*x),o.setRenderTarget(t),o.render(c,Pn)}};function Q0(e){let t=[],i=[],r=[],a=e,s=e-Ir+1+hh.length;for(let n=0;n<s;n++){let o=Math.pow(2,a);i.push(o);let l=1/o;n>e-Ir?l=hh[n-e+Ir-1]:n===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],m=6,g=6,v=3,f=2,p=1,_=new Float32Array(v*g*m),x=new Float32Array(f*g*m),y=new Float32Array(p*g*m);for(let b=0;b<m;b++){let C=b%3*2/3-1,U=b>2?0:-1,S=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];_.set(S,v*g*b),x.set(d,f*g*b);let E=[b,b,b,b,b,b];y.set(E,p*g*b)}let L=new et;L.setAttribute("position",new Je(_,v)),L.setAttribute("uv",new Je(x,f)),L.setAttribute("faceIndex",new Je(y,p)),t.push(L),a>Ir&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function dh(e,t,i){let r=new $t(e,t,i);return r.texture.mapping=Ts,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function $a(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function $0(e,t,i){let r=new Float32Array(Zi),a=new w(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:ho(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ph(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ho(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function mh(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ho(){return`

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
	`}function eg(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===Xn||l===jn,c=l===zr||l===Hr;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return i===null&&(i=new Ss(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(h&&u&&u.height>0||c&&u&&a(u)){i===null&&(i=new Ss(e));let d=h?i.fromEquirectangular(o):i.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",s),d.texture}else return null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function n(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:n}}function tg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(r){r.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(r){let a=i(r);return a===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function ig(e,t,i,r){let a={},s=new WeakMap;function n(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let f=0,p=v.length;f<p;f++)t.remove(v[f])}d.removeEventListener("dispose",n),delete a[d.id];let m=s.get(d);m&&(t.remove(m),s.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",n),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],e.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let v=m[g];for(let f=0,p=v.length;f<p;f++)t.update(v[f],e.ARRAY_BUFFER)}}function h(u){let d=[],m=u.index,g=u.attributes.position,v=0;if(m!==null){let _=m.array;v=m.version;for(let x=0,y=_.length;x<y;x+=3){let L=_[x+0],b=_[x+1],C=_[x+2];d.push(L,b,b,C,C,L)}}else if(g!==void 0){let _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let L=x+0,b=x+1,C=x+2;d.push(L,b,b,C,C,L)}}else return;let f=new(mc(d)?Ec:Sc)(d,1);f.version=v;let p=s.get(u);p&&t.remove(p),s.set(u,f)}function c(u){let d=s.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&h(u)}else h(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function rg(e,t,i,r){let a=r.isWebGL2,s;function n(m){s=m}let o,l;function h(m){o=m.type,l=m.bytesPerElement}function c(m,g){e.drawElements(s,g,o,m*l),i.update(g,s,1)}function u(m,g,v){if(v===0)return;let f,p;if(a)f=e,p="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](s,g,o,m*l,v),i.update(g,s,v)}function d(m,g,v){if(v===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<v;p++)this.render(m[p]/l,g[p]);else{f.multiDrawElementsWEBGL(s,g,0,o,m,0,v);let p=0;for(let _=0;_<v;_++)p+=g[_];i.update(p,s,1)}}this.setMode=n,this.setIndex=h,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function ag(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,n,o){switch(i.calls++,n){case e.TRIANGLES:i.triangles+=o*(s/3);break;case e.LINES:i.lines+=o*(s/2);break;case e.LINE_STRIP:i.lines+=o*(s-1);break;case e.LINE_LOOP:i.lines+=o*s;break;case e.POINTS:i.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function sg(e,t){return e[0]-t[0]}function ng(e,t){return Math.abs(t[1])-Math.abs(e[1])}function og(e,t,i){let r={},a=new Float32Array(8),s=new WeakMap,n=new at,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,u){let d=h.morphTargetInfluences;if(t.isWebGL2===!0){let m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=m!==void 0?m.length:0,v=s.get(c);if(v===void 0||v.count!==g){let _=function(){J.dispose(),s.delete(c),c.removeEventListener("dispose",_)};v!==void 0&&v.texture.dispose();let x=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,L=c.morphAttributes.color!==void 0,b=c.morphAttributes.position||[],C=c.morphAttributes.normal||[],U=c.morphAttributes.color||[],S=0;x===!0&&(S=1),y===!0&&(S=2),L===!0&&(S=3);let E=c.attributes.position.count*S,O=1;E>t.maxTextureSize&&(O=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let k=new Float32Array(E*O*4*g),J=new _c(k,E,O,g);J.type=Ci,J.needsUpdate=!0;let P=S*4;for(let R=0;R<g;R++){let B=b[R],z=C[R],G=U[R],V=E*O*4*R;for(let Z=0;Z<B.count;Z++){let Y=Z*P;x===!0&&(n.fromBufferAttribute(B,Z),k[V+Y+0]=n.x,k[V+Y+1]=n.y,k[V+Y+2]=n.z,k[V+Y+3]=0),y===!0&&(n.fromBufferAttribute(z,Z),k[V+Y+4]=n.x,k[V+Y+5]=n.y,k[V+Y+6]=n.z,k[V+Y+7]=0),L===!0&&(n.fromBufferAttribute(G,Z),k[V+Y+8]=n.x,k[V+Y+9]=n.y,k[V+Y+10]=n.z,k[V+Y+11]=G.itemSize===4?n.w:1)}}v={count:g,texture:J,size:new Q(E,O)},s.set(c,v),c.addEventListener("dispose",_)}let f=0;for(let _=0;_<d.length;_++)f+=d[_];let p=c.morphTargetsRelative?1:1-f;u.getUniforms().setValue(e,"morphTargetBaseInfluence",p),u.getUniforms().setValue(e,"morphTargetInfluences",d),u.getUniforms().setValue(e,"morphTargetsTexture",v.texture,i),u.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}else{let m=d===void 0?0:d.length,g=r[c.id];if(g===void 0||g.length!==m){g=[];for(let x=0;x<m;x++)g[x]=[x,0];r[c.id]=g}for(let x=0;x<m;x++){let y=g[x];y[0]=x,y[1]=d[x]}g.sort(ng);for(let x=0;x<8;x++)x<m&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(sg);let v=c.morphAttributes.position,f=c.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let y=o[x],L=y[0],b=y[1];L!==Number.MAX_SAFE_INTEGER&&b?(v&&c.getAttribute("morphTarget"+x)!==v[L]&&c.setAttribute("morphTarget"+x,v[L]),f&&c.getAttribute("morphNormal"+x)!==f[L]&&c.setAttribute("morphNormal"+x,f[L]),a[x]=b,p+=b):(v&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),f&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),a[x]=0)}let _=c.morphTargetsRelative?1:1-p;u.getUniforms().setValue(e,"morphTargetBaseInfluence",_),u.getUniforms().setValue(e,"morphTargetInfluences",a)}}return{update:l}}function lg(e,t,i,r){let a=new WeakMap;function s(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function n(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:n}}var Lc=class extends ai{constructor(e,t,i,r,a,s,n,o,l,h){if(h=h!==void 0?h:Ki,h!==Ki&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ki&&(i=Ri),i===void 0&&h===kr&&(i=Ji),super(null,r,a,s,n,o,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=n!==void 0?n:Pt,this.minFilter=o!==void 0?o:Pt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ic=new ai,Uc=new Lc(1,1);Uc.compareFunction=uc;var Nc=new _c,Dc=new Xp,Oc=new Rc,fh=[],gh=[],vh=new Float32Array(16),_h=new Float32Array(9),xh=new Float32Array(4);function Wr(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=fh[a];if(s===void 0&&(s=new Float32Array(a),fh[a]=s),t!==0){r.toArray(s,0);for(let n=1,o=0;n!==t;++n)o+=i,e[n].toArray(s,o)}return s}function ft(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function gt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Ps(e,t){let i=gh[t];i===void 0&&(i=new Int32Array(t),gh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function hg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function cg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ft(i,t))return;e.uniform2fv(this.addr,t),gt(i,t)}}function ug(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ft(i,t))return;e.uniform3fv(this.addr,t),gt(i,t)}}function dg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ft(i,t))return;e.uniform4fv(this.addr,t),gt(i,t)}}function pg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ft(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),gt(i,t)}else{if(ft(i,r))return;xh.set(r),e.uniformMatrix2fv(this.addr,!1,xh),gt(i,r)}}function mg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ft(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),gt(i,t)}else{if(ft(i,r))return;_h.set(r),e.uniformMatrix3fv(this.addr,!1,_h),gt(i,r)}}function fg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ft(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),gt(i,t)}else{if(ft(i,r))return;vh.set(r),e.uniformMatrix4fv(this.addr,!1,vh),gt(i,r)}}function gg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function vg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ft(i,t))return;e.uniform2iv(this.addr,t),gt(i,t)}}function _g(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ft(i,t))return;e.uniform3iv(this.addr,t),gt(i,t)}}function xg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ft(i,t))return;e.uniform4iv(this.addr,t),gt(i,t)}}function yg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Mg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ft(i,t))return;e.uniform2uiv(this.addr,t),gt(i,t)}}function bg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ft(i,t))return;e.uniform3uiv(this.addr,t),gt(i,t)}}function Sg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ft(i,t))return;e.uniform4uiv(this.addr,t),gt(i,t)}}function Eg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s=this.type===e.SAMPLER_2D_SHADOW?Uc:Ic;i.setTexture2D(t||s,a)}function wg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Dc,a)}function Tg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Oc,a)}function Ag(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Nc,a)}function Rg(e){switch(e){case 5126:return hg;case 35664:return cg;case 35665:return ug;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return fg;case 5124:case 35670:return gg;case 35667:case 35671:return vg;case 35668:case 35672:return _g;case 35669:case 35673:return xg;case 5125:return yg;case 36294:return Mg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Cg(e,t){e.uniform1fv(this.addr,t)}function Pg(e,t){let i=Wr(t,this.size,2);e.uniform2fv(this.addr,i)}function Lg(e,t){let i=Wr(t,this.size,3);e.uniform3fv(this.addr,i)}function Ig(e,t){let i=Wr(t,this.size,4);e.uniform4fv(this.addr,i)}function Ug(e,t){let i=Wr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Ng(e,t){let i=Wr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Dg(e,t){let i=Wr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Og(e,t){e.uniform1iv(this.addr,t)}function Bg(e,t){e.uniform2iv(this.addr,t)}function Fg(e,t){e.uniform3iv(this.addr,t)}function zg(e,t){e.uniform4iv(this.addr,t)}function Hg(e,t){e.uniform1uiv(this.addr,t)}function kg(e,t){e.uniform2uiv(this.addr,t)}function Gg(e,t){e.uniform3uiv(this.addr,t)}function Vg(e,t){e.uniform4uiv(this.addr,t)}function Wg(e,t,i){let r=this.cache,a=t.length,s=Ps(i,a);ft(r,s)||(e.uniform1iv(this.addr,s),gt(r,s));for(let n=0;n!==a;++n)i.setTexture2D(t[n]||Ic,s[n])}function Xg(e,t,i){let r=this.cache,a=t.length,s=Ps(i,a);ft(r,s)||(e.uniform1iv(this.addr,s),gt(r,s));for(let n=0;n!==a;++n)i.setTexture3D(t[n]||Dc,s[n])}function jg(e,t,i){let r=this.cache,a=t.length,s=Ps(i,a);ft(r,s)||(e.uniform1iv(this.addr,s),gt(r,s));for(let n=0;n!==a;++n)i.setTextureCube(t[n]||Oc,s[n])}function qg(e,t,i){let r=this.cache,a=t.length,s=Ps(i,a);ft(r,s)||(e.uniform1iv(this.addr,s),gt(r,s));for(let n=0;n!==a;++n)i.setTexture2DArray(t[n]||Nc,s[n])}function Yg(e){switch(e){case 5126:return Cg;case 35664:return Pg;case 35665:return Lg;case 35666:return Ig;case 35674:return Ug;case 35675:return Ng;case 35676:return Dg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return Fg;case 35669:case 35673:return zg;case 5125:return Hg;case 36294:return kg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return qg}}var Zg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rg(t.type)}},Jg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}},Kg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let n=r[a];n.setValue(e,t[n.id],i)}}},Nn=/(\w+)(\])?(\[|\.)?/g;function yh(e,t){e.seq.push(t),e.map[t.id]=t}function Qg(e,t,i){let r=e.name,a=r.length;for(Nn.lastIndex=0;;){let s=Nn.exec(r),n=Nn.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&n+2===a){yh(i,h===void 0?new Zg(o,e,t):new Jg(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new Kg(o),yh(i,c)),i=c}}}var ps=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);Qg(a,s,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let n=t[a],o=i[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Mh(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var $g=37297,ev=0;function tv(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let n=a;n<s;n++){let o=n+1;r.push(`${o===t?">":" "} ${o}: ${i[n]}`)}return r.join(`
`)}function iv(e){let t=tt.getPrimaries(tt.workingColorSpace),i=tt.getPrimaries(e),r;switch(t===i?r="":t===xs&&i===_s?r="LinearDisplayP3ToLinearSRGB":t===_s&&i===xs&&(r="LinearSRGBToLinearDisplayP3"),e){case _i:case As:return[r,"LinearTransferOETF"];case dt:case so:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[r,"LinearTransferOETF"]}}function bh(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let n=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+tv(e.getShaderSource(t),n)}else return a}function rv(e,t){let i=iv(t);return`vec4 ${e}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function av(e,t){let i;switch(t){case Kh:i="Linear";break;case Qh:i="Reinhard";break;case $h:i="OptimizedCineon";break;case ws:i="ACESFilmic";break;case ec:i="AgX";break;case np:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function sv(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ur).join(`
`)}function nv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ur).join(`
`)}function ov(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function lv(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=e.getActiveAttrib(t,a),n=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),i[n]={type:s.type,location:e.getAttribLocation(t,n),locationSize:o}}return i}function Ur(e){return e!==""}function Sh(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kn(e){return e.replace(hv,uv)}var cv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function uv(e,t){let i=ke[t];if(i===void 0){let r=cv.get(t);if(r!==void 0)i=ke[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Kn(i)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(e){return e.replace(dv,pv)}function pv(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Th(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function mv(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Nd?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function fv(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case zr:case Hr:t="ENVMAP_TYPE_CUBE";break;case Ts:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gv(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Hr:t="ENVMAP_MODE_REFRACTION";break}return t}function vv(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case ap:t="ENVMAP_BLENDING_MIX";break;case sp:t="ENVMAP_BLENDING_ADD";break}return t}function _v(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function xv(e,t,i,r){let a=e.getContext(),s=i.defines,n=i.vertexShader,o=i.fragmentShader,l=mv(i),h=fv(i),c=gv(i),u=vv(i),d=_v(i),m=i.isWebGL2?"":sv(i),g=nv(i),v=ov(s),f=a.createProgram(),p,_,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Ur).join(`
`),p.length>0&&(p+=`
`),_=[m,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Ur).join(`
`),_.length>0&&(_+=`
`)):(p=[Th(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),_=[m,Th(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Pi?"#define TONE_MAPPING":"",i.toneMapping!==Pi?ke.tonemapping_pars_fragment:"",i.toneMapping!==Pi?av("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,rv("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ur).join(`
`)),n=Kn(n),n=Sh(n,i),n=Eh(n,i),o=Kn(o),o=Sh(o,i),o=Eh(o,i),n=wh(n),o=wh(o),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=x+p+n,L=x+_+o,b=Mh(a,a.VERTEX_SHADER,y),C=Mh(a,a.FRAGMENT_SHADER,L);a.attachShader(f,b),a.attachShader(f,C),i.index0AttributeName!==void 0?a.bindAttribLocation(f,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(f,0,"position"),a.linkProgram(f);function U(k){if(e.debug.checkShaderErrors){let J=a.getProgramInfoLog(f).trim(),P=a.getShaderInfoLog(b).trim(),R=a.getShaderInfoLog(C).trim(),B=!0,z=!0;if(a.getProgramParameter(f,a.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,f,b,C);else{let G=bh(a,b,"vertex"),V=bh(a,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(f,a.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+G+`
`+V)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(P===""||R==="")&&(z=!1);z&&(k.diagnostics={runnable:B,programLog:J,vertexShader:{log:P,prefix:p},fragmentShader:{log:R,prefix:_}})}a.deleteShader(b),a.deleteShader(C),S=new ps(a,f),E=lv(a,f)}let S;this.getUniforms=function(){return S===void 0&&U(this),S};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let O=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=a.getProgramParameter(f,$g)),O},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(f),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=ev++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=C,this}var yv=0,Mv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bv(e),t.set(e,i)),i}},bv=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function Sv(e,t,i,r,a,s,n){let o=new Mc,l=new Mv,h=[],c=a.isWebGL2,u=a.logarithmicDepthBuffer,d=a.vertexTextures,m=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return S===0?"uv":`uv${S}`}function f(S,E,O,k,J){let P=k.fog,R=J.geometry,B=S.isMeshStandardMaterial?k.environment:null,z=(S.isMeshStandardMaterial?i:t).get(S.envMap||B),G=z&&z.mapping===Ts?z.image.height:null,V=g[S.type];S.precision!==null&&(m=a.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let Z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Y=Z!==void 0?Z.length:0,F=0;R.morphAttributes.position!==void 0&&(F=1),R.morphAttributes.normal!==void 0&&(F=2),R.morphAttributes.color!==void 0&&(F=3);let K,ue,xe,Ee;if(V){let ht=ri[V];K=ht.vertexShader,ue=ht.fragmentShader}else K=S.vertexShader,ue=S.fragmentShader,l.update(S),xe=l.getVertexShaderID(S),Ee=l.getFragmentShaderID(S);let we=e.getRenderTarget(),Le=J.isInstancedMesh===!0,Me=J.isBatchedMesh===!0,ze=!!S.map,I=!!S.matcap,le=!!z,te=!!S.aoMap,ie=!!S.lightMap,$=!!S.bumpMap,ge=!!S.normalMap,ye=!!S.displacementMap,be=!!S.emissiveMap,A=!!S.metalnessMap,M=!!S.roughnessMap,W=S.anisotropy>0,ne=S.clearcoat>0,ee=S.iridescence>0,se=S.sheen>0,Ce=S.transmission>0,pe=W&&!!S.anisotropyMap,Se=ne&&!!S.clearcoatMap,Te=ne&&!!S.clearcoatNormalMap,Oe=ne&&!!S.clearcoatRoughnessMap,re=ee&&!!S.iridescenceMap,N=ee&&!!S.iridescenceThicknessMap,ae=se&&!!S.sheenColorMap,ve=se&&!!S.sheenRoughnessMap,he=!!S.specularMap,_e=!!S.specularColorMap,Ie=!!S.specularIntensityMap,Xe=Ce&&!!S.transmissionMap,Ye=Ce&&!!S.thicknessMap,$e=!!S.gradientMap,oe=!!S.alphaMap,D=S.alphaTest>0,ce=!!S.alphaHash,fe=!!S.extensions,Ue=!!R.attributes.uv1,Ae=!!R.attributes.uv2,it=!!R.attributes.uv3,st=Pi;return S.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(st=e.toneMapping),{isWebGL2:c,shaderID:V,shaderType:S.type,shaderName:S.name,vertexShader:K,fragmentShader:ue,defines:S.defines,customVertexShaderID:xe,customFragmentShaderID:Ee,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Me,instancing:Le,instancingColor:Le&&J.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:we===null?e.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:_i,map:ze,matcap:I,envMap:le,envMapMode:le&&z.mapping,envMapCubeUVHeight:G,aoMap:te,lightMap:ie,bumpMap:$,normalMap:ge,displacementMap:d&&ye,emissiveMap:be,normalMapObjectSpace:ge&&S.normalMapType===_p,normalMapTangentSpace:ge&&S.normalMapType===cc,metalnessMap:A,roughnessMap:M,anisotropy:W,anisotropyMap:pe,clearcoat:ne,clearcoatMap:Se,clearcoatNormalMap:Te,clearcoatRoughnessMap:Oe,iridescence:ee,iridescenceMap:re,iridescenceThicknessMap:N,sheen:se,sheenColorMap:ae,sheenRoughnessMap:ve,specularMap:he,specularColorMap:_e,specularIntensityMap:Ie,transmission:Ce,transmissionMap:Xe,thicknessMap:Ye,gradientMap:$e,opaque:S.transparent===!1&&S.blending===Dr,alphaMap:oe,alphaTest:D,alphaHash:ce,combine:S.combine,mapUv:ze&&v(S.map.channel),aoMapUv:te&&v(S.aoMap.channel),lightMapUv:ie&&v(S.lightMap.channel),bumpMapUv:$&&v(S.bumpMap.channel),normalMapUv:ge&&v(S.normalMap.channel),displacementMapUv:ye&&v(S.displacementMap.channel),emissiveMapUv:be&&v(S.emissiveMap.channel),metalnessMapUv:A&&v(S.metalnessMap.channel),roughnessMapUv:M&&v(S.roughnessMap.channel),anisotropyMapUv:pe&&v(S.anisotropyMap.channel),clearcoatMapUv:Se&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Te&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:N&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ve&&v(S.sheenRoughnessMap.channel),specularMapUv:he&&v(S.specularMap.channel),specularColorMapUv:_e&&v(S.specularColorMap.channel),specularIntensityMapUv:Ie&&v(S.specularIntensityMap.channel),transmissionMapUv:Xe&&v(S.transmissionMap.channel),thicknessMapUv:Ye&&v(S.thicknessMap.channel),alphaMapUv:oe&&v(S.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ge||W),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUv1s:Ue,vertexUv2s:Ae,vertexUv3s:it,pointsUvs:J.isPoints===!0&&!!R.attributes.uv&&(ze||oe),fog:!!P,useFog:S.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:F,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&O.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,useLegacyLights:e._useLegacyLights,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===rt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Tt,flipSided:S.side===xt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:fe&&S.extensions.derivatives===!0,extensionFragDepth:fe&&S.extensions.fragDepth===!0,extensionDrawBuffers:fe&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:fe&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:fe&&S.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function p(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let O in S.defines)E.push(O),E.push(S.defines[O]);return S.isRawShaderMaterial===!1&&(_(E,S),x(E,S),E.push(e.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function _(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function x(S,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function y(S){let E=g[S.type],O;if(E){let k=ri[E];O=ga.clone(k.uniforms)}else O=S.uniforms;return O}function L(S,E){let O;for(let k=0,J=h.length;k<J;k++){let P=h[k];if(P.cacheKey===E){O=P,++O.usedTimes;break}}return O===void 0&&(O=new xv(e,E,S,s),h.push(O)),O}function b(S){if(--S.usedTimes===0){let E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function U(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:b,releaseShaderCache:C,programs:h,dispose:U}}function Ev(){let e=new WeakMap;function t(s){let n=e.get(s);return n===void 0&&(n={},e.set(s,n)),n}function i(s){e.delete(s)}function r(s,n,o){e.get(s)[n]=o}function a(){e=new WeakMap}return{get:t,remove:i,update:r,dispose:a}}function wv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Ah(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Rh(){let e=[],t=0,i=[],r=[],a=[];function s(){t=0,i.length=0,r.length=0,a.length=0}function n(u,d,m,g,v,f){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:f},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=f),t++,p}function o(u,d,m,g,v,f){let p=n(u,d,m,g,v,f);m.transmission>0?r.push(p):m.transparent===!0?a.push(p):i.push(p)}function l(u,d,m,g,v,f){let p=n(u,d,m,g,v,f);m.transmission>0?r.unshift(p):m.transparent===!0?a.unshift(p):i.unshift(p)}function h(u,d){i.length>1&&i.sort(u||wv),r.length>1&&r.sort(d||Ah),a.length>1&&a.sort(d||Ah)}function c(){for(let u=t,d=e.length;u<d;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:a,init:s,push:o,unshift:l,finish:c,sort:h}}function Tv(){let e=new WeakMap;function t(r,a){let s=e.get(r),n;return s===void 0?(n=new Rh,e.set(r,[n])):a>=s.length?(n=new Rh,s.push(n)):n=s[a],n}function i(){e=new WeakMap}return{get:t,dispose:i}}function Av(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new w,color:new Re};break;case"SpotLight":i={position:new w,direction:new w,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new w,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new w,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new w,halfWidth:new w,halfHeight:new w};break}return e[t.id]=i,i}}}function Rv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Cv=0;function Pv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Lv(e,t){let i=new Av,r=Rv(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)a.probe.push(new w);let s=new w,n=new He,o=new He;function l(c,u){let d=0,m=0,g=0;for(let k=0;k<9;k++)a.probe[k].set(0,0,0);let v=0,f=0,p=0,_=0,x=0,y=0,L=0,b=0,C=0,U=0,S=0;c.sort(Pv);let E=u===!0?Math.PI:1;for(let k=0,J=c.length;k<J;k++){let P=c[k],R=P.color,B=P.intensity,z=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=R.r*B*E,m+=R.g*B*E,g+=R.b*B*E;else if(P.isLightProbe){for(let V=0;V<9;V++)a.probe[V].addScaledVector(P.sh.coefficients[V],B);S++}else if(P.isDirectionalLight){let V=i.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity*E),P.castShadow){let Z=P.shadow,Y=r.get(P);Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,a.directionalShadow[v]=Y,a.directionalShadowMap[v]=G,a.directionalShadowMatrix[v]=P.shadow.matrix,y++}a.directional[v]=V,v++}else if(P.isSpotLight){let V=i.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(R).multiplyScalar(B*E),V.distance=z,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,a.spot[p]=V;let Z=P.shadow;if(P.map&&(a.spotLightMap[C]=P.map,C++,Z.updateMatrices(P),P.castShadow&&U++),a.spotLightMatrix[p]=Z.matrix,P.castShadow){let Y=r.get(P);Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,a.spotShadow[p]=Y,a.spotShadowMap[p]=G,b++}p++}else if(P.isRectAreaLight){let V=i.get(P);V.color.copy(R).multiplyScalar(B),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),a.rectArea[_]=V,_++}else if(P.isPointLight){let V=i.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity*E),V.distance=P.distance,V.decay=P.decay,P.castShadow){let Z=P.shadow,Y=r.get(P);Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,Y.shadowCameraNear=Z.camera.near,Y.shadowCameraFar=Z.camera.far,a.pointShadow[f]=Y,a.pointShadowMap[f]=G,a.pointShadowMatrix[f]=P.shadow.matrix,L++}a.point[f]=V,f++}else if(P.isHemisphereLight){let V=i.get(P);V.skyColor.copy(P.color).multiplyScalar(B*E),V.groundColor.copy(P.groundColor).multiplyScalar(B*E),a.hemi[x]=V,x++}}_>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=de.LTC_FLOAT_1,a.rectAreaLTC2=de.LTC_FLOAT_2):(a.rectAreaLTC1=de.LTC_HALF_1,a.rectAreaLTC2=de.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=de.LTC_FLOAT_1,a.rectAreaLTC2=de.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(a.rectAreaLTC1=de.LTC_HALF_1,a.rectAreaLTC2=de.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),a.ambient[0]=d,a.ambient[1]=m,a.ambient[2]=g;let O=a.hash;(O.directionalLength!==v||O.pointLength!==f||O.spotLength!==p||O.rectAreaLength!==_||O.hemiLength!==x||O.numDirectionalShadows!==y||O.numPointShadows!==L||O.numSpotShadows!==b||O.numSpotMaps!==C||O.numLightProbes!==S)&&(a.directional.length=v,a.spot.length=p,a.rectArea.length=_,a.point.length=f,a.hemi.length=x,a.directionalShadow.length=y,a.directionalShadowMap.length=y,a.pointShadow.length=L,a.pointShadowMap.length=L,a.spotShadow.length=b,a.spotShadowMap.length=b,a.directionalShadowMatrix.length=y,a.pointShadowMatrix.length=L,a.spotLightMatrix.length=b+C-U,a.spotLightMap.length=C,a.numSpotLightShadowsWithMaps=U,a.numLightProbes=S,O.directionalLength=v,O.pointLength=f,O.spotLength=p,O.rectAreaLength=_,O.hemiLength=x,O.numDirectionalShadows=y,O.numPointShadows=L,O.numSpotShadows=b,O.numSpotMaps=C,O.numLightProbes=S,a.version=Cv++)}function h(c,u){let d=0,m=0,g=0,v=0,f=0,p=u.matrixWorldInverse;for(let _=0,x=c.length;_<x;_++){let y=c[_];if(y.isDirectionalLight){let L=a.directional[d];L.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),d++}else if(y.isSpotLight){let L=a.spot[g];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let L=a.rectArea[v];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(p),o.identity(),n.copy(y.matrixWorld),n.premultiply(p),o.extractRotation(n),L.halfWidth.set(y.width*.5,0,0),L.halfHeight.set(0,y.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let L=a.point[m];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let L=a.hemi[f];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(p),f++}}}return{setup:l,setupView:h,state:a}}function Ch(e,t){let i=new Lv(e,t),r=[],a=[];function s(){r.length=0,a.length=0}function n(c){r.push(c)}function o(c){a.push(c)}function l(c){i.setup(r,c)}function h(c){i.setupView(r,c)}return{init:s,state:{lightsArray:r,shadowsArray:a,lights:i},setupLights:l,setupLightsView:h,pushLight:n,pushShadow:o}}function Iv(e,t){let i=new WeakMap;function r(s,n=0){let o=i.get(s),l;return o===void 0?(l=new Ch(e,t),i.set(s,[l])):n>=o.length?(l=new Ch(e,t),o.push(l)):l=o[n],l}function a(){i=new WeakMap}return{get:r,dispose:a}}var Uv=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nv=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`;function Bv(e,t,i){let r=new Cs,a=new Q,s=new Q,n=new at,o=new Uv({depthPacking:vp}),l=new Nv,h={},c=i.maxTextureSize,u={[ei]:xt,[xt]:ei,[Tt]:Tt},d=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:Dv,fragmentShader:Ov}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new et;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Be(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let p=this.type;this.render=function(b,C,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let S=e.getRenderTarget(),E=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),k=e.state;k.setBlending(gi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let J=p!==mi&&this.type===mi,P=p===mi&&this.type!==mi;for(let R=0,B=b.length;R<B;R++){let z=b[R],G=z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let V=G.getFrameExtents();if(a.multiply(V),s.copy(G.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(s.x=Math.floor(c/V.x),a.x=s.x*V.x,G.mapSize.x=s.x),a.y>c&&(s.y=Math.floor(c/V.y),a.y=s.y*V.y,G.mapSize.y=s.y)),G.map===null||J===!0||P===!0){let Y=this.type!==mi?{minFilter:Pt,magFilter:Pt}:{};G.map!==null&&G.map.dispose(),G.map=new $t(a.x,a.y,Y),G.map.texture.name=z.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();let Z=G.getViewportCount();for(let Y=0;Y<Z;Y++){let F=G.getViewport(Y);n.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),k.viewport(n),G.updateMatrices(z,Y),r=G.getFrustum(),y(C,U,G.camera,z,this.type)}G.isPointLightShadow!==!0&&this.type===mi&&_(G,U),G.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(S,E,O)};function _(b,C){let U=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new $t(a.x,a.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(C,null,U,d,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(C,null,U,m,v,null)}function x(b,C,U,S){let E=null,O=U.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)E=O;else if(E=U.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let k=E.uuid,J=C.uuid,P=h[k];P===void 0&&(P={},h[k]=P);let R=P[J];R===void 0&&(R=E.clone(),P[J]=R,C.addEventListener("dispose",L)),E=R}if(E.visible=C.visible,E.wireframe=C.wireframe,S===mi?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:u[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,U.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=e.properties.get(E);k.light=U}return E}function y(b,C,U,S,E){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===mi)&&(!b.frustumCulled||r.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,b.matrixWorld);let k=t.update(b),J=b.material;if(Array.isArray(J)){let P=k.groups;for(let R=0,B=P.length;R<B;R++){let z=P[R],G=J[z.materialIndex];if(G&&G.visible){let V=x(b,G,S,E);b.onBeforeShadow(e,b,C,U,k,V,z),e.renderBufferDirect(U,null,k,V,b,z),b.onAfterShadow(e,b,C,U,k,V,z)}}}else if(J.visible){let P=x(b,J,S,E);b.onBeforeShadow(e,b,C,U,k,P,null),e.renderBufferDirect(U,null,k,P,b,null),b.onAfterShadow(e,b,C,U,k,P,null)}}let O=b.children;for(let k=0,J=O.length;k<J;k++)y(O[k],C,U,S,E)}function L(b){b.target.removeEventListener("dispose",L);for(let C in h){let U=h[C],S=b.target.uuid;S in U&&(U[S].dispose(),delete U[S])}}}function Fv(e,t,i){let r=i.isWebGL2;function a(){let D=!1,ce=new at,fe=null,Ue=new at(0,0,0,0);return{setMask:function(Ae){fe!==Ae&&!D&&(e.colorMask(Ae,Ae,Ae,Ae),fe=Ae)},setLocked:function(Ae){D=Ae},setClear:function(Ae,it,st,ht,Ft){Ft===!0&&(Ae*=ht,it*=ht,st*=ht),ce.set(Ae,it,st,ht),Ue.equals(ce)===!1&&(e.clearColor(Ae,it,st,ht),Ue.copy(ce))},reset:function(){D=!1,fe=null,Ue.set(-1,0,0,0)}}}function s(){let D=!1,ce=null,fe=null,Ue=null;return{setTest:function(Ae){Ae?Me(e.DEPTH_TEST):ze(e.DEPTH_TEST)},setMask:function(Ae){ce!==Ae&&!D&&(e.depthMask(Ae),ce=Ae)},setFunc:function(Ae){if(fe!==Ae){switch(Ae){case Kd:e.depthFunc(e.NEVER);break;case Qd:e.depthFunc(e.ALWAYS);break;case $d:e.depthFunc(e.LESS);break;case ms:e.depthFunc(e.LEQUAL);break;case ep:e.depthFunc(e.EQUAL);break;case tp:e.depthFunc(e.GEQUAL);break;case ip:e.depthFunc(e.GREATER);break;case rp:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=Ae}},setLocked:function(Ae){D=Ae},setClear:function(Ae){Ue!==Ae&&(e.clearDepth(Ae),Ue=Ae)},reset:function(){D=!1,ce=null,fe=null,Ue=null}}}function n(){let D=!1,ce=null,fe=null,Ue=null,Ae=null,it=null,st=null,ht=null,Ft=null;return{setTest:function(Qe){D||(Qe?Me(e.STENCIL_TEST):ze(e.STENCIL_TEST))},setMask:function(Qe){ce!==Qe&&!D&&(e.stencilMask(Qe),ce=Qe)},setFunc:function(Qe,ti,ii){(fe!==Qe||Ue!==ti||Ae!==ii)&&(e.stencilFunc(Qe,ti,ii),fe=Qe,Ue=ti,Ae=ii)},setOp:function(Qe,ti,ii){(it!==Qe||st!==ti||ht!==ii)&&(e.stencilOp(Qe,ti,ii),it=Qe,st=ti,ht=ii)},setLocked:function(Qe){D=Qe},setClear:function(Qe){Ft!==Qe&&(e.clearStencil(Qe),Ft=Qe)},reset:function(){D=!1,ce=null,fe=null,Ue=null,Ae=null,it=null,st=null,ht=null,Ft=null}}}let o=new a,l=new s,h=new n,c=new WeakMap,u=new WeakMap,d={},m={},g=new WeakMap,v=[],f=null,p=!1,_=null,x=null,y=null,L=null,b=null,C=null,U=null,S=new Re(0,0,0),E=0,O=!1,k=null,J=null,P=null,R=null,B=null,z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=V>=1):Z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=V>=2);let Y=null,F={},K=e.getParameter(e.SCISSOR_BOX),ue=e.getParameter(e.VIEWPORT),xe=new at().fromArray(K),Ee=new at().fromArray(ue);function we(D,ce,fe,Ue){let Ae=new Uint8Array(4),it=e.createTexture();e.bindTexture(D,it),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let st=0;st<fe;st++)r&&(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)?e.texImage3D(ce,0,e.RGBA,1,1,Ue,0,e.RGBA,e.UNSIGNED_BYTE,Ae):e.texImage2D(ce+st,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ae);return it}let Le={};Le[e.TEXTURE_2D]=we(e.TEXTURE_2D,e.TEXTURE_2D,1),Le[e.TEXTURE_CUBE_MAP]=we(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Le[e.TEXTURE_2D_ARRAY]=we(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Le[e.TEXTURE_3D]=we(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Me(e.DEPTH_TEST),l.setFunc(ms),be(!1),A(hl),Me(e.CULL_FACE),ge(gi);function Me(D){d[D]!==!0&&(e.enable(D),d[D]=!0)}function ze(D){d[D]!==!1&&(e.disable(D),d[D]=!1)}function I(D,ce){return m[D]!==ce?(e.bindFramebuffer(D,ce),m[D]=ce,r&&(D===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=ce),D===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=ce)),!0):!1}function le(D,ce){let fe=v,Ue=!1;if(D)if(fe=g.get(ce),fe===void 0&&(fe=[],g.set(ce,fe)),D.isWebGLMultipleRenderTargets){let Ae=D.texture;if(fe.length!==Ae.length||fe[0]!==e.COLOR_ATTACHMENT0){for(let it=0,st=Ae.length;it<st;it++)fe[it]=e.COLOR_ATTACHMENT0+it;fe.length=Ae.length,Ue=!0}}else fe[0]!==e.COLOR_ATTACHMENT0&&(fe[0]=e.COLOR_ATTACHMENT0,Ue=!0);else fe[0]!==e.BACK&&(fe[0]=e.BACK,Ue=!0);Ue&&(i.isWebGL2?e.drawBuffers(fe):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(fe))}function te(D){return f!==D?(e.useProgram(D),f=D,!0):!1}let ie={[Yi]:e.FUNC_ADD,[Od]:e.FUNC_SUBTRACT,[Bd]:e.FUNC_REVERSE_SUBTRACT};if(r)ie[dl]=e.MIN,ie[pl]=e.MAX;else{let D=t.get("EXT_blend_minmax");D!==null&&(ie[dl]=D.MIN_EXT,ie[pl]=D.MAX_EXT)}let $={[Fd]:e.ZERO,[zd]:e.ONE,[Hd]:e.SRC_COLOR,[Vn]:e.SRC_ALPHA,[jd]:e.SRC_ALPHA_SATURATE,[Wd]:e.DST_COLOR,[Gd]:e.DST_ALPHA,[kd]:e.ONE_MINUS_SRC_COLOR,[Wn]:e.ONE_MINUS_SRC_ALPHA,[Xd]:e.ONE_MINUS_DST_COLOR,[Vd]:e.ONE_MINUS_DST_ALPHA,[qd]:e.CONSTANT_COLOR,[Yd]:e.ONE_MINUS_CONSTANT_COLOR,[Zd]:e.CONSTANT_ALPHA,[Jd]:e.ONE_MINUS_CONSTANT_ALPHA};function ge(D,ce,fe,Ue,Ae,it,st,ht,Ft,Qe){if(D===gi){p===!0&&(ze(e.BLEND),p=!1);return}if(p===!1&&(Me(e.BLEND),p=!0),D!==Dd){if(D!==_||Qe!==O){if((x!==Yi||b!==Yi)&&(e.blendEquation(e.FUNC_ADD),x=Yi,b=Yi),Qe)switch(D){case Dr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $i:e.blendFunc(e.ONE,e.ONE);break;case cl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ul:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Dr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $i:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case cl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ul:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,L=null,C=null,U=null,S.set(0,0,0),E=0,_=D,O=Qe}return}Ae=Ae||ce,it=it||fe,st=st||Ue,(ce!==x||Ae!==b)&&(e.blendEquationSeparate(ie[ce],ie[Ae]),x=ce,b=Ae),(fe!==y||Ue!==L||it!==C||st!==U)&&(e.blendFuncSeparate($[fe],$[Ue],$[it],$[st]),y=fe,L=Ue,C=it,U=st),(ht.equals(S)===!1||Ft!==E)&&(e.blendColor(ht.r,ht.g,ht.b,Ft),S.copy(ht),E=Ft),_=D,O=!1}function ye(D,ce){D.side===Tt?ze(e.CULL_FACE):Me(e.CULL_FACE);let fe=D.side===xt;ce&&(fe=!fe),be(fe),D.blending===Dr&&D.transparent===!1?ge(gi):ge(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let Ue=D.stencilWrite;h.setTest(Ue),Ue&&(h.setMask(D.stencilWriteMask),h.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),h.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),W(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(e.SAMPLE_ALPHA_TO_COVERAGE):ze(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(D){k!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),k=D)}function A(D){D!==Id?(Me(e.CULL_FACE),D!==J&&(D===hl?e.cullFace(e.BACK):D===Ud?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ze(e.CULL_FACE),J=D}function M(D){D!==P&&(G&&e.lineWidth(D),P=D)}function W(D,ce,fe){D?(Me(e.POLYGON_OFFSET_FILL),(R!==ce||B!==fe)&&(e.polygonOffset(ce,fe),R=ce,B=fe)):ze(e.POLYGON_OFFSET_FILL)}function ne(D){D?Me(e.SCISSOR_TEST):ze(e.SCISSOR_TEST)}function ee(D){D===void 0&&(D=e.TEXTURE0+z-1),Y!==D&&(e.activeTexture(D),Y=D)}function se(D,ce,fe){fe===void 0&&(Y===null?fe=e.TEXTURE0+z-1:fe=Y);let Ue=F[fe];Ue===void 0&&(Ue={type:void 0,texture:void 0},F[fe]=Ue),(Ue.type!==D||Ue.texture!==ce)&&(Y!==fe&&(e.activeTexture(fe),Y=fe),e.bindTexture(D,ce||Le[D]),Ue.type=D,Ue.texture=ce)}function Ce(){let D=F[Y];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pe(){try{e.compressedTexImage2D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{e.compressedTexImage3D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{e.texSubImage2D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(){try{e.texSubImage3D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function N(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{e.texStorage2D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{e.texStorage3D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function he(){try{e.texImage2D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{e.texImage3D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(D){xe.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),xe.copy(D))}function Xe(D){Ee.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),Ee.copy(D))}function Ye(D,ce){let fe=u.get(ce);fe===void 0&&(fe=new WeakMap,u.set(ce,fe));let Ue=fe.get(D);Ue===void 0&&(Ue=e.getUniformBlockIndex(ce,D.name),fe.set(D,Ue))}function $e(D,ce){let fe=u.get(ce).get(D);c.get(ce)!==fe&&(e.uniformBlockBinding(ce,fe,D.__bindingPointIndex),c.set(ce,fe))}function oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},Y=null,F={},m={},g=new WeakMap,v=[],f=null,p=!1,_=null,x=null,y=null,L=null,b=null,C=null,U=null,S=new Re(0,0,0),E=0,O=!1,k=null,J=null,P=null,R=null,B=null,xe.set(0,0,e.canvas.width,e.canvas.height),Ee.set(0,0,e.canvas.width,e.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Me,disable:ze,bindFramebuffer:I,drawBuffers:le,useProgram:te,setBlending:ge,setMaterial:ye,setFlipSided:be,setCullFace:A,setLineWidth:M,setPolygonOffset:W,setScissorTest:ne,activeTexture:ee,bindTexture:se,unbindTexture:Ce,compressedTexImage2D:pe,compressedTexImage3D:Se,texImage2D:he,texImage3D:_e,updateUBOMapping:Ye,uniformBlockBinding:$e,texStorage2D:ae,texStorage3D:ve,texSubImage2D:Te,texSubImage3D:Oe,compressedTexSubImage2D:re,compressedTexSubImage3D:N,scissor:Ie,viewport:Xe,reset:oe}}function zv(e,t,i,r,a,s,n){let o=a.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):bs("canvas")}function v(A,M,W,ne){let ee=1;if((A.width>ne||A.height>ne)&&(ee=ne/Math.max(A.width,A.height)),ee<1||M===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let se=M?Ms:Math.floor,Ce=se(ee*A.width),pe=se(ee*A.height);u===void 0&&(u=g(Ce,pe));let Se=W?g(Ce,pe):u;return Se.width=Ce,Se.height=pe,Se.getContext("2d").drawImage(A,0,0,Ce,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Ce+"x"+pe+")."),Se}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function f(A){return Zn(A.width)&&Zn(A.height)}function p(A){return o?!1:A.wrapS!==Jt||A.wrapT!==Jt||A.minFilter!==Pt&&A.minFilter!==Gt}function _(A,M){return A.generateMipmaps&&M&&A.minFilter!==Pt&&A.minFilter!==Gt}function x(A){e.generateMipmap(A)}function y(A,M,W,ne,ee=!1){if(o===!1)return M;if(A!==null){if(e[A]!==void 0)return e[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let se=M;if(M===e.RED&&(W===e.FLOAT&&(se=e.R32F),W===e.HALF_FLOAT&&(se=e.R16F),W===e.UNSIGNED_BYTE&&(se=e.R8)),M===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(se=e.R8UI),W===e.UNSIGNED_SHORT&&(se=e.R16UI),W===e.UNSIGNED_INT&&(se=e.R32UI),W===e.BYTE&&(se=e.R8I),W===e.SHORT&&(se=e.R16I),W===e.INT&&(se=e.R32I)),M===e.RG&&(W===e.FLOAT&&(se=e.RG32F),W===e.HALF_FLOAT&&(se=e.RG16F),W===e.UNSIGNED_BYTE&&(se=e.RG8)),M===e.RGBA){let Ce=ee?vs:tt.getTransfer(ne);W===e.FLOAT&&(se=e.RGBA32F),W===e.HALF_FLOAT&&(se=e.RGBA16F),W===e.UNSIGNED_BYTE&&(se=Ce===rt?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT_4_4_4_4&&(se=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(se=e.RGB5_A1)}return(se===e.R16F||se===e.R32F||se===e.RG16F||se===e.RG32F||se===e.RGBA16F||se===e.RGBA32F)&&t.get("EXT_color_buffer_float"),se}function L(A,M,W){return _(A,W)===!0||A.isFramebufferTexture&&A.minFilter!==Pt&&A.minFilter!==Gt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function b(A){return A===Pt||A===ml||A===nn?e.NEAREST:e.LINEAR}function C(A){let M=A.target;M.removeEventListener("dispose",C),S(M),M.isVideoTexture&&c.delete(M)}function U(A){let M=A.target;M.removeEventListener("dispose",U),O(M)}function S(A){let M=r.get(A);if(M.__webglInit===void 0)return;let W=A.source,ne=d.get(W);if(ne){let ee=ne[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(A),Object.keys(ne).length===0&&d.delete(W)}r.remove(A)}function E(A){let M=r.get(A);e.deleteTexture(M.__webglTexture);let W=A.source,ne=d.get(W);delete ne[M.__cacheKey],n.memory.textures--}function O(A){let M=A.texture,W=r.get(A),ne=r.get(M);if(ne.__webglTexture!==void 0&&(e.deleteTexture(ne.__webglTexture),n.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(W.__webglFramebuffer[ee]))for(let se=0;se<W.__webglFramebuffer[ee].length;se++)e.deleteFramebuffer(W.__webglFramebuffer[ee][se]);else e.deleteFramebuffer(W.__webglFramebuffer[ee]);W.__webglDepthbuffer&&e.deleteRenderbuffer(W.__webglDepthbuffer[ee])}else{if(Array.isArray(W.__webglFramebuffer))for(let ee=0;ee<W.__webglFramebuffer.length;ee++)e.deleteFramebuffer(W.__webglFramebuffer[ee]);else e.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&e.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&e.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let ee=0;ee<W.__webglColorRenderbuffer.length;ee++)W.__webglColorRenderbuffer[ee]&&e.deleteRenderbuffer(W.__webglColorRenderbuffer[ee]);W.__webglDepthRenderbuffer&&e.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ee=0,se=M.length;ee<se;ee++){let Ce=r.get(M[ee]);Ce.__webglTexture&&(e.deleteTexture(Ce.__webglTexture),n.memory.textures--),r.remove(M[ee])}r.remove(M),r.remove(A)}let k=0;function J(){k=0}function P(){let A=k;return A>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+a.maxTextures),k+=1,A}function R(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function B(A,M){let W=r.get(A);if(A.isVideoTexture&&ye(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){let ne=A.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(W,A,M);return}}i.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+M)}function z(A,M){let W=r.get(A);if(A.version>0&&W.__version!==A.version){xe(W,A,M);return}i.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+M)}function G(A,M){let W=r.get(A);if(A.version>0&&W.__version!==A.version){xe(W,A,M);return}i.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+M)}function V(A,M){let W=r.get(A);if(A.version>0&&W.__version!==A.version){Ee(W,A,M);return}i.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+M)}let Z={[pa]:e.REPEAT,[Jt]:e.CLAMP_TO_EDGE,[qn]:e.MIRRORED_REPEAT},Y={[Pt]:e.NEAREST,[ml]:e.NEAREST_MIPMAP_NEAREST,[nn]:e.NEAREST_MIPMAP_LINEAR,[Gt]:e.LINEAR,[op]:e.LINEAR_MIPMAP_NEAREST,[ma]:e.LINEAR_MIPMAP_LINEAR},F={[xp]:e.NEVER,[wp]:e.ALWAYS,[yp]:e.LESS,[uc]:e.LEQUAL,[Mp]:e.EQUAL,[Ep]:e.GEQUAL,[bp]:e.GREATER,[Sp]:e.NOTEQUAL};function K(A,M,W){if(W?(e.texParameteri(A,e.TEXTURE_WRAP_S,Z[M.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,Z[M.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,Z[M.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,Y[M.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,Y[M.minFilter])):(e.texParameteri(A,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(A,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(M.wrapS!==Jt||M.wrapT!==Jt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(A,e.TEXTURE_MAG_FILTER,b(M.magFilter)),e.texParameteri(A,e.TEXTURE_MIN_FILTER,b(M.minFilter)),M.minFilter!==Pt&&M.minFilter!==Gt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,F[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ne=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===Pt||M.minFilter!==nn&&M.minFilter!==ma||M.type===Ci&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===vi&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||r.get(M).__currentAnisotropy)&&(e.texParameterf(A,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy)}}function ue(A,M){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",C));let ne=M.source,ee=d.get(ne);ee===void 0&&(ee={},d.set(ne,ee));let se=R(M);if(se!==A.__cacheKey){ee[se]===void 0&&(ee[se]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,W=!0),ee[se].usedTimes++;let Ce=ee[A.__cacheKey];Ce!==void 0&&(ee[A.__cacheKey].usedTimes--,Ce.usedTimes===0&&E(M)),A.__cacheKey=se,A.__webglTexture=ee[se].texture}return W}function xe(A,M,W){let ne=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=e.TEXTURE_3D);let ee=ue(A,M),se=M.source;i.bindTexture(ne,A.__webglTexture,e.TEXTURE0+W);let Ce=r.get(se);if(se.version!==Ce.__version||ee===!0){i.activeTexture(e.TEXTURE0+W);let pe=tt.getPrimaries(tt.workingColorSpace),Se=M.colorSpace===Vt?null:tt.getPrimaries(M.colorSpace),Te=M.colorSpace===Vt||pe===Se?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Oe=p(M)&&f(M.image)===!1,re=v(M.image,Oe,!1,a.maxTextureSize);re=be(M,re);let N=f(re)||o,ae=s.convert(M.format,M.colorSpace),ve=s.convert(M.type),he=y(M.internalFormat,ae,ve,M.colorSpace,M.isVideoTexture);K(ne,M,N);let _e,Ie=M.mipmaps,Xe=o&&M.isVideoTexture!==!0&&he!==lc,Ye=Ce.__version===void 0||ee===!0,$e=L(M,re,N);if(M.isDepthTexture)he=e.DEPTH_COMPONENT,o?M.type===Ci?he=e.DEPTH_COMPONENT32F:M.type===Ri?he=e.DEPTH_COMPONENT24:M.type===Ji?he=e.DEPTH24_STENCIL8:he=e.DEPTH_COMPONENT16:M.type===Ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Ki&&he===e.DEPTH_COMPONENT&&M.type!==ao&&M.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Ri,ve=s.convert(M.type)),M.format===kr&&he===e.DEPTH_COMPONENT&&(he=e.DEPTH_STENCIL,M.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Ji,ve=s.convert(M.type))),Ye&&(Xe?i.texStorage2D(e.TEXTURE_2D,1,he,re.width,re.height):i.texImage2D(e.TEXTURE_2D,0,he,re.width,re.height,0,ae,ve,null));else if(M.isDataTexture)if(Ie.length>0&&N){Xe&&Ye&&i.texStorage2D(e.TEXTURE_2D,$e,he,Ie[0].width,Ie[0].height);for(let oe=0,D=Ie.length;oe<D;oe++)_e=Ie[oe],Xe?i.texSubImage2D(e.TEXTURE_2D,oe,0,0,_e.width,_e.height,ae,ve,_e.data):i.texImage2D(e.TEXTURE_2D,oe,he,_e.width,_e.height,0,ae,ve,_e.data);M.generateMipmaps=!1}else Xe?(Ye&&i.texStorage2D(e.TEXTURE_2D,$e,he,re.width,re.height),i.texSubImage2D(e.TEXTURE_2D,0,0,0,re.width,re.height,ae,ve,re.data)):i.texImage2D(e.TEXTURE_2D,0,he,re.width,re.height,0,ae,ve,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Xe&&Ye&&i.texStorage3D(e.TEXTURE_2D_ARRAY,$e,he,Ie[0].width,Ie[0].height,re.depth);for(let oe=0,D=Ie.length;oe<D;oe++)_e=Ie[oe],M.format!==Kt?ae!==null?Xe?i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,_e.width,_e.height,re.depth,ae,_e.data,0,0):i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,he,_e.width,_e.height,re.depth,0,_e.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?i.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,_e.width,_e.height,re.depth,ae,ve,_e.data):i.texImage3D(e.TEXTURE_2D_ARRAY,oe,he,_e.width,_e.height,re.depth,0,ae,ve,_e.data)}else{Xe&&Ye&&i.texStorage2D(e.TEXTURE_2D,$e,he,Ie[0].width,Ie[0].height);for(let oe=0,D=Ie.length;oe<D;oe++)_e=Ie[oe],M.format!==Kt?ae!==null?Xe?i.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,_e.width,_e.height,ae,_e.data):i.compressedTexImage2D(e.TEXTURE_2D,oe,he,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?i.texSubImage2D(e.TEXTURE_2D,oe,0,0,_e.width,_e.height,ae,ve,_e.data):i.texImage2D(e.TEXTURE_2D,oe,he,_e.width,_e.height,0,ae,ve,_e.data)}else if(M.isDataArrayTexture)Xe?(Ye&&i.texStorage3D(e.TEXTURE_2D_ARRAY,$e,he,re.width,re.height,re.depth),i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ae,ve,re.data)):i.texImage3D(e.TEXTURE_2D_ARRAY,0,he,re.width,re.height,re.depth,0,ae,ve,re.data);else if(M.isData3DTexture)Xe?(Ye&&i.texStorage3D(e.TEXTURE_3D,$e,he,re.width,re.height,re.depth),i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ae,ve,re.data)):i.texImage3D(e.TEXTURE_3D,0,he,re.width,re.height,re.depth,0,ae,ve,re.data);else if(M.isFramebufferTexture){if(Ye)if(Xe)i.texStorage2D(e.TEXTURE_2D,$e,he,re.width,re.height);else{let oe=re.width,D=re.height;for(let ce=0;ce<$e;ce++)i.texImage2D(e.TEXTURE_2D,ce,he,oe,D,0,ae,ve,null),oe>>=1,D>>=1}}else if(Ie.length>0&&N){Xe&&Ye&&i.texStorage2D(e.TEXTURE_2D,$e,he,Ie[0].width,Ie[0].height);for(let oe=0,D=Ie.length;oe<D;oe++)_e=Ie[oe],Xe?i.texSubImage2D(e.TEXTURE_2D,oe,0,0,ae,ve,_e):i.texImage2D(e.TEXTURE_2D,oe,he,ae,ve,_e);M.generateMipmaps=!1}else Xe?(Ye&&i.texStorage2D(e.TEXTURE_2D,$e,he,re.width,re.height),i.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,ve,re)):i.texImage2D(e.TEXTURE_2D,0,he,ae,ve,re);_(M,N)&&x(ne),Ce.__version=se.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ee(A,M,W){if(M.image.length!==6)return;let ne=ue(A,M),ee=M.source;i.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+W);let se=r.get(ee);if(ee.version!==se.__version||ne===!0){i.activeTexture(e.TEXTURE0+W);let Ce=tt.getPrimaries(tt.workingColorSpace),pe=M.colorSpace===Vt?null:tt.getPrimaries(M.colorSpace),Se=M.colorSpace===Vt||Ce===pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Te=M.isCompressedTexture||M.image[0].isCompressedTexture,Oe=M.image[0]&&M.image[0].isDataTexture,re=[];for(let oe=0;oe<6;oe++)!Te&&!Oe?re[oe]=v(M.image[oe],!1,!0,a.maxCubemapSize):re[oe]=Oe?M.image[oe].image:M.image[oe],re[oe]=be(M,re[oe]);let N=re[0],ae=f(N)||o,ve=s.convert(M.format,M.colorSpace),he=s.convert(M.type),_e=y(M.internalFormat,ve,he,M.colorSpace),Ie=o&&M.isVideoTexture!==!0,Xe=se.__version===void 0||ne===!0,Ye=L(M,N,ae);K(e.TEXTURE_CUBE_MAP,M,ae);let $e;if(Te){Ie&&Xe&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,_e,N.width,N.height);for(let oe=0;oe<6;oe++){$e=re[oe].mipmaps;for(let D=0;D<$e.length;D++){let ce=$e[D];M.format!==Kt?ve!==null?Ie?i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D,0,0,ce.width,ce.height,ve,ce.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D,_e,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D,0,0,ce.width,ce.height,ve,he,ce.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D,_e,ce.width,ce.height,0,ve,he,ce.data)}}}else{$e=M.mipmaps,Ie&&Xe&&($e.length>0&&Ye++,i.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,_e,re[0].width,re[0].height));for(let oe=0;oe<6;oe++)if(Oe){Ie?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,re[oe].width,re[oe].height,ve,he,re[oe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,_e,re[oe].width,re[oe].height,0,ve,he,re[oe].data);for(let D=0;D<$e.length;D++){let ce=$e[D].image[oe].image;Ie?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D+1,0,0,ce.width,ce.height,ve,he,ce.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D+1,_e,ce.width,ce.height,0,ve,he,ce.data)}}else{Ie?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ve,he,re[oe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,_e,ve,he,re[oe]);for(let D=0;D<$e.length;D++){let ce=$e[D];Ie?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D+1,0,0,ve,he,ce.image[oe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D+1,_e,ve,he,ce.image[oe])}}}_(M,ae)&&x(e.TEXTURE_CUBE_MAP),se.__version=ee.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function we(A,M,W,ne,ee,se){let Ce=s.convert(W.format,W.colorSpace),pe=s.convert(W.type),Se=y(W.internalFormat,Ce,pe,W.colorSpace);if(!r.get(M).__hasExternalTextures){let Te=Math.max(1,M.width>>se),Oe=Math.max(1,M.height>>se);ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY?i.texImage3D(ee,se,Se,Te,Oe,M.depth,0,Ce,pe,null):i.texImage2D(ee,se,Se,Te,Oe,0,Ce,pe,null)}i.bindFramebuffer(e.FRAMEBUFFER,A),ge(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,ee,r.get(W).__webglTexture,0,$(M)):(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ne,ee,r.get(W).__webglTexture,se),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Le(A,M,W){if(e.bindRenderbuffer(e.RENDERBUFFER,A),M.depthBuffer&&!M.stencilBuffer){let ne=o===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(W||ge(M)){let ee=M.depthTexture;ee&&ee.isDepthTexture&&(ee.type===Ci?ne=e.DEPTH_COMPONENT32F:ee.type===Ri&&(ne=e.DEPTH_COMPONENT24));let se=$(M);ge(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se,ne,M.width,M.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,se,ne,M.width,M.height)}else e.renderbufferStorage(e.RENDERBUFFER,ne,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,A)}else if(M.depthBuffer&&M.stencilBuffer){let ne=$(M);W&&ge(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,e.DEPTH24_STENCIL8,M.width,M.height):ge(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,e.DEPTH24_STENCIL8,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,A)}else{let ne=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ee=0;ee<ne.length;ee++){let se=ne[ee],Ce=s.convert(se.format,se.colorSpace),pe=s.convert(se.type),Se=y(se.internalFormat,Ce,pe,se.colorSpace),Te=$(M);W&&ge(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te,Se,M.width,M.height):ge(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te,Se,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,Se,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Me(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);let W=r.get(M.depthTexture).__webglTexture,ne=$(M);if(M.depthTexture.format===Ki)ge(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,W,0,ne):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,W,0);else if(M.depthTexture.format===kr)ge(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,W,0,ne):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function ze(A){let M=r.get(A),W=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Me(M.__webglFramebuffer,A)}else if(W){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]=e.createRenderbuffer(),Le(M.__webglDepthbuffer[ne],A,!1)}else i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=e.createRenderbuffer(),Le(M.__webglDepthbuffer,A,!1);i.bindFramebuffer(e.FRAMEBUFFER,null)}function I(A,M,W){let ne=r.get(A);M!==void 0&&we(ne.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&ze(A)}function le(A){let M=A.texture,W=r.get(A),ne=r.get(M);A.addEventListener("dispose",U),A.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture()),ne.__version=M.version,n.memory.textures++);let ee=A.isWebGLCubeRenderTarget===!0,se=A.isWebGLMultipleRenderTargets===!0,Ce=f(A)||o;if(ee){W.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(o&&M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[pe]=[];for(let Se=0;Se<M.mipmaps.length;Se++)W.__webglFramebuffer[pe][Se]=e.createFramebuffer()}else W.__webglFramebuffer[pe]=e.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)W.__webglFramebuffer[pe]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(se)if(a.drawBuffers){let pe=A.texture;for(let Se=0,Te=pe.length;Se<Te;Se++){let Oe=r.get(pe[Se]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=e.createTexture(),n.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&ge(A)===!1){let pe=se?M:[M];W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Se=0;Se<pe.length;Se++){let Te=pe[Se];W.__webglColorRenderbuffer[Se]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[Se]);let Oe=s.convert(Te.format,Te.colorSpace),re=s.convert(Te.type),N=y(Te.internalFormat,Oe,re,Te.colorSpace,A.isXRRenderTarget===!0),ae=$(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,N,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,W.__webglColorRenderbuffer[Se])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),Le(W.__webglDepthRenderbuffer,A,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ee){i.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),K(e.TEXTURE_CUBE_MAP,M,Ce);for(let pe=0;pe<6;pe++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)we(W.__webglFramebuffer[pe][Se],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Se);else we(W.__webglFramebuffer[pe],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);_(M,Ce)&&x(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(se){let pe=A.texture;for(let Se=0,Te=pe.length;Se<Te;Se++){let Oe=pe[Se],re=r.get(Oe);i.bindTexture(e.TEXTURE_2D,re.__webglTexture),K(e.TEXTURE_2D,Oe,Ce),we(W.__webglFramebuffer,A,Oe,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,0),_(Oe,Ce)&&x(e.TEXTURE_2D)}i.unbindTexture()}else{let pe=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?pe=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(pe,ne.__webglTexture),K(pe,M,Ce),o&&M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)we(W.__webglFramebuffer[Se],A,M,e.COLOR_ATTACHMENT0,pe,Se);else we(W.__webglFramebuffer,A,M,e.COLOR_ATTACHMENT0,pe,0);_(M,Ce)&&x(pe),i.unbindTexture()}A.depthBuffer&&ze(A)}function te(A){let M=f(A)||o,W=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ne=0,ee=W.length;ne<ee;ne++){let se=W[ne];if(_(se,M)){let Ce=A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,pe=r.get(se).__webglTexture;i.bindTexture(Ce,pe),x(Ce),i.unbindTexture()}}}function ie(A){if(o&&A.samples>0&&ge(A)===!1){let M=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],W=A.width,ne=A.height,ee=e.COLOR_BUFFER_BIT,se=[],Ce=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=r.get(A),Se=A.isWebGLMultipleRenderTargets===!0;if(Se)for(let Te=0;Te<M.length;Te++)i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Te=0;Te<M.length;Te++){se.push(e.COLOR_ATTACHMENT0+Te),A.depthBuffer&&se.push(Ce);let Oe=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if(Oe===!1&&(A.depthBuffer&&(ee|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ee|=e.STENCIL_BUFFER_BIT)),Se&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[Te]),Oe===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[Ce]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[Ce])),Se){let re=r.get(M[Te]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,re,0)}e.blitFramebuffer(0,0,W,ne,0,0,W,ne,ee,e.NEAREST),h&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,se)}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Se)for(let Te=0;Te<M.length;Te++){i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,pe.__webglColorRenderbuffer[Te]);let Oe=r.get(M[Te]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,Oe,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}}function $(A){return Math.min(a.maxSamples,A.samples)}function ge(A){let M=r.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ye(A){let M=n.render.frame;c.get(A)!==M&&(c.set(A,M),A.update())}function be(A,M){let W=A.colorSpace,ne=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Yn||W!==_i&&W!==Vt&&(tt.getTransfer(W)===rt?o===!1?t.has("EXT_sRGB")===!0&&ne===Kt?(A.format=Yn,A.minFilter=Gt,A.generateMipmaps=!1):M=fc.sRGBToLinear(M):(ne!==Kt||ee!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}this.allocateTextureUnit=P,this.resetTextureUnits=J,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=I,this.setupRenderTarget=le,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ge}function Hv(e,t,i){let r=i.isWebGL2;function a(s,n=Vt){let o,l=tt.getTransfer(n);if(s===Li)return e.UNSIGNED_BYTE;if(s===rc)return e.UNSIGNED_SHORT_4_4_4_4;if(s===ac)return e.UNSIGNED_SHORT_5_5_5_1;if(s===lp)return e.BYTE;if(s===hp)return e.SHORT;if(s===ao)return e.UNSIGNED_SHORT;if(s===ic)return e.INT;if(s===Ri)return e.UNSIGNED_INT;if(s===Ci)return e.FLOAT;if(s===vi)return r?e.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===cp)return e.ALPHA;if(s===Kt)return e.RGBA;if(s===up)return e.LUMINANCE;if(s===dp)return e.LUMINANCE_ALPHA;if(s===Ki)return e.DEPTH_COMPONENT;if(s===kr)return e.DEPTH_STENCIL;if(s===Yn)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===pp)return e.RED;if(s===sc)return e.RED_INTEGER;if(s===mp)return e.RG;if(s===nc)return e.RG_INTEGER;if(s===oc)return e.RGBA_INTEGER;if(s===on||s===ln||s===hn||s===cn)if(l===rt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===on)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ln)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===hn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===cn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===on)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ln)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===hn)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===cn)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===fl||s===gl||s===vl||s===_l)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===fl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===gl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===vl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===_l)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===lc)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===xl||s===yl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(s===xl)return l===rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===yl)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ml||s===bl||s===Sl||s===El||s===wl||s===Tl||s===Al||s===Rl||s===Cl||s===Pl||s===Ll||s===Il||s===Ul||s===Nl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(s===Ml)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===bl)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Sl)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===El)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===wl)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Tl)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Al)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Rl)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Cl)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Pl)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ll)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Il)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ul)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Nl)return l===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===un||s===Dl||s===Ol)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(s===un)return l===rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Dl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ol)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===fp||s===Bl||s===Fl||s===zl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(s===un)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Bl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Fl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===zl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ji?r?e.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):e[s]!==void 0?e[s]:null}return{convert:a}}var kv=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gv={type:"move"},Dn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,n=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),f=this._getHandJoint(l,g);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));n!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.rotation,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(Gv)))}return n!==null&&(n.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vv=class extends ir{constructor(e,t){super();let i=this,r=null,a=1,s=null,n="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,m=null,g=t.getContextAttributes(),v=null,f=null,p=[],_=[],x=new Q,y=null,L=new It;L.layers.enable(1),L.viewport=new at;let b=new It;b.layers.enable(2),b.viewport=new at;let C=[L,b],U=new kv;U.layers.enable(1),U.layers.enable(2);let S=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let K=p[F];return K===void 0&&(K=new Dn,p[F]=K),K.getTargetRaySpace()},this.getControllerGrip=function(F){let K=p[F];return K===void 0&&(K=new Dn,p[F]=K),K.getGripSpace()},this.getHand=function(F){let K=p[F];return K===void 0&&(K=new Dn,p[F]=K),K.getHandSpace()};function O(F){let K=_.indexOf(F.inputSource);if(K===-1)return;let ue=p[K];ue!==void 0&&(ue.update(F.inputSource,F.frame,l||s),ue.dispatchEvent({type:F.type,data:F.inputSource}))}function k(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",J);for(let F=0;F<p.length;F++){let K=_[F];K!==null&&(_[F]=null,p[F].disconnect(K))}S=null,E=null,e.setRenderTarget(v),d=null,u=null,c=null,r=null,f=null,Y.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){n=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",k),r.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:r.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new $t(d.framebufferWidth,d.framebufferHeight,{format:Kt,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,ue=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=g.stencil?kr:Ki,ue=g.stencil?Ji:Ri);let Ee={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(Ee),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),f=new $t(u.textureWidth,u.textureHeight,{format:Kt,type:Li,depthTexture:new Lc(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let we=e.properties.get(f);we.__ignoreDepthValues=u.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await r.requestReferenceSpace(n),Y.setContext(r),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function J(F){for(let K=0;K<F.removed.length;K++){let ue=F.removed[K],xe=_.indexOf(ue);xe>=0&&(_[xe]=null,p[xe].disconnect(ue))}for(let K=0;K<F.added.length;K++){let ue=F.added[K],xe=_.indexOf(ue);if(xe===-1){for(let we=0;we<p.length;we++)if(we>=_.length){_.push(ue),xe=we;break}else if(_[we]===null){_[we]=ue,xe=we;break}if(xe===-1)break}let Ee=p[xe];Ee&&Ee.connect(ue)}}let P=new w,R=new w;function B(F,K,ue){P.setFromMatrixPosition(K.matrixWorld),R.setFromMatrixPosition(ue.matrixWorld);let xe=P.distanceTo(R),Ee=K.projectionMatrix.elements,we=ue.projectionMatrix.elements,Le=Ee[14]/(Ee[10]-1),Me=Ee[14]/(Ee[10]+1),ze=(Ee[9]+1)/Ee[5],I=(Ee[9]-1)/Ee[5],le=(Ee[8]-1)/Ee[0],te=(we[8]+1)/we[0],ie=Le*le,$=Le*te,ge=xe/(-le+te),ye=ge*-le;K.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(ye),F.translateZ(ge),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();let be=Le+ge,A=Me+ge,M=ie-ye,W=$+(xe-ye),ne=ze*Me/A*be,ee=I*Me/A*be;F.projectionMatrix.makePerspective(M,W,ne,ee,be,A),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}function z(F,K){K===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(K.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;U.near=b.near=L.near=F.near,U.far=b.far=L.far=F.far,(S!==U.near||E!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),S=U.near,E=U.far);let K=F.parent,ue=U.cameras;z(U,K);for(let xe=0;xe<ue.length;xe++)z(ue[xe],K);ue.length===2?B(U,L,b):U.projectionMatrix.copy(L.projectionMatrix),G(F,U,K)};function G(F,K,ue){ue===null?F.matrix.copy(K.matrixWorld):(F.matrix.copy(ue.matrixWorld),F.matrix.invert(),F.matrix.multiply(K.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(K.projectionMatrix),F.projectionMatrixInverse.copy(K.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=fa*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(F){o=F,u!==null&&(u.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)};let V=null;function Z(F,K){if(h=K.getViewerPose(l||s),m=K,h!==null){let ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(f,d.framebuffer),e.setRenderTarget(f));let xe=!1;ue.length!==U.cameras.length&&(U.cameras.length=0,xe=!0);for(let Ee=0;Ee<ue.length;Ee++){let we=ue[Ee],Le=null;if(d!==null)Le=d.getViewport(we);else{let ze=c.getViewSubImage(u,we);Le=ze.viewport,Ee===0&&(e.setRenderTargetTextures(f,ze.colorTexture,u.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(f))}let Me=C[Ee];Me===void 0&&(Me=new It,Me.layers.enable(Ee),Me.viewport=new at,C[Ee]=Me),Me.matrix.fromArray(we.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(we.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Le.x,Le.y,Le.width,Le.height),Ee===0&&(U.matrix.copy(Me.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),xe===!0&&U.cameras.push(Me)}}for(let ue=0;ue<p.length;ue++){let xe=_[ue],Ee=p[ue];xe!==null&&Ee!==void 0&&Ee.update(xe,K,l||s)}V&&V(F,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let Y=new Cc;Y.setAnimationLoop(Z),this.setAnimationLoop=function(F){V=F},this.dispose=function(){}}};function Wv(e,t){function i(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function r(f,p){p.color.getRGB(f.fogColor.value,Ac(e)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function a(f,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(f,p):p.isMeshToonMaterial?(s(f,p),u(f,p)):p.isMeshPhongMaterial?(s(f,p),c(f,p)):p.isMeshStandardMaterial?(s(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,y)):p.isMeshMatcapMaterial?(s(f,p),g(f,p)):p.isMeshDepthMaterial?s(f,p):p.isMeshDistanceMaterial?(s(f,p),v(f,p)):p.isMeshNormalMaterial?s(f,p):p.isLineBasicMaterial?(n(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,_,x):p.isSpriteMaterial?h(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,i(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,i(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===xt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,i(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===xt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,i(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,i(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let _=t.get(p).envMap;if(_&&(f.envMap.value=_,f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap){f.lightMap.value=p.lightMap;let x=e._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=p.lightMapIntensity*x,i(p.lightMap,f.lightMapTransform)}p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,f.aoMapTransform))}function n(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,i(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,_,x){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*_,f.scale.value=x*.5,p.map&&(f.map.value=p.map,i(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,i(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,f.roughnessMapTransform)),t.get(p).envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,_){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xt&&f.clearcoatNormalScale.value.negate())),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function v(f,p){let _=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Xv(e,t,i,r){let a={},s={},n=[],o=i.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){let y=x.program;r.uniformBlockBinding(_,y)}function h(_,x){let y=a[_.id];y===void 0&&(g(_),y=c(_),a[_.id]=y,_.addEventListener("dispose",f));let L=x.program;r.updateUBOMapping(_,L);let b=t.render.frame;s[_.id]!==b&&(d(_),s[_.id]=b)}function c(_){let x=u();_.__bindingPointIndex=x;let y=e.createBuffer(),L=_.__size,b=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,L,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<o;_++)if(n.indexOf(_)===-1)return n.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let x=a[_.id],y=_.uniforms,L=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let b=0,C=y.length;b<C;b++){let U=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,E=U.length;S<E;S++){let O=U[S];if(m(O,b,S,L)===!0){let k=O.__offset,J=Array.isArray(O.value)?O.value:[O.value],P=0;for(let R=0;R<J.length;R++){let B=J[R],z=v(B);typeof B=="number"||typeof B=="boolean"?(O.__data[0]=B,e.bufferSubData(e.UNIFORM_BUFFER,k+P,O.__data)):B.isMatrix3?(O.__data[0]=B.elements[0],O.__data[1]=B.elements[1],O.__data[2]=B.elements[2],O.__data[3]=0,O.__data[4]=B.elements[3],O.__data[5]=B.elements[4],O.__data[6]=B.elements[5],O.__data[7]=0,O.__data[8]=B.elements[6],O.__data[9]=B.elements[7],O.__data[10]=B.elements[8],O.__data[11]=0):(B.toArray(O.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,k,O.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(_,x,y,L){let b=_.value,C=x+"_"+y;if(L[C]===void 0)return typeof b=="number"||typeof b=="boolean"?L[C]=b:L[C]=b.clone(),!0;{let U=L[C];if(typeof b=="number"||typeof b=="boolean"){if(U!==b)return L[C]=b,!0}else if(U.equals(b)===!1)return U.copy(b),!0}return!1}function g(_){let x=_.uniforms,y=0,L=16;for(let C=0,U=x.length;C<U;C++){let S=Array.isArray(x[C])?x[C]:[x[C]];for(let E=0,O=S.length;E<O;E++){let k=S[E],J=Array.isArray(k.value)?k.value:[k.value];for(let P=0,R=J.length;P<R;P++){let B=J[P],z=v(B),G=y%L;G!==0&&L-G<z.boundary&&(y+=L-G),k.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=z.storage}}}let b=y%L;return b>0&&(y+=L-b),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function f(_){let x=_.target;x.removeEventListener("dispose",f);let y=n.indexOf(x.__bindingPointIndex);n.splice(y,1),e.deleteBuffer(a[x.id]),delete a[x.id],delete s[x.id]}function p(){for(let _ in a)e.deleteBuffer(a[_]);n=[],a={},s={}}return{bind:l,update:h,dispose:p}}var co=class{constructor(e={}){let{canvas:t=Hp(),context:i=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=s;let d=new Uint32Array(4),m=new Int32Array(4),g=null,v=null,f=[],p=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this._useLegacyLights=!1,this.toneMapping=Pi,this.toneMappingExposure=1;let _=this,x=!1,y=0,L=0,b=null,C=-1,U=null,S=new at,E=new at,O=null,k=new Re(0),J=0,P=t.width,R=t.height,B=1,z=null,G=null,V=new at(0,0,P,R),Z=new at(0,0,P,R),Y=!1,F=new Cs,K=!1,ue=!1,xe=null,Ee=new He,we=new Q,Le=new w,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ze(){return b===null?B:1}let I=i;function le(T,H){for(let j=0;j<T.length;j++){let q=T[j],X=t.getContext(q,H);if(X!==null)return X}return null}try{let T={alpha:!0,depth:r,stencil:a,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ro}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",D,!1),I===null){let H=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&H.shift(),I=le(H,T),I===null)throw le(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let te,ie,$,ge,ye,be,A,M,W,ne,ee,se,Ce,pe,Se,Te,Oe,re,N,ae,ve,he,_e,Ie;function Xe(){te=new tg(I),ie=new Z0(I,te,e),te.init(ie),he=new Hv(I,te,ie),$=new Fv(I,te,ie),ge=new ag(I),ye=new Ev,be=new zv(I,te,$,ye,ie,he,ge),A=new K0(_),M=new eg(_),W=new um(I,ie),_e=new q0(I,te,W,ie),ne=new ig(I,W,ge,_e),ee=new lg(I,ne,W,ge),N=new og(I,ie,be),Te=new J0(ye),se=new Sv(_,A,M,te,ie,_e,Te),Ce=new Wv(_,ye),pe=new Tv,Se=new Iv(te,ie),re=new j0(_,A,M,$,ee,u,o),Oe=new Bv(_,ee,ie),Ie=new Xv(I,ge,ie,$),ae=new Y0(I,te,ge,ie),ve=new rg(I,te,ge,ie),ge.programs=se.programs,_.capabilities=ie,_.extensions=te,_.properties=ye,_.renderLists=pe,_.shadowMap=Oe,_.state=$,_.info=ge}Xe();let Ye=new Vv(_,I);this.xr=Ye,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(P,R,!1))},this.getSize=function(T){return T.set(P,R)},this.setSize=function(T,H,j=!0){if(Ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=T,R=H,t.width=Math.floor(T*B),t.height=Math.floor(H*B),j===!0&&(t.style.width=T+"px",t.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(P*B,R*B).floor()},this.setDrawingBufferSize=function(T,H,j){P=T,R=H,B=j,t.width=Math.floor(T*j),t.height=Math.floor(H*j),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(V)},this.setViewport=function(T,H,j,q){T.isVector4?V.set(T.x,T.y,T.z,T.w):V.set(T,H,j,q),$.viewport(S.copy(V).multiplyScalar(B).floor())},this.getScissor=function(T){return T.copy(Z)},this.setScissor=function(T,H,j,q){T.isVector4?Z.set(T.x,T.y,T.z,T.w):Z.set(T,H,j,q),$.scissor(E.copy(Z).multiplyScalar(B).floor())},this.getScissorTest=function(){return Y},this.setScissorTest=function(T){$.setScissorTest(Y=T)},this.setOpaqueSort=function(T){z=T},this.setTransparentSort=function(T){G=T},this.getClearColor=function(T){return T.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(T=!0,H=!0,j=!0){let q=0;if(T){let X=!1;if(b!==null){let me=b.texture.format;X=me===oc||me===nc||me===sc}if(X){let me=b.texture.type,Pe=me===Li||me===Ri||me===ao||me===Ji||me===rc||me===ac,Ne=re.getClearColor(),Fe=re.getClearAlpha(),je=Ne.r,Ge=Ne.g,Ve=Ne.b;Pe?(d[0]=je,d[1]=Ge,d[2]=Ve,d[3]=Fe,I.clearBufferuiv(I.COLOR,0,d)):(m[0]=je,m[1]=Ge,m[2]=Ve,m[3]=Fe,I.clearBufferiv(I.COLOR,0,m))}else q|=I.COLOR_BUFFER_BIT}H&&(q|=I.DEPTH_BUFFER_BIT),j&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",D,!1),pe.dispose(),Se.dispose(),ye.dispose(),A.dispose(),M.dispose(),ee.dispose(),_e.dispose(),Ie.dispose(),se.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",ht),Ye.removeEventListener("sessionend",Ft),xe&&(xe.dispose(),xe=null),Qe.stop()};function $e(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let T=ge.autoReset,H=Oe.enabled,j=Oe.autoUpdate,q=Oe.needsUpdate,X=Oe.type;Xe(),ge.autoReset=T,Oe.enabled=H,Oe.autoUpdate=j,Oe.needsUpdate=q,Oe.type=X}function D(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){let H=T.target;H.removeEventListener("dispose",ce),fe(H)}function fe(T){Ue(T),ye.remove(T)}function Ue(T){let H=ye.get(T).programs;H!==void 0&&(H.forEach(function(j){se.releaseProgram(j)}),T.isShaderMaterial&&se.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,j,q,X,me){H===null&&(H=Me);let Pe=X.isMesh&&X.matrixWorld.determinant()<0,Ne=Rd(T,H,j,q,X);$.setMaterial(q,Pe);let Fe=j.index,je=1;if(q.wireframe===!0){if(Fe=ne.getWireframeAttribute(j),Fe===void 0)return;je=2}let Ge=j.drawRange,Ve=j.attributes.position,bt=Ge.start*je,mt=(Ge.start+Ge.count)*je;me!==null&&(bt=Math.max(bt,me.start*je),mt=Math.min(mt,(me.start+me.count)*je)),Fe!==null?(bt=Math.max(bt,0),mt=Math.min(mt,Fe.count)):Ve!=null&&(bt=Math.max(bt,0),mt=Math.min(mt,Ve.count));let zt=mt-bt;if(zt<0||zt===1/0)return;_e.setup(X,q,Ne,j,Fe);let li,ct=ae;if(Fe!==null&&(li=W.get(Fe),ct=ve,ct.setIndex(li)),X.isMesh)q.wireframe===!0?($.setLineWidth(q.wireframeLinewidth*ze()),ct.setMode(I.LINES)):ct.setMode(I.TRIANGLES);else if(X.isLine){let We=q.linewidth;We===void 0&&(We=1),$.setLineWidth(We*ze()),X.isLineSegments?ct.setMode(I.LINES):X.isLineLoop?ct.setMode(I.LINE_LOOP):ct.setMode(I.LINE_STRIP)}else X.isPoints?ct.setMode(I.POINTS):X.isSprite&&ct.setMode(I.TRIANGLES);if(X.isBatchedMesh)ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)ct.renderInstances(bt,zt,X.count);else if(j.isInstancedBufferGeometry){let We=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,en=Math.min(j.instanceCount,We);ct.renderInstances(bt,zt,en)}else ct.render(bt,zt)};function Ae(T,H,j){T.transparent===!0&&T.side===Tt&&T.forceSinglePass===!1?(T.side=xt,T.needsUpdate=!0,La(T,H,j),T.side=ei,T.needsUpdate=!0,La(T,H,j),T.side=Tt):La(T,H,j)}this.compile=function(T,H,j=null){j===null&&(j=T),v=Se.get(j),v.init(),p.push(v),j.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),T!==j&&T.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(_._useLegacyLights);let q=new Set;return T.traverse(function(X){let me=X.material;if(me)if(Array.isArray(me))for(let Pe=0;Pe<me.length;Pe++){let Ne=me[Pe];Ae(Ne,j,X),q.add(Ne)}else Ae(me,j,X),q.add(me)}),p.pop(),v=null,q},this.compileAsync=function(T,H,j=null){let q=this.compile(T,H,j);return new Promise(X=>{function me(){if(q.forEach(function(Pe){ye.get(Pe).currentProgram.isReady()&&q.delete(Pe)}),q.size===0){X(T);return}setTimeout(me,10)}te.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let it=null;function st(T){it&&it(T)}function ht(){Qe.stop()}function Ft(){Qe.start()}let Qe=new Cc;Qe.setAnimationLoop(st),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(T){it=T,Ye.setAnimationLoop(T),T===null?Qe.stop():Qe.start()},Ye.addEventListener("sessionstart",ht),Ye.addEventListener("sessionend",Ft),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(H),H=Ye.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,H,b),v=Se.get(T,p.length),v.init(),p.push(v),Ee.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),F.setFromProjectionMatrix(Ee),ue=this.localClippingEnabled,K=Te.init(this.clippingPlanes,ue),g=pe.get(T,f.length),g.init(),f.push(g),ti(T,H,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(z,G),this.info.render.frame++,K===!0&&Te.beginShadows();let j=v.state.shadowsArray;if(Oe.render(j,T,H),K===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(g,T),v.setupLights(_._useLegacyLights),H.isArrayCamera){let q=H.cameras;for(let X=0,me=q.length;X<me;X++){let Pe=q[X];ii(g,T,Pe,Pe.viewport)}}else ii(g,T,H);b!==null&&(be.updateMultisampleRenderTarget(b),be.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(_,T,H),_e.resetDefaultState(),C=-1,U=null,p.pop(),p.length>0?v=p[p.length-1]:v=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function ti(T,H,j,q){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||F.intersectsSprite(T)){q&&Le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ee);let me=ee.update(T),Pe=T.material;Pe.visible&&g.push(T,me,Pe,j,Le.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||F.intersectsObject(T))){let me=ee.update(T),Pe=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Le.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Le.copy(me.boundingSphere.center)),Le.applyMatrix4(T.matrixWorld).applyMatrix4(Ee)),Array.isArray(Pe)){let Ne=me.groups;for(let Fe=0,je=Ne.length;Fe<je;Fe++){let Ge=Ne[Fe],Ve=Pe[Ge.materialIndex];Ve&&Ve.visible&&g.push(T,me,Ve,j,Le.z,Ge)}}else Pe.visible&&g.push(T,me,Pe,j,Le.z,null)}}let X=T.children;for(let me=0,Pe=X.length;me<Pe;me++)ti(X[me],H,j,q)}function ii(T,H,j,q){let X=T.opaque,me=T.transmissive,Pe=T.transparent;v.setupLightsView(j),K===!0&&Te.setGlobalState(_.clippingPlanes,j),me.length>0&&Ad(X,me,H,j),q&&$.viewport(S.copy(q)),X.length>0&&Pa(X,H,j),me.length>0&&Pa(me,H,j),Pe.length>0&&Pa(Pe,H,j),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Ad(T,H,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let X=ie.isWebGL2;xe===null&&(xe=new $t(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")?vi:Li,minFilter:ma,samples:X?4:0})),_.getDrawingBufferSize(we),X?xe.setSize(we.x,we.y):xe.setSize(Ms(we.x),Ms(we.y));let me=_.getRenderTarget();_.setRenderTarget(xe),_.getClearColor(k),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear();let Pe=_.toneMapping;_.toneMapping=Pi,Pa(T,j,q),be.updateMultisampleRenderTarget(xe),be.updateRenderTargetMipmap(xe);let Ne=!1;for(let Fe=0,je=H.length;Fe<je;Fe++){let Ge=H[Fe],Ve=Ge.object,bt=Ge.geometry,mt=Ge.material,zt=Ge.group;if(mt.side===Tt&&Ve.layers.test(q.layers)){let li=mt.side;mt.side=xt,mt.needsUpdate=!0,al(Ve,j,q,bt,mt,zt),mt.side=li,mt.needsUpdate=!0,Ne=!0}}Ne===!0&&(be.updateMultisampleRenderTarget(xe),be.updateRenderTargetMipmap(xe)),_.setRenderTarget(me),_.setClearColor(k,J),_.toneMapping=Pe}function Pa(T,H,j){let q=H.isScene===!0?H.overrideMaterial:null;for(let X=0,me=T.length;X<me;X++){let Pe=T[X],Ne=Pe.object,Fe=Pe.geometry,je=q===null?Pe.material:q,Ge=Pe.group;Ne.layers.test(j.layers)&&al(Ne,H,j,Fe,je,Ge)}}function al(T,H,j,q,X,me){T.onBeforeRender(_,H,j,q,X,me),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(_,H,j,q,T,me),X.transparent===!0&&X.side===Tt&&X.forceSinglePass===!1?(X.side=xt,X.needsUpdate=!0,_.renderBufferDirect(j,H,q,X,T,me),X.side=ei,X.needsUpdate=!0,_.renderBufferDirect(j,H,q,X,T,me),X.side=Tt):_.renderBufferDirect(j,H,q,X,T,me),T.onAfterRender(_,H,j,q,X,me)}function La(T,H,j){H.isScene!==!0&&(H=Me);let q=ye.get(T),X=v.state.lights,me=v.state.shadowsArray,Pe=X.state.version,Ne=se.getParameters(T,X.state,me,H,j),Fe=se.getProgramCacheKey(Ne),je=q.programs;q.environment=T.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(T.isMeshStandardMaterial?M:A).get(T.envMap||q.environment),je===void 0&&(T.addEventListener("dispose",ce),je=new Map,q.programs=je);let Ge=je.get(Fe);if(Ge!==void 0){if(q.currentProgram===Ge&&q.lightsStateVersion===Pe)return nl(T,Ne),Ge}else Ne.uniforms=se.getUniforms(T),T.onBuild(j,Ne,_),T.onBeforeCompile(Ne,_),Ge=se.acquireProgram(Ne,Fe),je.set(Fe,Ge),q.uniforms=Ne.uniforms;let Ve=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=Te.uniform),nl(T,Ne),q.needsLights=Pd(T),q.lightsStateVersion=Pe,q.needsLights&&(Ve.ambientLightColor.value=X.state.ambient,Ve.lightProbe.value=X.state.probe,Ve.directionalLights.value=X.state.directional,Ve.directionalLightShadows.value=X.state.directionalShadow,Ve.spotLights.value=X.state.spot,Ve.spotLightShadows.value=X.state.spotShadow,Ve.rectAreaLights.value=X.state.rectArea,Ve.ltc_1.value=X.state.rectAreaLTC1,Ve.ltc_2.value=X.state.rectAreaLTC2,Ve.pointLights.value=X.state.point,Ve.pointLightShadows.value=X.state.pointShadow,Ve.hemisphereLights.value=X.state.hemi,Ve.directionalShadowMap.value=X.state.directionalShadowMap,Ve.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ve.spotShadowMap.value=X.state.spotShadowMap,Ve.spotLightMatrix.value=X.state.spotLightMatrix,Ve.spotLightMap.value=X.state.spotLightMap,Ve.pointShadowMap.value=X.state.pointShadowMap,Ve.pointShadowMatrix.value=X.state.pointShadowMatrix),q.currentProgram=Ge,q.uniformsList=null,Ge}function sl(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=ps.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function nl(T,H){let j=ye.get(T);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Rd(T,H,j,q,X){H.isScene!==!0&&(H=Me),be.resetTextureUnits();let me=H.fog,Pe=q.isMeshStandardMaterial?H.environment:null,Ne=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:_i,Fe=(q.isMeshStandardMaterial?M:A).get(q.envMap||Pe),je=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ge=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ve=!!j.morphAttributes.position,bt=!!j.morphAttributes.normal,mt=!!j.morphAttributes.color,zt=Pi;q.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(zt=_.toneMapping);let li=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ct=li!==void 0?li.length:0,We=ye.get(q),en=v.state.lights;if(K===!0&&(ue===!0||T!==U)){let Ht=T===U&&q.id===C;Te.setState(q,T,Ht)}let tn=!1;q.version===We.__version?(We.needsLights&&We.lightsStateVersion!==en.state.version||We.outputColorSpace!==Ne||X.isBatchedMesh&&We.batching===!1||!X.isBatchedMesh&&We.batching===!0||X.isInstancedMesh&&We.instancing===!1||!X.isInstancedMesh&&We.instancing===!0||X.isSkinnedMesh&&We.skinning===!1||!X.isSkinnedMesh&&We.skinning===!0||X.isInstancedMesh&&We.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&We.instancingColor===!1&&X.instanceColor!==null||We.envMap!==Fe||q.fog===!0&&We.fog!==me||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Te.numPlanes||We.numIntersection!==Te.numIntersection)||We.vertexAlphas!==je||We.vertexTangents!==Ge||We.morphTargets!==Ve||We.morphNormals!==bt||We.morphColors!==mt||We.toneMapping!==zt||ie.isWebGL2===!0&&We.morphTargetsCount!==ct)&&(tn=!0):(tn=!0,We.__version=q.version);let Hi=We.currentProgram;tn===!0&&(Hi=La(q,H,X));let ol=!1,ea=!1,rn=!1,St=Hi.getUniforms(),ki=We.uniforms;if($.useProgram(Hi.program)&&(ol=!0,ea=!0,rn=!0),q.id!==C&&(C=q.id,ea=!0),ol||U!==T){St.setValue(I,"projectionMatrix",T.projectionMatrix),St.setValue(I,"viewMatrix",T.matrixWorldInverse);let Ht=St.map.cameraPosition;Ht!==void 0&&Ht.setValue(I,Le.setFromMatrixPosition(T.matrixWorld)),ie.logarithmicDepthBuffer&&St.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&St.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),U!==T&&(U=T,ea=!0,rn=!0)}if(X.isSkinnedMesh){St.setOptional(I,X,"bindMatrix"),St.setOptional(I,X,"bindMatrixInverse");let Ht=X.skeleton;Ht&&(ie.floatVertexTextures?(Ht.boneTexture===null&&Ht.computeBoneTexture(),St.setValue(I,"boneTexture",Ht.boneTexture,be)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(St.setOptional(I,X,"batchingTexture"),St.setValue(I,"batchingTexture",X._matricesTexture,be));let an=j.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0&&ie.isWebGL2===!0)&&N.update(X,j,Hi),(ea||We.receiveShadow!==X.receiveShadow)&&(We.receiveShadow=X.receiveShadow,St.setValue(I,"receiveShadow",X.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ki.envMap.value=Fe,ki.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ea&&(St.setValue(I,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&Cd(ki,rn),me&&q.fog===!0&&Ce.refreshFogUniforms(ki,me),Ce.refreshMaterialUniforms(ki,q,B,R,xe),ps.upload(I,sl(We),ki,be)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ps.upload(I,sl(We),ki,be),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&St.setValue(I,"center",X.center),St.setValue(I,"modelViewMatrix",X.modelViewMatrix),St.setValue(I,"normalMatrix",X.normalMatrix),St.setValue(I,"modelMatrix",X.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ht=q.uniformsGroups;for(let sn=0,Ld=Ht.length;sn<Ld;sn++)if(ie.isWebGL2){let ll=Ht[sn];Ie.update(ll,Hi),Ie.bind(ll,Hi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Hi}function Cd(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Pd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,H,j){ye.get(T.texture).__webglTexture=H,ye.get(T.depthTexture).__webglTexture=j;let q=ye.get(T);q.__hasExternalTextures=!0,q.__hasExternalTextures&&(q.__autoAllocateDepthBuffer=j===void 0,q.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,H){let j=ye.get(T);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,j=0){b=T,y=H,L=j;let q=!0,X=null,me=!1,Pe=!1;if(T){let Ne=ye.get(T);Ne.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(I.FRAMEBUFFER,null),q=!1):Ne.__webglFramebuffer===void 0?be.setupRenderTarget(T):Ne.__hasExternalTextures&&be.rebindTextures(T,ye.get(T.texture).__webglTexture,ye.get(T.depthTexture).__webglTexture);let Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Pe=!0);let je=ye.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[H])?X=je[H][j]:X=je[H],me=!0):ie.isWebGL2&&T.samples>0&&be.useMultisampledRTT(T)===!1?X=ye.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?X=je[j]:X=je,S.copy(T.viewport),E.copy(T.scissor),O=T.scissorTest}else S.copy(V).multiplyScalar(B).floor(),E.copy(Z).multiplyScalar(B).floor(),O=Y;if($.bindFramebuffer(I.FRAMEBUFFER,X)&&ie.drawBuffers&&q&&$.drawBuffers(T,X),$.viewport(S),$.scissor(E),$.setScissorTest(O),me){let Ne=ye.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ne.__webglTexture,j)}else if(Pe){let Ne=ye.get(T.texture),Fe=H||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.__webglTexture,j||0,Fe)}C=-1},this.readRenderTargetPixels=function(T,H,j,q,X,me,Pe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ne=Ne[Pe]),Ne){$.bindFramebuffer(I.FRAMEBUFFER,Ne);try{let Fe=T.texture,je=Fe.format,Ge=Fe.type;if(je!==Kt&&he.convert(je)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ve=Ge===vi&&(te.has("EXT_color_buffer_half_float")||ie.isWebGL2&&te.has("EXT_color_buffer_float"));if(Ge!==Li&&he.convert(Ge)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ge===Ci&&(ie.isWebGL2||te.has("OES_texture_float")||te.has("WEBGL_color_buffer_float")))&&!Ve){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-q&&j>=0&&j<=T.height-X&&I.readPixels(H,j,q,X,he.convert(je),he.convert(Ge),me)}finally{let Fe=b!==null?ye.get(b).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,Fe)}}},this.copyFramebufferToTexture=function(T,H,j=0){let q=Math.pow(2,-j),X=Math.floor(H.image.width*q),me=Math.floor(H.image.height*q);be.setTexture2D(H,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,T.x,T.y,X,me),$.unbindTexture()},this.copyTextureToTexture=function(T,H,j,q=0){let X=H.image.width,me=H.image.height,Pe=he.convert(j.format),Ne=he.convert(j.type);be.setTexture2D(j,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,j.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,j.unpackAlignment),H.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,q,T.x,T.y,X,me,Pe,Ne,H.image.data):H.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,q,T.x,T.y,H.mipmaps[0].width,H.mipmaps[0].height,Pe,H.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,q,T.x,T.y,Pe,Ne,H.image),q===0&&j.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(T,H,j,q,X=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let me=T.max.x-T.min.x+1,Pe=T.max.y-T.min.y+1,Ne=T.max.z-T.min.z+1,Fe=he.convert(q.format),je=he.convert(q.type),Ge;if(q.isData3DTexture)be.setTexture3D(q,0),Ge=I.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)be.setTexture2DArray(q,0),Ge=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);let Ve=I.getParameter(I.UNPACK_ROW_LENGTH),bt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),mt=I.getParameter(I.UNPACK_SKIP_PIXELS),zt=I.getParameter(I.UNPACK_SKIP_ROWS),li=I.getParameter(I.UNPACK_SKIP_IMAGES),ct=j.isCompressedTexture?j.mipmaps[X]:j.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,ct.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ct.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,T.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,T.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,T.min.z),j.isDataTexture||j.isData3DTexture?I.texSubImage3D(Ge,X,H.x,H.y,H.z,me,Pe,Ne,Fe,je,ct.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(Ge,X,H.x,H.y,H.z,me,Pe,Ne,Fe,ct.data)):I.texSubImage3D(Ge,X,H.x,H.y,H.z,me,Pe,Ne,Fe,je,ct),I.pixelStorei(I.UNPACK_ROW_LENGTH,Ve),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,mt),I.pixelStorei(I.UNPACK_SKIP_ROWS,zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,li),X===0&&q.generateMipmaps&&I.generateMipmap(Ge),$.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?be.setTextureCube(T,0):T.isData3DTexture?be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?be.setTexture2DArray(T,0):be.setTexture2D(T,0),$.unbindTexture()},this.resetState=function(){y=0,L=0,b=null,$.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===so?"display-p3":"srgb",t.unpackColorSpace=tt.workingColorSpace===As?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dt?Qi:hc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Qi?dt:_i}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},jv=class extends co{};jv.prototype.isWebGL1Renderer=!0;var Bc=class Fc{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(t),this.density=i}clone(){return new Fc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var uo=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var gy=new w;var vy=new w,_y=new w,xy=new w,yy=new Q,My=new Q,by=new He,Sy=new w,Ey=new w,wy=new w,Ty=new Q,Ay=new Q,Ry=new Q;var Cy=new w,Py=new w;var Ly=new w,Iy=new at,Uy=new at,Ny=new w,Dy=new He,Oy=new w,By=new yi,Fy=new He,zy=new Ma;var Hy=new He,ky=new He;var er=class extends Je{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new He,Ph=new He,es=[],Lh=new xi,qv=new He,sa=new Be,na=new yi,po=class extends Be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,qv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),Lh.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Lh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),na.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(i),e.ray.intersectsSphere(na)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Rr),Ph.multiplyMatrices(i,Rr),sa.matrixWorld=Ph,sa.raycast(e,es);for(let s=0,n=es.length;s<n;s++){let o=es[s];o.instanceId=a,o.object=this,t.push(o)}es.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Yv=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let a=i[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var Gy=new He,Vy=new He,Wy=new He,Xy=new He,jy=new Cs,qy=new xi,Yy=new yi,Zy=new w,Jy=new Yv,Ky=new Be;var Qy=new w,$y=new w,e1=new He,t1=new Ma,i1=new yi;var r1=new w,a1=new w;var Zv=class extends Vr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ih=new He,Qn=new Ma,ts=new yi,is=new w,Ls=class extends Ut{constructor(e=new et,t=new Zv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ts.copy(i.boundingSphere),ts.applyMatrix4(r),ts.radius+=a,e.ray.intersectsSphere(ts)===!1)return;Ih.copy(r).invert(),Qn.copy(e.ray).applyMatrix4(Ih);let n=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=n*n,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,s.start),u=Math.min(l.count,s.start+s.count);for(let d=c,m=u;d<m;d++){let g=l.getX(d);is.fromBufferAttribute(h,g),Uh(is,g,o,r,e,t,this)}}else{let c=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);for(let d=c,m=u;d<m;d++)is.fromBufferAttribute(h,d),Uh(is,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Uh(e,t,i,r,a,s,n){let o=Qn.distanceSqToPoint(e);if(o<i){let l=new w;Qn.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:n})}}var zc=class extends ai{constructor(e,t,i,r,a,s,n,o,l){super(e,t,i,r,a,s,n,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let n=0,o=a-1,l;for(;n<=o;)if(r=Math.floor(n+(o-n)/2),l=i[r]-s,l<0)n=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===s)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(s-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),s=this.getPoint(r),n=t||(a.isVector2?new Q:new w);return n.copy(s).sub(a).normalize(),n}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new w,r=[],a=[],s=[],n=new w,o=new He;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new w)}a[0]=new w,s[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),n.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],n),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),n.crossVectors(r[d-1],r[d]),n.length()>Number.EPSILON){n.normalize();let m=Math.acos(pt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(n,m))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(pt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(n.crossVectors(a[0],a[e]))>0&&(d=-d);for(let m=1;m<=e;m++)a[m].applyMatrix4(o.makeRotationAxis(r[m],d*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mo=class extends si{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,n=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=n,this.aRotation=o}getPoint(e,t){let i=t||new Q,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let n=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(n),l=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jv=class extends mo{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function fo(){let e=0,t=0,i=0,r=0;function a(s,n,o,l){e=s,t=o,i=-3*s+3*n-2*o-l,r=2*s-2*n+o+l}return{initCatmullRom:function(s,n,o,l,h){a(n,o,h*(o-s),h*(l-n))},initNonuniformCatmullRom:function(s,n,o,l,h,c,u){let d=(n-s)/h-(o-s)/(h+c)+(o-n)/c,m=(o-n)/c-(l-n)/(c+u)+(l-o)/u;d*=c,m*=c,a(n,o,d,m)},calc:function(s){let n=s*s,o=n*s;return e+t*s+i*n+r*o}}}var rs=new w,On=new fo,Bn=new fo,Fn=new fo,Kv=class extends si{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new w){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,n=Math.floor(s),o=s-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/a)+1)*a:o===0&&n===a-1&&(n=a-2,o=1);let l,h;this.closed||n>0?l=r[(n-1)%a]:(rs.subVectors(r[0],r[1]).add(r[0]),l=rs);let c=r[n%a],u=r[(n+1)%a];if(this.closed||n+2<a?h=r[(n+2)%a]:(rs.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=rs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),v<1e-4&&(v=g),On.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,m,g,v),Bn.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,m,g,v),Fn.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,m,g,v)}else this.curveType==="catmullrom"&&(On.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),Bn.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),Fn.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(On.calc(o),Bn.calc(o),Fn.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nh(e,t,i,r,a){let s=(r-t)*.5,n=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+s+n)*l+(-3*i+3*r-2*s-n)*o+s*e+i}function Qv(e,t){let i=1-e;return i*i*t}function $v(e,t){return 2*(1-e)*e*t}function e_(e,t){return e*e*t}function ua(e,t,i,r){return Qv(e,t)+$v(e,i)+e_(e,r)}function t_(e,t){let i=1-e;return i*i*i*t}function i_(e,t){let i=1-e;return 3*i*i*e*t}function r_(e,t){return 3*(1-e)*e*e*t}function a_(e,t){return e*e*e*t}function da(e,t,i,r,a){return t_(e,t)+i_(e,i)+r_(e,r)+a_(e,a)}var Hc=class extends si{constructor(e=new Q,t=new Q,i=new Q,r=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Q){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(da(e,r.x,a.x,s.x,n.x),da(e,r.y,a.y,s.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},s_=class extends si{constructor(e=new w,t=new w,i=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new w){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(da(e,r.x,a.x,s.x,n.x),da(e,r.y,a.y,s.y,n.y),da(e,r.z,a.z,s.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends si{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},n_=class extends si{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends si{constructor(e=new Q,t=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Q){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ua(e,r.x,a.x,s.x),ua(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends si{constructor(e=new w,t=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new w){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ua(e,r.x,a.x,s.x),ua(e,r.y,a.y,s.y),ua(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),n=a-s,o=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],c=r[s>r.length-3?r.length-1:s+2];return i.set(Nh(n,o.x,l.x,h.x,c.x),Nh(n,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Q().fromArray(r))}return this}},Es=Object.freeze({__proto__:null,ArcCurve:Jv,CatmullRomCurve3:Kv,CubicBezierCurve:Hc,CubicBezierCurve3:s_,EllipseCurve:mo,LineCurve:kc,LineCurve3:n_,QuadraticBezierCurve:Gc,QuadraticBezierCurve3:Vc,SplineCurve:Wc}),o_=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Es[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,n=this.curves[a],o=n.getLength(),l=o===0?0:1-s/o;return n.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],n=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(n);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Es[r.type]().fromJSON(r))}return this}},$n=class extends o_{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kc(this.currentPoint.clone(),new Q(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Gc(this.currentPoint.clone(),new Q(e,t),new Q(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let n=new Hc(this.currentPoint.clone(),new Q(e,t),new Q(i,r),new Q(a,s));return this.curves.push(n),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Wc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+n,t+o,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,n,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,n,o),this}absellipse(e,t,i,r,a,s,n,o){let l=new mo(e,t,i,r,a,s,n,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xc=class jc extends et{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=pt(a,0,Math.PI*2);let s=[],n=[],o=[],l=[],h=[],c=1/i,u=new w,d=new Q,m=new w,g=new w,v=new w,f=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:f=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,m.x=p*1,m.y=-f,m.z=p*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:f=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,m.x=p*1,m.y=-f,m.z=p*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let _=0;_<=i;_++){let x=r+_*c*a,y=Math.sin(x),L=Math.cos(x);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*L,n.push(u.x,u.y,u.z),d.x=_/i,d.y=b/(t.length-1),o.push(d.x,d.y);let C=l[3*b+0]*y,U=l[3*b+1],S=l[3*b+0]*L;h.push(C,U,S)}}for(let _=0;_<i;_++)for(let x=0;x<t.length-1;x++){let y=x+_*t.length,L=y,b=y+t.length,C=y+t.length+1,U=y+1;s.push(L,b,U),s.push(C,U,b)}this.setIndex(s),this.setAttribute("position",new De(n,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jc(t.points,t.segments,t.phiStart,t.phiLength)}},l_=class qc extends Xc{constructor(t=1,i=1,r=4,a=8){let s=new $n;s.absarc(0,-i/2,t,Math.PI*1.5,0),s.absarc(0,i/2,t,0,Math.PI*.5),super(s.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:r,radialSegments:a}}static fromJSON(t){return new qc(t.radius,t.length,t.capSegments,t.radialSegments)}},h_=class Yc extends et{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],n=[],o=[],l=[],h=new w,c=new Q;n.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let m=r+u/i*a;h.x=t*Math.cos(m),h.y=t*Math.sin(m),n.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(n[d]/t+1)/2,c.y=(n[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new De(n,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yc(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sa=class Zc extends et{constructor(t=1,i=1,r=1,a=32,s=1,n=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:s,openEnded:n,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),s=Math.floor(s);let c=[],u=[],d=[],m=[],g=0,v=[],f=r/2,p=0;_(),n===!1&&(t>0&&x(!0),i>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(m,2));function _(){let y=new w,L=new w,b=0,C=(i-t)/r;for(let U=0;U<=s;U++){let S=[],E=U/s,O=E*(i-t)+t;for(let k=0;k<=a;k++){let J=k/a,P=J*l+o,R=Math.sin(P),B=Math.cos(P);L.x=O*R,L.y=-E*r+f,L.z=O*B,u.push(L.x,L.y,L.z),y.set(R,C,B).normalize(),d.push(y.x,y.y,y.z),m.push(J,1-E),S.push(g++)}v.push(S)}for(let U=0;U<a;U++)for(let S=0;S<s;S++){let E=v[S][U],O=v[S+1][U],k=v[S+1][U+1],J=v[S][U+1];c.push(E,O,J),c.push(O,k,J),b+=6}h.addGroup(p,b,0),p+=b}function x(y){let L=g,b=new Q,C=new w,U=0,S=y===!0?t:i,E=y===!0?1:-1;for(let k=1;k<=a;k++)u.push(0,f*E,0),d.push(0,E,0),m.push(.5,.5),g++;let O=g;for(let k=0;k<=a;k++){let J=k/a*l+o,P=Math.cos(J),R=Math.sin(J);C.x=S*R,C.y=f*E,C.z=S*P,u.push(C.x,C.y,C.z),d.push(0,E,0),b.x=P*.5+.5,b.y=R*.5*E+.5,m.push(b.x,b.y),g++}for(let k=0;k<a;k++){let J=L+k,P=O+k;y===!0?c.push(P,P+1,J):c.push(P+1,P,J),U+=3}h.addGroup(p,U,y===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class Jc extends Sa{constructor(t=1,i=1,r=32,a=1,s=!1,n=0,o=Math.PI*2){super(0,t,i,r,a,s,n,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:n,thetaLength:o}}static fromJSON(t){return new Jc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class Kc extends et{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let s=[],n=[];o(a),h(r),c(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(n,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new w,y=new w,L=new w;for(let b=0;b<i.length;b+=3)m(i[b+0],x),m(i[b+1],y),m(i[b+2],L),l(x,y,L,_)}function l(_,x,y,L){let b=L+1,C=[];for(let U=0;U<=b;U++){C[U]=[];let S=_.clone().lerp(y,U/b),E=x.clone().lerp(y,U/b),O=b-U;for(let k=0;k<=O;k++)k===0&&U===b?C[U][k]=S:C[U][k]=S.clone().lerp(E,k/O)}for(let U=0;U<b;U++)for(let S=0;S<2*(b-U)-1;S++){let E=Math.floor(S/2);S%2===0?(d(C[U][E+1]),d(C[U+1][E]),d(C[U][E])):(d(C[U][E+1]),d(C[U+1][E+1]),d(C[U+1][E]))}}function h(_){let x=new w;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(_),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function c(){let _=new w;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];let y=f(_)/2/Math.PI+.5,L=p(_)/Math.PI+.5;n.push(y,1-L)}g(),u()}function u(){for(let _=0;_<n.length;_+=6){let x=n[_+0],y=n[_+2],L=n[_+4],b=Math.max(x,y,L),C=Math.min(x,y,L);b>.9&&C<.1&&(x<.2&&(n[_+0]+=1),y<.2&&(n[_+2]+=1),L<.2&&(n[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function m(_,x){let y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){let _=new w,x=new w,y=new w,L=new w,b=new Q,C=new Q,U=new Q;for(let S=0,E=0;S<s.length;S+=9,E+=6){_.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),b.set(n[E+0],n[E+1]),C.set(n[E+2],n[E+3]),U.set(n[E+4],n[E+5]),L.copy(_).add(x).add(y).divideScalar(3);let O=f(L);v(b,E+0,_,O),v(C,E+2,x,O),v(U,E+4,y,O)}}function v(_,x,y,L){L<0&&_.x===1&&(n[x]=_.x-1),y.x===0&&y.z===0&&(n[x]=L/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.vertices,t.indices,t.radius,t.details)}},c_=class Qc extends Ea{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],n=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,n,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Qc(t.radius,t.detail)}},as=new w,ss=new w,zn=new w,ns=new la,u_=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Or*t),a=e.getIndex(),s=e.getAttribute("position"),n=a?a.count:s.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c={},u=[];for(let d=0;d<n;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:m,b:g,c:v}=ns;if(m.fromBufferAttribute(s,o[0]),g.fromBufferAttribute(s,o[1]),v.fromBufferAttribute(s,o[2]),ns.getNormal(zn),h[0]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let f=0;f<3;f++){let p=(f+1)%3,_=h[f],x=h[p],y=ns[l[f]],L=ns[l[p]],b=`${_}_${x}`,C=`${x}_${_}`;C in c&&c[C]?(zn.dot(c[C].normal)<=r&&(u.push(y.x,y.y,y.z),u.push(L.x,L.y,L.z)),c[C]=null):b in c||(c[b]={index0:o[f],index1:o[p],normal:zn.clone()})}}for(let d in c)if(c[d]){let{index0:m,index1:g}=c[d];as.fromBufferAttribute(s,m),ss.fromBufferAttribute(s,g),u.push(as.x,as.y,as.z),u.push(ss.x,ss.y,ss.z)}this.setAttribute("position",new De(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Is=class extends $n{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new $n().fromJSON(r))}return this}},d_={triangulate:function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,s=$c(e,0,a,i,!0),n=[];if(!s||s.next===s.prev)return n;let o,l,h,c,u,d,m;if(r&&(s=v_(e,t,s,i)),e.length>80*i){o=h=e[0],l=c=e[1];for(let g=i;g<a;g+=i)u=e[g],d=e[g+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);m=Math.max(h-o,c-l),m=m!==0?32767/m:0}return va(s,n,i,o,l,m,0),n}};function $c(e,t,i,r,a){let s,n;if(a===R_(e,t,i,r)>0)for(s=t;s<i;s+=r)n=Dh(s,e[s],e[s+1],n);else for(s=i-r;s>=t;s-=r)n=Dh(s,e[s],e[s+1],n);return n&&Us(n,n.next)&&(xa(n),n=n.next),n}function tr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Us(i,i.next)||nt(i.prev,i,i.next)===0)){if(xa(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function va(e,t,i,r,a,s,n){if(!e)return;!n&&s&&b_(e,r,a,s);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,s?m_(e,r,a,s):p_(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(h.i/i|0),xa(e),e=h.next,o=h.next;continue}if(e=h,e===o){n?n===1?(e=f_(tr(e),t,i),va(e,t,i,r,a,s,2)):n===2&&g_(e,t,i,r,a,s):va(tr(e),t,i,r,a,s,1);break}}}function p_(e){let t=e.prev,i=e,r=e.next;if(nt(t,i,r)>=0)return!1;let a=t.x,s=i.x,n=r.x,o=t.y,l=i.y,h=r.y,c=a<s?a<n?a:n:s<n?s:n,u=o<l?o<h?o:h:l<h?l:h,d=a>s?a>n?a:n:s>n?s:n,m=o>l?o>h?o:h:l>h?l:h,g=r.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=m&&Nr(a,o,s,l,n,h,g.x,g.y)&&nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function m_(e,t,i,r){let a=e.prev,s=e,n=e.next;if(nt(a,s,n)>=0)return!1;let o=a.x,l=s.x,h=n.x,c=a.y,u=s.y,d=n.y,m=o<l?o<h?o:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,v=o>l?o>h?o:h:l>h?l:h,f=c>u?c>d?c:d:u>d?u:d,p=eo(m,g,t,i,r),_=eo(v,f,t,i,r),x=e.prevZ,y=e.nextZ;for(;x&&x.z>=p&&y&&y.z<=_;){if(x.x>=m&&x.x<=v&&x.y>=g&&x.y<=f&&x!==a&&x!==n&&Nr(o,c,l,u,h,d,x.x,x.y)&&nt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=m&&y.x<=v&&y.y>=g&&y.y<=f&&y!==a&&y!==n&&Nr(o,c,l,u,h,d,y.x,y.y)&&nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=m&&x.x<=v&&x.y>=g&&x.y<=f&&x!==a&&x!==n&&Nr(o,c,l,u,h,d,x.x,x.y)&&nt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=f&&y!==a&&y!==n&&Nr(o,c,l,u,h,d,y.x,y.y)&&nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function f_(e,t,i){let r=e;do{let a=r.prev,s=r.next.next;!Us(a,s)&&eu(a,r,r.next,s)&&_a(a,s)&&_a(s,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(s.i/i|0),xa(r),xa(r.next),r=e=s),r=r.next}while(r!==e);return tr(r)}function g_(e,t,i,r,a,s){let n=e;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&w_(n,o)){let l=tu(n,o);n=tr(n,n.next),l=tr(l,l.next),va(n,t,i,r,a,s,0),va(l,t,i,r,a,s,0);return}o=o.next}n=n.next}while(n!==e)}function v_(e,t,i,r){let a=[],s,n,o,l,h;for(s=0,n=t.length;s<n;s++)o=t[s]*r,l=s<n-1?t[s+1]*r:e.length,h=$c(e,o,l,r,!1),h===h.next&&(h.steiner=!0),a.push(E_(h));for(a.sort(__),s=0;s<a.length;s++)i=x_(a[s],i);return i}function __(e,t){return e.x-t.x}function x_(e,t){let i=y_(e,t);if(!i)return t;let r=tu(i,e);return tr(r,r.next),tr(i,i.next)}function y_(e,t){let i=t,r=-1/0,a,s=e.x,n=e.y;do{if(n<=i.y&&n>=i.next.y&&i.next.y!==i.y){let d=i.x+(n-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=s&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===s))return a}i=i.next}while(i!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;i=a;do s>=i.x&&i.x>=l&&s!==i.x&&Nr(n<h?s:r,n,l,h,n<h?r:s,n,i.x,i.y)&&(u=Math.abs(n-i.y)/(s-i.x),_a(i,e)&&(u<c||u===c&&(i.x>a.x||i.x===a.x&&M_(a,i)))&&(a=i,c=u)),i=i.next;while(i!==o);return a}function M_(e,t){return nt(e.prev,e,t.prev)<0&&nt(t.next,e,e.next)<0}function b_(e,t,i,r){let a=e;do a.z===0&&(a.z=eo(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,S_(a)}function S_(e){let t,i,r,a,s,n,o,l,h=1;do{for(i=e,e=null,s=null,n=0;i;){for(n++,r=i,o=0,t=0;t<h&&(o++,r=r.nextZ,!!r);t++);for(l=h;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),s?s.nextZ=a:e=a,a.prevZ=s,s=a;i=r}s.nextZ=null,h*=2}while(n>1);return e}function eo(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function E_(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Nr(e,t,i,r,a,s,n,o){return(a-n)*(t-o)>=(e-n)*(s-o)&&(e-n)*(r-o)>=(i-n)*(t-o)&&(i-n)*(s-o)>=(a-n)*(r-o)}function w_(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!T_(e,t)&&(_a(e,t)&&_a(t,e)&&A_(e,t)&&(nt(e.prev,e,t.prev)||nt(e,t.prev,t))||Us(e,t)&&nt(e.prev,e,e.next)>0&&nt(t.prev,t,t.next)>0)}function nt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Us(e,t){return e.x===t.x&&e.y===t.y}function eu(e,t,i,r){let a=ls(nt(e,t,i)),s=ls(nt(e,t,r)),n=ls(nt(i,r,e)),o=ls(nt(i,r,t));return!!(a!==s&&n!==o||a===0&&os(e,i,t)||s===0&&os(e,r,t)||n===0&&os(i,e,r)||o===0&&os(i,t,r))}function os(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function ls(e){return e>0?1:e<0?-1:0}function T_(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&eu(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function _a(e,t){return nt(e.prev,e,e.next)<0?nt(e,t,e.next)>=0&&nt(e,e.prev,t)>=0:nt(e,t,e.prev)<0||nt(e,e.next,t)<0}function A_(e,t){let i=e,r=!1,a=(e.x+t.x)/2,s=(e.y+t.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&a<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function tu(e,t){let i=new to(e.i,e.x,e.y),r=new to(t.i,t.x,t.y),a=e.next,s=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,s.next=r,r.prev=s,r}function Dh(e,t,i,r){let a=new to(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function xa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function to(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function R_(e,t,i,r){let a=0;for(let s=t,n=i-r;s<i;s+=r)a+=(e[n]-e[s])*(e[s+1]+e[n+1]),n=s;return a}var Fr=class iu{static area(t){let i=t.length,r=0;for(let a=i-1,s=0;s<i;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return iu.area(t)<0}static triangulateShape(t,i){let r=[],a=[],s=[];Oh(t),Bh(r,t);let n=t.length;i.forEach(Oh);for(let l=0;l<i.length;l++)a.push(n),n+=i[l].length,Bh(r,i[l]);let o=d_.triangulate(r,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Oh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Bh(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var C_=class ru extends et{constructor(t=new Is([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],s=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];n(h)}this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals();function n(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,m=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:m-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,f=i.bevelSegments!==void 0?i.bevelSegments:3,p=i.extrudePath,_=i.UVGenerator!==void 0?i.UVGenerator:P_,x,y=!1,L,b,C,U;p&&(x=p.getSpacedPoints(c),y=!0,d=!1,L=p.computeFrenetFrames(c,!1),b=new w,C=new w,U=new w),d||(f=0,m=0,g=0,v=0);let S=o.extractPoints(h),E=S.shape,O=S.holes;if(!Fr.isClockWise(E)){E=E.reverse();for(let I=0,le=O.length;I<le;I++){let te=O[I];Fr.isClockWise(te)&&(O[I]=te.reverse())}}let k=Fr.triangulateShape(E,O),J=E;for(let I=0,le=O.length;I<le;I++){let te=O[I];E=E.concat(te)}function P(I,le,te){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(le,te)}let R=E.length,B=k.length;function z(I,le,te){let ie,$,ge,ye=I.x-le.x,be=I.y-le.y,A=te.x-I.x,M=te.y-I.y,W=ye*ye+be*be,ne=ye*M-be*A;if(Math.abs(ne)>Number.EPSILON){let ee=Math.sqrt(W),se=Math.sqrt(A*A+M*M),Ce=le.x-be/ee,pe=le.y+ye/ee,Se=te.x-M/se,Te=te.y+A/se,Oe=((Se-Ce)*M-(Te-pe)*A)/(ye*M-be*A);ie=Ce+ye*Oe-I.x,$=pe+be*Oe-I.y;let re=ie*ie+$*$;if(re<=2)return new Q(ie,$);ge=Math.sqrt(re/2)}else{let ee=!1;ye>Number.EPSILON?A>Number.EPSILON&&(ee=!0):ye<-Number.EPSILON?A<-Number.EPSILON&&(ee=!0):Math.sign(be)===Math.sign(M)&&(ee=!0),ee?(ie=-be,$=ye,ge=Math.sqrt(W)):(ie=ye,$=be,ge=Math.sqrt(W/2))}return new Q(ie/ge,$/ge)}let G=[];for(let I=0,le=J.length,te=le-1,ie=I+1;I<le;I++,te++,ie++)te===le&&(te=0),ie===le&&(ie=0),G[I]=z(J[I],J[te],J[ie]);let V=[],Z,Y=G.concat();for(let I=0,le=O.length;I<le;I++){let te=O[I];Z=[];for(let ie=0,$=te.length,ge=$-1,ye=ie+1;ie<$;ie++,ge++,ye++)ge===$&&(ge=0),ye===$&&(ye=0),Z[ie]=z(te[ie],te[ge],te[ye]);V.push(Z),Y=Y.concat(Z)}for(let I=0;I<f;I++){let le=I/f,te=m*Math.cos(le*Math.PI/2),ie=g*Math.sin(le*Math.PI/2)+v;for(let $=0,ge=J.length;$<ge;$++){let ye=P(J[$],G[$],ie);Ee(ye.x,ye.y,-te)}for(let $=0,ge=O.length;$<ge;$++){let ye=O[$];Z=V[$];for(let be=0,A=ye.length;be<A;be++){let M=P(ye[be],Z[be],ie);Ee(M.x,M.y,-te)}}}let F=g+v;for(let I=0;I<R;I++){let le=d?P(E[I],Y[I],F):E[I];y?(C.copy(L.normals[0]).multiplyScalar(le.x),b.copy(L.binormals[0]).multiplyScalar(le.y),U.copy(x[0]).add(C).add(b),Ee(U.x,U.y,U.z)):Ee(le.x,le.y,0)}for(let I=1;I<=c;I++)for(let le=0;le<R;le++){let te=d?P(E[le],Y[le],F):E[le];y?(C.copy(L.normals[I]).multiplyScalar(te.x),b.copy(L.binormals[I]).multiplyScalar(te.y),U.copy(x[I]).add(C).add(b),Ee(U.x,U.y,U.z)):Ee(te.x,te.y,u/c*I)}for(let I=f-1;I>=0;I--){let le=I/f,te=m*Math.cos(le*Math.PI/2),ie=g*Math.sin(le*Math.PI/2)+v;for(let $=0,ge=J.length;$<ge;$++){let ye=P(J[$],G[$],ie);Ee(ye.x,ye.y,u+te)}for(let $=0,ge=O.length;$<ge;$++){let ye=O[$];Z=V[$];for(let be=0,A=ye.length;be<A;be++){let M=P(ye[be],Z[be],ie);y?Ee(M.x,M.y+x[c-1].y,x[c-1].x+te):Ee(M.x,M.y,u+te)}}}K(),ue();function K(){let I=a.length/3;if(d){let le=0,te=R*le;for(let ie=0;ie<B;ie++){let $=k[ie];we($[2]+te,$[1]+te,$[0]+te)}le=c+f*2,te=R*le;for(let ie=0;ie<B;ie++){let $=k[ie];we($[0]+te,$[1]+te,$[2]+te)}}else{for(let le=0;le<B;le++){let te=k[le];we(te[2],te[1],te[0])}for(let le=0;le<B;le++){let te=k[le];we(te[0]+R*c,te[1]+R*c,te[2]+R*c)}}r.addGroup(I,a.length/3-I,0)}function ue(){let I=a.length/3,le=0;xe(J,le),le+=J.length;for(let te=0,ie=O.length;te<ie;te++){let $=O[te];xe($,le),le+=$.length}r.addGroup(I,a.length/3-I,1)}function xe(I,le){let te=I.length;for(;--te>=0;){let ie=te,$=te-1;$<0&&($=I.length-1);for(let ge=0,ye=c+f*2;ge<ye;ge++){let be=R*ge,A=R*(ge+1),M=le+ie+be,W=le+$+be,ne=le+$+A,ee=le+ie+A;Le(M,W,ne,ee)}}}function Ee(I,le,te){l.push(I),l.push(le),l.push(te)}function we(I,le,te){Me(I),Me(le),Me(te);let ie=a.length/3,$=_.generateTopUV(r,a,ie-3,ie-2,ie-1);ze($[0]),ze($[1]),ze($[2])}function Le(I,le,te,ie){Me(I),Me(le),Me(ie),Me(le),Me(te),Me(ie);let $=a.length/3,ge=_.generateSideWallUV(r,a,$-6,$-3,$-2,$-1);ze(ge[0]),ze(ge[1]),ze(ge[3]),ze(ge[1]),ze(ge[2]),ze(ge[3])}function Me(I){a.push(l[I*3+0]),a.push(l[I*3+1]),a.push(l[I*3+2])}function ze(I){s.push(I.x),s.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return L_(i,r,t)}static fromJSON(t,i){let r=[];for(let s=0,n=t.shapes.length;s<n;s++){let o=i[t.shapes[s]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Es[a.type]().fromJSON(a)),new ru(r,t.options)}},P_={generateTopUV:function(e,t,i,r,a){let s=t[i*3],n=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new Q(s,n),new Q(o,l),new Q(h,c)]},generateSideWallUV:function(e,t,i,r,a,s){let n=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],m=t[a*3+1],g=t[a*3+2],v=t[s*3],f=t[s*3+1],p=t[s*3+2];return Math.abs(o-c)<Math.abs(n-h)?[new Q(n,1-l),new Q(h,1-u),new Q(d,1-g),new Q(v,1-p)]:[new Q(o,1-l),new Q(c,1-u),new Q(m,1-g),new Q(f,1-p)]}};function L_(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let s=e[r];i.shapes.push(s.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var I_=class au extends Ea{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new au(t.radius,t.detail)}},U_=class su extends Ea{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new su(t.radius,t.detail)}},N_=class nu extends et{constructor(t=.5,i=1,r=32,a=1,s=0,n=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:s,thetaLength:n},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],u=t,d=(i-t)/a,m=new w,g=new Q;for(let v=0;v<=a;v++){for(let f=0;f<=r;f++){let p=s+f/r*n;m.x=u*Math.cos(p),m.y=u*Math.sin(p),l.push(m.x,m.y,m.z),h.push(0,0,1),g.x=(m.x/i+1)/2,g.y=(m.y/i+1)/2,c.push(g.x,g.y)}u+=d}for(let v=0;v<a;v++){let f=v*(r+1);for(let p=0;p<r;p++){let _=p+f,x=_,y=_+r+1,L=_+r+2,b=_+1;o.push(x,y,b),o.push(y,L,b)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vo=class ou extends et{constructor(t=new Is([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],s=[],n=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(s,3)),this.setAttribute("uv",new De(n,2));function h(c){let u=a.length/3,d=c.extractPoints(i),m=d.shape,g=d.holes;Fr.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,p=g.length;f<p;f++){let _=g[f];Fr.isClockWise(_)===!0&&(g[f]=_.reverse())}let v=Fr.triangulateShape(m,g);for(let f=0,p=g.length;f<p;f++){let _=g[f];m=m.concat(_)}for(let f=0,p=m.length;f<p;f++){let _=m[f];a.push(_.x,_.y,0),s.push(0,0,1),n.push(_.x,_.y)}for(let f=0,p=v.length;f<p;f++){let _=v[f],x=_[0]+u,y=_[1]+u,L=_[2]+u;r.push(x,y,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return D_(i,t)}static fromJSON(t,i){let r=[];for(let a=0,s=t.shapes.length;a<s;a++){let n=i[t.shapes[a]];r.push(n)}return new ou(r,t.curveSegments)}};function D_(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var sr=class lu extends et{constructor(t=1,i=32,r=16,a=0,s=Math.PI*2,n=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:s,thetaStart:n,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(n+o,Math.PI),h=0,c=[],u=new w,d=new w,m=[],g=[],v=[],f=[];for(let p=0;p<=r;p++){let _=[],x=p/r,y=0;p===0&&n===0?y=.5/i:p===r&&l===Math.PI&&(y=-.5/i);for(let L=0;L<=i;L++){let b=L/i;u.x=-t*Math.cos(a+b*s)*Math.sin(n+x*o),u.y=t*Math.cos(n+x*o),u.z=t*Math.sin(a+b*s)*Math.sin(n+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(b+y,1-x),_.push(h++)}c.push(_)}for(let p=0;p<r;p++)for(let _=0;_<i;_++){let x=c[p][_+1],y=c[p][_],L=c[p+1][_],b=c[p+1][_+1];(p!==0||n>0)&&m.push(x,y,b),(p!==r-1||l<Math.PI)&&m.push(y,L,b)}this.setIndex(m),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},O_=class hu extends Ea{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new hu(t.radius,t.detail)}},Ns=class cu extends et{constructor(t=1,i=.4,r=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:s},r=Math.floor(r),a=Math.floor(a);let n=[],o=[],l=[],h=[],c=new w,u=new w,d=new w;for(let m=0;m<=r;m++)for(let g=0;g<=a;g++){let v=g/a*s,f=m/r*Math.PI*2;u.x=(t+i*Math.cos(f))*Math.cos(v),u.y=(t+i*Math.cos(f))*Math.sin(v),u.z=i*Math.sin(f),o.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/a),h.push(m/r)}for(let m=1;m<=r;m++)for(let g=1;g<=a;g++){let v=(a+1)*m+g-1,f=(a+1)*(m-1)+g-1,p=(a+1)*(m-1)+g,_=(a+1)*m+g;n.push(v,f,_),n.push(f,p,_)}this.setIndex(n),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cu(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},B_=class uu extends et{constructor(t=1,i=.4,r=64,a=8,s=2,n=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:s,q:n},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],c=[],u=new w,d=new w,m=new w,g=new w,v=new w,f=new w,p=new w;for(let x=0;x<=r;++x){let y=x/r*s*Math.PI*2;_(y,s,n,t,m),_(y+.01,s,n,t,g),f.subVectors(g,m),p.addVectors(g,m),v.crossVectors(f,p),p.crossVectors(v,f),v.normalize(),p.normalize();for(let L=0;L<=a;++L){let b=L/a*Math.PI*2,C=-i*Math.cos(b),U=i*Math.sin(b);u.x=m.x+(C*p.x+U*v.x),u.y=m.y+(C*p.y+U*v.y),u.z=m.z+(C*p.z+U*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,m).normalize(),h.push(d.x,d.y,d.z),c.push(x/r),c.push(L/a)}}for(let x=1;x<=r;x++)for(let y=1;y<=a;y++){let L=(a+1)*(x-1)+(y-1),b=(a+1)*x+(y-1),C=(a+1)*x+y,U=(a+1)*(x-1)+y;o.push(L,b,U),o.push(b,C,U)}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(c,2));function _(x,y,L,b,C){let U=Math.cos(x),S=Math.sin(x),E=L/y*x,O=Math.cos(E);C.x=b*(2+O)*.5*U,C.y=b*(2+O)*S*.5,C.z=b*Math.sin(E)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uu(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},F_=class du extends et{constructor(t=new Vc(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),i=64,r=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:s};let n=t.computeFrenetFrames(i,s);this.tangents=n.tangents,this.normals=n.normals,this.binormals=n.binormals;let o=new w,l=new w,h=new Q,c=new w,u=[],d=[],m=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(m,2));function v(){for(let x=0;x<i;x++)f(x);f(s===!1?i:0),_(),p()}function f(x){c=t.getPointAt(x/i,c);let y=n.normals[x],L=n.binormals[x];for(let b=0;b<=a;b++){let C=b/a*Math.PI*2,U=Math.sin(C),S=-Math.cos(C);l.x=S*y.x+U*L.x,l.y=S*y.y+U*L.y,l.z=S*y.z+U*L.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=i;x++)for(let y=1;y<=a;y++){let L=(a+1)*(x-1)+(y-1),b=(a+1)*x+(y-1),C=(a+1)*x+y,U=(a+1)*(x-1)+y;g.push(L,b,U),g.push(b,C,U)}}function _(){for(let x=0;x<=i;x++)for(let y=0;y<=a;y++)h.x=x/i,h.y=y/a,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new du(new Es[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},z_=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,n=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:n.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let c=o[l],u=c.start,d=c.count;for(let m=u,g=u+d;m<g;m+=3)for(let v=0;v<3;v++){let f=n.getX(m+v),p=n.getX(m+(v+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,p),Fh(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let n=0,o=s.count/3;n<o;n++)for(let l=0;l<3;l++){let h=3*n+l,c=3*n+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,c),Fh(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Fh(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var s1=Object.freeze({__proto__:null,BoxGeometry:Wt,CapsuleGeometry:l_,CircleGeometry:h_,ConeGeometry:go,CylinderGeometry:Sa,DodecahedronGeometry:c_,EdgesGeometry:u_,ExtrudeGeometry:C_,IcosahedronGeometry:I_,LatheGeometry:Xc,OctahedronGeometry:U_,PlaneGeometry:ba,PolyhedronGeometry:Ea,RingGeometry:N_,ShapeGeometry:vo,SphereGeometry:sr,TetrahedronGeometry:O_,TorusGeometry:Ns,TorusKnotGeometry:B_,TubeGeometry:F_,WireframeGeometry:z_});var H_=class extends lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ya=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xt=class extends ya{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function hs(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function k_(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Ds=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<r)){for(let n=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===n)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let n=t[1];e<n&&(i=2,a=n);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let n=i+s>>>1;e<t[n]?s=n:i=n+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},G_=class extends Ds{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,n=r[a],o=r[s];if(n===void 0)switch(this.getSettings_().endingStart){case kl:a=e,n=2*t-i;break;case Gl:a=r.length-2,n=t+r[a]-r[a+1];break;default:a=e,n=i}if(o===void 0)switch(this.getSettings_().endingEnd){case kl:s=e,o=2*i-t;break;case Gl:s=1,o=i+r[1]-r[0];break;default:s=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-n),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),g=m*m,v=g*m,f=-u*v+2*u*g-u*m,p=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*m+1,_=(-1-d)*v+(1.5+d)*g+.5*m,x=d*v-d*g;for(let y=0;y!==n;++y)a[y]=f*s[h+y]+p*s[l+y]+_*s[o+y]+x*s[c+y];return a}},V_=class extends Ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==n;++u)a[u]=s[l+u]*c+s[o+u]*h;return a}},W_=class extends Ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new W_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new V_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new G_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case gs:t=this.InterpolantFactoryMethodLinear;break;case dn:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return gs;case this.InterpolantFactoryMethodSmooth:return dn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let n=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*n,s*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let n=0;n!==a;n++){let o=i[n];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(s!==null&&s>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,n,o,s),e=!1;break}s=o}if(r!==void 0&&k_(r))for(let n=0,o=r.length;n!==o;++n){let l=r[n];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,n,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===dn,a=e.length-1,s=1;for(let n=1;n<a;++n){let o=!1,l=e[n],h=e[n+1];if(l!==h&&(n!==1||l!==e[0]))if(r)o=!0;else{let c=n*i,u=c-i,d=c+i;for(let m=0;m!==i;++m){let g=t[c+m];if(g!==t[u+m]||g!==t[d+m]){o=!0;break}}}if(o){if(n!==s){e[s]=e[n];let c=n*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++s}}if(a>0){e[s]=e[a];for(let n=a*i,o=s*i,l=0;l!==i;++l)t[o+l]=t[n+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=gs;var wa=class extends Mi{};wa.prototype.ValueTypeName="bool";wa.prototype.ValueBufferType=Array;wa.prototype.DefaultInterpolation=fs;wa.prototype.InterpolantFactoryMethodLinear=void 0;wa.prototype.InterpolantFactoryMethodSmooth=void 0;var X_=class extends Mi{};X_.prototype.ValueTypeName="color";var j_=class extends Mi{};j_.prototype.ValueTypeName="number";var q_=class extends Ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=(i-t)/(r-t),l=e*n;for(let h=l+n;l!==h;l+=4)At.slerpFlat(a,0,s,l-n,s,l,o);return a}},_o=class extends Mi{InterpolantFactoryMethodLinear(e){return new q_(this.times,this.values,this.getValueSize(),e)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.DefaultInterpolation=gs;_o.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Mi{};Ta.prototype.ValueTypeName="string";Ta.prototype.ValueBufferType=Array;Ta.prototype.DefaultInterpolation=fs;Ta.prototype.InterpolantFactoryMethodLinear=void 0;Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Y_=class extends Mi{};Y_.prototype.ValueTypeName="vector";var Z_=class{constructor(e,t,i){let r=this,a=!1,s=0,n=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){n++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,n),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,n),s===n&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],m=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},J_=new Z_,K_=class{constructor(e){this.manager=e!==void 0?e:J_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};K_.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},pu=class extends xo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hn=new He,zh=new w,Hh=new w,mu=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(zh),Hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hh),t.updateMatrixWorld(),Hn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hn),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hn)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var kh=new He,oa=new w,kn=new w,Q_=class extends mu{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),oa.setFromMatrixPosition(e.matrixWorld),i.position.copy(oa),kn.copy(i.position),kn.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(kn),i.updateMatrixWorld(),r.makeTranslation(-oa.x,-oa.y,-oa.z),kh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh)}},Os=class extends xo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Q_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$_=class extends mu{constructor(){super(new lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fu=class extends xo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new $_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var n1=new He,o1=new He,l1=new He;var ex=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Gh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Gh(){return(typeof performance>"u"?Date:performance).now()}var h1=new w,c1=new At,u1=new w,d1=new w;var p1=new w,m1=new At,f1=new w,g1=new w;var yo="\\[\\]\\.:\\/",tx=new RegExp("["+yo+"]","g"),Mo="[^"+yo+"]",ix="[^"+yo.replace("\\.","")+"]",rx=/((?:WC+[\/:])*)/.source.replace("WC",Mo),ax=/(WCOD+)?/.source.replace("WCOD",ix),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mo),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mo),ox=new RegExp("^"+rx+ax+sx+nx+"$"),lx=["material","materials","bones","map"],hx=class{constructor(e,t,i){let r=i||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ot=class Lr{constructor(t,i,r){this.path=i,this.parsedPath=r||Lr.parseTrackName(i),this.node=Lr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Lr.Composite(t,i,r):new Lr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(t){let i=ox.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);lx.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let n=0;n<s.length;n++){let o=s[n];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=Lr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let n=t[a];if(n===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=hx;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v1=new Float32Array(1);var Vh=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _1=new Q;var x1=new w,y1=new w;var M1=new w;var b1=new w,S1=new He,E1=new He;var w1=new w,T1=new Re,A1=new Re;var R1=new w,C1=new w,P1=new w;var L1=new w,I1=new oo;var U1=new xi;var N1=new w;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ro}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ro);var Wh={type:"change"},Gn={type:"start"},Xh={type:"end"},cs=new Ma,jh=new Ai,cx=Math.cos(70*Ii.DEG2RAD),gu=class extends ir{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cr.ROTATE,MIDDLE:cr.DOLLY,RIGHT:cr.PAN},this.touches={ONE:ur.ROTATE,TWO:ur.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return n.phi},this.getAzimuthalAngle=function(){return n.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(N){N.addEventListener("keydown",ee),this._domElementKeyEvents=N},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ee),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(Wh),i.update(),a=r.NONE},this.update=(function(){let N=new w,ae=new At().setFromUnitVectors(e.up,new w(0,1,0)),ve=ae.clone().invert(),he=new w,_e=new At,Ie=new w,Xe=2*Math.PI;return function(Ye=null){let $e=i.object.position;N.copy($e).sub(i.target),N.applyQuaternion(ae),n.setFromVector3(N),i.autoRotate&&a===r.NONE&&E(U(Ye)),i.enableDamping?(n.theta+=o.theta*i.dampingFactor,n.phi+=o.phi*i.dampingFactor):(n.theta+=o.theta,n.phi+=o.phi);let oe=i.minAzimuthAngle,D=i.maxAzimuthAngle;isFinite(oe)&&isFinite(D)&&(oe<-Math.PI?oe+=Xe:oe>Math.PI&&(oe-=Xe),D<-Math.PI?D+=Xe:D>Math.PI&&(D-=Xe),oe<=D?n.theta=Math.max(oe,Math.min(D,n.theta)):n.theta=n.theta>(oe+D)/2?Math.max(oe,n.theta):Math.min(D,n.theta)),n.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,n.phi)),n.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&L||i.object.isOrthographicCamera?n.radius=G(n.radius):n.radius=G(n.radius*l),N.setFromSpherical(n),N.applyQuaternion(ve),$e.copy(i.target).add(N),i.object.lookAt(i.target),i.enableDamping===!0?(o.theta*=1-i.dampingFactor,o.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(o.set(0,0,0),h.set(0,0,0));let ce=!1;if(i.zoomToCursor&&L){let fe=null;if(i.object.isPerspectiveCamera){let Ue=N.length();fe=G(Ue*l);let Ae=Ue-fe;i.object.position.addScaledVector(x,Ae),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let Ue=new w(y.x,y.y,0);Ue.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),ce=!0;let Ae=new w(y.x,y.y,0);Ae.unproject(i.object),i.object.position.sub(Ae).add(Ue),i.object.updateMatrixWorld(),fe=N.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;fe!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(fe).add(i.object.position):(cs.origin.copy(i.object.position),cs.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(cs.direction))<cx?e.lookAt(i.target):(jh.setFromNormalAndCoplanarPoint(i.object.up,i.target),cs.intersectPlane(jh,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),ce=!0);return l=1,L=!1,ce||he.distanceToSquared(i.object.position)>s||8*(1-_e.dot(i.object.quaternion))>s||Ie.distanceToSquared(i.target)>0?(i.dispatchEvent(Wh),he.copy(i.object.position),_e.copy(i.object.quaternion),Ie.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",pe),i.domElement.removeEventListener("pointerdown",ye),i.domElement.removeEventListener("pointercancel",A),i.domElement.removeEventListener("wheel",ne),i.domElement.removeEventListener("pointermove",be),i.domElement.removeEventListener("pointerup",A),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",ee),i._domElementKeyEvents=null)};let i=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,s=1e-6,n=new Vh,o=new Vh,l=1,h=new w,c=new Q,u=new Q,d=new Q,m=new Q,g=new Q,v=new Q,f=new Q,p=new Q,_=new Q,x=new w,y=new Q,L=!1,b=[],C={};function U(N){return N!==null?2*Math.PI/60*i.autoRotateSpeed*N:2*Math.PI/60/60*i.autoRotateSpeed}function S(N){let ae=Math.abs(N)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*ae)}function E(N){o.theta-=N}function O(N){o.phi-=N}let k=(function(){let N=new w;return function(ae,ve){N.setFromMatrixColumn(ve,0),N.multiplyScalar(-ae),h.add(N)}})(),J=(function(){let N=new w;return function(ae,ve){i.screenSpacePanning===!0?N.setFromMatrixColumn(ve,1):(N.setFromMatrixColumn(ve,0),N.crossVectors(i.object.up,N)),N.multiplyScalar(ae),h.add(N)}})(),P=(function(){let N=new w;return function(ae,ve){let he=i.domElement;if(i.object.isPerspectiveCamera){let _e=i.object.position;N.copy(_e).sub(i.target);let Ie=N.length();Ie*=Math.tan(i.object.fov/2*Math.PI/180),k(2*ae*Ie/he.clientHeight,i.object.matrix),J(2*ve*Ie/he.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(k(ae*(i.object.right-i.object.left)/i.object.zoom/he.clientWidth,i.object.matrix),J(ve*(i.object.top-i.object.bottom)/i.object.zoom/he.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function R(N){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function B(N){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function z(N,ae){if(!i.zoomToCursor)return;L=!0;let ve=i.domElement.getBoundingClientRect(),he=N-ve.left,_e=ae-ve.top,Ie=ve.width,Xe=ve.height;y.x=he/Ie*2-1,y.y=-(_e/Xe)*2+1,x.set(y.x,y.y,1).unproject(i.object).sub(i.object.position).normalize()}function G(N){return Math.max(i.minDistance,Math.min(i.maxDistance,N))}function V(N){c.set(N.clientX,N.clientY)}function Z(N){z(N.clientX,N.clientX),f.set(N.clientX,N.clientY)}function Y(N){m.set(N.clientX,N.clientY)}function F(N){u.set(N.clientX,N.clientY),d.subVectors(u,c).multiplyScalar(i.rotateSpeed);let ae=i.domElement;E(2*Math.PI*d.x/ae.clientHeight),O(2*Math.PI*d.y/ae.clientHeight),c.copy(u),i.update()}function K(N){p.set(N.clientX,N.clientY),_.subVectors(p,f),_.y>0?R(S(_.y)):_.y<0&&B(S(_.y)),f.copy(p),i.update()}function ue(N){g.set(N.clientX,N.clientY),v.subVectors(g,m).multiplyScalar(i.panSpeed),P(v.x,v.y),m.copy(g),i.update()}function xe(N){z(N.clientX,N.clientY),N.deltaY<0?B(S(N.deltaY)):N.deltaY>0&&R(S(N.deltaY)),i.update()}function Ee(N){let ae=!1;switch(N.code){case i.keys.UP:N.ctrlKey||N.metaKey||N.shiftKey?O(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):P(0,i.keyPanSpeed),ae=!0;break;case i.keys.BOTTOM:N.ctrlKey||N.metaKey||N.shiftKey?O(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):P(0,-i.keyPanSpeed),ae=!0;break;case i.keys.LEFT:N.ctrlKey||N.metaKey||N.shiftKey?E(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):P(i.keyPanSpeed,0),ae=!0;break;case i.keys.RIGHT:N.ctrlKey||N.metaKey||N.shiftKey?E(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):P(-i.keyPanSpeed,0),ae=!0;break}ae&&(N.preventDefault(),i.update())}function we(N){if(b.length===1)c.set(N.pageX,N.pageY);else{let ae=re(N),ve=.5*(N.pageX+ae.x),he=.5*(N.pageY+ae.y);c.set(ve,he)}}function Le(N){if(b.length===1)m.set(N.pageX,N.pageY);else{let ae=re(N),ve=.5*(N.pageX+ae.x),he=.5*(N.pageY+ae.y);m.set(ve,he)}}function Me(N){let ae=re(N),ve=N.pageX-ae.x,he=N.pageY-ae.y,_e=Math.sqrt(ve*ve+he*he);f.set(0,_e)}function ze(N){i.enableZoom&&Me(N),i.enablePan&&Le(N)}function I(N){i.enableZoom&&Me(N),i.enableRotate&&we(N)}function le(N){if(b.length==1)u.set(N.pageX,N.pageY);else{let ve=re(N),he=.5*(N.pageX+ve.x),_e=.5*(N.pageY+ve.y);u.set(he,_e)}d.subVectors(u,c).multiplyScalar(i.rotateSpeed);let ae=i.domElement;E(2*Math.PI*d.x/ae.clientHeight),O(2*Math.PI*d.y/ae.clientHeight),c.copy(u)}function te(N){if(b.length===1)g.set(N.pageX,N.pageY);else{let ae=re(N),ve=.5*(N.pageX+ae.x),he=.5*(N.pageY+ae.y);g.set(ve,he)}v.subVectors(g,m).multiplyScalar(i.panSpeed),P(v.x,v.y),m.copy(g)}function ie(N){let ae=re(N),ve=N.pageX-ae.x,he=N.pageY-ae.y,_e=Math.sqrt(ve*ve+he*he);p.set(0,_e),_.set(0,Math.pow(p.y/f.y,i.zoomSpeed)),R(_.y),f.copy(p);let Ie=(N.pageX+ae.x)*.5,Xe=(N.pageY+ae.y)*.5;z(Ie,Xe)}function $(N){i.enableZoom&&ie(N),i.enablePan&&te(N)}function ge(N){i.enableZoom&&ie(N),i.enableRotate&&le(N)}function ye(N){i.enabled!==!1&&(b.length===0&&(i.domElement.setPointerCapture(N.pointerId),i.domElement.addEventListener("pointermove",be),i.domElement.addEventListener("pointerup",A)),Se(N),N.pointerType==="touch"?se(N):M(N))}function be(N){i.enabled!==!1&&(N.pointerType==="touch"?Ce(N):W(N))}function A(N){Te(N),b.length===0&&(i.domElement.releasePointerCapture(N.pointerId),i.domElement.removeEventListener("pointermove",be),i.domElement.removeEventListener("pointerup",A)),i.dispatchEvent(Xh),a=r.NONE}function M(N){let ae;switch(N.button){case 0:ae=i.mouseButtons.LEFT;break;case 1:ae=i.mouseButtons.MIDDLE;break;case 2:ae=i.mouseButtons.RIGHT;break;default:ae=-1}switch(ae){case cr.DOLLY:if(i.enableZoom===!1)return;Z(N),a=r.DOLLY;break;case cr.ROTATE:if(N.ctrlKey||N.metaKey||N.shiftKey){if(i.enablePan===!1)return;Y(N),a=r.PAN}else{if(i.enableRotate===!1)return;V(N),a=r.ROTATE}break;case cr.PAN:if(N.ctrlKey||N.metaKey||N.shiftKey){if(i.enableRotate===!1)return;V(N),a=r.ROTATE}else{if(i.enablePan===!1)return;Y(N),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&i.dispatchEvent(Gn)}function W(N){switch(a){case r.ROTATE:if(i.enableRotate===!1)return;F(N);break;case r.DOLLY:if(i.enableZoom===!1)return;K(N);break;case r.PAN:if(i.enablePan===!1)return;ue(N);break}}function ne(N){i.enabled===!1||i.enableZoom===!1||a!==r.NONE||(N.preventDefault(),i.dispatchEvent(Gn),xe(N),i.dispatchEvent(Xh))}function ee(N){i.enabled===!1||i.enablePan===!1||Ee(N)}function se(N){switch(Oe(N),b.length){case 1:switch(i.touches.ONE){case ur.ROTATE:if(i.enableRotate===!1)return;we(N),a=r.TOUCH_ROTATE;break;case ur.PAN:if(i.enablePan===!1)return;Le(N),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(i.touches.TWO){case ur.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;ze(N),a=r.TOUCH_DOLLY_PAN;break;case ur.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;I(N),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&i.dispatchEvent(Gn)}function Ce(N){switch(Oe(N),a){case r.TOUCH_ROTATE:if(i.enableRotate===!1)return;le(N),i.update();break;case r.TOUCH_PAN:if(i.enablePan===!1)return;te(N),i.update();break;case r.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;$(N),i.update();break;case r.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;ge(N),i.update();break;default:a=r.NONE}}function pe(N){i.enabled!==!1&&N.preventDefault()}function Se(N){b.push(N.pointerId)}function Te(N){delete C[N.pointerId];for(let ae=0;ae<b.length;ae++)if(b[ae]==N.pointerId){b.splice(ae,1);return}}function Oe(N){let ae=C[N.pointerId];ae===void 0&&(ae=new Q,C[N.pointerId]=ae),ae.set(N.pageX,N.pageY)}function re(N){let ae=N.pointerId===b[0]?b[1]:b[0];return C[ae]}i.domElement.addEventListener("contextmenu",pe),i.domElement.addEventListener("pointerdown",ye),i.domElement.addEventListener("pointercancel",A),i.domElement.addEventListener("wheel",ne,{passive:!1}),this.update()}},vu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Xr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ux=new lo(-1,1,1,-1,0,1),dx=class extends et{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}},px=new dx,bo=class{constructor(e){this._mesh=new Be(px,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ux)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},So=class extends Xr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ga.clone(e.uniforms),this.material=new lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new bo(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},qh=class extends Xr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,n;this.inverse?(s=0,n=1):(s=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},mx=class extends Xr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},_u=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Q);this._width=i.width,this._height=i.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new So(vu),this.copyPass.material.blending=gi,this.clock=new ex}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let n=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}qh!==void 0&&(s instanceof qh?i=!0:s instanceof mx&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},xu=class extends Xr{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Re}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}},fx={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Re(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Bs=class io extends Xr{constructor(t,i,r,a){super(),this.strength=i!==void 0?i:1,this.radius=r,this.threshold=a,this.resolution=t!==void 0?new Q(t.x,t.y):new Q(256,256),this.clearColor=new Re(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(s,n,{type:vi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new $t(s,n,{type:vi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let m=new $t(s,n,{type:vi});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),s=Math.round(s/2),n=Math.round(n/2)}let o=fx;this.highPassUniforms=ga.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Q(1/s,1/n),s=Math.round(s/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=vu;this.copyUniforms=ga.clone(c.uniforms),this.blendMaterial=new lt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:$i,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Re,this.oldClearAlpha=1,this.basic=new ar,this.fsQuad=new bo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),a=Math.round(i/2);this.renderTargetBright.setSize(r,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(r,a),this.renderTargetsVertical[s].setSize(r,a),this.separableBlurMaterials[s].uniforms.invSize.value=new Q(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,i,r,a,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let n=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=io.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=io.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=n}getSeperableBlurMaterial(t){let i=[];for(let r=0;r<t;r++)i.push(.39894*Math.exp(-.5*r*r/(t*t))/t);return new lt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new lt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Bs.BlurDirectionX=new Q(1,0);Bs.BlurDirectionY=new Q(0,1);var gx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},yu=class extends Xr{constructor(){super();let e=gx;this.uniforms=ga.clone(e.uniforms),this.material=new H_({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new bo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Kh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$h?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ec&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Mu(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),s={},n={},o=e[0].morphTargetsRelative,l=new et,h=0;for(let c=0;c<e.length;++c){let u=e[c],d=0;if(i!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(u.attributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!a.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;n[m]===void 0&&(n[m]=[]),n[m].push(u.morphAttributes[m])}if(t){let m;if(i)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,c),h+=m}}if(i){let c=0,u=[];for(let d=0;d<e.length;++d){let m=e[d].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+c);c+=e[d].attributes.position.count}l.setIndex(u)}for(let c in s){let u=Yh(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in n){let u=n[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let m=[];for(let v=0;v<n[c].length;++v)m.push(n[c][v][d]);let g=Yh(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Yh(e){let t,i,r,a=-1,s=0;for(let h=0;h<e.length;++h){let c=e[h];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.array.length}let n=new t(s),o=0;for(let h=0;h<e.length;++h)n.set(e[h].array,o),o+=e[h].array.length;let l=new Je(n,i,r);return a!==void 0&&(l.gpuType=a),l}var bu=class extends uo{constructor(e=null){super();let t=new Wt;t.deleteAttribute("uv");let i=new ya({side:xt}),r=new ya,a=5;e!==null&&e._useLegacyLights===!1&&(a=900);let s=new Os(16777215,a,28,2);s.position.set(.418,16.199,.3),this.add(s);let n=new Be(t,i);n.position.set(-.757,13.219,.717),n.scale.set(31.713,28.305,28.591),this.add(n);let o=new Be(t,r);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let l=new Be(t,r);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new Be(t,r);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let c=new Be(t,r);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Be(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new Be(t,r);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let m=new Be(t,Cr(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let g=new Be(t,Cr(50));g.position.set(-16.109,18.021,-8.207),g.scale.set(.1,2.425,2.751),this.add(g);let v=new Be(t,Cr(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let f=new Be(t,Cr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let p=new Be(t,Cr(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let _=new Be(t,Cr(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Cr(e){let t=new ar;return t.color.setScalar(e),t}var _x="http://www.w3.org/2000/svg",xx="data:font/woff2;base64,d09GMgABAAAAABWgAAwAAAAAJwwAABVOAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAABmAWi2AAgRwREAqrIKAYATYCJAM8CyAABCAFkTwHIBuVIFVHfdg4ANgSXYxIsgfvBP9/Sm6MgT2g1bOc7lHRRoLNqoNtRGGxCkHQYGCEjnG9kjfN1Od7pl+Rr/qWfv68YLGKprD1yPwsGhcDPT2wlxuXDeNs7kBotgzh0jgaDN/gFMGmQaoRkswO8XP7e7W9ZRNLmAUjLWINvaJiVH1hKEZR1k8z4IOViIFFWAVWYlQerqmSPTnMj0AB0oXvIflvk5IeqrGwE3bCzIouO5wUmCUamO3VOnej25AYKf17iB3Tm2GuwNwWL+6UGPRmwD//f0/b970/f43igA3kQ1gkSTgWaZC2VpRY516dr7zar1ugCMPWYerYkTekt6O1JqvuTqagIPn+ULJTxskgNxibT7HC/pnbWylkvBLK5qjcv0N0tUMLhDzJ6MA8QwsnOV3Gpa7KTu20QZI9rBktgQcOOQWgIIT/jwJgzoha6quPiKeXi395s/GfY6OPH13HaQpjWAAvWNOpUzUDJLVgA1bH/6eMibEf1FLGduvY9pZQ763BVqzgxQLBMq4vrr36/5E+IQdPqxlzSa9pexlxxw5QImSAUqPx36h5OTcCI6/ZSgemObxs5rf9LM+lNiWEXiqnf6j8B0D2gpktwOfDGICwn/WX1jeAhwCgTw/4wf0z0OVIpUBrcf51G0n4TQDIc5gAwPwC+IFUAiD9pfjt50+qL1cHfCc9ZA9QyGiUMdLFFg79m8foEIiYJKzJbdqUouLS8KZLi1FMwlnSZBeHhMttnjT49QZCnotOpi4uCflSqclKTqXgtVIyVakN0Bi4Vqq68jDkMY5PIYhiBvNLSUVJpvhaElNW7STmFs/y3XfgI6FIqFjYkkBC3dKjW1+6DcqQ0YhpY+kyKVORZqI2l06LepdbxdJhXTbigWUm7VjEbsuxnbTZl4OkHaXVqZylukh7rp/FTbpUBj5QboYOpxmmYN0PJ03whUAgkiNJI3KhMKjsNw01oGNIx8ykHquwFTjcuNIXr/BVBOoTSh+iIhZJNL+lWr3JyPGnSKYXZVERURNPIz1pi46MnnwGSTMWE9XMkmIpVtrXNns+SY7iZOBinFsSPMXLMp/E+UuAXZBjIYkJlwi3KM8T+1BxXgm+Je+SiFRJCwKEBkoYVGBRiNgyEpItOcnlpUGh3qIS4JaB9SogVbAa5NZl6jRkNeVuS75WW0FHUVfp9pRr9FUMVN/hHalVG6ubaNypZpWZlrm2hc5d6lZa6Vnr2xjcrWGFnZG98ffBpNzRydTZ7F7My1wt3Czdre7DutTTxsv2vu1KfOx9Hfwc79+pWJAj9E5m+C5I3VbUht0dr8tBOEkXdW+6Tg/jZX3c/Y0dgiZkfvhzkBioUTHdau4As2hW3XaHvf2mw3Larnvc7XP9PH9N/kYHB69jAHAjIxaXAz1MUDNfBQ9MCPrdaem3bUpcnqxIbc1gOE/msgp9iwpqGmupf/38/g2YPavPj22yzbMNxevurbnU8mVVWNZbcmOxmTWzFhqtAZBP6xE4mBCUQ6AyZA8psEhcAODvEKCuFmGjojJsoDAwPN18kTHlHgoyCR/evm4WkUTREMF1KM2jZkb7MChTGQyKIvWn0MYSfCI6mRTMLGd6ixNu2wPOjLCYj54wofGkyTUU9USWpr0GaVOmFSGZRwxPZZF40+Y6LSISey1HLtEO0UtpjEuYEW/pgIjFn1/GnEr9nqmxYxnrrEGK2+M2JwTfuK+l+A0aDmMrbV524jQKDF0mhO8QMNegrZQ5+okPT45qdKRHGqWN+KzV6sFcWUCGNnnV3mPxKdTRJuZ0etxxVCfnxiV6auJi/VQ2EQMI0U67YS29uTWGmQYp0RPaoF/MM83BToRWrxEWcVkWJp061FoAh+kSlVYXnVoa4tzYqkQlZE45dDD6nD6ukoWwXn88RJjKUpPPmPTl1jdp4q/LTBWDj6+9kv3KEf8sJ5udcWeej9voz4ygIcm5q/GtTgy4nFoNrYiDLFtGm4qXVqKdQiZljkX247FgNUbhS0IAqZO1uvQTIzkF2ky2r3Sq7eKf4/CcfavToZXiO6tyZUOowsscj/yANtMpJWYP6dlfLgPsWz0rMoHExPjxtWrThb+64QxpiJNLHY727XTssnWZHRbQCYgSJoRX0kxDMT+rvLQC86vIcOBn2TGJODbWd3op+8W339qBubWkx40BsuKnuDdpUkMUA3pzjZc6zvcd52lFiUdKQv7/tKhTKfKvSQ3ABqGY9eZHkRLqoQ1rC5jTB1WNXqLbnGIGy2oICJGYv8CArAYMPSTve016v5wIafDHU1gIEGIYoNVbiVbqe29cEmyJCTICIABKGR3Fe4D/c2Syvy3a4tksjDayWWNSFWf7gTHl875jgIQ5XTlttu5gewGJaNn36ZoUb9xYA8T5ec5P+uJVKDvzgWMP4VcO4E/YqTBTnWMdjTS5HXYW6Q2N5TrVdSqmmfW9qjwDG3nzfOVEZQAwOf52kWsArI2ULv2vaRaeBOPam9ycwSq2Mm8W1tJZLISANPtzvZ9Z5uf4ERt0Jj6FaY8+YGtC4Fwmi/N9iNO42gWbf/f92IlvQRRNoVlxaql8MGTC/lnxIoQR/04+TSPZb9IkczHLF6lPJVLiB6dXcJyIUEfrVTQJXsvxrjlfwTzRYK383v/DgO6vbDoxHgk/dvQJXhECxRjQS6rrRZ3WzcuWVhZvVr78+VT2v9zqSmEiXkJE0ktDBIxMKHMCkKZ1hXjSlx0nR5yI9ntZrmd0FkIAJsOwbOMwtMczP8PJSHzWLpwS59VGk0bYLsPAlSRSYliG165x+DVkAt9uI07uU1lEG1Cocq7DYffjMzxEH7JU6mMUqLQNrMvS18aN6SE0+JuatAwfLQkwT1ezgSMnYWosvCGnb90BBcgxOzmn+NaNopXepGrcIPMAQ1IetfF94nzeF1mXb09Epp50Q8yz73TdZChTm5eN6cWqJMmPyjhbOSc9K6eiDYqM+L6ObG6H4VmPQeoXb0I16a3sidG+93S0clQmx08iLeaYwHzxwKsZg5L+4ss8jQaZmmtMFb1HcjWeteQIqWU3IGhog/uoQZ2hXMkezYmiHCDnemt+UMns2Ylnp1Z6VVV1lIT/HjUsaQ61kBzXFr83xtkvVhkxQhcTNQCOIWkVe2ZGQc8Za4fTy9cBGoruRABK4m4XbI8FdZVBxMZicRp/pD9vtXXOgF5j8FTn11pzrcbtl81daOkUNGTs+55Iwyr6uGsFUkzNKftboD5ki97JvFAwb3MrG5RODX/f3a1dLJUlT3pzrjH9McFGG3pMtEvVN3BRDqSeXTO1MhR4voDmKa0xPs3/U4IS55560ErOgrMHLz5ZuGfLP5RUNoAv2thEAiOy4T3cDLyYkVGy4yYfF0MRVNOpf8aMaRuHWZf8N3sWLHXchlTKF2F1PFwNLYzkPq2hJpK6dDglxzels5VVAgaN7Vx4CKZuRGRNM8QFSRHRlbCZs4h1Xea7yv8/JmSAXdUeJGj2QdDW4t7btjGDmHt3dtqlS/RheovqY+ObGMG4/lRpitA4M/5jdhu9zNWTVj7uRPIFmPkflPesI1RQFYEp/hwwIsZLtzNVKG9I8zueXkpQENClTW5UYCFYIFqvvXrWuK14lG8ouYF1lhEeXOinbjjDNnGU/CE0q6zq5mmXeWN7OrdJtHBthcIVy3dGVWr6fRY2jZKwzR66gcFJN0ZYHaDCPaR/59i81QG8okVTCOvr5vnUMO7lL7Gs1IgWUB6kqOttBoMti5UpVFxDZBMJE+ifh5cGf6rKcd47UlC0oFwxdtDA5lxPo5xGY+a0jrzr4xbQYI6gPgptZMiYdnbz8VAXbWnr0iefFdSDwGbpHS9lzt1B4EMd4Ro72c+m8/cOzvLSzk53BmagXC6cKEolz79A73IGtRZBk9Sz0Fx6bpAVvTqwOUdmTHYqQuo4AcePSj6x/psV2MoY+ffHDPalQbggj3c2q+Do6mO6vWXK6qEBcxwDY73i8GjS369W1vu7coW4KjfC43nWDsHkKIc0XDVU78mFpZyTGLfn/1hylPD/kQsoNWbR/FtoyTit69WhkhLe8vVnyJS0QIExRpglJHnObGs/PF0xBSiw2NK94hlLyOrkgqDyUEEciigJ0zwzRhvLPpz2Nam1/PSDpxdBge3RgZVExlHZY1MDbjvLu/G9akg+hnBXNk3EdB0SbMKYZwtHe1aQahNwB8npF6W0KkvCWrppg/u6l8aj/nzBsPxVrwiNsskBnw9SJc05/cOfxe9InlgfO4dC650Prk1D0atL58/UUewggUTrPLC0OMDeKXal3KOv2GAWjkzPUeJDyqKUEWpaevACeJUnNq0E0pcvO2UKNlV1Ni/KtBu9idShOpsiUWKsX+KQqycypkb/fG8lwblsp4RK0DdNo3TXNw4PQ3JEqa81GBZEHNoUPJYxboYsQt51Hjl2U4fNbj7nZkEYDbVj3PNhzv244py56XPYsIZ5PNa7+b0nf1D0OybU53eRFpPEnM1cCEyBvcu2eEyAolSkdERLXdWeYVeQhGhaXhvRzl+PLpGIsQLVjTUtEj7JCuPZOi101WIgxCPrA8uy7ZQaqJRObgyKDdcFQwNA57ylisrgJjI7pOHK5/yGdSBAD7TEZt/t6iI2G1jwOJVU41joJxNaXOXqzPCqf2lVQldtAy0WRZWX07t4AcPa/0uaQTVS9ClRVs4xZkBE3TfWYrA03zQj5V/vE2MrcF8mrc01kgMncxxJJGwhJRzVBk8WUJpKtTokCU9otHnt0PNZXtMUUBFUTKt492AnsfhjwOLBeQmBftPJE+APc+BPSSRPGwtp0YadzpsziJI2EYjzcrnaK6tKlHMpxsXNMs7Al23jjo28WC9LEMkTR/GyZc5PvhWj7gikWiHmZeuDrlRDuWhKyrz9E3bS9tJjoh0RxCA8Bo8+uQWGQE3bqx+2bzwaHumdltJbE4LMJFalKVT9adnOEUTobu5CKpWoz6tyiN/yrCv+Ua4aoLYoQu463I16KD1mRn1UrJiYwLenemjdEZYMrybNXWZ4r+HK9eh2A4VoS6hKOddYXzyna+ebRRyJf23K8ZZo3zyqqrEWC5ADlhUOyAz5UyfrLCuf90emTKe6NQq3SCTl8ef7igz0v4L5UUdsA2Pp9DcGybVCakIfm9ZWkr3eXc5ypeZWau0BWLNW+Th8pZ9SQYwjWGCjUDuURKy17+UeM2lnSRME1FnjykI+iHixPBhq044IECXigcqg0Td41ORWanIHEzfjFkEN+2JVkB946iS4t2r9UBvlZ4v2pWR0YLLVQP1hCLAbBYjUhyGiqn0ydtY4AdtREoFHDvj7AdYYWOe95IPPUCIWc4pcAH1kW6JNIZefaVrJWj9DgsqkxPYMHKOawMpLmUjHK3s2TpLXaAL4HqCoqWoWBFdJFoBFdLc71XpXTgq3VHrIObasvGMpUQ9NI0uvFA5NjgVGE2nfi83SXAmkOcIuJi8EO6l8osmrf7xy5e3ssp9CCAzrJlWRameCFUfl2AO3UqI5AZF2JZmQKOYKCEkZ+rqM0uZKMiGIdngC+aIfwumBIihQbOu4/8bPVHAG7hZGxkE6tdfTa2u3zR7qIIx8MoKM3yg+xp4noCfKGy+Yh1yM6vc2QeVYOTHNK879+n6Ts3GSJpOe3lAF1qvWY4tZQ0b03x9MLvz85CQxYBiE1MuM4PYxBbejDEFer6VmwFnePGM1uaAoZmCUj3ajqrLWFTqDNjeQIPSYiKd6JIYYDuaSMmCQBcWWn7CRet/QCdUJK+GJv+eegfQ2ehyA1fo48F3U+5qpT5LXxRxKdshlFDKx6G1hOBl3TsxqKHNVSpnyIDPYM/GAsau5K6v3HjRjGKwBlzMDJxTv3BUjasp2NzP99FB9OmRkjgxyhcIgfqrGnpobAD/Re3sXDUYJnRe0yMF6wIIY0Vvh6fm89+3+m6K9dJGuzsaPo41FyQcwbSS5yRoAiXQEE6HGNud5e8M/aBaW5Rk/65rdQCCMHphvIq5zC47VRAFww3ziyTaS7dz3+TMhDpqZbL2B6YUsyGmAlrNfL9A93rxx/xTYCtnEjx9AKsyNXl26Nv79zxjUJ2i2BGqSy5g/zUEOZmU8OYRv2+5QLgIAhgHDwNcozqVsRshHnEaeAHzn9z0E+Bs2rg8oBPru23MA4IKdH4M8/98A8sv73bX7+D71Z4waAHkFs3syuEeKwCYigh0ZiUjkEogMRvph7meA1EuIFAA5gQ0RIDtHcr/I6xZDh0h6yaclv2VXD1tNtyBkVgBGlAaEUI5FAQzNeEsAiKbLwKmHChJ4AkHmgoJBIZ51lvoXaEZO9yCb5riIDMRzfgIwdLkJX4ZFTWVEBA7AuS2pcCEChsdnIeggAQCaVshfgHDXTcDo6w0QmvXLoiNgxNsHBNwdCeJQkQzgrGgxSNBjD8geHPtBEXhpslT00NRgFyevKMcKgKFntIAIHARE4ACc23ldQOgJQ1AhXDrSMdG/GNXP6+h2FK3H4J2BvnPC+ZXrX+CkXPsB2w6SwdBCni+sKruZ+mQBd5cvdi6OLjf3ilGPHldced7MP9XzdH7BGGd2xmQCaHOWBhepObOxsVHw5bnfhzXzxvHZBWAmyV37Y9l+b5kbkUn0ov1H3IgA7ywg70mEHfqvBhJw+KFhXqMsfnNuJi8v0hM2BeaXHTmzAMQFGwzxS1HwTNPcpbCVvDWXErLwLSXyl7EF/P+0f+u98fIL7k8eu/Ro/1yq/jt24nRf+5+9Vc+Atpa9jzqe93Tu02fWzded6+k50rI8dHT/uwvnz93em586yJZ4pY46YlhBH6EfGDNizBSwDjk71FSsi92eY9b6nKMQ36tz3n9MESxXzuZ8mzuAbD+zLZCYtSEL8h0L9Nr4M6nDhspNyqVVC/B+33xohbRmdn+1b6v29pWdYkQ5VDeKGflSz7/5H3t3Lbuw06wdubR5UcLSU5rcQMEY8HOp++WqDIg1y5ID+7YAMAw1RhqUhSJjaKlIstGC+VYGeNcr3Tyk5e861iU/Wv6IOIeQahp5bmxcW4WXtgb5yixJvN0gAtAsSAkr44OiUOFFZqnk6X+xcqBXfHWZWaSsIZsapa3Y06U2vwBaieCUbLQJqrhUGbF5oeBgLC8FsbkAGqZK0aCWYDCWn5PSJ5E5qHAUweh5jqYh6jobz6whUrEzGBVnUkOvj4ucirXSnGSnrZWZbgjMSSOJpkIOMp9/rnm2hD1mXg9PffNm3Z37Lv5NHK35efKb7PSmtYaE0JYf9SA+9VdqDAAAAA==",yx=new Set("小妤圣诞是冬的来信而你我惊喜"),zs=/^[A-Za-z0-9]{1,16}$/,Su,Fs=new Map;async function wu(e){let t=new AbortController,i=setTimeout(()=>t.abort(),3e4);try{let r=await fetch(new URL(e,import.meta.url),{signal:t.signal});if(!r.ok)throw new Error("文字资源未能加载，请稍后重试。");return await r.json()}catch{throw new Error(t.signal.aborted?"文字加载超时，请稍后重试。":"文字资源未能加载，请稍后重试。")}finally{clearTimeout(i)}}function Tu(){return Su??=wu("./glyphs/index.json").catch(e=>{throw Su=void 0,e})}function Mx(e){return Fs.has(e)||Fs.set(e,wu(`./glyphs/${e}.json`).catch(t=>{throw Fs.delete(e),t})),Fs.get(e)}async function bx(e){let t=await Tu(),i=new Set;for(let a of e){if(yx.has(a)||zs.test(a))continue;let s=[...t.chars].indexOf(a);if(s<0)throw new Error(`“${a}”暂不支持这套字体和笔顺，请换一个称呼。`);i.add(Math.floor(s/t.size))}let r=await Promise.all([...i].map(Mx));return{index:t,bundles:r,bank:Object.assign({},t.core,...r.map(a=>a.medians))}}function Sx(e){let t=String(e??"").normalize("NFC").trim();if(!zs.test(t)&&!/^\p{Script=Han}{1,8}$/u.test(t))throw new Error("请输入 1 至 8 个汉字，或 1 至 16 位英文字母和数字。");return t}async function Ex(e){let t=Sx(e);if(zs.test(t))return t;let i=await Tu();for(let r of t)if(!i.chars.includes(r))throw new Error(`“${r}”暂不支持这套字体和笔顺，请换一个称呼。`);return t}var Au={A:[[[.08,.13],[.08,.29],[.31,.36],[.74,.36],[.95,.27],[.96,.1],[.8,.01],[.53,.09],[.26,.32],[.07,.68],[.06,.9],[.18,.98],[.4,.88],[.72,.44]],[[.76,.42],[.59,.78],[.58,.96],[.72,.98],[.9,.71]]],B:[[[.36,.4],[.29,.54],[.13,.48],[.12,.27],[.31,.12],[.65,.08],[.91,.18],[.95,.34],[.86,.49],[.64,.5],[.87,.61],[.91,.82],[.78,.96],[.5,.97],[.16,.79],[.03,.85],[.05,.96],[.22,.98],[.4,.83],[.77,.03]]],D:[[[.37,.38],[.27,.53],[.11,.48],[.11,.27],[.28,.11],[.53,.06],[.77,.15],[.94,.42],[.94,.75],[.81,.94],[.57,.97],[.15,.77],[.02,.84],[.05,.96],[.26,.96],[.45,.77],[.86,.02]]],E:[[[.76,.28],[.94,.15],[.9,.04],[.68,.01],[.39,.13],[.28,.28],[.33,.4],[.57,.46],[.26,.49],[.08,.62],[.04,.78],[.16,.94],[.39,.98],[.73,.91],[.94,.74],[.85,.63]]],F:[[[.49,.34],[.38,.49],[.28,.4],[.29,.19],[.41,.06],[.58,.05],[.92,.21],[.99,.15]],[[.8,.06],[.72,.28],[.57,.78],[.41,.95],[.2,.97],[.06,.86],[.02,.61],[.13,.42]],[[.44,.59],[.53,.5],[.79,.51]]],G:[[[.18,.02],[.12,.16],[.3,.3],[.64,.34],[.86,.28],[.96,.13],[.87,.04],[.63,.01],[.34,.13],[.16,.35],[.16,.54],[.32,.64],[.56,.62],[.82,.47],[.69,.73],[.43,.93],[.13,.98],[.04,.91],[.23,.8],[.66,.76],[.97,.79]]],H:[[[.48,.35],[.44,.52],[.32,.51],[.32,.25],[.5,.13],[.72,.09],[.73,.02],[.67,.08],[.51,.69],[.36,.91],[.12,.96],[.02,.76],[.08,.52]],[[.96,.08],[.82,.5],[.8,.84],[.87,.84],[.95,.65]],[[.51,.47],[.9,.47]]],I:[[[.72,.28],[.67,.4],[.56,.39],[.57,.24],[.67,.16],[.96,.08],[.94,.02],[.88,.08],[.69,.67],[.48,.92],[.26,.97],[.08,.88],[.02,.68],[.13,.51]]],J:[[[.69,.25],[.62,.43],[.49,.42],[.47,.27],[.57,.17],[.93,.08],[.94,.02],[.88,.04],[.61,.71],[.42,.92],[.22,.98],[.06,.9],[.02,.73],[.12,.58]]],K:[[[.46,.39],[.41,.55],[.32,.49],[.32,.28],[.45,.16],[.7,.13],[.71,.05],[.65,.12],[.52,.65],[.36,.9],[.15,.98],[.02,.81],[.07,.54]],[[.98,.04],[.86,.3],[.7,.48],[.56,.57],[.64,.83],[.74,.97],[.86,.94],[.92,.83]]],L:[[[.5,.1],[.32,.21],[.3,.35],[.51,.44],[.79,.36],[.96,.14],[.94,.03],[.79,.04],[.63,.23],[.41,.65],[.24,.79],[.04,.76],[.05,.66],[.24,.61],[.57,.66],[.84,.8],[.91,.94],[.86,.99]]],N:[[[.29,.39],[.37,.48],[.31,.64],[.14,.7],[.04,.54],[.09,.28],[.29,.07],[.48,.02],[.52,.19],[.35,.88],[.58,.4],[.8,.12],[.94,.06],[.95,.21],[.78,.76],[.77,.94],[.88,.98]]],O:[[[.57,.17],[.43,.16],[.24,.36],[.11,.69],[.17,.91],[.37,.97],[.59,.8],[.76,.54],[.77,.25],[.64,.06],[.42,.02],[.16,.11],[.04,.28],[.08,.48],[.38,.57],[.77,.46],[.97,.25]]],P:[[[.34,.39],[.25,.55],[.12,.5],[.12,.3],[.27,.16],[.55,.07],[.8,.11],[.95,.28],[.91,.45],[.75,.61],[.52,.65]],[[.81,.03],[.64,.32],[.4,.83],[.23,.96],[.07,.96],[.04,.82],[.18,.78]]],Q:[[[.59,.14],[.42,.19],[.21,.42],[.14,.61],[.28,.72],[.56,.68],[.81,.52],[.88,.28],[.78,.09],[.53,.02],[.22,.04],[.09,.17],[.11,.32]],[[.02,.8],[.12,.76],[.44,.9],[.77,.99],[.97,.94],[.94,.85],[.76,.8]]],R:[[[.34,.42],[.27,.55],[.13,.5],[.11,.29],[.29,.13],[.61,.07],[.88,.12],[.96,.29],[.84,.43],[.57,.51]],[[.76,.04],[.42,.81],[.24,.97],[.07,.95],[.05,.83],[.18,.79]],[[.59,.5],[.67,.85],[.77,.97],[.88,.93],[.98,.75]]],S:[[[.88,.25],[.97,.14],[.88,.04],[.69,.02],[.48,.14],[.49,.31],[.82,.5],[.87,.67],[.73,.86],[.48,.97],[.2,.97],[.05,.82],[.08,.59],[.21,.43]]],U:[[[.32,.39],[.44,.46],[.35,.64],[.17,.73],[.03,.58],[.08,.27],[.37,.06],[.61,.04],[.68,.21],[.51,.74],[.53,.91],[.68,.91],[.94,.42]],[[.95,.42],[.82,.8],[.82,.95],[.9,.98]]],V:[[[.31,.4],[.44,.44],[.39,.62],[.17,.74],[.04,.6],[.07,.31],[.27,.11],[.52,.02],[.67,.1],[.65,.33],[.5,.87],[.55,.97],[.72,.86],[.9,.63],[.97,.37],[.91,.25]]],W:[[[.23,.39],[.32,.47],[.24,.68],[.11,.73],[.03,.53],[.08,.24],[.27,.05],[.43,.03],[.46,.27],[.36,.89],[.42,.96],[.66,.42],[.63,.77],[.69,.92],[.84,.86],[.96,.65],[.97,.35],[.86,.24]]],X:[[[.2,.23],[.39,.08],[.51,.1],[.54,.4],[.55,.76],[.63,.85],[.77,.61]],[[.98,.02],[.7,.23],[.36,.56],[.04,.97]]],Y:[[[.3,.29],[.41,.35],[.29,.51],[.11,.56],[.04,.37],[.17,.15],[.45,.02],[.64,.11],[.54,.4],[.44,.64],[.56,.71],[.84,.31],[.7,.78],[.48,.96],[.21,.98],[.24,.88],[.48,.81],[.86,.79],[.98,.71]]],Z:[[[.33,.27],[.26,.14],[.38,.04],[.59,.07],[.88,.13],[.97,.07],[.91,.02],[.78,.11],[.36,.69],[.15,.8],[.04,.73],[.09,.66],[.39,.79],[.66,.94],[.83,.94],[.91,.83]]],b:[[[.94,.03],[.53,.36],[.12,.8],[.1,.94],[.26,.97],[.59,.82],[.76,.61],[.67,.48],[.5,.47]]],c:[[[.71,.37],[.84,.19],[.77,.06],[.55,.05],[.26,.28],[.13,.67],[.21,.92],[.45,.96],[.75,.82],[.96,.49]]],d:[[[.59,.47],[.39,.49],[.15,.73],[.08,.9],[.16,.98],[.44,.67]],[[.94,.04],[.48,.7],[.42,.92],[.55,.96],[.76,.71]]],f:[[[.93,.03],[.52,.42],[.11,.84],[.08,.96],[.3,.91],[.44,.67],[.33,.54],[.21,.6],[.44,.65],[.76,.47]]],g:[[[.81,.08],[.66,.03],[.39,.16],[.25,.42],[.32,.5],[.55,.39],[.73,.17],[.62,.59],[.45,.84],[.2,.97],[.06,.92],[.21,.74],[.74,.54],[.97,.27]]],j:[[[.82,.21],[.62,.61],[.34,.93],[.08,.96],[.06,.85],[.2,.74],[.68,.64],[.96,.4]],[[.88,.05],[.9,.05]]],k:[[[.74,.04],[.24,.58],[.09,.96],[.19,.75],[.51,.49],[.78,.47],[.67,.62],[.44,.74],[.49,.93],[.69,.96],[.96,.72]]],l:[[[.19,.72],[.46,.48],[.84,.15],[.88,.04],[.71,.07],[.36,.35],[.09,.82],[.17,.96],[.42,.97],[.75,.75]]],n:[[[.47,.06],[.1,.97],[.34,.51],[.74,.12],[.79,.14],[.49,.84],[.59,.97],[.78,.85],[.97,.47]]],p:[[[.56,.05],[.47,.34],[.09,.96]],[[.39,.53],[.69,.12],[.89,.07],[.87,.29],[.68,.51],[.42,.55]]],q:[[[.93,.11],[.69,.05],[.39,.14],[.1,.37],[.21,.52],[.47,.44],[.87,.19],[.37,.95]]],u:[[[.39,.07],[.11,.75],[.17,.95],[.43,.73],[.82,.06],[.57,.77],[.66,.95],[.81,.89],[.96,.49]]],v:[[[.17,.13],[.24,.22],[.1,.8],[.18,.96],[.43,.87],[.68,.46],[.78,.09],[.68,.25],[.64,.58],[.8,.73],[.97,.52]]],w:[[[.29,.08],[.06,.8],[.12,.96],[.31,.78],[.6,.08],[.45,.73],[.51,.96],[.71,.8],[.87,.08],[.76,.42],[.83,.7],[.96,.52]]],x:[[[.19,.46],[.37,.16],[.49,.15],[.48,.72],[.57,.9],[.79,.83],[.97,.45]],[[.88,.11],[.78,.07],[.61,.26],[.27,.8],[.04,.97]]],z:[[[.12,.46],[.28,.16],[.45,.09],[.76,.16],[.84,.09],[.57,.35],[.28,.84],[.06,.95],[.27,.9],[.58,.96],[.78,.86],[.95,.47]]],0:[[[.71,.04],[.47,.13],[.18,.5],[.07,.82],[.17,.96],[.39,.94],[.7,.67],[.92,.28],[.9,.06],[.7,.04]]],1:[[[.3,.37],[.61,.2],[.88,.06],[.1,.96]]],2:[[[.43,.32],[.57,.1],[.8,.03],[.94,.11],[.82,.34],[.1,.93],[.22,.85],[.6,.95],[.79,.8]]],3:[[[.49,.22],[.74,.06],[.91,.08],[.84,.26],[.41,.48],[.63,.45],[.78,.61],[.6,.83],[.29,.97],[.06,.96]]],4:[[[.9,.05],[.06,.65],[.82,.65]],[[.83,.43],[.4,.96]]],5:[[[.55,.12],[.28,.53],[.51,.46],[.67,.54],[.6,.78],[.34,.94],[.04,.98]],[[.55,.12],[.82,.13],[.96,.05]]],6:[[[.94,.04],[.47,.34],[.13,.7],[.13,.91],[.36,.95],[.66,.79],[.8,.54],[.68,.46],[.47,.53],[.3,.76]]],7:[[[.28,.25],[.4,.1],[.92,.08],[.1,.96]]],8:[[[.59,.47],[.49,.29],[.58,.09],[.82,.05],[.92,.14],[.8,.36],[.24,.66],[.08,.83],[.23,.96],[.47,.92],[.62,.74],[.59,.47]]],9:[[[.72,.31],[.48,.51],[.19,.55],[.13,.42],[.34,.18],[.64,.04],[.88,.09],[.85,.35],[.62,.64],[.06,.98]]],T:[[[.05,.12],[.36,.03],[.75,.08],[.99,.04]],[[.59,.05],[.45,.39],[.27,.86],[.12,.98]]],o:[[[.02,.84],[.28,.16],[.63,.02],[.9,.19],[.85,.71],[.54,.98],[.23,.87],[.22,.35],[.68,.2],[.99,.49]]],":":[[[.5,.08],[.5,.18]],[[.4,.78],[.4,.9]]],M:[[[.02,.95],[.19,.38],[.33,.05],[.23,.7],[.55,.08],[.52,.8],[.82,.02],[.76,.84],[.97,.78]]],e:[[[.02,.72],[.47,.38],[.78,.16],[.67,.04],[.3,.2],[.15,.63],[.37,.96],[.78,.87],[.98,.67]]],r:[[[.02,.93],[.32,.37],[.49,.05],[.4,.24],[.77,.18],[.66,.5],[.57,.91],[.97,.77]]],y:[[[.03,.16],[.12,.49],[.35,.44],[.62,.05],[.42,.53],[.28,.85],[.04,.98],[.15,.7],[.7,.46],[.97,.3]]],C:[[[.93,.14],[.71,.02],[.35,.12],[.1,.43],[.02,.81],[.31,.98],[.73,.87],[.98,.63]]],h:[[[.02,.9],[.39,.07],[.5,.01],[.44,.27],[.09,.86],[.49,.55],[.7,.55],[.53,.95],[.96,.83]]],i:[[[.28,.46],[.1,.89],[.35,.96],[.95,.72]],[[.61,.07],[.6,.13]]],s:[[[.08,.57],[.66,.03],[.64,.33],[.87,.6],[.57,.91],[.1,.96],[.02,.77],[.99,.64]]],t:[[[.63,.03],[.31,.53],[.11,.91],[.4,.97],[.95,.8]],[[.05,.47],[.98,.32]]],m:[[[.02,.9],[.22,.12],[.22,.83],[.5,.12],[.48,.9],[.79,.09],[.78,.89],[.98,.76]]],a:[[[.7,.1],[.43,.03],[.12,.31],[.03,.84],[.27,.97],[.72,.25],[.59,.87],[.82,.94],[.98,.78]]]};function jr(e,t={}){let i=document.createElementNS(_x,e);for(let[r,a]of Object.entries(t))i.setAttribute(r,String(a));return i}function wx(e,t,i){let r=i.x-t.x,a=i.y-t.y,s=Math.max(0,Math.min(1,((e.x-t.x)*r+(e.y-t.y)*a)/(r*r+a*a||1)));return(e.x-t.x-r*s)**2+(e.y-t.y-a*s)**2}function Eu(e,t){let i=1/0;for(let r=1;r<t.length;r++)i=Math.min(i,wx(e,t[r-1],t[r]));return i}function Tx(e,t=2.5){let i=[e[0]];for(let r=1;r<e.length;r++){let a=e[r-1],s=e[r],n=Math.max(1,Math.ceil(Math.hypot(s.x-a.x,s.y-a.y)/t));for(let o=1;o<=n;o++)i.push({x:a.x+(s.x-a.x)*o/n,y:a.y+(s.y-a.y)*o/n})}return i}function Ax(e){let t=`M${e[0].x.toFixed(2)},${e[0].y.toFixed(2)}`;for(let r=1;r<e.length-1;r++){let a=e[r],s=e[r+1];t+=` Q${a.x.toFixed(2)},${a.y.toFixed(2)} ${((a.x+s.x)/2).toFixed(2)},${((a.y+s.y)/2).toFixed(2)}`}let i=e[e.length-1];return t+` L${i.x.toFixed(2)},${i.y.toFixed(2)}`}var Rx=0;function Eo(e,t,i,r,a,s,n,o,l=!1){let u=document.createElement("canvas"),d=u.getContext("2d",{willReadFrequently:!0});d.font=`${r}px ${i}`;let m=d.measureText(t),g=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,v=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;if(g<=0||v<=0)return m.width;u.width=Math.ceil(g*2+16),u.height=Math.ceil(v*2+16),d=u.getContext("2d",{willReadFrequently:!0}),d.font=`${r*2}px ${i}`,d.fillStyle="#fff",d.fillText(t,8+m.actualBoundingBoxLeft*2,8+m.actualBoundingBoxAscent*2);let f=d.getImageData(0,0,u.width,u.height),p={x:a-m.actualBoundingBoxLeft,y:s-m.actualBoundingBoxAscent,w:g,h:v},_;if(l)_=n.map(C=>C.map(([U,S])=>({x:p.x+U*p.w,y:p.y+S*p.h})));else{let C=n.flat(),U=C.map(P=>P[0]),S=C.map(P=>P[1]),E=Math.min(...U),O=Math.max(...U),k=Math.min(...S),J=Math.max(...S);_=n.map(P=>P.map(([R,B])=>({x:p.x+(R-E)/Math.max(1,O-E)*p.w,y:p.y+(J-B)/Math.max(1,J-k)*p.h})))}let x=new Int16Array(u.width*u.height);x.fill(-1);let y=_.map(()=>[]);for(let C=0;C<u.height;C++)for(let U=0;U<u.width;U++){if(f.data[(C*u.width+U)*4+3]<12)continue;let S={x:p.x+(U-8+.5)/2,y:p.y+(C-8+.5)/2},E=0,O=1/0;for(let k=0;k<_.length;k++){let J=Eu(S,_[k]);J<O&&(O=J,E=k)}x[C*u.width+U]=E,y[E].push(S)}let L=jr("defs");e.appendChild(L);let b=`letter${Rx++}`;for(let C=0;C<_.length;C++){if(!y[C].length)continue;let U=[];for(let z of Tx(_[C],2.7)){let G=y[C][0],V=1/0;for(let Z of y[C]){let Y=(Z.x-z.x)**2+(Z.y-z.y)**2;Y<V&&(V=Y,G=Z)}(!U.length||Math.hypot(G.x-U.at(-1).x,G.y-U.at(-1).y)>1)&&U.push(G)}U.length===1&&U.push({x:U[0].x+.3,y:U[0].y+.3});let S=5;for(let z of y[C])S=Math.max(S,2*Math.sqrt(Eu(z,U))+3);let E=`${b}s${C}clip`,O=`${b}s${C}mask`,k="";for(let z=0;z<u.height;z++){let G=-1;for(let V=0;V<=u.width;V++){let Z=V<u.width&&x[z*u.width+V]===C;if(Z&&G<0&&(G=V),!Z&&G>=0){let Y=p.x+(G-8)/2-.025,F=p.y+(z-8)/2-.025;k+=`M${Y.toFixed(2)},${F.toFixed(2)}h${((V-G)/2+.05).toFixed(2)}v.55h${(-(V-G)/2-.05).toFixed(2)}z`,G=-1}}}let J=jr("clipPath",{id:E,clipPathUnits:"userSpaceOnUse"});J.appendChild(jr("path",{d:k})),L.appendChild(J);let P=jr("mask",{id:O,maskUnits:"userSpaceOnUse",x:p.x-20,y:p.y-20,width:p.w+40,height:p.h+40}),R=jr("path",{class:"ink text-mask",d:Ax(U),pathLength:1,"stroke-width":S,"data-character":t,"data-stroke-index":C,"data-character-index":o,"data-stroke-count":_.length});R.style.stroke="#fff",R.style.strokeOpacity="1",P.appendChild(R),L.appendChild(P);let B=jr("text",{x:a,y:s,"font-family":i,"font-size":r,fill:"#cbd5e4","fill-opacity":.91,"clip-path":`url(#${E})`,mask:`url(#${O})`,"aria-hidden":"true"});B.textContent=t,e.appendChild(B)}return m.width}function Cx(e,t){let i=document.createElement("canvas").getContext("2d"),r=112;i.font=`${r}px ChristmasScript`;let a=0,s=0,n=0,o=0,l=0,h=[...t].map((u,d)=>{let m=i.measureText(u);d&&(/[A-Z0-9]/.test(u)||/[0-9]/.test(t[d-1]))&&(a=Math.max(a,n+m.actualBoundingBoxLeft+3));let g=a;return s=Math.min(s,g-m.actualBoundingBoxLeft),n=Math.max(n,g+m.actualBoundingBoxRight),o=Math.max(o,m.actualBoundingBoxAscent),l=Math.max(l,m.actualBoundingBoxDescent),a+=m.width,{char:u,origin:g}}),c=Math.min(1,620/(n-s),89/Math.max(1,o),39/Math.max(1,l));h.forEach(({char:u,origin:d},m)=>{Eo(e,u,"ChristmasScript",r*c,360+(d-s)*c,107,Au[u],m,!0)})}async function Ru(e,t){t=await Ex(t);let{index:i,bundles:r,bank:a}=await bx("圣诞是冬的来信而你是我的惊喜"+t),s=[new FontFace("RecipientHandwriting",`url("${xx}")`)];for(let h of r){let c=Object.keys(h.medians).map(u=>`U+${u.codePointAt(0).toString(16)}`).join(",");s.push(new FontFace("RecipientHandwriting",`url("data:font/woff2;base64,${h.font}")`,{unicodeRange:c}))}let n=new FontFace("ChristmasScript",`url("${new URL("./english.woff2",import.meta.url).href}")`);await Promise.all([...s.map(h=>h.load()),n.load()]),s.forEach(h=>document.fonts.add(h)),document.fonts.add(n);for(let h of["to","name","line1","line2","english"])e.querySelector(`[data-group="${h}"]`).replaceChildren();let o=(h,c,u,d,m,g,v=0)=>{let f=e.querySelector(`[data-group="${h}"]`);[...c].forEach((p,_)=>Eo(f,p,"RecipientHandwriting",m,u+_*g,d+_*v,a[p],_))},l=(h,c,u,d,m)=>{let g=e.querySelector(`[data-group="${h}"]`),v=document.createElement("canvas").getContext("2d");v.font=`${m}px ChristmasScript`,[...c].forEach((f,p)=>{if(f===" ")return;let _=u+v.measureText(c.slice(0,p)).width;Eo(g,f,"ChristmasScript",m,_,d,Au[f],p,!0)})};if(l("to","To:",210,107,82),zs.test(t))Cx(e.querySelector('[data-group="name"]'),t);else{let h=Math.min(94,510/Math.max(2,[...t].length));o("name",t,360,111,h,h*.94)}return o("line1","圣诞是冬的来信",297,215,76,65,2),o("line2","而你是我的惊喜",400,348,76,65,2),l("english","Merry Christmas",390,480,72),{name:t,bankCharacters:[...i.chars].length}}var Px="小妤",qr=new URLSearchParams(location.search).get("name")||Px;async function Cu(e){let t=e.querySelector("svg");await Ru(t,qr),e.setAttribute("aria-label",`To: ${qr}。圣诞是冬的来信，而你是我的惊喜。Merry Christmas。`),document.title=`${qr} · Aurora Christmas`,t.querySelector("title").textContent=`给${qr}的圣诞祝福`,document.querySelector('meta[name="description"]').content=`圣诞是冬的来信，而你是我的惊喜。送给${qr}的极光圣诞树与银色手写祝福。`;let i=e.querySelector("canvas"),r=i.getContext("2d",{alpha:!0}),a=(R,B=0,z=1)=>Math.max(B,Math.min(z,R)),s=122504,n=()=>(s=Math.imul(s,1664525)+1013904223|0,(s>>>0)/4294967296),o=[...t.querySelectorAll("[data-group]")].map(R=>({name:R.dataset.group,strokes:[...R.querySelectorAll("path.ink")].map(B=>({el:B,length:B.getTotalLength(),start:0,duration:0,progress:-1,points:[],stars:[],decorative:R.dataset.group.startsWith("decor")}))})),l=o.filter(R=>!R.name.startsWith("decor")),h=l.flatMap(R=>R.strokes),c=h.reduce((R,B)=>R+B.length,0),u=Math.max(.001,(23-h.length*.065)/c),d=0;for(let R of l){R.name!=="to"&&(d+=R.name==="name"?.14:.6);let B=null;for(let z of R.strokes){let G=z.el.dataset.characterIndex;B!==null&&G!==B&&(d+=.09),B=G,z.start=d,z.duration=.065+z.length*u,d+=z.duration+.014}}let m=d,g=o.filter(R=>R.name.startsWith("decor"));g.forEach((R,B)=>{let z=1.8+B*(m-2.8)/g.length,G=R.strokes.reduce((Z,Y)=>Z+Y.length,0),V=a(G/520,.28,.9);for(let Z of R.strokes)Z.start=z,Z.duration=Math.max(.018,V*Z.length/G),z+=Z.duration});let v=o.flatMap(R=>R.strokes),f=Math.max(...v.map(R=>R.start+R.duration));for(let R of v){let B=Math.max(2,Math.ceil(R.length/2.6));for(let z=0;z<=B;z++){let G=z/B,V=R.el.getPointAtLength(G*R.length);R.points.push({x:V.x,y:V.y}),R.stars.push({x:V.x+(n()-.5)*1.1,y:V.y+(n()-.5)*1.1,at:G,phase:n()*Math.PI*2,rate:.7+n()*1.3,radius:.3+n()*.48,gleam:n()>.92})}}let p=Array.from({length:24},()=>({x:130+n()*875,y:15+n()*525,phase:n()*6.28,rate:.3+n()*.6,radius:.4+n()*.65})),_=document.createElement("canvas");_.width=_.height=48;let x=_.getContext("2d"),y=x.createRadialGradient(24,24,0,24,24,24);y.addColorStop(0,"rgba(233,243,255,0.94)"),y.addColorStop(.12,"rgba(218,233,255,0.65)"),y.addColorStop(.35,"rgba(180,210,248,0.19)"),y.addColorStop(1,"rgba(156,198,255,0)"),x.fillStyle=y,x.fillRect(0,0,48,48);let L=1,b=1,C=NaN,U=!0;function S(){let R=e.getBoundingClientRect();b=Math.min(window.devicePixelRatio||1,2),L=R.width/950,i.width=Math.max(1,Math.round(R.width*b)),i.height=Math.max(1,Math.round(R.height*b)),U=!0}S();let E=new ResizeObserver(S);E.observe(e);function O(R,B){let z=a(B)*(R.points.length-1),G=Math.floor(z),V=z-G,Z=R.points[G],Y=R.points[Math.min(G+1,R.points.length-1)];return{x:Z.x+(Y.x-Z.x)*V,y:Z.y+(Y.y-Z.y)*V}}function k(R,B,z,G){r.globalAlpha=G,r.drawImage(_,R-z,B-z,z*2,z*2)}function J(){for(let R of v)R.el.style.strokeDashoffset="1",R.el.style.visibility="hidden",R.progress=-1;C=NaN,U=!0,e.dataset.state="waiting",r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i.width,i.height)}function P(R){if(R===C&&!U||(R<C&&J(),C=R,U=!1,e.dataset.state=R<0?"waiting":R<f?"writing":"complete",r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i.width,i.height),R<-1.2))return;r.setTransform(L*b,0,0,L*b,-90*L*b,0),r.globalCompositeOperation="lighter",r.fillStyle="#dbe8f8";let B=a((R+1.2)/1.2);for(let z of p){let G=z.x+Math.sin(R*z.rate*.4+z.phase)*8,V=z.y+Math.cos(R*z.rate*.32+z.phase)*7,Z=Math.pow(Math.max(0,Math.sin(R*z.rate+z.phase)),7);r.globalAlpha=(.04+Z*.28)*B,r.beginPath(),r.arc(G,V,z.radius,0,Math.PI*2),r.fill()}if(!(R<0)){for(let z of v){let G=a((R-z.start)/z.duration);if(G!==z.progress&&(z.el.style.strokeDashoffset=String(1-G),z.el.style.visibility=G>0?"visible":"hidden",z.progress=G),G<=0)continue;for(let Y of z.stars){if(Y.at>G)break;let F=Math.max(0,Math.sin(R*Y.rate+Y.phase)),K=Math.pow(F,18);r.globalAlpha=(.07+.38*K)*(z.decorative?.7:1),r.fillRect(Y.x,Y.y,Y.radius,Y.radius),Y.gleam&&K>.45&&(k(Y.x,Y.y,3.6,K*.22),r.globalAlpha=K*.36,r.fillRect(Y.x-1.9,Y.y-.22,3.8,.44),r.fillRect(Y.x-.22,Y.y-2.5,.44,5))}if(G>=1)continue;let V=O(z,G),Z=z.decorative?8:22;for(let Y=0;Y<Z;Y++){let F=(R*2.1+Y*.61803398875)%1,K=(1-F)*Math.min(36,z.length*G),ue=O(z,G-K/Math.max(1,z.length)),xe=(1-F)**2,Ee=Y*2.39996,we=ue.x+Math.sin(Ee+R*2)*10*xe,Le=ue.y+Math.cos(Ee+R*1.7)*9*xe,Me=(.12+F*.48)*(z.decorative?.5:1);k(we,Le,1.8+F*1.1,Me),r.globalAlpha=Me,r.fillRect(we-.55,Le-.55,1.1,1.1)}k(V.x,V.y,z.decorative?5:8,z.decorative?.3:.65),r.globalAlpha=.92,r.beginPath(),r.arc(V.x,V.y,1.15,0,Math.PI*2),r.fill()}r.globalAlpha=1,r.globalCompositeOperation="source-over"}}return J(),{update:P,reset:J,resize:S,recipient:qr,get duration(){return f},get strokeCount(){return v.length},get state(){return e.dataset.state},get strokeSchedule(){return v.filter(R=>R.el.dataset.character).map(R=>({group:R.el.closest("[data-group]").dataset.group,character:R.el.dataset.character,index:Number(R.el.dataset.strokeIndex),characterIndex:Number(R.el.dataset.characterIndex),expectedCount:Number(R.el.dataset.strokeCount),start:R.start,duration:R.duration}))},destroy(){E.disconnect()}}}var Xo=await Cu(document.getElementById("blessing")).catch(e=>{throw document.getElementById("err").textContent=e.message||"文字资源未能加载，请刷新重试。",e}),jo=document.getElementById("err");window.addEventListener("unhandledrejection",e=>{jo.textContent="页面加载遇到了问题，请关闭后重新启动。"+(e.reason?.message||"")});window.addEventListener("error",e=>{jo.textContent+=(e.message||e)+`
`});var Lt=10.6,Gs=4.2,Pu=9,Ca={std:15e4,ultra:3e5},Di=.6,nr=2.85,Ui=3.2;var or=5.85,Ni=8.4,Lx=9.6;function oi(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ni=(e,t,i)=>Math.min(i,Math.max(t,e)),yt=(e,t,i)=>{let r=ni((i-e)/(t-e),0,1);return r*r*(3-2*r)},id=e=>e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,wo=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;function Qs(e){let t=ni((e-.3)/(Lt-.3),0,1);return Gs*(1-t)*.97+.1}function rd(e,t=new w){let i=.4+e*10.2,r=Qs(i)*1.2+.45+.15*(.5+.5*Math.sin(e*Math.PI*14)),a=e*4.5*Math.PI*2+.4;return t.set(Math.cos(a)*r,i,Math.sin(a)*r)}var Vs=new w(0,6,0);function Ho(e,t=new w){let i=id(ni(e,0,1));return rd(i,t),t.lerpVectors(Vs,t.clone(),yt(0,.12,e))}var ad=document.getElementById("c"),jt=new co({canvas:ad,antialias:!1,powerPreference:"high-performance"});jt.capabilities.isWebGL2||(jo.textContent="此页面需要 WebGL2 支持的浏览器。");var qo=Math.min(window.devicePixelRatio||1,2);jt.setPixelRatio(qo);jt.setSize(innerWidth,innerHeight);jt.toneMapping=ws;jt.toneMappingExposure=1;jt.outputColorSpace=dt;jt.setClearColor(132107,1);var Mt=new uo;Mt.fog=new Bc(1320006,.021);var Ke=new It(38,innerWidth/innerHeight,.05,1200),Yo=new w(0,5.6,0);function Lu(e){let t=Math.tan(Ii.degToRad(19));return Math.max(15,12.8/e)/(2*t)}function sd(e,t){return e/t<=.9?Lu(e*.88/(t*.55))/.55:Lu(e*.56/t)}function Zo(e,t){return Math.min(24,sd(e,t))}function nd(e,t){let i=e/t<=.9;Ke.zoom=Zo(e,t)/sd(e,t),Ke.setViewOffset(e,t,e*(i?.08:.2),i?t*.19:0,e,t)}var ko=Zo(innerWidth,innerHeight);nd(innerWidth,innerHeight);{let e=new w(0,-.062,1).normalize();Ke.position.copy(Yo).addScaledVector(e,ko)}Ke.lookAt(Yo);var vt=new gu(Ke,ad);vt.target.copy(Yo);vt.enableDamping=!0;vt.dampingFactor=.05;vt.enablePan=!1;vt.minDistance=7;vt.maxDistance=27;vt.maxPolarAngle=Math.PI*.56;vt.minPolarAngle=Math.PI*.18;vt.rotateSpeed=.55;vt.zoomSpeed=.7;vt.update();var zi=new _u(jt);zi.setPixelRatio(qo);zi.setSize(innerWidth,innerHeight);zi.addPass(new xu(Mt,Ke));var od=new Bs(new Q(innerWidth,innerHeight),.62,.5,.42);zi.addPass(od);var Ix={uniforms:{tDiffuse:{value:null},uFlash:{value:0},uFlashY:{value:.6},uT:{value:0},uVig:{value:.95}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uFlash, uFlashY, uT, uVig; varying vec2 vUv;
    float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float band = exp(-pow((vUv.y - uFlashY)*7.5, 2.0));
      float thin = exp(-pow((vUv.y - uFlashY)*60.0, 2.0));
      c += uFlash * vec3(0.42, 0.66, 1.0) * (0.22 + 0.85*band + 1.6*thin);
      vec2 q = (vUv - 0.5)*vec2(1.0, 1.18);
      c *= clamp(1.0 - dot(q,q)*uVig, 0.0, 1.0);
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`},Zs=new So(Ix);zi.addPass(Zs);zi.addPass(new yu);var Ze={uT:{value:0},uPx:{value:1},uWaveY:{value:-10},uAspect:{value:innerWidth/innerHeight},uPR:{value:qo},uFade:{value:0},uAur:{value:.3}};function ld(){let e=new Q;jt.getDrawingBufferSize(e),Ze.uPx.value=e.y*.5*Ke.zoom/Math.tan(Ii.degToRad(Ke.fov/2))}ld();var hd=`
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float hash13(vec3 p3){ p3 = fract(p3*0.1031); p3 += dot(p3, p3.zyx+31.32); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash12(i), hash12(i+vec2(1.0,0.0)), u.x), mix(hash12(i+vec2(0.0,1.0)), hash12(i+vec2(1.0,1.0)), u.x), u.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for(int i=0;i<4;i++){ v += a*vnoise(p); p = m*p; a *= 0.5; } return v; }
`,cd=e=>`
float auroraR(float phi, float t, float base, float sd){
  vec2 cs = vec2(cos(phi), sin(phi));
  return base + 0.30*sin(2.0*phi + t*0.045 + sd) + 0.16*sin(5.0*phi - t*0.032 + 1.3 + sd) + 0.07*sin(11.0*phi + t*0.08 + sd)
              + (vnoise(cs*2.2 + vec2(t*0.02, sd*3.0)) - 0.5)*0.45;
}
vec2 cs2(float a){ return vec2(cos(a), sin(a)); }
vec3 aurora(vec3 dir, float t){
  vec3 acc = vec3(0.0);
  if(dir.y < 0.0) return acc;
  float phi = atan(dir.x, -dir.z);
  // vertical ray striations, seamless all the way round (noise sampled on circles)
  float r1 = vnoise(cs2(phi + t*0.0090)*36.0  + vec2(0.0, t*0.05));
  float r2 = vnoise(cs2(phi - t*0.0060)*92.0  + vec2(3.1, t*0.09));
  float r3 = vnoise(cs2(phi + t*0.0043)*210.0 + vec2(7.7, 0.0));
  float rays = 0.5*r1 + 0.32*r2 + 0.18*r3;
  float pulse = 0.62 + 0.38*sin(phi*5.0 - t*0.5) * sin(phi*2.0 + t*0.21);
  float gap2 = smoothstep(-0.4, 0.6, sin(phi*2.0 + 0.6 + t*0.01));
  float dither = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float rA = auroraR(phi, t, 1.72, 0.0), rB = auroraR(phi + 1.0, t*0.8, 2.5, 3.0);
  float hz = length(dir.xz)/(dir.y + 0.35);
  for(int i=0;i<${e};i++){
    float k = (float(i) + dither)/float(${e});
    float L = hz*(1.0 + k);
    float s1 = L - rA, s2 = L - rB;
    float line = exp(-s1*s1/0.009) + 0.5*exp(-s2*s2/0.006)*gap2;
    float band = line*(0.42 + 0.8*rays);
    float b = smoothstep(0.55, 0.95, band) + band*0.2;
    vec3 c = mix(vec3(0.10,0.85,0.62), vec3(0.45,0.35,0.95), smoothstep(0.06, 0.8, k));
    c += vec3(0.55, 0.12, 0.35)*exp(-k*40.0)*0.5;           // thin magenta fringe on the lower hem
    acc += c*b*pow(1.0 - k, 1.5);
  }
  acc /= float(${e});
  acc *= pulse;
  float hm = smoothstep(0.0, 0.12, dir.y);
  return acc*hm*3.0*uAur;
}
vec3 skyBase(vec3 d){
  float h = d.y;
  vec3 top = vec3(0.0016, 0.0034, 0.0105);
  vec3 hor = vec3(0.0070, 0.0180, 0.0580);
  vec3 col = mix(hor, top, smoothstep(0.0, 0.6, h));
  col = mix(col, hor*0.55, smoothstep(0.0, -0.25, h));
  col += vec3(0.006, 0.016, 0.045)*exp(-abs(h)*12.0);
  col += vec3(0.010, 0.020, 0.018)*exp(-max(h, 0.0)*7.0)*0.6;   // faint green airglow
  return col;
}`,Qr=`
varying vec3 vCol; varying float vA;
void main(){
  vec2 q = gl_PointCoord*2.0 - 1.0; float d2 = dot(q,q);
  if(d2 > 1.0) discard;
  float g = exp(-d2*6.0); float core = exp(-d2*22.0);
  gl_FragColor = vec4(vCol*(g*0.6 + core*0.85), vA);
}`,Jo=`
#ifdef MIRROR
  wp.y = -wp.y;
  wp.x += sin(wp.y*2.3 + uT*1.3)*0.03;
  a *= 0.55*exp(wp.y*0.10);
#endif`;function Iu(e,t,i,r){return new lt({uniforms:i,vertexShader:e,fragmentShader:t,defines:r?{MIRROR:1}:{},transparent:!0,depthWrite:!1,depthTest:!0,blending:$i})}function $r(e,t,i,r,a,s,n){let o=new Ls(t,Iu(i,r,a,!1));o.frustumCulled=!1,o.renderOrder=s,e.add(o);let l=null;return n&&(l=new Ls(t,Iu(i,r,a,!0)),l.frustumCulled=!1,l.renderOrder=1,e.add(l)),{main:o,mirror:l}}var $s=new Be(new sr(500,64,32),new lt({uniforms:{uT:Ze.uT,uFade:Ze.uFade,uAur:Ze.uAur},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      uniform float uT, uFade, uAur; varying vec3 vDir;
      ${hd}
      ${cd(22)}
      void main(){
        vec3 d = normalize(vDir); float h = d.y;
        vec3 col = skyBase(d);
        float phi = atan(d.x, -d.z), el = asin(clamp(h, -1.0, 1.0));
        float above = smoothstep(0.0, 0.08, h);
        // Milky Way: dusty band along a tilted great circle with dark lanes
        vec3 mwN = normalize(vec3(0.55, 0.32, 0.77));
        float mwd = dot(d, mwN);
        float mw = exp(-mwd*mwd/0.02);
        float dust = fbm(d.xy*5.0 + d.z*3.0);
        float lanes = smoothstep(0.5, 0.72, fbm(d.zx*11.0 + d.y*4.0));
        col += vec3(0.016, 0.018, 0.040)*mw*(0.35 + dust)*(1.0 - 0.7*lanes*mw)*above;
        // stars: fine field + bright stars with a tiny cross, colour temperature, twinkle
        float starA = 0.0; vec3 starC = vec3(0.0);
        {
          vec3 q = d*230.0; vec3 id = floor(q); float r = hash13(id);
          float th = 0.9965 - mw*0.004;
          if(r > th){ vec3 f = fract(q) - 0.5; float s = smoothstep(0.42, 0.0, length(f))*0.8;
            float tw = 0.75 + 0.25*sin(uT*(0.6 + r*6.0) + r*77.0);
            starC += mix(vec3(1.0, 0.85, 0.7), vec3(0.7, 0.82, 1.0), hash13(id + 3.1))*s*tw*0.55; }
        }
        {
          vec3 q = d*120.0; vec3 id = floor(q); float r = hash13(id);
          if(r > 0.9965){ vec3 f = fract(q) - 0.5; float l = length(f);
            float s = smoothstep(0.22, 0.0, l) + 0.35*smoothstep(0.03, 0.0, min(abs(f.x), abs(f.y)))*smoothstep(0.45, 0.0, l);
            float tw = 0.75 + 0.25*sin(uT*(0.5 + r*5.0) + r*53.0);
            starC += mix(vec3(1.0, 0.9, 0.78), vec3(0.75, 0.86, 1.0), hash13(id + 9.7))*s*tw*1.6; }
        }
        col += starC*above*smoothstep(0.01, 0.2, h);
        // shooting star every ~6.5 s once the celebration starts
        {
          float ms = floor(uT/6.5), mt = uT - ms*6.5 - 1.2;
          if(uT > 9.0 && mt > 0.0 && mt < 0.85){
            float a1 = hash12(vec2(ms, 1.7)), a2 = hash12(vec2(ms, 4.3));
            vec2 st = vec2(-0.55 + 1.1*a1, 0.36 + 0.2*a2);
            vec2 v = vec2(a1 < 0.5 ? 0.55 : -0.55, -0.2);
            vec2 head = st + v*mt, tail = head - v*0.3;
            vec2 qq = vec2(phi, el), pa = qq - tail, ba = head - tail;
            float hh = clamp(dot(pa, ba)/dot(ba, ba), 0.0, 1.0);
            float dd = length(pa - ba*hh);
            col += vec3(0.8, 0.9, 1.0)*exp(-dd*dd/0.0000028)*hh*hh*sin(3.14159*mt/0.85)*2.4;
          }
        }
        vec3 aur = aurora(d, uT);
        col += aur;
        // low drifting cloud wisps near the horizon, faintly lit by the aurora
        vec2 cp = d.xz/(h + 0.09);
        float cl = fbm(cp*0.55 + vec2(uT*0.012, uT*0.004));
        float cm = smoothstep(0.52, 0.78, cl)*smoothstep(0.01, 0.06, h)*(1.0 - smoothstep(0.14, 0.3, h));
        vec3 cloudC = vec3(0.008, 0.016, 0.040) + vec3(0.03, 0.12, 0.1)*uAur*0.35;
        col = mix(col, cloudC, cm*0.7);
        gl_FragColor = vec4(col*uFade, 1.0);
      }`,side:xt,depthWrite:!1,depthTest:!1,fog:!1}));$s.renderOrder=-10;$s.frustumCulled=!1;Mt.add($s);function Ux(){let e=oi(7741),t=[],i=[];for(let r=0;r<16;r++)i.push([(-1+2*(r+e()*.8)/16)*60,-30-e()*30]);for(let r=0;r<6;r++){let a=r%2?1:-1;i.push([a*(20+e()*18),-20-e()*10])}for(let r=0;r<70;r++){let a=(62+(r+e()*.85)/70*236)*Math.PI/180,s=31+e()*32;i.push([Math.sin(a)*s,-Math.cos(a)*s])}for(let[r,a]of i){let s=5+e()*7+(Math.hypot(r,a)>45?3:0),n=4+Math.floor(e()*3),o=new Sa(.12*s/10,.18*s/10,s*.25,6).translate(r,s*.125,a);t.push(o);for(let l=0;l<n;l++){let h=l/n,c=s*.3*(1-h*.78),u=s*.36*(1-h*.25),d=s*.12+h*s*.62;t.push(new go(c,u,8,1).translate(r,d+u/2,a))}}return t.forEach(r=>{r.deleteAttribute("uv")}),Mu(t)}var ud=Ux(),Nx=new Be(ud,new ar({color:396316,fog:!0}));Mt.add(Nx);var dd=new Be(ud,new ar({color:330264,fog:!0,side:Tt}));dd.scale.y=-1;Mt.add(dd);var pd={uT:Ze.uT,uFade:Ze.uFade,uAur:Ze.uAur,uGlow:{value:0}},md=new Be(new ba(800,800,1,1).rotateX(-Math.PI/2),new lt({uniforms:pd,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`
      uniform float uT, uFade, uGlow, uAur; varying vec3 vW;
      ${hd}
      ${cd(12)}
      float waves(vec2 p, float t){
        float h = 0.0;
        h += sin(dot(p, vec2(0.8, 0.6))*1.3 + t*0.9)*0.5;
        h += sin(dot(p, vec2(-0.5, 0.85))*2.1 + t*1.3)*0.25;
        h += sin(dot(p, vec2(0.95, -0.3))*3.7 - t*1.7)*0.12;
        h += sin(dot(p, vec2(-0.2, -1.0))*6.3 + t*2.2)*0.06;
        h += (fbm(p*0.9 + vec2(t*0.08, -t*0.05)) - 0.5)*0.55;
        float r = length(p);
        h += sin(r*2.4 - t*1.4)*0.22*exp(-r*0.06)*smoothstep(1.5, 4.5, r);   // rings spreading from the tree
        return h;
      }
      void main(){
        vec2 uv = vW.xz; float t = uT;
        float dist = length(vW - cameraPosition);
        float e = 0.08 + dist*0.01;
        float h0 = waves(uv, t), hx = waves(uv + vec2(e, 0.0), t), hz = waves(uv + vec2(0.0, e), t);
        float amp = 0.07*mix(1.0, 0.12, smoothstep(10.0, 45.0, dist));
        vec3 N = normalize(vec3(-(hx - h0)/e*amp, 1.0, -(hz - h0)/e*amp));
        vec3 V = normalize(vW - cameraPosition);
        vec3 Rf = reflect(V, N); Rf.y = max(Rf.y, 0.002);
        vec3 skyR = skyBase(Rf) + aurora(Rf, t)*2.2;
        float fres = 0.02 + 0.98*pow(1.0 - max(dot(-V, N), 0.0), 5.0);
        float d = length(uv);
        vec3 deep = vec3(0.0015, 0.0055, 0.011) + vec3(0.0, 0.03, 0.026)*(0.3 + uAur)*smoothstep(40.0, 5.0, dist)*(0.5 + 0.5*h0);
        vec3 col = mix(deep, skyR, clamp(fres*1.2 + 0.16, 0.0, 1.0));
        // light column + glints: the lit tree mirrored in the ripples
        vec3 L = normalize(vec3(0.0, 5.5, 0.0) - vW);
        float g = max(dot(Rf, L), 0.0);
        col += (vec3(0.55, 0.72, 1.0)*pow(g, 60.0)*0.5 + vec3(1.0, 0.78, 0.45)*pow(g, 900.0)*3.0)*uGlow;
        col += vec3(0.25, 0.42, 0.85)*exp(-d*d*0.04)*0.04*uGlow;
        // star / aurora sparkle glints riding on wave crests
        float crest = smoothstep(0.55, 0.9, h0*0.5 + 0.5);
        col += aurora(vec3(Rf.x, Rf.y + 0.05, Rf.z), t)*crest*0.6*smoothstep(45.0, 12.0, dist);
        // soft aurora caustic lines in the foreground
        float near = smoothstep(30.0, 7.0, dist);
        vec2 cw = uv*0.55 + vec2(fbm(uv*0.3 + t*0.05), fbm(uv*0.3 - t*0.04 + 7.3))*2.4;
        float ca = abs(sin(cw.x*2.0 + t*0.55)*sin(cw.y*2.3 - t*0.45));
        col += vec3(0.06, 0.62, 0.50)*pow(1.0 - ca, 5.0)*0.04*near*(0.4 + uAur);
        col = mix(col, vec3(0.0070, 0.0180, 0.0580)*0.8, 1.0 - exp(-dist*0.009));
        float alpha = mix(0.55, 0.95, smoothstep(8.0, 55.0, d));
        gl_FragColor = vec4(col*uFade, alpha);
      }`,transparent:!0,depthWrite:!1,fog:!1}));md.renderOrder=2;Mt.add(md);var Bt=new Qt;Mt.add(Bt);function fd(e){let t=oi(1225),i=()=>{let f=0;for(;f===0;)f=t();let p=t();return Math.sqrt(-2*Math.log(f))*Math.cos(2*Math.PI*p)},r=[],a=0;for(let f=0;f<Pu;f++){let p=f/(Pu-1),_=.7+p*(Lt-2),x=Gs*Math.pow(1-p*.92,1.08),y=7+f*2;for(let L=0;L<y;L++){let b=L/y*Math.PI*2+(t()-.5)*.55+f*.61,C=_+(t()-.5)*.42*(1-p*.4),U=x*(.8+t()*.32),S=.2+t()*.1,E=(t()-.5)*.35,O=[];for(let k=0;k<=12;k++){let J=k/12,P=b+E*J*J,R=J*U,B=-.28*J*J*U;O.push([Math.cos(P)*R,C+S*J*U+B,Math.sin(P)*R,P])}a+=U,r.push({spine:O,rch:U,cum:a})}}let s=f=>{let p=0,_=r.length-1;for(;p<_;){let x=p+_>>1;r[x].cum<f?p=x+1:_=x}return r[p]},n=new Float32Array(e*3),o=new Float32Array(e*3),l=new Float32Array(e*3),h=new Float32Array(e*3),c=new Float32Array(e*4),u=[.24,.13,.055],d=[1,.7,.3],m=[1,.94,.72];for(let f=0;f<e;f++){let p,_,x,y,L=t();if(L<.035){_=t()*Lt*.93;let P=.16*Math.sqrt(t())+.002,R=t()*6.2832;p=Math.cos(R)*P,x=Math.sin(R)*P,y=0}else if(L<.06){let P=t();_=Lt-.95+P*.95;let R=(1-P)*.32*Math.sqrt(t())+.002,B=t()*6.2832;p=Math.cos(B)*R,x=Math.sin(B)*R,y=.6+.4*P}else if(L<.085){let P=t()*6.2832,R=Gs*(.55+.5*Math.sqrt(t()));p=Math.cos(P)*R,x=Math.sin(P)*R,_=.06+Math.pow(t(),2)*.45,y=.75+t()*.25}else{let P=s(t()*a),R=Math.sqrt(t()),B=R*12,z=Math.min(11,Math.floor(B)),G=B-z,V=P.spine[z],Z=P.spine[z+1],Y=V[0]+(Z[0]-V[0])*G,F=V[1]+(Z[1]-V[1])*G,K=V[2]+(Z[2]-V[2])*G,ue=V[3]+(Z[3]-V[3])*G,xe=Math.cos(ue),Ee=Math.sin(ue),we=(.1+.36*Math.sin(Math.PI*Math.min(1,R*.95+.05)))*(.45+.55*P.rch/Gs);if(t()<.62){let Le=t()<.5?-1:1,Me=we*1.5*Math.pow(t(),.75);p=Y-Ee*Le*Me+xe*Me*.55+i()*.02,x=K+xe*Le*Me+Ee*Me*.55+i()*.02,_=F-Me*.32+i()*.03}else p=Y+i()*we*.35,_=F+i()*we*.22,x=K+i()*we*.35;y=R}n[f*3]=p,n[f*3+1]=Math.max(.05,_),n[f*3+2]=x;let b;if(y<.6){let P=y/.6;b=[u[0]+(d[0]-u[0])*P,u[1]+(d[1]-u[1])*P,u[2]+(d[2]-u[2])*P]}else{let P=(y-.6)/.4;b=[d[0]+(m[0]-d[0])*P,d[1]+(m[1]-d[1])*P,d[2]+(m[2]-d[2])*P]}let C=(.32+.68*Math.pow(y,1.2))*(.85+t()*.3),U=.6+t()*.8;y>.8&&t()<.03&&(C*=1.6,U*=2.2),h[f*3]=b[0]*C,h[f*3+1]=b[1]*C,h[f*3+2]=b[2]*C;let S=t(),E,O,k,J;if(S<.18){E=2;let P=t()*6.2832,R=7.6+i()*.35+Math.pow(t(),2)*1.2;O=Math.cos(P)*R,k=9.8+i()*.14,J=Math.sin(P)*R}else if(S<.25){E=1;let P=t()*6.2832,R=.15+.6*Math.sqrt(t());O=Math.cos(P)*R,k=1.4+t()*9.4,J=Math.sin(P)*R}else{E=0;let P=t()<.5?0:Math.PI,R=.35+Math.pow(t(),.85)*9.6,B=P+Math.log(R/.35)/.33+i()*.28*(.5+R/9);t()<.18&&(B=t()*6.2832),O=Math.cos(B)*R,J=Math.sin(B)*R,k=.9+i()*.1*(1.2-R/10)}o[f*3]=O,o[f*3+1]=k,o[f*3+2]=J;{let P=5.6*Math.pow(t(),.9)+.01,R=t()*6.2832+P*.6;l[f*3]=Math.cos(R)*P,l[f*3+1]=1.6+i()*.22*(1.15-P/5.6),l[f*3+2]=Math.sin(R)*P*.55}c[f*4]=U,c[f*4+1]=t()*6.2832,c[f*4+2]=.8+t()*2.6,c[f*4+3]=E}let g=new et,v=new Je(n,3);return g.setAttribute("position",v),g.setAttribute("aHomePos",v),g.setAttribute("aBurstPos",new Je(o,3)),g.setAttribute("aCloudPos",new Je(l,3)),g.setAttribute("aColor",new Je(h,3)),g.setAttribute("aRnd",new Je(c,4)),g}var Dx=`
uniform float uT, uPx, uWaveY, uGain, uSize;
attribute vec3 aHomePos, aBurstPos, aCloudPos, aColor;
attribute vec4 aRnd;
varying vec3 vCol; varying float vA;
const float H = 10.6;
vec3 rotY(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c*p.x - s*p.z, p.y, s*p.x + c*p.z); }
float eio(float x){ return x < 0.5 ? 4.0*x*x*x : 1.0 - pow(-2.0*x + 2.0, 3.0)*0.5; }
float eo4(float x){ return 1.0 - pow(1.0 - x, 4.0); }
void main(){
  float T = uT;
  float grp = aRnd.w;
  vec3 home = aHomePos;
  vec3 apex = vec3(0.0, H, 0.0);
  float tb = max(T - 3.2, 0.0);
  float rb = length(aBurstPos.xz);
  float spinB = grp < 0.5 ? tb*(1.9/(0.7 + rb*0.22)) : (grp > 1.5 ? tb*0.35 : tb*0.8);
  vec3 burstR = rotY(aBurstPos, spinB);
  vec3 cloudR = rotY(aCloudPos, tb*1.6/(0.6 + length(aCloudPos.xz)*0.3));
  vec3 p = home; float a = 1.0; float br = 1.0;
  float hN = clamp(home.y/H, 0.0, 1.0);

  if(T < 3.2){
    p = apex; a = 0.0;
  } else if(T < 4.3){                                    // bloom: a staggered, swirling unfurl from the star
    float delay = (grp < 0.5 ? clamp(rb/9.6, 0.0, 1.0)*0.18 : (grp > 1.5 ? 0.03 : 0.07)) + fract(aRnd.y*7.13)*0.06;
    float k = clamp((T - 3.2 - delay)/0.8, 0.0, 1.0);
    float e = (1.0 - exp2(-9.0*k))/(1.0 - exp2(-9.0));  // ease-out expo: fast release, long soft settle
    vec3 dv = burstR - apex;
    vec3 src = apex + normalize(dv + vec3(1e-4))*0.12;
    vec3 q = mix(src, burstR, e) - apex;
    p = apex + rotY(q, (1.0 - e)*(grp < 0.5 ? 1.5 : 0.6));
    a = smoothstep(0.0, 0.12, k);
    br = mix(1.8, 0.75, smoothstep(0.0, 1.0, k));
    if(grp > 1.5){                                       // halo ring keeps drifting up and out, then melts away
      float kR = clamp((T - 3.85)/0.8, 0.0, 1.0);
      p.xz *= 1.0 + kR*0.35; p.y += kR*1.2; a *= 1.0 - smoothstep(0.0, 0.85, kR);
    }
  } else if(T < 4.95){                                   // galaxy gathers into a nebula
    float k = clamp((T - 4.3)/0.65, 0.0, 1.0); float e = eio(k);
    if(grp > 1.5){ p = burstR*vec3(1.35, 1.0, 1.35) + vec3(0.0, 1.2, 0.0); a = 0.0; }
    else { p = mix(burstR, cloudR, e); br = mix(0.75, 0.3, e); }
  } else {                                               // spiral rise into the 9-tier skeleton
    float k = clamp((T - 4.95 - hN*0.42)/0.63, 0.0, 1.0);
    float e = eio(k);
    vec3 s = cloudR;
    float ths = atan(s.z, s.x + 1e-5), thh = atan(home.z, home.x + 1e-5);
    float d = mod(thh - ths + 3.14159265, 6.28318531) - 3.14159265;
    float th = ths + (d + 6.28318531)*e;
    float r = mix(length(s.xz), length(home.xz), e) + sin(e*3.14159265)*0.6*(1.0 - hN*0.5);
    float y = mix(s.y, home.y, e);
    p = vec3(cos(th)*r, y, sin(th)*r);
    if(k >= 1.0) p = home;
    if(grp > 1.5) a = smoothstep(0.0, 0.7, k);
    br = mix(0.3, 0.5, e);
    // bottom-up lighting wave
    float lit = clamp((uWaveY - home.y)/0.9, 0.0, 1.0);
    float front = exp(-pow((home.y - uWaveY)/0.45, 2.0));
    br = mix(br, 1.0, lit) + front*0.9;
    if(T > 5.9){ float sw = hN; p.x += sin(T*0.9 + home.y*0.8 + aRnd.y)*0.012*sw; p.z += cos(T*0.7 + home.y*0.6)*0.012*sw; }
  }

  float tw = 0.78 + 0.22*sin(T*aRnd.z + aRnd.y);
  float lit2 = clamp((uWaveY - home.y)/0.9, 0.0, 1.0);
  float spark = pow(max(0.0, sin(T*aRnd.z*0.31 + aRnd.y*7.0)), 30.0)*step(0.9, length(aColor))*lit2;

  vec4 wp = modelMatrix*vec4(p, 1.0);
  ${Jo}
  vec4 mv = viewMatrix*wp;
  gl_Position = projectionMatrix*mv;
  float boost = grp > 0.5 ? 1.0 + 1.3*(1.0 - smoothstep(4.4, 5.5, T))*step(3.2, T) : 1.0;
  float ps = uSize*aRnd.x*boost*uPx/max(-mv.z, 0.1);
  float fa = 1.0;
  if(ps < 1.8){ fa = ps*ps/3.24; ps = 1.8; }
  gl_PointSize = min(ps, 64.0);
  float burstK = step(3.2, T)*(1.0 - smoothstep(4.4, 5.5, T));
  vCol = aColor*(br*tw + spark*2.2)*uGain*(1.0 + burstK*(grp > 1.5 ? 0.9 : (grp > 0.5 ? 0.1 : 1.1)));
  vA = a*fa;
}`,gd={uT:Ze.uT,uPx:Ze.uPx,uWaveY:Ze.uWaveY,uGain:{value:.55},uSize:{value:.04}},Oi="std",Go=fd(Ca[Oi]),Uu=$r(Bt,Go,Dx,Qr,gd,5,!0);function vd(e){gd.uGain.value=.2*Math.pow(Ca.std/e,.8)}vd(Ca[Oi]);{let e=oi(2024),t=7,i=220,r=t*i,a=new Float32Array(r*3),s=new Float32Array(r*4);for(let l=0;l<t;l++){let h=l/t*Math.PI*2,c=2.7+l%3*.25;for(let u=0;u<i;u++){let d=u/(i-1),m=l*i+u,g=.55+d*9.45-.18*Math.pow(Math.sin(d*Math.PI*9),2),v=Qs(g)*.99+.06,f=h+d*c*Math.PI*2;a[m*3]=Math.cos(f)*v,a[m*3+1]=g,a[m*3+2]=Math.sin(f)*v,s[m*4]=e()*6.2832,s[m*4+1]=1.2+e()*2.8,s[m*4+2]=l,s[m*4+3]=.75+e()*.5}}let n=new et;n.setAttribute("position",new Je(a,3)),n.setAttribute("aInfo",new Je(s,4));let o=`
    uniform float uT, uPx, uWaveY; attribute vec4 aInfo;
    varying vec3 vCol; varying float vA;
    void main(){
      vec3 p = position;
      float lit = clamp((uWaveY - p.y)/0.5, 0.0, 1.0);
      float breath = 0.6 + 0.4*sin(uT*aInfo.y + aInfo.x);
      float front = exp(-pow((p.y - uWaveY)/0.4, 2.0));
      float a = lit;
      vec4 wp = modelMatrix*vec4(p, 1.0);
      ${Jo}
      vec4 mv = viewMatrix*wp;
      gl_Position = projectionMatrix*mv;
      gl_PointSize = clamp(0.085*aInfo.w*(0.85 + 0.3*breath)*uPx/max(-mv.z, 0.1), 1.3, 40.0);
      vCol = vec3(1.0, 0.74, 0.38)*(1.5*breath + 0.35)*(1.0 + 2.0*front);
      vA = a;
    }`;$r(Bt,n,o,Qr,{uT:Ze.uT,uPx:Ze.uPx,uWaveY:Ze.uWaveY},6,!0)}var Ws={uT:Ze.uT,uPx:Ze.uPx,uRev1:{value:0},uA1:{value:0},uRev2:{value:-1}};{let t=new Float32Array(42e3),i=new Float32Array(14e3),r=new w;for(let n=0;n<14e3;n++){let o=n/13999;rd(o,r),t[n*3]=r.x,t[n*3+1]=r.y,t[n*3+2]=r.z,i[n]=o}let a=new et;a.setAttribute("position",new Je(t,3)),a.setAttribute("aU",new Je(i,1));let s=`
    uniform float uT, uPx, uRev1, uA1, uRev2; attribute float aU;
    varying vec3 vCol; varying float vA;
    void main(){
      float v1 = step(aU, uRev1)*uA1;
      float head1 = exp(-max(uRev1 - aU, 0.0)*60.0)*v1;
      float v2 = smoothstep(aU - 0.004, aU, uRev2);
      float head2 = exp(-abs(uRev2 - aU)*50.0)*v2;
      float a = max(v1, v2);
      vec4 wp = modelMatrix*vec4(position, 1.0);
      ${Jo}
      vec4 mv = viewMatrix*wp;
      gl_Position = projectionMatrix*mv;
      gl_PointSize = clamp(0.032*uPx/max(-mv.z, 0.1)*(1.0 + head1*2.0 + head2), 1.3, 40.0);
      vCol = vec3(0.86, 0.93, 1.0)*(0.36 + head1*3.0 + head2*2.4)*(0.85 + 0.15*sin(uT*3.0 + aU*80.0));
      vA = a;
    }`;$r(Bt,a,s,Qr,Ws,6,!0)}{let e=oi(31),t=16e3,i=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*4),s=new w,n=()=>(e()+e()+e()-1.5)*.8;for(let h=0;h<t;h++){let c=e()<.65,u=c?(Math.floor(e()*70)+.5)/70:e();Ho(u,s);let d=c?.22:.08;i[h*3]=s.x+n()*d,i[h*3+1]=s.y+n()*d,i[h*3+2]=s.z+n()*d,r[h*3]=n()*(c?.18:.35),r[h*3+1]=n()*.12-.12,r[h*3+2]=n()*(c?.18:.35),a[h*4]=Di+u*(nr-Di),a[h*4+1]=.5+e()*.9,a[h*4+2]=e()<.22?1:0,a[h*4+3]=e()}let o=new et;o.setAttribute("position",new Je(i,3)),o.setAttribute("aVel",new Je(r,3)),o.setAttribute("aInfo",new Je(a,4)),$r(Bt,o,`
    uniform float uT, uPx; attribute vec3 aVel; attribute vec4 aInfo;
    varying vec3 vCol; varying float vA;
    void main(){
      float age = uT - aInfo.x;
      vec3 p = position; float a = 0.0;
      if(age > 0.0){
        p = position + aVel*(1.0 - exp(-age*0.8))*1.2 + vec3(0.0, -0.10*age - 0.02*age*age, 0.0);
        a = smoothstep(0.0, 0.03, age)*exp(-age*0.45)*(1.0 - smoothstep(3.6, 6.6, uT));
      }
      vec4 wp = modelMatrix*vec4(p, 1.0);
      vec4 mv = viewMatrix*wp;
      gl_Position = projectionMatrix*mv;
      gl_PointSize = clamp(0.05*aInfo.y*uPx/max(-mv.z, 0.1), 1.5, 30.0);
      vCol = mix(vec3(0.8, 0.9, 1.0), vec3(1.0, 0.82, 0.55), aInfo.z)*(0.7 + 1.8*exp(-max(age, 0.0)*4.0))*(0.75 + 0.25*sin(uT*9.0 + aInfo.w*40.0));
      vA = a;
    }`,Qr,{uT:Ze.uT,uPx:Ze.uPx},6,!1)}var Ox={uT:Ze.uT,uWaveY:Ze.uWaveY},Ko=[];{let e=[["#e0b54a","#4a3208","#fff8d8"],["#c9d2df","#3a4254","#ffffff"],["#5fb4d6","#0b2a3d","#e0f6ff"],["#2a7f9e","#06202c","#a8e6ff"],["#d8b98a","#3b2a14","#fff3e0"]].map(f=>f.map(p=>new Re(p))),t=[0,1,1,1,0],i=oi(2512),r=54,a=new sr(1,48,32),s=new Float32Array(r*3),n=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r*4),h=[],c=new He,u=new At,d=new w,m=new w;for(let f=0;f<r;f++){let p=.9+Math.pow(i(),.85)*8.4,_=Ii.lerp(.21,.1,p/Lt)*(.75+i()*.5),x=f*2.39996+i()*.4,y=Qs(p)*.86;m.set(Math.cos(x)*y,p-.05,Math.sin(x)*y),d.setScalar(_),c.compose(m,u,d),h.push(c.clone()),Ko.push({pos:m.clone(),size:_,y:p});let L=Math.floor(i()*e.length),b=e[L];b[0].toArray(s,f*3),b[1].toArray(n,f*3),b[2].toArray(o,f*3),l[f*4]=p,l[f*4+1]=i(),l[f*4+2]=t[L],l[f*4+3]=i()}a.setAttribute("aBase",new er(s,3)),a.setAttribute("aDark",new er(n,3)),a.setAttribute("aHi",new er(o,3)),a.setAttribute("aInf",new er(l,4));let g=`
    uniform float uT, uWaveY;
    attribute vec3 aBase, aDark, aHi; attribute vec4 aInf;
    varying vec3 vN, vV, vB, vD, vH, vWP, vON; varying float vY, vG, vPh, vSat;
    void main(){
      float rev = clamp((uWaveY - aInf.x)/0.6, 0.0, 1.0);
      float pop = rev < 1.0 ? rev*(1.0 + 0.35*sin(rev*3.14159)) : 1.0;
      vec3 pos = position*pop;
      vec4 wp = modelMatrix*instanceMatrix*vec4(pos, 1.0);
      vec3 n = mat3(modelMatrix)*mat3(instanceMatrix)*normal;
      #ifdef MIRROR
        wp.y = -wp.y; n.y = -n.y;
      #endif
      vN = normalize(n); vV = normalize(cameraPosition - wp.xyz); vWP = wp.xyz; vON = normal;
      vB = aBase; vD = aDark; vH = aHi; vY = wp.y; vG = aInf.z; vPh = aInf.y; vSat = aInf.w;
      gl_Position = projectionMatrix*viewMatrix*wp;
    }`,v=`
    uniform float uT;
    varying vec3 vN, vV, vB, vD, vH, vWP, vON; varying float vY, vG, vPh, vSat;
    float h31(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719)))*43758.5453); }
    vec3 envNight(vec3 r, vec3 wp){
      float h = r.y;
      vec3 col = mix(vec3(0.014, 0.030, 0.080), vec3(0.004, 0.008, 0.020), smoothstep(0.0, 0.75, h));
      col = mix(col, vec3(0.006, 0.012, 0.030), smoothstep(0.0, -0.5, h));
      col += vec3(0.10, 0.85, 0.62)*exp(-pow((h - 0.42)/0.07, 2.0))*0.5;
      col += vec3(0.45, 0.35, 0.95)*exp(-pow((h - 0.58)/0.09, 2.0))*0.2;
      col += vec3(0.30, 0.50, 0.95)*exp(-abs(h)*9.0)*0.12;
      vec3 toTree = normalize(vec3(-wp.x, 0.12, -wp.z) + 1e-4);
      float tt = max(dot(r, toTree), 0.0);
      col += vec3(0.55, 0.72, 1.0)*pow(tt, 3.0)*0.65 + vec3(1.0, 0.74, 0.38)*pow(tt, 9.0)*0.45;
      vec3 q = r*22.0; vec3 id = floor(q); float hh = h31(id);
      float sp = smoothstep(0.42, 0.0, length(fract(q) - 0.5))*step(0.9, hh);
      col += mix(vec3(1.0, 0.74, 0.38), vec3(0.85, 0.93, 1.0), step(0.965, hh))*sp*(2.2 + 1.5*sin(uT*3.0 + hh*60.0));
      return col;
    }
    void main(){
      vec3 N = normalize(vN), V = normalize(vV);
      float NdV = max(dot(N, V), 0.0);
      vec3 L1 = normalize(vec3(0.4, 0.8, 0.6)), L2 = normalize(vec3(-0.6, 0.3, 0.7));
      vec3 Rr = reflect(-V, N);
      vec3 refl = envNight(Rr, vWP);
      float k1 = max(dot(Rr, L1), 0.0), k2 = max(dot(Rr, L2), 0.0);
      float spec = pow(k1, 380.0)*6.0 + pow(k1, 40.0)*0.3 + pow(k2, 600.0)*4.0;
      vec3 col; float alpha = 1.0;
      if(vG > 0.5){
        // ---- crystal: Fresnel-weighted reflection over a dispersive refraction
        float F = 0.04 + 0.96*pow(1.0 - NdV, 5.0);
        vec3 refrR = envNight(refract(-V, N, 1.0/1.50), vWP);
        vec3 refrG = envNight(refract(-V, N, 1.0/1.53), vWP);
        vec3 refrB = envNight(refract(-V, N, 1.0/1.57), vWP);
        vec3 refr = vec3(refrR.r, refrG.g, refrB.b);
        vec3 tint = mix(vec3(1.0), vB*1.5, 0.6);
        vec3 irid = 0.5 + 0.5*cos(6.28318*(vec3(0.0, 0.33, 0.67) + (1.0 - NdV)*1.8 + vPh*6.0));
        float caus = pow(max(dot(N, -L1)*0.5 + 0.5, 0.0), 12.0);                 // ball-lens focus
        vec3 gq = vON*9.0 + vPh*13.0; float g = h31(floor(gq));
        float glit = step(0.84, g)*smoothstep(0.5, 0.08, length(fract(gq) - 0.5))*(0.45 + 0.55*sin(uT*4.0 + g*80.0));
        float core = pow(NdV, 6.0);                                               // faint inner glow
        col = refr*tint*1.5*(1.0 - F) + refl*F*1.7 + irid*F*0.5
            + vH*spec + vH*caus*0.8 + vH*glit*1.8 + vB*core*0.12
            + vec3(0.75, 0.88, 1.0)*pow(1.0 - NdV, 2.5)*0.28;
        alpha = clamp(0.32 + F*0.9 + spec*0.5 + glit*0.5 + caus*0.35, 0.0, 1.0);
      } else {
        // ---- polished metal, half of them with a frosted glitter equator band
        vec3 F = vB + (1.0 - vB)*pow(1.0 - NdV, 5.0);
        vec3 fill = mix(vD, vB, 0.5 + 0.5*dot(N, L1))*0.16 + vB*0.05;
        col = refl*F*2.6 + fill + vH*spec*1.2;
        float bandOn = step(0.5, vSat);
        float band = bandOn*smoothstep(0.2, 0.14, abs(vON.y));
        float flake = step(0.82, h31(floor(vON*46.0)))*(0.5 + 0.5*sin(uT*5.0 + vPh*40.0 + vON.x*30.0));
        col = mix(col, vB*0.35 + vH*0.12, band*0.85) + vH*band*flake*1.6;
        float rib = bandOn*(1.0 - band)*smoothstep(0.035, 0.0, abs(fract(atan(vON.z, vON.x)*1.2732) - 0.5) - 0.46);
        col += vH*rib*0.15;
      }
      #ifdef MIRROR
        col *= 0.32*exp(vY*0.12);
      #endif
      gl_FragColor = vec4(col, alpha);
    }`;for(let f of[!1,!0]){let p=new lt({uniforms:Ox,vertexShader:g,fragmentShader:v,defines:f?{MIRROR:1}:{},side:f?Tt:ei,transparent:!0,depthWrite:!0}),_=new po(a,p,r);h.forEach((x,y)=>_.setMatrixAt(y,x)),_.instanceMatrix.needsUpdate=!0,_.frustumCulled=!1,_.renderOrder=f?1:4,Bt.add(_)}}{let e=new Ss(jt);Mt.environment=e.fromScene(new bu(jt),.04).texture}var _d=new pu(10273023,726320,0);Mt.add(_d);var Qo=new fu(14083327,0);Qo.position.set(4,9,12);Mt.add(Qo);var $o=new Os(16756837,0,16,2);$o.position.set(0,2.4,0);Mt.add($o);var el=new Os(8368895,0,30,2);el.position.set(-3,6.5,-6);Mt.add(el);function Aa(e){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d");e(i);let r=new zc(t);return r.colorSpace=dt,r.anisotropy=8,r.wrapS=r.wrapT=pa,r}function Bx(e,t,i,r){e.beginPath();for(let a=0;a<10;a++){let s=-Math.PI/2+a*Math.PI/5,n=a%2?r*.45:r;e.lineTo(t+Math.cos(s)*n,i+Math.sin(s)*n)}e.closePath(),e.fill()}var Fx=[Aa(e=>{e.fillStyle="#8c1420",e.fillRect(0,0,256,256),e.strokeStyle="#e8c56b",e.lineWidth=9;for(let t=-256;t<512;t+=46)e.beginPath(),e.moveTo(t,0),e.lineTo(t+256,256),e.stroke();e.strokeStyle="rgba(255,240,200,.35)",e.lineWidth=2;for(let t=-240;t<512;t+=46)e.beginPath(),e.moveTo(t,0),e.lineTo(t+256,256),e.stroke()}),Aa(e=>{e.fillStyle="#245f8f",e.fillRect(0,0,256,256),e.fillStyle="#eaf4ff";for(let t=0;t<8;t++)for(let i=0;i<8;i++)e.beginPath(),e.arc(i*32+t%2*16+8,t*32+16,5,0,7),e.fill()}),Aa(e=>{e.fillStyle="#c3cbd8",e.fillRect(0,0,256,256),e.fillStyle="#6f8db5";for(let t=0;t<5;t++)for(let i=0;i<5;i++)Bx(e,i*52+t%2*26+14,t*52+26,11)}),Aa(e=>{e.fillStyle="#0f5544",e.fillRect(0,0,256,256),e.fillStyle="#e3c066";for(let t=0;t<6;t++)for(let i=0;i<6;i++)e.beginPath(),e.arc(i*43+t%2*21+10,t*43+21,4,0,7),e.fill()}),Aa(e=>{e.fillStyle="#d4b98c",e.fillRect(0,0,256,256),e.fillStyle="rgba(120,70,30,.28)";for(let t=0;t<256;t+=64)e.fillRect(t,0,18,256),e.fillRect(0,t,256,18);e.fillStyle="rgba(255,255,255,.35)";for(let t=26;t<256;t+=64)e.fillRect(t,0,4,256),e.fillRect(0,t,256,4)})],Nu=Fx.map(e=>new Xt({map:e,roughness:.42,clearcoat:.8,clearcoatRoughness:.22,envMapIntensity:.35})),Hs=e=>new Xt({color:e,metalness:.3,roughness:.28,sheen:1,sheenColor:new Re(16777215),sheenRoughness:.3,clearcoat:.6,envMapIntensity:.6}),zx=[Hs(15122780),Hs(16054011),Hs(11542062),Hs(13227754)],Du={},Fi=(e,t)=>Du[e]||(Du[e]=t());function To(e,t,i,r,a){let s=new Qt,n=Math.min(e,i),o=new Be(new Wt(e,t*.86,i),Nu[r]);o.position.y=t*.43,s.add(o);let l=new Be(new Wt(e*1.05,t*.16,i*1.05),Nu[r]);l.position.y=t*.92,s.add(l);let h=zx[a],c=new Be(new Wt(e*.15,t*1.006,i*1.07),h);c.position.y=t*.5+.002,s.add(c);let u=new Be(new Wt(e*1.07,t*1.006,i*.15),h);u.position.y=t*.5+.002,s.add(u);let d=Fi("loop",()=>new Ns(1,.26,12,32));for(let g of[-1,1]){let v=new Be(d,h);v.scale.set(n*.17,n*.12,n*.07),v.position.set(g*n*.16,t+n*.1,0),v.rotation.set(0,g*.35,g*.55),s.add(v);let f=new Be(Fi("tail",()=>new Wt(1,1,1)),h);f.scale.set(n*.06,n*.012,n*.28),f.position.set(g*n*.07,t+.01,n*.14),f.rotation.y=g*.45,s.add(f)}let m=new Be(Fi("knot",()=>new sr(1,16,12)),h);return m.scale.set(n*.075,n*.06,n*.075),m.position.y=t+n*.04,s.add(m),s}var Hx=new Xt({color:10512954,roughness:.95,sheen:1,sheenColor:new Re(16767400),sheenRoughness:.55,envMapIntensity:.25}),Ou=new Xt({color:15718324,roughness:.95,sheen:1,sheenColor:new Re(16777215),sheenRoughness:.6,envMapIntensity:.25}),kx=new Xt({color:15921129,roughness:.95,sheen:1,sheenColor:new Re(13624575),sheenRoughness:.5,envMapIntensity:.25}),Bu=new Xt({color:1182215,roughness:.12,clearcoat:1,envMapIntensity:.9}),Fu=[new Xt({color:10688554,roughness:.8,sheen:1,sheenColor:new Re(16747146)}),new Xt({color:2977690,roughness:.8,sheen:1,sheenColor:new Re(11066623)})];function zu(e,t){let i=new Qt,r=Fi("sph",()=>new sr(1,28,20)),a=e?kx:Hx,s=Ou,n=(h,c,u,d,m,g,v,f=0,p=0,_=0)=>{let x=new Be(r,h);return x.scale.set(c,u,d),x.position.set(m,g,v),x.rotation.set(f,p,_),i.add(x),x};n(a,.3,.34,.27,0,.36,0),n(s,.17,.2,.06,0,.36,.22),n(a,.25,.23,.23,0,.84,.01);for(let h of[-1,1])n(a,.085,.085,.05,h*.17,1.03,-.02),n(s,.05,.05,.03,h*.17,1.03,.02),n(a,.09,.2,.09,h*.3,.46,.07,.3,0,h*.55),n(a,.11,.1,.17,h*.17,.09,.15),n(s,.07,.07,.02,h*.17,.09,.31),n(Bu,.028,.032,.02,h*.085,.89,.205);n(s,.115,.085,.1,0,.78,.18),n(Bu,.04,.03,.03,0,.82,.275);let o=new Be(Fi("scarf",()=>new Ns(.2,.055,12,32)),Fu[t]);o.rotation.x=Math.PI/2,o.position.y=.63,o.scale.set(1,1,.8),i.add(o);let l=new Be(Fi("tail",()=>new Wt(1,1,1)),Fu[t]);return l.scale.set(.08,.22,.03),l.position.set(.1,.5,.21),l.rotation.z=.25,i.add(l),i}var Hu={red:new Xt({color:11538462,roughness:.55,sheen:1,sheenColor:new Re(16738936),sheenRoughness:.35,side:Tt,envMapIntensity:.3}),white:new Xt({color:15855335,roughness:.55,sheen:1,sheenColor:new Re(12574975),sheenRoughness:.35,side:Tt,envMapIntensity:.3})},ku=new Xt({color:1792572,roughness:.5,clearcoat:.4,side:Tt,envMapIntensity:.3}),xd=new ya({color:15253077,metalness:1,roughness:.22,envMapIntensity:1.2});function Gx(){let e=new Is;e.moveTo(0,0),e.bezierCurveTo(.18,.12,.42,.14,1,0),e.bezierCurveTo(.42,-.14,.18,-.12,0,0);let t=new vo(e,16),i=t.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r),s=i.getY(r);i.setZ(r,Math.abs(s)*.35+a*a*.18)}return t.rotateX(-Math.PI/2),t.computeVertexNormals(),t}function Vx(e){let t=new Qt,i=Fi("petal",Gx);for(let a=0;a<6;a++){let s=new Be(i,ku);s.scale.setScalar(.62),s.rotation.set(0,a/6*Math.PI*2+.26,0),s.position.y=-.01,s.rotateZ(.12),t.add(s)}for(let a=0;a<8;a++){let s=new Be(i,Hu[e]);s.scale.setScalar(.5),s.rotation.set(0,a/8*Math.PI*2,0),s.rotateZ(.2),t.add(s)}for(let a=0;a<6;a++){let s=new Be(i,Hu[e]);s.scale.setScalar(.32),s.position.y=.02,s.rotation.set(0,a/6*Math.PI*2+.4,0),s.rotateZ(.42),t.add(s)}let r=Fi("bead",()=>new sr(1,12,10));for(let a=0;a<7;a++){let s=a/7*6.283,n=a?.045:0,o=new Be(r,a%2?xd:ku);o.scale.setScalar(.028),o.position.set(Math.cos(s)*n,.045,Math.sin(s)*n),t.add(o)}return t}var yd=new Qt;Bt.add(yd);var tl=new Qt;tl.scale.y=-1;Bt.add(tl);var Md=[],Ao=new Map;function Wx(e){if(!Ao.has(e)){let t=e.clone();t.transparent=!0,t.opacity=.42,t.depthWrite=!1,t.envMapIntensity=(e.envMapIntensity??1)*.4,t.color&&t.color.multiplyScalar(.6),Ao.set(e,t)}return Ao.get(e)}function Yr(e,t,i,r,a,s,n){e.position.set(t,i,r),n&&e.quaternion.copy(n),e.scale.setScalar(1e-4),e.visible=!1,yd.add(e);let o=e.clone();tl.add(o),o.traverse(l=>{l.isMesh&&(l.material=Wx(l.material))}),Md.push({obj:e,m:o,revealY:a,scale:s})}{let e=oi(1224),t=[[.25,3.9,.95,.75,.8,0,0],[1.05,4.3,.6,.5,.6,1,1],[1.55,3.6,.8,1,.7,3,0],[2.2,4.2,.7,.55,.9,2,3],[2.9,3.8,1,.65,.75,4,2],[3.6,4.4,.55,.7,.55,0,1],[4.25,3.7,.85,.8,.85,1,0],[5,4.1,.65,.45,.65,3,1],[5.7,3.9,.75,.9,.7,2,2]];for(let[n,o,l,h,c,u,d]of t){let m=To(l,h,c,u,d);if(m.rotation.y=e()*6.28,Yr(m,Math.cos(n)*o,0,Math.sin(n)*o,-.3,1,null),e()<.45){let g=.45+e()*.15,v=To(l*g,h*g*1.1,c*g,Math.floor(e()*5),Math.floor(e()*4));v.rotation.y=e()*6.28,Yr(v,Math.cos(n)*o+(e()-.5)*.1,h*1+.02,Math.sin(n)*o,.2,1,null)}}for(let[n,o,l,h,c]of[[.65,4.55,!1,0,.78],[3.25,4.6,!0,1,.72]]){let u=zu(l,h);u.rotation.y=Math.PI/2-n+(e()-.5)*.4,Yr(u,Math.cos(n)*o,0,Math.sin(n)*o,.1,c,null)}let i=new w(0,1,0),r=new w,a=new At,s=(n,o,l,h,c)=>{let u=l+(n+e()*.8)/o*(h-l),d=n*2.39996+c+e()*.5,m=Qs(u)*.93+.05;return{y:u,th:d,x:Math.cos(d)*m,z:Math.sin(d)*m}};for(let n=0;n<12;n++){let o=s(n,12,1.1,8.8,1.3),l=Vx(n%3===2?"white":"red");r.set(Math.cos(o.th),.55,Math.sin(o.th)).normalize(),a.setFromUnitVectors(i,r),Yr(l,o.x,o.y,o.z,o.y,Ii.lerp(.6,.4,o.y/Lt),a)}for(let n=0;n<9;n++){let o=s(n,9,1.4,8,2.4),l=Ii.lerp(.3,.2,o.y/Lt),h=To(1,.9,1,Math.floor(e()*5),Math.floor(e()*4));h.rotation.y=e()*6.28,Yr(h,o.x,o.y-l*.6,o.z,o.y,l,null)}for(let n=0;n<4;n++){let o=s(n,4,2,7.4,.6),l=zu(n%2===1,n%2);l.rotation.y=Math.PI/2-o.th,Yr(l,o.x,o.y-.12,o.z,o.y,Ii.lerp(.36,.27,o.y/Lt),null)}}var Js=new po(new Sa(1,1,1,18),xd,Ko.length);Js.frustumCulled=!1;Bt.add(Js);var Xx=new He,jx=new At,Gu=new w,Ro=new w;function Vu(e){return e<=0?0:e>=1?1:e*(1+.35*Math.sin(e*Math.PI))}function qx(e,t){let i=yt(or,Ni,t);_d.intensity=.35*i,Qo.intensity=1.1*i,$o.intensity=10*i*(.92+.08*Math.sin(t*2.1)),el.intensity=18*i;for(let r of Md){let a=Vu(ni((e-r.revealY)/.6,0,1))*r.scale,s=a>5e-4;r.obj.visible=r.m.visible=s,s&&(r.obj.scale.setScalar(a),r.m.scale.setScalar(a))}Ko.forEach((r,a)=>{let s=Vu(ni((e-r.y)/.6,0,1));Ro.copy(r.pos),Ro.y+=r.size*.97*s,Gu.set(r.size*.24*s+1e-5,r.size*.22*s+1e-5,r.size*.24*s+1e-5),Js.setMatrixAt(a,Xx.compose(Ro,jx,Gu))}),Js.instanceMatrix.needsUpdate=!0}var Yx=`
uniform vec3 uPos; uniform vec2 uSize; uniform float uMirror;
varying vec2 vQ;
void main(){
  vQ = position.xy*2.0;
  vec3 wp = uPos; if(uMirror > 0.5) wp.y = -wp.y;
  vec4 c = projectionMatrix*viewMatrix*vec4(wp, 1.0);
  if(c.w <= 0.0){ gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
  gl_Position = vec4(c.xy/c.w + position.xy*2.0*uSize, 0.0, 1.0);
}`,Zx=`
uniform vec3 uColor; uniform vec2 uSize; uniform float uInt, uCore, uStreak, uRays, uRayLen, uAspect, uRot;
varying vec2 vQ;
void main(){
  vec2 hq = vec2(vQ.x*uSize.x*uAspect, vQ.y*uSize.y);
  float r = length(hq);
  float core = exp(-r*r/(uCore*uCore));
  float halo = exp(-r/(uCore*3.5))*0.45 + exp(-r/(uCore*12.0))*0.08;
  float sx = abs(hq.x), sy = abs(hq.y);
  float streak = exp(-sy/(0.0035 + 0.0025*uStreak))*exp(-sx/(0.35*uStreak + 0.001));
  float streakW = exp(-sy/0.025)*exp(-sx/(0.18*uStreak + 0.001))*0.35;
  float rays = 0.0;
  if(uRays > 0.0){
    float cr = cos(uRot), sr = sin(uRot);
    vec2 rq = vec2(cr*hq.x - sr*hq.y, sr*hq.x + cr*hq.y);
    float sx = abs(rq.x), sy = abs(rq.y);
    vec2 hq = rq;
    float rv = exp(-sx/0.0026)*exp(-sy/uRayLen);
    float rh = exp(-sy/0.0026)*exp(-sx/uRayLen);
    vec2 dq = vec2(hq.x + hq.y, hq.x - hq.y)*0.70710678;
    float d1 = exp(-abs(dq.x)/0.0019)*exp(-abs(dq.y)/(uRayLen*0.55));
    float d2 = exp(-abs(dq.y)/0.0019)*exp(-abs(dq.x)/(uRayLen*0.55));
    rays = ((rv + rh) + (d1 + d2)*0.6)*uRays;
  }
  float edge = (1.0 - smoothstep(0.75, 1.0, abs(vQ.x)))*(1.0 - smoothstep(0.75, 1.0, abs(vQ.y)));
  vec3 iceC = vec3(0.45, 0.70, 1.0);
  vec3 col = uColor*(core*2.2 + halo) + iceC*(streak*1.6 + streakW) + mix(uColor, vec3(1.0), 0.4)*rays;
  gl_FragColor = vec4(col*uInt*edge, 1.0);
}`,Kr=class{constructor({color:t=[1,.97,.9],mirror:i=!1,sizeY:r=.5}={}){this.u={uPos:{value:new w},uSize:{value:new Q(1.6,r)},uColor:{value:new Re(...t)},uInt:{value:0},uCore:{value:.02},uStreak:{value:1},uRays:{value:0},uRayLen:{value:.12},uRot:{value:0},uAspect:Ze.uAspect,uMirror:{value:0}};let a=(s,n)=>{let o=new Be(new ba(1,1),new lt({uniforms:s,vertexShader:Yx,fragmentShader:Zx,transparent:!0,depthTest:!1,depthWrite:!1,blending:$i}));return o.frustumCulled=!1,o.renderOrder=n,o.visible=!1,Mt.add(o),o};this.mesh=a(this.u,20),i&&(this.mu={...this.u,uMirror:{value:1},uInt:{value:0}},this.mmesh=a(this.mu,1))}set(t,i,r={}){this.u.uPos.value.copy(t),this.u.uInt.value=i,r.core!==void 0&&(this.u.uCore.value=r.core),r.streak!==void 0&&(this.u.uStreak.value=r.streak),r.rays!==void 0&&(this.u.uRays.value=r.rays),r.rayLen!==void 0&&(this.u.uRayLen.value=r.rayLen),r.color&&this.u.uColor.value.copy(r.color),r.rot!==void 0&&(this.u.uRot.value=r.rot),this.mesh.visible=i>.002,this.mmesh&&(this.mu.uInt.value=i*.3,this.mmesh.visible=i>.002)}},ks=new Kr({mirror:!0}),Jx=new Kr({mirror:!0,color:[.85,.93,1]}),Kx=new Kr({mirror:!0}),il=Array.from({length:5},()=>new Kr({sizeY:.35}));function Qx(e,t,i){let r=[],a=[];for(let u=0;u<10;u++){let d=Math.PI/2+u*Math.PI/5,m=u%2?t:e;r.push([Math.cos(d)*m,Math.sin(d)*m]);let g=u%2?m*.8:m*.84;a.push([Math.cos(d)*g,Math.sin(d)*g])}let s=[],n=[],o=[],l=i*.24,h=(u,d,m,g)=>{s.push(...u,...d,...m),n.push(1,0,0,0,1,0,0,0,1),o.push(g,g,g)};for(let u of[1,-1]){let d=[0,0,u*i];for(let m=0;m<10;m++){let g=(m+1)%10,v=[r[m][0],r[m][1],0],f=[r[g][0],r[g][1],0],p=[a[m][0],a[m][1],u*l],_=[a[g][0],a[g][1],u*l];u>0?(h(v,f,_,0),h(v,_,p,0),h(d,p,_,1)):(h(v,_,f,0),h(v,p,_,0),h(d,_,p,1))}}let c=new et;return c.setAttribute("position",new De(s,3)),c.setAttribute("aBary",new De(n,3)),c.setAttribute("aKind",new De(o,1)),c.computeVertexNormals(),c}var $x=`
attribute vec3 aBary; attribute float aKind;
varying vec3 vN, vV, vL, vBary; varying float vKind;
void main(){
  vL = position; vBary = aBary; vKind = aKind;
  vec4 mv = modelViewMatrix*vec4(position, 1.0);
  vV = mv.xyz; vN = normalize(normalMatrix*normal);
  gl_Position = projectionMatrix*mv;
}`,ey=`
uniform float uT, uOp, uGlow, uR;
varying vec3 vN, vV, vL, vBary; varying float vKind;
float h13(vec3 p){ p = fract(p*0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y)*p.z); }
void main(){
  vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N;
  vec3 V = normalize(-vV);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 3.0);
  // pearly thin-film tint: champagne, rose, lilac, ice blue drifting over the facets
  float ph = ndv*1.7 + (vL.x - vL.y)/uR*0.35 + uT*0.06 + vKind*0.18;
  vec3 film = 0.5 + 0.5*cos(6.28318*(vec3(0.0, 0.33, 0.67) + ph));
  vec3 base = mix(vec3(1.0, 0.9, 0.72), film, 0.55);
  // lights (view space)
  vec3 L1 = normalize(vec3(0.45, 0.75, 0.55)), L2 = normalize(vec3(-0.7, -0.1, 0.4));
  float d1 = max(dot(N, L1), 0.0), d2 = max(dot(N, L2), 0.0);
  float sp1 = pow(max(dot(reflect(-L1, N), V), 0.0), 70.0);
  float sp2 = pow(max(dot(reflect(-L2, N), V), 0.0), 40.0);
  vec3 Rv = reflect(-V, N);
  vec3 env = mix(vec3(0.04, 0.08, 0.22), vec3(0.55, 0.75, 1.0), smoothstep(-0.3, 0.9, Rv.y))
           + vec3(0.10, 0.75, 0.55)*exp(-pow((Rv.y - 0.35)*4.0, 2.0))*0.5
           + vec3(1.0, 0.72, 0.4)*exp(-pow((Rv.x + 0.4)*3.0, 2.0))*0.35*smoothstep(0.4, -0.4, Rv.y);
  // embossed relief: bevel rim reads darker & metallic, facets glow from within; bright ridge lines
  float e = min(min(vBary.x, vBary.y), vBary.z);
  float ridge = smoothstep(0.045, 0.0, e);
  float inner = mix(0.45, 1.0, vKind)*(0.55 + 0.45*d1) + 0.25*d2;
  vec3 emiss = vec3(1.0, 0.86, 0.6)*inner*(0.6 + 0.4*ndv);
  float gl = floor(h13(floor(vL*36.0/uR) + 3.0)*1.0 + 0.04);           // sparse inner glitter
  float tw = 0.6 + 0.4*sin(uT*2.2 + h13(floor(vL*36.0/uR))*40.0);
  vec3 col = base*emiss*0.62*uGlow
           + env*fres*1.1*mix(1.3, 0.8, vKind)
           + vec3(1.0, 0.97, 0.92)*(sp1*2.2 + sp2*0.9*film.b)
           + vec3(1.0, 0.95, 0.85)*ridge*(0.9 + 0.5*vKind)*uGlow
           + film*gl*tw*0.9;
  gl_FragColor = vec4(col, uOp);
}`;function bd(e){let t=Qx(e,e*.43,e*.36),i=r=>{let a={uT:Ze.uT,uOp:{value:r?.35:1},uGlow:{value:1},uR:{value:e}},s=new Be(t,new lt({uniforms:a,vertexShader:$x,fragmentShader:ey,transparent:!0,depthWrite:!r,depthTest:!0,side:r?Tt:ei,fog:!1}));return s.renderOrder=r?1:22,s.frustumCulled=!1,s.visible=!1,Mt.add(s),s.u=a,s};return{main:i(!1),mirror:i(!0)}}var ty=bd(.58),Wu=bd(.7),Co=new w(0,Lt+.5,0),Xu=e=>1+2.9*Math.pow(e-1,3)+1.9*Math.pow(e-1,2),ju=new At,iy=new Rs,ry=new He().makeScale(1,-1,1);function Po(e,t,i,r,a,s,n,o){let l=e.main,h=e.mirror,c=i>.001&&n>.001;l.visible=h.visible=c,c&&(l.position.copy(t),r?l.lookAt(Ke.position.x,t.y,Ke.position.z):l.lookAt(Ke.position),ju.setFromEuler(iy.set(0,s,a)),l.quaternion.multiply(ju),l.scale.setScalar(i),l.u.uOp.value=n,l.u.uGlow.value=o,h.u.uOp.value=n*.35,h.u.uGlow.value=o,l.updateMatrixWorld(),h.matrixAutoUpdate=!1,h.matrix.copy(l.matrix).premultiply(ry),h.matrixWorldNeedsUpdate=!0)}var ay=new w(0,Lt+.22,0);{let e=oi(84),t=6e3,i=new Float32Array(t*3),r=new Float32Array(t*4);for(let n=0;n<t;n++)r[n*4]=n<t/2?0:1,r[n*4+1]=e()*6.2832,r[n*4+2]=e(),r[n*4+3]=(e()+e()+e()-1.5)*1.2;let a=new et;a.setAttribute("position",new Je(i,3)),a.setAttribute("aInfo",new Je(r,4)),$r(Mt,a,`
    uniform float uT, uPx; uniform vec3 uCenter; attribute vec4 aInfo;
    varying vec3 vCol; varying float vA;
    void main(){
      float k = (uT - 8.4)/1.7;
      float a = 0.0; vec3 p = uCenter;
      if(k > 0.0 && k < 1.0){
        float e = 1.0 - pow(1.0 - k, 3.0);
        float R0 = aInfo.x < 0.5 ? 20.0 : 32.0;
        float r = 0.3 + e*R0*(0.96 + aInfo.z*0.08) + aInfo.w*(0.12 + k*2.2);
        p = uCenter + vec3(cos(aInfo.y)*r, aInfo.w*(0.04 + k*0.5), sin(aInfo.y)*r);
        a = pow(1.0 - k, 1.7);
      }
      vec4 mv = modelViewMatrix*vec4(p, 1.0);
      gl_Position = projectionMatrix*mv;
      gl_PointSize = clamp(0.13*(1.0 + k)*uPx/max(-mv.z, 0.1), 1.5, 40.0);
      vCol = (aInfo.x < 0.5 ? vec3(1.0, 0.78, 0.42) : vec3(0.72, 0.86, 1.0))*1.5;
      vA = a;
    }`,Qr,{uT:Ze.uT,uPx:Ze.uPx,uCenter:{value:ay}},7,!1)}var Xs={uT:Ze.uT,uPx:Ze.uPx,uPR:Ze.uPR,uFocus:{value:20},uDensity:{value:0},uFade:{value:0},uWind:{value:new w(.15,0,.05)}};{let e=oi(1212),t=11e3,i=new Float32Array(t*3),r=new Float32Array(t*4);for(let l=0;l<t;l++)i[l*3]=-45+e()*90,i[l*3+1]=e()*32,i[l*3+2]=-50+e()*80,r[l*4]=e(),r[l*4+1]=e()*6.2832,r[l*4+2]=e(),r[l*4+3]=e();let a=new et;a.setAttribute("position",new Je(i,3)),a.setAttribute("aRnd",new Je(r,4));let s=`
    uniform float uT, uPx, uPR, uFocus, uDensity, uFade; uniform vec3 uWind; attribute vec4 aRnd;
    varying float vA, vBlur;
    void main(){
      vec3 p = position; float sp = 0.55 + aRnd.x*0.9; float t = uT;
      p.y = mod(p.y - t*sp*0.85, 32.0) - 1.0;
      p.x = mod(p.x + uWind.x*t*sp*3.5 + sin(t*0.6 + aRnd.y)*0.35 + 45.0, 90.0) - 45.0;
      p.z = mod(p.z + uWind.z*t*sp*3.5 + cos(t*0.45 + aRnd.y*1.7)*0.35 + 50.0, 80.0) - 50.0;
      vec4 mv = modelViewMatrix*vec4(p, 1.0);
      float dist = max(-mv.z, 0.05);
      float base = (0.035 + aRnd.z*0.05)*uPx/dist;
      float coc = abs(dist - uFocus)/dist;
      float blurPx = clamp(coc*4.5*uPR, 0.0, 56.0*uPR);
      if(dist > uFocus) blurPx *= 0.15;
      float ps = base + blurPx;
      float a = step(aRnd.w, uDensity)*uFade*smoothstep(-0.5, 0.6, p.y);
      float energy = (base*base + 1.0)/(ps*ps + 1.0);
      vA = a*clamp(energy*1.6, 0.05, 1.0)*min(dist, 1.0);
      vBlur = clamp(blurPx/(ps + 0.001), 0.0, 1.0);
      gl_PointSize = clamp(ps, 1.2, 90.0);
      gl_Position = projectionMatrix*mv;
    }`,n=`
    varying float vA, vBlur;
    void main(){
      float d = length(gl_PointCoord*2.0 - 1.0); if(d > 1.0) discard;
      float sharp = exp(-d*d*6.0);
      float bokeh = (1.0 - smoothstep(0.82, 1.0, d))*(0.55 + 0.45*d*d);
      gl_FragColor = vec4(vec3(0.85, 0.92, 1.0)*mix(sharp, bokeh, vBlur)*0.9, vA);
    }`,o=new Ls(a,new lt({uniforms:Xs,vertexShader:s,fragmentShader:n,transparent:!0,depthWrite:!1,blending:$i}));o.frustumCulled=!1,o.renderOrder=8,Mt.add(o)}var Ot=12,qu=600,Lo=11,Io=30,hr={uT:Ze.uT,uPx:Ze.uPx,uFW:{value:Array.from({length:Ot},()=>new at(0,-50,0,-1e4))},uFWA:{value:Array.from({length:Ot},()=>new w(1,1,1))},uFWB:{value:Array.from({length:Ot},()=>new w(1,1,1))},uFWS:{value:new Array(Ot).fill(1)},uFWT:{value:new Array(Ot).fill(0)}};{let e=oi(4242),t=qu*Lo+Io,i=t*Ot,r=new Float32Array(i*3),a=new Float32Array(i*4),s=new Float32Array(i*4),n=0;for(let h=0;h<Ot;h++){for(let c=0;c<qu;c++){let u=e()*2-1,d=e()*6.2832,m=Math.sqrt(1-u*u),g=Math.cos(d)*m,v=u,f=Math.sin(d)*m,p=e()<.85?4.6*(.86+e()*.14):4.6*(.3+e()*.5),_=e();for(let x=0;x<Lo;x++,n++)a[n*4]=g,a[n*4+1]=v,a[n*4+2]=f,a[n*4+3]=p,s[n*4]=h,s[n*4+1]=x/Lo,s[n*4+2]=0,s[n*4+3]=_}for(let c=0;c<Io;c++,n++)s[n*4]=h,s[n*4+1]=c/Io,s[n*4+2]=1,s[n*4+3]=e()}let o=new et;o.setAttribute("position",new Je(r,3)),o.setAttribute("aDir",new Je(a,4)),o.setAttribute("aInfo",new Je(s,4));let l=`
    uniform float uT, uPx;
    uniform vec4 uFW[${Ot}]; uniform vec3 uFWA[${Ot}]; uniform vec3 uFWB[${Ot}]; uniform float uFWS[${Ot}]; uniform float uFWT[${Ot}];
    attribute vec4 aDir; attribute vec4 aInfo;
    varying vec3 vCol; varying float vA;
    void main(){
      int s = int(aInfo.x + 0.5);
      vec4 fw = uFW[s];
      float t = uT - fw.w;
      vec3 c = fw.xyz;
      vec3 p = c; float a = 0.0; vec3 col = vec3(1.0); float sizeK = 1.0;
      if(aInfo.z > 0.5){
        float lt = t + 1.1 - aInfo.y*0.22;
        if(t < 0.0 && lt > 0.0){
          float k = clamp(lt/1.1, 0.0, 1.0);
          float e = 1.0 - (1.0 - k)*(1.0 - k);
          p = mix(vec3(c.x*0.95, 0.2, c.z), c, e);
          p.x += sin(k*18.0 + aInfo.w*6.0)*0.04*(1.0 - k);
          a = (1.0 - aInfo.y)*0.85;
          col = vec3(1.0, 0.82, 0.58)*1.6;
          sizeK = 1.4 - aInfo.y;
        }
      } else {
        float willow = uFWT[s];
        float life = mix(2.3, 3.7, willow) + aInfo.w*0.9;
        float ts = t - aInfo.y*mix(0.3, 0.75, willow);
        if(ts > 0.0 && t < life){
          float drag = mix(1.35, 0.75, willow);
          float v = aDir.w*uFWS[s]*mix(1.0, 0.72, willow);
          p = c + aDir.xyz*v*(1.0 - exp(-drag*ts))/drag;
          p.y -= mix(0.55, 1.05, willow)*ts*ts;
          float k = t/life;
          a = pow(1.0 - k, 1.6)*(1.0 - aInfo.y*0.9)*mix(1.0, 0.7, willow);
          a *= mix(1.0, 0.7 + 0.3*sin(uT*14.0 + aInfo.w*90.0), smoothstep(0.45, 0.8, k));
          col = mix(uFWA[s], uFWB[s], smoothstep(0.05, 0.85, k))*(1.2 + 2.5*exp(-t*7.0));
          sizeK = 1.0 - aInfo.y*0.6;
        }
      }
      vec4 wp = modelMatrix*vec4(p, 1.0);
      #ifdef MIRROR
        wp.y = -wp.y; a *= 0.22;
      #endif
      vec4 mv = viewMatrix*wp;
      gl_Position = projectionMatrix*mv;
      gl_PointSize = clamp(0.07*sizeK*uPx/max(-mv.z, 0.1), 1.1, 22.0);
      vCol = col; vA = a;
    }`;$r(Mt,o,l,Qr,hr,4,!0)}var Uo=[[[1,.8,.45],[1,.55,.22]],[[.92,.96,1],[.55,.68,1]],[[.1,.85,.62],[.45,.35,.95]],[[.62,.68,1],[.78,.5,1]]],Bi,js,Vo,Ks,Sd,Ed,rl=[];function wd(){Bi=oi(909),js=8.85,Vo=1,Ks=0,Sd=0,Ed=0,hr.uFW.value.forEach(e=>e.set(0,-50,0,-1e4)),rl.length=0,il.forEach(e=>e.set(e.u.uPos.value,0))}function sy(e,t){let i=t*(7+Bi()*11),r=12.5+Bi()*7.5,a=-10-Bi()*16,s=Math.atan2(Ke.position.x-vt.target.x,Ke.position.z-vt.target.z),n=Math.cos(s),o=Math.sin(s),l=i*n+a*o,h=-i*o+a*n,c=Sd++%Ot;hr.uFW.value[c].set(l,r,h,e);let u=Uo[(Ks+Math.floor(Bi()*2))%Uo.length];hr.uFWA.value[c].set(...u[0]),hr.uFWB.value[c].set(...u[1]),hr.uFWS.value[c]=.8+Bi()*.5,hr.uFWT.value[c]=u===Uo[0]&&Bi()<.6?1:0,rl[Ed++%il.length]={t:e,pos:new w(l,r,h),col:new Re(...u[0])}}function ny(e){for(;e>=js-1.1;){let t=Ks%7===6?3:1;for(let i=0;i<t;i++)sy(js+i*.14,Vo),Vo*=-1;Ks++,js+=.55+Bi()*.85}}wd();function oy(e){Xo.update(e-Lx)}var No=`// ❄ aurora-tree — procedural pine skeleton, GPU-driven
import * as THREE from 'three';
const rand = mulberry32(1225);
const H = 10.6, R = 4.2, TIERS = 9;

function buildTree(N) {
  for (let tier = 0; tier < TIERS; tier++) {
    const branches = 7 + tier * 2;
    for (let b = 0; b < branches; b++) {
      const spine = [];
      for (let i = 0; i <= 12; i++) {
        const s = i / 12;
        const droop = -0.28 * s * s * reach;   // gravity sag
        spine.push(curve(angle, s * reach, y + droop));
      }
      scatterNeedles(spine, Math.sqrt(rand()));
    }
  }
  bake('aHomePos', 'aBurstPos', 'aCloudPos');
}

// vertex shader — all 150k particles animate on the GPU
uniform float uTime;
attribute vec3 aHomePos, aBurstPos, aCloudPos;
void main() {
  vec3 p = mix(aBurstPos, aCloudPos, eio(k1));
  p = spiralRise(p, aHomePos, eio(k2));     // 4.95s → 6.0s
  float lit = clamp((uWaveY - p.y) / 0.9, 0., 1.);
  gl_PointSize = uSize * uPx / -mv.z;
}

// fragment — 22-step FBM aurora curtains
for (int i = 0; i < 22; i++) {
  vec2 p = dir.xz / (dir.y + 0.35) * (1.0 + k);
  acc += mix(GREEN, VIOLET, k) * smoothstep(0.55, 0.95, band);
}

timeline
  .at(0.0, 'starCore')   .at(0.6, 'cometSpiral')
  .at(3.2, 'bloomUnfurl') .at(4.3, 'collapse')
  .at(5.85, 'lightWave') .at(8.4, 'starShock')
  .at(8.95, 'write("Merry Christmas")');
`,ly=document.getElementById("code"),qs=document.getElementById("codePre"),lr=!1,Zr=0,Do=0,Ys=0,Oo=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function hy(e){let t=/(\/\/[^\n]*)|('[^'\n]*'?|"[^"\n]*"?)|\b(const|let|for|function|import|from|return|uniform|attribute|void|float|vec2|vec3|int|new)\b|\b(\d+\.?\d*)\b|\b([A-Za-z_]\w*)(?=\()/g,i="",r=0,a;for(;a=t.exec(e);){i+=Oo(e.slice(r,a.index));let s=a[1]?"c":a[2]?"s":a[3]?"k":a[4]?"n":"f";i+=`<span class="${s}">${Oo(a[0])}</span>`,r=t.lastIndex}return i+Oo(e.slice(r))}function cy(e){if(!lr)return;if(Zr>=No.length)if(Ys+=e,Ys>3.5)Zr=0,Ys=0;else return;Do+=e*85;let t=Math.floor(Do);t<=0||(Do-=t,Zr=Math.min(No.length,Zr+t),qs.innerHTML=hy(No.slice(0,Zr))+'<span class="cur"></span>',qs.scrollTop=qs.scrollHeight)}var Jr=0,Ra=!1,Wo=0,uy=new w,Yu=new w,dy=new w,Zu=new w;function py(e,t){Ze.uT.value=e,Zs.uniforms.uT.value=e,Ze.uFade.value=yt(0,.6,e),Ze.uAur.value=.28+.72*yt(4,9.5,e);let i=dy,r=0,a=1,s=1,n=e*.9,o=Math.sin(e*1.6)*.55;if(e<Di){i.copy(Vs);let f=yt(0,.55,e);r=f>0?Xu(ni(e/.55,0,1)):0,n=(1-f)*4+e*.9,s=1+.15*Math.sin(e*8),ks.set(Vs,f*(.4+.06*Math.sin(e*8)),{core:.012,streak:.7+e*.8})}else if(e<nr)Ho((e-Di)/(nr-Di),i).applyMatrix4(Bt.matrixWorld),r=1,ks.set(i,.42,{core:.012,streak:.8});else if(e<Ui){let f=(e-nr)/(Ui-nr),p=wo(f);Ho(1,Zu).applyMatrix4(Bt.matrixWorld),i.lerpVectors(Zu,Yu.set(0,Lt,0),p),r=1-.18*p,n=e*.9+p*p*5,s=1+1.6*p*p,ks.set(i,.42+.4*p*p,{core:.012+.012*p,streak:.8+1.2*p})}else{let f=ni((e-Ui)/.28,0,1);i.set(0,Lt,0),r=.82+.9*f,a=1-yt(0,1,f),s=2.6+2*f,n=e*.9+5+f*1.5,ks.set(Vs,0)}Po(ty,i,r,!1,n,o,a,s);let l=ni((e-Di)/(nr-Di),0,1);Ws.uRev1.value=e<Di?-1:id(l),Ws.uA1.value=e<Ui?1:1-yt(Ui,Ui+.75,e);let h=e-Ui,c=Yu.set(0,Lt,0),u=yt(nr,Ui,e),d=h<0?u*u*.45:(.45+3*yt(0,.12,h))*Math.exp(-h*2.1);Jx.set(c,d,{core:.04,streak:1.6+1.2*yt(0,.3,Math.max(h,0))});let m;e<or?m=-10:e<Ni?m=-.4+wo((e-or)/(Ni-or))*(Lt+1.4):m=99,Ze.uWaveY.value=m,qx(m,e),Ws.uRev2.value=e<or?-1:e<Ni?(m-.4)/10.2:1.02,pd.uGlow.value=yt(or,Ni,e);let g=e-Ni;if(Kx.set(Co,g<0?0:Math.min(1,g/.08)*(.55+3*Math.exp(-g*3.5))*(1+.06*Math.sin(e*2.3)),{core:.014,rays:0,streak:.9+1.8*Math.exp(-Math.max(g,0)*3)}),g>0){let f=ni(g/.75,0,1);Po(Wu,Co,Xu(f),!0,.04*Math.sin(e*.7),(1-wo(f))*Math.PI*2+Math.sin(e*.6)*.5,yt(0,.15,g),1.1+1.4*Math.exp(-g*2.5)+.08*Math.sin(e*2.3))}else Po(Wu,Co,0,!0,0,0,0,1);let v=0;h>0&&(v+=.34*Math.exp(-h*3.6)*yt(0,.14,h)),g>0&&(v+=.3*Math.exp(-g*6)*Math.min(1,g/.08)),Zs.uniforms.uFlash.value=v,Xs.uFade.value=yt(.2,2,e),Xs.uDensity.value=.5+.5*yt(Ni,Ni+1.2,e),Xs.uFocus.value=Ke.position.distanceTo(vt.target),e>=7.7&&ny(e),rl.forEach((f,p)=>{if(!f)return;let _=e-f.t;il[p].set(f.pos,_<0?0:Math.min(1,_/.03)*1.6*Math.exp(-_*6),{core:.012,streak:.9,color:f.col})}),Wo+=.13*yt(or,9,e)*t,Bt.rotation.y=Wo,oy(e)}var Bo=document.getElementById("bPause"),Fo=document.getElementById("bQuality"),zo=document.getElementById("bCode");document.getElementById("bReplay").onclick=()=>{Jr=0,Wo=0,wd(),Xo.reset()};Bo.onclick=()=>{Ra=!Ra,Bo.textContent=Ra?"▶ 继续":"❚❚ 暂停",Bo.classList.toggle("on",Ra)};Fo.onclick=()=>{Oi=Oi==="std"?"ultra":"std";let e=fd(Ca[Oi]);Uu.main.geometry=e,Uu.mirror.geometry=e,Go.dispose(),Go=e,vd(Ca[Oi]),Fo.textContent=Oi==="std"?"画质 · 标准":"画质 · 极致",Fo.classList.toggle("on",Oi==="ultra")};zo.onclick=()=>{lr=!lr,ly.classList.toggle("on",lr),zo.textContent=lr?"代码层 · 开":"代码层 · 关",zo.classList.toggle("on",lr),lr&&(Zr=0,Ys=0,qs.innerHTML="")};function my(){let e=innerWidth,t=innerHeight;Ke.aspect=e/t,nd(e,t),jt.setSize(e,t),zi.setSize(e,t),od.resolution.set(e,t),Ze.uAspect.value=e/t,ld();let i=Zo(e,t),r=Ke.position.clone().sub(vt.target);r.setLength(r.length()*i/ko),ko=i,Ke.position.copy(vt.target).add(r),Xo.resize()}window.addEventListener("resize",my);var Ju=new w,Ku=new At,Qu=new w,$u=new w,ed=new w,td=performance.now();function Td(e){requestAnimationFrame(Td);let t=Math.min((e-td)/1e3,.05);td=e;let i=Ra?0:t;document.hidden||(Jr+=i),vt.update(),Ke.position.y<.45&&(Ke.position.y=.45),Bt.updateMatrixWorld(),py(Jr,i),cy(t),Ju.copy(Ke.position),Ku.copy(Ke.quaternion);let r=uy.copy(Ke.position).sub(vt.target),a=.1*(1-yt(0,11,Jr));Ke.position.addScaledVector(r,a),Qu.setFromMatrixColumn(Ke.matrixWorld,0),$u.setFromMatrixColumn(Ke.matrixWorld,1),Ke.position.addScaledVector(Qu,Math.sin(Jr*.23)*.18).addScaledVector($u,Math.sin(Jr*.31+1)*.1),Ke.lookAt(vt.target),Ke.updateMatrixWorld(),$s.position.copy(Ke.position),ed.set(0,Lt,0).project(Ke),Zs.uniforms.uFlashY.value=ni(ed.y*.5+.5,0,1),zi.render(),Ke.position.copy(Ju),Ke.quaternion.copy(Ku)}requestAnimationFrame(Td);