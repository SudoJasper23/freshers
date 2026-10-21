(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Eo="169",Ih=0,rl=1,Uh=2,Ac=1,Cc=2,An=3,Qn=0,He=1,mn=2,Jn=0,Yi=1,al=2,ol=3,ll=4,Nh=5,pi=100,Fh=101,Oh=102,kh=103,Bh=104,zh=200,Hh=201,Gh=202,Vh=203,Da=204,Ia=205,Wh=206,$h=207,Xh=208,Yh=209,qh=210,Kh=211,Jh=212,jh=213,Zh=214,Ua=0,Na=1,Fa=2,Zi=3,Oa=4,ka=5,Ba=6,za=7,wo=0,Qh=1,tu=2,jn=0,eu=1,nu=2,iu=3,Rc=4,su=5,ru=6,au=7,Pc=300,Qi=301,ts=302,Ha=303,Ga=304,Fr=306,Va=1e3,_i=1001,Wa=1002,nn=1003,ou=1004,zs=1005,cn=1006,Xr=1007,vi=1008,On=1009,Lc=1010,Dc=1011,As=1012,To=1013,Si=1014,Pn=1015,Us=1016,Ao=1017,Co=1018,es=1020,Ic=35902,Uc=1021,Nc=1022,un=1023,Fc=1024,Oc=1025,qi=1026,ns=1027,kc=1028,Ro=1029,Bc=1030,Po=1031,Lo=1033,gr=33776,_r=33777,vr=33778,yr=33779,$a=35840,Xa=35841,Ya=35842,qa=35843,Ka=36196,Ja=37492,ja=37496,Za=37808,Qa=37809,to=37810,eo=37811,no=37812,io=37813,so=37814,ro=37815,ao=37816,oo=37817,lo=37818,co=37819,ho=37820,uo=37821,xr=36492,fo=36494,po=36495,zc=36283,mo=36284,go=36285,_o=36286,lu=3200,cu=3201,Hc=0,hu=1,qn="",ze="srgb",ei="srgb-linear",Do="display-p3",Or="display-p3-linear",Cr="linear",le="srgb",Rr="rec709",Pr="p3",wi=7680,cl=519,uu=512,du=513,fu=514,Gc=515,pu=516,mu=517,gu=518,_u=519,vo=35044,hl="300 es",Ln=2e3,Lr=2001;class rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ul=1234567;const Ss=Math.PI/180,Cs=180/Math.PI;function In(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[s&255]+Re[s>>8&255]+Re[s>>16&255]+Re[s>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Te(s,t,e){return Math.max(t,Math.min(e,s))}function Io(s,t){return(s%t+t)%t}function vu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function yu(s,t,e){return s!==t?(e-s)/(t-s):0}function bs(s,t,e){return(1-e)*s+e*t}function xu(s,t,e,n){return bs(s,t,1-Math.exp(-e*n))}function Mu(s,t=1){return t-Math.abs(Io(s,t*2)-t)}function Su(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function bu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Eu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function wu(s,t){return s+Math.random()*(t-s)}function Tu(s){return s*(.5-Math.random())}function Au(s){s!==void 0&&(ul=s);let t=ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cu(s){return s*Ss}function Ru(s){return s*Cs}function Pu(s){return(s&s-1)===0&&s!==0}function Lu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Du(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Iu(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),_=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*_,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*_,o*c);break;case"ZYZ":s.set(l*_,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ne(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Rs={DEG2RAD:Ss,RAD2DEG:Cs,generateUUID:In,clamp:Te,euclideanModulo:Io,mapLinear:vu,inverseLerp:yu,lerp:bs,damp:xu,pingpong:Mu,smoothstep:Su,smootherstep:bu,randInt:Eu,randFloat:wu,randFloatSpread:Tu,seededRandom:Au,degToRad:Cu,radToDeg:Ru,isPowerOfTwo:Pu,ceilPowerOfTwo:Lu,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Iu,normalize:ne,denormalize:hn};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,r,a,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],v=i[0],m=i[3],p=i[6],S=i[1],x=i[4],E=i[7],L=i[2],T=i[5],A=i[8];return r[0]=a*v+o*S+l*L,r[3]=a*m+o*x+l*T,r[6]=a*p+o*E+l*A,r[1]=c*v+h*S+u*L,r[4]=c*m+h*x+u*T,r[7]=c*p+h*E+u*A,r[2]=d*v+f*S+_*L,r[5]=d*m+f*x+_*T,r[8]=d*p+f*E+_*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,_=e*u+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Yr.makeScale(t,e)),this}rotate(t){return this.premultiply(Yr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yr=new Ft;function Vc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Uu(){const s=Dr("canvas");return s.style.display="block",s}const dl={};function Mr(s){s in dl||(dl[s]=!0,console.warn(s))}function Nu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Fu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ou(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const fl=new Ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),pl=new Ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ls={[ei]:{transfer:Cr,primaries:Rr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[ze]:{transfer:le,primaries:Rr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Or]:{transfer:Cr,primaries:Pr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(pl),fromReference:s=>s.applyMatrix3(fl)},[Do]:{transfer:le,primaries:Pr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(pl),fromReference:s=>s.applyMatrix3(fl).convertLinearToSRGB()}},ku=new Set([ei,Or]),Qt={enabled:!0,_workingColorSpace:ei,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!ku.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=ls[t].toReference,i=ls[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return ls[s].primaries},getTransfer:function(s){return s===qn?Cr:ls[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(ls[t].luminanceCoefficients)}};function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ti;class Bu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ti===void 0&&(Ti=Dr("canvas")),Ti.width=t.width,Ti.height=t.height;const n=Ti.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ti}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Dr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zu=0;class Wc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Kr(i[a].image)):r.push(Kr(i[a]))}else r=Kr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Kr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hu=0;class Fe extends rs{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=_i,i=_i,r=cn,a=vi,o=un,l=On,c=Fe.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=In(),this.name="",this.source=new Wc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Va:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Va:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Pc;Fe.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,i=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,E=(f+1)/2,L=(p+1)/2,T=(h+d)/4,A=(u+v)/4,C=(_+m)/4;return x>E&&x>L?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=A/n):E>L?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=T/i,r=C/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=A/r,i=C/r),this.set(n,i,r,e),this}let S=Math.sqrt((m-_)*(m-_)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gu extends rs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends Gu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $c extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vu extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],_=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=_,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==_){let m=1-o;const p=l*d+c*f+h*_+u*v,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const L=Math.sqrt(x),T=Math.atan2(L,p*S);m=Math.sin(m*T)/L,o=Math.sin(o*T)/L}const E=o*S;if(l=l*m+d*E,c=c*m+f*E,h=h*m+_*E,u=u*m+v*E,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*f-c*d,t[e+1]=l*_+h*d+c*u-o*f,t[e+2]=c*_+h*f+o*d-l*u,t[e+3]=h*_-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jr.copy(this).projectOnVector(t),this.sub(Jr)}reflect(t){return this.sub(Jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jr=new P,ml=new Ns;class Fs{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),Gs.subVectors(this.max,cs),Ai.subVectors(t.a,cs),Ci.subVectors(t.b,cs),Ri.subVectors(t.c,cs),Gn.subVectors(Ci,Ai),Vn.subVectors(Ri,Ci),si.subVectors(Ai,Ri);let e=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-si.z,si.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,si.z,0,-si.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-si.y,si.x,0];return!jr(e,Ai,Ci,Ri,Gs)||(e=[1,0,0,0,1,0,0,0,1],!jr(e,Ai,Ci,Ri,Gs))?!1:(Vs.crossVectors(Gn,Vn),e=[Vs.x,Vs.y,Vs.z],jr(e,Ai,Ci,Ri,Gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new P,new P,new P,new P,new P,new P,new P,new P],an=new P,Hs=new Fs,Ai=new P,Ci=new P,Ri=new P,Gn=new P,Vn=new P,si=new P,cs=new P,Gs=new P,Vs=new P,ri=new P;function jr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ri.fromArray(s,r);const o=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Wu=new Fs,hs=new P,Zr=new P;class Uo{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Wu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);const e=hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(hs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(Zr)),this.expandByPoint(hs.copy(t.center).sub(Zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new P,Qr=new P,Ws=new P,Wn=new P,ta=new P,$s=new P,ea=new P;class Xc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Qr.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(Qr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ws),o=Wn.dot(this.direction),l=-Wn.dot(Ws),c=Wn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Qr).addScaledVector(Ws,d),f}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),i=Sn.dot(Sn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,i,r){ta.subVectors(e,t),$s.subVectors(n,t),ea.crossVectors(ta,$s);let a=this.direction.dot(ea),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,t);const l=o*this.direction.dot($s.crossVectors(Wn,$s));if(l<0)return null;const c=o*this.direction.dot(ta.cross(Wn));if(c<0||l+c>a)return null;const h=-o*Wn.dot(ea);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,_,v,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,_,v,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,_,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),a=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,_=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,_=c*h,v=c*u;e[0]=d+v*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,_=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,_=o*h,v=o*u;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=_*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+_,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($u,t,Xu)}lookAt(t,e,n){const i=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),$n.crossVectors(n,Ye),$n.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),$n.crossVectors(n,Ye)),$n.normalize(),Xs.crossVectors(Ye,$n),i[0]=$n.x,i[4]=Xs.x,i[8]=Ye.x,i[1]=$n.y,i[5]=Xs.y,i[9]=Ye.y,i[2]=$n.z,i[6]=Xs.z,i[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],v=n[6],m=n[10],p=n[14],S=n[3],x=n[7],E=n[11],L=n[15],T=i[0],A=i[4],C=i[8],W=i[12],g=i[1],M=i[5],N=i[9],F=i[13],z=i[2],K=i[6],H=i[10],j=i[14],V=i[3],lt=i[7],ct=i[11],_t=i[15];return r[0]=a*T+o*g+l*z+c*V,r[4]=a*A+o*M+l*K+c*lt,r[8]=a*C+o*N+l*H+c*ct,r[12]=a*W+o*F+l*j+c*_t,r[1]=h*T+u*g+d*z+f*V,r[5]=h*A+u*M+d*K+f*lt,r[9]=h*C+u*N+d*H+f*ct,r[13]=h*W+u*F+d*j+f*_t,r[2]=_*T+v*g+m*z+p*V,r[6]=_*A+v*M+m*K+p*lt,r[10]=_*C+v*N+m*H+p*ct,r[14]=_*W+v*F+m*j+p*_t,r[3]=S*T+x*g+E*z+L*V,r[7]=S*A+x*M+E*K+L*lt,r[11]=S*C+x*N+E*H+L*ct,r[15]=S*W+x*F+E*j+L*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],v=t[7],m=t[11],p=t[15];return _*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+v*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],v=t[13],m=t[14],p=t[15],S=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,x=_*d*c-h*m*c-_*l*f+a*m*f+h*l*p-a*d*p,E=h*v*c-_*u*c+_*o*f-a*v*f-h*o*p+a*u*p,L=_*u*l-h*v*l-_*o*d+a*v*d+h*o*m-a*u*m,T=e*S+n*x+i*E+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=S*A,t[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*p+n*l*p)*A,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*A,t[4]=x*A,t[5]=(h*m*r-_*d*r+_*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(_*l*r-a*m*r-_*i*c+e*m*c+a*i*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*A,t[8]=E*A,t[9]=(_*u*r-h*v*r-_*n*f+e*v*f+h*n*p-e*u*p)*A,t[10]=(a*v*r-_*o*r+_*n*c-e*v*c-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=L*A,t[13]=(h*v*i-_*u*i+_*n*d-e*v*d-h*n*m+e*u*m)*A,t[14]=(_*o*i-a*v*i-_*n*l+e*v*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,_=r*u,v=a*h,m=a*u,p=o*u,S=l*c,x=l*h,E=l*u,L=n.x,T=n.y,A=n.z;return i[0]=(1-(v+p))*L,i[1]=(f+E)*L,i[2]=(_-x)*L,i[3]=0,i[4]=(f-E)*T,i[5]=(1-(d+p))*T,i[6]=(m+S)*T,i[7]=0,i[8]=(_+x)*A,i[9]=(m-S)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Pi.set(i[0],i[1],i[2]).length();const a=Pi.set(i[4],i[5],i[6]).length(),o=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);const c=1/r,h=1/a,u=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Ln){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,_;if(o===Ln)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Lr)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Ln){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,f=(n+i)*h;let _,v;if(o===Ln)_=(a+r)*u,v=-2*u;else if(o===Lr)_=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pi=new P,on=new he,$u=new P(0,0,0),Xu=new P(1,1,1),$n=new P,Xs=new P,Ye=new P,gl=new he,_l=new Ns;class vn{constructor(t=0,e=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _l.setFromEuler(this),this.setFromQuaternion(_l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class No{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yu=0;const vl=new P,Li=new Ns,bn=new he,Ys=new P,us=new P,qu=new P,Ku=new Ns,yl=new P(1,0,0),xl=new P(0,1,0),Ml=new P(0,0,1),Sl={type:"added"},Ju={type:"removed"},Di={type:"childadded",child:null},na={type:"childremoved",child:null};class Ae extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new P,e=new vn,n=new Ns,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Ft}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(yl,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(Ml,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yl,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(Ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(us,Ys,this.up):bn.lookAt(Ys,us,this.up),this.quaternion.setFromRotationMatrix(bn),i&&(bn.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(bn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),na.child=t,this.dispatchEvent(na),na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,qu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ae.DEFAULT_UP=new P(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new P,En=new P,ia=new P,wn=new P,Ii=new P,Ui=new P,bl=new P,sa=new P,ra=new P,aa=new P,oa=new _e,la=new _e,ca=new _e;class tn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ln.subVectors(i,e),En.subVectors(n,e),ia.subVectors(t,e);const a=ln.dot(ln),o=ln.dot(En),l=ln.dot(ia),c=En.dot(En),h=En.dot(ia),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return oa.setScalar(0),la.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(t,e),la.fromBufferAttribute(t,n),ca.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(oa,r.x),a.addScaledVector(la,r.y),a.addScaledVector(ca,r.z),a}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),En.subVectors(t,e),ln.cross(En).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),En.subVectors(this.a,this.b),ln.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Ii.subVectors(i,n),Ui.subVectors(r,n),sa.subVectors(t,n);const l=Ii.dot(sa),c=Ui.dot(sa);if(l<=0&&c<=0)return e.copy(n);ra.subVectors(t,i);const h=Ii.dot(ra),u=Ui.dot(ra);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ii,a);aa.subVectors(t,r);const f=Ii.dot(aa),_=Ui.dot(aa);if(_>=0&&f<=_)return e.copy(r);const v=f*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ui,o);const m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return bl.subVectors(r,i),o=(u-h)/(u-h+(f-_)),e.copy(i).addScaledVector(bl,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(Ii,a).addScaledVector(Ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function ha(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=Io(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ha(a,r,t+1/3),this.g=ha(a,r,t),this.b=ha(a,r,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Yc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Qt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Te(Pe.r*255,0,255))*65536+Math.round(Te(Pe.g*255,0,255))*256+Math.round(Te(Pe.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,i=Pe.g,r=Pe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=ze){Qt.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,i=Pe.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(qs);const n=bs(Xn.h,qs.h,e),i=bs(Xn.s,qs.s,e),r=bs(Xn.l,qs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new kt;kt.NAMES=Yc;let ju=0;class as extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=In(),this.name="",this.type="Material",this.blending=Yi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ia,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Ia&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Un extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new P,Ks=new it;class dn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vo,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ks.fromBufferAttribute(this,e),Ks.applyMatrix3(t),this.setXY(e,Ks.x,Ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vo&&(t.usage=this.usage),t}}class qc extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kc extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Zu=0;const Ze=new he,ua=new Ae,Ni=new P,qe=new Fs,ds=new Fs,we=new P;class Ve extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?Kc:qc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return ua.lookAt(t),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Uo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(qe.min,ds.min),qe.expandByPoint(we),we.addVectors(qe.max,ds.max),qe.expandByPoint(we)):(qe.expandByPoint(ds.min),qe.expandByPoint(ds.max))}qe.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)we.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(we));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)we.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(t,c),we.add(Ni)),i=Math.max(i,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;const c=new P,h=new P,u=new P,d=new it,f=new it,_=new it,v=new P,m=new P;function p(C,W,g){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,W),u.fromBufferAttribute(n,g),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,W),_.fromBufferAttribute(r,g),h.sub(c),u.sub(c),f.sub(d),_.sub(d);const M=1/(f.x*_.y-_.x*f.y);isFinite(M)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(M),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(M),o[C].add(v),o[W].add(v),o[g].add(v),l[C].add(m),l[W].add(m),l[g].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,W=S.length;C<W;++C){const g=S[C],M=g.start,N=g.count;for(let F=M,z=M+N;F<z;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const x=new P,E=new P,L=new P,T=new P;function A(C){L.fromBufferAttribute(i,C),T.copy(L);const W=o[C];x.copy(W),x.sub(L.multiplyScalar(L.dot(W))).normalize(),E.crossVectors(T,W);const M=E.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,M)}for(let C=0,W=S.length;C<W;++C){const g=S[C],M=g.start,N=g.count;for(let F=M,z=M+N;F<z;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const _=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,_=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new dn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ve,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const El=new he,ai=new Xc,Js=new Uo,wl=new P,js=new P,Zs=new P,Qs=new P,da=new P,tr=new P,Tl=new P,er=new P;class Nt extends Ae{constructor(t=new Ve,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(da.fromBufferAttribute(u,t),a?tr.addScaledVector(da,h):tr.addScaledVector(da.sub(e),h))}e.add(tr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!(Js.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Js,wl)===null||ai.origin.distanceToSquared(wl)>(t.far-t.near)**2))&&(El.copy(r).invert(),ai.copy(t.ray).applyMatrix4(El),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){const m=d[_],p=a[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=S,L=x;E<L;E+=3){const T=o.getX(E),A=o.getX(E+1),C=o.getX(E+2);i=nr(this,p,t,n,c,h,u,T,A,C),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){const S=o.getX(m),x=o.getX(m+1),E=o.getX(m+2);i=nr(this,a,t,n,c,h,u,S,x,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){const m=d[_],p=a[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=S,L=x;E<L;E+=3){const T=E,A=E+1,C=E+2;i=nr(this,p,t,n,c,h,u,T,A,C),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){const S=m,x=m+1,E=m+2;i=nr(this,a,t,n,c,h,u,S,x,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Qu(s,t,e,n,i,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Qn,o),l===null)return null;er.copy(o),er.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:s}}function nr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,js),s.getVertexPosition(l,Zs),s.getVertexPosition(c,Qs);const h=Qu(s,t,e,n,js,Zs,Qs,Tl);if(h){const u=new P;tn.getBarycoord(Tl,js,Zs,Qs,u),i&&(h.uv=tn.getInterpolatedAttribute(i,o,l,c,u,new it)),r&&(h.uv1=tn.getInterpolatedAttribute(r,o,l,c,u,new it)),a&&(h.normal=tn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};tn.getNormal(js,Zs,Qs,d.normal),h.face=d,h.barycoord=u}return h}class xe extends Ve{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,r,4),_("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function _(v,m,p,S,x,E,L,T,A,C,W){const g=E/A,M=L/C,N=E/2,F=L/2,z=T/2,K=A+1,H=C+1;let j=0,V=0;const lt=new P;for(let ct=0;ct<H;ct++){const _t=ct*M-F;for(let qt=0;qt<K;qt++){const te=qt*g-N;lt[v]=te*S,lt[m]=_t*x,lt[p]=z,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[m]=0,lt[p]=T>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(qt/A),u.push(1-ct/C),j+=1}}for(let ct=0;ct<C;ct++)for(let _t=0;_t<A;_t++){const qt=d+_t+K*ct,te=d+_t+K*(ct+1),$=d+(_t+1)+K*(ct+1),Z=d+(_t+1)+K*ct;l.push(qt,te,Z),l.push(te,$,Z),V+=6}o.addGroup(f,V,W),f+=V,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function is(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ie(s){const t={};for(let e=0;e<s.length;e++){const n=is(s[e]);for(const i in n)t[i]=n[i]}return t}function td(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const ed={clone:is,merge:Ie};var nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jc extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new P,Al=new it,Cl=new it;class Qe extends jc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Al,Cl),e.subVectors(Cl,Al)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Oi=1;class sd extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Qe(Fi,Oi,t,e);i.layers=this.layers,this.add(i);const r=new Qe(Fi,Oi,t,e);r.layers=this.layers,this.add(r);const a=new Qe(Fi,Oi,t,e);a.layers=this.layers,this.add(a);const o=new Qe(Fi,Oi,t,e);o.layers=this.layers,this.add(o);const l=new Qe(Fi,Oi,t,e);l.layers=this.layers,this.add(l);const c=new Qe(Fi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Zc extends Fe{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rd extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Zc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xe(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Jn});r.uniforms.tEquirect.value=e;const a=new Nt(i,r),o=e.minFilter;return e.minFilter===vi&&(e.minFilter=cn),new sd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const fa=new P,ad=new P,od=new Ft;class di{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=fa.subVectors(n,e).cross(ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||od.getNormalMatrix(t),i=this.coplanarPoint(fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new Uo,ir=new P;class Fo{constructor(t=new di,e=new di,n=new di,i=new di,r=new di,a=new di){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],_=i[9],v=i[10],m=i[11],p=i[12],S=i[13],x=i[14],E=i[15];if(n[0].setComponents(l-r,d-c,m-f,E-p).normalize(),n[1].setComponents(l+r,d+c,m+f,E+p).normalize(),n[2].setComponents(l+a,d+h,m+_,E+S).normalize(),n[3].setComponents(l-a,d-h,m-_,E-S).normalize(),n[4].setComponents(l-o,d-u,m-v,E-x).normalize(),e===Ln)n[5].setComponents(l+o,d+u,m+v,E+x).normalize();else if(e===Lr)n[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ir.x=i.normal.x>0?t.max.x:t.min.x,ir.y=i.normal.y>0?t.max.y:t.min.y,ir.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ld(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){const _=u[d],v=u[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class yi extends Ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],_=[],v=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let x=0;x<c;x++){const E=x*u-r;_.push(E,-S,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const x=S+c*p,E=S+c*(p+1),L=S+1+c*(p+1),T=S+1+c*p;f.push(x,E,T),f.push(E,L,T)}this.setIndex(f),this.setAttribute("position",new ue(_,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.widthSegments,t.heightSegments)}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sd=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",zd=`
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
}`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jd=`#ifdef USE_GRADIENTMAP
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
}`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,of=`PhysicalMaterial material;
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
#endif`,lf=`struct PhysicalMaterial {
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
}`,cf=`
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yf=`#if defined( USE_POINTS_UV )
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
#endif`,xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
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
#endif`,If=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qf=`float getShadowMask() {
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
}`,Kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,jf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,wp=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,zp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:vd,begin_vertex:yd,beginnormal_vertex:xd,bsdfs:Md,iridescence_fragment:Sd,bumpmap_pars_fragment:bd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:wd,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Cd,color_pars_fragment:Rd,color_pars_vertex:Pd,color_vertex:Ld,common:Dd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:Fd,emissivemap_fragment:Od,emissivemap_pars_fragment:kd,colorspace_fragment:Bd,colorspace_pars_fragment:zd,envmap_fragment:Hd,envmap_common_pars_fragment:Gd,envmap_pars_fragment:Vd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:ef,envmap_vertex:$d,fog_vertex:Xd,fog_pars_vertex:Yd,fog_fragment:qd,fog_pars_fragment:Kd,gradientmap_pars_fragment:Jd,lightmap_pars_fragment:jd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Qd,lights_pars_begin:tf,lights_toon_fragment:nf,lights_toon_pars_fragment:sf,lights_phong_fragment:rf,lights_phong_pars_fragment:af,lights_physical_fragment:of,lights_physical_pars_fragment:lf,lights_fragment_begin:cf,lights_fragment_maps:hf,lights_fragment_end:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:_f,map_particle_fragment:vf,map_particle_pars_fragment:yf,metalnessmap_fragment:xf,metalnessmap_pars_fragment:Mf,morphinstance_vertex:Sf,morphcolor_vertex:bf,morphnormal_vertex:Ef,morphtarget_pars_vertex:wf,morphtarget_vertex:Tf,normal_fragment_begin:Af,normal_fragment_maps:Cf,normal_pars_fragment:Rf,normal_pars_vertex:Pf,normal_vertex:Lf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:If,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:kf,premultiplied_alpha_fragment:Bf,project_vertex:zf,dithering_fragment:Hf,dithering_pars_fragment:Gf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:Xf,shadowmap_vertex:Yf,shadowmask_pars_fragment:qf,skinbase_vertex:Kf,skinning_pars_vertex:Jf,skinning_vertex:jf,skinnormal_vertex:Zf,specularmap_fragment:Qf,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:ap,uv_vertex:op,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:_p,distanceRGBA_frag:vp,equirect_vert:yp,equirect_frag:xp,linedashed_vert:Mp,linedashed_frag:Sp,meshbasic_vert:bp,meshbasic_frag:Ep,meshlambert_vert:wp,meshlambert_frag:Tp,meshmatcap_vert:Ap,meshmatcap_frag:Cp,meshnormal_vert:Rp,meshnormal_frag:Pp,meshphong_vert:Lp,meshphong_frag:Dp,meshphysical_vert:Ip,meshphysical_frag:Up,meshtoon_vert:Np,meshtoon_frag:Fp,points_vert:Op,points_frag:kp,shadow_vert:Bp,shadow_frag:zp,sprite_vert:Hp,sprite_frag:Gp},et={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},pn={basic:{uniforms:Ie([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Ie([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Ie([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Ie([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Ie([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Ie([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Ie([et.points,et.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Ie([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Ie([et.common,et.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Ie([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Ie([et.sprite,et.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distanceRGBA:{uniforms:Ie([et.common,et.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distanceRGBA_vert,fragmentShader:Ut.distanceRGBA_frag},shadow:{uniforms:Ie([et.lights,et.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};pn.physical={uniforms:Ie([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};const sr={r:0,b:0,g:0},li=new vn,Vp=new he;function Wp(s,t,e,n,i,r,a){const o=new kt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function _(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function v(S){let x=!1;const E=_(S);E===null?p(o,l):E&&E.isColor&&(p(E,1),x=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,x){const E=_(x);E&&(E.isCubeTexture||E.mapping===Fr)?(h===void 0&&(h=new Nt(new xe(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:is(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),li.copy(x.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(li)),h.material.toneMapped=Qt.getTransfer(E.colorSpace)!==le,(u!==E||d!==E.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Nt(new yi(2,2),new ti({name:"BackgroundMaterial",uniforms:is(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(E.colorSpace)!==le,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,x){S.getRGB(sr,Jc(s)),n.buffers.color.setClear(sr.r,sr.g,sr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:v,addToRenderList:m}}function $p(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(g,M,N,F,z){let K=!1;const H=u(F,N,M);r!==H&&(r=H,c(r.object)),K=f(g,F,N,z),K&&_(g,F,N,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,E(g,M,N,F),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(g){return s.bindVertexArray(g)}function h(g){return s.deleteVertexArray(g)}function u(g,M,N){const F=N.wireframe===!0;let z=n[g.id];z===void 0&&(z={},n[g.id]=z);let K=z[M.id];K===void 0&&(K={},z[M.id]=K);let H=K[F];return H===void 0&&(H=d(l()),K[F]=H),H}function d(g){const M=[],N=[],F=[];for(let z=0;z<e;z++)M[z]=0,N[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:N,attributeDivisors:F,object:g,attributes:{},index:null}}function f(g,M,N,F){const z=r.attributes,K=M.attributes;let H=0;const j=N.getAttributes();for(const V in j)if(j[V].location>=0){const ct=z[V];let _t=K[V];if(_t===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(_t=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(_t=g.instanceColor)),ct===void 0||ct.attribute!==_t||_t&&ct.data!==_t.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function _(g,M,N,F){const z={},K=M.attributes;let H=0;const j=N.getAttributes();for(const V in j)if(j[V].location>=0){let ct=K[V];ct===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(ct=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(ct=g.instanceColor));const _t={};_t.attribute=ct,ct&&ct.data&&(_t.data=ct.data),z[V]=_t,H++}r.attributes=z,r.attributesNum=H,r.index=F}function v(){const g=r.newAttributes;for(let M=0,N=g.length;M<N;M++)g[M]=0}function m(g){p(g,0)}function p(g,M){const N=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;N[g]=1,F[g]===0&&(s.enableVertexAttribArray(g),F[g]=1),z[g]!==M&&(s.vertexAttribDivisor(g,M),z[g]=M)}function S(){const g=r.newAttributes,M=r.enabledAttributes;for(let N=0,F=M.length;N<F;N++)M[N]!==g[N]&&(s.disableVertexAttribArray(N),M[N]=0)}function x(g,M,N,F,z,K,H){H===!0?s.vertexAttribIPointer(g,M,N,z,K):s.vertexAttribPointer(g,M,N,F,z,K)}function E(g,M,N,F){v();const z=F.attributes,K=N.getAttributes(),H=M.defaultAttributeValues;for(const j in K){const V=K[j];if(V.location>=0){let lt=z[j];if(lt===void 0&&(j==="instanceMatrix"&&g.instanceMatrix&&(lt=g.instanceMatrix),j==="instanceColor"&&g.instanceColor&&(lt=g.instanceColor)),lt!==void 0){const ct=lt.normalized,_t=lt.itemSize,qt=t.get(lt);if(qt===void 0)continue;const te=qt.buffer,$=qt.type,Z=qt.bytesPerElement,mt=$===s.INT||$===s.UNSIGNED_INT||lt.gpuType===To;if(lt.isInterleavedBufferAttribute){const ht=lt.data,Dt=ht.stride,Et=lt.offset;if(ht.isInstancedInterleavedBuffer){for(let Vt=0;Vt<V.locationSize;Vt++)p(V.location+Vt,ht.meshPerAttribute);g.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<V.locationSize;Vt++)m(V.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,te);for(let Vt=0;Vt<V.locationSize;Vt++)x(V.location+Vt,_t/V.locationSize,$,ct,Dt*Z,(Et+_t/V.locationSize*Vt)*Z,mt)}else{if(lt.isInstancedBufferAttribute){for(let ht=0;ht<V.locationSize;ht++)p(V.location+ht,lt.meshPerAttribute);g.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ht=0;ht<V.locationSize;ht++)m(V.location+ht);s.bindBuffer(s.ARRAY_BUFFER,te);for(let ht=0;ht<V.locationSize;ht++)x(V.location+ht,_t/V.locationSize,$,ct,_t*Z,_t/V.locationSize*ht*Z,mt)}}else if(H!==void 0){const ct=H[j];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(V.location,ct);break;case 3:s.vertexAttrib3fv(V.location,ct);break;case 4:s.vertexAttrib4fv(V.location,ct);break;default:s.vertexAttrib1fv(V.location,ct)}}}}S()}function L(){C();for(const g in n){const M=n[g];for(const N in M){const F=M[N];for(const z in F)h(F[z].object),delete F[z];delete M[N]}delete n[g]}}function T(g){if(n[g.id]===void 0)return;const M=n[g.id];for(const N in M){const F=M[N];for(const z in F)h(F[z].object),delete F[z];delete M[N]}delete n[g.id]}function A(g){for(const M in n){const N=n[M];if(N[g.id]===void 0)continue;const F=N[g.id];for(const z in F)h(F[z].object),delete F[z];delete N[g.id]}}function C(){W(),a=!0,r!==i&&(r=i,c(r.object))}function W(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:W,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function Xp(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let _=0;_<u;_++)f+=h[_];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)a(c[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let _=0;for(let v=0;v<u;v++)_+=h[v];for(let v=0;v<d.length;v++)e.update(_,n,d[v])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Yp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==On&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:E,vertexTextures:L,maxSamples:T}}function qp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new di,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const _=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||_===null||_.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,x=S*4;let E=p.clippingState||null;l.value=E,E=h(_,d,x,f);for(let L=0;L!==x;++L)E[L]=e[L];p.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,_){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,_!==!0||m===null){const p=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,E=f;x!==v;++x,E+=4)a.copy(u[x]).applyMatrix4(S,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Kp(s){let t=new WeakMap;function e(a,o){return o===Ha?a.mapping=Qi:o===Ga&&(a.mapping=ts),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ha||o===Ga)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new rd(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class th extends jc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const $i=4,Rl=[.125,.215,.35,.446,.526,.582],mi=20,pa=new th,Pl=new kt;let ma=null,ga=0,_a=0,va=!1;const fi=(1+Math.sqrt(5))/2,ki=1/fi,Ll=[new P(-fi,ki,0),new P(fi,ki,0),new P(-ki,0,fi),new P(ki,0,fi),new P(0,fi,-ki),new P(0,fi,ki),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Dl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ma,ga,_a),this._renderer.xr.enabled=va,t.scissorTest=!1,rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Us,format:un,colorSpace:ei,depthBuffer:!1},i=Il(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Il(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(r)),this._blurMaterial=jp(r,t,e)}return i}_compileMaterial(t){const e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,pa)}_sceneToCubeUV(t,e,n,i){const o=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Pl),h.toneMapping=jn,h.autoClear=!1;const f=new Un({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),_=new Nt(new xe,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Pl),v=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const x=this._cubeSize;rr(i,S*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Qi||t.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ul());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;rr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,pa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ll[(i-r-1)%Ll.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Nt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*mi-1),v=r/_,m=isFinite(r)?1+Math.floor(h*v):mi;m>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);const p=[];let S=0;for(let A=0;A<mi;++A){const C=A/v,W=Math.exp(-C*C/2);p.push(W),A===0?S+=W:A<m&&(S+=2*W)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-n;const E=this._sizeLods[i],L=3*E*(i>x-$i?i-x+$i:0),T=4*(this._cubeSize-E);rr(e,L,T,3*E,2*E),l.setRenderTarget(e),l.render(u,pa)}}function Jp(s){const t=[],e=[],n=[];let i=s;const r=s-$i+1+Rl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-$i?l=Rl[a-s+$i-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,v=3,m=2,p=1,S=new Float32Array(v*_*f),x=new Float32Array(m*_*f),E=new Float32Array(p*_*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,C=T>2?0:-1,W=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];S.set(W,v*_*T),x.set(d,m*_*T);const g=[T,T,T,T,T,T];E.set(g,p*_*T)}const L=new Ve;L.setAttribute("position",new dn(S,v)),L.setAttribute("uv",new dn(x,m)),L.setAttribute("faceIndex",new dn(E,p)),t.push(L),i>$i&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Il(s,t,e){const n=new bi(s,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function jp(s,t,e){const n=new Float32Array(mi),i=new P(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ul(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Nl(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Oo(){return`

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
	`}function Zp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ha||l===Ga,h=l===Qi||l===ts;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Dl(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Dl(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Qp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Mr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function tm(s,t,e,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);for(const _ in d.morphAttributes){const v=d.morphAttributes[_];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const _ in d)t.update(d[_],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const _ in f){const v=f[_];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,_=u.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let x=0,E=S.length;x<E;x+=3){const L=S[x+0],T=S[x+1],A=S[x+2];d.push(L,T,T,A,A,L)}}else if(_!==void 0){const S=_.array;v=_.version;for(let x=0,E=S.length/3-1;x<E;x+=3){const L=x+0,T=x+1,A=x+2;d.push(L,T,T,A,A,L)}}else return;const m=new(Vc(d)?Kc:qc)(d,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function em(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,_){_!==0&&(s.drawElementsInstanced(n,f,r,d*a,_),e.update(f,n,_))}function h(d,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];e.update(m,n,1)}function u(d,f,_,v){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,_);let p=0;for(let S=0;S<_;S++)p+=f[S];for(let S=0;S<v.length;S++)e.update(p,n,v[S])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function nm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function im(s,t,e){const n=new WeakMap,i=new _e;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let W=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",W)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),_===!0&&(x=2),v===!0&&(x=3);let E=o.attributes.position.count*x,L=1;E>t.maxTextureSize&&(L=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const T=new Float32Array(E*L*4*u),A=new $c(T,E,L,u);A.type=Pn,A.needsUpdate=!0;const C=x*4;for(let g=0;g<u;g++){const M=m[g],N=p[g],F=S[g],z=E*L*4*g;for(let K=0;K<M.count;K++){const H=K*C;f===!0&&(i.fromBufferAttribute(M,K),T[z+H+0]=i.x,T[z+H+1]=i.y,T[z+H+2]=i.z,T[z+H+3]=0),_===!0&&(i.fromBufferAttribute(N,K),T[z+H+4]=i.x,T[z+H+5]=i.y,T[z+H+6]=i.z,T[z+H+7]=0),v===!0&&(i.fromBufferAttribute(F,K),T[z+H+8]=i.x,T[z+H+9]=i.y,T[z+H+10]=i.z,T[z+H+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new it(E,L)},n.set(o,d),o.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function sm(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class eh extends Fe{constructor(t,e,n,i,r,a,o,l,c,h=qi){if(h!==qi&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qi&&(n=Si),n===void 0&&h===ns&&(n=es),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nh=new Fe,Fl=new eh(1,1),ih=new $c,sh=new Vu,rh=new Zc,Ol=[],kl=[],Bl=new Float32Array(16),zl=new Float32Array(9),Hl=new Float32Array(4);function os(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ol[i];if(r===void 0&&(r=new Float32Array(i),Ol[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ee(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function kr(s,t){let e=kl[t];e===void 0&&(e=new Int32Array(t),kl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),Ee(e,t)}}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),Ee(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),Ee(e,t)}}function cm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;Hl.set(n),s.uniformMatrix2fv(this.addr,!1,Hl),Ee(e,n)}}function hm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;zl.set(n),s.uniformMatrix3fv(this.addr,!1,zl),Ee(e,n)}}function um(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;Bl.set(n),s.uniformMatrix4fv(this.addr,!1,Bl),Ee(e,n)}}function dm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),Ee(e,t)}}function pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),Ee(e,t)}}function mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),Ee(e,t)}}function gm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),Ee(e,t)}}function vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),Ee(e,t)}}function ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),Ee(e,t)}}function xm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Fl.compareFunction=Gc,r=Fl):r=nh,e.setTexture2D(t||r,i)}function Mm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||sh,i)}function Sm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||rh,i)}function bm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ih,i)}function Em(s){switch(s){case 5126:return rm;case 35664:return am;case 35665:return om;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return _m;case 36295:return vm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return bm}}function wm(s,t){s.uniform1fv(this.addr,t)}function Tm(s,t){const e=os(t,this.size,2);s.uniform2fv(this.addr,e)}function Am(s,t){const e=os(t,this.size,3);s.uniform3fv(this.addr,e)}function Cm(s,t){const e=os(t,this.size,4);s.uniform4fv(this.addr,e)}function Rm(s,t){const e=os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Pm(s,t){const e=os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lm(s,t){const e=os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Dm(s,t){s.uniform1iv(this.addr,t)}function Im(s,t){s.uniform2iv(this.addr,t)}function Um(s,t){s.uniform3iv(this.addr,t)}function Nm(s,t){s.uniform4iv(this.addr,t)}function Fm(s,t){s.uniform1uiv(this.addr,t)}function Om(s,t){s.uniform2uiv(this.addr,t)}function km(s,t){s.uniform3uiv(this.addr,t)}function Bm(s,t){s.uniform4uiv(this.addr,t)}function zm(s,t,e){const n=this.cache,i=t.length,r=kr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||nh,r[a])}function Hm(s,t,e){const n=this.cache,i=t.length,r=kr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||sh,r[a])}function Gm(s,t,e){const n=this.cache,i=t.length,r=kr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||rh,r[a])}function Vm(s,t,e){const n=this.cache,i=t.length,r=kr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ih,r[a])}function Wm(s){switch(s){case 5126:return wm;case 35664:return Tm;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Im;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Om;case 36295:return km;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Vm}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Em(e.type)}}class Xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wm(e.type)}}class Ym{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const ya=/(\w+)(\])?(\[|\.)?/g;function Gl(s,t){s.seq.push(t),s.map[t.id]=t}function qm(s,t,e){const n=s.name,i=n.length;for(ya.lastIndex=0;;){const r=ya.exec(n),a=ya.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Gl(e,c===void 0?new $m(o,s,t):new Xm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Ym(o),Gl(e,u)),e=u}}}class Sr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);qm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Vl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Km=37297;let Jm=0;function jm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Zm(s){const t=Qt.getPrimaries(Qt.workingColorSpace),e=Qt.getPrimaries(s);let n;switch(t===e?n="":t===Pr&&e===Rr?n="LinearDisplayP3ToLinearSRGB":t===Rr&&e===Pr&&(n="LinearSRGBToLinearDisplayP3"),s){case ei:case Or:return[n,"LinearTransferOETF"];case ze:case Do:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Wl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+jm(s.getShaderSource(t),a)}else return i}function Qm(s,t){const e=Zm(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function tg(s,t){let e;switch(t){case eu:e="Linear";break;case nu:e="Reinhard";break;case iu:e="Cineon";break;case Rc:e="ACESFilmic";break;case ru:e="AgX";break;case au:e="Neutral";break;case su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ar=new P;function eg(){Qt.getLuminanceCoefficients(ar);const s=ar.x.toFixed(4),t=ar.y.toFixed(4),e=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function ig(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function xs(s){return s!==""}function $l(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yo(s){return s.replace(rg,og)}const ag=new Map;function og(s,t){let e=Ut[t];if(e===void 0){const n=ag.get(t);if(n!==void 0)e=Ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yo(e)}const lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yl(s){return s.replace(lg,cg)}function cg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ql(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Cc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function ug(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function fg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case wo:t="ENVMAP_BLENDING_MULTIPLY";break;case Qh:t="ENVMAP_BLENDING_MIX";break;case tu:t="ENVMAP_BLENDING_ADD";break}return t}function pg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function mg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=hg(e),c=ug(e),h=dg(e),u=fg(e),d=pg(e),f=ng(e),_=ig(r),v=i.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xs).join(`
`),p.length>0&&(p+=`
`)):(m=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),p=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Ut.tonemapping_pars_fragment:"",e.toneMapping!==jn?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),a=yo(a),a=$l(a,e),a=Xl(a,e),o=yo(o),o=$l(o,e),o=Xl(o,e),a=Yl(a),o=Yl(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=S+m+a,E=S+p+o,L=Vl(i,i.VERTEX_SHADER,x),T=Vl(i,i.FRAGMENT_SHADER,E);i.attachShader(v,L),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(M){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(L).trim(),z=i.getShaderInfoLog(T).trim();let K=!0,H=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,L,T);else{const j=Wl(i,L,"vertex"),V=Wl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+N+`
`+j+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||z==="")&&(H=!1);H&&(M.diagnostics={runnable:K,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(L),i.deleteShader(T),C=new Sr(i,v),W=sg(i,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let W;this.getAttributes=function(){return W===void 0&&A(this),W};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=i.getProgramParameter(v,Km)),g},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=T,this}let gg=0;class _g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new vg(t),e.set(t,n)),n}}class vg{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}}function yg(s,t,e,n,i,r,a){const o=new No,l=new _g,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.reverseDepthBuffer,f=i.vertexTextures;let _=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,M,N,F,z){const K=F.fog,H=z.geometry,j=g.isMeshStandardMaterial?F.environment:null,V=(g.isMeshStandardMaterial?e:t).get(g.envMap||j),lt=V&&V.mapping===Fr?V.image.height:null,ct=v[g.type];g.precision!==null&&(_=i.getMaxPrecision(g.precision),_!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",_,"instead."));const _t=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,qt=_t!==void 0?_t.length:0;let te=0;H.morphAttributes.position!==void 0&&(te=1),H.morphAttributes.normal!==void 0&&(te=2),H.morphAttributes.color!==void 0&&(te=3);let $,Z,mt,ht;if(ct){const ke=pn[ct];$=ke.vertexShader,Z=ke.fragmentShader}else $=g.vertexShader,Z=g.fragmentShader,l.update(g),mt=l.getVertexShaderID(g),ht=l.getFragmentShaderID(g);const Dt=s.getRenderTarget(),Et=z.isInstancedMesh===!0,Vt=z.isBatchedMesh===!0,ie=!!g.map,Wt=!!g.matcap,R=!!V,We=!!g.aoMap,zt=!!g.lightMap,Xt=!!g.bumpMap,At=!!g.normalMap,ae=!!g.displacementMap,Pt=!!g.emissiveMap,w=!!g.metalnessMap,y=!!g.roughnessMap,O=g.anisotropy>0,Y=g.clearcoat>0,J=g.dispersion>0,X=g.iridescence>0,yt=g.sheen>0,nt=g.transmission>0,ut=O&&!!g.anisotropyMap,Yt=Y&&!!g.clearcoatMap,Q=Y&&!!g.clearcoatNormalMap,dt=Y&&!!g.clearcoatRoughnessMap,Ct=X&&!!g.iridescenceMap,Rt=X&&!!g.iridescenceThicknessMap,ft=yt&&!!g.sheenColorMap,Ht=yt&&!!g.sheenRoughnessMap,It=!!g.specularMap,re=!!g.specularColorMap,D=!!g.specularIntensityMap,at=nt&&!!g.transmissionMap,G=nt&&!!g.thicknessMap,q=!!g.gradientMap,st=!!g.alphaMap,ot=g.alphaTest>0,$t=!!g.alphaHash,Me=!!g.extensions;let Oe=jn;g.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Oe=s.toneMapping);const Kt={shaderID:ct,shaderType:g.type,shaderName:g.name,vertexShader:$,fragmentShader:Z,defines:g.defines,customVertexShaderID:mt,customFragmentShaderID:ht,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:_,batching:Vt,batchingColor:Vt&&z._colorsTexture!==null,instancing:Et,instancingColor:Et&&z.instanceColor!==null,instancingMorph:Et&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Dt===null?s.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ei,alphaToCoverage:!!g.alphaToCoverage,map:ie,matcap:Wt,envMap:R,envMapMode:R&&V.mapping,envMapCubeUVHeight:lt,aoMap:We,lightMap:zt,bumpMap:Xt,normalMap:At,displacementMap:f&&ae,emissiveMap:Pt,normalMapObjectSpace:At&&g.normalMapType===hu,normalMapTangentSpace:At&&g.normalMapType===Hc,metalnessMap:w,roughnessMap:y,anisotropy:O,anisotropyMap:ut,clearcoat:Y,clearcoatMap:Yt,clearcoatNormalMap:Q,clearcoatRoughnessMap:dt,dispersion:J,iridescence:X,iridescenceMap:Ct,iridescenceThicknessMap:Rt,sheen:yt,sheenColorMap:ft,sheenRoughnessMap:Ht,specularMap:It,specularColorMap:re,specularIntensityMap:D,transmission:nt,transmissionMap:at,thicknessMap:G,gradientMap:q,opaque:g.transparent===!1&&g.blending===Yi&&g.alphaToCoverage===!1,alphaMap:st,alphaTest:ot,alphaHash:$t,combine:g.combine,mapUv:ie&&m(g.map.channel),aoMapUv:We&&m(g.aoMap.channel),lightMapUv:zt&&m(g.lightMap.channel),bumpMapUv:Xt&&m(g.bumpMap.channel),normalMapUv:At&&m(g.normalMap.channel),displacementMapUv:ae&&m(g.displacementMap.channel),emissiveMapUv:Pt&&m(g.emissiveMap.channel),metalnessMapUv:w&&m(g.metalnessMap.channel),roughnessMapUv:y&&m(g.roughnessMap.channel),anisotropyMapUv:ut&&m(g.anisotropyMap.channel),clearcoatMapUv:Yt&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:Q&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&m(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&m(g.sheenRoughnessMap.channel),specularMapUv:It&&m(g.specularMap.channel),specularColorMapUv:re&&m(g.specularColorMap.channel),specularIntensityMapUv:D&&m(g.specularIntensityMap.channel),transmissionMapUv:at&&m(g.transmissionMap.channel),thicknessMapUv:G&&m(g.thicknessMap.channel),alphaMapUv:st&&m(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(At||O),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(ie||st),fog:!!K,useFog:g.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:qt,morphTextureStride:te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ie&&g.map.isVideoTexture===!0&&Qt.getTransfer(g.map.colorSpace)===le,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mn,flipSided:g.side===He,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Me&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&g.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function S(g){const M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(const N in g.defines)M.push(N),M.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(x(M,g),E(M,g),M.push(s.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function x(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapCubeUVHeight),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.morphAttributeCount),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function E(g,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),g.push(o.mask)}function L(g){const M=v[g.type];let N;if(M){const F=pn[M];N=ed.clone(F.uniforms)}else N=g.uniforms;return N}function T(g,M){let N;for(let F=0,z=h.length;F<z;F++){const K=h[F];if(K.cacheKey===M){N=K,++N.usedTimes;break}}return N===void 0&&(N=new mg(s,M,g,r),h.push(N)),N}function A(g){if(--g.usedTimes===0){const M=h.indexOf(g);h[M]=h[h.length-1],h.pop(),g.destroy()}}function C(g){l.remove(g)}function W(){l.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:L,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:W}}function xg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Mg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Kl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Jl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,_,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,_,v,m){const p=a(u,d,f,_,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,_,v,m){const p=a(u,d,f,_,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Mg),n.length>1&&n.sort(d||Kl),i.length>1&&i.sort(d||Kl)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Sg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Jl,s.set(n,[a])):i>=r.length?(a=new Jl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function bg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new kt};break;case"SpotLight":e={position:new P,direction:new P,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Eg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let wg=0;function Tg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ag(s){const t=new bg,e=Eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new he,a=new he;function o(c){let h=0,u=0,d=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,_=0,v=0,m=0,p=0,S=0,x=0,E=0,L=0,T=0,A=0;c.sort(Tg);for(let W=0,g=c.length;W<g;W++){const M=c[W],N=M.color,F=M.intensity,z=M.distance,K=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=N.r*F,u+=N.g*F,d+=N.b*F;else if(M.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(M.sh.coefficients[H],F);A++}else if(M.isDirectionalLight){const H=t.get(M);if(H.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const j=M.shadow,V=e.get(M);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=M.shadow.matrix,S++}n.directional[f]=H,f++}else if(M.isSpotLight){const H=t.get(M);H.position.setFromMatrixPosition(M.matrixWorld),H.color.copy(N).multiplyScalar(F),H.distance=z,H.coneCos=Math.cos(M.angle),H.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),H.decay=M.decay,n.spot[v]=H;const j=M.shadow;if(M.map&&(n.spotLightMap[L]=M.map,L++,j.updateMatrices(M),M.castShadow&&T++),n.spotLightMatrix[v]=j.matrix,M.castShadow){const V=e.get(M);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=K,E++}v++}else if(M.isRectAreaLight){const H=t.get(M);H.color.copy(N).multiplyScalar(F),H.halfWidth.set(M.width*.5,0,0),H.halfHeight.set(0,M.height*.5,0),n.rectArea[m]=H,m++}else if(M.isPointLight){const H=t.get(M);if(H.color.copy(M.color).multiplyScalar(M.intensity),H.distance=M.distance,H.decay=M.decay,M.castShadow){const j=M.shadow,V=e.get(M);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[_]=V,n.pointShadowMap[_]=K,n.pointShadowMatrix[_]=M.shadow.matrix,x++}n.point[_]=H,_++}else if(M.isHemisphereLight){const H=t.get(M);H.skyColor.copy(M.color).multiplyScalar(F),H.groundColor.copy(M.groundColor).multiplyScalar(F),n.hemi[p]=H,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==_||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==x||C.numSpotShadows!==E||C.numSpotMaps!==L||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=E+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=f,C.pointLength=_,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=x,C.numSpotShadows=E,C.numSpotMaps=L,C.numLightProbes=A,n.version=wg++)}function l(c,h){let u=0,d=0,f=0,_=0,v=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const x=c[p];if(x.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),u++}else if(x.isSpotLight){const E=n.spot[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const E=n.point[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const E=n.hemi[v];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function jl(s){const t=new Ag(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Cg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new jl(s),t.set(i,[o])):r>=a.length?(o=new jl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Rg extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pg extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`;function Ig(s,t,e){let n=new Fo;const i=new it,r=new it,a=new _e,o=new Rg({depthPacking:cu}),l=new Pg,c={},h=e.maxTextureSize,u={[Qn]:He,[He]:Qn,[mn]:mn},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Lg,fragmentShader:Dg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new Ve;_.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Nt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ac;let p=this.type;this.render=function(T,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const W=s.getRenderTarget(),g=s.getActiveCubeFace(),M=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Jn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=p!==An&&this.type===An,z=p===An&&this.type!==An;for(let K=0,H=T.length;K<H;K++){const j=T[K],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const lt=V.getFrameExtents();if(i.multiply(lt),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/lt.x),i.x=r.x*lt.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/lt.y),i.y=r.y*lt.y,V.mapSize.y=r.y)),V.map===null||F===!0||z===!0){const _t=this.type!==An?{minFilter:nn,magFilter:nn}:{};V.map!==null&&V.map.dispose(),V.map=new bi(i.x,i.y,_t),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const ct=V.getViewportCount();for(let _t=0;_t<ct;_t++){const qt=V.getViewport(_t);a.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),N.viewport(a),V.updateMatrices(j,_t),n=V.getFrustum(),E(A,C,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===An&&S(V,C),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(W,g,M)};function S(T,A){const C=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new bi(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,C,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,C,f,v,null)}function x(T,A,C,W){let g=null;const M=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(M!==void 0)g=M;else if(g=C.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=g.uuid,F=A.uuid;let z=c[N];z===void 0&&(z={},c[N]=z);let K=z[F];K===void 0&&(K=g.clone(),z[F]=K,A.addEventListener("dispose",L)),g=K}if(g.visible=A.visible,g.wireframe=A.wireframe,W===An?g.side=A.shadowSide!==null?A.shadowSide:A.side:g.side=A.shadowSide!==null?A.shadowSide:u[A.side],g.alphaMap=A.alphaMap,g.alphaTest=A.alphaTest,g.map=A.map,g.clipShadows=A.clipShadows,g.clippingPlanes=A.clippingPlanes,g.clipIntersection=A.clipIntersection,g.displacementMap=A.displacementMap,g.displacementScale=A.displacementScale,g.displacementBias=A.displacementBias,g.wireframeLinewidth=A.wireframeLinewidth,g.linewidth=A.linewidth,C.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const N=s.properties.get(g);N.light=C}return g}function E(T,A,C,W,g){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&g===An)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const F=t.update(T),z=T.material;if(Array.isArray(z)){const K=F.groups;for(let H=0,j=K.length;H<j;H++){const V=K[H],lt=z[V.materialIndex];if(lt&&lt.visible){const ct=x(T,lt,W,g);T.onBeforeShadow(s,T,A,C,F,ct,V),s.renderBufferDirect(C,null,F,ct,T,V),T.onAfterShadow(s,T,A,C,F,ct,V)}}}else if(z.visible){const K=x(T,z,W,g);T.onBeforeShadow(s,T,A,C,F,K,null),s.renderBufferDirect(C,null,F,K,T,null),T.onAfterShadow(s,T,A,C,F,K,null)}}const N=T.children;for(let F=0,z=N.length;F<z;F++)E(N[F],A,C,W,g)}function L(T){T.target.removeEventListener("dispose",L);for(const C in c){const W=c[C],g=T.target.uuid;g in W&&(W[g].dispose(),delete W[g])}}}const Ug={[Ua]:Na,[Fa]:Ba,[Oa]:za,[Zi]:ka,[Na]:Ua,[Ba]:Fa,[za]:Oa,[ka]:Zi};function Ng(s){function t(){let D=!1;const at=new _e;let G=null;const q=new _e(0,0,0,0);return{setMask:function(st){G!==st&&!D&&(s.colorMask(st,st,st,st),G=st)},setLocked:function(st){D=st},setClear:function(st,ot,$t,Me,Oe){Oe===!0&&(st*=Me,ot*=Me,$t*=Me),at.set(st,ot,$t,Me),q.equals(at)===!1&&(s.clearColor(st,ot,$t,Me),q.copy(at))},reset:function(){D=!1,G=null,q.set(-1,0,0,0)}}}function e(){let D=!1,at=!1,G=null,q=null,st=null;return{setReversed:function(ot){at=ot},setTest:function(ot){ot?mt(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(ot){G!==ot&&!D&&(s.depthMask(ot),G=ot)},setFunc:function(ot){if(at&&(ot=Ug[ot]),q!==ot){switch(ot){case Ua:s.depthFunc(s.NEVER);break;case Na:s.depthFunc(s.ALWAYS);break;case Fa:s.depthFunc(s.LESS);break;case Zi:s.depthFunc(s.LEQUAL);break;case Oa:s.depthFunc(s.EQUAL);break;case ka:s.depthFunc(s.GEQUAL);break;case Ba:s.depthFunc(s.GREATER);break;case za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}q=ot}},setLocked:function(ot){D=ot},setClear:function(ot){st!==ot&&(s.clearDepth(ot),st=ot)},reset:function(){D=!1,G=null,q=null,st=null}}}function n(){let D=!1,at=null,G=null,q=null,st=null,ot=null,$t=null,Me=null,Oe=null;return{setTest:function(Kt){D||(Kt?mt(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(Kt){at!==Kt&&!D&&(s.stencilMask(Kt),at=Kt)},setFunc:function(Kt,ke,xn){(G!==Kt||q!==ke||st!==xn)&&(s.stencilFunc(Kt,ke,xn),G=Kt,q=ke,st=xn)},setOp:function(Kt,ke,xn){(ot!==Kt||$t!==ke||Me!==xn)&&(s.stencilOp(Kt,ke,xn),ot=Kt,$t=ke,Me=xn)},setLocked:function(Kt){D=Kt},setClear:function(Kt){Oe!==Kt&&(s.clearStencil(Kt),Oe=Kt)},reset:function(){D=!1,at=null,G=null,q=null,st=null,ot=null,$t=null,Me=null,Oe=null}}}const i=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],f=null,_=!1,v=null,m=null,p=null,S=null,x=null,E=null,L=null,T=new kt(0,0,0),A=0,C=!1,W=null,g=null,M=null,N=null,F=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,H=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(j)[1]),K=H>=1):j.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),K=H>=2);let V=null,lt={};const ct=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),qt=new _e().fromArray(ct),te=new _e().fromArray(_t);function $(D,at,G,q){const st=new Uint8Array(4),ot=s.createTexture();s.bindTexture(D,ot),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<G;$t++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,q,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(at+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return ot}const Z={};Z[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),mt(s.DEPTH_TEST),r.setFunc(Zi),zt(!1),Xt(rl),mt(s.CULL_FACE),R(Jn);function mt(D){c[D]!==!0&&(s.enable(D),c[D]=!0)}function ht(D){c[D]!==!1&&(s.disable(D),c[D]=!1)}function Dt(D,at){return h[D]!==at?(s.bindFramebuffer(D,at),h[D]=at,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=at),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Et(D,at){let G=d,q=!1;if(D){G=u.get(at),G===void 0&&(G=[],u.set(at,G));const st=D.textures;if(G.length!==st.length||G[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,$t=st.length;ot<$t;ot++)G[ot]=s.COLOR_ATTACHMENT0+ot;G.length=st.length,q=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,q=!0);q&&s.drawBuffers(G)}function Vt(D){return f!==D?(s.useProgram(D),f=D,!0):!1}const ie={[pi]:s.FUNC_ADD,[Fh]:s.FUNC_SUBTRACT,[Oh]:s.FUNC_REVERSE_SUBTRACT};ie[kh]=s.MIN,ie[Bh]=s.MAX;const Wt={[zh]:s.ZERO,[Hh]:s.ONE,[Gh]:s.SRC_COLOR,[Da]:s.SRC_ALPHA,[qh]:s.SRC_ALPHA_SATURATE,[Xh]:s.DST_COLOR,[Wh]:s.DST_ALPHA,[Vh]:s.ONE_MINUS_SRC_COLOR,[Ia]:s.ONE_MINUS_SRC_ALPHA,[Yh]:s.ONE_MINUS_DST_COLOR,[$h]:s.ONE_MINUS_DST_ALPHA,[Kh]:s.CONSTANT_COLOR,[Jh]:s.ONE_MINUS_CONSTANT_COLOR,[jh]:s.CONSTANT_ALPHA,[Zh]:s.ONE_MINUS_CONSTANT_ALPHA};function R(D,at,G,q,st,ot,$t,Me,Oe,Kt){if(D===Jn){_===!0&&(ht(s.BLEND),_=!1);return}if(_===!1&&(mt(s.BLEND),_=!0),D!==Nh){if(D!==v||Kt!==C){if((m!==pi||x!==pi)&&(s.blendEquation(s.FUNC_ADD),m=pi,x=pi),Kt)switch(D){case Yi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case al:s.blendFunc(s.ONE,s.ONE);break;case ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ll:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case al:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ll:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}p=null,S=null,E=null,L=null,T.set(0,0,0),A=0,v=D,C=Kt}return}st=st||at,ot=ot||G,$t=$t||q,(at!==m||st!==x)&&(s.blendEquationSeparate(ie[at],ie[st]),m=at,x=st),(G!==p||q!==S||ot!==E||$t!==L)&&(s.blendFuncSeparate(Wt[G],Wt[q],Wt[ot],Wt[$t]),p=G,S=q,E=ot,L=$t),(Me.equals(T)===!1||Oe!==A)&&(s.blendColor(Me.r,Me.g,Me.b,Oe),T.copy(Me),A=Oe),v=D,C=!1}function We(D,at){D.side===mn?ht(s.CULL_FACE):mt(s.CULL_FACE);let G=D.side===He;at&&(G=!G),zt(G),D.blending===Yi&&D.transparent===!1?R(Jn):R(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),i.setMask(D.colorWrite);const q=D.stencilWrite;a.setTest(q),q&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(D){W!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),W=D)}function Xt(D){D!==Ih?(mt(s.CULL_FACE),D!==g&&(D===rl?s.cullFace(s.BACK):D===Uh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),g=D}function At(D){D!==M&&(K&&s.lineWidth(D),M=D)}function ae(D,at,G){D?(mt(s.POLYGON_OFFSET_FILL),(N!==at||F!==G)&&(s.polygonOffset(at,G),N=at,F=G)):ht(s.POLYGON_OFFSET_FILL)}function Pt(D){D?mt(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function w(D){D===void 0&&(D=s.TEXTURE0+z-1),V!==D&&(s.activeTexture(D),V=D)}function y(D,at,G){G===void 0&&(V===null?G=s.TEXTURE0+z-1:G=V);let q=lt[G];q===void 0&&(q={type:void 0,texture:void 0},lt[G]=q),(q.type!==D||q.texture!==at)&&(V!==G&&(s.activeTexture(G),V=G),s.bindTexture(D,at||Z[D]),q.type=D,q.texture=at)}function O(){const D=lt[V];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Yt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(D){qt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),qt.copy(D))}function ft(D){te.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),te.copy(D))}function Ht(D,at){let G=l.get(at);G===void 0&&(G=new WeakMap,l.set(at,G));let q=G.get(D);q===void 0&&(q=s.getUniformBlockIndex(at,D.name),G.set(D,q))}function It(D,at){const q=l.get(at).get(D);o.get(at)!==q&&(s.uniformBlockBinding(at,q,D.__bindingPointIndex),o.set(at,q))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},V=null,lt={},h={},u=new WeakMap,d=[],f=null,_=!1,v=null,m=null,p=null,S=null,x=null,E=null,L=null,T=new kt(0,0,0),A=0,C=!1,W=null,g=null,M=null,N=null,F=null,qt.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:mt,disable:ht,bindFramebuffer:Dt,drawBuffers:Et,useProgram:Vt,setBlending:R,setMaterial:We,setFlipSided:zt,setCullFace:Xt,setLineWidth:At,setPolygonOffset:ae,setScissorTest:Pt,activeTexture:w,bindTexture:y,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:dt,texImage3D:Ct,updateUBOMapping:Ht,uniformBlockBinding:It,texStorage2D:Yt,texStorage3D:Q,texSubImage2D:X,texSubImage3D:yt,compressedTexSubImage2D:nt,compressedTexSubImage3D:ut,scissor:Rt,viewport:ft,reset:re}}function Zl(s,t,e,n){const i=Fg(n);switch(e){case Uc:return s*t;case Fc:return s*t;case Oc:return s*t*2;case kc:return s*t/i.components*i.byteLength;case Ro:return s*t/i.components*i.byteLength;case Bc:return s*t*2/i.components*i.byteLength;case Po:return s*t*2/i.components*i.byteLength;case Nc:return s*t*3/i.components*i.byteLength;case un:return s*t*4/i.components*i.byteLength;case Lo:return s*t*4/i.components*i.byteLength;case gr:case _r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vr:case yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xa:case qa:return Math.max(s,16)*Math.max(t,8)/4;case $a:case Ya:return Math.max(s,8)*Math.max(t,8)/2;case Ka:case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case io:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case lo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ho:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case uo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case xr:case fo:case po:return Math.ceil(s/4)*Math.ceil(t/4)*16;case zc:case mo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case go:case _o:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fg(s){switch(s){case On:case Lc:return{byteLength:1,components:1};case As:case Dc:case Us:return{byteLength:2,components:1};case Ao:case Co:return{byteLength:2,components:4};case Si:case To:case Pn:return{byteLength:4,components:1};case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Og(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,y){return f?new OffscreenCanvas(w,y):Dr("canvas")}function v(w,y,O){let Y=1;const J=Pt(w);if((J.width>O||J.height>O)&&(Y=O/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const X=Math.floor(Y*J.width),yt=Math.floor(Y*J.height);u===void 0&&(u=_(X,yt));const nt=y?_(X,yt):u;return nt.width=X,nt.height=yt,nt.getContext("2d").drawImage(w,0,0,X,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+yt+")."),nt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function m(w){return w.generateMipmaps&&w.minFilter!==nn&&w.minFilter!==cn}function p(w){s.generateMipmap(w)}function S(w,y,O,Y,J=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X=y;if(y===s.RED&&(O===s.FLOAT&&(X=s.R32F),O===s.HALF_FLOAT&&(X=s.R16F),O===s.UNSIGNED_BYTE&&(X=s.R8)),y===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.R8UI),O===s.UNSIGNED_SHORT&&(X=s.R16UI),O===s.UNSIGNED_INT&&(X=s.R32UI),O===s.BYTE&&(X=s.R8I),O===s.SHORT&&(X=s.R16I),O===s.INT&&(X=s.R32I)),y===s.RG&&(O===s.FLOAT&&(X=s.RG32F),O===s.HALF_FLOAT&&(X=s.RG16F),O===s.UNSIGNED_BYTE&&(X=s.RG8)),y===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RG8UI),O===s.UNSIGNED_SHORT&&(X=s.RG16UI),O===s.UNSIGNED_INT&&(X=s.RG32UI),O===s.BYTE&&(X=s.RG8I),O===s.SHORT&&(X=s.RG16I),O===s.INT&&(X=s.RG32I)),y===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RGB8UI),O===s.UNSIGNED_SHORT&&(X=s.RGB16UI),O===s.UNSIGNED_INT&&(X=s.RGB32UI),O===s.BYTE&&(X=s.RGB8I),O===s.SHORT&&(X=s.RGB16I),O===s.INT&&(X=s.RGB32I)),y===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),O===s.UNSIGNED_INT&&(X=s.RGBA32UI),O===s.BYTE&&(X=s.RGBA8I),O===s.SHORT&&(X=s.RGBA16I),O===s.INT&&(X=s.RGBA32I)),y===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),y===s.RGBA){const yt=J?Cr:Qt.getTransfer(Y);O===s.FLOAT&&(X=s.RGBA32F),O===s.HALF_FLOAT&&(X=s.RGBA16F),O===s.UNSIGNED_BYTE&&(X=yt===le?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(w,y){let O;return w?y===null||y===Si||y===es?O=s.DEPTH24_STENCIL8:y===Pn?O=s.DEPTH32F_STENCIL8:y===As&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Si||y===es?O=s.DEPTH_COMPONENT24:y===Pn?O=s.DEPTH_COMPONENT32F:y===As&&(O=s.DEPTH_COMPONENT16),O}function E(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==nn&&w.minFilter!==cn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function L(w){const y=w.target;y.removeEventListener("dispose",L),A(y),y.isVideoTexture&&h.delete(y)}function T(w){const y=w.target;y.removeEventListener("dispose",T),W(y)}function A(w){const y=n.get(w);if(y.__webglInit===void 0)return;const O=w.source,Y=d.get(O);if(Y){const J=Y[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&C(w),Object.keys(Y).length===0&&d.delete(O)}n.remove(w)}function C(w){const y=n.get(w);s.deleteTexture(y.__webglTexture);const O=w.source,Y=d.get(O);delete Y[y.__cacheKey],a.memory.textures--}function W(w){const y=n.get(w);if(w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let J=0;J<y.__webglFramebuffer[Y].length;J++)s.deleteFramebuffer(y.__webglFramebuffer[Y][J]);else s.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)s.deleteFramebuffer(y.__webglFramebuffer[Y]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=w.textures;for(let Y=0,J=O.length;Y<J;Y++){const X=n.get(O[Y]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(O[Y])}n.remove(w)}let g=0;function M(){g=0}function N(){const w=g;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),g+=1,w}function F(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function z(w,y){const O=n.get(w);if(w.isVideoTexture&&At(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){const Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(O,w,y);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+y)}function K(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){te(O,w,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+y)}function H(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){te(O,w,y);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+y)}function j(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){$(O,w,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+y)}const V={[Va]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[Wa]:s.MIRRORED_REPEAT},lt={[nn]:s.NEAREST,[ou]:s.NEAREST_MIPMAP_NEAREST,[zs]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Xr]:s.LINEAR_MIPMAP_NEAREST,[vi]:s.LINEAR_MIPMAP_LINEAR},ct={[uu]:s.NEVER,[_u]:s.ALWAYS,[du]:s.LESS,[Gc]:s.LEQUAL,[fu]:s.EQUAL,[gu]:s.GEQUAL,[pu]:s.GREATER,[mu]:s.NOTEQUAL};function _t(w,y){if(y.type===Pn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===cn||y.magFilter===Xr||y.magFilter===zs||y.magFilter===vi||y.minFilter===cn||y.minFilter===Xr||y.minFilter===zs||y.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,V[y.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,V[y.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,V[y.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,lt[y.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,lt[y.minFilter]),y.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,ct[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==zs&&y.minFilter!==vi||y.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function qt(w,y){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",L));const Y=y.source;let J=d.get(Y);J===void 0&&(J={},d.set(Y,J));const X=F(y);if(X!==w.__cacheKey){J[X]===void 0&&(J[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[X].usedTimes++;const yt=J[w.__cacheKey];yt!==void 0&&(J[w.__cacheKey].usedTimes--,yt.usedTimes===0&&C(y)),w.__cacheKey=X,w.__webglTexture=J[X].texture}return O}function te(w,y,O){let Y=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=s.TEXTURE_3D);const J=qt(w,y),X=y.source;e.bindTexture(Y,w.__webglTexture,s.TEXTURE0+O);const yt=n.get(X);if(X.version!==yt.__version||J===!0){e.activeTexture(s.TEXTURE0+O);const nt=Qt.getPrimaries(Qt.workingColorSpace),ut=y.colorSpace===qn?null:Qt.getPrimaries(y.colorSpace),Yt=y.colorSpace===qn||nt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Q=v(y.image,!1,i.maxTextureSize);Q=ae(y,Q);const dt=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type);let Rt=S(y.internalFormat,dt,Ct,y.colorSpace,y.isVideoTexture);_t(Y,y);let ft;const Ht=y.mipmaps,It=y.isVideoTexture!==!0,re=yt.__version===void 0||J===!0,D=X.dataReady,at=E(y,Q);if(y.isDepthTexture)Rt=x(y.format===ns,y.type),re&&(It?e.texStorage2D(s.TEXTURE_2D,1,Rt,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,Rt,Q.width,Q.height,0,dt,Ct,null));else if(y.isDataTexture)if(Ht.length>0){It&&re&&e.texStorage2D(s.TEXTURE_2D,at,Rt,Ht[0].width,Ht[0].height);for(let G=0,q=Ht.length;G<q;G++)ft=Ht[G],It?D&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,ft.width,ft.height,dt,Ct,ft.data):e.texImage2D(s.TEXTURE_2D,G,Rt,ft.width,ft.height,0,dt,Ct,ft.data);y.generateMipmaps=!1}else It?(re&&e.texStorage2D(s.TEXTURE_2D,at,Rt,Q.width,Q.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,dt,Ct,Q.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,Q.width,Q.height,0,dt,Ct,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){It&&re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Rt,Ht[0].width,Ht[0].height,Q.depth);for(let G=0,q=Ht.length;G<q;G++)if(ft=Ht[G],y.format!==un)if(dt!==null)if(It){if(D)if(y.layerUpdates.size>0){const st=Zl(ft.width,ft.height,y.format,y.type);for(const ot of y.layerUpdates){const $t=ft.data.subarray(ot*st/ft.data.BYTES_PER_ELEMENT,(ot+1)*st/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,ot,ft.width,ft.height,1,dt,$t,0,0)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,ft.width,ft.height,Q.depth,dt,ft.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,Rt,ft.width,ft.height,Q.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,ft.width,ft.height,Q.depth,dt,Ct,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,G,Rt,ft.width,ft.height,Q.depth,0,dt,Ct,ft.data)}else{It&&re&&e.texStorage2D(s.TEXTURE_2D,at,Rt,Ht[0].width,Ht[0].height);for(let G=0,q=Ht.length;G<q;G++)ft=Ht[G],y.format!==un?dt!==null?It?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,G,Rt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?D&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,ft.width,ft.height,dt,Ct,ft.data):e.texImage2D(s.TEXTURE_2D,G,Rt,ft.width,ft.height,0,dt,Ct,ft.data)}else if(y.isDataArrayTexture)if(It){if(re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Rt,Q.width,Q.height,Q.depth),D)if(y.layerUpdates.size>0){const G=Zl(Q.width,Q.height,y.format,y.type);for(const q of y.layerUpdates){const st=Q.data.subarray(q*G/Q.data.BYTES_PER_ELEMENT,(q+1)*G/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,q,Q.width,Q.height,1,dt,Ct,st)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,Ct,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,Q.width,Q.height,Q.depth,0,dt,Ct,Q.data);else if(y.isData3DTexture)It?(re&&e.texStorage3D(s.TEXTURE_3D,at,Rt,Q.width,Q.height,Q.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,Ct,Q.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,Q.width,Q.height,Q.depth,0,dt,Ct,Q.data);else if(y.isFramebufferTexture){if(re)if(It)e.texStorage2D(s.TEXTURE_2D,at,Rt,Q.width,Q.height);else{let G=Q.width,q=Q.height;for(let st=0;st<at;st++)e.texImage2D(s.TEXTURE_2D,st,Rt,G,q,0,dt,Ct,null),G>>=1,q>>=1}}else if(Ht.length>0){if(It&&re){const G=Pt(Ht[0]);e.texStorage2D(s.TEXTURE_2D,at,Rt,G.width,G.height)}for(let G=0,q=Ht.length;G<q;G++)ft=Ht[G],It?D&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,dt,Ct,ft):e.texImage2D(s.TEXTURE_2D,G,Rt,dt,Ct,ft);y.generateMipmaps=!1}else if(It){if(re){const G=Pt(Q);e.texStorage2D(s.TEXTURE_2D,at,Rt,G.width,G.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,Ct,Q)}else e.texImage2D(s.TEXTURE_2D,0,Rt,dt,Ct,Q);m(y)&&p(Y),yt.__version=X.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function $(w,y,O){if(y.image.length!==6)return;const Y=qt(w,y),J=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+O);const X=n.get(J);if(J.version!==X.__version||Y===!0){e.activeTexture(s.TEXTURE0+O);const yt=Qt.getPrimaries(Qt.workingColorSpace),nt=y.colorSpace===qn?null:Qt.getPrimaries(y.colorSpace),ut=y.colorSpace===qn||yt===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const Yt=y.isCompressedTexture||y.image[0].isCompressedTexture,Q=y.image[0]&&y.image[0].isDataTexture,dt=[];for(let q=0;q<6;q++)!Yt&&!Q?dt[q]=v(y.image[q],!0,i.maxCubemapSize):dt[q]=Q?y.image[q].image:y.image[q],dt[q]=ae(y,dt[q]);const Ct=dt[0],Rt=r.convert(y.format,y.colorSpace),ft=r.convert(y.type),Ht=S(y.internalFormat,Rt,ft,y.colorSpace),It=y.isVideoTexture!==!0,re=X.__version===void 0||Y===!0,D=J.dataReady;let at=E(y,Ct);_t(s.TEXTURE_CUBE_MAP,y);let G;if(Yt){It&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Ht,Ct.width,Ct.height);for(let q=0;q<6;q++){G=dt[q].mipmaps;for(let st=0;st<G.length;st++){const ot=G[st];y.format!==un?Rt!==null?It?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st,0,0,ot.width,ot.height,Rt,ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st,Ht,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st,0,0,ot.width,ot.height,Rt,ft,ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st,Ht,ot.width,ot.height,0,Rt,ft,ot.data)}}}else{if(G=y.mipmaps,It&&re){G.length>0&&at++;const q=Pt(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Ht,q.width,q.height)}for(let q=0;q<6;q++)if(Q){It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,dt[q].width,dt[q].height,Rt,ft,dt[q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ht,dt[q].width,dt[q].height,0,Rt,ft,dt[q].data);for(let st=0;st<G.length;st++){const $t=G[st].image[q].image;It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st+1,0,0,$t.width,$t.height,Rt,ft,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st+1,Ht,$t.width,$t.height,0,Rt,ft,$t.data)}}else{It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Rt,ft,dt[q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ht,Rt,ft,dt[q]);for(let st=0;st<G.length;st++){const ot=G[st];It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st+1,0,0,Rt,ft,ot.image[q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st+1,Ht,Rt,ft,ot.image[q])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),X.__version=J.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Z(w,y,O,Y,J,X){const yt=r.convert(O.format,O.colorSpace),nt=r.convert(O.type),ut=S(O.internalFormat,yt,nt,O.colorSpace);if(!n.get(y).__hasExternalTextures){const Q=Math.max(1,y.width>>X),dt=Math.max(1,y.height>>X);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,X,ut,Q,dt,y.depth,0,yt,nt,null):e.texImage2D(J,X,ut,Q,dt,0,yt,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),Xt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,J,n.get(O).__webglTexture,0,zt(y)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,J,n.get(O).__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(w,y,O){if(s.bindRenderbuffer(s.RENDERBUFFER,w),y.depthBuffer){const Y=y.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,X=x(y.stencilBuffer,J),yt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=zt(y);Xt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,X,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,X,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,X,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,w)}else{const Y=y.textures;for(let J=0;J<Y.length;J++){const X=Y[J],yt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),ut=S(X.internalFormat,yt,nt,X.colorSpace),Yt=zt(y);O&&Xt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,ut,y.width,y.height):Xt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,ut,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ut,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),z(y.depthTexture,0);const Y=n.get(y.depthTexture).__webglTexture,J=zt(y);if(y.depthTexture.format===qi)Xt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0);else if(y.depthTexture.format===ns)Xt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Dt(w){const y=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const Y=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=Y}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");ht(y.__webglFramebuffer,w)}else if(O){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=s.createRenderbuffer(),mt(y.__webglDepthbuffer[Y],w,!1);else{const J=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,X)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),mt(y.__webglDepthbuffer,w,!1);else{const Y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(w,y,O){const Y=n.get(w);y!==void 0&&Z(Y.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Dt(w)}function Vt(w){const y=w.texture,O=n.get(w),Y=n.get(y);w.addEventListener("dispose",T);const J=w.textures,X=w.isWebGLCubeRenderTarget===!0,yt=J.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=y.version,a.memory.textures++),X){O.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[nt]=[];for(let ut=0;ut<y.mipmaps.length;ut++)O.__webglFramebuffer[nt][ut]=s.createFramebuffer()}else O.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let nt=0;nt<y.mipmaps.length;nt++)O.__webglFramebuffer[nt]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(yt)for(let nt=0,ut=J.length;nt<ut;nt++){const Yt=n.get(J[nt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&Xt(w)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let nt=0;nt<J.length;nt++){const ut=J[nt];O.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[nt]);const Yt=r.convert(ut.format,ut.colorSpace),Q=r.convert(ut.type),dt=S(ut.internalFormat,Yt,Q,ut.colorSpace,w.isXRRenderTarget===!0),Ct=zt(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,dt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,O.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),mt(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),_t(s.TEXTURE_CUBE_MAP,y);for(let nt=0;nt<6;nt++)if(y.mipmaps&&y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)Z(O.__webglFramebuffer[nt][ut],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut);else Z(O.__webglFramebuffer[nt],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(y)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let nt=0,ut=J.length;nt<ut;nt++){const Yt=J[nt],Q=n.get(Yt);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture),_t(s.TEXTURE_2D,Yt),Z(O.__webglFramebuffer,w,Yt,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,0),m(Yt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(nt=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,Y.__webglTexture),_t(nt,y),y.mipmaps&&y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)Z(O.__webglFramebuffer[ut],w,y,s.COLOR_ATTACHMENT0,nt,ut);else Z(O.__webglFramebuffer,w,y,s.COLOR_ATTACHMENT0,nt,0);m(y)&&p(nt),e.unbindTexture()}w.depthBuffer&&Dt(w)}function ie(w){const y=w.textures;for(let O=0,Y=y.length;O<Y;O++){const J=y[O];if(m(J)){const X=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,yt=n.get(J).__webglTexture;e.bindTexture(X,yt),p(X),e.unbindTexture()}}}const Wt=[],R=[];function We(w){if(w.samples>0){if(Xt(w)===!1){const y=w.textures,O=w.width,Y=w.height;let J=s.COLOR_BUFFER_BIT;const X=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(w),nt=y.length>1;if(nt)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ut]);const Yt=n.get(y[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Yt,0)}s.blitFramebuffer(0,0,O,Y,0,0,O,Y,J,s.NEAREST),l===!0&&(Wt.length=0,R.length=0,Wt.push(s.COLOR_ATTACHMENT0+ut),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Wt.push(X),R.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,R)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ut]);const Yt=n.get(y[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function zt(w){return Math.min(i.maxSamples,w.samples)}function Xt(w){const y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function At(w){const y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function ae(w,y){const O=w.colorSpace,Y=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==ei&&O!==qn&&(Qt.getTransfer(O)===le?(Y!==un||J!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Pt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=M,this.setTexture2D=z,this.setTexture2DArray=K,this.setTexture3D=H,this.setTextureCube=j,this.rebindTextures=Et,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Xt}function kg(s,t){function e(n,i=qn){let r;const a=Qt.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===Ao)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Co)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return s.BYTE;if(n===Dc)return s.SHORT;if(n===As)return s.UNSIGNED_SHORT;if(n===To)return s.INT;if(n===Si)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===Us)return s.HALF_FLOAT;if(n===Uc)return s.ALPHA;if(n===Nc)return s.RGB;if(n===un)return s.RGBA;if(n===Fc)return s.LUMINANCE;if(n===Oc)return s.LUMINANCE_ALPHA;if(n===qi)return s.DEPTH_COMPONENT;if(n===ns)return s.DEPTH_STENCIL;if(n===kc)return s.RED;if(n===Ro)return s.RED_INTEGER;if(n===Bc)return s.RG;if(n===Po)return s.RG_INTEGER;if(n===Lo)return s.RGBA_INTEGER;if(n===gr||n===_r||n===vr||n===yr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Xa||n===Ya||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===Ja||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===Ja)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ro)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ao)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===fo||n===po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xr)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===mo||n===go||n===_o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Bg extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class en extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zg={type:"move"};class xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gg=`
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

}`;class Vg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Fe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ti({vertexShader:Hg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wg extends rs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null;const v=new Vg,m=e.getContextAttributes();let p=null,S=null;const x=[],E=[],L=new it;let T=null;const A=new Qe;A.layers.enable(1),A.viewport=new _e;const C=new Qe;C.layers.enable(2),C.viewport=new _e;const W=[A,C],g=new Bg;g.layers.enable(1),g.layers.enable(2);let M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=x[$];return Z===void 0&&(Z=new xa,x[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=x[$];return Z===void 0&&(Z=new xa,x[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=x[$];return Z===void 0&&(Z=new xa,x[$]=Z),Z.getHandSpace()};function F($){const Z=E.indexOf($.inputSource);if(Z===-1)return;const mt=x[Z];mt!==void 0&&(mt.update($.inputSource,$.frame,c||a),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",K);for(let $=0;$<x.length;$++){const Z=E[$];Z!==null&&(E[$]=null,x[$].disconnect(Z))}M=null,N=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,S=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",z),i.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new bi(f.framebufferWidth,f.framebufferHeight,{format:un,type:On,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,mt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=m.stencil?ns:qi,mt=m.stencil?es:Si);const Dt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Dt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new bi(d.textureWidth,d.textureHeight,{format:un,type:On,depthTexture:new eh(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K($){for(let Z=0;Z<$.removed.length;Z++){const mt=$.removed[Z],ht=E.indexOf(mt);ht>=0&&(E[ht]=null,x[ht].disconnect(mt))}for(let Z=0;Z<$.added.length;Z++){const mt=$.added[Z];let ht=E.indexOf(mt);if(ht===-1){for(let Et=0;Et<x.length;Et++)if(Et>=E.length){E.push(mt),ht=Et;break}else if(E[Et]===null){E[Et]=mt,ht=Et;break}if(ht===-1)break}const Dt=x[ht];Dt&&Dt.connect(mt)}}const H=new P,j=new P;function V($,Z,mt){H.setFromMatrixPosition(Z.matrixWorld),j.setFromMatrixPosition(mt.matrixWorld);const ht=H.distanceTo(j),Dt=Z.projectionMatrix.elements,Et=mt.projectionMatrix.elements,Vt=Dt[14]/(Dt[10]-1),ie=Dt[14]/(Dt[10]+1),Wt=(Dt[9]+1)/Dt[5],R=(Dt[9]-1)/Dt[5],We=(Dt[8]-1)/Dt[0],zt=(Et[8]+1)/Et[0],Xt=Vt*We,At=Vt*zt,ae=ht/(-We+zt),Pt=ae*-We;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Pt),$.translateZ(ae),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Dt[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const w=Vt+ae,y=ie+ae,O=Xt-Pt,Y=At+(ht-Pt),J=Wt*ie/y*w,X=R*ie/y*w;$.projectionMatrix.makePerspective(O,Y,J,X,w,y),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function lt($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Z=$.near,mt=$.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(mt=v.depthFar)),g.near=C.near=A.near=Z,g.far=C.far=A.far=mt,(M!==g.near||N!==g.far)&&(i.updateRenderState({depthNear:g.near,depthFar:g.far}),M=g.near,N=g.far);const ht=$.parent,Dt=g.cameras;lt(g,ht);for(let Et=0;Et<Dt.length;Et++)lt(Dt[Et],ht);Dt.length===2?V(g,A,C):g.projectionMatrix.copy(A.projectionMatrix),ct($,g,ht)};function ct($,Z,mt){mt===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Cs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(g)};let _t=null;function qt($,Z){if(h=Z.getViewerPose(c||a),_=Z,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ht=!1;mt.length!==g.cameras.length&&(g.cameras.length=0,ht=!0);for(let Et=0;Et<mt.length;Et++){const Vt=mt[Et];let ie=null;if(f!==null)ie=f.getViewport(Vt);else{const R=u.getViewSubImage(d,Vt);ie=R.viewport,Et===0&&(t.setRenderTargetTextures(S,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(S))}let Wt=W[Et];Wt===void 0&&(Wt=new Qe,Wt.layers.enable(Et),Wt.viewport=new _e,W[Et]=Wt),Wt.matrix.fromArray(Vt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Vt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ie.x,ie.y,ie.width,ie.height),Et===0&&(g.matrix.copy(Wt.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),ht===!0&&g.cameras.push(Wt)}const Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Et=u.getDepthInformation(mt[0]);Et&&Et.isValid&&Et.texture&&v.init(t,Et,i.renderState)}}for(let mt=0;mt<x.length;mt++){const ht=E[mt],Dt=x[mt];ht!==null&&Dt!==void 0&&Dt.update(ht,Z,c||a)}_t&&_t($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),_=null}const te=new Qc;te.setAnimationLoop(qt),this.setAnimationLoop=function($){_t=$},this.dispose=function(){}}}const ci=new vn,$g=new he;function Xg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,x,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),x=S.envMap,E=S.envMapRotation;x&&(m.envMap.value=x,ci.copy(E),ci.x*=-1,ci.y*=-1,ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(ci)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yg(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const E=x.program;n.uniformBlockBinding(S,E)}function c(S,x){let E=i[S.id];E===void 0&&(_(S),E=h(S),i[S.id]=E,S.addEventListener("dispose",m));const L=x.program;n.updateUBOMapping(S,L);const T=t.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function h(S){const x=u();S.__bindingPointIndex=x;const E=s.createBuffer(),L=S.__size,T=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,L,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,E),E}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const x=i[S.id],E=S.uniforms,L=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,A=E.length;T<A;T++){const C=Array.isArray(E[T])?E[T]:[E[T]];for(let W=0,g=C.length;W<g;W++){const M=C[W];if(f(M,T,W,L)===!0){const N=M.__offset,F=Array.isArray(M.value)?M.value:[M.value];let z=0;for(let K=0;K<F.length;K++){const H=F[K],j=v(H);typeof H=="number"||typeof H=="boolean"?(M.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,N+z,M.__data)):H.isMatrix3?(M.__data[0]=H.elements[0],M.__data[1]=H.elements[1],M.__data[2]=H.elements[2],M.__data[3]=0,M.__data[4]=H.elements[3],M.__data[5]=H.elements[4],M.__data[6]=H.elements[5],M.__data[7]=0,M.__data[8]=H.elements[6],M.__data[9]=H.elements[7],M.__data[10]=H.elements[8],M.__data[11]=0):(H.toArray(M.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,M.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,x,E,L){const T=S.value,A=x+"_"+E;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{const C=L[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return L[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function _(S){const x=S.uniforms;let E=0;const L=16;for(let A=0,C=x.length;A<C;A++){const W=Array.isArray(x[A])?x[A]:[x[A]];for(let g=0,M=W.length;g<M;g++){const N=W[g],F=Array.isArray(N.value)?N.value:[N.value];for(let z=0,K=F.length;z<K;z++){const H=F[z],j=v(H),V=E%L,lt=V%j.boundary,ct=V+lt;E+=lt,ct!==0&&L-ct<j.storage&&(E+=L-ct),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=E,E+=j.storage}}}const T=E%L;return T>0&&(E+=L-T),S.__size=E,S.__cache={},this}function v(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function m(S){const x=S.target;x.removeEventListener("dispose",m);const E=a.indexOf(x.__bindingPointIndex);a.splice(E,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class qg{constructor(t={}){const{canvas:e=Uu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const f=new Uint32Array(4),_=new Int32Array(4);let v=null,m=null;const p=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=jn,this.toneMappingExposure=1;const x=this;let E=!1,L=0,T=0,A=null,C=-1,W=null;const g=new _e,M=new _e;let N=null;const F=new kt(0);let z=0,K=e.width,H=e.height,j=1,V=null,lt=null;const ct=new _e(0,0,K,H),_t=new _e(0,0,K,H);let qt=!1;const te=new Fo;let $=!1,Z=!1;const mt=new he,ht=new he,Dt=new P,Et=new _e,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function Wt(){return A===null?j:1}let R=n;function We(b,I){return e.getContext(b,I)}try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Eo}`),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",ot,!1),R===null){const I="webgl2";if(R=We(I,b),R===null)throw We(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let zt,Xt,At,ae,Pt,w,y,O,Y,J,X,yt,nt,ut,Yt,Q,dt,Ct,Rt,ft,Ht,It,re,D;function at(){zt=new Qp(R),zt.init(),It=new kg(R,zt),Xt=new Yp(R,zt,t,It),At=new Ng(R),Xt.reverseDepthBuffer&&At.buffers.depth.setReversed(!0),ae=new nm(R),Pt=new xg,w=new Og(R,zt,At,Pt,Xt,It,ae),y=new Kp(x),O=new Zp(x),Y=new ld(R),re=new $p(R,Y),J=new tm(R,Y,ae,re),X=new sm(R,J,Y,ae),Rt=new im(R,Xt,w),Q=new qp(Pt),yt=new yg(x,y,O,zt,Xt,re,Q),nt=new Xg(x,Pt),ut=new Sg,Yt=new Cg(zt),Ct=new Wp(x,y,O,At,X,d,l),dt=new Ig(x,X,Xt),D=new Yg(R,ae,Xt,At),ft=new Xp(R,zt,ae),Ht=new em(R,zt,ae),ae.programs=yt.programs,x.capabilities=Xt,x.extensions=zt,x.properties=Pt,x.renderLists=ut,x.shadowMap=dt,x.state=At,x.info=ae}at();const G=new Wg(x,R);this.xr=G,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const b=zt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=zt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(b){b!==void 0&&(j=b,this.setSize(K,H,!1))},this.getSize=function(b){return b.set(K,H)},this.setSize=function(b,I,k=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,H=I,e.width=Math.floor(b*j),e.height=Math.floor(I*j),k===!0&&(e.style.width=b+"px",e.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(K*j,H*j).floor()},this.setDrawingBufferSize=function(b,I,k){K=b,H=I,j=k,e.width=Math.floor(b*k),e.height=Math.floor(I*k),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(g)},this.getViewport=function(b){return b.copy(ct)},this.setViewport=function(b,I,k,B){b.isVector4?ct.set(b.x,b.y,b.z,b.w):ct.set(b,I,k,B),At.viewport(g.copy(ct).multiplyScalar(j).round())},this.getScissor=function(b){return b.copy(_t)},this.setScissor=function(b,I,k,B){b.isVector4?_t.set(b.x,b.y,b.z,b.w):_t.set(b,I,k,B),At.scissor(M.copy(_t).multiplyScalar(j).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(b){At.setScissorTest(qt=b)},this.setOpaqueSort=function(b){V=b},this.setTransparentSort=function(b){lt=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(b=!0,I=!0,k=!0){let B=0;if(b){let U=!1;if(A!==null){const tt=A.texture.format;U=tt===Lo||tt===Po||tt===Ro}if(U){const tt=A.texture.type,rt=tt===On||tt===Si||tt===As||tt===es||tt===Ao||tt===Co,pt=Ct.getClearColor(),gt=Ct.getClearAlpha(),St=pt.r,wt=pt.g,xt=pt.b;rt?(f[0]=St,f[1]=wt,f[2]=xt,f[3]=gt,R.clearBufferuiv(R.COLOR,0,f)):(_[0]=St,_[1]=wt,_[2]=xt,_[3]=gt,R.clearBufferiv(R.COLOR,0,_))}else B|=R.COLOR_BUFFER_BIT}I&&(B|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),k&&(B|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ut.dispose(),Yt.dispose(),Pt.dispose(),y.dispose(),O.dispose(),X.dispose(),re.dispose(),D.dispose(),yt.dispose(),G.dispose(),G.removeEventListener("sessionstart",jo),G.removeEventListener("sessionend",Zo),ii.stop()};function q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const b=ae.autoReset,I=dt.enabled,k=dt.autoUpdate,B=dt.needsUpdate,U=dt.type;at(),ae.autoReset=b,dt.enabled=I,dt.autoUpdate=k,dt.needsUpdate=B,dt.type=U}function ot(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $t(b){const I=b.target;I.removeEventListener("dispose",$t),Me(I)}function Me(b){Oe(b),Pt.remove(b)}function Oe(b){const I=Pt.get(b).programs;I!==void 0&&(I.forEach(function(k){yt.releaseProgram(k)}),b.isShaderMaterial&&yt.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,k,B,U,tt){I===null&&(I=Vt);const rt=U.isMesh&&U.matrixWorld.determinant()<0,pt=Rh(b,I,k,B,U);At.setMaterial(B,rt);let gt=k.index,St=1;if(B.wireframe===!0){if(gt=J.getWireframeAttribute(k),gt===void 0)return;St=2}const wt=k.drawRange,xt=k.attributes.position;let ee=wt.start*St,oe=(wt.start+wt.count)*St;tt!==null&&(ee=Math.max(ee,tt.start*St),oe=Math.min(oe,(tt.start+tt.count)*St)),gt!==null?(ee=Math.max(ee,0),oe=Math.min(oe,gt.count)):xt!=null&&(ee=Math.max(ee,0),oe=Math.min(oe,xt.count));const ge=oe-ee;if(ge<0||ge===1/0)return;re.setup(U,B,pt,k,gt);let $e,Jt=ft;if(gt!==null&&($e=Y.get(gt),Jt=Ht,Jt.setIndex($e)),U.isMesh)B.wireframe===!0?(At.setLineWidth(B.wireframeLinewidth*Wt()),Jt.setMode(R.LINES)):Jt.setMode(R.TRIANGLES);else if(U.isLine){let Mt=B.linewidth;Mt===void 0&&(Mt=1),At.setLineWidth(Mt*Wt()),U.isLineSegments?Jt.setMode(R.LINES):U.isLineLoop?Jt.setMode(R.LINE_LOOP):Jt.setMode(R.LINE_STRIP)}else U.isPoints?Jt.setMode(R.POINTS):U.isSprite&&Jt.setMode(R.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Jt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Mt=U._multiDrawStarts,Ce=U._multiDrawCounts,jt=U._multiDrawCount,rn=gt?Y.get(gt).bytesPerElement:1,Ei=Pt.get(B).currentProgram.getUniforms();for(let Xe=0;Xe<jt;Xe++)Ei.setValue(R,"_gl_DrawID",Xe),Jt.render(Mt[Xe]/rn,Ce[Xe])}else if(U.isInstancedMesh)Jt.renderInstances(ee,ge,U.count);else if(k.isInstancedBufferGeometry){const Mt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ce=Math.min(k.instanceCount,Mt);Jt.renderInstances(ee,ge,Ce)}else Jt.render(ee,ge)};function Kt(b,I,k){b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=He,b.needsUpdate=!0,Bs(b,I,k),b.side=Qn,b.needsUpdate=!0,Bs(b,I,k),b.side=mn):Bs(b,I,k)}this.compile=function(b,I,k=null){k===null&&(k=b),m=Yt.get(k),m.init(I),S.push(m),k.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),b!==k&&b.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();const B=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const tt=U.material;if(tt)if(Array.isArray(tt))for(let rt=0;rt<tt.length;rt++){const pt=tt[rt];Kt(pt,k,U),B.add(pt)}else Kt(tt,k,U),B.add(tt)}),S.pop(),m=null,B},this.compileAsync=function(b,I,k=null){const B=this.compile(b,I,k);return new Promise(U=>{function tt(){if(B.forEach(function(rt){Pt.get(rt).currentProgram.isReady()&&B.delete(rt)}),B.size===0){U(b);return}setTimeout(tt,10)}zt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ke=null;function xn(b){ke&&ke(b)}function jo(){ii.stop()}function Zo(){ii.start()}const ii=new Qc;ii.setAnimationLoop(xn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(b){ke=b,G.setAnimationLoop(b),b===null?ii.stop():ii.start()},G.addEventListener("sessionstart",jo),G.addEventListener("sessionend",Zo),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(I),I=G.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,I,A),m=Yt.get(b,S.length),m.init(I),S.push(m),ht.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),te.setFromProjectionMatrix(ht),Z=this.localClippingEnabled,$=Q.init(this.clippingPlanes,Z),v=ut.get(b,p.length),v.init(),p.push(v),G.enabled===!0&&G.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&Gr(tt,I,-1/0,x.sortObjects)}Gr(b,I,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(V,lt),ie=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,ie&&Ct.addToRenderList(v,b),this.info.render.frame++,$===!0&&Q.beginShadows();const k=m.state.shadowsArray;dt.render(k,b,I),$===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=v.opaque,U=v.transmissive;if(m.setupLights(),I.isArrayCamera){const tt=I.cameras;if(U.length>0)for(let rt=0,pt=tt.length;rt<pt;rt++){const gt=tt[rt];tl(B,U,b,gt)}ie&&Ct.render(b);for(let rt=0,pt=tt.length;rt<pt;rt++){const gt=tt[rt];Qo(v,b,gt,gt.viewport)}}else U.length>0&&tl(B,U,b,I),ie&&Ct.render(b),Qo(v,b,I);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(x,b,I),re.resetDefaultState(),C=-1,W=null,S.pop(),S.length>0?(m=S[S.length-1],$===!0&&Q.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Gr(b,I,k,B){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||te.intersectsSprite(b)){B&&Et.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ht);const rt=X.update(b),pt=b.material;pt.visible&&v.push(b,rt,pt,k,Et.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||te.intersectsObject(b))){const rt=X.update(b),pt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Et.copy(b.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Et.copy(rt.boundingSphere.center)),Et.applyMatrix4(b.matrixWorld).applyMatrix4(ht)),Array.isArray(pt)){const gt=rt.groups;for(let St=0,wt=gt.length;St<wt;St++){const xt=gt[St],ee=pt[xt.materialIndex];ee&&ee.visible&&v.push(b,rt,ee,k,Et.z,xt)}}else pt.visible&&v.push(b,rt,pt,k,Et.z,null)}}const tt=b.children;for(let rt=0,pt=tt.length;rt<pt;rt++)Gr(tt[rt],I,k,B)}function Qo(b,I,k,B){const U=b.opaque,tt=b.transmissive,rt=b.transparent;m.setupLightsView(k),$===!0&&Q.setGlobalState(x.clippingPlanes,k),B&&At.viewport(g.copy(B)),U.length>0&&ks(U,I,k),tt.length>0&&ks(tt,I,k),rt.length>0&&ks(rt,I,k),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function tl(b,I,k,B){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[B.id]===void 0&&(m.state.transmissionRenderTarget[B.id]=new bi(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Us:On,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const tt=m.state.transmissionRenderTarget[B.id],rt=B.viewport||g;tt.setSize(rt.z,rt.w);const pt=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(F),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),ie&&Ct.render(k);const gt=x.toneMapping;x.toneMapping=jn;const St=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),m.setupLightsView(B),$===!0&&Q.setGlobalState(x.clippingPlanes,B),ks(b,k,B),w.updateMultisampleRenderTarget(tt),w.updateRenderTargetMipmap(tt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let xt=0,ee=I.length;xt<ee;xt++){const oe=I[xt],ge=oe.object,$e=oe.geometry,Jt=oe.material,Mt=oe.group;if(Jt.side===mn&&ge.layers.test(B.layers)){const Ce=Jt.side;Jt.side=He,Jt.needsUpdate=!0,el(ge,k,B,$e,Jt,Mt),Jt.side=Ce,Jt.needsUpdate=!0,wt=!0}}wt===!0&&(w.updateMultisampleRenderTarget(tt),w.updateRenderTargetMipmap(tt))}x.setRenderTarget(pt),x.setClearColor(F,z),St!==void 0&&(B.viewport=St),x.toneMapping=gt}function ks(b,I,k){const B=I.isScene===!0?I.overrideMaterial:null;for(let U=0,tt=b.length;U<tt;U++){const rt=b[U],pt=rt.object,gt=rt.geometry,St=B===null?rt.material:B,wt=rt.group;pt.layers.test(k.layers)&&el(pt,I,k,gt,St,wt)}}function el(b,I,k,B,U,tt){b.onBeforeRender(x,I,k,B,U,tt),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(x,I,k,B,b,tt),U.transparent===!0&&U.side===mn&&U.forceSinglePass===!1?(U.side=He,U.needsUpdate=!0,x.renderBufferDirect(k,I,B,U,b,tt),U.side=Qn,U.needsUpdate=!0,x.renderBufferDirect(k,I,B,U,b,tt),U.side=mn):x.renderBufferDirect(k,I,B,U,b,tt),b.onAfterRender(x,I,k,B,U,tt)}function Bs(b,I,k){I.isScene!==!0&&(I=Vt);const B=Pt.get(b),U=m.state.lights,tt=m.state.shadowsArray,rt=U.state.version,pt=yt.getParameters(b,U.state,tt,I,k),gt=yt.getProgramCacheKey(pt);let St=B.programs;B.environment=b.isMeshStandardMaterial?I.environment:null,B.fog=I.fog,B.envMap=(b.isMeshStandardMaterial?O:y).get(b.envMap||B.environment),B.envMapRotation=B.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,St===void 0&&(b.addEventListener("dispose",$t),St=new Map,B.programs=St);let wt=St.get(gt);if(wt!==void 0){if(B.currentProgram===wt&&B.lightsStateVersion===rt)return il(b,pt),wt}else pt.uniforms=yt.getUniforms(b),b.onBeforeCompile(pt,x),wt=yt.acquireProgram(pt,gt),St.set(gt,wt),B.uniforms=pt.uniforms;const xt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(xt.clippingPlanes=Q.uniform),il(b,pt),B.needsLights=Lh(b),B.lightsStateVersion=rt,B.needsLights&&(xt.ambientLightColor.value=U.state.ambient,xt.lightProbe.value=U.state.probe,xt.directionalLights.value=U.state.directional,xt.directionalLightShadows.value=U.state.directionalShadow,xt.spotLights.value=U.state.spot,xt.spotLightShadows.value=U.state.spotShadow,xt.rectAreaLights.value=U.state.rectArea,xt.ltc_1.value=U.state.rectAreaLTC1,xt.ltc_2.value=U.state.rectAreaLTC2,xt.pointLights.value=U.state.point,xt.pointLightShadows.value=U.state.pointShadow,xt.hemisphereLights.value=U.state.hemi,xt.directionalShadowMap.value=U.state.directionalShadowMap,xt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,xt.spotShadowMap.value=U.state.spotShadowMap,xt.spotLightMatrix.value=U.state.spotLightMatrix,xt.spotLightMap.value=U.state.spotLightMap,xt.pointShadowMap.value=U.state.pointShadowMap,xt.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=wt,B.uniformsList=null,wt}function nl(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=Sr.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function il(b,I){const k=Pt.get(b);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function Rh(b,I,k,B,U){I.isScene!==!0&&(I=Vt),w.resetTextureUnits();const tt=I.fog,rt=B.isMeshStandardMaterial?I.environment:null,pt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ei,gt=(B.isMeshStandardMaterial?O:y).get(B.envMap||rt),St=B.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,wt=!!k.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),xt=!!k.morphAttributes.position,ee=!!k.morphAttributes.normal,oe=!!k.morphAttributes.color;let ge=jn;B.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ge=x.toneMapping);const $e=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Jt=$e!==void 0?$e.length:0,Mt=Pt.get(B),Ce=m.state.lights;if($===!0&&(Z===!0||b!==W)){const je=b===W&&B.id===C;Q.setState(B,b,je)}let jt=!1;B.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==Ce.state.version||Mt.outputColorSpace!==pt||U.isBatchedMesh&&Mt.batching===!1||!U.isBatchedMesh&&Mt.batching===!0||U.isBatchedMesh&&Mt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Mt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Mt.instancing===!1||!U.isInstancedMesh&&Mt.instancing===!0||U.isSkinnedMesh&&Mt.skinning===!1||!U.isSkinnedMesh&&Mt.skinning===!0||U.isInstancedMesh&&Mt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Mt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Mt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Mt.instancingMorph===!1&&U.morphTexture!==null||Mt.envMap!==gt||B.fog===!0&&Mt.fog!==tt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Q.numPlanes||Mt.numIntersection!==Q.numIntersection)||Mt.vertexAlphas!==St||Mt.vertexTangents!==wt||Mt.morphTargets!==xt||Mt.morphNormals!==ee||Mt.morphColors!==oe||Mt.toneMapping!==ge||Mt.morphTargetsCount!==Jt)&&(jt=!0):(jt=!0,Mt.__version=B.version);let rn=Mt.currentProgram;jt===!0&&(rn=Bs(B,I,U));let Ei=!1,Xe=!1,Vr=!1;const ve=rn.getUniforms(),Hn=Mt.uniforms;if(At.useProgram(rn.program)&&(Ei=!0,Xe=!0,Vr=!0),B.id!==C&&(C=B.id,Xe=!0),Ei||W!==b){Xt.reverseDepthBuffer?(mt.copy(b.projectionMatrix),Fu(mt),Ou(mt),ve.setValue(R,"projectionMatrix",mt)):ve.setValue(R,"projectionMatrix",b.projectionMatrix),ve.setValue(R,"viewMatrix",b.matrixWorldInverse);const je=ve.map.cameraPosition;je!==void 0&&je.setValue(R,Dt.setFromMatrixPosition(b.matrixWorld)),Xt.logarithmicDepthBuffer&&ve.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ve.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,Xe=!0,Vr=!0)}if(U.isSkinnedMesh){ve.setOptional(R,U,"bindMatrix"),ve.setOptional(R,U,"bindMatrixInverse");const je=U.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),ve.setValue(R,"boneTexture",je.boneTexture,w))}U.isBatchedMesh&&(ve.setOptional(R,U,"batchingTexture"),ve.setValue(R,"batchingTexture",U._matricesTexture,w),ve.setOptional(R,U,"batchingIdTexture"),ve.setValue(R,"batchingIdTexture",U._indirectTexture,w),ve.setOptional(R,U,"batchingColorTexture"),U._colorsTexture!==null&&ve.setValue(R,"batchingColorTexture",U._colorsTexture,w));const Wr=k.morphAttributes;if((Wr.position!==void 0||Wr.normal!==void 0||Wr.color!==void 0)&&Rt.update(U,k,rn),(Xe||Mt.receiveShadow!==U.receiveShadow)&&(Mt.receiveShadow=U.receiveShadow,ve.setValue(R,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Hn.envMap.value=gt,Hn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&I.environment!==null&&(Hn.envMapIntensity.value=I.environmentIntensity),Xe&&(ve.setValue(R,"toneMappingExposure",x.toneMappingExposure),Mt.needsLights&&Ph(Hn,Vr),tt&&B.fog===!0&&nt.refreshFogUniforms(Hn,tt),nt.refreshMaterialUniforms(Hn,B,j,H,m.state.transmissionRenderTarget[b.id]),Sr.upload(R,nl(Mt),Hn,w)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Sr.upload(R,nl(Mt),Hn,w),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ve.setValue(R,"center",U.center),ve.setValue(R,"modelViewMatrix",U.modelViewMatrix),ve.setValue(R,"normalMatrix",U.normalMatrix),ve.setValue(R,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const je=B.uniformsGroups;for(let $r=0,Dh=je.length;$r<Dh;$r++){const sl=je[$r];D.update(sl,rn),D.bind(sl,rn)}}return rn}function Ph(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Lh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,I,k){Pt.get(b.texture).__webglTexture=I,Pt.get(b.depthTexture).__webglTexture=k;const B=Pt.get(b);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=k===void 0,B.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){const k=Pt.get(b);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,k=0){A=b,L=I,T=k;let B=!0,U=null,tt=!1,rt=!1;if(b){const gt=Pt.get(b);if(gt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(R.FRAMEBUFFER,null),B=!1;else if(gt.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(gt.__hasExternalTextures)w.rebindTextures(b,Pt.get(b.texture).__webglTexture,Pt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const xt=b.depthTexture;if(gt.__boundDepthTexture!==xt){if(xt!==null&&Pt.has(xt)&&(b.width!==xt.image.width||b.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const St=b.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(rt=!0);const wt=Pt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(wt[I])?U=wt[I][k]:U=wt[I],tt=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?U=Pt.get(b).__webglMultisampledFramebuffer:Array.isArray(wt)?U=wt[k]:U=wt,g.copy(b.viewport),M.copy(b.scissor),N=b.scissorTest}else g.copy(ct).multiplyScalar(j).floor(),M.copy(_t).multiplyScalar(j).floor(),N=qt;if(At.bindFramebuffer(R.FRAMEBUFFER,U)&&B&&At.drawBuffers(b,U),At.viewport(g),At.scissor(M),At.setScissorTest(N),tt){const gt=Pt.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+I,gt.__webglTexture,k)}else if(rt){const gt=Pt.get(b.texture),St=I||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,gt.__webglTexture,k||0,St)}C=-1},this.readRenderTargetPixels=function(b,I,k,B,U,tt,rt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&rt!==void 0&&(pt=pt[rt]),pt){At.bindFramebuffer(R.FRAMEBUFFER,pt);try{const gt=b.texture,St=gt.format,wt=gt.type;if(!Xt.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-B&&k>=0&&k<=b.height-U&&R.readPixels(I,k,B,U,It.convert(St),It.convert(wt),tt)}finally{const gt=A!==null?Pt.get(A).__webglFramebuffer:null;At.bindFramebuffer(R.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(b,I,k,B,U,tt,rt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&rt!==void 0&&(pt=pt[rt]),pt){const gt=b.texture,St=gt.format,wt=gt.type;if(!Xt.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-B&&k>=0&&k<=b.height-U){At.bindFramebuffer(R.FRAMEBUFFER,pt);const xt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,xt),R.bufferData(R.PIXEL_PACK_BUFFER,tt.byteLength,R.STREAM_READ),R.readPixels(I,k,B,U,It.convert(St),It.convert(wt),0);const ee=A!==null?Pt.get(A).__webglFramebuffer:null;At.bindFramebuffer(R.FRAMEBUFFER,ee);const oe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Nu(R,oe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,xt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,tt),R.deleteBuffer(xt),R.deleteSync(oe),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,k=0){b.isTexture!==!0&&(Mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1]);const B=Math.pow(2,-k),U=Math.floor(b.image.width*B),tt=Math.floor(b.image.height*B),rt=I!==null?I.x:0,pt=I!==null?I.y:0;w.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,k,0,0,rt,pt,U,tt),At.unbindTexture()},this.copyTextureToTexture=function(b,I,k=null,B=null,U=0){b.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1],I=arguments[2],U=arguments[3]||0,k=null);let tt,rt,pt,gt,St,wt;k!==null?(tt=k.max.x-k.min.x,rt=k.max.y-k.min.y,pt=k.min.x,gt=k.min.y):(tt=b.image.width,rt=b.image.height,pt=0,gt=0),B!==null?(St=B.x,wt=B.y):(St=0,wt=0);const xt=It.convert(I.format),ee=It.convert(I.type);w.setTexture2D(I,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,I.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,I.unpackAlignment);const oe=R.getParameter(R.UNPACK_ROW_LENGTH),ge=R.getParameter(R.UNPACK_IMAGE_HEIGHT),$e=R.getParameter(R.UNPACK_SKIP_PIXELS),Jt=R.getParameter(R.UNPACK_SKIP_ROWS),Mt=R.getParameter(R.UNPACK_SKIP_IMAGES),Ce=b.isCompressedTexture?b.mipmaps[U]:b.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,Ce.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ce.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,pt),R.pixelStorei(R.UNPACK_SKIP_ROWS,gt),b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,U,St,wt,tt,rt,xt,ee,Ce.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,U,St,wt,Ce.width,Ce.height,xt,Ce.data):R.texSubImage2D(R.TEXTURE_2D,U,St,wt,tt,rt,xt,ee,Ce),R.pixelStorei(R.UNPACK_ROW_LENGTH,oe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ge),R.pixelStorei(R.UNPACK_SKIP_PIXELS,$e),R.pixelStorei(R.UNPACK_SKIP_ROWS,Jt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Mt),U===0&&I.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),At.unbindTexture()},this.copyTextureToTexture3D=function(b,I,k=null,B=null,U=0){b.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,B=arguments[1]||null,b=arguments[2],I=arguments[3],U=arguments[4]||0);let tt,rt,pt,gt,St,wt,xt,ee,oe;const ge=b.isCompressedTexture?b.mipmaps[U]:b.image;k!==null?(tt=k.max.x-k.min.x,rt=k.max.y-k.min.y,pt=k.max.z-k.min.z,gt=k.min.x,St=k.min.y,wt=k.min.z):(tt=ge.width,rt=ge.height,pt=ge.depth,gt=0,St=0,wt=0),B!==null?(xt=B.x,ee=B.y,oe=B.z):(xt=0,ee=0,oe=0);const $e=It.convert(I.format),Jt=It.convert(I.type);let Mt;if(I.isData3DTexture)w.setTexture3D(I,0),Mt=R.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)w.setTexture2DArray(I,0),Mt=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,I.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,I.unpackAlignment);const Ce=R.getParameter(R.UNPACK_ROW_LENGTH),jt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),rn=R.getParameter(R.UNPACK_SKIP_PIXELS),Ei=R.getParameter(R.UNPACK_SKIP_ROWS),Xe=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ge.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ge.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,gt),R.pixelStorei(R.UNPACK_SKIP_ROWS,St),R.pixelStorei(R.UNPACK_SKIP_IMAGES,wt),b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Mt,U,xt,ee,oe,tt,rt,pt,$e,Jt,ge.data):I.isCompressedArrayTexture?R.compressedTexSubImage3D(Mt,U,xt,ee,oe,tt,rt,pt,$e,ge.data):R.texSubImage3D(Mt,U,xt,ee,oe,tt,rt,pt,$e,Jt,ge),R.pixelStorei(R.UNPACK_ROW_LENGTH,Ce),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,jt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,rn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ei),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xe),U===0&&I.generateMipmaps&&R.generateMipmap(Mt),At.unbindTexture()},this.initRenderTarget=function(b){Pt.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),At.unbindTexture()},this.resetState=function(){L=0,T=0,A=null,At.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Do?"display-p3":"srgb",e.unpackColorSpace=Qt.workingColorSpace===Or?"display-p3":"srgb"}}class ko{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new ko(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kg extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Jg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vo,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const De=new P;class Ir{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ir(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ah extends as{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bi;const fs=new P,zi=new P,Hi=new P,Gi=new it,ps=new it,oh=new he,or=new P,ms=new P,lr=new P,Ql=new it,Ma=new it,tc=new it;class jg extends Ae{constructor(t=new ah){if(super(),this.isSprite=!0,this.type="Sprite",Bi===void 0){Bi=new Ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jg(e,5);Bi.setIndex([0,1,2,0,2,3]),Bi.setAttribute("position",new Ir(n,3,0,!1)),Bi.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=Bi,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zi.setFromMatrixScale(this.matrixWorld),oh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zi.multiplyScalar(-Hi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;cr(or.set(-.5,-.5,0),Hi,a,zi,i,r),cr(ms.set(.5,-.5,0),Hi,a,zi,i,r),cr(lr.set(.5,.5,0),Hi,a,zi,i,r),Ql.set(0,0),Ma.set(1,0),tc.set(1,1);let o=t.ray.intersectTriangle(or,ms,lr,!1,fs);if(o===null&&(cr(ms.set(-.5,.5,0),Hi,a,zi,i,r),Ma.set(0,1),o=t.ray.intersectTriangle(or,lr,ms,!1,fs),o===null))return;const l=t.ray.origin.distanceTo(fs);l<t.near||l>t.far||e.push({distance:l,point:fs.clone(),uv:tn.getInterpolation(fs,or,ms,lr,Ql,Ma,tc,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function cr(s,t,e,n,i,r){Gi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ps.x=r*Gi.x-i*Gi.y,ps.y=i*Gi.x+r*Gi.y):ps.copy(Gi),s.copy(t),s.x+=ps.x,s.y+=ps.y,s.applyMatrix4(oh)}class br extends Fe{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new it:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],r=[],a=[],o=new P,l=new he;for(let f=0;f<=t;f++){const _=f/t;i[f]=this.getTangentAt(_,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Te(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Te(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),a[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bo extends yn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zg extends Bo{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zo(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const hr=new P,Sa=new zo,ba=new zo,Ea=new zo;class Qg extends yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(hr.subVectors(i[0],i[1]).add(i[0]),c=hr);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(hr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=hr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),Sa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,v,m),ba.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,v,m),Ea.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,v,m)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ba.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ea.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Sa.calc(l),ba.calc(l),Ea.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ec(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function t0(s,t){const e=1-s;return e*e*t}function e0(s,t){return 2*(1-s)*s*t}function n0(s,t){return s*s*t}function Es(s,t,e,n){return t0(s,t)+e0(s,e)+n0(s,n)}function i0(s,t){const e=1-s;return e*e*e*t}function s0(s,t){const e=1-s;return 3*e*e*s*t}function r0(s,t){return 3*(1-s)*s*s*t}function a0(s,t){return s*s*s*t}function ws(s,t,e,n,i){return i0(s,t)+s0(s,e)+r0(s,n)+a0(s,i)}class lh extends yn{constructor(t=new it,e=new it,n=new it,i=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new it){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ws(t,i.x,r.x,a.x,o.x),ws(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class o0 extends yn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ws(t,i.x,r.x,a.x,o.x),ws(t,i.y,r.y,a.y,o.y),ws(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ch extends yn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class l0 extends yn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hh extends yn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Es(t,i.x,r.x,a.x),Es(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c0 extends yn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Es(t,i.x,r.x,a.x),Es(t,i.y,r.y,a.y),Es(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uh extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(ec(o,l.x,c.x,h.x,u.x),ec(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new it().fromArray(i))}return this}}var nc=Object.freeze({__proto__:null,ArcCurve:Zg,CatmullRomCurve3:Qg,CubicBezierCurve:lh,CubicBezierCurve3:o0,EllipseCurve:Bo,LineCurve:ch,LineCurve3:l0,QuadraticBezierCurve:hh,QuadraticBezierCurve3:c0,SplineCurve:uh});class h0 extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new nc[i.type]().fromJSON(i))}return this}}class u0 extends h0{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ch(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new hh(this.currentPoint.clone(),new it(t,e),new it(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new lh(this.currentPoint.clone(),new it(t,e),new it(n,i),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new uh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Bo(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ho extends Ve{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Te(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,d=new it,f=new P,_=new P,v=new P;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(_)}for(let S=0;S<=e;S++){const x=n+S*h*i,E=Math.sin(x),L=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*E,u.y=t[T].y,u.z=t[T].x*L,a.push(u.x,u.y,u.z),d.x=S/e,d.y=T/(t.length-1),o.push(d.x,d.y);const A=l[3*T+0]*E,C=l[3*T+1],W=l[3*T+0]*L;c.push(A,C,W)}}for(let S=0;S<e;S++)for(let x=0;x<t.length-1;x++){const E=x+S*t.length,L=E,T=E+t.length,A=E+t.length+1,C=E+1;r.push(L,T,C),r.push(A,C,T)}this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.points,t.segments,t.phiStart,t.phiLength)}}class Ts extends Ho{constructor(t=1,e=1,n=4,i=8){const r=new u0;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Ts(t.radius,t.length,t.capSegments,t.radialSegments)}}class Go extends Ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new P,h=new it;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ke extends Ve{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let _=0;const v=[],m=n/2;let p=0;S(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function S(){const E=new P,L=new P;let T=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const W=[],g=C/r,M=g*(e-t)+t;for(let N=0;N<=i;N++){const F=N/i,z=F*l+o,K=Math.sin(z),H=Math.cos(z);L.x=M*K,L.y=-g*n+m,L.z=M*H,u.push(L.x,L.y,L.z),E.set(K,A,H).normalize(),d.push(E.x,E.y,E.z),f.push(F,1-g),W.push(_++)}v.push(W)}for(let C=0;C<i;C++)for(let W=0;W<r;W++){const g=v[W][C],M=v[W+1][C],N=v[W+1][C+1],F=v[W][C+1];t>0&&(h.push(g,M,F),T+=3),e>0&&(h.push(M,N,F),T+=3)}c.addGroup(p,T,0),p+=T}function x(E){const L=_,T=new it,A=new P;let C=0;const W=E===!0?t:e,g=E===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*g,0),d.push(0,g,0),f.push(.5,.5),_++;const M=_;for(let N=0;N<=i;N++){const z=N/i*l+o,K=Math.cos(z),H=Math.sin(z);A.x=W*H,A.y=m*g,A.z=W*K,u.push(A.x,A.y,A.z),d.push(0,g,0),T.x=K*.5+.5,T.y=H*.5*g+.5,f.push(T.x,T.y),_++}for(let N=0;N<i;N++){const F=L+N,z=M+N;E===!0?h.push(z,z+1,F):h.push(z+1,z,F),C+=3}c.addGroup(p,C,E===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vo extends Ke{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Vo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Br extends Ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const x=new P,E=new P,L=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],E),f(e[T+2],L),l(x,E,L,S)}function l(S,x,E,L){const T=L+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const W=S.clone().lerp(E,C/T),g=x.clone().lerp(E,C/T),M=T-C;for(let N=0;N<=M;N++)N===0&&C===T?A[C][N]=W:A[C][N]=W.clone().lerp(g,N/M)}for(let C=0;C<T;C++)for(let W=0;W<2*(T-C)-1;W++){const g=Math.floor(W/2);W%2===0?(d(A[C][g+1]),d(A[C+1][g]),d(A[C][g])):(d(A[C][g+1]),d(A[C+1][g+1]),d(A[C+1][g]))}}function c(S){const x=new P;for(let E=0;E<r.length;E+=3)x.x=r[E+0],x.y=r[E+1],x.z=r[E+2],x.normalize().multiplyScalar(S),r[E+0]=x.x,r[E+1]=x.y,r[E+2]=x.z}function h(){const S=new P;for(let x=0;x<r.length;x+=3){S.x=r[x+0],S.y=r[x+1],S.z=r[x+2];const E=m(S)/2/Math.PI+.5,L=p(S)/Math.PI+.5;a.push(E,1-L)}_(),u()}function u(){for(let S=0;S<a.length;S+=6){const x=a[S+0],E=a[S+2],L=a[S+4],T=Math.max(x,E,L),A=Math.min(x,E,L);T>.9&&A<.1&&(x<.2&&(a[S+0]+=1),E<.2&&(a[S+2]+=1),L<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,x){const E=S*3;x.x=t[E+0],x.y=t[E+1],x.z=t[E+2]}function _(){const S=new P,x=new P,E=new P,L=new P,T=new it,A=new it,C=new it;for(let W=0,g=0;W<r.length;W+=9,g+=6){S.set(r[W+0],r[W+1],r[W+2]),x.set(r[W+3],r[W+4],r[W+5]),E.set(r[W+6],r[W+7],r[W+8]),T.set(a[g+0],a[g+1]),A.set(a[g+2],a[g+3]),C.set(a[g+4],a[g+5]),L.copy(S).add(x).add(E).divideScalar(3);const M=m(L);v(T,g+0,S,M),v(A,g+2,x,M),v(C,g+4,E,M)}}function v(S,x,E,L){L<0&&S.x===1&&(a[x]=S.x-1),E.x===0&&E.z===0&&(a[x]=L/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.vertices,t.indices,t.radius,t.details)}}class Wo extends Br{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wo(t.radius,t.detail)}}class $o extends Br{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $o(t.radius,t.detail)}}class Xo extends Ve{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new P,_=new it;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const S=p+m,x=S,E=S+n+1,L=S+n+2,T=S+1;o.push(x,E,T),o.push(E,L,T)}}this.setIndex(o),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Kn extends Ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],_=[],v=[],m=[];for(let p=0;p<=n;p++){const S=[],x=p/n;let E=0;p===0&&a===0?E=.5/e:p===n&&l===Math.PI&&(E=-.5/e);for(let L=0;L<=e;L++){const T=L/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+x*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+E,1-x),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const x=h[p][S+1],E=h[p][S],L=h[p+1][S],T=h[p+1][S+1];(p!==0||a>0)&&f.push(x,E,T),(p!==n-1||l<Math.PI)&&f.push(E,L,T)}this.setIndex(f),this.setAttribute("position",new ue(_,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class de extends as{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dh extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class d0 extends dh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wa=new he,ic=new P,sc=new P;class f0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ic.setFromMatrixPosition(t.matrixWorld),e.position.copy(ic),sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sc),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class p0 extends f0{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class m0 extends dh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new p0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class g0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=rc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=rc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function rc(){return performance.now()}const ac=new he;class fh{constructor(t,e,n=0,i=1/0){this.ray=new Xc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new No,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ac.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ac),this}intersectObject(t,e=!0,n=[]){return xo(t,this,n,e),n.sort(oc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)xo(t[i],this,n,e);return n.sort(oc),n}}function oc(s,t){return s.distance-t.distance}function xo(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)xo(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eo);const lc="v2.2 web playtest",Ps=["#4d3020","#734a30","#946645","#b8855c","#ddb08f","#f2cdb0"],Xi=["#141010","#4d2e14","#bf8c40","#80191a","#d9d9d9"],cc=["Short","Afro","Long","Buzz"],Ls=[{id:"royal",name:"DEGESH Royal Blue",suit:"#1a38d9",piping:"#ffffff",price:0,rep:0},{id:"black",name:"DEGESH Jet Black",suit:"#121214",piping:"#ffffff",price:3500,rep:3},{id:"cream",name:"DEGESH Cream",suit:"#ede3cc",piping:"#262626",price:4500,rep:4},{id:"forest",name:"DEGESH Forest",suit:"#215933",piping:"#f2d966",price:5e3,rep:5},{id:"red",name:"DEGESH Red Drop (limited)",suit:"#b8141a",piping:"#ffffff",price:8e3,rep:8}],Dn=[{id:"halls",name:"Halls (shared flat)",rent:14e3,sleepStress:-10},{id:"studio",name:"Studio flat",rent:19e3,sleepStress:-22,deposit:15e3}],ur={LoanDrop:{income:!0,max:3e5,cap:3e5},JobWage:{income:!0,max:1e4,cap:2e4},HustleProfit:{income:!0,max:15e3,cap:3e4},Business:{income:!0,max:2e4,cap:4e4},MissionReward:{income:!0,max:2e4,cap:4e4},Food:{income:!1,max:2e3},Rent:{income:!1,max:1e5},Social:{income:!1,max:5e3},Fine:{income:!1,max:1e4},Shop:{income:!1,max:2e4},Grant:{income:!0,max:2e4,cap:2e4},Gift:{income:!0,max:5e3,cap:5e3},Invest:{income:!1,max:5e5}},_0=5e3,dr=15e4,Ji=[{day:1,start:9,hours:2,module:"Intro to Uni Life"},{day:2,start:11,hours:2,module:"Academic Writing"},{day:3,start:10,hours:2,module:"Group Project Lab"},{day:4,start:14,hours:2,module:"Statistics"},{day:5,start:9,hours:2,module:"Seminar"}],xi={Lecture:{name:"Attend your lecture",hours:2,needsLecture:!0,stats:{grades:6,energy:-10,stress:2},done:"You made it to the lecture. Grades +6"},LibraryStudy:{name:"Study in the library (2h)",hours:2,open:[8,23],stats:{grades:3,energy:-10,stress:4},done:"Two hours of revision. Grades +3"},SUHangout:{name:"Hang out at the SU bar",hours:2,open:[12,24],stats:{energy:-8,rep:6,stress:-10},money:{type:"Social",amount:1200},done:"Good night with the flat. Rep +6, Stress -10"},JoinSociety:{name:"Sign up to a society",hours:1,open:[12,20],perDay:1,stats:{rep:5,stress:-4},money:{type:"Social",amount:500},done:"Signed up to the Afrobeats Dance Society. Rep +5"},Gym:{name:"Work out",hours:1,open:[6,22],perDay:1,stats:{energy:-12,rep:1,stress:-15},money:{type:"Shop",amount:300},done:"Good session. Stress -15"},BakeryShift:{name:"Work a bakery shift (4h)",hours:4,open:[6,20],perDay:1,stats:{energy:-20,stress:5},money:{type:"JobWage",amount:5e3},done:"Shift done. +£50"},MealDeal:{name:"Grab a meal deal",hours:.25,open:[7,23],perDay:3,stats:{energy:15},money:{type:"Food",amount:400},done:"Meal deal secured. Energy +15"},PartySupplies:{name:"Buy party supplies",hours:.25,open:[8,23],perDay:1,money:{type:"Shop",amount:1500},done:"Crisps, cups and a speaker. Sorted."},DegeshShift:{name:"Work a DEGESH pop-up shift (3h)",hours:3,open:[10,19],perDay:1,stats:{energy:-15,rep:4,stress:3},money:{type:"JobWage",amount:4e3},done:"Shift at the DEGESH pop-up done. +£40, Rep +4"},TrainerFlip:{name:"Flip a pair of trainers",hours:1,open:[10,20],perDay:1,stats:{rep:2,stress:6},money:{type:"HustleProfit",amount:3500},done:"Sold them on. +£35 profit",fail:{chance:.25,money:{type:"Shop",amount:3e3},stats:{rep:-4,stress:10},text:"They were fakes. -£30 and your Rep takes a hit."}},HostParty:{name:"Host a flat party",hours:3,open:[20,24],perDay:1,stats:{energy:-20,rep:15,stress:-15,heat:20},done:"The flat party went off. Rep +15, Heat +20",fail:{chance:.25,stats:{stress:10,heat:35},text:"Noise complaint. Security shut it down. Heat +35"}},PrankRivals:{name:"Prank the rival flat",hours:.5,open:[18,24],perDay:1,stats:{energy:-5,rep:8,stress:-5,heat:25},done:"Clingfilmed their kitchen door. Rep +8, Heat +25",fail:{chance:.3,stats:{rep:-4,stress:8,heat:45},text:"Caught in the act. Security have your name. Heat +45"}},Coursework:{name:"Work on your coursework (2h)",hours:2,open:[8,23],needsAssignment:!0,tags:["LibraryStudy"],stats:{energy:-10,stress:5},done:"Coursework session done."},Revise:{name:"Revise for exams (2h)",hours:2,open:[8,23],needsRevision:!0,tags:["LibraryStudy"],stats:{grades:2,energy:-10,stress:6},done:"Revision session done. Grades +2"},LibraryJob:{name:"Library assistant shift (2h)",hours:2,open:[9,21],perDay:1,stats:{energy:-8,rep:1},money:{type:"JobWage",amount:2800},done:"Shelves stacked. +£28"},CanteenBreakfast:{name:"Full English breakfast",hours:.5,open:[7,11],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-2},money:{type:"Food",amount:350},done:"Proper breakfast. Energy +25"},CanteenLunch:{name:"Hot lunch: jollof rice and chicken",hours:.5,open:[11,15],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-3},money:{type:"Food",amount:450},done:"Jollof was elite today. Energy +25"},CanteenDinner:{name:"Dinner: pasta bake",hours:.5,open:[17,21],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-2},money:{type:"Food",amount:400},done:"Fed. Energy +25"},CanteenShift:{name:"Canteen shift (3h)",hours:3,open:[11,20],perDay:1,stats:{energy:-15,stress:4},money:{type:"JobWage",amount:4500},done:"Served 200 portions of chips. +£45"},Wellbeing:{name:"Talk to the wellbeing team",hours:1,open:[9,17],perDay:1,stats:{stress:-25},done:"That helped. Stress -25"},Careers:{name:"CV workshop with careers",hours:1,open:[10,16],perDay:1,stats:{rep:3,grades:1,energy:-4},done:"Your CV looks sharp now. Rep +3"},Football:{name:"Five-a-side football",hours:1.5,open:[16,22],perDay:1,stats:{energy:-15,rep:4,stress:-18},money:{type:"Social",amount:300},done:"Bagged a hat-trick (allegedly). Rep +4, Stress -18"},TeamTraining:{name:"Train with the uni team",hours:1.5,open:[7,10],perDay:1,stats:{energy:-12,rep:3,stress:-8},done:"Early training done. Rep +3"},SitExam:{name:"Sit your exam (2h)",hours:2,needsExam:!0,stats:{energy:-12,stress:8},done:"Exam done. Pens down."},TownRestaurant:{name:"Waiter shift at a restaurant (5h incl. bus)",hours:5,open:[12,19],perDay:1,tags:["Town"],stats:{energy:-25,stress:6},money:{type:"JobWage",amount:7e3},done:"Good tips tonight. +£70"},Club:{name:"Night out at a club (4h incl. bus)",hours:4,open:[21,24],perDay:1,tags:["Town"],stats:{energy:-25,rep:12,stress:-15,heat:5},money:{type:"Social",amount:2500},done:"What a night. Rep +12",fail:{chance:.15,money:{type:"Social",amount:2e3},stats:{stress:8},text:"You lost your card in the club and paid for a taxi home. -£20"}},Cinema:{name:"Cinema trip (3h incl. bus)",hours:3,open:[12,23],perDay:1,tags:["Town"],stats:{energy:-6,stress:-18,rep:2},money:{type:"Social",amount:1100},done:"Good film. Stress -18"},ChickenShop:{name:"Late-night chicken and chips (1h incl. bus)",hours:1,open:[18,24],perDay:2,tags:["Town"],stats:{energy:20,stress:-3},money:{type:"Food",amount:550},done:"Wings and chips. Energy +20"},Bowling:{name:"Bowling with the flat (2.5h incl. bus)",hours:2.5,open:[14,24],perDay:1,tags:["Town"],stats:{energy:-8,rep:4,stress:-12},money:{type:"Social",amount:1200},done:"Strike! Rep +4, Stress -12"},Market:{name:"Big food shop at the market (2h incl. bus)",hours:2,open:[8,19],perDay:1,tags:["Town"],stats:{energy:30,stress:-4},money:{type:"Food",amount:1800},done:"Fridge stocked. Energy +30"}},me=[{id:"halls",name:"Halls",x:-28,z:-24,w:20,d:12,h:9,colour:"#a35a44",roof:"#5b3a33",door:[-28,-15],actions:["Sleep","HostParty","Housing"],blurb:"Home. Sleep, host parties, sort your accommodation."},{id:"lecture",name:"Lecture Block",x:28,z:-24,w:26,d:14,h:13,colour:"#b8bcc2",roof:"#6d737a",door:[28,-14.5],actions:["Lecture"],blurb:"Your lectures. Check the timetable on your phone."},{id:"su",name:"Students' Union",x:-28,z:24,w:18,d:14,h:7,colour:"#6e4ba6",roof:"#3e2a63",door:[-28,15.5],actions:["SUHangout","JoinSociety"],blurb:"The SU bar and the societies stall."},{id:"gym",name:"Uni Gym",x:-8,z:26,w:10,d:8,h:6,colour:"#3f8a99",roof:"#25525c",door:[-8,20.5],actions:["Gym"],blurb:"The cheapest way to de-stress."},{id:"bakery",name:"Bakery",x:13,z:25,w:8,d:8,h:5,colour:"#e0c08f",roof:"#9a5b34",door:[13,19.5],actions:["BakeryShift"],blurb:"Hiring. £50 a shift."},{id:"shop",name:"Corner Shop",x:24,z:25,w:8,d:8,h:5,colour:"#d9d2bf",roof:"#2f6b46",door:[24,19.5],actions:["MealDeal","PartySupplies"],blurb:"Meal deals and party supplies."},{id:"degesh",name:"DEGESH Pop-up",x:35,z:25,w:9,d:8,h:5,colour:"#1a38d9",roof:"#0e1a66",door:[35,19.5],actions:["DegeshShop","DegeshShift","TrainerFlip"],blurb:"Fresh fits, shifts and the resale table."},{id:"hub",name:"Hustle Hub",x:47,z:25,w:9,d:8,h:6,colour:"#f2b630",roof:"#7a5410",door:[47,19.5],actions:["Businesses"],blurb:"Buy businesses and property that pay you every day."},{id:"library",name:"Library",x:-9.5,z:-26,w:9,d:8,h:9,colour:"#8a5a3b",roof:"#4a2e1f",door:[-9.5,-21.5],actions:["LibraryStudy","Coursework","Revise","LibraryJob"],blurb:"Study, coursework, revision. Quiet please."},{id:"canteen",name:"Canteen",x:-28,z:-46,w:16,d:10,h:6,colour:"#d07a3a",roof:"#7a3d17",door:[-28,-40.5],pathZ:-37,actions:["CanteenBreakfast","CanteenLunch","CanteenDinner","CanteenShift"],blurb:"Cheap hot food three times a day. Hiring too."},{id:"services",name:"Student Services",x:-6,z:-46,w:12,d:9,h:8,colour:"#3d7bd9",roof:"#1f4380",door:[-6,-41],pathZ:-37,actions:["Wellbeing","Careers","Hardship"],blurb:"Wellbeing, careers, and money help."},{id:"sports",name:"Sports Hall",x:26,z:-47,w:22,d:12,h:9,colour:"#4f5a66",roof:"#2a3038",door:[26,-40.5],pathZ:-37,actions:["Football","TeamTraining","SitExam"],blurb:"Five-a-side, team training, and the exam hall in week 4."},{id:"bus",name:"Bus Stop",x:52,z:-7.5,w:6,d:2.4,h:4.4,colour:"#2b2f36",roof:"#c8102e",door:[52,-4.6],actions:["Town"],blurb:"Buses into town: jobs, clubs, cinema and the market."},{id:"flat4b",name:"Flat 4B (rivals)",x:8,z:-27,w:8,d:8,h:7,colour:"#8d9a72",roof:"#4a523b",door:[8,-21.5],actions:["PrankRivals"],blurb:"They keep nicking your milk."}],hc=[0,-8],Er={id:"town",name:"Town centre",blurb:"You took the bus into town.",actions:["TownRestaurant","Club","Cinema","Bowling","ChickenShop","Market","Barber"],door:[52,-4.6],virtual:!0},Ms=[{id:"snack",name:"Campus snack stall",price:25e3,perDay:2e3,needRep:0,blurb:"Crisps and energy drinks outside the library."},{id:"rack",name:"DEGESH resale rack",price:6e4,perDay:4500,needRep:20,blurb:"Your own rail at the pop-up."},{id:"repair",name:"Phone repair stand",price:9e4,perDay:6e3,needRep:30,blurb:"Cracked screens are everywhere."},{id:"house",name:"Student house (buy-to-let)",price:4e5,perDay:7e3,needRep:50,blurb:"The long game. Five rooms, always full."}],Lt=(s,t,e=1)=>({text:s,id:t,count:e}),Mo=[{title:"Freshers' Week",intro:"Survive day one: get to class, get fed, get paid, make friends.",reward:{money:5e3,rep:10},done:"Freshers' Week survived. Welcome to uni.",steps:[Lt("Attend your first lecture (Lecture Block, Mon 09:00)","Lecture"),Lt("Grab a meal deal at the Corner Shop","MealDeal"),Lt("Work a shift at the Bakery","BakeryShift"),Lt("Meet people at the SU bar (after 12:00)","SUHangout"),Lt("Sleep in Halls (after 20:00)","Sleep")]},{title:"Get Connected",intro:"Your phone is your lifeline at uni. Mum wants an update and you need some mates.",reward:{money:2e3,rep:6},done:"Connected. Your phone is buzzing now.",steps:[Lt("Open your phone and reply to Mum","TextMum"),Lt("Eat a proper meal at the Canteen (north side)","CanteenMeal"),Lt("Chat to a student, then text them from the Friends app","FriendText"),Lt("Post on Campusgram (phone)","Post")]},{title:"The Group Project",intro:"You've been put in a group of three. The other two have gone quiet. Carry it.",reward:{money:2e3,rep:5,grades:8},done:"Group project submitted. You did all of it. Grades +8",steps:[Lt("Prep the project in the library","LibraryStudy",2),Lt("Turn up to Group Project Lab (Wed 10:00)","Lecture:Group Project Lab"),Lt("Present it at the Seminar (Fri 09:00)","Lecture:Seminar")]},{title:"Flat Wars",intro:"The flat next door keeps nicking your milk. Time to respond.",reward:{rep:15},done:"Flat Wars won. Your flat is legendary.",steps:[Lt("Prank Flat 4B (after 18:00, one a night)","PrankRivals",2),Lt("Celebrate at the SU bar","SUHangout"),Lt("Lie low and sleep it off","Sleep")]},{title:"The Hustle",intro:"Rent comes out every Monday. Get your money up.",reward:{money:3e3,rep:5},done:"Bills paid, bag secured.",steps:[Lt("Work bakery shifts","BakeryShift",2),Lt("Flip trainers at the DEGESH Pop-up","TrainerFlip"),Lt("Buy your first business at the Hustle Hub","BuyBusiness")]},{title:"Society Fair",intro:"Every society wants your £5. Pick one and actually turn up.",reward:{rep:10},done:"You've got a society now. People know your name.",steps:[Lt("Sign up at the Students' Union (12:00-20:00)","JoinSociety"),Lt("Chat to students around campus (tap them)","Chat",3),Lt("Go to the society social at the SU bar","SUHangout")]},{title:"Deadline Week",intro:"Your first essay is due. You haven't started. Classic.",reward:{grades:10},done:"Essay submitted at 23:59. Grades +10",steps:[Lt("Write the essay in the library","LibraryStudy",3),Lt("Get feedback at Academic Writing (Tue 11:00)","Lecture:Academic Writing"),Lt("Burn off the stress at the Uni Gym","Gym")]},{title:"Flat Party",intro:"Your flat wants a party and somehow you're hosting. Don't let security shut it down.",reward:{rep:20},done:"Talk of the halls. Rep +20",steps:[Lt("Buy party supplies at the Corner Shop","PartySupplies"),Lt("Invite people: chat to students","Chat",2),Lt("Host the party in Halls (after 20:00)","HostParty")]},{title:"Ring Ring",intro:"Texting is fine, but some people want to hear your voice. Use the Calls app.",reward:{money:2e3,rep:6},done:"Good catch-ups all round.",steps:[Lt("Call Mum (phone, Calls app)","CallMum"),Lt("Call a friend (phone, Calls app)","CallFriend"),Lt("Meet up at the SU bar","SUHangout")]},{title:"The DEGESH Drop",intro:"DEGESH is dropping a new line on campus and they need hands on deck.",reward:{money:6e3,rep:10},done:"The drop sold out. DEGESH owes you one. +£60",steps:[Lt("Work shifts at the DEGESH Pop-up (10:00-19:00)","DegeshShift",2),Lt("Buy a new DEGESH fit","BuyOutfit"),Lt("Get some sleep, you earned it","Sleep")]},{title:"Team Player",intro:"The uni five-a-side team is short of players, and careers keeps emailing you.",reward:{rep:8},done:"Team sheet and CV both sorted.",steps:[Lt("Play five-a-side at the Sports Hall (16:00-22:00)","Football"),Lt("Do the CV workshop at Student Services (10:00-16:00)","Careers")]},{title:"Hand It In",intro:"Coursework is on the Uni app. Do the work in the Library and submit before the deadline.",reward:{money:2e3,grades:5},done:"Submitted with minutes to spare.",steps:[Lt("Work on coursework in the Library","Coursework",2),Lt("Submit it on your phone (Uni app)","Submit")]},{title:"Big Night Out",intro:"Everyone is going into town tonight. Bus stop is at the east end of the avenue.",reward:{rep:10},done:"Legendary night. Your feed is full of it.",steps:[Lt("Take the bus into town and hit the club (after 21:00)","Club"),Lt("Recover with a meal at the Canteen","CanteenMeal")]},{title:"Exam Season",intro:"Exams are in week 4 of every term, in the Sports Hall. Revise or regret it.",reward:{money:5e3,grades:6},done:"Exams done. Now you wait for results.",steps:[Lt("Revise in the Library (from week 3)","Revise",2),Lt("Sit an exam at the Sports Hall (week 4)","SitExam")]},{title:"Love Life",intro:"There's someone you keep texting. Get close (friendship 60+), then ask them out.",reward:{rep:10},done:"You're officially a couple. The group chat is going wild.",steps:[Lt("Ask a close friend out (Friends app or a call)","AskOut"),Lt("Go on a date (text your partner, then Plan a date)","Date")]}],v0=8,uc={TextMum:"chat:mum",FriendText:"friends",Post:"gram",Submit:"uni",CallMum:"calls",CallFriend:"calls",AskOut:"friends",Date:"partner"},ph=[{id:"walk",name:"Walk round campus and get a coffee",hours:1,cost:400,stress:-12,rep:1,bond:8},{id:"canteen",name:"Dinner date at the canteen",hours:1.5,cost:900,stress:-16,rep:2,bond:10,open:[17,21]},{id:"cinema",name:"Cinema in town",hours:3,cost:2200,stress:-22,rep:4,bond:14,open:[12,23]}],Ta=3,Aa=28,wr=[{id:"essay",module:"Academic Writing",title:"Essay: why uni?",set:2,due:10,work:3},{id:"group",module:"Group Project Lab",title:"Group project report",set:3,due:17,work:3},{id:"stats",module:"Statistics",title:"Stats worksheet",set:4,due:13,work:2},{id:"log",module:"Intro to Uni Life",title:"Reflective log",set:8,due:19,work:2}],ji=[{wd:1,start:10,hours:2,module:"Statistics"},{wd:2,start:10,hours:2,module:"Academic Writing"},{wd:3,start:14,hours:2,module:"Intro to Uni Life"}],Cn=s=>s>=70?"First":s>=60?"2:1":s>=50?"2:2":s>=40?"Third":"Fail",dc={mum:{hello:["Hello my child! How is uni?","Ah, finally you call your mother!","Hello? Is this my famous student?"],uni:["Are you eating? Are you going to class? Good.","Study hard, but rest too. Promise me.","Your cousin says hi. They want to visit."],money:["Okay, I'll send £30. Spend it on FOOD.","Again? Budget, my child. Okay, small one. £30."],moneyNo:["I just sent money last week o!","We are not a bank. Budget."],love:["I love you too. Call me Sunday!","Awww. Okay go and study now ❤️"]},friend:{hello:["Yooo what is good","Hello? Oh it is you! Wagwan","Heyyy, you alright?"],catch:["Mad week honestly. Library has become my house.","Flat 4B had a fire alarm at 3am again 😭","I think I failed that stats worksheet lol"],invite:["SU? Say less. See you there.","I'm in. Bring your ID."],inviteNo:["Can't tonight, deadline 😩","Next time I promise"]},partner:{hello:["Hey you 😊","I was literally about to call you","Hiii"],sweet:["Stop it 🙈","You are so cheesy. I love it.","Okay you have made my day"]}},y0=["Good morning 😊","Miss you","Canteen later?","You free tonight?","Thinking about you ❤️","Did you eat?"],Wi=1200,fc=["Jake","Priya","Kofi"],x0=["Who took my oat milk. I am not joking.","Bins go out tonight. Not me doing it again","SU tonight? 👀","Fire alarm test at 9 apparently 😭","Someone left pasta in the sink for 3 days","Flat 4B are so loud rn","Pres at ours Friday?","Anyone got a charger","The washing machine ate my sock","Who is cooking tonight, I will pay in vibes"],M0=["Have you eaten today? Not just meal deals.","Call me when you are free. Your dad says hi.","Make sure you go to your lectures o!","Don't spend all the loan on trainers.","Proud of you. Study hard. ❤️"],gs={hi:["All good! You?","Tired lol. Library later?","Living the dream 😅","Just woke up 💀","Good! SU later?"],notes:["Sending them now 📎","Got you, check your email","Here you go, owe me a meal deal"],notesNo:["Haha I barely went myself","Ask me when we're closer 😂"],money:["Sent 👍 pay me back yeah","Go on then. £10 sent."],moneyNo:["Bro I am broke too 😭","Not this week sorry"]},S0=["Library at 2am hits different 📚","SU was mad last night 🔥","First seminar survived ✅","Meal deal ranking thread 👇","Who is selling DEGESH Red Drop?? need it","Rent day. Pray for me 🙏","Gym arc starts today 💪","Flat 4B getting pranked again lol","Lost my student card again","Bus into town was packed 😭","Canteen jollof is actually good??","Five-a-side tonight, who is in","Deadline at 23:59 and I am on the intro 💀"],Ca={lecture:"Lecture grind 📚",library:"Library era 🤓",su:"SU nights 🍻",gym:"Gym arc 💪",degesh:"Fresh DEGESH fit 🔥",canteen:"Canteen jollof review: 10/10",sports:"Matchday ⚽",halls:"Home sweet halls 🏠",default:"Campus vibes ☀️"},So=["Tunde","Priya","Jake","Amara","Liam","Zainab","Chloe","Kofi","Sofia","Ryan","Aisha","Tom"],pc=["Anyone got the notes from Monday?","SU tonight?","Meal deal is elite. No debate.","My loan's gone already...","Who clingfilmed Flat 4B? Legend.","Gym, then library. Maybe.","Why is the seminar at 9am. Why.","Rent day hurts.","Is that DEGESH? Hard.","Group chat is dead again.","Bakery's hiring, apparently.","I've not slept since Freshers'."],mc=["The bakery pays £50 a shift. Bit tiring though.","Miss a lecture and your Grades drop. Check the timetable.","Rent leaves every Monday. Keep some money back.","Security watching you? Lie low or sleep it off.","The gym's the cheapest way to de-stress.","Trainer flips pay well... unless they are fakes.","Running on empty? A meal deal sorts your Energy.","Businesses at the Hustle Hub pay you every morning.","The SU costs a bit, but that is where you build Rep.","Your own studio flat means proper sleep."],fr="freshers_web_save_v1",b0=30,E0=12,_s=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],Ot=s=>(s<0?"-":"")+"£"+(Math.abs(s)/100).toFixed(2),vs=(s,t,e)=>Math.max(t,Math.min(e,s)),se=s=>s[Math.floor(Math.random()*s.length)],gc=3,_c={mum:{name:"Mum ❤️",icon:"👩🏾"},flat:{name:"Flat 12 group chat",icon:"🏠"},uni:{name:"Uni Portal",icon:"🎓"}};class mh{constructor(){this.listeners={},this.paused=!0,this.fastForward=!1,this.asleep=!1,this.state=null}on(t,e){var n;((n=this.listeners)[t]||(n[t]=[])).push(e)}emit(t,...e){(this.listeners[t]||[]).forEach(n=>n(...e))}notify(t,e="info"){this.emit("notify",t,e)}static hasSave(){try{return!!localStorage.getItem(fr)}catch{return!1}}newGame(t){this.state={v:1,name:t.name,look:t.look,outfit:"royal",owned:["royal"],day:1,hour:8,money:_0,stats:{grades:55,energy:90,rep:10,stress:15},heat:0,housing:0,businesses:[],mission:{i:0,step:0,progress:0},attended:{},perDay:{},incomeToday:{},chatted:{},ledger:[],gameOver:!1,pos:null},this.migrate(this.state),this.state.v=gc,this.apply("LoanDrop",dr,"Student loan, term 1"),this.notify(`Your student loan landed: +${Ot(dr)}`,"money"),this.quietMsgs=!0,this.message("mum","Mum","Have you settled in? Text me back when you see this ❤️"),this.message("flat","Priya","Welcome to Flat 12! Kitchen rota is on the fridge 🙃"),this.seedFeed(),this.message("uni","Uni Portal","Welcome to term 1. Your timetable, coursework and exams are in the Uni app. Exams are in week 4."),this.quietMsgs=!1,this.snapshotDay(),this.save(!0),this.emit("changed"),this.emit("mission")}load(){try{const t=JSON.parse(localStorage.getItem(fr));return!t||!(t.v>=1)?!1:(t.v===1&&t.mission.i>=1&&(t.mission.i+=1),t.v<3&&t.mission.i>=v0&&(t.mission.i+=1),this.migrate(t),t.v=gc,this.state=t,t.feed.length||this.seedFeed(),this.snapshotDay(),this.emit("changed"),this.emit("mission"),!0)}catch{return!1}}migrate(t){var e,n;t.friends||(t.friends={}),t.feed||(t.feed=[]),t.threads||(t.threads={}),t.flags||(t.flags={}),t.uni||(t.uni={assign:{},marks:[],held:0,attended:0,revision:0}),(e=t.uni).assign||(e.assign={}),(n=t.uni).marks||(n.marks=[]),t.partner===void 0&&(t.partner=null),t.calls||(t.calls=[])}save(t=!1){try{localStorage.setItem(fr,JSON.stringify(this.state))}catch{}t||this.notify("Game saved")}wipe(){try{localStorage.removeItem(fr)}catch{}}get s(){return this.state}get weekdayIndex(){return(this.s.day-1)%7+1}get weekday(){return _s[this.weekdayIndex-1]}get week(){return Math.floor((this.s.day-1)/7)+1}get timeText(){const t=Math.floor(this.s.hour),e=Math.floor((this.s.hour-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}get term(){return Math.floor((this.s.day-1)/Aa)+1}get dayInTerm(){return(this.s.day-1)%Aa+1}get weekInTerm(){return Math.floor((this.dayInTerm-1)/7)+1}get examWeek(){return this.weekInTerm===4}dayLabel(t){const e=(this.term-1)*Aa+t;return`${_s[(e-1)%7].slice(0,3)} (day ${e})`}get period(){const t=this.s.hour;return t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night"}tick(t){if(!this.state||this.paused||this.s.gameOver)return;const e=this.fastForward?E0:1;this.advance(t*e/b0)}advance(t){let e=t;for(;e>1e-9&&!this.s.gameOver;){const n=Math.floor(this.s.hour+1e-9)+1,i=n-this.s.hour;e>=i-1e-9?(this.s.hour=n,e-=i,this.onHour()):(this.s.hour+=e,e=0)}this.emit("time")}onHour(){this.s.hour>=24&&(this.s.hour-=24,this.s.day+=1,this.onNewDay());const t=this.s.hour;if(this.asleep||(this.change("energy",-2.5,!0),this.change("stress",.6,!0)),this.s.heat>0){const e=this.heatLevel;this.s.heat=Math.max(0,this.s.heat-(this.asleep?6:3)),this.heatLevel<e&&(this.heatLevel===1&&this.notify("Security have stopped watching you."),this.heatLevel===0&&this.notify("Things have cooled off."))}if(this.examWeek)for(const e of ji){const n=`${this.term}:exam:${e.module}`;e.wd===this.weekdayIndex&&t===e.start+e.hours&&!this.s.uni.assign[n]&&(this.s.uni.assign[n]={done:!0,mark:0},this.s.uni.marks.push({term:this.term,title:`${e.module} exam`,mark:0}),this.change("grades",-6,!0),this.notify(`You missed your ${e.module} exam. 0%. Grades -6`,"bad"),this.message("uni","Uni Portal",`You did not attend the ${e.module} exam. Mark recorded: 0%.`))}else for(const e of Ji)e.day===this.weekdayIndex&&t===e.start+e.hours&&(this.s.uni.held++,this.s.attended[this.lectureKey(e)]?this.s.uni.attended++:(this.change("grades",-6,!0),this.notify(`You missed ${e.module}. Grades -6`,"bad")));this.hourlyMessages(t),this.checkLimits(),this.emit("changed")}onNewDay(){if(this.s.perDay={},this.s.incomeToday={},this.weekdayIndex===1){const n=Dn[this.s.housing].rent;this.apply("Rent",n,"Weekly rent")?this.notify(`Rent paid: -${Ot(n)}`,"money"):this.notify("You couldn't pay rent. The landlord is not happy.","bad")}let t=0;for(const n of this.s.businesses){const i=Ms.find(r=>r.id===n);i&&this.apply("Business",i.perDay,i.name)&&(t+=i.perDay)}t>0&&this.notify(`Your businesses made ${Ot(t)} overnight`,"money");const e=this.s;if(this.uniNewDay(),e.partner){const n=e.partner;n.lastSeen!==void 0&&e.day-n.lastSeen>2&&(n.bond=Math.max(0,n.bond-4)),n.bond<=0&&(this.message("partner",n.name,"I don't think this is working. We barely talk. Let's just be friends."),this.notify(`${n.name} broke up with you. Keep in touch next time.`,"bad"),e.friends[n.name]=40,e.partner=null,this.change("stress",15,!0))}for(let n=0;n<2;n++)this.addPost(se(So),se(S0),5+Math.floor(Math.random()*60))}assignKey(t){return`${this.term}:${t.id}`}assignState(t){var e,n;return(e=this.s.uni.assign)[n=this.assignKey(t)]||(e[n]={work:0,done:!1,mark:null})}openAssignments(){const t=this.dayInTerm;return wr.filter(e=>e.set<=t&&t<=e.due&&!this.assignState(e).done).sort((e,n)=>e.due-n.due)}currentExam(){return this.examWeek&&ji.find(t=>t.wd===this.weekdayIndex&&this.s.hour>=t.start&&this.s.hour<t.start+t.hours)||null}examKey(t){return`${this.term}:exam:${t.module}`}uniNewDay(){const t=this.dayInTerm,e=this.s;t===1&&e.day>1&&this.endTerm();for(const n of wr){const i=this.assignState(n);t===n.set&&this.message("uni","Uni Portal",`New coursework: ${n.title} (${n.module}). Due ${this.dayLabel(n.due)} 23:59. Work on it in the Library, then submit in the Uni app.`),t===n.due-2&&!i.done&&this.message("uni","Uni Portal",`Reminder: ${n.title} is due in 2 days. Progress ${Math.min(i.work,n.work)}/${n.work}.`),t===n.due+1&&!i.done&&(i.done=!0,i.mark=0,e.uni.marks.push({term:this.term,title:n.title,mark:0}),this.change("grades",-5,!0),this.notify(`You missed the deadline for ${n.title}. 0%. Grades -5`,"bad"),this.message("uni","Uni Portal",`${n.title} was not submitted. Mark recorded: 0%.`))}t===15&&this.message("uni","Uni Portal","Exam timetable is out: Statistics Mon 10:00, Academic Writing Tue 10:00, Intro to Uni Life Wed 14:00, all in the Sports Hall in week 4. Revision is open in the Library."),t===21&&this.message("uni","Uni Portal","Exams start tomorrow. Good luck! Sports Hall, bring your student card.")}submit(t){const e=wr.find(r=>r.id===t);if(!e||!this.openAssignments().includes(e))return!1;const n=this.assignState(e);if(n.work<e.work)return this.notify(`Not finished: ${n.work}/${e.work} sessions done. Work on it in the Library.`,"bad"),!1;const i=Math.round(vs(36+this.s.stats.grades*.32+(n.work-e.work)*4+Math.random()*12,20,95));return n.done=!0,n.mark=i,this.s.uni.marks.push({term:this.term,title:e.title,mark:i}),this.change("grades",Math.round((i-50)/6)+3,!0),this.notify(`Submitted ${e.title}. Mark: ${i}% (${Cn(i)})`,"good"),this.message("uni","Uni Portal",`Your mark for ${e.title}: ${i}% (${Cn(i)}).`),this.completed("Submit"),this.emit("changed"),!0}endTerm(){var a;const t=this.s,e=this.term-1,n=t.uni.marks.filter(o=>o.term===e),i=n.length?Math.round(n.reduce((o,l)=>o+l.mark,0)/n.length):0,r=t.uni.held?Math.round(t.uni.attended/t.uni.held*100):100;if(this.emit("termreport",{term:e,marks:n,avg:i,cls:Cn(i),attendance:r}),this.message("uni","Uni Portal",`Term ${e} results: average ${i}% (${Cn(i)}). Attendance ${r}%. Term ${this.term} starts today.`),e%Ta===0){const o=e/Ta,l=t.uni.marks.filter(h=>h.term>e-Ta),c=l.length?Math.round(l.reduce((h,u)=>h+u.mark,0)/l.length):0;this.emit("yearreport",{year:o,avg:c,cls:Cn(c),money:t.money,worth:this.netWorth,rep:t.stats.rep,businesses:t.businesses.length,friends:Object.keys(t.friends).length,partner:((a=t.partner)==null?void 0:a.name)||null,missions:t.mission.i,outfits:t.owned.length}),this.completed("Year")}t.uni.held=0,t.uni.attended=0,t.uni.revision=0,this.apply("LoanDrop",dr,`Student loan, term ${this.term}`)&&this.notify(`Term ${this.term} student loan landed: +${Ot(dr)}`,"money")}get uniAverage(){const t=this.s.uni.marks;return t.length?Math.round(t.reduce((e,n)=>e+n.mark,0)/t.length):null}message(t,e,n){var r;const i=(r=this.s.threads)[t]||(r[t]={msgs:[],unread:0});i.msgs.push({from:e,text:n,day:this.s.day,time:this.timeText}),i.msgs.length>60&&i.msgs.shift(),e!=="me"&&i.unread++,this.quietMsgs||this.emit("msg",t,e,n)}get unread(){return Object.values(this.s.threads).reduce((t,e)=>t+(e.unread||0),0)}hourlyMessages(t){const e=this.s;if(t===19&&Math.random()<.6&&this.message("flat",se(fc),se(x0)),t===12&&Math.random()<.3&&this.message("mum","Mum",se(M0)),t===18&&this.weekdayIndex===7&&(this.asleep?this.message("mum","Mum","Sunday call? Tell me how the week went."):this.emit("incoming","mum")),e.partner&&(t===9&&Math.random()<.6&&this.message("partner",e.partner.name,se(y0)),t===21&&!this.asleep&&Math.random()<.2&&e.flags.call_partner!==e.day&&this.emit("incoming","partner")),t===17&&Math.random()<.35){const n=Object.entries(e.friends).filter(([,i])=>i>=20);if(n.length){const[i]=se(n);this.message("f:"+i,i,se(["SU tonight?","Canteen?","You going to the lecture tomorrow?","Five-a-side later? ⚽","Bored. Entertain me"]))}}}replies(t){const e=this.s.flags,n=this.week;if(t==="mum")return[{id:"mumok",text:"All good mum ❤️",used:e.mumok===this.s.day},{id:"mummoney",text:"Can you send money? 🙏",used:e.mummoney===n}];if(t==="flat")return[{id:"flatlol",text:"😂😂",used:e.flatlol===this.s.day},{id:"flatmilk",text:"Who took my milk??",used:e.flatmilk===this.s.day},{id:"flatparty",text:"Party at ours Friday?",used:e.flatparty===this.s.day}];if(t==="partner")return[];if(t.startsWith("f:")){const i=t.slice(2);return[{id:"hi",text:"You good?",used:e["hi"+i]===this.s.day},{id:"notes",text:"Got the lecture notes?",used:e["notes"+i]===this.s.day},{id:"money",text:"Lend me £10?",used:e["money"+i]===n}]}return[]}reply(t,e,n){const i=this.replies(t).find(h=>h.id===e);if(!i||i.used)return!1;const r=this.s.flags,a=this.s;this.message(t,"me",i.text);let o=null,l=null,c=()=>{};if(t==="mum")l="Mum",e==="mumok"?(r.mumok=a.day,o=se(["Good. Eat well! ❤️","Thank God. Call me Sunday.","Proud of you my child."]),c=()=>{this.change("stress",-5,!0),this.completed("TextMum")}):(r.mummoney=this.week,Math.random()<.6?(o="I've sent £20. Don't waste it.",c=()=>{this.apply("Gift",2e3,"Mum"),this.notify("Mum sent you £20","money"),this.completed("TextMum")}):(o="Budget, my child. Budget.",c=()=>this.completed("TextMum")));else if(t==="flat")r[e]=a.day,l=se(fc),o=e==="flatparty"?"Yesss. I'll bring speakers 🔊":se(["Nah that was 4B 100%","LOL","Not me 👀","Say less","Respect"]),c=()=>{this.change("stress",-2,!0),this.change("rep",1,!0)};else if(t.startsWith("f:")){const h=t.slice(2),u=a.friends[h]||0;l=h,e==="hi"&&(r["hi"+h]=a.day,o=se(gs.hi),c=()=>{a.friends[h]=Math.min(100,u+4),this.change("stress",-2,!0)}),e==="notes"&&(r["notes"+h]=a.day,u>=30?(o=se(gs.notes),c=()=>{this.change("grades",2,!0),this.notify(`${h} sent you their notes. Grades +2`,"good")}):o=se(gs.notesNo)),e==="money"&&(r["money"+h]=this.week,u>=50&&Math.random()<.7?(o=se(gs.money),c=()=>{this.apply("Gift",1e3,`Borrowed from ${h}`),this.notify(`${h} lent you £10`,"money")}):(o=se(gs.moneyNo),c=()=>{a.friends[h]=Math.max(0,u-3)}));const d=c;c=()=>{d(),this.completed("FriendText")}}return setTimeout(()=>{this.state&&(this.message(t,l,o),c(),this.emit("changed"),n==null||n())},900+Math.random()*800),!0}befriend(t){const e=this.s,n=!(t in e.friends);e.friends[t]=Math.min(100,(e.friends[t]||0)+12),n&&(this.notify(`${t} is now in your Friends. Text them from your phone.`,"good"),this.message("f:"+t,t,se(["Nice meeting you! This is my number 📱","Yo, saved your number","Hey! Add me on Campusgram"])))}addPost(t,e,n,i=!1){this.s.feed.unshift({who:t,text:e,likes:n,day:this.s.day,time:this.timeText,mine:i}),this.s.feed.length>40&&this.s.feed.pop(),this.emit("feed")}contacts(){var n;const t=this.s,e=[{id:"mum",name:"Mum ❤️",kind:"mum"}];t.partner&&e.push({id:"partner",name:t.partner.name,kind:"partner"});for(const[i,r]of Object.entries(t.friends).sort((a,o)=>o[1]-a[1]))i!==((n=t.partner)==null?void 0:n.name)&&e.push({id:"f:"+i,name:i,kind:"friend",level:r});return e}callBlocked(t){return this.s.flags["call_"+t]===this.s.day?"Already spoke today":t.startsWith("f:")&&(this.s.friends[t.slice(2)]||0)<20?"Not close enough to call yet (20+)":null}callTopics(t){const e=this.s;if(t==="mum")return[{id:"uni",text:"Tell her about uni"},{id:"money",text:"Ask for money"},{id:"love",text:"Say you love her"}];if(t==="partner")return[{id:"sweet",text:"Sweet talk"},{id:"date",text:"Plan a date"}];const n=t.slice(2),i=e.friends[n]||0,r=[{id:"catch",text:"Catch up"},{id:"invite",text:"Come to the SU tonight?"}];return!e.partner&&i>=60&&r.push({id:"askout",text:"❤️ Ask them out"}),r}startCall(t){const e=this.callBlocked(t);if(e)return this.notify(e,"bad"),null;this.s.flags["call_"+t]=this.s.day;const n=t==="mum"?"mum":t==="partner"?"partner":"friend";return this.s.calls.unshift({who:t,day:this.s.day,time:this.timeText}),this.s.calls.length>20&&this.s.calls.pop(),t==="mum"&&this.completed("CallMum"),n==="friend"&&this.completed("CallFriend"),n==="partner"&&(this.s.partner.lastSeen=this.s.day),se(dc[n].hello)}callSay(t,e){const n=this.s,i=dc;if(this.advance(.25),t==="mum"){if(e==="uni")return this.change("stress",-8,!0),this.emit("changed"),se(i.mum.uni);if(e==="love")return this.change("stress",-4,!0),this.emit("changed"),se(i.mum.love);if(e==="money")return n.flags.mummoney===this.week||Math.random()<.4?(n.flags.mummoney=this.week,se(i.mum.moneyNo)):(n.flags.mummoney=this.week,this.apply("Gift",3e3,"Mum"),this.notify("Mum sent you £30","money"),this.emit("changed"),se(i.mum.money))}if(t==="partner"){if(e==="sweet")return n.partner.bond=Math.min(100,n.partner.bond+5),this.change("stress",-6,!0),this.emit("changed"),se(i.partner.sweet);if(e==="date")return"Yes! Where are we going? (Pick a date in your chat with me)"}if(t.startsWith("f:")){const r=t.slice(2),a=n.friends[r]||0;if(e==="catch")return n.friends[r]=Math.min(100,a+6),this.change("stress",-5,!0),this.emit("changed"),se(i.friend.catch);if(e==="invite")return a>=30&&Math.random()<.8?(n.friends[r]=Math.min(100,a+4),n.flags.suInvite=n.day,this.emit("changed"),se(i.friend.invite)+" (Bonus Rep at the SU tonight)"):se(i.friend.inviteNo);if(e==="askout")return this.askOut(r).text}return"..."}askOutBlocked(t){return this.s.partner?`You're with ${this.s.partner.name}`:(this.s.friends[t]||0)<60?"Get closer first (friendship 60+)":this.s.flags["askout"+t]===this.week?"You already asked this week":null}askOut(t){const e=this.askOutBlocked(t);if(e)return this.notify(e,"bad"),{ok:!1,text:e};const n=this.s,i=n.friends[t];n.flags["askout"+t]=this.week;const r=Math.min(.92,.35+n.stats.rep/200+(i-60)/80);return Math.random()<r?(n.partner={name:t,bond:50,since:n.day,lastSeen:n.day},this.change("rep",5,!0),this.change("stress",-10,!0),this.notify(`${t} said yes! You're going out now ❤️`,"good"),this.message("partner",t,"So... this is happening 😊 Plan us a date?"),this.addPost(t,`Off the market ❤️ (with ${n.name})`,30+Math.floor(Math.random()*60)),this.completed("AskOut"),this.emit("changed"),{ok:!0,text:"Honestly? I was hoping you'd ask. Yes! 😊"}):(n.friends[t]=Math.max(0,i-8),this.change("stress",8,!0),this.notify(`${t} said they'd rather stay friends. Ouch.`,"bad"),this.emit("changed"),{ok:!1,text:"Aw... I think we're better as friends. Sorry!"})}dateBlocked(t){if(!this.s.partner)return"You need a partner first";if(this.s.flags.date===this.s.day)return"One date a day";const e=this.s.hour;return t.open&&!(e>=t.open[0]&&e<t.open[1])?`Only ${t.open[0]}:00-${t.open[1]}:00`:this.canAfford(t.cost)?null:"Can't afford it"}goOnDate(t){const e=ph.find(a=>a.id===t),n=e?this.dateBlocked(e):"No such date";if(n)return this.notify(n,"bad"),!1;const i=this.s,r=i.partner;return this.apply("Social",e.cost,`Date with ${r.name}`)?(i.flags.date=i.day,this.advance(e.hours),r.bond=Math.min(100,r.bond+e.bond),r.lastSeen=i.day,this.change("stress",e.stress,!0),this.change("rep",e.rep,!0),this.change("energy",-5,!0),this.notify(`Lovely date with ${r.name}. Stress ${e.stress}, bond +${e.bond}`,"good"),this.message("partner",r.name,se(["That was so nice 🥰","Again soon?","Best day this week ❤️"])),this.completed("Date"),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}breakUp(){const t=this.s;if(!t.partner)return;const e=t.partner.name;this.message("partner",e,"Oh. Okay. Take care of yourself."),t.friends[e]=30,t.partner=null,this.change("stress",10,!0),this.notify(`You and ${e} broke up.`,"bad"),this.emit("changed")}barber(t){return this.apply("Shop",Wi,"Barber")?(this.advance(1.5),this.s.look=t,this.change("rep",2,!0),this.notify("Fresh trim. Rep +2","good"),this.emit("restyle",t),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}get netWorth(){return this.s.money+this.s.businesses.reduce((t,e)=>{var n;return t+Math.round((((n=Ms.find(i=>i.id===e))==null?void 0:n.price)||0)*.8)},0)}myStats(){return{worth:this.netWorth,rep:Math.round(this.s.stats.rep),avg:this.uniAverage??0,day:this.s.day}}rivals(){const t=this.s.day;return So.map((e,n)=>{let i=0;for(const a of e)i=(i*33+a.charCodeAt(0))%9973;const r=a=>i*(a+7)%1e3/1e3;return{name:e,npc:!0,worth:Math.round(6e4+r(1)*18e4+t*(800+r(2)*2600)),rep:Math.min(100,Math.round(8+r(3)*30+t*(.2+r(4)*.9))),avg:Math.round(42+r(5)*30)}})}seedFeed(){this.addPost("Amara","Moving day done. Flat 12 represent 🏠",34),this.addPost("Kofi","Who else is in Statistics on Thursday 👀",12),this.addPost("DEGESH","Pop-up is open on campus. Royal Blue, Jet Black, Cream, Forest. Red Drop is limited 🔥",120)}canPost(){return this.s.flags.posted===this.s.day?"You already posted today":null}postSelfie(t){if(this.canPost())return this.notify(this.canPost(),"bad"),null;const e=this.s,n=Ls.find(o=>o.id===e.outfit),i=e.outfit!=="royal"&&t==="degesh"?Ca.degesh:Ca[t]||Ca.default,r=Math.round(4+e.stats.rep*1.4+((n==null?void 0:n.rep)||0)*3+Object.keys(e.friends).length*2+Math.random()*12);e.flags.posted=e.day,this.addPost(e.name,i,r,!0);const a=Math.min(6,1+Math.floor(r/20));return this.change("rep",a,!0),this.notify(`Your post got ${r} likes. Rep +${a}`,"good"),this.completed("Post"),this.emit("changed"),{who:e.name,text:i,likes:r}}get heatLevel(){const t=this.s.heat;return t>=60?3:t>=40?2:t>=20?1:0}get heatName(){return["Clean","People are talking","Security watching","Fined"][this.heatLevel]}change(t,e,n=!1){if(t==="heat")return this.addHeat(e);this.s.stats[t]=vs(this.s.stats[t]+e,0,100),n||this.checkLimits()}addHeat(t){if(t<=0)return;const e=this.heatLevel;this.s.heat=vs(this.s.heat+t,0,100);const n=this.heatLevel;if(n>e&&(n===1&&this.notify("Heat 1: people are talking about you. Maybe lie low.","bad"),n===2&&this.notify("Heat 2: campus security are watching. No more mischief until things cool off.","bad"),n===3)){const i=this.apply("Fine",4e3,"Accommodation fine");this.notify(i?"Heat 3: Accommodation fined you £40.00.":"Heat 3: you couldn't pay the fine. It's going on your record.","bad"),this.change("stress",10,!0),this.s.heat=45}}checkLimits(){if(!(this.s.gameOver||this.resolving)){this.resolving=!0;try{const t=this.s.stats;t.energy<=0&&(this.notify("You passed out from exhaustion and lost the morning.","bad"),this.sleepFor(10),t.energy=35,t.stress=vs(t.stress+10,0,100)),t.stress>=100&&(this.notify("Burnout. You spend the day in bed recovering.","bad"),this.sleepFor(12),t.stress=60,t.energy=Math.max(t.energy,50)),t.grades<=0&&(this.s.gameOver=!0,this.notify("Kicked out: your grades hit zero.","bad"),this.emit("gameover"))}finally{this.resolving=!1}}}sleepFor(t){this.asleep=!0,this.advance(t),this.asleep=!1}apply(t,e,n){const i=ur[t];if(!i||e<=0||e>i.max)return!1;if(i.income){const r=this.s.incomeToday[t]||0;if(i.cap&&r+e>i.cap)return!1;this.s.incomeToday[t]=r+e,this.s.money+=e}else{if(this.s.money-e<-5e4)return!1;this.s.money-=e}return this.s.ledger.unshift({day:this.s.day,time:this.timeText,type:t,amount:i.income?e:-e,note:n}),this.s.ledger.length>60&&this.s.ledger.pop(),this.emit("money",i.income?e:-e),!0}canAfford(t){return this.s.money-t>=-5e4}lectureKey(t){return`${this.s.day}:${t.start}`}currentLecture(){return this.examWeek?null:Ji.find(t=>t.day===this.weekdayIndex&&this.s.hour>=t.start&&this.s.hour<t.start+t.hours)||null}nextLectureText(){if(this.examWeek){const t=ji.filter(n=>!this.s.uni.assign[this.examKey(n)]&&(n.wd>this.weekdayIndex||n.wd===this.weekdayIndex&&this.s.hour<n.start+n.hours));if(!t.length)return"Exams done for this term";const e=t[0];return`EXAM ${_s[e.wd-1].slice(0,3)} ${e.start}:00 ${e.module} (Sports Hall)`}for(let t=0;t<8;t++){const e=(this.weekdayIndex-1+t)%7+1,n=Ji.filter(a=>a.day===e&&!(t===0&&a.start+a.hours<=this.s.hour)).sort((a,o)=>a.start-o.start);if(!n.length)continue;const i=n[0];return t===0&&this.s.hour>=i.start?`NOW: ${i.module} (until ${i.start+i.hours}:00)`:`${t===0?"Today":t===1?"Tomorrow":_s[e-1]} ${String(i.start).padStart(2,"0")}:00 - ${i.module}`}return"None this week"}blocked(t){const e=xi[t];if(!e)return null;if(this.s.gameOver)return"You have been kicked out";const n=this.s.hour;if(e.open&&!(n>=e.open[0]&&n<e.open[1]))return`Open ${e.open[0]}:00-${e.open[1]===24?"00":e.open[1]}:00`;if(e.perDay&&(this.s.perDay[t]||0)>=e.perDay)return e.perDay===1?"Done for today":"That is enough for today";if(e.needsLecture){const r=this.currentLecture();if(!r)return`No lecture right now. ${this.nextLectureText()}`;if(this.s.attended[this.lectureKey(r)])return"Already attended"}if(e.needsAssignment&&!this.openAssignments().length)return"No coursework set right now (check the Uni app)";if(e.needsAssignment&&!this.openAssignments().find(a=>this.assignState(a).work<a.work+2))return"Coursework is ready: submit it in the Uni app";if(e.needsRevision&&this.dayInTerm<15)return"Revision opens in week 3";if(e.needsRevision&&this.dayInTerm>24)return"Exams are over for this term";if(e.needsExam){const r=this.currentExam();if(!r)return this.examWeek?"No exam right now. Check the Uni app":"Exams are in week 4 of each term";if(this.s.uni.assign[this.examKey(r)])return"Already sat this one"}return(e.stats&&e.stats.heat>0||e.fail&&e.fail.stats&&e.fail.stats.heat>0)&&this.heatLevel>=2?"Security are watching you. Lie low first":e.money&&!ur[e.money.type].income&&!this.canAfford(e.money.amount)?"Can't afford it":null}doActivity(t){const e=this.blocked(t);if(e)return this.notify(e,"bad"),!1;const n=xi[t],i=n.needsLecture?this.currentLecture():null,r=n.needsExam?this.currentExam():null,a=n.needsAssignment?this.openAssignments().find(h=>this.assignState(h).work<h.work+2):null,o=a?this.assignState(a):null,l=r?this.examKey(r):null;if(l&&(this.s.uni.assign[l]={done:!0,mark:null}),n.money&&!ur[n.money.type].income&&!this.apply(n.money.type,n.money.amount,n.name))return this.notify("Card declined.","bad"),!1;if(this.s.perDay[t]=(this.s.perDay[t]||0)+1,i&&(this.s.attended[this.lectureKey(i)]=!0),this.advance(n.hours),n.fail&&Math.random()<n.fail.chance){const h=n.fail;h.money&&this.apply(h.money.type,h.money.amount,n.name+" (went wrong)");for(const[u,d]of Object.entries(h.stats||{}))this.change(u,d,!0);return this.checkLimits(),this.notify(h.text,"bad"),this.emit("changed"),!0}n.money&&ur[n.money.type].income&&this.apply(n.money.type,n.money.amount,n.name);for(const[h,u]of Object.entries(n.stats||{}))this.change(h,u,!0);this.checkLimits();let c=n.done;if(a){const h=a,u=o;u.work++,c=u.work>=h.work?`${h.title}: ready to submit (${u.work}/${h.work}). Submit it in the Uni app on your phone.`:`${h.title}: ${u.work}/${h.work} sessions done.`}if(n.needsRevision&&this.s.uni.revision++,t==="SUHangout"&&this.s.flags.suInvite===this.s.day&&(this.change("rep",4,!0),c+=" Your mate came too: Rep +4",this.s.flags.suInvite=-1),r){const h=Math.round(vs(30+this.s.stats.grades*.3+Math.min(this.s.uni.revision,6)*4+Math.random()*10,15,95));this.s.uni.assign[l]={done:!0,mark:h},this.s.uni.marks.push({term:this.term,title:`${r.module} exam`,mark:h}),this.change("grades",Math.round((h-50)/6)+2,!0),c=`${r.module} exam: ${h}% (${Cn(h)})`,this.message("uni","Uni Portal",`Provisional result, ${r.module} exam: ${h}%.`)}return this.notify(c,"good"),this.completed(t),(n.tags||[]).forEach(h=>this.completed(h)),i&&this.completed("Lecture:"+i.module),this.emit("changed"),!0}canSleep(){const t=this.s.hour;return t>=20||t<5||this.s.stats.energy<30?null:"Too early (after 20:00, or when exhausted)"}sleep(){const t=this.canSleep();if(t)return this.notify(t,"bad"),!1;const e=(8-this.s.hour+24)%24||24;return this.sleepFor(e),this.s.stats.energy=100,this.change("stress",Dn[this.s.housing].sleepStress,!0),this.notify(`Morning. Day ${this.s.day}, ${this.weekday}.`),this.completed("Sleep"),this.emit("dayreport",this.dayReport()),this.snapshotDay(),this.save(!0),this.emit("changed"),!0}chatWith(t){return this.s.chatted[t]===this.s.day?(this.notify(`You've already caught up with ${t} today`),!1):(this.s.chatted[t]=this.s.day,this.befriend(t),this.change("rep",1,!0),this.change("stress",-3,!0),this.advance(.25),this.completed("Chat"),this.emit("changed"),!0)}hardshipBlocked(){return this.s.flags.hardship===this.term?"One application per term":this.s.money>=5e3?"Only if you have under £50":null}hardship(){const t=this.hardshipBlocked();return t?(this.notify(t,"bad"),!1):(this.s.flags.hardship=this.term,this.advance(1),this.apply("Grant",15e3,"Hardship fund"),this.notify("Hardship fund approved: +£150","money"),this.emit("changed"),!0)}buyOutfit(t){const e=Ls.find(n=>n.id===t);return!e||this.s.owned.includes(t)?!1:this.apply("Shop",e.price,"DEGESH: "+e.name)?(this.s.owned.push(t),this.change("rep",e.rep,!0),this.s.outfit=t,this.notify(`Bought the ${e.name}. Rep +${e.rep}`,"good"),this.completed("BuyOutfit"),this.emit("look"),this.emit("changed"),!0):(this.notify("Card declined. You can't afford that yet.","bad"),!1)}wear(t){this.s.owned.includes(t)&&(this.s.outfit=t,this.emit("look"),this.emit("changed"))}moveHouse(t){if(t===this.s.housing)return!1;if(t===1){if(!this.apply("Rent",Dn[1].deposit,"Studio flat deposit"))return this.notify("You can't cover the deposit yet.","bad"),!1;this.change("rep",5,!0),this.notify(`You moved into a studio flat. Rent is now ${Ot(Dn[1].rent)} a week, but you sleep much better.`,"good")}else this.notify("You moved back into halls. Cheaper, louder.");return this.s.housing=t,this.completed("MoveHouse"),this.emit("changed"),!0}buyBusiness(t){const e=Ms.find(n=>n.id===t);return!e||this.s.businesses.includes(t)?!1:this.s.stats.rep<e.needRep?(this.notify(`You need Rep ${e.needRep} to get this deal.`,"bad"),!1):this.apply("Invest",e.price,"Bought "+e.name)?(this.s.businesses.push(t),this.change("rep",5,!0),this.notify(`You own ${e.name}. It pays ${Ot(e.perDay)} every morning.`,"good"),this.completed("BuyBusiness"),this.emit("changed"),!0):(this.notify("You can't afford that yet.","bad"),!1)}get dailyIncome(){return this.s.businesses.reduce((t,e)=>{var n;return t+(((n=Ms.find(i=>i.id===e))==null?void 0:n.perDay)||0)},0)}get mission(){return Mo[this.s.mission.i]||null}get missionStep(){const t=this.mission;return t&&t.steps[this.s.mission.step]||null}completed(t){this.emit("activity",t);const e=this.missionStep;if(!e||e.id.toLowerCase()!==t.toLowerCase())return;const n=this.s.mission;n.progress++,n.progress>=e.count?(n.step++,n.progress=0,this.missionStep?this.notify(`Mission updated: ${this.missionStep.text}`,"mission"):this.finishMission()):this.notify(`${e.text} (${n.progress}/${e.count})`,"mission"),this.emit("mission")}finishMission(){const t=this.mission,e=t.reward||{};let n="";e.money&&this.apply("MissionReward",e.money,"Mission: "+t.title)&&(n+=` +${Ot(e.money)}`),e.rep&&(this.change("rep",e.rep,!0),n+=` Rep +${e.rep}`),e.grades&&this.change("grades",e.grades,!0),this.notify(t.done+n,"mission"),this.emit("missiondone",t),this.s.mission={i:this.s.mission.i+1,step:0,progress:0},this.mission&&this.notify(`New mission: ${this.mission.title}. ${this.mission.intro}`,"mission")}snapshotDay(){const t=this.s;this.daySnap={day:t.day,money:t.money,grades:t.stats.grades,rep:t.stats.rep,stress:t.stats.stress,heat:t.heat,mission:t.mission.i,did:[]},this.dayHooked||(this.dayHooked=!0,this.on("activity",e=>{var i;if(!this.daySnap||e==="Sleep"||e.startsWith("Lecture:"))return;const n=((i=xi[e])==null?void 0:i.name.replace(/ \(.*\)$/,""))||{Chat:"Chatted",BuyOutfit:"New fit",BuyBusiness:"Bought a business",MoveHouse:"Moved house",Submit:"Handed in coursework",Post:"Posted on Campusgram",TextMum:"Texted Mum",FriendText:"Texted a friend"}[e];!n||["CanteenMeal","Town"].includes(e)||this.daySnap.did.push(n)}))}dayReport(){const t=this.daySnap,e=this.s,n={};return t.did.forEach(i=>{n[i]=(n[i]||0)+1}),{day:t.day,weekday:_s[(t.day-1)%7],money:e.money-t.money,grades:e.stats.grades-t.grades,rep:e.stats.rep-t.rep,stress:e.stats.stress-t.stress,heat:e.heat-t.heat,did:Object.entries(n).map(([i,r])=>r>1?`${i} x${r}`:i),missions:e.mission.i-t.mission}}}const hi=60,Tn=1;class w0{constructor(t){this.scene=t,this.placeMeshes=[],this.lamps=[],this.windowMats=[],this.zones=[{x:52,z:-11.6,w:10,d:3,solid:!0},{x:49,z:-48,w:18,d:13,solid:!1},{x:-1,z:-37,w:96,d:5,solid:!1}],this.buildLights(),this.buildGround(),this.buildPlaces(),this.buildProps(),this.buildGrid()}buildLights(){const t=this.scene;this.sky=new kt("#9fd3ff"),t.background=this.sky.clone(),t.fog=new ko(this.sky.clone(),70,170),this.hemi=new d0("#dff1ff","#4c6b3c",.9),t.add(this.hemi),this.sun=new m0("#fff4e0",2.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const e=this.sun.shadow.camera;e.left=-45,e.right=45,e.top=45,e.bottom=-45,e.near=1,e.far=160,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,t.add(this.sun,this.sun.target)}setTime(t,e){const n=(t-6)/12*Math.PI,i=Math.sin(n),r=Rs.clamp(i*1.6+.25,0,1),a=Rs.clamp(1-Math.abs(i)*3,0,1)*(i>-.3?1:0),o=new kt("#9fd3ff"),l=new kt("#1b2a5c"),c=new kt("#f29a6b"),h=l.clone().lerp(o,r).lerp(c,a*.45);this.scene.background.copy(h),this.scene.fog.color.copy(h),this.sun.intensity=.55+r*1.8,this.sun.color.set(r<.2?"#9fb4ff":a>.3?"#ffc48a":"#fff4e0"),this.hemi.intensity=.75+r*.35,this.hemi.color.set(r>.3?"#dff1ff":"#7f93c9");const u=t/24*Math.PI*2,d=e?e.x:0,f=e?e.z:0;this.sun.position.set(d+Math.cos(u)*40,25+Math.max(i,.15)*50,f+Math.sin(u)*30-20),this.sun.target.position.set(d,0,f);const _=1-r;for(const v of this.lamps)v.material.emissiveIntensity=_>.4?1.6:0;for(const v of this.windowMats)v.emissiveIntensity=_>.4?.9:.05}buildGround(){const t=new Nt(new yi(260,260),new de({color:"#5f9b4c"}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,t.name="ground",this.scene.add(t),this.ground=t;const e=new de({color:"#c9c3b6"}),n=new de({color:"#8f8a80"}),i=(a,o,l,c)=>{const h=new Nt(new xe(l+.6,.06,c+.6),n);h.position.set(a,.02,o),h.receiveShadow=!0,this.scene.add(h);const u=new Nt(new xe(l,.08,c),e);u.position.set(a,.04,o),u.receiveShadow=!0,this.scene.add(u)};i(0,0,6,110),i(0,0,110,6),i(30,12,44,4),i(-1,-37,92,4);for(const a of me){const[o,l]=a.door,c=a.pathZ!==void 0?a.pathZ:Math.sign(l)*2;Math.abs(l-c)>.5&&i(o,(l+c)/2,3,Math.abs(l-c))}const r=new Nt(new Ke(7,7,.1,32),new de({color:"#d8d0c0"}));r.position.set(0,.06,0),r.receiveShadow=!0,this.scene.add(r)}windowTexture(t,e,n){const i=document.createElement("canvas");i.width=256,i.height=256;const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.globalAlpha=.08,r.fillStyle="#000";for(let c=0;c<256;c+=16)r.fillRect(0,c,256,1);r.globalAlpha=1;const a=256/e,o=256/n;for(let c=0;c<e;c++)for(let h=0;h<n;h++)r.fillStyle="#23324a",r.fillRect(h*o+o*.22,c*a+a*.22,o*.56,a*.5),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(h*o+o*.22,c*a+a*.22,o*.56,a*.08);const l=new br(i);return l.colorSpace=ze,l}emissiveWindows(t,e){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,256,256);const r=256/t,a=256/e;for(let o=0;o<t;o++)for(let l=0;l<e;l++)Math.random()<.55&&(i.fillStyle="#ffd98a",i.fillRect(l*a+a*.22,o*r+r*.22,a*.56,r*.5));return new br(n)}signTexture(t,e,n="#ffffff"){const i=document.createElement("canvas");i.width=512,i.height=96;const r=i.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.fillStyle=n,r.font="bold 54px Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(t.toUpperCase(),256,50,490);const a=new br(i);return a.colorSpace=ze,a}buildPlaces(){for(const t of me){const e=new en;e.position.set(t.x,0,t.z);const n=Math.max(1,Math.round(t.h/3.2)),i=Math.max(2,Math.round(t.w/3)),r=this.windowTexture(t.colour,n,i),a=this.emissiveWindows(n,i),o=new de({map:r,emissive:"#ffd98a",emissiveMap:a,emissiveIntensity:.05});this.windowMats.push(o);const l=new de({color:t.colour}),c=new Nt(new xe(t.w,t.h,t.d),[o,o,l,l,o,o]);c.position.y=t.h/2,c.castShadow=c.receiveShadow=!0,c.userData.place=t,e.add(c),this.placeMeshes.push(c);const h=new de({color:t.roof});if(t.w<=12){const v=new Nt(new Ke(.01,t.w*.75,2.4,4,1),h);v.rotation.y=Math.PI/4,v.scale.set(1,1,t.d/t.w),v.position.y=t.h+1.2,v.castShadow=!0,v.userData.place=t,e.add(v),this.placeMeshes.push(v)}else{const v=new Nt(new xe(t.w+.4,.6,t.d+.4),h);v.position.y=t.h+.3,v.castShadow=!0,v.userData.place=t,e.add(v),this.placeMeshes.push(v);const m=new Nt(new xe(3,1.4,2.5),new de({color:"#9aa0a6"}));m.position.set(t.w*.25,t.h+1.1,0),m.castShadow=!0,e.add(m)}const u=t.door[1]>t.z?1:-1,d=new Nt(new xe(2.2,2.8,.2),new de({color:"#3a2a20"}));d.position.set(t.door[0]-t.x,1.4,u*(t.d/2+.05)),e.add(d);const f=new Nt(new xe(3.6,.2,1.4),new de({color:t.roof}));f.position.set(t.door[0]-t.x,3.1,u*(t.d/2+.7)),f.castShadow=!0,e.add(f);const _=new Nt(new yi(Math.min(t.w-1,8),1.5),new Un({map:this.signTexture(t.name,t.roof),side:mn}));_.position.set(t.door[0]-t.x,Math.min(t.h-.9,4.4),u*(t.d/2+.06)),u<0&&(_.rotation.y=Math.PI),e.add(_),t.marker=new P(t.door[0],0,t.door[1]),this.scene.add(e)}}buildProps(){const t=gh(7);this.treeSpots=[],this.foliage=[];const e=new de({color:"#6b4528"}),n=["#3f7d3a","#4f9444","#2f6b34","#5c9e3c"].map(g=>new de({color:g})),i=new Ke(.22,.32,2.2,6),r=new Wo(1.6,0),a=new Vo(1.6,3.6,7),o=(g,M)=>{if(this.blockedAt(g,M,2.5)||Math.abs(g)<5||Math.abs(M)<5||this.zones.some(j=>Math.abs(g-j.x)<j.w/2+1.5&&Math.abs(M-j.z)<j.d/2+1.5))return;const N=new en,F=new Nt(i,e);F.position.y=1.1,F.castShadow=!0,N.add(F);const z=t()<.35,K=new Nt(z?a:r,n[Math.floor(t()*n.length)].clone());K.material.transparent=!0,this.foliage.push(K),K.position.y=z?3.6:3.1,K.castShadow=!0,K.rotation.y=t()*6;const H=.8+t()*.6;N.scale.setScalar(H),N.add(K),N.position.set(g,0,M),this.scene.add(N),this.treeSpots.push([g,M])};for(let g=-48;g<=48;g+=12)o(-6,g),o(6,g+6),o(g,-6),o(g+6,6);for(let g=0;g<70;g++)o((t()*2-1)*56,(t()*2-1)*56);const l=new de({color:"#2b2f36"}),c=new Ke(.08,.1,4,6),h=new Kn(.3,8,6),u=(g,M)=>{const N=new Nt(c,l);N.position.set(g,2,M),N.castShadow=!0,this.scene.add(N);const F=new de({color:"#fff3c4",emissive:"#ffd27a",emissiveIntensity:0}),z=new Nt(h,F);z.position.set(g,4.1,M),this.scene.add(z),this.lamps.push(z)};for(let g=-45;g<=45;g+=15)u(3.6,g+3),u(g+3,-3.6);const d=new de({color:"#7a5233"});for(let g=0;g<4;g++){const M=g*Math.PI/2+Math.PI/4,N=new Nt(new xe(2.2,.5,.7),d);N.position.set(Math.cos(M)*5.5,.35,Math.sin(M)*5.5),N.rotation.y=-M+Math.PI/2,N.castShadow=!0,this.scene.add(N)}const f=new Nt(new Ke(2.4,2.6,.7,24),new de({color:"#b7b0a2"}));f.position.y=.4,f.castShadow=!0,this.scene.add(f);const _=new Nt(new Ke(2.1,2.1,.1,24),new de({color:"#4fa3d9",emissive:"#1d4f73",emissiveIntensity:.3}));_.position.y=.72,this.scene.add(_),this.fountain={x:0,z:0,r:2.8};const v=new en,m=new de({color:"#c8102e"}),p=new de({color:"#1b2433",emissive:"#ffd98a",emissiveIntensity:.05});this.windowMats.push(p);const S=new Nt(new xe(9.5,4,2.6),m);S.position.y=2.3,S.castShadow=!0,v.add(S);for(const g of[1.9,3.5]){const M=new Nt(new xe(9.6,.8,2.65),p);M.position.y=g,v.add(M)}const x=new Ke(.5,.5,2.7,12),E=new de({color:"#111"});for(const g of[-3.2,3.2]){const M=new Nt(x,E);M.rotation.x=Math.PI/2,M.position.set(g,.5,0),v.add(M)}const L=new Nt(new yi(2.4,.5),new Un({map:this.signTexture("Town centre","#111","#ffb000")}));L.position.set(0,4.1,1.31),v.add(L),v.position.set(52,0,-11.6),this.scene.add(v);const T=new Nt(new xe(16,.06,11),new de({color:"#3f9a4a"}));T.position.set(49,.03,-48),T.receiveShadow=!0,this.scene.add(T);const A=new Un({color:"#f4f4f4"}),C=(g,M,N,F)=>{const z=new Nt(new xe(N,.07,F),A);z.position.set(g,.05,M),this.scene.add(z)};C(49,-53.4,15.4,.12),C(49,-42.6,15.4,.12),C(41.3,-48,.12,10.9),C(56.7,-48,.12,10.9),C(49,-48,.12,10.9);const W=new de({color:"#ffffff"});for(const g of[41.3,56.7]){for(const N of[-49.3,-46.7]){const F=new Nt(new Ke(.08,.08,1.6),W);F.position.set(g,.8,N),this.scene.add(F)}const M=new Nt(new xe(.16,.16,2.8),W);M.position.set(g,1.6,-48),this.scene.add(M)}}buildGrid(){const t=Math.round(hi*2/Tn);this.n=t,this.blocked=new Uint8Array(t*t);const e=(i,r,a,o)=>{for(let l=r;l<=o;l+=Tn*.5)for(let c=i;c<=a;c+=Tn*.5){const[h,u]=this.cell(c,l);h>=0&&u>=0&&h<t&&u<t&&(this.blocked[u*t+h]=1)}},n=.7;for(const i of me)e(i.x-i.w/2-n,i.z-i.d/2-n,i.x+i.w/2+n,i.z+i.d/2+n);for(const[i,r]of this.treeSpots)e(i-.6,r-.6,i+.6,r+.6);e(-this.fountain.r,-this.fountain.r,this.fountain.r,this.fountain.r);for(const i of this.zones)i.solid&&e(i.x-i.w/2-n,i.z-i.d/2-n,i.x+i.w/2+n,i.z+i.d/2+n);for(const i of me){const[r,a]=this.cell(i.door[0],i.door[1]);r>=0&&a>=0&&(this.blocked[a*t+r]=0)}}cell(t,e){return[Math.floor((t+hi)/Tn),Math.floor((e+hi)/Tn)]}cellCentre(t,e){return[t*Tn-hi+Tn/2,e*Tn-hi+Tn/2]}isBlocked(t,e){return t<0||e<0||t>=this.n||e>=this.n||this.blocked[e*this.n+t]===1}blockedAt(t,e,n){for(const i of me)if(Math.abs(t-i.x)<i.w/2+n&&Math.abs(e-i.z)<i.d/2+n||Math.hypot(t-i.door[0],e-i.door[1])<4)return!0;return!1}collides(t,e,n=.45){for(const i of me)if(Math.abs(t-i.x)<i.w/2+n&&Math.abs(e-i.z)<i.d/2+n)return!0;if(Math.hypot(t-this.fountain.x,e-this.fountain.z)<this.fountain.r+n)return!0;for(const i of this.zones)if(i.solid&&Math.abs(t-i.x)<i.w/2+n&&Math.abs(e-i.z)<i.d/2+n)return!0;return Math.abs(t)>hi-1||Math.abs(e)>hi-1}}function gh(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const ye={torso:new Ts(.3,.42,4,10),head:new Kn(.27,16,12),arm:new Ts(.085,.42,4,8),leg:new Ts(.11,.5,4,8),hand:new Kn(.08,8,6),shoe:new xe(.2,.12,.34),stripe:new xe(.03,.5,.04),logo:new xe(.11,.11,.02),hairShort:new Kn(.285,16,10,0,Math.PI*2,0,Math.PI*.55),hairAfro:new Kn(.36,14,10),hairLong:new Ke(.3,.26,.5,14,1,!0),eye:new Kn(.035,6,5),shadow:new Go(.45,20)},vc=new Un({color:"#1a1410"}),T0=new Un({color:"#000",transparent:!0,opacity:.22,depthWrite:!1});function Vi(s){return new de({color:s})}function Yo(s){const t=new en,e=new en;t.add(e);const n={suit:Vi(s.suit),piping:Vi(s.piping),skin:Vi(s.skin),hair:Vi(s.hair),legs:Vi(s.trousers||s.suit),shoe:Vi("#f2f2f2")},i=(v,m,p,S,x,E,L=1,T=1,A=1)=>{const C=new Nt(v,m);return C.position.set(S,x,E),C.scale.set(L,T,A),C.castShadow=!0,p.add(C),C};i(ye.torso,n.suit,e,0,1.18,0,1,1,.75),i(ye.logo,n.piping,e,.12,1.36,.23),i(ye.stripe,n.piping,e,-.3,1.2,0),i(ye.stripe,n.piping,e,.3,1.2,0);const r=new en;r.position.y=1.78,e.add(r),i(ye.head,n.skin,r,0,0,0),i(ye.eye,vc,r,-.09,.03,.24),i(ye.eye,vc,r,.09,.03,.24);const a=new en;r.add(a);const o=(v,m,p,S,x,E,L,T,A=0)=>{const C=new en;return C.position.set(v,m,0),e.add(C),i(p,S,C,0,-x/2,0),E&&i(E,L,C,0,T,A),C},l=o(-.38,1.5,ye.arm,n.suit,.6,ye.hand,n.skin,-.66),c=o(.38,1.5,ye.arm,n.suit,.6,ye.hand,n.skin,-.66),h=o(-.15,.88,ye.leg,n.legs,.72,ye.shoe,n.shoe,-.8,.06),u=o(.15,.88,ye.leg,n.legs,.72,ye.shoe,n.shoe,-.8,.06),d=new Nt(ye.shadow,T0);d.rotation.x=-Math.PI/2,d.position.y=.03,t.add(d);let f=0,_=0;return t.setLook=v=>{n.suit.color.set(v.suit),n.piping.color.set(v.piping),n.skin.color.set(v.skin),n.hair.color.set(v.hair),n.legs.color.set(v.trousers||v.suit),a.clear();const m=v.hairStyle||0;m===0&&i(ye.hairShort,n.hair,a,0,.02,-.01,1,1,1),m===1&&i(ye.hairAfro,n.hair,a,0,.12,-.04,1,.9,1),m===2&&(i(ye.hairShort,n.hair,a,0,.02,-.01),i(ye.hairLong,n.hair,a,0,-.22,-.05,1,1,.9)),m===3&&i(ye.hairShort,n.hair,a,0,0,-.01,.98,.7,.98)},t.setLook(s),t.animate=(v,m)=>{const p=Math.min(1,m/3);_+=(p-_)*Math.min(1,v*10),f+=v*(5+m*1.6)*(_>.02?1:0);const S=Math.sin(f)*_,x=.65+Math.min(m,8)*.03;h.rotation.x=S*x,u.rotation.x=-S*x,l.rotation.x=-S*x*.9,c.rotation.x=S*x*.9,e.position.y=Math.abs(Math.cos(f))*.06*_+Math.sin(performance.now()/600)*.01*(1-_),e.rotation.z=Math.sin(f)*.03*_},t}function Ur(s,t={}){const{bg:e="rgba(10,14,30,0.75)",fg:n="#ffffff",size:i=34,maxWidth:r=520}=t,a=document.createElement("canvas"),o=a.getContext("2d");o.font=`bold ${i}px Arial, sans-serif`;const l=A0(o,s,r),c=Math.min(r,Math.max(...l.map(_=>o.measureText(_).width)))+36,h=l.length*(i+8)+22;a.width=Math.ceil(c),a.height=Math.ceil(h),o.font=`bold ${i}px Arial, sans-serif`,o.fillStyle=e,C0(o,0,0,a.width,a.height,18),o.fill(),o.fillStyle=n,o.textAlign="center",o.textBaseline="top",l.forEach((_,v)=>o.fillText(_,a.width/2,12+v*(i+8)));const u=new br(a);u.colorSpace=ze;const d=new jg(new ah({map:u,depthTest:!1,transparent:!0})),f=.0085;return d.scale.set(a.width*f,a.height*f,1),d.renderOrder=10,d}function A0(s,t,e){const n=t.split(" "),i=[];let r="";for(const a of n){const o=r?r+" "+a:a;s.measureText(o).width>e&&r?(i.push(r),r=a):r=o}return r&&i.push(r),i}function C0(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}function qo(s,t,e){const n=s.n;let[i,r]=s.cell(t[0],t[1]),[a,o]=s.cell(e[0],e[1]);if(s.isBlocked(a,o)&&([a,o]=yc(s,a,o)),s.isBlocked(i,r)&&([i,r]=yc(s,i,r)),a<0)return null;const l=(E,L)=>L*n+E,c=l(i,r),h=l(a,o),u=new Float32Array(n*n).fill(1/0),d=new Int32Array(n*n).fill(-1),f=new Uint8Array(n*n),_=new L0,v=(E,L)=>{const T=Math.abs(E-a),A=Math.abs(L-o);return Math.max(T,A)+.414*Math.min(T,A)};u[c]=0,_.push(c,v(i,r));const m=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];let p=0;for(;_.size&&p++<4e4;){const E=_.pop();if(E===h)break;if(f[E])continue;f[E]=1;const L=E%n,T=E/n|0;for(const[A,C,W]of m){const g=L+A,M=T+C;if(s.isBlocked(g,M)||A&&C&&(s.isBlocked(L+A,T)||s.isBlocked(L,T+C)))continue;const N=l(g,M),F=u[E]+W;F<u[N]&&(u[N]=F,d[N]=E,_.push(N,F+v(g,M)))}}if(d[h]===-1&&h!==c)return null;const S=[];for(let E=h;E!==-1&&(S.push(E),E!==c);E=d[E]);S.reverse();const x=S.map(E=>s.cellCentre(E%n,E/n|0));return x[x.length-1]=[e[0],e[1]],s.isBlocked(...s.cell(e[0],e[1]))&&(x[x.length-1]=s.cellCentre(a,o)),P0(s,[[t[0],t[1]],...x])}function yc(s,t,e){for(let n=1;n<12;n++)for(let i=-n;i<=n;i++)for(let r=-n;r<=n;r++)if(Math.max(Math.abs(r),Math.abs(i))===n&&!s.isBlocked(t+r,e+i))return[t+r,e+i];return[-1,-1]}function R0(s,t,e){const n=Math.hypot(e[0]-t[0],e[1]-t[1]),i=Math.ceil(n/.35);for(let r=1;r<i;r++){const a=r/i,o=t[0]+(e[0]-t[0])*a,l=t[1]+(e[1]-t[1])*a;for(const[c,h]of[[0,0],[.35,0],[-.35,0],[0,.35],[0,-.35]])if(s.isBlocked(...s.cell(o+c,l+h)))return!1}return!0}function P0(s,t){if(t.length<3)return t.slice(1);const e=[];let n=0;for(;n<t.length-1;){let i=n+1;for(let r=t.length-1;r>n+1;r--)if(R0(s,t[n],t[r])){i=r;break}e.push(t[i]),n=i}return e}class L0{constructor(){this.k=[],this.p=[]}get size(){return this.k.length}push(t,e){const n=this.k,i=this.p;n.push(t),i.push(e);let r=n.length-1;for(;r>0;){const a=r-1>>1;if(i[a]<=i[r])break;[n[r],n[a]]=[n[a],n[r]],[i[r],i[a]]=[i[a],i[r]],r=a}}pop(){const t=this.k,e=this.p,n=t[0],i=t.pop(),r=e.pop();if(t.length){t[0]=i,e[0]=r;let a=0;for(;;){const o=2*a+1,l=o+1;let c=a;if(o<t.length&&e[o]<e[c]&&(c=o),l<t.length&&e[l]<e[c]&&(c=l),c===a)break;[t[a],t[c]]=[t[c],t[a]],[e[a],e[c]]=[e[c],e[a]],a=c}}return n}}const xc=["#d93636","#262626","#34995a","#f2bf33","#8c59bf","#e6e6e6","#f2802a","#4cb3d9","#121214"],Mc=["#26304a","#3b3b3b","#5a4a3a","#1f2a44"],D0=new Ke(.7,.7,2.2,8),I0=new Un({visible:!1});class U0{constructor(t,e){this.scene=t,this.world=e,this.list=[],this.hitMeshes=[];const n=gh(42);So.forEach((i,r)=>{const a={skin:Ps[Math.floor(n()*Ps.length)],hair:Xi[Math.floor(n()*4)],hairStyle:Math.floor(n()*4),suit:xc[r%xc.length],piping:"#f0f0f0",trousers:Mc[Math.floor(n()*Mc.length)]},o=Yo(a),l=this.randomSpot(n);o.position.set(l[0],0,l[1]),t.add(o);const c=new Nt(D0,I0);c.position.y=1.1,o.add(c);const h={name:i,char:o,path:[],wait:n()*4,speed:1.6+n()*.8,bubble:null,bubbleUntil:0,nextLine:5+n()*25,rng:n};c.userData.student=h,this.hitMeshes.push(c),this.list.push(h)})}randomSpot(t){for(let e=0;e<30;e++)if(t()<.55){const n=me[Math.floor(t()*me.length)],i=t()<.5?-1:1,r=n.door[0]+i*(2.5+t()*2),a=n.door[1]+(n.door[1]>0?-1.5:1.5)*t();if(!this.world.collides(r,a,.6))return[r,a]}else{const n=t()<.5,i=(t()*2-1)*48,r=n?t()*4-2:i,a=n?i:t()*4-2;if(!this.world.collides(r,a,.6))return[r,a]}return[0,-10]}say(t,e,n=5){t.bubble&&t.char.remove(t.bubble),t.bubble=Ur(`${t.name}: ${e}`,{bg:"rgba(255,255,255,0.92)",fg:"#111",size:30,maxWidth:420}),t.bubble.position.y=2.75,t.char.add(t.bubble),t.bubbleUntil=performance.now()+n*1e3}update(t,e,n){for(const i of this.list){let r=0;if(i.talkUntil&&n<i.talkUntil)i.char.lookAt(e.x,0,e.z);else if(i.wait>0)i.wait-=t;else if(i.path.length){const[a,o]=i.path[0],l=i.char.position,c=a-l.x,h=o-l.z,u=Math.hypot(c,h);if(u<.2)i.path.shift(),i.path.length||(i.wait=3+i.rng()*9);else{const d=Math.min(u,i.speed*t);l.x+=c/u*d,l.z+=h/u*d;const f=Math.atan2(c,h);i.char.rotation.y=Ds(i.char.rotation.y,f,Math.min(1,t*8)),r=i.speed}}else{const a=this.randomSpot(i.rng);i.path=qo(this.world,[i.char.position.x,i.char.position.z],a)||[],i.path.length||(i.wait=2)}i.char.animate(t,r),i.bubble&&performance.now()>i.bubbleUntil&&(i.char.remove(i.bubble),i.bubble=null),i.nextLine-=t,i.nextLine<=0&&(i.nextLine=20+i.rng()*30,i.char.position.distanceTo(e)<22&&this.say(i,pc[Math.floor(i.rng()*pc.length)],4.5))}}chat(t,e,n){if(t.talkUntil=performance.now()+5e3,!e.chatWith(t.name))return;const i=mc[Math.floor(Math.random()*mc.length)];this.say(t,`Alright ${n}! ${i}`,6),e.notify(`${t.name}: "${i}" (Rep +1)`,"good")}}function Ds(s,t,e){let n=(t-s+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),s+n*e}const Gt=s=>document.getElementById(s),Ue=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),pr=["Tolu","Jordan","Femi","Aaliyah","Kai","Simi","Ola","Remi","Zara","Dami","Leah","Musa","Chidi","Ife","Theo","Nia","Bayo","Esme","Yusuf","Ada"];class N0{constructor(t,e){this.game=t,this.hooks=e,this.screens=Gt("screens"),this.sheetOpen=!1,this.campusLog=[],this.pendingTerm=null,this.pendingYear=null,t.on("notify",(n,i)=>this.toast(n,i)),t.on("changed",()=>this.updateHud()),t.on("time",()=>this.updateClock()),t.on("mission",()=>this.updateMission()),t.on("dayreport",n=>this.showDayReport(n)),t.on("gameover",()=>this.showGameOver()),t.on("yearreport",n=>{this.pendingYear=n}),t.on("termreport",n=>{this.pendingTerm=n,setTimeout(()=>{this.pendingTerm&&!this.sheetOpen&&this.showTermReport()},60)}),Gt("bMissions").onclick=()=>this.showMissions(),Gt("bPhone").onclick=()=>this.hooks.openPhone(),Gt("bBag").onclick=()=>this.showWardrobe(),Gt("bBiz").onclick=()=>this.showBusinesses(),Gt("bMenu").onclick=()=>this.showMenu(),Gt("mGo").onclick=()=>this.missionAction()}open(t,{dismiss:e=!0,cls:n=""}={}){var r,a;this.close();const i=document.createElement("div");return i.className="screen",i.innerHTML=`<div class="sheet ${n}">${t}</div>`,e&&i.addEventListener("pointerdown",o=>{o.target===i&&this.close()}),this.screens.appendChild(i),this.sheetOpen=!0,(a=(r=this.hooks).onSheet)==null||a.call(r,!0),i}close(){var t,e;this.screens.innerHTML="",this.sheetOpen&&(this.sheetOpen=!1,(e=(t=this.hooks).onSheet)==null||e.call(t,!1))}bind(t,e,n){t.querySelectorAll(e).forEach(i=>i.addEventListener("click",()=>n(i.dataset.id,i)))}showTitle({hasSave:t,profile:e,onNew:n,onContinue:i,onEdit:r}){const a=this.open(`
      <div class="logo">FRESHERS</div>
      <div class="by">A DEGESH GAME &middot; ${lc}</div>
      <p>You've just started uni in London. Your student loan has landed, rent leaves every Monday, and the flat next door keeps nicking your milk.</p>
      <p><b>Tap anywhere to walk. Tap a building to go in.</b> Work, study, party, buy DEGESH fits and businesses, and meet other students online.</p>
      ${t?`<button class="primary" id="tContinue">Continue as ${Ue((e==null?void 0:e.name)||"you")}</button><button class="ghost" id="tNew">New game</button>`:'<button class="primary" id="tNew">Start uni</button>'}
      ${t?'<button class="ghost" id="tEdit">Change look</button>':""}
    `,{dismiss:!1});a.id="title",a.querySelector(".sheet").style.background="transparent",a.querySelector(".sheet").style.border="0",a.querySelector(".sheet").style.boxShadow="none";const o=a.querySelector("#tContinue");o&&(o.onclick=()=>{this.close(),i()}),a.querySelector("#tNew").onclick=()=>{if(t&&!a.dataset.sure){a.dataset.sure=1,a.querySelector("#tNew").textContent="Sure? This wipes your save. Tap again";return}this.close(),n()};const l=a.querySelector("#tEdit");l&&(l.onclick=()=>{this.close(),r()})}showCreator(t,e){const n={...t.look};let i=t.name||pr[Math.floor(Math.random()*pr.length)];const r=()=>{const a=this.open(`
        <h2>Create your fresher</h2>
        <p class="sub">You start in a DEGESH Royal Blue tracksuit. More colourways at the DEGESH Pop-up.</p>
        <label class="k">Name</label>
        <div class="row"><input class="name" id="cName" maxlength="16" value="${Ue(i)}" style="flex:1" /><button class="chip" id="cRand">Random</button></div>
        <label class="k">Skin tone</label>
        <div class="row">${Ps.map((l,c)=>`<button class="swatch ${n.skin===l?"on":""}" data-id="${c}" data-k="skin" style="background:${l}"></button>`).join("")}</div>
        <label class="k">Hair colour</label>
        <div class="row">${Xi.map((l,c)=>`<button class="swatch ${n.hair===l?"on":""}" data-id="${c}" data-k="hair" style="background:${l}"></button>`).join("")}</div>
        <label class="k">Hair style</label>
        <div class="row">${cc.map((l,c)=>`<button class="chip ${n.hairStyle===c?"on":""}" data-id="${c}" data-k="style">${l}</button>`).join("")}</div>
        <button class="primary" id="cGo">Looks good</button>
      `,{dismiss:!1});a.style.placeItems="center start",a.style.background="rgba(5,9,26,0.25)";const o=a.querySelector("#cName");o.oninput=()=>{i=o.value},a.querySelector("#cRand").onclick=()=>{i=pr[Math.floor(Math.random()*pr.length)],r()},this.bind(a,"[data-k]",(l,c)=>{const h=Number(l);c.dataset.k==="skin"&&(n.skin=Ps[h]),c.dataset.k==="hair"&&(n.hair=Xi[h]),c.dataset.k==="style"&&(n.hairStyle=h),this.hooks.previewLook(n),r()}),a.querySelector("#cGo").onclick=()=>{this.close(),e({name:(i||"").trim().slice(0,16)||"Fresher",look:n})}};this.hooks.previewLook(n),r()}showHud(){Gt("hud").classList.remove("hidden"),this.updateHud(),this.updateMission()}updateClock(){const t=this.game;t.state&&(Gt("clock").textContent=`${t.weekday} ${t.timeText} · ${t.period}${t.fastForward?"  ⏩":""}`,Gt("week").textContent=`Day ${t.s.day} · Week ${t.week}`)}updateHud(){const t=this.game;if(!t.state)return;const e=t.s;Gt("pname").textContent=e.name,Gt("money").textContent=Ot(e.money),Gt("money").classList.toggle("neg",e.money<0);for(const[n,i]of[["Grades",e.stats.grades],["Energy",e.stats.energy],["Rep",e.stats.rep],["Stress",e.stats.stress],["Heat",e.heat]])Gt("b"+n).style.width=`${Math.max(0,Math.min(100,i))}%`,Gt("v"+n).textContent=Math.round(i);Gt("heatNote").textContent=e.heat>0?t.heatName:"",Gt("nextLecture").textContent="Next lecture: "+t.nextLectureText(),this.updateClock()}missionPlace(){const t=this.game.missionStep;if(!t)return null;const e=t.id.startsWith("Lecture")?"Lecture":t.id;if(e==="Sleep")return me.find(i=>i.id==="halls");if(e==="BuyOutfit")return me.find(i=>i.id==="degesh");if(e==="BuyBusiness")return me.find(i=>i.id==="hub");if(e==="MoveHouse")return me.find(i=>i.id==="halls");const n=i=>i.some(r=>{var a,o;return r===e||((o=(a=xi[r])==null?void 0:a.tags)==null?void 0:o.includes(e))});return me.find(i=>n(i.actions))||(n(Er.actions)?me.find(i=>i.id==="bus"):null)}updateMission(){const t=this.game;if(!t.state)return;const e=t.mission,n=t.missionStep;if(!e||!n){Gt("mK").textContent="All missions complete",Gt("mT").textContent="Free play: grow your businesses, buy the student house, rule campus.",Gt("mGo").classList.add("hidden");return}const i=n.count>1?` (${t.s.mission.progress}/${n.count})`:"";Gt("mK").textContent=`Mission ${t.s.mission.i+1}/${Mo.length}: ${e.title} · step ${t.s.mission.step+1}/${e.steps.length}`,Gt("mT").textContent=n.text+i;const r=uc[n.id];Gt("mGo").textContent=r?"📱 Open phone":"Take me there",Gt("mGo").classList.toggle("hidden",!r&&!this.missionPlace())}missionAction(){const t=this.game.missionStep,e=t&&uc[t.id];if(e)return this.hooks.openPhone(e);this.hooks.goTo(this.missionPlace())}toast(t,e="info"){const n=document.createElement("div");n.className=`toast card ${e}`,n.textContent=t;const i=Gt("toasts");i.prepend(n);const r=innerWidth<760||innerHeight<500?3:4;for(;i.children.length>r;)i.lastChild.remove();setTimeout(()=>n.remove(),6e3)}setPrompt(t){const e=Gt("prompt");if(!t){e.classList.add("hidden");return}e.textContent=t,e.classList.remove("hidden")}openPlace(t){const e=this.game,n=[];for(const a of t.actions)if(a==="Sleep"){const o=e.canSleep();n.push(pe("Sleep",o||`Until 08:00 · ${Dn[e.s.housing].name}`,o?"":"🛌",!!o,"Sleep"))}else if(a==="Housing")n.push(pe("Accommodation office",`You live in: ${Dn[e.s.housing].name}`,"›",!1,"Housing"));else if(a==="DegeshShop")n.push(pe("Browse the DEGESH shop","New tracksuits, more Rep","›",!1,"DegeshShop"));else if(a==="Businesses")n.push(pe("Buy a business","Earn money every morning","›",!1,"Businesses"));else if(a==="Hardship"){const o=e.hardshipBlocked();n.push(pe("Apply to the hardship fund",o||"£150 if you are under £50. Once a term","+£150",!!o,"Hardship"))}else if(a==="Barber")n.push(pe("Barber: new hairstyle","Change your hair style and colour (1.5h incl. bus) · Rep +2",Ot(Wi),!e.canAfford(Wi),"Barber"));else if(a==="Town")n.push(pe("Catch the bus into town","Restaurant shifts, clubs, the cinema and the market","🚌 ›",!1,"Town"));else{const o=xi[a],l=e.blocked(a),c=o.money?o.money.type==="JobWage"||o.money.type==="HustleProfit"?`+${Ot(o.money.amount)}`:Ot(o.money.amount):"",h=o.hours>=1?`${o.hours}h`:`${Math.round(o.hours*60)}min`;n.push(pe(o.name,l||F0(o),[c,h].filter(Boolean).join(" · "),!!l,a))}const i=this.nextOpening(t);i&&n.push(pe(`Wait until ${String(i).padStart(2,"0")}:00`,"Skip ahead to when it starts","⏳",!1,"Wait:"+i));const r=this.open(`<h2>${Ue(t.name)}</h2><p class="sub">${Ue(t.blurb)}</p>${n.join("")}<button class="ghost" id="xClose">${t.virtual?"Get the bus back":"Leave"}</button>`);r.querySelector("#xClose").onclick=()=>this.close(),this.bind(r,".opt",a=>{if(a==="Sleep"){this.close(),e.sleep();return}if(a==="Housing")return this.showHousing();if(a==="DegeshShop")return this.showWardrobe(!0);if(a==="Businesses")return this.showBusinesses(!0);if(a==="Hardship")return e.hardship(),this.openPlace(t);if(a==="Town")return this.openPlace(Er);if(a==="Barber")return this.showBarber();if(a.startsWith("Wait:")){e.advance(Number(a.slice(5))-e.s.hour+.01),this.openPlace(t);return}e.doActivity(a),this.openPlace(t)})}nextOpening(t){const e=this.game,n=e.s.hour;let i=null;for(const r of t.actions){const a=xi[r];if(!a||!e.blocked(r))continue;let o=null;if(a.needsLecture){const l=e.examWeek?null:Ji.find(c=>c.day===e.weekdayIndex&&c.start>n);l&&(o=l.start)}else if(a.needsExam){const l=e.examWeek?ji.find(c=>c.wd===e.weekdayIndex&&c.start>n):null;l&&(o=l.start)}else a.open&&n<a.open[0]&&(o=a.open[0]);o!==null&&o-n<=8&&(i===null||o<i)&&(i=o)}return t.actions.includes("Sleep")&&e.canSleep()&&n<20&&20-n<=8&&(i=i===null?20:Math.min(i,20)),i}showHousing(){const t=this.game,e=t.s.housing,n=Dn.map((r,a)=>{if(a===e)return pe(r.name,`Rent ${Ot(r.rent)}/week · where you live now`,"Home",!0,a);const o=r.deposit?`${Ot(r.deposit)} deposit`:"Free to move",l=r.deposit&&!t.canAfford(r.deposit);return pe(`Move to: ${r.name}`,`Rent ${Ot(r.rent)}/week · sleep clears ${-r.sleepStress} Stress`,o,l,a)}),i=this.open(`<h2>Accommodation office</h2><p class="sub">Rent leaves every Monday. Your own place means proper sleep.</p>${n.join("")}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",r=>{t.moveHouse(Number(r)),this.showHousing()})}showWardrobe(t=!1){const e=this.game,n=Ls.map(r=>e.s.outfit===r.id?pe(r.name,"Wearing","✓",!0,r.id,r.suit):e.s.owned.includes(r.id)?pe(r.name,"In your wardrobe","Wear",!1,r.id,r.suit):t?pe(r.name,`Rep +${r.rep}`,`Buy ${Ot(r.price)}`,!e.canAfford(r.price),r.id,r.suit):pe(r.name,`Buy it at the DEGESH Pop-up · Rep +${r.rep}`,Ot(r.price),!0,r.id,r.suit)),i=this.open(`<h2>${t?"DEGESH Pop-up":"Wardrobe"}</h2><p class="sub">${t?"Fresh drops on campus. Every new fit gets you noticed.":"Tap an outfit to wear it."}</p>${n.join("")}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",r=>{e.s.owned.includes(r)?e.wear(r):e.buyOutfit(r),this.showWardrobe(t)})}showBusinesses(t=!1){const e=this.game,n=Ms.map(r=>{if(e.s.businesses.includes(r.id))return pe(r.name,`${r.blurb} · yours`,`+${Ot(r.perDay)}/day`,!0,r.id);const a=e.s.stats.rep<r.needRep?`Needs Rep ${r.needRep}`:"";return t?pe(r.name,a||r.blurb,`${Ot(r.price)} · +${Ot(r.perDay)}/day`,!!a||!e.canAfford(r.price),r.id):pe(r.name,a||`${r.blurb} · buy it at the Hustle Hub`,`${Ot(r.price)} · +${Ot(r.perDay)}/day`,!0,r.id)}),i=this.open(`<h2>${t?"Hustle Hub":"Your businesses"}</h2><p class="sub">Businesses pay you every morning. You earn <b>${Ot(e.dailyIncome)}</b> a day right now.</p>${n.join("")}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",r=>{e.buyBusiness(r),this.showBusinesses(t)})}showBank(){const t=this.game,e=t.s.ledger.slice(0,25).map(i=>`<tr><td>Day ${i.day} ${i.time}</td><td>${Ue(i.note)}</td><td class="amt ${i.amount>=0?"pos":"negc"}">${i.amount>=0?"+":""}${Ot(i.amount)}</td></tr>`).join(""),n=this.open(`<h2>Bank</h2><p class="sub">Balance <b>${Ot(t.s.money)}</b> · overdraft up to £500 · rent ${Ot(Dn[t.s.housing].rent)} every Monday · businesses +${Ot(t.dailyIncome)}/day</p><table class="ledger">${e||"<tr><td>No transactions yet</td></tr>"}</table><button class="ghost" id="xClose">Close</button>`);n.querySelector("#xClose").onclick=()=>this.close()}showMissions(){const t=this.game,e=Mo.map((r,a)=>{const o=a<t.s.mission.i?"✓ Done":a===t.s.mission.i?"Now":"Locked";return pe(r.title,a===t.s.mission.i&&t.missionStep?t.missionStep.text:r.intro,o,a!==t.s.mission.i,a)}),n=Ji.map(r=>`${["","Mon","Tue","Wed","Thu","Fri"][r.day]} ${r.start}:00 ${r.module}`).join(" · "),i=this.open(`<h2>Missions</h2><p class="sub">Timetable (Lecture Block): ${n}. Miss one and Grades drop.</p>${e.join("")}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",()=>{this.close(),this.missionAction()})}showMenu(){const t=this.hooks.isMuted(),e=this.open(`
      <h2>Menu</h2><p class="sub">Freshers ${lc}. Your progress saves automatically in this browser.</p>
      ${pe("How to play","Tap the ground to walk, tap a building to go in. Drag to turn the camera, scroll or pinch to zoom. WASD works too.","",!0,"help")}
      ${pe(t?"Sound: off":"Sound: on","Tap to switch",t?"🔇":"🔊",!1,"mute")}
      ${pe("Save now","Also saves every time you sleep","",!1,"save")}
      ${pe("Main menu","New game, change look","",!1,"title")}
      <button class="ghost" id="xClose">Back to uni</button>`);e.querySelector("#xClose").onclick=()=>this.close(),this.bind(e,".opt",n=>{n==="mute"&&(this.hooks.toggleMute(),this.showMenu()),n==="save"&&(this.game.save(),this.close()),n==="title"&&(this.game.save(!0),location.reload())})}showDayReport(t){const e=(i,r,a,o)=>{const l=o?t[r]:Math.round(t[r]);if(!l)return`<tr><td>${i}</td><td class="amt" style="color:var(--muted)">no change</td></tr>`;const c=l>0===a;return`<tr><td>${i}</td><td class="amt ${c?"pos":"negc"}">${l>0?"+":""}${o?Ot(l):l}</td></tr>`},n=this.open(`<h2>Day ${t.day} wrap-up</h2><p class="sub">${t.weekday}</p>
      <table class="ledger">${e("Money","money",!0,!0)}${e("Grades","grades",!0)}${e("Rep","rep",!0)}${e("Stress","stress",!1)}${t.heat?e("Heat","heat",!1):""}</table>
      <p class="sub" style="margin-top:12px">${t.did.length?"You did: "+Ue(t.did.join(", ")):"You did nothing much. Tomorrow's a new day."}</p>
      ${t.missions?`<p style="color:var(--gold);font-weight:800">Missions completed: ${t.missions}</p>`:""}
      <button class="primary" id="xClose">New day</button>`);n.querySelector("#xClose").onclick=()=>{this.close(),this.pendingTerm&&this.showTermReport()}}showTermReport(){const t=this.pendingTerm;if(this.pendingTerm=null,!t)return;const e=t.marks.map(i=>`<tr><td>${Ue(i.title)}</td><td class="amt ${i.mark>=40?"pos":"negc"}">${i.mark}%</td></tr>`).join(""),n=this.open(`<h2>Term ${t.term} results</h2><p class="sub">Average <b>${t.avg}%</b> · <b style="color:var(--gold)">${Ue(t.cls)}</b> · attendance ${t.attendance}%</p>
      <table class="ledger">${e||"<tr><td>No marks this term. Hand in your coursework!</td></tr>"}</table>
      <p class="sub" style="margin-top:12px">A new term starts today and your next student loan has landed.</p>
      <button class="primary" id="xClose">Start term ${t.term+1}</button>`);n.querySelector("#xClose").onclick=()=>{this.close(),this.pendingYear&&this.showYearReport()}}showYearReport(){const t=this.pendingYear;if(this.pendingYear=null,!t)return;const e=(i,r)=>`<tr><td>${i}</td><td class="amt">${r}</td></tr>`,n=this.open(`<div class="logo" style="font-family:'Archivo Black';font-size:44px;text-align:center;line-height:1">YEAR ${t.year}<br>COMPLETE</div>
      <p class="sub" style="text-align:center;margin-top:10px">You survived year ${t.year} of uni. Here's how it went.</p>
      <table class="ledger">
        ${e("Year average",`${t.avg}% · <span style="color:var(--gold)">${Ue(t.cls)}</span>`)}
        ${e("Net worth",Ot(t.worth))}
        ${e("Rep",Math.round(t.rep))}
        ${e("Businesses owned",t.businesses)}
        ${e("Friends",t.friends)}
        ${e("Relationship",t.partner?"❤️ "+Ue(t.partner):"Single")}
        ${e("DEGESH fits",t.outfits)}
        ${e("Missions done",t.missions)}
      </table>
      <p class="sub" style="margin-top:12px">Screenshot this and flex it. Year ${t.year+1} starts now: same campus, bigger goals.</p>
      <button class="primary" id="xClose">Start year ${t.year+1}</button>`,{dismiss:!1});n.querySelector("#xClose").onclick=()=>this.close()}showBarber(){const t=this.game,e={...this.hooks.getLook()},n=()=>{const i=this.open(`<h2>Barber</h2><p class="sub">Fresh cut, ${Ot(Wi)}. Takes 1.5 hours with the bus.</p>
        <label class="k">Hair style</label>
        <div class="row">${cc.map((r,a)=>`<button class="chip ${e.hairStyle===a?"on":""}" data-id="${a}" data-k="style">${r}</button>`).join("")}</div>
        <label class="k">Hair colour</label>
        <div class="row">${Xi.map((r,a)=>`<button class="swatch ${e.hair===r?"on":""}" data-id="${a}" data-k="hair" style="background:${r}"></button>`).join("")}</div>
        <button class="primary" id="bGo" ${t.canAfford(Wi)?"":"disabled"}>Get the cut · ${Ot(Wi)}</button>
        <button class="ghost" id="xClose">Not today</button>`);i.style.placeItems="center start",i.style.background="rgba(5,9,26,0.25)",this.bind(i,"[data-k]",(r,a)=>{a.dataset.k==="style"&&(e.hairStyle=Number(r)),a.dataset.k==="hair"&&(e.hair=Xi[Number(r)]),this.hooks.previewLook(e),n()}),i.querySelector("#bGo").onclick=()=>{t.barber(e)&&this.close()},i.querySelector("#xClose").onclick=()=>{this.hooks.previewLook(this.hooks.getLook()),this.openPlace(Er)}};this.hooks.previewLook(e),n()}showGameOver(){this.open('<h2>Kicked out</h2><p class="sub">Your grades hit zero. Uni is over... for this run.</p><button class="primary" id="xNew">Start again</button>',{dismiss:!1}).querySelector("#xNew").onclick=()=>{this.game.wipe(),location.reload()}}showChat(t){Gt("chat").classList.remove("hidden"),Gt("chatForm").onsubmit=e=>{e.preventDefault();const n=Gt("chatInput").value.trim();n&&t(n),Gt("chatInput").value="",Gt("chatInput").blur()}}addChat(t,e,n=!1){var a,o;this.campusLog.push({name:t,text:e,me:n}),this.campusLog.length>60&&this.campusLog.shift(),(o=(a=this.hooks).onCampus)==null||o.call(a);const i=Gt("chatLog"),r=document.createElement("div");for(r.innerHTML=`<b>${Ue(t)}:</b> ${Ue(e)}`,i.appendChild(r);i.children.length>40;)i.firstChild.remove();i.scrollTop=i.scrollHeight}setOnline(t,e){Gt("online").classList.toggle("live",t),Gt("onlineText").textContent=t?`${e} online`:"Offline (single-player)"}}function pe(s,t,e,n,i,r){const a=r?`<span class="swatch" style="background:${r};width:28px;height:28px;border-radius:8px;flex:none"></span>`:"";return`<button class="opt" data-id="${i}" ${n?"disabled":""}>${a}<span style="flex:1"><div class="l">${Ue(s)}</div><div class="d">${Ue(t||"")}</div></span><span class="r">${Ue(e||"")}</span></button>`}function F0(s){const t=s.stats||{},e=[];return t.grades&&e.push(`Grades ${t.grades>0?"+":""}${t.grades}`),t.rep&&e.push(`Rep ${t.rep>0?"+":""}${t.rep}`),t.energy&&e.push(`Energy ${t.energy>0?"+":""}${t.energy}`),t.stress&&e.push(`Stress ${t.stress>0?"+":""}${t.stress}`),t.heat&&e.push(`Heat +${t.heat}`),s.fail&&e.push(`${Math.round(s.fail.chance*100)}% risk`),e.join(" · ")}const O0="modulepreload",k0=function(s,t){return new URL(s,t).href},Sc={},B0=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=Promise.allSettled(e.map(c=>{if(c=k0(c,n),c in Sc)return;Sc[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const v=a[_];if(v.href===c&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":O0,h||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((_,v)=>{f.addEventListener("load",_),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},z0=.2;class H0{constructor(t,e){this.scene=t,this.ui=e,this.others=new Map,this.players=new Map,this.stats=new Map,this.handlers={},this.live=!1,this.id=Math.random().toString(36).slice(2,10),this.sendTimer=0,this.last=null}async connect(t){this.profile=t;let e=null;try{const n=await fetch("./config.json",{cache:"no-store"});n.ok&&(e=await n.json())}catch{}if(!e||!e.supabaseUrl||!e.supabaseAnonKey){this.ui.setOnline(!1);return}try{const{createClient:n}=await B0(async()=>{const{createClient:r}=await import("./index-B5W6PeoS.js");return{createClient:r}},[],import.meta.url),i=n(e.supabaseUrl,e.supabaseAnonKey,{realtime:{params:{eventsPerSecond:20}}});this.channel=i.channel(e.room||"freshers-campus",{config:{presence:{key:this.id},broadcast:{self:!1}}}),this.channel.on("presence",{event:"sync"},()=>this.syncPresence()),this.channel.on("broadcast",{event:"pos"},({payload:r})=>this.onPos(r)),this.channel.on("broadcast",{event:"chat"},({payload:r})=>this.onChat(r)),this.channel.on("broadcast",{event:"look"},({payload:r})=>this.onLook(r)),this.channel.on("broadcast",{event:"dm"},({payload:r})=>{var a,o;r.to===this.id&&((o=(a=this.handlers).onDM)==null||o.call(a,r))}),this.channel.on("broadcast",{event:"post"},({payload:r})=>{var a,o;return(o=(a=this.handlers).onPost)==null?void 0:o.call(a,r)}),this.channel.subscribe(async r=>{r==="SUBSCRIBED"?(await this.channel.track({name:t.name,look:t.look,stats:this.myStats||null}),this.live=!0,this.ui.showChat(a=>this.sendChat(a)),this.syncPresence()):(r==="CHANNEL_ERROR"||r==="TIMED_OUT"||r==="CLOSED")&&(this.live=!1,this.ui.setOnline(!1))})}catch(n){console.warn("[Freshers] online mode unavailable",n),this.ui.setOnline(!1)}}syncPresence(){var n,i;const t=this.channel.presenceState(),e=new Set(Object.keys(t).filter(r=>r!==this.id));this.players.clear(),this.stats.clear();for(const r of e){const a=t[r][t[r].length-1];this.players.set(r,a.name),this.stats.set(r,a.stats||null),this.others.has(r)||this.spawn(r,a.name,a.look)}(i=(n=this.handlers).onPlayers)==null||i.call(n);for(const r of[...this.others.keys()])e.has(r)||this.despawn(r);this.ui.setOnline(!0,e.size+1)}spawn(t,e,n){const i=Yo(n);i.visible=!1;const r=Ur(e,{size:28});r.position.y=2.4,i.add(r),this.scene.add(i),this.others.set(t,{char:i,label:r,name:e,look:n,target:null,speed:0})}despawn(t){const e=this.others.get(t);e&&(this.scene.remove(e.char),this.others.delete(t))}onPos(t){this.others.has(t.id)||this.spawn(t.id,t.name||"Fresher",t.look||{});const e=this.others.get(t.id);e.char.visible||(e.char.position.set(t.x,0,t.z),e.char.visible=!0),e.target=new P(t.x,0,t.z),e.yaw=t.r}onLook(t){const e=this.others.get(t.id);e&&(e.look=t.look,e.char.setLook(t.look))}onChat(t){this.ui.addChat(t.name,t.text);const e=this.others.get(t.id);e&&this.bubble(e.char,`${t.name}: ${t.text}`)}bubble(t,e){t.userData.bubble&&t.remove(t.userData.bubble);const n=Ur(e,{bg:"rgba(255,255,255,0.92)",fg:"#111",size:30,maxWidth:420});n.position.y=3,t.add(n),t.userData.bubble=n,clearTimeout(t.userData.bubbleTimer),t.userData.bubbleTimer=setTimeout(()=>{t.remove(n),t.userData.bubble===n&&(t.userData.bubble=null)},6e3)}sendChat(t){if(!this.live)return;const e={id:this.id,name:this.profile.name,text:t.slice(0,120)};this.channel.send({type:"broadcast",event:"chat",payload:e}),this.ui.addChat(this.profile.name,e.text,!0),this.playerChar&&this.bubble(this.playerChar,`${this.profile.name}: ${e.text}`)}updateStats(t){const e=JSON.stringify(t);e!==this.lastStats&&(this.lastStats=e,this.myStats=t,this.live&&this.channel.track({name:this.profile.name,look:this.profile.look,stats:t}))}sendDM(t,e){return this.live?(this.channel.send({type:"broadcast",event:"dm",payload:{id:this.id,to:t,name:this.profile.name,text:e.slice(0,200)}}),!0):!1}sendPost(t){this.live&&this.channel.send({type:"broadcast",event:"post",payload:{id:this.id,...t}})}sendLook(t){this.profile.look=t,this.live&&this.channel.send({type:"broadcast",event:"look",payload:{id:this.id,look:t}})}update(t,e){this.playerChar=e;for(const r of this.others.values()){if(!r.target)continue;const a=r.char.position,o=a.distanceTo(r.target),l=Math.min(o,Math.max(4,o*4)*t);o>15?a.copy(r.target):o>.01&&a.add(r.target.clone().sub(a).setLength(l)),r.yaw!==void 0&&(r.char.rotation.y=Ds(r.char.rotation.y,r.yaw,Math.min(1,t*10))),r.char.animate(t,o>.05?Math.min(8,o/Math.max(t,.016)):0)}if(!this.live)return;this.sendTimer-=t;const n=e.position,i=!this.last||Math.abs(this.last.x-n.x)>.05||Math.abs(this.last.z-n.z)>.05;this.sendTimer<=0&&(i||this.sendTimer<-3)&&(this.sendTimer=z0,this.last={x:n.x,z:n.z},this.channel.send({type:"broadcast",event:"pos",payload:{id:this.id,name:this.profile.name,look:this.profile.look,x:+n.x.toFixed(2),z:+n.z.toFixed(2),r:+e.rotation.y.toFixed(2)}}))}}const bt=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),bc=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],G0=[{id:"messages",name:"Messages",ic:"💬",bg:"linear-gradient(135deg,#3a8bff,#2747ff)"},{id:"calls",name:"Calls",ic:"📞",bg:"linear-gradient(135deg,#5ef08f,#16a34a)"},{id:"friends",name:"Friends",ic:"👥",bg:"linear-gradient(135deg,#46e09a,#1f9d63)"},{id:"uni",name:"Uni",ic:"🎓",bg:"linear-gradient(135deg,#a77bff,#6a3fd1)"},{id:"timetable",name:"Timetable",ic:"📅",bg:"linear-gradient(135deg,#ffb36b,#ff7a2f)"},{id:"gram",name:"Campusgram",ic:"📸",bg:"linear-gradient(135deg,#ffcf3d,#ff4f7b 55%,#8a3dff)"},{id:"bank",name:"Bank",ic:"💷",bg:"linear-gradient(135deg,#2fbf7f,#0f6b45)"},{id:"jobs",name:"Jobs",ic:"💼",bg:"linear-gradient(135deg,#ffd76b,#d99a14)"},{id:"map",name:"Map",ic:"🗺️",bg:"linear-gradient(135deg,#69c2ff,#2d7fd9)"},{id:"ranks",name:"Leaderboard",ic:"🏆",bg:"linear-gradient(135deg,#ffe08a,#e0a400)"},{id:"missions",name:"Missions",ic:"🎯",bg:"linear-gradient(135deg,#ff6b6b,#c8102e)"},{id:"settings",name:"Settings",ic:"⚙️",bg:"linear-gradient(135deg,#8a93a6,#4a5266)"}];class V0{constructor(t,e,n){this.game=t,this.ui=e,this.hooks=n,this.view=null,this.live=new Map,t.on("msg",(i,r)=>{if(r==="me")return this.badge();if(this.isOpen()&&this.view.app==="chat"&&this.view.arg===i)t.s.threads[i].unread=0,this.refresh();else{const o=t.s.threads[i],l=o==null?void 0:o.msgs[o.msgs.length-1];e.toast(`📱 ${r}: ${(l==null?void 0:l.text)||""}`,"msg"),this.isOpen()&&["home","messages","friends"].includes(this.view.app)&&this.refresh()}this.badge()}),t.on("feed",()=>{this.isOpen()&&this.view.app==="gram"&&this.refresh()})}isOpen(){return!!document.querySelector(".sheet.phone")&&!!this.view}receiveDM(t){const e="p:"+t.id,n=this.live.get(e)||{name:t.name,msgs:[],unread:0};n.name=t.name,n.msgs.push({from:t.name,text:t.text,time:this.game.timeText}),this.live.set(e,n),this.isOpen()&&this.view.app==="chat"&&this.view.arg===e?this.refresh():(n.unread++,this.ui.toast(`📱 ${t.name} (online): ${t.text}`,"msg"),this.isOpen()&&this.refresh()),this.badge()}onCampus(){this.isOpen()&&this.view.app==="chat"&&this.view.arg==="campus"&&this.refresh()}onPlayers(){this.isOpen()&&["messages","friends"].includes(this.view.app)&&this.refresh()}unreadCount(){let t=this.game.state?this.game.unread:0;for(const e of this.live.values())t+=e.unread;return t}badge(){const t=document.getElementById("phoneBadge");if(!t)return;const e=this.unreadCount();t.textContent=e>9?"9+":e,t.classList.toggle("hidden",!e)}open(t="home",e=null){if(t.startsWith("chat:")&&(e=t.slice(5),t="chat"),t==="partner"&&(this.game.s.partner?(t="chat",e="partner"):t="friends"),t==="missions")return this.view=null,this.ui.showMissions();if(t==="settings")return this.view=null,this.ui.showMenu();this.view={app:t,arg:e},this.render()}refresh(){this.isOpen()&&this.render(!0)}incoming(t){var e,n;if(!this.game.s.gameOver&&!(t==="partner"&&!this.game.s.partner)){if(this.ui.sheetOpen||this.game.paused){t==="mum"?this.game.message("mum","Mum","📞 Missed call. Call me back when you can!"):this.game.message("partner",this.game.s.partner.name,"📞 Missed call. Call me later?");return}this.view={app:"ringing",arg:t},this.render(),(n=(e=this.hooks).ring)==null||n.call(e)}}close(){this.view=null,this.ui.close()}render(t=!1){var f,_,v,m,p;const e=this.game,n=this.view,i=t?(f=document.querySelector(".phone .ph-input input"))==null?void 0:f.value:"",r=t&&((v=(_=document.activeElement)==null?void 0:_.closest)==null?void 0:v.call(_,".ph-input")),a=t?(m=document.querySelector(".phone .ph-body"))==null?void 0:m.scrollTop:0,o=((p=this[`app_${n.app}`])==null?void 0:p.call(this,n.arg))||{title:"Phone",html:""},l=n.app==="home"?"":`<div class="ph-top"><button class="ph-back" data-act="back">‹</button><b>${bt(o.title)}</b>${o.sub?`<small>${bt(o.sub)}</small>`:""}</div>`,c=`
      <div class="ph-status"><span>${e.timeText}</span><span class="ph-notch"></span><span>Day ${e.s.day} · 📶 🔋</span></div>
      ${l}
      <div class="ph-body ${n.app==="home"?"home":""} ${n.app==="chat"?"chatbody":""}">${o.html}</div>
      ${o.foot?`<div class="ph-foot">${o.foot}</div>`:""}
      <button class="ph-home" data-act="home" aria-label="Home"></button>`,h=this.ui.open(c,{cls:"phone"});h.classList.add("phone-wrap"),h.querySelectorAll("[data-act]").forEach(S=>S.addEventListener("click",x=>{x.preventDefault(),this.act(S.dataset.act,S)}));const u=h.querySelector(".ph-input");if(u){const S=u.querySelector("input");i&&(S.value=i),r&&S.focus(),u.addEventListener("submit",x=>{x.preventDefault();const E=S.value.trim();E&&(S.value="",this.send(E))})}const d=h.querySelector(".ph-body");n.app==="chat"?d.scrollTop=d.scrollHeight:t&&(d.scrollTop=a),this.badge()}act(t,e){var o,l;const n=this.game,[i,...r]=t.split(":"),a=r.join(":");if(i==="home")return this.open("home");if(i==="back")return this.open(this.view.app==="chat"?this.view.from||"messages":"home");if(i==="app")return this.open(a);if(i==="chat"){const c=this.view.app;this.open("chat",a),this.view.from=c;return}if(i==="reply")return n.reply(this.view.arg,a),this.refresh();if(i==="go"){const c=a==="bus"||a==="town"?me.find(h=>h.id==="bus"):me.find(h=>h.id===a);this.close(),this.hooks.goTo(c);return}if(i==="submit")return n.submit(a),this.refresh();if(i==="post"){const c=n.postSelfie(this.hooks.nearestPlaceId());return c&&((l=(o=this.hooks).onPost)==null||l.call(o,c)),this.refresh()}if(i==="wear")return this.close(),this.ui.showWardrobe();if(i==="call"){const c=n.startCall(a);return c?(this.call={id:a,lines:[{from:"them",text:c}],said:new Set},this.view={app:"call",arg:a},this.render()):this.refresh()}if(i==="answer"){const c=this.view.arg;n.s.flags["call_"+c]=-1;const h=n.startCall(c);return this.call={id:c,lines:[{from:"them",text:h||"Hello?"}],said:new Set},c==="mum"&&(n.change("stress",-6,!0),n.emit("changed")),this.view={app:"call",arg:c},this.render()}if(i==="decline")return this.view.arg==="mum"?n.message("mum","Mum","You did not pick up. Call me back o!"):n.s.partner&&n.message("partner",n.s.partner.name,"Missed you. Call me later?"),this.close();if(i==="say"){const c=this.call,h=(n.callTopics(c.id).find(u=>u.id===a)||{}).text;return c.said.add(a),c.lines.push({from:"me",text:h}),c.lines.push({from:"them",text:n.callSay(c.id,a)}),a==="date"?(this.call=null,this.open("chat","partner")):this.render()}if(i==="hangup")return this.call=null,this.open("calls");if(i==="askout")return n.askOut(a),this.refresh();if(i==="date")return n.goOnDate(a)?this.close():this.refresh();if(i==="breakup")return n.breakUp(),this.open("friends");if(i==="rank")return this.rankBy=a,this.refresh()}send(t){const e=this.view.arg;if(e==="campus")return this.hooks.sendCampus(t),this.refresh();if(e.startsWith("p:")){const n=this.hooks.net(),i=this.live.get(e);if(!(n!=null&&n.sendDM(e.slice(2),t))){this.ui.toast("You're offline. Messages to players need a connection.","bad");return}i.msgs.push({from:"me",text:t,time:this.game.timeText}),this.refresh()}}app_home(){const t=this.game,e=t.openAssignments().filter(r=>t.assignState(r).work>=r.work||r.due-t.dayInTerm<=2).length,n={messages:this.unreadCount(),uni:e},i=t.examWeek?" · EXAM WEEK":"";return{title:"Home",html:`<div class="ph-clock">${t.timeText}</div>
        <div class="ph-date">${t.weekday} · Term ${t.term}, week ${t.weekInTerm} of 4${i}</div>
        <div class="ph-apps">${G0.map(r=>`<button class="ph-app" data-act="app:${r.id}"><span class="ic" style="background:${r.bg}">${r.ic}${n[r.id]?`<i class="badge">${n[r.id]}</i>`:""}</span>${r.name}</button>`).join("")}</div>`}}app_messages(){var o;const t=this.game,e=this.hooks.net(),n=Object.entries(t.s.threads).map(([l,c])=>({id:l,th:c,last:c.msgs[c.msgs.length-1]})).sort((l,c)=>(c.last?c.last.day*100+parseFloat(c.last.time):0)-(l.last?l.last.day*100+parseFloat(l.last.time):0)),i=(l,c,h,u,d,f="")=>`<button class="ph-row" data-act="${l}"><span class="av">${c}</span><span class="tx"><b>${bt(h)}</b><small>${bt(u||"")}</small></span>${d?`<i class="badge">${d}</i>`:f}</button>`,r=e==null?void 0:e.live;let a=i("chat:campus","🌍","Campus chat",r?`${e.players.size+1} online now · everyone on campus`:"Offline: online chat needs a connection",0);for(const l of n){const c=mr(l.id,t);a+=i("chat:"+l.id,c.icon,c.name,l.last?(l.last.from==="me"?"You: ":"")+l.last.text:"",l.th.unread)}for(const[l,c]of this.live)a+=i("chat:"+l,"🟢",c.name+" (online)",(o=c.msgs[c.msgs.length-1])==null?void 0:o.text,c.unread);if(r&&e.players.size){a+='<div class="ph-h">Online now</div>';for(const[l,c]of e.players)this.live.has("p:"+l)||(a+=i("chat:p:"+l,"🟢",c,"Real player · tap to message",0,'<span class="ph-pill">Message</span>'))}return{title:"Messages",html:a}}app_chat(t){var c,h;const e=this.game;let n,i,r="",a="";if(t==="campus"){n="Campus chat";const u=this.hooks.net();a=u!=null&&u.live?`${u.players.size+1} online`:"Offline",i=this.ui.campusLog.map(d=>({from:d.me?"me":d.name,text:d.text})),r=u!=null&&u.live?Ec("Message everyone on campus"):'<p class="ph-note">Online chat needs a connection.</p>'}else if(t.startsWith("p:")){const u=this.live.get(t)||{name:((c=this.hooks.net())==null?void 0:c.players.get(t.slice(2)))||"Player",msgs:[],unread:0};this.live.set(t,u),u.unread=0,n=u.name,a="Real player · online",i=u.msgs,r=Ec(`Message ${u.name}`)}else{const u=(h=e.s.threads)[t]||(h[t]={msgs:[],unread:0});u.unread=0,n=mr(t,e).name,i=u.msgs,t.startsWith("f:")&&(a=Ra(e.s.friends[t.slice(2)]||0));const f=e.replies(t);t==="uni"?r='<button class="ph-pill big" data-act="app:uni">Open the Uni app</button>':t==="partner"&&e.s.partner?(a=`Together · bond ${e.s.partner.bond}`,r=`<div class="ph-h" style="margin-top:0">Plan a date</div><div class="ph-chips">${ph.map(_=>{const v=e.dateBlocked(_);return`<button class="ph-chip" data-act="date:${_.id}" ${v?"disabled":""} title="${bt(v||"")}">${bt(_.name)} · ${Ot(_.cost)}</button>`}).join("")}</div>`):f.length&&(r=`<div class="ph-chips">${f.map(_=>`<button class="ph-chip" data-act="reply:${_.id}" ${_.used?"disabled":""}>${bt(_.text)}${_.used?" ✓":""}</button>`).join("")}</div>`)}const o=t==="flat"||t==="campus",l=`<div class="msgs">${i.length?i.map(u=>`<div class="bub ${u.from==="me"?"me":"them"}">${o&&u.from!=="me"?`<b>${bt(u.from)}</b>`:""}${bt(u.text)}${u.time?`<small>${bt(u.time)}</small>`:""}</div>`).join(""):'<p class="ph-note">No messages yet. Say hi!</p>'}</div>`;return this.badge(),{title:n,sub:a,html:l,foot:r}}app_friends(){var r;const t=this.game,e=this.hooks.net(),n=Object.entries(t.s.friends).sort((a,o)=>o[1]-a[1]);let i="";if(t.s.partner){const a=t.s.partner;i+=`<div class="ph-love"><span class="av">❤️</span><span class="tx"><b>${bt(a.name)}</b><small>Together since day ${a.since} · bond ${a.bond}/100. Keep in touch or it fades.</small><span class="lv"><i style="width:${a.bond}%;background:#ff4f7b"></i></span></span><button class="ph-pill" data-act="chat:partner">Text</button></div>
        <button class="ph-link" data-act="breakup">Break up</button>`}i+=n.length?"":'<p class="ph-note">Tap students walking around campus to chat. Everyone you meet shows up here, and you can text them.</p>';for(const[a,o]of n){if(a===((r=t.s.partner)==null?void 0:r.name))continue;const l=!t.s.partner&&o>=60;i+=`<div class="ph-row"><span class="av">${bt(a[0])}</span><button class="tx" data-act="chat:f:${bt(a)}" style="background:none;text-align:left"><b>${bt(a)}</b><small>${Ra(o)}</small><span class="lv"><i style="width:${o}%"></i></span></button>${l?`<button class="ph-pill pink" data-act="askout:${bt(a)}" ${t.askOutBlocked(a)?"disabled":""}>❤️ Ask out</button>`:""}<button class="ph-pill" data-act="chat:f:${bt(a)}">Text</button></div>`}if(e!=null&&e.live&&e.players.size){i+='<div class="ph-h">Real players online</div>';for(const[a,o]of e.players)i+=`<button class="ph-row" data-act="chat:p:${a}"><span class="av">🟢</span><span class="tx"><b>${bt(o)}</b><small>On campus right now</small></span><span class="ph-pill">Message</span></button>`}return i+='<p class="ph-note">Chat in person, text and call to get closer. Mates (30+) share notes, close friends (50+) lend money, and at 60+ you can ask them out.</p>',{title:"Friends",sub:`${n.length} friends`,html:i}}app_uni(){const t=this.game,e=t.s,n=t.dayInTerm,i=t.uniAverage,r=e.uni.held?Math.round(e.uni.attended/e.uni.held*100):100;let a=`<div class="ph-cards">
      <div class="ph-card"><small>Term ${t.term} · week ${t.weekInTerm}</small><b>${t.examWeek?"Exam week":`Day ${n} of 28`}</b></div>
      <div class="ph-card"><small>Average</small><b>${i===null?"–":`${i}% · ${Cn(i)}`}</b></div>
      <div class="ph-card"><small>Attendance</small><b>${r}%</b></div></div>`;a+='<div class="ph-h">Coursework</div>';for(const o of wr){const l=t.assignState(o);let c,h="";if(l.done)c=l.mark===0?'<span class="neg">Missed · 0%</span>':`<span class="pos">Submitted · ${l.mark}% (${Cn(l.mark)})</span>`;else if(n<o.set)c=`Set on ${t.dayLabel(o.set)}`;else{const u=o.due-n;c=`Due ${t.dayLabel(o.due)} 23:59 · ${Math.min(l.work,o.work)}/${o.work} sessions${u<=2?` · <span class="neg">${u===0?"due today":u+" days left"}</span>`:""}`,h=l.work>=o.work?`<button class="ph-pill gold" data-act="submit:${o.id}">Submit</button>`:'<button class="ph-pill" data-act="go:library">Library</button>'}a+=`<div class="ph-row static"><span class="av">📝</span><span class="tx"><b>${bt(o.title)}</b><small>${bt(o.module)} · ${c}</small></span>${h}</div>`}a+='<div class="ph-h">Exams · week 4, Sports Hall</div>';for(const o of ji){const l=e.uni.assign[t.examKey(o)],c=l?l.mark===0?'<span class="neg">Missed · 0%</span>':l.mark==null?"In progress":`<span class="pos">${l.mark}% (${Cn(l.mark)})</span>`:`${bc[o.wd-1]} ${o.start}:00 · revision so far: ${e.uni.revision}`;a+=`<div class="ph-row static"><span class="av">🖊️</span><span class="tx"><b>${bt(o.module)}</b><small>${c}</small></span>${!l&&t.examWeek?'<button class="ph-pill" data-act="go:sports">Go</button>':""}</div>`}return e.uni.marks.length&&(a+='<div class="ph-h">All marks</div>',a+=e.uni.marks.slice(-10).reverse().map(o=>`<div class="ph-line"><span>T${o.term} · ${bt(o.title)}</span><b>${o.mark}%</b></div>`).join("")),a+='<p class="ph-note">Do coursework sessions in the Library, then submit here before 23:59 on the deadline. Revision opens in week 3. Your term average decides your grade: 70+ First, 60+ 2:1, 50+ 2:2, 40+ Third.</p>',{title:"Uni Portal",sub:`Term ${t.term}`,html:a}}app_timetable(){const t=this.game;let e="";for(let n=1;n<=7;n++){const i=n===t.weekdayIndex,r=t.examWeek?ji.filter(a=>a.wd===n).map(a=>`<span class="slot exam">${a.start}:00 EXAM: ${bt(a.module)} · Sports Hall</span>`):Ji.filter(a=>a.day===n).map(a=>{const o=t.s.attended[`${t.s.day-t.weekdayIndex+n}:${a.start}`];return`<span class="slot">${String(a.start).padStart(2,"0")}:00–${a.start+a.hours}:00 ${bt(a.module)} · Lecture Block${o?" ✓":""}</span>`});e+=`<div class="ph-day ${i?"today":""}"><b>${bc[n-1]}</b><div>${r.join("")||'<span class="slot free">Free</span>'}</div></div>`}return e+='<p class="ph-note">Miss a lecture and Grades drop. Week 4 of every term is exam week, with no lectures.</p>',{title:"Timetable",sub:`Week ${t.weekInTerm} of term ${t.term}`,html:e}}app_bank(){const t=this.game,e=t.s,n=e.ledger.slice(0,30).map(i=>`<div class="ph-line"><span>Day ${i.day} ${i.time} · ${bt(i.note)}</span><b class="${i.amount>=0?"pos":"neg"}">${i.amount>=0?"+":""}${Ot(i.amount)}</b></div>`).join("");return{title:"Bank",html:`<div class="ph-balance"><small>Current account</small><b class="${e.money<0?"neg":""}">${Ot(e.money)}</b><small>Overdraft up to £500 · rent ${Ot(Dn[e.housing].rent)} every Monday · businesses +${Ot(t.dailyIncome)}/day</small></div>
        <div class="ph-h">Transactions</div>${n||'<p class="ph-note">No transactions yet.</p>'}`}}app_jobs(){const t=this.game,e=Object.entries(xi).filter(([,i])=>{var r,a;return((r=i.money)==null?void 0:r.type)==="JobWage"||((a=i.money)==null?void 0:a.type)==="HustleProfit"});let n="";for(const[i,r]of e){const a=me.find(c=>c.actions.includes(i))||(Er.actions.includes(i)?{id:"bus",name:"Town (bus stop)"}:null),o=t.blocked(i),l=r.open?`${r.open[0]}:00–${r.open[1]===24?"00":r.open[1]}:00`:"";n+=`<button class="ph-row" data-act="go:${a==null?void 0:a.id}"><span class="av">💼</span><span class="tx"><b>${bt(r.name)}</b><small>${bt((a==null?void 0:a.name)||"")} · ${l}${o?" · "+bt(o):""}</small></span><span class="ph-pill gold">+${Ot(r.money.amount)}</span></button>`}return n+=`<div class="ph-h">Passive income</div><button class="ph-row" data-act="go:hub"><span class="av">🏢</span><span class="tx"><b>Your businesses</b><small>${t.s.businesses.length} owned · buy more at the Hustle Hub</small></span><span class="ph-pill gold">+${Ot(t.dailyIncome)}/day</span></button>`,{title:"Jobs",sub:"Tap a job to walk there",html:n}}app_map(){return{title:"Map",sub:"Tap to walk there",html:[...me].sort((e,n)=>e.name.localeCompare(n.name)).map(e=>`<button class="ph-row" data-act="go:${e.id}"><span class="av" style="background:${e.colour}"></span><span class="tx"><b>${bt(e.name)}</b><small>${bt(e.blurb)}</small></span><span class="ph-pill">Go</span></button>`).join("")}}app_calls(){const t=this.game;let e='<div class="ph-h" style="margin-top:4px">Contacts</div>';for(const n of t.contacts()){const i=t.callBlocked(n.id),r=n.kind==="mum"?"Family":n.kind==="partner"?`Partner · bond ${t.s.partner.bond}`:Ra(n.level);e+=`<div class="ph-row"><span class="av">${n.kind==="mum"?"👩🏾":n.kind==="partner"?"❤️":bt(n.name[0])}</span><span class="tx"><b>${bt(n.name)}</b><small>${bt(i||r)}</small></span><button class="ph-pill green" data-act="call:${bt(n.id)}" ${i?"disabled":""}>📞 Call</button></div>`}return t.contacts().length<2&&(e+='<p class="ph-note">Chat to students on campus to add friends. You can call friends at 20+.</p>'),t.s.calls.length&&(e+='<div class="ph-h">Recent</div>',e+=t.s.calls.slice(0,8).map(n=>`<div class="ph-line"><span>${bt(mr(n.who,t).name)}</span><b>Day ${n.day} ${bt(n.time)}</b></div>`).join("")),{title:"Calls",sub:"One call each a day",html:e}}app_ringing(t){var n;const e=t==="mum"?"Mum ❤️":((n=this.game.s.partner)==null?void 0:n.name)||"Unknown";return{title:"Incoming call",html:`<div class="ph-callscreen ringing"><div class="big-av">${t==="mum"?"👩🏾":"❤️"}</div><b>${bt(e)}</b><small>is calling…</small></div>`,foot:'<div class="ph-callbtns"><button class="ph-round red" data-act="decline">✕<small>Decline</small></button><button class="ph-round green" data-act="answer">📞<small>Answer</small></button></div>'}}app_call(t){const e=this.game,n=this.call;if(!n)return this.app_calls();const i=mr(t,e).name,r=e.callTopics(t).filter(a=>!n.said.has(a.id));return{title:i,sub:"On a call",html:`<div class="ph-callscreen"><div class="big-av">${t==="mum"?"👩🏾":t==="partner"?"❤️":bt(i[0])}</div><b>${bt(i)}</b><small>${n.lines.length>1?"Connected":"Connected · say something"}</small></div>
        <div class="msgs">${n.lines.map(a=>`<div class="bub ${a.from==="me"?"me":"them"}">${bt(a.text)}</div>`).join("")}</div>`,foot:`<div class="ph-chips">${r.map(a=>`<button class="ph-chip" data-act="say:${a.id}">${bt(a.text)}</button>`).join("")}</div><button class="ph-pill big red" data-act="hangup" style="margin-top:8px">End call</button>`}}app_ranks(){const t=this.game,e=this.hooks.net(),n=this.rankBy||"worth",i=[{name:t.s.name+" (you)",me:!0,...t.myStats()},...t.rivals()];if(e!=null&&e.live)for(const[l,c]of e.stats)c&&i.push({name:(e.players.get(l)||"Player")+" 🟢",live:!0,...c});i.sort((l,c)=>(c[n]||0)-(l[n]||0));const r=l=>n==="worth"?Ot(l.worth):n==="rep"?`Rep ${l.rep}`:`${l.avg}%`,o=`<div class="ph-chips" style="margin-bottom:8px">${[["worth","Net worth"],["rep","Rep"],["avg","Grades"]].map(([l,c])=>`<button class="ph-chip ${n===l?"on":""}" data-act="rank:${l}">${c}</button>`).join("")}</div>`+i.slice(0,25).map((l,c)=>`<div class="ph-rank ${l.me?"me":""}"><span class="pos">${c<3?["🥇","🥈","🥉"][c]:c+1}</span><b>${bt(l.name)}</b><span class="val">${r(l)}</span></div>`).join("")+`<p class="ph-note">${e!=null&&e.live?"Real players online show with 🟢. ":""}Net worth is your money plus what your businesses are worth.</p>`;return{title:"Leaderboard",sub:e!=null&&e.live?`${e.players.size+1} online`:"Campus",html:o}}app_gram(){var a;const t=this.game,e=t.canPost(),n=this.hooks.nearestPlaceId(),i=((a=me.find(o=>o.id===n))==null?void 0:a.name)||"campus";let r=`<button class="ph-post" data-act="post" ${e?"disabled":""}><span>📷</span><span><b>${e?"Posted today":"Post a selfie"}</b><small>${e?"Come back tomorrow":`At ${bt(i)} · better fits and more Rep = more likes`}</small></span></button>`;return r+=t.s.feed.map(o=>`<div class="ph-feed ${o.mine?"mine":""}"><div class="who"><span class="av">${bt(o.who[0]||"?")}</span><b>${bt(o.who)}</b><small>Day ${o.day} ${bt(o.time||"")}</small></div><div class="pic" style="background:${W0(o.who+o.text)}">${bt(o.text)}</div><div class="likes">❤️ ${o.likes}</div></div>`).join("")||'<p class="ph-note">Nothing yet. New posts appear every morning.</p>',{title:"Campusgram",html:r}}}function mr(s,t){return s==="partner"?{name:t!=null&&t.s.partner?`❤️ ${t.s.partner.name}`:"Ex",icon:"❤️"}:_c[s]?_c[s]:s.startsWith("f:")?{name:s.slice(2),icon:s[2]}:{name:s,icon:"💬"}}function Ra(s){return s>=60?`Close friend · ${s}`:s>=30?`Mate · ${s}`:`Acquaintance · ${s}`}function Ec(s){return`<form class="ph-input"><input maxlength="200" placeholder="${bt(s)}" autocomplete="off" /><button>Send</button></form>`}function W0(s){let t=0;for(const e of s)t=(t*31+e.charCodeAt(0))%360;return`linear-gradient(135deg, hsl(${t} 70% 45%), hsl(${(t+60)%360} 70% 30%))`}let Le=null,Mi=!1;try{Mi=localStorage.getItem("freshers_muted")==="1"}catch{}const $0=()=>Mi;function _h(){Mi=!Mi;try{localStorage.setItem("freshers_muted",Mi?"1":"0")}catch{}}function Ko(){if(!Le)try{Le=new(window.AudioContext||window.webkitAudioContext)}catch{return}Le.state==="suspended"&&Le.resume()}function ui(s,{len:t=.09,type:e="sine",vol:n=.12,gap:i=0}={}){if(Mi||!Le)return;let r=Le.currentTime;for(const a of s){const o=Le.createOscillator(),l=Le.createGain();o.type=e,Array.isArray(a)?(o.frequency.setValueAtTime(a[0],r),o.frequency.linearRampToValueAtTime(a[1],r+t)):o.frequency.value=a,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(n,r+.008),l.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(l).connect(Le.destination),o.start(r),o.stop(r+t+.02),r+=t+i}}function X0(s=.05,t=.05){if(Mi||!Le)return;const e=Math.floor(Le.sampleRate*s),n=Le.createBuffer(1,e,Le.sampleRate),i=n.getChannelData(0);let r=0;for(let l=0;l<e;l++)r+=(Math.random()*2-1-r)*.2,i[l]=r*(1-l/e);const a=Le.createBufferSource(),o=Le.createGain();o.gain.value=t,a.buffer=n,a.connect(o).connect(Le.destination),a.start()}const Je={tap:()=>ui([[700,900]],{len:.05,vol:.05}),action:()=>ui([[880,1320]],{len:.09}),moneyIn:()=>ui([988,1319],{len:.07,type:"square",vol:.05}),moneyOut:()=>ui([[520,330]],{len:.14,type:"triangle",vol:.1}),notify:()=>ui([660],{len:.06,vol:.06}),bad:()=>ui([[300,200]],{len:.16,type:"sawtooth",vol:.04}),mission:()=>ui([523,659,784,1047],{len:.11,type:"square",vol:.05}),step:()=>X0(.045,.06)},vh="freshers_web_profile_v1",wc=5.2,Tc=8.5,kn=document.getElementById("scene"),yh=matchMedia("(pointer: coarse)").matches,zn=new qg({canvas:kn,antialias:!yh,powerPreference:"high-performance"});zn.setPixelRatio(Math.min(devicePixelRatio,yh?1.5:2));zn.shadowMap.enabled=!0;zn.shadowMap.type=Cc;zn.toneMapping=Rc;zn.toneMappingExposure=1.05;zn.outputColorSpace=ze;const ni=new Kg,_n=new Qe(45,1,.5,400),fn=new w0(ni),vt=new mh;function Y0(){try{return JSON.parse(localStorage.getItem(vh))}catch{return null}}function xh(s){try{localStorage.setItem(vh,JSON.stringify(s))}catch{}}let ce=Y0();const Mh={skin:Ps[1],hair:Xi[0],hairStyle:0};function Bn(s,t="royal"){const e=Ls.find(n=>n.id===t)||Ls[0];return{...s,suit:e.suit,piping:e.piping}}const Tt=Yo(Bn((ce==null?void 0:ce.look)||Mh));Tt.position.set(hc[0],0,hc[1]);Tt.rotation.y=Math.PI;ni.add(Tt);const Os=new U0(ni,fn);let ys=null;function q0(s){ys&&Tt.remove(ys),ys=Ur(s,{size:28,bg:"rgba(255,207,61,0.9)",fg:"#1a1300"}),ys.position.y=2.45,Tt.add(ys)}const Zn=new Nt(new Xo(.35,.55,24),new Un({color:"#ffcf3d",transparent:!0,opacity:0,depthWrite:!1}));Zn.rotation.x=-Math.PI/2;Zn.position.y=.1;ni.add(Zn);const gn=new Nt(new $o(.55),new de({color:"#ffcf3d",emissive:"#ffb000",emissiveIntensity:.6}));gn.visible=!1;ni.add(gn);let fe=null;const Ge=new N0(vt,{previewLook:s=>{var t;return Tt.setLook(Bn(s,(t=vt.state)==null?void 0:t.outfit))},goTo:s=>{s&&zr(s)},isMuted:$0,toggleMute:_h,onSheet:s=>{ss=s,s&&(Ne=[],Nn=null,Rn=null)},openPhone:s=>sn.open(s||"home"),getLook:()=>ce.look,onCampus:()=>sn==null?void 0:sn.onCampus()}),sn=new V0(vt,Ge,{goTo:s=>{s&&zr(s)},net:()=>fe,sendCampus:s=>fe==null?void 0:fe.sendChat(s),nearestPlaceId:()=>{let s=null,t=12;for(const e of me){const n=Math.hypot(Tt.position.x-e.door[0],Tt.position.z-e.door[1]);n<t&&(t=n,s=e.id)}return s||"default"},onPost:s=>fe==null?void 0:fe.sendPost({name:s.who,text:s.text,likes:s.likes}),ring:()=>{Je.notify(),setTimeout(()=>Je.notify(),350),setTimeout(()=>Je.notify(),700)}});vt.on("incoming",s=>setTimeout(()=>sn.incoming(s),80));vt.on("restyle",s=>{ce.look={...ce.look,hair:s.hair,hairStyle:s.hairStyle},xh(ce),Tt.setLook(Bn(ce.look,vt.s.outfit)),fe==null||fe.sendLook(Bn(ce.look,vt.s.outfit))});let ss=!1;vt.on("notify",(s,t)=>{t==="bad"?Je.bad():t==="mission"?Je.mission():Je.notify()});vt.on("money",s=>s>0?Je.moneyIn():Je.moneyOut());vt.on("activity",()=>Je.action());vt.on("look",()=>{Tt.setLook(Bn(ce.look,vt.s.outfit)),fe==null||fe.sendLook(Bn(ce.look,vt.s.outfit))});vt.on("mission",()=>Th());function Tr(s){s?(vt.wipe(),vt.newGame(ce)):vt.load()||vt.newGame(ce),Tt.setLook(Bn(ce.look,vt.s.outfit)),q0(ce.name),vt.s.pos&&Tt.position.set(vt.s.pos[0],0,vt.s.pos[1]),Ge.showHud(),Th(),vt.paused=!1,vt.notify(`Welcome to uni, ${ce.name}. Tap the gold button to see where to go.`,"mission"),fe=new H0(ni,Ge),fe.handlers={onDM:t=>sn.receiveDM(t),onPost:t=>vt.addPost(t.name||"Fresher",String(t.text||"").slice(0,80),Number(t.likes)||0),onPlayers:()=>sn.onPlayers()},fe.connect({name:ce.name,look:Bn(ce.look,vt.s.outfit)}),sn.badge()}function Sh(){const s=mh.hasSave()&&!!ce;Ge.showTitle({hasSave:s,profile:ce,onContinue:()=>Tr(!1),onNew:()=>ce?Tr(!0):bo(()=>Tr(!0)),onEdit:()=>bo(()=>Sh())})}function bo(s){Ge.showCreator(ce||{name:"",look:Mh},t=>{var e;ce=t,xh(t),vt.state&&(vt.s.name=t.name,vt.s.look=t.look),Tt.setLook(Bn(t.look,(e=vt.state)==null?void 0:e.outfit)),s()})}let Ne=[],Nn=null,Rn=null;const Be=new Set;let Pa=0;function Jo(s,t){Ne=qo(fn,[Tt.position.x,Tt.position.z],[s,t])||[],Zn.position.set(s,.1,t),Zn.material.opacity=1}function zr(s){Nn=s,Rn=null,Jo(s.door[0],s.door[1]+(s.door[1]>s.z?.6:-.6))}function K0(){for(const s of me)if(Math.hypot(Tt.position.x-s.door[0],Tt.position.z-s.door[1])<2.6)return s;return null}function J0(s){if(!vt.state)return;let t=0;const e=(Be.has("KeyD")||Be.has("ArrowRight")?1:0)-(Be.has("KeyA")||Be.has("ArrowLeft")?1:0),n=(Be.has("KeyS")||Be.has("ArrowDown")?1:0)-(Be.has("KeyW")||Be.has("ArrowUp")?1:0),i=Be.has("ShiftLeft")||Be.has("ShiftRight"),r=ss||vt.paused||vt.s.gameOver;if(!r&&(e||n)){Ne=[],Nn=null,Rn=null;const o=new P(-Math.sin(Zt.yaw),0,-Math.cos(Zt.yaw)),c=new P(-o.z,0,o.x).multiplyScalar(e).add(o.multiplyScalar(-n)).normalize();t=i?Tc:wc,Z0(c.x*t*s,c.z*t*s),Tt.rotation.y=Ds(Tt.rotation.y,Math.atan2(c.x,c.z),Math.min(1,s*12))}else if(!r&&Ne.length){const[o,l]=Ne[0],c=o-Tt.position.x,h=l-Tt.position.z,u=Math.hypot(c,h);if(t=u+j0()>18||i?Tc:wc,u<.15)Ne.shift();else{const f=Math.min(u,t*s);Tt.position.x+=c/u*f,Tt.position.z+=h/u*f,Tt.rotation.y=Ds(Tt.rotation.y,Math.atan2(c,h),Math.min(1,s*12))}Ne.length||Q0()}if(!r&&Rn){const o=Rn.char.position;if(Math.hypot(o.x-Tt.position.x,o.z-Tt.position.z)<2){const c=Rn;Rn=null,Ne=[],Os.chat(c,vt,ce.name)}else(!Ne.length||Math.random()<s*2)&&(Ne=qo(fn,[Tt.position.x,Tt.position.z],[o.x,o.z])||[])}Tt.animate(s,t),t>0&&(Pa-=s,Pa<=0&&(Pa=t>7?.27:.38,Je.step()));const a=K0();Ge.setPrompt(!ss&&a&&!Nn?`Tap to go into ${a.name}`:null),Is=a,vt.state&&(vt.s.pos=[+Tt.position.x.toFixed(1),+Tt.position.z.toFixed(1)])}let Is=null;document.getElementById("prompt").addEventListener("click",()=>{Is&&Ge.openPlace(Is)});function j0(){let s=0;for(let t=1;t<Ne.length;t++)s+=Math.hypot(Ne[t][0]-Ne[t-1][0],Ne[t][1]-Ne[t-1][1]);return s}function Z0(s,t){const e=Tt.position;fn.collides(e.x+s,e.z,.45)||(e.x+=s),fn.collides(e.x,e.z+t,.45)||(e.z+=t)}function Q0(){if(Nn){const s=Nn;Nn=null,Ge.openPlace(s)}}const Zt={yaw:.35,pitch:.82,dist:19,target:new P,manualAt:-1e9,side:"south"};function bh(s){Zt.target.lerp(Tt.position,Math.min(1,s*6));const t=Tt.position.z;if(t>8?Zt.side="north":t<3&&(Zt.side="south"),!(Be.size>0)&&performance.now()-Zt.manualAt>6e3){const r=Zt.side==="north"?Math.PI+.35:.35;Zt.yaw=Ds(Zt.yaw,r,Math.min(1,s*1.8))}const n=Math.cos(Zt.pitch),i=Math.sin(Zt.pitch);_n.position.set(Zt.target.x+Math.sin(Zt.yaw)*Zt.dist*n,Zt.target.y+Zt.dist*i,Zt.target.z+Math.cos(Zt.yaw)*Zt.dist*n),_n.lookAt(Zt.target.x,Zt.target.y+1,Zt.target.z)}const La=new fh;let t_=0;function e_(){if(++t_%3)return;const t=Tt.position.clone().add(new P(0,1.4,0)).clone().sub(_n.position);La.set(_n.position,t.clone().normalize()),La.far=t.length();const e=new Set(La.intersectObjects(fn.foliage,!1).map(n=>n.object));for(const n of fn.foliage){const i=e.has(n)?.25:1;n.material.opacity!==i&&(n.material.opacity+=(i-n.material.opacity)*.5,Math.abs(n.material.opacity-i)<.05&&(n.material.opacity=i),n.material.depthWrite=n.material.opacity>.9)}}const Ar=new fh,Fn=new Map;let gi=null;function n_(s,t){const e=kn.getBoundingClientRect();Ar.setFromCamera(new it((s-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1),_n)}function i_(s,t){if(!vt.state||ss||vt.paused)return;Ko(),n_(s,t);const e=Ar.intersectObjects(Os.hitMeshes,!1);if(e.length){Rn=e[0].object.userData.student,Nn=null,Je.tap();return}const n=Ar.intersectObjects(fn.placeMeshes,!1);if(n.length){const r=n[0].object.userData.place;Je.tap(),Math.hypot(Tt.position.x-r.door[0],Tt.position.z-r.door[1])<3?Ge.openPlace(r):zr(r);return}const i=Ar.intersectObject(fn.ground,!1)[0];i&&(Nn=null,Rn=null,Jo(i.point.x,i.point.z),Je.tap())}kn.addEventListener("pointerdown",s=>{if(Ko(),kn.setPointerCapture(s.pointerId),Fn.set(s.pointerId,{x:s.clientX,y:s.clientY,sx:s.clientX,sy:s.clientY,button:s.button}),Fn.size===2){const[t,e]=[...Fn.values()];gi={pinch:Math.hypot(t.x-e.x,t.y-e.y),dist:Zt.dist}}});kn.addEventListener("pointermove",s=>{const t=Fn.get(s.pointerId);if(!t)return;const e=s.clientX-t.x,n=s.clientY-t.y;if(t.x=s.clientX,t.y=s.clientY,Fn.size===2&&(gi!=null&&gi.pinch)){const[i,r]=[...Fn.values()];Zt.dist=Rs.clamp(gi.dist*gi.pinch/Math.max(20,Math.hypot(i.x-r.x,i.y-r.y)),10,48);return}(Math.hypot(t.x-t.sx,t.y-t.sy)>8||t.button===2)&&(t.dragged=!0,Zt.manualAt=performance.now(),Zt.yaw-=e*.006,Zt.pitch=Rs.clamp(Zt.pitch+n*.004,.45,1.35))});const Eh=s=>{const t=Fn.get(s.pointerId);Fn.delete(s.pointerId),Fn.size<2&&(gi=null),t&&!t.dragged&&t.button!==2&&s.type==="pointerup"&&i_(s.clientX,s.clientY)};kn.addEventListener("pointerup",Eh);kn.addEventListener("pointercancel",Eh);kn.addEventListener("contextmenu",s=>s.preventDefault());kn.addEventListener("wheel",s=>{s.preventDefault(),Zt.dist=Rs.clamp(Zt.dist*(s.deltaY>0?1.1:.9),10,48)},{passive:!1});addEventListener("keydown",s=>{s.target.tagName!=="INPUT"&&(Be.add(s.code),Ko(),vt.state&&(s.code==="KeyE"&&Is&&!ss&&Ge.openPlace(Is),s.code==="Escape"&&vt.state&&!vt.s.gameOver&&Ge.close(),s.code==="KeyF"&&Hr(!0),s.code==="KeyM"&&_h(),s.code==="KeyP"&&!vt.s.gameOver&&(sn.isOpen()?sn.close():sn.open("home"))))});addEventListener("keyup",s=>{Be.delete(s.code),s.code==="KeyF"&&Hr(!1)});addEventListener("blur",()=>{Be.clear(),Hr(!1)});const wh=document.getElementById("ff");function Hr(s){vt.fastForward=s,wh.classList.toggle("on",s),Ge.updateClock()}wh.addEventListener("click",()=>Hr(!vt.fastForward));function Th(){const s=vt.state?Ge.missionPlace():null;gn.visible=!!s,s&&(gn.userData.at=s)}const Nr=document.querySelector("#minimap canvas"),Bt=Nr.getContext("2d");function s_(){const s=Nr.width,t=s/120,e=o=>(o+60)*t,n=o=>(o+60)*t;Bt.fillStyle="#4f8a40",Bt.fillRect(0,0,s,s),Bt.fillStyle="#cfc8b8",Bt.fillRect(e(-3),0,6*t,s),Bt.fillRect(0,n(-3),s,6*t),Bt.fillRect(e(-47),n(-39),92*t,4*t),Bt.fillRect(e(8),n(10),44*t,4*t),Bt.fillStyle="#3f9a4a",Bt.fillRect(e(41),n(-53.5),16*t,11*t),Bt.fillStyle="#c8102e",Bt.fillRect(e(47),n(-13),10*t,3*t);for(const o of me)Bt.fillStyle=o.colour,Bt.fillRect(e(o.x-o.w/2),n(o.z-o.d/2),o.w*t,o.d*t);Bt.fillStyle="#ffffff";for(const o of Os.list)Bt.beginPath(),Bt.arc(e(o.char.position.x),n(o.char.position.z),3,0,7),Bt.fill();if(fe){Bt.fillStyle="#39d98a";for(const o of fe.others.values())Bt.beginPath(),Bt.arc(e(o.char.position.x),n(o.char.position.z),4,0,7),Bt.fill()}if(gn.visible){const o=gn.userData.at;Bt.fillStyle="#ffcf3d",Bt.fillRect(e(o.door[0])-6,n(o.door[1])-6,12,12)}const i=e(Tt.position.x),r=n(Tt.position.z),a=Tt.rotation.y;Bt.save(),Bt.translate(i,r),Bt.rotate(-a+Math.PI),Bt.fillStyle="#ffcf3d",Bt.strokeStyle="#000",Bt.lineWidth=2,Bt.beginPath(),Bt.moveTo(0,-10),Bt.lineTo(7,8),Bt.lineTo(-7,8),Bt.closePath(),Bt.fill(),Bt.stroke(),Bt.restore()}Nr.addEventListener("click",s=>{const t=Nr.getBoundingClientRect(),e=(s.clientX-t.left)/t.width*120-60,n=(s.clientY-t.top)/t.height*120-60;Jo(e,n)});function Ah(){const s=innerWidth,t=innerHeight;zn.setSize(s,t,!1),_n.aspect=s/t,_n.fov=s<t?60:45,_n.updateProjectionMatrix()}addEventListener("resize",Ah);Ah();const r_=new g0;function Ch(){const s=Math.min(.05,r_.getDelta()),t=performance.now();if(vt.state&&!ss&&vt.tick(s),J0(s),Os.update(s,Tt.position,t),fe==null||fe.update(s,Tt),bh(s),e_(),Zn.material.opacity>0&&(Zn.material.opacity=Math.max(0,Zn.material.opacity-s*1.2)),gn.visible){const e=gn.userData.at;gn.position.set(e.door[0],3.2+Math.sin(t/300)*.25,e.door[1]),gn.rotation.y+=s*2}fn.setTime(vt.state?vt.s.hour:15,Tt.position),zn.render(ni,_n),vt.state&&s_(),requestAnimationFrame(Ch)}fn.setTime(15,Tt.position);bh(1);zn.render(ni,_n);document.getElementById("loading").remove();requestAnimationFrame(Ch);setInterval(()=>vt.state&&!vt.s.gameOver&&vt.save(!0),3e4);setInterval(()=>{vt.state&&fe&&fe.updateStats(vt.myStats())},15e3);document.addEventListener("visibilitychange",()=>{document.hidden&&vt.state&&vt.save(!0)});ce?Sh():bo(()=>Tr(!0));window.__freshers={game:vt,player:Tt,ui:Ge,phone:sn,walkToPlace:zr,PLACES:me,students:Os,get net(){return fe}};
