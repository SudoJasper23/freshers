(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dl="169",fd=0,pc=1,pd=2,Jh=1,Zh=2,Vn=3,vi=0,en=1,Pn=2,hi=0,bs=1,mc=2,gc=3,yc=4,md=5,Fi=100,gd=101,yd=102,vd=103,_d=104,xd=200,Sd=201,bd=202,Md=203,Io=204,Uo=205,wd=206,Ed=207,Td=208,Ad=209,Cd=210,Rd=211,Pd=212,Ld=213,Dd=214,ko=0,No=1,Fo=2,Rs=3,Oo=4,Bo=5,zo=6,Ho=7,Il=0,Id=1,Ud=2,ui=0,kd=1,Nd=2,Fd=3,Qh=4,Od=5,Bd=6,zd=7,eu=300,Ps=301,Ls=302,Go=303,Vo=304,Ma=306,Wo=1e3,zi=1001,$o=1002,gn=1003,Hd=1004,wr=1005,bn=1006,Ha=1007,Hi=1008,jn=1009,tu=1010,nu=1011,ur=1012,Ul=1013,Yi=1014,Wn=1015,vr=1016,kl=1017,Nl=1018,Ds=1020,iu=35902,su=1021,ru=1022,En=1023,au=1024,ou=1025,Ms=1026,Is=1027,lu=1028,Fl=1029,cu=1030,Ol=1031,Bl=1033,na=33776,ia=33777,sa=33778,ra=33779,Xo=35840,Yo=35841,qo=35842,Ko=35843,jo=36196,Jo=37492,Zo=37496,Qo=37808,el=37809,tl=37810,nl=37811,il=37812,sl=37813,rl=37814,al=37815,ol=37816,ll=37817,cl=37818,hl=37819,ul=37820,dl=37821,aa=36492,fl=36494,pl=36495,hu=36283,ml=36284,gl=36285,yl=36286,Gd=3200,Vd=3201,zl=0,Wd=1,oi="",$t="srgb",xi="srgb-linear",Hl="display-p3",wa="display-p3-linear",ha="linear",St="srgb",ua="rec709",da="p3",Zi=7680,vc=519,$d=512,Xd=513,Yd=514,uu=515,qd=516,Kd=517,jd=518,Jd=519,vl=35044,_c="300 es",$n=2e3,fa=2001;class Fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xc=1234567;const rr=Math.PI/180,dr=180/Math.PI;function Yn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[s&255]+zt[s>>8&255]+zt[s>>16&255]+zt[s>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ft(s,e,t){return Math.max(e,Math.min(t,s))}function Gl(s,e){return(s%e+e)%e}function Zd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Qd(s,e,t){return s!==e?(t-s)/(e-s):0}function ar(s,e,t){return(1-t)*s+t*e}function ef(s,e,t,n){return ar(s,e,1-Math.exp(-t*n))}function tf(s,e=1){return e-Math.abs(Gl(s,e*2)-e)}function nf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function sf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function rf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function af(s,e){return s+Math.random()*(e-s)}function of(s){return s*(.5-Math.random())}function lf(s){s!==void 0&&(xc=s);let e=xc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cf(s){return s*rr}function hf(s){return s*dr}function uf(s){return(s&s-1)===0&&s!==0}function df(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ff(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function pf(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const fr={DEG2RAD:rr,RAD2DEG:dr,generateUUID:Yn,clamp:Ft,euclideanModulo:Gl,mapLinear:Zd,inverseLerp:Qd,lerp:ar,damp:ef,pingpong:tf,smoothstep:nf,smootherstep:sf,randInt:rf,randFloat:af,randFloatSpread:of,seededRandom:lf,degToRad:cf,radToDeg:hf,isPowerOfTwo:uf,ceilPowerOfTwo:df,floorPowerOfTwo:ff,setQuaternionFromProperEuler:pf,normalize:ct,denormalize:Mn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,t,n,i,r,a,o,c,l){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],x=i[1],S=i[4],w=i[7],D=i[2],T=i[5],A=i[8];return r[0]=a*v+o*x+c*D,r[3]=a*m+o*S+c*T,r[6]=a*p+o*w+c*A,r[1]=l*v+h*x+u*D,r[4]=l*m+h*S+u*T,r[7]=l*p+h*w+u*A,r[2]=d*v+f*x+g*D,r[5]=d*m+f*S+g*T,r[8]=d*p+f*w+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*c)*v,e[5]=(i*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new Ve;function du(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function mf(){const s=pa("canvas");return s.style.display="block",s}const Sc={};function oa(s){s in Sc||(Sc[s]=!0,console.warn(s))}function gf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function yf(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vf(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const bc=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Mc=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Hs={[xi]:{transfer:ha,primaries:ua,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[$t]:{transfer:St,primaries:ua,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[wa]:{transfer:ha,primaries:da,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Mc),fromReference:s=>s.applyMatrix3(bc)},[Hl]:{transfer:St,primaries:da,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Mc),fromReference:s=>s.applyMatrix3(bc).convertLinearToSRGB()}},_f=new Set([xi,wa]),at={enabled:!0,_workingColorSpace:xi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!_f.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const n=Hs[e].toReference,i=Hs[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Hs[s].primaries},getTransfer:function(s){return s===oi?ha:Hs[s].transfer},getLuminanceCoefficients:function(s,e=this._workingColorSpace){return s.fromArray(Hs[e].luminanceCoefficients)}};function ws(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Va(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Qi;class xf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qi===void 0&&(Qi=pa("canvas")),Qi.width=e.width,Qi.height=e.height;const n=Qi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ws(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ws(t[n]/255)*255):t[n]=ws(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sf=0;class fu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Wa(i[a].image)):r.push(Wa(i[a]))}else r=Wa(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bf=0;class Yt extends Fs{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=zi,i=zi,r=bn,a=Hi,o=En,c=jn,l=Yt.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Yn(),this.name="",this.source=new fu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wo:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wo:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=eu;Yt.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,n=0,i=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,w=(f+1)/2,D=(p+1)/2,T=(h+d)/4,A=(u+v)/4,R=(g+m)/4;return S>w&&S>D?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=T/n,r=A/n):w>D?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=T/i,r=R/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=A/r,i=R/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mf extends Fs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Yt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new fu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends Mf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class pu extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wf extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _r{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*v,x=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const D=Math.sqrt(S),T=Math.atan2(D,p*x);m=Math.sin(m*T)/D,o=Math.sin(o*T)/D}const w=o*x;if(c=c*m+d*w,l=l*m+f*w,h=h*m+g*w,u=u*m+v*w,m===1-o){const D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $a=new C,wc=new _r;class xr{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),Tr.subVectors(this.max,Gs),es.subVectors(e.a,Gs),ts.subVectors(e.b,Gs),ns.subVectors(e.c,Gs),ti.subVectors(ts,es),ni.subVectors(ns,ts),Mi.subVectors(es,ns);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-Mi.z,Mi.y,ti.z,0,-ti.x,ni.z,0,-ni.x,Mi.z,0,-Mi.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-Mi.y,Mi.x,0];return!Xa(t,es,ts,ns,Tr)||(t=[1,0,0,0,1,0,0,0,1],!Xa(t,es,ts,ns,Tr))?!1:(Ar.crossVectors(ti,ni),t=[Ar.x,Ar.y,Ar.z],Xa(t,es,ts,ns,Tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Nn=[new C,new C,new C,new C,new C,new C,new C,new C],_n=new C,Er=new xr,es=new C,ts=new C,ns=new C,ti=new C,ni=new C,Mi=new C,Gs=new C,Tr=new C,Ar=new C,wi=new C;function Xa(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){wi.fromArray(s,r);const o=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),c=e.dot(wi),l=t.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ef=new xr,Vs=new C,Ya=new C;class Ea{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ef.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);const t=Vs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(Ya)),this.expandByPoint(Vs.copy(e.center).sub(Ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fn=new C,qa=new C,Cr=new C,ii=new C,Ka=new C,Rr=new C,ja=new C;class Vl{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){qa.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(qa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Cr),o=ii.dot(this.direction),c=-ii.dot(Cr),l=ii.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(qa).addScaledVector(Cr,d),f}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);const n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,i,r){Ka.subVectors(t,e),Rr.subVectors(n,e),ja.crossVectors(Ka,Rr);let a=this.direction.dot(ja),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,e);const c=o*this.direction.dot(Rr.crossVectors(ii,Rr));if(c<0)return null;const l=o*this.direction.dot(Ka.cross(ii));if(l<0||c+l>a)return null;const h=-o*ii.dot(ja);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,g,v,m){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,v,m)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tf,e,Af)}lookAt(e,t,n){const i=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),si.crossVectors(n,rn),si.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),si.crossVectors(n,rn)),si.normalize(),Pr.crossVectors(rn,si),i[0]=si.x,i[4]=Pr.x,i[8]=rn.x,i[1]=si.y,i[5]=Pr.y,i[9]=rn.y,i[2]=si.z,i[6]=Pr.z,i[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],S=n[7],w=n[11],D=n[15],T=i[0],A=i[4],R=i[8],X=i[12],y=i[1],b=i[5],B=i[9],z=i[13],F=i[2],k=i[6],L=i[10],$=i[14],O=i[3],ee=i[7],Z=i[11],ie=i[15];return r[0]=a*T+o*y+c*F+l*O,r[4]=a*A+o*b+c*k+l*ee,r[8]=a*R+o*B+c*L+l*Z,r[12]=a*X+o*z+c*$+l*ie,r[1]=h*T+u*y+d*F+f*O,r[5]=h*A+u*b+d*k+f*ee,r[9]=h*R+u*B+d*L+f*Z,r[13]=h*X+u*z+d*$+f*ie,r[2]=g*T+v*y+m*F+p*O,r[6]=g*A+v*b+m*k+p*ee,r[10]=g*R+v*B+m*L+p*Z,r[14]=g*X+v*z+m*$+p*ie,r[3]=x*T+S*y+w*F+D*O,r[7]=x*A+S*b+w*k+D*ee,r[11]=x*R+S*B+w*L+D*Z,r[15]=x*X+S*z+w*$+D*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+v*(+t*c*f-t*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=u*m*l-v*d*l+v*c*f-o*m*f-u*c*p+o*d*p,S=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,w=h*v*l-g*u*l+g*o*f-a*v*f-h*o*p+a*u*p,D=g*u*c-h*v*c-g*o*d+a*v*d+h*o*m-a*u*m,T=t*x+n*S+i*w+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=x*A,e[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*p-n*d*p)*A,e[2]=(o*m*r-v*c*r+v*i*l-n*m*l-o*i*p+n*c*p)*A,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*A,e[4]=S*A,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*A,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*p-t*c*p)*A,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*f+t*c*f)*A,e[8]=w*A,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*A,e[10]=(a*v*r-g*o*r+g*n*l-t*v*l-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*A,e[12]=D*A,e[13]=(h*v*i-g*u*i+g*n*d-t*v*d-h*n*m+t*u*m)*A,e[14]=(g*o*i-a*v*i-g*n*c+t*v*c+a*n*m-t*o*m)*A,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,x=c*l,S=c*h,w=c*u,D=n.x,T=n.y,A=n.z;return i[0]=(1-(v+p))*D,i[1]=(f+w)*D,i[2]=(g-S)*D,i[3]=0,i[4]=(f-w)*T,i[5]=(1-(d+p))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(g+S)*A,i[9]=(m-x)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=is.set(i[0],i[1],i[2]).length();const a=is.set(i[4],i[5],i[6]).length(),o=is.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],xn.copy(this);const l=1/r,h=1/a,u=1/o;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=$n){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(o===$n)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===fa)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=$n){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*l,f=(n+i)*h;let g,v;if(o===$n)g=(a+r)*u,v=-2*u;else if(o===fa)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const is=new C,xn=new yt,Tf=new C(0,0,0),Af=new C(1,1,1),si=new C,Pr=new C,rn=new C,Ec=new yt,Tc=new _r;class An{constructor(e=0,t=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ec.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ec,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Wl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cf=0;const Ac=new C,ss=new _r,On=new yt,Lr=new C,Ws=new C,Rf=new C,Pf=new _r,Cc=new C(1,0,0),Rc=new C(0,1,0),Pc=new C(0,0,1),Lc={type:"added"},Lf={type:"removed"},rs={type:"childadded",child:null},Ja={type:"childremoved",child:null};class It extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new C,t=new An,n=new _r,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new Ve}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(Cc,e)}rotateY(e){return this.rotateOnAxis(Rc,e)}rotateZ(e){return this.rotateOnAxis(Pc,e)}translateOnAxis(e,t){return Ac.copy(e).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cc,e)}translateY(e){return this.translateOnAxis(Rc,e)}translateZ(e){return this.translateOnAxis(Pc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ws,Lr,this.up):On.lookAt(Lr,Ws,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),ss.setFromRotationMatrix(On),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lf),Ja.child=e,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,Rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}It.DEFAULT_UP=new C(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new C,Bn=new C,Za=new C,zn=new C,as=new C,os=new C,Dc=new C,Qa=new C,eo=new C,to=new C,no=new At,io=new At,so=new At;class pn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Sn.subVectors(e,t),i.cross(Sn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Sn.subVectors(i,t),Bn.subVectors(n,t),Za.subVectors(e,t);const a=Sn.dot(Sn),o=Sn.dot(Bn),c=Sn.dot(Za),l=Bn.dot(Bn),h=Bn.dot(Za),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(o,zn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(e,t),io.fromBufferAttribute(e,n),so.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(no,r.x),a.addScaledVector(io,r.y),a.addScaledVector(so,r.z),a}static isFrontFacing(e,t,n,i){return Sn.subVectors(n,t),Bn.subVectors(e,t),Sn.cross(Bn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),Sn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return pn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;as.subVectors(i,n),os.subVectors(r,n),Qa.subVectors(e,n);const c=as.dot(Qa),l=os.dot(Qa);if(c<=0&&l<=0)return t.copy(n);eo.subVectors(e,i);const h=as.dot(eo),u=os.dot(eo);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(as,a);to.subVectors(e,r);const f=as.dot(to),g=os.dot(to);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(os,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Dc.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Dc,o);const p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function ro(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=Gl(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ro(a,r,e+1/3),this.g=ro(a,r,e),this.b=ro(a,r,e-1/3)}return at.toWorkingColorSpace(this,i),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const n=mu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return at.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Ft(Ht.r*255,0,255))*65536+Math.round(Ft(Ht.g*255,0,255))*256+Math.round(Ft(Ht.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Ht.copy(this),t);const n=Ht.r,i=Ht.g,r=Ht.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=$t){at.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,i=Ht.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Dr);const n=ar(ri.h,Dr.h,t),i=ar(ri.s,Dr.s,t),r=ar(ri.l,Dr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Oe;Oe.NAMES=mu;let Df=0;class Si extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=bs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Uo,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==Uo&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ln extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new C,Ir=new le;class yn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}}class gu extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yu extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ot extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let If=0;const un=new yt,ao=new It,ls=new C,an=new xr,$s=new xr,Nt=new C;class Bt extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(du(e)?yu:gu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ot(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(an.min,$s.min),an.expandByPoint(Nt),Nt.addVectors(an.max,$s.max),an.expandByPoint(Nt)):(an.expandByPoint($s.min),an.expandByPoint($s.max))}an.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Nt.fromBufferAttribute(o,l),c&&(ls.fromBufferAttribute(e,l),Nt.add(ls)),i=Math.max(i,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new C,c[R]=new C;const l=new C,h=new C,u=new C,d=new le,f=new le,g=new le,v=new C,m=new C;function p(R,X,y){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,X),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,X),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(b),o[R].add(v),o[X].add(v),o[y].add(v),c[R].add(m),c[X].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,X=x.length;R<X;++R){const y=x[R],b=y.start,B=y.count;for(let z=b,F=b+B;z<F;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const S=new C,w=new C,D=new C,T=new C;function A(R){D.fromBufferAttribute(i,R),T.copy(D);const X=o[R];S.copy(X),S.sub(D.multiplyScalar(D.dot(X))).normalize(),w.crossVectors(T,X);const b=w.dot(c[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,b)}for(let R=0,X=x.length;R<X;++R){const y=x[R],b=y.start,B=y.count;for(let z=b,F=b+B;z<F;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new yn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ic=new yt,Ei=new Vl,Ur=new Ea,Uc=new C,kr=new C,Nr=new C,Fr=new C,oo=new C,Or=new C,kc=new C,Br=new C;class xe extends It{constructor(e=new Bt,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Or.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(oo.fromBufferAttribute(u,e),a?Or.addScaledVector(oo,h):Or.addScaledVector(oo.sub(t),h))}t.add(Or)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(Ur.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Ur,Uc)===null||Ei.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Ic.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=x,D=S;w<D;w+=3){const T=o.getX(w),A=o.getX(w+1),R=o.getX(w+2);i=zr(this,p,e,n,l,h,u,T,A,R),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=o.getX(m),S=o.getX(m+1),w=o.getX(m+2);i=zr(this,a,e,n,l,h,u,x,S,w),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=x,D=S;w<D;w+=3){const T=w,A=w+1,R=w+2;i=zr(this,p,e,n,l,h,u,T,A,R),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,S=m+1,w=m+2;i=zr(this,a,e,n,l,h,u,x,S,w),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Uf(s,e,t,n,i,r,a,o){let c;if(e.side===en?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===vi,o),c===null)return null;Br.copy(o),Br.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Br);return l<t.near||l>t.far?null:{distance:l,point:Br.clone(),object:s}}function zr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,kr),s.getVertexPosition(c,Nr),s.getVertexPosition(l,Fr);const h=Uf(s,e,t,n,kr,Nr,Fr,kc);if(h){const u=new C;pn.getBarycoord(kc,kr,Nr,Fr,u),i&&(h.uv=pn.getInterpolatedAttribute(i,o,c,l,u,new le)),r&&(h.uv1=pn.getInterpolatedAttribute(r,o,c,l,u,new le)),a&&(h.normal=pn.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new C,materialIndex:0};pn.getNormal(kr,Nr,Fr,d.normal),h.face=d,h.barycoord=u}return h}class De extends Bt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(v,m,p,x,S,w,D,T,A,R,X){const y=w/A,b=D/R,B=w/2,z=D/2,F=T/2,k=A+1,L=R+1;let $=0,O=0;const ee=new C;for(let Z=0;Z<L;Z++){const ie=Z*b-z;for(let Te=0;Te<k;Te++){const qe=Te*y-B;ee[v]=qe*x,ee[m]=ie*S,ee[p]=F,l.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[p]=T>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Te/A),u.push(1-Z/R),$+=1}}for(let Z=0;Z<R;Z++)for(let ie=0;ie<A;ie++){const Te=d+ie+k*Z,qe=d+ie+k*(Z+1),Y=d+(ie+1)+k*(Z+1),te=d+(ie+1)+k*Z;c.push(Te,qe,te),c.push(qe,Y,te),O+=6}o.addGroup(f,O,X),f+=O,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new De(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Us(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Vt(s){const e={};for(let t=0;t<s.length;t++){const n=Us(s[t]);for(const i in n)e[i]=n[i]}return e}function kf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function vu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Nf={clone:Us,merge:Vt};var Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _u extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new C,Nc=new le,Fc=new le;class fn extends _u{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,Nc,Fc),t.subVectors(Fc,Nc)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const cs=-90,hs=1;class Bf extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new fn(cs,hs,e,t);i.layers=this.layers,this.add(i);const r=new fn(cs,hs,e,t);r.layers=this.layers,this.add(r);const a=new fn(cs,hs,e,t);a.layers=this.layers,this.add(a);const o=new fn(cs,hs,e,t);o.layers=this.layers,this.add(o);const c=new fn(cs,hs,e,t);c.layers=this.layers,this.add(c);const l=new fn(cs,hs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xu extends Yt{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ps,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zf extends qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xu(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new De(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:hi});r.uniforms.tEquirect.value=t;const a=new xe(i,r),o=t.minFilter;return t.minFilter===Hi&&(t.minFilter=bn),new Bf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const lo=new C,Hf=new C,Gf=new Ve;class Ui{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=lo.subVectors(n,t).cross(Hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(lo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Gf.getNormalMatrix(e),i=this.coplanarPoint(lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new Ea,Hr=new C;class $l{constructor(e=new Ui,t=new Ui,n=new Ui,i=new Ui,r=new Ui,a=new Ui){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],x=i[13],S=i[14],w=i[15];if(n[0].setComponents(c-r,d-l,m-f,w-p).normalize(),n[1].setComponents(c+r,d+l,m+f,w+p).normalize(),n[2].setComponents(c+a,d+h,m+g,w+x).normalize(),n[3].setComponents(c-a,d-h,m-g,w-x).normalize(),n[4].setComponents(c-o,d-u,m-v,w-S).normalize(),t===$n)n[5].setComponents(c+o,d+u,m+v,w+S).normalize();else if(t===fa)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Hr.x=i.normal.x>0?e.max.x:e.min.x,Hr.y=i.normal.y>0?e.max.y:e.min.y,Hr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Su(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Vf(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class di extends Bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const x=p*d-a;for(let S=0;S<l;S++){const w=S*u-r;g.push(w,-x,0),v.push(0,0,1),m.push(S/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const S=x+l*p,w=x+l*(p+1),D=x+1+l*(p+1),T=x+1+l*p;f.push(S,w,T),f.push(w,D,T)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.widthSegments,e.heightSegments)}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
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
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`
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
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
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
}`,Dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Gp=`struct PhysicalMaterial {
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
}`,Vp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,jm=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,yg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,xg=`uniform vec3 color;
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
}`,Sg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Wf,alphahash_pars_fragment:$f,alphamap_fragment:Xf,alphamap_pars_fragment:Yf,alphatest_fragment:qf,alphatest_pars_fragment:Kf,aomap_fragment:jf,aomap_pars_fragment:Jf,batching_pars_vertex:Zf,batching_vertex:Qf,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:dp,common:fp,cube_uv_reflection_fragment:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:yp,emissivemap_fragment:vp,emissivemap_pars_fragment:_p,colorspace_fragment:xp,colorspace_pars_fragment:Sp,envmap_fragment:bp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:wp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Np,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Cp,fog_fragment:Rp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Dp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Up,lights_pars_begin:kp,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Vp,lights_fragment_maps:Wp,lights_fragment_end:$p,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Kp,map_fragment:jp,map_pars_fragment:Jp,map_particle_fragment:Zp,map_particle_pars_fragment:Qp,metalnessmap_fragment:em,metalnessmap_pars_fragment:tm,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:ym,packing:vm,premultiplied_alpha_fragment:_m,project_vertex:xm,dithering_fragment:Sm,dithering_pars_fragment:bm,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Tm,shadowmap_vertex:Am,shadowmask_pars_fragment:Cm,skinbase_vertex:Rm,skinning_pars_vertex:Pm,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Im,specularmap_pars_fragment:Um,tonemapping_fragment:km,tonemapping_pars_fragment:Nm,transmission_fragment:Fm,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:zm,uv_vertex:Hm,worldpos_vertex:Gm,background_vert:Vm,background_frag:Wm,backgroundCube_vert:$m,backgroundCube_frag:Xm,cube_vert:Ym,cube_frag:qm,depth_vert:Km,depth_frag:jm,distanceRGBA_vert:Jm,distanceRGBA_frag:Zm,equirect_vert:Qm,equirect_frag:eg,linedashed_vert:tg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:ag,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:dg,meshphysical_vert:fg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:yg,points_frag:vg,shadow_vert:_g,shadow_frag:xg,sprite_vert:Sg,sprite_frag:bg},re={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Rn={basic:{uniforms:Vt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Vt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Vt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Vt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Vt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Vt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Vt([re.points,re.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Vt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Vt([re.common,re.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Vt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Vt([re.sprite,re.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Vt([re.common,re.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Vt([re.lights,re.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Rn.physical={uniforms:Vt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Gr={r:0,b:0,g:0},Ai=new An,Mg=new yt;function wg(s,e,t,n,i,r,a){const o=new Oe(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?t:e).get(S)),S}function v(x){let S=!1;const w=g(x);w===null?p(o,c):w&&w.isColor&&(p(w,1),S=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,S){const w=g(S);w&&(w.isCubeTexture||w.mapping===Ma)?(h===void 0&&(h=new xe(new De(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Us(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ai.copy(S.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(Ai)),h.material.toneMapped=at.getTransfer(w.colorSpace)!==St,(u!==w||d!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new xe(new di(2,2),new _i({name:"BackgroundMaterial",uniforms:Us(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=at.getTransfer(w.colorSpace)!==St,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,S){x.getRGB(Gr,vu(s)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),c=S,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:v,addToRenderList:m}}function Eg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(y,b,B,z,F){let k=!1;const L=u(z,B,b);r!==L&&(r=L,l(r.object)),k=f(y,z,B,F),k&&g(y,z,B,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,w(y,b,B,z),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,b,B){const z=B.wireframe===!0;let F=n[y.id];F===void 0&&(F={},n[y.id]=F);let k=F[b.id];k===void 0&&(k={},F[b.id]=k);let L=k[z];return L===void 0&&(L=d(c()),k[z]=L),L}function d(y){const b=[],B=[],z=[];for(let F=0;F<t;F++)b[F]=0,B[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:B,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,b,B,z){const F=r.attributes,k=b.attributes;let L=0;const $=B.getAttributes();for(const O in $)if($[O].location>=0){const Z=F[O];let ie=k[O];if(ie===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),Z===void 0||Z.attribute!==ie||ie&&Z.data!==ie.data)return!0;L++}return r.attributesNum!==L||r.index!==z}function g(y,b,B,z){const F={},k=b.attributes;let L=0;const $=B.getAttributes();for(const O in $)if($[O].location>=0){let Z=k[O];Z===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor));const ie={};ie.attribute=Z,Z&&Z.data&&(ie.data=Z.data),F[O]=ie,L++}r.attributes=F,r.attributesNum=L,r.index=z}function v(){const y=r.newAttributes;for(let b=0,B=y.length;b<B;b++)y[b]=0}function m(y){p(y,0)}function p(y,b){const B=r.newAttributes,z=r.enabledAttributes,F=r.attributeDivisors;B[y]=1,z[y]===0&&(s.enableVertexAttribArray(y),z[y]=1),F[y]!==b&&(s.vertexAttribDivisor(y,b),F[y]=b)}function x(){const y=r.newAttributes,b=r.enabledAttributes;for(let B=0,z=b.length;B<z;B++)b[B]!==y[B]&&(s.disableVertexAttribArray(B),b[B]=0)}function S(y,b,B,z,F,k,L){L===!0?s.vertexAttribIPointer(y,b,B,F,k):s.vertexAttribPointer(y,b,B,z,F,k)}function w(y,b,B,z){v();const F=z.attributes,k=B.getAttributes(),L=b.defaultAttributeValues;for(const $ in k){const O=k[$];if(O.location>=0){let ee=F[$];if(ee===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),ee!==void 0){const Z=ee.normalized,ie=ee.itemSize,Te=e.get(ee);if(Te===void 0)continue;const qe=Te.buffer,Y=Te.type,te=Te.bytesPerElement,ve=Y===s.INT||Y===s.UNSIGNED_INT||ee.gpuType===Ul;if(ee.isInterleavedBufferAttribute){const de=ee.data,Be=de.stride,Pe=ee.offset;if(de.isInstancedInterleavedBuffer){for(let Ke=0;Ke<O.locationSize;Ke++)p(O.location+Ke,de.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ke=0;Ke<O.locationSize;Ke++)m(O.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,qe);for(let Ke=0;Ke<O.locationSize;Ke++)S(O.location+Ke,ie/O.locationSize,Y,Z,Be*te,(Pe+ie/O.locationSize*Ke)*te,ve)}else{if(ee.isInstancedBufferAttribute){for(let de=0;de<O.locationSize;de++)p(O.location+de,ee.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let de=0;de<O.locationSize;de++)m(O.location+de);s.bindBuffer(s.ARRAY_BUFFER,qe);for(let de=0;de<O.locationSize;de++)S(O.location+de,ie/O.locationSize,Y,Z,ie*te,ie/O.locationSize*de*te,ve)}}else if(L!==void 0){const Z=L[$];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(O.location,Z);break;case 3:s.vertexAttrib3fv(O.location,Z);break;case 4:s.vertexAttrib4fv(O.location,Z);break;default:s.vertexAttrib1fv(O.location,Z)}}}}x()}function D(){R();for(const y in n){const b=n[y];for(const B in b){const z=b[B];for(const F in z)h(z[F].object),delete z[F];delete b[B]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const b=n[y.id];for(const B in b){const z=b[B];for(const F in z)h(z[F].object),delete z[F];delete b[B]}delete n[y.id]}function A(y){for(const b in n){const B=n[b];if(B[y.id]===void 0)continue;const z=B[y.id];for(const F in z)h(z[F].object),delete z[F];delete B[y.id]}}function R(){X(),a=!0,r!==i&&(r=i,l(r.object))}function X(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:X,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Tg(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];for(let v=0;v<d.length;v++)t.update(g,n,d[v])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ag(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==En&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==jn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Wn&&!R)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){const A=e.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:D,maxSamples:T}}function Cg(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Ui,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const x=r?0:n,S=x*4;let w=p.clippingState||null;c.value=w,w=h(g,d,S,f);for(let D=0;D!==S;++D)w[D]=t[D];p.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,w=f;S!==v;++S,w+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Rg(s){let e=new WeakMap;function t(a,o){return o===Go?a.mapping=Ps:o===Vo&&(a.mapping=Ls),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Go||o===Vo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new zf(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class bu extends _u{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ss=4,Oc=[.125,.215,.35,.446,.526,.582],Oi=20,co=new bu,Bc=new Oe;let ho=null,uo=0,fo=0,po=!1;const ki=(1+Math.sqrt(5))/2,us=1/ki,zc=[new C(-ki,us,0),new C(ki,us,0),new C(-us,0,ki),new C(us,0,ki),new C(0,ki,-us),new C(0,ki,us),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class Hc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ho,uo,fo),this._renderer.xr.enabled=po,e.scissorTest=!1,Vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:vr,format:En,colorSpace:xi,depthBuffer:!1},i=Gc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pg(r)),this._blurMaterial=Lg(r,e,t)}return i}_compileMaterial(e){const t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,co)}_sceneToCubeUV(e,t,n,i){const o=new fn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Bc),h.toneMapping=ui,h.autoClear=!1;const f=new ln({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new xe(new De,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Bc),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const S=this._cubeSize;Vr(i,x*S,p>2?S:0,S,S),h.setRenderTarget(i),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ps||e.mapping===Ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Vr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,co)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zc[(i-r-1)%zc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new xe(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Oi;m>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const p=[];let x=0;for(let A=0;A<Oi;++A){const R=A/v,X=Math.exp(-R*R/2);p.push(X),A===0?x+=X:A<m&&(x+=2*X)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const w=this._sizeLods[i],D=3*w*(i>S-Ss?i-S+Ss:0),T=4*(this._cubeSize-w);Vr(t,D,T,3*w,2*w),c.setRenderTarget(t),c.render(u,co)}}function Pg(s){const e=[],t=[],n=[];let i=s;const r=s-Ss+1+Oc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Ss?c=Oc[a-s+Ss-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),S=new Float32Array(m*g*f),w=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,R=T>2?0:-1,X=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(X,v*g*T),S.set(d,m*g*T);const y=[T,T,T,T,T,T];w.set(y,p*g*T)}const D=new Bt;D.setAttribute("position",new yn(x,v)),D.setAttribute("uv",new yn(S,m)),D.setAttribute("faceIndex",new yn(w,p)),e.push(D),i>Ss&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gc(s,e,t){const n=new qi(s,e,t);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Lg(s,e,t){const n=new Float32Array(Oi),i=new C(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Vc(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Wc(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function Dg(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Go||c===Vo,h=c===Ps||c===Ls;if(l||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Hc(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Hc(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ig(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&oa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ug(s,e,t,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)e.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let S=0,w=x.length;S<w;S+=3){const D=x[S+0],T=x[S+1],A=x[S+2];d.push(D,T,T,A,A,D)}}else if(g!==void 0){const x=g.array;v=g.version;for(let S=0,w=x.length/3-1;S<w;S+=3){const D=S+0,T=S+1,A=S+2;d.push(D,T,T,A,A,D)}}else return;const m=new(du(d)?yu:gu)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function kg(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x];for(let x=0;x<v.length;x++)t.update(p,n,v[x])}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ng(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Fg(s,e,t){const n=new WeakMap,i=new At;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let X=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",X)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let w=o.attributes.position.count*S,D=1;w>e.maxTextureSize&&(D=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const T=new Float32Array(w*D*4*u),A=new pu(T,w,D,u);A.type=Wn,A.needsUpdate=!0;const R=S*4;for(let y=0;y<u;y++){const b=m[y],B=p[y],z=x[y],F=w*D*4*y;for(let k=0;k<b.count;k++){const L=k*R;f===!0&&(i.fromBufferAttribute(b,k),T[F+L+0]=i.x,T[F+L+1]=i.y,T[F+L+2]=i.z,T[F+L+3]=0),g===!0&&(i.fromBufferAttribute(B,k),T[F+L+4]=i.x,T[F+L+5]=i.y,T[F+L+6]=i.z,T[F+L+7]=0),v===!0&&(i.fromBufferAttribute(z,k),T[F+L+8]=i.x,T[F+L+9]=i.y,T[F+L+10]=i.z,T[F+L+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new le(w,D)},n.set(o,d),o.addEventListener("dispose",X)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Og(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}class Mu extends Yt{constructor(e,t,n,i,r,a,o,c,l,h=Ms){if(h!==Ms&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ms&&(n=Yi),n===void 0&&h===Is&&(n=Ds),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:gn,this.minFilter=c!==void 0?c:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const wu=new Yt,$c=new Mu(1,1),Eu=new pu,Tu=new wf,Au=new xu,Xc=[],Yc=[],qc=new Float32Array(16),Kc=new Float32Array(9),jc=new Float32Array(4);function Os(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Xc[i];if(r===void 0&&(r=new Float32Array(i),Xc[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ut(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ta(s,e){let t=Yc[e];t===void 0&&(t=new Int32Array(e),Yc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Bg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function zg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2fv(this.addr,e),kt(t,e)}}function Hg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;s.uniform3fv(this.addr,e),kt(t,e)}}function Gg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4fv(this.addr,e),kt(t,e)}}function Vg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,n))return;jc.set(n),s.uniformMatrix2fv(this.addr,!1,jc),kt(t,n)}}function Wg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,n))return;Kc.set(n),s.uniformMatrix3fv(this.addr,!1,Kc),kt(t,n)}}function $g(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,n))return;qc.set(n),s.uniformMatrix4fv(this.addr,!1,qc),kt(t,n)}}function Xg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Yg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2iv(this.addr,e),kt(t,e)}}function qg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3iv(this.addr,e),kt(t,e)}}function Kg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4iv(this.addr,e),kt(t,e)}}function jg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Jg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2uiv(this.addr,e),kt(t,e)}}function Zg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3uiv(this.addr,e),kt(t,e)}}function Qg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4uiv(this.addr,e),kt(t,e)}}function e0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?($c.compareFunction=uu,r=$c):r=wu,t.setTexture2D(e||r,i)}function t0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Tu,i)}function n0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Au,i)}function i0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Eu,i)}function s0(s){switch(s){case 5126:return Bg;case 35664:return zg;case 35665:return Hg;case 35666:return Gg;case 35674:return Vg;case 35675:return Wg;case 35676:return $g;case 5124:case 35670:return Xg;case 35667:case 35671:return Yg;case 35668:case 35672:return qg;case 35669:case 35673:return Kg;case 5125:return jg;case 36294:return Jg;case 36295:return Zg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}function r0(s,e){s.uniform1fv(this.addr,e)}function a0(s,e){const t=Os(e,this.size,2);s.uniform2fv(this.addr,t)}function o0(s,e){const t=Os(e,this.size,3);s.uniform3fv(this.addr,t)}function l0(s,e){const t=Os(e,this.size,4);s.uniform4fv(this.addr,t)}function c0(s,e){const t=Os(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function h0(s,e){const t=Os(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function u0(s,e){const t=Os(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function d0(s,e){s.uniform1iv(this.addr,e)}function f0(s,e){s.uniform2iv(this.addr,e)}function p0(s,e){s.uniform3iv(this.addr,e)}function m0(s,e){s.uniform4iv(this.addr,e)}function g0(s,e){s.uniform1uiv(this.addr,e)}function y0(s,e){s.uniform2uiv(this.addr,e)}function v0(s,e){s.uniform3uiv(this.addr,e)}function _0(s,e){s.uniform4uiv(this.addr,e)}function x0(s,e,t){const n=this.cache,i=e.length,r=Ta(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||wu,r[a])}function S0(s,e,t){const n=this.cache,i=e.length,r=Ta(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Tu,r[a])}function b0(s,e,t){const n=this.cache,i=e.length,r=Ta(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Au,r[a])}function M0(s,e,t){const n=this.cache,i=e.length,r=Ta(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Eu,r[a])}function w0(s){switch(s){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return y0;case 36295:return v0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return M0}}class E0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s0(t.type)}}class T0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w0(t.type)}}class A0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function Jc(s,e){s.seq.push(e),s.map[e.id]=e}function C0(s,e,t){const n=s.name,i=n.length;for(mo.lastIndex=0;;){const r=mo.exec(n),a=mo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Jc(t,l===void 0?new E0(o,s,e):new T0(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new A0(o),Jc(t,u)),t=u}}}class la{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);C0(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Zc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const R0=37297;let P0=0;function L0(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function D0(s){const e=at.getPrimaries(at.workingColorSpace),t=at.getPrimaries(s);let n;switch(e===t?n="":e===da&&t===ua?n="LinearDisplayP3ToLinearSRGB":e===ua&&t===da&&(n="LinearSRGBToLinearDisplayP3"),s){case xi:case wa:return[n,"LinearTransferOETF"];case $t:case Hl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Qc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+L0(s.getShaderSource(e),a)}else return i}function I0(s,e){const t=D0(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function U0(s,e){let t;switch(e){case kd:t="Linear";break;case Nd:t="Reinhard";break;case Fd:t="Cineon";break;case Qh:t="ACESFilmic";break;case Bd:t="AgX";break;case zd:t="Neutral";break;case Od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new C;function k0(){at.getLuminanceCoefficients(Wr);const s=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function F0(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O0(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function tr(s){return s!==""}function eh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function th(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const B0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(s){return s.replace(B0,H0)}const z0=new Map;function H0(s,e){let t=Ge[e];if(t===void 0){const n=z0.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _l(t)}const G0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(s){return s.replace(G0,V0)}function V0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ih(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function W0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Zh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function $0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ps:case Ls:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function X0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function Y0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Il:e="ENVMAP_BLENDING_MULTIPLY";break;case Id:e="ENVMAP_BLENDING_MIX";break;case Ud:e="ENVMAP_BLENDING_ADD";break}return e}function q0(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function K0(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=W0(t),l=$0(t),h=X0(t),u=Y0(t),d=q0(t),f=N0(t),g=F0(r),v=i.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(tr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(tr).join(`
`),p.length>0&&(p+=`
`)):(m=[ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),p=[ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?Ge.tonemapping_pars_fragment:"",t.toneMapping!==ui?U0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,I0("linearToOutputTexel",t.outputColorSpace),k0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),a=_l(a),a=eh(a,t),a=th(a,t),o=_l(o),o=eh(o,t),o=th(o,t),a=nh(a),o=nh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=x+m+a,w=x+p+o,D=Zc(i,i.VERTEX_SHADER,S),T=Zc(i,i.FRAGMENT_SHADER,w);i.attachShader(v,D),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(b){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(v).trim(),z=i.getShaderInfoLog(D).trim(),F=i.getShaderInfoLog(T).trim();let k=!0,L=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,D,T);else{const $=Qc(i,D,"vertex"),O=Qc(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+$+`
`+O)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||F==="")&&(L=!1);L&&(b.diagnostics={runnable:k,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:F,prefix:p}})}i.deleteShader(D),i.deleteShader(T),R=new la(i,v),X=O0(i,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let X;this.getAttributes=function(){return X===void 0&&A(this),X};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,R0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=T,this}let j0=0;class J0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Z0(e),t.set(e,n)),n}}class Z0{constructor(e){this.id=j0++,this.code=e,this.usedTimes=0}}function Q0(s,e,t,n,i,r,a){const o=new Wl,c=new J0,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.reverseDepthBuffer,f=i.vertexTextures;let g=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,B,z,F){const k=z.fog,L=F.geometry,$=y.isMeshStandardMaterial?z.environment:null,O=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),ee=O&&O.mapping===Ma?O.image.height:null,Z=v[y.type];y.precision!==null&&(g=i.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const ie=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Te=ie!==void 0?ie.length:0;let qe=0;L.morphAttributes.position!==void 0&&(qe=1),L.morphAttributes.normal!==void 0&&(qe=2),L.morphAttributes.color!==void 0&&(qe=3);let Y,te,ve,de;if(Z){const Kt=Rn[Z];Y=Kt.vertexShader,te=Kt.fragmentShader}else Y=y.vertexShader,te=y.fragmentShader,c.update(y),ve=c.getVertexShaderID(y),de=c.getFragmentShaderID(y);const Be=s.getRenderTarget(),Pe=F.isInstancedMesh===!0,Ke=F.isBatchedMesh===!0,ut=!!y.map,je=!!y.matcap,P=!!O,tn=!!y.aoMap,$e=!!y.lightMap,Qe=!!y.bumpMap,Ie=!!y.normalMap,vt=!!y.displacementMap,Ne=!!y.emissiveMap,E=!!y.metalnessMap,_=!!y.roughnessMap,H=y.anisotropy>0,j=y.clearcoat>0,Q=y.dispersion>0,K=y.iridescence>0,be=y.sheen>0,ce=y.transmission>0,me=H&&!!y.anisotropyMap,et=j&&!!y.clearcoatMap,ne=j&&!!y.clearcoatNormalMap,ge=j&&!!y.clearcoatRoughnessMap,Ue=K&&!!y.iridescenceMap,ke=K&&!!y.iridescenceThicknessMap,ye=be&&!!y.sheenColorMap,Xe=be&&!!y.sheenRoughnessMap,ze=!!y.specularMap,mt=!!y.specularColorMap,I=!!y.specularIntensityMap,fe=ce&&!!y.transmissionMap,W=ce&&!!y.thicknessMap,J=!!y.gradientMap,he=!!y.alphaMap,pe=y.alphaTest>0,Je=!!y.alphaHash,Rt=!!y.extensions;let qt=ui;y.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(qt=s.toneMapping);const nt={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:Y,fragmentShader:te,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:de,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Ke,batchingColor:Ke&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Be===null?s.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:xi,alphaToCoverage:!!y.alphaToCoverage,map:ut,matcap:je,envMap:P,envMapMode:P&&O.mapping,envMapCubeUVHeight:ee,aoMap:tn,lightMap:$e,bumpMap:Qe,normalMap:Ie,displacementMap:f&&vt,emissiveMap:Ne,normalMapObjectSpace:Ie&&y.normalMapType===Wd,normalMapTangentSpace:Ie&&y.normalMapType===zl,metalnessMap:E,roughnessMap:_,anisotropy:H,anisotropyMap:me,clearcoat:j,clearcoatMap:et,clearcoatNormalMap:ne,clearcoatRoughnessMap:ge,dispersion:Q,iridescence:K,iridescenceMap:Ue,iridescenceThicknessMap:ke,sheen:be,sheenColorMap:ye,sheenRoughnessMap:Xe,specularMap:ze,specularColorMap:mt,specularIntensityMap:I,transmission:ce,transmissionMap:fe,thicknessMap:W,gradientMap:J,opaque:y.transparent===!1&&y.blending===bs&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:pe,alphaHash:Je,combine:y.combine,mapUv:ut&&m(y.map.channel),aoMapUv:tn&&m(y.aoMap.channel),lightMapUv:$e&&m(y.lightMap.channel),bumpMapUv:Qe&&m(y.bumpMap.channel),normalMapUv:Ie&&m(y.normalMap.channel),displacementMapUv:vt&&m(y.displacementMap.channel),emissiveMapUv:Ne&&m(y.emissiveMap.channel),metalnessMapUv:E&&m(y.metalnessMap.channel),roughnessMapUv:_&&m(y.roughnessMap.channel),anisotropyMapUv:me&&m(y.anisotropyMap.channel),clearcoatMapUv:et&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:ne&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&m(y.sheenRoughnessMap.channel),specularMapUv:ze&&m(y.specularMap.channel),specularColorMapUv:mt&&m(y.specularColorMap.channel),specularIntensityMapUv:I&&m(y.specularIntensityMap.channel),transmissionMapUv:fe&&m(y.transmissionMap.channel),thicknessMapUv:W&&m(y.thicknessMap.channel),alphaMapUv:he&&m(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ie||H),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(ut||he),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:F.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:qe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:qt,decodeVideoTexture:ut&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===St,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pn,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Rt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&y.extensions.multiDraw===!0||Ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function x(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const B in y.defines)b.push(B),b.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(S(b,y),w(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function S(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function w(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.alphaToCoverage&&o.enable(20),y.push(o.mask)}function D(y){const b=v[y.type];let B;if(b){const z=Rn[b];B=Nf.clone(z.uniforms)}else B=y.uniforms;return B}function T(y,b){let B;for(let z=0,F=h.length;z<F;z++){const k=h[z];if(k.cacheKey===b){B=k,++B.usedTimes;break}}return B===void 0&&(B=new K0(s,b,y,r),h.push(B)),B}function A(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function R(y){c.remove(y)}function X(){c.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:D,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:X}}function ey(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ty(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function sh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function rh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,v,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||ty),n.length>1&&n.sort(d||sh),i.length>1&&i.sort(d||sh)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function ny(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new rh,s.set(n,[a])):i>=r.length?(a=new rh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function iy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Oe};break;case"SpotLight":t={position:new C,direction:new C,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function sy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let ry=0;function ay(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function oy(s){const e=new iy,t=sy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const i=new C,r=new yt,a=new yt;function o(l){let h=0,u=0,d=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,S=0,w=0,D=0,T=0,A=0;l.sort(ay);for(let X=0,y=l.length;X<y;X++){const b=l[X],B=b.color,z=b.intensity,F=b.distance,k=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=B.r*z,u+=B.g*z,d+=B.b*z;else if(b.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(b.sh.coefficients[L],z);A++}else if(b.isDirectionalLight){const L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const $=b.shadow,O=t.get(b);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=b.shadow.matrix,x++}n.directional[f]=L,f++}else if(b.isSpotLight){const L=e.get(b);L.position.setFromMatrixPosition(b.matrixWorld),L.color.copy(B).multiplyScalar(z),L.distance=F,L.coneCos=Math.cos(b.angle),L.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),L.decay=b.decay,n.spot[v]=L;const $=b.shadow;if(b.map&&(n.spotLightMap[D]=b.map,D++,$.updateMatrices(b),b.castShadow&&T++),n.spotLightMatrix[v]=$.matrix,b.castShadow){const O=t.get(b);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=k,w++}v++}else if(b.isRectAreaLight){const L=e.get(b);L.color.copy(B).multiplyScalar(z),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=L,m++}else if(b.isPointLight){const L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),L.distance=b.distance,L.decay=b.decay,b.castShadow){const $=b.shadow,O=t.get(b);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,O.shadowCameraNear=$.camera.near,O.shadowCameraFar=$.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=b.shadow.matrix,S++}n.point[g]=L,g++}else if(b.isHemisphereLight){const L=e.get(b);L.skyColor.copy(b.color).multiplyScalar(z),L.groundColor.copy(b.groundColor).multiplyScalar(z),n.hemi[p]=L,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==S||R.numSpotShadows!==w||R.numSpotMaps!==D||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=w+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=S,R.numSpotShadows=w,R.numSpotMaps=D,R.numLightProbes=A,n.version=ry++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const S=l[p];if(S.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),u++}else if(S.isSpotLight){const w=n.spot[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const w=n.rectArea[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const w=n.hemi[v];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function ah(s){const e=new oy(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function ly(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new ah(s),e.set(i,[o])):r>=a.length?(o=new ah(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class cy extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hy extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`;function fy(s,e,t){let n=new $l;const i=new le,r=new le,a=new At,o=new cy({depthPacking:Vd}),c=new hy,l={},h=t.maxTextureSize,u={[vi]:en,[en]:vi,[Pn]:Pn},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:uy,fragmentShader:dy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new xe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let p=this.type;this.render=function(T,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const X=s.getRenderTarget(),y=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),B=s.state;B.setBlending(hi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const z=p!==Vn&&this.type===Vn,F=p===Vn&&this.type!==Vn;for(let k=0,L=T.length;k<L;k++){const $=T[k],O=$.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const ee=O.getFrameExtents();if(i.multiply(ee),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,O.mapSize.y=r.y)),O.map===null||z===!0||F===!0){const ie=this.type!==Vn?{minFilter:gn,magFilter:gn}:{};O.map!==null&&O.map.dispose(),O.map=new qi(i.x,i.y,ie),O.map.texture.name=$.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const Z=O.getViewportCount();for(let ie=0;ie<Z;ie++){const Te=O.getViewport(ie);a.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),B.viewport(a),O.updateMatrices($,ie),n=O.getFrustum(),w(A,R,O.camera,$,this.type)}O.isPointLightShadow!==!0&&this.type===Vn&&x(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(X,y,b)};function x(T,A){const R=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qi(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,R,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,R,f,v,null)}function S(T,A,R,X){let y=null;const b=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)y=b;else if(y=R.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=y.uuid,z=A.uuid;let F=l[B];F===void 0&&(F={},l[B]=F);let k=F[z];k===void 0&&(k=y.clone(),F[z]=k,A.addEventListener("dispose",D)),y=k}if(y.visible=A.visible,y.wireframe=A.wireframe,X===Vn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=s.properties.get(y);B.light=R}return y}function w(T,A,R,X,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const z=e.update(T),F=T.material;if(Array.isArray(F)){const k=z.groups;for(let L=0,$=k.length;L<$;L++){const O=k[L],ee=F[O.materialIndex];if(ee&&ee.visible){const Z=S(T,ee,X,y);T.onBeforeShadow(s,T,A,R,z,Z,O),s.renderBufferDirect(R,null,z,Z,T,O),T.onAfterShadow(s,T,A,R,z,Z,O)}}}else if(F.visible){const k=S(T,F,X,y);T.onBeforeShadow(s,T,A,R,z,k,null),s.renderBufferDirect(R,null,z,k,T,null),T.onAfterShadow(s,T,A,R,z,k,null)}}const B=T.children;for(let z=0,F=B.length;z<F;z++)w(B[z],A,R,X,y)}function D(T){T.target.removeEventListener("dispose",D);for(const R in l){const X=l[R],y=T.target.uuid;y in X&&(X[y].dispose(),delete X[y])}}}const py={[ko]:No,[Fo]:zo,[Oo]:Ho,[Rs]:Bo,[No]:ko,[zo]:Fo,[Ho]:Oo,[Bo]:Rs};function my(s){function e(){let I=!1;const fe=new At;let W=null;const J=new At(0,0,0,0);return{setMask:function(he){W!==he&&!I&&(s.colorMask(he,he,he,he),W=he)},setLocked:function(he){I=he},setClear:function(he,pe,Je,Rt,qt){qt===!0&&(he*=Rt,pe*=Rt,Je*=Rt),fe.set(he,pe,Je,Rt),J.equals(fe)===!1&&(s.clearColor(he,pe,Je,Rt),J.copy(fe))},reset:function(){I=!1,W=null,J.set(-1,0,0,0)}}}function t(){let I=!1,fe=!1,W=null,J=null,he=null;return{setReversed:function(pe){fe=pe},setTest:function(pe){pe?ve(s.DEPTH_TEST):de(s.DEPTH_TEST)},setMask:function(pe){W!==pe&&!I&&(s.depthMask(pe),W=pe)},setFunc:function(pe){if(fe&&(pe=py[pe]),J!==pe){switch(pe){case ko:s.depthFunc(s.NEVER);break;case No:s.depthFunc(s.ALWAYS);break;case Fo:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case Oo:s.depthFunc(s.EQUAL);break;case Bo:s.depthFunc(s.GEQUAL);break;case zo:s.depthFunc(s.GREATER);break;case Ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=pe}},setLocked:function(pe){I=pe},setClear:function(pe){he!==pe&&(s.clearDepth(pe),he=pe)},reset:function(){I=!1,W=null,J=null,he=null}}}function n(){let I=!1,fe=null,W=null,J=null,he=null,pe=null,Je=null,Rt=null,qt=null;return{setTest:function(nt){I||(nt?ve(s.STENCIL_TEST):de(s.STENCIL_TEST))},setMask:function(nt){fe!==nt&&!I&&(s.stencilMask(nt),fe=nt)},setFunc:function(nt,Kt,kn){(W!==nt||J!==Kt||he!==kn)&&(s.stencilFunc(nt,Kt,kn),W=nt,J=Kt,he=kn)},setOp:function(nt,Kt,kn){(pe!==nt||Je!==Kt||Rt!==kn)&&(s.stencilOp(nt,Kt,kn),pe=nt,Je=Kt,Rt=kn)},setLocked:function(nt){I=nt},setClear:function(nt){qt!==nt&&(s.clearStencil(nt),qt=nt)},reset:function(){I=!1,fe=null,W=null,J=null,he=null,pe=null,Je=null,Rt=null,qt=null}}}const i=new e,r=new t,a=new n,o=new WeakMap,c=new WeakMap;let l={},h={},u=new WeakMap,d=[],f=null,g=!1,v=null,m=null,p=null,x=null,S=null,w=null,D=null,T=new Oe(0,0,0),A=0,R=!1,X=null,y=null,b=null,B=null,z=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,L=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec($)[1]),k=L>=1):$.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=L>=2);let O=null,ee={};const Z=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Te=new At().fromArray(Z),qe=new At().fromArray(ie);function Y(I,fe,W,J){const he=new Uint8Array(4),pe=s.createTexture();s.bindTexture(I,pe),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<W;Je++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(fe+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return pe}const te={};te[s.TEXTURE_2D]=Y(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=Y(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=Y(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=Y(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ve(s.DEPTH_TEST),r.setFunc(Rs),$e(!1),Qe(pc),ve(s.CULL_FACE),P(hi);function ve(I){l[I]!==!0&&(s.enable(I),l[I]=!0)}function de(I){l[I]!==!1&&(s.disable(I),l[I]=!1)}function Be(I,fe){return h[I]!==fe?(s.bindFramebuffer(I,fe),h[I]=fe,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=fe),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function Pe(I,fe){let W=d,J=!1;if(I){W=u.get(fe),W===void 0&&(W=[],u.set(fe,W));const he=I.textures;if(W.length!==he.length||W[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Je=he.length;pe<Je;pe++)W[pe]=s.COLOR_ATTACHMENT0+pe;W.length=he.length,J=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,J=!0);J&&s.drawBuffers(W)}function Ke(I){return f!==I?(s.useProgram(I),f=I,!0):!1}const ut={[Fi]:s.FUNC_ADD,[gd]:s.FUNC_SUBTRACT,[yd]:s.FUNC_REVERSE_SUBTRACT};ut[vd]=s.MIN,ut[_d]=s.MAX;const je={[xd]:s.ZERO,[Sd]:s.ONE,[bd]:s.SRC_COLOR,[Io]:s.SRC_ALPHA,[Cd]:s.SRC_ALPHA_SATURATE,[Td]:s.DST_COLOR,[wd]:s.DST_ALPHA,[Md]:s.ONE_MINUS_SRC_COLOR,[Uo]:s.ONE_MINUS_SRC_ALPHA,[Ad]:s.ONE_MINUS_DST_COLOR,[Ed]:s.ONE_MINUS_DST_ALPHA,[Rd]:s.CONSTANT_COLOR,[Pd]:s.ONE_MINUS_CONSTANT_COLOR,[Ld]:s.CONSTANT_ALPHA,[Dd]:s.ONE_MINUS_CONSTANT_ALPHA};function P(I,fe,W,J,he,pe,Je,Rt,qt,nt){if(I===hi){g===!0&&(de(s.BLEND),g=!1);return}if(g===!1&&(ve(s.BLEND),g=!0),I!==md){if(I!==v||nt!==R){if((m!==Fi||S!==Fi)&&(s.blendEquation(s.FUNC_ADD),m=Fi,S=Fi),nt)switch(I){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mc:s.blendFunc(s.ONE,s.ONE);break;case gc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case gc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}p=null,x=null,w=null,D=null,T.set(0,0,0),A=0,v=I,R=nt}return}he=he||fe,pe=pe||W,Je=Je||J,(fe!==m||he!==S)&&(s.blendEquationSeparate(ut[fe],ut[he]),m=fe,S=he),(W!==p||J!==x||pe!==w||Je!==D)&&(s.blendFuncSeparate(je[W],je[J],je[pe],je[Je]),p=W,x=J,w=pe,D=Je),(Rt.equals(T)===!1||qt!==A)&&(s.blendColor(Rt.r,Rt.g,Rt.b,qt),T.copy(Rt),A=qt),v=I,R=!1}function tn(I,fe){I.side===Pn?de(s.CULL_FACE):ve(s.CULL_FACE);let W=I.side===en;fe&&(W=!W),$e(W),I.blending===bs&&I.transparent===!1?P(hi):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),i.setMask(I.colorWrite);const J=I.stencilWrite;a.setTest(J),J&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),vt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):de(s.SAMPLE_ALPHA_TO_COVERAGE)}function $e(I){X!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),X=I)}function Qe(I){I!==fd?(ve(s.CULL_FACE),I!==y&&(I===pc?s.cullFace(s.BACK):I===pd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):de(s.CULL_FACE),y=I}function Ie(I){I!==b&&(k&&s.lineWidth(I),b=I)}function vt(I,fe,W){I?(ve(s.POLYGON_OFFSET_FILL),(B!==fe||z!==W)&&(s.polygonOffset(fe,W),B=fe,z=W)):de(s.POLYGON_OFFSET_FILL)}function Ne(I){I?ve(s.SCISSOR_TEST):de(s.SCISSOR_TEST)}function E(I){I===void 0&&(I=s.TEXTURE0+F-1),O!==I&&(s.activeTexture(I),O=I)}function _(I,fe,W){W===void 0&&(O===null?W=s.TEXTURE0+F-1:W=O);let J=ee[W];J===void 0&&(J={type:void 0,texture:void 0},ee[W]=J),(J.type!==I||J.texture!==fe)&&(O!==W&&(s.activeTexture(W),O=W),s.bindTexture(I,fe||te[I]),J.type=I,J.texture=fe)}function H(){const I=ee[O];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ce(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function me(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ue(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ke(I){Te.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Te.copy(I))}function ye(I){qe.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),qe.copy(I))}function Xe(I,fe){let W=c.get(fe);W===void 0&&(W=new WeakMap,c.set(fe,W));let J=W.get(I);J===void 0&&(J=s.getUniformBlockIndex(fe,I.name),W.set(I,J))}function ze(I,fe){const J=c.get(fe).get(I);o.get(fe)!==J&&(s.uniformBlockBinding(fe,J,I.__bindingPointIndex),o.set(fe,J))}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},O=null,ee={},h={},u=new WeakMap,d=[],f=null,g=!1,v=null,m=null,p=null,x=null,S=null,w=null,D=null,T=new Oe(0,0,0),A=0,R=!1,X=null,y=null,b=null,B=null,z=null,Te.set(0,0,s.canvas.width,s.canvas.height),qe.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:ve,disable:de,bindFramebuffer:Be,drawBuffers:Pe,useProgram:Ke,setBlending:P,setMaterial:tn,setFlipSided:$e,setCullFace:Qe,setLineWidth:Ie,setPolygonOffset:vt,setScissorTest:Ne,activeTexture:E,bindTexture:_,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:Q,texImage2D:ge,texImage3D:Ue,updateUBOMapping:Xe,uniformBlockBinding:ze,texStorage2D:et,texStorage3D:ne,texSubImage2D:K,texSubImage3D:be,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:ke,viewport:ye,reset:mt}}function oh(s,e,t,n){const i=gy(n);switch(t){case su:return s*e;case au:return s*e;case ou:return s*e*2;case lu:return s*e/i.components*i.byteLength;case Fl:return s*e/i.components*i.byteLength;case cu:return s*e*2/i.components*i.byteLength;case Ol:return s*e*2/i.components*i.byteLength;case ru:return s*e*3/i.components*i.byteLength;case En:return s*e*4/i.components*i.byteLength;case Bl:return s*e*4/i.components*i.byteLength;case na:case ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Ko:return Math.max(s,16)*Math.max(e,8)/4;case Xo:case qo:return Math.max(s,8)*Math.max(e,8)/2;case jo:case Jo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case dl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case aa:case fl:case pl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hu:case ml:return Math.ceil(s/4)*Math.ceil(e/4)*8;case gl:case yl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gy(s){switch(s){case jn:case tu:return{byteLength:1,components:1};case ur:case nu:case vr:return{byteLength:2,components:1};case kl:case Nl:return{byteLength:2,components:4};case Yi:case Ul:case Wn:return{byteLength:4,components:1};case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function yy(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return f?new OffscreenCanvas(E,_):pa("canvas")}function v(E,_,H){let j=1;const Q=Ne(E);if((Q.width>H||Q.height>H)&&(j=H/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(j*Q.width),be=Math.floor(j*Q.height);u===void 0&&(u=g(K,be));const ce=_?g(K,be):u;return ce.width=K,ce.height=be,ce.getContext("2d").drawImage(E,0,0,K,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+be+")."),ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps&&E.minFilter!==gn&&E.minFilter!==bn}function p(E){s.generateMipmap(E)}function x(E,_,H,j,Q=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=_;if(_===s.RED&&(H===s.FLOAT&&(K=s.R32F),H===s.HALF_FLOAT&&(K=s.R16F),H===s.UNSIGNED_BYTE&&(K=s.R8)),_===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.R8UI),H===s.UNSIGNED_SHORT&&(K=s.R16UI),H===s.UNSIGNED_INT&&(K=s.R32UI),H===s.BYTE&&(K=s.R8I),H===s.SHORT&&(K=s.R16I),H===s.INT&&(K=s.R32I)),_===s.RG&&(H===s.FLOAT&&(K=s.RG32F),H===s.HALF_FLOAT&&(K=s.RG16F),H===s.UNSIGNED_BYTE&&(K=s.RG8)),_===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RG8UI),H===s.UNSIGNED_SHORT&&(K=s.RG16UI),H===s.UNSIGNED_INT&&(K=s.RG32UI),H===s.BYTE&&(K=s.RG8I),H===s.SHORT&&(K=s.RG16I),H===s.INT&&(K=s.RG32I)),_===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGB8UI),H===s.UNSIGNED_SHORT&&(K=s.RGB16UI),H===s.UNSIGNED_INT&&(K=s.RGB32UI),H===s.BYTE&&(K=s.RGB8I),H===s.SHORT&&(K=s.RGB16I),H===s.INT&&(K=s.RGB32I)),_===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),H===s.UNSIGNED_INT&&(K=s.RGBA32UI),H===s.BYTE&&(K=s.RGBA8I),H===s.SHORT&&(K=s.RGBA16I),H===s.INT&&(K=s.RGBA32I)),_===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),_===s.RGBA){const be=Q?ha:at.getTransfer(j);H===s.FLOAT&&(K=s.RGBA32F),H===s.HALF_FLOAT&&(K=s.RGBA16F),H===s.UNSIGNED_BYTE&&(K=be===St?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function S(E,_){let H;return E?_===null||_===Yi||_===Ds?H=s.DEPTH24_STENCIL8:_===Wn?H=s.DEPTH32F_STENCIL8:_===ur&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Yi||_===Ds?H=s.DEPTH_COMPONENT24:_===Wn?H=s.DEPTH_COMPONENT32F:_===ur&&(H=s.DEPTH_COMPONENT16),H}function w(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==gn&&E.minFilter!==bn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function D(E){const _=E.target;_.removeEventListener("dispose",D),A(_),_.isVideoTexture&&h.delete(_)}function T(E){const _=E.target;_.removeEventListener("dispose",T),X(_)}function A(E){const _=n.get(E);if(_.__webglInit===void 0)return;const H=E.source,j=d.get(H);if(j){const Q=j[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&R(E),Object.keys(j).length===0&&d.delete(H)}n.remove(E)}function R(E){const _=n.get(E);s.deleteTexture(_.__webglTexture);const H=E.source,j=d.get(H);delete j[_.__cacheKey],a.memory.textures--}function X(E){const _=n.get(E);if(E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let Q=0;Q<_.__webglFramebuffer[j].length;Q++)s.deleteFramebuffer(_.__webglFramebuffer[j][Q]);else s.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)s.deleteFramebuffer(_.__webglFramebuffer[j]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const H=E.textures;for(let j=0,Q=H.length;j<Q;j++){const K=n.get(H[j]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[j])}n.remove(E)}let y=0;function b(){y=0}function B(){const E=y;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),y+=1,E}function z(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function F(E,_){const H=n.get(E);if(E.isVideoTexture&&Ie(E),E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){const j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{qe(H,E,_);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+_)}function k(E,_){const H=n.get(E);if(E.version>0&&H.__version!==E.version){qe(H,E,_);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+_)}function L(E,_){const H=n.get(E);if(E.version>0&&H.__version!==E.version){qe(H,E,_);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+_)}function $(E,_){const H=n.get(E);if(E.version>0&&H.__version!==E.version){Y(H,E,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+_)}const O={[Wo]:s.REPEAT,[zi]:s.CLAMP_TO_EDGE,[$o]:s.MIRRORED_REPEAT},ee={[gn]:s.NEAREST,[Hd]:s.NEAREST_MIPMAP_NEAREST,[wr]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[Ha]:s.LINEAR_MIPMAP_NEAREST,[Hi]:s.LINEAR_MIPMAP_LINEAR},Z={[$d]:s.NEVER,[Jd]:s.ALWAYS,[Xd]:s.LESS,[uu]:s.LEQUAL,[Yd]:s.EQUAL,[jd]:s.GEQUAL,[qd]:s.GREATER,[Kd]:s.NOTEQUAL};function ie(E,_){if(_.type===Wn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===bn||_.magFilter===Ha||_.magFilter===wr||_.magFilter===Hi||_.minFilter===bn||_.minFilter===Ha||_.minFilter===wr||_.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,O[_.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,O[_.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,O[_.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,ee[_.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,ee[_.minFilter]),_.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Z[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===gn||_.minFilter!==wr&&_.minFilter!==Hi||_.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Te(E,_){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",D));const j=_.source;let Q=d.get(j);Q===void 0&&(Q={},d.set(j,Q));const K=z(_);if(K!==E.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[K].usedTimes++;const be=Q[E.__cacheKey];be!==void 0&&(Q[E.__cacheKey].usedTimes--,be.usedTimes===0&&R(_)),E.__cacheKey=K,E.__webglTexture=Q[K].texture}return H}function qe(E,_,H){let j=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=s.TEXTURE_3D);const Q=Te(E,_),K=_.source;t.bindTexture(j,E.__webglTexture,s.TEXTURE0+H);const be=n.get(K);if(K.version!==be.__version||Q===!0){t.activeTexture(s.TEXTURE0+H);const ce=at.getPrimaries(at.workingColorSpace),me=_.colorSpace===oi?null:at.getPrimaries(_.colorSpace),et=_.colorSpace===oi||ce===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ne=v(_.image,!1,i.maxTextureSize);ne=vt(_,ne);const ge=r.convert(_.format,_.colorSpace),Ue=r.convert(_.type);let ke=x(_.internalFormat,ge,Ue,_.colorSpace,_.isVideoTexture);ie(j,_);let ye;const Xe=_.mipmaps,ze=_.isVideoTexture!==!0,mt=be.__version===void 0||Q===!0,I=K.dataReady,fe=w(_,ne);if(_.isDepthTexture)ke=S(_.format===Is,_.type),mt&&(ze?t.texStorage2D(s.TEXTURE_2D,1,ke,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,ke,ne.width,ne.height,0,ge,Ue,null));else if(_.isDataTexture)if(Xe.length>0){ze&&mt&&t.texStorage2D(s.TEXTURE_2D,fe,ke,Xe[0].width,Xe[0].height);for(let W=0,J=Xe.length;W<J;W++)ye=Xe[W],ze?I&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ye.width,ye.height,ge,Ue,ye.data):t.texImage2D(s.TEXTURE_2D,W,ke,ye.width,ye.height,0,ge,Ue,ye.data);_.generateMipmaps=!1}else ze?(mt&&t.texStorage2D(s.TEXTURE_2D,fe,ke,ne.width,ne.height),I&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,ge,Ue,ne.data)):t.texImage2D(s.TEXTURE_2D,0,ke,ne.width,ne.height,0,ge,Ue,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ze&&mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,ke,Xe[0].width,Xe[0].height,ne.depth);for(let W=0,J=Xe.length;W<J;W++)if(ye=Xe[W],_.format!==En)if(ge!==null)if(ze){if(I)if(_.layerUpdates.size>0){const he=oh(ye.width,ye.height,_.format,_.type);for(const pe of _.layerUpdates){const Je=ye.data.subarray(pe*he/ye.data.BYTES_PER_ELEMENT,(pe+1)*he/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,pe,ye.width,ye.height,1,ge,Je,0,0)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ye.width,ye.height,ne.depth,ge,ye.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,ke,ye.width,ye.height,ne.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?I&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ye.width,ye.height,ne.depth,ge,Ue,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,W,ke,ye.width,ye.height,ne.depth,0,ge,Ue,ye.data)}else{ze&&mt&&t.texStorage2D(s.TEXTURE_2D,fe,ke,Xe[0].width,Xe[0].height);for(let W=0,J=Xe.length;W<J;W++)ye=Xe[W],_.format!==En?ge!==null?ze?I&&t.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,ye.width,ye.height,ge,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,W,ke,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?I&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ye.width,ye.height,ge,Ue,ye.data):t.texImage2D(s.TEXTURE_2D,W,ke,ye.width,ye.height,0,ge,Ue,ye.data)}else if(_.isDataArrayTexture)if(ze){if(mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,ke,ne.width,ne.height,ne.depth),I)if(_.layerUpdates.size>0){const W=oh(ne.width,ne.height,_.format,_.type);for(const J of _.layerUpdates){const he=ne.data.subarray(J*W/ne.data.BYTES_PER_ELEMENT,(J+1)*W/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,ge,Ue,he)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ue,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ke,ne.width,ne.height,ne.depth,0,ge,Ue,ne.data);else if(_.isData3DTexture)ze?(mt&&t.texStorage3D(s.TEXTURE_3D,fe,ke,ne.width,ne.height,ne.depth),I&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ue,ne.data)):t.texImage3D(s.TEXTURE_3D,0,ke,ne.width,ne.height,ne.depth,0,ge,Ue,ne.data);else if(_.isFramebufferTexture){if(mt)if(ze)t.texStorage2D(s.TEXTURE_2D,fe,ke,ne.width,ne.height);else{let W=ne.width,J=ne.height;for(let he=0;he<fe;he++)t.texImage2D(s.TEXTURE_2D,he,ke,W,J,0,ge,Ue,null),W>>=1,J>>=1}}else if(Xe.length>0){if(ze&&mt){const W=Ne(Xe[0]);t.texStorage2D(s.TEXTURE_2D,fe,ke,W.width,W.height)}for(let W=0,J=Xe.length;W<J;W++)ye=Xe[W],ze?I&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ge,Ue,ye):t.texImage2D(s.TEXTURE_2D,W,ke,ge,Ue,ye);_.generateMipmaps=!1}else if(ze){if(mt){const W=Ne(ne);t.texStorage2D(s.TEXTURE_2D,fe,ke,W.width,W.height)}I&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,Ue,ne)}else t.texImage2D(s.TEXTURE_2D,0,ke,ge,Ue,ne);m(_)&&p(j),be.__version=K.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Y(E,_,H){if(_.image.length!==6)return;const j=Te(E,_),Q=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+H);const K=n.get(Q);if(Q.version!==K.__version||j===!0){t.activeTexture(s.TEXTURE0+H);const be=at.getPrimaries(at.workingColorSpace),ce=_.colorSpace===oi?null:at.getPrimaries(_.colorSpace),me=_.colorSpace===oi||be===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const et=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!et&&!ne?ge[J]=v(_.image[J],!0,i.maxCubemapSize):ge[J]=ne?_.image[J].image:_.image[J],ge[J]=vt(_,ge[J]);const Ue=ge[0],ke=r.convert(_.format,_.colorSpace),ye=r.convert(_.type),Xe=x(_.internalFormat,ke,ye,_.colorSpace),ze=_.isVideoTexture!==!0,mt=K.__version===void 0||j===!0,I=Q.dataReady;let fe=w(_,Ue);ie(s.TEXTURE_CUBE_MAP,_);let W;if(et){ze&&mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Xe,Ue.width,Ue.height);for(let J=0;J<6;J++){W=ge[J].mipmaps;for(let he=0;he<W.length;he++){const pe=W[he];_.format!==En?ke!==null?ze?I&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,pe.width,pe.height,ke,pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,Xe,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,pe.width,pe.height,ke,ye,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,Xe,pe.width,pe.height,0,ke,ye,pe.data)}}}else{if(W=_.mipmaps,ze&&mt){W.length>0&&fe++;const J=Ne(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Xe,J.width,J.height)}for(let J=0;J<6;J++)if(ne){ze?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,ke,ye,ge[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xe,ge[J].width,ge[J].height,0,ke,ye,ge[J].data);for(let he=0;he<W.length;he++){const Je=W[he].image[J].image;ze?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,Je.width,Je.height,ke,ye,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,Xe,Je.width,Je.height,0,ke,ye,Je.data)}}else{ze?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ke,ye,ge[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xe,ke,ye,ge[J]);for(let he=0;he<W.length;he++){const pe=W[he];ze?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,ke,ye,pe.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,Xe,ke,ye,pe.image[J])}}}m(_)&&p(s.TEXTURE_CUBE_MAP),K.__version=Q.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function te(E,_,H,j,Q,K){const be=r.convert(H.format,H.colorSpace),ce=r.convert(H.type),me=x(H.internalFormat,be,ce,H.colorSpace);if(!n.get(_).__hasExternalTextures){const ne=Math.max(1,_.width>>K),ge=Math.max(1,_.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,me,ne,ge,_.depth,0,be,ce,null):t.texImage2D(Q,K,me,ne,ge,0,be,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),Qe(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Q,n.get(H).__webglTexture,0,$e(_)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Q,n.get(H).__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(E,_,H){if(s.bindRenderbuffer(s.RENDERBUFFER,E),_.depthBuffer){const j=_.depthTexture,Q=j&&j.isDepthTexture?j.type:null,K=S(_.stencilBuffer,Q),be=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=$e(_);Qe(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,K,_.width,_.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,K,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,K,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,E)}else{const j=_.textures;for(let Q=0;Q<j.length;Q++){const K=j[Q],be=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),me=x(K.internalFormat,be,ce,K.colorSpace),et=$e(_);H&&Qe(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,et,me,_.width,_.height):Qe(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,et,me,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,me,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function de(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),F(_.depthTexture,0);const j=n.get(_.depthTexture).__webglTexture,Q=$e(_);if(_.depthTexture.format===Ms)Qe(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(_.depthTexture.format===Is)Qe(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Be(E){const _=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const j=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=j}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");de(_.__webglFramebuffer,E)}else if(H){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=s.createRenderbuffer(),ve(_.__webglDepthbuffer[j],E,!1);else{const Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),ve(_.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(E,_,H){const j=n.get(E);_!==void 0&&te(j.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Be(E)}function Ke(E){const _=E.texture,H=n.get(E),j=n.get(_);E.addEventListener("dispose",T);const Q=E.textures,K=E.isWebGLCubeRenderTarget===!0,be=Q.length>1;if(be||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=_.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[ce]=[];for(let me=0;me<_.mipmaps.length;me++)H.__webglFramebuffer[ce][me]=s.createFramebuffer()}else H.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let ce=0;ce<_.mipmaps.length;ce++)H.__webglFramebuffer[ce]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(be)for(let ce=0,me=Q.length;ce<me;ce++){const et=n.get(Q[ce]);et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&Qe(E)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const me=Q[ce];H.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);const et=r.convert(me.format,me.colorSpace),ne=r.convert(me.type),ge=x(me.internalFormat,et,ne,me.colorSpace,E.isXRRenderTarget===!0),Ue=$e(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,ge,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,H.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ve(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),ie(s.TEXTURE_CUBE_MAP,_);for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0)for(let me=0;me<_.mipmaps.length;me++)te(H.__webglFramebuffer[ce][me],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,me);else te(H.__webglFramebuffer[ce],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(_)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ce=0,me=Q.length;ce<me;ce++){const et=Q[ce],ne=n.get(et);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),ie(s.TEXTURE_2D,et),te(H.__webglFramebuffer,E,et,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),m(et)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,j.__webglTexture),ie(ce,_),_.mipmaps&&_.mipmaps.length>0)for(let me=0;me<_.mipmaps.length;me++)te(H.__webglFramebuffer[me],E,_,s.COLOR_ATTACHMENT0,ce,me);else te(H.__webglFramebuffer,E,_,s.COLOR_ATTACHMENT0,ce,0);m(_)&&p(ce),t.unbindTexture()}E.depthBuffer&&Be(E)}function ut(E){const _=E.textures;for(let H=0,j=_.length;H<j;H++){const Q=_[H];if(m(Q)){const K=E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,be=n.get(Q).__webglTexture;t.bindTexture(K,be),p(K),t.unbindTexture()}}}const je=[],P=[];function tn(E){if(E.samples>0){if(Qe(E)===!1){const _=E.textures,H=E.width,j=E.height;let Q=s.COLOR_BUFFER_BIT;const K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=n.get(E),ce=_.length>1;if(ce)for(let me=0;me<_.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let me=0;me<_.length;me++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[me]);const et=n.get(_[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,et,0)}s.blitFramebuffer(0,0,H,j,0,0,H,j,Q,s.NEAREST),c===!0&&(je.length=0,P.length=0,je.push(s.COLOR_ATTACHMENT0+me),E.depthBuffer&&E.resolveDepthBuffer===!1&&(je.push(K),P.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let me=0;me<_.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,be.__webglColorRenderbuffer[me]);const et=n.get(_[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,et,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const _=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function $e(E){return Math.min(i.maxSamples,E.samples)}function Qe(E){const _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ie(E){const _=a.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function vt(E,_){const H=E.colorSpace,j=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==xi&&H!==oi&&(at.getTransfer(H)===St?(j!==En||Q!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}function Ne(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=b,this.setTexture2D=F,this.setTexture2DArray=k,this.setTexture3D=L,this.setTextureCube=$,this.rebindTextures=Pe,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Qe}function vy(s,e){function t(n,i=oi){let r;const a=at.getTransfer(i);if(n===jn)return s.UNSIGNED_BYTE;if(n===kl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return s.BYTE;if(n===nu)return s.SHORT;if(n===ur)return s.UNSIGNED_SHORT;if(n===Ul)return s.INT;if(n===Yi)return s.UNSIGNED_INT;if(n===Wn)return s.FLOAT;if(n===vr)return s.HALF_FLOAT;if(n===su)return s.ALPHA;if(n===ru)return s.RGB;if(n===En)return s.RGBA;if(n===au)return s.LUMINANCE;if(n===ou)return s.LUMINANCE_ALPHA;if(n===Ms)return s.DEPTH_COMPONENT;if(n===Is)return s.DEPTH_STENCIL;if(n===lu)return s.RED;if(n===Fl)return s.RED_INTEGER;if(n===cu)return s.RG;if(n===Ol)return s.RG_INTEGER;if(n===Bl)return s.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===Yo||n===qo||n===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Jo||n===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jo||n===Jo)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===aa||n===fl||n===pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===aa)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===ml||n===gl||n===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class _y extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Zt extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xy={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xy)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`;class My{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Yt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _i({vertexShader:Sy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wy extends Fs{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=new My,m=t.getContextAttributes();let p=null,x=null;const S=[],w=[],D=new le;let T=null;const A=new fn;A.layers.enable(1),A.viewport=new At;const R=new fn;R.layers.enable(2),R.viewport=new At;const X=[A,R],y=new _y;y.layers.enable(1),y.layers.enable(2);let b=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=S[Y];return te===void 0&&(te=new go,S[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=S[Y];return te===void 0&&(te=new go,S[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=S[Y];return te===void 0&&(te=new go,S[Y]=te),te.getHandSpace()};function z(Y){const te=w.indexOf(Y.inputSource);if(te===-1)return;const ve=S[te];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,l||a),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",k);for(let Y=0;Y<S.length;Y++){const te=w[Y];te!==null&&(w[Y]=null,S[Y].disconnect(te))}b=null,B=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,x=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",F),i.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(D),i.renderState.layers===void 0){const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new qi(f.framebufferWidth,f.framebufferHeight,{format:En,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,ve=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?Is:Ms,ve=m.stencil?Ds:Yi);const Be={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Be),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new qi(d.textureWidth,d.textureHeight,{format:En,type:jn,depthTexture:new Mu(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),qe.setContext(i),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(Y){for(let te=0;te<Y.removed.length;te++){const ve=Y.removed[te],de=w.indexOf(ve);de>=0&&(w[de]=null,S[de].disconnect(ve))}for(let te=0;te<Y.added.length;te++){const ve=Y.added[te];let de=w.indexOf(ve);if(de===-1){for(let Pe=0;Pe<S.length;Pe++)if(Pe>=w.length){w.push(ve),de=Pe;break}else if(w[Pe]===null){w[Pe]=ve,de=Pe;break}if(de===-1)break}const Be=S[de];Be&&Be.connect(ve)}}const L=new C,$=new C;function O(Y,te,ve){L.setFromMatrixPosition(te.matrixWorld),$.setFromMatrixPosition(ve.matrixWorld);const de=L.distanceTo($),Be=te.projectionMatrix.elements,Pe=ve.projectionMatrix.elements,Ke=Be[14]/(Be[10]-1),ut=Be[14]/(Be[10]+1),je=(Be[9]+1)/Be[5],P=(Be[9]-1)/Be[5],tn=(Be[8]-1)/Be[0],$e=(Pe[8]+1)/Pe[0],Qe=Ke*tn,Ie=Ke*$e,vt=de/(-tn+$e),Ne=vt*-tn;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ne),Y.translateZ(vt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Be[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const E=Ke+vt,_=ut+vt,H=Qe-Ne,j=Ie+(de-Ne),Q=je*ut/_*E,K=P*ut/_*E;Y.projectionMatrix.makePerspective(H,j,Q,K,E,_),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ee(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let te=Y.near,ve=Y.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),y.near=R.near=A.near=te,y.far=R.far=A.far=ve,(b!==y.near||B!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,B=y.far);const de=Y.parent,Be=y.cameras;ee(y,de);for(let Pe=0;Pe<Be.length;Pe++)ee(Be[Pe],de);Be.length===2?O(y,A,R):y.projectionMatrix.copy(A.projectionMatrix),Z(Y,y,de)};function Z(Y,te,ve){ve===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=dr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ie=null;function Te(Y,te){if(h=te.getViewerPose(l||a),g=te,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let de=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,de=!0);for(let Pe=0;Pe<ve.length;Pe++){const Ke=ve[Pe];let ut=null;if(f!==null)ut=f.getViewport(Ke);else{const P=u.getViewSubImage(d,Ke);ut=P.viewport,Pe===0&&(e.setRenderTargetTextures(x,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(x))}let je=X[Pe];je===void 0&&(je=new fn,je.layers.enable(Pe),je.viewport=new At,X[Pe]=je),je.matrix.fromArray(Ke.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Ke.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ut.x,ut.y,ut.width,ut.height),Pe===0&&(y.matrix.copy(je.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),de===!0&&y.cameras.push(je)}const Be=i.enabledFeatures;if(Be&&Be.includes("depth-sensing")){const Pe=u.getDepthInformation(ve[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(e,Pe,i.renderState)}}for(let ve=0;ve<S.length;ve++){const de=w[ve],Be=S[ve];de!==null&&Be!==void 0&&Be.update(de,te,l||a)}ie&&ie(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const qe=new Su;qe.setAnimationLoop(Te),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}}const Ci=new An,Ey=new yt;function Ty(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,vu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,S,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),S=x.envMap,w=x.envMapRotation;S&&(m.envMap.value=S,Ci.copy(w),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(Ci)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ay(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){const w=S.program;n.uniformBlockBinding(x,w)}function l(x,S){let w=i[x.id];w===void 0&&(g(x),w=h(x),i[x.id]=w,x.addEventListener("dispose",m));const D=S.program;n.updateUBOMapping(x,D);const T=e.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){const S=u();x.__bindingPointIndex=S;const w=s.createBuffer(),D=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,D,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,w),w}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const S=i[x.id],w=x.uniforms,D=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,A=w.length;T<A;T++){const R=Array.isArray(w[T])?w[T]:[w[T]];for(let X=0,y=R.length;X<y;X++){const b=R[X];if(f(b,T,X,D)===!0){const B=b.__offset,z=Array.isArray(b.value)?b.value:[b.value];let F=0;for(let k=0;k<z.length;k++){const L=z[k],$=v(L);typeof L=="number"||typeof L=="boolean"?(b.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,B+F,b.__data)):L.isMatrix3?(b.__data[0]=L.elements[0],b.__data[1]=L.elements[1],b.__data[2]=L.elements[2],b.__data[3]=0,b.__data[4]=L.elements[3],b.__data[5]=L.elements[4],b.__data[6]=L.elements[5],b.__data[7]=0,b.__data[8]=L.elements[6],b.__data[9]=L.elements[7],b.__data[10]=L.elements[8],b.__data[11]=0):(L.toArray(b.__data,F),F+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,S,w,D){const T=x.value,A=S+"_"+w;if(D[A]===void 0)return typeof T=="number"||typeof T=="boolean"?D[A]=T:D[A]=T.clone(),!0;{const R=D[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return D[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(x){const S=x.uniforms;let w=0;const D=16;for(let A=0,R=S.length;A<R;A++){const X=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,b=X.length;y<b;y++){const B=X[y],z=Array.isArray(B.value)?B.value:[B.value];for(let F=0,k=z.length;F<k;F++){const L=z[F],$=v(L),O=w%D,ee=O%$.boundary,Z=O+ee;w+=ee,Z!==0&&D-Z<$.storage&&(w+=D-Z),B.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=w,w+=$.storage}}}const T=w%D;return T>0&&(w+=D-T),x.__size=w,x.__cache={},this}function v(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function m(x){const S=x.target;S.removeEventListener("dispose",m);const w=a.indexOf(S.__bindingPointIndex);a.splice(w,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Cy{constructor(e={}){const{canvas:t=mf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const p=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this.toneMapping=ui,this.toneMappingExposure=1;const S=this;let w=!1,D=0,T=0,A=null,R=-1,X=null;const y=new At,b=new At;let B=null;const z=new Oe(0);let F=0,k=t.width,L=t.height,$=1,O=null,ee=null;const Z=new At(0,0,k,L),ie=new At(0,0,k,L);let Te=!1;const qe=new $l;let Y=!1,te=!1;const ve=new yt,de=new yt,Be=new C,Pe=new At,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function je(){return A===null?$:1}let P=n;function tn(M,U){return t.getContext(M,U)}try{const M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dl}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",pe,!1),P===null){const U="webgl2";if(P=tn(U,M),P===null)throw tn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let $e,Qe,Ie,vt,Ne,E,_,H,j,Q,K,be,ce,me,et,ne,ge,Ue,ke,ye,Xe,ze,mt,I;function fe(){$e=new Ig(P),$e.init(),ze=new vy(P,$e),Qe=new Ag(P,$e,e,ze),Ie=new my(P),Qe.reverseDepthBuffer&&Ie.buffers.depth.setReversed(!0),vt=new Ng(P),Ne=new ey,E=new yy(P,$e,Ie,Ne,Qe,ze,vt),_=new Rg(S),H=new Dg(S),j=new Vf(P),mt=new Eg(P,j),Q=new Ug(P,j,vt,mt),K=new Og(P,Q,j,vt),ke=new Fg(P,Qe,E),ne=new Cg(Ne),be=new Q0(S,_,H,$e,Qe,mt,ne),ce=new Ty(S,Ne),me=new ny,et=new ly($e),Ue=new wg(S,_,H,Ie,K,d,c),ge=new fy(S,K,Qe),I=new Ay(P,vt,Qe,Ie),ye=new Tg(P,$e,vt),Xe=new kg(P,$e,vt),vt.programs=be.programs,S.capabilities=Qe,S.extensions=$e,S.properties=Ne,S.renderLists=me,S.shadowMap=ge,S.state=Ie,S.info=vt}fe();const W=new wy(S,P);this.xr=W,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const M=$e.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=$e.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(M){M!==void 0&&($=M,this.setSize(k,L,!1))},this.getSize=function(M){return M.set(k,L)},this.setSize=function(M,U,G=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=M,L=U,t.width=Math.floor(M*$),t.height=Math.floor(U*$),G===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(k*$,L*$).floor()},this.setDrawingBufferSize=function(M,U,G){k=M,L=U,$=G,t.width=Math.floor(M*G),t.height=Math.floor(U*G),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(y)},this.getViewport=function(M){return M.copy(Z)},this.setViewport=function(M,U,G,V){M.isVector4?Z.set(M.x,M.y,M.z,M.w):Z.set(M,U,G,V),Ie.viewport(y.copy(Z).multiplyScalar($).round())},this.getScissor=function(M){return M.copy(ie)},this.setScissor=function(M,U,G,V){M.isVector4?ie.set(M.x,M.y,M.z,M.w):ie.set(M,U,G,V),Ie.scissor(b.copy(ie).multiplyScalar($).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(M){Ie.setScissorTest(Te=M)},this.setOpaqueSort=function(M){O=M},this.setTransparentSort=function(M){ee=M},this.getClearColor=function(M){return M.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(M=!0,U=!0,G=!0){let V=0;if(M){let N=!1;if(A!==null){const se=A.texture.format;N=se===Bl||se===Ol||se===Fl}if(N){const se=A.texture.type,ue=se===jn||se===Yi||se===ur||se===Ds||se===kl||se===Nl,_e=Ue.getClearColor(),Se=Ue.getClearAlpha(),Re=_e.r,Le=_e.g,Me=_e.b;ue?(f[0]=Re,f[1]=Le,f[2]=Me,f[3]=Se,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=Re,g[1]=Le,g[2]=Me,g[3]=Se,P.clearBufferiv(P.COLOR,0,g))}else V|=P.COLOR_BUFFER_BIT}U&&(V|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),me.dispose(),et.dispose(),Ne.dispose(),_.dispose(),H.dispose(),K.dispose(),mt.dispose(),I.dispose(),be.dispose(),W.dispose(),W.removeEventListener("sessionstart",ac),W.removeEventListener("sessionend",oc),bi.stop()};function J(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const M=vt.autoReset,U=ge.enabled,G=ge.autoUpdate,V=ge.needsUpdate,N=ge.type;fe(),vt.autoReset=M,ge.enabled=U,ge.autoUpdate=G,ge.needsUpdate=V,ge.type=N}function pe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Je(M){const U=M.target;U.removeEventListener("dispose",Je),Rt(U)}function Rt(M){qt(M),Ne.remove(M)}function qt(M){const U=Ne.get(M).programs;U!==void 0&&(U.forEach(function(G){be.releaseProgram(G)}),M.isShaderMaterial&&be.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,G,V,N,se){U===null&&(U=Ke);const ue=N.isMesh&&N.matrixWorld.determinant()<0,_e=cd(M,U,G,V,N);Ie.setMaterial(V,ue);let Se=G.index,Re=1;if(V.wireframe===!0){if(Se=Q.getWireframeAttribute(G),Se===void 0)return;Re=2}const Le=G.drawRange,Me=G.attributes.position;let lt=Le.start*Re,_t=(Le.start+Le.count)*Re;se!==null&&(lt=Math.max(lt,se.start*Re),_t=Math.min(_t,(se.start+se.count)*Re)),Se!==null?(lt=Math.max(lt,0),_t=Math.min(_t,Se.count)):Me!=null&&(lt=Math.max(lt,0),_t=Math.min(_t,Me.count));const Et=_t-lt;if(Et<0||Et===1/0)return;mt.setup(N,V,_e,G,Se);let nn,st=ye;if(Se!==null&&(nn=j.get(Se),st=Xe,st.setIndex(nn)),N.isMesh)V.wireframe===!0?(Ie.setLineWidth(V.wireframeLinewidth*je()),st.setMode(P.LINES)):st.setMode(P.TRIANGLES);else if(N.isLine){let Ee=V.linewidth;Ee===void 0&&(Ee=1),Ie.setLineWidth(Ee*je()),N.isLineSegments?st.setMode(P.LINES):N.isLineLoop?st.setMode(P.LINE_LOOP):st.setMode(P.LINE_STRIP)}else N.isPoints?st.setMode(P.POINTS):N.isSprite&&st.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)st.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))st.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ee=N._multiDrawStarts,Ot=N._multiDrawCounts,rt=N._multiDrawCount,vn=Se?j.get(Se).bytesPerElement:1,Ji=Ne.get(V).currentProgram.getUniforms();for(let sn=0;sn<rt;sn++)Ji.setValue(P,"_gl_DrawID",sn),st.render(Ee[sn]/vn,Ot[sn])}else if(N.isInstancedMesh)st.renderInstances(lt,Et,N.count);else if(G.isInstancedBufferGeometry){const Ee=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ot=Math.min(G.instanceCount,Ee);st.renderInstances(lt,Et,Ot)}else st.render(lt,Et)};function nt(M,U,G){M.transparent===!0&&M.side===Pn&&M.forceSinglePass===!1?(M.side=en,M.needsUpdate=!0,Mr(M,U,G),M.side=vi,M.needsUpdate=!0,Mr(M,U,G),M.side=Pn):Mr(M,U,G)}this.compile=function(M,U,G=null){G===null&&(G=M),m=et.get(G),m.init(U),x.push(m),G.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),M!==G&&M.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const V=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const se=N.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){const _e=se[ue];nt(_e,G,N),V.add(_e)}else nt(se,G,N),V.add(se)}),x.pop(),m=null,V},this.compileAsync=function(M,U,G=null){const V=this.compile(M,U,G);return new Promise(N=>{function se(){if(V.forEach(function(ue){Ne.get(ue).currentProgram.isReady()&&V.delete(ue)}),V.size===0){N(M);return}setTimeout(se,10)}$e.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Kt=null;function kn(M){Kt&&Kt(M)}function ac(){bi.stop()}function oc(){bi.start()}const bi=new Su;bi.setAnimationLoop(kn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(M){Kt=M,W.setAnimationLoop(M),M===null?bi.stop():bi.start()},W.addEventListener("sessionstart",ac),W.addEventListener("sessionend",oc),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,U,A),m=et.get(M,x.length),m.init(U),x.push(m),de.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),qe.setFromProjectionMatrix(de),te=this.localClippingEnabled,Y=ne.init(this.clippingPlanes,te),v=me.get(M,p.length),v.init(),p.push(v),W.enabled===!0&&W.isPresenting===!0){const se=S.xr.getDepthSensingMesh();se!==null&&Fa(se,U,-1/0,S.sortObjects)}Fa(M,U,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(O,ee),ut=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,ut&&Ue.addToRenderList(v,M),this.info.render.frame++,Y===!0&&ne.beginShadows();const G=m.state.shadowsArray;ge.render(G,M,U),Y===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=v.opaque,N=v.transmissive;if(m.setupLights(),U.isArrayCamera){const se=U.cameras;if(N.length>0)for(let ue=0,_e=se.length;ue<_e;ue++){const Se=se[ue];cc(V,N,M,Se)}ut&&Ue.render(M);for(let ue=0,_e=se.length;ue<_e;ue++){const Se=se[ue];lc(v,M,Se,Se.viewport)}}else N.length>0&&cc(V,N,M,U),ut&&Ue.render(M),lc(v,M,U);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),M.isScene===!0&&M.onAfterRender(S,M,U),mt.resetDefaultState(),R=-1,X=null,x.pop(),x.length>0?(m=x[x.length-1],Y===!0&&ne.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Fa(M,U,G,V){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||qe.intersectsSprite(M)){V&&Pe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(de);const ue=K.update(M),_e=M.material;_e.visible&&v.push(M,ue,_e,G,Pe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||qe.intersectsObject(M))){const ue=K.update(M),_e=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pe.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Pe.copy(ue.boundingSphere.center)),Pe.applyMatrix4(M.matrixWorld).applyMatrix4(de)),Array.isArray(_e)){const Se=ue.groups;for(let Re=0,Le=Se.length;Re<Le;Re++){const Me=Se[Re],lt=_e[Me.materialIndex];lt&&lt.visible&&v.push(M,ue,lt,G,Pe.z,Me)}}else _e.visible&&v.push(M,ue,_e,G,Pe.z,null)}}const se=M.children;for(let ue=0,_e=se.length;ue<_e;ue++)Fa(se[ue],U,G,V)}function lc(M,U,G,V){const N=M.opaque,se=M.transmissive,ue=M.transparent;m.setupLightsView(G),Y===!0&&ne.setGlobalState(S.clippingPlanes,G),V&&Ie.viewport(y.copy(V)),N.length>0&&br(N,U,G),se.length>0&&br(se,U,G),ue.length>0&&br(ue,U,G),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function cc(M,U,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new qi(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?vr:jn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const se=m.state.transmissionRenderTarget[V.id],ue=V.viewport||y;se.setSize(ue.z,ue.w);const _e=S.getRenderTarget();S.setRenderTarget(se),S.getClearColor(z),F=S.getClearAlpha(),F<1&&S.setClearColor(16777215,.5),S.clear(),ut&&Ue.render(G);const Se=S.toneMapping;S.toneMapping=ui;const Re=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),Y===!0&&ne.setGlobalState(S.clippingPlanes,V),br(M,G,V),E.updateMultisampleRenderTarget(se),E.updateRenderTargetMipmap(se),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Me=0,lt=U.length;Me<lt;Me++){const _t=U[Me],Et=_t.object,nn=_t.geometry,st=_t.material,Ee=_t.group;if(st.side===Pn&&Et.layers.test(V.layers)){const Ot=st.side;st.side=en,st.needsUpdate=!0,hc(Et,G,V,nn,st,Ee),st.side=Ot,st.needsUpdate=!0,Le=!0}}Le===!0&&(E.updateMultisampleRenderTarget(se),E.updateRenderTargetMipmap(se))}S.setRenderTarget(_e),S.setClearColor(z,F),Re!==void 0&&(V.viewport=Re),S.toneMapping=Se}function br(M,U,G){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,se=M.length;N<se;N++){const ue=M[N],_e=ue.object,Se=ue.geometry,Re=V===null?ue.material:V,Le=ue.group;_e.layers.test(G.layers)&&hc(_e,U,G,Se,Re,Le)}}function hc(M,U,G,V,N,se){M.onBeforeRender(S,U,G,V,N,se),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(S,U,G,V,M,se),N.transparent===!0&&N.side===Pn&&N.forceSinglePass===!1?(N.side=en,N.needsUpdate=!0,S.renderBufferDirect(G,U,V,N,M,se),N.side=vi,N.needsUpdate=!0,S.renderBufferDirect(G,U,V,N,M,se),N.side=Pn):S.renderBufferDirect(G,U,V,N,M,se),M.onAfterRender(S,U,G,V,N,se)}function Mr(M,U,G){U.isScene!==!0&&(U=Ke);const V=Ne.get(M),N=m.state.lights,se=m.state.shadowsArray,ue=N.state.version,_e=be.getParameters(M,N.state,se,U,G),Se=be.getProgramCacheKey(_e);let Re=V.programs;V.environment=M.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(M.isMeshStandardMaterial?H:_).get(M.envMap||V.environment),V.envMapRotation=V.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Re===void 0&&(M.addEventListener("dispose",Je),Re=new Map,V.programs=Re);let Le=Re.get(Se);if(Le!==void 0){if(V.currentProgram===Le&&V.lightsStateVersion===ue)return dc(M,_e),Le}else _e.uniforms=be.getUniforms(M),M.onBeforeCompile(_e,S),Le=be.acquireProgram(_e,Se),Re.set(Se,Le),V.uniforms=_e.uniforms;const Me=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Me.clippingPlanes=ne.uniform),dc(M,_e),V.needsLights=ud(M),V.lightsStateVersion=ue,V.needsLights&&(Me.ambientLightColor.value=N.state.ambient,Me.lightProbe.value=N.state.probe,Me.directionalLights.value=N.state.directional,Me.directionalLightShadows.value=N.state.directionalShadow,Me.spotLights.value=N.state.spot,Me.spotLightShadows.value=N.state.spotShadow,Me.rectAreaLights.value=N.state.rectArea,Me.ltc_1.value=N.state.rectAreaLTC1,Me.ltc_2.value=N.state.rectAreaLTC2,Me.pointLights.value=N.state.point,Me.pointLightShadows.value=N.state.pointShadow,Me.hemisphereLights.value=N.state.hemi,Me.directionalShadowMap.value=N.state.directionalShadowMap,Me.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Me.spotShadowMap.value=N.state.spotShadowMap,Me.spotLightMatrix.value=N.state.spotLightMatrix,Me.spotLightMap.value=N.state.spotLightMap,Me.pointShadowMap.value=N.state.pointShadowMap,Me.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Le,V.uniformsList=null,Le}function uc(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=la.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function dc(M,U){const G=Ne.get(M);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function cd(M,U,G,V,N){U.isScene!==!0&&(U=Ke),E.resetTextureUnits();const se=U.fog,ue=V.isMeshStandardMaterial?U.environment:null,_e=A===null?S.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xi,Se=(V.isMeshStandardMaterial?H:_).get(V.envMap||ue),Re=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Le=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Me=!!G.morphAttributes.position,lt=!!G.morphAttributes.normal,_t=!!G.morphAttributes.color;let Et=ui;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Et=S.toneMapping);const nn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,st=nn!==void 0?nn.length:0,Ee=Ne.get(V),Ot=m.state.lights;if(Y===!0&&(te===!0||M!==X)){const hn=M===X&&V.id===R;ne.setState(V,M,hn)}let rt=!1;V.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Ot.state.version||Ee.outputColorSpace!==_e||N.isBatchedMesh&&Ee.batching===!1||!N.isBatchedMesh&&Ee.batching===!0||N.isBatchedMesh&&Ee.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ee.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ee.instancing===!1||!N.isInstancedMesh&&Ee.instancing===!0||N.isSkinnedMesh&&Ee.skinning===!1||!N.isSkinnedMesh&&Ee.skinning===!0||N.isInstancedMesh&&Ee.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ee.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ee.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ee.instancingMorph===!1&&N.morphTexture!==null||Ee.envMap!==Se||V.fog===!0&&Ee.fog!==se||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ne.numPlanes||Ee.numIntersection!==ne.numIntersection)||Ee.vertexAlphas!==Re||Ee.vertexTangents!==Le||Ee.morphTargets!==Me||Ee.morphNormals!==lt||Ee.morphColors!==_t||Ee.toneMapping!==Et||Ee.morphTargetsCount!==st)&&(rt=!0):(rt=!0,Ee.__version=V.version);let vn=Ee.currentProgram;rt===!0&&(vn=Mr(V,U,N));let Ji=!1,sn=!1,Oa=!1;const Ct=vn.getUniforms(),ei=Ee.uniforms;if(Ie.useProgram(vn.program)&&(Ji=!0,sn=!0,Oa=!0),V.id!==R&&(R=V.id,sn=!0),Ji||X!==M){Qe.reverseDepthBuffer?(ve.copy(M.projectionMatrix),yf(ve),vf(ve),Ct.setValue(P,"projectionMatrix",ve)):Ct.setValue(P,"projectionMatrix",M.projectionMatrix),Ct.setValue(P,"viewMatrix",M.matrixWorldInverse);const hn=Ct.map.cameraPosition;hn!==void 0&&hn.setValue(P,Be.setFromMatrixPosition(M.matrixWorld)),Qe.logarithmicDepthBuffer&&Ct.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ct.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),X!==M&&(X=M,sn=!0,Oa=!0)}if(N.isSkinnedMesh){Ct.setOptional(P,N,"bindMatrix"),Ct.setOptional(P,N,"bindMatrixInverse");const hn=N.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ct.setValue(P,"boneTexture",hn.boneTexture,E))}N.isBatchedMesh&&(Ct.setOptional(P,N,"batchingTexture"),Ct.setValue(P,"batchingTexture",N._matricesTexture,E),Ct.setOptional(P,N,"batchingIdTexture"),Ct.setValue(P,"batchingIdTexture",N._indirectTexture,E),Ct.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&Ct.setValue(P,"batchingColorTexture",N._colorsTexture,E));const Ba=G.morphAttributes;if((Ba.position!==void 0||Ba.normal!==void 0||Ba.color!==void 0)&&ke.update(N,G,vn),(sn||Ee.receiveShadow!==N.receiveShadow)&&(Ee.receiveShadow=N.receiveShadow,Ct.setValue(P,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ei.envMap.value=Se,ei.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(ei.envMapIntensity.value=U.environmentIntensity),sn&&(Ct.setValue(P,"toneMappingExposure",S.toneMappingExposure),Ee.needsLights&&hd(ei,Oa),se&&V.fog===!0&&ce.refreshFogUniforms(ei,se),ce.refreshMaterialUniforms(ei,V,$,L,m.state.transmissionRenderTarget[M.id]),la.upload(P,uc(Ee),ei,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(la.upload(P,uc(Ee),ei,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ct.setValue(P,"center",N.center),Ct.setValue(P,"modelViewMatrix",N.modelViewMatrix),Ct.setValue(P,"normalMatrix",N.normalMatrix),Ct.setValue(P,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const hn=V.uniformsGroups;for(let za=0,dd=hn.length;za<dd;za++){const fc=hn[za];I.update(fc,vn),I.bind(fc,vn)}}return vn}function hd(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function ud(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(M,U,G){Ne.get(M.texture).__webglTexture=U,Ne.get(M.depthTexture).__webglTexture=G;const V=Ne.get(M);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){const G=Ne.get(M);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,G=0){A=M,D=U,T=G;let V=!0,N=null,se=!1,ue=!1;if(M){const Se=Ne.get(M);if(Se.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Se.__webglFramebuffer===void 0)E.setupRenderTarget(M);else if(Se.__hasExternalTextures)E.rebindTextures(M,Ne.get(M.texture).__webglTexture,Ne.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Me=M.depthTexture;if(Se.__boundDepthTexture!==Me){if(Me!==null&&Ne.has(Me)&&(M.width!==Me.image.width||M.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(M)}}const Re=M.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ue=!0);const Le=Ne.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?N=Le[U][G]:N=Le[U],se=!0):M.samples>0&&E.useMultisampledRTT(M)===!1?N=Ne.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?N=Le[G]:N=Le,y.copy(M.viewport),b.copy(M.scissor),B=M.scissorTest}else y.copy(Z).multiplyScalar($).floor(),b.copy(ie).multiplyScalar($).floor(),B=Te;if(Ie.bindFramebuffer(P.FRAMEBUFFER,N)&&V&&Ie.drawBuffers(M,N),Ie.viewport(y),Ie.scissor(b),Ie.setScissorTest(B),se){const Se=Ne.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,G)}else if(ue){const Se=Ne.get(M.texture),Re=U||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.__webglTexture,G||0,Re)}R=-1},this.readRenderTargetPixels=function(M,U,G,V,N,se,ue){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){Ie.bindFramebuffer(P.FRAMEBUFFER,_e);try{const Se=M.texture,Re=Se.format,Le=Se.type;if(!Qe.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-V&&G>=0&&G<=M.height-N&&P.readPixels(U,G,V,N,ze.convert(Re),ze.convert(Le),se)}finally{const Se=A!==null?Ne.get(A).__webglFramebuffer:null;Ie.bindFramebuffer(P.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(M,U,G,V,N,se,ue){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){const Se=M.texture,Re=Se.format,Le=Se.type;if(!Qe.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-V&&G>=0&&G<=M.height-N){Ie.bindFramebuffer(P.FRAMEBUFFER,_e);const Me=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Me),P.bufferData(P.PIXEL_PACK_BUFFER,se.byteLength,P.STREAM_READ),P.readPixels(U,G,V,N,ze.convert(Re),ze.convert(Le),0);const lt=A!==null?Ne.get(A).__webglFramebuffer:null;Ie.bindFramebuffer(P.FRAMEBUFFER,lt);const _t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gf(P,_t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Me),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,se),P.deleteBuffer(Me),P.deleteSync(_t),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,G=0){M.isTexture!==!0&&(oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);const V=Math.pow(2,-G),N=Math.floor(M.image.width*V),se=Math.floor(M.image.height*V),ue=U!==null?U.x:0,_e=U!==null?U.y:0;E.setTexture2D(M,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,ue,_e,N,se),Ie.unbindTexture()},this.copyTextureToTexture=function(M,U,G=null,V=null,N=0){M.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,M=arguments[1],U=arguments[2],N=arguments[3]||0,G=null);let se,ue,_e,Se,Re,Le;G!==null?(se=G.max.x-G.min.x,ue=G.max.y-G.min.y,_e=G.min.x,Se=G.min.y):(se=M.image.width,ue=M.image.height,_e=0,Se=0),V!==null?(Re=V.x,Le=V.y):(Re=0,Le=0);const Me=ze.convert(U.format),lt=ze.convert(U.type);E.setTexture2D(U,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const _t=P.getParameter(P.UNPACK_ROW_LENGTH),Et=P.getParameter(P.UNPACK_IMAGE_HEIGHT),nn=P.getParameter(P.UNPACK_SKIP_PIXELS),st=P.getParameter(P.UNPACK_SKIP_ROWS),Ee=P.getParameter(P.UNPACK_SKIP_IMAGES),Ot=M.isCompressedTexture?M.mipmaps[N]:M.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Ot.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ot.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,_e),P.pixelStorei(P.UNPACK_SKIP_ROWS,Se),M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,N,Re,Le,se,ue,Me,lt,Ot.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,N,Re,Le,Ot.width,Ot.height,Me,Ot.data):P.texSubImage2D(P.TEXTURE_2D,N,Re,Le,se,ue,Me,lt,Ot),P.pixelStorei(P.UNPACK_ROW_LENGTH,_t),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Et),P.pixelStorei(P.UNPACK_SKIP_PIXELS,nn),P.pixelStorei(P.UNPACK_SKIP_ROWS,st),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ee),N===0&&U.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),Ie.unbindTexture()},this.copyTextureToTexture3D=function(M,U,G=null,V=null,N=0){M.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,M=arguments[2],U=arguments[3],N=arguments[4]||0);let se,ue,_e,Se,Re,Le,Me,lt,_t;const Et=M.isCompressedTexture?M.mipmaps[N]:M.image;G!==null?(se=G.max.x-G.min.x,ue=G.max.y-G.min.y,_e=G.max.z-G.min.z,Se=G.min.x,Re=G.min.y,Le=G.min.z):(se=Et.width,ue=Et.height,_e=Et.depth,Se=0,Re=0,Le=0),V!==null?(Me=V.x,lt=V.y,_t=V.z):(Me=0,lt=0,_t=0);const nn=ze.convert(U.format),st=ze.convert(U.type);let Ee;if(U.isData3DTexture)E.setTexture3D(U,0),Ee=P.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)E.setTexture2DArray(U,0),Ee=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const Ot=P.getParameter(P.UNPACK_ROW_LENGTH),rt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),vn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ji=P.getParameter(P.UNPACK_SKIP_ROWS),sn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Et.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Et.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Se),P.pixelStorei(P.UNPACK_SKIP_ROWS,Re),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Le),M.isDataTexture||M.isData3DTexture?P.texSubImage3D(Ee,N,Me,lt,_t,se,ue,_e,nn,st,Et.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Ee,N,Me,lt,_t,se,ue,_e,nn,Et.data):P.texSubImage3D(Ee,N,Me,lt,_t,se,ue,_e,nn,st,Et),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ot),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,rt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,vn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ji),P.pixelStorei(P.UNPACK_SKIP_IMAGES,sn),N===0&&U.generateMipmaps&&P.generateMipmap(Ee),Ie.unbindTexture()},this.initRenderTarget=function(M){Ne.get(M).__webglFramebuffer===void 0&&E.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?E.setTextureCube(M,0):M.isData3DTexture?E.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?E.setTexture2DArray(M,0):E.setTexture2D(M,0),Ie.unbindTexture()},this.resetState=function(){D=0,T=0,A=null,Ie.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Hl?"display-p3":"srgb",t.unpackColorSpace=at.workingColorSpace===wa?"display-p3":"srgb"}}class Yl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new Yl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ry extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Py{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gt=new C;class ma{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ma(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Cu extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ds;const Xs=new C,fs=new C,ps=new C,ms=new le,Ys=new le,Ru=new yt,$r=new C,qs=new C,Xr=new C,lh=new le,yo=new le,ch=new le;class Ly extends It{constructor(e=new Cu){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Py(t,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new ma(n,3,0,!1)),ds.setAttribute("uv",new ma(n,2,3,!1))}this.geometry=ds,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),Ru.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Yr($r.set(-.5,-.5,0),ps,a,fs,i,r),Yr(qs.set(.5,-.5,0),ps,a,fs,i,r),Yr(Xr.set(.5,.5,0),ps,a,fs,i,r),lh.set(0,0),yo.set(1,0),ch.set(1,1);let o=e.ray.intersectTriangle($r,qs,Xr,!1,Xs);if(o===null&&(Yr(qs.set(-.5,.5,0),ps,a,fs,i,r),yo.set(0,1),o=e.ray.intersectTriangle($r,Xr,qs,!1,Xs),o===null))return;const c=e.ray.origin.distanceTo(Xs);c<e.near||c>e.far||t.push({distance:c,point:Xs.clone(),uv:pn.getInterpolation(Xs,$r,qs,Xr,lh,yo,ch,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Yr(s,e,t,n,i,r){ms.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ys.x=r*ms.x-i*ms.y,Ys.y=i*ms.x+r*ms.y):Ys.copy(ms),s.copy(e),s.x+=Ys.x,s.y+=Ys.y,s.applyMatrix4(Ru)}class Pu extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ga=new C,ya=new C,hh=new yt,Ks=new Vl,qr=new Ea,vo=new C,uh=new C;class Dy extends It{constructor(e=new Bt,t=new Pu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ga.fromBufferAttribute(t,i-1),ya.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ga.distanceTo(ya);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;hh.copy(i).invert(),Ks.copy(e.ray).applyMatrix4(hh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){const p=h.getX(v),x=h.getX(v+1),S=Kr(this,e,Ks,c,p,x);S&&t.push(S)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Kr(this,e,Ks,c,v,m);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){const p=Kr(this,e,Ks,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Kr(this,e,Ks,c,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Kr(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(ga.fromBufferAttribute(a,i),ya.fromBufferAttribute(a,r),t.distanceSqToSegment(ga,ya,vo,uh)>n)return;vo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(vo);if(!(c<e.near||c>e.far))return{distance:c,point:uh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const dh=new C,fh=new C;class Iy extends Dy{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)dh.fromBufferAttribute(t,i),fh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dh.distanceTo(fh);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class or extends Yt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new le:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new C,i=[],r=[],a=[],o=new C,c=new yt;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ft(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ft(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ql extends Un{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Uy extends ql{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Kl(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const jr=new C,_o=new Kl,xo=new Kl,So=new Kl;class ky extends Un{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(jr.subVectors(i[0],i[1]).add(i[0]),l=jr);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(jr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=jr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),_o.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),xo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),So.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(_o.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),xo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),So.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(_o.calc(c),xo.calc(c),So.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ph(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Ny(s,e){const t=1-s;return t*t*e}function Fy(s,e){return 2*(1-s)*s*e}function Oy(s,e){return s*s*e}function lr(s,e,t,n){return Ny(s,e)+Fy(s,t)+Oy(s,n)}function By(s,e){const t=1-s;return t*t*t*e}function zy(s,e){const t=1-s;return 3*t*t*s*e}function Hy(s,e){return 3*(1-s)*s*s*e}function Gy(s,e){return s*s*s*e}function cr(s,e,t,n,i){return By(s,e)+zy(s,t)+Hy(s,n)+Gy(s,i)}class Lu extends Un{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,i.x,r.x,a.x,o.x),cr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vy extends Un{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,i.x,r.x,a.x,o.x),cr(e,i.y,r.y,a.y,o.y),cr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Du extends Un{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wy extends Un{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iu extends Un{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(lr(e,i.x,r.x,a.x),lr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $y extends Un{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(lr(e,i.x,r.x,a.x),lr(e,i.y,r.y,a.y),lr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uu extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(ph(o,c.x,l.x,h.x,u.x),ph(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new le().fromArray(i))}return this}}var mh=Object.freeze({__proto__:null,ArcCurve:Uy,CatmullRomCurve3:ky,CubicBezierCurve:Lu,CubicBezierCurve3:Vy,EllipseCurve:ql,LineCurve:Du,LineCurve3:Wy,QuadraticBezierCurve:Iu,QuadraticBezierCurve3:$y,SplineCurve:Uu});class Xy extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new mh[i.type]().fromJSON(i))}return this}}class Yy extends Xy{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Du(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Iu(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new Lu(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Uu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){const l=new ql(e,t,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class jl extends Bt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ft(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,u=new C,d=new le,f=new C,g=new C,v=new C;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){const S=n+x*h*i,w=Math.sin(S),D=Math.cos(S);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*w,u.y=e[T].y,u.z=e[T].x*D,a.push(u.x,u.y,u.z),d.x=x/t,d.y=T/(e.length-1),o.push(d.x,d.y);const A=c[3*T+0]*w,R=c[3*T+1],X=c[3*T+0]*D;l.push(A,R,X)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){const w=S+x*e.length,D=w,T=w+e.length,A=w+e.length+1,R=w+1;r.push(D,T,R),r.push(A,R,T)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jl(e.points,e.segments,e.phiStart,e.phiLength)}}class Jl extends jl{constructor(e=1,t=1,n=4,i=8){const r=new Yy;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Jl(e.radius,e.length,e.capSegments,e.radialSegments)}}class Aa extends Bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new C,h=new le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bt extends Bt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function x(){const w=new C,D=new C;let T=0;const A=(t-e)/n;for(let R=0;R<=r;R++){const X=[],y=R/r,b=y*(t-e)+e;for(let B=0;B<=i;B++){const z=B/i,F=z*c+o,k=Math.sin(F),L=Math.cos(F);D.x=b*k,D.y=-y*n+m,D.z=b*L,u.push(D.x,D.y,D.z),w.set(k,A,L).normalize(),d.push(w.x,w.y,w.z),f.push(z,1-y),X.push(g++)}v.push(X)}for(let R=0;R<i;R++)for(let X=0;X<r;X++){const y=v[X][R],b=v[X+1][R],B=v[X+1][R+1],z=v[X][R+1];e>0&&(h.push(y,b,z),T+=3),t>0&&(h.push(b,B,z),T+=3)}l.addGroup(p,T,0),p+=T}function S(w){const D=g,T=new le,A=new C;let R=0;const X=w===!0?e:t,y=w===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const b=g;for(let B=0;B<=i;B++){const F=B/i*c+o,k=Math.cos(F),L=Math.sin(F);A.x=X*L,A.y=m*y,A.z=X*k,u.push(A.x,A.y,A.z),d.push(0,y,0),T.x=k*.5+.5,T.y=L*.5*y+.5,f.push(T.x,T.y),g++}for(let B=0;B<i;B++){const z=D+B,F=b+B;w===!0?h.push(F,F+1,z):h.push(F+1,F,z),R+=3}l.addGroup(p,R,w===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ca extends bt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ca(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ra extends Bt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const S=new C,w=new C,D=new C;for(let T=0;T<t.length;T+=3)f(t[T+0],S),f(t[T+1],w),f(t[T+2],D),c(S,w,D,x)}function c(x,S,w,D){const T=D+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const X=x.clone().lerp(w,R/T),y=S.clone().lerp(w,R/T),b=T-R;for(let B=0;B<=b;B++)B===0&&R===T?A[R][B]=X:A[R][B]=X.clone().lerp(y,B/b)}for(let R=0;R<T;R++)for(let X=0;X<2*(T-R)-1;X++){const y=Math.floor(X/2);X%2===0?(d(A[R][y+1]),d(A[R+1][y]),d(A[R][y])):(d(A[R][y+1]),d(A[R+1][y+1]),d(A[R+1][y]))}}function l(x){const S=new C;for(let w=0;w<r.length;w+=3)S.x=r[w+0],S.y=r[w+1],S.z=r[w+2],S.normalize().multiplyScalar(x),r[w+0]=S.x,r[w+1]=S.y,r[w+2]=S.z}function h(){const x=new C;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];const w=m(x)/2/Math.PI+.5,D=p(x)/Math.PI+.5;a.push(w,1-D)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const S=a[x+0],w=a[x+2],D=a[x+4],T=Math.max(S,w,D),A=Math.min(S,w,D);T>.9&&A<.1&&(S<.2&&(a[x+0]+=1),w<.2&&(a[x+2]+=1),D<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,S){const w=x*3;S.x=e[w+0],S.y=e[w+1],S.z=e[w+2]}function g(){const x=new C,S=new C,w=new C,D=new C,T=new le,A=new le,R=new le;for(let X=0,y=0;X<r.length;X+=9,y+=6){x.set(r[X+0],r[X+1],r[X+2]),S.set(r[X+3],r[X+4],r[X+5]),w.set(r[X+6],r[X+7],r[X+8]),T.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),R.set(a[y+4],a[y+5]),D.copy(x).add(S).add(w).divideScalar(3);const b=m(D);v(T,y+0,x,b),v(A,y+2,S,b),v(R,y+4,w,b)}}function v(x,S,w,D){D<0&&x.x===1&&(a[S]=x.x-1),w.x===0&&w.z===0&&(a[S]=D/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ra(e.vertices,e.indices,e.radius,e.details)}}class Zl extends Ra{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zl(e.radius,e.detail)}}class Ql extends Ra{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ql(e.radius,e.detail)}}class Pa extends Bt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=e;const d=(t-e)/i,f=new C,g=new le;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const x=p+m,S=x,w=x+n+1,D=x+n+2,T=x+1;o.push(S,w,T),o.push(w,D,T)}}this.setIndex(o),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wt extends Bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new C,d=new C,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],S=p/n;let w=0;p===0&&a===0?w=.5/t:p===n&&c===Math.PI&&(w=-.5/t);for(let D=0;D<=t;D++){const T=D/t;u.x=-e*Math.cos(i+T*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(i+T*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+w,1-S),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const S=h[p][x+1],w=h[p][x],D=h[p+1][x],T=h[p+1][x+1];(p!==0||a>0)&&f.push(S,w,T),(p!==n-1||c<Math.PI)&&f.push(w,D,T)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ec extends Bt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,x=(i+1)*f+g;a.push(v,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ec(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class qy extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ze extends Si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ku extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ky extends ku{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const bo=new yt,gh=new C,yh=new C;class jy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $l,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(gh),yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yh),t.updateMatrixWorld(),bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Jy extends jy{constructor(){super(new bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zy extends ku{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Jy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Qy{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=vh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function vh(){return performance.now()}const _h=new yt;class Nu{constructor(e,t,n=0,i=1/0){this.ray=new Vl(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _h.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(e,t=!0,n=[]){return xl(e,this,n,t),n.sort(xh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)xl(e[i],this,n,t);return n.sort(xh),n}}function xh(s,e){return s.distance-e.distance}function xl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)xl(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);const Sl="v2.7 web playtest",Ki=["#4d3020","#734a30","#946645","#b8855c","#ddb08f","#f2cdb0"],Gi=["#141010","#4d2e14","#bf8c40","#80191a","#d9d9d9"],Sh=["Short","Afro","Long","Buzz","Braids","Bun"],dn=[{id:"royal",cat:"track",name:"DEGESH Royal Blue tracksuit",suit:"#1a38d9",piping:"#ffffff",price:0,rep:0},{id:"black",cat:"track",name:"DEGESH Jet Black tracksuit",suit:"#121214",piping:"#ffffff",price:3500,rep:3},{id:"cream",cat:"track",name:"DEGESH Cream tracksuit",suit:"#ede3cc",piping:"#262626",price:4500,rep:4},{id:"forest",cat:"track",name:"DEGESH Forest tracksuit",suit:"#215933",piping:"#f2d966",price:5e3,rep:5},{id:"red",cat:"track",name:"DEGESH Red Drop (limited)",suit:"#b8141a",piping:"#ffffff",price:8e3,rep:8},{id:"hd-black",cat:"hoodie",name:"DEGESH Hoodie, Black",suit:"#18181b",piping:"#ffcf3d",price:2800,rep:2},{id:"hd-grey",cat:"hoodie",name:"DEGESH Hoodie, Grey Marl",suit:"#8f949c",piping:"#1a38d9",price:2800,rep:2},{id:"hd-sand",cat:"hoodie",name:"DEGESH Hoodie, Sand",suit:"#c9b48f",piping:"#262626",price:3e3,rep:3},{id:"hd-pink",cat:"hoodie",name:"DEGESH Hoodie, Bubblegum",suit:"#f2a1c0",piping:"#ffffff",price:3200,rep:3},{id:"tee-white",cat:"tee",name:"DEGESH Logo Tee, White",suit:"#f4f4f4",piping:"#1a38d9",price:1500,rep:1},{id:"tee-black",cat:"tee",name:"DEGESH Logo Tee, Black",suit:"#141414",piping:"#ffffff",price:1500,rep:1},{id:"tee-blue",cat:"tee",name:"DEGESH Royal Tee",suit:"#1a38d9",piping:"#ffffff",price:1800,rep:2},{id:"cap-black",cat:"cap",name:"DEGESH Cap, Black",suit:"#111111",price:1200,rep:1},{id:"cap-blue",cat:"cap",name:"DEGESH Cap, Royal",suit:"#1a38d9",price:1200,rep:1},{id:"cap-red",cat:"cap",name:"DEGESH Cap, Red",suit:"#b8141a",price:1400,rep:2},{id:"tr-white",cat:"shoes",name:"Court trainers, White",suit:"#fafafa",price:4500,rep:3},{id:"tr-black",cat:"shoes",name:"Triple Black runners",suit:"#151515",price:5e3,rep:3},{id:"tr-red",cat:"shoes",name:"Runner Red",suit:"#c8102e",price:5500,rep:4},{id:"tr-gold",cat:"shoes",name:"DEGESH Gold trainers (limited)",suit:"#e0b030",price:8500,rep:6},{id:"hd-pumpkin",cat:"hoodie",name:"DEGESH Pumpkin Hoodie (Halloween drop)",suit:"#e8741c",piping:"#121214",price:3500,rep:6,event:"halloween"},{id:"track-ice",cat:"track",name:"DEGESH Ice tracksuit (Winter Ball drop)",suit:"#cfe3f2",piping:"#1a38d9",price:7e3,rep:9,event:"winterball"},{id:"tee-summer",cat:"tee",name:"DEGESH Sunset Tee (Summer Ball drop)",suit:"#ff7a59",piping:"#ffffff",price:2500,rep:5,event:"summerball"},{id:"cap-fresh",cat:"cap",name:"DEGESH Freshers Cap (Freshers Fair drop)",suit:"#39d98a",price:1e3,rep:3,event:"freshersfair"}],bl=[{id:"track",name:"Tracksuits",icon:"🧥"},{id:"hoodie",name:"Hoodies",icon:"👕"},{id:"tee",name:"T-shirts",icon:"👚"},{id:"cap",name:"Caps",icon:"🧢"},{id:"shoes",name:"Trainers",icon:"👟"}],ev=["track","hoodie","tee"],li=[{id:"halls",name:"Halls (shared flat)",rent:14e3,sleepStress:-10},{id:"studio",name:"Studio flat",rent:19e3,sleepStress:-22,deposit:15e3},{id:"house",name:"Shared house with mates",rent:12e3,sleepStress:-16,deposit:1e4}],Jr={LoanDrop:{income:!0,max:3e5,cap:3e5},JobWage:{income:!0,max:1e4,cap:2e4},HustleProfit:{income:!0,max:15e3,cap:3e4},Business:{income:!0,max:2e4,cap:4e4},MissionReward:{income:!0,max:2e4,cap:4e4},Food:{income:!1,max:2e3},Rent:{income:!1,max:1e5},Social:{income:!1,max:5e3},Fine:{income:!1,max:1e4},Shop:{income:!1,max:2e4},Grant:{income:!0,max:2e4,cap:2e4},Gift:{income:!0,max:5e3,cap:5e3},Invest:{income:!1,max:5e5}},tv=5e3,Zr=15e4,fi=[{day:1,start:9,hours:2,module:"Intro to Uni Life"},{day:2,start:11,hours:2,module:"Academic Writing"},{day:3,start:10,hours:2,module:"Group Project Lab"},{day:4,start:14,hours:2,module:"Statistics"},{day:5,start:9,hours:2,module:"Seminar"}],pi={Lecture:{name:"Attend your lecture",hours:2,needsLecture:!0,stats:{grades:6,energy:-10,stress:2},done:"You made it to the lecture. Grades +6"},LibraryStudy:{name:"Study in the library (2h)",hours:2,open:[8,23],stats:{grades:3,energy:-10,stress:4},done:"Two hours of revision. Grades +3"},SUHangout:{name:"Hang out at the SU bar",hours:2,open:[12,24],stats:{energy:-8,rep:6,stress:-10},money:{type:"Social",amount:1200},done:"Good night with the flat. Rep +6, Stress -10"},JoinSociety:{name:"Sign up to a society",hours:1,open:[12,20],perDay:1,stats:{rep:5,stress:-4},money:{type:"Social",amount:500},done:"Signed up to the Afrobeats Dance Society. Rep +5"},Gym:{name:"Work out",hours:1,open:[6,22],perDay:1,stats:{energy:-12,rep:1,stress:-15,hygiene:-20},money:{type:"Shop",amount:300},done:"Good session. Stress -15"},BakeryShift:{name:"Work a bakery shift (4h)",hours:4,open:[6,20],perDay:1,stats:{energy:-20,stress:5,hunger:-10},money:{type:"JobWage",amount:5e3},done:"Shift done. +£50"},MealDeal:{name:"Grab a meal deal",hours:.25,open:[7,23],perDay:3,stats:{energy:15,hunger:35},money:{type:"Food",amount:400},done:"Meal deal secured. Energy +15"},PartySupplies:{name:"Buy party supplies",hours:.25,open:[8,23],perDay:1,money:{type:"Shop",amount:1500},done:"Crisps, cups and a speaker. Sorted."},DegeshShift:{name:"Work a DEGESH pop-up shift (3h)",hours:3,open:[10,19],perDay:1,stats:{energy:-15,rep:4,stress:3},money:{type:"JobWage",amount:4e3},done:"Shift at the DEGESH pop-up done. +£40, Rep +4"},TrainerFlip:{name:"Flip a pair of trainers",hours:1,open:[10,20],perDay:1,stats:{rep:2,stress:6},money:{type:"HustleProfit",amount:3500},done:"Sold them on. +£35 profit",fail:{chance:.25,money:{type:"Shop",amount:3e3},stats:{rep:-4,stress:10},text:"They were fakes. -£30 and your Rep takes a hit."}},HostParty:{name:"Host a flat party",hours:3,open:[20,24],perDay:1,stats:{energy:-20,rep:15,stress:-15,heat:20,hygiene:-15},done:"The flat party went off. Rep +15, Heat +20",fail:{chance:.25,stats:{stress:10,heat:35},text:"Noise complaint. Security shut it down. Heat +35"}},PrankRivals:{name:"Prank the rival flat",hours:.5,open:[18,24],perDay:1,stats:{energy:-5,rep:8,stress:-5,heat:25},done:"Clingfilmed their kitchen door. Rep +8, Heat +25",fail:{chance:.3,stats:{rep:-4,stress:8,heat:45},text:"Caught in the act. Security have your name. Heat +45"}},Coursework:{name:"Work on your coursework (2h)",hours:2,open:[8,23],needsAssignment:!0,tags:["LibraryStudy"],stats:{energy:-10,stress:5},done:"Coursework session done."},Revise:{name:"Revise for exams (2h)",hours:2,open:[8,23],needsRevision:!0,tags:["LibraryStudy"],stats:{grades:2,energy:-10,stress:6},done:"Revision session done. Grades +2"},LibraryJob:{name:"Library assistant shift (2h)",hours:2,open:[9,21],perDay:1,stats:{energy:-8,rep:1},money:{type:"JobWage",amount:2800},done:"Shelves stacked. +£28"},Vending:{name:"Crisps and a fizzy drink",hours:.1,perDay:3,stats:{energy:8,hunger:15},money:{type:"Food",amount:180},done:"Clunk. Snack acquired. Energy +8"},Groceries:{name:"Buy groceries (4 meals)",hours:.25,open:[7,23],perDay:2,groceries:4,money:{type:"Food",amount:800},done:"Pasta, rice, eggs, noodles. 4 meals sorted. Cook them in your flat kitchen."},Cook:{name:"Cook a meal in the flat kitchen",hours:.75,open:[6,24],perDay:3,needsGroceries:!0,stats:{hunger:50,energy:8,stress:-4},done:"Home-cooked jollof. Hunger sorted, and cheaper than the canteen."},Shower:{name:"Have a shower",hours:.25,perDay:3,stats:{hygiene:100,stress:-3},done:"Fresh. Hygiene full."},Laundry:{name:"Do your laundry (1h)",hours:1,open:[7,23],perDay:1,stats:{hygiene:15,rep:2},money:{type:"Shop",amount:300},done:"Clean clothes for the week. Rep +2"},Tutor:{name:"Meet your personal tutor",hours:1,open:[13,16],days:[2,4],perWeek:1,stats:{grades:4,stress:-6},done:"Your tutor went through your feedback. Grades +4"},TripLondon:{name:"Day out in Central London (6h)",hours:6,open:[7,17],perDay:1,tags:["Train"],stats:{energy:-18,rep:6,stress:-20,hunger:-15},money:{type:"Social",amount:1600},done:"Museums, Oxford Street and a bus selfie. Rep +6, Stress -20"},VisitHome:{name:"Go home and see Mum (back tomorrow)",hours:22,open:[8,18],perWeek:1,tags:["Train"],stats:{energy:40,stress:-40,hunger:100,hygiene:100},money:{type:"Social",amount:2500},done:"Home cooking, clean laundry, and Mum slipped you £40. Stress -40"},TripBrighton:{name:"Brighton beach day (8h)",hours:8,open:[7,14],perDay:1,tags:["Train"],stats:{energy:-15,rep:5,stress:-30,hygiene:-10,hunger:-10},money:{type:"Social",amount:2e3},done:"Chips on the pier and a sunburn. Stress -30"},InternshipDay:{name:"Internship day in the City (Fri, 7h)",hours:7,open:[7,11],days:[5],perWeek:1,needsFlag:"internship",stats:{energy:-20,rep:5,stress:6,grades:2},money:{type:"JobWage",amount:9e3},done:"A day in a real office. +£90, Rep +5, and it looks great on your CV."},HomeStudy:{name:"Study at your desk (2h)",hours:2,perDay:2,needsDecor:"lamp",stats:{grades:3,energy:-8,stress:3},done:"Quiet study under your new lamp. Grades +3"},PlayGames:{name:"Play games on the console (1h)",hours:1,perDay:3,needsDecor:"console",stats:{stress:-15,energy:-3},done:"One more game... Stress -15"},CanteenBreakfast:{name:"Full English breakfast",hours:.5,open:[7,11],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-2,hunger:50},money:{type:"Food",amount:350},done:"Proper breakfast. Energy +25"},CanteenLunch:{name:"Hot lunch: jollof rice and chicken",hours:.5,open:[11,15],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-3,hunger:55},money:{type:"Food",amount:450},done:"Jollof was elite today. Energy +25"},CanteenDinner:{name:"Dinner: pasta bake",hours:.5,open:[17,21],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-2,hunger:55},money:{type:"Food",amount:400},done:"Fed. Energy +25"},CanteenShift:{name:"Canteen shift (3h)",hours:3,open:[11,20],perDay:1,stats:{energy:-15,stress:4,hunger:15},money:{type:"JobWage",amount:4500},done:"Served 200 portions of chips. +£45"},Wellbeing:{name:"Talk to the wellbeing team",hours:1,open:[9,17],perDay:1,stats:{stress:-25},done:"That helped. Stress -25"},Careers:{name:"CV workshop with careers",hours:1,open:[10,16],perDay:1,stats:{rep:3,grades:1,energy:-4},done:"Your CV looks sharp now. Rep +3"},Football:{name:"Five-a-side football",hours:1.5,open:[16,22],perDay:1,stats:{energy:-15,rep:4,stress:-18,hygiene:-25},money:{type:"Social",amount:300},done:"Bagged a hat-trick (allegedly). Rep +4, Stress -18"},TeamTraining:{name:"Train with the uni team",hours:1.5,open:[7,10],perDay:1,stats:{energy:-12,rep:3,stress:-8,hygiene:-20},done:"Early training done. Rep +3"},SitExam:{name:"Sit your exam (2h)",hours:2,needsExam:!0,stats:{energy:-12,stress:8},done:"Exam done. Pens down."},TownRestaurant:{name:"Waiter shift at a restaurant (5h incl. bus)",hours:5,open:[12,19],perDay:1,tags:["Town"],stats:{energy:-25,stress:6},money:{type:"JobWage",amount:7e3},done:"Good tips tonight. +£70"},Club:{name:"Night out at a club (4h incl. bus)",hours:4,open:[21,24],perDay:1,tags:["Town"],stats:{energy:-25,rep:12,stress:-15,heat:5,hygiene:-20},money:{type:"Social",amount:2500},done:"What a night. Rep +12",fail:{chance:.15,money:{type:"Social",amount:2e3},stats:{stress:8},text:"You lost your card in the club and paid for a taxi home. -£20"}},Cinema:{name:"Cinema trip (3h incl. bus)",hours:3,open:[12,23],perDay:1,tags:["Town"],stats:{energy:-6,stress:-18,rep:2},money:{type:"Social",amount:1100},done:"Good film. Stress -18"},ChickenShop:{name:"Late-night chicken and chips (1h incl. bus)",hours:1,open:[18,24],perDay:2,tags:["Town"],stats:{energy:20,stress:-3,hunger:45},money:{type:"Food",amount:550},done:"Wings and chips. Energy +20"},Bowling:{name:"Bowling with the flat (2.5h incl. bus)",hours:2.5,open:[14,24],perDay:1,tags:["Town"],stats:{energy:-8,rep:4,stress:-12},money:{type:"Social",amount:1200},done:"Strike! Rep +4, Stress -12"},Market:{name:"Big food shop at the market (2h incl. bus)",hours:2,open:[8,19],perDay:1,tags:["Town"],stats:{energy:5,stress:-4,hunger:10},money:{type:"Food",amount:1800},groceries:6,done:"Fridge stocked: 6 meals of groceries. Cook them in your flat kitchen."}},dt=[{id:"halls",name:"Halls",x:-28,z:-24,w:20,d:12,h:9,colour:"#a35a44",roof:"#5b3a33",door:[-28,-15],actions:["Sleep","HostParty","Housing"],blurb:"Home. Sleep, host parties, sort your accommodation."},{id:"lecture",inside:!0,name:"Lecture Block",x:28,z:-24,w:26,d:14,h:13,colour:"#b8bcc2",roof:"#6d737a",door:[28,-14.5],actions:["Lecture"],blurb:"Your lectures. Check the timetable on your phone."},{id:"su",name:"Students' Union",x:-28,z:24,w:18,d:14,h:7,colour:"#6e4ba6",roof:"#3e2a63",door:[-28,15.5],actions:["SUHangout","JoinSociety"],blurb:"The SU bar and the societies stall."},{id:"gym",name:"Uni Gym",x:-8,z:26,w:10,d:8,h:6,colour:"#3f8a99",roof:"#25525c",door:[-8,20.5],actions:["Gym"],blurb:"The cheapest way to de-stress."},{id:"bakery",name:"Bakery",x:13,z:25,w:8,d:8,h:5,colour:"#e0c08f",roof:"#9a5b34",door:[13,19.5],actions:["BakeryShift"],blurb:"Hiring. £50 a shift."},{id:"shop",name:"Corner Shop",x:24,z:25,w:8,d:8,h:5,colour:"#d9d2bf",roof:"#2f6b46",door:[24,19.5],actions:["MealDeal","Groceries","PartySupplies"],blurb:"Meal deals, groceries and party supplies."},{id:"degesh",name:"DEGESH Pop-up",x:35,z:25,w:9,d:8,h:5,colour:"#1a38d9",roof:"#0e1a66",door:[35,19.5],actions:["DegeshShop","DegeshShift","TrainerFlip"],blurb:"Fresh fits, shifts and the resale table."},{id:"hub",name:"Hustle Hub",x:47,z:25,w:9,d:8,h:6,colour:"#f2b630",roof:"#7a5410",door:[47,19.5],actions:["Businesses"],blurb:"Buy businesses and property that pay you every day."},{id:"library",name:"Library",x:-9.5,z:-26,w:9,d:8,h:9,colour:"#8a5a3b",roof:"#4a2e1f",door:[-9.5,-21.5],actions:["LibraryStudy","Coursework","Revise","LibraryJob"],blurb:"Study, coursework, revision. Quiet please."},{id:"canteen",name:"Canteen",x:-28,z:-46,w:16,d:10,h:6,colour:"#d07a3a",roof:"#7a3d17",door:[-28,-40.5],pathZ:-37,actions:["CanteenBreakfast","CanteenLunch","CanteenDinner","CanteenShift"],blurb:"Cheap hot food three times a day. Hiring too."},{id:"services",name:"Student Services",x:-6,z:-46,w:12,d:9,h:8,colour:"#3d7bd9",roof:"#1f4380",door:[-6,-41],pathZ:-37,actions:["Wellbeing","Careers","Hardship","NewCard"],blurb:"Wellbeing, careers, and money help."},{id:"sports",name:"Sports Hall",x:26,z:-47,w:22,d:12,h:9,colour:"#4f5a66",roof:"#2a3038",door:[26,-40.5],pathZ:-37,actions:["Football","TeamTraining","SitExam"],blurb:"Five-a-side, team training, and the exam hall in week 4."},{id:"bus",name:"Bus Stop",x:52,z:-7.5,w:6,d:2.4,h:4.4,colour:"#2b2f36",roof:"#c8102e",door:[52,-4.6],actions:["Town"],blurb:"Buses into town: jobs, clubs, cinema and the market."},{id:"station",name:"Train Station",x:-50,z:-7.5,w:10,d:2.6,h:4.4,colour:"#4a4f5a",roof:"#c8102e",door:[-50,-4.6],actions:["Train"],blurb:"Trains to London, home, and the seaside."},{id:"flat4b",name:"Flat 4B (rivals)",x:8,z:-27,w:8,d:8,h:7,colour:"#8d9a72",roof:"#4a523b",door:[8,-21.5],actions:["PrankRivals"],blurb:"They keep nicking your milk."}],bh=[0,-8],nv={id:"train",name:"Platform 1",blurb:"Where to? Fares are cheaper with a Railcard.",actions:["Railcard","TripLondon","VisitHome","TripBrighton","Internship"],door:[-50,-4.6],virtual:!0},Ni={id:"town",name:"Town centre",blurb:"You took the bus into town.",actions:["TownRestaurant","Club","Cinema","Bowling","ChickenShop","Market","Barber","Vehicles","Homeware","DrivingSchool"],door:[52,-4.6],virtual:!0},nr=[{id:"snack",name:"Campus snack stall",price:25e3,perDay:2e3,needRep:0,blurb:"Crisps and energy drinks outside the library."},{id:"rack",name:"DEGESH resale rack",price:6e4,perDay:4500,needRep:20,blurb:"Your own rail at the pop-up."},{id:"repair",name:"Phone repair stand",price:9e4,perDay:6e3,needRep:30,blurb:"Cracked screens are everywhere."},{id:"house",name:"Student house (buy-to-let)",price:4e5,perDay:7e3,needRep:50,blurb:"The long game. Five rooms, always full."}],we=(s,e,t=1)=>({text:s,id:e,count:t}),Ml=[{title:"Freshers' Week",intro:"Survive day one: get to class, get fed, get paid, make friends.",reward:{money:5e3,rep:10},done:"Freshers' Week survived. Welcome to uni.",steps:[we("Attend your first lecture (Lecture Block, Mon 09:00)","Lecture"),we("Grab a meal deal at the Corner Shop","MealDeal"),we("Work a shift at the Bakery","BakeryShift"),we("Meet people at the SU bar (after 12:00)","SUHangout"),we("Sleep in Halls (after 20:00)","Sleep")]},{title:"Get Connected",intro:"Your phone is your lifeline at uni. Mum wants an update and you need some mates.",reward:{money:2e3,rep:6},done:"Connected. Your phone is buzzing now.",steps:[we("Open your phone and reply to Mum","TextMum"),we("Eat a proper meal at the Canteen (north side)","CanteenMeal"),we("Chat to a student, then text them from the Friends app","FriendText"),we("Post on Campusgram (phone)","Post")]},{title:"Card Carrying Student",intro:"Your student card opens everything: tap in, register at lectures, borrow books.",reward:{money:1500,grades:4},done:"Properly registered. The uni knows you exist now.",steps:[we("Tap in at the Library gate","TapIn"),we("Borrow a book at the self-service kiosk","Borrow"),we("Register your attendance at a lecture (green reader)","Register")]},{title:"Adulting",intro:"Nobody does your washing here. Keep yourself fed and clean (watch Hunger and Hygiene).",reward:{money:2e3,rep:5},done:"Fed, clean and organised. Mum would be proud.",steps:[we("Buy groceries at the Corner Shop","Groceries"),we("Cook a meal in your flat kitchen (Halls)","Cook"),we("Have a shower (Halls bathroom)","Shower"),we("Do your laundry (Halls laundry room)","Laundry")]},{title:"The Group Project",intro:"You've been put in a group of three. The other two have gone quiet. Carry it.",reward:{money:2e3,rep:5,grades:8},done:"Group project submitted. You did all of it. Grades +8",steps:[we("Prep the project in the library","LibraryStudy",2),we("Turn up to Group Project Lab (Wed 10:00)","Lecture:Group Project Lab"),we("Present it at the Seminar (Fri 09:00)","Lecture:Seminar")]},{title:"Flat Wars",intro:"The flat next door keeps nicking your milk. Time to respond.",reward:{rep:15},done:"Flat Wars won. Your flat is legendary.",steps:[we("Prank Flat 4B (after 18:00, one a night)","PrankRivals",2),we("Celebrate at the SU bar","SUHangout"),we("Lie low and sleep it off","Sleep")]},{title:"The Hustle",intro:"Rent comes out every Monday. Get your money up.",reward:{money:3e3,rep:5},done:"Bills paid, bag secured.",steps:[we("Work bakery shifts","BakeryShift",2),we("Flip trainers at the DEGESH Pop-up","TrainerFlip"),we("Buy your first business at the Hustle Hub","BuyBusiness")]},{title:"Society Fair",intro:"Every society wants your £5. Pick one and actually turn up.",reward:{rep:10},done:"You've got a society now. People know your name.",steps:[we("Sign up at the Students' Union (12:00-20:00)","JoinSociety"),we("Chat to students around campus (tap them)","Chat",3),we("Go to the society social at the SU bar","SUHangout")]},{title:"Deadline Week",intro:"Your first essay is due. You haven't started. Classic.",reward:{grades:10},done:"Essay submitted at 23:59. Grades +10",steps:[we("Write the essay in the library","LibraryStudy",3),we("Get feedback at Academic Writing (Tue 11:00)","Lecture:Academic Writing"),we("Burn off the stress at the Uni Gym","Gym")]},{title:"Flat Party",intro:"Your flat wants a party and somehow you're hosting. Don't let security shut it down.",reward:{rep:20},done:"Talk of the halls. Rep +20",steps:[we("Buy party supplies at the Corner Shop","PartySupplies"),we("Invite people: chat to students","Chat",2),we("Host the party in Halls (after 20:00)","HostParty")]},{title:"Ring Ring",intro:"Texting is fine, but some people want to hear your voice. Use the Calls app.",reward:{money:2e3,rep:6},done:"Good catch-ups all round.",steps:[we("Call Mum (phone, Calls app)","CallMum"),we("Call a friend (phone, Calls app)","CallFriend"),we("Meet up at the SU bar","SUHangout")]},{title:"The DEGESH Drop",intro:"DEGESH is dropping a new line on campus and they need hands on deck.",reward:{money:6e3,rep:10},done:"The drop sold out. DEGESH owes you one. +£60",steps:[we("Work shifts at the DEGESH Pop-up (10:00-19:00)","DegeshShift",2),we("Buy a new DEGESH fit","BuyOutfit"),we("Get some sleep, you earned it","Sleep")]},{title:"Team Player",intro:"The uni five-a-side team is short of players, and careers keeps emailing you.",reward:{rep:8},done:"Team sheet and CV both sorted.",steps:[we("Play five-a-side at the Sports Hall (16:00-22:00)","Football"),we("Do the CV workshop at Student Services (10:00-16:00)","Careers")]},{title:"Hand It In",intro:"Coursework is on the Uni app. Do the work in the Library and submit before the deadline.",reward:{money:2e3,grades:5},done:"Submitted with minutes to spare.",steps:[we("Work on coursework in the Library","Coursework",2),we("Submit it on your phone (Uni app)","Submit")]},{title:"Big Night Out",intro:"Everyone is going into town tonight. Bus stop is at the east end of the avenue.",reward:{rep:10},done:"Legendary night. Your feed is full of it.",steps:[we("Take the bus into town and hit the club (after 21:00)","Club"),we("Recover with a meal at the Canteen","CanteenMeal")]},{title:"Exam Season",intro:"Exams are in week 4 of every term, in the Sports Hall. Revise or regret it.",reward:{money:5e3,grades:6},done:"Exams done. Now you wait for results.",steps:[we("Revise in the Library (from week 3)","Revise",2),we("Sit an exam at the Sports Hall (week 4)","SitExam")]},{title:"Wheels",intro:"Campus is big. Get a bike (or an e-scooter) from the bike shop in town.",reward:{rep:6},done:"Zooming between lectures now.",steps:[we("Buy a bike or scooter (bus to town, Bike shop)","BuyVehicle"),we("Go to the tutor office hours (Lecture Block, Tue/Thu 13-16)","Tutor")]},{title:"Off the Rails",intro:"The train station is at the west end of the main avenue. Get out of campus for a bit.",reward:{money:3e3,rep:6},done:"Well travelled. Mum says you look thinner.",steps:[we("Go home and see Mum (Train Station)","VisitHome"),we("Spend a day in Central London (Train Station)","TripLondon")]},{title:"Home Sweet Home",intro:"Your room is bare. The homeware store in town sells furniture that makes life better.",reward:{rep:6},done:"Your room actually looks like someone lives there.",steps:[we("Buy something for your room (Town, Homeware)","BuyDecor"),we("Pass your driving theory test (Town, Driving school)","Theory")]},{title:"Love Life",intro:"There's someone you keep texting. Get close (friendship 60+), then ask them out.",reward:{rep:10},done:"You're officially a couple. The group chat is going wild.",steps:[we("Ask a close friend out (Friends app or a call)","AskOut"),we("Go on a date (text your partner, then Plan a date)","Date")]}],iv=8,sv=2,rv=3,Mh={TextMum:"chat:mum",FriendText:"friends",Post:"gram",Submit:"uni",CallMum:"calls",CallFriend:"calls",AskOut:"friends",Date:"partner"},Fu=[{id:"walk",name:"Walk round campus and get a coffee",hours:1,cost:400,stress:-12,rep:1,bond:8},{id:"canteen",name:"Dinner date at the canteen",hours:1.5,cost:900,stress:-16,rep:2,bond:10,open:[17,21]},{id:"cinema",name:"Cinema in town",hours:3,cost:2200,stress:-22,rep:4,bond:14,open:[12,23]}],Ri=3,gs=28,Es=[{id:"essay",module:"Academic Writing",title:"Essay: why uni?",set:2,due:10,work:3},{id:"group",module:"Group Project Lab",title:"Group project report",set:3,due:17,work:3},{id:"stats",module:"Statistics",title:"Stats worksheet",set:4,due:13,work:2},{id:"log",module:"Intro to Uni Life",title:"Reflective log",set:8,due:19,work:2}],mi=[{wd:1,start:10,hours:2,module:"Statistics"},{wd:2,start:10,hours:2,module:"Academic Writing"},{wd:3,start:14,hours:2,module:"Intro to Uni Life"}],Cn=s=>s>=70?"First":s>=60?"2:1":s>=50?"2:2":s>=40?"Third":"Fail",wh={mum:{hello:["Hello my child! How is uni?","Ah, finally you call your mother!","Hello? Is this my famous student?"],uni:["Are you eating? Are you going to class? Good.","Study hard, but rest too. Promise me.","Your cousin says hi. They want to visit."],money:["Okay, I'll send £30. Spend it on FOOD.","Again? Budget, my child. Okay, small one. £30."],moneyNo:["I just sent money last week o!","We are not a bank. Budget."],love:["I love you too. Call me Sunday!","Awww. Okay go and study now ❤️"]},friend:{hello:["Yooo what is good","Hello? Oh it is you! Wagwan","Heyyy, you alright?"],catch:["Mad week honestly. Library has become my house.","Flat 4B had a fire alarm at 3am again 😭","I think I failed that stats worksheet lol"],invite:["SU? Say less. See you there.","I'm in. Bring your ID."],inviteNo:["Can't tonight, deadline 😩","Next time I promise"]},partner:{hello:["Hey you 😊","I was literally about to call you","Hiii"],sweet:["Stop it 🙈","You are so cheesy. I love it.","Okay you have made my day"]}},av=["Good morning 😊","Miss you","Canteen later?","You free tonight?","Thinking about you ❤️","Did you eat?"],vs=1200,Eh=["Jake","Priya","Kofi"],ov=["Who took my oat milk. I am not joking.","Bins go out tonight. Not me doing it again","SU tonight? 👀","Fire alarm test at 9 apparently 😭","Someone left pasta in the sink for 3 days","Flat 4B are so loud rn","Pres at ours Friday?","Anyone got a charger","The washing machine ate my sock","Who is cooking tonight, I will pay in vibes"],lv=["Have you eaten today? Not just meal deals.","Call me when you are free. Your dad says hi.","Make sure you go to your lectures o!","Don't spend all the loan on trainers.","Proud of you. Study hard. ❤️"],js={hi:["All good! You?","Tired lol. Library later?","Living the dream 😅","Just woke up 💀","Good! SU later?"],notes:["Sending them now 📎","Got you, check your email","Here you go, owe me a meal deal"],notesNo:["Haha I barely went myself","Ask me when we're closer 😂"],money:["Sent 👍 pay me back yeah","Go on then. £10 sent."],moneyNo:["Bro I am broke too 😭","Not this week sorry"]},cv=["Library at 2am hits different 📚","SU was mad last night 🔥","First seminar survived ✅","Meal deal ranking thread 👇","Who is selling DEGESH Red Drop?? need it","Rent day. Pray for me 🙏","Gym arc starts today 💪","Flat 4B getting pranked again lol","Lost my student card again","Bus into town was packed 😭","Canteen jollof is actually good??","Five-a-side tonight, who is in","Deadline at 23:59 and I am on the intro 💀"],Mo={lecture:"Lecture grind 📚",library:"Library era 🤓",su:"SU nights 🍻",gym:"Gym arc 💪",degesh:"Fresh DEGESH fit 🔥",canteen:"Canteen jollof review: 10/10",sports:"Matchday ⚽",halls:"Home sweet halls 🏠",default:"Campus vibes ☀️"},wl=["Tunde","Priya","Jake","Amara","Liam","Zainab","Chloe","Kofi","Sofia","Ryan","Aisha","Tom"],Th=["Anyone got the notes from Monday?","SU tonight?","Meal deal is elite. No debate.","My loan's gone already...","Who clingfilmed Flat 4B? Legend.","Gym, then library. Maybe.","Why is the seminar at 9am. Why.","Rent day hurts.","Is that DEGESH? Hard.","Group chat is dead again.","Bakery's hiring, apparently.","I've not slept since Freshers'."],Ah=["The bakery pays £50 a shift. Bit tiring though.","Miss a lecture and your Grades drop. Check the timetable.","Rent leaves every Monday. Keep some money back.","Security watching you? Lie low or sleep it off.","The gym's the cheapest way to de-stress.","Trainer flips pay well... unless they are fakes.","Running on empty? A meal deal sorts your Energy.","Businesses at the Hustle Hub pay you every morning.","The SU costs a bit, but that is where you build Rep.","Your own studio flat means proper sleep."],Ou=["lecture","library","canteen","halls","su","degesh"],Xn=[{id:"b-write",title:"Writing Essays That Get Firsts",module:"Academic Writing"},{id:"b-harvard",title:"Referencing Made Simple",module:"Academic Writing"},{id:"b-stats",title:"Statistics Without Tears",module:"Statistics"},{id:"b-data",title:"Numbers for Normal People",module:"Statistics"},{id:"b-team",title:"Surviving Group Projects",module:"Group Project Lab"},{id:"b-uni",title:"The Student Survival Guide",module:"Intro to Uni Life"}],Ch=7,va=3,Rh=100,Ts={"Intro to Uni Life":[{slides:["Welcome to university! 🎓","Your timetable, coursework and exams live in the Uni app","Deadlines are 23:59. Not 00:01."],q:"When is coursework due?",a:["23:59 on the deadline day","Whenever you finish","After the exams"]},{slides:["Looking after yourself","Student Services help with stress, careers and money","Sleep is a study tool. Use it."],q:"Where do you go for money help?",a:["Student Services","The SU bar","Flat 4B"]}],"Academic Writing":[{slides:["Essay structure: intro, body, conclusion","Reference every source (Harvard style)","Plagiarism = 0%. Just don't."],q:"What happens if you plagiarise?",a:["You get 0%","Extra marks for research","Nothing"]},{slides:["Your thesis says what you are arguing","Each paragraph: point, evidence, explanation","Proofread it out loud"],q:"Each paragraph should have...",a:["A point, evidence and explanation","Three emojis","Only quotes"]}],"Group Project Lab":[{slides:["Split the work on day one","Agree deadlines in the group chat","Write down who does what"],q:"How do you stop one person doing everything?",a:["Split tasks and agree deadlines","Ghost the group chat","Do it all the night before"]}],Statistics:[{slides:["Mean: add them up, divide by how many","Median: the middle value","Mode: the most common value"],q:"What is the mean of 2, 4 and 6?",a:["4","6","12"]},{slides:["Correlation is not causation","Ice cream sales and sunburn both go up in summer","The sun causes both"],q:"Does ice cream cause sunburn?",a:["No, summer causes both","Yes, obviously","Only on Fridays"]}],Seminar:[{slides:["Seminars are discussions, not lectures","Do the reading first","Say one thing. It counts."],q:"How do you do well in a seminar?",a:["Do the reading and speak up","Stay silent","Leave early"]}]},ir=[{id:"bike",name:"Second-hand bike",price:12e3,speed:1.6,needRep:0,blurb:"60% faster round campus."},{id:"scooter",name:"E-scooter",price:35e3,speed:2.1,needRep:15,blurb:"Twice as fast. Very main character."},{id:"car",name:"First car (old hatchback)",price:22e4,speed:3,needRep:25,needLicence:!0,blurb:"Three times as fast. You need a driving licence."}],hv="https://degeshfashions.com",Js=[{id:"freshersfair",name:"Freshers Fair",icon:"🎪",term:1,days:[1,2,3],open:[11,17],place:"su",cost:0,hours:2,stats:{hunger:40,rep:6,stress:-6},done:"Free pizza, a tote bag and 14 society sign-ups. Rep +6"},{id:"halloween",name:"Halloween Party",icon:"🎃",term:1,days:[19],open:[20,24],place:"su",cost:600,hours:3,stats:{rep:12,stress:-15,energy:-15},done:"Best costume runner-up. Rep +12"},{id:"bonfire",name:"Bonfire Night",icon:"🎆",term:2,days:[5],open:[18,23],place:"sports",cost:0,hours:2,stats:{rep:5,stress:-15},done:"Fireworks over the pitch. Stress -15"},{id:"careersfair",name:"Careers Fair",icon:"🧑‍💼",term:2,days:[9],open:[11,16],place:"services",cost:0,hours:2,stats:{rep:3,grades:1},flag:"careers",done:"You handed out your CV. Internship interviews are now possible (Train Station)."},{id:"winterball",name:"Winter Ball",icon:"❄️",term:2,days:[26],open:[20,24],place:"su",cost:2e3,hours:4,stats:{rep:15,stress:-15,energy:-20},done:"Black tie, fake snow, great night. Rep +15"},{id:"summerball",name:"Summer Ball",icon:"☀️",term:3,days:[26],open:[19,24],place:"su",cost:2500,hours:4,stats:{rep:18,stress:-20,energy:-20},done:"Silent disco until 4am. Rep +18"}],El=[{id:"poster",name:"Framed posters",price:1200,blurb:"+1 Rep every morning"},{id:"plant",name:"Big house plant",price:1500,blurb:"-3 Stress every morning"},{id:"rug",name:"Fluffy rug",price:2e3,blurb:"Better sleep (-4 Stress)"},{id:"lights",name:"Fairy lights",price:1e3,blurb:"Better sleep (-3 Stress), parties +3 Rep"},{id:"lamp",name:"Desk lamp",price:1800,blurb:"Study at your own desk (Grades +3)"},{id:"speaker",name:"Bluetooth speaker",price:3500,blurb:"Parties are less likely to get shut down"},{id:"console",name:"Games console",price:18e3,blurb:"Play games to de-stress"}],Jt={lesson:3e3,theory:2300,practical:6200,needLessons:5},Hn=(s,e,t=10)=>new Jl(s,e,5,t),He={pelvis:Hn(.15,.16,12),abdomen:Hn(.155,.12,14),chest:Hn(.185,.13,14),neck:new bt(.055,.062,.14,12),skull:new Wt(.128,22,16),jaw:new Wt(.1,18,12),eyeWhite:new Wt(.024,12,8),iris:new Wt(.014,10,6),brow:new De(.052,.012,.014),nose:new Ca(.02,.055,8),mouth:new De(.048,.011,.012),ear:new Wt(.03,10,8),thigh:Hn(.083,.3),shin:Hn(.066,.32),upperArm:Hn(.052,.2),forearm:Hn(.045,.19),hand:Hn(.04,.05,8),shoe:new De(.12,.085,.27),sole:new De(.125,.03,.28),stripe:new De(.018,.34,.03),armStripe:new De(.014,.2,.02),logo:new De(.07,.07,.015),zip:new De(.012,.3,.012),hood:new Wt(.17,14,10),pocket:new De(.2,.09,.03),string:new bt(.006,.006,.12,5),sleeveCuff:Hn(.058,.05),hairCap:new Wt(.142,22,14,0,Math.PI*2,0,Math.PI*.56),hairBack:new bt(.135,.15,.3,18,1,!0,Math.PI*.25,Math.PI*1.5),afro:new Wt(.2,18,14),bun:new Wt(.065,12,10),braid:new bt(.018,.014,.32,6),capCrown:new Wt(.15,18,10,0,Math.PI*2,0,Math.PI*.5),capBrim:new De(.2,.018,.14),shadow:new Aa(.38,20),knee:new Wt(.072,12,10),elbowJ:new Wt(.05,10,8)},uv=new ln({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}),wo=new Map;function wt(s,e="cloth"){const t=e+s;if(!wo.has(t)){const n={color:s,roughness:e==="skin"?.55:e==="shiny"?.35:e==="flat"?1:.85,metalness:0,emissive:s,emissiveIntensity:e==="skin"?.18:.08};wo.set(t,e==="flat"?new ln({color:s}):new qy(n))}return wo.get(t)}const Ph=(s,e)=>{const t=new Oe(s);return t.multiplyScalar(e),"#"+t.getHexString()};function dv(s){const e=new Zt,t=wt("#1d2026"),n=wt(s==="bike"?"#c8102e":"#2747ff","shiny"),i=wt("#9aa0a6","shiny"),r=(a,o,c,l,h,u)=>{const d=new xe(a,o);return d.position.set(c,l,h),u&&d.rotation.set(...u),d.castShadow=!0,e.add(d),d};if(s==="car"){const a=wt("#e5484d","shiny");r(new De(1.7,.55,3.4),a,0,.55,.1),r(new De(1.5,.12,1.2),a,0,.88,-.75);const o=new xe(new De(1.5,.45,.06),wt("#9fd3ff","shiny"));o.position.set(0,1.08,.55),o.rotation.x=-.35,e.add(o);for(const[c,l]of[[-.8,1.15],[.8,1.15],[-.8,-1],[.8,-1]])r(new bt(.32,.32,.25,16),t,c,.32,l,[0,0,Math.PI/2]);return r(new De(.3,.12,.05),wt("#ffe6a3","flat"),-.55,.62,1.82),r(new De(.3,.12,.05),wt("#ffe6a3","flat"),.55,.62,1.82),e}if(s==="bike"){const a=new ec(.3,.035,8,24);r(a,t,0,.33,.5,[0,Math.PI/2,0]),r(a,t,0,.33,-.5,[0,Math.PI/2,0]);const o=(c,l,h,u,d)=>r(new bt(.025,.025,c,8),n,l,h,u,[d,0,0]);o(.75,0,.6,0,Math.PI/2-.25),o(.55,0,.5,-.25,-.7),o(.5,0,.55,.35,.35),r(new De(.14,.05,.24),t,0,.92,-.18),r(new bt(.018,.018,.5,8),i,0,1,.42,[0,0,Math.PI/2])}else{r(new De(.18,.05,.75),t,0,.11,0);const a=new bt(.09,.09,.05,16);r(a,t,0,.09,.38,[0,0,Math.PI/2]),r(a,t,0,.09,-.38,[0,0,Math.PI/2]),r(new bt(.025,.025,1,8),n,0,.6,.38,[-.12,0,0]),r(new bt(.02,.02,.45,8),i,0,1.08,.44,[0,0,Math.PI/2])}return e}function La(s){const e=new Zt,t=new Zt;e.add(t);const n={top:[],sleeve:[],skin:[],pants:[],shoe:[],sole:[],piping:[],hair:[],brow:[],cap:[],lips:[]},i=(F,k,L,$,O,ee,Z={})=>{const ie=new xe(F,wt("#888888"));return ie.position.set($,O,ee),Z.s&&ie.scale.set(...Z.s),Z.r&&ie.rotation.set(...Z.r),ie.castShadow=Z.shadow!==!1,L.add(ie),k&&n[k].push(ie),ie},r=(F,k,L,$)=>{const O=new Zt;return O.position.set(k,L,$),F.add(O),O},a=r(t,0,.95,0);i(He.pelvis,"pants",a,0,0,0,{r:[0,0,Math.PI/2],s:[1,1.05,.82]});const o=F=>{const k=r(a,F*.095,-.02,0);i(He.thigh,"pants",k,0,-.21,0);const L=r(k,0,-.43,0);i(He.knee,"pants",L,0,0,0),i(He.shin,"pants",L,0,-.2,0,{s:[1.08,1,1.08]});const $=r(L,0,-.43,.04);return i(He.shoe,"shoe",$,0,.04,0),i(He.sole,"sole",$,0,-.005,0,{shadow:!1}),{thigh:k,knee:L,foot:$}},c=o(-1),l=o(1),h=r(a,0,.05,0);i(He.abdomen,"top",h,0,.15,0,{s:[1.1,1.25,.74]});const u=r(h,0,.36,0);i(He.chest,"top",u,0,0,0,{s:[1.18,1,.72]});const d=[i(He.stripe,"piping",u,-.215,-.05,0,{shadow:!1}),i(He.stripe,"piping",u,.215,-.05,0,{shadow:!1})],f=i(He.zip,"piping",u,0,-.06,.135,{shadow:!1}),g=i(He.logo,"piping",u,.085,.07,.132,{shadow:!1}),v=i(He.hood,"top",u,0,.16,-.12,{s:[1.15,.6,.75]}),m=i(He.pocket,"top",h,0,.08,.118,{shadow:!1}),p=[i(He.string,"piping",u,-.04,.05,.137,{shadow:!1}),i(He.string,"piping",u,.04,.05,.137,{shadow:!1})];i(He.neck,"skin",u,0,.21,0);const x=r(u,0,.37,.005);i(He.skull,"skin",x,0,.02,0,{s:[1,1.1,1.06]}),i(He.jaw,"skin",x,0,-.045,.02,{s:[.95,.85,.95]});const S=[];for(const F of[-1,1]){const k=r(x,F*.045,.02,.112),L=new xe(He.eyeWhite,wt("#f7f3ee","shiny"));L.scale.set(1,.85,.55),k.add(L);const $=new xe(He.iris,wt("#2a1a10","shiny"));$.position.z=.01,k.add($),S.push(k),i(He.brow,"brow",x,F*.046,.058,.118,{r:[0,0,F*-.12],shadow:!1}),i(He.ear,"skin",x,F*.128,0,-.005,{s:[.45,1,.75],shadow:!1})}i(He.nose,"skin",x,0,-.012,.135,{r:[Math.PI/2-.25,0,0],shadow:!1}),i(He.mouth,"lips",x,0,-.062,.118,{shadow:!1});const w=r(x,0,0,0),D=r(x,0,0,0);i(He.capCrown,"cap",D,0,.045,-.005,{s:[1,1,1.05]}),i(He.capBrim,"cap",D,0,.05,.14,{r:[.12,0,0]});const T=F=>{const k=r(u,F*.235,.1,0);i(He.upperArm,"sleeve",k,0,-.13,0);const L=i(He.armStripe,"piping",k,F*.05,-.14,0,{shadow:!1}),$=r(k,0,-.27,0),O=i(He.elbowJ,"sleeve",$,0,0,0,{shadow:!1}),ee=i(He.forearm,"sleeve",$,0,-.12,0),Z=i(He.hand,"skin",$,0,-.27,.01,{s:[.9,1,.7]});return{shoulder:k,elbow:$,fore:ee,armStripe:L,hand:Z,elbowJ:O}},A=T(-1),R=T(1),X=new xe(He.shadow,uv);X.rotation.x=-Math.PI/2,X.position.y=.03,e.add(X),e.setLook=F=>{const k=F.top||"track",L=F.skin||"#946645",$=F.trousers||(k==="track"?F.suit:"#2a3348"),O=(Te,qe)=>n[Te].forEach(Y=>{Y.material=qe});O("top",wt(F.suit)),O("skin",wt(L,"skin")),O("pants",wt($)),O("shoe",wt(F.shoes||"#e6e6e6")),O("sole",wt(F.shoes&&F.shoes!=="#fafafa"&&F.shoes!=="#e6e6e6"?"#f2f2f2":"#cfcfcf")),O("piping",wt(F.piping||"#ffffff")),O("brow",wt(Ph(F.hair||"#141010",.8))),O("lips",wt(Ph(L,.62),"skin")),O("cap",wt(F.cap||"#111111")),A.shoulder.children[0].material=R.shoulder.children[0].material=wt(F.suit);for(const Te of[A,R])Te.fore.material=Te.elbowJ.material=k==="tee"?wt(L,"skin"):wt(F.suit),Te.armStripe.visible=k==="track";d.forEach(Te=>{Te.visible=k==="track"}),f.visible=k==="track",g.visible=k!=="hoodie",v.visible=m.visible=k==="hoodie",p.forEach(Te=>{Te.visible=k==="hoodie"}),D.visible=!!F.cap,w.clear(),n.hair=[];const ee=wt(F.hair||"#141010"),Z=(Te,qe,Y,te,ve)=>{const de=i(Te,null,w,qe,Y,te,ve);return de.material=ee,de},ie=F.hairStyle||0;if(ie===0&&Z(He.hairCap,0,.03,-.018,{s:[1,1.08,1.08],r:[-.42,0,0]}),ie===1&&Z(He.afro,0,.1,-.065,{s:[.95,.88,.95]}),ie===2&&(Z(He.hairCap,0,.03,-.018,{s:[1.02,1.1,1.1],r:[-.42,0,0]}),Z(He.hairBack,0,-.12,-.01,{s:[1,1,.92]})),ie===3&&Z(He.hairCap,0,.02,-.014,{s:[.98,.9,1.03],r:[-.42,0,0]}),ie===4){Z(He.hairCap,0,.03,-.018,{s:[1,1.08,1.08],r:[-.42,0,0]});for(let Te=-2;Te<=2;Te++)Z(He.braid,Te*.045,-.13,-.11+Math.abs(Te)*.012,{r:[.12,0,0]})}ie===5&&(Z(He.hairCap,0,.03,-.018,{s:[1,1.08,1.08],r:[-.42,0,0]}),Z(He.bun,0,.15,-.07)),w.scale.setScalar(F.cap&&ie===1?.8:1),F.cap&&ie===1?w.position.y=-.02:w.position.y=0},e.setLook(s);let y=Math.random()*6,b=0,B=Math.random()*10,z=2+Math.random()*4;return e.sitting=!1,e.animate=(F,k)=>{B+=F,z-=F;const L=z<0?.1:1;if(z<-.12&&(z=2+Math.random()*4),S.forEach(ie=>{ie.scale.y=L}),e.riding==="bike"){y+=F*(2+k*1.2);const ie=Math.sin(y)*Math.min(1,k/2);c.thigh.rotation.x=-1+ie*.45,l.thigh.rotation.x=-1-ie*.45,c.knee.rotation.x=1.1-ie*.4,l.knee.rotation.x=1.1+ie*.4,A.shoulder.rotation.set(-1,0,.1),R.shoulder.rotation.set(-1,0,-.1),A.elbow.rotation.x=R.elbow.rotation.x=-.3,t.position.y=.12,h.rotation.set(.28,0,0),x.rotation.set(-.2,0,0);return}if(e.riding==="car"){c.thigh.rotation.x=l.thigh.rotation.x=-1.4,c.knee.rotation.x=l.knee.rotation.x=1.3,A.shoulder.rotation.set(-1.1,0,.15),R.shoulder.rotation.set(-1.1,0,-.15),A.elbow.rotation.x=R.elbow.rotation.x=-.4,t.position.y=-.2,h.rotation.set(0,0,0),x.rotation.set(0,Math.sin(B*.5)*.2,0);return}if(e.riding==="scooter"){c.thigh.rotation.x=-.15,l.thigh.rotation.x=.2,c.knee.rotation.x=.15,l.knee.rotation.x=.1,A.shoulder.rotation.set(-.9,0,.1),R.shoulder.rotation.set(-.9,0,-.1),A.elbow.rotation.x=R.elbow.rotation.x=-.35,t.position.y=.13,h.rotation.set(.08,0,0),x.rotation.set(0,0,0);return}if(e.sitting){c.thigh.rotation.x=l.thigh.rotation.x=-1.5,c.knee.rotation.x=l.knee.rotation.x=1.5,c.foot.rotation.x=l.foot.rotation.x=0,A.shoulder.rotation.set(-.45,0,.05),R.shoulder.rotation.set(-.45,0,-.05),A.elbow.rotation.x=R.elbow.rotation.x=-1,t.position.y=-.46,h.rotation.set(.05,0,0),x.rotation.y=Math.sin(B*.4)*.15,u.scale.y=1+Math.sin(B*2)*.01;return}const $=Math.min(1,k/3);b+=($-b)*Math.min(1,F*10);const O=Math.min(1,Math.max(0,(k-5)/3));y+=F*(4.2+k*1.35)*(b>.02?1:0);const ee=Math.sin(y)*b,Z=.55+O*.35;c.thigh.rotation.x=ee*Z,l.thigh.rotation.x=-ee*Z,c.knee.rotation.x=Math.max(0,Math.sin(y-1.2))*(.75+O*.25)*b+.04,l.knee.rotation.x=Math.max(0,Math.sin(y+Math.PI-1.2))*(.75+O*.25)*b+.04,c.foot.rotation.x=-c.knee.rotation.x*.3,l.foot.rotation.x=-l.knee.rotation.x*.3,A.shoulder.rotation.set(-ee*Z*.85,0,.07*(1-b)+.03),R.shoulder.rotation.set(ee*Z*.85,0,-.07*(1-b)-.03),A.elbow.rotation.x=-.18-(.35+O*.9)*b*(.6+.4*Math.max(0,-Math.sin(y))),R.elbow.rotation.x=-.18-(.35+O*.9)*b*(.6+.4*Math.max(0,Math.sin(y))),h.rotation.set(.04+O*.18*b,ee*.1,0),a.rotation.y=-ee*.08,t.position.y=Math.abs(Math.cos(y))*.045*b-.015*b,u.scale.y=1+Math.sin(B*2.1)*.012*(1-b),x.rotation.y=Math.sin(B*.35)*.35*(1-b),x.rotation.x=Math.sin(B*.23)*.05*(1-b),t.rotation.z=Math.sin(B*.8)*.012*(1-b)},e.animate(0,0),e}function pr(s,e={}){const{bg:t="rgba(10,14,30,0.75)",fg:n="#ffffff",size:i=34,maxWidth:r=520}=e,a=document.createElement("canvas"),o=a.getContext("2d");o.font=`bold ${i}px Arial, sans-serif`;const c=fv(o,s,r),l=Math.min(r,Math.max(...c.map(g=>o.measureText(g).width)))+36,h=c.length*(i+8)+22;a.width=Math.ceil(l),a.height=Math.ceil(h),o.font=`bold ${i}px Arial, sans-serif`,o.fillStyle=t,pv(o,0,0,a.width,a.height,18),o.fill(),o.fillStyle=n,o.textAlign="center",o.textBaseline="top",c.forEach((g,v)=>o.fillText(g,a.width/2,12+v*(i+8)));const u=new or(a);u.colorSpace=$t;const d=new Ly(new Cu({map:u,depthTest:!1,transparent:!0})),f=.0085;return d.scale.set(a.width*f,a.height*f,1),d.renderOrder=10,d}function fv(s,e,t){const n=e.split(" "),i=[];let r="";for(const a of n){const o=r?r+" "+a:a;s.measureText(o).width>t&&r?(i.push(r),r=a):r=o}return r&&i.push(r),i}function pv(s,e,t,n,i,r){s.beginPath(),s.moveTo(e+r,t),s.arcTo(e+n,t,e+n,t+i,r),s.arcTo(e+n,t+i,e,t+i,r),s.arcTo(e,t+i,e,t,r),s.arcTo(e,t,e+n,t,r),s.closePath()}const Pi=60,Gn=1;class mv{constructor(e){this.scene=e,this.placeMeshes=[],this.lamps=[],this.windowMats=[],this.zones=[{x:52,z:-11.6,w:10,d:3,solid:!0},{x:-50,z:-12,w:15,d:3.2,solid:!0},{x:49,z:-48,w:18,d:13,solid:!1},{x:-1,z:-37,w:96,d:5,solid:!1}],this.buildLights(),this.buildGround(),this.buildPlaces(),this.buildProps(),this.buildGrid()}buildLights(){const e=this.scene;this.sky=new Oe("#9fd3ff"),e.background=this.sky.clone(),e.fog=new Yl(this.sky.clone(),70,170),this.hemi=new Ky("#dff1ff","#4c6b3c",.9),e.add(this.hemi),this.sun=new Zy("#fff4e0",2.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const t=this.sun.shadow.camera;t.left=-45,t.right=45,t.top=45,t.bottom=-45,t.near=1,t.far=160,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,e.add(this.sun,this.sun.target)}setTime(e,t){const n=(e-6)/12*Math.PI,i=Math.sin(n),r=fr.clamp(i*1.6+.25,0,1),a=fr.clamp(1-Math.abs(i)*3,0,1)*(i>-.3?1:0),o=new Oe("#9fd3ff"),c=new Oe("#1b2a5c"),l=new Oe("#f29a6b"),h=c.clone().lerp(o,r).lerp(l,a*.45);this.scene.background.copy(h),this.scene.fog.color.copy(h),this.sun.intensity=.55+r*1.8,this.sun.color.set(r<.2?"#9fb4ff":a>.3?"#ffc48a":"#fff4e0"),this.hemi.intensity=.75+r*.35,this.hemi.color.set(r>.3?"#dff1ff":"#7f93c9");const u=e/24*Math.PI*2,d=t?t.x:0,f=t?t.z:0;this.sun.position.set(d+Math.cos(u)*40,25+Math.max(i,.15)*50,f+Math.sin(u)*30-20),this.sun.target.position.set(d,0,f);const g=1-r;for(const v of this.lamps)v.material.emissiveIntensity=g>.4?1.6:0;for(const v of this.windowMats)v.emissiveIntensity=g>.4?.9:.05}buildGround(){const e=new xe(new di(260,260),new Ze({color:"#5f9b4c"}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0,e.name="ground",this.scene.add(e),this.ground=e;const t=new Ze({color:"#c9c3b6"}),n=new Ze({color:"#8f8a80"}),i=(a,o,c,l)=>{const h=new xe(new De(c+.6,.06,l+.6),n);h.position.set(a,.02,o),h.receiveShadow=!0,this.scene.add(h);const u=new xe(new De(c,.08,l),t);u.position.set(a,.04,o),u.receiveShadow=!0,this.scene.add(u)};i(0,0,6,110),i(0,0,110,6),i(30,12,44,4),i(-1,-37,92,4);for(const a of dt){const[o,c]=a.door,l=a.pathZ!==void 0?a.pathZ:Math.sign(c)*2;Math.abs(c-l)>.5&&i(o,(c+l)/2,3,Math.abs(c-l))}const r=new xe(new bt(7,7,.1,32),new Ze({color:"#d8d0c0"}));r.position.set(0,.06,0),r.receiveShadow=!0,this.scene.add(r)}windowTexture(e,t,n){const i=document.createElement("canvas");i.width=256,i.height=256;const r=i.getContext("2d");r.fillStyle=e,r.fillRect(0,0,256,256),r.globalAlpha=.08,r.fillStyle="#000";for(let l=0;l<256;l+=16)r.fillRect(0,l,256,1);r.globalAlpha=1;const a=256/t,o=256/n;for(let l=0;l<t;l++)for(let h=0;h<n;h++)r.fillStyle="#23324a",r.fillRect(h*o+o*.22,l*a+a*.22,o*.56,a*.5),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(h*o+o*.22,l*a+a*.22,o*.56,a*.08);const c=new or(i);return c.colorSpace=$t,c}emissiveWindows(e,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,256,256);const r=256/e,a=256/t;for(let o=0;o<e;o++)for(let c=0;c<t;c++)Math.random()<.55&&(i.fillStyle="#ffd98a",i.fillRect(c*a+a*.22,o*r+r*.22,a*.56,r*.5));return new or(n)}signTexture(e,t,n="#ffffff"){const i=document.createElement("canvas");i.width=512,i.height=96;const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,512,96),r.fillStyle=n,r.font="bold 54px Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e.toUpperCase(),256,50,490);const a=new or(i);return a.colorSpace=$t,a}buildPlaces(){for(const e of dt){const t=new Zt;t.position.set(e.x,0,e.z);const n=Math.max(1,Math.round(e.h/3.2)),i=Math.max(2,Math.round(e.w/3)),r=this.windowTexture(e.colour,n,i),a=this.emissiveWindows(n,i),o=new Ze({map:r,emissive:"#ffd98a",emissiveMap:a,emissiveIntensity:.05});this.windowMats.push(o);const c=new Ze({color:e.colour}),l=new xe(new De(e.w,e.h,e.d),[o,o,c,c,o,o]);l.position.y=e.h/2,l.castShadow=l.receiveShadow=!0,l.userData.place=e,t.add(l),this.placeMeshes.push(l);const h=new Ze({color:e.roof});if(e.w<=12){const v=new xe(new bt(.01,e.w*.75,2.4,4,1),h);v.rotation.y=Math.PI/4,v.scale.set(1,1,e.d/e.w),v.position.y=e.h+1.2,v.castShadow=!0,v.userData.place=e,t.add(v),this.placeMeshes.push(v)}else{const v=new xe(new De(e.w+.4,.6,e.d+.4),h);v.position.y=e.h+.3,v.castShadow=!0,v.userData.place=e,t.add(v),this.placeMeshes.push(v);const m=new xe(new De(3,1.4,2.5),new Ze({color:"#9aa0a6"}));m.position.set(e.w*.25,e.h+1.1,0),m.castShadow=!0,t.add(m)}const u=e.door[1]>e.z?1:-1,d=new xe(new De(2.2,2.8,.2),new Ze({color:"#3a2a20"}));d.position.set(e.door[0]-e.x,1.4,u*(e.d/2+.05)),t.add(d);const f=new xe(new De(3.6,.2,1.4),new Ze({color:e.roof}));f.position.set(e.door[0]-e.x,3.1,u*(e.d/2+.7)),f.castShadow=!0,t.add(f);const g=new xe(new di(Math.min(e.w-1,8),1.5),new ln({map:this.signTexture(e.name,e.roof),side:Pn}));g.position.set(e.door[0]-e.x,Math.min(e.h-.9,4.4),u*(e.d/2+.06)),u<0&&(g.rotation.y=Math.PI),t.add(g),e.marker=new C(e.door[0],0,e.door[1]),this.scene.add(t)}}buildProps(){const e=tc(7);this.treeSpots=[],this.foliage=[];const t=new Ze({color:"#6b4528"}),n=["#3f7d3a","#4f9444","#2f6b34","#5c9e3c"].map(k=>new Ze({color:k})),i=new bt(.22,.32,2.2,6),r=new Zl(1.6,0),a=new Ca(1.6,3.6,7),o=(k,L)=>{if(this.blockedAt(k,L,2.5)||Math.abs(k)<5||Math.abs(L)<5||this.zones.some(Te=>Math.abs(k-Te.x)<Te.w/2+1.5&&Math.abs(L-Te.z)<Te.d/2+1.5))return;const $=new Zt,O=new xe(i,t);O.position.y=1.1,O.castShadow=!0,$.add(O);const ee=e()<.35,Z=new xe(ee?a:r,n[Math.floor(e()*n.length)].clone());Z.material.transparent=!0,this.foliage.push(Z),Z.position.y=ee?3.6:3.1,Z.castShadow=!0,Z.rotation.y=e()*6;const ie=.8+e()*.6;$.scale.setScalar(ie),$.add(Z),$.position.set(k,0,L),this.scene.add($),this.treeSpots.push([k,L])};for(let k=-48;k<=48;k+=12)o(-6,k),o(6,k+6),o(k,-6),o(k+6,6);for(let k=0;k<70;k++)o((e()*2-1)*56,(e()*2-1)*56);const c=new Ze({color:"#2b2f36"}),l=new bt(.08,.1,4,6),h=new Wt(.3,8,6),u=(k,L)=>{const $=new xe(l,c);$.position.set(k,2,L),$.castShadow=!0,this.scene.add($);const O=new Ze({color:"#fff3c4",emissive:"#ffd27a",emissiveIntensity:0}),ee=new xe(h,O);ee.position.set(k,4.1,L),this.scene.add(ee),this.lamps.push(ee)};for(let k=-45;k<=45;k+=15)u(3.6,k+3),u(k+3,-3.6);const d=new Ze({color:"#7a5233"});for(let k=0;k<4;k++){const L=k*Math.PI/2+Math.PI/4,$=new xe(new De(2.2,.5,.7),d);$.position.set(Math.cos(L)*5.5,.35,Math.sin(L)*5.5),$.rotation.y=-L+Math.PI/2,$.castShadow=!0,this.scene.add($)}const f=new xe(new bt(2.4,2.6,.7,24),new Ze({color:"#b7b0a2"}));f.position.y=.4,f.castShadow=!0,this.scene.add(f);const g=new xe(new bt(2.1,2.1,.1,24),new Ze({color:"#4fa3d9",emissive:"#1d4f73",emissiveIntensity:.3}));g.position.y=.72,this.scene.add(g),this.fountain={x:0,z:0,r:2.8};const v=new Zt,m=new Ze({color:"#c8102e"}),p=new Ze({color:"#1b2433",emissive:"#ffd98a",emissiveIntensity:.05});this.windowMats.push(p);const x=new xe(new De(9.5,4,2.6),m);x.position.y=2.3,x.castShadow=!0,v.add(x);for(const k of[1.9,3.5]){const L=new xe(new De(9.6,.8,2.65),p);L.position.y=k,v.add(L)}const S=new bt(.5,.5,2.7,12),w=new Ze({color:"#111"});for(const k of[-3.2,3.2]){const L=new xe(S,w);L.rotation.x=Math.PI/2,L.position.set(k,.5,0),v.add(L)}const D=new xe(new di(2.4,.5),new ln({map:this.signTexture("Town centre","#111","#ffb000")}));D.position.set(0,4.1,1.31),v.add(D),v.position.set(52,0,-11.6),this.scene.add(v);const T=new Zt,A=new Ze({color:"#2b2f6b"}),R=new Ze({color:"#ffcf3d"}),X=new Ze({color:"#1b2433",emissive:"#ffd98a",emissiveIntensity:.05});this.windowMats.push(X);for(const k of[-3.6,3.6]){const L=new xe(new De(7,3,2.8),A);L.position.set(k,1.9,0),L.castShadow=!0,T.add(L);const $=new xe(new De(6.4,.8,2.85),X);$.position.set(k,2.3,0),T.add($);const O=new xe(new De(7.02,.25,2.86),R);O.position.set(k,1.3,0),T.add(O);for(const ee of[-2.4,2.4]){const Z=new xe(new De(1.6,.5,2.4),new Ze({color:"#111"}));Z.position.set(k+ee,.3,0),T.add(Z)}}const y=new xe(new De(17,.08,2.2),new Ze({color:"#6b5440"}));y.position.set(0,.04,0),T.add(y),T.position.set(-50,0,-12),this.scene.add(T);const b=new xe(new De(16,.06,11),new Ze({color:"#3f9a4a"}));b.position.set(49,.03,-48),b.receiveShadow=!0,this.scene.add(b);const B=new ln({color:"#f4f4f4"}),z=(k,L,$,O)=>{const ee=new xe(new De($,.07,O),B);ee.position.set(k,.05,L),this.scene.add(ee)};z(49,-53.4,15.4,.12),z(49,-42.6,15.4,.12),z(41.3,-48,.12,10.9),z(56.7,-48,.12,10.9),z(49,-48,.12,10.9);const F=new Ze({color:"#ffffff"});for(const k of[41.3,56.7]){for(const $ of[-49.3,-46.7]){const O=new xe(new bt(.08,.08,1.6),F);O.position.set(k,.8,$),this.scene.add(O)}const L=new xe(new De(.16,.16,2.8),F);L.position.set(k,1.6,-48),this.scene.add(L)}}buildGrid(){const e=Math.round(Pi*2/Gn);this.n=e,this.blocked=new Uint8Array(e*e);const t=(i,r,a,o)=>{for(let c=r;c<=o;c+=Gn*.5)for(let l=i;l<=a;l+=Gn*.5){const[h,u]=this.cell(l,c);h>=0&&u>=0&&h<e&&u<e&&(this.blocked[u*e+h]=1)}},n=.7;for(const i of dt)t(i.x-i.w/2-n,i.z-i.d/2-n,i.x+i.w/2+n,i.z+i.d/2+n);for(const[i,r]of this.treeSpots)t(i-.6,r-.6,i+.6,r+.6);t(-this.fountain.r,-this.fountain.r,this.fountain.r,this.fountain.r);for(const i of this.zones)i.solid&&t(i.x-i.w/2-n,i.z-i.d/2-n,i.x+i.w/2+n,i.z+i.d/2+n);for(const i of dt){const[r,a]=this.cell(i.door[0],i.door[1]);r>=0&&a>=0&&(this.blocked[a*e+r]=0)}}cell(e,t){return[Math.floor((e+Pi)/Gn),Math.floor((t+Pi)/Gn)]}cellCentre(e,t){return[e*Gn-Pi+Gn/2,t*Gn-Pi+Gn/2]}isBlocked(e,t){return e<0||t<0||e>=this.n||t>=this.n||this.blocked[t*this.n+e]===1}blockedAt(e,t,n){for(const i of dt)if(Math.abs(e-i.x)<i.w/2+n&&Math.abs(t-i.z)<i.d/2+n||Math.hypot(e-i.door[0],t-i.door[1])<4)return!0;return!1}collides(e,t,n=.45){for(const i of dt)if(Math.abs(e-i.x)<i.w/2+n&&Math.abs(t-i.z)<i.d/2+n)return!0;if(Math.hypot(e-this.fountain.x,t-this.fountain.z)<this.fountain.r+n)return!0;for(const i of this.zones)if(i.solid&&Math.abs(e-i.x)<i.w/2+n&&Math.abs(t-i.z)<i.d/2+n)return!0;return Math.abs(e)>Pi-1||Math.abs(t)>Pi-1}}function tc(s){return()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Li=.5,gv={lecture:1e3,library:1250,canteen:1500,halls:1750,su:2e3,degesh:2250},Lh=["#d93636","#262626","#34995a","#f2bf33","#8c59bf","#e6e6e6","#f2802a","#4cb3d9"],Eo={},To=(s,e={})=>{const t=s+JSON.stringify(e);return Eo[t]||(Eo[t]=new Ze({color:s,...e}))};class yv{constructor(e,t,n){this.id=t,this.place=n,this.ox=gv[t],this.group=new Zt,this.group.position.set(this.ox,0,0),this.group.visible=!1,e.add(this.group),this.rects=[],this.gates=[],this.hotspots=[],this.placeMeshes=[],this.foliage=[],this.npcs=[],this.seats=[];const i=Bu[t];this.W=i.W,this.D=i.D,this.floor(i.floor||"#cfc6b4"),i.make(this),this.hotspot({id:"exit",kind:"exit",x:0,z:this.D/2-1.2,label:"Exit",icon:"🚪"}),this.buildGrid()}floor(e){const t=new xe(new De(this.W,.1,this.D),To(e));t.position.y=-.05,t.receiveShadow=!0,this.group.add(t),this.ground=t;const n=4,i=.4,r=this.W,a=this.D;this.box(r+i*2,n,i,"#e9e4da",0,-a/2-i/2,{solid:!1}),this.box(i,n,a,"#e2ddd2",-r/2-i/2,0,{solid:!1}),this.box(i,n,a,"#e2ddd2",r/2+i/2,0,{solid:!1}),this.box(r/2-1.8,.6,i,"#d8d2c6",-r/4-.9,a/2+i/2,{solid:!1}),this.box(r/2-1.8,.6,i,"#d8d2c6",r/4+.9,a/2+i/2,{solid:!1}),this.box(3,.02,1.6,"#3a3f4a",0,a/2-.9,{solid:!1,y:.01})}box(e,t,n,i,r,a,o={}){const c=new xe(new De(e,t,n),o.material||To(i,o.emissive?{emissive:o.emissive,emissiveIntensity:o.ei??.6}:{}));return c.position.set(r,(o.y??0)+t/2,a),c.castShadow=o.shadow!==!1,c.receiveShadow=!0,o.rotY&&(c.rotation.y=o.rotY),this.group.add(c),o.solid!==!1&&this.rects.push({x0:r-e/2,x1:r+e/2,z0:a-n/2,z1:a+n/2}),c}cyl(e,t,n,i,r,a={}){const o=new xe(new bt(e,e,t,20),To(n));return o.position.set(i,(a.y??0)+t/2,r),o.castShadow=!0,o.receiveShadow=!0,this.group.add(o),a.solid!==!1&&this.rects.push({x0:i-e,x1:i+e,z0:r-e,z1:r+e}),o}glassWall(e,t,n){const i=n-t,r=(t+n)/2;this.box(i,.9,.25,"#9aa3ad",r,e);const a=new xe(new De(i,1.8,.08),new Ze({color:"#bfe3ff",transparent:!0,opacity:.25,depthWrite:!1}));a.position.set(r,1.8,e),this.group.add(a)}cardGate(e,t=-2.6,n=2.6){this.glassWall(e,-this.W/2,t),this.glassWall(e,n,this.W/2);const i=3,r=(n-t)/i,a=[];for(let o=0;o<=i;o++){const c=t+o*r;this.box(.3,1.05,1.2,"#5b6370",c,e,{solid:!1}),this.box(.18,.06,.3,"#111",c,e+.4,{y:1.06,solid:!1,emissive:"#2747ff",ei:1})}for(let o=0;o<i;o++){const c=new Zt;c.position.set(t+o*r+.15,.85,e);const l=new xe(new De(r-.3,.12,.12),new Ze({color:"#e5484d",emissive:"#e5484d",emissiveIntensity:.3}));l.position.x=(r-.3)/2,c.add(l),this.group.add(c),a.push({pivot:c,bar:l})}this.gates.push({z:e,x0:t,x1:n,open:!1,bars:a,t:0}),this.rects.push({x0:-this.W/2,x1:t,z0:e-.3,z1:e+.3}),this.rects.push({x0:n,x1:this.W/2,z0:e-.3,z1:e+.3})}hotspot(e){this.hotspots.push(e);const t=new xe(new Pa(.45,.7,28),new ln({color:e.kind==="exit"?"#ffffff":"#ffcf3d",transparent:!0,opacity:.85,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.set(e.x,.04,e.z),this.group.add(t);const n=pr(`${e.icon||""} ${e.label}`.trim(),{size:26,bg:e.kind==="exit"?"rgba(10,14,30,0.8)":"rgba(255,207,61,0.92)",fg:e.kind==="exit"?"#fff":"#1a1300"});n.position.set(e.x,2.1,e.z),this.group.add(n);const i=new xe(new bt(.9,.9,2.2,10),new ln({visible:!1}));i.position.set(e.x,1.1,e.z),i.userData.hotspot=e,this.group.add(i),this.placeMeshes.push(i),e.ring=t,e.labelSprite=n}npc(e,t,n={}){const i=this.rng||(this.rng=tc(this.ox)),r=n.look||{skin:Ki[Math.floor(i()*Ki.length)],hair:Gi[Math.floor(i()*4)],hairStyle:Math.floor(i()*4),suit:n.suit||Lh[Math.floor(i()*Lh.length)],piping:"#f0f0f0",trousers:["#26304a","#3b3b3b","#5a4a3a"][Math.floor(i()*3)]},a=La(r);a.position.set(e,0,t),a.rotation.y=n.face??Math.PI,a.sitting=!!n.sit,this.group.add(a);const o={c:a,kind:n.kind||"idle",x:e,z:t,phase:i()*6,speed:0};return this.npcs.push(o),!n.sit&&!n.walk&&this.rects.push({x0:e-.35,x1:e+.35,z0:t-.35,z1:t+.35}),o}screen(e,t,n,i,r,a=0){const o=document.createElement("canvas");o.width=1024,o.height=Math.round(1024*t/e);const c=new or(o);c.colorSpace=$t;const l=new xe(new di(e,t),new ln({map:c}));return l.position.set(n,i,r),l.rotation.y=a,this.group.add(l),{mesh:l,draw:(u,d=[],f="#f5f7ff",g="#14183a")=>{const v=o.getContext("2d");v.fillStyle=f,v.fillRect(0,0,o.width,o.height),v.fillStyle="#2747ff",v.fillRect(0,0,o.width,18),v.fillStyle=g,v.textAlign="center",v.font="bold 64px Arial",v.fillText(u,o.width/2,120,o.width-60),v.font="42px Arial",d.forEach((m,p)=>v.fillText(m,o.width/2,210+p*64,o.width-80)),c.needsUpdate=!0}}}buildGrid(){this.n=Math.ceil(Math.max(this.W,this.D)/Li)+2,this.blocked=new Uint8Array(this.n*this.n);const e=.35;for(let t=0;t<this.n;t++)for(let n=0;n<this.n;n++){const[i,r]=this.cellCentre(n,t);this.collides(i,r,e)&&(this.blocked[t*this.n+n]=1)}}cell(e,t){return[Math.floor((e-this.ox+this.W/2)/Li),Math.floor((t+this.D/2)/Li)]}cellCentre(e,t){return[e*Li-this.W/2+Li/2+this.ox,t*Li-this.D/2+Li/2]}isBlocked(e,t){return e<0||t<0||e>=this.n||t>=this.n||this.blocked[t*this.n+e]===1}collides(e,t,n=.45){const i=e-this.ox;if(Math.abs(i)>this.W/2-n||t<-this.D/2+n||t>this.D/2-n)return!0;for(const r of this.rects)if(i>r.x0-n&&i<r.x1+n&&t>r.z0-n&&t<r.z1+n)return!0;for(const r of this.gates)if(!r.open&&i>r.x0-n&&i<r.x1+n&&Math.abs(t-r.z)<.3+n)return!0;return!1}get gate(){return this.gates[0]||null}behindGate(e){const t=this.gate;return!!t&&!t.open&&e<t.z}openGates(e=!0,t=null){for(const n of this.gates)n.open=e,n.from=t===null?null:t>n.z?"out":"in",n.openedAt=performance.now();this.buildGrid()}sideOf(e){const t=this.gate;return t?e>t.z?"out":"in":"out"}toWorld(e){return[e.x+this.ox,e.z]}get entrance(){return[this.ox,this.D/2-3.4]}show(e){this.group.visible=e,e||this.openGates(!1)}setDecor(e=[]){for(const[t,n]of Object.entries(this.decor||{}))n.forEach(i=>{i.visible=e.includes(t)})}update(e,t,n){const i=this.gate;if(i&&i.open&&n){const r=this.sideOf(n.z),a=Math.abs(n.z-i.z);(i.from&&r!==i.from&&a>1.1||t-i.openedAt>25e3)&&this.openGates(!1)}for(const r of this.gates){r.t+=((r.open?1:0)-r.t)*Math.min(1,e*8);for(const a of r.bars)a.pivot.rotation.z=r.t*1.45,a.bar.material.color.set(r.open?"#39d98a":"#e5484d"),a.bar.material.emissive.set(r.open?"#39d98a":"#e5484d")}for(const r of this.npcs)if(r.kind==="lecturer"){r.phase+=e*.5;const a=r.x+Math.sin(r.phase)*3.5,o=a-r.c.position.x;r.c.position.x=a,r.c.rotation.y=Math.abs(o)>.002?(o>0?Math.PI/2:-Math.PI/2)*.6:0,r.c.animate(e,Math.abs(o)/Math.max(e,.016))}else r.kind==="dance"?(r.phase+=e*6,r.c.animate(e,3),r.c.position.y=Math.abs(Math.sin(r.phase))*.25,r.c.rotation.y+=e*.8):r.c.animate(e,0);for(const r of this.hotspots){const a=n?Math.hypot(n.x-(r.x+this.ox),n.z-r.z):99;r.labelSprite.position.y=2.1+Math.sin(t/400+r.x)*.08,r.labelSprite.material.opacity=a<14?1:.55,r.ring.material.opacity=.55+Math.sin(t/300)*.3}this.lights&&this.lights(e,t)}}const Bu={lecture:{W:28,D:30,floor:"#b9b2a4",make(s){var t;s.box(5,1.1,1.4,"#7a5233",-9,9.5),s.npc(-9,8.3,{face:0,suit:"#1f2a44"}),s.hotspot({id:"tutor",x:-9,z:11.4,label:"Personal tutor",icon:"🧑‍🏫",actions:["Tutor"],blurb:"Office hours Tuesday and Thursday, 13:00-16:00. Once a week."}),s.box(1.3,2.2,1,"#c8102e",11.6,10,{}),s.box(.08,1.4,2.6,"#f4efe2",-13.9,10,{y:.9,solid:!1}),s.hotspot({id:"vending",x:11.6,z:11.6,label:"Vending machine",icon:"🥤",actions:["Vending"]}),s.hotspot({id:"board",kind:"board",x:-12.4,z:11.8,label:"Timetable",icon:"📋"}),s.cardGate(6),s.hotspot({id:"card",kind:"card",x:0,z:7.6,label:"Tap in",icon:"💳"}),s.hotspot({id:"cardout",kind:"cardout",x:0,z:4.5,label:"Tap out",icon:"💳"}),s.box(.35,1.2,.35,"#2b2f36",3.6,4.6),s.box(.3,.05,.25,"#111",3.6,4.6,{y:1.2,solid:!1,emissive:"#39d98a",ei:1}),s.hotspot({id:"register",kind:"register",x:3.6,z:3.75,label:"Register attendance",icon:"✅"}),s.box(20,.25,4,"#6b5440",0,-12.6,{solid:!1,shadow:!1}),s.box(1.2,1.2,.8,"#4a3624",6,-11.2),s.slides=s.screen(12,5.2,0,2.9,-14.75),s.slides.draw("Lecture Theatre 1",["Next lecture: check the Uni app","Please take a seat"],"#f5f7ff"),s.lecturer=s.npc(-1,-11.6,{face:0,kind:"lecturer",suit:"#3b3b3b",walk:!0});const e=[-7,-4,-1,2];for(const n of e)for(const i of[-1,1]){const r=i*6.2;s.box(10,.78,.5,"#8a6a4a",r,n),s.box(10,.45,.45,"#5c4430",r,n+.8);for(let a=0;a<8;a++){const o=r-4.4+a*1.25;if(n===-1&&i===-1&&a===7){s.seats.push([o,n+.8]);continue}(((t=s.rng)==null?void 0:t.call(s))<.45||!s.rng&&a%2)&&s.npc(o,n+.85,{sit:!0,face:Math.PI})}}s.hotspot({id:"seat",kind:"seat",x:0,z:-.2,label:"Take a seat",icon:"🪑",actions:["Lecture"]})}},library:{W:26,D:24,floor:"#8f7b63",make(s){s.cardGate(5),s.hotspot({id:"card",kind:"card",x:0,z:6.6,label:"Tap in",icon:"💳"}),s.hotspot({id:"cardout",kind:"cardout",x:0,z:3.4,label:"Tap out",icon:"💳"}),s.box(.7,1.4,.5,"#2747ff",-3.4,2.4),s.box(.5,.35,.05,"#111",-3.4,2.67,{y:1,solid:!1,emissive:"#5b8cff",ei:1}),s.hotspot({id:"kiosk",kind:"kiosk",x:-3.4,z:3.5,label:"Borrow / return books",icon:"📖"});const e=["#c8102e","#2747ff","#1f9d63","#f2b630","#8c59bf","#e6e6e6"];for(const t of[-10.4,-7.6])for(const n of[-7.5,7.5]){s.box(9,2.6,.8,"#5a3d27",n,t);for(let i=0;i<18;i++)s.box(.35,.5+i%3*.08,.6,e[i%e.length],n-4.2+i*.5,t+.12,{y:1.9,solid:!1,shadow:!1})}for(const[t,n]of[[-8,-2.5],[-8,1.2],[8,-2.5]])s.box(4.4,.8,1.4,"#a07850",t,n),s.box(.15,.6,.15,"#222",t-1.6,n,{y:.8,solid:!1}),s.box(.5,.12,.3,"#ffe6a3",t-1.6,n,{y:1.4,solid:!1,emissive:"#ffd27a",ei:1}),s.npc(t+.8,n-1.1,{sit:!0,face:0});s.hotspot({id:"desk",x:-4.5,z:-.6,label:"Find a desk",icon:"📚",actions:["LibraryStudy","Coursework","Revise"],blurb:"Quiet zone. Study, coursework and revision."}),s.box(4,1.1,1.2,"#2b2f36",8,1.6),s.npc(8,.6,{face:0,suit:"#3d7bd9"}),s.hotspot({id:"help",x:8,z:3.1,label:"Help desk",icon:"🙋",actions:["LibraryJob"],blurb:"The library always needs an extra pair of hands."})}},canteen:{W:26,D:20,floor:"#d7d0c0",make(s){s.box(14,1,1.4,"#9aa0a6",-3,-7.6);const e=["#e0a030","#c8102e","#f2d966","#4f9444","#a0522d","#f5f5f5"];for(let n=0;n<10;n++)s.box(1,.12,.8,e[n%e.length],-9.2+n*1.3,-7.6,{y:1,solid:!1,shadow:!1});for(const n of[-8,-3,2])s.npc(n,-8.8,{face:0,suit:"#f4f4f4"});s.screen(7,2.2,-3,3.1,-9.75).draw("TODAY'S MENU",["Breakfast 7-11 · Full English £3.50","Lunch 11-15 · Jollof & chicken £4.50","Dinner 17-21 · Pasta bake £4.00"],"#14183a","#ffcf3d"),s.hotspot({id:"counter",x:-3,z:-5.8,label:"Food counter",icon:"🍛",actions:["CanteenBreakfast","CanteenLunch","CanteenDinner"],blurb:"Hot food three times a day."}),s.box(1.8,2.6,.2,"#6b5440",9.5,-9.8,{solid:!1}),s.hotspot({id:"kitchen",x:9.5,z:-8.2,label:"Kitchen (shifts)",icon:"👨‍🍳",actions:["CanteenShift"],blurb:"Staff only. Shifts pay £45."});for(const n of[-8,-3,2,7])for(const i of[-1.5,3.5])s.cyl(.95,.75,"#efe8d8",n,i),(n+i)%2&&(s.npc(n,i-1.3,{sit:!0,face:0}),s.npc(n,i+1.3,{sit:!0,face:Math.PI}))}},halls:{W:20,D:16,floor:"#b48a62",make(s){s.box(6.5,.02,5,"#2747ff",-5.5,-4,{solid:!1,y:.01}),s.box(2.2,.6,3.8,"#f4f4f4",-7.6,-5),s.box(2.2,.25,.8,"#ffffff",-7.6,-6.5,{y:.6,solid:!1}),s.box(2.2,.15,2.6,"#1a38d9",-7.6,-4.4,{y:.6,solid:!1}),s.box(2.6,.8,1.1,"#8a6a4a",-3.4,-7.2),s.box(.9,.5,.1,"#111",-3.4,-7.4,{y:.8,solid:!1,emissive:"#5b8cff",ei:.8}),s.box(1.8,2.4,1,"#6b4528",-9,.2),s.hotspot({id:"bed",x:-5.4,z:-4.6,label:"Bed",icon:"🛏️",actions:["Sleep"],blurb:"Your bed. Sleep after 20:00 (or when exhausted)."}),s.hotspot({id:"wardrobe",kind:"wardrobe",x:-7.4,z:.6,label:"Wardrobe",icon:"👕"}),s.box(6,1,1.2,"#d9d2bf",6,-7.2),s.box(.9,1.9,1,"#e8e8e8",9.2,-7.2),s.box(3,.8,1.6,"#a07850",5,-2.2),s.npc(3,-2.2,{face:Math.PI/2}),s.npc(7,-2.2,{face:-Math.PI/2}),s.hotspot({id:"kitchen",x:5,z:.2,label:"Flat kitchen",icon:"🍳",actions:["Cook","HostParty"],blurb:"Cook your groceries, or throw a party after 20:00."}),s.box(.8,.9,.7,"#3a3f4a",4.2,-7.2,{y:1,solid:!1}),s.box(2.2,.1,2,"#dfe7ee",.6,-6.8,{solid:!1});const e=new xe(new De(2.2,2.2,.06),new Ze({color:"#bfe3ff",transparent:!0,opacity:.35,depthWrite:!1}));e.position.set(.6,1.1,-5.8),s.group.add(e),s.box(.1,.1,.4,"#c0c0c0",.6,-7.6,{y:2,solid:!1}),s.rects.push({x0:-.5,x1:1.7,z0:-7.9,z1:-5.8}),s.hotspot({id:"shower",x:.6,z:-4.9,label:"Bathroom",icon:"🚿",actions:["Shower"],blurb:"Keep your Hygiene up. Low hygiene halves your Rep gains."});for(const r of[-6.6,-5.4])s.box(1,1,.9,"#f2f2f2",r,5.9),s.cyl(.3,.02,"#2b2f36",r,5.43,{y:.55,solid:!1});const t=s.decor={},n=(r,...a)=>{t[r]=a,a.forEach(o=>{o.visible=!1})};n("poster",s.box(1.6,1.1,.05,"#ffcf3d",-6.5,-7.95,{y:1.6,solid:!1,shadow:!1}),s.box(1.2,.9,.05,"#2747ff",-4.4,-7.95,{y:1.8,solid:!1,shadow:!1})),n("plant",s.cyl(.28,.5,"#8a5a3b",-1.6,-7.3,{solid:!1}),s.cyl(.45,1,"#2f7d3a",-1.6,-7.3,{y:.5,solid:!1})),n("rug",s.cyl(1.4,.03,"#f4efe2",-4.2,-2.6,{solid:!1}));const i=[];for(let r=0;r<14;r++)i.push(s.box(.08,.08,.08,["#ffcf3d","#ff4f7b","#39d98a","#5b8cff"][r%4],-9.6+r*.62,-7.95,{y:2.9+Math.sin(r)*.08,solid:!1,emissive:"#ffffff",ei:1,shadow:!1}));n("lights",...i),n("lamp",s.box(.08,.5,.08,"#222",-2.5,-7.4,{y:.8,solid:!1}),s.box(.35,.12,.25,"#ffe6a3",-2.5,-7.3,{y:1.3,solid:!1,emissive:"#ffd27a",ei:1})),n("speaker",s.box(.3,.45,.25,"#111",-4.4,-7.3,{y:.8,solid:!1})),n("console",s.box(.08,.9,1.5,"#0b0b10",-9.95,-1.6,{y:1,solid:!1,emissive:"#2747ff",ei:.3}),s.box(.5,.12,.35,"#222",-9.6,-1.6,{y:0,solid:!1})),s.hotspot({id:"desk",x:-3.4,z:-5.9,label:"Your desk",icon:"🖥️",actions:["HomeStudy"],blurb:"Study at home (needs a desk lamp)."}),s.hotspot({id:"console",x:-8.7,z:-1.6,label:"Games",icon:"🎮",actions:["PlayGames"],blurb:"Needs a games console from the homeware store."}),s.hotspot({id:"laundry",x:-6,z:4.4,label:"Laundry",icon:"🧺",actions:["Laundry"],blurb:"Washing once a week keeps you fresh. £3 a load."}),s.box(.08,1.2,1.8,"#f4efe2",9.85,3.5,{y:1,solid:!1}),s.hotspot({id:"notices",x:8.6,z:3.5,label:"Notices",icon:"📌",actions:["Housing"],blurb:"Accommodation notices and the rent office number."})}},su:{W:24,D:20,floor:"#2c2140",make(s){s.box(11,1.15,1.3,"#4a2e1f",-5.5,-7.2),s.box(11,2.2,.4,"#2b1a12",-5.5,-9.6,{solid:!1});for(let n=0;n<12;n++)s.box(.2,.5,.2,["#39d98a","#ffcf3d","#ff5d6c"][n%3],-10.5+n*.9,-9.4,{y:1.3,solid:!1,emissive:"#ffffff",ei:.2,shadow:!1});s.npc(-6,-8.4,{face:0,suit:"#121214"}),s.hotspot({id:"bar",x:-5.5,z:-5.4,label:"SU bar",icon:"🍻",actions:["SUHangout"],blurb:"Drinks, music and your whole year group."});const e=[];for(let n=0;n<5;n++)for(let i=0;i<4;i++){const r=new Ze({color:"#222",emissive:"#ff4f7b",emissiveIntensity:.4}),a=new xe(new De(1.5,.05,1.5),r);a.position.set(3.5+n*1.6,.03,-7+i*1.6),s.group.add(a),e.push(a)}for(const[n,i]of[[5,-6],[7.5,-4.5],[9,-6.5],[6,-3]])s.npc(n,i,{kind:"dance",walk:!0});const t=["#ff4f7b","#2747ff","#39d98a","#ffcf3d","#8a3dff"];s.lights=(n,i)=>e.forEach((r,a)=>r.material.emissive.set(t[(a+Math.floor(i/450))%t.length])),s.box(3.6,.9,1.2,"#2747ff",7,3.5),s.npc(7,2.3,{face:0,suit:"#ffcf3d"}),s.hotspot({id:"stall",x:7,z:5.2,label:"Societies stall",icon:"🎭",actions:["JoinSociety"],blurb:"Afrobeats Dance, Gaming, Debate, Football and 40 more."});for(const n of[-9,-5])s.box(2.6,.8,1.2,"#6a3fd1",n,2),s.npc(n,3.1,{sit:!0,face:Math.PI})}}};Bu.degesh={W:22,D:16,floor:"#1c1c24",make(s){s.screen(8,1.6,0,3.2,-7.75).draw("DEGESH",["Muted Chaos · campus pop-up"],"#0b0b10","#ffcf3d"),bl.forEach((n,i)=>{const r=-8.4+i*4.2,a=-4.6;s.box(.08,1.9,.08,"#888",r-1.4,a,{solid:!1}),s.box(.08,1.9,.08,"#888",r+1.4,a,{solid:!1}),s.box(2.9,.06,.06,"#aaa",r,a,{y:1.85,solid:!1});const o=dn.filter(h=>(h.cat||"track")===n.id);o.forEach((h,u)=>s.box(.42,n.id==="cap"||n.id==="shoes"?.3:.9,.5,h.suit,r-1.1+u*(2.2/Math.max(1,o.length-1)),a,{y:n.id==="cap"||n.id==="shoes"?1.3:.9,solid:!1})),s.rects.push({x0:r-1.5,x1:r+1.5,z0:a-.4,z1:a+.4});const c=o[1]||o[0],l={skin:"#e8e8e8",hair:"#e8e8e8",hairStyle:3,suit:"#3a3a44",piping:"#ffffff",top:"track",cap:null,shoes:null};n.id==="cap"?l.cap=c.suit:n.id==="shoes"?l.shoes=c.suit:(l.suit=c.suit,l.piping=c.piping||"#fff",l.top=n.id),s.npc(r,a+1,{look:l,face:0}),s.hotspot({id:"rack-"+n.id,kind:"shop",cat:n.id,x:r,z:a+2.4,label:n.name,icon:n.icon})}),s.box(4,1.1,1.2,"#ffcf3d",7,3.6),s.npc(7,2.6,{face:0,look:{skin:"#734a30",hair:"#141010",hairStyle:1,suit:"#121214",piping:"#ffcf3d",top:"hoodie",cap:"#1a38d9",shoes:"#fafafa"}}),s.hotspot({id:"staff",x:7,z:5.2,label:"Staff counter",icon:"💼",actions:["DegeshShift","TrainerFlip"],blurb:"Work a shift on the floor, or flip trainers on the resale table."}),s.box(.1,2.2,1.6,"#bfe3ff",-10.9,3,{solid:!1,emissive:"#9fd3ff",ei:.35}),s.hotspot({id:"mirror",kind:"wardrobe",x:-9.6,z:3,label:"Mirror (your wardrobe)",icon:"🪞"});const t=new ln({color:"#ffcf3d",transparent:!0,opacity:.12,depthWrite:!1});for(let n=0;n<5;n++){const i=new xe(new Aa(1.6,24),t);i.rotation.x=-Math.PI/2,i.position.set(-8.4+n*4.2,.02,-2.6),s.group.add(i)}}};const Qr="freshers_web_save_v1",vv=30,_v=12,ys=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],Ce=s=>(s<0?"-":"")+"£"+(Math.abs(s)/100).toFixed(2),Zs=(s,e,t)=>Math.max(e,Math.min(t,s)),ft=s=>s[Math.floor(Math.random()*s.length)],Dh=5,Ih={mum:{name:"Mum ❤️",icon:"👩🏾"},flat:{name:"Flat 12 group chat",icon:"🏠"},uni:{name:"Uni Portal",icon:"🎓"},su:{name:"Students' Union 🎉",icon:"🎉"}};class zu{constructor(){this.listeners={},this.paused=!0,this.fastForward=!1,this.asleep=!1,this.state=null}on(e,t){var n;((n=this.listeners)[e]||(n[e]=[])).push(t)}emit(e,...t){(this.listeners[e]||[]).forEach(n=>n(...t))}notify(e,t="info"){this.emit("notify",e,t)}static hasSave(){try{return!!localStorage.getItem(Qr)}catch{return!1}}newGame(e){this.state={v:1,name:e.name,look:e.look,outfit:"royal",owned:["royal"],course:e.course||"general",day:1,hour:8,money:tv,stats:{grades:55,energy:90,rep:10,stress:15},heat:0,housing:0,businesses:[],mission:{i:0,step:0,progress:0},attended:{},perDay:{},incomeToday:{},chatted:{},ledger:[],gameOver:!1,pos:null},this.migrate(this.state),this.state.v=Dh,this.apply("LoanDrop",Zr,"Student loan, term 1"),this.notify(`Your student loan landed: +${Ce(Zr)}`,"money"),this.quietMsgs=!0,this.message("mum","Mum","Have you settled in? Text me back when you see this ❤️"),this.message("flat","Priya","Welcome to Flat 12! Kitchen rota is on the fridge 🙃"),this.seedFeed(),this.message("uni","Uni Portal","Welcome to term 1. Your timetable, coursework and exams are in the Uni app. Exams are in week 4."),this.quietMsgs=!1,this.snapshotDay(),this.save(!0),this.emit("changed"),this.emit("mission")}load(){try{const e=JSON.parse(localStorage.getItem(Qr));return!e||!(e.v>=1)?!1:(e.v===1&&e.mission.i>=1&&(e.mission.i+=1),e.v<3&&e.mission.i>=iv&&(e.mission.i+=1),e.v<4&&e.mission.i>=sv&&(e.mission.i+=1),e.v<5&&e.mission.i>=rv&&(e.mission.i+=1),this.migrate(e),e.v=Dh,this.state=e,e.feed.length||this.seedFeed(),this.snapshotDay(),this.emit("changed"),this.emit("mission"),!0)}catch{return!1}}migrate(e){var t,n,i,r;e.friends||(e.friends={}),e.feed||(e.feed=[]),e.threads||(e.threads={}),e.flags||(e.flags={}),e.uni||(e.uni={assign:{},marks:[],held:0,attended:0,revision:0}),(t=e.uni).assign||(t.assign={}),(n=e.uni).marks||(n.marks=[]),e.partner===void 0&&(e.partner=null),e.calls||(e.calls=[]),e.cap===void 0&&(e.cap=null),e.shoes===void 0&&(e.shoes=null),e.loans||(e.loans=[]),(i=e.uni).log||(i.log=[]),(r=e.uni).register||(r.register={}),e.stats.hunger===void 0&&(e.stats.hunger=75),e.stats.hygiene===void 0&&(e.stats.hygiene=85),e.groceries||(e.groceries=0),e.course||(e.course="general"),e.decor||(e.decor=[]),e.driving||(e.driving={lessons:0,theory:!1,licence:!1}),e.vehicles||(e.vehicles=[]),e.perWeek||(e.perWeek={}),e.flags&&e.flags.laundry===void 0&&(e.flags.laundry=e.day)}save(e=!1){try{localStorage.setItem(Qr,JSON.stringify(this.state))}catch{}e||this.notify("Game saved"),this.emit("saved")}wipe(){try{localStorage.removeItem(Qr)}catch{}}get s(){return this.state}get weekdayIndex(){return(this.s.day-1)%7+1}get weekday(){return ys[this.weekdayIndex-1]}get week(){return Math.floor((this.s.day-1)/7)+1}get timeText(){const e=Math.floor(this.s.hour),t=Math.floor((this.s.hour-e)*60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}get term(){return Math.floor((this.s.day-1)/gs)+1}get dayInTerm(){return(this.s.day-1)%gs+1}get weekInTerm(){return Math.floor((this.dayInTerm-1)/7)+1}get examWeek(){return this.weekInTerm===4}dayLabel(e){const t=(this.term-1)*gs+e;return`${ys[(t-1)%7].slice(0,3)} (day ${t})`}get period(){const e=this.s.hour;return e<12?"Morning":e<17?"Afternoon":e<21?"Evening":"Night"}tick(e){if(!this.state||this.paused||this.s.gameOver)return;const t=this.fastForward?_v:1;this.advance(e*t/vv)}advance(e){let t=e;for(;t>1e-9&&!this.s.gameOver;){const n=Math.floor(this.s.hour+1e-9)+1,i=n-this.s.hour;t>=i-1e-9?(this.s.hour=n,t-=i,this.onHour()):(this.s.hour+=t,t=0)}this.emit("time")}onHour(){const e=()=>this.s;this.s.hour>=24&&(this.s.hour-=24,this.s.day+=1,this.onNewDay());const t=this.s.hour;if(this.change("hunger",this.asleep?-1.5:-4,!0),this.change("hygiene",this.asleep?-.8:-2.2,!0),e().stats.hunger<=0&&!this.asleep&&(this.change("energy",-4,!0),this.change("stress",2,!0)),this.asleep||(this.change("energy",-2.5,!0),this.change("stress",.6,!0)),this.s.heat>0){const r=this.heatLevel;this.s.heat=Math.max(0,this.s.heat-(this.asleep?6:3)),this.heatLevel<r&&(this.heatLevel===1&&this.notify("Security have stopped watching you."),this.heatLevel===0&&this.notify("Things have cooled off."))}if(this.examWeek)for(const r of mi){const a=`${this.term}:exam:${r.module}`;r.wd===this.weekdayIndex&&t===r.start+r.hours&&!this.s.uni.assign[a]&&(this.s.uni.assign[a]={done:!0,mark:0},this.s.uni.marks.push({term:this.term,title:`${r.module} exam`,mark:0}),this.change("grades",-6,!0),this.notify(`You missed your ${r.module} exam. 0%. Grades -6`,"bad"),this.message("uni","Uni Portal",`You did not attend the ${r.module} exam. Mark recorded: 0%.`))}else for(const r of fi)r.day===this.weekdayIndex&&t===r.start+r.hours&&(this.s.uni.held++,this.s.attended[this.lectureKey(r)]?this.s.uni.attended++:(this.change("grades",-6,!0),this.notify(`You missed ${r.module}. Grades -6`,"bad")));this.hourlyMessages(t);const n=this.s.stats,i=this.s.flags;n.hunger<20&&i.hungryWarn!==this.s.day&&!this.asleep&&(i.hungryWarn=this.s.day,this.notify("You're starving. Eat something: canteen, meal deal, or cook in your flat.","bad")),n.hygiene<25&&i.smellWarn!==this.s.day&&!this.asleep&&(i.smellWarn=this.s.day,this.notify("People are keeping their distance... time for a shower 😬 (Rep gains halved)","bad")),this.s.day-(i.laundry??this.s.day)>=7&&i.laundryWarn!==this.s.day&&t===10&&(i.laundryWarn=this.s.day,this.message("flat","Priya","Whose laundry basket is overflowing in the hall 👀 Do your washing please")),this.checkLimits(),this.emit("changed")}onNewDay(){if(this.s.perDay={},this.s.incomeToday={},this.weekdayIndex===1){const n=li[this.s.housing].rent;this.apply("Rent",n,"Weekly rent")?this.notify(`Rent paid: -${Ce(n)}`,"money"):this.notify("You couldn't pay rent. The landlord is not happy.","bad")}let e=0;for(const n of this.s.businesses){const i=nr.find(r=>r.id===n);i&&this.apply("Business",i.perDay,i.name)&&(e+=i.perDay)}e>0&&this.notify(`Your businesses made ${Ce(e)} overnight`,"money");const t=this.s;if(this.uniNewDay(),this.loanNewDay(),this.eventNewDay(),this.hasDecor("poster")&&this.change("rep",1,!0),this.hasDecor("plant")&&this.change("stress",-3,!0),t.partner){const n=t.partner;n.lastSeen!==void 0&&t.day-n.lastSeen>2&&(n.bond=Math.max(0,n.bond-4)),n.bond<=0&&(this.message("partner",n.name,"I don't think this is working. We barely talk. Let's just be friends."),this.notify(`${n.name} broke up with you. Keep in touch next time.`,"bad"),t.friends[n.name]=40,t.partner=null,this.change("stress",15,!0))}for(let n=0;n<2;n++)this.addPost(ft(wl),ft(cv),5+Math.floor(Math.random()*60))}assignKey(e){return`${this.term}:${e.id}`}assignState(e){var t,n;return(t=this.s.uni.assign)[n=this.assignKey(e)]||(t[n]={work:0,done:!1,mark:null})}openAssignments(){const e=this.dayInTerm;return Es.filter(t=>t.set<=e&&e<=t.due&&!this.assignState(t).done).sort((t,n)=>t.due-n.due)}currentExam(){return this.examWeek&&mi.find(e=>e.wd===this.weekdayIndex&&this.s.hour>=e.start&&this.s.hour<e.start+e.hours)||null}examKey(e){return`${this.term}:exam:${e.module}`}uniNewDay(){const e=this.dayInTerm,t=this.s;e===1&&t.day>1&&this.endTerm();for(const n of Es){const i=this.assignState(n);e===n.set&&this.message("uni","Uni Portal",`New coursework: ${n.title} (${n.module}). Due ${this.dayLabel(n.due)} 23:59. Work on it in the Library, then submit in the Uni app.`),e===n.due-2&&!i.done&&this.message("uni","Uni Portal",`Reminder: ${n.title} is due in 2 days. Progress ${Math.min(i.work,n.work)}/${n.work}.`),e===n.due+1&&!i.done&&(i.done=!0,i.mark=0,t.uni.marks.push({term:this.term,title:n.title,mark:0}),this.change("grades",-5,!0),this.notify(`You missed the deadline for ${n.title}. 0%. Grades -5`,"bad"),this.message("uni","Uni Portal",`${n.title} was not submitted. Mark recorded: 0%.`))}e===15&&this.message("uni","Uni Portal","Exam timetable is out: Statistics Mon 10:00, Academic Writing Tue 10:00, Intro to Uni Life Wed 14:00, all in the Sports Hall in week 4. Revision is open in the Library."),e===21&&this.message("uni","Uni Portal","Exams start tomorrow. Good luck! Sports Hall, bring your student card.")}submit(e){const t=Es.find(r=>r.id===e);if(!t||!this.openAssignments().includes(t))return!1;const n=this.assignState(t);if(n.work<t.work)return this.notify(`Not finished: ${n.work}/${t.work} sessions done. Work on it in the Library.`,"bad"),!1;const i=Math.round(Zs(36+this.s.stats.grades*.32+(n.work-t.work)*4+Math.random()*12,20,95));return n.done=!0,n.mark=i,this.s.uni.marks.push({term:this.term,title:t.title,mark:i}),this.change("grades",Math.round((i-50)/6)+3,!0),this.notify(`Submitted ${t.title}. Mark: ${i}% (${Cn(i)})`,"good"),this.message("uni","Uni Portal",`Your mark for ${t.title}: ${i}% (${Cn(i)}).`),this.completed("Submit"),this.emit("changed"),!0}endTerm(){var a;const e=this.s,t=this.term-1,n=e.uni.marks.filter(o=>o.term===t),i=n.length?Math.round(n.reduce((o,c)=>o+c.mark,0)/n.length):0,r=e.uni.held?Math.round(e.uni.attended/e.uni.held*100):100;if(this.emit("termreport",{term:t,marks:n,avg:i,cls:Cn(i),attendance:r}),this.message("uni","Uni Portal",`Term ${t} results: average ${i}% (${Cn(i)}). Attendance ${r}%. Term ${this.term} starts today.`),t%Ri===0){const o=t/Ri,c=e.uni.marks.filter(h=>h.term>t-Ri),l=c.length?Math.round(c.reduce((h,u)=>h+u.mark,0)/c.length):0;if(this.emit("yearreport",{year:o,avg:l,cls:Cn(l),money:e.money,worth:this.netWorth,rep:e.stats.rep,businesses:e.businesses.length,friends:Object.keys(e.friends).length,partner:((a=e.partner)==null?void 0:a.name)||null,missions:e.mission.i,outfits:e.owned.length}),this.completed("Year"),o===3){const h=e.uni.marks,u=h.length?Math.round(h.reduce((v,m)=>v+m.mark,0)/h.length):0,d=u+e.stats.rep/4+(e.flags.internship?12:0),f={cyber:["Junior SOC Analyst","Graduate Security Consultant at a Big Four firm"],business:["Sales Executive","Graduate Management Trainee at a FTSE 100 company"],law:["Paralegal","Training Contract at a City law firm"],nursing:["Band 5 Staff Nurse","Band 5 Nurse on an NHS graduate programme"],computing:["Junior Developer","Graduate Software Engineer at a big tech company"],general:["Graduate Assistant","Graduate Scheme at a big London company"]}[e.course]||["Graduate Assistant","Graduate Scheme"],g=d>=75?f[1]+" (£34,000)":d>=50?f[0]+" (£26,000)":"No offer yet: keep applying";this.emit("graduation",{avg:u,cls:Cn(u),offer:g,course:e.course}),this.completed("Graduate")}}e.uni.held=0,e.uni.attended=0,e.uni.revision=0,this.apply("LoanDrop",Zr,`Student loan, term ${this.term}`)&&this.notify(`Term ${this.term} student loan landed: +${Ce(Zr)}`,"money")}get uniAverage(){const e=this.s.uni.marks;return e.length?Math.round(e.reduce((t,n)=>t+n.mark,0)/e.length):null}message(e,t,n){var r;const i=(r=this.s.threads)[e]||(r[e]={msgs:[],unread:0});i.msgs.push({from:t,text:n,day:this.s.day,time:this.timeText}),i.msgs.length>60&&i.msgs.shift(),t!=="me"&&i.unread++,this.quietMsgs||this.emit("msg",e,t,n)}get unread(){return Object.values(this.s.threads).reduce((e,t)=>e+(t.unread||0),0)}hourlyMessages(e){const t=this.s;if(e===19&&Math.random()<.6&&this.message("flat",ft(Eh),ft(ov)),e===12&&Math.random()<.3&&this.message("mum","Mum",ft(lv)),e===18&&this.weekdayIndex===7&&(this.asleep?this.message("mum","Mum","Sunday call? Tell me how the week went."):this.emit("incoming","mum")),t.partner&&(e===9&&Math.random()<.6&&this.message("partner",t.partner.name,ft(av)),e===21&&!this.asleep&&Math.random()<.2&&t.flags.call_partner!==t.day&&this.emit("incoming","partner")),e===17&&Math.random()<.35){const n=Object.entries(t.friends).filter(([,i])=>i>=20);if(n.length){const[i]=ft(n);this.message("f:"+i,i,ft(["SU tonight?","Canteen?","You going to the lecture tomorrow?","Five-a-side later? ⚽","Bored. Entertain me"]))}}}replies(e){const t=this.s.flags,n=this.week;if(e==="mum")return[{id:"mumok",text:"All good mum ❤️",used:t.mumok===this.s.day},{id:"mummoney",text:"Can you send money? 🙏",used:t.mummoney===n}];if(e==="flat")return[{id:"flatlol",text:"😂😂",used:t.flatlol===this.s.day},{id:"flatmilk",text:"Who took my milk??",used:t.flatmilk===this.s.day},{id:"flatparty",text:"Party at ours Friday?",used:t.flatparty===this.s.day}];if(e==="partner")return[];if(e.startsWith("f:")){const i=e.slice(2);return[{id:"hi",text:"You good?",used:t["hi"+i]===this.s.day},{id:"notes",text:"Got the lecture notes?",used:t["notes"+i]===this.s.day},{id:"money",text:"Lend me £10?",used:t["money"+i]===n}]}return[]}reply(e,t,n){const i=this.replies(e).find(h=>h.id===t);if(!i||i.used)return!1;const r=this.s.flags,a=this.s;this.message(e,"me",i.text);let o=null,c=null,l=()=>{};if(e==="mum")c="Mum",t==="mumok"?(r.mumok=a.day,o=ft(["Good. Eat well! ❤️","Thank God. Call me Sunday.","Proud of you my child."]),l=()=>{this.change("stress",-5,!0),this.completed("TextMum")}):(r.mummoney=this.week,Math.random()<.6?(o="I've sent £20. Don't waste it.",l=()=>{this.apply("Gift",2e3,"Mum"),this.notify("Mum sent you £20","money"),this.completed("TextMum")}):(o="Budget, my child. Budget.",l=()=>this.completed("TextMum")));else if(e==="flat")r[t]=a.day,c=ft(Eh),o=t==="flatparty"?"Yesss. I'll bring speakers 🔊":ft(["Nah that was 4B 100%","LOL","Not me 👀","Say less","Respect"]),l=()=>{this.change("stress",-2,!0),this.change("rep",1,!0)};else if(e.startsWith("f:")){const h=e.slice(2),u=a.friends[h]||0;c=h,t==="hi"&&(r["hi"+h]=a.day,o=ft(js.hi),l=()=>{a.friends[h]=Math.min(100,u+4),this.change("stress",-2,!0)}),t==="notes"&&(r["notes"+h]=a.day,u>=30?(o=ft(js.notes),l=()=>{this.change("grades",2,!0),this.notify(`${h} sent you their notes. Grades +2`,"good")}):o=ft(js.notesNo)),t==="money"&&(r["money"+h]=this.week,u>=50&&Math.random()<.7?(o=ft(js.money),l=()=>{this.apply("Gift",1e3,`Borrowed from ${h}`),this.notify(`${h} lent you £10`,"money")}):(o=ft(js.moneyNo),l=()=>{a.friends[h]=Math.max(0,u-3)}));const d=l;l=()=>{d(),this.completed("FriendText")}}return setTimeout(()=>{this.state&&(this.message(e,c,o),l(),this.emit("changed"),n==null||n())},900+Math.random()*800),!0}befriend(e){const t=this.s,n=!(e in t.friends);t.friends[e]=Math.min(100,(t.friends[e]||0)+12),n&&(this.notify(`${e} is now in your Friends. Text them from your phone.`,"good"),this.message("f:"+e,e,ft(["Nice meeting you! This is my number 📱","Yo, saved your number","Hey! Add me on Campusgram"])))}addPost(e,t,n,i=!1){this.s.feed.unshift({who:e,text:t,likes:n,day:this.s.day,time:this.timeText,mine:i}),this.s.feed.length>40&&this.s.feed.pop(),this.emit("feed")}contacts(){var n;const e=this.s,t=[{id:"mum",name:"Mum ❤️",kind:"mum"}];e.partner&&t.push({id:"partner",name:e.partner.name,kind:"partner"});for(const[i,r]of Object.entries(e.friends).sort((a,o)=>o[1]-a[1]))i!==((n=e.partner)==null?void 0:n.name)&&t.push({id:"f:"+i,name:i,kind:"friend",level:r});return t}callBlocked(e){return this.s.flags["call_"+e]===this.s.day?"Already spoke today":e.startsWith("f:")&&(this.s.friends[e.slice(2)]||0)<20?"Not close enough to call yet (20+)":null}callTopics(e){const t=this.s;if(e==="mum")return[{id:"uni",text:"Tell her about uni"},{id:"money",text:"Ask for money"},{id:"love",text:"Say you love her"}];if(e==="partner")return[{id:"sweet",text:"Sweet talk"},{id:"date",text:"Plan a date"}];const n=e.slice(2),i=t.friends[n]||0,r=[{id:"catch",text:"Catch up"},{id:"invite",text:"Come to the SU tonight?"}];return!t.partner&&i>=60&&r.push({id:"askout",text:"❤️ Ask them out"}),r}startCall(e){const t=this.callBlocked(e);if(t)return this.notify(t,"bad"),null;this.s.flags["call_"+e]=this.s.day;const n=e==="mum"?"mum":e==="partner"?"partner":"friend";return this.s.calls.unshift({who:e,day:this.s.day,time:this.timeText}),this.s.calls.length>20&&this.s.calls.pop(),e==="mum"&&this.completed("CallMum"),n==="friend"&&this.completed("CallFriend"),n==="partner"&&(this.s.partner.lastSeen=this.s.day),ft(wh[n].hello)}callSay(e,t){const n=this.s,i=wh;if(this.advance(.25),e==="mum"){if(t==="uni")return this.change("stress",-8,!0),this.emit("changed"),ft(i.mum.uni);if(t==="love")return this.change("stress",-4,!0),this.emit("changed"),ft(i.mum.love);if(t==="money")return n.flags.mummoney===this.week||Math.random()<.4?(n.flags.mummoney=this.week,ft(i.mum.moneyNo)):(n.flags.mummoney=this.week,this.apply("Gift",3e3,"Mum"),this.notify("Mum sent you £30","money"),this.emit("changed"),ft(i.mum.money))}if(e==="partner"){if(t==="sweet")return n.partner.bond=Math.min(100,n.partner.bond+5),this.change("stress",-6,!0),this.emit("changed"),ft(i.partner.sweet);if(t==="date")return"Yes! Where are we going? (Pick a date in your chat with me)"}if(e.startsWith("f:")){const r=e.slice(2),a=n.friends[r]||0;if(t==="catch")return n.friends[r]=Math.min(100,a+6),this.change("stress",-5,!0),this.emit("changed"),ft(i.friend.catch);if(t==="invite")return a>=30&&Math.random()<.8?(n.friends[r]=Math.min(100,a+4),n.flags.suInvite=n.day,this.emit("changed"),ft(i.friend.invite)+" (Bonus Rep at the SU tonight)"):ft(i.friend.inviteNo);if(t==="askout")return this.askOut(r).text}return"..."}askOutBlocked(e){return this.s.partner?`You're with ${this.s.partner.name}`:(this.s.friends[e]||0)<60?"Get closer first (friendship 60+)":this.s.flags["askout"+e]===this.week?"You already asked this week":null}askOut(e){const t=this.askOutBlocked(e);if(t)return this.notify(t,"bad"),{ok:!1,text:t};const n=this.s,i=n.friends[e];n.flags["askout"+e]=this.week;const r=Math.min(.92,.35+n.stats.rep/200+(i-60)/80);return Math.random()<r?(n.partner={name:e,bond:50,since:n.day,lastSeen:n.day},this.change("rep",5,!0),this.change("stress",-10,!0),this.notify(`${e} said yes! You're going out now ❤️`,"good"),this.message("partner",e,"So... this is happening 😊 Plan us a date?"),this.addPost(e,`Off the market ❤️ (with ${n.name})`,30+Math.floor(Math.random()*60)),this.completed("AskOut"),this.emit("changed"),{ok:!0,text:"Honestly? I was hoping you'd ask. Yes! 😊"}):(n.friends[e]=Math.max(0,i-8),this.change("stress",8,!0),this.notify(`${e} said they'd rather stay friends. Ouch.`,"bad"),this.emit("changed"),{ok:!1,text:"Aw... I think we're better as friends. Sorry!"})}dateBlocked(e){if(!this.s.partner)return"You need a partner first";if(this.s.flags.date===this.s.day)return"One date a day";const t=this.s.hour;return e.open&&!(t>=e.open[0]&&t<e.open[1])?`Only ${e.open[0]}:00-${e.open[1]}:00`:this.canAfford(e.cost)?null:"Can't afford it"}goOnDate(e){const t=Fu.find(a=>a.id===e),n=t?this.dateBlocked(t):"No such date";if(n)return this.notify(n,"bad"),!1;const i=this.s,r=i.partner;return this.apply("Social",t.cost,`Date with ${r.name}`)?(i.flags.date=i.day,this.advance(t.hours),r.bond=Math.min(100,r.bond+t.bond),r.lastSeen=i.day,this.change("stress",t.stress,!0),this.change("rep",t.rep,!0),this.change("energy",-5,!0),this.notify(`Lovely date with ${r.name}. Stress ${t.stress}, bond +${t.bond}`,"good"),this.message("partner",r.name,ft(["That was so nice 🥰","Again soon?","Best day this week ❤️"])),this.completed("Date"),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}breakUp(){const e=this.s;if(!e.partner)return;const t=e.partner.name;this.message("partner",t,"Oh. Okay. Take care of yourself."),e.friends[t]=30,e.partner=null,this.change("stress",10,!0),this.notify(`You and ${t} broke up.`,"bad"),this.emit("changed")}barber(e){return this.apply("Shop",vs,"Barber")?(this.advance(1.5),this.s.look=e,this.change("rep",2,!0),this.notify("Fresh trim. Rep +2","good"),this.emit("restyle",e),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}get netWorth(){return this.s.money+this.s.businesses.reduce((e,t)=>{var n;return e+Math.round((((n=nr.find(i=>i.id===t))==null?void 0:n.price)||0)*.8)},0)}myStats(){return{worth:this.netWorth,rep:Math.round(this.s.stats.rep),avg:this.uniAverage??0,day:this.s.day}}rivals(){const e=this.s.day;return wl.map((t,n)=>{let i=0;for(const a of t)i=(i*33+a.charCodeAt(0))%9973;const r=a=>i*(a+7)%1e3/1e3;return{name:t,npc:!0,worth:Math.round(6e4+r(1)*18e4+e*(800+r(2)*2600)),rep:Math.min(100,Math.round(8+r(3)*30+e*(.2+r(4)*.9))),avg:Math.round(42+r(5)*30)}})}seedFeed(){this.addPost("Amara","Moving day done. Flat 12 represent 🏠",34),this.addPost("Kofi","Who else is in Statistics on Thursday 👀",12),this.addPost("DEGESH","Pop-up is open on campus. Royal Blue, Jet Black, Cream, Forest. Red Drop is limited 🔥",120)}canPost(){return this.s.flags.posted===this.s.day?"You already posted today":null}postSelfie(e){if(this.canPost())return this.notify(this.canPost(),"bad"),null;const t=this.s,n=dn.find(o=>o.id===t.outfit),i=t.outfit!=="royal"&&e==="degesh"?Mo.degesh:Mo[e]||Mo.default,r=Math.round(4+t.stats.rep*1.4+((n==null?void 0:n.rep)||0)*3+Object.keys(t.friends).length*2+Math.random()*12);t.flags.posted=t.day,this.addPost(t.name,i,r,!0);const a=Math.min(6,1+Math.floor(r/20));return this.change("rep",a,!0),this.notify(`Your post got ${r} likes. Rep +${a}`,"good"),this.completed("Post"),this.emit("changed"),{who:t.name,text:i,likes:r}}get heatLevel(){const e=this.s.heat;return e>=60?3:e>=40?2:e>=20?1:0}get heatName(){return["Clean","People are talking","Security watching","Fined"][this.heatLevel]}change(e,t,n=!1){var i;if(e==="heat")return this.addHeat(t);e==="rep"&&t>0&&this.s.stats.hygiene!==void 0&&this.s.stats.hygiene<25&&(t=Math.ceil(t/2)),e==="hygiene"&&t>0&&this.s.day-(((i=this.s.flags)==null?void 0:i.laundry)??this.s.day)>=7&&(t=Math.min(t,70-this.s.stats.hygiene)),this.s.stats[e]=Zs((this.s.stats[e]??50)+t,0,100),n||this.checkLimits()}addHeat(e){if(e<=0)return;const t=this.heatLevel;this.s.heat=Zs(this.s.heat+e,0,100);const n=this.heatLevel;if(n>t&&(n===1&&this.notify("Heat 1: people are talking about you. Maybe lie low.","bad"),n===2&&this.notify("Heat 2: campus security are watching. No more mischief until things cool off.","bad"),n===3)){const i=this.apply("Fine",4e3,"Accommodation fine");this.notify(i?"Heat 3: Accommodation fined you £40.00.":"Heat 3: you couldn't pay the fine. It's going on your record.","bad"),this.change("stress",10,!0),this.s.heat=45}}checkLimits(){if(!(this.s.gameOver||this.resolving)){this.resolving=!0;try{const e=this.s.stats;e.energy<=0&&(this.notify("You passed out from exhaustion and lost the morning.","bad"),this.sleepFor(10),e.energy=35,e.stress=Zs(e.stress+10,0,100)),e.stress>=100&&(this.notify("Burnout. You spend the day in bed recovering.","bad"),this.sleepFor(12),e.stress=60,e.energy=Math.max(e.energy,50)),e.grades<=0&&(this.s.gameOver=!0,this.notify("Kicked out: your grades hit zero.","bad"),this.emit("gameover"))}finally{this.resolving=!1}}}sleepFor(e){this.asleep=!0,this.advance(e),this.asleep=!1}apply(e,t,n){const i=Jr[e];if(!i||t<=0||t>i.max)return!1;if(i.income){const r=this.s.incomeToday[e]||0;if(i.cap&&r+t>i.cap)return!1;this.s.incomeToday[e]=r+t,this.s.money+=t}else{if(this.s.money-t<-5e4)return!1;this.s.money-=t}return this.s.ledger.unshift({day:this.s.day,time:this.timeText,type:e,amount:i.income?t:-t,note:n}),this.s.ledger.length>60&&this.s.ledger.pop(),this.emit("money",i.income?t:-t),!0}canAfford(e){return this.s.money-e>=-5e4}lectureKey(e){return`${this.s.day}:${e.start}`}currentLecture(){return this.examWeek?null:fi.find(e=>e.day===this.weekdayIndex&&this.s.hour>=e.start&&this.s.hour<e.start+e.hours)||null}nextLectureText(){if(this.examWeek){const e=mi.filter(n=>!this.s.uni.assign[this.examKey(n)]&&(n.wd>this.weekdayIndex||n.wd===this.weekdayIndex&&this.s.hour<n.start+n.hours));if(!e.length)return"Exams done for this term";const t=e[0];return`EXAM ${ys[t.wd-1].slice(0,3)} ${t.start}:00 ${t.module} (Sports Hall)`}for(let e=0;e<8;e++){const t=(this.weekdayIndex-1+e)%7+1,n=fi.filter(a=>a.day===t&&!(e===0&&a.start+a.hours<=this.s.hour)).sort((a,o)=>a.start-o.start);if(!n.length)continue;const i=n[0];return e===0&&this.s.hour>=i.start?`NOW: ${i.module} (until ${i.start+i.hours}:00)`:`${e===0?"Today":e===1?"Tomorrow":ys[t-1]} ${String(i.start).padStart(2,"0")}:00 - ${i.module}`}return"None this week"}blocked(e){var r;const t=pi[e];if(!t)return null;if(this.s.gameOver)return"You have been kicked out";const n=this.s.hour;if(t.open&&!(n>=t.open[0]&&n<t.open[1]))return`Open ${t.open[0]}:00-${t.open[1]===24?"00":t.open[1]}:00`;if(t.perDay&&(this.s.perDay[e]||0)>=t.perDay)return t.perDay===1?"Done for today":"That is enough for today";if(t.needsLecture){const a=this.currentLecture();if(!a)return`No lecture right now. ${this.nextLectureText()}`;if(this.s.attended[this.lectureKey(a)])return"Already attended"}if(t.needsDecor&&!this.hasDecor(t.needsDecor))return`You need a ${(r=El.find(a=>a.id===t.needsDecor))==null?void 0:r.name.toLowerCase()} (Homeware store, town)`;if(t.needsFlag&&!this.s.flags[t.needsFlag])return"You need an internship first (Careers Fair, then interview at the station)";if(t.needsGroceries&&!this.s.groceries)return"No groceries. Buy some at the Corner Shop or the market";if(t.days&&!t.days.includes(this.weekdayIndex))return`Office hours: ${t.days.map(a=>ys[a-1].slice(0,3)).join(" & ")} ${t.open[0]}:00-${t.open[1]}:00`;if(t.perWeek&&this.s.perWeek[e]===this.week)return"Already done this week";if(t.needsAssignment&&!this.openAssignments().length)return"No coursework set right now (check the Uni app)";if(t.needsAssignment&&!this.openAssignments().find(o=>this.assignState(o).work<o.work+2))return"Coursework is ready: submit it in the Uni app";if(t.needsRevision&&this.dayInTerm<15)return"Revision opens in week 3";if(t.needsRevision&&this.dayInTerm>24)return"Exams are over for this term";if(t.needsExam&&this.s.flags.lostCard)return"You need your student card for exams. Replace it at Student Services";if(t.needsExam){const a=this.currentExam();if(!a)return this.examWeek?"No exam right now. Check the Uni app":"Exams are in week 4 of each term";if(this.s.uni.assign[this.examKey(a)])return"Already sat this one"}return(t.stats&&t.stats.heat>0||t.fail&&t.fail.stats&&t.fail.stats.heat>0)&&this.heatLevel>=2?"Security are watching you. Lie low first":t.money&&!Jr[t.money.type].income&&!this.canAfford(t.money.amount)?"Can't afford it":null}doActivity(e){var u;const t=this.blocked(e);if(t)return this.notify(t,"bad"),!1;const n=pi[e],i=n.needsLecture?this.currentLecture():null,r=n.needsExam?this.currentExam():null,a=n.needsAssignment?this.openAssignments().find(d=>this.assignState(d).work<d.work+2):null,o=a?this.assignState(a):null,c=r?this.examKey(r):null;if(c&&(this.s.uni.assign[c]={done:!0,mark:null}),n.money&&!Jr[n.money.type].income){const d=(u=n.tags)!=null&&u.includes("Train")&&this.s.flags.railcard?Math.round(n.money.amount*.67):n.money.amount;if(!this.apply(n.money.type,d,n.name))return this.notify("Card declined.","bad"),!1}if(this.s.perDay[e]=(this.s.perDay[e]||0)+1,i&&(this.s.attended[this.lectureKey(i)]=!0),this.advance(n.hours),n.fail&&Math.random()<n.fail.chance*(e==="HostParty"&&this.hasDecor("speaker")?.5:1)){const d=n.fail;d.money&&this.apply(d.money.type,d.money.amount,n.name+" (went wrong)"),e==="Club"&&Math.random()<.5&&(this.s.flags.lostCard=!0,this.notify("Your student card was in that wallet. Get a new one at Student Services.","bad"));for(const[f,g]of Object.entries(d.stats||{}))this.change(f,g,!0);return this.checkLimits(),this.notify(d.text,"bad"),this.emit("changed"),!0}n.money&&Jr[n.money.type].income&&this.apply(n.money.type,n.money.amount,n.name);for(const[d,f]of Object.entries(n.stats||{}))this.change(d,f,!0);this.checkLimits();let l=n.done,h="";if(a){const d=a,f=o,g=this.s.loans.find(v=>{var m;return((m=Xn.find(p=>p.id===v.id))==null?void 0:m.module)===d.module});f.work+=g?2:1,g&&(h=" Your library book helped: double progress."),l=(f.work>=d.work?`${d.title}: ready to submit (${Math.min(f.work,d.work)}/${d.work}). Submit it in the Uni app on your phone.`:`${d.title}: ${f.work}/${d.work} sessions done.`)+h}if(n.groceries&&(this.s.groceries+=n.groceries),e==="VisitHome"&&(this.apply("Gift",4e3,"Mum"),this.message("mum","Mum","It was so good to see you. Text me when you get back ❤️")),e==="HostParty"&&this.hasDecor("lights")&&(this.change("rep",3,!0),l+=" The fairy lights were a vibe: Rep +3"),n.needsGroceries&&(this.s.groceries=Math.max(0,this.s.groceries-1)),e==="Laundry"&&(this.s.flags.laundry=this.s.day),n.perWeek&&(this.s.perWeek[e]=this.week),e==="SUHangout"&&this.weekdayIndex===3&&this.s.hour>=18&&(this.change("rep",4,!0),l+=" Wednesday society night: Rep +4"),n.needsRevision&&(this.s.uni.revision+=this.s.loans.length?2:1,this.s.loans.length&&(l+=" (Library books: double revision)")),e==="SUHangout"&&this.s.flags.suInvite===this.s.day&&(this.change("rep",4,!0),l+=" Your mate came too: Rep +4",this.s.flags.suInvite=-1),r){const d=Math.round(Zs(30+this.s.stats.grades*.3+Math.min(this.s.uni.revision,6)*4+Math.random()*10,15,95));this.s.uni.assign[c]={done:!0,mark:d},this.s.uni.marks.push({term:this.term,title:`${r.module} exam`,mark:d}),this.change("grades",Math.round((d-50)/6)+2,!0),l=`${r.module} exam: ${d}% (${Cn(d)})`,this.message("uni","Uni Portal",`Provisional result, ${r.module} exam: ${d}%.`)}return this.notify(l,"good"),this.completed(e),(n.tags||[]).forEach(d=>this.completed(d)),i&&this.completed("Lecture:"+i.module),this.emit("changed"),!0}canSleep(){const e=this.s.hour;return e>=20||e<5||this.s.stats.energy<30?null:"Too early (after 20:00, or when exhausted)"}sleep(){const e=this.canSleep();if(e)return this.notify(e,"bad"),!1;const t=(8-this.s.hour+24)%24||24;return this.sleepFor(t),this.s.stats.energy=100,this.change("stress",li[this.s.housing].sleepStress-(this.hasDecor("rug")?4:0)-(this.hasDecor("lights")?3:0),!0),this.notify(`Morning. Day ${this.s.day}, ${this.weekday}.`),this.completed("Sleep"),this.emit("dayreport",this.dayReport()),this.snapshotDay(),this.save(!0),this.emit("changed"),!0}chatWith(e){return this.s.chatted[e]===this.s.day?(this.notify(`You've already caught up with ${e} today`),!1):(this.s.chatted[e]=this.s.day,this.befriend(e),this.change("rep",1,!0),this.change("stress",-3,!0),this.advance(.25),this.completed("Chat"),this.emit("changed"),!0)}replaceCard(){return this.s.flags.lostCard?this.apply("Shop",1e3,"Replacement student card")?(this.s.flags.lostCard=!1,this.advance(.25),this.notify("New student card printed. Try not to lose this one.","good"),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1):!1}hardshipBlocked(){return this.s.flags.hardship===this.term?"One application per term":this.s.money>=5e3?"Only if you have under £50":null}hardship(){const e=this.hardshipBlocked();return e?(this.notify(e,"bad"),!1):(this.s.flags.hardship=this.term,this.advance(1),this.apply("Grant",15e3,"Hardship fund"),this.notify("Hardship fund approved: +£150","money"),this.emit("changed"),!0)}buyOutfit(e){const t=dn.find(n=>n.id===e);return!t||this.s.owned.includes(e)?!1:this.apply("Shop",t.price,"DEGESH: "+t.name)?(this.s.owned.push(e),this.change("rep",t.rep,!0),this.putOn(t),this.notify(`Bought the ${t.name}. Rep +${t.rep}`,"good"),this.completed("BuyOutfit"),this.emit("look"),this.emit("changed"),!0):(this.notify("Card declined. You can't afford that yet.","bad"),!1)}putOn(e){ev.includes(e.cat||"track")?this.s.outfit=e.id:e.cat==="cap"?this.s.cap=e.id:e.cat==="shoes"&&(this.s.shoes=e.id)}wear(e){const t=dn.find(n=>n.id===e);!t||!this.s.owned.includes(e)||(t.cat==="cap"&&this.s.cap===e?this.s.cap=null:t.cat==="shoes"&&this.s.shoes===e?this.s.shoes=null:this.putOn(t),this.emit("look"),this.emit("changed"))}isWearing(e){return this.s.outfit===e||this.s.cap===e||this.s.shoes===e}outfitLook(e=this.s){const t=dn.find(r=>r.id===(e==null?void 0:e.outfit))||dn[0],n=dn.find(r=>r.id===(e==null?void 0:e.cap)),i=dn.find(r=>r.id===(e==null?void 0:e.shoes));return{suit:t.suit,piping:t.piping||"#ffffff",top:t.cat||"track",cap:(n==null?void 0:n.suit)||null,shoes:(i==null?void 0:i.suit)||null}}get year(){return Math.floor((this.term-1)/Ri)+1}get termOfYear(){return(this.term-1)%Ri+1}eventKey(e){return`ev_${e.id}_${this.year}`}eventsToday(e=null){return Js.filter(t=>t.term===this.termOfYear&&t.days.includes(this.dayInTerm)&&(!e||t.place===e))}eventBlocked(e){if(this.s.flags[this.eventKey(e)])return"Been there, done that";const t=this.s.hour;return t<e.open[0]||t>=e.open[1]?`Starts ${e.open[0]}:00`:e.cost&&!this.canAfford(e.cost)?"Can't afford a ticket":null}doEvent(e){const t=Js.find(i=>i.id===e),n=t?this.eventBlocked(t):"No event";if(n)return this.notify(n,"bad"),!1;if(t.cost&&!this.apply("Social",t.cost,t.name+" ticket"))return this.notify("Card declined.","bad"),!1;this.s.flags[this.eventKey(t)]=!0,t.flag&&(this.s.flags[t.flag]=!0),this.advance(t.hours);for(const[i,r]of Object.entries(t.stats))this.change(i,r,!0);return this.checkLimits(),this.notify(`${t.icon} ${t.done}`,"good"),this.addPost(this.s.name,`${t.name} ${t.icon}`,20+Math.round(this.s.stats.rep)),this.completed("Event"),this.emit("changed"),!0}dropAvailable(e){if(!e.event)return!0;const t=Js.find(n=>n.id===e.event);return!!t&&t.term===this.termOfYear&&Math.abs(this.dayInTerm-t.days[0])<=4}nextEvent(){for(let e=0;e<gs*Ri;e++){const t=this.s.day+e,n=Math.floor((t-1)/gs)+1,i=(n-1)%Ri+1,r=(t-1)%gs+1,a=Js.find(o=>o.term===i&&o.days.includes(r));if(a)return{e:a,inDays:e,day:t}}return null}eventNewDay(){for(const e of Js)e.term===this.termOfYear&&(e.days[0]===this.dayInTerm+1&&this.message("su","Students' Union",`${e.icon} Tomorrow: ${e.name}, ${e.open[0]}:00 at the ${{su:"Students' Union",sports:"Sports Hall",services:"Student Services"}[e.place]}.${e.cost?` Tickets ${Ce(e.cost)}.`:" Free!"}`),e.days[0]===this.dayInTerm&&this.message("su","Students' Union",`${e.icon} ${e.name} is TODAY from ${e.open[0]}:00. ${dn.find(t=>t.event===e.id)?"Limited DEGESH drop in store this week!":""}`))}hasDecor(e){return this.s.decor.includes(e)}buyDecor(e){const t=El.find(n=>n.id===e);return!t||this.hasDecor(e)?!1:this.apply("Shop",t.price,"Homeware: "+t.name)?(this.s.decor.push(e),this.notify(`${t.name} delivered to your room. ${t.blurb}`,"good"),this.completed("BuyDecor"),this.emit("decor"),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}drivingLesson(){return this.apply("Shop",Jt.lesson,"Driving lesson")?(this.advance(1.5),this.s.driving.lessons++,this.change("stress",4,!0),this.notify(`Driving lesson ${this.s.driving.lessons} done. ${this.s.driving.lessons>=Jt.needLessons?"Your instructor thinks you're ready for the test.":""}`,"good"),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}theoryTest(){const e=this.s.driving;return e.theory?!1:this.apply("Shop",Jt.theory,"Theory test")?(this.advance(1),Math.random()<.6+this.s.stats.grades/250?(e.theory=!0,this.notify("Theory test: PASSED ✅","good"),this.completed("Theory")):(this.change("stress",6,!0),this.notify("Theory test: failed. Revise the Highway Code and try again.","bad")),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}practicalTest(){const e=this.s.driving;if(e.licence||!e.theory)return!1;if(e.lessons<Jt.needLessons)return this.notify(`Book at least ${Jt.needLessons} lessons first (${e.lessons} so far).`,"bad"),!1;if(!this.apply("Shop",Jt.practical,"Practical driving test"))return this.notify("Card declined.","bad"),!1;this.advance(1.5);const t=Math.min(.92,.2+e.lessons*.08+(this.s.stats.stress<50?.1:0));return Math.random()<t?(e.licence=!0,this.change("rep",6,!0),this.notify("Practical test: PASSED 🚗 You can buy a car now (Bike shop).","good"),this.completed("Licence")):(this.change("stress",10,!0),this.notify("Practical test: failed (you mounted the kerb). More lessons, then try again.","bad")),this.emit("changed"),!0}interviewBlocked(){return this.s.flags.internship?"You already have an internship (Fridays)":this.s.flags.careers?this.s.stats.rep<35||this.s.stats.grades<50?"Needs Rep 35 and Grades 50":this.s.flags.interview===this.week?"One interview a week":null:"Go to the Careers Fair first (term 2)"}interview(){const e=this.interviewBlocked();return e?(this.notify(e,"bad"),!1):(this.s.flags.interview=this.week,this.advance(4),Math.random()<.55+this.s.stats.rep/300?(this.s.flags.internship=!0,this.notify("They offered you a paid internship! Fridays in the City (Train Station).","good"),this.completed("Internship")):(this.change("stress",8,!0),this.notify("Interview didn't go your way. Try again next week.","bad")),this.emit("changed"),!0)}get raining(){return(this.s.day*9301+49297)%233280/233280<.3&&this.s.hour>6}buyVehicle(e){const t=ir.find(n=>n.id===e);return!t||this.s.vehicles.includes(e)?!1:t.needLicence&&!this.s.driving.licence?(this.notify("You need a driving licence first (Driving school, town).","bad"),!1):this.s.stats.rep<t.needRep?(this.notify(`You need Rep ${t.needRep} for that.`,"bad"),!1):this.apply("Invest",t.price,"Bought "+t.name)?(this.s.vehicles.push(e),this.s.riding=e,this.change("rep",3,!0),this.notify(`You bought a ${t.name}. Tap 🚲 Ride to hop on and off.`,"good"),this.completed("BuyVehicle"),this.emit("ride"),this.emit("changed"),!0):(this.notify("You can't afford that yet.","bad"),!1)}toggleRide(){if(!this.s.vehicles.length)return;const e=[...this.s.vehicles].sort((t,n)=>ir.find(i=>i.id===n).speed-ir.find(i=>i.id===t).speed)[0];this.s.riding=this.s.riding?null:e,this.emit("ride")}get rideSpeed(){var e;return this.s.riding&&((e=ir.find(t=>t.id===this.s.riding))==null?void 0:e.speed)||1}get openVisit(){return this.s.uni.log.find(e=>!e.out)||null}tapIn(e){const t=this.s,n=!t.uni.log.some(i=>i.day===t.day);this.openVisit&&(this.openVisit.out="(no tap out)"),t.uni.log.unshift({day:t.day,where:e,in:this.timeText,out:null,at:t.day*24+t.hour}),t.uni.log.length>40&&t.uni.log.pop(),this.notify(n?`Tapped in at the ${e}, ${this.timeText}. Your first tap of the day is logged.`:`Tapped in at the ${e}, ${this.timeText}`,"good"),this.completed("TapIn"),this.emit("changed")}tapOut(e){const t=this.openVisit;if(!t)return;t.out=this.timeText;const n=Math.round((this.s.day*24+this.s.hour-t.at)*60);this.notify(`Tapped out of the ${e}, ${this.timeText} · ${Math.floor(n/60)}h ${n%60}m on site`,"good"),this.emit("changed")}forgotTapOut(){const e=this.openVisit;e&&(e.out="(no tap out)",this.notify("You left without tapping out. It's logged.","bad"))}registerKey(){const e=this.currentLecture();return e?`${this.s.day}:${e.start}`:null}isRegistered(){const e=this.registerKey();return!!(e&&this.s.uni.register[e])}registerAttendance(){const e=this.currentLecture();if(!e)return{ok:!1,text:`No lecture to register for right now. ${this.nextLectureText()}`};const t=this.registerKey();if(this.s.uni.register[t])return{ok:!0,text:`Already registered for ${e.module}`};const n=this.s.hour>e.start+.25;return this.s.uni.register[t]={module:e.module,time:this.timeText,late:n,day:this.s.day},this.completed("Register"),this.emit("changed"),{ok:!0,late:n,text:`${e.module}: attendance recorded ${this.timeText}${n?" (late)":" ✓ on time"}`}}borrowBook(e){const t=this.s,n=Xn.find(i=>i.id===e);return!n||t.loans.some(i=>i.id===e)?!1:t.loans.length>=va?(this.notify(`You can only have ${va} books out at once.`,"bad"),!1):(t.loans.push({id:e,due:t.day+Ch}),this.notify(`Borrowed "${n.title}". Due back day ${t.day+Ch}.`,"good"),this.completed("Borrow"),this.emit("changed"),!0)}returnBook(e){var r;const t=this.s,n=t.loans.find(a=>a.id===e);if(!n)return!1;const i=Math.max(0,t.day-n.due);return t.loans=t.loans.filter(a=>a.id!==e),i?(this.apply("Fine",Math.min(i*Rh,1e4),"Library late fee"),this.notify(`Returned ${i} day${i>1?"s":""} late. Fine: ${Ce(i*Rh)}`,"bad")):this.notify(`Returned "${(r=Xn.find(a=>a.id===e))==null?void 0:r.title}". Thanks!`,"good"),this.emit("changed"),!0}loanNewDay(){for(const e of this.s.loans){const t=Xn.find(n=>n.id===e.id);e.due-this.s.day===1&&this.message("uni","Library",`Reminder: "${t.title}" is due back tomorrow.`),this.s.day-e.due===1&&this.message("uni","Library",`"${t.title}" is overdue. Late fees are £1 a day until you return it.`)}}moveHouse(e){if(e===this.s.housing)return!1;const t=li[e];if(t.deposit){if(!this.apply("Rent",t.deposit,`${t.name} deposit`))return this.notify("You can't cover the deposit yet.","bad"),!1;this.change("rep",5,!0),this.notify(`You moved into: ${t.name}. Rent is now ${Ce(t.rent)} a week.`,"good")}else this.notify("You moved back into halls. Cheaper, louder.");return this.s.housing=e,this.completed("MoveHouse"),this.emit("changed"),!0}buyBusiness(e){const t=nr.find(n=>n.id===e);return!t||this.s.businesses.includes(e)?!1:this.s.stats.rep<t.needRep?(this.notify(`You need Rep ${t.needRep} to get this deal.`,"bad"),!1):this.apply("Invest",t.price,"Bought "+t.name)?(this.s.businesses.push(e),this.change("rep",5,!0),this.notify(`You own ${t.name}. It pays ${Ce(t.perDay)} every morning.`,"good"),this.completed("BuyBusiness"),this.emit("changed"),!0):(this.notify("You can't afford that yet.","bad"),!1)}get dailyIncome(){return this.s.businesses.reduce((e,t)=>{var n;return e+(((n=nr.find(i=>i.id===t))==null?void 0:n.perDay)||0)},0)}get mission(){return Ml[this.s.mission.i]||null}get missionStep(){const e=this.mission;return e&&e.steps[this.s.mission.step]||null}completed(e){this.emit("activity",e);const t=this.missionStep;if(!t||t.id.toLowerCase()!==e.toLowerCase())return;const n=this.s.mission;n.progress++,n.progress>=t.count?(n.step++,n.progress=0,this.missionStep?this.notify(`Mission updated: ${this.missionStep.text}`,"mission"):this.finishMission()):this.notify(`${t.text} (${n.progress}/${t.count})`,"mission"),this.emit("mission")}finishMission(){const e=this.mission,t=e.reward||{};let n="";t.money&&this.apply("MissionReward",t.money,"Mission: "+e.title)&&(n+=` +${Ce(t.money)}`),t.rep&&(this.change("rep",t.rep,!0),n+=` Rep +${t.rep}`),t.grades&&this.change("grades",t.grades,!0),this.notify(e.done+n,"mission"),this.emit("missiondone",e),this.s.mission={i:this.s.mission.i+1,step:0,progress:0},this.mission&&this.notify(`New mission: ${this.mission.title}. ${this.mission.intro}`,"mission")}snapshotDay(){const e=this.s;this.daySnap={day:e.day,money:e.money,grades:e.stats.grades,rep:e.stats.rep,stress:e.stats.stress,heat:e.heat,mission:e.mission.i,did:[]},this.dayHooked||(this.dayHooked=!0,this.on("activity",t=>{var i;if(!this.daySnap||t==="Sleep"||t.startsWith("Lecture:"))return;const n=((i=pi[t])==null?void 0:i.name.replace(/ \(.*\)$/,""))||{Chat:"Chatted",BuyOutfit:"New fit",BuyBusiness:"Bought a business",MoveHouse:"Moved house",Submit:"Handed in coursework",Post:"Posted on Campusgram",TextMum:"Texted Mum",FriendText:"Texted a friend"}[t];!n||["CanteenMeal","Town"].includes(t)||this.daySnap.did.push(n)}))}dayReport(){const e=this.daySnap,t=this.s,n={};return e.did.forEach(i=>{n[i]=(n[i]||0)+1}),{day:e.day,weekday:ys[(e.day-1)%7],money:t.money-e.money,grades:t.stats.grades-e.grades,rep:t.stats.rep-e.rep,stress:t.stats.stress-e.stress,heat:t.heat-e.heat,did:Object.entries(n).map(([i,r])=>r>1?`${i} x${r}`:i),missions:t.mission.i-e.mission}}}function nc(s,e,t){const n=s.n;let[i,r]=s.cell(e[0],e[1]),[a,o]=s.cell(t[0],t[1]);if(s.isBlocked(a,o)&&([a,o]=Uh(s,a,o)),s.isBlocked(i,r)&&([i,r]=Uh(s,i,r)),a<0)return null;const c=(w,D)=>D*n+w,l=c(i,r),h=c(a,o),u=new Float32Array(n*n).fill(1/0),d=new Int32Array(n*n).fill(-1),f=new Uint8Array(n*n),g=new bv,v=(w,D)=>{const T=Math.abs(w-a),A=Math.abs(D-o);return Math.max(T,A)+.414*Math.min(T,A)};u[l]=0,g.push(l,v(i,r));const m=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];let p=0;for(;g.size&&p++<4e4;){const w=g.pop();if(w===h)break;if(f[w])continue;f[w]=1;const D=w%n,T=w/n|0;for(const[A,R,X]of m){const y=D+A,b=T+R;if(s.isBlocked(y,b)||A&&R&&(s.isBlocked(D+A,T)||s.isBlocked(D,T+R)))continue;const B=c(y,b),z=u[w]+X;z<u[B]&&(u[B]=z,d[B]=w,g.push(B,z+v(y,b)))}}if(d[h]===-1&&h!==l)return null;const x=[];for(let w=h;w!==-1&&(x.push(w),w!==l);w=d[w]);x.reverse();const S=x.map(w=>s.cellCentre(w%n,w/n|0));return S[S.length-1]=[t[0],t[1]],s.isBlocked(...s.cell(t[0],t[1]))&&(S[S.length-1]=s.cellCentre(a,o)),Sv(s,[[e[0],e[1]],...S])}function Uh(s,e,t){for(let n=1;n<12;n++)for(let i=-n;i<=n;i++)for(let r=-n;r<=n;r++)if(Math.max(Math.abs(r),Math.abs(i))===n&&!s.isBlocked(e+r,t+i))return[e+r,t+i];return[-1,-1]}function xv(s,e,t){const n=Math.hypot(t[0]-e[0],t[1]-e[1]),i=Math.ceil(n/.35);for(let r=1;r<i;r++){const a=r/i,o=e[0]+(t[0]-e[0])*a,c=e[1]+(t[1]-e[1])*a;for(const[l,h]of[[0,0],[.35,0],[-.35,0],[0,.35],[0,-.35]])if(s.isBlocked(...s.cell(o+l,c+h)))return!1}return!0}function Sv(s,e){if(e.length<3)return e.slice(1);const t=[];let n=0;for(;n<e.length-1;){let i=n+1;for(let r=e.length-1;r>n+1;r--)if(xv(s,e[n],e[r])){i=r;break}t.push(e[i]),n=i}return t}class bv{constructor(){this.k=[],this.p=[]}get size(){return this.k.length}push(e,t){const n=this.k,i=this.p;n.push(e),i.push(t);let r=n.length-1;for(;r>0;){const a=r-1>>1;if(i[a]<=i[r])break;[n[r],n[a]]=[n[a],n[r]],[i[r],i[a]]=[i[a],i[r]],r=a}}pop(){const e=this.k,t=this.p,n=e[0],i=e.pop(),r=t.pop();if(e.length){e[0]=i,t[0]=r;let a=0;for(;;){const o=2*a+1,c=o+1;let l=a;if(o<e.length&&t[o]<t[l]&&(l=o),c<e.length&&t[c]<t[l]&&(l=c),l===a)break;[e[a],e[l]]=[e[l],e[a]],[t[a],t[l]]=[t[l],t[a]],a=l}}return n}}const kh=["#d93636","#262626","#34995a","#f2bf33","#8c59bf","#e6e6e6","#f2802a","#4cb3d9","#121214"],Nh=["#26304a","#3b3b3b","#5a4a3a","#1f2a44"],Mv=new bt(.7,.7,2.2,8),wv=new ln({visible:!1});class Ev{constructor(e,t){this.scene=e,this.world=t,this.list=[],this.hitMeshes=[];const n=tc(42);wl.forEach((i,r)=>{const a={skin:Ki[Math.floor(n()*Ki.length)],hair:Gi[Math.floor(n()*4)],hairStyle:Math.floor(n()*4),suit:kh[r%kh.length],piping:"#f0f0f0",trousers:Nh[Math.floor(n()*Nh.length)]},o=La(a),c=this.randomSpot(n);o.position.set(c[0],0,c[1]),e.add(o);const l=new xe(Mv,wv);l.position.y=1.1,o.add(l);const h={name:i,char:o,path:[],wait:n()*4,speed:1.6+n()*.8,bubble:null,bubbleUntil:0,nextLine:5+n()*25,rng:n};l.userData.student=h,this.hitMeshes.push(l),this.list.push(h)})}randomSpot(e){for(let t=0;t<30;t++)if(e()<.55){const n=dt[Math.floor(e()*dt.length)],i=e()<.5?-1:1,r=n.door[0]+i*(2.5+e()*2),a=n.door[1]+(n.door[1]>0?-1.5:1.5)*e();if(!this.world.collides(r,a,.6))return[r,a]}else{const n=e()<.5,i=(e()*2-1)*48,r=n?e()*4-2:i,a=n?i:e()*4-2;if(!this.world.collides(r,a,.6))return[r,a]}return[0,-10]}say(e,t,n=5){e.bubble&&e.char.remove(e.bubble),e.bubble=pr(`${e.name}: ${t}`,{bg:"rgba(255,255,255,0.92)",fg:"#111",size:30,maxWidth:420}),e.bubble.position.y=2.75,e.char.add(e.bubble),e.bubbleUntil=performance.now()+n*1e3}update(e,t,n){for(const i of this.list){let r=0;if(i.talkUntil&&n<i.talkUntil)i.char.lookAt(t.x,0,t.z);else if(i.wait>0)i.wait-=e;else if(i.path.length){const[a,o]=i.path[0],c=i.char.position,l=a-c.x,h=o-c.z,u=Math.hypot(l,h);if(u<.2)i.path.shift(),i.path.length||(i.wait=3+i.rng()*9);else{const d=Math.min(u,i.speed*e);c.x+=l/u*d,c.z+=h/u*d;const f=Math.atan2(l,h);i.char.rotation.y=mr(i.char.rotation.y,f,Math.min(1,e*8)),r=i.speed}}else{const a=this.randomSpot(i.rng);i.path=nc(this.world,[i.char.position.x,i.char.position.z],a)||[],i.path.length||(i.wait=2)}i.char.animate(e,r),i.bubble&&performance.now()>i.bubbleUntil&&(i.char.remove(i.bubble),i.bubble=null),i.nextLine-=e,i.nextLine<=0&&(i.nextLine=20+i.rng()*30,i.char.position.distanceTo(t)<22&&this.say(i,Th[Math.floor(i.rng()*Th.length)],4.5))}}chat(e,t,n){if(e.talkUntil=performance.now()+5e3,!t.chatWith(e.name))return;const i=Ah[Math.floor(Math.random()*Ah.length)];this.say(e,`Alright ${n}! ${i}`,6),t.notify(`${e.name}: "${i}" (Rep +1)`,"good")}}function mr(s,e,t){let n=(e-s+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),s+n*t}const Tl=["Intro to Uni Life","Academic Writing","Group Project Lab","Statistics","Seminar"],xt=(s,e,t)=>[{slides:s,q:e,a:t}],hr=[{id:"general",name:"Undecided (general studies)",icon:"🎓",modules:Tl,assign:null,books:null,content:null},{id:"cyber",name:"Cybersecurity",icon:"🛡️",modules:["Intro to Cybersecurity","Networks & Protocols","Ethical Hacking Lab","Cryptography","Security Seminar"],assign:{essay:"Network design report",group:"Pen-test team report",stats:"Crypto problem sheet",log:"Security incident log"},books:["Hacking: The Basics","TCP/IP Illustrated (abridged)","Applied Cryptography for Students","Ciphers and Keys","Red Team, Blue Team","Your First SOC Shift"],content:{0:xt(["The CIA triad: Confidentiality, Integrity, Availability","Threat + vulnerability = risk","Strong passwords and MFA stop most attacks"],"What does the A in the CIA triad stand for?",["Availability","Authentication","Antivirus"]),1:xt(["The OSI model has 7 layers","TCP is reliable, UDP is fast","HTTPS runs on port 443"],"Which port does HTTPS use by default?",["443","80","22"]),2:xt(["Always get written permission first","Recon, scanning, exploitation, reporting","Write up everything you find"],"What do you need before testing someone's system?",["Written permission","A black hoodie","A faster laptop"]),3:xt(["Symmetric: one shared key (AES)","Asymmetric: public + private keys (RSA)","Hashes are one-way (SHA-256)"],"Which of these is a hashing algorithm?",["SHA-256","AES","RSA"]),4:xt(["Phishing is still the No.1 way in","Check the sender, hover over links","Report it, don't click it"],"Best response to a suspicious email?",["Report it and don't click","Reply and ask if it's real","Forward it to your flat"])}},{id:"business",name:"Business & Management",icon:"💼",modules:["Intro to Business","Marketing","Startup Lab","Accounting","Business Seminar"],assign:{essay:"Marketing plan",group:"Startup pitch deck",stats:"Accounts worksheet",log:"SWOT analysis"},books:["Business Basics","Marketing in a Week","Brand It","Accounting Made Easy","Lean Startup Notes","Numbers for Founders"],content:{0:xt(["SWOT: Strengths, Weaknesses, Opportunities, Threats","Know your customer","Cash is king"],"What does the W in SWOT stand for?",["Weaknesses","Wins","Wages"]),1:xt(["The 4 Ps: Product, Price, Place, Promotion","Know who you're selling to","A brand is a promise"],"Which of these is one of the 4 Ps?",["Price","Profit","People-watching"]),2:xt(["Start with an MVP: minimum viable product","Test it with real customers","Pivot or persevere"],"What is an MVP?",["A minimum viable product","Most valuable player","A marketing video plan"]),3:xt(["Profit = revenue minus costs","Cash flow is not the same as profit","Keep every receipt"],"Revenue £500, costs £300. Profit?",["£200","£800","£300"]),4:xt(["Most startups fail from running out of cash","Watch your burn rate","Get paid upfront where you can"],"Why do most startups fail?",["They run out of cash","Bad logos","Too many customers"])}},{id:"law",name:"Law (LLB)",icon:"⚖️",modules:["Legal Foundations","Contract Law","Moot Court Lab","Criminal Law","Law Seminar"],assign:{essay:"Contract problem question",group:"Moot court skeleton argument",stats:"Criminal law case notes",log:"Legal research log"},books:["Learning the Law","Contract Law Concentrate","Cases and Materials on Contract","Criminal Law Revision","How to Moot","The English Legal System"],content:{0:xt(["Law comes from statute and case law","Precedent: courts follow higher courts","Parliament makes Acts"],"Where does UK law mainly come from?",["Statute and case law","Social media","Your landlord"]),1:xt(["A contract needs offer and acceptance","Plus consideration and intention","An advert is usually an invitation to treat"],"A shop price tag is usually...",["An invitation to treat","A binding offer","A gift"]),2:xt(["Structure: issue, rule, application, conclusion",'Address the judge as "My Lord / My Lady"',"Answer the question asked"],"What does IRAC stand for?",["Issue, Rule, Application, Conclusion","Ideas, Research, Argue, Close","It's Really Actually Complicated"]),3:xt(["A crime needs actus reus (the act)","and mens rea (the guilty mind)","Both must happen together"],"What is mens rea?",["The guilty mind","The guilty act","A Latin court"]),4:xt(["Courts are bound by precedent","The Supreme Court can depart from its own decisions","Distinguish the facts"],"Which is the highest court in the UK?",["The Supreme Court","The Crown Court","The SU Court"])}},{id:"nursing",name:"Nursing (Adult)",icon:"🩺",modules:["Foundations of Nursing","Anatomy & Physiology","Clinical Skills Lab","Pharmacology","Nursing Seminar"],assign:{essay:"Anatomy essay",group:"Clinical skills group log",stats:"Drug calculations sheet",log:"Placement reflection"},books:["Foundations of Nursing Practice","Anatomy Colouring Book","Ross and Wilson Notes","Drug Calculations for Nurses","Clinical Skills Pocket Guide","Reflective Practice"],content:{0:xt(["The 6 Cs: care, compassion, competence","communication, courage, commitment","Patients come first"],"Which is one of the 6 Cs of nursing?",["Compassion","Coffee","Cleaning"]),1:xt(["The heart has four chambers","Two atria, two ventricles","The left ventricle pumps to the body"],"How many chambers does the heart have?",["Four","Two","Six"]),2:xt(["Hand hygiene: before and after every patient","Check the patient's ID band","Explain before you touch"],"When should you clean your hands?",["Before and after every patient","Once a shift","Only if they look dirty"]),3:xt(["The 5 rights of medicine:","patient, drug, dose, route, time","Always double-check calculations"],"Which is one of the 5 rights?",["The right dose","The right price","The right ward"]),4:xt(["NEWS2 scores warn you a patient is getting worse","Escalate early","Document everything"],"A patient's NEWS2 score jumps. You...",["Escalate it straight away","Wait and see","Go on break"])}},{id:"computing",name:"Computer Science",icon:"💻",modules:["Intro to Programming","Web Development","Software Team Lab","Data Structures","Computing Seminar"],assign:{essay:"Build a web page",group:"Team software project",stats:"Algorithms worksheet",log:"Coding journal"},books:["Learn to Code in a Weekend","HTML & CSS Simply","JavaScript for Humans","Algorithms Unlocked","Git in Practice","Clean Code Notes"],content:{0:xt(["Variables store values","Loops repeat things","Functions stop you repeating yourself"],"What does a loop do?",["Repeats code","Deletes code","Saves your file"]),1:xt(["HTML is structure","CSS is style","JavaScript is behaviour"],"Which language styles a web page?",["CSS","HTML","SQL"]),2:xt(["Use Git for every project","Small commits, clear messages","Review each other's code"],"What is Git for?",["Version control","Video calls","Gaming"]),3:xt(["Arrays: fast to read by index","Linked lists: fast to insert","Big O tells you how it scales"],"Which is fastest to read by index?",["An array","A linked list","A queue at the canteen"]),4:xt(["AI is powerful, and can be biased","Check where the data came from","Humans stay accountable"],"Who is responsible for an AI system's decisions?",["The humans who build and use it","Nobody","The AI itself"])}}];fi.forEach(s=>{s.base??(s.base=s.module)});Es.forEach(s=>{s.baseModule??(s.baseModule=s.module),s.baseTitle??(s.baseTitle=s.title)});mi.forEach(s=>{s.base??(s.base=s.module)});Xn.forEach(s=>{s.baseModule??(s.baseModule=s.module),s.baseTitle??(s.baseTitle=s.title)});const Tv={...Ts};function Fh(s){const e=hr.find(n=>n.id===s)||hr[0],t=n=>e.modules[Tl.indexOf(n)]||n;fi.forEach(n=>{n.module=t(n.base)}),mi.forEach(n=>{n.module=t(n.base)}),Es.forEach(n=>{var i;n.module=t(n.baseModule),n.title=((i=e.assign)==null?void 0:i[n.id])||n.baseTitle}),Xn.forEach((n,i)=>{var r;n.module=t(n.baseModule),n.title=((r=e.books)==null?void 0:r[i])||n.baseTitle});for(const n of Object.keys(Ts))delete Ts[n];return Tl.forEach((n,i)=>{var r;Ts[t(n)]=((r=e.content)==null?void 0:r[i])||Tv[n]}),e}const Ye=s=>document.getElementById(s),it=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ea=["Tolu","Jordan","Femi","Aaliyah","Kai","Simi","Ola","Remi","Zara","Dami","Leah","Musa","Chidi","Ife","Theo","Nia","Bayo","Esme","Yusuf","Ada"];class Av{constructor(e,t){this.game=e,this.hooks=t,this.screens=Ye("screens"),this.sheetOpen=!1,this.campusLog=[],this.pendingTerm=null,this.pendingYear=null,this.pendingGrad=null,e.on("notify",(n,i)=>this.toast(n,i)),e.on("changed",()=>this.updateHud()),e.on("time",()=>this.updateClock()),e.on("mission",()=>this.updateMission()),e.on("dayreport",n=>this.showDayReport(n)),e.on("gameover",()=>this.showGameOver()),e.on("yearreport",n=>{this.pendingYear=n}),e.on("graduation",n=>{this.pendingGrad=n}),e.on("termreport",n=>{this.pendingTerm=n,setTimeout(()=>{this.pendingTerm&&!this.sheetOpen&&this.showTermReport()},60)}),Ye("bMissions").onclick=()=>this.showMissions(),Ye("bPhone").onclick=()=>this.hooks.openPhone(),Ye("bBag").onclick=()=>this.showWardrobe(),Ye("bBiz").onclick=()=>this.showBusinesses(),Ye("bMenu").onclick=()=>this.showMenu(),Ye("mGo").onclick=()=>this.missionAction()}open(e,{dismiss:t=!0,cls:n=""}={}){var r,a;this.close();const i=document.createElement("div");return i.className="screen",i.innerHTML=`<div class="sheet ${n}">${e}</div>`,t&&i.addEventListener("pointerdown",o=>{o.target===i&&this.close()}),this.screens.appendChild(i),this.sheetOpen=!0,(a=(r=this.hooks).onSheet)==null||a.call(r,!0),i}close(){var e,t;this.screens.innerHTML="",this.sheetOpen&&(this.sheetOpen=!1,(t=(e=this.hooks).onSheet)==null||t.call(e,!1))}bind(e,t,n){e.querySelectorAll(t).forEach(i=>i.addEventListener("click",()=>n(i.dataset.id,i)))}showTitle({hasSave:e,profile:t,onNew:n,onContinue:i,onEdit:r}){const a=this.open(`
      <div class="logo">FRESHERS</div>
      <div class="by">A DEGESH GAME &middot; ${Sl}</div>
      <p>You've just started uni in London. Your student loan has landed, rent leaves every Monday, and the flat next door keeps nicking your milk.</p>
      <p><b>Tap anywhere to walk. Tap a building to go in.</b> Work, study, party, buy DEGESH fits and businesses, and meet other students online.</p>
      ${e?`<button class="primary" id="tContinue">Continue as ${it((t==null?void 0:t.name)||"you")}</button><button class="ghost" id="tNew">New game</button>`:'<button class="primary" id="tNew">Start uni</button>'}
      ${e?'<button class="ghost" id="tEdit">Change look</button>':""}
      <div class="acct" id="tAcct">${this.accountLine()}</div>
    `,{dismiss:!1});a.querySelector("#tAcct").onclick=()=>this.showAccount(()=>location.reload()),a.id="title",a.querySelector(".sheet").style.background="transparent",a.querySelector(".sheet").style.border="0",a.querySelector(".sheet").style.boxShadow="none";const o=a.querySelector("#tContinue");o&&(o.onclick=()=>{this.close(),i()}),a.querySelector("#tNew").onclick=()=>{if(e&&!a.dataset.sure){a.dataset.sure=1,a.querySelector("#tNew").textContent="Sure? This wipes your save. Tap again";return}this.close(),n()};const c=a.querySelector("#tEdit");c&&(c.onclick=()=>{this.close(),r()})}showCreator(e,t){const n={...e.look};let i=e.course||"general",r=e.name||ea[Math.floor(Math.random()*ea.length)];const a=()=>{const o=this.open(`
        <h2>Create your fresher</h2>
        <p class="sub">You start in a DEGESH Royal Blue tracksuit. More colourways at the DEGESH Pop-up.</p>
        <label class="k">Name</label>
        <div class="row"><input class="name" id="cName" maxlength="16" value="${it(r)}" style="flex:1" /><button class="chip" id="cRand">Random</button></div>
        <label class="k">Skin tone</label>
        <div class="row">${Ki.map((l,h)=>`<button class="swatch ${n.skin===l?"on":""}" data-id="${h}" data-k="skin" style="background:${l}"></button>`).join("")}</div>
        <label class="k">Hair colour</label>
        <div class="row">${Gi.map((l,h)=>`<button class="swatch ${n.hair===l?"on":""}" data-id="${h}" data-k="hair" style="background:${l}"></button>`).join("")}</div>
        <label class="k">Hair style</label>
        <div class="row">${Sh.map((l,h)=>`<button class="chip ${n.hairStyle===h?"on":""}" data-id="${h}" data-k="style">${l}</button>`).join("")}</div>
        <label class="k">Your course</label>
        <div class="row">${hr.map(l=>`<button class="chip ${i===l.id?"on":""}" data-course="${l.id}">${l.icon} ${l.name}</button>`).join("")}</div>
        <button class="primary" id="cGo">Looks good</button>
      `,{dismiss:!1});o.style.placeItems="center start",o.style.background="rgba(5,9,26,0.25)";const c=o.querySelector("#cName");c.oninput=()=>{r=c.value},o.querySelector("#cRand").onclick=()=>{r=ea[Math.floor(Math.random()*ea.length)],a()},this.bind(o,"[data-k]",(l,h)=>{const u=Number(l);h.dataset.k==="skin"&&(n.skin=Ki[u]),h.dataset.k==="hair"&&(n.hair=Gi[u]),h.dataset.k==="style"&&(n.hairStyle=u),this.hooks.previewLook(n),a()}),o.querySelectorAll("[data-course]").forEach(l=>l.onclick=()=>{i=l.dataset.course,a()}),o.querySelector("#cGo").onclick=()=>{this.close(),t({name:(r||"").trim().slice(0,16)||"Fresher",look:n,course:i})}};this.hooks.previewLook(n),a()}showHud(){Ye("hud").classList.remove("hidden"),this.updateHud(),this.updateMission()}updateClock(){const e=this.game;e.state&&(Ye("clock").textContent=`${e.weekday} ${e.timeText} · ${e.period}${e.raining?" 🌧":""}${e.fastForward?"  ⏩":""}`,Ye("week").textContent=`Day ${e.s.day} · Week ${e.week}`)}updateHud(){const e=this.game;if(!e.state)return;const t=e.s;Ye("pname").textContent=t.name,Ye("money").textContent=Ce(t.money),Ye("money").classList.toggle("neg",t.money<0);for(const[n,i]of[["Grades",t.stats.grades],["Energy",t.stats.energy],["Hunger",t.stats.hunger??75],["Hygiene",t.stats.hygiene??85],["Rep",t.stats.rep],["Stress",t.stats.stress],["Heat",t.heat]])Ye("b"+n).style.width=`${Math.max(0,Math.min(100,i))}%`,Ye("v"+n).textContent=Math.round(i);Ye("heatNote").textContent=t.heat>0?e.heatName:"",Ye("nextLecture").textContent="Next lecture: "+e.nextLectureText(),this.updateClock()}missionPlace(){const e=this.game.missionStep;if(!e)return null;const t=e.id.startsWith("Lecture")?"Lecture":e.id;if(t==="Sleep")return dt.find(i=>i.id==="halls");if(t==="BuyOutfit")return dt.find(i=>i.id==="degesh");if(t==="BuyBusiness")return dt.find(i=>i.id==="hub");if(t==="MoveHouse")return dt.find(i=>i.id==="halls");if(t==="BuyVehicle")return dt.find(i=>i.id==="bus");if(["Cook","Shower","Laundry"].includes(t))return dt.find(i=>i.id==="halls");if(t==="Tutor")return dt.find(i=>i.id==="lecture");if(t==="TapIn"||t==="Borrow")return dt.find(i=>i.id==="library");if(t==="Register")return dt.find(i=>i.id==="lecture");const n=i=>i.some(r=>{var a,o;return r===t||((o=(a=pi[r])==null?void 0:a.tags)==null?void 0:o.includes(t))});return dt.find(i=>n(i.actions))||(n(Ni.actions)?dt.find(i=>i.id==="bus"):null)}updateMission(){const e=this.game;if(!e.state)return;const t=e.mission,n=e.missionStep;if(!t||!n){Ye("mK").textContent="All missions complete",Ye("mT").textContent="Free play: grow your businesses, buy the student house, rule campus.",Ye("mGo").classList.add("hidden");return}const i=n.count>1?` (${e.s.mission.progress}/${n.count})`:"";Ye("mK").textContent=`Mission ${e.s.mission.i+1}/${Ml.length}: ${t.title} · step ${e.s.mission.step+1}/${t.steps.length}`,Ye("mT").textContent=n.text+i;const r=Mh[n.id];Ye("mGo").textContent=r?"📱 Open phone":"Take me there",Ye("mGo").classList.toggle("hidden",!r&&!this.missionPlace())}missionAction(){const e=this.game.missionStep,t=e&&Mh[e.id];if(t)return this.hooks.openPhone(t);this.hooks.goTo(this.missionPlace(),e==null?void 0:e.id)}toast(e,t="info"){const n=document.createElement("div");n.className=`toast card ${t}`,n.textContent=e;const i=Ye("toasts");i.prepend(n);const r=innerWidth<760||innerHeight<500?3:4;for(;i.children.length>r;)i.lastChild.remove();setTimeout(()=>n.remove(),6e3)}setPrompt(e){const t=Ye("prompt");if(!e){t.classList.add("hidden");return}t.textContent=e,t.classList.remove("hidden")}openPlace(e){const t=this.game,n=[];for(const a of t.eventsToday(e.id==="train"||e.id==="town"?null:e.id)){if(e.virtual)break;const o=t.eventBlocked(a);n.push(Fe(`${a.icon} TODAY: ${a.name}`,o||a.done.split(".")[0],a.cost?Ce(a.cost):"Free",!!o,"Event:"+a.id))}for(const a of e.actions)if(a==="Sleep"){const o=t.canSleep();n.push(Fe("Sleep",o||`Until 08:00 · ${li[t.s.housing].name}`,o?"":"🛌",!!o,"Sleep"))}else if(a==="Housing")n.push(Fe("Accommodation office",`You live in: ${li[t.s.housing].name}`,"›",!1,"Housing"));else if(a==="DegeshShop")n.push(Fe("Browse the DEGESH shop","New tracksuits, more Rep","›",!1,"DegeshShop"));else if(a==="Businesses")n.push(Fe("Buy a business","Earn money every morning","›",!1,"Businesses"));else if(a==="Hardship"){const o=t.hardshipBlocked();n.push(Fe("Apply to the hardship fund",o||"£150 if you are under £50. Once a term","+£150",!!o,"Hardship"))}else if(a==="Train")n.push(Fe("Go to Platform 1","London, home, Brighton, internship interviews","🚆 ›",!1,"Train"));else if(a==="Railcard")n.push(Fe("Buy a 16-25 Railcard",t.s.flags.railcard?"You have one: a third off all fares":"A third off every train fare",t.s.flags.railcard?"✓":Ce(3e3),!!t.s.flags.railcard,"Railcard"));else if(a==="Internship"){const o=t.interviewBlocked();n.push(Fe("Internship interview in the City (4h)",o||"Impress them and you get paid Fridays in the City","🧑‍💼",!!o,"Internship"))}else if(a==="Homeware")n.push(Fe("Homeware store","Furniture and bits for your room","🛋️ ›",!1,"Homeware"));else if(a==="DrivingSchool")n.push(Fe("Driving school",t.s.driving.licence?"You have your licence 🚗":`Lessons, theory and practical test (${t.s.driving.lessons} lessons so far)`,"🚗 ›",!1,"DrivingSchool"));else if(a==="Vehicles")n.push(Fe("Bike shop","Bikes and e-scooters to get round campus faster","🚲 ›",!1,"Vehicles"));else if(a==="NewCard"){const o=t.s.flags.lostCard;n.push(Fe("Replace your student card",o?"Lost it? Get a new one printed. You need it for lectures, the library and exams":"Your card works fine",Ce(1e3),!o,"NewCard"))}else if(a==="Barber")n.push(Fe("Barber: new hairstyle","Change your hair style and colour (1.5h incl. bus) · Rep +2",Ce(vs),!t.canAfford(vs),"Barber"));else if(a==="Town")n.push(Fe("Catch the bus into town","Restaurant shifts, clubs, the cinema and the market","🚌 ›",!1,"Town"));else{const o=pi[a],c=t.blocked(a),l=o.money?o.money.type==="JobWage"||o.money.type==="HustleProfit"?`+${Ce(o.money.amount)}`:Ce(o.money.amount):"",h=o.hours>=1?`${o.hours}h`:`${Math.round(o.hours*60)}min`;n.push(Fe(o.name,c||Cv(o),[l,h].filter(Boolean).join(" · "),!!c,a))}const i=this.nextOpening(e);i&&n.push(Fe(`Wait until ${String(i).padStart(2,"0")}:00`,"Skip ahead to when it starts","⏳",!1,"Wait:"+i));const r=this.open(`<h2>${it(e.name)}</h2><p class="sub">${it(e.blurb)}</p>${n.join("")}<button class="ghost" id="xClose">${e.id==="train"?"Leave the platform":e.virtual?"Get the bus back":"Leave"}</button>`);r.querySelector("#xClose").onclick=()=>this.close(),this.bind(r,".opt",a=>{var o,c;if(a==="Sleep"){this.close(),t.sleep();return}if(a==="Housing")return this.showHousing();if(a==="DegeshShop")return this.showShop("track");if(a==="Businesses")return this.showBusinesses(!0);if(a==="Hardship")return t.hardship(),this.openPlace(e);if(a==="Town")return this.openPlace(Ni);if(a==="Barber")return this.showBarber();if(a==="NewCard")return t.replaceCard(),this.openPlace(e);if(a==="Vehicles")return this.showVehicles();if(a==="Train")return this.openPlace(nv);if(a==="Railcard")return t.apply("Shop",3e3,"16-25 Railcard")?(t.s.flags.railcard=!0,t.notify("Railcard bought: a third off all fares.","good")):t.notify("Card declined.","bad"),this.openPlace(e);if(a==="Internship")return t.interview(),this.openPlace(e);if(a==="Homeware")return this.showHomeware();if(a==="DrivingSchool")return this.showDriving();if(a.startsWith("Event:"))return t.doEvent(a.slice(6)),this.openPlace(e);if(!((c=(o=this.hooks).onActivity)!=null&&c.call(o,a,e))){if(a.startsWith("Wait:")){t.advance(Number(a.slice(5))-t.s.hour+.01),this.openPlace(e);return}t.doActivity(a),this.openPlace(e)}})}nextOpening(e){const t=this.game,n=t.s.hour;let i=null;for(const r of e.actions){const a=pi[r];if(!a||!t.blocked(r))continue;let o=null;if(a.needsLecture){const c=t.examWeek?null:fi.find(l=>l.day===t.weekdayIndex&&l.start>n);c&&(o=c.start)}else if(a.needsExam){const c=t.examWeek?mi.find(l=>l.wd===t.weekdayIndex&&l.start>n):null;c&&(o=c.start)}else a.open&&n<a.open[0]&&(o=a.open[0]);o!==null&&o-n<=8&&(i===null||o<i)&&(i=o)}return e.actions.includes("Sleep")&&t.canSleep()&&n<20&&20-n<=8&&(i=i===null?20:Math.min(i,20)),i}showHousing(){const e=this.game,t=e.s.housing,n=li.map((r,a)=>{if(a===t)return Fe(r.name,`Rent ${Ce(r.rent)}/week · where you live now`,"Home",!0,a);const o=r.deposit?`${Ce(r.deposit)} deposit`:"Free to move",c=r.deposit&&!e.canAfford(r.deposit);return Fe(`Move to: ${r.name}`,`Rent ${Ce(r.rent)}/week · sleep clears ${-r.sleepStress} Stress`,o,c,a)}),i=this.open(`<h2>Accommodation office</h2><p class="sub">Rent leaves every Monday. Your own place means proper sleep.</p>${n.join("")}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",r=>{e.moveHouse(Number(r)),this.showHousing()})}showWardrobe(){const e=this.game,t=dn.filter(r=>e.s.owned.includes(r.id)),n=bl.map(r=>{const a=t.filter(o=>(o.cat||"track")===r.id);return a.length?`<label class="k">${r.icon} ${r.name}</label>`+a.map(o=>{const c=e.isWearing(o.id),l=c&&(r.id==="cap"||r.id==="shoes");return Fe(o.name,c?"Wearing":"In your wardrobe",l?"Take off":c?"✓":"Wear",c&&!l,o.id,o.suit)}).join(""):""}).join(""),i=this.open(`<h2>Wardrobe</h2><p class="sub">Tap something to wear it. More at the DEGESH store (south side of campus).</p>${n}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",r=>{e.wear(r),this.showWardrobe()})}showHomeware(){const e=this.game,t=El.map(i=>e.hasDecor(i.id)?Fe(i.name,`${i.blurb} · in your room`,"✓",!0,i.id):Fe(i.name,i.blurb,Ce(i.price),!e.canAfford(i.price),i.id)),n=this.open(`<h2>Homeware</h2><p class="sub">Everything gets delivered to your room in Halls.</p>${t.join("")}<button class="ghost" id="xClose">Back</button>`);n.querySelector("#xClose").onclick=()=>this.openPlace(Ni),this.bind(n,".opt",i=>{e.buyDecor(i),this.showHomeware()})}showDriving(){const e=this.game,t=e.s.driving,n=[Fe("Driving lesson (1.5h)",`${t.lessons} lessons so far. You need ${Jt.needLessons} for the practical test`,Ce(Jt.lesson),!e.canAfford(Jt.lesson)||t.licence,"lesson"),Fe("Theory test",t.theory?"Passed ✅":"Highway Code questions. Your Grades help",Ce(Jt.theory),t.theory||!e.canAfford(Jt.theory),"theory"),Fe("Practical test",t.licence?"Passed 🚗 Buy a car at the Bike shop":t.theory?`More lessons = better chance (${t.lessons}/${Jt.needLessons})`:"Pass the theory test first",Ce(Jt.practical),t.licence||!t.theory||!e.canAfford(Jt.practical),"practical")],i=this.open(`<h2>Driving school</h2><p class="sub">Lessons, then theory, then the practical. Pass and you can buy a car.</p>${n.join("")}<button class="ghost" id="xClose">Back</button>`);i.querySelector("#xClose").onclick=()=>this.openPlace(Ni),this.bind(i,".opt",r=>{r==="lesson"&&e.drivingLesson(),r==="theory"&&e.theoryTest(),r==="practical"&&e.practicalTest(),this.showDriving()})}showGraduation(){const e=this.pendingGrad;if(this.pendingGrad=null,!e)return;const t=hr.find(i=>i.id===e.course)||hr[0],n=this.open(`<div style="text-align:center;font-size:64px">🎓</div>
      <div class="logo" style="font-family:'Archivo Black';font-size:36px;text-align:center;line-height:1.05">GRADUATION DAY</div>
      <p class="sub" style="text-align:center;margin-top:10px">${it(this.game.s.name)}, BSc (Hons) ${it(t.id==="general"?"General Studies":t.name)}. Mum is in the front row crying.</p>
      <table class="ledger"><tr><td>Final average</td><td class="amt">${e.avg}%</td></tr><tr><td>Classification</td><td class="amt" style="color:var(--gold)">${it(e.cls)}</td></tr><tr><td>Job offer</td><td class="amt">${it(e.offer)}</td></tr></table>
      <p class="sub" style="margin-top:12px">You did it. Keep playing: grow your businesses, keep your Rep, live the London life.</p>
      <button class="primary" id="xClose">Throw the cap 🎓</button>`,{dismiss:!1});n.querySelector("#xClose").onclick=()=>this.close()}showVehicles(){const e=this.game,t=ir.map(i=>{if(e.s.vehicles.includes(i.id))return Fe(i.name,`${i.blurb} · yours`,"✓",!0,i.id);const r=e.s.stats.rep<i.needRep?`Needs Rep ${i.needRep}`:"";return Fe(i.name,r||i.blurb,Ce(i.price),!!r||!e.canAfford(i.price),i.id)}),n=this.open(`<h2>Bike shop</h2><p class="sub">Get round campus faster. Use the 🚲 button to hop on and off.</p>${t.join("")}<button class="ghost" id="xClose">Back</button>`);n.querySelector("#xClose").onclick=()=>this.openPlace(Ni),this.bind(n,".opt",i=>{e.buyVehicle(i),this.showVehicles()})}showShop(e="track",t=null){const n=this.game,i=bl.map(l=>`<button class="chip ${l.id===e?"on":""}" data-cat="${l.id}">${l.icon} ${l.name}</button>`).join(""),a=dn.filter(l=>(l.cat||"track")===e&&(n.dropAvailable(l)||n.s.owned.includes(l.id))).map(l=>{const h=n.s.owned.includes(l.id),d=n.isWearing(l.id)?'<span class="tag">Wearing</span>':h?`<button class="chip" data-wear="${l.id}">Wear</button>`:`<button class="chip buy" data-buy="${l.id}" ${n.canAfford(l.price)?"":"disabled"}>Buy ${Ce(l.price)}</button>`;return`<div class="item ${t===l.id?"trying":""}">
        <div class="sw" style="background:${l.suit}">${l.piping?`<i style="background:${l.piping}"></i>`:""}</div>
        <div class="nm"><b>${it(l.name)}</b><small>${l.event?"🔥 Limited · ":""}${l.price?`${Ce(l.price)} · `:""}Rep +${l.rep}</small></div>
        <div class="acts">${h?"":`<button class="chip" data-try="${l.id}">${t===l.id?"Trying ✓":"Try on"}</button>`}${d}</div></div>`}).join(""),o=this.open(`<h2>DEGESH</h2><p class="sub">Balance ${Ce(n.s.money)}. Try things on before you buy. Every new piece gets you Rep.</p>
      <div class="row" style="margin-bottom:10px">${i}</div><div class="shop">${a}</div>
      <a class="reallink" href="${hv}" target="_blank" rel="noopener">🛍️ Shop the real DEGESH collection ↗</a>
      <button class="ghost" id="xClose">Done</button>`,{cls:"shopsheet"});o.style.placeItems="center start",o.style.background="rgba(5,9,26,0.2)";const c=()=>{var l,h;(h=(l=this.hooks).tryOn)==null||h.call(l,null)};o.querySelectorAll("[data-cat]").forEach(l=>l.onclick=()=>{c(),this.showShop(l.dataset.cat)}),o.querySelectorAll("[data-try]").forEach(l=>l.onclick=()=>{var u,d;const h=dn.find(f=>f.id===l.dataset.try);(d=(u=this.hooks).tryOn)==null||d.call(u,h),this.showShop(e,h.id)}),o.querySelectorAll("[data-buy]").forEach(l=>l.onclick=()=>{c(),n.buyOutfit(l.dataset.buy),this.showShop(e)}),o.querySelectorAll("[data-wear]").forEach(l=>l.onclick=()=>{c(),n.wear(l.dataset.wear),this.showShop(e)}),o.querySelector("#xClose").onclick=()=>{c(),this.close()},o.addEventListener("pointerdown",l=>{l.target===o&&c()})}showLibrary(){const e=this.game,t=e.s,n=t.loans.map(a=>{const o=Xn.find(l=>l.id===a.id),c=a.due-t.day;return Fe(`Return: ${o.title}`,`${o.module} · ${c<0?`${-c} days overdue (£1/day)`:c===0?"due today":`due in ${c} days (day ${a.due})`}`,"↩︎ Return",!1,"r:"+a.id)}).join(""),i=Xn.filter(a=>!t.loans.some(o=>o.id===a.id)).map(a=>Fe(`Borrow: ${a.title}`,`${a.module} · helps your coursework and revision`,"📖 Borrow",t.loans.length>=va,"b:"+a.id)).join(""),r=this.open(`<h2>Self-service</h2><p class="sub">Books on loan: ${t.loans.length}/${va}. Loans last 7 days. A book for a module doubles your coursework progress on it, and any book doubles revision.</p>
      ${n?`<label class="k">Your loans</label>${n}`:""}<label class="k">On the shelves</label>${i}<button class="ghost" id="xClose">Done</button>`);r.querySelector("#xClose").onclick=()=>this.close(),this.bind(r,".opt",a=>{a.startsWith("r:")?e.returnBook(a.slice(2)):e.borrowBook(a.slice(2)),this.showLibrary()})}showBusinesses(e=!1){const t=this.game,n=nr.map(r=>{if(t.s.businesses.includes(r.id))return Fe(r.name,`${r.blurb} · yours`,`+${Ce(r.perDay)}/day`,!0,r.id);const a=t.s.stats.rep<r.needRep?`Needs Rep ${r.needRep}`:"";return e?Fe(r.name,a||r.blurb,`${Ce(r.price)} · +${Ce(r.perDay)}/day`,!!a||!t.canAfford(r.price),r.id):Fe(r.name,a||`${r.blurb} · buy it at the Hustle Hub`,`${Ce(r.price)} · +${Ce(r.perDay)}/day`,!0,r.id)}),i=this.open(`<h2>${e?"Hustle Hub":"Your businesses"}</h2><p class="sub">Businesses pay you every morning. You earn <b>${Ce(t.dailyIncome)}</b> a day right now.</p>${n.join("")}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",r=>{t.buyBusiness(r),this.showBusinesses(e)})}showBank(){const e=this.game,t=e.s.ledger.slice(0,25).map(i=>`<tr><td>Day ${i.day} ${i.time}</td><td>${it(i.note)}</td><td class="amt ${i.amount>=0?"pos":"negc"}">${i.amount>=0?"+":""}${Ce(i.amount)}</td></tr>`).join(""),n=this.open(`<h2>Bank</h2><p class="sub">Balance <b>${Ce(e.s.money)}</b> · overdraft up to £500 · rent ${Ce(li[e.s.housing].rent)} every Monday · businesses +${Ce(e.dailyIncome)}/day</p><table class="ledger">${t||"<tr><td>No transactions yet</td></tr>"}</table><button class="ghost" id="xClose">Close</button>`);n.querySelector("#xClose").onclick=()=>this.close()}showMissions(){const e=this.game,t=Ml.map((r,a)=>{const o=a<e.s.mission.i?"✓ Done":a===e.s.mission.i?"Now":"Locked";return Fe(r.title,a===e.s.mission.i&&e.missionStep?e.missionStep.text:r.intro,o,a!==e.s.mission.i,a)}),n=fi.map(r=>`${["","Mon","Tue","Wed","Thu","Fri"][r.day]} ${r.start}:00 ${r.module}`).join(" · "),i=this.open(`<h2>Missions</h2><p class="sub">Timetable (Lecture Block): ${n}. Miss one and Grades drop.</p>${t.join("")}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",()=>{this.close(),this.missionAction()})}showMenu(){var n,i;const e=this.hooks.isMuted(),t=this.open(`
      <h2>Menu</h2><p class="sub">Freshers ${Sl}. Your progress saves automatically in this browser.</p>
      ${Fe("How to play","Tap the ground to walk, tap a building to go in. Drag to turn the camera, scroll or pinch to zoom. WASD works too.","",!0,"help")}
      ${Fe(e?"Sound: off":"Sound: on","Tap to switch",e?"🔇":"🔊",!1,"mute")}
      ${Fe(this.hooks.musicOn()?"Music: on":"Music: off","Chill background music",this.hooks.musicOn()?"🎵":"🔕",!1,"music")}
      ${Fe(`Graphics: ${this.hooks.gfx()==="low"?"Performance":"Quality"}`,"Performance mode runs smoother on phones (no shadows). Reloads the game","⚙️",!1,"gfx")}
      ${Fe("Replay the tutorial","Walk through the basics again","🧭",!1,"tutorial")}
      ${Fe((n=this.hooks.cloud)!=null&&n.email?"Account & cloud save":"Cloud save: sign in",(i=this.hooks.cloud)!=null&&i.email?`Signed in as ${this.hooks.cloud.email}`:"Keep your progress on every device","☁️",!1,"account")}
      ${Fe("Save now","Also saves every time you sleep","",!1,"save")}
      ${Fe("Main menu","New game, change look","",!1,"title")}
      <button class="ghost" id="xClose">Back to uni</button>`);t.querySelector("#xClose").onclick=()=>this.close(),this.bind(t,".opt",r=>{r==="mute"&&(this.hooks.toggleMute(),this.showMenu()),r==="music"&&(this.hooks.toggleMusic(),this.showMenu()),r==="gfx"&&(this.game.save(!0),this.hooks.setGfx(this.hooks.gfx()==="low"?"high":"low")),r==="tutorial"&&(this.close(),this.hooks.startTutorial()),r==="account"&&this.showAccount(()=>{this.game.state&&this.game.save(!0),location.reload()}),r==="save"&&(this.game.save(),this.close()),r==="title"&&(this.game.save(!0),location.reload())})}showDayReport(e){const t=(i,r,a,o)=>{const c=o?e[r]:Math.round(e[r]);if(!c)return`<tr><td>${i}</td><td class="amt" style="color:var(--muted)">no change</td></tr>`;const l=c>0===a;return`<tr><td>${i}</td><td class="amt ${l?"pos":"negc"}">${c>0?"+":""}${o?Ce(c):c}</td></tr>`},n=this.open(`<h2>Day ${e.day} wrap-up</h2><p class="sub">${e.weekday}</p>
      <table class="ledger">${t("Money","money",!0,!0)}${t("Grades","grades",!0)}${t("Rep","rep",!0)}${t("Stress","stress",!1)}${e.heat?t("Heat","heat",!1):""}</table>
      <p class="sub" style="margin-top:12px">${e.did.length?"You did: "+it(e.did.join(", ")):"You did nothing much. Tomorrow's a new day."}</p>
      ${e.missions?`<p style="color:var(--gold);font-weight:800">Missions completed: ${e.missions}</p>`:""}
      <button class="primary" id="xClose">New day</button>`);n.querySelector("#xClose").onclick=()=>{this.close(),this.pendingTerm&&this.showTermReport()}}showTermReport(){const e=this.pendingTerm;if(this.pendingTerm=null,!e)return;const t=e.marks.map(i=>`<tr><td>${it(i.title)}</td><td class="amt ${i.mark>=40?"pos":"negc"}">${i.mark}%</td></tr>`).join(""),n=this.open(`<h2>Term ${e.term} results</h2><p class="sub">Average <b>${e.avg}%</b> · <b style="color:var(--gold)">${it(e.cls)}</b> · attendance ${e.attendance}%</p>
      <table class="ledger">${t||"<tr><td>No marks this term. Hand in your coursework!</td></tr>"}</table>
      <p class="sub" style="margin-top:12px">A new term starts today and your next student loan has landed.</p>
      <button class="primary" id="xClose">Start term ${e.term+1}</button>`);n.querySelector("#xClose").onclick=()=>{this.close(),this.pendingYear&&this.showYearReport()}}showYearReport(){const e=this.pendingYear;if(this.pendingYear=null,!e)return;const t=(i,r)=>`<tr><td>${i}</td><td class="amt">${r}</td></tr>`,n=this.open(`<div class="logo" style="font-family:'Archivo Black';font-size:44px;text-align:center;line-height:1">YEAR ${e.year}<br>COMPLETE</div>
      <p class="sub" style="text-align:center;margin-top:10px">You survived year ${e.year} of uni. Here's how it went.</p>
      <table class="ledger">
        ${t("Year average",`${e.avg}% · <span style="color:var(--gold)">${it(e.cls)}</span>`)}
        ${t("Net worth",Ce(e.worth))}
        ${t("Rep",Math.round(e.rep))}
        ${t("Businesses owned",e.businesses)}
        ${t("Friends",e.friends)}
        ${t("Relationship",e.partner?"❤️ "+it(e.partner):"Single")}
        ${t("DEGESH fits",e.outfits)}
        ${t("Missions done",e.missions)}
      </table>
      <p class="sub" style="margin-top:12px">Screenshot this and flex it. Year ${e.year+1} starts now: same campus, bigger goals.</p>
      <button class="primary" id="xClose">${e.year===3?"Go to graduation":`Start year ${e.year+1}`}</button>`,{dismiss:!1});n.querySelector("#xClose").onclick=()=>{this.close(),this.pendingGrad&&this.showGraduation()}}accountLine(){var t;const e=(t=this.hooks.cloud)==null?void 0:t.email;return e?`☁️ Cloud save on · ${it(e)} <u>Account</u>`:"☁️ <u>Sign in or create an account</u> to keep your save on every device"}showAccount(e){const t=this.hooks.cloud;if(!t)return;if(t.email){const o=this.open(`<h2>Your account</h2><p class="sub">Signed in as <b>${it(t.email)}</b>. Your save uploads automatically every time the game saves.</p>
        ${Fe("Upload this device's save now","Overwrites the cloud copy","⬆️",!1,"push")}
        ${Fe("Load my cloud save here","Replaces the save on this device","⬇️",!1,"pull")}
        ${Fe("Sign out","Your save stays on this device too","🚪",!1,"out")}
        <p class="sub" id="aMsg" style="margin-top:10px"></p><button class="ghost" id="xClose">Close</button>`),c=l=>{o.querySelector("#aMsg").textContent=l};o.querySelector("#xClose").onclick=()=>this.close(),this.bind(o,".opt",async l=>{if(l==="push"&&(c("Uploading..."),this.game.state&&this.game.save(!0),c(await t.push()?"Uploaded ✓":"Upload failed. Check your connection.")),l==="pull"){c("Downloading...");const h=await t.pull();if(!h)return c("No cloud save yet.");await this.hooks.applyCloud(h)&&(e==null||e())}l==="out"&&(await t.signOut(),this.close(),e==null||e())});return}const n=this.open(`<h2>Cloud save</h2><p class="sub">Create a free account to keep your progress on any phone or laptop, and get on the real leaderboard.</p>
      <label class="k">Email</label><input class="name" id="aEmail" type="email" autocomplete="email" placeholder="you@email.com" />
      <label class="k">Password</label><input class="name" id="aPass" type="password" autocomplete="current-password" placeholder="At least 6 characters" />
      <p class="sub" id="aMsg" style="margin-top:10px;min-height:18px"></p>
      <button class="primary" id="aIn">Sign in</button>
      <button class="ghost" id="aUp">Create account</button>
      <button class="ghost" id="xClose">Not now</button>`,{dismiss:!1}),i=(o,c)=>{const l=n.querySelector("#aMsg");l.textContent=o,l.style.color=c?"var(--red)":"var(--muted)"},r=()=>[n.querySelector("#aEmail").value.trim(),n.querySelector("#aPass").value],a=async()=>{const o=await t.pull();if(o!=null&&o.state){const c=this.hooks.localSummary();if(c&&c.day>(o.state.day||0))return await t.push(),i("Signed in. This device's save was further ahead, so it was uploaded ✓"),setTimeout(()=>e==null?void 0:e(),900);if(await this.hooks.applyCloud(o))return i(`Signed in. Loaded your cloud save (day ${o.state.day}) ✓`),setTimeout(()=>e==null?void 0:e(),900)}await t.push(),i("Signed in ✓ Your save will follow you everywhere now."),setTimeout(()=>e==null?void 0:e(),900)};n.querySelector("#aIn").onclick=async()=>{const[o,c]=r();if(!o||!c)return i("Enter your email and password.",!0);i("Signing in...");const l=await t.signIn(o,c);if(l.error)return i(l.error,!0);a()},n.querySelector("#aUp").onclick=async()=>{const[o,c]=r();if(!o||c.length<6)return i("Enter an email and a password of 6+ characters.",!0);i("Creating your account...");const l=await t.signUp(o,c);if(l.error)return i(l.error,!0);if(l.needsConfirm)return i("Check your email to confirm, then sign in.");a()},n.querySelector("#xClose").onclick=()=>{this.close(),this.game.state||e==null||e()}}showCard(e,t){const n=this.hooks.cardInfo();let i=0;for(const l of n.name)i=(i*31+l.charCodeAt(0))%1e5;const r=`FU${String(26e6+i*7).slice(0,8)}`,a=this.open(`
      <div class="idcard" id="idcard">
        <div class="top"><b>FRESHERS UNIVERSITY</b><span>STUDENT</span></div>
        <div class="mid"><div class="photo" style="background:${n.look.skin}"><i style="background:${n.look.hair}"></i></div>
          <div class="who"><b>${it(n.name)}</b><small>Student no. ${r}</small><small>Valid until 07/2029</small></div></div>
        <div class="nfc">))))</div>
      </div>
      <div class="lec-k" style="margin-bottom:8px">${it(e.title||"Card reader")}</div>
      <div class="reader" id="reader"><span class="light"></span><span id="readerText">Tap your card on the reader</span></div>
      <button class="primary" id="tapCard">💳 Tap card</button>
      <button class="ghost" id="xClose">Not now</button>`,{cls:"cardsheet"}),o=l=>{this.close(),t(l)},c=()=>{a.querySelector("#tapCard").disabled=!0,a.querySelector("#idcard").classList.add("tapping"),setTimeout(()=>{var u,d,f,g;const l=a.querySelector("#reader");if(n.lost){l.classList.add("bad"),a.querySelector("#readerText").textContent="CARD BLOCKED: reported lost. Replace it at Student Services (£10).",(d=(u=this.hooks).beep)==null||d.call(u,!1);const v=a.querySelector("#tapCard");v.disabled=!1,v.textContent="OK",v.onclick=()=>o(!1);return}const h=e.onTap?e.onTap():{ok:!0,text:"ACCESS GRANTED ✓"};if(l.classList.add(h.ok?"ok":"bad"),a.querySelector("#readerText").textContent=h.text,(g=(f=this.hooks).beep)==null||g.call(f,h.ok),h.ok)setTimeout(()=>o(!0),1100);else{const v=a.querySelector("#tapCard");v.disabled=!1,v.textContent="OK",v.onclick=()=>o(!1)}},550)};a.querySelector("#tapCard").onclick=c,a.querySelector("#idcard").onclick=c,a.querySelector("#xClose").onclick=()=>o(!1)}showLecture(e,t){let n=0,i=null;const r=e.a.map((c,l)=>({t:c,right:l===0})).sort(()=>Math.random()-.5),a=()=>{if(clearTimeout(i),n>=e.slides.length)return o();e.onSlide(e.slides[n]);const c=this.open(`<div class="lec-k">${it(e.module)} · slide ${n+1}/${e.slides.length}</div>
        <div class="lec-t">${it(e.slides[n])}</div>
        <div class="lec-dots">${e.slides.map((l,h)=>`<i class="${h<=n?"on":""}"></i>`).join("")}</div>
        <button class="primary" id="lNext">${n<e.slides.length-1?"Next slide ›":"Question time ›"}</button>`,{dismiss:!1,cls:"lecsheet"});c.classList.add("lecwrap"),c.querySelector("#lNext").onclick=()=>{n++,a()},i=setTimeout(()=>{n++,a()},4500)},o=()=>{e.onSlide("Quick question!");const c=this.open(`<div class="lec-k">${it(e.module)} · quick question</div>
        <div class="lec-t">${it(e.q)}</div>
        ${r.map((l,h)=>`<button class="opt" data-id="${h}"><span style="flex:1"><div class="l">${it(l.t)}</div></span></button>`).join("")}`,{dismiss:!1,cls:"lecsheet"});c.classList.add("lecwrap"),this.bind(c,".opt",l=>{const h=r[Number(l)].right,u=this.open(`<div class="lec-k">${it(e.module)}</div>
          <div class="lec-t">${h?"✅ Correct!":"❌ Not quite"}</div>
          <p class="sub" style="text-align:center">${h?"Bonus Grades +2.":`The answer was: ${it(e.a[0])}`} The lecture wraps up.</p>
          <button class="primary" id="lDone">Finish lecture (2h)</button>`,{dismiss:!1,cls:"lecsheet"});u.classList.add("lecwrap"),u.querySelector("#lDone").onclick=()=>{this.close(),t(h)}})};a()}showBarber(){const e=this.game,t={...this.hooks.getLook()},n=()=>{const i=this.open(`<h2>Barber</h2><p class="sub">Fresh cut, ${Ce(vs)}. Takes 1.5 hours with the bus.</p>
        <label class="k">Hair style</label>
        <div class="row">${Sh.map((r,a)=>`<button class="chip ${t.hairStyle===a?"on":""}" data-id="${a}" data-k="style">${r}</button>`).join("")}</div>
        <label class="k">Hair colour</label>
        <div class="row">${Gi.map((r,a)=>`<button class="swatch ${t.hair===r?"on":""}" data-id="${a}" data-k="hair" style="background:${r}"></button>`).join("")}</div>
        <button class="primary" id="bGo" ${e.canAfford(vs)?"":"disabled"}>Get the cut · ${Ce(vs)}</button>
        <button class="ghost" id="xClose">Not today</button>`);i.style.placeItems="center start",i.style.background="rgba(5,9,26,0.25)",this.bind(i,"[data-k]",(r,a)=>{a.dataset.k==="style"&&(t.hairStyle=Number(r)),a.dataset.k==="hair"&&(t.hair=Gi[Number(r)]),this.hooks.previewLook(t),n()}),i.querySelector("#bGo").onclick=()=>{e.barber(t)&&this.close()},i.querySelector("#xClose").onclick=()=>{this.hooks.previewLook(this.hooks.getLook()),this.openPlace(Ni)}};this.hooks.previewLook(t),n()}showGameOver(){this.open('<h2>Kicked out</h2><p class="sub">Your grades hit zero. Uni is over... for this run.</p><button class="primary" id="xNew">Start again</button>',{dismiss:!1}).querySelector("#xNew").onclick=()=>{this.game.wipe(),location.reload()}}showChat(e){Ye("chat").classList.remove("hidden"),Ye("chatForm").onsubmit=t=>{t.preventDefault();const n=Ye("chatInput").value.trim();n&&e(n),Ye("chatInput").value="",Ye("chatInput").blur()}}addChat(e,t,n=!1){var a,o;this.campusLog.push({name:e,text:t,me:n}),this.campusLog.length>60&&this.campusLog.shift(),(o=(a=this.hooks).onCampus)==null||o.call(a);const i=Ye("chatLog"),r=document.createElement("div");for(r.innerHTML=`<b>${it(e)}:</b> ${it(t)}`,i.appendChild(r);i.children.length>40;)i.firstChild.remove();i.scrollTop=i.scrollHeight}setOnline(e,t){Ye("online").classList.toggle("live",e),Ye("onlineText").textContent=e?`${t} online`:"Offline (single-player)"}}function Fe(s,e,t,n,i,r){const a=r?`<span class="swatch" style="background:${r};width:28px;height:28px;border-radius:8px;flex:none"></span>`:"";return`<button class="opt" data-id="${i}" ${n?"disabled":""}>${a}<span style="flex:1"><div class="l">${it(s)}</div><div class="d">${it(e||"")}</div></span><span class="r">${it(t||"")}</span></button>`}function Cv(s){const e=s.stats||{},t=[];return e.grades&&t.push(`Grades ${e.grades>0?"+":""}${e.grades}`),e.rep&&t.push(`Rep ${e.rep>0?"+":""}${e.rep}`),e.energy&&t.push(`Energy ${e.energy>0?"+":""}${e.energy}`),e.stress&&t.push(`Stress ${e.stress>0?"+":""}${e.stress}`),e.heat&&t.push(`Heat +${e.heat}`),s.fail&&t.push(`${Math.round(s.fail.chance*100)}% risk`),t.join(" · ")}const Rv="modulepreload",Pv=function(s,e){return new URL(s,e).href},Oh={},Hu=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=Promise.allSettled(t.map(l=>{if(l=Pv(l,n),l in Oh)return;Oh[l]=!0;const h=l.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let g=a.length-1;g>=0;g--){const v=a[g];if(v.href===l&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":Rv,h||(f.as="script"),f.crossOrigin="",f.href=l,c&&f.setAttribute("nonce",c),document.head.appendChild(f),h)return new Promise((g,v)=>{f.addEventListener("load",g),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},Lv=.2;class Dv{constructor(e,t){this.scene=e,this.ui=t,this.others=new Map,this.players=new Map,this.stats=new Map,this.handlers={},this.live=!1,this.id=Math.random().toString(36).slice(2,10),this.sendTimer=0,this.last=null}async connect(e){this.profile=e;let t=null;try{const n=await fetch("./config.json",{cache:"no-store"});n.ok&&(t=await n.json())}catch{}if(!t||!t.supabaseUrl||!t.supabaseAnonKey){this.ui.setOnline(!1);return}try{const{createClient:n}=await Hu(async()=>{const{createClient:r}=await import("./index-B5W6PeoS.js");return{createClient:r}},[],import.meta.url),i=n(t.supabaseUrl,t.supabaseAnonKey,{realtime:{params:{eventsPerSecond:20}}});this.channel=i.channel(t.room||"freshers-campus",{config:{presence:{key:this.id},broadcast:{self:!1}}}),this.channel.on("presence",{event:"sync"},()=>this.syncPresence()),this.channel.on("broadcast",{event:"pos"},({payload:r})=>this.onPos(r)),this.channel.on("broadcast",{event:"chat"},({payload:r})=>this.onChat(r)),this.channel.on("broadcast",{event:"look"},({payload:r})=>this.onLook(r)),this.channel.on("broadcast",{event:"dm"},({payload:r})=>{var a,o;r.to===this.id&&((o=(a=this.handlers).onDM)==null||o.call(a,r))}),this.channel.on("broadcast",{event:"post"},({payload:r})=>{var a,o;return(o=(a=this.handlers).onPost)==null?void 0:o.call(a,r)}),this.channel.on("broadcast",{event:"gift"},({payload:r})=>{var a,o;r.to===this.id&&((o=(a=this.handlers).onGift)==null||o.call(a,r))}),this.channel.subscribe(async r=>{r==="SUBSCRIBED"?(await this.channel.track({name:e.name,look:e.look,stats:this.myStats||null}),this.live=!0,this.ui.showChat(a=>this.sendChat(a)),this.syncPresence()):(r==="CHANNEL_ERROR"||r==="TIMED_OUT"||r==="CLOSED")&&(this.live=!1,this.ui.setOnline(!1))})}catch(n){console.warn("[Freshers] online mode unavailable",n),this.ui.setOnline(!1)}}syncPresence(){var n,i;const e=this.channel.presenceState(),t=new Set(Object.keys(e).filter(r=>r!==this.id));this.players.clear(),this.stats.clear();for(const r of t){const a=e[r][e[r].length-1];this.players.set(r,a.name),this.stats.set(r,a.stats||null),this.others.has(r)||this.spawn(r,a.name,a.look)}(i=(n=this.handlers).onPlayers)==null||i.call(n);for(const r of[...this.others.keys()])t.has(r)||this.despawn(r);this.ui.setOnline(!0,t.size+1)}spawn(e,t,n){const i=La(n);i.visible=!1;const r=pr(t,{size:28});r.position.y=2.4,i.add(r),this.scene.add(i),this.others.set(e,{char:i,label:r,name:t,look:n,target:null,speed:0})}despawn(e){const t=this.others.get(e);t&&(this.scene.remove(t.char),this.others.delete(e))}onPos(e){this.others.has(e.id)||this.spawn(e.id,e.name||"Fresher",e.look||{});const t=this.others.get(e.id);t.char.visible||(t.char.position.set(e.x,0,e.z),t.char.visible=!0),t.target=new C(e.x,0,e.z),t.yaw=e.r}onLook(e){const t=this.others.get(e.id);t&&(t.look=e.look,t.char.setLook(e.look))}onChat(e){this.ui.addChat(e.name,e.text);const t=this.others.get(e.id);t&&this.bubble(t.char,`${e.name}: ${e.text}`)}bubble(e,t){e.userData.bubble&&e.remove(e.userData.bubble);const n=pr(t,{bg:"rgba(255,255,255,0.92)",fg:"#111",size:30,maxWidth:420});n.position.y=3,e.add(n),e.userData.bubble=n,clearTimeout(e.userData.bubbleTimer),e.userData.bubbleTimer=setTimeout(()=>{e.remove(n),e.userData.bubble===n&&(e.userData.bubble=null)},6e3)}sendChat(e){if(!this.live)return;const t={id:this.id,name:this.profile.name,text:e.slice(0,120)};this.channel.send({type:"broadcast",event:"chat",payload:t}),this.ui.addChat(this.profile.name,t.text,!0),this.playerChar&&this.bubble(this.playerChar,`${this.profile.name}: ${t.text}`)}updateStats(e){const t=JSON.stringify(e);t!==this.lastStats&&(this.lastStats=t,this.myStats=e,this.live&&this.channel.track({name:this.profile.name,look:this.profile.look,stats:e}))}sendDM(e,t){return this.live?(this.channel.send({type:"broadcast",event:"dm",payload:{id:this.id,to:e,name:this.profile.name,text:t.slice(0,200)}}),!0):!1}sendGift(e,t){return this.live?(this.channel.send({type:"broadcast",event:"gift",payload:{id:this.id,to:e,name:this.profile.name,amount:t}}),!0):!1}sendPost(e){this.live&&this.channel.send({type:"broadcast",event:"post",payload:{id:this.id,...e}})}sendLook(e){this.profile.look=e,this.live&&this.channel.send({type:"broadcast",event:"look",payload:{id:this.id,look:e}})}update(e,t){this.playerChar=t;for(const r of this.others.values()){if(!r.target)continue;const a=r.char.position,o=a.distanceTo(r.target),c=Math.min(o,Math.max(4,o*4)*e);o>15?a.copy(r.target):o>.01&&a.add(r.target.clone().sub(a).setLength(c)),r.yaw!==void 0&&(r.char.rotation.y=mr(r.char.rotation.y,r.yaw,Math.min(1,e*10))),r.char.animate(e,o>.05?Math.min(8,o/Math.max(e,.016)):0)}if(!this.live)return;this.sendTimer-=e;const n=t.position,i=!this.last||Math.abs(this.last.x-n.x)>.05||Math.abs(this.last.z-n.z)>.05;this.sendTimer<=0&&(i||this.sendTimer<-3)&&(this.sendTimer=Lv,this.last={x:n.x,z:n.z},this.channel.send({type:"broadcast",event:"pos",payload:{id:this.id,name:this.profile.name,look:this.profile.look,x:+n.x.toFixed(2),z:+n.z.toFixed(2),r:+t.rotation.y.toFixed(2)}}))}}const Ae=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Bh=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],Iv=[{id:"messages",name:"Messages",ic:"💬",bg:"linear-gradient(135deg,#3a8bff,#2747ff)"},{id:"calls",name:"Calls",ic:"📞",bg:"linear-gradient(135deg,#5ef08f,#16a34a)"},{id:"friends",name:"Friends",ic:"👥",bg:"linear-gradient(135deg,#46e09a,#1f9d63)"},{id:"uni",name:"Uni",ic:"🎓",bg:"linear-gradient(135deg,#a77bff,#6a3fd1)"},{id:"timetable",name:"Timetable",ic:"📅",bg:"linear-gradient(135deg,#ffb36b,#ff7a2f)"},{id:"gram",name:"Campusgram",ic:"📸",bg:"linear-gradient(135deg,#ffcf3d,#ff4f7b 55%,#8a3dff)"},{id:"bank",name:"Bank",ic:"💷",bg:"linear-gradient(135deg,#2fbf7f,#0f6b45)"},{id:"jobs",name:"Jobs",ic:"💼",bg:"linear-gradient(135deg,#ffd76b,#d99a14)"},{id:"map",name:"Map",ic:"🗺️",bg:"linear-gradient(135deg,#69c2ff,#2d7fd9)"},{id:"ranks",name:"Leaderboard",ic:"🏆",bg:"linear-gradient(135deg,#ffe08a,#e0a400)"},{id:"missions",name:"Missions",ic:"🎯",bg:"linear-gradient(135deg,#ff6b6b,#c8102e)"},{id:"settings",name:"Settings",ic:"⚙️",bg:"linear-gradient(135deg,#8a93a6,#4a5266)"}];class Uv{constructor(e,t,n){this.game=e,this.ui=t,this.hooks=n,this.view=null,this.live=new Map,e.on("msg",(i,r)=>{if(r==="me")return this.badge();if(this.isOpen()&&this.view.app==="chat"&&this.view.arg===i)e.s.threads[i].unread=0,this.refresh();else{const o=e.s.threads[i],c=o==null?void 0:o.msgs[o.msgs.length-1];t.toast(`📱 ${r}: ${(c==null?void 0:c.text)||""}`,"msg"),this.isOpen()&&["home","messages","friends"].includes(this.view.app)&&this.refresh()}this.badge()}),e.on("feed",()=>{this.isOpen()&&this.view.app==="gram"&&this.refresh()})}isOpen(){return!!document.querySelector(".sheet.phone")&&!!this.view}receiveDM(e){const t="p:"+e.id,n=this.live.get(t)||{name:e.name,msgs:[],unread:0};n.name=e.name,n.msgs.push({from:e.name,text:e.text,time:this.game.timeText}),this.live.set(t,n),this.isOpen()&&this.view.app==="chat"&&this.view.arg===t?this.refresh():(n.unread++,this.ui.toast(`📱 ${e.name} (online): ${e.text}`,"msg"),this.isOpen()&&this.refresh()),this.badge()}onCampus(){this.isOpen()&&this.view.app==="chat"&&this.view.arg==="campus"&&this.refresh()}onPlayers(){this.isOpen()&&["messages","friends"].includes(this.view.app)&&this.refresh()}unreadCount(){let e=this.game.state?this.game.unread:0;for(const t of this.live.values())e+=t.unread;return e}badge(){const e=document.getElementById("phoneBadge");if(!e)return;const t=this.unreadCount();e.textContent=t>9?"9+":t,e.classList.toggle("hidden",!t)}open(e="home",t=null){if(e.startsWith("chat:")&&(t=e.slice(5),e="chat"),e==="partner"&&(this.game.s.partner?(e="chat",t="partner"):e="friends"),e==="missions")return this.view=null,this.ui.showMissions();if(e==="settings")return this.view=null,this.ui.showMenu();this.view={app:e,arg:t},this.render()}refresh(){this.isOpen()&&this.render(!0)}incoming(e){var t,n;if(!this.game.s.gameOver&&!(e==="partner"&&!this.game.s.partner)){if(this.ui.sheetOpen||this.game.paused||this.ui.pendingTerm||this.ui.pendingYear||this.ui.pendingGrad){e==="mum"?this.game.message("mum","Mum","📞 Missed call. Call me back when you can!"):this.game.message("partner",this.game.s.partner.name,"📞 Missed call. Call me later?");return}this.view={app:"ringing",arg:e},this.render(),(n=(t=this.hooks).ring)==null||n.call(t)}}close(){this.view=null,this.ui.close()}render(e=!1){var f,g,v,m,p;const t=this.game,n=this.view,i=e?(f=document.querySelector(".phone .ph-input input"))==null?void 0:f.value:"",r=e&&((v=(g=document.activeElement)==null?void 0:g.closest)==null?void 0:v.call(g,".ph-input")),a=e?(m=document.querySelector(".phone .ph-body"))==null?void 0:m.scrollTop:0,o=((p=this[`app_${n.app}`])==null?void 0:p.call(this,n.arg))||{title:"Phone",html:""},c=n.app==="home"?"":`<div class="ph-top"><button class="ph-back" data-act="back">‹</button><b>${Ae(o.title)}</b>${o.sub?`<small>${Ae(o.sub)}</small>`:""}</div>`,l=`
      <div class="ph-status"><span>${t.timeText}</span><span class="ph-notch"></span><span>Day ${t.s.day} · 📶 🔋<button class="ph-x" data-act="close" aria-label="Close phone">✕</button></span></div>
      ${c}
      <div class="ph-body ${n.app==="home"?"home":""} ${n.app==="chat"?"chatbody":""}">${o.html}</div>
      ${o.foot?`<div class="ph-foot">${o.foot}</div>`:""}
      <button class="ph-home" data-act="home" aria-label="Home"></button>`,h=this.ui.open(l,{cls:"phone"});h.classList.add("phone-wrap"),h.querySelectorAll("[data-act]").forEach(x=>x.addEventListener("click",S=>{S.preventDefault(),this.act(x.dataset.act,x)}));const u=h.querySelector(".ph-input");if(u){const x=u.querySelector("input");i&&(x.value=i),r&&x.focus(),u.addEventListener("submit",S=>{S.preventDefault();const w=x.value.trim();w&&(x.value="",this.send(w))})}const d=h.querySelector(".ph-body");n.app==="chat"?d.scrollTop=d.scrollHeight:e&&(d.scrollTop=a),this.badge()}act(e,t){var o,c;const n=this.game,[i,...r]=e.split(":"),a=r.join(":");if(i==="close")return this.close();if(i==="quick")return this.send(a);if(i==="gift"){const l=this.view.arg,h=this.hooks.net(),u=this.live.get(l);return h!=null&&h.live?n.apply("Social",1e3,`Gift to ${(u==null?void 0:u.name)||"a player"}`)?(h.sendGift(l.slice(2),1e3),u==null||u.msgs.push({from:"me",text:"🎁 Sent you £10",time:n.timeText}),n.emit("changed"),this.refresh()):this.ui.toast("You can't afford that.","bad"):this.ui.toast("You're offline.","bad")}if(i==="home")return this.view.app==="home"?this.close():this.open("home");if(i==="back")return this.open(this.view.app==="chat"?this.view.from||"messages":"home");if(i==="app")return this.open(a);if(i==="chat"){const l=this.view.app;this.open("chat",a),this.view.from=l;return}if(i==="reply")return n.reply(this.view.arg,a),this.refresh();if(i==="go"){const l=a==="bus"||a==="town"?dt.find(h=>h.id==="bus"):dt.find(h=>h.id===a);this.close(),this.hooks.goTo(l);return}if(i==="submit")return n.submit(a),this.refresh();if(i==="post"){const l=n.postSelfie(this.hooks.nearestPlaceId());return l&&((c=(o=this.hooks).onPost)==null||c.call(o,l)),this.refresh()}if(i==="wear")return this.close(),this.ui.showWardrobe();if(i==="call"){const l=n.startCall(a);return l?(this.call={id:a,lines:[{from:"them",text:l}],said:new Set},this.view={app:"call",arg:a},this.render()):this.refresh()}if(i==="answer"){const l=this.view.arg;n.s.flags["call_"+l]=-1;const h=n.startCall(l);return this.call={id:l,lines:[{from:"them",text:h||"Hello?"}],said:new Set},l==="mum"&&(n.change("stress",-6,!0),n.emit("changed")),this.view={app:"call",arg:l},this.render()}if(i==="decline")return this.view.arg==="mum"?n.message("mum","Mum","You did not pick up. Call me back o!"):n.s.partner&&n.message("partner",n.s.partner.name,"Missed you. Call me later?"),this.close();if(i==="say"){const l=this.call,h=(n.callTopics(l.id).find(u=>u.id===a)||{}).text;return l.said.add(a),l.lines.push({from:"me",text:h}),l.lines.push({from:"them",text:n.callSay(l.id,a)}),a==="date"?(this.call=null,this.open("chat","partner")):this.render()}if(i==="hangup")return this.call=null,this.open("calls");if(i==="askout")return n.askOut(a),this.refresh();if(i==="date")return n.goOnDate(a)?this.close():this.refresh();if(i==="breakup")return n.breakUp(),this.open("friends");if(i==="rank")return this.rankBy=a,this.refresh()}send(e){const t=this.view.arg;if(t==="campus")return this.hooks.sendCampus(e),this.refresh();if(t.startsWith("p:")){const n=this.hooks.net(),i=this.live.get(t);if(!(n!=null&&n.sendDM(t.slice(2),e))){this.ui.toast("You're offline. Messages to players need a connection.","bad");return}i.msgs.push({from:"me",text:e,time:this.game.timeText}),this.refresh()}}app_home(){const e=this.game,t=e.openAssignments().filter(r=>e.assignState(r).work>=r.work||r.due-e.dayInTerm<=2).length,n={messages:this.unreadCount(),uni:t},i=e.examWeek?" · EXAM WEEK":"";return{title:"Home",html:`<div class="ph-clock">${e.timeText}</div>
        <div class="ph-date">${e.weekday} · Year ${e.year}, term ${e.termOfYear}, week ${e.weekInTerm} of 4${i}${e.raining?" · 🌧":""}</div>
        ${(()=>{const r=e.nextEvent();return r?`<div class="ph-event">${r.e.icon} <b>${r.e.name}</b> ${r.inDays===0?"today":r.inDays===1?"tomorrow":`in ${r.inDays} days`} · ${r.e.open[0]}:00</div>`:""})()}
        <div class="ph-apps">${Iv.map(r=>`<button class="ph-app" data-act="app:${r.id}"><span class="ic" style="background:${r.bg}">${r.ic}${n[r.id]?`<i class="badge">${n[r.id]}</i>`:""}</span>${r.name}</button>`).join("")}</div>`}}app_messages(){var o;const e=this.game,t=this.hooks.net(),n=Object.entries(e.s.threads).map(([c,l])=>({id:c,th:l,last:l.msgs[l.msgs.length-1]})).sort((c,l)=>(l.last?l.last.day*100+parseFloat(l.last.time):0)-(c.last?c.last.day*100+parseFloat(c.last.time):0)),i=(c,l,h,u,d,f="")=>`<button class="ph-row" data-act="${c}"><span class="av">${l}</span><span class="tx"><b>${Ae(h)}</b><small>${Ae(u||"")}</small></span>${d?`<i class="badge">${d}</i>`:f}</button>`,r=t==null?void 0:t.live;let a=i("chat:campus","🌍","Campus chat",r?`${t.players.size+1} online now · everyone on campus`:"Offline: online chat needs a connection",0);for(const c of n){const l=ta(c.id,e);a+=i("chat:"+c.id,l.icon,l.name,c.last?(c.last.from==="me"?"You: ":"")+c.last.text:"",c.th.unread)}for(const[c,l]of this.live)a+=i("chat:"+c,"🟢",l.name+" (online)",(o=l.msgs[l.msgs.length-1])==null?void 0:o.text,l.unread);if(r&&t.players.size){a+='<div class="ph-h">Online now</div>';for(const[c,l]of t.players)this.live.has("p:"+c)||(a+=i("chat:p:"+c,"🟢",l,"Real player · tap to message",0,'<span class="ph-pill">Message</span>'))}return{title:"Messages",html:a}}app_chat(e){var l,h;const t=this.game;let n,i,r="",a="";if(e==="campus"){n="Campus chat";const u=this.hooks.net();a=u!=null&&u.live?`${u.players.size+1} online`:"Offline",i=this.ui.campusLog.map(d=>({from:d.me?"me":d.name,text:d.text})),r=u!=null&&u.live?zh("Message everyone on campus"):'<p class="ph-note">Online chat needs a connection.</p>'}else if(e.startsWith("p:")){const u=this.live.get(e)||{name:((l=this.hooks.net())==null?void 0:l.players.get(e.slice(2)))||"Player",msgs:[],unread:0};this.live.set(e,u),u.unread=0,n=u.name,a="Real player · online",i=u.msgs,r='<div class="ph-chips" style="margin-bottom:6px"><button class="ph-chip" data-act="quick:📚 Study together at the library?">📚 Study?</button><button class="ph-chip" data-act="quick:🎉 Party at mine tonight, Flat 12!">🎉 Party</button><button class="ph-chip" data-act="gift">🎁 Send £10</button></div>'+zh(`Message ${u.name}`)}else{const u=(h=t.s.threads)[e]||(h[e]={msgs:[],unread:0});u.unread=0,n=ta(e,t).name,i=u.msgs,e.startsWith("f:")&&(a=Ao(t.s.friends[e.slice(2)]||0));const f=t.replies(e);e==="uni"?r='<button class="ph-pill big" data-act="app:uni">Open the Uni app</button>':e==="partner"&&t.s.partner?(a=`Together · bond ${t.s.partner.bond}`,r=`<div class="ph-h" style="margin-top:0">Plan a date</div><div class="ph-chips">${Fu.map(g=>{const v=t.dateBlocked(g);return`<button class="ph-chip" data-act="date:${g.id}" ${v?"disabled":""} title="${Ae(v||"")}">${Ae(g.name)} · ${Ce(g.cost)}</button>`}).join("")}</div>`):f.length&&(r=`<div class="ph-chips">${f.map(g=>`<button class="ph-chip" data-act="reply:${g.id}" ${g.used?"disabled":""}>${Ae(g.text)}${g.used?" ✓":""}</button>`).join("")}</div>`)}const o=e==="flat"||e==="campus",c=`<div class="msgs">${i.length?i.map(u=>`<div class="bub ${u.from==="me"?"me":"them"}">${o&&u.from!=="me"?`<b>${Ae(u.from)}</b>`:""}${Ae(u.text)}${u.time?`<small>${Ae(u.time)}</small>`:""}</div>`).join(""):'<p class="ph-note">No messages yet. Say hi!</p>'}</div>`;return this.badge(),{title:n,sub:a,html:c,foot:r}}app_friends(){var r;const e=this.game,t=this.hooks.net(),n=Object.entries(e.s.friends).sort((a,o)=>o[1]-a[1]);let i="";if(e.s.partner){const a=e.s.partner;i+=`<div class="ph-love"><span class="av">❤️</span><span class="tx"><b>${Ae(a.name)}</b><small>Together since day ${a.since} · bond ${a.bond}/100. Keep in touch or it fades.</small><span class="lv"><i style="width:${a.bond}%;background:#ff4f7b"></i></span></span><button class="ph-pill" data-act="chat:partner">Text</button></div>
        <button class="ph-link" data-act="breakup">Break up</button>`}i+=n.length?"":'<p class="ph-note">Tap students walking around campus to chat. Everyone you meet shows up here, and you can text them.</p>';for(const[a,o]of n){if(a===((r=e.s.partner)==null?void 0:r.name))continue;const c=!e.s.partner&&o>=60;i+=`<div class="ph-row"><span class="av">${Ae(a[0])}</span><button class="tx" data-act="chat:f:${Ae(a)}" style="background:none;text-align:left"><b>${Ae(a)}</b><small>${Ao(o)}</small><span class="lv"><i style="width:${o}%"></i></span></button>${c?`<button class="ph-pill pink" data-act="askout:${Ae(a)}" ${e.askOutBlocked(a)?"disabled":""}>❤️ Ask out</button>`:""}<button class="ph-pill" data-act="chat:f:${Ae(a)}">Text</button></div>`}if(t!=null&&t.live&&t.players.size){i+='<div class="ph-h">Real players online</div>';for(const[a,o]of t.players)i+=`<button class="ph-row" data-act="chat:p:${a}"><span class="av">🟢</span><span class="tx"><b>${Ae(o)}</b><small>On campus right now</small></span><span class="ph-pill">Message</span></button>`}return i+='<p class="ph-note">Chat in person, text and call to get closer. Mates (30+) share notes, close friends (50+) lend money, and at 60+ you can ask them out.</p>',{title:"Friends",sub:`${n.length} friends`,html:i}}app_uni(){var c;const e=this.game,t=e.s,n=e.dayInTerm,i=e.uniAverage,r=t.uni.held?Math.round(t.uni.attended/t.uni.held*100):100;let a=`<div class="ph-cards">
      <div class="ph-card"><small>Term ${e.term} · week ${e.weekInTerm}</small><b>${e.examWeek?"Exam week":`Day ${n} of 28`}</b></div>
      <div class="ph-card"><small>Average</small><b>${i===null?"–":`${i}% · ${Cn(i)}`}</b></div>
      <div class="ph-card"><small>Attendance</small><b>${r}%</b></div></div>`;a+='<div class="ph-h">Coursework</div>';for(const l of Es){const h=e.assignState(l);let u,d="";if(h.done)u=h.mark===0?'<span class="neg">Missed · 0%</span>':`<span class="pos">Submitted · ${h.mark}% (${Cn(h.mark)})</span>`;else if(n<l.set)u=`Set on ${e.dayLabel(l.set)}`;else{const f=l.due-n;u=`Due ${e.dayLabel(l.due)} 23:59 · ${Math.min(h.work,l.work)}/${l.work} sessions${f<=2?` · <span class="neg">${f===0?"due today":f+" days left"}</span>`:""}`,d=h.work>=l.work?`<button class="ph-pill gold" data-act="submit:${l.id}">Submit</button>`:'<button class="ph-pill" data-act="go:library">Library</button>'}a+=`<div class="ph-row static"><span class="av">📝</span><span class="tx"><b>${Ae(l.title)}</b><small>${Ae(l.module)} · ${u}</small></span>${d}</div>`}a+='<div class="ph-h">Exams · week 4, Sports Hall</div>';for(const l of mi){const h=t.uni.assign[e.examKey(l)],u=h?h.mark===0?'<span class="neg">Missed · 0%</span>':h.mark==null?"In progress":`<span class="pos">${h.mark}% (${Cn(h.mark)})</span>`:`${Bh[l.wd-1]} ${l.start}:00 · revision so far: ${t.uni.revision}`;a+=`<div class="ph-row static"><span class="av">🖊️</span><span class="tx"><b>${Ae(l.module)}</b><small>${u}</small></span>${!h&&e.examWeek?'<button class="ph-pill" data-act="go:sports">Go</button>':""}</div>`}a+='<div class="ph-h">Lecture register</div>';const o=Object.values(t.uni.register||{}).slice(-6).reverse();return a+=o.length?o.map(l=>`<div class="ph-line"><span>Day ${l.day} · ${Ae(l.module)}</span><b class="${l.late?"neg":"pos"}">${Ae(l.time)}${l.late?" late":" ✓"}</b></div>`).join(""):'<p class="ph-note">Tap your card on the green reader in the lecture theatre to register.</p>',a+='<div class="ph-h">Card log (tap in / out)</div>',a+=(t.uni.log||[]).slice(0,6).map(l=>`<div class="ph-line"><span>Day ${l.day} · ${Ae(l.where)}</span><b>${Ae(l.in)} → ${Ae(l.out||"on site")}</b></div>`).join("")||'<p class="ph-note">No taps yet. Tap in at the Lecture Block or Library gates.</p>',(c=t.loans)!=null&&c.length&&(a+='<div class="ph-h">Library loans</div>',a+=t.loans.map(l=>{const h=Xn.find(d=>d.id===l.id),u=l.due-t.day;return`<div class="ph-line"><span>${Ae((h==null?void 0:h.title)||l.id)}</span><b class="${u<0?"neg":""}">${u<0?`${-u}d overdue`:`due day ${l.due}`}</b></div>`}).join("")),t.uni.marks.length&&(a+='<div class="ph-h">All marks</div>',a+=t.uni.marks.slice(-10).reverse().map(l=>`<div class="ph-line"><span>T${l.term} · ${Ae(l.title)}</span><b>${l.mark}%</b></div>`).join("")),a+='<p class="ph-note">Do coursework sessions in the Library, then submit here before 23:59 on the deadline. Revision opens in week 3. Your term average decides your grade: 70+ First, 60+ 2:1, 50+ 2:2, 40+ Third.</p>',{title:"Uni Portal",sub:`Term ${e.term}`,html:a}}app_timetable(){const e=this.game;let t="";for(let n=1;n<=7;n++){const i=n===e.weekdayIndex,r=e.examWeek?mi.filter(a=>a.wd===n).map(a=>`<span class="slot exam">${a.start}:00 EXAM: ${Ae(a.module)} · Sports Hall</span>`):fi.filter(a=>a.day===n).map(a=>{const o=e.s.attended[`${e.s.day-e.weekdayIndex+n}:${a.start}`];return`<span class="slot">${String(a.start).padStart(2,"0")}:00–${a.start+a.hours}:00 ${Ae(a.module)} · Lecture Block${o?" ✓":""}</span>`});t+=`<div class="ph-day ${i?"today":""}"><b>${Bh[n-1]}</b><div>${r.join("")||'<span class="slot free">Free</span>'}</div></div>`}return t+='<p class="ph-note">Miss a lecture and Grades drop. Week 4 of every term is exam week, with no lectures.</p>',{title:"Timetable",sub:`Week ${e.weekInTerm} of term ${e.term}`,html:t}}app_bank(){const e=this.game,t=e.s,n=t.ledger.slice(0,30).map(i=>`<div class="ph-line"><span>Day ${i.day} ${i.time} · ${Ae(i.note)}</span><b class="${i.amount>=0?"pos":"neg"}">${i.amount>=0?"+":""}${Ce(i.amount)}</b></div>`).join("");return{title:"Bank",html:`<div class="ph-balance"><small>Current account</small><b class="${t.money<0?"neg":""}">${Ce(t.money)}</b><small>Overdraft up to £500 · rent ${Ce(li[t.housing].rent)} every Monday · businesses +${Ce(e.dailyIncome)}/day</small></div>
        <div class="ph-h">Transactions</div>${n||'<p class="ph-note">No transactions yet.</p>'}`}}app_jobs(){const e=this.game,t=Object.entries(pi).filter(([,i])=>{var r,a;return((r=i.money)==null?void 0:r.type)==="JobWage"||((a=i.money)==null?void 0:a.type)==="HustleProfit"});let n="";for(const[i,r]of t){const a=dt.find(l=>l.actions.includes(i))||(Ni.actions.includes(i)?{id:"bus",name:"Town (bus stop)"}:null),o=e.blocked(i),c=r.open?`${r.open[0]}:00–${r.open[1]===24?"00":r.open[1]}:00`:"";n+=`<button class="ph-row" data-act="go:${a==null?void 0:a.id}"><span class="av">💼</span><span class="tx"><b>${Ae(r.name)}</b><small>${Ae((a==null?void 0:a.name)||"")} · ${c}${o?" · "+Ae(o):""}</small></span><span class="ph-pill gold">+${Ce(r.money.amount)}</span></button>`}return n+=`<div class="ph-h">Passive income</div><button class="ph-row" data-act="go:hub"><span class="av">🏢</span><span class="tx"><b>Your businesses</b><small>${e.s.businesses.length} owned · buy more at the Hustle Hub</small></span><span class="ph-pill gold">+${Ce(e.dailyIncome)}/day</span></button>`,{title:"Jobs",sub:"Tap a job to walk there",html:n}}app_map(){return{title:"Map",sub:"Tap to walk there",html:[...dt].sort((t,n)=>t.name.localeCompare(n.name)).map(t=>`<button class="ph-row" data-act="go:${t.id}"><span class="av" style="background:${t.colour}"></span><span class="tx"><b>${Ae(t.name)}</b><small>${Ae(t.blurb)}</small></span><span class="ph-pill">Go</span></button>`).join("")}}app_calls(){const e=this.game;let t='<div class="ph-h" style="margin-top:4px">Contacts</div>';for(const n of e.contacts()){const i=e.callBlocked(n.id),r=n.kind==="mum"?"Family":n.kind==="partner"?`Partner · bond ${e.s.partner.bond}`:Ao(n.level);t+=`<div class="ph-row"><span class="av">${n.kind==="mum"?"👩🏾":n.kind==="partner"?"❤️":Ae(n.name[0])}</span><span class="tx"><b>${Ae(n.name)}</b><small>${Ae(i||r)}</small></span><button class="ph-pill green" data-act="call:${Ae(n.id)}" ${i?"disabled":""}>📞 Call</button></div>`}return e.contacts().length<2&&(t+='<p class="ph-note">Chat to students on campus to add friends. You can call friends at 20+.</p>'),e.s.calls.length&&(t+='<div class="ph-h">Recent</div>',t+=e.s.calls.slice(0,8).map(n=>`<div class="ph-line"><span>${Ae(ta(n.who,e).name)}</span><b>Day ${n.day} ${Ae(n.time)}</b></div>`).join("")),{title:"Calls",sub:"One call each a day",html:t}}app_ringing(e){var n;const t=e==="mum"?"Mum ❤️":((n=this.game.s.partner)==null?void 0:n.name)||"Unknown";return{title:"Incoming call",html:`<div class="ph-callscreen ringing"><div class="big-av">${e==="mum"?"👩🏾":"❤️"}</div><b>${Ae(t)}</b><small>is calling…</small></div>`,foot:'<div class="ph-callbtns"><button class="ph-round red" data-act="decline">✕<small>Decline</small></button><button class="ph-round green" data-act="answer">📞<small>Answer</small></button></div>'}}app_call(e){const t=this.game,n=this.call;if(!n)return this.app_calls();const i=ta(e,t).name,r=t.callTopics(e).filter(a=>!n.said.has(a.id));return{title:i,sub:"On a call",html:`<div class="ph-callscreen"><div class="big-av">${e==="mum"?"👩🏾":e==="partner"?"❤️":Ae(i[0])}</div><b>${Ae(i)}</b><small>${n.lines.length>1?"Connected":"Connected · say something"}</small></div>
        <div class="msgs">${n.lines.map(a=>`<div class="bub ${a.from==="me"?"me":"them"}">${Ae(a.text)}</div>`).join("")}</div>`,foot:`<div class="ph-chips">${r.map(a=>`<button class="ph-chip" data-act="say:${a.id}">${Ae(a.text)}</button>`).join("")}</div><button class="ph-pill big red" data-act="hangup" style="margin-top:8px">End call</button>`}}app_ranks(){const e=this.game,t=this.hooks.net(),n=this.rankBy||"worth",i=[{name:e.s.name+" (you)",me:!0,...e.myStats()},...e.rivals()];if(t!=null&&t.live)for(const[c,l]of t.stats)l&&i.push({name:(t.players.get(c)||"Player")+" 🟢",live:!0,...l});i.sort((c,l)=>(l[n]||0)-(c[n]||0));const r=c=>n==="worth"?Ce(c.worth):n==="rep"?`Rep ${c.rep}`:`${c.avg}%`,o=`<div class="ph-chips" style="margin-bottom:8px">${[["worth","Net worth"],["rep","Rep"],["avg","Grades"]].map(([c,l])=>`<button class="ph-chip ${n===c?"on":""}" data-act="rank:${c}">${l}</button>`).join("")}</div>`+i.slice(0,25).map((c,l)=>`<div class="ph-rank ${c.me?"me":""}"><span class="pos">${l<3?["🥇","🥈","🥉"][l]:l+1}</span><b>${Ae(c.name)}</b><span class="val">${r(c)}</span></div>`).join("")+`<p class="ph-note">${t!=null&&t.live?"Real players online show with 🟢. ":""}Net worth is your money plus what your businesses are worth.</p>`;return{title:"Leaderboard",sub:t!=null&&t.live?`${t.players.size+1} online`:"Campus",html:o}}app_gram(){var a;const e=this.game,t=e.canPost(),n=this.hooks.nearestPlaceId(),i=((a=dt.find(o=>o.id===n))==null?void 0:a.name)||"campus";let r=`<button class="ph-post" data-act="post" ${t?"disabled":""}><span>📷</span><span><b>${t?"Posted today":"Post a selfie"}</b><small>${t?"Come back tomorrow":`At ${Ae(i)} · better fits and more Rep = more likes`}</small></span></button>`;return r+=e.s.feed.map(o=>`<div class="ph-feed ${o.mine?"mine":""}"><div class="who"><span class="av">${Ae(o.who[0]||"?")}</span><b>${Ae(o.who)}</b><small>Day ${o.day} ${Ae(o.time||"")}</small></div><div class="pic" style="background:${kv(o.who+o.text)}">${Ae(o.text)}</div><div class="likes">❤️ ${o.likes}</div></div>`).join("")||'<p class="ph-note">Nothing yet. New posts appear every morning.</p>',{title:"Campusgram",html:r}}}function ta(s,e){return s==="partner"?{name:e!=null&&e.s.partner?`❤️ ${e.s.partner.name}`:"Ex",icon:"❤️"}:Ih[s]?Ih[s]:s.startsWith("f:")?{name:s.slice(2),icon:s[2]}:{name:s,icon:"💬"}}function Ao(s){return s>=60?`Close friend · ${s}`:s>=30?`Mate · ${s}`:`Acquaintance · ${s}`}function zh(s){return`<form class="ph-input"><input maxlength="200" placeholder="${Ae(s)}" autocomplete="off" /><button>Send</button></form>`}function kv(s){let e=0;for(const t of s)e=(e*31+t.charCodeAt(0))%360;return`linear-gradient(135deg, hsl(${e} 70% 45%), hsl(${(e+60)%360} 70% 30%))`}let pt=null,gi=!1;try{gi=localStorage.getItem("freshers_muted")==="1"}catch{}const Nv=()=>gi;function Gu(){gi=!gi;try{localStorage.setItem("freshers_muted",gi?"1":"0")}catch{}}function Bs(){if(!pt)try{pt=new(window.AudioContext||window.webkitAudioContext)}catch{return}pt.state==="suspended"&&pt.resume()}function Di(s,{len:e=.09,type:t="sine",vol:n=.12,gap:i=0}={}){if(gi||!pt)return;let r=pt.currentTime;for(const a of s){const o=pt.createOscillator(),c=pt.createGain();o.type=t,Array.isArray(a)?(o.frequency.setValueAtTime(a[0],r),o.frequency.linearRampToValueAtTime(a[1],r+e)):o.frequency.value=a,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(n,r+.008),c.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(c).connect(pt.destination),o.start(r),o.stop(r+e+.02),r+=e+i}}function Fv(s=.05,e=.05){if(gi||!pt)return;const t=Math.floor(pt.sampleRate*s),n=pt.createBuffer(1,t,pt.sampleRate),i=n.getChannelData(0);let r=0;for(let c=0;c<t;c++)r+=(Math.random()*2-1-r)*.2,i[c]=r*(1-c/t);const a=pt.createBufferSource(),o=pt.createGain();o.gain.value=e,a.buffer=n,a.connect(o).connect(pt.destination),a.start()}const Dt={tap:()=>Di([[700,900]],{len:.05,vol:.05}),action:()=>Di([[880,1320]],{len:.09}),moneyIn:()=>Di([988,1319],{len:.07,type:"square",vol:.05}),moneyOut:()=>Di([[520,330]],{len:.14,type:"triangle",vol:.1}),notify:()=>Di([660],{len:.06,vol:.06}),bad:()=>Di([[300,200]],{len:.16,type:"sawtooth",vol:.04}),mission:()=>Di([523,659,784,1047],{len:.11,type:"square",vol:.05}),step:()=>Fv(.045,.06)};let Vi=!0,Hh=null,As=null,Gh=0;try{Vi=localStorage.getItem("freshers_music")!=="0"}catch{}const Vu=()=>Vi,Ov=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,349.2]];function Vh(){if(!pt||!Vi||gi)return;const s=pt.currentTime+.05,e=Ov[Gh%4];Gh++;for(const t of e){const n=pt.createOscillator(),i=pt.createGain();n.type="triangle",n.frequency.value=t/2,i.gain.setValueAtTime(0,s),i.gain.linearRampToValueAtTime(.018,s+.4),i.gain.linearRampToValueAtTime(1e-4,s+2.3),n.connect(i).connect(As),n.start(s),n.stop(s+2.4)}for(let t=0;t<4;t++){if(Math.random()<.55){const a=pt.createOscillator(),o=pt.createGain();a.type="sine",a.frequency.value=e[Math.floor(Math.random()*4)]*2;const c=s+t*.6;o.gain.setValueAtTime(0,c),o.gain.linearRampToValueAtTime(.012,c+.02),o.gain.exponentialRampToValueAtTime(1e-4,c+.5),a.connect(o).connect(As),a.start(c),a.stop(c+.55)}const n=pt.createOscillator(),i=pt.createGain(),r=s+t*.6;n.frequency.setValueAtTime(110,r),n.frequency.exponentialRampToValueAtTime(40,r+.15),i.gain.setValueAtTime(t%2?0:.05,r),i.gain.exponentialRampToValueAtTime(1e-4,r+.2),n.connect(i).connect(As),n.start(r),n.stop(r+.22)}}function Wu(){!pt||Hh||(As=pt.createGain(),As.gain.value=.9,As.connect(pt.destination),Vh(),Hh=setInterval(Vh,2400))}function Bv(){Vi=!Vi;try{localStorage.setItem("freshers_music",Vi?"1":"0")}catch{}Vi&&Wu()}const Co="freshers_web_save_v1",Wh="freshers_web_profile_v1",zv=Math.random().toString(36).slice(2,10);let Ro=null;async function Ii(){return Ro||(Ro=(async()=>{try{const s=await fetch("./config.json",{cache:"no-store"});if(!s.ok)return null;const e=await s.json();if(!e.supabaseUrl||!e.supabaseAnonKey)return null;const{createClient:t}=await Hu(async()=>{const{createClient:n}=await import("./index-B5W6PeoS.js");return{createClient:n}},[],import.meta.url);return t(e.supabaseUrl,e.supabaseAnonKey,{auth:{persistSession:!0,storageKey:"freshers_auth"}})}catch{return null}})()),Ro}class Al{constructor(){this.user=null,this.listeners=[],this.pushTimer=null,this.ready=this.init()}onChange(e){this.listeners.push(e)}emit(){this.listeners.forEach(e=>e(this.user))}async init(){var n;const e=await Ii();if(!e)return;const{data:t}=await e.auth.getSession();this.user=((n=t==null?void 0:t.session)==null?void 0:n.user)||null,e.auth.onAuthStateChange((i,r)=>{this.user=(r==null?void 0:r.user)||null,this.emit()}),this.emit()}get email(){var e;return((e=this.user)==null?void 0:e.email)||null}async signUp(e,t){const n=await Ii();if(!n)return{error:"Online features are not available right now."};const{data:i,error:r}=await n.auth.signUp({email:e,password:t});return r?{error:$h(r.message)}:(this.user=i.user,this.emit(),this.log("sign_up"),{ok:!0,needsConfirm:!i.session})}async signIn(e,t){const n=await Ii();if(!n)return{error:"Online features are not available right now."};const{data:i,error:r}=await n.auth.signInWithPassword({email:e,password:t});return r?{error:$h(r.message)}:(this.user=i.user,this.emit(),this.log("sign_in"),{ok:!0})}async signOut(){const e=await Ii();await(e==null?void 0:e.auth.signOut()),this.user=null,this.emit()}async pull(){const e=await Ii();if(!e||!this.user)return null;const{data:t,error:n}=await e.from("saves").select("data, updated_at").eq("user_id",this.user.id).maybeSingle();return n||!t?null:{...t.data,updatedAt:t.updated_at}}async push(){const e=await Ii();if(!e||!this.user)return!1;let t=null,n=null;try{t=JSON.parse(localStorage.getItem(Co)),n=JSON.parse(localStorage.getItem(Wh))}catch{}if(!t)return!1;const{error:i}=await e.from("saves").upsert({user_id:this.user.id,name:(n==null?void 0:n.name)||t.name,data:{state:t,profile:n},updated_at:new Date().toISOString()});return this.lastPush=i?null:Date.now(),!i}schedulePush(){this.user&&(clearTimeout(this.pushTimer),this.pushTimer=setTimeout(()=>this.push(),4e3))}static applyLocal(e){try{return e.state&&localStorage.setItem(Co,JSON.stringify(e.state)),e.profile&&localStorage.setItem(Wh,JSON.stringify(e.profile)),!0}catch{return!1}}static localSummary(){try{const e=JSON.parse(localStorage.getItem(Co));return e?{day:e.day,name:e.name,money:e.money}:null}catch{return null}}async log(e,t={}){try{const n=await Ii();if(!n)return;await n.from("events").insert({session:zv,name:String(e).slice(0,60),props:t})}catch{}}}function $h(s){return/invalid login/i.test(s)?"Wrong email or password.":/already registered|already exists/i.test(s)?"That email already has an account. Sign in instead.":/password/i.test(s)&&/6/.test(s)?"Password needs at least 6 characters.":/rate limit/i.test(s)?"Too many tries. Wait a minute and try again.":s}const Zn=new Al,$u="freshers_web_profile_v1",Xh=5.2,Yh=8.5,Jn=document.getElementById("scene"),Sr=matchMedia("(pointer: coarse)").matches,Qn=new Cy({canvas:Jn,antialias:!Sr,powerPreference:"high-performance"});let zs="high";try{zs=localStorage.getItem("freshers_gfx")||(Sr?"low":"high")}catch{}Qn.setPixelRatio(zs==="low"?1:Math.min(devicePixelRatio,Sr?1.5:2));Qn.shadowMap.enabled=zs!=="low";Qn.shadowMap.type=Zh;Qn.toneMapping=Qh;Qn.toneMappingExposure=1.05;Qn.outputColorSpace=$t;const Xt=new Ry,Dn=new fn(45,1,.5,400),In=new mv(Xt),q=new zu;function Hv(){try{return JSON.parse(localStorage.getItem($u))}catch{return null}}function Xu(s){try{localStorage.setItem($u,JSON.stringify(s))}catch{}}let ht=Hv();const Yu={skin:Ki[1],hair:Gi[0],hairStyle:0};function Tn(s,e=null){return{...s,...q.outfitLook(e||q.state||{outfit:"royal"})}}const ae=La(Tn((ht==null?void 0:ht.look)||Yu,{outfit:"royal"}));ae.position.set(bh[0],0,bh[1]);ae.rotation.y=Math.PI;Xt.add(ae);const Wi=new Ev(Xt,In);let Qs=null;const ca=document.getElementById("ride");function Da(){var e;const s=q.state&&!oe?q.s.riding:null;Qs&&(ae.remove(Qs),Qs=null),s&&(Qs=dv(s),ae.add(Qs)),ae.riding=s,ca.classList.toggle("hidden",!(q.state&&((e=q.s.vehicles)!=null&&e.length))),ca.classList.toggle("on",!!s),ca.innerHTML=`${s==="car"?"🚗":s==="scooter"?"🛴":"🚲"}<small>${s?s==="car"?"Park":"Get off":"Ride"}</small>`}ca.addEventListener("click",()=>{oe||q.toggleRide()});q.on("ride",()=>Da());q.on("saved",()=>Zn.schedulePush());q.on("missiondone",s=>Zn.log("mission_done",{title:s.title,day:q.s.day}));q.on("termreport",s=>Zn.log("term_report",{term:s.term,avg:s.avg}));q.on("graduation",s=>Zn.log("graduated",{avg:s.avg,course:s.course}));q.on("gameover",()=>Zn.log("game_over",{day:q.s.day}));Zn.log("session_start",{version:Sl,mobile:Sr,gfx:zs});Zn.onChange(()=>{const s=document.getElementById("tAcct");s&&(s.innerHTML=Mt.accountLine())});q.on("decor",()=>{oe!=null&&oe.setDecor&&oe.setDecor(q.s.decor)});q.on("activity",s=>{if(!["LibraryStudy","Coursework","Revise"].includes(s)||(oe==null?void 0:oe.id)!=="library"||!gt)return;const e=[...gt.others.values()].filter(t=>t.char.visible&&Math.abs(t.char.position.x-oe.ox)<14);e.length&&(q.change("grades",2,!0),q.notify(`📚 Studied with ${e.map(t=>t.name).join(", ")}: bonus Grades +2`,"good"),q.emit("changed"))});let er=null;function Gv(s){er&&ae.remove(er),er=pr(s,{size:28,bg:"rgba(255,207,61,0.9)",fg:"#1a1300"}),er.position.y=2.45,ae.add(er)}const yi=new xe(new Pa(.35,.55,24),new ln({color:"#ffcf3d",transparent:!0,opacity:0,depthWrite:!1}));yi.rotation.x=-Math.PI/2;yi.position.y=.1;Xt.add(yi);const on=new xe(new Ql(.55),new Ze({color:"#ffcf3d",emissive:"#ffb000",emissiveIntensity:.6}));on.visible=!1;Xt.add(on);let gt=null;const Mt=new Av(q,{previewLook:s=>ae.setLook(Tn(s)),goTo:(s,e)=>{s&&Ia(s,e)},onActivity:s=>s==="Lecture"&&(oe==null?void 0:oe.id)==="lecture"?Zu():!1,cardInfo:()=>({name:ht.name,look:ht.look,lost:!!q.s.flags.lostCard}),beep:s=>s?Dt.moneyIn():Dt.bad(),tryOn:s=>{if(!s)return ae.setLook(Tn(ht.look));const e={...q.s};["track","hoodie","tee"].includes(s.cat||"track")?e.outfit=s.id:s.cat==="cap"?e.cap=s.id:e.shoes=s.id,ae.setLook(Tn(ht.look,e))},isMuted:Nv,toggleMute:Gu,musicOn:()=>Vu(),toggleMusic:()=>{Bs(),Bv()},gfx:()=>zs,setGfx:s=>{try{localStorage.setItem("freshers_gfx",s)}catch{}location.reload()},startTutorial:()=>ld(),cloud:Zn,localSummary:()=>Al.localSummary(),applyCloud:async s=>{const e=Al.applyLocal(s);return e&&(q.state=null),e},onSheet:s=>{$i=s,s&&(Lt=[],cn=null,wn=null)},openPhone:s=>Qt.open(s||"home"),getLook:()=>ht.look,onCampus:()=>Qt==null?void 0:Qt.onCampus()}),Qt=new Uv(q,Mt,{goTo:s=>{s&&Ia(s)},net:()=>gt,sendCampus:s=>gt==null?void 0:gt.sendChat(s),nearestPlaceId:()=>{let s=null,e=12;for(const t of dt){const n=Math.hypot(ae.position.x-t.door[0],ae.position.z-t.door[1]);n<e&&(e=n,s=t.id)}return s||"default"},onPost:s=>gt==null?void 0:gt.sendPost({name:s.who,text:s.text,likes:s.likes}),ring:()=>{Dt.notify(),setTimeout(()=>Dt.notify(),350),setTimeout(()=>Dt.notify(),700)}});q.on("incoming",s=>setTimeout(()=>Qt.incoming(s),80));q.on("restyle",s=>{ht.look={...ht.look,hair:s.hair,hairStyle:s.hairStyle},Xu(ht),ae.setLook(Tn(ht.look)),gt==null||gt.sendLook(Tn(ht.look))});let $i=!1;q.on("notify",(s,e)=>{e==="bad"?Dt.bad():e==="mission"?Dt.mission():Dt.notify()});q.on("money",s=>s>0?Dt.moneyIn():Dt.moneyOut());q.on("activity",()=>Dt.action());q.on("look",()=>{ae.setLook(Tn(ht.look)),gt==null||gt.sendLook(Tn(ht.look))});q.on("mission",()=>Na());function Cl(s){s?(q.wipe(),Fh(ht.course),q.newGame(ht)):q.load()||q.newGame(ht),Fh(q.s.course),Zn.log(s?"new_game":"continue",{course:q.s.course,day:q.s.day}),ae.setLook(Tn(ht.look)),Gv(ht.name),s&&setTimeout(()=>ld(),1500),q.s.pos&&ae.position.set(q.s.pos[0],0,q.s.pos[1]),Mt.showHud(),Da(),Na(),q.paused=!1,q.notify(`Welcome to uni, ${ht.name}. Tap the gold button to see where to go.`,"mission"),gt=new Dv(Xt,Mt),gt.handlers={onDM:e=>Qt.receiveDM(e),onPost:e=>q.addPost(e.name||"Fresher",String(e.text||"").slice(0,80),Number(e.likes)||0),onPlayers:()=>Qt.onPlayers(),onGift:e=>{q.apply("Gift",Math.min(1e3,Number(e.amount)||0),`Gift from ${e.name}`)&&(q.notify(`🎁 ${e.name} sent you £10!`,"money"),Qt.receiveDM({id:e.id,name:e.name,text:"🎁 Sent you £10"}))}},gt.connect({name:ht.name,look:Tn(ht.look)}),Qt.badge()}function qu(){const s=zu.hasSave()&&!!ht;Mt.showTitle({hasSave:s,profile:ht,onContinue:()=>Cl(!1),onNew:()=>Rl(()=>Cl(!0)),onEdit:()=>Rl(()=>qu())})}function Rl(s){Mt.showCreator(ht||{name:"",look:Yu},e=>{ht=e,Xu(e),q.state&&(q.s.name=e.name,q.s.look=e.look),ae.setLook(Tn(e.look)),s()})}let oe=null;const Po={};let qn=null,ci=null,Ln=!1;const _a=()=>oe||In;function Ku(s,e){var n;const t=Po[n=s.id]||(Po[n]=new yv(Xt,s.id,s));oe&&oe!==t&&oe.show(!1),oe=t,t.show(!0),t.setDecor&&t.setDecor(q.s.decor),Lt=[],cn=null,wn=null,qn=null,ci=null,ae.position.set(t.entrance[0],0,t.entrance[1]),ae.rotation.y=Math.PI,tt.target.copy(ae.position),document.body.classList.add("indoors"),Da(),Dt.action(),q.notify(`You walked into the ${s.name}.`),Na(),e&&Ju(e)}function ic(){if(!oe)return;const s=oe.place;oe.gate&&oe.sideOf(ae.position.z)==="in"&&q.forgotTapOut(),oe.show(!1),oe=null,Ln=!1,ae.sitting=!1,Lt=[],qn=null,ci=null,ae.position.set(s.door[0],0,s.door[1]+(s.door[1]>s.z?1.4:-1.4)),ae.rotation.y=s.door[1]>s.z?0:Math.PI,tt.target.copy(ae.position),document.body.classList.remove("indoors"),Da(),Na()}const qh={TapIn:"card",Register:"register",Borrow:"kiosk",BuyOutfit:"shop"};function gr(s){return(oe==null?void 0:oe.hotspots.find(e=>e.kind===s))||null}function ju(s){if(!oe||!s)return null;if(qh[s])return gr(qh[s]);const e=s.startsWith("Lecture")?"Lecture":s;return oe.hotspots.find(t=>(t.actions||[]).some(n=>{var i,r;return n===e||((r=(i=pi[n])==null?void 0:i.tags)==null?void 0:r.includes(e))}))||null}function Ju(s){const e=ju(s);e&&Xi(e)}let _s=!1;function Xi(s){const e=oe.gate;if(e&&!e.open&&s.kind!=="card"&&s.kind!=="cardout"){const i=oe.sideOf(ae.position.z),r=oe.sideOf(s.z);i!==r&&(ci=s,s=gr(i==="out"?"card":"cardout"))}qn=s,cn=null,wn=null;const[t,n]=oe.toWorld(s);yr(t,n)}function sc(s){const e=oe.place;if(s.kind==="exit")return ic();const t=()=>{if(ci){const n=ci;ci=null,setTimeout(()=>Xi(n),150)}};if(s.kind==="card"||s.kind==="cardout"){const n=s.kind==="cardout";return oe.gate.open?t():Mt.showCard({title:`${e.name}: tap ${n?"out":"in"}`,onTap:()=>({ok:!0,text:n?"TAPPED OUT ✓ See you soon":"ACCESS GRANTED ✓ Tapped in"})},i=>{if(!i){ci=null;return}n?q.tapOut(e.name):q.tapIn(e.name),oe.openGates(!0,ae.position.z),t()})}if(s.kind==="register")return Mt.showCard({title:"Lecture attendance register",onTap:()=>q.registerAttendance()},n=>{n&&_s&&q.currentLecture()?setTimeout(()=>Xi(gr("seat")),150):_s=!1});if(s.kind==="kiosk")return Mt.showCard({title:"Library self-service",onTap:()=>({ok:!0,text:"CARD READ ✓"})},n=>{n&&setTimeout(()=>Mt.showLibrary(),150)});if(s.kind==="shop")return Mt.showShop(s.cat);if(s.kind==="board")return Qt.open("timetable");if(s.kind==="wardrobe")return Mt.showWardrobe();if(s.kind==="seat"){if(q.currentLecture()&&!q.isRegistered()&&!q.blocked("Lecture"))return _s=!0,q.notify("Register your attendance first: tap your card on the green reader."),Xi(gr("register"));if(_s&&q.currentLecture()&&(_s=!1,Zu()))return}if(s.kind==="seat")return Mt.openPlace({...e,name:"Lecture Theatre 1",blurb:`Your lectures. ${q.nextLectureText()}`,actions:["Lecture"]});Mt.openPlace({...e,name:`${e.name}: ${s.label}`,blurb:s.blurb||e.blurb,actions:s.actions})}function Vv(){if(!oe)return null;for(const s of oe.hotspots){const[e,t]=oe.toWorld(s);if(Math.hypot(ae.position.x-e,ae.position.z-t)<1.5)return s}return null}function Zu(){if(q.blocked("Lecture"))return!1;if(!q.isRegistered())return Mt.close(),_s=!0,q.notify("Register your attendance first: tap your card on the green reader."),Xi(gr("register")),!0;const s=q.currentLecture(),e=Ts[s.module]||Ts["Intro to Uni Life"],t=e[Math.floor(Math.random()*e.length)],n=q.s.hour>s.start+.25;Mt.close();const[i,r]=oe.seats[0];return Lt=[],ae.position.set(oe.ox+i,0,r),ae.rotation.y=Math.PI,ae.sitting=!0,Ln=!0,oe.slides.draw(s.module,[t.slides[0]]),n&&q.notify("You walked in late. The lecturer gives you a look.","bad"),Mt.showLecture({module:s.module,slides:t.slides,q:t.q,a:t.a,late:n,onSlide:a=>oe.slides.draw(s.module,[a])},a=>{q.doActivity("Lecture"),a&&(q.change("grades",2,!0),q.notify("You got the question right. Bonus Grades +2","good"),q.emit("changed")),oe.slides.draw("Lecture Theatre 1",["That's all for today","Remember your coursework deadlines"]),ae.sitting=!1,Ln=!1,ae.position.set(oe.ox,0,-.2)}),!0}let Lt=[],cn=null,wn=null;const jt=new Set;let Lo=0;function yr(s,e){Lt=nc(_a(),[ae.position.x,ae.position.z],[s,e])||[],yi.position.set(s,.1,e),yi.material.opacity=1}let Pl=null;function Ia(s,e=null){if(oe){if(oe.id===s.id){e?Ju(e):q.notify(`You're already in the ${s.name}.`);return}ic()}cn=s,wn=null,Pl=e,yr(s.door[0],s.door[1]+(s.door[1]>s.z?.6:-.6))}function Ua(s,e=null){Ou.includes(s.id)?Ku(s,e):Mt.openPlace(s)}function Wv(){for(const s of dt)if(Math.hypot(ae.position.x-s.door[0],ae.position.z-s.door[1])<2.6)return s;return null}function $v(s){if(!q.state)return;let e=0;const t=(jt.has("KeyD")||jt.has("ArrowRight")?1:0)-(jt.has("KeyA")||jt.has("ArrowLeft")?1:0),n=(jt.has("KeyS")||jt.has("ArrowDown")?1:0)-(jt.has("KeyW")||jt.has("ArrowUp")?1:0),i=jt.has("ShiftLeft")||jt.has("ShiftRight"),r=$i||q.paused||q.s.gameOver||Ln;Tt.active&&(Kh=Tt.x,jh=Tt.y);const a=Tt.active?Kh:t,o=Tt.active?jh:n;if(!r&&(a||o)){Lt=[],cn=null,wn=null;const c=new C(-Math.sin(tt.yaw),0,-Math.cos(tt.yaw)),l=new C(-c.z,0,c.x),h=Math.min(1,Math.hypot(a,o)),u=l.multiplyScalar(a).add(c.multiplyScalar(-o)).normalize();e=(i||Tt.active&&h>.92?Yh:Xh*(Tt.active?Math.max(.45,h):1))*(oe?1:q.rideSpeed),Yv(u.x*e*s,u.z*e*s),ae.rotation.y=mr(ae.rotation.y,Math.atan2(u.x,u.z),Math.min(1,s*12))}else if(!r&&Lt.length){const[c,l]=Lt[0],h=c-ae.position.x,u=l-ae.position.z,d=Math.hypot(h,u);if(e=(d+Xv()>18||i?Yh:Xh)*(oe?1:q.rideSpeed),d<.15)Lt.shift();else{const g=Math.min(d,e*s);ae.position.x+=h/d*g,ae.position.z+=u/d*g,ae.rotation.y=mr(ae.rotation.y,Math.atan2(h,u),Math.min(1,s*12))}Lt.length||qv()}if(!r&&wn){const c=wn.char.position;if(Math.hypot(c.x-ae.position.x,c.z-ae.position.z)<2){const h=wn;wn=null,Lt=[],Wi.chat(h,q,ht.name)}else(!Lt.length||Math.random()<s*2)&&(Lt=nc(_a(),[ae.position.x,ae.position.z],[c.x,c.z])||[])}if(ae.animate(s,e),e>0&&(Lo-=s,Lo<=0&&(Lo=e>7?.27:.38,Dt.step())),oe){const c=Vv();Ns=c,ks=null,Mt.setPrompt(!$i&&!Ln&&c&&!qn?`${c.icon||""} Tap: ${c.label}`:null);const l=oe.place.door;q.state&&(q.s.pos=[l[0],l[1]+(l[1]>oe.place.z?1.4:-1.4)])}else{const c=Wv();Ns=null,Mt.setPrompt(!$i&&c&&!cn?Ou.includes(c.id)?`🚪 Go inside: ${c.name}`:`Tap to go into ${c.name}`:null),ks=c,q.state&&(q.s.pos=[+ae.position.x.toFixed(1),+ae.position.z.toFixed(1)])}}let ks=null,Ns=null,Kh=0,jh=0;document.getElementById("prompt").addEventListener("click",()=>{Ns?sc(Ns):ks&&Ua(ks)});function Xv(){let s=0;for(let e=1;e<Lt.length;e++)s+=Math.hypot(Lt[e][0]-Lt[e-1][0],Lt[e][1]-Lt[e-1][1]);return s}function Yv(s,e){const t=ae.position;_a().collides(t.x+s,t.z,.45)||(t.x+=s),_a().collides(t.x,t.z+e,.45)||(t.z+=e)}function qv(){if(qn){const s=qn;qn=null,sc(s);return}if(cn){const s=cn,e=Pl;cn=null,Pl=null,Ua(s,e)}}const tt={yaw:.35,pitch:.82,dist:19,target:new C,manualAt:-1e9,side:"south"};function Qu(s){const e=Ln&&oe?new C(oe.ox,0,-8.5):oe?ae.position.clone().add(new C(0,0,-3.5)):ae.position;tt.target.lerp(e,Math.min(1,s*(Ln?2.5:6)));const t=ae.position.z;if(t>8?tt.side="north":t<3&&(tt.side="south"),!(jt.size>0||Tt.active)&&performance.now()-tt.manualAt>6e3){const c=oe?0:tt.side==="north"?Math.PI+.35:.35;tt.yaw=mr(tt.yaw,c,Math.min(1,s*1.8))}const i=Ln?19:oe?Math.min(tt.dist,15):tt.dist,r=Ln?.62:oe?Math.max(tt.pitch,.9):tt.pitch,a=Math.cos(r),o=Math.sin(r);Dn.position.set(tt.target.x+Math.sin(tt.yaw)*i*a,tt.target.y+i*o,tt.target.z+Math.cos(tt.yaw)*i*a),Dn.lookAt(tt.target.x,tt.target.y+1,tt.target.z)}const Do=new Nu;let Kv=0;function jv(){if(++Kv%3||oe)return;const e=ae.position.clone().add(new C(0,1.4,0)).clone().sub(Dn.position);Do.set(Dn.position,e.clone().normalize()),Do.far=e.length();const t=new Set(Do.intersectObjects(In.foliage,!1).map(n=>n.object));for(const n of In.foliage){const i=t.has(n)?.25:1;n.material.opacity!==i&&(n.material.opacity+=(i-n.material.opacity)*.5,Math.abs(n.material.opacity-i)<.05&&(n.material.opacity=i),n.material.depthWrite=n.material.opacity>.9)}}const xs=new Nu,Kn=new Map;let Bi=null;function Jv(s,e){const t=Jn.getBoundingClientRect();xs.setFromCamera(new le((s-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Dn)}function Zv(s,e){if(!q.state||$i||q.paused||(Bs(),Jv(s,e),Ln))return;if(oe){const r=xs.intersectObjects(oe.placeMeshes,!1);if(r.length){Dt.tap(),Xi(r[0].object.userData.hotspot);return}const a=xs.intersectObject(oe.ground,!1)[0];a&&(qn=null,ci=null,yr(a.point.x,a.point.z),Dt.tap());return}const t=xs.intersectObjects(Wi.hitMeshes.filter(r=>r.parent.visible),!1);if(t.length){wn=t[0].object.userData.student,cn=null,Dt.tap();return}const n=xs.intersectObjects(In.placeMeshes,!1);if(n.length){const r=n[0].object.userData.place;Dt.tap(),Math.hypot(ae.position.x-r.door[0],ae.position.z-r.door[1])<3?Ua(r):Ia(r);return}const i=xs.intersectObject(In.ground,!1)[0];i&&(cn=null,wn=null,yr(i.point.x,i.point.z),Dt.tap())}addEventListener("pointerdown",()=>{Bs(),Vu()&&Wu()});Jn.addEventListener("pointerdown",s=>{if(Bs(),Jn.setPointerCapture(s.pointerId),Kn.set(s.pointerId,{x:s.clientX,y:s.clientY,sx:s.clientX,sy:s.clientY,button:s.button}),Kn.size===2){const[e,t]=[...Kn.values()];Bi={pinch:Math.hypot(e.x-t.x,e.y-t.y),dist:tt.dist}}});Jn.addEventListener("pointermove",s=>{const e=Kn.get(s.pointerId);if(!e)return;const t=s.clientX-e.x,n=s.clientY-e.y;if(e.x=s.clientX,e.y=s.clientY,Kn.size===2&&(Bi!=null&&Bi.pinch)){const[i,r]=[...Kn.values()];tt.dist=fr.clamp(Bi.dist*Bi.pinch/Math.max(20,Math.hypot(i.x-r.x,i.y-r.y)),10,48);return}(Math.hypot(e.x-e.sx,e.y-e.sy)>(s.pointerType==="touch"?14:8)||e.button===2)&&(e.dragged=!0,tt.manualAt=performance.now(),tt.yaw-=t*.006,tt.pitch=fr.clamp(tt.pitch+n*.004,.45,1.35))});const ed=s=>{const e=Kn.get(s.pointerId);Kn.delete(s.pointerId),Kn.size<2&&(Bi=null),e&&!e.dragged&&e.button!==2&&s.type==="pointerup"&&Zv(s.clientX,s.clientY)};Jn.addEventListener("pointerup",ed);Jn.addEventListener("pointercancel",ed);Jn.addEventListener("contextmenu",s=>s.preventDefault());Jn.addEventListener("wheel",s=>{s.preventDefault(),tt.dist=fr.clamp(tt.dist*(s.deltaY>0?1.1:.9),10,48)},{passive:!1});addEventListener("keydown",s=>{s.target.tagName!=="INPUT"&&(jt.add(s.code),Bs(),q.state&&(s.code==="KeyE"&&!$i&&(Ns?sc(Ns):ks&&Ua(ks)),s.code==="Escape"&&q.state&&!q.s.gameOver&&Mt.close(),s.code==="KeyF"&&ka(!0),s.code==="KeyM"&&Gu(),s.code==="KeyP"&&!q.s.gameOver&&(Qt.isOpen()?Qt.close():Qt.open("home"))))});addEventListener("keyup",s=>{jt.delete(s.code),s.code==="KeyF"&&ka(!1)});addEventListener("blur",()=>{jt.clear(),ka(!1)});const td=document.getElementById("ff");function ka(s){q.fastForward=s,td.classList.toggle("on",s),Mt.updateClock()}td.addEventListener("click",()=>ka(!q.fastForward));const Tt={active:!1,x:0,y:0,id:null},ji=document.getElementById("joy"),nd=document.getElementById("joyKnob");Sr&&(document.body.classList.add("touch"),ji.classList.remove("hidden"));const id=s=>{const e=ji.getBoundingClientRect(),t=e.width/2;let n=s.clientX-(e.left+t),i=s.clientY-(e.top+t);const r=Math.hypot(n,i);r>t&&(n*=t/r,i*=t/r),Tt.x=n/t,Tt.y=i/t,Math.hypot(Tt.x,Tt.y)<.15&&(Tt.x=0,Tt.y=0),nd.style.transform=`translate(${n}px, ${i}px)`};ji.addEventListener("pointerdown",s=>{s.preventDefault(),Bs(),Tt.active=!0,Tt.id=s.pointerId;try{ji.setPointerCapture(s.pointerId)}catch{}Lt=[],cn=null,qn=null,id(s)});ji.addEventListener("pointermove",s=>{Tt.active&&s.pointerId===Tt.id&&id(s)});const sd=s=>{s.pointerId===Tt.id&&(Tt.active=!1,Tt.x=Tt.y=0,nd.style.transform="")};ji.addEventListener("pointerup",sd);ji.addEventListener("pointercancel",sd);function Na(){const s=q.state?Mt.missionPlace():null;if(oe){const e=q.missionStep,t=s&&s.id===oe.id&&e?ju(e.id):null;on.visible=!!t,t&&(on.userData.pos=oe.toWorld(t));return}on.visible=!!s,s&&(on.userData.at=s,on.userData.pos=s.door)}const xa=document.querySelector("#minimap canvas"),We=xa.getContext("2d");function Qv(){const s=xa.width,e=s/120,t=o=>(o+60)*e,n=o=>(o+60)*e;We.fillStyle="#4f8a40",We.fillRect(0,0,s,s),We.fillStyle="#cfc8b8",We.fillRect(t(-3),0,6*e,s),We.fillRect(0,n(-3),s,6*e),We.fillRect(t(-47),n(-39),92*e,4*e),We.fillRect(t(8),n(10),44*e,4*e),We.fillStyle="#3f9a4a",We.fillRect(t(41),n(-53.5),16*e,11*e),We.fillStyle="#c8102e",We.fillRect(t(47),n(-13),10*e,3*e);for(const o of dt)We.fillStyle=o.colour,We.fillRect(t(o.x-o.w/2),n(o.z-o.d/2),o.w*e,o.d*e);We.fillStyle="#ffffff";for(const o of Wi.list)We.beginPath(),We.arc(t(o.char.position.x),n(o.char.position.z),3,0,7),We.fill();if(gt){We.fillStyle="#39d98a";for(const o of gt.others.values())We.beginPath(),We.arc(t(o.char.position.x),n(o.char.position.z),4,0,7),We.fill()}if(on.visible){const o=on.userData.at;We.fillStyle="#ffcf3d",We.fillRect(t(o.door[0])-6,n(o.door[1])-6,12,12)}const i=t(ae.position.x),r=n(ae.position.z),a=ae.rotation.y;We.save(),We.translate(i,r),We.rotate(-a+Math.PI),We.fillStyle="#ffcf3d",We.strokeStyle="#000",We.lineWidth=2,We.beginPath(),We.moveTo(0,-10),We.lineTo(7,8),We.lineTo(-7,8),We.closePath(),We.fill(),We.stroke(),We.restore()}xa.addEventListener("click",s=>{const e=xa.getBoundingClientRect(),t=(s.clientX-e.left)/e.width*120-60,n=(s.clientY-e.top)/e.height*120-60;yr(t,n)});function rd(){const s=innerWidth,e=innerHeight;Qn.setSize(s,e,!1),Dn.aspect=s/e,Dn.fov=s<e?60:45,Dn.updateProjectionMatrix()}addEventListener("resize",rd);rd();const e_=new Qy;function ad(){const s=Math.min(.05,e_.getDelta()),e=performance.now();if(q.state&&!$i&&q.tick(s),$v(s),Wi.update(s,oe?new C(9999,0,9999):ae.position,e),gt==null||gt.update(s,ae),Qu(s),jv(),yi.material.opacity>0&&(yi.material.opacity=Math.max(0,yi.material.opacity-s*1.2)),on.visible){const t=on.userData.pos;on.position.set(t[0],(oe?2.9:3.2)+Math.sin(e/300)*.25,t[1]),on.rotation.y+=s*2}if(oe?(In.setTime(13,ae.position),Xt.background.set("#121a33"),Xt.fog.color.set("#121a33"),oe.update(s,e,ae.position)):(In.setTime(q.state?q.s.hour:15,ae.position),q.state&&q.raining&&(Xt.background.lerp(t_,.55),Xt.fog.color.copy(Xt.background),In.sun.intensity*=.45)),n_(s),q.state){const t=q.s.hour,n=Wi.list.length,i=t<1?Math.ceil(n*.6):t<6.5?2:t<8?Math.ceil(n*.5):t>=23?Math.ceil(n*.7):n;Wi.list.forEach((r,a)=>{r.char.visible=!oe&&a<i})}Qn.render(Xt,Dn),q.state&&!oe&&Qv(),requestAnimationFrame(ad)}const t_=new Oe("#7d8794"),rc=zs==="low"?700:1600,Sa=new Bt,od=new Float32Array(rc*6);for(let s=0;s<rc;s++){const e=(Math.random()-.5)*50,t=Math.random()*25,n=(Math.random()-.5)*50;od.set([e,t,n,e+.05,t-.6,n],s*6)}Sa.setAttribute("position",new yn(od,3));const Cs=new Iy(Sa,new Pu({color:"#bcd3ee",transparent:!0,opacity:.55}));Cs.frustumCulled=!1;Cs.visible=!1;Xt.add(Cs);function n_(s){if(Cs.visible=!!(q.state&&q.raining&&!oe),!Cs.visible)return;Cs.position.set(ae.position.x,0,ae.position.z);const e=Sa.attributes.position.array;for(let t=0;t<rc;t++){const n=t*6;let i=e[n+1]-s*22;i<0&&(i+=25),e[n+1]=i,e[n+4]=i-.6}Sa.attributes.position.needsUpdate=!0}const Ll=[{text:"Tap the ground to walk (or drag the joystick on a phone). Drag to turn the camera.",done:()=>mn.start&&ae.position.distanceTo(mn.start)>4},{text:'Tap the gold "Take me there" button on your mission. It walks you where you need to go.',done:()=>!!oe||cn},{text:"At the gates, tap your student card on the reader to get in.",done:()=>(q.s.uni.log||[]).length>0},{text:"Open your 📱 Phone: messages, timetable, Uni app, map and more.",done:()=>!!document.querySelector(".sheet.phone")},{text:"Watch your meters: Energy, Food and Hygiene. Eat, sleep and shower. Now go and live uni life!",done:null}],mn={i:-1,start:null},sr=document.getElementById("tut");function ld(){mn.i=0,mn.start=ae.position.clone(),sr.classList.remove("hidden"),ba()}function ba(){var e,t;const s=Ll[mn.i];if(!s){sr.classList.add("hidden"),mn.i=-1;return}sr.innerHTML=`<div class="k">Tutorial ${mn.i+1}/${Ll.length}</div><div>${s.text}</div><div class="b">${s.done?'<button id="tutSkip">Skip tutorial</button>':'<button id="tutOk" class="go">Got it</button>'}</div>`,(e=sr.querySelector("#tutSkip"))==null||e.addEventListener("click",()=>{mn.i=99,ba()}),(t=sr.querySelector("#tutOk"))==null||t.addEventListener("click",()=>{mn.i++,ba()})}setInterval(()=>{if(mn.i<0||!q.state)return;const s=Ll[mn.i];s!=null&&s.done&&s.done()&&(mn.i++,Dt.mission(),ba())},400);In.setTime(15,ae.position);Qu(1);Qn.render(Xt,Dn);document.getElementById("loading").remove();requestAnimationFrame(ad);setInterval(()=>q.state&&!q.s.gameOver&&q.save(!0),3e4);setInterval(()=>{q.state&&gt&&gt.updateStats(q.myStats())},15e3);document.addEventListener("visibilitychange",()=>{document.hidden&&q.state&&q.save(!0)});ht?qu():Rl(()=>Cl(!0));window.__tapHot=s=>Xi(s);window.__freshers={cam:tt,game:q,player:ae,ui:Mt,phone:Qt,walkToPlace:Ia,PLACES:dt,students:Wi,enterInterior:Ku,exitInterior:ic,get inside(){return oe},get net(){return gt}};
