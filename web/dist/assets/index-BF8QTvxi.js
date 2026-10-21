(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jo="169",vu=0,Pl=1,_u=2,rh=1,ah=2,kn=3,ci=0,Ye=1,wn=2,si=0,os=1,Ll=2,Dl=3,Il=4,yu=5,wi=100,xu=101,Su=102,Mu=103,bu=104,wu=200,Eu=201,Tu=202,Au=203,no=204,io=205,Cu=206,Ru=207,Pu=208,Lu=209,Du=210,Iu=211,Uu=212,Nu=213,ku=214,so=0,ro=1,ao=2,ds=3,oo=4,lo=5,co=6,ho=7,Jo=0,Fu=1,Ou=2,ri=0,Bu=1,zu=2,Hu=3,oh=4,Gu=5,Vu=6,Wu=7,lh=300,fs=301,ps=302,uo=303,fo=304,Jr=306,po=1e3,Ai=1001,mo=1002,ln=1003,$u=1004,nr=1005,mn=1006,fa=1007,Ci=1008,Wn=1009,ch=1010,hh=1011,Vs=1012,Zo=1013,Ui=1014,On=1015,js=1016,Qo=1017,tl=1018,ms=1020,uh=35902,dh=1021,fh=1022,_n=1023,ph=1024,mh=1025,ls=1026,gs=1027,gh=1028,el=1029,vh=1030,nl=1031,il=1033,Dr=33776,Ir=33777,Ur=33778,Nr=33779,go=35840,vo=35841,_o=35842,yo=35843,xo=36196,So=37492,Mo=37496,bo=37808,wo=37809,Eo=37810,To=37811,Ao=37812,Co=37813,Ro=37814,Po=37815,Lo=37816,Do=37817,Io=37818,Uo=37819,No=37820,ko=37821,kr=36492,Fo=36494,Oo=36495,_h=36283,Bo=36284,zo=36285,Ho=36286,Xu=3200,Yu=3201,yh=0,qu=1,ni="",He="srgb",ui="srgb-linear",sl="display-p3",Zr="display-p3-linear",Gr="linear",fe="srgb",Vr="rec709",Wr="p3",Bi=7680,Ul=519,Ku=512,ju=513,Ju=514,xh=515,Zu=516,Qu=517,td=518,ed=519,Go=35044,Nl="300 es",Bn=2e3,$r=2001;class xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kl=1234567;const Fs=Math.PI/180,Ws=180/Math.PI;function Hn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function rl(i,t){return(i%t+t)%t}function nd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function id(i,t,e){return i!==t?(e-i)/(t-i):0}function Os(i,t,e){return(1-e)*i+e*t}function sd(i,t,e,n){return Os(i,t,1-Math.exp(-e*n))}function rd(i,t=1){return t-Math.abs(rl(i,t*2)-t)}function ad(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function od(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ld(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cd(i,t){return i+Math.random()*(t-i)}function hd(i){return i*(.5-Math.random())}function ud(i){i!==void 0&&(kl=i);let t=kl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dd(i){return i*Fs}function fd(i){return i*Ws}function pd(i){return(i&i-1)===0&&i!==0}function md(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vd(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*v,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*v,o*l);break;case"ZYZ":i.set(c*v,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $s={DEG2RAD:Fs,RAD2DEG:Ws,generateUUID:Hn,clamp:Le,euclideanModulo:rl,mapLinear:nd,inverseLerp:id,lerp:Os,damp:sd,pingpong:rd,smoothstep:ad,smootherstep:od,randInt:ld,randFloat:cd,randFloatSpread:hd,seededRandom:ud,degToRad:dd,radToDeg:fd,isPowerOfTwo:pd,ceilPowerOfTwo:md,floorPowerOfTwo:gd,setQuaternionFromProperEuler:vd,normalize:ie,denormalize:gn};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,s,r,a,o,c,l){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],_=s[0],m=s[3],p=s[6],S=s[1],M=s[4],w=s[7],L=s[2],T=s[5],A=s[8];return r[0]=a*_+o*S+c*L,r[3]=a*m+o*M+c*T,r[6]=a*p+o*w+c*A,r[1]=l*_+h*S+u*L,r[4]=l*m+h*M+u*T,r[7]=l*p+h*w+u*A,r[2]=d*_+f*S+v*L,r[5]=d*m+f*M+v*T,r[8]=d*p+f*w+v*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,v=e*u+n*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pa=new Ot;function Sh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){const i=Xr("canvas");return i.style.display="block",i}const Fl={};function Fr(i){i in Fl||(Fl[i]=!0,console.warn(i))}function yd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function xd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ol=new Ot().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bl=new Ot().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),bs={[ui]:{transfer:Gr,primaries:Vr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[He]:{transfer:fe,primaries:Vr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Zr]:{transfer:Gr,primaries:Wr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Bl),fromReference:i=>i.applyMatrix3(Ol)},[sl]:{transfer:fe,primaries:Wr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Bl),fromReference:i=>i.applyMatrix3(Ol).convertLinearToSRGB()}},Md=new Set([ui,Zr]),te={enabled:!0,_workingColorSpace:ui,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Md.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=bs[t].toReference,s=bs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return bs[i].primaries},getTransfer:function(i){return i===ni?Gr:bs[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(bs[t].luminanceCoefficients)}};function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let zi;class bd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zi===void 0&&(zi=Xr("canvas")),zi.width=t.width,zi.height=t.height;const n=zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cs(e[n]/255)*255):e[n]=cs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wd=0;class Mh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ga(s[a].image)):r.push(ga(s[a]))}else r=ga(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ed=0;class Ve extends xs{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Ai,s=Ai,r=mn,a=Ci,o=_n,c=Wn,l=Ve.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Hn(),this.name="",this.source=new Mh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case po:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case po:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=lh;Ve.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],v=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(v+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,w=(f+1)/2,L=(p+1)/2,T=(h+d)/4,A=(u+_)/4,P=(v+m)/4;return M>w&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=A/n):w>L?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=P/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=A/r,s=P/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-v)*(m-v)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-v)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Td extends xs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ve(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Mh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends Td{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bh extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ad extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],v=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==v){let m=1-o;const p=c*d+l*f+h*v+u*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const L=Math.sqrt(M),T=Math.atan2(L,p*S);m=Math.sin(m*T)/L,o=Math.sin(o*T)/L}const w=o*S;if(c=c*m+d*w,l=l*m+f*w,h=h*m+v*w,u=u*m+_*w,m===1-o){const L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+h*u+c*f-l*d,t[e+1]=c*v+h*d+l*u-o*f,t[e+2]=l*v+h*f+o*d-c*u,t[e+3]=h*v-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u+d*f*v;break;case"YZX":this._x=d*h*u+l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u-d*f*v;break;case"XZY":this._x=d*h*u-l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return va.copy(this).projectOnVector(t),this.sub(va)}reflect(t){return this.sub(va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const va=new C,zl=new Js;class Zs{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),sr.subVectors(this.max,ws),Hi.subVectors(t.a,ws),Gi.subVectors(t.b,ws),Vi.subVectors(t.c,ws),Kn.subVectors(Gi,Hi),jn.subVectors(Vi,Gi),fi.subVectors(Hi,Vi);let e=[0,-Kn.z,Kn.y,0,-jn.z,jn.y,0,-fi.z,fi.y,Kn.z,0,-Kn.x,jn.z,0,-jn.x,fi.z,0,-fi.x,-Kn.y,Kn.x,0,-jn.y,jn.x,0,-fi.y,fi.x,0];return!_a(e,Hi,Gi,Vi,sr)||(e=[1,0,0,0,1,0,0,0,1],!_a(e,Hi,Gi,Vi,sr))?!1:(rr.crossVectors(Kn,jn),e=[rr.x,rr.y,rr.z],_a(e,Hi,Gi,Vi,sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Pn=[new C,new C,new C,new C,new C,new C,new C,new C],un=new C,ir=new Zs,Hi=new C,Gi=new C,Vi=new C,Kn=new C,jn=new C,fi=new C,ws=new C,sr=new C,rr=new C,pi=new C;function _a(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);const o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),c=t.dot(pi),l=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Cd=new Zs,Es=new C,ya=new C;class al{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);const e=Es.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(ya)),this.expandByPoint(Es.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new C,xa=new C,ar=new C,Jn=new C,Sa=new C,or=new C,Ma=new C;class wh{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xa.copy(t).add(e).multiplyScalar(.5),ar.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(xa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ar),o=Jn.dot(this.direction),c=-Jn.dot(ar),l=Jn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,v;if(h>0)if(u=a*c-o,d=a*o-c,v=r*h,u>=0)if(d>=-v)if(d<=v){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-v?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=v?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xa).addScaledVector(ar,d),f}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);const n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){Sa.subVectors(e,t),or.subVectors(n,t),Ma.crossVectors(Sa,or);let a=this.direction.dot(Ma),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jn.subVectors(this.origin,t);const c=o*this.direction.dot(or.crossVectors(Jn,or));if(c<0)return null;const l=o*this.direction.dot(Sa.cross(Jn));if(l<0||c+l>a)return null;const h=-o*Jn.dot(Ma);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,v,_,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,v,_,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,v,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,v=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+v*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=v+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,v=l*h,_=l*u;e[0]=d+_*o,e[4]=v*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,v=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,v=o*h,_=o*u;e[0]=c*h,e[4]=v*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,v=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=v*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+v,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*c,f=a*l,v=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rd,t,Pd)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Zn.crossVectors(n,Ze),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Zn.crossVectors(n,Ze)),Zn.normalize(),lr.crossVectors(Ze,Zn),s[0]=Zn.x,s[4]=lr.x,s[8]=Ze.x,s[1]=Zn.y,s[5]=lr.y,s[9]=Ze.y,s[2]=Zn.z,s[6]=lr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],_=n[6],m=n[10],p=n[14],S=n[3],M=n[7],w=n[11],L=n[15],T=s[0],A=s[4],P=s[8],V=s[12],g=s[1],y=s[5],N=s[9],k=s[13],z=s[2],K=s[6],H=s[10],J=s[14],W=s[3],ht=s[7],ut=s[11],xt=s[15];return r[0]=a*T+o*g+c*z+l*W,r[4]=a*A+o*y+c*K+l*ht,r[8]=a*P+o*N+c*H+l*ut,r[12]=a*V+o*k+c*J+l*xt,r[1]=h*T+u*g+d*z+f*W,r[5]=h*A+u*y+d*K+f*ht,r[9]=h*P+u*N+d*H+f*ut,r[13]=h*V+u*k+d*J+f*xt,r[2]=v*T+_*g+m*z+p*W,r[6]=v*A+_*y+m*K+p*ht,r[10]=v*P+_*N+m*H+p*ut,r[14]=v*V+_*k+m*J+p*xt,r[3]=S*T+M*g+w*z+L*W,r[7]=S*A+M*y+w*K+L*ht,r[11]=S*P+M*N+w*H+L*ut,r[15]=S*V+M*k+w*J+L*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],_=t[7],m=t[11],p=t[15];return v*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+_*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],_=t[13],m=t[14],p=t[15],S=u*m*l-_*d*l+_*c*f-o*m*f-u*c*p+o*d*p,M=v*d*l-h*m*l-v*c*f+a*m*f+h*c*p-a*d*p,w=h*_*l-v*u*l+v*o*f-a*_*f-h*o*p+a*u*p,L=v*u*c-h*_*c-v*o*d+a*_*d+h*o*m-a*u*m,T=e*S+n*M+s*w+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=S*A,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*A,t[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*p+n*c*p)*A,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*A,t[4]=M*A,t[5]=(h*m*r-v*d*r+v*s*f-e*m*f-h*s*p+e*d*p)*A,t[6]=(v*c*r-a*m*r-v*s*l+e*m*l+a*s*p-e*c*p)*A,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*A,t[8]=w*A,t[9]=(v*u*r-h*_*r-v*n*f+e*_*f+h*n*p-e*u*p)*A,t[10]=(a*_*r-v*o*r+v*n*l-e*_*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*A,t[12]=L*A,t[13]=(h*_*s-v*u*s+v*n*d-e*_*d-h*n*m+e*u*m)*A,t[14]=(v*o*s-a*_*s-v*n*c+e*_*c+a*n*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,v=r*u,_=a*h,m=a*u,p=o*u,S=c*l,M=c*h,w=c*u,L=n.x,T=n.y,A=n.z;return s[0]=(1-(_+p))*L,s[1]=(f+w)*L,s[2]=(v-M)*L,s[3]=0,s[4]=(f-w)*T,s[5]=(1-(d+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(v+M)*A,s[9]=(m-S)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Wi.set(s[0],s[1],s[2]).length();const a=Wi.set(s[4],s[5],s[6]).length(),o=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);const l=1/r,h=1/a,u=1/o;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Bn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,v;if(o===Bn)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===$r)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,f=(n+s)*h;let v,_;if(o===Bn)v=(a+r)*u,_=-2*u;else if(o===$r)v=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Wi=new C,dn=new me,Rd=new C(0,0,0),Pd=new C(1,1,1),Zn=new C,lr=new C,Ze=new C,Hl=new me,Gl=new Js;class An{constructor(t=0,e=0,n=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class ol{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ld=0;const Vl=new C,$i=new Js,Dn=new me,cr=new C,Ts=new C,Dd=new C,Id=new Js,Wl=new C(1,0,0),$l=new C(0,1,0),Xl=new C(0,0,1),Yl={type:"added"},Ud={type:"removed"},Xi={type:"childadded",child:null},ba={type:"childremoved",child:null};class Ie extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new C,e=new An,n=new Js,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Ot}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis($l,t)}rotateZ(t){return this.rotateOnAxis(Xl,t)}translateOnAxis(t,e){return Vl.copy(t).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis($l,t)}translateZ(t){return this.translateOnAxis(Xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Ts,cr,this.up):Dn.lookAt(cr,Ts,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Dn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ud),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,Dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Id,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ie.DEFAULT_UP=new C(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new C,In=new C,wa=new C,Un=new C,Yi=new C,qi=new C,ql=new C,Ea=new C,Ta=new C,Aa=new C,Ca=new be,Ra=new be,Pa=new be;class on{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),In.subVectors(n,e),wa.subVectors(t,e);const a=fn.dot(fn),o=fn.dot(In),c=fn.dot(wa),l=In.dot(In),h=In.dot(wa),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,v=(a*h-o*c)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(a,Un.y),c.addScaledVector(o,Un.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ca.setScalar(0),Ra.setScalar(0),Pa.setScalar(0),Ca.fromBufferAttribute(t,e),Ra.fromBufferAttribute(t,n),Pa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ca,r.x),a.addScaledVector(Ra,r.y),a.addScaledVector(Pa,r.z),a}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),In.subVectors(t,e),fn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),fn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return on.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Yi.subVectors(s,n),qi.subVectors(r,n),Ea.subVectors(t,n);const c=Yi.dot(Ea),l=qi.dot(Ea);if(c<=0&&l<=0)return e.copy(n);Ta.subVectors(t,s);const h=Yi.dot(Ta),u=qi.dot(Ta);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Yi,a);Aa.subVectors(t,r);const f=Yi.dot(Aa),v=qi.dot(Aa);if(v>=0&&f<=v)return e.copy(r);const _=f*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(qi,o);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return ql.subVectors(r,s),o=(u-h)/(u-h+(f-v)),e.copy(s).addScaledVector(ql,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Yi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function La(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=rl(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=La(a,r,t+1/3),this.g=La(a,r,t),this.b=La(a,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){const n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=ma(t.r),this.g=ma(t.g),this.b=ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return te.fromWorkingColorSpace(ke.copy(this),t),Math.round(Le(ke.r*255,0,255))*65536+Math.round(Le(ke.g*255,0,255))*256+Math.round(Le(ke.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,s=ke.g,r=ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=He){te.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,s=ke.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(hr);const n=Os(Qn.h,hr.h,e),s=Os(Qn.s,hr.s,e),r=Os(Qn.l,hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Bt;Bt.NAMES=Eh;let Nd=0;class Ss extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=os,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nn extends Ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new C,ur=new st;class yn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Go,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ur.fromBufferAttribute(this,e),ur.applyMatrix3(t),this.setXY(e,ur.x,ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Go&&(t.usage=this.usage),t}}class Th extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ah extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kd=0;const rn=new me,Da=new Ie,Ki=new C,Qe=new Zs,As=new Zs,Pe=new C;class qe extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sh(t)?Ah:Th)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return Da.lookAt(t),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ge(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new al);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Qe.min,As.min),Qe.expandByPoint(Pe),Pe.addVectors(Qe.max,As.max),Qe.expandByPoint(Pe)):(Qe.expandByPoint(As.min),Qe.expandByPoint(As.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pe.fromBufferAttribute(o,l),c&&(Ki.fromBufferAttribute(t,l),Pe.add(Ki)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new C,c[P]=new C;const l=new C,h=new C,u=new C,d=new st,f=new st,v=new st,_=new C,m=new C;function p(P,V,g){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,V),u.fromBufferAttribute(n,g),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,V),v.fromBufferAttribute(r,g),h.sub(l),u.sub(l),f.sub(d),v.sub(d);const y=1/(f.x*v.y-v.x*f.y);isFinite(y)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(y),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(y),o[P].add(_),o[V].add(_),o[g].add(_),c[P].add(m),c[V].add(m),c[g].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,V=S.length;P<V;++P){const g=S[P],y=g.start,N=g.count;for(let k=y,z=y+N;k<z;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new C,w=new C,L=new C,T=new C;function A(P){L.fromBufferAttribute(s,P),T.copy(L);const V=o[P];M.copy(V),M.sub(L.multiplyScalar(L.dot(V))).normalize(),w.crossVectors(T,V);const y=w.dot(c[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,y)}for(let P=0,V=S.length;P<V;++P){const g=S[P],y=g.start,N=g.count;for(let k=y,z=y+N;k<z;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,v=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[v++]=l[f++]}return new yn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new qe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kl=new me,mi=new wh,dr=new al,jl=new C,fr=new C,pr=new C,mr=new C,Ia=new C,gr=new C,Jl=new C,vr=new C;class Et extends Ie{constructor(t=new qe,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Ia.fromBufferAttribute(u,t),a?gr.addScaledVector(Ia,h):gr.addScaledVector(Ia.sub(e),h))}e.add(gr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(dr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(dr,jl)===null||mi.origin.distanceToSquared(jl)>(t.far-t.near)**2))&&(Kl.copy(r).invert(),mi.copy(t.ray).applyMatrix4(Kl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){const m=d[v],p=a[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,L=M;w<L;w+=3){const T=o.getX(w),A=o.getX(w+1),P=o.getX(w+2);s=_r(this,p,t,n,l,h,u,T,A,P),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=v,p=_;m<p;m+=3){const S=o.getX(m),M=o.getX(m+1),w=o.getX(m+2);s=_r(this,a,t,n,l,h,u,S,M,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){const m=d[v],p=a[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,L=M;w<L;w+=3){const T=w,A=w+1,P=w+2;s=_r(this,p,t,n,l,h,u,T,A,P),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=v,p=_;m<p;m+=3){const S=m,M=m+1,w=m+2;s=_r(this,a,t,n,l,h,u,S,M,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Fd(i,t,e,n,s,r,a,o){let c;if(t.side===Ye?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ci,o),c===null)return null;vr.copy(o),vr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(vr);return l<e.near||l>e.far?null:{distance:l,point:vr.clone(),object:i}}function _r(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,fr),i.getVertexPosition(c,pr),i.getVertexPosition(l,mr);const h=Fd(i,t,e,n,fr,pr,mr,Jl);if(h){const u=new C;on.getBarycoord(Jl,fr,pr,mr,u),s&&(h.uv=on.getInterpolatedAttribute(s,o,c,l,u,new st)),r&&(h.uv1=on.getInterpolatedAttribute(r,o,c,l,u,new st)),a&&(h.normal=on.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new C,materialIndex:0};on.getNormal(fr,pr,mr,d.normal),h.face=d,h.barycoord=u}return h}class le extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function v(_,m,p,S,M,w,L,T,A,P,V){const g=w/A,y=L/P,N=w/2,k=L/2,z=T/2,K=A+1,H=P+1;let J=0,W=0;const ht=new C;for(let ut=0;ut<H;ut++){const xt=ut*y-k;for(let Kt=0;Kt<K;Kt++){const ee=Kt*g-N;ht[_]=ee*S,ht[m]=xt*M,ht[p]=z,l.push(ht.x,ht.y,ht.z),ht[_]=0,ht[m]=0,ht[p]=T>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Kt/A),u.push(1-ut/P),J+=1}}for(let ut=0;ut<P;ut++)for(let xt=0;xt<A;xt++){const Kt=d+xt+K*ut,ee=d+xt+K*(ut+1),$=d+(xt+1)+K*(ut+1),Z=d+(xt+1)+K*ut;c.push(Kt,ee,Z),c.push(ee,$,Z),W+=6}o.addGroup(f,W,V),f+=W,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=vs(i[e]);for(const s in n)t[s]=n[s]}return t}function Od(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ch(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Bd={clone:vs,merge:Be};var zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends Ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Od(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Rh extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new C,Zl=new st,Ql=new st;class an extends Rh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Zl,Ql),e.subVectors(Ql,Zl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ji=-90,Ji=1;class Gd extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(ji,Ji,t,e);s.layers=this.layers,this.add(s);const r=new an(ji,Ji,t,e);r.layers=this.layers,this.add(r);const a=new an(ji,Ji,t,e);a.layers=this.layers,this.add(a);const o=new an(ji,Ji,t,e);o.layers=this.layers,this.add(o);const c=new an(ji,Ji,t,e);c.layers=this.layers,this.add(c);const l=new an(ji,Ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Ph extends Ve{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vd extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ph(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new le(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:si});r.uniforms.tEquirect.value=e;const a=new Et(s,r),o=e.minFilter;return e.minFilter===Ci&&(e.minFilter=mn),new Gd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ua=new C,Wd=new C,$d=new Ot;class Mi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ua.subVectors(n,e).cross(Wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$d.getNormalMatrix(t),s=this.coplanarPoint(Ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new al,yr=new C;class ll{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],v=s[9],_=s[10],m=s[11],p=s[12],S=s[13],M=s[14],w=s[15];if(n[0].setComponents(c-r,d-l,m-f,w-p).normalize(),n[1].setComponents(c+r,d+l,m+f,w+p).normalize(),n[2].setComponents(c+a,d+h,m+v,w+S).normalize(),n[3].setComponents(c-a,d-h,m-v,w-S).normalize(),n[4].setComponents(c-o,d-u,m-_,w-M).normalize(),e===Bn)n[5].setComponents(c+o,d+u,m+_,w+M).normalize();else if(e===$r)n[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(yr.x=s.normal.x>0?t.max.x:t.min.x,yr.y=s.normal.y>0?t.max.y:t.min.y,yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Lh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xd(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],_=u[f];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class ai extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],v=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let M=0;M<l;M++){const w=M*u-r;v.push(w,-S,0),_.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const M=S+l*p,w=S+l*(p+1),L=S+1+l*(p+1),T=S+1+l*p;f.push(M,w,T),f.push(w,L,T)}this.setIndex(f),this.setAttribute("position",new ge(v,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.width,t.height,t.widthSegments,t.heightSegments)}}var Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ef=`#ifdef USE_BATCHING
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
#endif`,nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,of=`#ifdef USE_IRIDESCENCE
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
#endif`,lf=`#ifdef USE_BUMPMAP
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vf=`#define PI 3.141592653589793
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
} // validated`,_f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yf=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`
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
}`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nf=`#ifdef USE_GRADIENTMAP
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
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bf=`uniform bool receiveShadow;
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
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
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
#endif`,Xf=`struct PhysicalMaterial {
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
}`,Yf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ip=`#if defined( USE_POINTS_UV )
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
#endif`,sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,em=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#define LAMBERT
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
}`,hm=`#define LAMBERT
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
}`,um=`#define MATCAP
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
}`,dm=`#define MATCAP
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
}`,fm=`#define NORMAL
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
}`,pm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,xm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,wm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:Yd,alphahash_pars_fragment:qd,alphamap_fragment:Kd,alphamap_pars_fragment:jd,alphatest_fragment:Jd,alphatest_pars_fragment:Zd,aomap_fragment:Qd,aomap_pars_fragment:tf,batching_pars_vertex:ef,batching_vertex:nf,begin_vertex:sf,beginnormal_vertex:rf,bsdfs:af,iridescence_fragment:of,bumpmap_pars_fragment:lf,clipping_planes_fragment:cf,clipping_planes_pars_fragment:hf,clipping_planes_pars_vertex:uf,clipping_planes_vertex:df,color_fragment:ff,color_pars_fragment:pf,color_pars_vertex:mf,color_vertex:gf,common:vf,cube_uv_reflection_fragment:_f,defaultnormal_vertex:yf,displacementmap_pars_vertex:xf,displacementmap_vertex:Sf,emissivemap_fragment:Mf,emissivemap_pars_fragment:bf,colorspace_fragment:wf,colorspace_pars_fragment:Ef,envmap_fragment:Tf,envmap_common_pars_fragment:Af,envmap_pars_fragment:Cf,envmap_pars_vertex:Rf,envmap_physical_pars_fragment:zf,envmap_vertex:Pf,fog_vertex:Lf,fog_pars_vertex:Df,fog_fragment:If,fog_pars_fragment:Uf,gradientmap_pars_fragment:Nf,lightmap_pars_fragment:kf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Of,lights_pars_begin:Bf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Wf,lights_physical_fragment:$f,lights_physical_pars_fragment:Xf,lights_fragment_begin:Yf,lights_fragment_maps:qf,lights_fragment_end:Kf,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:Qf,map_fragment:tp,map_pars_fragment:ep,map_particle_fragment:np,map_particle_pars_fragment:ip,metalnessmap_fragment:sp,metalnessmap_pars_fragment:rp,morphinstance_vertex:ap,morphcolor_vertex:op,morphnormal_vertex:lp,morphtarget_pars_vertex:cp,morphtarget_vertex:hp,normal_fragment_begin:up,normal_fragment_maps:dp,normal_pars_fragment:fp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:yp,iridescence_pars_fragment:xp,opaque_fragment:Sp,packing:Mp,premultiplied_alpha_fragment:bp,project_vertex:wp,dithering_fragment:Ep,dithering_pars_fragment:Tp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Ip,skinning_pars_vertex:Up,skinning_vertex:Np,skinnormal_vertex:kp,specularmap_fragment:Fp,specularmap_pars_fragment:Op,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:Hp,transmission_pars_fragment:Gp,uv_pars_fragment:Vp,uv_pars_vertex:Wp,uv_vertex:$p,worldpos_vertex:Xp,background_vert:Yp,background_frag:qp,backgroundCube_vert:Kp,backgroundCube_frag:jp,cube_vert:Jp,cube_frag:Zp,depth_vert:Qp,depth_frag:tm,distanceRGBA_vert:em,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:am,meshbasic_vert:om,meshbasic_frag:lm,meshlambert_vert:cm,meshlambert_frag:hm,meshmatcap_vert:um,meshmatcap_frag:dm,meshnormal_vert:fm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:vm,meshphysical_frag:_m,meshtoon_vert:ym,meshtoon_frag:xm,points_vert:Sm,points_frag:Mm,shadow_vert:bm,shadow_frag:wm,sprite_vert:Em,sprite_frag:Tm},nt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},bn={basic:{uniforms:Be([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Be([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Be([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Be([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Be([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Be([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Be([nt.points,nt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Be([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Be([nt.common,nt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Be([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Be([nt.sprite,nt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Be([nt.common,nt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Be([nt.lights,nt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};bn.physical={uniforms:Be([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const xr={r:0,b:0,g:0},vi=new An,Am=new me;function Cm(i,t,e,n,s,r,a){const o=new Bt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function v(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function _(S){let M=!1;const w=v(S);w===null?p(o,c):w&&w.isColor&&(p(w,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,M){const w=v(M);w&&(w.isCubeTexture||w.mapping===Jr)?(h===void 0&&(h=new Et(new le(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:vs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(M.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(vi)),h.material.toneMapped=te.getTransfer(w.colorSpace)!==fe,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Et(new ai(2,2),new hi({name:"BackgroundMaterial",uniforms:vs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=te.getTransfer(w.colorSpace)!==fe,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(xr,Ch(i)),n.buffers.color.setClear(xr.r,xr.g,xr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:_,addToRenderList:m}}function Rm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(g,y,N,k,z){let K=!1;const H=u(k,N,y);r!==H&&(r=H,l(r.object)),K=f(g,k,N,z),K&&v(g,k,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,w(g,y,N,k),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function u(g,y,N){const k=N.wireframe===!0;let z=n[g.id];z===void 0&&(z={},n[g.id]=z);let K=z[y.id];K===void 0&&(K={},z[y.id]=K);let H=K[k];return H===void 0&&(H=d(c()),K[k]=H),H}function d(g){const y=[],N=[],k=[];for(let z=0;z<e;z++)y[z]=0,N[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:N,attributeDivisors:k,object:g,attributes:{},index:null}}function f(g,y,N,k){const z=r.attributes,K=y.attributes;let H=0;const J=N.getAttributes();for(const W in J)if(J[W].location>=0){const ut=z[W];let xt=K[W];if(xt===void 0&&(W==="instanceMatrix"&&g.instanceMatrix&&(xt=g.instanceMatrix),W==="instanceColor"&&g.instanceColor&&(xt=g.instanceColor)),ut===void 0||ut.attribute!==xt||xt&&ut.data!==xt.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function v(g,y,N,k){const z={},K=y.attributes;let H=0;const J=N.getAttributes();for(const W in J)if(J[W].location>=0){let ut=K[W];ut===void 0&&(W==="instanceMatrix"&&g.instanceMatrix&&(ut=g.instanceMatrix),W==="instanceColor"&&g.instanceColor&&(ut=g.instanceColor));const xt={};xt.attribute=ut,ut&&ut.data&&(xt.data=ut.data),z[W]=xt,H++}r.attributes=z,r.attributesNum=H,r.index=k}function _(){const g=r.newAttributes;for(let y=0,N=g.length;y<N;y++)g[y]=0}function m(g){p(g,0)}function p(g,y){const N=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;N[g]=1,k[g]===0&&(i.enableVertexAttribArray(g),k[g]=1),z[g]!==y&&(i.vertexAttribDivisor(g,y),z[g]=y)}function S(){const g=r.newAttributes,y=r.enabledAttributes;for(let N=0,k=y.length;N<k;N++)y[N]!==g[N]&&(i.disableVertexAttribArray(N),y[N]=0)}function M(g,y,N,k,z,K,H){H===!0?i.vertexAttribIPointer(g,y,N,z,K):i.vertexAttribPointer(g,y,N,k,z,K)}function w(g,y,N,k){_();const z=k.attributes,K=N.getAttributes(),H=y.defaultAttributeValues;for(const J in K){const W=K[J];if(W.location>=0){let ht=z[J];if(ht===void 0&&(J==="instanceMatrix"&&g.instanceMatrix&&(ht=g.instanceMatrix),J==="instanceColor"&&g.instanceColor&&(ht=g.instanceColor)),ht!==void 0){const ut=ht.normalized,xt=ht.itemSize,Kt=t.get(ht);if(Kt===void 0)continue;const ee=Kt.buffer,$=Kt.type,Z=Kt.bytesPerElement,vt=$===i.INT||$===i.UNSIGNED_INT||ht.gpuType===Zo;if(ht.isInterleavedBufferAttribute){const dt=ht.data,Ut=dt.stride,At=ht.offset;if(dt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<W.locationSize;Wt++)p(W.location+Wt,dt.meshPerAttribute);g.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)m(W.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Wt=0;Wt<W.locationSize;Wt++)M(W.location+Wt,xt/W.locationSize,$,ut,Ut*Z,(At+xt/W.locationSize*Wt)*Z,vt)}else{if(ht.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)p(W.location+dt,ht.meshPerAttribute);g.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let dt=0;dt<W.locationSize;dt++)M(W.location+dt,xt/W.locationSize,$,ut,xt*Z,xt/W.locationSize*dt*Z,vt)}}else if(H!==void 0){const ut=H[J];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(W.location,ut);break;case 3:i.vertexAttrib3fv(W.location,ut);break;case 4:i.vertexAttrib4fv(W.location,ut);break;default:i.vertexAttrib1fv(W.location,ut)}}}}S()}function L(){P();for(const g in n){const y=n[g];for(const N in y){const k=y[N];for(const z in k)h(k[z].object),delete k[z];delete y[N]}delete n[g]}}function T(g){if(n[g.id]===void 0)return;const y=n[g.id];for(const N in y){const k=y[N];for(const z in k)h(k[z].object),delete k[z];delete y[N]}delete n[g.id]}function A(g){for(const y in n){const N=n[y];if(N[g.id]===void 0)continue;const k=N[g.id];for(const z in k)h(k[z].object),delete k[z];delete N[g.id]}}function P(){V(),a=!0,r!==s&&(r=s,l(r.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:V,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Pm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<l.length;v++)a(l[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let v=0;for(let _=0;_<u;_++)v+=h[_];for(let _=0;_<d.length;_++)e.update(v,n,d[_])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==_n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==On&&!P)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:w,vertexTextures:L,maxSamples:T}}function Dm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Mi,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):l();else{const S=r?0:n,M=S*4;let w=p.clippingState||null;c.value=w,w=h(v,d,M,f);for(let L=0;L!==M;++L)w[L]=e[L];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,v){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,v!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,w=f;M!==_;++M,w+=4)a.copy(u[M]).applyMatrix4(S,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Im(i){let t=new WeakMap;function e(a,o){return o===uo?a.mapping=fs:o===fo&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===uo||o===fo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Vd(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Dh extends Rh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const as=4,tc=[.125,.215,.35,.446,.526,.582],Ei=20,Na=new Dh,ec=new Bt;let ka=null,Fa=0,Oa=0,Ba=!1;const bi=(1+Math.sqrt(5))/2,Zi=1/bi,nc=[new C(-bi,Zi,0),new C(bi,Zi,0),new C(-Zi,0,bi),new C(Zi,0,bi),new C(0,bi,-Zi),new C(0,bi,Zi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class ic{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ka=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ka,Fa,Oa),this._renderer.xr.enabled=Ba,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ka=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:js,format:_n,colorSpace:ui,depthBuffer:!1},s=sc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Um(r)),this._blurMaterial=Nm(r,t,e)}return s}_compileMaterial(t){const e=new Et(this._lodPlanes[0],t);this._renderer.compile(e,Na)}_sceneToCubeUV(t,e,n,s){const o=new an(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ec),h.toneMapping=ri,h.autoClear=!1;const f=new nn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),v=new Et(new le,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(ec),_=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):S===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const M=this._cubeSize;Sr(s,S*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===fs||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Sr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Na)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nc[(s-r-1)%nc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Et(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ei-1),_=r/v,m=isFinite(r)?1+Math.floor(h*_):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const p=[];let S=0;for(let A=0;A<Ei;++A){const P=A/_,V=Math.exp(-P*P/2);p.push(V),A===0?S+=V:A<m&&(S+=2*V)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-n;const w=this._sizeLods[s],L=3*w*(s>M-as?s-M+as:0),T=4*(this._cubeSize-w);Sr(e,L,T,3*w,2*w),c.setRenderTarget(e),c.render(u,Na)}}function Um(i){const t=[],e=[],n=[];let s=i;const r=i-as+1+tc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-as?c=tc[a-i+as-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,_=3,m=2,p=1,S=new Float32Array(_*v*f),M=new Float32Array(m*v*f),w=new Float32Array(p*v*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,P=T>2?0:-1,V=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];S.set(V,_*v*T),M.set(d,m*v*T);const g=[T,T,T,T,T,T];w.set(g,p*v*T)}const L=new qe;L.setAttribute("position",new yn(S,_)),L.setAttribute("uv",new yn(M,m)),L.setAttribute("faceIndex",new yn(w,p)),t.push(L),s>as&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sc(i,t,e){const n=new Ni(i,t,e);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Nm(i,t,e){const n=new Float32Array(Ei),s=new C(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function rc(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function ac(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function cl(){return`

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
	`}function km(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===uo||c===fo,h=c===fs||c===ps;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ic(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ic(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Fm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Om(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const _=d.morphAttributes[v];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const v in d)t.update(d[v],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const v in f){const _=f[v];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,v=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let M=0,w=S.length;M<w;M+=3){const L=S[M+0],T=S[M+1],A=S[M+2];d.push(L,T,T,A,A,L)}}else if(v!==void 0){const S=v.array;_=v.version;for(let M=0,w=S.length/3-1;M<w;M+=3){const L=M+0,T=M+1,A=M+2;d.push(L,T,T,A,A,L)}}else return;const m=new(Sh(d)?Ah:Th)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Bm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,v){v!==0&&(i.drawElementsInstanced(n,f,r,d*a,v),e.update(f,n,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,n,1)}function u(d,f,v,_){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,v);let p=0;for(let S=0;S<v;S++)p+=f[S];for(let S=0;S<_.length;S++)e.update(p,n,_[S])}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,t,e){const n=new WeakMap,s=new be;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let V=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",V)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),v===!0&&(M=2),_===!0&&(M=3);let w=o.attributes.position.count*M,L=1;w>t.maxTextureSize&&(L=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const T=new Float32Array(w*L*4*u),A=new bh(T,w,L,u);A.type=On,A.needsUpdate=!0;const P=M*4;for(let g=0;g<u;g++){const y=m[g],N=p[g],k=S[g],z=w*L*4*g;for(let K=0;K<y.count;K++){const H=K*P;f===!0&&(s.fromBufferAttribute(y,K),T[z+H+0]=s.x,T[z+H+1]=s.y,T[z+H+2]=s.z,T[z+H+3]=0),v===!0&&(s.fromBufferAttribute(N,K),T[z+H+4]=s.x,T[z+H+5]=s.y,T[z+H+6]=s.z,T[z+H+7]=0),_===!0&&(s.fromBufferAttribute(k,K),T[z+H+8]=s.x,T[z+H+9]=s.y,T[z+H+10]=s.z,T[z+H+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new st(w,L)},n.set(o,d),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const v=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Gm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class Ih extends Ve{constructor(t,e,n,s,r,a,o,c,l,h=ls){if(h!==ls&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ls&&(n=Ui),n===void 0&&h===gs&&(n=ms),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Uh=new Ve,oc=new Ih(1,1),Nh=new bh,kh=new Ad,Fh=new Ph,lc=[],cc=[],hc=new Float32Array(16),uc=new Float32Array(9),dc=new Float32Array(4);function Ms(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=lc[s];if(r===void 0&&(r=new Float32Array(s),lc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qr(i,t){let e=cc[t];e===void 0&&(e=new Int32Array(t),cc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;dc.set(n),i.uniformMatrix2fv(this.addr,!1,dc),Re(e,n)}}function qm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;uc.set(n),i.uniformMatrix3fv(this.addr,!1,uc),Re(e,n)}}function Km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;hc.set(n),i.uniformMatrix4fv(this.addr,!1,hc),Re(e,n)}}function jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(oc.compareFunction=xh,r=oc):r=Uh,e.setTexture2D(t||r,s)}function rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kh,s)}function ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fh,s)}function og(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nh,s)}function lg(i){switch(i){case 5126:return Vm;case 35664:return Wm;case 35665:return $m;case 35666:return Xm;case 35674:return Ym;case 35675:return qm;case 35676:return Km;case 5124:case 35670:return jm;case 35667:case 35671:return Jm;case 35668:case 35672:return Zm;case 35669:case 35673:return Qm;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}function cg(i,t){i.uniform1fv(this.addr,t)}function hg(i,t){const e=Ms(t,this.size,2);i.uniform2fv(this.addr,e)}function ug(i,t){const e=Ms(t,this.size,3);i.uniform3fv(this.addr,e)}function dg(i,t){const e=Ms(t,this.size,4);i.uniform4fv(this.addr,e)}function fg(i,t){const e=Ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pg(i,t){const e=Ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mg(i,t){const e=Ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gg(i,t){i.uniform1iv(this.addr,t)}function vg(i,t){i.uniform2iv(this.addr,t)}function _g(i,t){i.uniform3iv(this.addr,t)}function yg(i,t){i.uniform4iv(this.addr,t)}function xg(i,t){i.uniform1uiv(this.addr,t)}function Sg(i,t){i.uniform2uiv(this.addr,t)}function Mg(i,t){i.uniform3uiv(this.addr,t)}function bg(i,t){i.uniform4uiv(this.addr,t)}function wg(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Uh,r[a])}function Eg(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kh,r[a])}function Tg(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Fh,r[a])}function Ag(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nh,r[a])}function Cg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return vg;case 35668:case 35672:return _g;case 35669:case 35673:return yg;case 5125:return xg;case 36294:return Sg;case 36295:return Mg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}class Rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lg(e.type)}}class Pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}}class Lg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const za=/(\w+)(\])?(\[|\.)?/g;function fc(i,t){i.seq.push(t),i.map[t.id]=t}function Dg(i,t,e){const n=i.name,s=n.length;for(za.lastIndex=0;;){const r=za.exec(n),a=za.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){fc(e,l===void 0?new Rg(o,i,t):new Pg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Lg(o),fc(e,u)),e=u}}}class Or{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Dg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function pc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ig=37297;let Ug=0;function Ng(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function kg(i){const t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(i);let n;switch(t===e?n="":t===Wr&&e===Vr?n="LinearDisplayP3ToLinearSRGB":t===Vr&&e===Wr&&(n="LinearSRGBToLinearDisplayP3"),i){case ui:case Zr:return[n,"LinearTransferOETF"];case He:case sl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function mc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ng(i.getShaderSource(t),a)}else return s}function Fg(i,t){const e=kg(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Og(i,t){let e;switch(t){case Bu:e="Linear";break;case zu:e="Reinhard";break;case Hu:e="Cineon";break;case oh:e="ACESFilmic";break;case Vu:e="AgX";break;case Wu:e="Neutral";break;case Gu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mr=new C;function Bg(){te.getLuminanceCoefficients(Mr);const i=Mr.x.toFixed(4),t=Mr.y.toFixed(4),e=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function Hg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ns(i){return i!==""}function gc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vo(i){return i.replace(Vg,$g)}const Wg=new Map;function $g(i,t){let e=Ft[t];if(e===void 0){const n=Wg.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vo(e)}const Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _c(i){return i.replace(Xg,Yg)}function Yg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Kg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case ps:t="ENVMAP_TYPE_CUBE";break;case Jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function Jg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jo:t="ENVMAP_BLENDING_MULTIPLY";break;case Fu:t="ENVMAP_BLENDING_MIX";break;case Ou:t="ENVMAP_BLENDING_ADD";break}return t}function Zg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Qg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=qg(e),l=Kg(e),h=jg(e),u=Jg(e),d=Zg(e),f=zg(e),v=Hg(r),_=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ns).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ns).join(`
`),p.length>0&&(p+=`
`)):(m=[yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),p=[yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Ft.tonemapping_pars_fragment:"",e.toneMapping!==ri?Og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,Fg("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ns).join(`
`)),a=Vo(a),a=gc(a,e),a=vc(a,e),o=Vo(o),o=gc(o,e),o=vc(o,e),a=_c(a),o=_c(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+a,w=S+p+o,L=pc(s,s.VERTEX_SHADER,M),T=pc(s,s.FRAGMENT_SHADER,w);s.attachShader(_,L),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(y){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(L).trim(),z=s.getShaderInfoLog(T).trim();let K=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,T);else{const J=mc(s,L,"vertex"),W=mc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+N+`
`+J+`
`+W)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||z==="")&&(H=!1);H&&(y.diagnostics={runnable:K,programLog:N,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(L),s.deleteShader(T),P=new Or(s,_),V=Gg(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let V;this.getAttributes=function(){return V===void 0&&A(this),V};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(_,Ig)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}let t0=0;class e0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new n0(t),e.set(t,n)),n}}class n0{constructor(t){this.id=t0++,this.code=t,this.usedTimes=0}}function i0(i,t,e,n,s,r,a){const o=new ol,c=new e0,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures;let v=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,y,N,k,z){const K=k.fog,H=z.geometry,J=g.isMeshStandardMaterial?k.environment:null,W=(g.isMeshStandardMaterial?e:t).get(g.envMap||J),ht=W&&W.mapping===Jr?W.image.height:null,ut=_[g.type];g.precision!==null&&(v=s.getMaxPrecision(g.precision),v!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",v,"instead."));const xt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Kt=xt!==void 0?xt.length:0;let ee=0;H.morphAttributes.position!==void 0&&(ee=1),H.morphAttributes.normal!==void 0&&(ee=2),H.morphAttributes.color!==void 0&&(ee=3);let $,Z,vt,dt;if(ut){const $e=bn[ut];$=$e.vertexShader,Z=$e.fragmentShader}else $=g.vertexShader,Z=g.fragmentShader,c.update(g),vt=c.getVertexShaderID(g),dt=c.getFragmentShaderID(g);const Ut=i.getRenderTarget(),At=z.isInstancedMesh===!0,Wt=z.isBatchedMesh===!0,re=!!g.map,$t=!!g.matcap,R=!!W,Ke=!!g.aoMap,Ht=!!g.lightMap,Yt=!!g.bumpMap,Pt=!!g.normalMap,he=!!g.displacementMap,It=!!g.emissiveMap,E=!!g.metalnessMap,x=!!g.roughnessMap,F=g.anisotropy>0,Y=g.clearcoat>0,j=g.dispersion>0,X=g.iridescence>0,St=g.sheen>0,it=g.transmission>0,ft=F&&!!g.anisotropyMap,qt=Y&&!!g.clearcoatMap,Q=Y&&!!g.clearcoatNormalMap,pt=Y&&!!g.clearcoatRoughnessMap,Lt=X&&!!g.iridescenceMap,Dt=X&&!!g.iridescenceThicknessMap,mt=St&&!!g.sheenColorMap,Gt=St&&!!g.sheenRoughnessMap,Nt=!!g.specularMap,ce=!!g.specularColorMap,D=!!g.specularIntensityMap,lt=it&&!!g.transmissionMap,G=it&&!!g.thicknessMap,q=!!g.gradientMap,rt=!!g.alphaMap,ct=g.alphaTest>0,Xt=!!g.alphaHash,Ee=!!g.extensions;let We=ri;g.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(We=i.toneMapping);const jt={shaderID:ut,shaderType:g.type,shaderName:g.name,vertexShader:$,fragmentShader:Z,defines:g.defines,customVertexShaderID:vt,customFragmentShaderID:dt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:v,batching:Wt,batchingColor:Wt&&z._colorsTexture!==null,instancing:At,instancingColor:At&&z.instanceColor!==null,instancingMorph:At&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ui,alphaToCoverage:!!g.alphaToCoverage,map:re,matcap:$t,envMap:R,envMapMode:R&&W.mapping,envMapCubeUVHeight:ht,aoMap:Ke,lightMap:Ht,bumpMap:Yt,normalMap:Pt,displacementMap:f&&he,emissiveMap:It,normalMapObjectSpace:Pt&&g.normalMapType===qu,normalMapTangentSpace:Pt&&g.normalMapType===yh,metalnessMap:E,roughnessMap:x,anisotropy:F,anisotropyMap:ft,clearcoat:Y,clearcoatMap:qt,clearcoatNormalMap:Q,clearcoatRoughnessMap:pt,dispersion:j,iridescence:X,iridescenceMap:Lt,iridescenceThicknessMap:Dt,sheen:St,sheenColorMap:mt,sheenRoughnessMap:Gt,specularMap:Nt,specularColorMap:ce,specularIntensityMap:D,transmission:it,transmissionMap:lt,thicknessMap:G,gradientMap:q,opaque:g.transparent===!1&&g.blending===os&&g.alphaToCoverage===!1,alphaMap:rt,alphaTest:ct,alphaHash:Xt,combine:g.combine,mapUv:re&&m(g.map.channel),aoMapUv:Ke&&m(g.aoMap.channel),lightMapUv:Ht&&m(g.lightMap.channel),bumpMapUv:Yt&&m(g.bumpMap.channel),normalMapUv:Pt&&m(g.normalMap.channel),displacementMapUv:he&&m(g.displacementMap.channel),emissiveMapUv:It&&m(g.emissiveMap.channel),metalnessMapUv:E&&m(g.metalnessMap.channel),roughnessMapUv:x&&m(g.roughnessMap.channel),anisotropyMapUv:ft&&m(g.anisotropyMap.channel),clearcoatMapUv:qt&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:Q&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&m(g.sheenRoughnessMap.channel),specularMapUv:Nt&&m(g.specularMap.channel),specularColorMapUv:ce&&m(g.specularColorMap.channel),specularIntensityMapUv:D&&m(g.specularIntensityMap.channel),transmissionMapUv:lt&&m(g.transmissionMap.channel),thicknessMapUv:G&&m(g.thicknessMap.channel),alphaMapUv:rt&&m(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Pt||F),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(re||rt),fog:!!K,useFog:g.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Kt,morphTextureStride:ee,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:re&&g.map.isVideoTexture===!0&&te.getTransfer(g.map.colorSpace)===fe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===wn,flipSided:g.side===Ye,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ee&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&g.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function S(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const N in g.defines)y.push(N),y.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(M(y,g),w(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function M(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function w(g,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.alphaToCoverage&&o.enable(20),g.push(o.mask)}function L(g){const y=_[g.type];let N;if(y){const k=bn[y];N=Bd.clone(k.uniforms)}else N=g.uniforms;return N}function T(g,y){let N;for(let k=0,z=h.length;k<z;k++){const K=h[k];if(K.cacheKey===y){N=K,++N.usedTimes;break}}return N===void 0&&(N=new Qg(i,y,g,r),h.push(N)),N}function A(g){if(--g.usedTimes===0){const y=h.indexOf(g);h[y]=h[h.length-1],h.pop(),g.destroy()}}function P(g){c.remove(g)}function V(){c.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:L,acquireProgram:T,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:V}}function s0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function r0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,v,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,v,_,m){const p=a(u,d,f,v,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,v,_,m){const p=a(u,d,f,v,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||r0),n.length>1&&n.sort(d||xc),s.length>1&&s.sort(d||xc)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function a0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Sc,i.set(n,[a])):s>=r.length?(a=new Sc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function o0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Bt};break;case"SpotLight":e={position:new C,direction:new C,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function l0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let c0=0;function h0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u0(i){const t=new o0,e=l0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const s=new C,r=new me,a=new me;function o(l){let h=0,u=0,d=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,v=0,_=0,m=0,p=0,S=0,M=0,w=0,L=0,T=0,A=0;l.sort(h0);for(let V=0,g=l.length;V<g;V++){const y=l[V],N=y.color,k=y.intensity,z=y.distance,K=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=N.r*k,u+=N.g*k,d+=N.b*k;else if(y.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(y.sh.coefficients[H],k);A++}else if(y.isDirectionalLight){const H=t.get(y);if(H.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const J=y.shadow,W=e.get(y);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=y.shadow.matrix,S++}n.directional[f]=H,f++}else if(y.isSpotLight){const H=t.get(y);H.position.setFromMatrixPosition(y.matrixWorld),H.color.copy(N).multiplyScalar(k),H.distance=z,H.coneCos=Math.cos(y.angle),H.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),H.decay=y.decay,n.spot[_]=H;const J=y.shadow;if(y.map&&(n.spotLightMap[L]=y.map,L++,J.updateMatrices(y),y.castShadow&&T++),n.spotLightMatrix[_]=J.matrix,y.castShadow){const W=e.get(y);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=K,w++}_++}else if(y.isRectAreaLight){const H=t.get(y);H.color.copy(N).multiplyScalar(k),H.halfWidth.set(y.width*.5,0,0),H.halfHeight.set(0,y.height*.5,0),n.rectArea[m]=H,m++}else if(y.isPointLight){const H=t.get(y);if(H.color.copy(y.color).multiplyScalar(y.intensity),H.distance=y.distance,H.decay=y.decay,y.castShadow){const J=y.shadow,W=e.get(y);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[v]=W,n.pointShadowMap[v]=K,n.pointShadowMatrix[v]=y.shadow.matrix,M++}n.point[v]=H,v++}else if(y.isHemisphereLight){const H=t.get(y);H.skyColor.copy(y.color).multiplyScalar(k),H.groundColor.copy(y.groundColor).multiplyScalar(k),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==v||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==w||P.numSpotMaps!==L||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=w+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=f,P.pointLength=v,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=w,P.numSpotMaps=L,P.numLightProbes=A,n.version=c0++)}function c(l,h){let u=0,d=0,f=0,v=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const M=l[p];if(M.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(M.isSpotLight){const w=n.spot[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const w=n.hemi[_];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Mc(i){const t=new u0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function d0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Mc(i),t.set(s,[o])):r>=a.length?(o=new Mc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class f0 extends Ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class p0 extends Ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const m0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g0=`uniform sampler2D shadow_pass;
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
}`;function v0(i,t,e){let n=new ll;const s=new st,r=new st,a=new be,o=new f0({depthPacking:Yu}),c=new p0,l={},h=e.maxTextureSize,u={[ci]:Ye,[Ye]:ci,[wn]:wn},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:m0,fragmentShader:g0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new qe;v.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Et(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let p=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const V=i.getRenderTarget(),g=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),N=i.state;N.setBlending(si),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==kn&&this.type===kn,z=p===kn&&this.type!==kn;for(let K=0,H=T.length;K<H;K++){const J=T[K],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ht=W.getFrameExtents();if(s.multiply(ht),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,W.mapSize.y=r.y)),W.map===null||k===!0||z===!0){const xt=this.type!==kn?{minFilter:ln,magFilter:ln}:{};W.map!==null&&W.map.dispose(),W.map=new Ni(s.x,s.y,xt),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const ut=W.getViewportCount();for(let xt=0;xt<ut;xt++){const Kt=W.getViewport(xt);a.set(r.x*Kt.x,r.y*Kt.y,r.x*Kt.z,r.y*Kt.w),N.viewport(a),W.updateMatrices(J,xt),n=W.getFrustum(),w(A,P,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===kn&&S(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(V,g,y)};function S(T,A){const P=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ni(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,f,_,null)}function M(T,A,P,V){let g=null;const y=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(y!==void 0)g=y;else if(g=P.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=g.uuid,k=A.uuid;let z=l[N];z===void 0&&(z={},l[N]=z);let K=z[k];K===void 0&&(K=g.clone(),z[k]=K,A.addEventListener("dispose",L)),g=K}if(g.visible=A.visible,g.wireframe=A.wireframe,V===kn?g.side=A.shadowSide!==null?A.shadowSide:A.side:g.side=A.shadowSide!==null?A.shadowSide:u[A.side],g.alphaMap=A.alphaMap,g.alphaTest=A.alphaTest,g.map=A.map,g.clipShadows=A.clipShadows,g.clippingPlanes=A.clippingPlanes,g.clipIntersection=A.clipIntersection,g.displacementMap=A.displacementMap,g.displacementScale=A.displacementScale,g.displacementBias=A.displacementBias,g.wireframeLinewidth=A.wireframeLinewidth,g.linewidth=A.linewidth,P.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const N=i.properties.get(g);N.light=P}return g}function w(T,A,P,V,g){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&g===kn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const k=t.update(T),z=T.material;if(Array.isArray(z)){const K=k.groups;for(let H=0,J=K.length;H<J;H++){const W=K[H],ht=z[W.materialIndex];if(ht&&ht.visible){const ut=M(T,ht,V,g);T.onBeforeShadow(i,T,A,P,k,ut,W),i.renderBufferDirect(P,null,k,ut,T,W),T.onAfterShadow(i,T,A,P,k,ut,W)}}}else if(z.visible){const K=M(T,z,V,g);T.onBeforeShadow(i,T,A,P,k,K,null),i.renderBufferDirect(P,null,k,K,T,null),T.onAfterShadow(i,T,A,P,k,K,null)}}const N=T.children;for(let k=0,z=N.length;k<z;k++)w(N[k],A,P,V,g)}function L(T){T.target.removeEventListener("dispose",L);for(const P in l){const V=l[P],g=T.target.uuid;g in V&&(V[g].dispose(),delete V[g])}}}const _0={[so]:ro,[ao]:co,[oo]:ho,[ds]:lo,[ro]:so,[co]:ao,[ho]:oo,[lo]:ds};function y0(i){function t(){let D=!1;const lt=new be;let G=null;const q=new be(0,0,0,0);return{setMask:function(rt){G!==rt&&!D&&(i.colorMask(rt,rt,rt,rt),G=rt)},setLocked:function(rt){D=rt},setClear:function(rt,ct,Xt,Ee,We){We===!0&&(rt*=Ee,ct*=Ee,Xt*=Ee),lt.set(rt,ct,Xt,Ee),q.equals(lt)===!1&&(i.clearColor(rt,ct,Xt,Ee),q.copy(lt))},reset:function(){D=!1,G=null,q.set(-1,0,0,0)}}}function e(){let D=!1,lt=!1,G=null,q=null,rt=null;return{setReversed:function(ct){lt=ct},setTest:function(ct){ct?vt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(ct){G!==ct&&!D&&(i.depthMask(ct),G=ct)},setFunc:function(ct){if(lt&&(ct=_0[ct]),q!==ct){switch(ct){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=ct}},setLocked:function(ct){D=ct},setClear:function(ct){rt!==ct&&(i.clearDepth(ct),rt=ct)},reset:function(){D=!1,G=null,q=null,rt=null}}}function n(){let D=!1,lt=null,G=null,q=null,rt=null,ct=null,Xt=null,Ee=null,We=null;return{setTest:function(jt){D||(jt?vt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(jt){lt!==jt&&!D&&(i.stencilMask(jt),lt=jt)},setFunc:function(jt,$e,Rn){(G!==jt||q!==$e||rt!==Rn)&&(i.stencilFunc(jt,$e,Rn),G=jt,q=$e,rt=Rn)},setOp:function(jt,$e,Rn){(ct!==jt||Xt!==$e||Ee!==Rn)&&(i.stencilOp(jt,$e,Rn),ct=jt,Xt=$e,Ee=Rn)},setLocked:function(jt){D=jt},setClear:function(jt){We!==jt&&(i.clearStencil(jt),We=jt)},reset:function(){D=!1,lt=null,G=null,q=null,rt=null,ct=null,Xt=null,Ee=null,We=null}}}const s=new t,r=new e,a=new n,o=new WeakMap,c=new WeakMap;let l={},h={},u=new WeakMap,d=[],f=null,v=!1,_=null,m=null,p=null,S=null,M=null,w=null,L=null,T=new Bt(0,0,0),A=0,P=!1,V=null,g=null,y=null,N=null,k=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,H=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=H>=1):J.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=H>=2);let W=null,ht={};const ut=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Kt=new be().fromArray(ut),ee=new be().fromArray(xt);function $(D,lt,G,q){const rt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(D,ct),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<G;Xt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(lt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return ct}const Z={};Z[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),r.setFunc(ds),Ht(!1),Yt(Pl),vt(i.CULL_FACE),R(si);function vt(D){l[D]!==!0&&(i.enable(D),l[D]=!0)}function dt(D){l[D]!==!1&&(i.disable(D),l[D]=!1)}function Ut(D,lt){return h[D]!==lt?(i.bindFramebuffer(D,lt),h[D]=lt,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=lt),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function At(D,lt){let G=d,q=!1;if(D){G=u.get(lt),G===void 0&&(G=[],u.set(lt,G));const rt=D.textures;if(G.length!==rt.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Xt=rt.length;ct<Xt;ct++)G[ct]=i.COLOR_ATTACHMENT0+ct;G.length=rt.length,q=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,q=!0);q&&i.drawBuffers(G)}function Wt(D){return f!==D?(i.useProgram(D),f=D,!0):!1}const re={[wi]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};re[Mu]=i.MIN,re[bu]=i.MAX;const $t={[wu]:i.ZERO,[Eu]:i.ONE,[Tu]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Cu]:i.DST_ALPHA,[Au]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Iu]:i.CONSTANT_COLOR,[Uu]:i.ONE_MINUS_CONSTANT_COLOR,[Nu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function R(D,lt,G,q,rt,ct,Xt,Ee,We,jt){if(D===si){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(vt(i.BLEND),v=!0),D!==yu){if(D!==_||jt!==P){if((m!==wi||M!==wi)&&(i.blendEquation(i.FUNC_ADD),m=wi,M=wi),jt)switch(D){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}p=null,S=null,w=null,L=null,T.set(0,0,0),A=0,_=D,P=jt}return}rt=rt||lt,ct=ct||G,Xt=Xt||q,(lt!==m||rt!==M)&&(i.blendEquationSeparate(re[lt],re[rt]),m=lt,M=rt),(G!==p||q!==S||ct!==w||Xt!==L)&&(i.blendFuncSeparate($t[G],$t[q],$t[ct],$t[Xt]),p=G,S=q,w=ct,L=Xt),(Ee.equals(T)===!1||We!==A)&&(i.blendColor(Ee.r,Ee.g,Ee.b,We),T.copy(Ee),A=We),_=D,P=!1}function Ke(D,lt){D.side===wn?dt(i.CULL_FACE):vt(i.CULL_FACE);let G=D.side===Ye;lt&&(G=!G),Ht(G),D.blending===os&&D.transparent===!1?R(si):R(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);const q=D.stencilWrite;a.setTest(q),q&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),he(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(D){V!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),V=D)}function Yt(D){D!==vu?(vt(i.CULL_FACE),D!==g&&(D===Pl?i.cullFace(i.BACK):D===_u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),g=D}function Pt(D){D!==y&&(K&&i.lineWidth(D),y=D)}function he(D,lt,G){D?(vt(i.POLYGON_OFFSET_FILL),(N!==lt||k!==G)&&(i.polygonOffset(lt,G),N=lt,k=G)):dt(i.POLYGON_OFFSET_FILL)}function It(D){D?vt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function E(D){D===void 0&&(D=i.TEXTURE0+z-1),W!==D&&(i.activeTexture(D),W=D)}function x(D,lt,G){G===void 0&&(W===null?G=i.TEXTURE0+z-1:G=W);let q=ht[G];q===void 0&&(q={type:void 0,texture:void 0},ht[G]=q),(q.type!==D||q.texture!==lt)&&(W!==G&&(i.activeTexture(G),W=G),i.bindTexture(D,lt||Z[D]),q.type=D,q.texture=lt)}function F(){const D=ht[W];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(D){Kt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Kt.copy(D))}function mt(D){ee.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ee.copy(D))}function Gt(D,lt){let G=c.get(lt);G===void 0&&(G=new WeakMap,c.set(lt,G));let q=G.get(D);q===void 0&&(q=i.getUniformBlockIndex(lt,D.name),G.set(D,q))}function Nt(D,lt){const q=c.get(lt).get(D);o.get(lt)!==q&&(i.uniformBlockBinding(lt,q,D.__bindingPointIndex),o.set(lt,q))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},W=null,ht={},h={},u=new WeakMap,d=[],f=null,v=!1,_=null,m=null,p=null,S=null,M=null,w=null,L=null,T=new Bt(0,0,0),A=0,P=!1,V=null,g=null,y=null,N=null,k=null,Kt.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:vt,disable:dt,bindFramebuffer:Ut,drawBuffers:At,useProgram:Wt,setBlending:R,setMaterial:Ke,setFlipSided:Ht,setCullFace:Yt,setLineWidth:Pt,setPolygonOffset:he,setScissorTest:It,activeTexture:E,bindTexture:x,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:pt,texImage3D:Lt,updateUBOMapping:Gt,uniformBlockBinding:Nt,texStorage2D:qt,texStorage3D:Q,texSubImage2D:X,texSubImage3D:St,compressedTexSubImage2D:it,compressedTexSubImage3D:ft,scissor:Dt,viewport:mt,reset:ce}}function bc(i,t,e,n){const s=x0(n);switch(e){case dh:return i*t;case ph:return i*t;case mh:return i*t*2;case gh:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case vh:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case fh:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case Dr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case yo:return Math.max(i,16)*Math.max(t,8)/4;case go:case _o:return Math.max(i,8)*Math.max(t,8)/2;case xo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kr:case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _h:case Bo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x0(i){switch(i){case Wn:case ch:return{byteLength:1,components:1};case Vs:case hh:case js:return{byteLength:2,components:1};case Qo:case tl:return{byteLength:2,components:4};case Ui:case Zo:case On:return{byteLength:4,components:1};case uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function S0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,x){return f?new OffscreenCanvas(E,x):Xr("canvas")}function _(E,x,F){let Y=1;const j=It(E);if((j.width>F||j.height>F)&&(Y=F/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const X=Math.floor(Y*j.width),St=Math.floor(Y*j.height);u===void 0&&(u=v(X,St));const it=x?v(X,St):u;return it.width=X,it.height=St,it.getContext("2d").drawImage(E,0,0,X,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+St+")."),it}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function m(E){return E.generateMipmaps&&E.minFilter!==ln&&E.minFilter!==mn}function p(E){i.generateMipmap(E)}function S(E,x,F,Y,j=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=x;if(x===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),x===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),x===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),x===i.RGBA){const St=j?Gr:te.getTransfer(Y);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=St===fe?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(E,x){let F;return E?x===null||x===Ui||x===ms?F=i.DEPTH24_STENCIL8:x===On?F=i.DEPTH32F_STENCIL8:x===Vs&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ui||x===ms?F=i.DEPTH_COMPONENT24:x===On?F=i.DEPTH_COMPONENT32F:x===Vs&&(F=i.DEPTH_COMPONENT16),F}function w(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ln&&E.minFilter!==mn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function L(E){const x=E.target;x.removeEventListener("dispose",L),A(x),x.isVideoTexture&&h.delete(x)}function T(E){const x=E.target;x.removeEventListener("dispose",T),V(x)}function A(E){const x=n.get(E);if(x.__webglInit===void 0)return;const F=E.source,Y=d.get(F);if(Y){const j=Y[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&P(E),Object.keys(Y).length===0&&d.delete(F)}n.remove(E)}function P(E){const x=n.get(E);i.deleteTexture(x.__webglTexture);const F=E.source,Y=d.get(F);delete Y[x.__cacheKey],a.memory.textures--}function V(E){const x=n.get(E);if(E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let j=0;j<x.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(x.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=E.textures;for(let Y=0,j=F.length;Y<j;Y++){const X=n.get(F[Y]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(F[Y])}n.remove(E)}let g=0;function y(){g=0}function N(){const E=g;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),g+=1,E}function k(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function z(E,x){const F=n.get(E);if(E.isVideoTexture&&Pt(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){const Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(F,E,x);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function K(E,x){const F=n.get(E);if(E.version>0&&F.__version!==E.version){ee(F,E,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function H(E,x){const F=n.get(E);if(E.version>0&&F.__version!==E.version){ee(F,E,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function J(E,x){const F=n.get(E);if(E.version>0&&F.__version!==E.version){$(F,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}const W={[po]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},ht={[ln]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},ut={[Ku]:i.NEVER,[ed]:i.ALWAYS,[ju]:i.LESS,[xh]:i.LEQUAL,[Ju]:i.EQUAL,[td]:i.GEQUAL,[Zu]:i.GREATER,[Qu]:i.NOTEQUAL};function xt(E,x){if(x.type===On&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===mn||x.magFilter===fa||x.magFilter===nr||x.magFilter===Ci||x.minFilter===mn||x.minFilter===fa||x.minFilter===nr||x.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,W[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,W[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,W[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ht[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ht[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ut[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ln||x.minFilter!==nr&&x.minFilter!==Ci||x.type===On&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Kt(E,x){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",L));const Y=x.source;let j=d.get(Y);j===void 0&&(j={},d.set(Y,j));const X=k(x);if(X!==E.__cacheKey){j[X]===void 0&&(j[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[X].usedTimes++;const St=j[E.__cacheKey];St!==void 0&&(j[E.__cacheKey].usedTimes--,St.usedTimes===0&&P(x)),E.__cacheKey=X,E.__webglTexture=j[X].texture}return F}function ee(E,x,F){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);const j=Kt(E,x),X=x.source;e.bindTexture(Y,E.__webglTexture,i.TEXTURE0+F);const St=n.get(X);if(X.version!==St.__version||j===!0){e.activeTexture(i.TEXTURE0+F);const it=te.getPrimaries(te.workingColorSpace),ft=x.colorSpace===ni?null:te.getPrimaries(x.colorSpace),qt=x.colorSpace===ni||it===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Q=_(x.image,!1,s.maxTextureSize);Q=he(x,Q);const pt=r.convert(x.format,x.colorSpace),Lt=r.convert(x.type);let Dt=S(x.internalFormat,pt,Lt,x.colorSpace,x.isVideoTexture);xt(Y,x);let mt;const Gt=x.mipmaps,Nt=x.isVideoTexture!==!0,ce=St.__version===void 0||j===!0,D=X.dataReady,lt=w(x,Q);if(x.isDepthTexture)Dt=M(x.format===gs,x.type),ce&&(Nt?e.texStorage2D(i.TEXTURE_2D,1,Dt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Dt,Q.width,Q.height,0,pt,Lt,null));else if(x.isDataTexture)if(Gt.length>0){Nt&&ce&&e.texStorage2D(i.TEXTURE_2D,lt,Dt,Gt[0].width,Gt[0].height);for(let G=0,q=Gt.length;G<q;G++)mt=Gt[G],Nt?D&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,pt,Lt,mt.data):e.texImage2D(i.TEXTURE_2D,G,Dt,mt.width,mt.height,0,pt,Lt,mt.data);x.generateMipmaps=!1}else Nt?(ce&&e.texStorage2D(i.TEXTURE_2D,lt,Dt,Q.width,Q.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,pt,Lt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,Q.width,Q.height,0,pt,Lt,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Nt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Dt,Gt[0].width,Gt[0].height,Q.depth);for(let G=0,q=Gt.length;G<q;G++)if(mt=Gt[G],x.format!==_n)if(pt!==null)if(Nt){if(D)if(x.layerUpdates.size>0){const rt=bc(mt.width,mt.height,x.format,x.type);for(const ct of x.layerUpdates){const Xt=mt.data.subarray(ct*rt/mt.data.BYTES_PER_ELEMENT,(ct+1)*rt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ct,mt.width,mt.height,1,pt,Xt,0,0)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,mt.width,mt.height,Q.depth,pt,mt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Dt,mt.width,mt.height,Q.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,mt.width,mt.height,Q.depth,pt,Lt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,Dt,mt.width,mt.height,Q.depth,0,pt,Lt,mt.data)}else{Nt&&ce&&e.texStorage2D(i.TEXTURE_2D,lt,Dt,Gt[0].width,Gt[0].height);for(let G=0,q=Gt.length;G<q;G++)mt=Gt[G],x.format!==_n?pt!==null?Nt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,G,Dt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?D&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,pt,Lt,mt.data):e.texImage2D(i.TEXTURE_2D,G,Dt,mt.width,mt.height,0,pt,Lt,mt.data)}else if(x.isDataArrayTexture)if(Nt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Dt,Q.width,Q.height,Q.depth),D)if(x.layerUpdates.size>0){const G=bc(Q.width,Q.height,x.format,x.type);for(const q of x.layerUpdates){const rt=Q.data.subarray(q*G/Q.data.BYTES_PER_ELEMENT,(q+1)*G/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,Q.width,Q.height,1,pt,Lt,rt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,Lt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,Q.width,Q.height,Q.depth,0,pt,Lt,Q.data);else if(x.isData3DTexture)Nt?(ce&&e.texStorage3D(i.TEXTURE_3D,lt,Dt,Q.width,Q.height,Q.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,Lt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,Q.width,Q.height,Q.depth,0,pt,Lt,Q.data);else if(x.isFramebufferTexture){if(ce)if(Nt)e.texStorage2D(i.TEXTURE_2D,lt,Dt,Q.width,Q.height);else{let G=Q.width,q=Q.height;for(let rt=0;rt<lt;rt++)e.texImage2D(i.TEXTURE_2D,rt,Dt,G,q,0,pt,Lt,null),G>>=1,q>>=1}}else if(Gt.length>0){if(Nt&&ce){const G=It(Gt[0]);e.texStorage2D(i.TEXTURE_2D,lt,Dt,G.width,G.height)}for(let G=0,q=Gt.length;G<q;G++)mt=Gt[G],Nt?D&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,pt,Lt,mt):e.texImage2D(i.TEXTURE_2D,G,Dt,pt,Lt,mt);x.generateMipmaps=!1}else if(Nt){if(ce){const G=It(Q);e.texStorage2D(i.TEXTURE_2D,lt,Dt,G.width,G.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Lt,Q)}else e.texImage2D(i.TEXTURE_2D,0,Dt,pt,Lt,Q);m(x)&&p(Y),St.__version=X.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function $(E,x,F){if(x.image.length!==6)return;const Y=Kt(E,x),j=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);const X=n.get(j);if(j.version!==X.__version||Y===!0){e.activeTexture(i.TEXTURE0+F);const St=te.getPrimaries(te.workingColorSpace),it=x.colorSpace===ni?null:te.getPrimaries(x.colorSpace),ft=x.colorSpace===ni||St===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const qt=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,pt=[];for(let q=0;q<6;q++)!qt&&!Q?pt[q]=_(x.image[q],!0,s.maxCubemapSize):pt[q]=Q?x.image[q].image:x.image[q],pt[q]=he(x,pt[q]);const Lt=pt[0],Dt=r.convert(x.format,x.colorSpace),mt=r.convert(x.type),Gt=S(x.internalFormat,Dt,mt,x.colorSpace),Nt=x.isVideoTexture!==!0,ce=X.__version===void 0||Y===!0,D=j.dataReady;let lt=w(x,Lt);xt(i.TEXTURE_CUBE_MAP,x);let G;if(qt){Nt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Gt,Lt.width,Lt.height);for(let q=0;q<6;q++){G=pt[q].mipmaps;for(let rt=0;rt<G.length;rt++){const ct=G[rt];x.format!==_n?Dt!==null?Nt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt,0,0,ct.width,ct.height,Dt,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt,Gt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt,0,0,ct.width,ct.height,Dt,mt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt,Gt,ct.width,ct.height,0,Dt,mt,ct.data)}}}else{if(G=x.mipmaps,Nt&&ce){G.length>0&&lt++;const q=It(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Gt,q.width,q.height)}for(let q=0;q<6;q++)if(Q){Nt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,pt[q].width,pt[q].height,Dt,mt,pt[q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Gt,pt[q].width,pt[q].height,0,Dt,mt,pt[q].data);for(let rt=0;rt<G.length;rt++){const Xt=G[rt].image[q].image;Nt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt+1,0,0,Xt.width,Xt.height,Dt,mt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt+1,Gt,Xt.width,Xt.height,0,Dt,mt,Xt.data)}}else{Nt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Dt,mt,pt[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Gt,Dt,mt,pt[q]);for(let rt=0;rt<G.length;rt++){const ct=G[rt];Nt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt+1,0,0,Dt,mt,ct.image[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,rt+1,Gt,Dt,mt,ct.image[q])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),X.__version=j.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Z(E,x,F,Y,j,X){const St=r.convert(F.format,F.colorSpace),it=r.convert(F.type),ft=S(F.internalFormat,St,it,F.colorSpace);if(!n.get(x).__hasExternalTextures){const Q=Math.max(1,x.width>>X),pt=Math.max(1,x.height>>X);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,X,ft,Q,pt,x.depth,0,St,it,null):e.texImage2D(j,X,ft,Q,pt,0,St,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,n.get(F).__webglTexture,0,Ht(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,n.get(F).__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(E,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){const Y=x.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,X=M(x.stencilBuffer,j),St=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=Ht(x);Yt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,X,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,E)}else{const Y=x.textures;for(let j=0;j<Y.length;j++){const X=Y[j],St=r.convert(X.format,X.colorSpace),it=r.convert(X.type),ft=S(X.internalFormat,St,it,X.colorSpace),qt=Ht(x);F&&Yt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,ft,x.width,x.height):Yt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,ft,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ft,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);const Y=n.get(x.depthTexture).__webglTexture,j=Ht(x);if(x.depthTexture.format===ls)Yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(x.depthTexture.format===gs)Yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Ut(E){const x=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const Y=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=Y}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");dt(x.__webglFramebuffer,E)}else if(F){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),vt(x.__webglDepthbuffer[Y],E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),vt(x.__webglDepthbuffer,E,!1);else{const Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(E,x,F){const Y=n.get(E);x!==void 0&&Z(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ut(E)}function Wt(E){const x=E.texture,F=n.get(E),Y=n.get(x);E.addEventListener("dispose",T);const j=E.textures,X=E.isWebGLCubeRenderTarget===!0,St=j.length>1;if(St||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let it=0;it<6;it++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[it]=[];for(let ft=0;ft<x.mipmaps.length;ft++)F.__webglFramebuffer[it][ft]=i.createFramebuffer()}else F.__webglFramebuffer[it]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let it=0;it<x.mipmaps.length;it++)F.__webglFramebuffer[it]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(St)for(let it=0,ft=j.length;it<ft;it++){const qt=n.get(j[it]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Yt(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let it=0;it<j.length;it++){const ft=j[it];F.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[it]);const qt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),pt=S(ft.internalFormat,qt,Q,ft.colorSpace,E.isXRRenderTarget===!0),Lt=Ht(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,pt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,F.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),xt(i.TEXTURE_CUBE_MAP,x);for(let it=0;it<6;it++)if(x.mipmaps&&x.mipmaps.length>0)for(let ft=0;ft<x.mipmaps.length;ft++)Z(F.__webglFramebuffer[it][ft],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ft);else Z(F.__webglFramebuffer[it],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let it=0,ft=j.length;it<ft;it++){const qt=j[it],Q=n.get(qt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),xt(i.TEXTURE_2D,qt),Z(F.__webglFramebuffer,E,qt,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,0),m(qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(it=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,Y.__webglTexture),xt(it,x),x.mipmaps&&x.mipmaps.length>0)for(let ft=0;ft<x.mipmaps.length;ft++)Z(F.__webglFramebuffer[ft],E,x,i.COLOR_ATTACHMENT0,it,ft);else Z(F.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,it,0);m(x)&&p(it),e.unbindTexture()}E.depthBuffer&&Ut(E)}function re(E){const x=E.textures;for(let F=0,Y=x.length;F<Y;F++){const j=x[F];if(m(j)){const X=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,St=n.get(j).__webglTexture;e.bindTexture(X,St),p(X),e.unbindTexture()}}}const $t=[],R=[];function Ke(E){if(E.samples>0){if(Yt(E)===!1){const x=E.textures,F=E.width,Y=E.height;let j=i.COLOR_BUFFER_BIT;const X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(E),it=x.length>1;if(it)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[ft]);const qt=n.get(x[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,j,i.NEAREST),c===!0&&($t.length=0,R.length=0,$t.push(i.COLOR_ATTACHMENT0+ft),E.depthBuffer&&E.resolveDepthBuffer===!1&&($t.push(X),R.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,St.__webglColorRenderbuffer[ft]);const qt=n.get(x[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ht(E){return Math.min(s.maxSamples,E.samples)}function Yt(E){const x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Pt(E){const x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function he(E,x){const F=E.colorSpace,Y=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==ui&&F!==ni&&(te.getTransfer(F)===fe?(Y!==_n||j!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function It(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=y,this.setTexture2D=z,this.setTexture2DArray=K,this.setTexture3D=H,this.setTextureCube=J,this.rebindTextures=At,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Yt}function M0(i,t){function e(n,s=ni){let r;const a=te.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.BYTE;if(n===hh)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===js)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===fh)return i.RGB;if(n===_n)return i.RGBA;if(n===ph)return i.LUMINANCE;if(n===mh)return i.LUMINANCE_ALPHA;if(n===ls)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===gh)return i.RED;if(n===el)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===Dr||n===Ir||n===Ur||n===Nr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===vo||n===_o||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===So||n===Mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xo||n===So)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bo||n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Lo||n===Do||n===Io||n===Uo||n===No||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Io)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===No)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kr||n===Fo||n===Oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kr)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===Bo||n===zo||n===Ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class b0 extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ge extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const w0={type:"move"};class Ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;l.inputState.pinching&&d>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const E0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T0=`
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

}`;class A0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ve,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new hi({vertexShader:E0,fragmentShader:T0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class C0 extends xs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,v=null;const _=new A0,m=e.getContextAttributes();let p=null,S=null;const M=[],w=[],L=new st;let T=null;const A=new an;A.layers.enable(1),A.viewport=new be;const P=new an;P.layers.enable(2),P.viewport=new be;const V=[A,P],g=new b0;g.layers.enable(1),g.layers.enable(2);let y=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=M[$];return Z===void 0&&(Z=new Ha,M[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=M[$];return Z===void 0&&(Z=new Ha,M[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=M[$];return Z===void 0&&(Z=new Ha,M[$]=Z),Z.getHandSpace()};function k($){const Z=w.indexOf($.inputSource);if(Z===-1)return;const vt=M[Z];vt!==void 0&&(vt.update($.inputSource,$.frame,l||a),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let $=0;$<M.length;$++){const Z=w[$];Z!==null&&(w[$]=null,M[$].disconnect(Z))}y=null,N=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ni(f.framebufferWidth,f.framebufferHeight,{format:_n,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,vt=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=m.stencil?gs:ls,vt=m.stencil?ms:Ui);const Ut={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Ni(d.textureWidth,d.textureHeight,{format:_n,type:Wn,depthTexture:new Ih(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K($){for(let Z=0;Z<$.removed.length;Z++){const vt=$.removed[Z],dt=w.indexOf(vt);dt>=0&&(w[dt]=null,M[dt].disconnect(vt))}for(let Z=0;Z<$.added.length;Z++){const vt=$.added[Z];let dt=w.indexOf(vt);if(dt===-1){for(let At=0;At<M.length;At++)if(At>=w.length){w.push(vt),dt=At;break}else if(w[At]===null){w[At]=vt,dt=At;break}if(dt===-1)break}const Ut=M[dt];Ut&&Ut.connect(vt)}}const H=new C,J=new C;function W($,Z,vt){H.setFromMatrixPosition(Z.matrixWorld),J.setFromMatrixPosition(vt.matrixWorld);const dt=H.distanceTo(J),Ut=Z.projectionMatrix.elements,At=vt.projectionMatrix.elements,Wt=Ut[14]/(Ut[10]-1),re=Ut[14]/(Ut[10]+1),$t=(Ut[9]+1)/Ut[5],R=(Ut[9]-1)/Ut[5],Ke=(Ut[8]-1)/Ut[0],Ht=(At[8]+1)/At[0],Yt=Wt*Ke,Pt=Wt*Ht,he=dt/(-Ke+Ht),It=he*-Ke;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(It),$.translateZ(he),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ut[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const E=Wt+he,x=re+he,F=Yt-It,Y=Pt+(dt-It),j=$t*re/x*E,X=R*re/x*E;$.projectionMatrix.makePerspective(F,Y,j,X,E,x),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ht($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Z=$.near,vt=$.far;_.texture!==null&&(_.depthNear>0&&(Z=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),g.near=P.near=A.near=Z,g.far=P.far=A.far=vt,(y!==g.near||N!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),y=g.near,N=g.far);const dt=$.parent,Ut=g.cameras;ht(g,dt);for(let At=0;At<Ut.length;At++)ht(Ut[At],dt);Ut.length===2?W(g,A,P):g.projectionMatrix.copy(A.projectionMatrix),ut($,g,dt)};function ut($,Z,vt){vt===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ws*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(g)};let xt=null;function Kt($,Z){if(h=Z.getViewerPose(l||a),v=Z,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let dt=!1;vt.length!==g.cameras.length&&(g.cameras.length=0,dt=!0);for(let At=0;At<vt.length;At++){const Wt=vt[At];let re=null;if(f!==null)re=f.getViewport(Wt);else{const R=u.getViewSubImage(d,Wt);re=R.viewport,At===0&&(t.setRenderTargetTextures(S,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(S))}let $t=V[At];$t===void 0&&($t=new an,$t.layers.enable(At),$t.viewport=new be,V[At]=$t),$t.matrix.fromArray(Wt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Wt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(re.x,re.y,re.width,re.height),At===0&&(g.matrix.copy($t.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),dt===!0&&g.cameras.push($t)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const At=u.getDepthInformation(vt[0]);At&&At.isValid&&At.texture&&_.init(t,At,s.renderState)}}for(let vt=0;vt<M.length;vt++){const dt=w[vt],Ut=M[vt];dt!==null&&Ut!==void 0&&Ut.update(dt,Z,l||a)}xt&&xt($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),v=null}const ee=new Lh;ee.setAnimationLoop(Kt),this.setAnimationLoop=function($){xt=$},this.dispose=function(){}}}const _i=new An,R0=new me;function P0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ch(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,M,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,w=S.envMapRotation;M&&(m.envMap.value=M,_i.copy(w),_i.x*=-1,_i.y*=-1,_i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),m.envMapRotation.value.setFromMatrix4(R0.makeRotationFromEuler(_i)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){const w=M.program;n.uniformBlockBinding(S,w)}function l(S,M){let w=s[S.id];w===void 0&&(v(S),w=h(S),s[S.id]=w,S.addEventListener("dispose",m));const L=M.program;n.updateUBOMapping(S,L);const T=t.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function h(S){const M=u();S.__bindingPointIndex=M;const w=i.createBuffer(),L=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,w),w}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const M=s[S.id],w=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,A=w.length;T<A;T++){const P=Array.isArray(w[T])?w[T]:[w[T]];for(let V=0,g=P.length;V<g;V++){const y=P[V];if(f(y,T,V,L)===!0){const N=y.__offset,k=Array.isArray(y.value)?y.value:[y.value];let z=0;for(let K=0;K<k.length;K++){const H=k[K],J=_(H);typeof H=="number"||typeof H=="boolean"?(y.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,N+z,y.__data)):H.isMatrix3?(y.__data[0]=H.elements[0],y.__data[1]=H.elements[1],y.__data[2]=H.elements[2],y.__data[3]=0,y.__data[4]=H.elements[3],y.__data[5]=H.elements[4],y.__data[6]=H.elements[5],y.__data[7]=0,y.__data[8]=H.elements[6],y.__data[9]=H.elements[7],y.__data[10]=H.elements[8],y.__data[11]=0):(H.toArray(y.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,w,L){const T=S.value,A=M+"_"+w;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{const P=L[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return L[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function v(S){const M=S.uniforms;let w=0;const L=16;for(let A=0,P=M.length;A<P;A++){const V=Array.isArray(M[A])?M[A]:[M[A]];for(let g=0,y=V.length;g<y;g++){const N=V[g],k=Array.isArray(N.value)?N.value:[N.value];for(let z=0,K=k.length;z<K;z++){const H=k[z],J=_(H),W=w%L,ht=W%J.boundary,ut=W+ht;w+=ht,ut!==0&&L-ut<J.storage&&(w+=L-ut),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=J.storage}}}const T=w%L;return T>0&&(w+=L-T),S.__size=w,S.__cache={},this}function _(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const w=a.indexOf(M.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class D0{constructor(t={}){const{canvas:e=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const f=new Uint32Array(4),v=new Int32Array(4);let _=null,m=null;const p=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=He,this.toneMapping=ri,this.toneMappingExposure=1;const M=this;let w=!1,L=0,T=0,A=null,P=-1,V=null;const g=new be,y=new be;let N=null;const k=new Bt(0);let z=0,K=e.width,H=e.height,J=1,W=null,ht=null;const ut=new be(0,0,K,H),xt=new be(0,0,K,H);let Kt=!1;const ee=new ll;let $=!1,Z=!1;const vt=new me,dt=new me,Ut=new C,At=new be,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function $t(){return A===null?J:1}let R=n;function Ke(b,I){return e.getContext(b,I)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jo}`),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",rt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),R===null){const I="webgl2";if(R=Ke(I,b),R===null)throw Ke(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ht,Yt,Pt,he,It,E,x,F,Y,j,X,St,it,ft,qt,Q,pt,Lt,Dt,mt,Gt,Nt,ce,D;function lt(){Ht=new Fm(R),Ht.init(),Nt=new M0(R,Ht),Yt=new Lm(R,Ht,t,Nt),Pt=new y0(R),Yt.reverseDepthBuffer&&Pt.buffers.depth.setReversed(!0),he=new zm(R),It=new s0,E=new S0(R,Ht,Pt,It,Yt,Nt,he),x=new Im(M),F=new km(M),Y=new Xd(R),ce=new Rm(R,Y),j=new Om(R,Y,he,ce),X=new Gm(R,j,Y,he),Dt=new Hm(R,Yt,E),Q=new Dm(It),St=new i0(M,x,F,Ht,Yt,ce,Q),it=new P0(M,It),ft=new a0,qt=new d0(Ht),Lt=new Cm(M,x,F,Pt,X,d,c),pt=new v0(M,X,Yt),D=new L0(R,he,Yt,Pt),mt=new Pm(R,Ht,he),Gt=new Bm(R,Ht,he),he.programs=St.programs,M.capabilities=Yt,M.extensions=Ht,M.properties=It,M.renderLists=ft,M.shadowMap=pt,M.state=Pt,M.info=he}lt();const G=new C0(M,R);this.xr=G,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const b=Ht.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ht.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(b){b!==void 0&&(J=b,this.setSize(K,H,!1))},this.getSize=function(b){return b.set(K,H)},this.setSize=function(b,I,O=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,H=I,e.width=Math.floor(b*J),e.height=Math.floor(I*J),O===!0&&(e.style.width=b+"px",e.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(K*J,H*J).floor()},this.setDrawingBufferSize=function(b,I,O){K=b,H=I,J=O,e.width=Math.floor(b*O),e.height=Math.floor(I*O),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(g)},this.getViewport=function(b){return b.copy(ut)},this.setViewport=function(b,I,O,B){b.isVector4?ut.set(b.x,b.y,b.z,b.w):ut.set(b,I,O,B),Pt.viewport(g.copy(ut).multiplyScalar(J).round())},this.getScissor=function(b){return b.copy(xt)},this.setScissor=function(b,I,O,B){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,I,O,B),Pt.scissor(y.copy(xt).multiplyScalar(J).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(b){Pt.setScissorTest(Kt=b)},this.setOpaqueSort=function(b){W=b},this.setTransparentSort=function(b){ht=b},this.getClearColor=function(b){return b.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(b=!0,I=!0,O=!0){let B=0;if(b){let U=!1;if(A!==null){const tt=A.texture.format;U=tt===il||tt===nl||tt===el}if(U){const tt=A.texture.type,at=tt===Wn||tt===Ui||tt===Vs||tt===ms||tt===Qo||tt===tl,gt=Lt.getClearColor(),_t=Lt.getClearAlpha(),Tt=gt.r,Ct=gt.g,Mt=gt.b;at?(f[0]=Tt,f[1]=Ct,f[2]=Mt,f[3]=_t,R.clearBufferuiv(R.COLOR,0,f)):(v[0]=Tt,v[1]=Ct,v[2]=Mt,v[3]=_t,R.clearBufferiv(R.COLOR,0,v))}else B|=R.COLOR_BUFFER_BIT}I&&(B|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),O&&(B|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",rt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),qt.dispose(),It.dispose(),x.dispose(),F.dispose(),X.dispose(),ce.dispose(),D.dispose(),St.dispose(),G.dispose(),G.removeEventListener("sessionstart",Ml),G.removeEventListener("sessionend",bl),di.stop()};function q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const b=he.autoReset,I=pt.enabled,O=pt.autoUpdate,B=pt.needsUpdate,U=pt.type;lt(),he.autoReset=b,pt.enabled=I,pt.autoUpdate=O,pt.needsUpdate=B,pt.type=U}function ct(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Xt(b){const I=b.target;I.removeEventListener("dispose",Xt),Ee(I)}function Ee(b){We(b),It.remove(b)}function We(b){const I=It.get(b).programs;I!==void 0&&(I.forEach(function(O){St.releaseProgram(O)}),b.isShaderMaterial&&St.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,O,B,U,tt){I===null&&(I=Wt);const at=U.isMesh&&U.matrixWorld.determinant()<0,gt=fu(b,I,O,B,U);Pt.setMaterial(B,at);let _t=O.index,Tt=1;if(B.wireframe===!0){if(_t=j.getWireframeAttribute(O),_t===void 0)return;Tt=2}const Ct=O.drawRange,Mt=O.attributes.position;let ne=Ct.start*Tt,ue=(Ct.start+Ct.count)*Tt;tt!==null&&(ne=Math.max(ne,tt.start*Tt),ue=Math.min(ue,(tt.start+tt.count)*Tt)),_t!==null?(ne=Math.max(ne,0),ue=Math.min(ue,_t.count)):Mt!=null&&(ne=Math.max(ne,0),ue=Math.min(ue,Mt.count));const Se=ue-ne;if(Se<0||Se===1/0)return;ce.setup(U,B,gt,O,_t);let je,Zt=mt;if(_t!==null&&(je=Y.get(_t),Zt=Gt,Zt.setIndex(je)),U.isMesh)B.wireframe===!0?(Pt.setLineWidth(B.wireframeLinewidth*$t()),Zt.setMode(R.LINES)):Zt.setMode(R.TRIANGLES);else if(U.isLine){let bt=B.linewidth;bt===void 0&&(bt=1),Pt.setLineWidth(bt*$t()),U.isLineSegments?Zt.setMode(R.LINES):U.isLineLoop?Zt.setMode(R.LINE_LOOP):Zt.setMode(R.LINE_STRIP)}else U.isPoints?Zt.setMode(R.POINTS):U.isSprite&&Zt.setMode(R.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Zt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Zt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const bt=U._multiDrawStarts,Ue=U._multiDrawCounts,Qt=U._multiDrawCount,hn=_t?Y.get(_t).bytesPerElement:1,Oi=It.get(B).currentProgram.getUniforms();for(let Je=0;Je<Qt;Je++)Oi.setValue(R,"_gl_DrawID",Je),Zt.render(bt[Je]/hn,Ue[Je])}else if(U.isInstancedMesh)Zt.renderInstances(ne,Se,U.count);else if(O.isInstancedBufferGeometry){const bt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ue=Math.min(O.instanceCount,bt);Zt.renderInstances(ne,Se,Ue)}else Zt.render(ne,Se)};function jt(b,I,O){b.transparent===!0&&b.side===wn&&b.forceSinglePass===!1?(b.side=Ye,b.needsUpdate=!0,er(b,I,O),b.side=ci,b.needsUpdate=!0,er(b,I,O),b.side=wn):er(b,I,O)}this.compile=function(b,I,O=null){O===null&&(O=b),m=qt.get(O),m.init(I),S.push(m),O.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),b!==O&&b.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();const B=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const tt=U.material;if(tt)if(Array.isArray(tt))for(let at=0;at<tt.length;at++){const gt=tt[at];jt(gt,O,U),B.add(gt)}else jt(tt,O,U),B.add(tt)}),S.pop(),m=null,B},this.compileAsync=function(b,I,O=null){const B=this.compile(b,I,O);return new Promise(U=>{function tt(){if(B.forEach(function(at){It.get(at).currentProgram.isReady()&&B.delete(at)}),B.size===0){U(b);return}setTimeout(tt,10)}Ht.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let $e=null;function Rn(b){$e&&$e(b)}function Ml(){di.stop()}function bl(){di.start()}const di=new Lh;di.setAnimationLoop(Rn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(b){$e=b,G.setAnimationLoop(b),b===null?di.stop():di.start()},G.addEventListener("sessionstart",Ml),G.addEventListener("sessionend",bl),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(I),I=G.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,I,A),m=qt.get(b,S.length),m.init(I),S.push(m),dt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),ee.setFromProjectionMatrix(dt),Z=this.localClippingEnabled,$=Q.init(this.clippingPlanes,Z),_=ft.get(b,p.length),_.init(),p.push(_),G.enabled===!0&&G.isPresenting===!0){const tt=M.xr.getDepthSensingMesh();tt!==null&&ca(tt,I,-1/0,M.sortObjects)}ca(b,I,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(W,ht),re=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,re&&Lt.addToRenderList(_,b),this.info.render.frame++,$===!0&&Q.beginShadows();const O=m.state.shadowsArray;pt.render(O,b,I),$===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=_.opaque,U=_.transmissive;if(m.setupLights(),I.isArrayCamera){const tt=I.cameras;if(U.length>0)for(let at=0,gt=tt.length;at<gt;at++){const _t=tt[at];El(B,U,b,_t)}re&&Lt.render(b);for(let at=0,gt=tt.length;at<gt;at++){const _t=tt[at];wl(_,b,_t,_t.viewport)}}else U.length>0&&El(B,U,b,I),re&&Lt.render(b),wl(_,b,I);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(M,b,I),ce.resetDefaultState(),P=-1,V=null,S.pop(),S.length>0?(m=S[S.length-1],$===!0&&Q.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function ca(b,I,O,B){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)O=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ee.intersectsSprite(b)){B&&At.setFromMatrixPosition(b.matrixWorld).applyMatrix4(dt);const at=X.update(b),gt=b.material;gt.visible&&_.push(b,at,gt,O,At.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ee.intersectsObject(b))){const at=X.update(b),gt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),At.copy(b.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),At.copy(at.boundingSphere.center)),At.applyMatrix4(b.matrixWorld).applyMatrix4(dt)),Array.isArray(gt)){const _t=at.groups;for(let Tt=0,Ct=_t.length;Tt<Ct;Tt++){const Mt=_t[Tt],ne=gt[Mt.materialIndex];ne&&ne.visible&&_.push(b,at,ne,O,At.z,Mt)}}else gt.visible&&_.push(b,at,gt,O,At.z,null)}}const tt=b.children;for(let at=0,gt=tt.length;at<gt;at++)ca(tt[at],I,O,B)}function wl(b,I,O,B){const U=b.opaque,tt=b.transmissive,at=b.transparent;m.setupLightsView(O),$===!0&&Q.setGlobalState(M.clippingPlanes,O),B&&Pt.viewport(g.copy(B)),U.length>0&&tr(U,I,O),tt.length>0&&tr(tt,I,O),at.length>0&&tr(at,I,O),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function El(b,I,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[B.id]===void 0&&(m.state.transmissionRenderTarget[B.id]=new Ni(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?js:Wn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const tt=m.state.transmissionRenderTarget[B.id],at=B.viewport||g;tt.setSize(at.z,at.w);const gt=M.getRenderTarget();M.setRenderTarget(tt),M.getClearColor(k),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),re&&Lt.render(O);const _t=M.toneMapping;M.toneMapping=ri;const Tt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),m.setupLightsView(B),$===!0&&Q.setGlobalState(M.clippingPlanes,B),tr(b,O,B),E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Mt=0,ne=I.length;Mt<ne;Mt++){const ue=I[Mt],Se=ue.object,je=ue.geometry,Zt=ue.material,bt=ue.group;if(Zt.side===wn&&Se.layers.test(B.layers)){const Ue=Zt.side;Zt.side=Ye,Zt.needsUpdate=!0,Tl(Se,O,B,je,Zt,bt),Zt.side=Ue,Zt.needsUpdate=!0,Ct=!0}}Ct===!0&&(E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt))}M.setRenderTarget(gt),M.setClearColor(k,z),Tt!==void 0&&(B.viewport=Tt),M.toneMapping=_t}function tr(b,I,O){const B=I.isScene===!0?I.overrideMaterial:null;for(let U=0,tt=b.length;U<tt;U++){const at=b[U],gt=at.object,_t=at.geometry,Tt=B===null?at.material:B,Ct=at.group;gt.layers.test(O.layers)&&Tl(gt,I,O,_t,Tt,Ct)}}function Tl(b,I,O,B,U,tt){b.onBeforeRender(M,I,O,B,U,tt),b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(M,I,O,B,b,tt),U.transparent===!0&&U.side===wn&&U.forceSinglePass===!1?(U.side=Ye,U.needsUpdate=!0,M.renderBufferDirect(O,I,B,U,b,tt),U.side=ci,U.needsUpdate=!0,M.renderBufferDirect(O,I,B,U,b,tt),U.side=wn):M.renderBufferDirect(O,I,B,U,b,tt),b.onAfterRender(M,I,O,B,U,tt)}function er(b,I,O){I.isScene!==!0&&(I=Wt);const B=It.get(b),U=m.state.lights,tt=m.state.shadowsArray,at=U.state.version,gt=St.getParameters(b,U.state,tt,I,O),_t=St.getProgramCacheKey(gt);let Tt=B.programs;B.environment=b.isMeshStandardMaterial?I.environment:null,B.fog=I.fog,B.envMap=(b.isMeshStandardMaterial?F:x).get(b.envMap||B.environment),B.envMapRotation=B.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Tt===void 0&&(b.addEventListener("dispose",Xt),Tt=new Map,B.programs=Tt);let Ct=Tt.get(_t);if(Ct!==void 0){if(B.currentProgram===Ct&&B.lightsStateVersion===at)return Cl(b,gt),Ct}else gt.uniforms=St.getUniforms(b),b.onBeforeCompile(gt,M),Ct=St.acquireProgram(gt,_t),Tt.set(_t,Ct),B.uniforms=gt.uniforms;const Mt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Mt.clippingPlanes=Q.uniform),Cl(b,gt),B.needsLights=mu(b),B.lightsStateVersion=at,B.needsLights&&(Mt.ambientLightColor.value=U.state.ambient,Mt.lightProbe.value=U.state.probe,Mt.directionalLights.value=U.state.directional,Mt.directionalLightShadows.value=U.state.directionalShadow,Mt.spotLights.value=U.state.spot,Mt.spotLightShadows.value=U.state.spotShadow,Mt.rectAreaLights.value=U.state.rectArea,Mt.ltc_1.value=U.state.rectAreaLTC1,Mt.ltc_2.value=U.state.rectAreaLTC2,Mt.pointLights.value=U.state.point,Mt.pointLightShadows.value=U.state.pointShadow,Mt.hemisphereLights.value=U.state.hemi,Mt.directionalShadowMap.value=U.state.directionalShadowMap,Mt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Mt.spotShadowMap.value=U.state.spotShadowMap,Mt.spotLightMatrix.value=U.state.spotLightMatrix,Mt.spotLightMap.value=U.state.spotLightMap,Mt.pointShadowMap.value=U.state.pointShadowMap,Mt.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=Ct,B.uniformsList=null,Ct}function Al(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=Or.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Cl(b,I){const O=It.get(b);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function fu(b,I,O,B,U){I.isScene!==!0&&(I=Wt),E.resetTextureUnits();const tt=I.fog,at=B.isMeshStandardMaterial?I.environment:null,gt=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ui,_t=(B.isMeshStandardMaterial?F:x).get(B.envMap||at),Tt=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ct=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Mt=!!O.morphAttributes.position,ne=!!O.morphAttributes.normal,ue=!!O.morphAttributes.color;let Se=ri;B.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=M.toneMapping);const je=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Zt=je!==void 0?je.length:0,bt=It.get(B),Ue=m.state.lights;if($===!0&&(Z===!0||b!==V)){const sn=b===V&&B.id===P;Q.setState(B,b,sn)}let Qt=!1;B.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Ue.state.version||bt.outputColorSpace!==gt||U.isBatchedMesh&&bt.batching===!1||!U.isBatchedMesh&&bt.batching===!0||U.isBatchedMesh&&bt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&bt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&bt.instancing===!1||!U.isInstancedMesh&&bt.instancing===!0||U.isSkinnedMesh&&bt.skinning===!1||!U.isSkinnedMesh&&bt.skinning===!0||U.isInstancedMesh&&bt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&bt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&bt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&bt.instancingMorph===!1&&U.morphTexture!==null||bt.envMap!==_t||B.fog===!0&&bt.fog!==tt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Q.numPlanes||bt.numIntersection!==Q.numIntersection)||bt.vertexAlphas!==Tt||bt.vertexTangents!==Ct||bt.morphTargets!==Mt||bt.morphNormals!==ne||bt.morphColors!==ue||bt.toneMapping!==Se||bt.morphTargetsCount!==Zt)&&(Qt=!0):(Qt=!0,bt.__version=B.version);let hn=bt.currentProgram;Qt===!0&&(hn=er(B,I,U));let Oi=!1,Je=!1,ha=!1;const we=hn.getUniforms(),qn=bt.uniforms;if(Pt.useProgram(hn.program)&&(Oi=!0,Je=!0,ha=!0),B.id!==P&&(P=B.id,Je=!0),Oi||V!==b){Yt.reverseDepthBuffer?(vt.copy(b.projectionMatrix),xd(vt),Sd(vt),we.setValue(R,"projectionMatrix",vt)):we.setValue(R,"projectionMatrix",b.projectionMatrix),we.setValue(R,"viewMatrix",b.matrixWorldInverse);const sn=we.map.cameraPosition;sn!==void 0&&sn.setValue(R,Ut.setFromMatrixPosition(b.matrixWorld)),Yt.logarithmicDepthBuffer&&we.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&we.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),V!==b&&(V=b,Je=!0,ha=!0)}if(U.isSkinnedMesh){we.setOptional(R,U,"bindMatrix"),we.setOptional(R,U,"bindMatrixInverse");const sn=U.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),we.setValue(R,"boneTexture",sn.boneTexture,E))}U.isBatchedMesh&&(we.setOptional(R,U,"batchingTexture"),we.setValue(R,"batchingTexture",U._matricesTexture,E),we.setOptional(R,U,"batchingIdTexture"),we.setValue(R,"batchingIdTexture",U._indirectTexture,E),we.setOptional(R,U,"batchingColorTexture"),U._colorsTexture!==null&&we.setValue(R,"batchingColorTexture",U._colorsTexture,E));const ua=O.morphAttributes;if((ua.position!==void 0||ua.normal!==void 0||ua.color!==void 0)&&Dt.update(U,O,hn),(Je||bt.receiveShadow!==U.receiveShadow)&&(bt.receiveShadow=U.receiveShadow,we.setValue(R,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(qn.envMap.value=_t,qn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&I.environment!==null&&(qn.envMapIntensity.value=I.environmentIntensity),Je&&(we.setValue(R,"toneMappingExposure",M.toneMappingExposure),bt.needsLights&&pu(qn,ha),tt&&B.fog===!0&&it.refreshFogUniforms(qn,tt),it.refreshMaterialUniforms(qn,B,J,H,m.state.transmissionRenderTarget[b.id]),Or.upload(R,Al(bt),qn,E)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Or.upload(R,Al(bt),qn,E),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&we.setValue(R,"center",U.center),we.setValue(R,"modelViewMatrix",U.modelViewMatrix),we.setValue(R,"normalMatrix",U.normalMatrix),we.setValue(R,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const sn=B.uniformsGroups;for(let da=0,gu=sn.length;da<gu;da++){const Rl=sn[da];D.update(Rl,hn),D.bind(Rl,hn)}}return hn}function pu(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function mu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,I,O){It.get(b.texture).__webglTexture=I,It.get(b.depthTexture).__webglTexture=O;const B=It.get(b);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){const O=It.get(b);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,O=0){A=b,L=I,T=O;let B=!0,U=null,tt=!1,at=!1;if(b){const _t=It.get(b);if(_t.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(R.FRAMEBUFFER,null),B=!1;else if(_t.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(_t.__hasExternalTextures)E.rebindTextures(b,It.get(b.texture).__webglTexture,It.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Mt=b.depthTexture;if(_t.__boundDepthTexture!==Mt){if(Mt!==null&&It.has(Mt)&&(b.width!==Mt.image.width||b.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}const Tt=b.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(at=!0);const Ct=It.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ct[I])?U=Ct[I][O]:U=Ct[I],tt=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?U=It.get(b).__webglMultisampledFramebuffer:Array.isArray(Ct)?U=Ct[O]:U=Ct,g.copy(b.viewport),y.copy(b.scissor),N=b.scissorTest}else g.copy(ut).multiplyScalar(J).floor(),y.copy(xt).multiplyScalar(J).floor(),N=Kt;if(Pt.bindFramebuffer(R.FRAMEBUFFER,U)&&B&&Pt.drawBuffers(b,U),Pt.viewport(g),Pt.scissor(y),Pt.setScissorTest(N),tt){const _t=It.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+I,_t.__webglTexture,O)}else if(at){const _t=It.get(b.texture),Tt=I||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,_t.__webglTexture,O||0,Tt)}P=-1},this.readRenderTargetPixels=function(b,I,O,B,U,tt,at){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&at!==void 0&&(gt=gt[at]),gt){Pt.bindFramebuffer(R.FRAMEBUFFER,gt);try{const _t=b.texture,Tt=_t.format,Ct=_t.type;if(!Yt.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-B&&O>=0&&O<=b.height-U&&R.readPixels(I,O,B,U,Nt.convert(Tt),Nt.convert(Ct),tt)}finally{const _t=A!==null?It.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(R.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(b,I,O,B,U,tt,at){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&at!==void 0&&(gt=gt[at]),gt){const _t=b.texture,Tt=_t.format,Ct=_t.type;if(!Yt.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-B&&O>=0&&O<=b.height-U){Pt.bindFramebuffer(R.FRAMEBUFFER,gt);const Mt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Mt),R.bufferData(R.PIXEL_PACK_BUFFER,tt.byteLength,R.STREAM_READ),R.readPixels(I,O,B,U,Nt.convert(Tt),Nt.convert(Ct),0);const ne=A!==null?It.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(R.FRAMEBUFFER,ne);const ue=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await yd(R,ue,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Mt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,tt),R.deleteBuffer(Mt),R.deleteSync(ue),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,O=0){b.isTexture!==!0&&(Fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1]);const B=Math.pow(2,-O),U=Math.floor(b.image.width*B),tt=Math.floor(b.image.height*B),at=I!==null?I.x:0,gt=I!==null?I.y:0;E.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,O,0,0,at,gt,U,tt),Pt.unbindTexture()},this.copyTextureToTexture=function(b,I,O=null,B=null,U=0){b.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1],I=arguments[2],U=arguments[3]||0,O=null);let tt,at,gt,_t,Tt,Ct;O!==null?(tt=O.max.x-O.min.x,at=O.max.y-O.min.y,gt=O.min.x,_t=O.min.y):(tt=b.image.width,at=b.image.height,gt=0,_t=0),B!==null?(Tt=B.x,Ct=B.y):(Tt=0,Ct=0);const Mt=Nt.convert(I.format),ne=Nt.convert(I.type);E.setTexture2D(I,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,I.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,I.unpackAlignment);const ue=R.getParameter(R.UNPACK_ROW_LENGTH),Se=R.getParameter(R.UNPACK_IMAGE_HEIGHT),je=R.getParameter(R.UNPACK_SKIP_PIXELS),Zt=R.getParameter(R.UNPACK_SKIP_ROWS),bt=R.getParameter(R.UNPACK_SKIP_IMAGES),Ue=b.isCompressedTexture?b.mipmaps[U]:b.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,Ue.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ue.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,gt),R.pixelStorei(R.UNPACK_SKIP_ROWS,_t),b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,U,Tt,Ct,tt,at,Mt,ne,Ue.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,U,Tt,Ct,Ue.width,Ue.height,Mt,Ue.data):R.texSubImage2D(R.TEXTURE_2D,U,Tt,Ct,tt,at,Mt,ne,Ue),R.pixelStorei(R.UNPACK_ROW_LENGTH,ue),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Se),R.pixelStorei(R.UNPACK_SKIP_PIXELS,je),R.pixelStorei(R.UNPACK_SKIP_ROWS,Zt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,bt),U===0&&I.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),Pt.unbindTexture()},this.copyTextureToTexture3D=function(b,I,O=null,B=null,U=0){b.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,b=arguments[2],I=arguments[3],U=arguments[4]||0);let tt,at,gt,_t,Tt,Ct,Mt,ne,ue;const Se=b.isCompressedTexture?b.mipmaps[U]:b.image;O!==null?(tt=O.max.x-O.min.x,at=O.max.y-O.min.y,gt=O.max.z-O.min.z,_t=O.min.x,Tt=O.min.y,Ct=O.min.z):(tt=Se.width,at=Se.height,gt=Se.depth,_t=0,Tt=0,Ct=0),B!==null?(Mt=B.x,ne=B.y,ue=B.z):(Mt=0,ne=0,ue=0);const je=Nt.convert(I.format),Zt=Nt.convert(I.type);let bt;if(I.isData3DTexture)E.setTexture3D(I,0),bt=R.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)E.setTexture2DArray(I,0),bt=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,I.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,I.unpackAlignment);const Ue=R.getParameter(R.UNPACK_ROW_LENGTH),Qt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),hn=R.getParameter(R.UNPACK_SKIP_PIXELS),Oi=R.getParameter(R.UNPACK_SKIP_ROWS),Je=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Se.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Se.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,_t),R.pixelStorei(R.UNPACK_SKIP_ROWS,Tt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ct),b.isDataTexture||b.isData3DTexture?R.texSubImage3D(bt,U,Mt,ne,ue,tt,at,gt,je,Zt,Se.data):I.isCompressedArrayTexture?R.compressedTexSubImage3D(bt,U,Mt,ne,ue,tt,at,gt,je,Se.data):R.texSubImage3D(bt,U,Mt,ne,ue,tt,at,gt,je,Zt,Se),R.pixelStorei(R.UNPACK_ROW_LENGTH,Ue),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Qt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,hn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Oi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Je),U===0&&I.generateMipmaps&&R.generateMipmap(bt),Pt.unbindTexture()},this.initRenderTarget=function(b){It.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Pt.unbindTexture()},this.resetState=function(){L=0,T=0,A=null,Pt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===sl?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===Zr?"display-p3":"srgb"}}class hl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new hl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class I0 extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class U0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Go,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new C;class Yr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Yr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Oh extends Ss{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Qi;const Cs=new C,ts=new C,es=new C,ns=new st,Rs=new st,Bh=new me,br=new C,Ps=new C,wr=new C,wc=new st,Ga=new st,Ec=new st;class N0 extends Ie{constructor(t=new Oh){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new U0(e,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new Yr(n,3,0,!1)),Qi.setAttribute("uv",new Yr(n,2,3,!1))}this.geometry=Qi,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),Bh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-es.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Er(br.set(-.5,-.5,0),es,a,ts,s,r),Er(Ps.set(.5,-.5,0),es,a,ts,s,r),Er(wr.set(.5,.5,0),es,a,ts,s,r),wc.set(0,0),Ga.set(1,0),Ec.set(1,1);let o=t.ray.intersectTriangle(br,Ps,wr,!1,Cs);if(o===null&&(Er(Ps.set(-.5,.5,0),es,a,ts,s,r),Ga.set(0,1),o=t.ray.intersectTriangle(br,wr,Ps,!1,Cs),o===null))return;const c=t.ray.origin.distanceTo(Cs);c<t.near||c>t.far||e.push({distance:c,point:Cs.clone(),uv:on.getInterpolation(Cs,br,Ps,wr,wc,Ga,Ec,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Er(i,t,e,n,s,r){ns.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Rs.x=r*ns.x-s*ns.y,Rs.y=s*ns.x+r*ns.y):Rs.copy(ns),i.copy(t),i.x+=Rs.x,i.y+=Rs.y,i.applyMatrix4(Bh)}class Bs extends Ve{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new st:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new C,s=[],r=[],a=[],o=new C,c=new me;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ul extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new st){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class k0 extends ul{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function dl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Tr=new C,Va=new dl,Wa=new dl,$a=new dl;class F0 extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Tr.subVectors(s[0],s[1]).add(s[0]),l=Tr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Tr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),Va.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,v,_,m),Wa.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,v,_,m),$a.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,v,_,m)}else this.curveType==="catmullrom"&&(Va.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Wa.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),$a.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Va.calc(c),Wa.calc(c),$a.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function O0(i,t){const e=1-i;return e*e*t}function B0(i,t){return 2*(1-i)*i*t}function z0(i,t){return i*i*t}function zs(i,t,e,n){return O0(i,t)+B0(i,e)+z0(i,n)}function H0(i,t){const e=1-i;return e*e*e*t}function G0(i,t){const e=1-i;return 3*e*e*i*t}function V0(i,t){return 3*(1-i)*i*i*t}function W0(i,t){return i*i*i*t}function Hs(i,t,e,n,s){return H0(i,t)+G0(i,e)+V0(i,n)+W0(i,s)}class zh extends Cn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hs(t,s.x,r.x,a.x,o.x),Hs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $0 extends Cn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hs(t,s.x,r.x,a.x,o.x),Hs(t,s.y,r.y,a.y,o.y),Hs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hh extends Cn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class X0 extends Cn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gh extends Cn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zs(t,s.x,r.x,a.x),zs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Y0 extends Cn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zs(t,s.x,r.x,a.x),zs(t,s.y,r.y,a.y),zs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vh extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Tc(o,c.x,l.x,h.x,u.x),Tc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new st().fromArray(s))}return this}}var Ac=Object.freeze({__proto__:null,ArcCurve:k0,CatmullRomCurve3:F0,CubicBezierCurve:zh,CubicBezierCurve3:$0,EllipseCurve:ul,LineCurve:Hh,LineCurve3:X0,QuadraticBezierCurve:Gh,QuadraticBezierCurve3:Y0,SplineCurve:Vh});class q0 extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ac[s.type]().fromJSON(s))}return this}}class K0 extends q0{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hh(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Gh(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new zh(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Vh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new ul(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fl extends qe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Le(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new C,d=new st,f=new C,v=new C,_=new C;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(v)}for(let S=0;S<=e;S++){const M=n+S*h*s,w=Math.sin(M),L=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*w,u.y=t[T].y,u.z=t[T].x*L,a.push(u.x,u.y,u.z),d.x=S/e,d.y=T/(t.length-1),o.push(d.x,d.y);const A=c[3*T+0]*w,P=c[3*T+1],V=c[3*T+0]*L;l.push(A,P,V)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const w=M+S*t.length,L=w,T=w+t.length,A=w+t.length+1,P=w+1;r.push(L,T,P),r.push(A,P,T)}this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("uv",new ge(o,2)),this.setAttribute("normal",new ge(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.points,t.segments,t.phiStart,t.phiLength)}}class Gs extends fl{constructor(t=1,e=1,n=4,s=8){const r=new K0;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Gs(t.radius,t.length,t.capSegments,t.radialSegments)}}class ta extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new C,h=new st;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ze extends qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let v=0;const _=[],m=n/2;let p=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function S(){const w=new C,L=new C;let T=0;const A=(e-t)/n;for(let P=0;P<=r;P++){const V=[],g=P/r,y=g*(e-t)+t;for(let N=0;N<=s;N++){const k=N/s,z=k*c+o,K=Math.sin(z),H=Math.cos(z);L.x=y*K,L.y=-g*n+m,L.z=y*H,u.push(L.x,L.y,L.z),w.set(K,A,H).normalize(),d.push(w.x,w.y,w.z),f.push(k,1-g),V.push(v++)}_.push(V)}for(let P=0;P<s;P++)for(let V=0;V<r;V++){const g=_[V][P],y=_[V+1][P],N=_[V+1][P+1],k=_[V][P+1];t>0&&(h.push(g,y,k),T+=3),e>0&&(h.push(y,N,k),T+=3)}l.addGroup(p,T,0),p+=T}function M(w){const L=v,T=new st,A=new C;let P=0;const V=w===!0?t:e,g=w===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*g,0),d.push(0,g,0),f.push(.5,.5),v++;const y=v;for(let N=0;N<=s;N++){const z=N/s*c+o,K=Math.cos(z),H=Math.sin(z);A.x=V*H,A.y=m*g,A.z=V*K,u.push(A.x,A.y,A.z),d.push(0,g,0),T.x=K*.5+.5,T.y=H*.5*g+.5,f.push(T.x,T.y),v++}for(let N=0;N<s;N++){const k=L+N,z=y+N;w===!0?h.push(z,z+1,k):h.push(z+1,z,k),P+=3}l.addGroup(p,P,w===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pl extends ze{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new pl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const M=new C,w=new C,L=new C;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],w),f(e[T+2],L),c(M,w,L,S)}function c(S,M,w,L){const T=L+1,A=[];for(let P=0;P<=T;P++){A[P]=[];const V=S.clone().lerp(w,P/T),g=M.clone().lerp(w,P/T),y=T-P;for(let N=0;N<=y;N++)N===0&&P===T?A[P][N]=V:A[P][N]=V.clone().lerp(g,N/y)}for(let P=0;P<T;P++)for(let V=0;V<2*(T-P)-1;V++){const g=Math.floor(V/2);V%2===0?(d(A[P][g+1]),d(A[P+1][g]),d(A[P][g])):(d(A[P][g+1]),d(A[P+1][g+1]),d(A[P+1][g]))}}function l(S){const M=new C;for(let w=0;w<r.length;w+=3)M.x=r[w+0],M.y=r[w+1],M.z=r[w+2],M.normalize().multiplyScalar(S),r[w+0]=M.x,r[w+1]=M.y,r[w+2]=M.z}function h(){const S=new C;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];const w=m(S)/2/Math.PI+.5,L=p(S)/Math.PI+.5;a.push(w,1-L)}v(),u()}function u(){for(let S=0;S<a.length;S+=6){const M=a[S+0],w=a[S+2],L=a[S+4],T=Math.max(M,w,L),A=Math.min(M,w,L);T>.9&&A<.1&&(M<.2&&(a[S+0]+=1),w<.2&&(a[S+2]+=1),L<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,M){const w=S*3;M.x=t[w+0],M.y=t[w+1],M.z=t[w+2]}function v(){const S=new C,M=new C,w=new C,L=new C,T=new st,A=new st,P=new st;for(let V=0,g=0;V<r.length;V+=9,g+=6){S.set(r[V+0],r[V+1],r[V+2]),M.set(r[V+3],r[V+4],r[V+5]),w.set(r[V+6],r[V+7],r[V+8]),T.set(a[g+0],a[g+1]),A.set(a[g+2],a[g+3]),P.set(a[g+4],a[g+5]),L.copy(S).add(M).add(w).divideScalar(3);const y=m(L);_(T,g+0,S,y),_(A,g+2,M,y),_(P,g+4,w,y)}}function _(S,M,w,L){L<0&&S.x===1&&(a[M]=S.x-1),w.x===0&&w.z===0&&(a[M]=L/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.vertices,t.indices,t.radius,t.details)}}class ml extends ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ml(t.radius,t.detail)}}class gl extends ea{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gl(t.radius,t.detail)}}class na extends qe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new C,v=new st;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const S=p+m,M=S,w=S+n+1,L=S+n+2,T=S+1;o.push(M,w,T),o.push(w,L,T)}}this.setIndex(o),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Mn extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new C,d=new C,f=[],v=[],_=[],m=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let w=0;p===0&&a===0?w=.5/e:p===n&&c===Math.PI&&(w=-.5/e);for(let L=0;L<=e;L++){const T=L/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+w,1-M),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const M=h[p][S+1],w=h[p][S],L=h[p+1][S],T=h[p+1][S+1];(p!==0||a>0)&&f.push(M,w,T),(p!==n-1||c<Math.PI)&&f.push(w,L,T)}this.setIndex(f),this.setAttribute("position",new ge(v,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ae extends Ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wh extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class j0 extends Wh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xa=new me,Cc=new C,Rc=new C;class J0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cc),Rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rc),e.updateMatrixWorld(),Xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Z0 extends J0{constructor(){super(new Dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Q0 extends Wh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Z0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class tv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Pc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Pc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Pc(){return performance.now()}const Lc=new me;class $h{constructor(t,e,n=0,s=1/0){this.ray=new wh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ol,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lc),this}intersectObject(t,e=!0,n=[]){return Wo(t,this,n,e),n.sort(Dc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wo(t[s],this,n,e);return n.sort(Dc),n}}function Dc(i,t){return i.distance-t.distance}function Wo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Wo(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jo);const Ic="v2.4 web playtest",ki=["#4d3020","#734a30","#946645","#b8855c","#ddb08f","#f2cdb0"],Ri=["#141010","#4d2e14","#bf8c40","#80191a","#d9d9d9"],Uc=["Short","Afro","Long","Buzz"],pn=[{id:"royal",cat:"track",name:"DEGESH Royal Blue tracksuit",suit:"#1a38d9",piping:"#ffffff",price:0,rep:0},{id:"black",cat:"track",name:"DEGESH Jet Black tracksuit",suit:"#121214",piping:"#ffffff",price:3500,rep:3},{id:"cream",cat:"track",name:"DEGESH Cream tracksuit",suit:"#ede3cc",piping:"#262626",price:4500,rep:4},{id:"forest",cat:"track",name:"DEGESH Forest tracksuit",suit:"#215933",piping:"#f2d966",price:5e3,rep:5},{id:"red",cat:"track",name:"DEGESH Red Drop (limited)",suit:"#b8141a",piping:"#ffffff",price:8e3,rep:8},{id:"hd-black",cat:"hoodie",name:"DEGESH Hoodie, Black",suit:"#18181b",piping:"#ffcf3d",price:2800,rep:2},{id:"hd-grey",cat:"hoodie",name:"DEGESH Hoodie, Grey Marl",suit:"#8f949c",piping:"#1a38d9",price:2800,rep:2},{id:"hd-sand",cat:"hoodie",name:"DEGESH Hoodie, Sand",suit:"#c9b48f",piping:"#262626",price:3e3,rep:3},{id:"hd-pink",cat:"hoodie",name:"DEGESH Hoodie, Bubblegum",suit:"#f2a1c0",piping:"#ffffff",price:3200,rep:3},{id:"tee-white",cat:"tee",name:"DEGESH Logo Tee, White",suit:"#f4f4f4",piping:"#1a38d9",price:1500,rep:1},{id:"tee-black",cat:"tee",name:"DEGESH Logo Tee, Black",suit:"#141414",piping:"#ffffff",price:1500,rep:1},{id:"tee-blue",cat:"tee",name:"DEGESH Royal Tee",suit:"#1a38d9",piping:"#ffffff",price:1800,rep:2},{id:"cap-black",cat:"cap",name:"DEGESH Cap, Black",suit:"#111111",price:1200,rep:1},{id:"cap-blue",cat:"cap",name:"DEGESH Cap, Royal",suit:"#1a38d9",price:1200,rep:1},{id:"cap-red",cat:"cap",name:"DEGESH Cap, Red",suit:"#b8141a",price:1400,rep:2},{id:"tr-white",cat:"shoes",name:"Court trainers, White",suit:"#fafafa",price:4500,rep:3},{id:"tr-black",cat:"shoes",name:"Triple Black runners",suit:"#151515",price:5e3,rep:3},{id:"tr-red",cat:"shoes",name:"Runner Red",suit:"#c8102e",price:5500,rep:4},{id:"tr-gold",cat:"shoes",name:"DEGESH Gold trainers (limited)",suit:"#e0b030",price:8500,rep:6}],$o=[{id:"track",name:"Tracksuits",icon:"🧥"},{id:"hoodie",name:"Hoodies",icon:"👕"},{id:"tee",name:"T-shirts",icon:"👚"},{id:"cap",name:"Caps",icon:"🧢"},{id:"shoes",name:"Trainers",icon:"👟"}],ev=["track","hoodie","tee"],zn=[{id:"halls",name:"Halls (shared flat)",rent:14e3,sleepStress:-10},{id:"studio",name:"Studio flat",rent:19e3,sleepStress:-22,deposit:15e3}],Ar={LoanDrop:{income:!0,max:3e5,cap:3e5},JobWage:{income:!0,max:1e4,cap:2e4},HustleProfit:{income:!0,max:15e3,cap:3e4},Business:{income:!0,max:2e4,cap:4e4},MissionReward:{income:!0,max:2e4,cap:4e4},Food:{income:!1,max:2e3},Rent:{income:!1,max:1e5},Social:{income:!1,max:5e3},Fine:{income:!1,max:1e4},Shop:{income:!1,max:2e4},Grant:{income:!0,max:2e4,cap:2e4},Gift:{income:!0,max:5e3,cap:5e3},Invest:{income:!1,max:5e5}},nv=5e3,Cr=15e4,hs=[{day:1,start:9,hours:2,module:"Intro to Uni Life"},{day:2,start:11,hours:2,module:"Academic Writing"},{day:3,start:10,hours:2,module:"Group Project Lab"},{day:4,start:14,hours:2,module:"Statistics"},{day:5,start:9,hours:2,module:"Seminar"}],oi={Lecture:{name:"Attend your lecture",hours:2,needsLecture:!0,stats:{grades:6,energy:-10,stress:2},done:"You made it to the lecture. Grades +6"},LibraryStudy:{name:"Study in the library (2h)",hours:2,open:[8,23],stats:{grades:3,energy:-10,stress:4},done:"Two hours of revision. Grades +3"},SUHangout:{name:"Hang out at the SU bar",hours:2,open:[12,24],stats:{energy:-8,rep:6,stress:-10},money:{type:"Social",amount:1200},done:"Good night with the flat. Rep +6, Stress -10"},JoinSociety:{name:"Sign up to a society",hours:1,open:[12,20],perDay:1,stats:{rep:5,stress:-4},money:{type:"Social",amount:500},done:"Signed up to the Afrobeats Dance Society. Rep +5"},Gym:{name:"Work out",hours:1,open:[6,22],perDay:1,stats:{energy:-12,rep:1,stress:-15},money:{type:"Shop",amount:300},done:"Good session. Stress -15"},BakeryShift:{name:"Work a bakery shift (4h)",hours:4,open:[6,20],perDay:1,stats:{energy:-20,stress:5},money:{type:"JobWage",amount:5e3},done:"Shift done. +£50"},MealDeal:{name:"Grab a meal deal",hours:.25,open:[7,23],perDay:3,stats:{energy:15},money:{type:"Food",amount:400},done:"Meal deal secured. Energy +15"},PartySupplies:{name:"Buy party supplies",hours:.25,open:[8,23],perDay:1,money:{type:"Shop",amount:1500},done:"Crisps, cups and a speaker. Sorted."},DegeshShift:{name:"Work a DEGESH pop-up shift (3h)",hours:3,open:[10,19],perDay:1,stats:{energy:-15,rep:4,stress:3},money:{type:"JobWage",amount:4e3},done:"Shift at the DEGESH pop-up done. +£40, Rep +4"},TrainerFlip:{name:"Flip a pair of trainers",hours:1,open:[10,20],perDay:1,stats:{rep:2,stress:6},money:{type:"HustleProfit",amount:3500},done:"Sold them on. +£35 profit",fail:{chance:.25,money:{type:"Shop",amount:3e3},stats:{rep:-4,stress:10},text:"They were fakes. -£30 and your Rep takes a hit."}},HostParty:{name:"Host a flat party",hours:3,open:[20,24],perDay:1,stats:{energy:-20,rep:15,stress:-15,heat:20},done:"The flat party went off. Rep +15, Heat +20",fail:{chance:.25,stats:{stress:10,heat:35},text:"Noise complaint. Security shut it down. Heat +35"}},PrankRivals:{name:"Prank the rival flat",hours:.5,open:[18,24],perDay:1,stats:{energy:-5,rep:8,stress:-5,heat:25},done:"Clingfilmed their kitchen door. Rep +8, Heat +25",fail:{chance:.3,stats:{rep:-4,stress:8,heat:45},text:"Caught in the act. Security have your name. Heat +45"}},Coursework:{name:"Work on your coursework (2h)",hours:2,open:[8,23],needsAssignment:!0,tags:["LibraryStudy"],stats:{energy:-10,stress:5},done:"Coursework session done."},Revise:{name:"Revise for exams (2h)",hours:2,open:[8,23],needsRevision:!0,tags:["LibraryStudy"],stats:{grades:2,energy:-10,stress:6},done:"Revision session done. Grades +2"},LibraryJob:{name:"Library assistant shift (2h)",hours:2,open:[9,21],perDay:1,stats:{energy:-8,rep:1},money:{type:"JobWage",amount:2800},done:"Shelves stacked. +£28"},Vending:{name:"Crisps and a fizzy drink",hours:.1,perDay:3,stats:{energy:8},money:{type:"Food",amount:180},done:"Clunk. Snack acquired. Energy +8"},CanteenBreakfast:{name:"Full English breakfast",hours:.5,open:[7,11],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-2},money:{type:"Food",amount:350},done:"Proper breakfast. Energy +25"},CanteenLunch:{name:"Hot lunch: jollof rice and chicken",hours:.5,open:[11,15],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-3},money:{type:"Food",amount:450},done:"Jollof was elite today. Energy +25"},CanteenDinner:{name:"Dinner: pasta bake",hours:.5,open:[17,21],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-2},money:{type:"Food",amount:400},done:"Fed. Energy +25"},CanteenShift:{name:"Canteen shift (3h)",hours:3,open:[11,20],perDay:1,stats:{energy:-15,stress:4},money:{type:"JobWage",amount:4500},done:"Served 200 portions of chips. +£45"},Wellbeing:{name:"Talk to the wellbeing team",hours:1,open:[9,17],perDay:1,stats:{stress:-25},done:"That helped. Stress -25"},Careers:{name:"CV workshop with careers",hours:1,open:[10,16],perDay:1,stats:{rep:3,grades:1,energy:-4},done:"Your CV looks sharp now. Rep +3"},Football:{name:"Five-a-side football",hours:1.5,open:[16,22],perDay:1,stats:{energy:-15,rep:4,stress:-18},money:{type:"Social",amount:300},done:"Bagged a hat-trick (allegedly). Rep +4, Stress -18"},TeamTraining:{name:"Train with the uni team",hours:1.5,open:[7,10],perDay:1,stats:{energy:-12,rep:3,stress:-8},done:"Early training done. Rep +3"},SitExam:{name:"Sit your exam (2h)",hours:2,needsExam:!0,stats:{energy:-12,stress:8},done:"Exam done. Pens down."},TownRestaurant:{name:"Waiter shift at a restaurant (5h incl. bus)",hours:5,open:[12,19],perDay:1,tags:["Town"],stats:{energy:-25,stress:6},money:{type:"JobWage",amount:7e3},done:"Good tips tonight. +£70"},Club:{name:"Night out at a club (4h incl. bus)",hours:4,open:[21,24],perDay:1,tags:["Town"],stats:{energy:-25,rep:12,stress:-15,heat:5},money:{type:"Social",amount:2500},done:"What a night. Rep +12",fail:{chance:.15,money:{type:"Social",amount:2e3},stats:{stress:8},text:"You lost your card in the club and paid for a taxi home. -£20"}},Cinema:{name:"Cinema trip (3h incl. bus)",hours:3,open:[12,23],perDay:1,tags:["Town"],stats:{energy:-6,stress:-18,rep:2},money:{type:"Social",amount:1100},done:"Good film. Stress -18"},ChickenShop:{name:"Late-night chicken and chips (1h incl. bus)",hours:1,open:[18,24],perDay:2,tags:["Town"],stats:{energy:20,stress:-3},money:{type:"Food",amount:550},done:"Wings and chips. Energy +20"},Bowling:{name:"Bowling with the flat (2.5h incl. bus)",hours:2.5,open:[14,24],perDay:1,tags:["Town"],stats:{energy:-8,rep:4,stress:-12},money:{type:"Social",amount:1200},done:"Strike! Rep +4, Stress -12"},Market:{name:"Big food shop at the market (2h incl. bus)",hours:2,open:[8,19],perDay:1,tags:["Town"],stats:{energy:30,stress:-4},money:{type:"Food",amount:1800},done:"Fridge stocked. Energy +30"}},pe=[{id:"halls",name:"Halls",x:-28,z:-24,w:20,d:12,h:9,colour:"#a35a44",roof:"#5b3a33",door:[-28,-15],actions:["Sleep","HostParty","Housing"],blurb:"Home. Sleep, host parties, sort your accommodation."},{id:"lecture",inside:!0,name:"Lecture Block",x:28,z:-24,w:26,d:14,h:13,colour:"#b8bcc2",roof:"#6d737a",door:[28,-14.5],actions:["Lecture"],blurb:"Your lectures. Check the timetable on your phone."},{id:"su",name:"Students' Union",x:-28,z:24,w:18,d:14,h:7,colour:"#6e4ba6",roof:"#3e2a63",door:[-28,15.5],actions:["SUHangout","JoinSociety"],blurb:"The SU bar and the societies stall."},{id:"gym",name:"Uni Gym",x:-8,z:26,w:10,d:8,h:6,colour:"#3f8a99",roof:"#25525c",door:[-8,20.5],actions:["Gym"],blurb:"The cheapest way to de-stress."},{id:"bakery",name:"Bakery",x:13,z:25,w:8,d:8,h:5,colour:"#e0c08f",roof:"#9a5b34",door:[13,19.5],actions:["BakeryShift"],blurb:"Hiring. £50 a shift."},{id:"shop",name:"Corner Shop",x:24,z:25,w:8,d:8,h:5,colour:"#d9d2bf",roof:"#2f6b46",door:[24,19.5],actions:["MealDeal","PartySupplies"],blurb:"Meal deals and party supplies."},{id:"degesh",name:"DEGESH Pop-up",x:35,z:25,w:9,d:8,h:5,colour:"#1a38d9",roof:"#0e1a66",door:[35,19.5],actions:["DegeshShop","DegeshShift","TrainerFlip"],blurb:"Fresh fits, shifts and the resale table."},{id:"hub",name:"Hustle Hub",x:47,z:25,w:9,d:8,h:6,colour:"#f2b630",roof:"#7a5410",door:[47,19.5],actions:["Businesses"],blurb:"Buy businesses and property that pay you every day."},{id:"library",name:"Library",x:-9.5,z:-26,w:9,d:8,h:9,colour:"#8a5a3b",roof:"#4a2e1f",door:[-9.5,-21.5],actions:["LibraryStudy","Coursework","Revise","LibraryJob"],blurb:"Study, coursework, revision. Quiet please."},{id:"canteen",name:"Canteen",x:-28,z:-46,w:16,d:10,h:6,colour:"#d07a3a",roof:"#7a3d17",door:[-28,-40.5],pathZ:-37,actions:["CanteenBreakfast","CanteenLunch","CanteenDinner","CanteenShift"],blurb:"Cheap hot food three times a day. Hiring too."},{id:"services",name:"Student Services",x:-6,z:-46,w:12,d:9,h:8,colour:"#3d7bd9",roof:"#1f4380",door:[-6,-41],pathZ:-37,actions:["Wellbeing","Careers","Hardship","NewCard"],blurb:"Wellbeing, careers, and money help."},{id:"sports",name:"Sports Hall",x:26,z:-47,w:22,d:12,h:9,colour:"#4f5a66",roof:"#2a3038",door:[26,-40.5],pathZ:-37,actions:["Football","TeamTraining","SitExam"],blurb:"Five-a-side, team training, and the exam hall in week 4."},{id:"bus",name:"Bus Stop",x:52,z:-7.5,w:6,d:2.4,h:4.4,colour:"#2b2f36",roof:"#c8102e",door:[52,-4.6],actions:["Town"],blurb:"Buses into town: jobs, clubs, cinema and the market."},{id:"flat4b",name:"Flat 4B (rivals)",x:8,z:-27,w:8,d:8,h:7,colour:"#8d9a72",roof:"#4a523b",door:[8,-21.5],actions:["PrankRivals"],blurb:"They keep nicking your milk."}],Nc=[0,-8],Br={id:"town",name:"Town centre",blurb:"You took the bus into town.",actions:["TownRestaurant","Club","Cinema","Bowling","ChickenShop","Market","Barber"],door:[52,-4.6],virtual:!0},ks=[{id:"snack",name:"Campus snack stall",price:25e3,perDay:2e3,needRep:0,blurb:"Crisps and energy drinks outside the library."},{id:"rack",name:"DEGESH resale rack",price:6e4,perDay:4500,needRep:20,blurb:"Your own rail at the pop-up."},{id:"repair",name:"Phone repair stand",price:9e4,perDay:6e3,needRep:30,blurb:"Cracked screens are everywhere."},{id:"house",name:"Student house (buy-to-let)",price:4e5,perDay:7e3,needRep:50,blurb:"The long game. Five rooms, always full."}],Rt=(i,t,e=1)=>({text:i,id:t,count:e}),Xo=[{title:"Freshers' Week",intro:"Survive day one: get to class, get fed, get paid, make friends.",reward:{money:5e3,rep:10},done:"Freshers' Week survived. Welcome to uni.",steps:[Rt("Attend your first lecture (Lecture Block, Mon 09:00)","Lecture"),Rt("Grab a meal deal at the Corner Shop","MealDeal"),Rt("Work a shift at the Bakery","BakeryShift"),Rt("Meet people at the SU bar (after 12:00)","SUHangout"),Rt("Sleep in Halls (after 20:00)","Sleep")]},{title:"Get Connected",intro:"Your phone is your lifeline at uni. Mum wants an update and you need some mates.",reward:{money:2e3,rep:6},done:"Connected. Your phone is buzzing now.",steps:[Rt("Open your phone and reply to Mum","TextMum"),Rt("Eat a proper meal at the Canteen (north side)","CanteenMeal"),Rt("Chat to a student, then text them from the Friends app","FriendText"),Rt("Post on Campusgram (phone)","Post")]},{title:"Card Carrying Student",intro:"Your student card opens everything: tap in, register at lectures, borrow books.",reward:{money:1500,grades:4},done:"Properly registered. The uni knows you exist now.",steps:[Rt("Tap in at the Library gate","TapIn"),Rt("Borrow a book at the self-service kiosk","Borrow"),Rt("Register your attendance at a lecture (green reader)","Register")]},{title:"The Group Project",intro:"You've been put in a group of three. The other two have gone quiet. Carry it.",reward:{money:2e3,rep:5,grades:8},done:"Group project submitted. You did all of it. Grades +8",steps:[Rt("Prep the project in the library","LibraryStudy",2),Rt("Turn up to Group Project Lab (Wed 10:00)","Lecture:Group Project Lab"),Rt("Present it at the Seminar (Fri 09:00)","Lecture:Seminar")]},{title:"Flat Wars",intro:"The flat next door keeps nicking your milk. Time to respond.",reward:{rep:15},done:"Flat Wars won. Your flat is legendary.",steps:[Rt("Prank Flat 4B (after 18:00, one a night)","PrankRivals",2),Rt("Celebrate at the SU bar","SUHangout"),Rt("Lie low and sleep it off","Sleep")]},{title:"The Hustle",intro:"Rent comes out every Monday. Get your money up.",reward:{money:3e3,rep:5},done:"Bills paid, bag secured.",steps:[Rt("Work bakery shifts","BakeryShift",2),Rt("Flip trainers at the DEGESH Pop-up","TrainerFlip"),Rt("Buy your first business at the Hustle Hub","BuyBusiness")]},{title:"Society Fair",intro:"Every society wants your £5. Pick one and actually turn up.",reward:{rep:10},done:"You've got a society now. People know your name.",steps:[Rt("Sign up at the Students' Union (12:00-20:00)","JoinSociety"),Rt("Chat to students around campus (tap them)","Chat",3),Rt("Go to the society social at the SU bar","SUHangout")]},{title:"Deadline Week",intro:"Your first essay is due. You haven't started. Classic.",reward:{grades:10},done:"Essay submitted at 23:59. Grades +10",steps:[Rt("Write the essay in the library","LibraryStudy",3),Rt("Get feedback at Academic Writing (Tue 11:00)","Lecture:Academic Writing"),Rt("Burn off the stress at the Uni Gym","Gym")]},{title:"Flat Party",intro:"Your flat wants a party and somehow you're hosting. Don't let security shut it down.",reward:{rep:20},done:"Talk of the halls. Rep +20",steps:[Rt("Buy party supplies at the Corner Shop","PartySupplies"),Rt("Invite people: chat to students","Chat",2),Rt("Host the party in Halls (after 20:00)","HostParty")]},{title:"Ring Ring",intro:"Texting is fine, but some people want to hear your voice. Use the Calls app.",reward:{money:2e3,rep:6},done:"Good catch-ups all round.",steps:[Rt("Call Mum (phone, Calls app)","CallMum"),Rt("Call a friend (phone, Calls app)","CallFriend"),Rt("Meet up at the SU bar","SUHangout")]},{title:"The DEGESH Drop",intro:"DEGESH is dropping a new line on campus and they need hands on deck.",reward:{money:6e3,rep:10},done:"The drop sold out. DEGESH owes you one. +£60",steps:[Rt("Work shifts at the DEGESH Pop-up (10:00-19:00)","DegeshShift",2),Rt("Buy a new DEGESH fit","BuyOutfit"),Rt("Get some sleep, you earned it","Sleep")]},{title:"Team Player",intro:"The uni five-a-side team is short of players, and careers keeps emailing you.",reward:{rep:8},done:"Team sheet and CV both sorted.",steps:[Rt("Play five-a-side at the Sports Hall (16:00-22:00)","Football"),Rt("Do the CV workshop at Student Services (10:00-16:00)","Careers")]},{title:"Hand It In",intro:"Coursework is on the Uni app. Do the work in the Library and submit before the deadline.",reward:{money:2e3,grades:5},done:"Submitted with minutes to spare.",steps:[Rt("Work on coursework in the Library","Coursework",2),Rt("Submit it on your phone (Uni app)","Submit")]},{title:"Big Night Out",intro:"Everyone is going into town tonight. Bus stop is at the east end of the avenue.",reward:{rep:10},done:"Legendary night. Your feed is full of it.",steps:[Rt("Take the bus into town and hit the club (after 21:00)","Club"),Rt("Recover with a meal at the Canteen","CanteenMeal")]},{title:"Exam Season",intro:"Exams are in week 4 of every term, in the Sports Hall. Revise or regret it.",reward:{money:5e3,grades:6},done:"Exams done. Now you wait for results.",steps:[Rt("Revise in the Library (from week 3)","Revise",2),Rt("Sit an exam at the Sports Hall (week 4)","SitExam")]},{title:"Love Life",intro:"There's someone you keep texting. Get close (friendship 60+), then ask them out.",reward:{rep:10},done:"You're officially a couple. The group chat is going wild.",steps:[Rt("Ask a close friend out (Friends app or a call)","AskOut"),Rt("Go on a date (text your partner, then Plan a date)","Date")]}],iv=8,sv=2,kc={TextMum:"chat:mum",FriendText:"friends",Post:"gram",Submit:"uni",CallMum:"calls",CallFriend:"calls",AskOut:"friends",Date:"partner"},Xh=[{id:"walk",name:"Walk round campus and get a coffee",hours:1,cost:400,stress:-12,rep:1,bond:8},{id:"canteen",name:"Dinner date at the canteen",hours:1.5,cost:900,stress:-16,rep:2,bond:10,open:[17,21]},{id:"cinema",name:"Cinema in town",hours:3,cost:2200,stress:-22,rep:4,bond:14,open:[12,23]}],Ya=3,qa=28,zr=[{id:"essay",module:"Academic Writing",title:"Essay: why uni?",set:2,due:10,work:3},{id:"group",module:"Group Project Lab",title:"Group project report",set:3,due:17,work:3},{id:"stats",module:"Statistics",title:"Stats worksheet",set:4,due:13,work:2},{id:"log",module:"Intro to Uni Life",title:"Reflective log",set:8,due:19,work:2}],us=[{wd:1,start:10,hours:2,module:"Statistics"},{wd:2,start:10,hours:2,module:"Academic Writing"},{wd:3,start:14,hours:2,module:"Intro to Uni Life"}],Fn=i=>i>=70?"First":i>=60?"2:1":i>=50?"2:2":i>=40?"Third":"Fail",Fc={mum:{hello:["Hello my child! How is uni?","Ah, finally you call your mother!","Hello? Is this my famous student?"],uni:["Are you eating? Are you going to class? Good.","Study hard, but rest too. Promise me.","Your cousin says hi. They want to visit."],money:["Okay, I'll send £30. Spend it on FOOD.","Again? Budget, my child. Okay, small one. £30."],moneyNo:["I just sent money last week o!","We are not a bank. Budget."],love:["I love you too. Call me Sunday!","Awww. Okay go and study now ❤️"]},friend:{hello:["Yooo what is good","Hello? Oh it is you! Wagwan","Heyyy, you alright?"],catch:["Mad week honestly. Library has become my house.","Flat 4B had a fire alarm at 3am again 😭","I think I failed that stats worksheet lol"],invite:["SU? Say less. See you there.","I'm in. Bring your ID."],inviteNo:["Can't tonight, deadline 😩","Next time I promise"]},partner:{hello:["Hey you 😊","I was literally about to call you","Hiii"],sweet:["Stop it 🙈","You are so cheesy. I love it.","Okay you have made my day"]}},rv=["Good morning 😊","Miss you","Canteen later?","You free tonight?","Thinking about you ❤️","Did you eat?"],is=1200,Oc=["Jake","Priya","Kofi"],av=["Who took my oat milk. I am not joking.","Bins go out tonight. Not me doing it again","SU tonight? 👀","Fire alarm test at 9 apparently 😭","Someone left pasta in the sink for 3 days","Flat 4B are so loud rn","Pres at ours Friday?","Anyone got a charger","The washing machine ate my sock","Who is cooking tonight, I will pay in vibes"],ov=["Have you eaten today? Not just meal deals.","Call me when you are free. Your dad says hi.","Make sure you go to your lectures o!","Don't spend all the loan on trainers.","Proud of you. Study hard. ❤️"],Ls={hi:["All good! You?","Tired lol. Library later?","Living the dream 😅","Just woke up 💀","Good! SU later?"],notes:["Sending them now 📎","Got you, check your email","Here you go, owe me a meal deal"],notesNo:["Haha I barely went myself","Ask me when we're closer 😂"],money:["Sent 👍 pay me back yeah","Go on then. £10 sent."],moneyNo:["Bro I am broke too 😭","Not this week sorry"]},lv=["Library at 2am hits different 📚","SU was mad last night 🔥","First seminar survived ✅","Meal deal ranking thread 👇","Who is selling DEGESH Red Drop?? need it","Rent day. Pray for me 🙏","Gym arc starts today 💪","Flat 4B getting pranked again lol","Lost my student card again","Bus into town was packed 😭","Canteen jollof is actually good??","Five-a-side tonight, who is in","Deadline at 23:59 and I am on the intro 💀"],Ka={lecture:"Lecture grind 📚",library:"Library era 🤓",su:"SU nights 🍻",gym:"Gym arc 💪",degesh:"Fresh DEGESH fit 🔥",canteen:"Canteen jollof review: 10/10",sports:"Matchday ⚽",halls:"Home sweet halls 🏠",default:"Campus vibes ☀️"},Yo=["Tunde","Priya","Jake","Amara","Liam","Zainab","Chloe","Kofi","Sofia","Ryan","Aisha","Tom"],Bc=["Anyone got the notes from Monday?","SU tonight?","Meal deal is elite. No debate.","My loan's gone already...","Who clingfilmed Flat 4B? Legend.","Gym, then library. Maybe.","Why is the seminar at 9am. Why.","Rent day hurts.","Is that DEGESH? Hard.","Group chat is dead again.","Bakery's hiring, apparently.","I've not slept since Freshers'."],zc=["The bakery pays £50 a shift. Bit tiring though.","Miss a lecture and your Grades drop. Check the timetable.","Rent leaves every Monday. Keep some money back.","Security watching you? Lie low or sleep it off.","The gym's the cheapest way to de-stress.","Trainer flips pay well... unless they are fakes.","Running on empty? A meal deal sorts your Energy.","Businesses at the Hustle Hub pay you every morning.","The SU costs a bit, but that is where you build Rep.","Your own studio flat means proper sleep."],Yh=["lecture","library","canteen","halls","su","degesh"],Pi=[{id:"b-write",title:"Writing Essays That Get Firsts",module:"Academic Writing"},{id:"b-harvard",title:"Referencing Made Simple",module:"Academic Writing"},{id:"b-stats",title:"Statistics Without Tears",module:"Statistics"},{id:"b-data",title:"Numbers for Normal People",module:"Statistics"},{id:"b-team",title:"Surviving Group Projects",module:"Group Project Lab"},{id:"b-uni",title:"The Student Survival Guide",module:"Intro to Uni Life"}],Hc=7,qr=3,Gc=100,Vc={"Intro to Uni Life":[{slides:["Welcome to university! 🎓","Your timetable, coursework and exams live in the Uni app","Deadlines are 23:59. Not 00:01."],q:"When is coursework due?",a:["23:59 on the deadline day","Whenever you finish","After the exams"]},{slides:["Looking after yourself","Student Services help with stress, careers and money","Sleep is a study tool. Use it."],q:"Where do you go for money help?",a:["Student Services","The SU bar","Flat 4B"]}],"Academic Writing":[{slides:["Essay structure: intro, body, conclusion","Reference every source (Harvard style)","Plagiarism = 0%. Just don't."],q:"What happens if you plagiarise?",a:["You get 0%","Extra marks for research","Nothing"]},{slides:["Your thesis says what you are arguing","Each paragraph: point, evidence, explanation","Proofread it out loud"],q:"Each paragraph should have...",a:["A point, evidence and explanation","Three emojis","Only quotes"]}],"Group Project Lab":[{slides:["Split the work on day one","Agree deadlines in the group chat","Write down who does what"],q:"How do you stop one person doing everything?",a:["Split tasks and agree deadlines","Ghost the group chat","Do it all the night before"]}],Statistics:[{slides:["Mean: add them up, divide by how many","Median: the middle value","Mode: the most common value"],q:"What is the mean of 2, 4 and 6?",a:["4","6","12"]},{slides:["Correlation is not causation","Ice cream sales and sunburn both go up in summer","The sun causes both"],q:"Does ice cream cause sunburn?",a:["No, summer causes both","Yes, obviously","Only on Fridays"]}],Seminar:[{slides:["Seminars are discussions, not lectures","Do the reading first","Say one thing. It counts."],q:"How do you do well in a seminar?",a:["Do the reading and speak up","Stay silent","Leave early"]}]},ve={torso:new Gs(.3,.42,4,10),head:new Mn(.27,16,12),arm:new Gs(.085,.42,4,8),leg:new Gs(.11,.5,4,8),hand:new Mn(.08,8,6),shoe:new le(.2,.12,.34),stripe:new le(.03,.5,.04),logo:new le(.11,.11,.02),hairShort:new Mn(.285,16,10,0,Math.PI*2,0,Math.PI*.55),hairAfro:new Mn(.36,14,10),hairLong:new ze(.3,.26,.5,14,1,!0),eye:new Mn(.035,6,5),shadow:new ta(.45,20),hood:new Mn(.24,12,8),capCrown:new Mn(.295,16,10,0,Math.PI*2,0,Math.PI*.5),capBrim:new le(.34,.035,.24)},Wc=new nn({color:"#1a1410"}),cv=new nn({color:"#000",transparent:!0,opacity:.22,depthWrite:!1});function ei(i){return new ae({color:i})}function ia(i){const t=new Ge,e=new Ge;t.add(e);const n={suit:ei(i.suit),piping:ei(i.piping),skin:ei(i.skin),hair:ei(i.hair),legs:ei(i.trousers||i.suit),shoe:ei(i.shoes||"#e8e8e8"),sleeve:ei(i.suit),cap:ei(i.cap||"#111")},s=(S,M,w,L,T,A,P=1,V=1,g=1)=>{const y=new Et(S,M);return y.position.set(L,T,A),y.scale.set(P,V,g),y.castShadow=!0,w.add(y),y};s(ve.torso,n.suit,e,0,1.18,0,1,1,.75),s(ve.logo,n.piping,e,.12,1.36,.23);const r=[s(ve.stripe,n.piping,e,-.3,1.2,0),s(ve.stripe,n.piping,e,.3,1.2,0)],a=s(ve.hood,n.suit,e,0,1.56,-.2,1.25,.55,.8),o=new Ge;o.position.y=1.78,e.add(o),s(ve.head,n.skin,o,0,0,0),s(ve.eye,Wc,o,-.09,.03,.24),s(ve.eye,Wc,o,.09,.03,.24);const c=new Ge;o.add(c);const l=new Ge;o.add(l),s(ve.capCrown,n.cap,l,0,.03,-.01),s(ve.capBrim,n.cap,l,0,.06,.27);const h=(S,M,w,L,T,A,P,V,g=0)=>{const y=new Ge;return y.position.set(S,M,0),e.add(y),s(w,L,y,0,-T/2,0),A&&s(A,P,y,0,V,g),y},u=h(-.38,1.5,ve.arm,n.sleeve,.6,ve.hand,n.skin,-.66),d=h(.38,1.5,ve.arm,n.sleeve,.6,ve.hand,n.skin,-.66),f=h(-.15,.88,ve.leg,n.legs,.72,ve.shoe,n.shoe,-.8,.06),v=h(.15,.88,ve.leg,n.legs,.72,ve.shoe,n.shoe,-.8,.06),_=new Et(ve.shadow,cv);_.rotation.x=-Math.PI/2,_.position.y=.03,t.add(_);let m=0,p=0;return t.setLook=S=>{n.suit.color.set(S.suit),n.piping.color.set(S.piping),n.skin.color.set(S.skin),n.hair.color.set(S.hair),n.legs.color.set(S.trousers||(S.top==="tee"||S.top==="hoodie"?"#26304a":S.suit));const M=S.top||"track";n.sleeve.color.set(M==="tee"?S.skin:S.suit),r.forEach(L=>{L.visible=M==="track"}),a.visible=M==="hoodie",n.shoe.color.set(S.shoes||"#e8e8e8"),l.visible=!!S.cap,S.cap&&n.cap.color.set(S.cap),c.clear();const w=S.hairStyle||0;w===0&&s(ve.hairShort,n.hair,c,0,.02,-.01,1,1,1),w===1&&s(ve.hairAfro,n.hair,c,0,.12,-.04,1,.9,1),w===2&&(s(ve.hairShort,n.hair,c,0,.02,-.01),s(ve.hairLong,n.hair,c,0,-.22,-.05,1,1,.9)),w===3&&s(ve.hairShort,n.hair,c,0,0,-.01,.98,.7,.98),S.cap&&w===1?c.scale.set(.85,.7,.85):c.scale.set(1,1,1)},t.setLook(i),t.sitting=!1,t.animate=(S,M)=>{if(t.sitting){f.rotation.x=v.rotation.x=-1.45,u.rotation.x=d.rotation.x=-.55,e.position.y=-.4,e.rotation.z=0;return}const w=Math.min(1,M/3);p+=(w-p)*Math.min(1,S*10),m+=S*(5+M*1.6)*(p>.02?1:0);const L=Math.sin(m)*p,T=.65+Math.min(M,8)*.03;f.rotation.x=L*T,v.rotation.x=-L*T,u.rotation.x=-L*T*.9,d.rotation.x=L*T*.9,e.position.y=Math.abs(Math.cos(m))*.06*p+Math.sin(performance.now()/600)*.01*(1-p),e.rotation.z=Math.sin(m)*.03*p},t}function Xs(i,t={}){const{bg:e="rgba(10,14,30,0.75)",fg:n="#ffffff",size:s=34,maxWidth:r=520}=t,a=document.createElement("canvas"),o=a.getContext("2d");o.font=`bold ${s}px Arial, sans-serif`;const c=hv(o,i,r),l=Math.min(r,Math.max(...c.map(v=>o.measureText(v).width)))+36,h=c.length*(s+8)+22;a.width=Math.ceil(l),a.height=Math.ceil(h),o.font=`bold ${s}px Arial, sans-serif`,o.fillStyle=e,uv(o,0,0,a.width,a.height,18),o.fill(),o.fillStyle=n,o.textAlign="center",o.textBaseline="top",c.forEach((v,_)=>o.fillText(v,a.width/2,12+_*(s+8)));const u=new Bs(a);u.colorSpace=He;const d=new N0(new Oh({map:u,depthTest:!1,transparent:!0})),f=.0085;return d.scale.set(a.width*f,a.height*f,1),d.renderOrder=10,d}function hv(i,t,e){const n=t.split(" "),s=[];let r="";for(const a of n){const o=r?r+" "+a:a;i.measureText(o).width>e&&r?(s.push(r),r=a):r=o}return r&&s.push(r),s}function uv(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}const yi=60,Nn=1;class dv{constructor(t){this.scene=t,this.placeMeshes=[],this.lamps=[],this.windowMats=[],this.zones=[{x:52,z:-11.6,w:10,d:3,solid:!0},{x:49,z:-48,w:18,d:13,solid:!1},{x:-1,z:-37,w:96,d:5,solid:!1}],this.buildLights(),this.buildGround(),this.buildPlaces(),this.buildProps(),this.buildGrid()}buildLights(){const t=this.scene;this.sky=new Bt("#9fd3ff"),t.background=this.sky.clone(),t.fog=new hl(this.sky.clone(),70,170),this.hemi=new j0("#dff1ff","#4c6b3c",.9),t.add(this.hemi),this.sun=new Q0("#fff4e0",2.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const e=this.sun.shadow.camera;e.left=-45,e.right=45,e.top=45,e.bottom=-45,e.near=1,e.far=160,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,t.add(this.sun,this.sun.target)}setTime(t,e){const n=(t-6)/12*Math.PI,s=Math.sin(n),r=$s.clamp(s*1.6+.25,0,1),a=$s.clamp(1-Math.abs(s)*3,0,1)*(s>-.3?1:0),o=new Bt("#9fd3ff"),c=new Bt("#1b2a5c"),l=new Bt("#f29a6b"),h=c.clone().lerp(o,r).lerp(l,a*.45);this.scene.background.copy(h),this.scene.fog.color.copy(h),this.sun.intensity=.55+r*1.8,this.sun.color.set(r<.2?"#9fb4ff":a>.3?"#ffc48a":"#fff4e0"),this.hemi.intensity=.75+r*.35,this.hemi.color.set(r>.3?"#dff1ff":"#7f93c9");const u=t/24*Math.PI*2,d=e?e.x:0,f=e?e.z:0;this.sun.position.set(d+Math.cos(u)*40,25+Math.max(s,.15)*50,f+Math.sin(u)*30-20),this.sun.target.position.set(d,0,f);const v=1-r;for(const _ of this.lamps)_.material.emissiveIntensity=v>.4?1.6:0;for(const _ of this.windowMats)_.emissiveIntensity=v>.4?.9:.05}buildGround(){const t=new Et(new ai(260,260),new ae({color:"#5f9b4c"}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,t.name="ground",this.scene.add(t),this.ground=t;const e=new ae({color:"#c9c3b6"}),n=new ae({color:"#8f8a80"}),s=(a,o,c,l)=>{const h=new Et(new le(c+.6,.06,l+.6),n);h.position.set(a,.02,o),h.receiveShadow=!0,this.scene.add(h);const u=new Et(new le(c,.08,l),e);u.position.set(a,.04,o),u.receiveShadow=!0,this.scene.add(u)};s(0,0,6,110),s(0,0,110,6),s(30,12,44,4),s(-1,-37,92,4);for(const a of pe){const[o,c]=a.door,l=a.pathZ!==void 0?a.pathZ:Math.sign(c)*2;Math.abs(c-l)>.5&&s(o,(c+l)/2,3,Math.abs(c-l))}const r=new Et(new ze(7,7,.1,32),new ae({color:"#d8d0c0"}));r.position.set(0,.06,0),r.receiveShadow=!0,this.scene.add(r)}windowTexture(t,e,n){const s=document.createElement("canvas");s.width=256,s.height=256;const r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.globalAlpha=.08,r.fillStyle="#000";for(let l=0;l<256;l+=16)r.fillRect(0,l,256,1);r.globalAlpha=1;const a=256/e,o=256/n;for(let l=0;l<e;l++)for(let h=0;h<n;h++)r.fillStyle="#23324a",r.fillRect(h*o+o*.22,l*a+a*.22,o*.56,a*.5),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(h*o+o*.22,l*a+a*.22,o*.56,a*.08);const c=new Bs(s);return c.colorSpace=He,c}emissiveWindows(t,e){const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,256,256);const r=256/t,a=256/e;for(let o=0;o<t;o++)for(let c=0;c<e;c++)Math.random()<.55&&(s.fillStyle="#ffd98a",s.fillRect(c*a+a*.22,o*r+r*.22,a*.56,r*.5));return new Bs(n)}signTexture(t,e,n="#ffffff"){const s=document.createElement("canvas");s.width=512,s.height=96;const r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.fillStyle=n,r.font="bold 54px Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(t.toUpperCase(),256,50,490);const a=new Bs(s);return a.colorSpace=He,a}buildPlaces(){for(const t of pe){const e=new Ge;e.position.set(t.x,0,t.z);const n=Math.max(1,Math.round(t.h/3.2)),s=Math.max(2,Math.round(t.w/3)),r=this.windowTexture(t.colour,n,s),a=this.emissiveWindows(n,s),o=new ae({map:r,emissive:"#ffd98a",emissiveMap:a,emissiveIntensity:.05});this.windowMats.push(o);const c=new ae({color:t.colour}),l=new Et(new le(t.w,t.h,t.d),[o,o,c,c,o,o]);l.position.y=t.h/2,l.castShadow=l.receiveShadow=!0,l.userData.place=t,e.add(l),this.placeMeshes.push(l);const h=new ae({color:t.roof});if(t.w<=12){const _=new Et(new ze(.01,t.w*.75,2.4,4,1),h);_.rotation.y=Math.PI/4,_.scale.set(1,1,t.d/t.w),_.position.y=t.h+1.2,_.castShadow=!0,_.userData.place=t,e.add(_),this.placeMeshes.push(_)}else{const _=new Et(new le(t.w+.4,.6,t.d+.4),h);_.position.y=t.h+.3,_.castShadow=!0,_.userData.place=t,e.add(_),this.placeMeshes.push(_);const m=new Et(new le(3,1.4,2.5),new ae({color:"#9aa0a6"}));m.position.set(t.w*.25,t.h+1.1,0),m.castShadow=!0,e.add(m)}const u=t.door[1]>t.z?1:-1,d=new Et(new le(2.2,2.8,.2),new ae({color:"#3a2a20"}));d.position.set(t.door[0]-t.x,1.4,u*(t.d/2+.05)),e.add(d);const f=new Et(new le(3.6,.2,1.4),new ae({color:t.roof}));f.position.set(t.door[0]-t.x,3.1,u*(t.d/2+.7)),f.castShadow=!0,e.add(f);const v=new Et(new ai(Math.min(t.w-1,8),1.5),new nn({map:this.signTexture(t.name,t.roof),side:wn}));v.position.set(t.door[0]-t.x,Math.min(t.h-.9,4.4),u*(t.d/2+.06)),u<0&&(v.rotation.y=Math.PI),e.add(v),t.marker=new C(t.door[0],0,t.door[1]),this.scene.add(e)}}buildProps(){const t=vl(7);this.treeSpots=[],this.foliage=[];const e=new ae({color:"#6b4528"}),n=["#3f7d3a","#4f9444","#2f6b34","#5c9e3c"].map(g=>new ae({color:g})),s=new ze(.22,.32,2.2,6),r=new ml(1.6,0),a=new pl(1.6,3.6,7),o=(g,y)=>{if(this.blockedAt(g,y,2.5)||Math.abs(g)<5||Math.abs(y)<5||this.zones.some(J=>Math.abs(g-J.x)<J.w/2+1.5&&Math.abs(y-J.z)<J.d/2+1.5))return;const N=new Ge,k=new Et(s,e);k.position.y=1.1,k.castShadow=!0,N.add(k);const z=t()<.35,K=new Et(z?a:r,n[Math.floor(t()*n.length)].clone());K.material.transparent=!0,this.foliage.push(K),K.position.y=z?3.6:3.1,K.castShadow=!0,K.rotation.y=t()*6;const H=.8+t()*.6;N.scale.setScalar(H),N.add(K),N.position.set(g,0,y),this.scene.add(N),this.treeSpots.push([g,y])};for(let g=-48;g<=48;g+=12)o(-6,g),o(6,g+6),o(g,-6),o(g+6,6);for(let g=0;g<70;g++)o((t()*2-1)*56,(t()*2-1)*56);const c=new ae({color:"#2b2f36"}),l=new ze(.08,.1,4,6),h=new Mn(.3,8,6),u=(g,y)=>{const N=new Et(l,c);N.position.set(g,2,y),N.castShadow=!0,this.scene.add(N);const k=new ae({color:"#fff3c4",emissive:"#ffd27a",emissiveIntensity:0}),z=new Et(h,k);z.position.set(g,4.1,y),this.scene.add(z),this.lamps.push(z)};for(let g=-45;g<=45;g+=15)u(3.6,g+3),u(g+3,-3.6);const d=new ae({color:"#7a5233"});for(let g=0;g<4;g++){const y=g*Math.PI/2+Math.PI/4,N=new Et(new le(2.2,.5,.7),d);N.position.set(Math.cos(y)*5.5,.35,Math.sin(y)*5.5),N.rotation.y=-y+Math.PI/2,N.castShadow=!0,this.scene.add(N)}const f=new Et(new ze(2.4,2.6,.7,24),new ae({color:"#b7b0a2"}));f.position.y=.4,f.castShadow=!0,this.scene.add(f);const v=new Et(new ze(2.1,2.1,.1,24),new ae({color:"#4fa3d9",emissive:"#1d4f73",emissiveIntensity:.3}));v.position.y=.72,this.scene.add(v),this.fountain={x:0,z:0,r:2.8};const _=new Ge,m=new ae({color:"#c8102e"}),p=new ae({color:"#1b2433",emissive:"#ffd98a",emissiveIntensity:.05});this.windowMats.push(p);const S=new Et(new le(9.5,4,2.6),m);S.position.y=2.3,S.castShadow=!0,_.add(S);for(const g of[1.9,3.5]){const y=new Et(new le(9.6,.8,2.65),p);y.position.y=g,_.add(y)}const M=new ze(.5,.5,2.7,12),w=new ae({color:"#111"});for(const g of[-3.2,3.2]){const y=new Et(M,w);y.rotation.x=Math.PI/2,y.position.set(g,.5,0),_.add(y)}const L=new Et(new ai(2.4,.5),new nn({map:this.signTexture("Town centre","#111","#ffb000")}));L.position.set(0,4.1,1.31),_.add(L),_.position.set(52,0,-11.6),this.scene.add(_);const T=new Et(new le(16,.06,11),new ae({color:"#3f9a4a"}));T.position.set(49,.03,-48),T.receiveShadow=!0,this.scene.add(T);const A=new nn({color:"#f4f4f4"}),P=(g,y,N,k)=>{const z=new Et(new le(N,.07,k),A);z.position.set(g,.05,y),this.scene.add(z)};P(49,-53.4,15.4,.12),P(49,-42.6,15.4,.12),P(41.3,-48,.12,10.9),P(56.7,-48,.12,10.9),P(49,-48,.12,10.9);const V=new ae({color:"#ffffff"});for(const g of[41.3,56.7]){for(const N of[-49.3,-46.7]){const k=new Et(new ze(.08,.08,1.6),V);k.position.set(g,.8,N),this.scene.add(k)}const y=new Et(new le(.16,.16,2.8),V);y.position.set(g,1.6,-48),this.scene.add(y)}}buildGrid(){const t=Math.round(yi*2/Nn);this.n=t,this.blocked=new Uint8Array(t*t);const e=(s,r,a,o)=>{for(let c=r;c<=o;c+=Nn*.5)for(let l=s;l<=a;l+=Nn*.5){const[h,u]=this.cell(l,c);h>=0&&u>=0&&h<t&&u<t&&(this.blocked[u*t+h]=1)}},n=.7;for(const s of pe)e(s.x-s.w/2-n,s.z-s.d/2-n,s.x+s.w/2+n,s.z+s.d/2+n);for(const[s,r]of this.treeSpots)e(s-.6,r-.6,s+.6,r+.6);e(-this.fountain.r,-this.fountain.r,this.fountain.r,this.fountain.r);for(const s of this.zones)s.solid&&e(s.x-s.w/2-n,s.z-s.d/2-n,s.x+s.w/2+n,s.z+s.d/2+n);for(const s of pe){const[r,a]=this.cell(s.door[0],s.door[1]);r>=0&&a>=0&&(this.blocked[a*t+r]=0)}}cell(t,e){return[Math.floor((t+yi)/Nn),Math.floor((e+yi)/Nn)]}cellCentre(t,e){return[t*Nn-yi+Nn/2,e*Nn-yi+Nn/2]}isBlocked(t,e){return t<0||e<0||t>=this.n||e>=this.n||this.blocked[e*this.n+t]===1}blockedAt(t,e,n){for(const s of pe)if(Math.abs(t-s.x)<s.w/2+n&&Math.abs(e-s.z)<s.d/2+n||Math.hypot(t-s.door[0],e-s.door[1])<4)return!0;return!1}collides(t,e,n=.45){for(const s of pe)if(Math.abs(t-s.x)<s.w/2+n&&Math.abs(e-s.z)<s.d/2+n)return!0;if(Math.hypot(t-this.fountain.x,e-this.fountain.z)<this.fountain.r+n)return!0;for(const s of this.zones)if(s.solid&&Math.abs(t-s.x)<s.w/2+n&&Math.abs(e-s.z)<s.d/2+n)return!0;return Math.abs(t)>yi-1||Math.abs(e)>yi-1}}function vl(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const xi=.5,fv={lecture:1e3,library:1250,canteen:1500,halls:1750,su:2e3,degesh:2250},$c=["#d93636","#262626","#34995a","#f2bf33","#8c59bf","#e6e6e6","#f2802a","#4cb3d9"],ja={},Ja=(i,t={})=>{const e=i+JSON.stringify(t);return ja[e]||(ja[e]=new ae({color:i,...t}))};class pv{constructor(t,e,n){this.id=e,this.place=n,this.ox=fv[e],this.group=new Ge,this.group.position.set(this.ox,0,0),this.group.visible=!1,t.add(this.group),this.rects=[],this.gates=[],this.hotspots=[],this.placeMeshes=[],this.foliage=[],this.npcs=[],this.seats=[];const s=qh[e];this.W=s.W,this.D=s.D,this.floor(s.floor||"#cfc6b4"),s.make(this),this.hotspot({id:"exit",kind:"exit",x:0,z:this.D/2-1.2,label:"Exit",icon:"🚪"}),this.buildGrid()}floor(t){const e=new Et(new le(this.W,.1,this.D),Ja(t));e.position.y=-.05,e.receiveShadow=!0,this.group.add(e),this.ground=e;const n=4,s=.4,r=this.W,a=this.D;this.box(r+s*2,n,s,"#e9e4da",0,-a/2-s/2,{solid:!1}),this.box(s,n,a,"#e2ddd2",-r/2-s/2,0,{solid:!1}),this.box(s,n,a,"#e2ddd2",r/2+s/2,0,{solid:!1}),this.box(r/2-1.8,.6,s,"#d8d2c6",-r/4-.9,a/2+s/2,{solid:!1}),this.box(r/2-1.8,.6,s,"#d8d2c6",r/4+.9,a/2+s/2,{solid:!1}),this.box(3,.02,1.6,"#3a3f4a",0,a/2-.9,{solid:!1,y:.01})}box(t,e,n,s,r,a,o={}){const c=new Et(new le(t,e,n),o.material||Ja(s,o.emissive?{emissive:o.emissive,emissiveIntensity:o.ei??.6}:{}));return c.position.set(r,(o.y??0)+e/2,a),c.castShadow=o.shadow!==!1,c.receiveShadow=!0,o.rotY&&(c.rotation.y=o.rotY),this.group.add(c),o.solid!==!1&&this.rects.push({x0:r-t/2,x1:r+t/2,z0:a-n/2,z1:a+n/2}),c}cyl(t,e,n,s,r,a={}){const o=new Et(new ze(t,t,e,20),Ja(n));return o.position.set(s,(a.y??0)+e/2,r),o.castShadow=!0,o.receiveShadow=!0,this.group.add(o),a.solid!==!1&&this.rects.push({x0:s-t,x1:s+t,z0:r-t,z1:r+t}),o}glassWall(t,e,n){const s=n-e,r=(e+n)/2;this.box(s,.9,.25,"#9aa3ad",r,t);const a=new Et(new le(s,1.8,.08),new ae({color:"#bfe3ff",transparent:!0,opacity:.25,depthWrite:!1}));a.position.set(r,1.8,t),this.group.add(a)}cardGate(t,e=-2.6,n=2.6){this.glassWall(t,-this.W/2,e),this.glassWall(t,n,this.W/2);const s=3,r=(n-e)/s,a=[];for(let o=0;o<=s;o++){const c=e+o*r;this.box(.3,1.05,1.2,"#5b6370",c,t,{solid:!1}),this.box(.18,.06,.3,"#111",c,t+.4,{y:1.06,solid:!1,emissive:"#2747ff",ei:1})}for(let o=0;o<s;o++){const c=new Ge;c.position.set(e+o*r+.15,.85,t);const l=new Et(new le(r-.3,.12,.12),new ae({color:"#e5484d",emissive:"#e5484d",emissiveIntensity:.3}));l.position.x=(r-.3)/2,c.add(l),this.group.add(c),a.push({pivot:c,bar:l})}this.gates.push({z:t,x0:e,x1:n,open:!1,bars:a,t:0}),this.rects.push({x0:-this.W/2,x1:e,z0:t-.3,z1:t+.3}),this.rects.push({x0:n,x1:this.W/2,z0:t-.3,z1:t+.3})}hotspot(t){this.hotspots.push(t);const e=new Et(new na(.45,.7,28),new nn({color:t.kind==="exit"?"#ffffff":"#ffcf3d",transparent:!0,opacity:.85,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.set(t.x,.04,t.z),this.group.add(e);const n=Xs(`${t.icon||""} ${t.label}`.trim(),{size:26,bg:t.kind==="exit"?"rgba(10,14,30,0.8)":"rgba(255,207,61,0.92)",fg:t.kind==="exit"?"#fff":"#1a1300"});n.position.set(t.x,2.1,t.z),this.group.add(n);const s=new Et(new ze(.9,.9,2.2,10),new nn({visible:!1}));s.position.set(t.x,1.1,t.z),s.userData.hotspot=t,this.group.add(s),this.placeMeshes.push(s),t.ring=e,t.labelSprite=n}npc(t,e,n={}){const s=this.rng||(this.rng=vl(this.ox)),r=n.look||{skin:ki[Math.floor(s()*ki.length)],hair:Ri[Math.floor(s()*4)],hairStyle:Math.floor(s()*4),suit:n.suit||$c[Math.floor(s()*$c.length)],piping:"#f0f0f0",trousers:["#26304a","#3b3b3b","#5a4a3a"][Math.floor(s()*3)]},a=ia(r);a.position.set(t,0,e),a.rotation.y=n.face??Math.PI,a.sitting=!!n.sit,this.group.add(a);const o={c:a,kind:n.kind||"idle",x:t,z:e,phase:s()*6,speed:0};return this.npcs.push(o),!n.sit&&!n.walk&&this.rects.push({x0:t-.35,x1:t+.35,z0:e-.35,z1:e+.35}),o}screen(t,e,n,s,r,a=0){const o=document.createElement("canvas");o.width=1024,o.height=Math.round(1024*e/t);const c=new Bs(o);c.colorSpace=He;const l=new Et(new ai(t,e),new nn({map:c}));return l.position.set(n,s,r),l.rotation.y=a,this.group.add(l),{mesh:l,draw:(u,d=[],f="#f5f7ff",v="#14183a")=>{const _=o.getContext("2d");_.fillStyle=f,_.fillRect(0,0,o.width,o.height),_.fillStyle="#2747ff",_.fillRect(0,0,o.width,18),_.fillStyle=v,_.textAlign="center",_.font="bold 64px Arial",_.fillText(u,o.width/2,120,o.width-60),_.font="42px Arial",d.forEach((m,p)=>_.fillText(m,o.width/2,210+p*64,o.width-80)),c.needsUpdate=!0}}}buildGrid(){this.n=Math.ceil(Math.max(this.W,this.D)/xi)+2,this.blocked=new Uint8Array(this.n*this.n);const t=.35;for(let e=0;e<this.n;e++)for(let n=0;n<this.n;n++){const[s,r]=this.cellCentre(n,e);this.collides(s,r,t)&&(this.blocked[e*this.n+n]=1)}}cell(t,e){return[Math.floor((t-this.ox+this.W/2)/xi),Math.floor((e+this.D/2)/xi)]}cellCentre(t,e){return[t*xi-this.W/2+xi/2+this.ox,e*xi-this.D/2+xi/2]}isBlocked(t,e){return t<0||e<0||t>=this.n||e>=this.n||this.blocked[e*this.n+t]===1}collides(t,e,n=.45){const s=t-this.ox;if(Math.abs(s)>this.W/2-n||e<-this.D/2+n||e>this.D/2-n)return!0;for(const r of this.rects)if(s>r.x0-n&&s<r.x1+n&&e>r.z0-n&&e<r.z1+n)return!0;for(const r of this.gates)if(!r.open&&s>r.x0-n&&s<r.x1+n&&Math.abs(e-r.z)<.3+n)return!0;return!1}get gate(){return this.gates[0]||null}behindGate(t){const e=this.gate;return!!e&&!e.open&&t<e.z}openGates(t=!0,e=null){for(const n of this.gates)n.open=t,n.from=e===null?null:e>n.z?"out":"in",n.openedAt=performance.now();this.buildGrid()}sideOf(t){const e=this.gate;return e?t>e.z?"out":"in":"out"}toWorld(t){return[t.x+this.ox,t.z]}get entrance(){return[this.ox,this.D/2-3.4]}show(t){this.group.visible=t,t||this.openGates(!1)}update(t,e,n){const s=this.gate;if(s&&s.open&&n){const r=this.sideOf(n.z),a=Math.abs(n.z-s.z);(s.from&&r!==s.from&&a>1.1||e-s.openedAt>25e3)&&this.openGates(!1)}for(const r of this.gates){r.t+=((r.open?1:0)-r.t)*Math.min(1,t*8);for(const a of r.bars)a.pivot.rotation.z=r.t*1.45,a.bar.material.color.set(r.open?"#39d98a":"#e5484d"),a.bar.material.emissive.set(r.open?"#39d98a":"#e5484d")}for(const r of this.npcs)if(r.kind==="lecturer"){r.phase+=t*.5;const a=r.x+Math.sin(r.phase)*3.5,o=a-r.c.position.x;r.c.position.x=a,r.c.rotation.y=Math.abs(o)>.002?(o>0?Math.PI/2:-Math.PI/2)*.6:0,r.c.animate(t,Math.abs(o)/Math.max(t,.016))}else r.kind==="dance"?(r.phase+=t*6,r.c.animate(t,3),r.c.position.y=Math.abs(Math.sin(r.phase))*.25,r.c.rotation.y+=t*.8):r.c.animate(t,0);for(const r of this.hotspots){const a=n?Math.hypot(n.x-(r.x+this.ox),n.z-r.z):99;r.labelSprite.position.y=2.1+Math.sin(e/400+r.x)*.08,r.labelSprite.material.opacity=a<14?1:.55,r.ring.material.opacity=.55+Math.sin(e/300)*.3}this.lights&&this.lights(t,e)}}const qh={lecture:{W:28,D:30,floor:"#b9b2a4",make(i){var e;i.box(5,1.1,1.4,"#7a5233",-9,9.5),i.npc(-9,8.3,{face:0,suit:"#1f2a44"}),i.box(1.3,2.2,1,"#c8102e",11.6,10,{}),i.box(.08,1.4,2.6,"#f4efe2",-13.9,10,{y:.9,solid:!1}),i.hotspot({id:"vending",x:11.6,z:11.6,label:"Vending machine",icon:"🥤",actions:["Vending"]}),i.hotspot({id:"board",kind:"board",x:-12.4,z:11.8,label:"Timetable",icon:"📋"}),i.cardGate(6),i.hotspot({id:"card",kind:"card",x:0,z:7.6,label:"Tap in",icon:"💳"}),i.hotspot({id:"cardout",kind:"cardout",x:0,z:4.5,label:"Tap out",icon:"💳"}),i.box(.35,1.2,.35,"#2b2f36",3.6,4.6),i.box(.3,.05,.25,"#111",3.6,4.6,{y:1.2,solid:!1,emissive:"#39d98a",ei:1}),i.hotspot({id:"register",kind:"register",x:3.6,z:3.75,label:"Register attendance",icon:"✅"}),i.box(20,.25,4,"#6b5440",0,-12.6,{solid:!1,shadow:!1}),i.box(1.2,1.2,.8,"#4a3624",6,-11.2),i.slides=i.screen(12,5.2,0,2.9,-14.75),i.slides.draw("Lecture Theatre 1",["Next lecture: check the Uni app","Please take a seat"],"#f5f7ff"),i.lecturer=i.npc(-1,-11.6,{face:0,kind:"lecturer",suit:"#3b3b3b",walk:!0});const t=[-7,-4,-1,2];for(const n of t)for(const s of[-1,1]){const r=s*6.2;i.box(10,.78,.5,"#8a6a4a",r,n),i.box(10,.45,.45,"#5c4430",r,n+.8);for(let a=0;a<8;a++){const o=r-4.4+a*1.25;if(n===-1&&s===-1&&a===7){i.seats.push([o,n+.8]);continue}(((e=i.rng)==null?void 0:e.call(i))<.45||!i.rng&&a%2)&&i.npc(o,n+.85,{sit:!0,face:Math.PI})}}i.hotspot({id:"seat",kind:"seat",x:0,z:-.2,label:"Take a seat",icon:"🪑",actions:["Lecture"]})}},library:{W:26,D:24,floor:"#8f7b63",make(i){i.cardGate(5),i.hotspot({id:"card",kind:"card",x:0,z:6.6,label:"Tap in",icon:"💳"}),i.hotspot({id:"cardout",kind:"cardout",x:0,z:3.4,label:"Tap out",icon:"💳"}),i.box(.7,1.4,.5,"#2747ff",-3.4,2.4),i.box(.5,.35,.05,"#111",-3.4,2.67,{y:1,solid:!1,emissive:"#5b8cff",ei:1}),i.hotspot({id:"kiosk",kind:"kiosk",x:-3.4,z:3.5,label:"Borrow / return books",icon:"📖"});const t=["#c8102e","#2747ff","#1f9d63","#f2b630","#8c59bf","#e6e6e6"];for(const e of[-10.4,-7.6])for(const n of[-7.5,7.5]){i.box(9,2.6,.8,"#5a3d27",n,e);for(let s=0;s<18;s++)i.box(.35,.5+s%3*.08,.6,t[s%t.length],n-4.2+s*.5,e+.12,{y:1.9,solid:!1,shadow:!1})}for(const[e,n]of[[-8,-2.5],[-8,1.2],[8,-2.5]])i.box(4.4,.8,1.4,"#a07850",e,n),i.box(.15,.6,.15,"#222",e-1.6,n,{y:.8,solid:!1}),i.box(.5,.12,.3,"#ffe6a3",e-1.6,n,{y:1.4,solid:!1,emissive:"#ffd27a",ei:1}),i.npc(e+.8,n-1.1,{sit:!0,face:0});i.hotspot({id:"desk",x:-4.5,z:-.6,label:"Find a desk",icon:"📚",actions:["LibraryStudy","Coursework","Revise"],blurb:"Quiet zone. Study, coursework and revision."}),i.box(4,1.1,1.2,"#2b2f36",8,1.6),i.npc(8,.6,{face:0,suit:"#3d7bd9"}),i.hotspot({id:"help",x:8,z:3.1,label:"Help desk",icon:"🙋",actions:["LibraryJob"],blurb:"The library always needs an extra pair of hands."})}},canteen:{W:26,D:20,floor:"#d7d0c0",make(i){i.box(14,1,1.4,"#9aa0a6",-3,-7.6);const t=["#e0a030","#c8102e","#f2d966","#4f9444","#a0522d","#f5f5f5"];for(let n=0;n<10;n++)i.box(1,.12,.8,t[n%t.length],-9.2+n*1.3,-7.6,{y:1,solid:!1,shadow:!1});for(const n of[-8,-3,2])i.npc(n,-8.8,{face:0,suit:"#f4f4f4"});i.screen(7,2.2,-3,3.1,-9.75).draw("TODAY'S MENU",["Breakfast 7-11 · Full English £3.50","Lunch 11-15 · Jollof & chicken £4.50","Dinner 17-21 · Pasta bake £4.00"],"#14183a","#ffcf3d"),i.hotspot({id:"counter",x:-3,z:-5.8,label:"Food counter",icon:"🍛",actions:["CanteenBreakfast","CanteenLunch","CanteenDinner"],blurb:"Hot food three times a day."}),i.box(1.8,2.6,.2,"#6b5440",9.5,-9.8,{solid:!1}),i.hotspot({id:"kitchen",x:9.5,z:-8.2,label:"Kitchen (shifts)",icon:"👨‍🍳",actions:["CanteenShift"],blurb:"Staff only. Shifts pay £45."});for(const n of[-8,-3,2,7])for(const s of[-1.5,3.5])i.cyl(.95,.75,"#efe8d8",n,s),(n+s)%2&&(i.npc(n,s-1.3,{sit:!0,face:0}),i.npc(n,s+1.3,{sit:!0,face:Math.PI}))}},halls:{W:20,D:16,floor:"#b48a62",make(i){i.box(6.5,.02,5,"#2747ff",-5.5,-4,{solid:!1,y:.01}),i.box(2.2,.6,3.8,"#f4f4f4",-7.6,-5),i.box(2.2,.25,.8,"#ffffff",-7.6,-6.5,{y:.6,solid:!1}),i.box(2.2,.15,2.6,"#1a38d9",-7.6,-4.4,{y:.6,solid:!1}),i.box(2.6,.8,1.1,"#8a6a4a",-3.4,-7.2),i.box(.9,.5,.1,"#111",-3.4,-7.4,{y:.8,solid:!1,emissive:"#5b8cff",ei:.8}),i.box(1.8,2.4,1,"#6b4528",-9,.2),i.hotspot({id:"bed",x:-5.4,z:-4.6,label:"Bed",icon:"🛏️",actions:["Sleep"],blurb:"Your bed. Sleep after 20:00 (or when exhausted)."}),i.hotspot({id:"wardrobe",kind:"wardrobe",x:-7.4,z:.6,label:"Wardrobe",icon:"👕"}),i.box(6,1,1.2,"#d9d2bf",6,-7.2),i.box(.9,1.9,1,"#e8e8e8",9.2,-7.2),i.box(3,.8,1.6,"#a07850",5,-2.2),i.npc(3,-2.2,{face:Math.PI/2}),i.npc(7,-2.2,{face:-Math.PI/2}),i.hotspot({id:"kitchen",x:5,z:.2,label:"Flat kitchen",icon:"🎉",actions:["HostParty"],blurb:"Flat 12 kitchen. Party HQ after 20:00."}),i.box(.08,1.2,1.8,"#f4efe2",9.85,3.5,{y:1,solid:!1}),i.hotspot({id:"notices",x:8.6,z:3.5,label:"Notices",icon:"📌",actions:["Housing"],blurb:"Accommodation notices and the rent office number."})}},su:{W:24,D:20,floor:"#2c2140",make(i){i.box(11,1.15,1.3,"#4a2e1f",-5.5,-7.2),i.box(11,2.2,.4,"#2b1a12",-5.5,-9.6,{solid:!1});for(let n=0;n<12;n++)i.box(.2,.5,.2,["#39d98a","#ffcf3d","#ff5d6c"][n%3],-10.5+n*.9,-9.4,{y:1.3,solid:!1,emissive:"#ffffff",ei:.2,shadow:!1});i.npc(-6,-8.4,{face:0,suit:"#121214"}),i.hotspot({id:"bar",x:-5.5,z:-5.4,label:"SU bar",icon:"🍻",actions:["SUHangout"],blurb:"Drinks, music and your whole year group."});const t=[];for(let n=0;n<5;n++)for(let s=0;s<4;s++){const r=new ae({color:"#222",emissive:"#ff4f7b",emissiveIntensity:.4}),a=new Et(new le(1.5,.05,1.5),r);a.position.set(3.5+n*1.6,.03,-7+s*1.6),i.group.add(a),t.push(a)}for(const[n,s]of[[5,-6],[7.5,-4.5],[9,-6.5],[6,-3]])i.npc(n,s,{kind:"dance",walk:!0});const e=["#ff4f7b","#2747ff","#39d98a","#ffcf3d","#8a3dff"];i.lights=(n,s)=>t.forEach((r,a)=>r.material.emissive.set(e[(a+Math.floor(s/450))%e.length])),i.box(3.6,.9,1.2,"#2747ff",7,3.5),i.npc(7,2.3,{face:0,suit:"#ffcf3d"}),i.hotspot({id:"stall",x:7,z:5.2,label:"Societies stall",icon:"🎭",actions:["JoinSociety"],blurb:"Afrobeats Dance, Gaming, Debate, Football and 40 more."});for(const n of[-9,-5])i.box(2.6,.8,1.2,"#6a3fd1",n,2),i.npc(n,3.1,{sit:!0,face:Math.PI})}}};qh.degesh={W:22,D:16,floor:"#1c1c24",make(i){i.screen(8,1.6,0,3.2,-7.75).draw("DEGESH",["Muted Chaos · campus pop-up"],"#0b0b10","#ffcf3d"),$o.forEach((n,s)=>{const r=-8.4+s*4.2,a=-4.6;i.box(.08,1.9,.08,"#888",r-1.4,a,{solid:!1}),i.box(.08,1.9,.08,"#888",r+1.4,a,{solid:!1}),i.box(2.9,.06,.06,"#aaa",r,a,{y:1.85,solid:!1});const o=pn.filter(h=>(h.cat||"track")===n.id);o.forEach((h,u)=>i.box(.42,n.id==="cap"||n.id==="shoes"?.3:.9,.5,h.suit,r-1.1+u*(2.2/Math.max(1,o.length-1)),a,{y:n.id==="cap"||n.id==="shoes"?1.3:.9,solid:!1})),i.rects.push({x0:r-1.5,x1:r+1.5,z0:a-.4,z1:a+.4});const c=o[1]||o[0],l={skin:"#e8e8e8",hair:"#e8e8e8",hairStyle:3,suit:"#3a3a44",piping:"#ffffff",top:"track",cap:null,shoes:null};n.id==="cap"?l.cap=c.suit:n.id==="shoes"?l.shoes=c.suit:(l.suit=c.suit,l.piping=c.piping||"#fff",l.top=n.id),i.npc(r,a+1,{look:l,face:0}),i.hotspot({id:"rack-"+n.id,kind:"shop",cat:n.id,x:r,z:a+2.4,label:n.name,icon:n.icon})}),i.box(4,1.1,1.2,"#ffcf3d",7,3.6),i.npc(7,2.6,{face:0,look:{skin:"#734a30",hair:"#141010",hairStyle:1,suit:"#121214",piping:"#ffcf3d",top:"hoodie",cap:"#1a38d9",shoes:"#fafafa"}}),i.hotspot({id:"staff",x:7,z:5.2,label:"Staff counter",icon:"💼",actions:["DegeshShift","TrainerFlip"],blurb:"Work a shift on the floor, or flip trainers on the resale table."}),i.box(.1,2.2,1.6,"#bfe3ff",-10.9,3,{solid:!1,emissive:"#9fd3ff",ei:.35}),i.hotspot({id:"mirror",kind:"wardrobe",x:-9.6,z:3,label:"Mirror (your wardrobe)",icon:"🪞"});const e=new nn({color:"#ffcf3d",transparent:!0,opacity:.12,depthWrite:!1});for(let n=0;n<5;n++){const s=new Et(new ta(1.6,24),e);s.rotation.x=-Math.PI/2,s.position.set(-8.4+n*4.2,.02,-2.6),i.group.add(s)}}};const Rr="freshers_web_save_v1",mv=30,gv=12,Ds=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],kt=i=>(i<0?"-":"")+"£"+(Math.abs(i)/100).toFixed(2),Is=(i,t,e)=>Math.max(t,Math.min(e,i)),oe=i=>i[Math.floor(Math.random()*i.length)],Xc=4,Yc={mum:{name:"Mum ❤️",icon:"👩🏾"},flat:{name:"Flat 12 group chat",icon:"🏠"},uni:{name:"Uni Portal",icon:"🎓"}};class Kh{constructor(){this.listeners={},this.paused=!0,this.fastForward=!1,this.asleep=!1,this.state=null}on(t,e){var n;((n=this.listeners)[t]||(n[t]=[])).push(e)}emit(t,...e){(this.listeners[t]||[]).forEach(n=>n(...e))}notify(t,e="info"){this.emit("notify",t,e)}static hasSave(){try{return!!localStorage.getItem(Rr)}catch{return!1}}newGame(t){this.state={v:1,name:t.name,look:t.look,outfit:"royal",owned:["royal"],day:1,hour:8,money:nv,stats:{grades:55,energy:90,rep:10,stress:15},heat:0,housing:0,businesses:[],mission:{i:0,step:0,progress:0},attended:{},perDay:{},incomeToday:{},chatted:{},ledger:[],gameOver:!1,pos:null},this.migrate(this.state),this.state.v=Xc,this.apply("LoanDrop",Cr,"Student loan, term 1"),this.notify(`Your student loan landed: +${kt(Cr)}`,"money"),this.quietMsgs=!0,this.message("mum","Mum","Have you settled in? Text me back when you see this ❤️"),this.message("flat","Priya","Welcome to Flat 12! Kitchen rota is on the fridge 🙃"),this.seedFeed(),this.message("uni","Uni Portal","Welcome to term 1. Your timetable, coursework and exams are in the Uni app. Exams are in week 4."),this.quietMsgs=!1,this.snapshotDay(),this.save(!0),this.emit("changed"),this.emit("mission")}load(){try{const t=JSON.parse(localStorage.getItem(Rr));return!t||!(t.v>=1)?!1:(t.v===1&&t.mission.i>=1&&(t.mission.i+=1),t.v<3&&t.mission.i>=iv&&(t.mission.i+=1),t.v<4&&t.mission.i>=sv&&(t.mission.i+=1),this.migrate(t),t.v=Xc,this.state=t,t.feed.length||this.seedFeed(),this.snapshotDay(),this.emit("changed"),this.emit("mission"),!0)}catch{return!1}}migrate(t){var e,n,s,r;t.friends||(t.friends={}),t.feed||(t.feed=[]),t.threads||(t.threads={}),t.flags||(t.flags={}),t.uni||(t.uni={assign:{},marks:[],held:0,attended:0,revision:0}),(e=t.uni).assign||(e.assign={}),(n=t.uni).marks||(n.marks=[]),t.partner===void 0&&(t.partner=null),t.calls||(t.calls=[]),t.cap===void 0&&(t.cap=null),t.shoes===void 0&&(t.shoes=null),t.loans||(t.loans=[]),(s=t.uni).log||(s.log=[]),(r=t.uni).register||(r.register={})}save(t=!1){try{localStorage.setItem(Rr,JSON.stringify(this.state))}catch{}t||this.notify("Game saved")}wipe(){try{localStorage.removeItem(Rr)}catch{}}get s(){return this.state}get weekdayIndex(){return(this.s.day-1)%7+1}get weekday(){return Ds[this.weekdayIndex-1]}get week(){return Math.floor((this.s.day-1)/7)+1}get timeText(){const t=Math.floor(this.s.hour),e=Math.floor((this.s.hour-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}get term(){return Math.floor((this.s.day-1)/qa)+1}get dayInTerm(){return(this.s.day-1)%qa+1}get weekInTerm(){return Math.floor((this.dayInTerm-1)/7)+1}get examWeek(){return this.weekInTerm===4}dayLabel(t){const e=(this.term-1)*qa+t;return`${Ds[(e-1)%7].slice(0,3)} (day ${e})`}get period(){const t=this.s.hour;return t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night"}tick(t){if(!this.state||this.paused||this.s.gameOver)return;const e=this.fastForward?gv:1;this.advance(t*e/mv)}advance(t){let e=t;for(;e>1e-9&&!this.s.gameOver;){const n=Math.floor(this.s.hour+1e-9)+1,s=n-this.s.hour;e>=s-1e-9?(this.s.hour=n,e-=s,this.onHour()):(this.s.hour+=e,e=0)}this.emit("time")}onHour(){this.s.hour>=24&&(this.s.hour-=24,this.s.day+=1,this.onNewDay());const t=this.s.hour;if(this.asleep||(this.change("energy",-2.5,!0),this.change("stress",.6,!0)),this.s.heat>0){const e=this.heatLevel;this.s.heat=Math.max(0,this.s.heat-(this.asleep?6:3)),this.heatLevel<e&&(this.heatLevel===1&&this.notify("Security have stopped watching you."),this.heatLevel===0&&this.notify("Things have cooled off."))}if(this.examWeek)for(const e of us){const n=`${this.term}:exam:${e.module}`;e.wd===this.weekdayIndex&&t===e.start+e.hours&&!this.s.uni.assign[n]&&(this.s.uni.assign[n]={done:!0,mark:0},this.s.uni.marks.push({term:this.term,title:`${e.module} exam`,mark:0}),this.change("grades",-6,!0),this.notify(`You missed your ${e.module} exam. 0%. Grades -6`,"bad"),this.message("uni","Uni Portal",`You did not attend the ${e.module} exam. Mark recorded: 0%.`))}else for(const e of hs)e.day===this.weekdayIndex&&t===e.start+e.hours&&(this.s.uni.held++,this.s.attended[this.lectureKey(e)]?this.s.uni.attended++:(this.change("grades",-6,!0),this.notify(`You missed ${e.module}. Grades -6`,"bad")));this.hourlyMessages(t),this.checkLimits(),this.emit("changed")}onNewDay(){if(this.s.perDay={},this.s.incomeToday={},this.weekdayIndex===1){const n=zn[this.s.housing].rent;this.apply("Rent",n,"Weekly rent")?this.notify(`Rent paid: -${kt(n)}`,"money"):this.notify("You couldn't pay rent. The landlord is not happy.","bad")}let t=0;for(const n of this.s.businesses){const s=ks.find(r=>r.id===n);s&&this.apply("Business",s.perDay,s.name)&&(t+=s.perDay)}t>0&&this.notify(`Your businesses made ${kt(t)} overnight`,"money");const e=this.s;if(this.uniNewDay(),this.loanNewDay(),e.partner){const n=e.partner;n.lastSeen!==void 0&&e.day-n.lastSeen>2&&(n.bond=Math.max(0,n.bond-4)),n.bond<=0&&(this.message("partner",n.name,"I don't think this is working. We barely talk. Let's just be friends."),this.notify(`${n.name} broke up with you. Keep in touch next time.`,"bad"),e.friends[n.name]=40,e.partner=null,this.change("stress",15,!0))}for(let n=0;n<2;n++)this.addPost(oe(Yo),oe(lv),5+Math.floor(Math.random()*60))}assignKey(t){return`${this.term}:${t.id}`}assignState(t){var e,n;return(e=this.s.uni.assign)[n=this.assignKey(t)]||(e[n]={work:0,done:!1,mark:null})}openAssignments(){const t=this.dayInTerm;return zr.filter(e=>e.set<=t&&t<=e.due&&!this.assignState(e).done).sort((e,n)=>e.due-n.due)}currentExam(){return this.examWeek&&us.find(t=>t.wd===this.weekdayIndex&&this.s.hour>=t.start&&this.s.hour<t.start+t.hours)||null}examKey(t){return`${this.term}:exam:${t.module}`}uniNewDay(){const t=this.dayInTerm,e=this.s;t===1&&e.day>1&&this.endTerm();for(const n of zr){const s=this.assignState(n);t===n.set&&this.message("uni","Uni Portal",`New coursework: ${n.title} (${n.module}). Due ${this.dayLabel(n.due)} 23:59. Work on it in the Library, then submit in the Uni app.`),t===n.due-2&&!s.done&&this.message("uni","Uni Portal",`Reminder: ${n.title} is due in 2 days. Progress ${Math.min(s.work,n.work)}/${n.work}.`),t===n.due+1&&!s.done&&(s.done=!0,s.mark=0,e.uni.marks.push({term:this.term,title:n.title,mark:0}),this.change("grades",-5,!0),this.notify(`You missed the deadline for ${n.title}. 0%. Grades -5`,"bad"),this.message("uni","Uni Portal",`${n.title} was not submitted. Mark recorded: 0%.`))}t===15&&this.message("uni","Uni Portal","Exam timetable is out: Statistics Mon 10:00, Academic Writing Tue 10:00, Intro to Uni Life Wed 14:00, all in the Sports Hall in week 4. Revision is open in the Library."),t===21&&this.message("uni","Uni Portal","Exams start tomorrow. Good luck! Sports Hall, bring your student card.")}submit(t){const e=zr.find(r=>r.id===t);if(!e||!this.openAssignments().includes(e))return!1;const n=this.assignState(e);if(n.work<e.work)return this.notify(`Not finished: ${n.work}/${e.work} sessions done. Work on it in the Library.`,"bad"),!1;const s=Math.round(Is(36+this.s.stats.grades*.32+(n.work-e.work)*4+Math.random()*12,20,95));return n.done=!0,n.mark=s,this.s.uni.marks.push({term:this.term,title:e.title,mark:s}),this.change("grades",Math.round((s-50)/6)+3,!0),this.notify(`Submitted ${e.title}. Mark: ${s}% (${Fn(s)})`,"good"),this.message("uni","Uni Portal",`Your mark for ${e.title}: ${s}% (${Fn(s)}).`),this.completed("Submit"),this.emit("changed"),!0}endTerm(){var a;const t=this.s,e=this.term-1,n=t.uni.marks.filter(o=>o.term===e),s=n.length?Math.round(n.reduce((o,c)=>o+c.mark,0)/n.length):0,r=t.uni.held?Math.round(t.uni.attended/t.uni.held*100):100;if(this.emit("termreport",{term:e,marks:n,avg:s,cls:Fn(s),attendance:r}),this.message("uni","Uni Portal",`Term ${e} results: average ${s}% (${Fn(s)}). Attendance ${r}%. Term ${this.term} starts today.`),e%Ya===0){const o=e/Ya,c=t.uni.marks.filter(h=>h.term>e-Ya),l=c.length?Math.round(c.reduce((h,u)=>h+u.mark,0)/c.length):0;this.emit("yearreport",{year:o,avg:l,cls:Fn(l),money:t.money,worth:this.netWorth,rep:t.stats.rep,businesses:t.businesses.length,friends:Object.keys(t.friends).length,partner:((a=t.partner)==null?void 0:a.name)||null,missions:t.mission.i,outfits:t.owned.length}),this.completed("Year")}t.uni.held=0,t.uni.attended=0,t.uni.revision=0,this.apply("LoanDrop",Cr,`Student loan, term ${this.term}`)&&this.notify(`Term ${this.term} student loan landed: +${kt(Cr)}`,"money")}get uniAverage(){const t=this.s.uni.marks;return t.length?Math.round(t.reduce((e,n)=>e+n.mark,0)/t.length):null}message(t,e,n){var r;const s=(r=this.s.threads)[t]||(r[t]={msgs:[],unread:0});s.msgs.push({from:e,text:n,day:this.s.day,time:this.timeText}),s.msgs.length>60&&s.msgs.shift(),e!=="me"&&s.unread++,this.quietMsgs||this.emit("msg",t,e,n)}get unread(){return Object.values(this.s.threads).reduce((t,e)=>t+(e.unread||0),0)}hourlyMessages(t){const e=this.s;if(t===19&&Math.random()<.6&&this.message("flat",oe(Oc),oe(av)),t===12&&Math.random()<.3&&this.message("mum","Mum",oe(ov)),t===18&&this.weekdayIndex===7&&(this.asleep?this.message("mum","Mum","Sunday call? Tell me how the week went."):this.emit("incoming","mum")),e.partner&&(t===9&&Math.random()<.6&&this.message("partner",e.partner.name,oe(rv)),t===21&&!this.asleep&&Math.random()<.2&&e.flags.call_partner!==e.day&&this.emit("incoming","partner")),t===17&&Math.random()<.35){const n=Object.entries(e.friends).filter(([,s])=>s>=20);if(n.length){const[s]=oe(n);this.message("f:"+s,s,oe(["SU tonight?","Canteen?","You going to the lecture tomorrow?","Five-a-side later? ⚽","Bored. Entertain me"]))}}}replies(t){const e=this.s.flags,n=this.week;if(t==="mum")return[{id:"mumok",text:"All good mum ❤️",used:e.mumok===this.s.day},{id:"mummoney",text:"Can you send money? 🙏",used:e.mummoney===n}];if(t==="flat")return[{id:"flatlol",text:"😂😂",used:e.flatlol===this.s.day},{id:"flatmilk",text:"Who took my milk??",used:e.flatmilk===this.s.day},{id:"flatparty",text:"Party at ours Friday?",used:e.flatparty===this.s.day}];if(t==="partner")return[];if(t.startsWith("f:")){const s=t.slice(2);return[{id:"hi",text:"You good?",used:e["hi"+s]===this.s.day},{id:"notes",text:"Got the lecture notes?",used:e["notes"+s]===this.s.day},{id:"money",text:"Lend me £10?",used:e["money"+s]===n}]}return[]}reply(t,e,n){const s=this.replies(t).find(h=>h.id===e);if(!s||s.used)return!1;const r=this.s.flags,a=this.s;this.message(t,"me",s.text);let o=null,c=null,l=()=>{};if(t==="mum")c="Mum",e==="mumok"?(r.mumok=a.day,o=oe(["Good. Eat well! ❤️","Thank God. Call me Sunday.","Proud of you my child."]),l=()=>{this.change("stress",-5,!0),this.completed("TextMum")}):(r.mummoney=this.week,Math.random()<.6?(o="I've sent £20. Don't waste it.",l=()=>{this.apply("Gift",2e3,"Mum"),this.notify("Mum sent you £20","money"),this.completed("TextMum")}):(o="Budget, my child. Budget.",l=()=>this.completed("TextMum")));else if(t==="flat")r[e]=a.day,c=oe(Oc),o=e==="flatparty"?"Yesss. I'll bring speakers 🔊":oe(["Nah that was 4B 100%","LOL","Not me 👀","Say less","Respect"]),l=()=>{this.change("stress",-2,!0),this.change("rep",1,!0)};else if(t.startsWith("f:")){const h=t.slice(2),u=a.friends[h]||0;c=h,e==="hi"&&(r["hi"+h]=a.day,o=oe(Ls.hi),l=()=>{a.friends[h]=Math.min(100,u+4),this.change("stress",-2,!0)}),e==="notes"&&(r["notes"+h]=a.day,u>=30?(o=oe(Ls.notes),l=()=>{this.change("grades",2,!0),this.notify(`${h} sent you their notes. Grades +2`,"good")}):o=oe(Ls.notesNo)),e==="money"&&(r["money"+h]=this.week,u>=50&&Math.random()<.7?(o=oe(Ls.money),l=()=>{this.apply("Gift",1e3,`Borrowed from ${h}`),this.notify(`${h} lent you £10`,"money")}):(o=oe(Ls.moneyNo),l=()=>{a.friends[h]=Math.max(0,u-3)}));const d=l;l=()=>{d(),this.completed("FriendText")}}return setTimeout(()=>{this.state&&(this.message(t,c,o),l(),this.emit("changed"),n==null||n())},900+Math.random()*800),!0}befriend(t){const e=this.s,n=!(t in e.friends);e.friends[t]=Math.min(100,(e.friends[t]||0)+12),n&&(this.notify(`${t} is now in your Friends. Text them from your phone.`,"good"),this.message("f:"+t,t,oe(["Nice meeting you! This is my number 📱","Yo, saved your number","Hey! Add me on Campusgram"])))}addPost(t,e,n,s=!1){this.s.feed.unshift({who:t,text:e,likes:n,day:this.s.day,time:this.timeText,mine:s}),this.s.feed.length>40&&this.s.feed.pop(),this.emit("feed")}contacts(){var n;const t=this.s,e=[{id:"mum",name:"Mum ❤️",kind:"mum"}];t.partner&&e.push({id:"partner",name:t.partner.name,kind:"partner"});for(const[s,r]of Object.entries(t.friends).sort((a,o)=>o[1]-a[1]))s!==((n=t.partner)==null?void 0:n.name)&&e.push({id:"f:"+s,name:s,kind:"friend",level:r});return e}callBlocked(t){return this.s.flags["call_"+t]===this.s.day?"Already spoke today":t.startsWith("f:")&&(this.s.friends[t.slice(2)]||0)<20?"Not close enough to call yet (20+)":null}callTopics(t){const e=this.s;if(t==="mum")return[{id:"uni",text:"Tell her about uni"},{id:"money",text:"Ask for money"},{id:"love",text:"Say you love her"}];if(t==="partner")return[{id:"sweet",text:"Sweet talk"},{id:"date",text:"Plan a date"}];const n=t.slice(2),s=e.friends[n]||0,r=[{id:"catch",text:"Catch up"},{id:"invite",text:"Come to the SU tonight?"}];return!e.partner&&s>=60&&r.push({id:"askout",text:"❤️ Ask them out"}),r}startCall(t){const e=this.callBlocked(t);if(e)return this.notify(e,"bad"),null;this.s.flags["call_"+t]=this.s.day;const n=t==="mum"?"mum":t==="partner"?"partner":"friend";return this.s.calls.unshift({who:t,day:this.s.day,time:this.timeText}),this.s.calls.length>20&&this.s.calls.pop(),t==="mum"&&this.completed("CallMum"),n==="friend"&&this.completed("CallFriend"),n==="partner"&&(this.s.partner.lastSeen=this.s.day),oe(Fc[n].hello)}callSay(t,e){const n=this.s,s=Fc;if(this.advance(.25),t==="mum"){if(e==="uni")return this.change("stress",-8,!0),this.emit("changed"),oe(s.mum.uni);if(e==="love")return this.change("stress",-4,!0),this.emit("changed"),oe(s.mum.love);if(e==="money")return n.flags.mummoney===this.week||Math.random()<.4?(n.flags.mummoney=this.week,oe(s.mum.moneyNo)):(n.flags.mummoney=this.week,this.apply("Gift",3e3,"Mum"),this.notify("Mum sent you £30","money"),this.emit("changed"),oe(s.mum.money))}if(t==="partner"){if(e==="sweet")return n.partner.bond=Math.min(100,n.partner.bond+5),this.change("stress",-6,!0),this.emit("changed"),oe(s.partner.sweet);if(e==="date")return"Yes! Where are we going? (Pick a date in your chat with me)"}if(t.startsWith("f:")){const r=t.slice(2),a=n.friends[r]||0;if(e==="catch")return n.friends[r]=Math.min(100,a+6),this.change("stress",-5,!0),this.emit("changed"),oe(s.friend.catch);if(e==="invite")return a>=30&&Math.random()<.8?(n.friends[r]=Math.min(100,a+4),n.flags.suInvite=n.day,this.emit("changed"),oe(s.friend.invite)+" (Bonus Rep at the SU tonight)"):oe(s.friend.inviteNo);if(e==="askout")return this.askOut(r).text}return"..."}askOutBlocked(t){return this.s.partner?`You're with ${this.s.partner.name}`:(this.s.friends[t]||0)<60?"Get closer first (friendship 60+)":this.s.flags["askout"+t]===this.week?"You already asked this week":null}askOut(t){const e=this.askOutBlocked(t);if(e)return this.notify(e,"bad"),{ok:!1,text:e};const n=this.s,s=n.friends[t];n.flags["askout"+t]=this.week;const r=Math.min(.92,.35+n.stats.rep/200+(s-60)/80);return Math.random()<r?(n.partner={name:t,bond:50,since:n.day,lastSeen:n.day},this.change("rep",5,!0),this.change("stress",-10,!0),this.notify(`${t} said yes! You're going out now ❤️`,"good"),this.message("partner",t,"So... this is happening 😊 Plan us a date?"),this.addPost(t,`Off the market ❤️ (with ${n.name})`,30+Math.floor(Math.random()*60)),this.completed("AskOut"),this.emit("changed"),{ok:!0,text:"Honestly? I was hoping you'd ask. Yes! 😊"}):(n.friends[t]=Math.max(0,s-8),this.change("stress",8,!0),this.notify(`${t} said they'd rather stay friends. Ouch.`,"bad"),this.emit("changed"),{ok:!1,text:"Aw... I think we're better as friends. Sorry!"})}dateBlocked(t){if(!this.s.partner)return"You need a partner first";if(this.s.flags.date===this.s.day)return"One date a day";const e=this.s.hour;return t.open&&!(e>=t.open[0]&&e<t.open[1])?`Only ${t.open[0]}:00-${t.open[1]}:00`:this.canAfford(t.cost)?null:"Can't afford it"}goOnDate(t){const e=Xh.find(a=>a.id===t),n=e?this.dateBlocked(e):"No such date";if(n)return this.notify(n,"bad"),!1;const s=this.s,r=s.partner;return this.apply("Social",e.cost,`Date with ${r.name}`)?(s.flags.date=s.day,this.advance(e.hours),r.bond=Math.min(100,r.bond+e.bond),r.lastSeen=s.day,this.change("stress",e.stress,!0),this.change("rep",e.rep,!0),this.change("energy",-5,!0),this.notify(`Lovely date with ${r.name}. Stress ${e.stress}, bond +${e.bond}`,"good"),this.message("partner",r.name,oe(["That was so nice 🥰","Again soon?","Best day this week ❤️"])),this.completed("Date"),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}breakUp(){const t=this.s;if(!t.partner)return;const e=t.partner.name;this.message("partner",e,"Oh. Okay. Take care of yourself."),t.friends[e]=30,t.partner=null,this.change("stress",10,!0),this.notify(`You and ${e} broke up.`,"bad"),this.emit("changed")}barber(t){return this.apply("Shop",is,"Barber")?(this.advance(1.5),this.s.look=t,this.change("rep",2,!0),this.notify("Fresh trim. Rep +2","good"),this.emit("restyle",t),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}get netWorth(){return this.s.money+this.s.businesses.reduce((t,e)=>{var n;return t+Math.round((((n=ks.find(s=>s.id===e))==null?void 0:n.price)||0)*.8)},0)}myStats(){return{worth:this.netWorth,rep:Math.round(this.s.stats.rep),avg:this.uniAverage??0,day:this.s.day}}rivals(){const t=this.s.day;return Yo.map((e,n)=>{let s=0;for(const a of e)s=(s*33+a.charCodeAt(0))%9973;const r=a=>s*(a+7)%1e3/1e3;return{name:e,npc:!0,worth:Math.round(6e4+r(1)*18e4+t*(800+r(2)*2600)),rep:Math.min(100,Math.round(8+r(3)*30+t*(.2+r(4)*.9))),avg:Math.round(42+r(5)*30)}})}seedFeed(){this.addPost("Amara","Moving day done. Flat 12 represent 🏠",34),this.addPost("Kofi","Who else is in Statistics on Thursday 👀",12),this.addPost("DEGESH","Pop-up is open on campus. Royal Blue, Jet Black, Cream, Forest. Red Drop is limited 🔥",120)}canPost(){return this.s.flags.posted===this.s.day?"You already posted today":null}postSelfie(t){if(this.canPost())return this.notify(this.canPost(),"bad"),null;const e=this.s,n=pn.find(o=>o.id===e.outfit),s=e.outfit!=="royal"&&t==="degesh"?Ka.degesh:Ka[t]||Ka.default,r=Math.round(4+e.stats.rep*1.4+((n==null?void 0:n.rep)||0)*3+Object.keys(e.friends).length*2+Math.random()*12);e.flags.posted=e.day,this.addPost(e.name,s,r,!0);const a=Math.min(6,1+Math.floor(r/20));return this.change("rep",a,!0),this.notify(`Your post got ${r} likes. Rep +${a}`,"good"),this.completed("Post"),this.emit("changed"),{who:e.name,text:s,likes:r}}get heatLevel(){const t=this.s.heat;return t>=60?3:t>=40?2:t>=20?1:0}get heatName(){return["Clean","People are talking","Security watching","Fined"][this.heatLevel]}change(t,e,n=!1){if(t==="heat")return this.addHeat(e);this.s.stats[t]=Is(this.s.stats[t]+e,0,100),n||this.checkLimits()}addHeat(t){if(t<=0)return;const e=this.heatLevel;this.s.heat=Is(this.s.heat+t,0,100);const n=this.heatLevel;if(n>e&&(n===1&&this.notify("Heat 1: people are talking about you. Maybe lie low.","bad"),n===2&&this.notify("Heat 2: campus security are watching. No more mischief until things cool off.","bad"),n===3)){const s=this.apply("Fine",4e3,"Accommodation fine");this.notify(s?"Heat 3: Accommodation fined you £40.00.":"Heat 3: you couldn't pay the fine. It's going on your record.","bad"),this.change("stress",10,!0),this.s.heat=45}}checkLimits(){if(!(this.s.gameOver||this.resolving)){this.resolving=!0;try{const t=this.s.stats;t.energy<=0&&(this.notify("You passed out from exhaustion and lost the morning.","bad"),this.sleepFor(10),t.energy=35,t.stress=Is(t.stress+10,0,100)),t.stress>=100&&(this.notify("Burnout. You spend the day in bed recovering.","bad"),this.sleepFor(12),t.stress=60,t.energy=Math.max(t.energy,50)),t.grades<=0&&(this.s.gameOver=!0,this.notify("Kicked out: your grades hit zero.","bad"),this.emit("gameover"))}finally{this.resolving=!1}}}sleepFor(t){this.asleep=!0,this.advance(t),this.asleep=!1}apply(t,e,n){const s=Ar[t];if(!s||e<=0||e>s.max)return!1;if(s.income){const r=this.s.incomeToday[t]||0;if(s.cap&&r+e>s.cap)return!1;this.s.incomeToday[t]=r+e,this.s.money+=e}else{if(this.s.money-e<-5e4)return!1;this.s.money-=e}return this.s.ledger.unshift({day:this.s.day,time:this.timeText,type:t,amount:s.income?e:-e,note:n}),this.s.ledger.length>60&&this.s.ledger.pop(),this.emit("money",s.income?e:-e),!0}canAfford(t){return this.s.money-t>=-5e4}lectureKey(t){return`${this.s.day}:${t.start}`}currentLecture(){return this.examWeek?null:hs.find(t=>t.day===this.weekdayIndex&&this.s.hour>=t.start&&this.s.hour<t.start+t.hours)||null}nextLectureText(){if(this.examWeek){const t=us.filter(n=>!this.s.uni.assign[this.examKey(n)]&&(n.wd>this.weekdayIndex||n.wd===this.weekdayIndex&&this.s.hour<n.start+n.hours));if(!t.length)return"Exams done for this term";const e=t[0];return`EXAM ${Ds[e.wd-1].slice(0,3)} ${e.start}:00 ${e.module} (Sports Hall)`}for(let t=0;t<8;t++){const e=(this.weekdayIndex-1+t)%7+1,n=hs.filter(a=>a.day===e&&!(t===0&&a.start+a.hours<=this.s.hour)).sort((a,o)=>a.start-o.start);if(!n.length)continue;const s=n[0];return t===0&&this.s.hour>=s.start?`NOW: ${s.module} (until ${s.start+s.hours}:00)`:`${t===0?"Today":t===1?"Tomorrow":Ds[e-1]} ${String(s.start).padStart(2,"0")}:00 - ${s.module}`}return"None this week"}blocked(t){const e=oi[t];if(!e)return null;if(this.s.gameOver)return"You have been kicked out";const n=this.s.hour;if(e.open&&!(n>=e.open[0]&&n<e.open[1]))return`Open ${e.open[0]}:00-${e.open[1]===24?"00":e.open[1]}:00`;if(e.perDay&&(this.s.perDay[t]||0)>=e.perDay)return e.perDay===1?"Done for today":"That is enough for today";if(e.needsLecture){const r=this.currentLecture();if(!r)return`No lecture right now. ${this.nextLectureText()}`;if(this.s.attended[this.lectureKey(r)])return"Already attended"}if(e.needsAssignment&&!this.openAssignments().length)return"No coursework set right now (check the Uni app)";if(e.needsAssignment&&!this.openAssignments().find(a=>this.assignState(a).work<a.work+2))return"Coursework is ready: submit it in the Uni app";if(e.needsRevision&&this.dayInTerm<15)return"Revision opens in week 3";if(e.needsRevision&&this.dayInTerm>24)return"Exams are over for this term";if(e.needsExam&&this.s.flags.lostCard)return"You need your student card for exams. Replace it at Student Services";if(e.needsExam){const r=this.currentExam();if(!r)return this.examWeek?"No exam right now. Check the Uni app":"Exams are in week 4 of each term";if(this.s.uni.assign[this.examKey(r)])return"Already sat this one"}return(e.stats&&e.stats.heat>0||e.fail&&e.fail.stats&&e.fail.stats.heat>0)&&this.heatLevel>=2?"Security are watching you. Lie low first":e.money&&!Ar[e.money.type].income&&!this.canAfford(e.money.amount)?"Can't afford it":null}doActivity(t){const e=this.blocked(t);if(e)return this.notify(e,"bad"),!1;const n=oi[t],s=n.needsLecture?this.currentLecture():null,r=n.needsExam?this.currentExam():null,a=n.needsAssignment?this.openAssignments().find(u=>this.assignState(u).work<u.work+2):null,o=a?this.assignState(a):null,c=r?this.examKey(r):null;if(c&&(this.s.uni.assign[c]={done:!0,mark:null}),n.money&&!Ar[n.money.type].income&&!this.apply(n.money.type,n.money.amount,n.name))return this.notify("Card declined.","bad"),!1;if(this.s.perDay[t]=(this.s.perDay[t]||0)+1,s&&(this.s.attended[this.lectureKey(s)]=!0),this.advance(n.hours),n.fail&&Math.random()<n.fail.chance){const u=n.fail;u.money&&this.apply(u.money.type,u.money.amount,n.name+" (went wrong)"),t==="Club"&&Math.random()<.5&&(this.s.flags.lostCard=!0,this.notify("Your student card was in that wallet. Get a new one at Student Services.","bad"));for(const[d,f]of Object.entries(u.stats||{}))this.change(d,f,!0);return this.checkLimits(),this.notify(u.text,"bad"),this.emit("changed"),!0}n.money&&Ar[n.money.type].income&&this.apply(n.money.type,n.money.amount,n.name);for(const[u,d]of Object.entries(n.stats||{}))this.change(u,d,!0);this.checkLimits();let l=n.done,h="";if(a){const u=a,d=o,f=this.s.loans.find(v=>{var _;return((_=Pi.find(m=>m.id===v.id))==null?void 0:_.module)===u.module});d.work+=f?2:1,f&&(h=" Your library book helped: double progress."),l=(d.work>=u.work?`${u.title}: ready to submit (${Math.min(d.work,u.work)}/${u.work}). Submit it in the Uni app on your phone.`:`${u.title}: ${d.work}/${u.work} sessions done.`)+h}if(n.needsRevision&&(this.s.uni.revision+=this.s.loans.length?2:1,this.s.loans.length&&(l+=" (Library books: double revision)")),t==="SUHangout"&&this.s.flags.suInvite===this.s.day&&(this.change("rep",4,!0),l+=" Your mate came too: Rep +4",this.s.flags.suInvite=-1),r){const u=Math.round(Is(30+this.s.stats.grades*.3+Math.min(this.s.uni.revision,6)*4+Math.random()*10,15,95));this.s.uni.assign[c]={done:!0,mark:u},this.s.uni.marks.push({term:this.term,title:`${r.module} exam`,mark:u}),this.change("grades",Math.round((u-50)/6)+2,!0),l=`${r.module} exam: ${u}% (${Fn(u)})`,this.message("uni","Uni Portal",`Provisional result, ${r.module} exam: ${u}%.`)}return this.notify(l,"good"),this.completed(t),(n.tags||[]).forEach(u=>this.completed(u)),s&&this.completed("Lecture:"+s.module),this.emit("changed"),!0}canSleep(){const t=this.s.hour;return t>=20||t<5||this.s.stats.energy<30?null:"Too early (after 20:00, or when exhausted)"}sleep(){const t=this.canSleep();if(t)return this.notify(t,"bad"),!1;const e=(8-this.s.hour+24)%24||24;return this.sleepFor(e),this.s.stats.energy=100,this.change("stress",zn[this.s.housing].sleepStress,!0),this.notify(`Morning. Day ${this.s.day}, ${this.weekday}.`),this.completed("Sleep"),this.emit("dayreport",this.dayReport()),this.snapshotDay(),this.save(!0),this.emit("changed"),!0}chatWith(t){return this.s.chatted[t]===this.s.day?(this.notify(`You've already caught up with ${t} today`),!1):(this.s.chatted[t]=this.s.day,this.befriend(t),this.change("rep",1,!0),this.change("stress",-3,!0),this.advance(.25),this.completed("Chat"),this.emit("changed"),!0)}replaceCard(){return this.s.flags.lostCard?this.apply("Shop",1e3,"Replacement student card")?(this.s.flags.lostCard=!1,this.advance(.25),this.notify("New student card printed. Try not to lose this one.","good"),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1):!1}hardshipBlocked(){return this.s.flags.hardship===this.term?"One application per term":this.s.money>=5e3?"Only if you have under £50":null}hardship(){const t=this.hardshipBlocked();return t?(this.notify(t,"bad"),!1):(this.s.flags.hardship=this.term,this.advance(1),this.apply("Grant",15e3,"Hardship fund"),this.notify("Hardship fund approved: +£150","money"),this.emit("changed"),!0)}buyOutfit(t){const e=pn.find(n=>n.id===t);return!e||this.s.owned.includes(t)?!1:this.apply("Shop",e.price,"DEGESH: "+e.name)?(this.s.owned.push(t),this.change("rep",e.rep,!0),this.putOn(e),this.notify(`Bought the ${e.name}. Rep +${e.rep}`,"good"),this.completed("BuyOutfit"),this.emit("look"),this.emit("changed"),!0):(this.notify("Card declined. You can't afford that yet.","bad"),!1)}putOn(t){ev.includes(t.cat||"track")?this.s.outfit=t.id:t.cat==="cap"?this.s.cap=t.id:t.cat==="shoes"&&(this.s.shoes=t.id)}wear(t){const e=pn.find(n=>n.id===t);!e||!this.s.owned.includes(t)||(e.cat==="cap"&&this.s.cap===t?this.s.cap=null:e.cat==="shoes"&&this.s.shoes===t?this.s.shoes=null:this.putOn(e),this.emit("look"),this.emit("changed"))}isWearing(t){return this.s.outfit===t||this.s.cap===t||this.s.shoes===t}outfitLook(t=this.s){const e=pn.find(r=>r.id===(t==null?void 0:t.outfit))||pn[0],n=pn.find(r=>r.id===(t==null?void 0:t.cap)),s=pn.find(r=>r.id===(t==null?void 0:t.shoes));return{suit:e.suit,piping:e.piping||"#ffffff",top:e.cat||"track",cap:(n==null?void 0:n.suit)||null,shoes:(s==null?void 0:s.suit)||null}}get openVisit(){return this.s.uni.log.find(t=>!t.out)||null}tapIn(t){const e=this.s,n=!e.uni.log.some(s=>s.day===e.day);this.openVisit&&(this.openVisit.out="(no tap out)"),e.uni.log.unshift({day:e.day,where:t,in:this.timeText,out:null,at:e.day*24+e.hour}),e.uni.log.length>40&&e.uni.log.pop(),this.notify(n?`Tapped in at the ${t}, ${this.timeText}. Your first tap of the day is logged.`:`Tapped in at the ${t}, ${this.timeText}`,"good"),this.completed("TapIn"),this.emit("changed")}tapOut(t){const e=this.openVisit;if(!e)return;e.out=this.timeText;const n=Math.round((this.s.day*24+this.s.hour-e.at)*60);this.notify(`Tapped out of the ${t}, ${this.timeText} · ${Math.floor(n/60)}h ${n%60}m on site`,"good"),this.emit("changed")}forgotTapOut(){const t=this.openVisit;t&&(t.out="(no tap out)",this.notify("You left without tapping out. It's logged.","bad"))}registerKey(){const t=this.currentLecture();return t?`${this.s.day}:${t.start}`:null}isRegistered(){const t=this.registerKey();return!!(t&&this.s.uni.register[t])}registerAttendance(){const t=this.currentLecture();if(!t)return{ok:!1,text:`No lecture to register for right now. ${this.nextLectureText()}`};const e=this.registerKey();if(this.s.uni.register[e])return{ok:!0,text:`Already registered for ${t.module}`};const n=this.s.hour>t.start+.25;return this.s.uni.register[e]={module:t.module,time:this.timeText,late:n,day:this.s.day},this.completed("Register"),this.emit("changed"),{ok:!0,late:n,text:`${t.module}: attendance recorded ${this.timeText}${n?" (late)":" ✓ on time"}`}}borrowBook(t){const e=this.s,n=Pi.find(s=>s.id===t);return!n||e.loans.some(s=>s.id===t)?!1:e.loans.length>=qr?(this.notify(`You can only have ${qr} books out at once.`,"bad"),!1):(e.loans.push({id:t,due:e.day+Hc}),this.notify(`Borrowed "${n.title}". Due back day ${e.day+Hc}.`,"good"),this.completed("Borrow"),this.emit("changed"),!0)}returnBook(t){var r;const e=this.s,n=e.loans.find(a=>a.id===t);if(!n)return!1;const s=Math.max(0,e.day-n.due);return e.loans=e.loans.filter(a=>a.id!==t),s?(this.apply("Fine",Math.min(s*Gc,1e4),"Library late fee"),this.notify(`Returned ${s} day${s>1?"s":""} late. Fine: ${kt(s*Gc)}`,"bad")):this.notify(`Returned "${(r=Pi.find(a=>a.id===t))==null?void 0:r.title}". Thanks!`,"good"),this.emit("changed"),!0}loanNewDay(){for(const t of this.s.loans){const e=Pi.find(n=>n.id===t.id);t.due-this.s.day===1&&this.message("uni","Library",`Reminder: "${e.title}" is due back tomorrow.`),this.s.day-t.due===1&&this.message("uni","Library",`"${e.title}" is overdue. Late fees are £1 a day until you return it.`)}}moveHouse(t){if(t===this.s.housing)return!1;if(t===1){if(!this.apply("Rent",zn[1].deposit,"Studio flat deposit"))return this.notify("You can't cover the deposit yet.","bad"),!1;this.change("rep",5,!0),this.notify(`You moved into a studio flat. Rent is now ${kt(zn[1].rent)} a week, but you sleep much better.`,"good")}else this.notify("You moved back into halls. Cheaper, louder.");return this.s.housing=t,this.completed("MoveHouse"),this.emit("changed"),!0}buyBusiness(t){const e=ks.find(n=>n.id===t);return!e||this.s.businesses.includes(t)?!1:this.s.stats.rep<e.needRep?(this.notify(`You need Rep ${e.needRep} to get this deal.`,"bad"),!1):this.apply("Invest",e.price,"Bought "+e.name)?(this.s.businesses.push(t),this.change("rep",5,!0),this.notify(`You own ${e.name}. It pays ${kt(e.perDay)} every morning.`,"good"),this.completed("BuyBusiness"),this.emit("changed"),!0):(this.notify("You can't afford that yet.","bad"),!1)}get dailyIncome(){return this.s.businesses.reduce((t,e)=>{var n;return t+(((n=ks.find(s=>s.id===e))==null?void 0:n.perDay)||0)},0)}get mission(){return Xo[this.s.mission.i]||null}get missionStep(){const t=this.mission;return t&&t.steps[this.s.mission.step]||null}completed(t){this.emit("activity",t);const e=this.missionStep;if(!e||e.id.toLowerCase()!==t.toLowerCase())return;const n=this.s.mission;n.progress++,n.progress>=e.count?(n.step++,n.progress=0,this.missionStep?this.notify(`Mission updated: ${this.missionStep.text}`,"mission"):this.finishMission()):this.notify(`${e.text} (${n.progress}/${e.count})`,"mission"),this.emit("mission")}finishMission(){const t=this.mission,e=t.reward||{};let n="";e.money&&this.apply("MissionReward",e.money,"Mission: "+t.title)&&(n+=` +${kt(e.money)}`),e.rep&&(this.change("rep",e.rep,!0),n+=` Rep +${e.rep}`),e.grades&&this.change("grades",e.grades,!0),this.notify(t.done+n,"mission"),this.emit("missiondone",t),this.s.mission={i:this.s.mission.i+1,step:0,progress:0},this.mission&&this.notify(`New mission: ${this.mission.title}. ${this.mission.intro}`,"mission")}snapshotDay(){const t=this.s;this.daySnap={day:t.day,money:t.money,grades:t.stats.grades,rep:t.stats.rep,stress:t.stats.stress,heat:t.heat,mission:t.mission.i,did:[]},this.dayHooked||(this.dayHooked=!0,this.on("activity",e=>{var s;if(!this.daySnap||e==="Sleep"||e.startsWith("Lecture:"))return;const n=((s=oi[e])==null?void 0:s.name.replace(/ \(.*\)$/,""))||{Chat:"Chatted",BuyOutfit:"New fit",BuyBusiness:"Bought a business",MoveHouse:"Moved house",Submit:"Handed in coursework",Post:"Posted on Campusgram",TextMum:"Texted Mum",FriendText:"Texted a friend"}[e];!n||["CanteenMeal","Town"].includes(e)||this.daySnap.did.push(n)}))}dayReport(){const t=this.daySnap,e=this.s,n={};return t.did.forEach(s=>{n[s]=(n[s]||0)+1}),{day:t.day,weekday:Ds[(t.day-1)%7],money:e.money-t.money,grades:e.stats.grades-t.grades,rep:e.stats.rep-t.rep,stress:e.stats.stress-t.stress,heat:e.heat-t.heat,did:Object.entries(n).map(([s,r])=>r>1?`${s} x${r}`:s),missions:e.mission.i-t.mission}}}function _l(i,t,e){const n=i.n;let[s,r]=i.cell(t[0],t[1]),[a,o]=i.cell(e[0],e[1]);if(i.isBlocked(a,o)&&([a,o]=qc(i,a,o)),i.isBlocked(s,r)&&([s,r]=qc(i,s,r)),a<0)return null;const c=(w,L)=>L*n+w,l=c(s,r),h=c(a,o),u=new Float32Array(n*n).fill(1/0),d=new Int32Array(n*n).fill(-1),f=new Uint8Array(n*n),v=new yv,_=(w,L)=>{const T=Math.abs(w-a),A=Math.abs(L-o);return Math.max(T,A)+.414*Math.min(T,A)};u[l]=0,v.push(l,_(s,r));const m=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];let p=0;for(;v.size&&p++<4e4;){const w=v.pop();if(w===h)break;if(f[w])continue;f[w]=1;const L=w%n,T=w/n|0;for(const[A,P,V]of m){const g=L+A,y=T+P;if(i.isBlocked(g,y)||A&&P&&(i.isBlocked(L+A,T)||i.isBlocked(L,T+P)))continue;const N=c(g,y),k=u[w]+V;k<u[N]&&(u[N]=k,d[N]=w,v.push(N,k+_(g,y)))}}if(d[h]===-1&&h!==l)return null;const S=[];for(let w=h;w!==-1&&(S.push(w),w!==l);w=d[w]);S.reverse();const M=S.map(w=>i.cellCentre(w%n,w/n|0));return M[M.length-1]=[e[0],e[1]],i.isBlocked(...i.cell(e[0],e[1]))&&(M[M.length-1]=i.cellCentre(a,o)),_v(i,[[t[0],t[1]],...M])}function qc(i,t,e){for(let n=1;n<12;n++)for(let s=-n;s<=n;s++)for(let r=-n;r<=n;r++)if(Math.max(Math.abs(r),Math.abs(s))===n&&!i.isBlocked(t+r,e+s))return[t+r,e+s];return[-1,-1]}function vv(i,t,e){const n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.ceil(n/.35);for(let r=1;r<s;r++){const a=r/s,o=t[0]+(e[0]-t[0])*a,c=t[1]+(e[1]-t[1])*a;for(const[l,h]of[[0,0],[.35,0],[-.35,0],[0,.35],[0,-.35]])if(i.isBlocked(...i.cell(o+l,c+h)))return!1}return!0}function _v(i,t){if(t.length<3)return t.slice(1);const e=[];let n=0;for(;n<t.length-1;){let s=n+1;for(let r=t.length-1;r>n+1;r--)if(vv(i,t[n],t[r])){s=r;break}e.push(t[s]),n=s}return e}class yv{constructor(){this.k=[],this.p=[]}get size(){return this.k.length}push(t,e){const n=this.k,s=this.p;n.push(t),s.push(e);let r=n.length-1;for(;r>0;){const a=r-1>>1;if(s[a]<=s[r])break;[n[r],n[a]]=[n[a],n[r]],[s[r],s[a]]=[s[a],s[r]],r=a}}pop(){const t=this.k,e=this.p,n=t[0],s=t.pop(),r=e.pop();if(t.length){t[0]=s,e[0]=r;let a=0;for(;;){const o=2*a+1,c=o+1;let l=a;if(o<t.length&&e[o]<e[l]&&(l=o),c<t.length&&e[c]<e[l]&&(l=c),l===a)break;[t[a],t[l]]=[t[l],t[a]],[e[a],e[l]]=[e[l],e[a]],a=l}}return n}}const Kc=["#d93636","#262626","#34995a","#f2bf33","#8c59bf","#e6e6e6","#f2802a","#4cb3d9","#121214"],jc=["#26304a","#3b3b3b","#5a4a3a","#1f2a44"],xv=new ze(.7,.7,2.2,8),Sv=new nn({visible:!1});class Mv{constructor(t,e){this.scene=t,this.world=e,this.list=[],this.hitMeshes=[];const n=vl(42);Yo.forEach((s,r)=>{const a={skin:ki[Math.floor(n()*ki.length)],hair:Ri[Math.floor(n()*4)],hairStyle:Math.floor(n()*4),suit:Kc[r%Kc.length],piping:"#f0f0f0",trousers:jc[Math.floor(n()*jc.length)]},o=ia(a),c=this.randomSpot(n);o.position.set(c[0],0,c[1]),t.add(o);const l=new Et(xv,Sv);l.position.y=1.1,o.add(l);const h={name:s,char:o,path:[],wait:n()*4,speed:1.6+n()*.8,bubble:null,bubbleUntil:0,nextLine:5+n()*25,rng:n};l.userData.student=h,this.hitMeshes.push(l),this.list.push(h)})}randomSpot(t){for(let e=0;e<30;e++)if(t()<.55){const n=pe[Math.floor(t()*pe.length)],s=t()<.5?-1:1,r=n.door[0]+s*(2.5+t()*2),a=n.door[1]+(n.door[1]>0?-1.5:1.5)*t();if(!this.world.collides(r,a,.6))return[r,a]}else{const n=t()<.5,s=(t()*2-1)*48,r=n?t()*4-2:s,a=n?s:t()*4-2;if(!this.world.collides(r,a,.6))return[r,a]}return[0,-10]}say(t,e,n=5){t.bubble&&t.char.remove(t.bubble),t.bubble=Xs(`${t.name}: ${e}`,{bg:"rgba(255,255,255,0.92)",fg:"#111",size:30,maxWidth:420}),t.bubble.position.y=2.75,t.char.add(t.bubble),t.bubbleUntil=performance.now()+n*1e3}update(t,e,n){for(const s of this.list){let r=0;if(s.talkUntil&&n<s.talkUntil)s.char.lookAt(e.x,0,e.z);else if(s.wait>0)s.wait-=t;else if(s.path.length){const[a,o]=s.path[0],c=s.char.position,l=a-c.x,h=o-c.z,u=Math.hypot(l,h);if(u<.2)s.path.shift(),s.path.length||(s.wait=3+s.rng()*9);else{const d=Math.min(u,s.speed*t);c.x+=l/u*d,c.z+=h/u*d;const f=Math.atan2(l,h);s.char.rotation.y=Ys(s.char.rotation.y,f,Math.min(1,t*8)),r=s.speed}}else{const a=this.randomSpot(s.rng);s.path=_l(this.world,[s.char.position.x,s.char.position.z],a)||[],s.path.length||(s.wait=2)}s.char.animate(t,r),s.bubble&&performance.now()>s.bubbleUntil&&(s.char.remove(s.bubble),s.bubble=null),s.nextLine-=t,s.nextLine<=0&&(s.nextLine=20+s.rng()*30,s.char.position.distanceTo(e)<22&&this.say(s,Bc[Math.floor(s.rng()*Bc.length)],4.5))}}chat(t,e,n){if(t.talkUntil=performance.now()+5e3,!e.chatWith(t.name))return;const s=zc[Math.floor(Math.random()*zc.length)];this.say(t,`Alright ${n}! ${s}`,6),e.notify(`${t.name}: "${s}" (Rep +1)`,"good")}}function Ys(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}const Vt=i=>document.getElementById(i),de=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Pr=["Tolu","Jordan","Femi","Aaliyah","Kai","Simi","Ola","Remi","Zara","Dami","Leah","Musa","Chidi","Ife","Theo","Nia","Bayo","Esme","Yusuf","Ada"];class bv{constructor(t,e){this.game=t,this.hooks=e,this.screens=Vt("screens"),this.sheetOpen=!1,this.campusLog=[],this.pendingTerm=null,this.pendingYear=null,t.on("notify",(n,s)=>this.toast(n,s)),t.on("changed",()=>this.updateHud()),t.on("time",()=>this.updateClock()),t.on("mission",()=>this.updateMission()),t.on("dayreport",n=>this.showDayReport(n)),t.on("gameover",()=>this.showGameOver()),t.on("yearreport",n=>{this.pendingYear=n}),t.on("termreport",n=>{this.pendingTerm=n,setTimeout(()=>{this.pendingTerm&&!this.sheetOpen&&this.showTermReport()},60)}),Vt("bMissions").onclick=()=>this.showMissions(),Vt("bPhone").onclick=()=>this.hooks.openPhone(),Vt("bBag").onclick=()=>this.showWardrobe(),Vt("bBiz").onclick=()=>this.showBusinesses(),Vt("bMenu").onclick=()=>this.showMenu(),Vt("mGo").onclick=()=>this.missionAction()}open(t,{dismiss:e=!0,cls:n=""}={}){var r,a;this.close();const s=document.createElement("div");return s.className="screen",s.innerHTML=`<div class="sheet ${n}">${t}</div>`,e&&s.addEventListener("pointerdown",o=>{o.target===s&&this.close()}),this.screens.appendChild(s),this.sheetOpen=!0,(a=(r=this.hooks).onSheet)==null||a.call(r,!0),s}close(){var t,e;this.screens.innerHTML="",this.sheetOpen&&(this.sheetOpen=!1,(e=(t=this.hooks).onSheet)==null||e.call(t,!1))}bind(t,e,n){t.querySelectorAll(e).forEach(s=>s.addEventListener("click",()=>n(s.dataset.id,s)))}showTitle({hasSave:t,profile:e,onNew:n,onContinue:s,onEdit:r}){const a=this.open(`
      <div class="logo">FRESHERS</div>
      <div class="by">A DEGESH GAME &middot; ${Ic}</div>
      <p>You've just started uni in London. Your student loan has landed, rent leaves every Monday, and the flat next door keeps nicking your milk.</p>
      <p><b>Tap anywhere to walk. Tap a building to go in.</b> Work, study, party, buy DEGESH fits and businesses, and meet other students online.</p>
      ${t?`<button class="primary" id="tContinue">Continue as ${de((e==null?void 0:e.name)||"you")}</button><button class="ghost" id="tNew">New game</button>`:'<button class="primary" id="tNew">Start uni</button>'}
      ${t?'<button class="ghost" id="tEdit">Change look</button>':""}
    `,{dismiss:!1});a.id="title",a.querySelector(".sheet").style.background="transparent",a.querySelector(".sheet").style.border="0",a.querySelector(".sheet").style.boxShadow="none";const o=a.querySelector("#tContinue");o&&(o.onclick=()=>{this.close(),s()}),a.querySelector("#tNew").onclick=()=>{if(t&&!a.dataset.sure){a.dataset.sure=1,a.querySelector("#tNew").textContent="Sure? This wipes your save. Tap again";return}this.close(),n()};const c=a.querySelector("#tEdit");c&&(c.onclick=()=>{this.close(),r()})}showCreator(t,e){const n={...t.look};let s=t.name||Pr[Math.floor(Math.random()*Pr.length)];const r=()=>{const a=this.open(`
        <h2>Create your fresher</h2>
        <p class="sub">You start in a DEGESH Royal Blue tracksuit. More colourways at the DEGESH Pop-up.</p>
        <label class="k">Name</label>
        <div class="row"><input class="name" id="cName" maxlength="16" value="${de(s)}" style="flex:1" /><button class="chip" id="cRand">Random</button></div>
        <label class="k">Skin tone</label>
        <div class="row">${ki.map((c,l)=>`<button class="swatch ${n.skin===c?"on":""}" data-id="${l}" data-k="skin" style="background:${c}"></button>`).join("")}</div>
        <label class="k">Hair colour</label>
        <div class="row">${Ri.map((c,l)=>`<button class="swatch ${n.hair===c?"on":""}" data-id="${l}" data-k="hair" style="background:${c}"></button>`).join("")}</div>
        <label class="k">Hair style</label>
        <div class="row">${Uc.map((c,l)=>`<button class="chip ${n.hairStyle===l?"on":""}" data-id="${l}" data-k="style">${c}</button>`).join("")}</div>
        <button class="primary" id="cGo">Looks good</button>
      `,{dismiss:!1});a.style.placeItems="center start",a.style.background="rgba(5,9,26,0.25)";const o=a.querySelector("#cName");o.oninput=()=>{s=o.value},a.querySelector("#cRand").onclick=()=>{s=Pr[Math.floor(Math.random()*Pr.length)],r()},this.bind(a,"[data-k]",(c,l)=>{const h=Number(c);l.dataset.k==="skin"&&(n.skin=ki[h]),l.dataset.k==="hair"&&(n.hair=Ri[h]),l.dataset.k==="style"&&(n.hairStyle=h),this.hooks.previewLook(n),r()}),a.querySelector("#cGo").onclick=()=>{this.close(),e({name:(s||"").trim().slice(0,16)||"Fresher",look:n})}};this.hooks.previewLook(n),r()}showHud(){Vt("hud").classList.remove("hidden"),this.updateHud(),this.updateMission()}updateClock(){const t=this.game;t.state&&(Vt("clock").textContent=`${t.weekday} ${t.timeText} · ${t.period}${t.fastForward?"  ⏩":""}`,Vt("week").textContent=`Day ${t.s.day} · Week ${t.week}`)}updateHud(){const t=this.game;if(!t.state)return;const e=t.s;Vt("pname").textContent=e.name,Vt("money").textContent=kt(e.money),Vt("money").classList.toggle("neg",e.money<0);for(const[n,s]of[["Grades",e.stats.grades],["Energy",e.stats.energy],["Rep",e.stats.rep],["Stress",e.stats.stress],["Heat",e.heat]])Vt("b"+n).style.width=`${Math.max(0,Math.min(100,s))}%`,Vt("v"+n).textContent=Math.round(s);Vt("heatNote").textContent=e.heat>0?t.heatName:"",Vt("nextLecture").textContent="Next lecture: "+t.nextLectureText(),this.updateClock()}missionPlace(){const t=this.game.missionStep;if(!t)return null;const e=t.id.startsWith("Lecture")?"Lecture":t.id;if(e==="Sleep")return pe.find(s=>s.id==="halls");if(e==="BuyOutfit")return pe.find(s=>s.id==="degesh");if(e==="BuyBusiness")return pe.find(s=>s.id==="hub");if(e==="MoveHouse")return pe.find(s=>s.id==="halls");if(e==="TapIn"||e==="Borrow")return pe.find(s=>s.id==="library");if(e==="Register")return pe.find(s=>s.id==="lecture");const n=s=>s.some(r=>{var a,o;return r===e||((o=(a=oi[r])==null?void 0:a.tags)==null?void 0:o.includes(e))});return pe.find(s=>n(s.actions))||(n(Br.actions)?pe.find(s=>s.id==="bus"):null)}updateMission(){const t=this.game;if(!t.state)return;const e=t.mission,n=t.missionStep;if(!e||!n){Vt("mK").textContent="All missions complete",Vt("mT").textContent="Free play: grow your businesses, buy the student house, rule campus.",Vt("mGo").classList.add("hidden");return}const s=n.count>1?` (${t.s.mission.progress}/${n.count})`:"";Vt("mK").textContent=`Mission ${t.s.mission.i+1}/${Xo.length}: ${e.title} · step ${t.s.mission.step+1}/${e.steps.length}`,Vt("mT").textContent=n.text+s;const r=kc[n.id];Vt("mGo").textContent=r?"📱 Open phone":"Take me there",Vt("mGo").classList.toggle("hidden",!r&&!this.missionPlace())}missionAction(){const t=this.game.missionStep,e=t&&kc[t.id];if(e)return this.hooks.openPhone(e);this.hooks.goTo(this.missionPlace(),t==null?void 0:t.id)}toast(t,e="info"){const n=document.createElement("div");n.className=`toast card ${e}`,n.textContent=t;const s=Vt("toasts");s.prepend(n);const r=innerWidth<760||innerHeight<500?3:4;for(;s.children.length>r;)s.lastChild.remove();setTimeout(()=>n.remove(),6e3)}setPrompt(t){const e=Vt("prompt");if(!t){e.classList.add("hidden");return}e.textContent=t,e.classList.remove("hidden")}openPlace(t){const e=this.game,n=[];for(const a of t.actions)if(a==="Sleep"){const o=e.canSleep();n.push(ye("Sleep",o||`Until 08:00 · ${zn[e.s.housing].name}`,o?"":"🛌",!!o,"Sleep"))}else if(a==="Housing")n.push(ye("Accommodation office",`You live in: ${zn[e.s.housing].name}`,"›",!1,"Housing"));else if(a==="DegeshShop")n.push(ye("Browse the DEGESH shop","New tracksuits, more Rep","›",!1,"DegeshShop"));else if(a==="Businesses")n.push(ye("Buy a business","Earn money every morning","›",!1,"Businesses"));else if(a==="Hardship"){const o=e.hardshipBlocked();n.push(ye("Apply to the hardship fund",o||"£150 if you are under £50. Once a term","+£150",!!o,"Hardship"))}else if(a==="NewCard"){const o=e.s.flags.lostCard;n.push(ye("Replace your student card",o?"Lost it? Get a new one printed. You need it for lectures, the library and exams":"Your card works fine",kt(1e3),!o,"NewCard"))}else if(a==="Barber")n.push(ye("Barber: new hairstyle","Change your hair style and colour (1.5h incl. bus) · Rep +2",kt(is),!e.canAfford(is),"Barber"));else if(a==="Town")n.push(ye("Catch the bus into town","Restaurant shifts, clubs, the cinema and the market","🚌 ›",!1,"Town"));else{const o=oi[a],c=e.blocked(a),l=o.money?o.money.type==="JobWage"||o.money.type==="HustleProfit"?`+${kt(o.money.amount)}`:kt(o.money.amount):"",h=o.hours>=1?`${o.hours}h`:`${Math.round(o.hours*60)}min`;n.push(ye(o.name,c||wv(o),[l,h].filter(Boolean).join(" · "),!!c,a))}const s=this.nextOpening(t);s&&n.push(ye(`Wait until ${String(s).padStart(2,"0")}:00`,"Skip ahead to when it starts","⏳",!1,"Wait:"+s));const r=this.open(`<h2>${de(t.name)}</h2><p class="sub">${de(t.blurb)}</p>${n.join("")}<button class="ghost" id="xClose">${t.virtual?"Get the bus back":"Leave"}</button>`);r.querySelector("#xClose").onclick=()=>this.close(),this.bind(r,".opt",a=>{var o,c;if(a==="Sleep"){this.close(),e.sleep();return}if(a==="Housing")return this.showHousing();if(a==="DegeshShop")return this.showShop("track");if(a==="Businesses")return this.showBusinesses(!0);if(a==="Hardship")return e.hardship(),this.openPlace(t);if(a==="Town")return this.openPlace(Br);if(a==="Barber")return this.showBarber();if(a==="NewCard")return e.replaceCard(),this.openPlace(t);if(!((c=(o=this.hooks).onActivity)!=null&&c.call(o,a,t))){if(a.startsWith("Wait:")){e.advance(Number(a.slice(5))-e.s.hour+.01),this.openPlace(t);return}e.doActivity(a),this.openPlace(t)}})}nextOpening(t){const e=this.game,n=e.s.hour;let s=null;for(const r of t.actions){const a=oi[r];if(!a||!e.blocked(r))continue;let o=null;if(a.needsLecture){const c=e.examWeek?null:hs.find(l=>l.day===e.weekdayIndex&&l.start>n);c&&(o=c.start)}else if(a.needsExam){const c=e.examWeek?us.find(l=>l.wd===e.weekdayIndex&&l.start>n):null;c&&(o=c.start)}else a.open&&n<a.open[0]&&(o=a.open[0]);o!==null&&o-n<=8&&(s===null||o<s)&&(s=o)}return t.actions.includes("Sleep")&&e.canSleep()&&n<20&&20-n<=8&&(s=s===null?20:Math.min(s,20)),s}showHousing(){const t=this.game,e=t.s.housing,n=zn.map((r,a)=>{if(a===e)return ye(r.name,`Rent ${kt(r.rent)}/week · where you live now`,"Home",!0,a);const o=r.deposit?`${kt(r.deposit)} deposit`:"Free to move",c=r.deposit&&!t.canAfford(r.deposit);return ye(`Move to: ${r.name}`,`Rent ${kt(r.rent)}/week · sleep clears ${-r.sleepStress} Stress`,o,c,a)}),s=this.open(`<h2>Accommodation office</h2><p class="sub">Rent leaves every Monday. Your own place means proper sleep.</p>${n.join("")}<button class="ghost" id="xClose">Close</button>`);s.querySelector("#xClose").onclick=()=>this.close(),this.bind(s,".opt",r=>{t.moveHouse(Number(r)),this.showHousing()})}showWardrobe(){const t=this.game,e=pn.filter(r=>t.s.owned.includes(r.id)),n=$o.map(r=>{const a=e.filter(o=>(o.cat||"track")===r.id);return a.length?`<label class="k">${r.icon} ${r.name}</label>`+a.map(o=>{const c=t.isWearing(o.id),l=c&&(r.id==="cap"||r.id==="shoes");return ye(o.name,c?"Wearing":"In your wardrobe",l?"Take off":c?"✓":"Wear",c&&!l,o.id,o.suit)}).join(""):""}).join(""),s=this.open(`<h2>Wardrobe</h2><p class="sub">Tap something to wear it. More at the DEGESH store (south side of campus).</p>${n}<button class="ghost" id="xClose">Close</button>`);s.querySelector("#xClose").onclick=()=>this.close(),this.bind(s,".opt",r=>{t.wear(r),this.showWardrobe()})}showShop(t="track",e=null){const n=this.game,s=$o.map(l=>`<button class="chip ${l.id===t?"on":""}" data-cat="${l.id}">${l.icon} ${l.name}</button>`).join(""),a=pn.filter(l=>(l.cat||"track")===t).map(l=>{const h=n.s.owned.includes(l.id),d=n.isWearing(l.id)?'<span class="tag">Wearing</span>':h?`<button class="chip" data-wear="${l.id}">Wear</button>`:`<button class="chip buy" data-buy="${l.id}" ${n.canAfford(l.price)?"":"disabled"}>Buy ${kt(l.price)}</button>`;return`<div class="item ${e===l.id?"trying":""}">
        <div class="sw" style="background:${l.suit}">${l.piping?`<i style="background:${l.piping}"></i>`:""}</div>
        <div class="nm"><b>${de(l.name)}</b><small>${l.price?`${kt(l.price)} · `:""}Rep +${l.rep}</small></div>
        <div class="acts">${h?"":`<button class="chip" data-try="${l.id}">${e===l.id?"Trying ✓":"Try on"}</button>`}${d}</div></div>`}).join(""),o=this.open(`<h2>DEGESH</h2><p class="sub">Balance ${kt(n.s.money)}. Try things on before you buy. Every new piece gets you Rep.</p>
      <div class="row" style="margin-bottom:10px">${s}</div><div class="shop">${a}</div>
      <button class="ghost" id="xClose">Done</button>`,{cls:"shopsheet"});o.style.placeItems="center start",o.style.background="rgba(5,9,26,0.2)";const c=()=>{var l,h;(h=(l=this.hooks).tryOn)==null||h.call(l,null)};o.querySelectorAll("[data-cat]").forEach(l=>l.onclick=()=>{c(),this.showShop(l.dataset.cat)}),o.querySelectorAll("[data-try]").forEach(l=>l.onclick=()=>{var u,d;const h=pn.find(f=>f.id===l.dataset.try);(d=(u=this.hooks).tryOn)==null||d.call(u,h),this.showShop(t,h.id)}),o.querySelectorAll("[data-buy]").forEach(l=>l.onclick=()=>{c(),n.buyOutfit(l.dataset.buy),this.showShop(t)}),o.querySelectorAll("[data-wear]").forEach(l=>l.onclick=()=>{c(),n.wear(l.dataset.wear),this.showShop(t)}),o.querySelector("#xClose").onclick=()=>{c(),this.close()},o.addEventListener("pointerdown",l=>{l.target===o&&c()})}showLibrary(){const t=this.game,e=t.s,n=e.loans.map(a=>{const o=Pi.find(l=>l.id===a.id),c=a.due-e.day;return ye(`Return: ${o.title}`,`${o.module} · ${c<0?`${-c} days overdue (£1/day)`:c===0?"due today":`due in ${c} days (day ${a.due})`}`,"↩︎ Return",!1,"r:"+a.id)}).join(""),s=Pi.filter(a=>!e.loans.some(o=>o.id===a.id)).map(a=>ye(`Borrow: ${a.title}`,`${a.module} · helps your coursework and revision`,"📖 Borrow",e.loans.length>=qr,"b:"+a.id)).join(""),r=this.open(`<h2>Self-service</h2><p class="sub">Books on loan: ${e.loans.length}/${qr}. Loans last 7 days. A book for a module doubles your coursework progress on it, and any book doubles revision.</p>
      ${n?`<label class="k">Your loans</label>${n}`:""}<label class="k">On the shelves</label>${s}<button class="ghost" id="xClose">Done</button>`);r.querySelector("#xClose").onclick=()=>this.close(),this.bind(r,".opt",a=>{a.startsWith("r:")?t.returnBook(a.slice(2)):t.borrowBook(a.slice(2)),this.showLibrary()})}showBusinesses(t=!1){const e=this.game,n=ks.map(r=>{if(e.s.businesses.includes(r.id))return ye(r.name,`${r.blurb} · yours`,`+${kt(r.perDay)}/day`,!0,r.id);const a=e.s.stats.rep<r.needRep?`Needs Rep ${r.needRep}`:"";return t?ye(r.name,a||r.blurb,`${kt(r.price)} · +${kt(r.perDay)}/day`,!!a||!e.canAfford(r.price),r.id):ye(r.name,a||`${r.blurb} · buy it at the Hustle Hub`,`${kt(r.price)} · +${kt(r.perDay)}/day`,!0,r.id)}),s=this.open(`<h2>${t?"Hustle Hub":"Your businesses"}</h2><p class="sub">Businesses pay you every morning. You earn <b>${kt(e.dailyIncome)}</b> a day right now.</p>${n.join("")}<button class="ghost" id="xClose">Close</button>`);s.querySelector("#xClose").onclick=()=>this.close(),this.bind(s,".opt",r=>{e.buyBusiness(r),this.showBusinesses(t)})}showBank(){const t=this.game,e=t.s.ledger.slice(0,25).map(s=>`<tr><td>Day ${s.day} ${s.time}</td><td>${de(s.note)}</td><td class="amt ${s.amount>=0?"pos":"negc"}">${s.amount>=0?"+":""}${kt(s.amount)}</td></tr>`).join(""),n=this.open(`<h2>Bank</h2><p class="sub">Balance <b>${kt(t.s.money)}</b> · overdraft up to £500 · rent ${kt(zn[t.s.housing].rent)} every Monday · businesses +${kt(t.dailyIncome)}/day</p><table class="ledger">${e||"<tr><td>No transactions yet</td></tr>"}</table><button class="ghost" id="xClose">Close</button>`);n.querySelector("#xClose").onclick=()=>this.close()}showMissions(){const t=this.game,e=Xo.map((r,a)=>{const o=a<t.s.mission.i?"✓ Done":a===t.s.mission.i?"Now":"Locked";return ye(r.title,a===t.s.mission.i&&t.missionStep?t.missionStep.text:r.intro,o,a!==t.s.mission.i,a)}),n=hs.map(r=>`${["","Mon","Tue","Wed","Thu","Fri"][r.day]} ${r.start}:00 ${r.module}`).join(" · "),s=this.open(`<h2>Missions</h2><p class="sub">Timetable (Lecture Block): ${n}. Miss one and Grades drop.</p>${e.join("")}<button class="ghost" id="xClose">Close</button>`);s.querySelector("#xClose").onclick=()=>this.close(),this.bind(s,".opt",()=>{this.close(),this.missionAction()})}showMenu(){const t=this.hooks.isMuted(),e=this.open(`
      <h2>Menu</h2><p class="sub">Freshers ${Ic}. Your progress saves automatically in this browser.</p>
      ${ye("How to play","Tap the ground to walk, tap a building to go in. Drag to turn the camera, scroll or pinch to zoom. WASD works too.","",!0,"help")}
      ${ye(t?"Sound: off":"Sound: on","Tap to switch",t?"🔇":"🔊",!1,"mute")}
      ${ye("Save now","Also saves every time you sleep","",!1,"save")}
      ${ye("Main menu","New game, change look","",!1,"title")}
      <button class="ghost" id="xClose">Back to uni</button>`);e.querySelector("#xClose").onclick=()=>this.close(),this.bind(e,".opt",n=>{n==="mute"&&(this.hooks.toggleMute(),this.showMenu()),n==="save"&&(this.game.save(),this.close()),n==="title"&&(this.game.save(!0),location.reload())})}showDayReport(t){const e=(s,r,a,o)=>{const c=o?t[r]:Math.round(t[r]);if(!c)return`<tr><td>${s}</td><td class="amt" style="color:var(--muted)">no change</td></tr>`;const l=c>0===a;return`<tr><td>${s}</td><td class="amt ${l?"pos":"negc"}">${c>0?"+":""}${o?kt(c):c}</td></tr>`},n=this.open(`<h2>Day ${t.day} wrap-up</h2><p class="sub">${t.weekday}</p>
      <table class="ledger">${e("Money","money",!0,!0)}${e("Grades","grades",!0)}${e("Rep","rep",!0)}${e("Stress","stress",!1)}${t.heat?e("Heat","heat",!1):""}</table>
      <p class="sub" style="margin-top:12px">${t.did.length?"You did: "+de(t.did.join(", ")):"You did nothing much. Tomorrow's a new day."}</p>
      ${t.missions?`<p style="color:var(--gold);font-weight:800">Missions completed: ${t.missions}</p>`:""}
      <button class="primary" id="xClose">New day</button>`);n.querySelector("#xClose").onclick=()=>{this.close(),this.pendingTerm&&this.showTermReport()}}showTermReport(){const t=this.pendingTerm;if(this.pendingTerm=null,!t)return;const e=t.marks.map(s=>`<tr><td>${de(s.title)}</td><td class="amt ${s.mark>=40?"pos":"negc"}">${s.mark}%</td></tr>`).join(""),n=this.open(`<h2>Term ${t.term} results</h2><p class="sub">Average <b>${t.avg}%</b> · <b style="color:var(--gold)">${de(t.cls)}</b> · attendance ${t.attendance}%</p>
      <table class="ledger">${e||"<tr><td>No marks this term. Hand in your coursework!</td></tr>"}</table>
      <p class="sub" style="margin-top:12px">A new term starts today and your next student loan has landed.</p>
      <button class="primary" id="xClose">Start term ${t.term+1}</button>`);n.querySelector("#xClose").onclick=()=>{this.close(),this.pendingYear&&this.showYearReport()}}showYearReport(){const t=this.pendingYear;if(this.pendingYear=null,!t)return;const e=(s,r)=>`<tr><td>${s}</td><td class="amt">${r}</td></tr>`,n=this.open(`<div class="logo" style="font-family:'Archivo Black';font-size:44px;text-align:center;line-height:1">YEAR ${t.year}<br>COMPLETE</div>
      <p class="sub" style="text-align:center;margin-top:10px">You survived year ${t.year} of uni. Here's how it went.</p>
      <table class="ledger">
        ${e("Year average",`${t.avg}% · <span style="color:var(--gold)">${de(t.cls)}</span>`)}
        ${e("Net worth",kt(t.worth))}
        ${e("Rep",Math.round(t.rep))}
        ${e("Businesses owned",t.businesses)}
        ${e("Friends",t.friends)}
        ${e("Relationship",t.partner?"❤️ "+de(t.partner):"Single")}
        ${e("DEGESH fits",t.outfits)}
        ${e("Missions done",t.missions)}
      </table>
      <p class="sub" style="margin-top:12px">Screenshot this and flex it. Year ${t.year+1} starts now: same campus, bigger goals.</p>
      <button class="primary" id="xClose">Start year ${t.year+1}</button>`,{dismiss:!1});n.querySelector("#xClose").onclick=()=>this.close()}showCard(t,e){const n=this.hooks.cardInfo();let s=0;for(const l of n.name)s=(s*31+l.charCodeAt(0))%1e5;const r=`FU${String(26e6+s*7).slice(0,8)}`,a=this.open(`
      <div class="idcard" id="idcard">
        <div class="top"><b>FRESHERS UNIVERSITY</b><span>STUDENT</span></div>
        <div class="mid"><div class="photo" style="background:${n.look.skin}"><i style="background:${n.look.hair}"></i></div>
          <div class="who"><b>${de(n.name)}</b><small>Student no. ${r}</small><small>Valid until 07/2029</small></div></div>
        <div class="nfc">))))</div>
      </div>
      <div class="lec-k" style="margin-bottom:8px">${de(t.title||"Card reader")}</div>
      <div class="reader" id="reader"><span class="light"></span><span id="readerText">Tap your card on the reader</span></div>
      <button class="primary" id="tapCard">💳 Tap card</button>
      <button class="ghost" id="xClose">Not now</button>`,{cls:"cardsheet"}),o=l=>{this.close(),e(l)},c=()=>{a.querySelector("#tapCard").disabled=!0,a.querySelector("#idcard").classList.add("tapping"),setTimeout(()=>{var u,d,f,v;const l=a.querySelector("#reader");if(n.lost){l.classList.add("bad"),a.querySelector("#readerText").textContent="CARD BLOCKED: reported lost. Replace it at Student Services (£10).",(d=(u=this.hooks).beep)==null||d.call(u,!1);const _=a.querySelector("#tapCard");_.disabled=!1,_.textContent="OK",_.onclick=()=>o(!1);return}const h=t.onTap?t.onTap():{ok:!0,text:"ACCESS GRANTED ✓"};if(l.classList.add(h.ok?"ok":"bad"),a.querySelector("#readerText").textContent=h.text,(v=(f=this.hooks).beep)==null||v.call(f,h.ok),h.ok)setTimeout(()=>o(!0),1100);else{const _=a.querySelector("#tapCard");_.disabled=!1,_.textContent="OK",_.onclick=()=>o(!1)}},550)};a.querySelector("#tapCard").onclick=c,a.querySelector("#idcard").onclick=c,a.querySelector("#xClose").onclick=()=>o(!1)}showLecture(t,e){let n=0,s=null;const r=t.a.map((c,l)=>({t:c,right:l===0})).sort(()=>Math.random()-.5),a=()=>{if(clearTimeout(s),n>=t.slides.length)return o();t.onSlide(t.slides[n]);const c=this.open(`<div class="lec-k">${de(t.module)} · slide ${n+1}/${t.slides.length}</div>
        <div class="lec-t">${de(t.slides[n])}</div>
        <div class="lec-dots">${t.slides.map((l,h)=>`<i class="${h<=n?"on":""}"></i>`).join("")}</div>
        <button class="primary" id="lNext">${n<t.slides.length-1?"Next slide ›":"Question time ›"}</button>`,{dismiss:!1,cls:"lecsheet"});c.classList.add("lecwrap"),c.querySelector("#lNext").onclick=()=>{n++,a()},s=setTimeout(()=>{n++,a()},4500)},o=()=>{t.onSlide("Quick question!");const c=this.open(`<div class="lec-k">${de(t.module)} · quick question</div>
        <div class="lec-t">${de(t.q)}</div>
        ${r.map((l,h)=>`<button class="opt" data-id="${h}"><span style="flex:1"><div class="l">${de(l.t)}</div></span></button>`).join("")}`,{dismiss:!1,cls:"lecsheet"});c.classList.add("lecwrap"),this.bind(c,".opt",l=>{const h=r[Number(l)].right,u=this.open(`<div class="lec-k">${de(t.module)}</div>
          <div class="lec-t">${h?"✅ Correct!":"❌ Not quite"}</div>
          <p class="sub" style="text-align:center">${h?"Bonus Grades +2.":`The answer was: ${de(t.a[0])}`} The lecture wraps up.</p>
          <button class="primary" id="lDone">Finish lecture (2h)</button>`,{dismiss:!1,cls:"lecsheet"});u.classList.add("lecwrap"),u.querySelector("#lDone").onclick=()=>{this.close(),e(h)}})};a()}showBarber(){const t=this.game,e={...this.hooks.getLook()},n=()=>{const s=this.open(`<h2>Barber</h2><p class="sub">Fresh cut, ${kt(is)}. Takes 1.5 hours with the bus.</p>
        <label class="k">Hair style</label>
        <div class="row">${Uc.map((r,a)=>`<button class="chip ${e.hairStyle===a?"on":""}" data-id="${a}" data-k="style">${r}</button>`).join("")}</div>
        <label class="k">Hair colour</label>
        <div class="row">${Ri.map((r,a)=>`<button class="swatch ${e.hair===r?"on":""}" data-id="${a}" data-k="hair" style="background:${r}"></button>`).join("")}</div>
        <button class="primary" id="bGo" ${t.canAfford(is)?"":"disabled"}>Get the cut · ${kt(is)}</button>
        <button class="ghost" id="xClose">Not today</button>`);s.style.placeItems="center start",s.style.background="rgba(5,9,26,0.25)",this.bind(s,"[data-k]",(r,a)=>{a.dataset.k==="style"&&(e.hairStyle=Number(r)),a.dataset.k==="hair"&&(e.hair=Ri[Number(r)]),this.hooks.previewLook(e),n()}),s.querySelector("#bGo").onclick=()=>{t.barber(e)&&this.close()},s.querySelector("#xClose").onclick=()=>{this.hooks.previewLook(this.hooks.getLook()),this.openPlace(Br)}};this.hooks.previewLook(e),n()}showGameOver(){this.open('<h2>Kicked out</h2><p class="sub">Your grades hit zero. Uni is over... for this run.</p><button class="primary" id="xNew">Start again</button>',{dismiss:!1}).querySelector("#xNew").onclick=()=>{this.game.wipe(),location.reload()}}showChat(t){Vt("chat").classList.remove("hidden"),Vt("chatForm").onsubmit=e=>{e.preventDefault();const n=Vt("chatInput").value.trim();n&&t(n),Vt("chatInput").value="",Vt("chatInput").blur()}}addChat(t,e,n=!1){var a,o;this.campusLog.push({name:t,text:e,me:n}),this.campusLog.length>60&&this.campusLog.shift(),(o=(a=this.hooks).onCampus)==null||o.call(a);const s=Vt("chatLog"),r=document.createElement("div");for(r.innerHTML=`<b>${de(t)}:</b> ${de(e)}`,s.appendChild(r);s.children.length>40;)s.firstChild.remove();s.scrollTop=s.scrollHeight}setOnline(t,e){Vt("online").classList.toggle("live",t),Vt("onlineText").textContent=t?`${e} online`:"Offline (single-player)"}}function ye(i,t,e,n,s,r){const a=r?`<span class="swatch" style="background:${r};width:28px;height:28px;border-radius:8px;flex:none"></span>`:"";return`<button class="opt" data-id="${s}" ${n?"disabled":""}>${a}<span style="flex:1"><div class="l">${de(i)}</div><div class="d">${de(t||"")}</div></span><span class="r">${de(e||"")}</span></button>`}function wv(i){const t=i.stats||{},e=[];return t.grades&&e.push(`Grades ${t.grades>0?"+":""}${t.grades}`),t.rep&&e.push(`Rep ${t.rep>0?"+":""}${t.rep}`),t.energy&&e.push(`Energy ${t.energy>0?"+":""}${t.energy}`),t.stress&&e.push(`Stress ${t.stress>0?"+":""}${t.stress}`),t.heat&&e.push(`Heat +${t.heat}`),i.fail&&e.push(`${Math.round(i.fail.chance*100)}% risk`),e.join(" · ")}const Ev="modulepreload",Tv=function(i,t){return new URL(i,t).href},Jc={},Av=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(e.map(l=>{if(l=Tv(l,n),l in Jc)return;Jc[l]=!0;const h=l.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const _=a[v];if(_.href===l&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":Ev,h||(f.as="script"),f.crossOrigin="",f.href=l,c&&f.setAttribute("nonce",c),document.head.appendChild(f),h)return new Promise((v,_)=>{f.addEventListener("load",v),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},Cv=.2;class Rv{constructor(t,e){this.scene=t,this.ui=e,this.others=new Map,this.players=new Map,this.stats=new Map,this.handlers={},this.live=!1,this.id=Math.random().toString(36).slice(2,10),this.sendTimer=0,this.last=null}async connect(t){this.profile=t;let e=null;try{const n=await fetch("./config.json",{cache:"no-store"});n.ok&&(e=await n.json())}catch{}if(!e||!e.supabaseUrl||!e.supabaseAnonKey){this.ui.setOnline(!1);return}try{const{createClient:n}=await Av(async()=>{const{createClient:r}=await import("./index-B5W6PeoS.js");return{createClient:r}},[],import.meta.url),s=n(e.supabaseUrl,e.supabaseAnonKey,{realtime:{params:{eventsPerSecond:20}}});this.channel=s.channel(e.room||"freshers-campus",{config:{presence:{key:this.id},broadcast:{self:!1}}}),this.channel.on("presence",{event:"sync"},()=>this.syncPresence()),this.channel.on("broadcast",{event:"pos"},({payload:r})=>this.onPos(r)),this.channel.on("broadcast",{event:"chat"},({payload:r})=>this.onChat(r)),this.channel.on("broadcast",{event:"look"},({payload:r})=>this.onLook(r)),this.channel.on("broadcast",{event:"dm"},({payload:r})=>{var a,o;r.to===this.id&&((o=(a=this.handlers).onDM)==null||o.call(a,r))}),this.channel.on("broadcast",{event:"post"},({payload:r})=>{var a,o;return(o=(a=this.handlers).onPost)==null?void 0:o.call(a,r)}),this.channel.subscribe(async r=>{r==="SUBSCRIBED"?(await this.channel.track({name:t.name,look:t.look,stats:this.myStats||null}),this.live=!0,this.ui.showChat(a=>this.sendChat(a)),this.syncPresence()):(r==="CHANNEL_ERROR"||r==="TIMED_OUT"||r==="CLOSED")&&(this.live=!1,this.ui.setOnline(!1))})}catch(n){console.warn("[Freshers] online mode unavailable",n),this.ui.setOnline(!1)}}syncPresence(){var n,s;const t=this.channel.presenceState(),e=new Set(Object.keys(t).filter(r=>r!==this.id));this.players.clear(),this.stats.clear();for(const r of e){const a=t[r][t[r].length-1];this.players.set(r,a.name),this.stats.set(r,a.stats||null),this.others.has(r)||this.spawn(r,a.name,a.look)}(s=(n=this.handlers).onPlayers)==null||s.call(n);for(const r of[...this.others.keys()])e.has(r)||this.despawn(r);this.ui.setOnline(!0,e.size+1)}spawn(t,e,n){const s=ia(n);s.visible=!1;const r=Xs(e,{size:28});r.position.y=2.4,s.add(r),this.scene.add(s),this.others.set(t,{char:s,label:r,name:e,look:n,target:null,speed:0})}despawn(t){const e=this.others.get(t);e&&(this.scene.remove(e.char),this.others.delete(t))}onPos(t){this.others.has(t.id)||this.spawn(t.id,t.name||"Fresher",t.look||{});const e=this.others.get(t.id);e.char.visible||(e.char.position.set(t.x,0,t.z),e.char.visible=!0),e.target=new C(t.x,0,t.z),e.yaw=t.r}onLook(t){const e=this.others.get(t.id);e&&(e.look=t.look,e.char.setLook(t.look))}onChat(t){this.ui.addChat(t.name,t.text);const e=this.others.get(t.id);e&&this.bubble(e.char,`${t.name}: ${t.text}`)}bubble(t,e){t.userData.bubble&&t.remove(t.userData.bubble);const n=Xs(e,{bg:"rgba(255,255,255,0.92)",fg:"#111",size:30,maxWidth:420});n.position.y=3,t.add(n),t.userData.bubble=n,clearTimeout(t.userData.bubbleTimer),t.userData.bubbleTimer=setTimeout(()=>{t.remove(n),t.userData.bubble===n&&(t.userData.bubble=null)},6e3)}sendChat(t){if(!this.live)return;const e={id:this.id,name:this.profile.name,text:t.slice(0,120)};this.channel.send({type:"broadcast",event:"chat",payload:e}),this.ui.addChat(this.profile.name,e.text,!0),this.playerChar&&this.bubble(this.playerChar,`${this.profile.name}: ${e.text}`)}updateStats(t){const e=JSON.stringify(t);e!==this.lastStats&&(this.lastStats=e,this.myStats=t,this.live&&this.channel.track({name:this.profile.name,look:this.profile.look,stats:t}))}sendDM(t,e){return this.live?(this.channel.send({type:"broadcast",event:"dm",payload:{id:this.id,to:t,name:this.profile.name,text:e.slice(0,200)}}),!0):!1}sendPost(t){this.live&&this.channel.send({type:"broadcast",event:"post",payload:{id:this.id,...t}})}sendLook(t){this.profile.look=t,this.live&&this.channel.send({type:"broadcast",event:"look",payload:{id:this.id,look:t}})}update(t,e){this.playerChar=e;for(const r of this.others.values()){if(!r.target)continue;const a=r.char.position,o=a.distanceTo(r.target),c=Math.min(o,Math.max(4,o*4)*t);o>15?a.copy(r.target):o>.01&&a.add(r.target.clone().sub(a).setLength(c)),r.yaw!==void 0&&(r.char.rotation.y=Ys(r.char.rotation.y,r.yaw,Math.min(1,t*10))),r.char.animate(t,o>.05?Math.min(8,o/Math.max(t,.016)):0)}if(!this.live)return;this.sendTimer-=t;const n=e.position,s=!this.last||Math.abs(this.last.x-n.x)>.05||Math.abs(this.last.z-n.z)>.05;this.sendTimer<=0&&(s||this.sendTimer<-3)&&(this.sendTimer=Cv,this.last={x:n.x,z:n.z},this.channel.send({type:"broadcast",event:"pos",payload:{id:this.id,name:this.profile.name,look:this.profile.look,x:+n.x.toFixed(2),z:+n.z.toFixed(2),r:+e.rotation.y.toFixed(2)}}))}}const wt=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Zc=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],Pv=[{id:"messages",name:"Messages",ic:"💬",bg:"linear-gradient(135deg,#3a8bff,#2747ff)"},{id:"calls",name:"Calls",ic:"📞",bg:"linear-gradient(135deg,#5ef08f,#16a34a)"},{id:"friends",name:"Friends",ic:"👥",bg:"linear-gradient(135deg,#46e09a,#1f9d63)"},{id:"uni",name:"Uni",ic:"🎓",bg:"linear-gradient(135deg,#a77bff,#6a3fd1)"},{id:"timetable",name:"Timetable",ic:"📅",bg:"linear-gradient(135deg,#ffb36b,#ff7a2f)"},{id:"gram",name:"Campusgram",ic:"📸",bg:"linear-gradient(135deg,#ffcf3d,#ff4f7b 55%,#8a3dff)"},{id:"bank",name:"Bank",ic:"💷",bg:"linear-gradient(135deg,#2fbf7f,#0f6b45)"},{id:"jobs",name:"Jobs",ic:"💼",bg:"linear-gradient(135deg,#ffd76b,#d99a14)"},{id:"map",name:"Map",ic:"🗺️",bg:"linear-gradient(135deg,#69c2ff,#2d7fd9)"},{id:"ranks",name:"Leaderboard",ic:"🏆",bg:"linear-gradient(135deg,#ffe08a,#e0a400)"},{id:"missions",name:"Missions",ic:"🎯",bg:"linear-gradient(135deg,#ff6b6b,#c8102e)"},{id:"settings",name:"Settings",ic:"⚙️",bg:"linear-gradient(135deg,#8a93a6,#4a5266)"}];class Lv{constructor(t,e,n){this.game=t,this.ui=e,this.hooks=n,this.view=null,this.live=new Map,t.on("msg",(s,r)=>{if(r==="me")return this.badge();if(this.isOpen()&&this.view.app==="chat"&&this.view.arg===s)t.s.threads[s].unread=0,this.refresh();else{const o=t.s.threads[s],c=o==null?void 0:o.msgs[o.msgs.length-1];e.toast(`📱 ${r}: ${(c==null?void 0:c.text)||""}`,"msg"),this.isOpen()&&["home","messages","friends"].includes(this.view.app)&&this.refresh()}this.badge()}),t.on("feed",()=>{this.isOpen()&&this.view.app==="gram"&&this.refresh()})}isOpen(){return!!document.querySelector(".sheet.phone")&&!!this.view}receiveDM(t){const e="p:"+t.id,n=this.live.get(e)||{name:t.name,msgs:[],unread:0};n.name=t.name,n.msgs.push({from:t.name,text:t.text,time:this.game.timeText}),this.live.set(e,n),this.isOpen()&&this.view.app==="chat"&&this.view.arg===e?this.refresh():(n.unread++,this.ui.toast(`📱 ${t.name} (online): ${t.text}`,"msg"),this.isOpen()&&this.refresh()),this.badge()}onCampus(){this.isOpen()&&this.view.app==="chat"&&this.view.arg==="campus"&&this.refresh()}onPlayers(){this.isOpen()&&["messages","friends"].includes(this.view.app)&&this.refresh()}unreadCount(){let t=this.game.state?this.game.unread:0;for(const e of this.live.values())t+=e.unread;return t}badge(){const t=document.getElementById("phoneBadge");if(!t)return;const e=this.unreadCount();t.textContent=e>9?"9+":e,t.classList.toggle("hidden",!e)}open(t="home",e=null){if(t.startsWith("chat:")&&(e=t.slice(5),t="chat"),t==="partner"&&(this.game.s.partner?(t="chat",e="partner"):t="friends"),t==="missions")return this.view=null,this.ui.showMissions();if(t==="settings")return this.view=null,this.ui.showMenu();this.view={app:t,arg:e},this.render()}refresh(){this.isOpen()&&this.render(!0)}incoming(t){var e,n;if(!this.game.s.gameOver&&!(t==="partner"&&!this.game.s.partner)){if(this.ui.sheetOpen||this.game.paused){t==="mum"?this.game.message("mum","Mum","📞 Missed call. Call me back when you can!"):this.game.message("partner",this.game.s.partner.name,"📞 Missed call. Call me later?");return}this.view={app:"ringing",arg:t},this.render(),(n=(e=this.hooks).ring)==null||n.call(e)}}close(){this.view=null,this.ui.close()}render(t=!1){var f,v,_,m,p;const e=this.game,n=this.view,s=t?(f=document.querySelector(".phone .ph-input input"))==null?void 0:f.value:"",r=t&&((_=(v=document.activeElement)==null?void 0:v.closest)==null?void 0:_.call(v,".ph-input")),a=t?(m=document.querySelector(".phone .ph-body"))==null?void 0:m.scrollTop:0,o=((p=this[`app_${n.app}`])==null?void 0:p.call(this,n.arg))||{title:"Phone",html:""},c=n.app==="home"?"":`<div class="ph-top"><button class="ph-back" data-act="back">‹</button><b>${wt(o.title)}</b>${o.sub?`<small>${wt(o.sub)}</small>`:""}</div>`,l=`
      <div class="ph-status"><span>${e.timeText}</span><span class="ph-notch"></span><span>Day ${e.s.day} · 📶 🔋<button class="ph-x" data-act="close" aria-label="Close phone">✕</button></span></div>
      ${c}
      <div class="ph-body ${n.app==="home"?"home":""} ${n.app==="chat"?"chatbody":""}">${o.html}</div>
      ${o.foot?`<div class="ph-foot">${o.foot}</div>`:""}
      <button class="ph-home" data-act="home" aria-label="Home"></button>`,h=this.ui.open(l,{cls:"phone"});h.classList.add("phone-wrap"),h.querySelectorAll("[data-act]").forEach(S=>S.addEventListener("click",M=>{M.preventDefault(),this.act(S.dataset.act,S)}));const u=h.querySelector(".ph-input");if(u){const S=u.querySelector("input");s&&(S.value=s),r&&S.focus(),u.addEventListener("submit",M=>{M.preventDefault();const w=S.value.trim();w&&(S.value="",this.send(w))})}const d=h.querySelector(".ph-body");n.app==="chat"?d.scrollTop=d.scrollHeight:t&&(d.scrollTop=a),this.badge()}act(t,e){var o,c;const n=this.game,[s,...r]=t.split(":"),a=r.join(":");if(s==="close")return this.close();if(s==="home")return this.view.app==="home"?this.close():this.open("home");if(s==="back")return this.open(this.view.app==="chat"?this.view.from||"messages":"home");if(s==="app")return this.open(a);if(s==="chat"){const l=this.view.app;this.open("chat",a),this.view.from=l;return}if(s==="reply")return n.reply(this.view.arg,a),this.refresh();if(s==="go"){const l=a==="bus"||a==="town"?pe.find(h=>h.id==="bus"):pe.find(h=>h.id===a);this.close(),this.hooks.goTo(l);return}if(s==="submit")return n.submit(a),this.refresh();if(s==="post"){const l=n.postSelfie(this.hooks.nearestPlaceId());return l&&((c=(o=this.hooks).onPost)==null||c.call(o,l)),this.refresh()}if(s==="wear")return this.close(),this.ui.showWardrobe();if(s==="call"){const l=n.startCall(a);return l?(this.call={id:a,lines:[{from:"them",text:l}],said:new Set},this.view={app:"call",arg:a},this.render()):this.refresh()}if(s==="answer"){const l=this.view.arg;n.s.flags["call_"+l]=-1;const h=n.startCall(l);return this.call={id:l,lines:[{from:"them",text:h||"Hello?"}],said:new Set},l==="mum"&&(n.change("stress",-6,!0),n.emit("changed")),this.view={app:"call",arg:l},this.render()}if(s==="decline")return this.view.arg==="mum"?n.message("mum","Mum","You did not pick up. Call me back o!"):n.s.partner&&n.message("partner",n.s.partner.name,"Missed you. Call me later?"),this.close();if(s==="say"){const l=this.call,h=(n.callTopics(l.id).find(u=>u.id===a)||{}).text;return l.said.add(a),l.lines.push({from:"me",text:h}),l.lines.push({from:"them",text:n.callSay(l.id,a)}),a==="date"?(this.call=null,this.open("chat","partner")):this.render()}if(s==="hangup")return this.call=null,this.open("calls");if(s==="askout")return n.askOut(a),this.refresh();if(s==="date")return n.goOnDate(a)?this.close():this.refresh();if(s==="breakup")return n.breakUp(),this.open("friends");if(s==="rank")return this.rankBy=a,this.refresh()}send(t){const e=this.view.arg;if(e==="campus")return this.hooks.sendCampus(t),this.refresh();if(e.startsWith("p:")){const n=this.hooks.net(),s=this.live.get(e);if(!(n!=null&&n.sendDM(e.slice(2),t))){this.ui.toast("You're offline. Messages to players need a connection.","bad");return}s.msgs.push({from:"me",text:t,time:this.game.timeText}),this.refresh()}}app_home(){const t=this.game,e=t.openAssignments().filter(r=>t.assignState(r).work>=r.work||r.due-t.dayInTerm<=2).length,n={messages:this.unreadCount(),uni:e},s=t.examWeek?" · EXAM WEEK":"";return{title:"Home",html:`<div class="ph-clock">${t.timeText}</div>
        <div class="ph-date">${t.weekday} · Term ${t.term}, week ${t.weekInTerm} of 4${s}</div>
        <div class="ph-apps">${Pv.map(r=>`<button class="ph-app" data-act="app:${r.id}"><span class="ic" style="background:${r.bg}">${r.ic}${n[r.id]?`<i class="badge">${n[r.id]}</i>`:""}</span>${r.name}</button>`).join("")}</div>`}}app_messages(){var o;const t=this.game,e=this.hooks.net(),n=Object.entries(t.s.threads).map(([c,l])=>({id:c,th:l,last:l.msgs[l.msgs.length-1]})).sort((c,l)=>(l.last?l.last.day*100+parseFloat(l.last.time):0)-(c.last?c.last.day*100+parseFloat(c.last.time):0)),s=(c,l,h,u,d,f="")=>`<button class="ph-row" data-act="${c}"><span class="av">${l}</span><span class="tx"><b>${wt(h)}</b><small>${wt(u||"")}</small></span>${d?`<i class="badge">${d}</i>`:f}</button>`,r=e==null?void 0:e.live;let a=s("chat:campus","🌍","Campus chat",r?`${e.players.size+1} online now · everyone on campus`:"Offline: online chat needs a connection",0);for(const c of n){const l=Lr(c.id,t);a+=s("chat:"+c.id,l.icon,l.name,c.last?(c.last.from==="me"?"You: ":"")+c.last.text:"",c.th.unread)}for(const[c,l]of this.live)a+=s("chat:"+c,"🟢",l.name+" (online)",(o=l.msgs[l.msgs.length-1])==null?void 0:o.text,l.unread);if(r&&e.players.size){a+='<div class="ph-h">Online now</div>';for(const[c,l]of e.players)this.live.has("p:"+c)||(a+=s("chat:p:"+c,"🟢",l,"Real player · tap to message",0,'<span class="ph-pill">Message</span>'))}return{title:"Messages",html:a}}app_chat(t){var l,h;const e=this.game;let n,s,r="",a="";if(t==="campus"){n="Campus chat";const u=this.hooks.net();a=u!=null&&u.live?`${u.players.size+1} online`:"Offline",s=this.ui.campusLog.map(d=>({from:d.me?"me":d.name,text:d.text})),r=u!=null&&u.live?Qc("Message everyone on campus"):'<p class="ph-note">Online chat needs a connection.</p>'}else if(t.startsWith("p:")){const u=this.live.get(t)||{name:((l=this.hooks.net())==null?void 0:l.players.get(t.slice(2)))||"Player",msgs:[],unread:0};this.live.set(t,u),u.unread=0,n=u.name,a="Real player · online",s=u.msgs,r=Qc(`Message ${u.name}`)}else{const u=(h=e.s.threads)[t]||(h[t]={msgs:[],unread:0});u.unread=0,n=Lr(t,e).name,s=u.msgs,t.startsWith("f:")&&(a=Za(e.s.friends[t.slice(2)]||0));const f=e.replies(t);t==="uni"?r='<button class="ph-pill big" data-act="app:uni">Open the Uni app</button>':t==="partner"&&e.s.partner?(a=`Together · bond ${e.s.partner.bond}`,r=`<div class="ph-h" style="margin-top:0">Plan a date</div><div class="ph-chips">${Xh.map(v=>{const _=e.dateBlocked(v);return`<button class="ph-chip" data-act="date:${v.id}" ${_?"disabled":""} title="${wt(_||"")}">${wt(v.name)} · ${kt(v.cost)}</button>`}).join("")}</div>`):f.length&&(r=`<div class="ph-chips">${f.map(v=>`<button class="ph-chip" data-act="reply:${v.id}" ${v.used?"disabled":""}>${wt(v.text)}${v.used?" ✓":""}</button>`).join("")}</div>`)}const o=t==="flat"||t==="campus",c=`<div class="msgs">${s.length?s.map(u=>`<div class="bub ${u.from==="me"?"me":"them"}">${o&&u.from!=="me"?`<b>${wt(u.from)}</b>`:""}${wt(u.text)}${u.time?`<small>${wt(u.time)}</small>`:""}</div>`).join(""):'<p class="ph-note">No messages yet. Say hi!</p>'}</div>`;return this.badge(),{title:n,sub:a,html:c,foot:r}}app_friends(){var r;const t=this.game,e=this.hooks.net(),n=Object.entries(t.s.friends).sort((a,o)=>o[1]-a[1]);let s="";if(t.s.partner){const a=t.s.partner;s+=`<div class="ph-love"><span class="av">❤️</span><span class="tx"><b>${wt(a.name)}</b><small>Together since day ${a.since} · bond ${a.bond}/100. Keep in touch or it fades.</small><span class="lv"><i style="width:${a.bond}%;background:#ff4f7b"></i></span></span><button class="ph-pill" data-act="chat:partner">Text</button></div>
        <button class="ph-link" data-act="breakup">Break up</button>`}s+=n.length?"":'<p class="ph-note">Tap students walking around campus to chat. Everyone you meet shows up here, and you can text them.</p>';for(const[a,o]of n){if(a===((r=t.s.partner)==null?void 0:r.name))continue;const c=!t.s.partner&&o>=60;s+=`<div class="ph-row"><span class="av">${wt(a[0])}</span><button class="tx" data-act="chat:f:${wt(a)}" style="background:none;text-align:left"><b>${wt(a)}</b><small>${Za(o)}</small><span class="lv"><i style="width:${o}%"></i></span></button>${c?`<button class="ph-pill pink" data-act="askout:${wt(a)}" ${t.askOutBlocked(a)?"disabled":""}>❤️ Ask out</button>`:""}<button class="ph-pill" data-act="chat:f:${wt(a)}">Text</button></div>`}if(e!=null&&e.live&&e.players.size){s+='<div class="ph-h">Real players online</div>';for(const[a,o]of e.players)s+=`<button class="ph-row" data-act="chat:p:${a}"><span class="av">🟢</span><span class="tx"><b>${wt(o)}</b><small>On campus right now</small></span><span class="ph-pill">Message</span></button>`}return s+='<p class="ph-note">Chat in person, text and call to get closer. Mates (30+) share notes, close friends (50+) lend money, and at 60+ you can ask them out.</p>',{title:"Friends",sub:`${n.length} friends`,html:s}}app_uni(){var c;const t=this.game,e=t.s,n=t.dayInTerm,s=t.uniAverage,r=e.uni.held?Math.round(e.uni.attended/e.uni.held*100):100;let a=`<div class="ph-cards">
      <div class="ph-card"><small>Term ${t.term} · week ${t.weekInTerm}</small><b>${t.examWeek?"Exam week":`Day ${n} of 28`}</b></div>
      <div class="ph-card"><small>Average</small><b>${s===null?"–":`${s}% · ${Fn(s)}`}</b></div>
      <div class="ph-card"><small>Attendance</small><b>${r}%</b></div></div>`;a+='<div class="ph-h">Coursework</div>';for(const l of zr){const h=t.assignState(l);let u,d="";if(h.done)u=h.mark===0?'<span class="neg">Missed · 0%</span>':`<span class="pos">Submitted · ${h.mark}% (${Fn(h.mark)})</span>`;else if(n<l.set)u=`Set on ${t.dayLabel(l.set)}`;else{const f=l.due-n;u=`Due ${t.dayLabel(l.due)} 23:59 · ${Math.min(h.work,l.work)}/${l.work} sessions${f<=2?` · <span class="neg">${f===0?"due today":f+" days left"}</span>`:""}`,d=h.work>=l.work?`<button class="ph-pill gold" data-act="submit:${l.id}">Submit</button>`:'<button class="ph-pill" data-act="go:library">Library</button>'}a+=`<div class="ph-row static"><span class="av">📝</span><span class="tx"><b>${wt(l.title)}</b><small>${wt(l.module)} · ${u}</small></span>${d}</div>`}a+='<div class="ph-h">Exams · week 4, Sports Hall</div>';for(const l of us){const h=e.uni.assign[t.examKey(l)],u=h?h.mark===0?'<span class="neg">Missed · 0%</span>':h.mark==null?"In progress":`<span class="pos">${h.mark}% (${Fn(h.mark)})</span>`:`${Zc[l.wd-1]} ${l.start}:00 · revision so far: ${e.uni.revision}`;a+=`<div class="ph-row static"><span class="av">🖊️</span><span class="tx"><b>${wt(l.module)}</b><small>${u}</small></span>${!h&&t.examWeek?'<button class="ph-pill" data-act="go:sports">Go</button>':""}</div>`}a+='<div class="ph-h">Lecture register</div>';const o=Object.values(e.uni.register||{}).slice(-6).reverse();return a+=o.length?o.map(l=>`<div class="ph-line"><span>Day ${l.day} · ${wt(l.module)}</span><b class="${l.late?"neg":"pos"}">${wt(l.time)}${l.late?" late":" ✓"}</b></div>`).join(""):'<p class="ph-note">Tap your card on the green reader in the lecture theatre to register.</p>',a+='<div class="ph-h">Card log (tap in / out)</div>',a+=(e.uni.log||[]).slice(0,6).map(l=>`<div class="ph-line"><span>Day ${l.day} · ${wt(l.where)}</span><b>${wt(l.in)} → ${wt(l.out||"on site")}</b></div>`).join("")||'<p class="ph-note">No taps yet. Tap in at the Lecture Block or Library gates.</p>',(c=e.loans)!=null&&c.length&&(a+='<div class="ph-h">Library loans</div>',a+=e.loans.map(l=>{const h=Pi.find(d=>d.id===l.id),u=l.due-e.day;return`<div class="ph-line"><span>${wt((h==null?void 0:h.title)||l.id)}</span><b class="${u<0?"neg":""}">${u<0?`${-u}d overdue`:`due day ${l.due}`}</b></div>`}).join("")),e.uni.marks.length&&(a+='<div class="ph-h">All marks</div>',a+=e.uni.marks.slice(-10).reverse().map(l=>`<div class="ph-line"><span>T${l.term} · ${wt(l.title)}</span><b>${l.mark}%</b></div>`).join("")),a+='<p class="ph-note">Do coursework sessions in the Library, then submit here before 23:59 on the deadline. Revision opens in week 3. Your term average decides your grade: 70+ First, 60+ 2:1, 50+ 2:2, 40+ Third.</p>',{title:"Uni Portal",sub:`Term ${t.term}`,html:a}}app_timetable(){const t=this.game;let e="";for(let n=1;n<=7;n++){const s=n===t.weekdayIndex,r=t.examWeek?us.filter(a=>a.wd===n).map(a=>`<span class="slot exam">${a.start}:00 EXAM: ${wt(a.module)} · Sports Hall</span>`):hs.filter(a=>a.day===n).map(a=>{const o=t.s.attended[`${t.s.day-t.weekdayIndex+n}:${a.start}`];return`<span class="slot">${String(a.start).padStart(2,"0")}:00–${a.start+a.hours}:00 ${wt(a.module)} · Lecture Block${o?" ✓":""}</span>`});e+=`<div class="ph-day ${s?"today":""}"><b>${Zc[n-1]}</b><div>${r.join("")||'<span class="slot free">Free</span>'}</div></div>`}return e+='<p class="ph-note">Miss a lecture and Grades drop. Week 4 of every term is exam week, with no lectures.</p>',{title:"Timetable",sub:`Week ${t.weekInTerm} of term ${t.term}`,html:e}}app_bank(){const t=this.game,e=t.s,n=e.ledger.slice(0,30).map(s=>`<div class="ph-line"><span>Day ${s.day} ${s.time} · ${wt(s.note)}</span><b class="${s.amount>=0?"pos":"neg"}">${s.amount>=0?"+":""}${kt(s.amount)}</b></div>`).join("");return{title:"Bank",html:`<div class="ph-balance"><small>Current account</small><b class="${e.money<0?"neg":""}">${kt(e.money)}</b><small>Overdraft up to £500 · rent ${kt(zn[e.housing].rent)} every Monday · businesses +${kt(t.dailyIncome)}/day</small></div>
        <div class="ph-h">Transactions</div>${n||'<p class="ph-note">No transactions yet.</p>'}`}}app_jobs(){const t=this.game,e=Object.entries(oi).filter(([,s])=>{var r,a;return((r=s.money)==null?void 0:r.type)==="JobWage"||((a=s.money)==null?void 0:a.type)==="HustleProfit"});let n="";for(const[s,r]of e){const a=pe.find(l=>l.actions.includes(s))||(Br.actions.includes(s)?{id:"bus",name:"Town (bus stop)"}:null),o=t.blocked(s),c=r.open?`${r.open[0]}:00–${r.open[1]===24?"00":r.open[1]}:00`:"";n+=`<button class="ph-row" data-act="go:${a==null?void 0:a.id}"><span class="av">💼</span><span class="tx"><b>${wt(r.name)}</b><small>${wt((a==null?void 0:a.name)||"")} · ${c}${o?" · "+wt(o):""}</small></span><span class="ph-pill gold">+${kt(r.money.amount)}</span></button>`}return n+=`<div class="ph-h">Passive income</div><button class="ph-row" data-act="go:hub"><span class="av">🏢</span><span class="tx"><b>Your businesses</b><small>${t.s.businesses.length} owned · buy more at the Hustle Hub</small></span><span class="ph-pill gold">+${kt(t.dailyIncome)}/day</span></button>`,{title:"Jobs",sub:"Tap a job to walk there",html:n}}app_map(){return{title:"Map",sub:"Tap to walk there",html:[...pe].sort((e,n)=>e.name.localeCompare(n.name)).map(e=>`<button class="ph-row" data-act="go:${e.id}"><span class="av" style="background:${e.colour}"></span><span class="tx"><b>${wt(e.name)}</b><small>${wt(e.blurb)}</small></span><span class="ph-pill">Go</span></button>`).join("")}}app_calls(){const t=this.game;let e='<div class="ph-h" style="margin-top:4px">Contacts</div>';for(const n of t.contacts()){const s=t.callBlocked(n.id),r=n.kind==="mum"?"Family":n.kind==="partner"?`Partner · bond ${t.s.partner.bond}`:Za(n.level);e+=`<div class="ph-row"><span class="av">${n.kind==="mum"?"👩🏾":n.kind==="partner"?"❤️":wt(n.name[0])}</span><span class="tx"><b>${wt(n.name)}</b><small>${wt(s||r)}</small></span><button class="ph-pill green" data-act="call:${wt(n.id)}" ${s?"disabled":""}>📞 Call</button></div>`}return t.contacts().length<2&&(e+='<p class="ph-note">Chat to students on campus to add friends. You can call friends at 20+.</p>'),t.s.calls.length&&(e+='<div class="ph-h">Recent</div>',e+=t.s.calls.slice(0,8).map(n=>`<div class="ph-line"><span>${wt(Lr(n.who,t).name)}</span><b>Day ${n.day} ${wt(n.time)}</b></div>`).join("")),{title:"Calls",sub:"One call each a day",html:e}}app_ringing(t){var n;const e=t==="mum"?"Mum ❤️":((n=this.game.s.partner)==null?void 0:n.name)||"Unknown";return{title:"Incoming call",html:`<div class="ph-callscreen ringing"><div class="big-av">${t==="mum"?"👩🏾":"❤️"}</div><b>${wt(e)}</b><small>is calling…</small></div>`,foot:'<div class="ph-callbtns"><button class="ph-round red" data-act="decline">✕<small>Decline</small></button><button class="ph-round green" data-act="answer">📞<small>Answer</small></button></div>'}}app_call(t){const e=this.game,n=this.call;if(!n)return this.app_calls();const s=Lr(t,e).name,r=e.callTopics(t).filter(a=>!n.said.has(a.id));return{title:s,sub:"On a call",html:`<div class="ph-callscreen"><div class="big-av">${t==="mum"?"👩🏾":t==="partner"?"❤️":wt(s[0])}</div><b>${wt(s)}</b><small>${n.lines.length>1?"Connected":"Connected · say something"}</small></div>
        <div class="msgs">${n.lines.map(a=>`<div class="bub ${a.from==="me"?"me":"them"}">${wt(a.text)}</div>`).join("")}</div>`,foot:`<div class="ph-chips">${r.map(a=>`<button class="ph-chip" data-act="say:${a.id}">${wt(a.text)}</button>`).join("")}</div><button class="ph-pill big red" data-act="hangup" style="margin-top:8px">End call</button>`}}app_ranks(){const t=this.game,e=this.hooks.net(),n=this.rankBy||"worth",s=[{name:t.s.name+" (you)",me:!0,...t.myStats()},...t.rivals()];if(e!=null&&e.live)for(const[c,l]of e.stats)l&&s.push({name:(e.players.get(c)||"Player")+" 🟢",live:!0,...l});s.sort((c,l)=>(l[n]||0)-(c[n]||0));const r=c=>n==="worth"?kt(c.worth):n==="rep"?`Rep ${c.rep}`:`${c.avg}%`,o=`<div class="ph-chips" style="margin-bottom:8px">${[["worth","Net worth"],["rep","Rep"],["avg","Grades"]].map(([c,l])=>`<button class="ph-chip ${n===c?"on":""}" data-act="rank:${c}">${l}</button>`).join("")}</div>`+s.slice(0,25).map((c,l)=>`<div class="ph-rank ${c.me?"me":""}"><span class="pos">${l<3?["🥇","🥈","🥉"][l]:l+1}</span><b>${wt(c.name)}</b><span class="val">${r(c)}</span></div>`).join("")+`<p class="ph-note">${e!=null&&e.live?"Real players online show with 🟢. ":""}Net worth is your money plus what your businesses are worth.</p>`;return{title:"Leaderboard",sub:e!=null&&e.live?`${e.players.size+1} online`:"Campus",html:o}}app_gram(){var a;const t=this.game,e=t.canPost(),n=this.hooks.nearestPlaceId(),s=((a=pe.find(o=>o.id===n))==null?void 0:a.name)||"campus";let r=`<button class="ph-post" data-act="post" ${e?"disabled":""}><span>📷</span><span><b>${e?"Posted today":"Post a selfie"}</b><small>${e?"Come back tomorrow":`At ${wt(s)} · better fits and more Rep = more likes`}</small></span></button>`;return r+=t.s.feed.map(o=>`<div class="ph-feed ${o.mine?"mine":""}"><div class="who"><span class="av">${wt(o.who[0]||"?")}</span><b>${wt(o.who)}</b><small>Day ${o.day} ${wt(o.time||"")}</small></div><div class="pic" style="background:${Dv(o.who+o.text)}">${wt(o.text)}</div><div class="likes">❤️ ${o.likes}</div></div>`).join("")||'<p class="ph-note">Nothing yet. New posts appear every morning.</p>',{title:"Campusgram",html:r}}}function Lr(i,t){return i==="partner"?{name:t!=null&&t.s.partner?`❤️ ${t.s.partner.name}`:"Ex",icon:"❤️"}:Yc[i]?Yc[i]:i.startsWith("f:")?{name:i.slice(2),icon:i[2]}:{name:i,icon:"💬"}}function Za(i){return i>=60?`Close friend · ${i}`:i>=30?`Mate · ${i}`:`Acquaintance · ${i}`}function Qc(i){return`<form class="ph-input"><input maxlength="200" placeholder="${wt(i)}" autocomplete="off" /><button>Send</button></form>`}function Dv(i){let t=0;for(const e of i)t=(t*31+e.charCodeAt(0))%360;return`linear-gradient(135deg, hsl(${t} 70% 45%), hsl(${(t+60)%360} 70% 30%))`}let Fe=null,Li=!1;try{Li=localStorage.getItem("freshers_muted")==="1"}catch{}const Iv=()=>Li;function jh(){Li=!Li;try{localStorage.setItem("freshers_muted",Li?"1":"0")}catch{}}function sa(){if(!Fe)try{Fe=new(window.AudioContext||window.webkitAudioContext)}catch{return}Fe.state==="suspended"&&Fe.resume()}function Si(i,{len:t=.09,type:e="sine",vol:n=.12,gap:s=0}={}){if(Li||!Fe)return;let r=Fe.currentTime;for(const a of i){const o=Fe.createOscillator(),c=Fe.createGain();o.type=e,Array.isArray(a)?(o.frequency.setValueAtTime(a[0],r),o.frequency.linearRampToValueAtTime(a[1],r+t)):o.frequency.value=a,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(n,r+.008),c.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(c).connect(Fe.destination),o.start(r),o.stop(r+t+.02),r+=t+s}}function Uv(i=.05,t=.05){if(Li||!Fe)return;const e=Math.floor(Fe.sampleRate*i),n=Fe.createBuffer(1,e,Fe.sampleRate),s=n.getChannelData(0);let r=0;for(let c=0;c<e;c++)r+=(Math.random()*2-1-r)*.2,s[c]=r*(1-c/e);const a=Fe.createBufferSource(),o=Fe.createGain();o.gain.value=t,a.buffer=n,a.connect(o).connect(Fe.destination),a.start()}const De={tap:()=>Si([[700,900]],{len:.05,vol:.05}),action:()=>Si([[880,1320]],{len:.09}),moneyIn:()=>Si([988,1319],{len:.07,type:"square",vol:.05}),moneyOut:()=>Si([[520,330]],{len:.14,type:"triangle",vol:.1}),notify:()=>Si([660],{len:.06,vol:.06}),bad:()=>Si([[300,200]],{len:.16,type:"sawtooth",vol:.04}),mission:()=>Si([523,659,784,1047],{len:.11,type:"square",vol:.05}),step:()=>Uv(.045,.06)},Jh="freshers_web_profile_v1",th=5.2,eh=8.5,$n=document.getElementById("scene"),yl=matchMedia("(pointer: coarse)").matches,Yn=new D0({canvas:$n,antialias:!yl,powerPreference:"high-performance"});Yn.setPixelRatio(Math.min(devicePixelRatio,yl?1.5:2));Yn.shadowMap.enabled=!0;Yn.shadowMap.type=ah;Yn.toneMapping=oh;Yn.toneMappingExposure=1.05;Yn.outputColorSpace=He;const xn=new I0,Tn=new an(45,1,.5,400),Xn=new dv(xn),et=new Kh;function Nv(){try{return JSON.parse(localStorage.getItem(Jh))}catch{return null}}function Zh(i){try{localStorage.setItem(Jh,JSON.stringify(i))}catch{}}let se=Nv();const Qh={skin:ki[1],hair:Ri[0],hairStyle:0};function Sn(i,t=null){return{...i,...et.outfitLook(t||et.state||{outfit:"royal"})}}const ot=ia(Sn((se==null?void 0:se.look)||Qh,{outfit:"royal"}));ot.position.set(Nc[0],0,Nc[1]);ot.rotation.y=Math.PI;xn.add(ot);const Qs=new Mv(xn,Xn);let Us=null;function kv(i){Us&&ot.remove(Us),Us=Xs(i,{size:28,bg:"rgba(255,207,61,0.9)",fg:"#1a1300"}),Us.position.y=2.45,ot.add(Us)}const li=new Et(new na(.35,.55,24),new nn({color:"#ffcf3d",transparent:!0,opacity:0,depthWrite:!1}));li.rotation.x=-Math.PI/2;li.position.y=.1;xn.add(li);const tn=new Et(new gl(.55),new ae({color:"#ffcf3d",emissive:"#ffb000",emissiveIntensity:.6}));tn.visible=!1;xn.add(tn);let _e=null;const xe=new bv(et,{previewLook:i=>ot.setLook(Sn(i)),goTo:(i,t)=>{i&&ra(i,t)},onActivity:i=>i==="Lecture"&&(yt==null?void 0:yt.id)==="lecture"?su():!1,cardInfo:()=>({name:se.name,look:se.look,lost:!!et.s.flags.lostCard}),beep:i=>i?De.moneyIn():De.bad(),tryOn:i=>{if(!i)return ot.setLook(Sn(se.look));const t={...et.s};["track","hoodie","tee"].includes(i.cat||"track")?t.outfit=i.id:i.cat==="cap"?t.cap=i.id:t.shoes=i.id,ot.setLook(Sn(se.look,t))},isMuted:Iv,toggleMute:jh,onSheet:i=>{Di=i,i&&(Ae=[],cn=null,vn=null)},openPhone:i=>en.open(i||"home"),getLook:()=>se.look,onCampus:()=>en==null?void 0:en.onCampus()}),en=new Lv(et,xe,{goTo:i=>{i&&ra(i)},net:()=>_e,sendCampus:i=>_e==null?void 0:_e.sendChat(i),nearestPlaceId:()=>{let i=null,t=12;for(const e of pe){const n=Math.hypot(ot.position.x-e.door[0],ot.position.z-e.door[1]);n<t&&(t=n,i=e.id)}return i||"default"},onPost:i=>_e==null?void 0:_e.sendPost({name:i.who,text:i.text,likes:i.likes}),ring:()=>{De.notify(),setTimeout(()=>De.notify(),350),setTimeout(()=>De.notify(),700)}});et.on("incoming",i=>setTimeout(()=>en.incoming(i),80));et.on("restyle",i=>{se.look={...se.look,hair:i.hair,hairStyle:i.hairStyle},Zh(se),ot.setLook(Sn(se.look)),_e==null||_e.sendLook(Sn(se.look))});let Di=!1;et.on("notify",(i,t)=>{t==="bad"?De.bad():t==="mission"?De.mission():De.notify()});et.on("money",i=>i>0?De.moneyIn():De.moneyOut());et.on("activity",()=>De.action());et.on("look",()=>{ot.setLook(Sn(se.look)),_e==null||_e.sendLook(Sn(se.look))});et.on("mission",()=>la());function Hr(i){i?(et.wipe(),et.newGame(se)):et.load()||et.newGame(se),ot.setLook(Sn(se.look)),kv(se.name),et.s.pos&&ot.position.set(et.s.pos[0],0,et.s.pos[1]),xe.showHud(),la(),et.paused=!1,et.notify(`Welcome to uni, ${se.name}. Tap the gold button to see where to go.`,"mission"),_e=new Rv(xn,xe),_e.handlers={onDM:t=>en.receiveDM(t),onPost:t=>et.addPost(t.name||"Fresher",String(t.text||"").slice(0,80),Number(t.likes)||0),onPlayers:()=>en.onPlayers()},_e.connect({name:se.name,look:Sn(se.look)}),en.badge()}function tu(){const i=Kh.hasSave()&&!!se;xe.showTitle({hasSave:i,profile:se,onContinue:()=>Hr(!1),onNew:()=>se?Hr(!0):qo(()=>Hr(!0)),onEdit:()=>qo(()=>tu())})}function qo(i){xe.showCreator(se||{name:"",look:Qh},t=>{se=t,Zh(t),et.state&&(et.s.name=t.name,et.s.look=t.look),ot.setLook(Sn(t.look)),i()})}let yt=null;const Qa={};let Gn=null,ii=null,En=!1;const Kr=()=>yt||Xn;function eu(i,t){var n;const e=Qa[n=i.id]||(Qa[n]=new pv(xn,i.id,i));yt&&yt!==e&&yt.show(!1),yt=e,e.show(!0),Ae=[],cn=null,vn=null,Gn=null,ii=null,ot.position.set(e.entrance[0],0,e.entrance[1]),ot.rotation.y=Math.PI,Jt.target.copy(ot.position),document.body.classList.add("indoors"),De.action(),et.notify(`You walked into the ${i.name}.`),la(),t&&iu(t)}function xl(){if(!yt)return;const i=yt.place;yt.gate&&yt.sideOf(ot.position.z)==="in"&&et.forgotTapOut(),yt.show(!1),yt=null,En=!1,ot.sitting=!1,Ae=[],Gn=null,ii=null,ot.position.set(i.door[0],0,i.door[1]+(i.door[1]>i.z?1.4:-1.4)),ot.rotation.y=i.door[1]>i.z?0:Math.PI,Jt.target.copy(ot.position),document.body.classList.remove("indoors"),la()}const nh={TapIn:"card",Register:"register",Borrow:"kiosk",BuyOutfit:"shop"};function qs(i){return(yt==null?void 0:yt.hotspots.find(t=>t.kind===i))||null}function nu(i){if(!yt||!i)return null;if(nh[i])return qs(nh[i]);const t=i.startsWith("Lecture")?"Lecture":i;return yt.hotspots.find(e=>(e.actions||[]).some(n=>{var s,r;return n===t||((r=(s=oi[n])==null?void 0:s.tags)==null?void 0:r.includes(t))}))||null}function iu(i){const t=nu(i);t&&Ii(t)}let ss=!1;function Ii(i){const t=yt.gate;if(t&&!t.open&&i.kind!=="card"&&i.kind!=="cardout"){const s=yt.sideOf(ot.position.z),r=yt.sideOf(i.z);s!==r&&(ii=i,i=qs(s==="out"?"card":"cardout"))}Gn=i,cn=null,vn=null;const[e,n]=yt.toWorld(i);Ks(e,n)}function Sl(i){const t=yt.place;if(i.kind==="exit")return xl();const e=()=>{if(ii){const n=ii;ii=null,setTimeout(()=>Ii(n),150)}};if(i.kind==="card"||i.kind==="cardout"){const n=i.kind==="cardout";return yt.gate.open?e():xe.showCard({title:`${t.name}: tap ${n?"out":"in"}`,onTap:()=>({ok:!0,text:n?"TAPPED OUT ✓ See you soon":"ACCESS GRANTED ✓ Tapped in"})},s=>{if(!s){ii=null;return}n?et.tapOut(t.name):et.tapIn(t.name),yt.openGates(!0,ot.position.z),e()})}if(i.kind==="register")return xe.showCard({title:"Lecture attendance register",onTap:()=>et.registerAttendance()},n=>{n&&ss&&et.currentLecture()?setTimeout(()=>Ii(qs("seat")),150):ss=!1});if(i.kind==="kiosk")return xe.showCard({title:"Library self-service",onTap:()=>({ok:!0,text:"CARD READ ✓"})},n=>{n&&setTimeout(()=>xe.showLibrary(),150)});if(i.kind==="shop")return xe.showShop(i.cat);if(i.kind==="board")return en.open("timetable");if(i.kind==="wardrobe")return xe.showWardrobe();if(i.kind==="seat"){if(et.currentLecture()&&!et.isRegistered()&&!et.blocked("Lecture"))return ss=!0,et.notify("Register your attendance first: tap your card on the green reader."),Ii(qs("register"));if(ss&&et.currentLecture()&&(ss=!1,su()))return}if(i.kind==="seat")return xe.openPlace({...t,name:"Lecture Theatre 1",blurb:`Your lectures. ${et.nextLectureText()}`,actions:["Lecture"]});xe.openPlace({...t,name:`${t.name}: ${i.label}`,blurb:i.blurb||t.blurb,actions:i.actions})}function Fv(){if(!yt)return null;for(const i of yt.hotspots){const[t,e]=yt.toWorld(i);if(Math.hypot(ot.position.x-t,ot.position.z-e)<1.5)return i}return null}function su(){if(et.blocked("Lecture"))return!1;if(!et.isRegistered())return xe.close(),ss=!0,et.notify("Register your attendance first: tap your card on the green reader."),Ii(qs("register")),!0;const i=et.currentLecture(),t=Vc[i.module]||Vc["Intro to Uni Life"],e=t[Math.floor(Math.random()*t.length)],n=et.s.hour>i.start+.25;xe.close();const[s,r]=yt.seats[0];return Ae=[],ot.position.set(yt.ox+s,0,r),ot.rotation.y=Math.PI,ot.sitting=!0,En=!0,yt.slides.draw(i.module,[e.slides[0]]),n&&et.notify("You walked in late. The lecturer gives you a look.","bad"),xe.showLecture({module:i.module,slides:e.slides,q:e.q,a:e.a,late:n,onSlide:a=>yt.slides.draw(i.module,[a])},a=>{et.doActivity("Lecture"),a&&(et.change("grades",2,!0),et.notify("You got the question right. Bonus Grades +2","good"),et.emit("changed")),yt.slides.draw("Lecture Theatre 1",["That's all for today","Remember your coursework deadlines"]),ot.sitting=!1,En=!1,ot.position.set(yt.ox,0,-.2)}),!0}let Ae=[],cn=null,vn=null;const Xe=new Set;let to=0;function Ks(i,t){Ae=_l(Kr(),[ot.position.x,ot.position.z],[i,t])||[],li.position.set(i,.1,t),li.material.opacity=1}let Ko=null;function ra(i,t=null){if(yt){if(yt.id===i.id){t?iu(t):et.notify(`You're already in the ${i.name}.`);return}xl()}cn=i,vn=null,Ko=t,Ks(i.door[0],i.door[1]+(i.door[1]>i.z?.6:-.6))}function aa(i,t=null){Yh.includes(i.id)?eu(i,t):xe.openPlace(i)}function Ov(){for(const i of pe)if(Math.hypot(ot.position.x-i.door[0],ot.position.z-i.door[1])<2.6)return i;return null}function Bv(i){if(!et.state)return;let t=0;const e=(Xe.has("KeyD")||Xe.has("ArrowRight")?1:0)-(Xe.has("KeyA")||Xe.has("ArrowLeft")?1:0),n=(Xe.has("KeyS")||Xe.has("ArrowDown")?1:0)-(Xe.has("KeyW")||Xe.has("ArrowUp")?1:0),s=Xe.has("ShiftLeft")||Xe.has("ShiftRight"),r=Di||et.paused||et.s.gameOver||En;Me.active&&(ih=Me.x,sh=Me.y);const a=Me.active?ih:e,o=Me.active?sh:n;if(!r&&(a||o)){Ae=[],cn=null,vn=null;const c=new C(-Math.sin(Jt.yaw),0,-Math.cos(Jt.yaw)),l=new C(-c.z,0,c.x),h=Math.min(1,Math.hypot(a,o)),u=l.multiplyScalar(a).add(c.multiplyScalar(-o)).normalize();t=s||Me.active&&h>.92?eh:th*(Me.active?Math.max(.45,h):1),Hv(u.x*t*i,u.z*t*i),ot.rotation.y=Ys(ot.rotation.y,Math.atan2(u.x,u.z),Math.min(1,i*12))}else if(!r&&Ae.length){const[c,l]=Ae[0],h=c-ot.position.x,u=l-ot.position.z,d=Math.hypot(h,u);if(t=d+zv()>18||s?eh:th,d<.15)Ae.shift();else{const v=Math.min(d,t*i);ot.position.x+=h/d*v,ot.position.z+=u/d*v,ot.rotation.y=Ys(ot.rotation.y,Math.atan2(h,u),Math.min(1,i*12))}Ae.length||Gv()}if(!r&&vn){const c=vn.char.position;if(Math.hypot(c.x-ot.position.x,c.z-ot.position.z)<2){const h=vn;vn=null,Ae=[],Qs.chat(h,et,se.name)}else(!Ae.length||Math.random()<i*2)&&(Ae=_l(Kr(),[ot.position.x,ot.position.z],[c.x,c.z])||[])}if(ot.animate(i,t),t>0&&(to-=i,to<=0&&(to=t>7?.27:.38,De.step())),yt){const c=Fv();ys=c,_s=null,xe.setPrompt(!Di&&!En&&c&&!Gn?`${c.icon||""} Tap: ${c.label}`:null);const l=yt.place.door;et.state&&(et.s.pos=[l[0],l[1]+(l[1]>yt.place.z?1.4:-1.4)])}else{const c=Ov();ys=null,xe.setPrompt(!Di&&c&&!cn?Yh.includes(c.id)?`🚪 Go inside: ${c.name}`:`Tap to go into ${c.name}`:null),_s=c,et.state&&(et.s.pos=[+ot.position.x.toFixed(1),+ot.position.z.toFixed(1)])}}let _s=null,ys=null,ih=0,sh=0;document.getElementById("prompt").addEventListener("click",()=>{ys?Sl(ys):_s&&aa(_s)});function zv(){let i=0;for(let t=1;t<Ae.length;t++)i+=Math.hypot(Ae[t][0]-Ae[t-1][0],Ae[t][1]-Ae[t-1][1]);return i}function Hv(i,t){const e=ot.position;Kr().collides(e.x+i,e.z,.45)||(e.x+=i),Kr().collides(e.x,e.z+t,.45)||(e.z+=t)}function Gv(){if(Gn){const i=Gn;Gn=null,Sl(i);return}if(cn){const i=cn,t=Ko;cn=null,Ko=null,aa(i,t)}}const Jt={yaw:.35,pitch:.82,dist:19,target:new C,manualAt:-1e9,side:"south"};function ru(i){const t=En&&yt?new C(yt.ox,0,-8.5):yt?ot.position.clone().add(new C(0,0,-3.5)):ot.position;Jt.target.lerp(t,Math.min(1,i*(En?2.5:6)));const e=ot.position.z;if(e>8?Jt.side="north":e<3&&(Jt.side="south"),!(Xe.size>0||Me.active)&&performance.now()-Jt.manualAt>6e3){const c=yt?0:Jt.side==="north"?Math.PI+.35:.35;Jt.yaw=Ys(Jt.yaw,c,Math.min(1,i*1.8))}const s=En?19:yt?Math.min(Jt.dist,15):Jt.dist,r=En?.62:yt?Math.max(Jt.pitch,.9):Jt.pitch,a=Math.cos(r),o=Math.sin(r);Tn.position.set(Jt.target.x+Math.sin(Jt.yaw)*s*a,Jt.target.y+s*o,Jt.target.z+Math.cos(Jt.yaw)*s*a),Tn.lookAt(Jt.target.x,Jt.target.y+1,Jt.target.z)}const eo=new $h;let Vv=0;function Wv(){if(++Vv%3||yt)return;const t=ot.position.clone().add(new C(0,1.4,0)).clone().sub(Tn.position);eo.set(Tn.position,t.clone().normalize()),eo.far=t.length();const e=new Set(eo.intersectObjects(Xn.foliage,!1).map(n=>n.object));for(const n of Xn.foliage){const s=e.has(n)?.25:1;n.material.opacity!==s&&(n.material.opacity+=(s-n.material.opacity)*.5,Math.abs(n.material.opacity-s)<.05&&(n.material.opacity=s),n.material.depthWrite=n.material.opacity>.9)}}const rs=new $h,Vn=new Map;let Ti=null;function $v(i,t){const e=$n.getBoundingClientRect();rs.setFromCamera(new st((i-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1),Tn)}function Xv(i,t){if(!et.state||Di||et.paused||(sa(),$v(i,t),En))return;if(yt){const r=rs.intersectObjects(yt.placeMeshes,!1);if(r.length){De.tap(),Ii(r[0].object.userData.hotspot);return}const a=rs.intersectObject(yt.ground,!1)[0];a&&(Gn=null,ii=null,Ks(a.point.x,a.point.z),De.tap());return}const e=rs.intersectObjects(Qs.hitMeshes,!1);if(e.length){vn=e[0].object.userData.student,cn=null,De.tap();return}const n=rs.intersectObjects(Xn.placeMeshes,!1);if(n.length){const r=n[0].object.userData.place;De.tap(),Math.hypot(ot.position.x-r.door[0],ot.position.z-r.door[1])<3?aa(r):ra(r);return}const s=rs.intersectObject(Xn.ground,!1)[0];s&&(cn=null,vn=null,Ks(s.point.x,s.point.z),De.tap())}$n.addEventListener("pointerdown",i=>{if(sa(),$n.setPointerCapture(i.pointerId),Vn.set(i.pointerId,{x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY,button:i.button}),Vn.size===2){const[t,e]=[...Vn.values()];Ti={pinch:Math.hypot(t.x-e.x,t.y-e.y),dist:Jt.dist}}});$n.addEventListener("pointermove",i=>{const t=Vn.get(i.pointerId);if(!t)return;const e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,Vn.size===2&&(Ti!=null&&Ti.pinch)){const[s,r]=[...Vn.values()];Jt.dist=$s.clamp(Ti.dist*Ti.pinch/Math.max(20,Math.hypot(s.x-r.x,s.y-r.y)),10,48);return}(Math.hypot(t.x-t.sx,t.y-t.sy)>(i.pointerType==="touch"?14:8)||t.button===2)&&(t.dragged=!0,Jt.manualAt=performance.now(),Jt.yaw-=e*.006,Jt.pitch=$s.clamp(Jt.pitch+n*.004,.45,1.35))});const au=i=>{const t=Vn.get(i.pointerId);Vn.delete(i.pointerId),Vn.size<2&&(Ti=null),t&&!t.dragged&&t.button!==2&&i.type==="pointerup"&&Xv(i.clientX,i.clientY)};$n.addEventListener("pointerup",au);$n.addEventListener("pointercancel",au);$n.addEventListener("contextmenu",i=>i.preventDefault());$n.addEventListener("wheel",i=>{i.preventDefault(),Jt.dist=$s.clamp(Jt.dist*(i.deltaY>0?1.1:.9),10,48)},{passive:!1});addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(Xe.add(i.code),sa(),et.state&&(i.code==="KeyE"&&!Di&&(ys?Sl(ys):_s&&aa(_s)),i.code==="Escape"&&et.state&&!et.s.gameOver&&xe.close(),i.code==="KeyF"&&oa(!0),i.code==="KeyM"&&jh(),i.code==="KeyP"&&!et.s.gameOver&&(en.isOpen()?en.close():en.open("home"))))});addEventListener("keyup",i=>{Xe.delete(i.code),i.code==="KeyF"&&oa(!1)});addEventListener("blur",()=>{Xe.clear(),oa(!1)});const ou=document.getElementById("ff");function oa(i){et.fastForward=i,ou.classList.toggle("on",i),xe.updateClock()}ou.addEventListener("click",()=>oa(!et.fastForward));const Me={active:!1,x:0,y:0,id:null},Fi=document.getElementById("joy"),lu=document.getElementById("joyKnob");yl&&(document.body.classList.add("touch"),Fi.classList.remove("hidden"));const cu=i=>{const t=Fi.getBoundingClientRect(),e=t.width/2;let n=i.clientX-(t.left+e),s=i.clientY-(t.top+e);const r=Math.hypot(n,s);r>e&&(n*=e/r,s*=e/r),Me.x=n/e,Me.y=s/e,Math.hypot(Me.x,Me.y)<.15&&(Me.x=0,Me.y=0),lu.style.transform=`translate(${n}px, ${s}px)`};Fi.addEventListener("pointerdown",i=>{i.preventDefault(),sa(),Me.active=!0,Me.id=i.pointerId;try{Fi.setPointerCapture(i.pointerId)}catch{}Ae=[],cn=null,Gn=null,cu(i)});Fi.addEventListener("pointermove",i=>{Me.active&&i.pointerId===Me.id&&cu(i)});const hu=i=>{i.pointerId===Me.id&&(Me.active=!1,Me.x=Me.y=0,lu.style.transform="")};Fi.addEventListener("pointerup",hu);Fi.addEventListener("pointercancel",hu);function la(){const i=et.state?xe.missionPlace():null;if(yt){const t=et.missionStep,e=i&&i.id===yt.id&&t?nu(t.id):null;tn.visible=!!e,e&&(tn.userData.pos=yt.toWorld(e));return}tn.visible=!!i,i&&(tn.userData.at=i,tn.userData.pos=i.door)}const jr=document.querySelector("#minimap canvas"),zt=jr.getContext("2d");function Yv(){const i=jr.width,t=i/120,e=o=>(o+60)*t,n=o=>(o+60)*t;zt.fillStyle="#4f8a40",zt.fillRect(0,0,i,i),zt.fillStyle="#cfc8b8",zt.fillRect(e(-3),0,6*t,i),zt.fillRect(0,n(-3),i,6*t),zt.fillRect(e(-47),n(-39),92*t,4*t),zt.fillRect(e(8),n(10),44*t,4*t),zt.fillStyle="#3f9a4a",zt.fillRect(e(41),n(-53.5),16*t,11*t),zt.fillStyle="#c8102e",zt.fillRect(e(47),n(-13),10*t,3*t);for(const o of pe)zt.fillStyle=o.colour,zt.fillRect(e(o.x-o.w/2),n(o.z-o.d/2),o.w*t,o.d*t);zt.fillStyle="#ffffff";for(const o of Qs.list)zt.beginPath(),zt.arc(e(o.char.position.x),n(o.char.position.z),3,0,7),zt.fill();if(_e){zt.fillStyle="#39d98a";for(const o of _e.others.values())zt.beginPath(),zt.arc(e(o.char.position.x),n(o.char.position.z),4,0,7),zt.fill()}if(tn.visible){const o=tn.userData.at;zt.fillStyle="#ffcf3d",zt.fillRect(e(o.door[0])-6,n(o.door[1])-6,12,12)}const s=e(ot.position.x),r=n(ot.position.z),a=ot.rotation.y;zt.save(),zt.translate(s,r),zt.rotate(-a+Math.PI),zt.fillStyle="#ffcf3d",zt.strokeStyle="#000",zt.lineWidth=2,zt.beginPath(),zt.moveTo(0,-10),zt.lineTo(7,8),zt.lineTo(-7,8),zt.closePath(),zt.fill(),zt.stroke(),zt.restore()}jr.addEventListener("click",i=>{const t=jr.getBoundingClientRect(),e=(i.clientX-t.left)/t.width*120-60,n=(i.clientY-t.top)/t.height*120-60;Ks(e,n)});function uu(){const i=innerWidth,t=innerHeight;Yn.setSize(i,t,!1),Tn.aspect=i/t,Tn.fov=i<t?60:45,Tn.updateProjectionMatrix()}addEventListener("resize",uu);uu();const qv=new tv;function du(){const i=Math.min(.05,qv.getDelta()),t=performance.now();if(et.state&&!Di&&et.tick(i),Bv(i),Qs.update(i,yt?new C(9999,0,9999):ot.position,t),_e==null||_e.update(i,ot),ru(i),Wv(),li.material.opacity>0&&(li.material.opacity=Math.max(0,li.material.opacity-i*1.2)),tn.visible){const e=tn.userData.pos;tn.position.set(e[0],(yt?2.9:3.2)+Math.sin(t/300)*.25,e[1]),tn.rotation.y+=i*2}yt?(Xn.setTime(13,ot.position),xn.background.set("#121a33"),xn.fog.color.set("#121a33"),yt.update(i,t,ot.position)):Xn.setTime(et.state?et.s.hour:15,ot.position),Yn.render(xn,Tn),et.state&&!yt&&Yv(),requestAnimationFrame(du)}Xn.setTime(15,ot.position);ru(1);Yn.render(xn,Tn);document.getElementById("loading").remove();requestAnimationFrame(du);setInterval(()=>et.state&&!et.s.gameOver&&et.save(!0),3e4);setInterval(()=>{et.state&&_e&&_e.updateStats(et.myStats())},15e3);document.addEventListener("visibilitychange",()=>{document.hidden&&et.state&&et.save(!0)});se?tu():qo(()=>Hr(!0));window.__tapHot=i=>Ii(i);window.__freshers={game:et,player:ot,ui:xe,phone:en,walkToPlace:ra,PLACES:pe,students:Qs,enterInterior:eu,exitInterior:xl,get inside(){return yt},get net(){return _e}};
