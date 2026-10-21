(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nl="169",wu=0,Ol=1,Eu=2,fh=1,ph=2,On=3,hi=0,Ke=1,Tn=2,ri=0,hs=1,Bl=2,zl=3,Hl=4,Tu=5,Ei=100,Au=101,Cu=102,Ru=103,Pu=104,Lu=200,Du=201,Iu=202,Uu=203,lo=204,co=205,Nu=206,ku=207,Fu=208,Ou=209,Bu=210,zu=211,Hu=212,Gu=213,Vu=214,ho=0,uo=1,fo=2,ms=3,po=4,mo=5,go=6,vo=7,il=0,Wu=1,$u=2,ai=0,Xu=1,Yu=2,qu=3,mh=4,Ku=5,ju=6,Ju=7,gh=300,gs=301,vs=302,_o=303,yo=304,ta=306,xo=1e3,Ci=1001,Mo=1002,hn=1003,Zu=1004,rr=1005,vn=1006,_a=1007,Ri=1008,Xn=1009,vh=1010,_h=1011,Xs=1012,sl=1013,Ni=1014,zn=1015,Qs=1016,rl=1017,al=1018,_s=1020,yh=35902,xh=1021,Mh=1022,xn=1023,Sh=1024,bh=1025,us=1026,ys=1027,wh=1028,ol=1029,Eh=1030,ll=1031,cl=1033,Nr=33776,kr=33777,Fr=33778,Or=33779,So=35840,bo=35841,wo=35842,Eo=35843,To=36196,Ao=37492,Co=37496,Ro=37808,Po=37809,Lo=37810,Do=37811,Io=37812,Uo=37813,No=37814,ko=37815,Fo=37816,Oo=37817,Bo=37818,zo=37819,Ho=37820,Go=37821,Br=36492,Vo=36494,Wo=36495,Th=36283,$o=36284,Xo=36285,Yo=36286,Qu=3200,td=3201,hl=0,ed=1,ii="",Ve="srgb",di="srgb-linear",ul="display-p3",ea="display-p3-linear",$r="linear",ve="srgb",Xr="rec709",Yr="p3",Hi=7680,Gl=519,nd=512,id=513,sd=514,Ah=515,rd=516,ad=517,od=518,ld=519,qo=35044,Vl="300 es",Hn=2e3,qr=2001;class bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wl=1234567;const Hs=Math.PI/180,Ys=180/Math.PI;function Vn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Ie(s,t,e){return Math.max(t,Math.min(e,s))}function dl(s,t){return(s%t+t)%t}function cd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function hd(s,t,e){return s!==t?(e-s)/(t-s):0}function Gs(s,t,e){return(1-e)*s+e*t}function ud(s,t,e,n){return Gs(s,t,1-Math.exp(-e*n))}function dd(s,t=1){return t-Math.abs(dl(s,t*2)-t)}function fd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function pd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function md(s,t){return s+Math.floor(Math.random()*(t-s+1))}function gd(s,t){return s+Math.random()*(t-s)}function vd(s){return s*(.5-Math.random())}function _d(s){s!==void 0&&(Wl=s);let t=Wl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yd(s){return s*Hs}function xd(s){return s*Ys}function Md(s){return(s&s-1)===0&&s!==0}function Sd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function bd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wd(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),v=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*v,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*v,o*l);break;case"ZYZ":s.set(c*v,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _n(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const qs={DEG2RAD:Hs,RAD2DEG:Ys,generateUUID:Vn,clamp:Ie,euclideanModulo:dl,mapLinear:cd,inverseLerp:hd,lerp:Gs,damp:ud,pingpong:dd,smoothstep:fd,smootherstep:pd,randInt:md,randFloat:gd,randFloatSpread:vd,seededRandom:_d,degToRad:yd,radToDeg:xd,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:bd,setQuaternionFromProperEuler:wd,normalize:re,denormalize:_n};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,i,r,a,o,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],_=i[0],m=i[3],p=i[6],M=i[1],S=i[4],w=i[7],L=i[2],A=i[5],T=i[8];return r[0]=a*_+o*M+c*L,r[3]=a*m+o*S+c*A,r[6]=a*p+o*w+c*T,r[1]=l*_+h*M+u*L,r[4]=l*m+h*S+u*A,r[7]=l*p+h*w+u*T,r[2]=d*_+f*M+v*L,r[5]=d*m+f*S+v*A,r[8]=d*p+f*w+v*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,v=e*u+n*d+i*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ya.makeScale(t,e)),this}rotate(t){return this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ya=new Ht;function Ch(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ed(){const s=Kr("canvas");return s.style.display="block",s}const $l={};function zr(s){s in $l||($l[s]=!0,console.warn(s))}function Td(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ad(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Xl=new Ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Yl=new Ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Es={[di]:{transfer:$r,primaries:Xr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Ve]:{transfer:ve,primaries:Xr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ea]:{transfer:$r,primaries:Yr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Yl),fromReference:s=>s.applyMatrix3(Xl)},[ul]:{transfer:ve,primaries:Yr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Yl),fromReference:s=>s.applyMatrix3(Xl).convertLinearToSRGB()}},Rd=new Set([di,ea]),ie={enabled:!0,_workingColorSpace:di,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Rd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=Es[t].toReference,i=Es[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Es[s].primaries},getTransfer:function(s){return s===ii?$r:Es[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(Es[t].luminanceCoefficients)}};function ds(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Gi;class Pd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gi===void 0&&(Gi=Kr("canvas")),Gi.width=t.width,Gi.height=t.height;const n=Gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ld=0;class Rh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ma(i[a].image)):r.push(Ma(i[a]))}else r=Ma(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ma(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dd=0;class We extends bs{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Ci,i=Ci,r=vn,a=Ri,o=xn,c=Xn,l=We.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Vn(),this.name="",this.source=new Rh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=gh;We.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,i=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],v=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(v+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,w=(f+1)/2,L=(p+1)/2,A=(h+d)/4,T=(u+_)/4,R=(v+m)/4;return S>w&&S>L?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=A/n,r=T/n):w>L?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=A/i,r=R/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=T/r,i=R/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-v)*(m-v)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Id extends bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new We(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Rh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends Id{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ph extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ud extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tr{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],v=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==v){let m=1-o;const p=c*d+l*f+h*v+u*_,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const L=Math.sqrt(S),A=Math.atan2(L,p*M);m=Math.sin(m*A)/L,o=Math.sin(o*A)/L}const w=o*M;if(c=c*m+d*w,l=l*m+f*w,h=h*m+v*w,u=u*m+_*w,m===1-o){const L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+h*u+c*f-l*d,t[e+1]=c*v+h*d+l*u-o*f,t[e+2]=l*v+h*f+o*d-c*u,t[e+3]=h*v-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),v=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u+d*f*v;break;case"YZX":this._x=d*h*u+l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u-d*f*v;break;case"XZY":this._x=d*h*u-l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sa=new C,ql=new tr;class er{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),or.subVectors(this.max,Ts),Vi.subVectors(t.a,Ts),Wi.subVectors(t.b,Ts),$i.subVectors(t.c,Ts),Jn.subVectors(Wi,Vi),Zn.subVectors($i,Wi),pi.subVectors(Vi,$i);let e=[0,-Jn.z,Jn.y,0,-Zn.z,Zn.y,0,-pi.z,pi.y,Jn.z,0,-Jn.x,Zn.z,0,-Zn.x,pi.z,0,-pi.x,-Jn.y,Jn.x,0,-Zn.y,Zn.x,0,-pi.y,pi.x,0];return!ba(e,Vi,Wi,$i,or)||(e=[1,0,0,0,1,0,0,0,1],!ba(e,Vi,Wi,$i,or))?!1:(lr.crossVectors(Jn,Zn),e=[lr.x,lr.y,lr.z],ba(e,Vi,Wi,$i,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ln=[new C,new C,new C,new C,new C,new C,new C,new C],fn=new C,ar=new er,Vi=new C,Wi=new C,$i=new C,Jn=new C,Zn=new C,pi=new C,Ts=new C,or=new C,lr=new C,mi=new C;function ba(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){mi.fromArray(s,r);const o=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),c=t.dot(mi),l=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Nd=new er,As=new C,wa=new C;class fl{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Nd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(As,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(wa)),this.expandByPoint(As.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new C,Ea=new C,cr=new C,Qn=new C,Ta=new C,hr=new C,Aa=new C;class Lh{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ea.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(Ea);const r=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=Qn.dot(this.direction),c=-Qn.dot(cr),l=Qn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,v;if(h>0)if(u=a*c-o,d=a*o-c,v=r*h,u>=0)if(d>=-v)if(d<=v){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-v?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=v?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ea).addScaledVector(cr,d),f}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,i,r){Ta.subVectors(e,t),hr.subVectors(n,t),Aa.crossVectors(Ta,hr);let a=this.direction.dot(Aa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,t);const c=o*this.direction.dot(hr.crossVectors(Qn,hr));if(c<0)return null;const l=o*this.direction.dot(Ta.cross(Qn));if(l<0||c+l>a)return null;const h=-o*Qn.dot(Aa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,i,r,a,o,c,l,h,u,d,f,v,_,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,d,f,v,_,m)}set(t,e,n,i,r,a,o,c,l,h,u,d,f,v,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),a=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,v=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+v*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=v+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,v=l*h,_=l*u;e[0]=d+_*o,e[4]=v*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,v=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,v=o*h,_=o*u;e[0]=c*h,e[4]=v*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,v=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=v*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+v,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*c,f=a*l,v=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Fd)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),ti.crossVectors(n,Qe),ti.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),ti.crossVectors(n,Qe)),ti.normalize(),ur.crossVectors(Qe,ti),i[0]=ti.x,i[4]=ur.x,i[8]=Qe.x,i[1]=ti.y,i[5]=ur.y,i[9]=Qe.y,i[2]=ti.z,i[6]=ur.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],_=n[6],m=n[10],p=n[14],M=n[3],S=n[7],w=n[11],L=n[15],A=i[0],T=i[4],R=i[8],$=i[12],g=i[1],y=i[5],N=i[9],F=i[13],I=i[2],V=i[6],O=i[10],K=i[14],z=i[3],st=i[7],tt=i[11],it=i[15];return r[0]=a*A+o*g+c*I+l*z,r[4]=a*T+o*y+c*V+l*st,r[8]=a*R+o*N+c*O+l*tt,r[12]=a*$+o*F+c*K+l*it,r[1]=h*A+u*g+d*I+f*z,r[5]=h*T+u*y+d*V+f*st,r[9]=h*R+u*N+d*O+f*tt,r[13]=h*$+u*F+d*K+f*it,r[2]=v*A+_*g+m*I+p*z,r[6]=v*T+_*y+m*V+p*st,r[10]=v*R+_*N+m*O+p*tt,r[14]=v*$+_*F+m*K+p*it,r[3]=M*A+S*g+w*I+L*z,r[7]=M*T+S*y+w*V+L*st,r[11]=M*R+S*N+w*O+L*tt,r[15]=M*$+S*F+w*K+L*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],_=t[7],m=t[11],p=t[15];return v*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+_*(+e*c*f-e*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+m*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],_=t[13],m=t[14],p=t[15],M=u*m*l-_*d*l+_*c*f-o*m*f-u*c*p+o*d*p,S=v*d*l-h*m*l-v*c*f+a*m*f+h*c*p-a*d*p,w=h*_*l-v*u*l+v*o*f-a*_*f-h*o*p+a*u*p,L=v*u*c-h*_*c-v*o*d+a*_*d+h*o*m-a*u*m,A=e*M+n*S+i*w+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=M*T,t[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*T,t[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*p+n*c*p)*T,t[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*T,t[4]=S*T,t[5]=(h*m*r-v*d*r+v*i*f-e*m*f-h*i*p+e*d*p)*T,t[6]=(v*c*r-a*m*r-v*i*l+e*m*l+a*i*p-e*c*p)*T,t[7]=(a*d*r-h*c*r+h*i*l-e*d*l-a*i*f+e*c*f)*T,t[8]=w*T,t[9]=(v*u*r-h*_*r-v*n*f+e*_*f+h*n*p-e*u*p)*T,t[10]=(a*_*r-v*o*r+v*n*l-e*_*l-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*T,t[12]=L*T,t[13]=(h*_*i-v*u*i+v*n*d-e*_*d-h*n*m+e*u*m)*T,t[14]=(v*o*i-a*_*i-v*n*c+e*_*c+a*n*m-e*o*m)*T,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*d+e*o*d)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,v=r*u,_=a*h,m=a*u,p=o*u,M=c*l,S=c*h,w=c*u,L=n.x,A=n.y,T=n.z;return i[0]=(1-(_+p))*L,i[1]=(f+w)*L,i[2]=(v-S)*L,i[3]=0,i[4]=(f-w)*A,i[5]=(1-(d+p))*A,i[6]=(m+M)*A,i[7]=0,i[8]=(v+S)*T,i[9]=(m-M)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Xi.set(i[0],i[1],i[2]).length();const a=Xi.set(i[4],i[5],i[6]).length(),o=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],pn.copy(this);const l=1/r,h=1/a,u=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Hn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,v;if(o===Hn)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===qr)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Hn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*l,f=(n+i)*h;let v,_;if(o===Hn)v=(a+r)*u,_=-2*u;else if(o===qr)v=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xi=new C,pn=new _e,kd=new C(0,0,0),Fd=new C(1,1,1),ti=new C,ur=new C,Qe=new C,Kl=new _e,jl=new tr;class wn{constructor(t=0,e=0,n=0,i=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jl.setFromEuler(this),this.setFromQuaternion(jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Od=0;const Jl=new C,Yi=new tr,In=new _e,dr=new C,Cs=new C,Bd=new C,zd=new tr,Zl=new C(1,0,0),Ql=new C(0,1,0),tc=new C(0,0,1),ec={type:"added"},Hd={type:"removed"},qi={type:"childadded",child:null},Ca={type:"childremoved",child:null};class Ne extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new C,e=new wn,n=new tr,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new Ht}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(Zl,t)}rotateY(t){return this.rotateOnAxis(Ql,t)}rotateZ(t){return this.rotateOnAxis(tc,t)}translateOnAxis(t,e){return Jl.copy(t).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zl,t)}translateY(t){return this.translateOnAxis(Ql,t)}translateZ(t){return this.translateOnAxis(tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Cs,dr,this.up):In.lookAt(dr,Cs,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(In),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ec),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ec),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,Bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ne.DEFAULT_UP=new C(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new C,Un=new C,Ra=new C,Nn=new C,Ki=new C,ji=new C,nc=new C,Pa=new C,La=new C,Da=new C,Ia=new we,Ua=new we,Na=new we;class cn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mn.subVectors(t,e),i.cross(mn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){mn.subVectors(i,e),Un.subVectors(n,e),Ra.subVectors(t,e);const a=mn.dot(mn),o=mn.dot(Un),c=mn.dot(Ra),l=Un.dot(Un),h=Un.dot(Ra),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,v=(a*h-o*c)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(o,Nn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ia.setScalar(0),Ua.setScalar(0),Na.setScalar(0),Ia.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,n),Na.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ia,r.x),a.addScaledVector(Ua,r.y),a.addScaledVector(Na,r.z),a}static isFrontFacing(t,e,n,i){return mn.subVectors(n,e),Un.subVectors(t,e),mn.cross(Un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),mn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Ki.subVectors(i,n),ji.subVectors(r,n),Pa.subVectors(t,n);const c=Ki.dot(Pa),l=ji.dot(Pa);if(c<=0&&l<=0)return e.copy(n);La.subVectors(t,i);const h=Ki.dot(La),u=ji.dot(La);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ki,a);Da.subVectors(t,r);const f=Ki.dot(Da),v=ji.dot(Da);if(v>=0&&f<=v)return e.copy(r);const _=f*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(ji,o);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return nc.subVectors(r,i),o=(u-h)/(u-h+(f-v)),e.copy(i).addScaledVector(nc,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Ki,a).addScaledVector(ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},fr={h:0,s:0,l:0};function ka(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=dl(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ka(a,r,t+1/3),this.g=ka(a,r,t),this.b=ka(a,r,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=Dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=xa(t.r),this.g=xa(t.g),this.b=xa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ie.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ie(Oe.r*255,0,255))*65536+Math.round(Ie(Oe.g*255,0,255))*256+Math.round(Ie(Oe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,r=Oe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ve){ie.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(fr);const n=Gs(ei.h,fr.h,e),i=Gs(ei.s,fr.s,e),r=Gs(ei.l,fr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Bt;Bt.NAMES=Dh;let Gd=0;class Bi extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=hs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=co,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==co&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rn extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new C,pr=new at;class Mn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qo,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qo&&(t.usage=this.usage),t}}class Ih extends Mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Uh extends Mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Mn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vd=0;const on=new _e,Fa=new Ne,Ji=new C,tn=new er,Rs=new er,De=new C;class $e extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ch(t)?Uh:Ih)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new he(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(tn.min,Rs.min),tn.expandByPoint(De),De.addVectors(tn.max,Rs.max),tn.expandByPoint(De)):(tn.expandByPoint(Rs.min),tn.expandByPoint(Rs.max))}tn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)De.fromBufferAttribute(o,l),c&&(Ji.fromBufferAttribute(t,l),De.add(Ji)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new C,c[R]=new C;const l=new C,h=new C,u=new C,d=new at,f=new at,v=new at,_=new C,m=new C;function p(R,$,g){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,$),u.fromBufferAttribute(n,g),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,$),v.fromBufferAttribute(r,g),h.sub(l),u.sub(l),f.sub(d),v.sub(d);const y=1/(f.x*v.y-v.x*f.y);isFinite(y)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(y),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(y),o[R].add(_),o[$].add(_),o[g].add(_),c[R].add(m),c[$].add(m),c[g].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,$=M.length;R<$;++R){const g=M[R],y=g.start,N=g.count;for(let F=y,I=y+N;F<I;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const S=new C,w=new C,L=new C,A=new C;function T(R){L.fromBufferAttribute(i,R),A.copy(L);const $=o[R];S.copy($),S.sub(L.multiplyScalar(L.dot($))).normalize(),w.crossVectors(A,$);const y=w.dot(c[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,y)}for(let R=0,$=M.length;R<$;++R){const g=M[R],y=g.start,N=g.count;for(let F=y,I=y+N;F<I;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,v=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[v++]=l[f++]}return new Mn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ic=new _e,gi=new Lh,mr=new fl,sc=new C,gr=new C,vr=new C,_r=new C,Oa=new C,yr=new C,rc=new C,xr=new C;class wt extends Ne{constructor(t=new $e,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){yr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Oa.fromBufferAttribute(u,t),a?yr.addScaledVector(Oa,h):yr.addScaledVector(Oa.sub(e),h))}e.add(yr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(mr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(mr,sc)===null||gi.origin.distanceToSquared(sc)>(t.far-t.near)**2))&&(ic.copy(r).invert(),gi.copy(t.ray).applyMatrix4(ic),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){const m=d[v],p=a[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=M,L=S;w<L;w+=3){const A=o.getX(w),T=o.getX(w+1),R=o.getX(w+2);i=Mr(this,p,t,n,l,h,u,A,T,R),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=v,p=_;m<p;m+=3){const M=o.getX(m),S=o.getX(m+1),w=o.getX(m+2);i=Mr(this,a,t,n,l,h,u,M,S,w),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){const m=d[v],p=a[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=M,L=S;w<L;w+=3){const A=w,T=w+1,R=w+2;i=Mr(this,p,t,n,l,h,u,A,T,R),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=v,p=_;m<p;m+=3){const M=m,S=m+1,w=m+2;i=Mr(this,a,t,n,l,h,u,M,S,w),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Wd(s,t,e,n,i,r,a,o){let c;if(t.side===Ke?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===hi,o),c===null)return null;xr.copy(o),xr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(xr);return l<e.near||l>e.far?null:{distance:l,point:xr.clone(),object:s}}function Mr(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,gr),s.getVertexPosition(c,vr),s.getVertexPosition(l,_r);const h=Wd(s,t,e,n,gr,vr,_r,rc);if(h){const u=new C;cn.getBarycoord(rc,gr,vr,_r,u),i&&(h.uv=cn.getInterpolatedAttribute(i,o,c,l,u,new at)),r&&(h.uv1=cn.getInterpolatedAttribute(r,o,c,l,u,new at)),a&&(h.normal=cn.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new C,materialIndex:0};cn.getNormal(gr,vr,_r,d.normal),h.face=d,h.barycoord=u}return h}class Vt extends $e{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,i,a,2),v("x","z","y",1,-1,t,n,-e,i,a,3),v("x","y","z",1,-1,t,e,n,i,r,4),v("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function v(_,m,p,M,S,w,L,A,T,R,$){const g=w/T,y=L/R,N=w/2,F=L/2,I=A/2,V=T+1,O=R+1;let K=0,z=0;const st=new C;for(let tt=0;tt<O;tt++){const it=tt*y-F;for(let At=0;At<V;At++){const Yt=At*g-N;st[_]=Yt*M,st[m]=it*S,st[p]=I,l.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=A>0?1:-1,h.push(st.x,st.y,st.z),u.push(At/T),u.push(1-tt/R),K+=1}}for(let tt=0;tt<R;tt++)for(let it=0;it<T;it++){const At=d+it+V*tt,Yt=d+it+V*(tt+1),X=d+(it+1)+V*(tt+1),Z=d+(it+1)+V*tt;c.push(At,Yt,Z),c.push(Yt,X,Z),z+=6}o.addGroup(f,z,$),f+=z,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(s){const t={};for(let e=0;e<s.length;e++){const n=xs(s[e]);for(const i in n)t[i]=n[i]}return t}function $d(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Nh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Xd={clone:xs,merge:He};var Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kh extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new C,ac=new at,oc=new at;class ln extends kh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,ac,oc),e.subVectors(oc,ac)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,Qi=1;class Kd extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ln(Zi,Qi,t,e);i.layers=this.layers,this.add(i);const r=new ln(Zi,Qi,t,e);r.layers=this.layers,this.add(r);const a=new ln(Zi,Qi,t,e);a.layers=this.layers,this.add(a);const o=new ln(Zi,Qi,t,e);o.layers=this.layers,this.add(o);const c=new ln(Zi,Qi,t,e);c.layers=this.layers,this.add(c);const l=new ln(Zi,Qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Fh extends We{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class jd extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vt(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ri});r.uniforms.tEquirect.value=e;const a=new wt(i,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=vn),new Kd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Ba=new C,Jd=new C,Zd=new Ht;class bi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ba.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ba),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zd.getNormalMatrix(t),i=this.coplanarPoint(Ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new fl,Sr=new C;class ml{constructor(t=new bi,e=new bi,n=new bi,i=new bi,r=new bi,a=new bi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],v=i[9],_=i[10],m=i[11],p=i[12],M=i[13],S=i[14],w=i[15];if(n[0].setComponents(c-r,d-l,m-f,w-p).normalize(),n[1].setComponents(c+r,d+l,m+f,w+p).normalize(),n[2].setComponents(c+a,d+h,m+v,w+M).normalize(),n[3].setComponents(c-a,d-h,m-v,w-M).normalize(),n[4].setComponents(c-o,d-u,m-_,w-S).normalize(),e===Hn)n[5].setComponents(c+o,d+u,m+_,w+S).normalize();else if(e===qr)n[5].setComponents(o,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Sr.x=i.normal.x>0?t.max.x:t.min.x,Sr.y=i.normal.y>0?t.max.y:t.min.y,Sr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Oh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Qd(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],_=u[f];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class oi extends $e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,f=[],v=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*d-a;for(let S=0;S<l;S++){const w=S*u-r;v.push(w,-M,0),_.push(0,0,1),m.push(S/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const S=M+l*p,w=M+l*(p+1),L=M+1+l*(p+1),A=M+1+l*p;f.push(S,w,A),f.push(w,L,A)}this.setIndex(f),this.setAttribute("position",new he(v,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.widthSegments,t.heightSegments)}}var tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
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
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pf=`#ifdef USE_IRIDESCENCE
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
#endif`,mf=`#ifdef USE_BUMPMAP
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,Ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`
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
}`,If=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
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
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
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
#endif`,Qf=`struct PhysicalMaterial {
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
}`,tp=`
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hp=`#if defined( USE_POINTS_UV )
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
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bp=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,cm=`#define DISTANCE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Em=`#define STANDARD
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
}`,Tm=`#define TOON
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
}`,Am=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Im=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:tf,alphahash_pars_fragment:ef,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:af,aomap_fragment:of,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:df,bsdfs:ff,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:yf,color_fragment:xf,color_pars_fragment:Mf,color_pars_vertex:Sf,color_vertex:bf,common:wf,cube_uv_reflection_fragment:Ef,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Af,displacementmap_vertex:Cf,emissivemap_fragment:Rf,emissivemap_pars_fragment:Pf,colorspace_fragment:Lf,colorspace_pars_fragment:Df,envmap_fragment:If,envmap_common_pars_fragment:Uf,envmap_pars_fragment:Nf,envmap_pars_vertex:kf,envmap_physical_pars_fragment:Yf,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:$f,lights_pars_begin:Xf,lights_toon_fragment:qf,lights_toon_pars_fragment:Kf,lights_phong_fragment:jf,lights_phong_pars_fragment:Jf,lights_physical_fragment:Zf,lights_physical_pars_fragment:Qf,lights_fragment_begin:tp,lights_fragment_maps:ep,lights_fragment_end:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:ap,map_fragment:op,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:hp,metalnessmap_fragment:up,metalnessmap_pars_fragment:dp,morphinstance_vertex:fp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:vp,normal_fragment_begin:_p,normal_fragment_maps:yp,normal_pars_fragment:xp,normal_pars_vertex:Mp,normal_vertex:Sp,normalmap_pars_fragment:bp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ap,opaque_fragment:Cp,packing:Rp,premultiplied_alpha_fragment:Pp,project_vertex:Lp,dithering_fragment:Dp,dithering_pars_fragment:Ip,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:Fp,shadowmap_vertex:Op,shadowmask_pars_fragment:Bp,skinbase_vertex:zp,skinning_pars_vertex:Hp,skinning_vertex:Gp,skinnormal_vertex:Vp,specularmap_fragment:Wp,specularmap_pars_fragment:$p,tonemapping_fragment:Xp,tonemapping_pars_fragment:Yp,transmission_fragment:qp,transmission_pars_fragment:Kp,uv_pars_fragment:jp,uv_pars_vertex:Jp,uv_vertex:Zp,worldpos_vertex:Qp,background_vert:tm,background_frag:em,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:rm,depth_vert:am,depth_frag:om,distanceRGBA_vert:lm,distanceRGBA_frag:cm,equirect_vert:hm,equirect_frag:um,linedashed_vert:dm,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:vm,meshmatcap_vert:_m,meshmatcap_frag:ym,meshnormal_vert:xm,meshnormal_frag:Mm,meshphong_vert:Sm,meshphong_frag:bm,meshphysical_vert:wm,meshphysical_frag:Em,meshtoon_vert:Tm,meshtoon_frag:Am,points_vert:Cm,points_frag:Rm,shadow_vert:Pm,shadow_frag:Lm,sprite_vert:Dm,sprite_frag:Im},rt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},En={basic:{uniforms:He([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:He([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:He([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:He([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:He([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:He([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:He([rt.points,rt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:He([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:He([rt.common,rt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:He([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:He([rt.sprite,rt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:He([rt.common,rt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:He([rt.lights,rt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};En.physical={uniforms:He([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const br={r:0,b:0,g:0},_i=new wn,Um=new _e;function Nm(s,t,e,n,i,r,a){const o=new Bt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function v(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function _(M){let S=!1;const w=v(M);w===null?p(o,c):w&&w.isColor&&(p(w,1),S=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,S){const w=v(S);w&&(w.isCubeTexture||w.mapping===ta)?(h===void 0&&(h=new wt(new Vt(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:xs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_i.copy(S.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(_i)),h.material.toneMapped=ie.getTransfer(w.colorSpace)!==ve,(u!==w||d!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new wt(new oi(2,2),new ui({name:"BackgroundMaterial",uniforms:xs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ie.getTransfer(w.colorSpace)!==ve,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,S){M.getRGB(br,Nh(s)),n.buffers.color.setClear(br.r,br.g,br.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),c=S,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:_,addToRenderList:m}}function km(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(g,y,N,F,I){let V=!1;const O=u(F,N,y);r!==O&&(r=O,l(r.object)),V=f(g,F,N,I),V&&v(g,F,N,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,w(g,y,N,F),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return s.createVertexArray()}function l(g){return s.bindVertexArray(g)}function h(g){return s.deleteVertexArray(g)}function u(g,y,N){const F=N.wireframe===!0;let I=n[g.id];I===void 0&&(I={},n[g.id]=I);let V=I[y.id];V===void 0&&(V={},I[y.id]=V);let O=V[F];return O===void 0&&(O=d(c()),V[F]=O),O}function d(g){const y=[],N=[],F=[];for(let I=0;I<e;I++)y[I]=0,N[I]=0,F[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:N,attributeDivisors:F,object:g,attributes:{},index:null}}function f(g,y,N,F){const I=r.attributes,V=y.attributes;let O=0;const K=N.getAttributes();for(const z in K)if(K[z].location>=0){const tt=I[z];let it=V[z];if(it===void 0&&(z==="instanceMatrix"&&g.instanceMatrix&&(it=g.instanceMatrix),z==="instanceColor"&&g.instanceColor&&(it=g.instanceColor)),tt===void 0||tt.attribute!==it||it&&tt.data!==it.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function v(g,y,N,F){const I={},V=y.attributes;let O=0;const K=N.getAttributes();for(const z in K)if(K[z].location>=0){let tt=V[z];tt===void 0&&(z==="instanceMatrix"&&g.instanceMatrix&&(tt=g.instanceMatrix),z==="instanceColor"&&g.instanceColor&&(tt=g.instanceColor));const it={};it.attribute=tt,tt&&tt.data&&(it.data=tt.data),I[z]=it,O++}r.attributes=I,r.attributesNum=O,r.index=F}function _(){const g=r.newAttributes;for(let y=0,N=g.length;y<N;y++)g[y]=0}function m(g){p(g,0)}function p(g,y){const N=r.newAttributes,F=r.enabledAttributes,I=r.attributeDivisors;N[g]=1,F[g]===0&&(s.enableVertexAttribArray(g),F[g]=1),I[g]!==y&&(s.vertexAttribDivisor(g,y),I[g]=y)}function M(){const g=r.newAttributes,y=r.enabledAttributes;for(let N=0,F=y.length;N<F;N++)y[N]!==g[N]&&(s.disableVertexAttribArray(N),y[N]=0)}function S(g,y,N,F,I,V,O){O===!0?s.vertexAttribIPointer(g,y,N,I,V):s.vertexAttribPointer(g,y,N,F,I,V)}function w(g,y,N,F){_();const I=F.attributes,V=N.getAttributes(),O=y.defaultAttributeValues;for(const K in V){const z=V[K];if(z.location>=0){let st=I[K];if(st===void 0&&(K==="instanceMatrix"&&g.instanceMatrix&&(st=g.instanceMatrix),K==="instanceColor"&&g.instanceColor&&(st=g.instanceColor)),st!==void 0){const tt=st.normalized,it=st.itemSize,At=t.get(st);if(At===void 0)continue;const Yt=At.buffer,X=At.type,Z=At.bytesPerElement,_t=X===s.INT||X===s.UNSIGNED_INT||st.gpuType===sl;if(st.isInterleavedBufferAttribute){const ut=st.data,Nt=ut.stride,Rt=st.offset;if(ut.isInstancedInterleavedBuffer){for(let qt=0;qt<z.locationSize;qt++)p(z.location+qt,ut.meshPerAttribute);g.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let qt=0;qt<z.locationSize;qt++)m(z.location+qt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let qt=0;qt<z.locationSize;qt++)S(z.location+qt,it/z.locationSize,X,tt,Nt*Z,(Rt+it/z.locationSize*qt)*Z,_t)}else{if(st.isInstancedBufferAttribute){for(let ut=0;ut<z.locationSize;ut++)p(z.location+ut,st.meshPerAttribute);g.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ut=0;ut<z.locationSize;ut++)m(z.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let ut=0;ut<z.locationSize;ut++)S(z.location+ut,it/z.locationSize,X,tt,it*Z,it/z.locationSize*ut*Z,_t)}}else if(O!==void 0){const tt=O[K];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(z.location,tt);break;case 3:s.vertexAttrib3fv(z.location,tt);break;case 4:s.vertexAttrib4fv(z.location,tt);break;default:s.vertexAttrib1fv(z.location,tt)}}}}M()}function L(){R();for(const g in n){const y=n[g];for(const N in y){const F=y[N];for(const I in F)h(F[I].object),delete F[I];delete y[N]}delete n[g]}}function A(g){if(n[g.id]===void 0)return;const y=n[g.id];for(const N in y){const F=y[N];for(const I in F)h(F[I].object),delete F[I];delete y[N]}delete n[g.id]}function T(g){for(const y in n){const N=n[y];if(N[g.id]===void 0)continue;const F=N[g.id];for(const I in F)h(F[I].object),delete F[I];delete N[g.id]}}function R(){$(),a=!0,r!==i&&(r=i,l(r.object))}function $(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:$,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Fm(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<l.length;v++)a(l[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let v=0;for(let _=0;_<u;_++)v+=h[_];for(let _=0;_<d.length;_++)e.update(v,n,d[_])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Om(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==xn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Xn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!R)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:L,maxSamples:A}}function Bm(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new bi,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||v===null||v.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,S=M*4;let w=p.clippingState||null;c.value=w,w=h(v,d,S,f);for(let L=0;L!==S;++L)w[L]=e[L];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,v){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,v!==!0||m===null){const p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,w=f;S!==_;++S,w+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function zm(s){let t=new WeakMap;function e(a,o){return o===_o?a.mapping=gs:o===yo&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===_o||o===yo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new jd(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Bh extends kh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const cs=4,lc=[.125,.215,.35,.446,.526,.582],Ti=20,za=new Bh,cc=new Bt;let Ha=null,Ga=0,Va=0,Wa=!1;const wi=(1+Math.sqrt(5))/2,ts=1/wi,hc=[new C(-wi,ts,0),new C(wi,ts,0),new C(-ts,0,wi),new C(ts,0,wi),new C(0,wi,-ts),new C(0,wi,ts),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class uc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Ga,Va),this._renderer.xr.enabled=Wa,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Qs,format:xn,colorSpace:di,depthBuffer:!1},i=dc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(r)),this._blurMaterial=Gm(r,t,e)}return i}_compileMaterial(t){const e=new wt(this._lodPlanes[0],t);this._renderer.compile(e,za)}_sceneToCubeUV(t,e,n,i){const o=new ln(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(cc),h.toneMapping=ai,h.autoClear=!1;const f=new rn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),v=new wt(new Vt,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(cc),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):M===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const S=this._cubeSize;wr(i,M*S,p>2?S:0,S,S),h.setRenderTarget(i),_&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===gs||t.mapping===vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new wt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;wr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,za)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hc[(i-r-1)%hc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new wt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ti-1),_=r/v,m=isFinite(r)?1+Math.floor(h*_):Ti;m>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ti}`);const p=[];let M=0;for(let T=0;T<Ti;++T){const R=T/_,$=Math.exp(-R*R/2);p.push($),T===0?M+=$:T<m&&(M+=2*$)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=v,d.mipInt.value=S-n;const w=this._sizeLods[i],L=3*w*(i>S-cs?i-S+cs:0),A=4*(this._cubeSize-w);wr(e,L,A,3*w,2*w),c.setRenderTarget(e),c.render(u,za)}}function Hm(s){const t=[],e=[],n=[];let i=s;const r=s-cs+1+lc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-cs?c=lc[a-s+cs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,_=3,m=2,p=1,M=new Float32Array(_*v*f),S=new Float32Array(m*v*f),w=new Float32Array(p*v*f);for(let A=0;A<f;A++){const T=A%3*2/3-1,R=A>2?0:-1,$=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];M.set($,_*v*A),S.set(d,m*v*A);const g=[A,A,A,A,A,A];w.set(g,p*v*A)}const L=new $e;L.setAttribute("position",new Mn(M,_)),L.setAttribute("uv",new Mn(S,m)),L.setAttribute("faceIndex",new Mn(w,p)),t.push(L),i>cs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dc(s,t,e){const n=new ki(s,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Gm(s,t,e){const n=new Float32Array(Ti),i=new C(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function fc(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function pc(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function Vm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===_o||c===yo,h=c===gs||c===vs;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new uc(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new uc(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Wm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $m(s,t,e,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const _=d.morphAttributes[v];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const v in d)t.update(d[v],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const v in f){const _=f[v];for(let m=0,p=_.length;m<p;m++)t.update(_[m],s.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,v=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let S=0,w=M.length;S<w;S+=3){const L=M[S+0],A=M[S+1],T=M[S+2];d.push(L,A,A,T,T,L)}}else if(v!==void 0){const M=v.array;_=v.version;for(let S=0,w=M.length/3-1;S<w;S+=3){const L=S+0,A=S+1,T=S+2;d.push(L,A,A,T,T,L)}}else return;const m=new(Ch(d)?Uh:Ih)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Xm(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,v){v!==0&&(s.drawElementsInstanced(n,f,r,d*a,v),e.update(f,n,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,n,1)}function u(d,f,v,_){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,v);let p=0;for(let M=0;M<v;M++)p+=f[M];for(let M=0;M<_.length;M++)e.update(p,n,_[M])}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ym(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qm(s,t,e){const n=new WeakMap,i=new we;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let $=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",$)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),v===!0&&(S=2),_===!0&&(S=3);let w=o.attributes.position.count*S,L=1;w>t.maxTextureSize&&(L=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const A=new Float32Array(w*L*4*u),T=new Ph(A,w,L,u);T.type=zn,T.needsUpdate=!0;const R=S*4;for(let g=0;g<u;g++){const y=m[g],N=p[g],F=M[g],I=w*L*4*g;for(let V=0;V<y.count;V++){const O=V*R;f===!0&&(i.fromBufferAttribute(y,V),A[I+O+0]=i.x,A[I+O+1]=i.y,A[I+O+2]=i.z,A[I+O+3]=0),v===!0&&(i.fromBufferAttribute(N,V),A[I+O+4]=i.x,A[I+O+5]=i.y,A[I+O+6]=i.z,A[I+O+7]=0),_===!0&&(i.fromBufferAttribute(F,V),A[I+O+8]=i.x,A[I+O+9]=i.y,A[I+O+10]=i.z,A[I+O+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new at(w,L)},n.set(o,d),o.addEventListener("dispose",$)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const v=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Km(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class zh extends We{constructor(t,e,n,i,r,a,o,c,l,h=us){if(h!==us&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=Ni),n===void 0&&h===ys&&(n=_s),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Hh=new We,mc=new zh(1,1),Gh=new Ph,Vh=new Ud,Wh=new Fh,gc=[],vc=[],_c=new Float32Array(16),yc=new Float32Array(9),xc=new Float32Array(4);function ws(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=gc[i];if(r===void 0&&(r=new Float32Array(i),gc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function na(s,t){let e=vc[t];e===void 0&&(e=new Int32Array(t),vc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function jm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Qm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function t0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;xc.set(n),s.uniformMatrix2fv(this.addr,!1,xc),Le(e,n)}}function e0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;yc.set(n),s.uniformMatrix3fv(this.addr,!1,yc),Le(e,n)}}function n0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;_c.set(n),s.uniformMatrix4fv(this.addr,!1,_c),Le(e,n)}}function i0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function s0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function r0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function a0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function o0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function l0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function c0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function h0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function u0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(mc.compareFunction=Ah,r=mc):r=Hh,e.setTexture2D(t||r,i)}function d0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vh,i)}function f0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Wh,i)}function p0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Gh,i)}function m0(s){switch(s){case 5126:return jm;case 35664:return Jm;case 35665:return Zm;case 35666:return Qm;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return a0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(s,t){s.uniform1fv(this.addr,t)}function v0(s,t){const e=ws(t,this.size,2);s.uniform2fv(this.addr,e)}function _0(s,t){const e=ws(t,this.size,3);s.uniform3fv(this.addr,e)}function y0(s,t){const e=ws(t,this.size,4);s.uniform4fv(this.addr,e)}function x0(s,t){const e=ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function M0(s,t){const e=ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function S0(s,t){const e=ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function b0(s,t){s.uniform1iv(this.addr,t)}function w0(s,t){s.uniform2iv(this.addr,t)}function E0(s,t){s.uniform3iv(this.addr,t)}function T0(s,t){s.uniform4iv(this.addr,t)}function A0(s,t){s.uniform1uiv(this.addr,t)}function C0(s,t){s.uniform2uiv(this.addr,t)}function R0(s,t){s.uniform3uiv(this.addr,t)}function P0(s,t){s.uniform4uiv(this.addr,t)}function L0(s,t,e){const n=this.cache,i=t.length,r=na(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Hh,r[a])}function D0(s,t,e){const n=this.cache,i=t.length,r=na(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vh,r[a])}function I0(s,t,e){const n=this.cache,i=t.length,r=na(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Wh,r[a])}function U0(s,t,e){const n=this.cache,i=t.length,r=na(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Gh,r[a])}function N0(s){switch(s){case 5126:return g0;case 35664:return v0;case 35665:return _0;case 35666:return y0;case 35674:return x0;case 35675:return M0;case 35676:return S0;case 5124:case 35670:return b0;case 35667:case 35671:return w0;case 35668:case 35672:return E0;case 35669:case 35673:return T0;case 5125:return A0;case 36294:return C0;case 36295:return R0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return U0}}class k0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m0(e.type)}}class F0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N0(e.type)}}class O0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const $a=/(\w+)(\])?(\[|\.)?/g;function Mc(s,t){s.seq.push(t),s.map[t.id]=t}function B0(s,t,e){const n=s.name,i=n.length;for($a.lastIndex=0;;){const r=$a.exec(n),a=$a.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Mc(e,l===void 0?new k0(o,s,t):new F0(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new O0(o),Mc(e,u)),e=u}}}class Hr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);B0(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Sc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const z0=37297;let H0=0;function G0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function V0(s){const t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(s);let n;switch(t===e?n="":t===Yr&&e===Xr?n="LinearDisplayP3ToLinearSRGB":t===Xr&&e===Yr&&(n="LinearSRGBToLinearDisplayP3"),s){case di:case ea:return[n,"LinearTransferOETF"];case Ve:case ul:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function bc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+G0(s.getShaderSource(t),a)}else return i}function W0(s,t){const e=V0(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function $0(s,t){let e;switch(t){case Xu:e="Linear";break;case Yu:e="Reinhard";break;case qu:e="Cineon";break;case mh:e="ACESFilmic";break;case ju:e="AgX";break;case Ju:e="Neutral";break;case Ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new C;function X0(){ie.getLuminanceCoefficients(Er);const s=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function q0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function K0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Fs(s){return s!==""}function wc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ec(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(s){return s.replace(j0,Z0)}const J0=new Map;function Z0(s,t){let e=zt[t];if(e===void 0){const n=J0.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ko(e)}const Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tc(s){return s.replace(Q0,tg)}function tg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ac(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function eg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function ng(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case gs:case vs:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ig(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function sg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case il:t="ENVMAP_BLENDING_MULTIPLY";break;case Wu:t="ENVMAP_BLENDING_MIX";break;case $u:t="ENVMAP_BLENDING_ADD";break}return t}function rg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ag(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=eg(e),l=ng(e),h=ig(e),u=sg(e),d=rg(e),f=Y0(e),v=q0(r),_=i.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(m=[Ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[Ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?zt.tonemapping_pars_fragment:"",e.toneMapping!==ai?$0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,W0("linearToOutputTexel",e.outputColorSpace),X0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),a=Ko(a),a=wc(a,e),a=Ec(a,e),o=Ko(o),o=wc(o,e),o=Ec(o,e),a=Tc(a),o=Tc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+m+a,w=M+p+o,L=Sc(i,i.VERTEX_SHADER,S),A=Sc(i,i.FRAGMENT_SHADER,w);i.attachShader(_,L),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(y){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(L).trim(),I=i.getShaderInfoLog(A).trim();let V=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,A);else{const K=bc(i,L,"vertex"),z=bc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+N+`
`+K+`
`+z)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||I==="")&&(O=!1);O&&(y.diagnostics={runnable:V,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:I,prefix:p}})}i.deleteShader(L),i.deleteShader(A),R=new Hr(i,_),$=K0(i,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let $;this.getAttributes=function(){return $===void 0&&T(this),$};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=i.getProgramParameter(_,z0)),g},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=A,this}let og=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new cg(t),e.set(t,n)),n}}class cg{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}}function hg(s,t,e,n,i,r,a){const o=new pl,c=new lg,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.reverseDepthBuffer,f=i.vertexTextures;let v=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,y,N,F,I){const V=F.fog,O=I.geometry,K=g.isMeshStandardMaterial?F.environment:null,z=(g.isMeshStandardMaterial?e:t).get(g.envMap||K),st=z&&z.mapping===ta?z.image.height:null,tt=_[g.type];g.precision!==null&&(v=i.getMaxPrecision(g.precision),v!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",v,"instead."));const it=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,At=it!==void 0?it.length:0;let Yt=0;O.morphAttributes.position!==void 0&&(Yt=1),O.morphAttributes.normal!==void 0&&(Yt=2),O.morphAttributes.color!==void 0&&(Yt=3);let X,Z,_t,ut;if(tt){const Ye=En[tt];X=Ye.vertexShader,Z=Ye.fragmentShader}else X=g.vertexShader,Z=g.fragmentShader,c.update(g),_t=c.getVertexShaderID(g),ut=c.getFragmentShaderID(g);const Nt=s.getRenderTarget(),Rt=I.isInstancedMesh===!0,qt=I.isBatchedMesh===!0,oe=!!g.map,Kt=!!g.matcap,P=!!z,je=!!g.aoMap,Wt=!!g.lightMap,Jt=!!g.bumpMap,Lt=!!g.normalMap,pe=!!g.displacementMap,Ut=!!g.emissiveMap,E=!!g.metalnessMap,x=!!g.roughnessMap,B=g.anisotropy>0,q=g.clearcoat>0,J=g.dispersion>0,Y=g.iridescence>0,Mt=g.sheen>0,ot=g.transmission>0,pt=B&&!!g.anisotropyMap,Zt=q&&!!g.clearcoatMap,et=q&&!!g.clearcoatNormalMap,mt=q&&!!g.clearcoatRoughnessMap,Dt=Y&&!!g.iridescenceMap,It=Y&&!!g.iridescenceThicknessMap,gt=Mt&&!!g.sheenColorMap,$t=Mt&&!!g.sheenRoughnessMap,kt=!!g.specularMap,de=!!g.specularColorMap,D=!!g.specularIntensityMap,dt=ot&&!!g.transmissionMap,W=ot&&!!g.thicknessMap,j=!!g.gradientMap,ct=!!g.alphaMap,ft=g.alphaTest>0,jt=!!g.alphaHash,Te=!!g.extensions;let Xe=ai;g.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(Xe=s.toneMapping);const te={shaderID:tt,shaderType:g.type,shaderName:g.name,vertexShader:X,fragmentShader:Z,defines:g.defines,customVertexShaderID:_t,customFragmentShaderID:ut,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:v,batching:qt,batchingColor:qt&&I._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&I.instanceColor!==null,instancingMorph:Rt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Nt===null?s.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:di,alphaToCoverage:!!g.alphaToCoverage,map:oe,matcap:Kt,envMap:P,envMapMode:P&&z.mapping,envMapCubeUVHeight:st,aoMap:je,lightMap:Wt,bumpMap:Jt,normalMap:Lt,displacementMap:f&&pe,emissiveMap:Ut,normalMapObjectSpace:Lt&&g.normalMapType===ed,normalMapTangentSpace:Lt&&g.normalMapType===hl,metalnessMap:E,roughnessMap:x,anisotropy:B,anisotropyMap:pt,clearcoat:q,clearcoatMap:Zt,clearcoatNormalMap:et,clearcoatRoughnessMap:mt,dispersion:J,iridescence:Y,iridescenceMap:Dt,iridescenceThicknessMap:It,sheen:Mt,sheenColorMap:gt,sheenRoughnessMap:$t,specularMap:kt,specularColorMap:de,specularIntensityMap:D,transmission:ot,transmissionMap:dt,thicknessMap:W,gradientMap:j,opaque:g.transparent===!1&&g.blending===hs&&g.alphaToCoverage===!1,alphaMap:ct,alphaTest:ft,alphaHash:jt,combine:g.combine,mapUv:oe&&m(g.map.channel),aoMapUv:je&&m(g.aoMap.channel),lightMapUv:Wt&&m(g.lightMap.channel),bumpMapUv:Jt&&m(g.bumpMap.channel),normalMapUv:Lt&&m(g.normalMap.channel),displacementMapUv:pe&&m(g.displacementMap.channel),emissiveMapUv:Ut&&m(g.emissiveMap.channel),metalnessMapUv:E&&m(g.metalnessMap.channel),roughnessMapUv:x&&m(g.roughnessMap.channel),anisotropyMapUv:pt&&m(g.anisotropyMap.channel),clearcoatMapUv:Zt&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:et&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&m(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:It&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:$t&&m(g.sheenRoughnessMap.channel),specularMapUv:kt&&m(g.specularMap.channel),specularColorMapUv:de&&m(g.specularColorMap.channel),specularIntensityMapUv:D&&m(g.specularIntensityMap.channel),transmissionMapUv:dt&&m(g.transmissionMap.channel),thicknessMapUv:W&&m(g.thicknessMap.channel),alphaMapUv:ct&&m(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Lt||B),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(oe||ct),fog:!!V,useFog:g.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Yt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xe,decodeVideoTexture:oe&&g.map.isVideoTexture===!0&&ie.getTransfer(g.map.colorSpace)===ve,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Tn,flipSided:g.side===Ke,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Te&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&g.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function M(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const N in g.defines)y.push(N),y.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(S(y,g),w(y,g),y.push(s.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function S(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function w(g,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.alphaToCoverage&&o.enable(20),g.push(o.mask)}function L(g){const y=_[g.type];let N;if(y){const F=En[y];N=Xd.clone(F.uniforms)}else N=g.uniforms;return N}function A(g,y){let N;for(let F=0,I=h.length;F<I;F++){const V=h[F];if(V.cacheKey===y){N=V,++N.usedTimes;break}}return N===void 0&&(N=new ag(s,y,g,r),h.push(N)),N}function T(g){if(--g.usedTimes===0){const y=h.indexOf(g);h[y]=h[h.length-1],h.pop(),g.destroy()}}function R(g){c.remove(g)}function $(){c.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:L,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:$}}function ug(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function dg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Cc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,v,_,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:_,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,v,_,m){const p=a(u,d,f,v,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,v,_,m){const p=a(u,d,f,v,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||dg),n.length>1&&n.sort(d||Cc),i.length>1&&i.sort(d||Cc)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function fg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Rc,s.set(n,[a])):i>=r.length?(a=new Rc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function pg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Bt};break;case"SpotLight":e={position:new C,direction:new C,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function mg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let gg=0;function vg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _g(s){const t=new pg,e=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const i=new C,r=new _e,a=new _e;function o(l){let h=0,u=0,d=0;for(let $=0;$<9;$++)n.probe[$].set(0,0,0);let f=0,v=0,_=0,m=0,p=0,M=0,S=0,w=0,L=0,A=0,T=0;l.sort(vg);for(let $=0,g=l.length;$<g;$++){const y=l[$],N=y.color,F=y.intensity,I=y.distance,V=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=N.r*F,u+=N.g*F,d+=N.b*F;else if(y.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(y.sh.coefficients[O],F);T++}else if(y.isDirectionalLight){const O=t.get(y);if(O.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const K=y.shadow,z=e.get(y);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=y.shadow.matrix,M++}n.directional[f]=O,f++}else if(y.isSpotLight){const O=t.get(y);O.position.setFromMatrixPosition(y.matrixWorld),O.color.copy(N).multiplyScalar(F),O.distance=I,O.coneCos=Math.cos(y.angle),O.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),O.decay=y.decay,n.spot[_]=O;const K=y.shadow;if(y.map&&(n.spotLightMap[L]=y.map,L++,K.updateMatrices(y),y.castShadow&&A++),n.spotLightMatrix[_]=K.matrix,y.castShadow){const z=e.get(y);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=V,w++}_++}else if(y.isRectAreaLight){const O=t.get(y);O.color.copy(N).multiplyScalar(F),O.halfWidth.set(y.width*.5,0,0),O.halfHeight.set(0,y.height*.5,0),n.rectArea[m]=O,m++}else if(y.isPointLight){const O=t.get(y);if(O.color.copy(y.color).multiplyScalar(y.intensity),O.distance=y.distance,O.decay=y.decay,y.castShadow){const K=y.shadow,z=e.get(y);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,n.pointShadow[v]=z,n.pointShadowMap[v]=V,n.pointShadowMatrix[v]=y.shadow.matrix,S++}n.point[v]=O,v++}else if(y.isHemisphereLight){const O=t.get(y);O.skyColor.copy(y.color).multiplyScalar(F),O.groundColor.copy(y.groundColor).multiplyScalar(F),n.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==v||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==S||R.numSpotShadows!==w||R.numSpotMaps!==L||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=w+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,R.directionalLength=f,R.pointLength=v,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=S,R.numSpotShadows=w,R.numSpotMaps=L,R.numLightProbes=T,n.version=gg++)}function c(l,h){let u=0,d=0,f=0,v=0,_=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const S=l[p];if(S.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),u++}else if(S.isSpotLight){const w=n.spot[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const w=n.hemi[_];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Pc(s){const t=new _g(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function yg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Pc(s),t.set(i,[o])):r>=a.length?(o=new Pc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class xg extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mg extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;function wg(s,t,e){let n=new ml;const i=new at,r=new at,a=new we,o=new xg({depthPacking:td}),c=new Mg,l={},h=e.maxTextureSize,u={[hi]:Ke,[Ke]:hi,[Tn]:Tn},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Sg,fragmentShader:bg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new $e;v.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new wt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let p=this.type;this.render=function(A,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const $=s.getRenderTarget(),g=s.getActiveCubeFace(),y=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ri),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=p!==On&&this.type===On,I=p===On&&this.type!==On;for(let V=0,O=A.length;V<O;V++){const K=A[V],z=K.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const st=z.getFrameExtents();if(i.multiply(st),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,z.mapSize.y=r.y)),z.map===null||F===!0||I===!0){const it=this.type!==On?{minFilter:hn,magFilter:hn}:{};z.map!==null&&z.map.dispose(),z.map=new ki(i.x,i.y,it),z.map.texture.name=K.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const tt=z.getViewportCount();for(let it=0;it<tt;it++){const At=z.getViewport(it);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),N.viewport(a),z.updateMatrices(K,it),n=z.getFrustum(),w(T,R,z.camera,K,this.type)}z.isPointLightShadow!==!0&&this.type===On&&M(z,R),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget($,g,y)};function M(A,T){const R=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ki(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(T,null,R,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(T,null,R,f,_,null)}function S(A,T,R,$){let g=null;const y=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(y!==void 0)g=y;else if(g=R.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=g.uuid,F=T.uuid;let I=l[N];I===void 0&&(I={},l[N]=I);let V=I[F];V===void 0&&(V=g.clone(),I[F]=V,T.addEventListener("dispose",L)),g=V}if(g.visible=T.visible,g.wireframe=T.wireframe,$===On?g.side=T.shadowSide!==null?T.shadowSide:T.side:g.side=T.shadowSide!==null?T.shadowSide:u[T.side],g.alphaMap=T.alphaMap,g.alphaTest=T.alphaTest,g.map=T.map,g.clipShadows=T.clipShadows,g.clippingPlanes=T.clippingPlanes,g.clipIntersection=T.clipIntersection,g.displacementMap=T.displacementMap,g.displacementScale=T.displacementScale,g.displacementBias=T.displacementBias,g.wireframeLinewidth=T.wireframeLinewidth,g.linewidth=T.linewidth,R.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const N=s.properties.get(g);N.light=R}return g}function w(A,T,R,$,g){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&g===On)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const F=t.update(A),I=A.material;if(Array.isArray(I)){const V=F.groups;for(let O=0,K=V.length;O<K;O++){const z=V[O],st=I[z.materialIndex];if(st&&st.visible){const tt=S(A,st,$,g);A.onBeforeShadow(s,A,T,R,F,tt,z),s.renderBufferDirect(R,null,F,tt,A,z),A.onAfterShadow(s,A,T,R,F,tt,z)}}}else if(I.visible){const V=S(A,I,$,g);A.onBeforeShadow(s,A,T,R,F,V,null),s.renderBufferDirect(R,null,F,V,A,null),A.onAfterShadow(s,A,T,R,F,V,null)}}const N=A.children;for(let F=0,I=N.length;F<I;F++)w(N[F],T,R,$,g)}function L(A){A.target.removeEventListener("dispose",L);for(const R in l){const $=l[R],g=A.target.uuid;g in $&&($[g].dispose(),delete $[g])}}}const Eg={[ho]:uo,[fo]:go,[po]:vo,[ms]:mo,[uo]:ho,[go]:fo,[vo]:po,[mo]:ms};function Tg(s){function t(){let D=!1;const dt=new we;let W=null;const j=new we(0,0,0,0);return{setMask:function(ct){W!==ct&&!D&&(s.colorMask(ct,ct,ct,ct),W=ct)},setLocked:function(ct){D=ct},setClear:function(ct,ft,jt,Te,Xe){Xe===!0&&(ct*=Te,ft*=Te,jt*=Te),dt.set(ct,ft,jt,Te),j.equals(dt)===!1&&(s.clearColor(ct,ft,jt,Te),j.copy(dt))},reset:function(){D=!1,W=null,j.set(-1,0,0,0)}}}function e(){let D=!1,dt=!1,W=null,j=null,ct=null;return{setReversed:function(ft){dt=ft},setTest:function(ft){ft?_t(s.DEPTH_TEST):ut(s.DEPTH_TEST)},setMask:function(ft){W!==ft&&!D&&(s.depthMask(ft),W=ft)},setFunc:function(ft){if(dt&&(ft=Eg[ft]),j!==ft){switch(ft){case ho:s.depthFunc(s.NEVER);break;case uo:s.depthFunc(s.ALWAYS);break;case fo:s.depthFunc(s.LESS);break;case ms:s.depthFunc(s.LEQUAL);break;case po:s.depthFunc(s.EQUAL);break;case mo:s.depthFunc(s.GEQUAL);break;case go:s.depthFunc(s.GREATER);break;case vo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=ft}},setLocked:function(ft){D=ft},setClear:function(ft){ct!==ft&&(s.clearDepth(ft),ct=ft)},reset:function(){D=!1,W=null,j=null,ct=null}}}function n(){let D=!1,dt=null,W=null,j=null,ct=null,ft=null,jt=null,Te=null,Xe=null;return{setTest:function(te){D||(te?_t(s.STENCIL_TEST):ut(s.STENCIL_TEST))},setMask:function(te){dt!==te&&!D&&(s.stencilMask(te),dt=te)},setFunc:function(te,Ye,Pn){(W!==te||j!==Ye||ct!==Pn)&&(s.stencilFunc(te,Ye,Pn),W=te,j=Ye,ct=Pn)},setOp:function(te,Ye,Pn){(ft!==te||jt!==Ye||Te!==Pn)&&(s.stencilOp(te,Ye,Pn),ft=te,jt=Ye,Te=Pn)},setLocked:function(te){D=te},setClear:function(te){Xe!==te&&(s.clearStencil(te),Xe=te)},reset:function(){D=!1,dt=null,W=null,j=null,ct=null,ft=null,jt=null,Te=null,Xe=null}}}const i=new t,r=new e,a=new n,o=new WeakMap,c=new WeakMap;let l={},h={},u=new WeakMap,d=[],f=null,v=!1,_=null,m=null,p=null,M=null,S=null,w=null,L=null,A=new Bt(0,0,0),T=0,R=!1,$=null,g=null,y=null,N=null,F=null;const I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,O=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=O>=1):K.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=O>=2);let z=null,st={};const tt=s.getParameter(s.SCISSOR_BOX),it=s.getParameter(s.VIEWPORT),At=new we().fromArray(tt),Yt=new we().fromArray(it);function X(D,dt,W,j){const ct=new Uint8Array(4),ft=s.createTexture();s.bindTexture(D,ft),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<W;jt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(dt+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ft}const Z={};Z[s.TEXTURE_2D]=X(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=X(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=X(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=X(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),_t(s.DEPTH_TEST),r.setFunc(ms),Wt(!1),Jt(Ol),_t(s.CULL_FACE),P(ri);function _t(D){l[D]!==!0&&(s.enable(D),l[D]=!0)}function ut(D){l[D]!==!1&&(s.disable(D),l[D]=!1)}function Nt(D,dt){return h[D]!==dt?(s.bindFramebuffer(D,dt),h[D]=dt,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=dt),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Rt(D,dt){let W=d,j=!1;if(D){W=u.get(dt),W===void 0&&(W=[],u.set(dt,W));const ct=D.textures;if(W.length!==ct.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,jt=ct.length;ft<jt;ft++)W[ft]=s.COLOR_ATTACHMENT0+ft;W.length=ct.length,j=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,j=!0);j&&s.drawBuffers(W)}function qt(D){return f!==D?(s.useProgram(D),f=D,!0):!1}const oe={[Ei]:s.FUNC_ADD,[Au]:s.FUNC_SUBTRACT,[Cu]:s.FUNC_REVERSE_SUBTRACT};oe[Ru]=s.MIN,oe[Pu]=s.MAX;const Kt={[Lu]:s.ZERO,[Du]:s.ONE,[Iu]:s.SRC_COLOR,[lo]:s.SRC_ALPHA,[Bu]:s.SRC_ALPHA_SATURATE,[Fu]:s.DST_COLOR,[Nu]:s.DST_ALPHA,[Uu]:s.ONE_MINUS_SRC_COLOR,[co]:s.ONE_MINUS_SRC_ALPHA,[Ou]:s.ONE_MINUS_DST_COLOR,[ku]:s.ONE_MINUS_DST_ALPHA,[zu]:s.CONSTANT_COLOR,[Hu]:s.ONE_MINUS_CONSTANT_COLOR,[Gu]:s.CONSTANT_ALPHA,[Vu]:s.ONE_MINUS_CONSTANT_ALPHA};function P(D,dt,W,j,ct,ft,jt,Te,Xe,te){if(D===ri){v===!0&&(ut(s.BLEND),v=!1);return}if(v===!1&&(_t(s.BLEND),v=!0),D!==Tu){if(D!==_||te!==R){if((m!==Ei||S!==Ei)&&(s.blendEquation(s.FUNC_ADD),m=Ei,S=Ei),te)switch(D){case hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bl:s.blendFunc(s.ONE,s.ONE);break;case zl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case zl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}p=null,M=null,w=null,L=null,A.set(0,0,0),T=0,_=D,R=te}return}ct=ct||dt,ft=ft||W,jt=jt||j,(dt!==m||ct!==S)&&(s.blendEquationSeparate(oe[dt],oe[ct]),m=dt,S=ct),(W!==p||j!==M||ft!==w||jt!==L)&&(s.blendFuncSeparate(Kt[W],Kt[j],Kt[ft],Kt[jt]),p=W,M=j,w=ft,L=jt),(Te.equals(A)===!1||Xe!==T)&&(s.blendColor(Te.r,Te.g,Te.b,Xe),A.copy(Te),T=Xe),_=D,R=!1}function je(D,dt){D.side===Tn?ut(s.CULL_FACE):_t(s.CULL_FACE);let W=D.side===Ke;dt&&(W=!W),Wt(W),D.blending===hs&&D.transparent===!1?P(ri):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),i.setMask(D.colorWrite);const j=D.stencilWrite;a.setTest(j),j&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),pe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(D){$!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),$=D)}function Jt(D){D!==wu?(_t(s.CULL_FACE),D!==g&&(D===Ol?s.cullFace(s.BACK):D===Eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ut(s.CULL_FACE),g=D}function Lt(D){D!==y&&(V&&s.lineWidth(D),y=D)}function pe(D,dt,W){D?(_t(s.POLYGON_OFFSET_FILL),(N!==dt||F!==W)&&(s.polygonOffset(dt,W),N=dt,F=W)):ut(s.POLYGON_OFFSET_FILL)}function Ut(D){D?_t(s.SCISSOR_TEST):ut(s.SCISSOR_TEST)}function E(D){D===void 0&&(D=s.TEXTURE0+I-1),z!==D&&(s.activeTexture(D),z=D)}function x(D,dt,W){W===void 0&&(z===null?W=s.TEXTURE0+I-1:W=z);let j=st[W];j===void 0&&(j={type:void 0,texture:void 0},st[W]=j),(j.type!==D||j.texture!==dt)&&(z!==W&&(s.activeTexture(W),z=W),s.bindTexture(D,dt||Z[D]),j.type=D,j.texture=dt)}function B(){const D=st[z];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(D){At.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),At.copy(D))}function gt(D){Yt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Yt.copy(D))}function $t(D,dt){let W=c.get(dt);W===void 0&&(W=new WeakMap,c.set(dt,W));let j=W.get(D);j===void 0&&(j=s.getUniformBlockIndex(dt,D.name),W.set(D,j))}function kt(D,dt){const j=c.get(dt).get(D);o.get(dt)!==j&&(s.uniformBlockBinding(dt,j,D.__bindingPointIndex),o.set(dt,j))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},z=null,st={},h={},u=new WeakMap,d=[],f=null,v=!1,_=null,m=null,p=null,M=null,S=null,w=null,L=null,A=new Bt(0,0,0),T=0,R=!1,$=null,g=null,y=null,N=null,F=null,At.set(0,0,s.canvas.width,s.canvas.height),Yt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:_t,disable:ut,bindFramebuffer:Nt,drawBuffers:Rt,useProgram:qt,setBlending:P,setMaterial:je,setFlipSided:Wt,setCullFace:Jt,setLineWidth:Lt,setPolygonOffset:pe,setScissorTest:Ut,activeTexture:E,bindTexture:x,unbindTexture:B,compressedTexImage2D:q,compressedTexImage3D:J,texImage2D:mt,texImage3D:Dt,updateUBOMapping:$t,uniformBlockBinding:kt,texStorage2D:Zt,texStorage3D:et,texSubImage2D:Y,texSubImage3D:Mt,compressedTexSubImage2D:ot,compressedTexSubImage3D:pt,scissor:It,viewport:gt,reset:de}}function Lc(s,t,e,n){const i=Ag(n);switch(e){case xh:return s*t;case Sh:return s*t;case bh:return s*t*2;case wh:return s*t/i.components*i.byteLength;case ol:return s*t/i.components*i.byteLength;case Eh:return s*t*2/i.components*i.byteLength;case ll:return s*t*2/i.components*i.byteLength;case Mh:return s*t*3/i.components*i.byteLength;case xn:return s*t*4/i.components*i.byteLength;case cl:return s*t*4/i.components*i.byteLength;case Nr:case kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bo:case Eo:return Math.max(s,16)*Math.max(t,8)/4;case So:case wo:return Math.max(s,8)*Math.max(t,8)/2;case To:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ko:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Br:case Vo:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Th:case $o:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xo:case Yo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ag(s){switch(s){case Xn:case vh:return{byteLength:1,components:1};case Xs:case _h:case Qs:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case Ni:case sl:case zn:return{byteLength:4,components:1};case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Cg(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,x){return f?new OffscreenCanvas(E,x):Kr("canvas")}function _(E,x,B){let q=1;const J=Ut(E);if((J.width>B||J.height>B)&&(q=B/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Y=Math.floor(q*J.width),Mt=Math.floor(q*J.height);u===void 0&&(u=v(Y,Mt));const ot=x?v(Y,Mt):u;return ot.width=Y,ot.height=Mt,ot.getContext("2d").drawImage(E,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Mt+")."),ot}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps&&E.minFilter!==hn&&E.minFilter!==vn}function p(E){s.generateMipmap(E)}function M(E,x,B,q,J=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=x;if(x===s.RED&&(B===s.FLOAT&&(Y=s.R32F),B===s.HALF_FLOAT&&(Y=s.R16F),B===s.UNSIGNED_BYTE&&(Y=s.R8)),x===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.R8UI),B===s.UNSIGNED_SHORT&&(Y=s.R16UI),B===s.UNSIGNED_INT&&(Y=s.R32UI),B===s.BYTE&&(Y=s.R8I),B===s.SHORT&&(Y=s.R16I),B===s.INT&&(Y=s.R32I)),x===s.RG&&(B===s.FLOAT&&(Y=s.RG32F),B===s.HALF_FLOAT&&(Y=s.RG16F),B===s.UNSIGNED_BYTE&&(Y=s.RG8)),x===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RG8UI),B===s.UNSIGNED_SHORT&&(Y=s.RG16UI),B===s.UNSIGNED_INT&&(Y=s.RG32UI),B===s.BYTE&&(Y=s.RG8I),B===s.SHORT&&(Y=s.RG16I),B===s.INT&&(Y=s.RG32I)),x===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),B===s.UNSIGNED_INT&&(Y=s.RGB32UI),B===s.BYTE&&(Y=s.RGB8I),B===s.SHORT&&(Y=s.RGB16I),B===s.INT&&(Y=s.RGB32I)),x===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),B===s.UNSIGNED_INT&&(Y=s.RGBA32UI),B===s.BYTE&&(Y=s.RGBA8I),B===s.SHORT&&(Y=s.RGBA16I),B===s.INT&&(Y=s.RGBA32I)),x===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),x===s.RGBA){const Mt=J?$r:ie.getTransfer(q);B===s.FLOAT&&(Y=s.RGBA32F),B===s.HALF_FLOAT&&(Y=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Y=Mt===ve?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function S(E,x){let B;return E?x===null||x===Ni||x===_s?B=s.DEPTH24_STENCIL8:x===zn?B=s.DEPTH32F_STENCIL8:x===Xs&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ni||x===_s?B=s.DEPTH_COMPONENT24:x===zn?B=s.DEPTH_COMPONENT32F:x===Xs&&(B=s.DEPTH_COMPONENT16),B}function w(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==hn&&E.minFilter!==vn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function L(E){const x=E.target;x.removeEventListener("dispose",L),T(x),x.isVideoTexture&&h.delete(x)}function A(E){const x=E.target;x.removeEventListener("dispose",A),$(x)}function T(E){const x=n.get(E);if(x.__webglInit===void 0)return;const B=E.source,q=d.get(B);if(q){const J=q[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&R(E),Object.keys(q).length===0&&d.delete(B)}n.remove(E)}function R(E){const x=n.get(E);s.deleteTexture(x.__webglTexture);const B=E.source,q=d.get(B);delete q[x.__cacheKey],a.memory.textures--}function $(E){const x=n.get(E);if(E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let J=0;J<x.__webglFramebuffer[q].length;J++)s.deleteFramebuffer(x.__webglFramebuffer[q][J]);else s.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)s.deleteFramebuffer(x.__webglFramebuffer[q]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const B=E.textures;for(let q=0,J=B.length;q<J;q++){const Y=n.get(B[q]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(B[q])}n.remove(E)}let g=0;function y(){g=0}function N(){const E=g;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),g+=1,E}function F(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function I(E,x){const B=n.get(E);if(E.isVideoTexture&&Lt(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){const q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(B,E,x);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+x)}function V(E,x){const B=n.get(E);if(E.version>0&&B.__version!==E.version){Yt(B,E,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+x)}function O(E,x){const B=n.get(E);if(E.version>0&&B.__version!==E.version){Yt(B,E,x);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+x)}function K(E,x){const B=n.get(E);if(E.version>0&&B.__version!==E.version){X(B,E,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+x)}const z={[xo]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[Mo]:s.MIRRORED_REPEAT},st={[hn]:s.NEAREST,[Zu]:s.NEAREST_MIPMAP_NEAREST,[rr]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[_a]:s.LINEAR_MIPMAP_NEAREST,[Ri]:s.LINEAR_MIPMAP_LINEAR},tt={[nd]:s.NEVER,[ld]:s.ALWAYS,[id]:s.LESS,[Ah]:s.LEQUAL,[sd]:s.EQUAL,[od]:s.GEQUAL,[rd]:s.GREATER,[ad]:s.NOTEQUAL};function it(E,x){if(x.type===zn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===vn||x.magFilter===_a||x.magFilter===rr||x.magFilter===Ri||x.minFilter===vn||x.minFilter===_a||x.minFilter===rr||x.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,z[x.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,z[x.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,z[x.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,st[x.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,st[x.minFilter]),x.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,tt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===hn||x.minFilter!==rr&&x.minFilter!==Ri||x.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function At(E,x){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",L));const q=x.source;let J=d.get(q);J===void 0&&(J={},d.set(q,J));const Y=F(x);if(Y!==E.__cacheKey){J[Y]===void 0&&(J[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[Y].usedTimes++;const Mt=J[E.__cacheKey];Mt!==void 0&&(J[E.__cacheKey].usedTimes--,Mt.usedTimes===0&&R(x)),E.__cacheKey=Y,E.__webglTexture=J[Y].texture}return B}function Yt(E,x,B){let q=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=s.TEXTURE_3D);const J=At(E,x),Y=x.source;e.bindTexture(q,E.__webglTexture,s.TEXTURE0+B);const Mt=n.get(Y);if(Y.version!==Mt.__version||J===!0){e.activeTexture(s.TEXTURE0+B);const ot=ie.getPrimaries(ie.workingColorSpace),pt=x.colorSpace===ii?null:ie.getPrimaries(x.colorSpace),Zt=x.colorSpace===ii||ot===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let et=_(x.image,!1,i.maxTextureSize);et=pe(x,et);const mt=r.convert(x.format,x.colorSpace),Dt=r.convert(x.type);let It=M(x.internalFormat,mt,Dt,x.colorSpace,x.isVideoTexture);it(q,x);let gt;const $t=x.mipmaps,kt=x.isVideoTexture!==!0,de=Mt.__version===void 0||J===!0,D=Y.dataReady,dt=w(x,et);if(x.isDepthTexture)It=S(x.format===ys,x.type),de&&(kt?e.texStorage2D(s.TEXTURE_2D,1,It,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,It,et.width,et.height,0,mt,Dt,null));else if(x.isDataTexture)if($t.length>0){kt&&de&&e.texStorage2D(s.TEXTURE_2D,dt,It,$t[0].width,$t[0].height);for(let W=0,j=$t.length;W<j;W++)gt=$t[W],kt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,gt.width,gt.height,mt,Dt,gt.data):e.texImage2D(s.TEXTURE_2D,W,It,gt.width,gt.height,0,mt,Dt,gt.data);x.generateMipmaps=!1}else kt?(de&&e.texStorage2D(s.TEXTURE_2D,dt,It,et.width,et.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,mt,Dt,et.data)):e.texImage2D(s.TEXTURE_2D,0,It,et.width,et.height,0,mt,Dt,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){kt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,It,$t[0].width,$t[0].height,et.depth);for(let W=0,j=$t.length;W<j;W++)if(gt=$t[W],x.format!==xn)if(mt!==null)if(kt){if(D)if(x.layerUpdates.size>0){const ct=Lc(gt.width,gt.height,x.format,x.type);for(const ft of x.layerUpdates){const jt=gt.data.subarray(ft*ct/gt.data.BYTES_PER_ELEMENT,(ft+1)*ct/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ft,gt.width,gt.height,1,mt,jt,0,0)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,gt.width,gt.height,et.depth,mt,gt.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,It,gt.width,gt.height,et.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,gt.width,gt.height,et.depth,mt,Dt,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,It,gt.width,gt.height,et.depth,0,mt,Dt,gt.data)}else{kt&&de&&e.texStorage2D(s.TEXTURE_2D,dt,It,$t[0].width,$t[0].height);for(let W=0,j=$t.length;W<j;W++)gt=$t[W],x.format!==xn?mt!==null?kt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,It,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,gt.width,gt.height,mt,Dt,gt.data):e.texImage2D(s.TEXTURE_2D,W,It,gt.width,gt.height,0,mt,Dt,gt.data)}else if(x.isDataArrayTexture)if(kt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,It,et.width,et.height,et.depth),D)if(x.layerUpdates.size>0){const W=Lc(et.width,et.height,x.format,x.type);for(const j of x.layerUpdates){const ct=et.data.subarray(j*W/et.data.BYTES_PER_ELEMENT,(j+1)*W/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,mt,Dt,ct)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,Dt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,It,et.width,et.height,et.depth,0,mt,Dt,et.data);else if(x.isData3DTexture)kt?(de&&e.texStorage3D(s.TEXTURE_3D,dt,It,et.width,et.height,et.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,Dt,et.data)):e.texImage3D(s.TEXTURE_3D,0,It,et.width,et.height,et.depth,0,mt,Dt,et.data);else if(x.isFramebufferTexture){if(de)if(kt)e.texStorage2D(s.TEXTURE_2D,dt,It,et.width,et.height);else{let W=et.width,j=et.height;for(let ct=0;ct<dt;ct++)e.texImage2D(s.TEXTURE_2D,ct,It,W,j,0,mt,Dt,null),W>>=1,j>>=1}}else if($t.length>0){if(kt&&de){const W=Ut($t[0]);e.texStorage2D(s.TEXTURE_2D,dt,It,W.width,W.height)}for(let W=0,j=$t.length;W<j;W++)gt=$t[W],kt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,mt,Dt,gt):e.texImage2D(s.TEXTURE_2D,W,It,mt,Dt,gt);x.generateMipmaps=!1}else if(kt){if(de){const W=Ut(et);e.texStorage2D(s.TEXTURE_2D,dt,It,W.width,W.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Dt,et)}else e.texImage2D(s.TEXTURE_2D,0,It,mt,Dt,et);m(x)&&p(q),Mt.__version=Y.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function X(E,x,B){if(x.image.length!==6)return;const q=At(E,x),J=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+B);const Y=n.get(J);if(J.version!==Y.__version||q===!0){e.activeTexture(s.TEXTURE0+B);const Mt=ie.getPrimaries(ie.workingColorSpace),ot=x.colorSpace===ii?null:ie.getPrimaries(x.colorSpace),pt=x.colorSpace===ii||Mt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Zt=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,mt=[];for(let j=0;j<6;j++)!Zt&&!et?mt[j]=_(x.image[j],!0,i.maxCubemapSize):mt[j]=et?x.image[j].image:x.image[j],mt[j]=pe(x,mt[j]);const Dt=mt[0],It=r.convert(x.format,x.colorSpace),gt=r.convert(x.type),$t=M(x.internalFormat,It,gt,x.colorSpace),kt=x.isVideoTexture!==!0,de=Y.__version===void 0||q===!0,D=J.dataReady;let dt=w(x,Dt);it(s.TEXTURE_CUBE_MAP,x);let W;if(Zt){kt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,$t,Dt.width,Dt.height);for(let j=0;j<6;j++){W=mt[j].mipmaps;for(let ct=0;ct<W.length;ct++){const ft=W[ct];x.format!==xn?It!==null?kt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,0,0,ft.width,ft.height,It,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,$t,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,0,0,ft.width,ft.height,It,gt,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,$t,ft.width,ft.height,0,It,gt,ft.data)}}}else{if(W=x.mipmaps,kt&&de){W.length>0&&dt++;const j=Ut(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,$t,j.width,j.height)}for(let j=0;j<6;j++)if(et){kt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,mt[j].width,mt[j].height,It,gt,mt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,$t,mt[j].width,mt[j].height,0,It,gt,mt[j].data);for(let ct=0;ct<W.length;ct++){const jt=W[ct].image[j].image;kt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,0,0,jt.width,jt.height,It,gt,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,$t,jt.width,jt.height,0,It,gt,jt.data)}}else{kt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,It,gt,mt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,$t,It,gt,mt[j]);for(let ct=0;ct<W.length;ct++){const ft=W[ct];kt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,0,0,It,gt,ft.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,$t,It,gt,ft.image[j])}}}m(x)&&p(s.TEXTURE_CUBE_MAP),Y.__version=J.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Z(E,x,B,q,J,Y){const Mt=r.convert(B.format,B.colorSpace),ot=r.convert(B.type),pt=M(B.internalFormat,Mt,ot,B.colorSpace);if(!n.get(x).__hasExternalTextures){const et=Math.max(1,x.width>>Y),mt=Math.max(1,x.height>>Y);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,pt,et,mt,x.depth,0,Mt,ot,null):e.texImage2D(J,Y,pt,et,mt,0,Mt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Jt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,J,n.get(B).__webglTexture,0,Wt(x)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,J,n.get(B).__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(E,x,B){if(s.bindRenderbuffer(s.RENDERBUFFER,E),x.depthBuffer){const q=x.depthTexture,J=q&&q.isDepthTexture?q.type:null,Y=S(x.stencilBuffer,J),Mt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=Wt(x);Jt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,Y,x.width,x.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,Y,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Y,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,E)}else{const q=x.textures;for(let J=0;J<q.length;J++){const Y=q[J],Mt=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),pt=M(Y.internalFormat,Mt,ot,Y.colorSpace),Zt=Wt(x);B&&Jt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,pt,x.width,x.height):Jt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,pt,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,pt,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ut(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),I(x.depthTexture,0);const q=n.get(x.depthTexture).__webglTexture,J=Wt(x);if(x.depthTexture.format===us)Jt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0);else if(x.depthTexture.format===ys)Jt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Nt(E){const x=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const q=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=q}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ut(x.__webglFramebuffer,E)}else if(B){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=s.createRenderbuffer(),_t(x.__webglDepthbuffer[q],E,!1);else{const J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),_t(x.__webglDepthbuffer,E,!1);else{const q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(E,x,B){const q=n.get(E);x!==void 0&&Z(q.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Nt(E)}function qt(E){const x=E.texture,B=n.get(E),q=n.get(x);E.addEventListener("dispose",A);const J=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Mt=J.length>1;if(Mt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=x.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[ot]=[];for(let pt=0;pt<x.mipmaps.length;pt++)B.__webglFramebuffer[ot][pt]=s.createFramebuffer()}else B.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let ot=0;ot<x.mipmaps.length;ot++)B.__webglFramebuffer[ot]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let ot=0,pt=J.length;ot<pt;ot++){const Zt=n.get(J[ot]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&Jt(E)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ot=0;ot<J.length;ot++){const pt=J[ot];B.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ot]);const Zt=r.convert(pt.format,pt.colorSpace),et=r.convert(pt.type),mt=M(pt.internalFormat,Zt,et,pt.colorSpace,E.isXRRenderTarget===!0),Dt=Wt(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,mt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,B.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),_t(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),it(s.TEXTURE_CUBE_MAP,x);for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)Z(B.__webglFramebuffer[ot][pt],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,pt);else Z(B.__webglFramebuffer[ot],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(x)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ot=0,pt=J.length;ot<pt;ot++){const Zt=J[ot],et=n.get(Zt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),it(s.TEXTURE_2D,Zt),Z(B.__webglFramebuffer,E,Zt,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),m(Zt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ot=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,q.__webglTexture),it(ot,x),x.mipmaps&&x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)Z(B.__webglFramebuffer[pt],E,x,s.COLOR_ATTACHMENT0,ot,pt);else Z(B.__webglFramebuffer,E,x,s.COLOR_ATTACHMENT0,ot,0);m(x)&&p(ot),e.unbindTexture()}E.depthBuffer&&Nt(E)}function oe(E){const x=E.textures;for(let B=0,q=x.length;B<q;B++){const J=x[B];if(m(J)){const Y=E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Mt=n.get(J).__webglTexture;e.bindTexture(Y,Mt),p(Y),e.unbindTexture()}}}const Kt=[],P=[];function je(E){if(E.samples>0){if(Jt(E)===!1){const x=E.textures,B=E.width,q=E.height;let J=s.COLOR_BUFFER_BIT;const Y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(E),ot=x.length>1;if(ot)for(let pt=0;pt<x.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<x.length;pt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const Zt=n.get(x[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,B,q,0,0,B,q,J,s.NEAREST),c===!0&&(Kt.length=0,P.length=0,Kt.push(s.COLOR_ATTACHMENT0+pt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Kt.push(Y),P.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let pt=0;pt<x.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const Zt=n.get(x[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const x=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Wt(E){return Math.min(i.maxSamples,E.samples)}function Jt(E){const x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Lt(E){const x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function pe(E,x){const B=E.colorSpace,q=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==di&&B!==ii&&(ie.getTransfer(B)===ve?(q!==xn||J!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function Ut(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=y,this.setTexture2D=I,this.setTexture2DArray=V,this.setTexture3D=O,this.setTextureCube=K,this.rebindTextures=Rt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Jt}function Rg(s,t){function e(n,i=ii){let r;const a=ie.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===rl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===al)return s.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return s.BYTE;if(n===_h)return s.SHORT;if(n===Xs)return s.UNSIGNED_SHORT;if(n===sl)return s.INT;if(n===Ni)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===Qs)return s.HALF_FLOAT;if(n===xh)return s.ALPHA;if(n===Mh)return s.RGB;if(n===xn)return s.RGBA;if(n===Sh)return s.LUMINANCE;if(n===bh)return s.LUMINANCE_ALPHA;if(n===us)return s.DEPTH_COMPONENT;if(n===ys)return s.DEPTH_STENCIL;if(n===wh)return s.RED;if(n===ol)return s.RED_INTEGER;if(n===Eh)return s.RG;if(n===ll)return s.RG_INTEGER;if(n===cl)return s.RGBA_INTEGER;if(n===Nr||n===kr||n===Fr||n===Or)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===bo||n===wo||n===Eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Ao||n===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Ao)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Co)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ro||n===Po||n===Lo||n===Do||n===Io||n===Uo||n===No||n===ko||n===Fo||n===Oo||n===Bo||n===zo||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===Vo||n===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Br)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Th||n===$o||n===Xo||n===Yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Pg extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class nn extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lg={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;l.inputState.pinching&&d>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`;class Ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new We,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ui({vertexShader:Dg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wt(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ng extends bs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,v=null;const _=new Ug,m=e.getContextAttributes();let p=null,M=null;const S=[],w=[],L=new at;let A=null;const T=new ln;T.layers.enable(1),T.viewport=new we;const R=new ln;R.layers.enable(2),R.viewport=new we;const $=[T,R],g=new Pg;g.layers.enable(1),g.layers.enable(2);let y=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=S[X];return Z===void 0&&(Z=new Xa,S[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=S[X];return Z===void 0&&(Z=new Xa,S[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=S[X];return Z===void 0&&(Z=new Xa,S[X]=Z),Z.getHandSpace()};function F(X){const Z=w.indexOf(X.inputSource);if(Z===-1)return;const _t=S[Z];_t!==void 0&&(_t.update(X.inputSource,X.frame,l||a),_t.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",V);for(let X=0;X<S.length;X++){const Z=w[X];Z!==null&&(w[X]=null,S[X].disconnect(Z))}y=null,N=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",I),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ki(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,_t=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=m.stencil?ys:us,_t=m.stencil?_s:Ni);const Nt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Nt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ki(d.textureWidth,d.textureHeight,{format:xn,type:Xn,depthTexture:new zh(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(X){for(let Z=0;Z<X.removed.length;Z++){const _t=X.removed[Z],ut=w.indexOf(_t);ut>=0&&(w[ut]=null,S[ut].disconnect(_t))}for(let Z=0;Z<X.added.length;Z++){const _t=X.added[Z];let ut=w.indexOf(_t);if(ut===-1){for(let Rt=0;Rt<S.length;Rt++)if(Rt>=w.length){w.push(_t),ut=Rt;break}else if(w[Rt]===null){w[Rt]=_t,ut=Rt;break}if(ut===-1)break}const Nt=S[ut];Nt&&Nt.connect(_t)}}const O=new C,K=new C;function z(X,Z,_t){O.setFromMatrixPosition(Z.matrixWorld),K.setFromMatrixPosition(_t.matrixWorld);const ut=O.distanceTo(K),Nt=Z.projectionMatrix.elements,Rt=_t.projectionMatrix.elements,qt=Nt[14]/(Nt[10]-1),oe=Nt[14]/(Nt[10]+1),Kt=(Nt[9]+1)/Nt[5],P=(Nt[9]-1)/Nt[5],je=(Nt[8]-1)/Nt[0],Wt=(Rt[8]+1)/Rt[0],Jt=qt*je,Lt=qt*Wt,pe=ut/(-je+Wt),Ut=pe*-je;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ut),X.translateZ(pe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Nt[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const E=qt+pe,x=oe+pe,B=Jt-Ut,q=Lt+(ut-Ut),J=Kt*oe/x*E,Y=P*oe/x*E;X.projectionMatrix.makePerspective(B,q,J,Y,E,x),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function st(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Z=X.near,_t=X.far;_.texture!==null&&(_.depthNear>0&&(Z=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),g.near=R.near=T.near=Z,g.far=R.far=T.far=_t,(y!==g.near||N!==g.far)&&(i.updateRenderState({depthNear:g.near,depthFar:g.far}),y=g.near,N=g.far);const ut=X.parent,Nt=g.cameras;st(g,ut);for(let Rt=0;Rt<Nt.length;Rt++)st(Nt[Rt],ut);Nt.length===2?z(g,T,R):g.projectionMatrix.copy(T.projectionMatrix),tt(X,g,ut)};function tt(X,Z,_t){_t===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(_t.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ys*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(g)};let it=null;function At(X,Z){if(h=Z.getViewerPose(l||a),v=Z,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ut=!1;_t.length!==g.cameras.length&&(g.cameras.length=0,ut=!0);for(let Rt=0;Rt<_t.length;Rt++){const qt=_t[Rt];let oe=null;if(f!==null)oe=f.getViewport(qt);else{const P=u.getViewSubImage(d,qt);oe=P.viewport,Rt===0&&(t.setRenderTargetTextures(M,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(M))}let Kt=$[Rt];Kt===void 0&&(Kt=new ln,Kt.layers.enable(Rt),Kt.viewport=new we,$[Rt]=Kt),Kt.matrix.fromArray(qt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(qt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(oe.x,oe.y,oe.width,oe.height),Rt===0&&(g.matrix.copy(Kt.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),ut===!0&&g.cameras.push(Kt)}const Nt=i.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){const Rt=u.getDepthInformation(_t[0]);Rt&&Rt.isValid&&Rt.texture&&_.init(t,Rt,i.renderState)}}for(let _t=0;_t<S.length;_t++){const ut=w[_t],Nt=S[_t];ut!==null&&Nt!==void 0&&Nt.update(ut,Z,l||a)}it&&it(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),v=null}const Yt=new Oh;Yt.setAnimationLoop(At),this.setAnimationLoop=function(X){it=X},this.dispose=function(){}}}const yi=new wn,kg=new _e;function Fg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,S,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),S=M.envMap,w=M.envMapRotation;S&&(m.envMap.value=S,yi.copy(w),yi.x*=-1,yi.y*=-1,yi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(yi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Og(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const w=S.program;n.uniformBlockBinding(M,w)}function l(M,S){let w=i[M.id];w===void 0&&(v(M),w=h(M),i[M.id]=w,M.addEventListener("dispose",m));const L=S.program;n.updateUBOMapping(M,L);const A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const S=u();M.__bindingPointIndex=S;const w=s.createBuffer(),L=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,L,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,w),w}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const S=i[M.id],w=M.uniforms,L=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,T=w.length;A<T;A++){const R=Array.isArray(w[A])?w[A]:[w[A]];for(let $=0,g=R.length;$<g;$++){const y=R[$];if(f(y,A,$,L)===!0){const N=y.__offset,F=Array.isArray(y.value)?y.value:[y.value];let I=0;for(let V=0;V<F.length;V++){const O=F[V],K=_(O);typeof O=="number"||typeof O=="boolean"?(y.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,N+I,y.__data)):O.isMatrix3?(y.__data[0]=O.elements[0],y.__data[1]=O.elements[1],y.__data[2]=O.elements[2],y.__data[3]=0,y.__data[4]=O.elements[3],y.__data[5]=O.elements[4],y.__data[6]=O.elements[5],y.__data[7]=0,y.__data[8]=O.elements[6],y.__data[9]=O.elements[7],y.__data[10]=O.elements[8],y.__data[11]=0):(O.toArray(y.__data,I),I+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,y.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,S,w,L){const A=M.value,T=S+"_"+w;if(L[T]===void 0)return typeof A=="number"||typeof A=="boolean"?L[T]=A:L[T]=A.clone(),!0;{const R=L[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return L[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function v(M){const S=M.uniforms;let w=0;const L=16;for(let T=0,R=S.length;T<R;T++){const $=Array.isArray(S[T])?S[T]:[S[T]];for(let g=0,y=$.length;g<y;g++){const N=$[g],F=Array.isArray(N.value)?N.value:[N.value];for(let I=0,V=F.length;I<V;I++){const O=F[I],K=_(O),z=w%L,st=z%K.boundary,tt=z+st;w+=st,tt!==0&&L-tt<K.storage&&(w+=L-tt),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=K.storage}}}const A=w%L;return A>0&&(w+=L-A),M.__size=w,M.__cache={},this}function _(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const w=a.indexOf(S.__bindingPointIndex);a.splice(w,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Bg{constructor(t={}){const{canvas:e=Ed(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const f=new Uint32Array(4),v=new Int32Array(4);let _=null,m=null;const p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=ai,this.toneMappingExposure=1;const S=this;let w=!1,L=0,A=0,T=null,R=-1,$=null;const g=new we,y=new we;let N=null;const F=new Bt(0);let I=0,V=e.width,O=e.height,K=1,z=null,st=null;const tt=new we(0,0,V,O),it=new we(0,0,V,O);let At=!1;const Yt=new ml;let X=!1,Z=!1;const _t=new _e,ut=new _e,Nt=new C,Rt=new we,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Kt(){return T===null?K:1}let P=n;function je(b,U){return e.getContext(b,U)}try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nl}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",ft,!1),P===null){const U="webgl2";if(P=je(U,b),P===null)throw je(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Wt,Jt,Lt,pe,Ut,E,x,B,q,J,Y,Mt,ot,pt,Zt,et,mt,Dt,It,gt,$t,kt,de,D;function dt(){Wt=new Wm(P),Wt.init(),kt=new Rg(P,Wt),Jt=new Om(P,Wt,t,kt),Lt=new Tg(P),Jt.reverseDepthBuffer&&Lt.buffers.depth.setReversed(!0),pe=new Ym(P),Ut=new ug,E=new Cg(P,Wt,Lt,Ut,Jt,kt,pe),x=new zm(S),B=new Vm(S),q=new Qd(P),de=new km(P,q),J=new $m(P,q,pe,de),Y=new Km(P,J,q,pe),It=new qm(P,Jt,E),et=new Bm(Ut),Mt=new hg(S,x,B,Wt,Jt,de,et),ot=new Fg(S,Ut),pt=new fg,Zt=new yg(Wt),Dt=new Nm(S,x,B,Lt,Y,d,c),mt=new wg(S,Y,Jt),D=new Og(P,pe,Jt,Lt),gt=new Fm(P,Wt,pe),$t=new Xm(P,Wt,pe),pe.programs=Mt.programs,S.capabilities=Jt,S.extensions=Wt,S.properties=Ut,S.renderLists=pt,S.shadowMap=mt,S.state=Lt,S.info=pe}dt();const W=new Ng(S,P);this.xr=W,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=Wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(b){b!==void 0&&(K=b,this.setSize(V,O,!1))},this.getSize=function(b){return b.set(V,O)},this.setSize=function(b,U,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,O=U,e.width=Math.floor(b*K),e.height=Math.floor(U*K),H===!0&&(e.style.width=b+"px",e.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(V*K,O*K).floor()},this.setDrawingBufferSize=function(b,U,H){V=b,O=U,K=H,e.width=Math.floor(b*H),e.height=Math.floor(U*H),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(g)},this.getViewport=function(b){return b.copy(tt)},this.setViewport=function(b,U,H,G){b.isVector4?tt.set(b.x,b.y,b.z,b.w):tt.set(b,U,H,G),Lt.viewport(g.copy(tt).multiplyScalar(K).round())},this.getScissor=function(b){return b.copy(it)},this.setScissor=function(b,U,H,G){b.isVector4?it.set(b.x,b.y,b.z,b.w):it.set(b,U,H,G),Lt.scissor(y.copy(it).multiplyScalar(K).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(b){Lt.setScissorTest(At=b)},this.setOpaqueSort=function(b){z=b},this.setTransparentSort=function(b){st=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(b=!0,U=!0,H=!0){let G=0;if(b){let k=!1;if(T!==null){const nt=T.texture.format;k=nt===cl||nt===ll||nt===ol}if(k){const nt=T.texture.type,ht=nt===Xn||nt===Ni||nt===Xs||nt===_s||nt===rl||nt===al,yt=Dt.getClearColor(),xt=Dt.getClearAlpha(),Ct=yt.r,Pt=yt.g,St=yt.b;ht?(f[0]=Ct,f[1]=Pt,f[2]=St,f[3]=xt,P.clearBufferuiv(P.COLOR,0,f)):(v[0]=Ct,v[1]=Pt,v[2]=St,v[3]=xt,P.clearBufferiv(P.COLOR,0,v))}else G|=P.COLOR_BUFFER_BIT}U&&(G|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),pt.dispose(),Zt.dispose(),Ut.dispose(),x.dispose(),B.dispose(),Y.dispose(),de.dispose(),D.dispose(),Mt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Pl),W.removeEventListener("sessionend",Ll),fi.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const b=pe.autoReset,U=mt.enabled,H=mt.autoUpdate,G=mt.needsUpdate,k=mt.type;dt(),pe.autoReset=b,mt.enabled=U,mt.autoUpdate=H,mt.needsUpdate=G,mt.type=k}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function jt(b){const U=b.target;U.removeEventListener("dispose",jt),Te(U)}function Te(b){Xe(b),Ut.remove(b)}function Xe(b){const U=Ut.get(b).programs;U!==void 0&&(U.forEach(function(H){Mt.releaseProgram(H)}),b.isShaderMaterial&&Mt.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,H,G,k,nt){U===null&&(U=qt);const ht=k.isMesh&&k.matrixWorld.determinant()<0,yt=xu(b,U,H,G,k);Lt.setMaterial(G,ht);let xt=H.index,Ct=1;if(G.wireframe===!0){if(xt=J.getWireframeAttribute(H),xt===void 0)return;Ct=2}const Pt=H.drawRange,St=H.attributes.position;let se=Pt.start*Ct,me=(Pt.start+Pt.count)*Ct;nt!==null&&(se=Math.max(se,nt.start*Ct),me=Math.min(me,(nt.start+nt.count)*Ct)),xt!==null?(se=Math.max(se,0),me=Math.min(me,xt.count)):St!=null&&(se=Math.max(se,0),me=Math.min(me,St.count));const Se=me-se;if(Se<0||Se===1/0)return;de.setup(k,G,yt,H,xt);let Je,ee=gt;if(xt!==null&&(Je=q.get(xt),ee=$t,ee.setIndex(Je)),k.isMesh)G.wireframe===!0?(Lt.setLineWidth(G.wireframeLinewidth*Kt()),ee.setMode(P.LINES)):ee.setMode(P.TRIANGLES);else if(k.isLine){let bt=G.linewidth;bt===void 0&&(bt=1),Lt.setLineWidth(bt*Kt()),k.isLineSegments?ee.setMode(P.LINES):k.isLineLoop?ee.setMode(P.LINE_LOOP):ee.setMode(P.LINE_STRIP)}else k.isPoints?ee.setMode(P.POINTS):k.isSprite&&ee.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ee.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))ee.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const bt=k._multiDrawStarts,ke=k._multiDrawCounts,ne=k._multiDrawCount,dn=xt?q.get(xt).bytesPerElement:1,zi=Ut.get(G).currentProgram.getUniforms();for(let Ze=0;Ze<ne;Ze++)zi.setValue(P,"_gl_DrawID",Ze),ee.render(bt[Ze]/dn,ke[Ze])}else if(k.isInstancedMesh)ee.renderInstances(se,Se,k.count);else if(H.isInstancedBufferGeometry){const bt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ke=Math.min(H.instanceCount,bt);ee.renderInstances(se,Se,ke)}else ee.render(se,Se)};function te(b,U,H){b.transparent===!0&&b.side===Tn&&b.forceSinglePass===!1?(b.side=Ke,b.needsUpdate=!0,sr(b,U,H),b.side=hi,b.needsUpdate=!0,sr(b,U,H),b.side=Tn):sr(b,U,H)}this.compile=function(b,U,H=null){H===null&&(H=b),m=Zt.get(H),m.init(U),M.push(m),H.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),b!==H&&b.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();const G=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const nt=k.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){const yt=nt[ht];te(yt,H,k),G.add(yt)}else te(nt,H,k),G.add(nt)}),M.pop(),m=null,G},this.compileAsync=function(b,U,H=null){const G=this.compile(b,U,H);return new Promise(k=>{function nt(){if(G.forEach(function(ht){Ut.get(ht).currentProgram.isReady()&&G.delete(ht)}),G.size===0){k(b);return}setTimeout(nt,10)}Wt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Ye=null;function Pn(b){Ye&&Ye(b)}function Pl(){fi.stop()}function Ll(){fi.start()}const fi=new Oh;fi.setAnimationLoop(Pn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(b){Ye=b,W.setAnimationLoop(b),b===null?fi.stop():fi.start()},W.addEventListener("sessionstart",Pl),W.addEventListener("sessionend",Ll),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,U,T),m=Zt.get(b,M.length),m.init(U),M.push(m),ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Yt.setFromProjectionMatrix(ut),Z=this.localClippingEnabled,X=et.init(this.clippingPlanes,Z),_=pt.get(b,p.length),_.init(),p.push(_),W.enabled===!0&&W.isPresenting===!0){const nt=S.xr.getDepthSensingMesh();nt!==null&&pa(nt,U,-1/0,S.sortObjects)}pa(b,U,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(z,st),oe=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,oe&&Dt.addToRenderList(_,b),this.info.render.frame++,X===!0&&et.beginShadows();const H=m.state.shadowsArray;mt.render(H,b,U),X===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=_.opaque,k=_.transmissive;if(m.setupLights(),U.isArrayCamera){const nt=U.cameras;if(k.length>0)for(let ht=0,yt=nt.length;ht<yt;ht++){const xt=nt[ht];Il(G,k,b,xt)}oe&&Dt.render(b);for(let ht=0,yt=nt.length;ht<yt;ht++){const xt=nt[ht];Dl(_,b,xt,xt.viewport)}}else k.length>0&&Il(G,k,b,U),oe&&Dt.render(b),Dl(_,b,U);T!==null&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),b.isScene===!0&&b.onAfterRender(S,b,U),de.resetDefaultState(),R=-1,$=null,M.pop(),M.length>0?(m=M[M.length-1],X===!0&&et.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function pa(b,U,H,G){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Yt.intersectsSprite(b)){G&&Rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ut);const ht=Y.update(b),yt=b.material;yt.visible&&_.push(b,ht,yt,H,Rt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Yt.intersectsObject(b))){const ht=Y.update(b),yt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Rt.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Rt.copy(ht.boundingSphere.center)),Rt.applyMatrix4(b.matrixWorld).applyMatrix4(ut)),Array.isArray(yt)){const xt=ht.groups;for(let Ct=0,Pt=xt.length;Ct<Pt;Ct++){const St=xt[Ct],se=yt[St.materialIndex];se&&se.visible&&_.push(b,ht,se,H,Rt.z,St)}}else yt.visible&&_.push(b,ht,yt,H,Rt.z,null)}}const nt=b.children;for(let ht=0,yt=nt.length;ht<yt;ht++)pa(nt[ht],U,H,G)}function Dl(b,U,H,G){const k=b.opaque,nt=b.transmissive,ht=b.transparent;m.setupLightsView(H),X===!0&&et.setGlobalState(S.clippingPlanes,H),G&&Lt.viewport(g.copy(G)),k.length>0&&ir(k,U,H),nt.length>0&&ir(nt,U,H),ht.length>0&&ir(ht,U,H),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Il(b,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new ki(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Qs:Xn,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const nt=m.state.transmissionRenderTarget[G.id],ht=G.viewport||g;nt.setSize(ht.z,ht.w);const yt=S.getRenderTarget();S.setRenderTarget(nt),S.getClearColor(F),I=S.getClearAlpha(),I<1&&S.setClearColor(16777215,.5),S.clear(),oe&&Dt.render(H);const xt=S.toneMapping;S.toneMapping=ai;const Ct=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),X===!0&&et.setGlobalState(S.clippingPlanes,G),ir(b,H,G),E.updateMultisampleRenderTarget(nt),E.updateRenderTargetMipmap(nt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let St=0,se=U.length;St<se;St++){const me=U[St],Se=me.object,Je=me.geometry,ee=me.material,bt=me.group;if(ee.side===Tn&&Se.layers.test(G.layers)){const ke=ee.side;ee.side=Ke,ee.needsUpdate=!0,Ul(Se,H,G,Je,ee,bt),ee.side=ke,ee.needsUpdate=!0,Pt=!0}}Pt===!0&&(E.updateMultisampleRenderTarget(nt),E.updateRenderTargetMipmap(nt))}S.setRenderTarget(yt),S.setClearColor(F,I),Ct!==void 0&&(G.viewport=Ct),S.toneMapping=xt}function ir(b,U,H){const G=U.isScene===!0?U.overrideMaterial:null;for(let k=0,nt=b.length;k<nt;k++){const ht=b[k],yt=ht.object,xt=ht.geometry,Ct=G===null?ht.material:G,Pt=ht.group;yt.layers.test(H.layers)&&Ul(yt,U,H,xt,Ct,Pt)}}function Ul(b,U,H,G,k,nt){b.onBeforeRender(S,U,H,G,k,nt),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(S,U,H,G,b,nt),k.transparent===!0&&k.side===Tn&&k.forceSinglePass===!1?(k.side=Ke,k.needsUpdate=!0,S.renderBufferDirect(H,U,G,k,b,nt),k.side=hi,k.needsUpdate=!0,S.renderBufferDirect(H,U,G,k,b,nt),k.side=Tn):S.renderBufferDirect(H,U,G,k,b,nt),b.onAfterRender(S,U,H,G,k,nt)}function sr(b,U,H){U.isScene!==!0&&(U=qt);const G=Ut.get(b),k=m.state.lights,nt=m.state.shadowsArray,ht=k.state.version,yt=Mt.getParameters(b,k.state,nt,U,H),xt=Mt.getProgramCacheKey(yt);let Ct=G.programs;G.environment=b.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(b.isMeshStandardMaterial?B:x).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ct===void 0&&(b.addEventListener("dispose",jt),Ct=new Map,G.programs=Ct);let Pt=Ct.get(xt);if(Pt!==void 0){if(G.currentProgram===Pt&&G.lightsStateVersion===ht)return kl(b,yt),Pt}else yt.uniforms=Mt.getUniforms(b),b.onBeforeCompile(yt,S),Pt=Mt.acquireProgram(yt,xt),Ct.set(xt,Pt),G.uniforms=yt.uniforms;const St=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(St.clippingPlanes=et.uniform),kl(b,yt),G.needsLights=Su(b),G.lightsStateVersion=ht,G.needsLights&&(St.ambientLightColor.value=k.state.ambient,St.lightProbe.value=k.state.probe,St.directionalLights.value=k.state.directional,St.directionalLightShadows.value=k.state.directionalShadow,St.spotLights.value=k.state.spot,St.spotLightShadows.value=k.state.spotShadow,St.rectAreaLights.value=k.state.rectArea,St.ltc_1.value=k.state.rectAreaLTC1,St.ltc_2.value=k.state.rectAreaLTC2,St.pointLights.value=k.state.point,St.pointLightShadows.value=k.state.pointShadow,St.hemisphereLights.value=k.state.hemi,St.directionalShadowMap.value=k.state.directionalShadowMap,St.directionalShadowMatrix.value=k.state.directionalShadowMatrix,St.spotShadowMap.value=k.state.spotShadowMap,St.spotLightMatrix.value=k.state.spotLightMatrix,St.spotLightMap.value=k.state.spotLightMap,St.pointShadowMap.value=k.state.pointShadowMap,St.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Pt,G.uniformsList=null,Pt}function Nl(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=Hr.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function kl(b,U){const H=Ut.get(b);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function xu(b,U,H,G,k){U.isScene!==!0&&(U=qt),E.resetTextureUnits();const nt=U.fog,ht=G.isMeshStandardMaterial?U.environment:null,yt=T===null?S.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:di,xt=(G.isMeshStandardMaterial?B:x).get(G.envMap||ht),Ct=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Pt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),St=!!H.morphAttributes.position,se=!!H.morphAttributes.normal,me=!!H.morphAttributes.color;let Se=ai;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Se=S.toneMapping);const Je=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ee=Je!==void 0?Je.length:0,bt=Ut.get(G),ke=m.state.lights;if(X===!0&&(Z===!0||b!==$)){const an=b===$&&G.id===R;et.setState(G,b,an)}let ne=!1;G.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==ke.state.version||bt.outputColorSpace!==yt||k.isBatchedMesh&&bt.batching===!1||!k.isBatchedMesh&&bt.batching===!0||k.isBatchedMesh&&bt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&bt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&bt.instancing===!1||!k.isInstancedMesh&&bt.instancing===!0||k.isSkinnedMesh&&bt.skinning===!1||!k.isSkinnedMesh&&bt.skinning===!0||k.isInstancedMesh&&bt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&bt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&bt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&bt.instancingMorph===!1&&k.morphTexture!==null||bt.envMap!==xt||G.fog===!0&&bt.fog!==nt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==et.numPlanes||bt.numIntersection!==et.numIntersection)||bt.vertexAlphas!==Ct||bt.vertexTangents!==Pt||bt.morphTargets!==St||bt.morphNormals!==se||bt.morphColors!==me||bt.toneMapping!==Se||bt.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,bt.__version=G.version);let dn=bt.currentProgram;ne===!0&&(dn=sr(G,U,k));let zi=!1,Ze=!1,ma=!1;const Ee=dn.getUniforms(),jn=bt.uniforms;if(Lt.useProgram(dn.program)&&(zi=!0,Ze=!0,ma=!0),G.id!==R&&(R=G.id,Ze=!0),zi||$!==b){Jt.reverseDepthBuffer?(_t.copy(b.projectionMatrix),Ad(_t),Cd(_t),Ee.setValue(P,"projectionMatrix",_t)):Ee.setValue(P,"projectionMatrix",b.projectionMatrix),Ee.setValue(P,"viewMatrix",b.matrixWorldInverse);const an=Ee.map.cameraPosition;an!==void 0&&an.setValue(P,Nt.setFromMatrixPosition(b.matrixWorld)),Jt.logarithmicDepthBuffer&&Ee.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ee.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,Ze=!0,ma=!0)}if(k.isSkinnedMesh){Ee.setOptional(P,k,"bindMatrix"),Ee.setOptional(P,k,"bindMatrixInverse");const an=k.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ee.setValue(P,"boneTexture",an.boneTexture,E))}k.isBatchedMesh&&(Ee.setOptional(P,k,"batchingTexture"),Ee.setValue(P,"batchingTexture",k._matricesTexture,E),Ee.setOptional(P,k,"batchingIdTexture"),Ee.setValue(P,"batchingIdTexture",k._indirectTexture,E),Ee.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&Ee.setValue(P,"batchingColorTexture",k._colorsTexture,E));const ga=H.morphAttributes;if((ga.position!==void 0||ga.normal!==void 0||ga.color!==void 0)&&It.update(k,H,dn),(Ze||bt.receiveShadow!==k.receiveShadow)&&(bt.receiveShadow=k.receiveShadow,Ee.setValue(P,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(jn.envMap.value=xt,jn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(jn.envMapIntensity.value=U.environmentIntensity),Ze&&(Ee.setValue(P,"toneMappingExposure",S.toneMappingExposure),bt.needsLights&&Mu(jn,ma),nt&&G.fog===!0&&ot.refreshFogUniforms(jn,nt),ot.refreshMaterialUniforms(jn,G,K,O,m.state.transmissionRenderTarget[b.id]),Hr.upload(P,Nl(bt),jn,E)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Hr.upload(P,Nl(bt),jn,E),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ee.setValue(P,"center",k.center),Ee.setValue(P,"modelViewMatrix",k.modelViewMatrix),Ee.setValue(P,"normalMatrix",k.normalMatrix),Ee.setValue(P,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const an=G.uniformsGroups;for(let va=0,bu=an.length;va<bu;va++){const Fl=an[va];D.update(Fl,dn),D.bind(Fl,dn)}}return dn}function Mu(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Su(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(b,U,H){Ut.get(b.texture).__webglTexture=U,Ut.get(b.depthTexture).__webglTexture=H;const G=Ut.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const H=Ut.get(b);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,H=0){T=b,L=U,A=H;let G=!0,k=null,nt=!1,ht=!1;if(b){const xt=Ut.get(b);if(xt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(xt.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(xt.__hasExternalTextures)E.rebindTextures(b,Ut.get(b.texture).__webglTexture,Ut.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const St=b.depthTexture;if(xt.__boundDepthTexture!==St){if(St!==null&&Ut.has(St)&&(b.width!==St.image.width||b.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}const Ct=b.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ht=!0);const Pt=Ut.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pt[U])?k=Pt[U][H]:k=Pt[U],nt=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?k=Ut.get(b).__webglMultisampledFramebuffer:Array.isArray(Pt)?k=Pt[H]:k=Pt,g.copy(b.viewport),y.copy(b.scissor),N=b.scissorTest}else g.copy(tt).multiplyScalar(K).floor(),y.copy(it).multiplyScalar(K).floor(),N=At;if(Lt.bindFramebuffer(P.FRAMEBUFFER,k)&&G&&Lt.drawBuffers(b,k),Lt.viewport(g),Lt.scissor(y),Lt.setScissorTest(N),nt){const xt=Ut.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,H)}else if(ht){const xt=Ut.get(b.texture),Ct=U||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.__webglTexture,H||0,Ct)}R=-1},this.readRenderTargetPixels=function(b,U,H,G,k,nt,ht){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ht!==void 0&&(yt=yt[ht]),yt){Lt.bindFramebuffer(P.FRAMEBUFFER,yt);try{const xt=b.texture,Ct=xt.format,Pt=xt.type;if(!Jt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-G&&H>=0&&H<=b.height-k&&P.readPixels(U,H,G,k,kt.convert(Ct),kt.convert(Pt),nt)}finally{const xt=T!==null?Ut.get(T).__webglFramebuffer:null;Lt.bindFramebuffer(P.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(b,U,H,G,k,nt,ht){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ht!==void 0&&(yt=yt[ht]),yt){const xt=b.texture,Ct=xt.format,Pt=xt.type;if(!Jt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-G&&H>=0&&H<=b.height-k){Lt.bindFramebuffer(P.FRAMEBUFFER,yt);const St=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,St),P.bufferData(P.PIXEL_PACK_BUFFER,nt.byteLength,P.STREAM_READ),P.readPixels(U,H,G,k,kt.convert(Ct),kt.convert(Pt),0);const se=T!==null?Ut.get(T).__webglFramebuffer:null;Lt.bindFramebuffer(P.FRAMEBUFFER,se);const me=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Td(P,me,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,St),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,nt),P.deleteBuffer(St),P.deleteSync(me),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,H=0){b.isTexture!==!0&&(zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const G=Math.pow(2,-H),k=Math.floor(b.image.width*G),nt=Math.floor(b.image.height*G),ht=U!==null?U.x:0,yt=U!==null?U.y:0;E.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,ht,yt,k,nt),Lt.unbindTexture()},this.copyTextureToTexture=function(b,U,H=null,G=null,k=0){b.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],U=arguments[2],k=arguments[3]||0,H=null);let nt,ht,yt,xt,Ct,Pt;H!==null?(nt=H.max.x-H.min.x,ht=H.max.y-H.min.y,yt=H.min.x,xt=H.min.y):(nt=b.image.width,ht=b.image.height,yt=0,xt=0),G!==null?(Ct=G.x,Pt=G.y):(Ct=0,Pt=0);const St=kt.convert(U.format),se=kt.convert(U.type);E.setTexture2D(U,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const me=P.getParameter(P.UNPACK_ROW_LENGTH),Se=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Je=P.getParameter(P.UNPACK_SKIP_PIXELS),ee=P.getParameter(P.UNPACK_SKIP_ROWS),bt=P.getParameter(P.UNPACK_SKIP_IMAGES),ke=b.isCompressedTexture?b.mipmaps[k]:b.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,ke.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ke.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,yt),P.pixelStorei(P.UNPACK_SKIP_ROWS,xt),b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,Ct,Pt,nt,ht,St,se,ke.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,Ct,Pt,ke.width,ke.height,St,ke.data):P.texSubImage2D(P.TEXTURE_2D,k,Ct,Pt,nt,ht,St,se,ke),P.pixelStorei(P.UNPACK_ROW_LENGTH,me),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Se),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Je),P.pixelStorei(P.UNPACK_SKIP_ROWS,ee),P.pixelStorei(P.UNPACK_SKIP_IMAGES,bt),k===0&&U.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),Lt.unbindTexture()},this.copyTextureToTexture3D=function(b,U,H=null,G=null,k=0){b.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,b=arguments[2],U=arguments[3],k=arguments[4]||0);let nt,ht,yt,xt,Ct,Pt,St,se,me;const Se=b.isCompressedTexture?b.mipmaps[k]:b.image;H!==null?(nt=H.max.x-H.min.x,ht=H.max.y-H.min.y,yt=H.max.z-H.min.z,xt=H.min.x,Ct=H.min.y,Pt=H.min.z):(nt=Se.width,ht=Se.height,yt=Se.depth,xt=0,Ct=0,Pt=0),G!==null?(St=G.x,se=G.y,me=G.z):(St=0,se=0,me=0);const Je=kt.convert(U.format),ee=kt.convert(U.type);let bt;if(U.isData3DTexture)E.setTexture3D(U,0),bt=P.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)E.setTexture2DArray(U,0),bt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const ke=P.getParameter(P.UNPACK_ROW_LENGTH),ne=P.getParameter(P.UNPACK_IMAGE_HEIGHT),dn=P.getParameter(P.UNPACK_SKIP_PIXELS),zi=P.getParameter(P.UNPACK_SKIP_ROWS),Ze=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Se.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Se.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,xt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ct),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pt),b.isDataTexture||b.isData3DTexture?P.texSubImage3D(bt,k,St,se,me,nt,ht,yt,Je,ee,Se.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(bt,k,St,se,me,nt,ht,yt,Je,Se.data):P.texSubImage3D(bt,k,St,se,me,nt,ht,yt,Je,ee,Se),P.pixelStorei(P.UNPACK_ROW_LENGTH,ke),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ne),P.pixelStorei(P.UNPACK_SKIP_PIXELS,dn),P.pixelStorei(P.UNPACK_SKIP_ROWS,zi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ze),k===0&&U.generateMipmaps&&P.generateMipmap(bt),Lt.unbindTexture()},this.initRenderTarget=function(b){Ut.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Lt.unbindTexture()},this.resetState=function(){L=0,A=0,T=null,Lt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ul?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===ea?"display-p3":"srgb"}}class vl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new vl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class zg extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qo,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new C;class jr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new jr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $h extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let es;const Ps=new C,ns=new C,is=new C,ss=new at,Ls=new at,Xh=new _e,Tr=new C,Ds=new C,Ar=new C,Dc=new at,Ya=new at,Ic=new at;class Gg extends Ne{constructor(t=new $h){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new $e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hg(e,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new jr(n,3,0,!1)),es.setAttribute("uv",new jr(n,2,3,!1))}this.geometry=es,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Xh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Cr(Tr.set(-.5,-.5,0),is,a,ns,i,r),Cr(Ds.set(.5,-.5,0),is,a,ns,i,r),Cr(Ar.set(.5,.5,0),is,a,ns,i,r),Dc.set(0,0),Ya.set(1,0),Ic.set(1,1);let o=t.ray.intersectTriangle(Tr,Ds,Ar,!1,Ps);if(o===null&&(Cr(Ds.set(-.5,.5,0),is,a,ns,i,r),Ya.set(0,1),o=t.ray.intersectTriangle(Tr,Ar,Ds,!1,Ps),o===null))return;const c=t.ray.origin.distanceTo(Ps);c<t.near||c>t.far||e.push({distance:c,point:Ps.clone(),uv:cn.getInterpolation(Ps,Tr,Ds,Ar,Dc,Ya,Ic,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Cr(s,t,e,n,i,r){ss.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ls.x=r*ss.x-i*ss.y,Ls.y=i*ss.x+r*ss.y):Ls.copy(ss),s.copy(t),s.x+=Ls.x,s.y+=Ls.y,s.applyMatrix4(Xh)}class Vs extends We{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new at:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new C,i=[],r=[],a=[],o=new C,c=new _e;for(let f=0;f<=t;f++){const v=f/t;i[f]=this.getTangentAt(v,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Ie(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,v))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ie(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(i[v],f*v)),a[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _l extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new at){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vg extends _l{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function yl(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Rr=new C,qa=new yl,Ka=new yl,ja=new yl;class Wg extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Rr.subVectors(i[0],i[1]).add(i[0]),l=Rr);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Rr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Rr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),qa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,v,_,m),Ka.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,v,_,m),ja.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,v,_,m)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ka.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ja.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(qa.calc(c),Ka.calc(c),ja.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function $g(s,t){const e=1-s;return e*e*t}function Xg(s,t){return 2*(1-s)*s*t}function Yg(s,t){return s*s*t}function Ws(s,t,e,n){return $g(s,t)+Xg(s,e)+Yg(s,n)}function qg(s,t){const e=1-s;return e*e*e*t}function Kg(s,t){const e=1-s;return 3*e*e*s*t}function jg(s,t){return 3*(1-s)*s*s*t}function Jg(s,t){return s*s*s*t}function $s(s,t,e,n,i){return qg(s,t)+Kg(s,e)+jg(s,n)+Jg(s,i)}class Yh extends Rn{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($s(t,i.x,r.x,a.x,o.x),$s(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zg extends Rn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($s(t,i.x,r.x,a.x,o.x),$s(t,i.y,r.y,a.y,o.y),$s(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qh extends Rn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qg extends Rn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends Rn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ws(t,i.x,r.x,a.x),Ws(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tv extends Rn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ws(t,i.x,r.x,a.x),Ws(t,i.y,r.y,a.y),Ws(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jh extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Uc(o,c.x,l.x,h.x,u.x),Uc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var Nc=Object.freeze({__proto__:null,ArcCurve:Vg,CatmullRomCurve3:Wg,CubicBezierCurve:Yh,CubicBezierCurve3:Zg,EllipseCurve:_l,LineCurve:qh,LineCurve3:Qg,QuadraticBezierCurve:Kh,QuadraticBezierCurve3:tv,SplineCurve:jh});class ev extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Nc[i.type]().fromJSON(i))}return this}}class nv extends ev{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new qh(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Kh(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Yh(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new jh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new _l(t,e,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xl extends $e{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ie(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new C,d=new at,f=new C,v=new C,_=new C;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(v)}for(let M=0;M<=e;M++){const S=n+M*h*i,w=Math.sin(S),L=Math.cos(S);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*w,u.y=t[A].y,u.z=t[A].x*L,a.push(u.x,u.y,u.z),d.x=M/e,d.y=A/(t.length-1),o.push(d.x,d.y);const T=c[3*A+0]*w,R=c[3*A+1],$=c[3*A+0]*L;l.push(T,R,$)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){const w=S+M*t.length,L=w,A=w+t.length,T=w+t.length+1,R=w+1;r.push(L,A,R),r.push(T,R,A)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xl(t.points,t.segments,t.phiStart,t.phiLength)}}class Ml extends xl{constructor(t=1,e=1,n=4,i=8){const r=new nv;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Ml(t.radius,t.length,t.capSegments,t.radialSegments)}}class ia extends $e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new C,h=new at;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class xe extends $e{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let v=0;const _=[],m=n/2;let p=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function M(){const w=new C,L=new C;let A=0;const T=(e-t)/n;for(let R=0;R<=r;R++){const $=[],g=R/r,y=g*(e-t)+t;for(let N=0;N<=i;N++){const F=N/i,I=F*c+o,V=Math.sin(I),O=Math.cos(I);L.x=y*V,L.y=-g*n+m,L.z=y*O,u.push(L.x,L.y,L.z),w.set(V,T,O).normalize(),d.push(w.x,w.y,w.z),f.push(F,1-g),$.push(v++)}_.push($)}for(let R=0;R<i;R++)for(let $=0;$<r;$++){const g=_[$][R],y=_[$+1][R],N=_[$+1][R+1],F=_[$][R+1];t>0&&(h.push(g,y,F),A+=3),e>0&&(h.push(y,N,F),A+=3)}l.addGroup(p,A,0),p+=A}function S(w){const L=v,A=new at,T=new C;let R=0;const $=w===!0?t:e,g=w===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*g,0),d.push(0,g,0),f.push(.5,.5),v++;const y=v;for(let N=0;N<=i;N++){const I=N/i*c+o,V=Math.cos(I),O=Math.sin(I);T.x=$*O,T.y=m*g,T.z=$*V,u.push(T.x,T.y,T.z),d.push(0,g,0),A.x=V*.5+.5,A.y=O*.5*g+.5,f.push(A.x,A.y),v++}for(let N=0;N<i;N++){const F=L+N,I=y+N;w===!0?h.push(I,I+1,F):h.push(I+1,I,F),R+=3}l.addGroup(p,R,w===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sa extends xe{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new sa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ra extends $e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new C,w=new C,L=new C;for(let A=0;A<e.length;A+=3)f(e[A+0],S),f(e[A+1],w),f(e[A+2],L),c(S,w,L,M)}function c(M,S,w,L){const A=L+1,T=[];for(let R=0;R<=A;R++){T[R]=[];const $=M.clone().lerp(w,R/A),g=S.clone().lerp(w,R/A),y=A-R;for(let N=0;N<=y;N++)N===0&&R===A?T[R][N]=$:T[R][N]=$.clone().lerp(g,N/y)}for(let R=0;R<A;R++)for(let $=0;$<2*(A-R)-1;$++){const g=Math.floor($/2);$%2===0?(d(T[R][g+1]),d(T[R+1][g]),d(T[R][g])):(d(T[R][g+1]),d(T[R+1][g+1]),d(T[R+1][g]))}}function l(M){const S=new C;for(let w=0;w<r.length;w+=3)S.x=r[w+0],S.y=r[w+1],S.z=r[w+2],S.normalize().multiplyScalar(M),r[w+0]=S.x,r[w+1]=S.y,r[w+2]=S.z}function h(){const M=new C;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const w=m(M)/2/Math.PI+.5,L=p(M)/Math.PI+.5;a.push(w,1-L)}v(),u()}function u(){for(let M=0;M<a.length;M+=6){const S=a[M+0],w=a[M+2],L=a[M+4],A=Math.max(S,w,L),T=Math.min(S,w,L);A>.9&&T<.1&&(S<.2&&(a[M+0]+=1),w<.2&&(a[M+2]+=1),L<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,S){const w=M*3;S.x=t[w+0],S.y=t[w+1],S.z=t[w+2]}function v(){const M=new C,S=new C,w=new C,L=new C,A=new at,T=new at,R=new at;for(let $=0,g=0;$<r.length;$+=9,g+=6){M.set(r[$+0],r[$+1],r[$+2]),S.set(r[$+3],r[$+4],r[$+5]),w.set(r[$+6],r[$+7],r[$+8]),A.set(a[g+0],a[g+1]),T.set(a[g+2],a[g+3]),R.set(a[g+4],a[g+5]),L.copy(M).add(S).add(w).divideScalar(3);const y=m(L);_(A,g+0,M,y),_(T,g+2,S,y),_(R,g+4,w,y)}}function _(M,S,w,L){L<0&&M.x===1&&(a[S]=M.x-1),w.x===0&&w.z===0&&(a[S]=L/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.vertices,t.indices,t.radius,t.details)}}class Sl extends ra{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sl(t.radius,t.detail)}}class bl extends ra{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bl(t.radius,t.detail)}}class aa extends $e{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new C,v=new at;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const M=p+m,S=M,w=M+n+1,L=M+n+2,A=M+1;o.push(S,w,A),o.push(w,L,A)}}this.setIndex(o),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ge extends $e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new C,d=new C,f=[],v=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],S=p/n;let w=0;p===0&&a===0?w=.5/e:p===n&&c===Math.PI&&(w=-.5/e);for(let L=0;L<=e;L++){const A=L/e;u.x=-t*Math.cos(i+A*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(i+A*r)*Math.sin(a+S*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+w,1-S),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const S=h[p][M+1],w=h[p][M],L=h[p+1][M],A=h[p+1][M+1];(p!==0||a>0)&&f.push(S,w,A),(p!==n-1||c<Math.PI)&&f.push(w,L,A)}this.setIndex(f),this.setAttribute("position",new he(v,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wl extends $e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let v=0;v<=i;v++){const _=v/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(v/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=i;v++){const _=(i+1)*f+v-1,m=(i+1)*(f-1)+v-1,p=(i+1)*(f-1)+v,M=(i+1)*f+v;a.push(_,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class iv extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class le extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jh extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class sv extends Jh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ja=new _e,kc=new C,Fc=new C;class rv{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(kc),Fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fc),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class av extends rv{constructor(){super(new Bh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ov extends Jh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new av}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Oc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Oc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Oc(){return performance.now()}const Bc=new _e;class Zh{constructor(t,e,n=0,i=1/0){this.ray=new Lh(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new pl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bc),this}intersectObject(t,e=!0,n=[]){return jo(t,this,n,e),n.sort(zc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)jo(t[i],this,n,e);return n.sort(zc),n}}function zc(s,t){return s.distance-t.distance}function jo(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)jo(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nl);const Hc="v2.5 web playtest",Fi=["#4d3020","#734a30","#946645","#b8855c","#ddb08f","#f2cdb0"],Pi=["#141010","#4d2e14","#bf8c40","#80191a","#d9d9d9"],Gc=["Short","Afro","Long","Buzz","Braids","Bun"],gn=[{id:"royal",cat:"track",name:"DEGESH Royal Blue tracksuit",suit:"#1a38d9",piping:"#ffffff",price:0,rep:0},{id:"black",cat:"track",name:"DEGESH Jet Black tracksuit",suit:"#121214",piping:"#ffffff",price:3500,rep:3},{id:"cream",cat:"track",name:"DEGESH Cream tracksuit",suit:"#ede3cc",piping:"#262626",price:4500,rep:4},{id:"forest",cat:"track",name:"DEGESH Forest tracksuit",suit:"#215933",piping:"#f2d966",price:5e3,rep:5},{id:"red",cat:"track",name:"DEGESH Red Drop (limited)",suit:"#b8141a",piping:"#ffffff",price:8e3,rep:8},{id:"hd-black",cat:"hoodie",name:"DEGESH Hoodie, Black",suit:"#18181b",piping:"#ffcf3d",price:2800,rep:2},{id:"hd-grey",cat:"hoodie",name:"DEGESH Hoodie, Grey Marl",suit:"#8f949c",piping:"#1a38d9",price:2800,rep:2},{id:"hd-sand",cat:"hoodie",name:"DEGESH Hoodie, Sand",suit:"#c9b48f",piping:"#262626",price:3e3,rep:3},{id:"hd-pink",cat:"hoodie",name:"DEGESH Hoodie, Bubblegum",suit:"#f2a1c0",piping:"#ffffff",price:3200,rep:3},{id:"tee-white",cat:"tee",name:"DEGESH Logo Tee, White",suit:"#f4f4f4",piping:"#1a38d9",price:1500,rep:1},{id:"tee-black",cat:"tee",name:"DEGESH Logo Tee, Black",suit:"#141414",piping:"#ffffff",price:1500,rep:1},{id:"tee-blue",cat:"tee",name:"DEGESH Royal Tee",suit:"#1a38d9",piping:"#ffffff",price:1800,rep:2},{id:"cap-black",cat:"cap",name:"DEGESH Cap, Black",suit:"#111111",price:1200,rep:1},{id:"cap-blue",cat:"cap",name:"DEGESH Cap, Royal",suit:"#1a38d9",price:1200,rep:1},{id:"cap-red",cat:"cap",name:"DEGESH Cap, Red",suit:"#b8141a",price:1400,rep:2},{id:"tr-white",cat:"shoes",name:"Court trainers, White",suit:"#fafafa",price:4500,rep:3},{id:"tr-black",cat:"shoes",name:"Triple Black runners",suit:"#151515",price:5e3,rep:3},{id:"tr-red",cat:"shoes",name:"Runner Red",suit:"#c8102e",price:5500,rep:4},{id:"tr-gold",cat:"shoes",name:"DEGESH Gold trainers (limited)",suit:"#e0b030",price:8500,rep:6}],Jo=[{id:"track",name:"Tracksuits",icon:"🧥"},{id:"hoodie",name:"Hoodies",icon:"👕"},{id:"tee",name:"T-shirts",icon:"👚"},{id:"cap",name:"Caps",icon:"🧢"},{id:"shoes",name:"Trainers",icon:"👟"}],cv=["track","hoodie","tee"],Gn=[{id:"halls",name:"Halls (shared flat)",rent:14e3,sleepStress:-10},{id:"studio",name:"Studio flat",rent:19e3,sleepStress:-22,deposit:15e3}],Pr={LoanDrop:{income:!0,max:3e5,cap:3e5},JobWage:{income:!0,max:1e4,cap:2e4},HustleProfit:{income:!0,max:15e3,cap:3e4},Business:{income:!0,max:2e4,cap:4e4},MissionReward:{income:!0,max:2e4,cap:4e4},Food:{income:!1,max:2e3},Rent:{income:!1,max:1e5},Social:{income:!1,max:5e3},Fine:{income:!1,max:1e4},Shop:{income:!1,max:2e4},Grant:{income:!0,max:2e4,cap:2e4},Gift:{income:!0,max:5e3,cap:5e3},Invest:{income:!1,max:5e5}},hv=5e3,Lr=15e4,fs=[{day:1,start:9,hours:2,module:"Intro to Uni Life"},{day:2,start:11,hours:2,module:"Academic Writing"},{day:3,start:10,hours:2,module:"Group Project Lab"},{day:4,start:14,hours:2,module:"Statistics"},{day:5,start:9,hours:2,module:"Seminar"}],li={Lecture:{name:"Attend your lecture",hours:2,needsLecture:!0,stats:{grades:6,energy:-10,stress:2},done:"You made it to the lecture. Grades +6"},LibraryStudy:{name:"Study in the library (2h)",hours:2,open:[8,23],stats:{grades:3,energy:-10,stress:4},done:"Two hours of revision. Grades +3"},SUHangout:{name:"Hang out at the SU bar",hours:2,open:[12,24],stats:{energy:-8,rep:6,stress:-10},money:{type:"Social",amount:1200},done:"Good night with the flat. Rep +6, Stress -10"},JoinSociety:{name:"Sign up to a society",hours:1,open:[12,20],perDay:1,stats:{rep:5,stress:-4},money:{type:"Social",amount:500},done:"Signed up to the Afrobeats Dance Society. Rep +5"},Gym:{name:"Work out",hours:1,open:[6,22],perDay:1,stats:{energy:-12,rep:1,stress:-15,hygiene:-20},money:{type:"Shop",amount:300},done:"Good session. Stress -15"},BakeryShift:{name:"Work a bakery shift (4h)",hours:4,open:[6,20],perDay:1,stats:{energy:-20,stress:5,hunger:-10},money:{type:"JobWage",amount:5e3},done:"Shift done. +£50"},MealDeal:{name:"Grab a meal deal",hours:.25,open:[7,23],perDay:3,stats:{energy:15,hunger:35},money:{type:"Food",amount:400},done:"Meal deal secured. Energy +15"},PartySupplies:{name:"Buy party supplies",hours:.25,open:[8,23],perDay:1,money:{type:"Shop",amount:1500},done:"Crisps, cups and a speaker. Sorted."},DegeshShift:{name:"Work a DEGESH pop-up shift (3h)",hours:3,open:[10,19],perDay:1,stats:{energy:-15,rep:4,stress:3},money:{type:"JobWage",amount:4e3},done:"Shift at the DEGESH pop-up done. +£40, Rep +4"},TrainerFlip:{name:"Flip a pair of trainers",hours:1,open:[10,20],perDay:1,stats:{rep:2,stress:6},money:{type:"HustleProfit",amount:3500},done:"Sold them on. +£35 profit",fail:{chance:.25,money:{type:"Shop",amount:3e3},stats:{rep:-4,stress:10},text:"They were fakes. -£30 and your Rep takes a hit."}},HostParty:{name:"Host a flat party",hours:3,open:[20,24],perDay:1,stats:{energy:-20,rep:15,stress:-15,heat:20,hygiene:-15},done:"The flat party went off. Rep +15, Heat +20",fail:{chance:.25,stats:{stress:10,heat:35},text:"Noise complaint. Security shut it down. Heat +35"}},PrankRivals:{name:"Prank the rival flat",hours:.5,open:[18,24],perDay:1,stats:{energy:-5,rep:8,stress:-5,heat:25},done:"Clingfilmed their kitchen door. Rep +8, Heat +25",fail:{chance:.3,stats:{rep:-4,stress:8,heat:45},text:"Caught in the act. Security have your name. Heat +45"}},Coursework:{name:"Work on your coursework (2h)",hours:2,open:[8,23],needsAssignment:!0,tags:["LibraryStudy"],stats:{energy:-10,stress:5},done:"Coursework session done."},Revise:{name:"Revise for exams (2h)",hours:2,open:[8,23],needsRevision:!0,tags:["LibraryStudy"],stats:{grades:2,energy:-10,stress:6},done:"Revision session done. Grades +2"},LibraryJob:{name:"Library assistant shift (2h)",hours:2,open:[9,21],perDay:1,stats:{energy:-8,rep:1},money:{type:"JobWage",amount:2800},done:"Shelves stacked. +£28"},Vending:{name:"Crisps and a fizzy drink",hours:.1,perDay:3,stats:{energy:8,hunger:15},money:{type:"Food",amount:180},done:"Clunk. Snack acquired. Energy +8"},Groceries:{name:"Buy groceries (4 meals)",hours:.25,open:[7,23],perDay:2,groceries:4,money:{type:"Food",amount:800},done:"Pasta, rice, eggs, noodles. 4 meals sorted. Cook them in your flat kitchen."},Cook:{name:"Cook a meal in the flat kitchen",hours:.75,open:[6,24],perDay:3,needsGroceries:!0,stats:{hunger:50,energy:8,stress:-4},done:"Home-cooked jollof. Hunger sorted, and cheaper than the canteen."},Shower:{name:"Have a shower",hours:.25,perDay:3,stats:{hygiene:100,stress:-3},done:"Fresh. Hygiene full."},Laundry:{name:"Do your laundry (1h)",hours:1,open:[7,23],perDay:1,stats:{hygiene:15,rep:2},money:{type:"Shop",amount:300},done:"Clean clothes for the week. Rep +2"},Tutor:{name:"Meet your personal tutor",hours:1,open:[13,16],days:[2,4],perWeek:1,stats:{grades:4,stress:-6},done:"Your tutor went through your feedback. Grades +4"},CanteenBreakfast:{name:"Full English breakfast",hours:.5,open:[7,11],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-2,hunger:50},money:{type:"Food",amount:350},done:"Proper breakfast. Energy +25"},CanteenLunch:{name:"Hot lunch: jollof rice and chicken",hours:.5,open:[11,15],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-3,hunger:55},money:{type:"Food",amount:450},done:"Jollof was elite today. Energy +25"},CanteenDinner:{name:"Dinner: pasta bake",hours:.5,open:[17,21],perDay:1,tags:["CanteenMeal"],stats:{energy:25,stress:-2,hunger:55},money:{type:"Food",amount:400},done:"Fed. Energy +25"},CanteenShift:{name:"Canteen shift (3h)",hours:3,open:[11,20],perDay:1,stats:{energy:-15,stress:4,hunger:15},money:{type:"JobWage",amount:4500},done:"Served 200 portions of chips. +£45"},Wellbeing:{name:"Talk to the wellbeing team",hours:1,open:[9,17],perDay:1,stats:{stress:-25},done:"That helped. Stress -25"},Careers:{name:"CV workshop with careers",hours:1,open:[10,16],perDay:1,stats:{rep:3,grades:1,energy:-4},done:"Your CV looks sharp now. Rep +3"},Football:{name:"Five-a-side football",hours:1.5,open:[16,22],perDay:1,stats:{energy:-15,rep:4,stress:-18,hygiene:-25},money:{type:"Social",amount:300},done:"Bagged a hat-trick (allegedly). Rep +4, Stress -18"},TeamTraining:{name:"Train with the uni team",hours:1.5,open:[7,10],perDay:1,stats:{energy:-12,rep:3,stress:-8,hygiene:-20},done:"Early training done. Rep +3"},SitExam:{name:"Sit your exam (2h)",hours:2,needsExam:!0,stats:{energy:-12,stress:8},done:"Exam done. Pens down."},TownRestaurant:{name:"Waiter shift at a restaurant (5h incl. bus)",hours:5,open:[12,19],perDay:1,tags:["Town"],stats:{energy:-25,stress:6},money:{type:"JobWage",amount:7e3},done:"Good tips tonight. +£70"},Club:{name:"Night out at a club (4h incl. bus)",hours:4,open:[21,24],perDay:1,tags:["Town"],stats:{energy:-25,rep:12,stress:-15,heat:5,hygiene:-20},money:{type:"Social",amount:2500},done:"What a night. Rep +12",fail:{chance:.15,money:{type:"Social",amount:2e3},stats:{stress:8},text:"You lost your card in the club and paid for a taxi home. -£20"}},Cinema:{name:"Cinema trip (3h incl. bus)",hours:3,open:[12,23],perDay:1,tags:["Town"],stats:{energy:-6,stress:-18,rep:2},money:{type:"Social",amount:1100},done:"Good film. Stress -18"},ChickenShop:{name:"Late-night chicken and chips (1h incl. bus)",hours:1,open:[18,24],perDay:2,tags:["Town"],stats:{energy:20,stress:-3,hunger:45},money:{type:"Food",amount:550},done:"Wings and chips. Energy +20"},Bowling:{name:"Bowling with the flat (2.5h incl. bus)",hours:2.5,open:[14,24],perDay:1,tags:["Town"],stats:{energy:-8,rep:4,stress:-12},money:{type:"Social",amount:1200},done:"Strike! Rep +4, Stress -12"},Market:{name:"Big food shop at the market (2h incl. bus)",hours:2,open:[8,19],perDay:1,tags:["Town"],stats:{energy:5,stress:-4,hunger:10},money:{type:"Food",amount:1800},groceries:6,done:"Fridge stocked: 6 meals of groceries. Cook them in your flat kitchen."}},ce=[{id:"halls",name:"Halls",x:-28,z:-24,w:20,d:12,h:9,colour:"#a35a44",roof:"#5b3a33",door:[-28,-15],actions:["Sleep","HostParty","Housing"],blurb:"Home. Sleep, host parties, sort your accommodation."},{id:"lecture",inside:!0,name:"Lecture Block",x:28,z:-24,w:26,d:14,h:13,colour:"#b8bcc2",roof:"#6d737a",door:[28,-14.5],actions:["Lecture"],blurb:"Your lectures. Check the timetable on your phone."},{id:"su",name:"Students' Union",x:-28,z:24,w:18,d:14,h:7,colour:"#6e4ba6",roof:"#3e2a63",door:[-28,15.5],actions:["SUHangout","JoinSociety"],blurb:"The SU bar and the societies stall."},{id:"gym",name:"Uni Gym",x:-8,z:26,w:10,d:8,h:6,colour:"#3f8a99",roof:"#25525c",door:[-8,20.5],actions:["Gym"],blurb:"The cheapest way to de-stress."},{id:"bakery",name:"Bakery",x:13,z:25,w:8,d:8,h:5,colour:"#e0c08f",roof:"#9a5b34",door:[13,19.5],actions:["BakeryShift"],blurb:"Hiring. £50 a shift."},{id:"shop",name:"Corner Shop",x:24,z:25,w:8,d:8,h:5,colour:"#d9d2bf",roof:"#2f6b46",door:[24,19.5],actions:["MealDeal","Groceries","PartySupplies"],blurb:"Meal deals, groceries and party supplies."},{id:"degesh",name:"DEGESH Pop-up",x:35,z:25,w:9,d:8,h:5,colour:"#1a38d9",roof:"#0e1a66",door:[35,19.5],actions:["DegeshShop","DegeshShift","TrainerFlip"],blurb:"Fresh fits, shifts and the resale table."},{id:"hub",name:"Hustle Hub",x:47,z:25,w:9,d:8,h:6,colour:"#f2b630",roof:"#7a5410",door:[47,19.5],actions:["Businesses"],blurb:"Buy businesses and property that pay you every day."},{id:"library",name:"Library",x:-9.5,z:-26,w:9,d:8,h:9,colour:"#8a5a3b",roof:"#4a2e1f",door:[-9.5,-21.5],actions:["LibraryStudy","Coursework","Revise","LibraryJob"],blurb:"Study, coursework, revision. Quiet please."},{id:"canteen",name:"Canteen",x:-28,z:-46,w:16,d:10,h:6,colour:"#d07a3a",roof:"#7a3d17",door:[-28,-40.5],pathZ:-37,actions:["CanteenBreakfast","CanteenLunch","CanteenDinner","CanteenShift"],blurb:"Cheap hot food three times a day. Hiring too."},{id:"services",name:"Student Services",x:-6,z:-46,w:12,d:9,h:8,colour:"#3d7bd9",roof:"#1f4380",door:[-6,-41],pathZ:-37,actions:["Wellbeing","Careers","Hardship","NewCard"],blurb:"Wellbeing, careers, and money help."},{id:"sports",name:"Sports Hall",x:26,z:-47,w:22,d:12,h:9,colour:"#4f5a66",roof:"#2a3038",door:[26,-40.5],pathZ:-37,actions:["Football","TeamTraining","SitExam"],blurb:"Five-a-side, team training, and the exam hall in week 4."},{id:"bus",name:"Bus Stop",x:52,z:-7.5,w:6,d:2.4,h:4.4,colour:"#2b2f36",roof:"#c8102e",door:[52,-4.6],actions:["Town"],blurb:"Buses into town: jobs, clubs, cinema and the market."},{id:"flat4b",name:"Flat 4B (rivals)",x:8,z:-27,w:8,d:8,h:7,colour:"#8d9a72",roof:"#4a523b",door:[8,-21.5],actions:["PrankRivals"],blurb:"They keep nicking your milk."}],Vc=[0,-8],Os={id:"town",name:"Town centre",blurb:"You took the bus into town.",actions:["TownRestaurant","Club","Cinema","Bowling","ChickenShop","Market","Barber","Vehicles"],door:[52,-4.6],virtual:!0},Bs=[{id:"snack",name:"Campus snack stall",price:25e3,perDay:2e3,needRep:0,blurb:"Crisps and energy drinks outside the library."},{id:"rack",name:"DEGESH resale rack",price:6e4,perDay:4500,needRep:20,blurb:"Your own rail at the pop-up."},{id:"repair",name:"Phone repair stand",price:9e4,perDay:6e3,needRep:30,blurb:"Cracked screens are everywhere."},{id:"house",name:"Student house (buy-to-let)",price:4e5,perDay:7e3,needRep:50,blurb:"The long game. Five rooms, always full."}],Tt=(s,t,e=1)=>({text:s,id:t,count:e}),Zo=[{title:"Freshers' Week",intro:"Survive day one: get to class, get fed, get paid, make friends.",reward:{money:5e3,rep:10},done:"Freshers' Week survived. Welcome to uni.",steps:[Tt("Attend your first lecture (Lecture Block, Mon 09:00)","Lecture"),Tt("Grab a meal deal at the Corner Shop","MealDeal"),Tt("Work a shift at the Bakery","BakeryShift"),Tt("Meet people at the SU bar (after 12:00)","SUHangout"),Tt("Sleep in Halls (after 20:00)","Sleep")]},{title:"Get Connected",intro:"Your phone is your lifeline at uni. Mum wants an update and you need some mates.",reward:{money:2e3,rep:6},done:"Connected. Your phone is buzzing now.",steps:[Tt("Open your phone and reply to Mum","TextMum"),Tt("Eat a proper meal at the Canteen (north side)","CanteenMeal"),Tt("Chat to a student, then text them from the Friends app","FriendText"),Tt("Post on Campusgram (phone)","Post")]},{title:"Card Carrying Student",intro:"Your student card opens everything: tap in, register at lectures, borrow books.",reward:{money:1500,grades:4},done:"Properly registered. The uni knows you exist now.",steps:[Tt("Tap in at the Library gate","TapIn"),Tt("Borrow a book at the self-service kiosk","Borrow"),Tt("Register your attendance at a lecture (green reader)","Register")]},{title:"Adulting",intro:"Nobody does your washing here. Keep yourself fed and clean (watch Hunger and Hygiene).",reward:{money:2e3,rep:5},done:"Fed, clean and organised. Mum would be proud.",steps:[Tt("Buy groceries at the Corner Shop","Groceries"),Tt("Cook a meal in your flat kitchen (Halls)","Cook"),Tt("Have a shower (Halls bathroom)","Shower"),Tt("Do your laundry (Halls laundry room)","Laundry")]},{title:"The Group Project",intro:"You've been put in a group of three. The other two have gone quiet. Carry it.",reward:{money:2e3,rep:5,grades:8},done:"Group project submitted. You did all of it. Grades +8",steps:[Tt("Prep the project in the library","LibraryStudy",2),Tt("Turn up to Group Project Lab (Wed 10:00)","Lecture:Group Project Lab"),Tt("Present it at the Seminar (Fri 09:00)","Lecture:Seminar")]},{title:"Flat Wars",intro:"The flat next door keeps nicking your milk. Time to respond.",reward:{rep:15},done:"Flat Wars won. Your flat is legendary.",steps:[Tt("Prank Flat 4B (after 18:00, one a night)","PrankRivals",2),Tt("Celebrate at the SU bar","SUHangout"),Tt("Lie low and sleep it off","Sleep")]},{title:"The Hustle",intro:"Rent comes out every Monday. Get your money up.",reward:{money:3e3,rep:5},done:"Bills paid, bag secured.",steps:[Tt("Work bakery shifts","BakeryShift",2),Tt("Flip trainers at the DEGESH Pop-up","TrainerFlip"),Tt("Buy your first business at the Hustle Hub","BuyBusiness")]},{title:"Society Fair",intro:"Every society wants your £5. Pick one and actually turn up.",reward:{rep:10},done:"You've got a society now. People know your name.",steps:[Tt("Sign up at the Students' Union (12:00-20:00)","JoinSociety"),Tt("Chat to students around campus (tap them)","Chat",3),Tt("Go to the society social at the SU bar","SUHangout")]},{title:"Deadline Week",intro:"Your first essay is due. You haven't started. Classic.",reward:{grades:10},done:"Essay submitted at 23:59. Grades +10",steps:[Tt("Write the essay in the library","LibraryStudy",3),Tt("Get feedback at Academic Writing (Tue 11:00)","Lecture:Academic Writing"),Tt("Burn off the stress at the Uni Gym","Gym")]},{title:"Flat Party",intro:"Your flat wants a party and somehow you're hosting. Don't let security shut it down.",reward:{rep:20},done:"Talk of the halls. Rep +20",steps:[Tt("Buy party supplies at the Corner Shop","PartySupplies"),Tt("Invite people: chat to students","Chat",2),Tt("Host the party in Halls (after 20:00)","HostParty")]},{title:"Ring Ring",intro:"Texting is fine, but some people want to hear your voice. Use the Calls app.",reward:{money:2e3,rep:6},done:"Good catch-ups all round.",steps:[Tt("Call Mum (phone, Calls app)","CallMum"),Tt("Call a friend (phone, Calls app)","CallFriend"),Tt("Meet up at the SU bar","SUHangout")]},{title:"The DEGESH Drop",intro:"DEGESH is dropping a new line on campus and they need hands on deck.",reward:{money:6e3,rep:10},done:"The drop sold out. DEGESH owes you one. +£60",steps:[Tt("Work shifts at the DEGESH Pop-up (10:00-19:00)","DegeshShift",2),Tt("Buy a new DEGESH fit","BuyOutfit"),Tt("Get some sleep, you earned it","Sleep")]},{title:"Team Player",intro:"The uni five-a-side team is short of players, and careers keeps emailing you.",reward:{rep:8},done:"Team sheet and CV both sorted.",steps:[Tt("Play five-a-side at the Sports Hall (16:00-22:00)","Football"),Tt("Do the CV workshop at Student Services (10:00-16:00)","Careers")]},{title:"Hand It In",intro:"Coursework is on the Uni app. Do the work in the Library and submit before the deadline.",reward:{money:2e3,grades:5},done:"Submitted with minutes to spare.",steps:[Tt("Work on coursework in the Library","Coursework",2),Tt("Submit it on your phone (Uni app)","Submit")]},{title:"Big Night Out",intro:"Everyone is going into town tonight. Bus stop is at the east end of the avenue.",reward:{rep:10},done:"Legendary night. Your feed is full of it.",steps:[Tt("Take the bus into town and hit the club (after 21:00)","Club"),Tt("Recover with a meal at the Canteen","CanteenMeal")]},{title:"Exam Season",intro:"Exams are in week 4 of every term, in the Sports Hall. Revise or regret it.",reward:{money:5e3,grades:6},done:"Exams done. Now you wait for results.",steps:[Tt("Revise in the Library (from week 3)","Revise",2),Tt("Sit an exam at the Sports Hall (week 4)","SitExam")]},{title:"Wheels",intro:"Campus is big. Get a bike (or an e-scooter) from the bike shop in town.",reward:{rep:6},done:"Zooming between lectures now.",steps:[Tt("Buy a bike or scooter (bus to town, Bike shop)","BuyVehicle"),Tt("Go to the tutor office hours (Lecture Block, Tue/Thu 13-16)","Tutor")]},{title:"Love Life",intro:"There's someone you keep texting. Get close (friendship 60+), then ask them out.",reward:{rep:10},done:"You're officially a couple. The group chat is going wild.",steps:[Tt("Ask a close friend out (Friends app or a call)","AskOut"),Tt("Go on a date (text your partner, then Plan a date)","Date")]}],uv=8,dv=2,fv=3,Wc={TextMum:"chat:mum",FriendText:"friends",Post:"gram",Submit:"uni",CallMum:"calls",CallFriend:"calls",AskOut:"friends",Date:"partner"},Qh=[{id:"walk",name:"Walk round campus and get a coffee",hours:1,cost:400,stress:-12,rep:1,bond:8},{id:"canteen",name:"Dinner date at the canteen",hours:1.5,cost:900,stress:-16,rep:2,bond:10,open:[17,21]},{id:"cinema",name:"Cinema in town",hours:3,cost:2200,stress:-22,rep:4,bond:14,open:[12,23]}],Za=3,Qa=28,Gr=[{id:"essay",module:"Academic Writing",title:"Essay: why uni?",set:2,due:10,work:3},{id:"group",module:"Group Project Lab",title:"Group project report",set:3,due:17,work:3},{id:"stats",module:"Statistics",title:"Stats worksheet",set:4,due:13,work:2},{id:"log",module:"Intro to Uni Life",title:"Reflective log",set:8,due:19,work:2}],ps=[{wd:1,start:10,hours:2,module:"Statistics"},{wd:2,start:10,hours:2,module:"Academic Writing"},{wd:3,start:14,hours:2,module:"Intro to Uni Life"}],Bn=s=>s>=70?"First":s>=60?"2:1":s>=50?"2:2":s>=40?"Third":"Fail",$c={mum:{hello:["Hello my child! How is uni?","Ah, finally you call your mother!","Hello? Is this my famous student?"],uni:["Are you eating? Are you going to class? Good.","Study hard, but rest too. Promise me.","Your cousin says hi. They want to visit."],money:["Okay, I'll send £30. Spend it on FOOD.","Again? Budget, my child. Okay, small one. £30."],moneyNo:["I just sent money last week o!","We are not a bank. Budget."],love:["I love you too. Call me Sunday!","Awww. Okay go and study now ❤️"]},friend:{hello:["Yooo what is good","Hello? Oh it is you! Wagwan","Heyyy, you alright?"],catch:["Mad week honestly. Library has become my house.","Flat 4B had a fire alarm at 3am again 😭","I think I failed that stats worksheet lol"],invite:["SU? Say less. See you there.","I'm in. Bring your ID."],inviteNo:["Can't tonight, deadline 😩","Next time I promise"]},partner:{hello:["Hey you 😊","I was literally about to call you","Hiii"],sweet:["Stop it 🙈","You are so cheesy. I love it.","Okay you have made my day"]}},pv=["Good morning 😊","Miss you","Canteen later?","You free tonight?","Thinking about you ❤️","Did you eat?"],as=1200,Xc=["Jake","Priya","Kofi"],mv=["Who took my oat milk. I am not joking.","Bins go out tonight. Not me doing it again","SU tonight? 👀","Fire alarm test at 9 apparently 😭","Someone left pasta in the sink for 3 days","Flat 4B are so loud rn","Pres at ours Friday?","Anyone got a charger","The washing machine ate my sock","Who is cooking tonight, I will pay in vibes"],gv=["Have you eaten today? Not just meal deals.","Call me when you are free. Your dad says hi.","Make sure you go to your lectures o!","Don't spend all the loan on trainers.","Proud of you. Study hard. ❤️"],Is={hi:["All good! You?","Tired lol. Library later?","Living the dream 😅","Just woke up 💀","Good! SU later?"],notes:["Sending them now 📎","Got you, check your email","Here you go, owe me a meal deal"],notesNo:["Haha I barely went myself","Ask me when we're closer 😂"],money:["Sent 👍 pay me back yeah","Go on then. £10 sent."],moneyNo:["Bro I am broke too 😭","Not this week sorry"]},vv=["Library at 2am hits different 📚","SU was mad last night 🔥","First seminar survived ✅","Meal deal ranking thread 👇","Who is selling DEGESH Red Drop?? need it","Rent day. Pray for me 🙏","Gym arc starts today 💪","Flat 4B getting pranked again lol","Lost my student card again","Bus into town was packed 😭","Canteen jollof is actually good??","Five-a-side tonight, who is in","Deadline at 23:59 and I am on the intro 💀"],to={lecture:"Lecture grind 📚",library:"Library era 🤓",su:"SU nights 🍻",gym:"Gym arc 💪",degesh:"Fresh DEGESH fit 🔥",canteen:"Canteen jollof review: 10/10",sports:"Matchday ⚽",halls:"Home sweet halls 🏠",default:"Campus vibes ☀️"},Qo=["Tunde","Priya","Jake","Amara","Liam","Zainab","Chloe","Kofi","Sofia","Ryan","Aisha","Tom"],Yc=["Anyone got the notes from Monday?","SU tonight?","Meal deal is elite. No debate.","My loan's gone already...","Who clingfilmed Flat 4B? Legend.","Gym, then library. Maybe.","Why is the seminar at 9am. Why.","Rent day hurts.","Is that DEGESH? Hard.","Group chat is dead again.","Bakery's hiring, apparently.","I've not slept since Freshers'."],qc=["The bakery pays £50 a shift. Bit tiring though.","Miss a lecture and your Grades drop. Check the timetable.","Rent leaves every Monday. Keep some money back.","Security watching you? Lie low or sleep it off.","The gym's the cheapest way to de-stress.","Trainer flips pay well... unless they are fakes.","Running on empty? A meal deal sorts your Energy.","Businesses at the Hustle Hub pay you every morning.","The SU costs a bit, but that is where you build Rep.","Your own studio flat means proper sleep."],tu=["lecture","library","canteen","halls","su","degesh"],Li=[{id:"b-write",title:"Writing Essays That Get Firsts",module:"Academic Writing"},{id:"b-harvard",title:"Referencing Made Simple",module:"Academic Writing"},{id:"b-stats",title:"Statistics Without Tears",module:"Statistics"},{id:"b-data",title:"Numbers for Normal People",module:"Statistics"},{id:"b-team",title:"Surviving Group Projects",module:"Group Project Lab"},{id:"b-uni",title:"The Student Survival Guide",module:"Intro to Uni Life"}],Kc=7,Jr=3,jc=100,Jc={"Intro to Uni Life":[{slides:["Welcome to university! 🎓","Your timetable, coursework and exams live in the Uni app","Deadlines are 23:59. Not 00:01."],q:"When is coursework due?",a:["23:59 on the deadline day","Whenever you finish","After the exams"]},{slides:["Looking after yourself","Student Services help with stress, careers and money","Sleep is a study tool. Use it."],q:"Where do you go for money help?",a:["Student Services","The SU bar","Flat 4B"]}],"Academic Writing":[{slides:["Essay structure: intro, body, conclusion","Reference every source (Harvard style)","Plagiarism = 0%. Just don't."],q:"What happens if you plagiarise?",a:["You get 0%","Extra marks for research","Nothing"]},{slides:["Your thesis says what you are arguing","Each paragraph: point, evidence, explanation","Proofread it out loud"],q:"Each paragraph should have...",a:["A point, evidence and explanation","Three emojis","Only quotes"]}],"Group Project Lab":[{slides:["Split the work on day one","Agree deadlines in the group chat","Write down who does what"],q:"How do you stop one person doing everything?",a:["Split tasks and agree deadlines","Ghost the group chat","Do it all the night before"]}],Statistics:[{slides:["Mean: add them up, divide by how many","Median: the middle value","Mode: the most common value"],q:"What is the mean of 2, 4 and 6?",a:["4","6","12"]},{slides:["Correlation is not causation","Ice cream sales and sunburn both go up in summer","The sun causes both"],q:"Does ice cream cause sunburn?",a:["No, summer causes both","Yes, obviously","Only on Fridays"]}],Seminar:[{slides:["Seminars are discussions, not lectures","Do the reading first","Say one thing. It counts."],q:"How do you do well in a seminar?",a:["Do the reading and speak up","Stay silent","Leave early"]}]},zs=[{id:"bike",name:"Second-hand bike",price:12e3,speed:1.6,needRep:0,blurb:"60% faster round campus."},{id:"scooter",name:"E-scooter",price:35e3,speed:2.1,needRep:15,blurb:"Twice as fast. Very main character."}],kn=(s,t,e=10)=>new Ml(s,t,5,e),Ft={pelvis:kn(.15,.16,12),abdomen:kn(.155,.12,14),chest:kn(.185,.13,14),neck:new xe(.055,.062,.14,12),skull:new Ge(.128,22,16),jaw:new Ge(.1,18,12),eyeWhite:new Ge(.024,12,8),iris:new Ge(.014,10,6),brow:new Vt(.052,.012,.014),nose:new sa(.02,.055,8),mouth:new Vt(.048,.011,.012),ear:new Ge(.03,10,8),thigh:kn(.083,.3),shin:kn(.066,.32),upperArm:kn(.052,.2),forearm:kn(.045,.19),hand:kn(.04,.05,8),shoe:new Vt(.12,.085,.27),sole:new Vt(.125,.03,.28),stripe:new Vt(.018,.34,.03),armStripe:new Vt(.014,.2,.02),logo:new Vt(.07,.07,.015),zip:new Vt(.012,.3,.012),hood:new Ge(.17,14,10),pocket:new Vt(.2,.09,.03),string:new xe(.006,.006,.12,5),sleeveCuff:kn(.058,.05),hairCap:new Ge(.142,22,14,0,Math.PI*2,0,Math.PI*.56),hairBack:new xe(.135,.15,.3,18,1,!0,Math.PI*.25,Math.PI*1.5),afro:new Ge(.2,18,14),bun:new Ge(.065,12,10),braid:new xe(.018,.014,.32,6),capCrown:new Ge(.15,18,10,0,Math.PI*2,0,Math.PI*.5),capBrim:new Vt(.2,.018,.14),shadow:new ia(.38,20),knee:new Ge(.072,12,10),elbowJ:new Ge(.05,10,8)},_v=new rn({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}),eo=new Map;function Ce(s,t="cloth"){const e=t+s;if(!eo.has(e)){const n={color:s,roughness:t==="skin"?.55:t==="shiny"?.35:t==="flat"?1:.85,metalness:0,emissive:s,emissiveIntensity:t==="skin"?.18:.08};eo.set(e,t==="flat"?new rn({color:s}):new iv(n))}return eo.get(e)}const Zc=(s,t)=>{const e=new Bt(s);return e.multiplyScalar(t),"#"+e.getHexString()};function yv(s){const t=new nn,e=Ce("#1d2026"),n=Ce(s==="bike"?"#c8102e":"#2747ff","shiny"),i=Ce("#9aa0a6","shiny"),r=(a,o,c,l,h,u)=>{const d=new wt(a,o);return d.position.set(c,l,h),u&&d.rotation.set(...u),d.castShadow=!0,t.add(d),d};if(s==="bike"){const a=new wl(.3,.035,8,24);r(a,e,0,.33,.5,[0,Math.PI/2,0]),r(a,e,0,.33,-.5,[0,Math.PI/2,0]);const o=(c,l,h,u,d)=>r(new xe(.025,.025,c,8),n,l,h,u,[d,0,0]);o(.75,0,.6,0,Math.PI/2-.25),o(.55,0,.5,-.25,-.7),o(.5,0,.55,.35,.35),r(new Vt(.14,.05,.24),e,0,.92,-.18),r(new xe(.018,.018,.5,8),i,0,1,.42,[0,0,Math.PI/2])}else{r(new Vt(.18,.05,.75),e,0,.11,0);const a=new xe(.09,.09,.05,16);r(a,e,0,.09,.38,[0,0,Math.PI/2]),r(a,e,0,.09,-.38,[0,0,Math.PI/2]),r(new xe(.025,.025,1,8),n,0,.6,.38,[-.12,0,0]),r(new xe(.02,.02,.45,8),i,0,1.08,.44,[0,0,Math.PI/2])}return t}function oa(s){const t=new nn,e=new nn;t.add(e);const n={top:[],sleeve:[],skin:[],pants:[],shoe:[],sole:[],piping:[],hair:[],brow:[],cap:[],lips:[]},i=(I,V,O,K,z,st,tt={})=>{const it=new wt(I,Ce("#888888"));return it.position.set(K,z,st),tt.s&&it.scale.set(...tt.s),tt.r&&it.rotation.set(...tt.r),it.castShadow=tt.shadow!==!1,O.add(it),V&&n[V].push(it),it},r=(I,V,O,K)=>{const z=new nn;return z.position.set(V,O,K),I.add(z),z},a=r(e,0,.95,0);i(Ft.pelvis,"pants",a,0,0,0,{r:[0,0,Math.PI/2],s:[1,1.05,.82]});const o=I=>{const V=r(a,I*.095,-.02,0);i(Ft.thigh,"pants",V,0,-.21,0);const O=r(V,0,-.43,0);i(Ft.knee,"pants",O,0,0,0),i(Ft.shin,"pants",O,0,-.2,0,{s:[1.08,1,1.08]});const K=r(O,0,-.43,.04);return i(Ft.shoe,"shoe",K,0,.04,0),i(Ft.sole,"sole",K,0,-.005,0,{shadow:!1}),{thigh:V,knee:O,foot:K}},c=o(-1),l=o(1),h=r(a,0,.05,0);i(Ft.abdomen,"top",h,0,.15,0,{s:[1.1,1.25,.74]});const u=r(h,0,.36,0);i(Ft.chest,"top",u,0,0,0,{s:[1.18,1,.72]});const d=[i(Ft.stripe,"piping",u,-.215,-.05,0,{shadow:!1}),i(Ft.stripe,"piping",u,.215,-.05,0,{shadow:!1})],f=i(Ft.zip,"piping",u,0,-.06,.135,{shadow:!1}),v=i(Ft.logo,"piping",u,.085,.07,.132,{shadow:!1}),_=i(Ft.hood,"top",u,0,.16,-.12,{s:[1.15,.6,.75]}),m=i(Ft.pocket,"top",h,0,.08,.118,{shadow:!1}),p=[i(Ft.string,"piping",u,-.04,.05,.137,{shadow:!1}),i(Ft.string,"piping",u,.04,.05,.137,{shadow:!1})];i(Ft.neck,"skin",u,0,.21,0);const M=r(u,0,.37,.005);i(Ft.skull,"skin",M,0,.02,0,{s:[1,1.1,1.06]}),i(Ft.jaw,"skin",M,0,-.045,.02,{s:[.95,.85,.95]});const S=[];for(const I of[-1,1]){const V=r(M,I*.045,.02,.112),O=new wt(Ft.eyeWhite,Ce("#f7f3ee","shiny"));O.scale.set(1,.85,.55),V.add(O);const K=new wt(Ft.iris,Ce("#2a1a10","shiny"));K.position.z=.01,V.add(K),S.push(V),i(Ft.brow,"brow",M,I*.046,.058,.118,{r:[0,0,I*-.12],shadow:!1}),i(Ft.ear,"skin",M,I*.128,0,-.005,{s:[.45,1,.75],shadow:!1})}i(Ft.nose,"skin",M,0,-.012,.135,{r:[Math.PI/2-.25,0,0],shadow:!1}),i(Ft.mouth,"lips",M,0,-.062,.118,{shadow:!1});const w=r(M,0,0,0),L=r(M,0,0,0);i(Ft.capCrown,"cap",L,0,.045,-.005,{s:[1,1,1.05]}),i(Ft.capBrim,"cap",L,0,.05,.14,{r:[.12,0,0]});const A=I=>{const V=r(u,I*.235,.1,0);i(Ft.upperArm,"sleeve",V,0,-.13,0);const O=i(Ft.armStripe,"piping",V,I*.05,-.14,0,{shadow:!1}),K=r(V,0,-.27,0),z=i(Ft.elbowJ,"sleeve",K,0,0,0,{shadow:!1}),st=i(Ft.forearm,"sleeve",K,0,-.12,0),tt=i(Ft.hand,"skin",K,0,-.27,.01,{s:[.9,1,.7]});return{shoulder:V,elbow:K,fore:st,armStripe:O,hand:tt,elbowJ:z}},T=A(-1),R=A(1),$=new wt(Ft.shadow,_v);$.rotation.x=-Math.PI/2,$.position.y=.03,t.add($),t.setLook=I=>{const V=I.top||"track",O=I.skin||"#946645",K=I.trousers||(V==="track"?I.suit:"#2a3348"),z=(At,Yt)=>n[At].forEach(X=>{X.material=Yt});z("top",Ce(I.suit)),z("skin",Ce(O,"skin")),z("pants",Ce(K)),z("shoe",Ce(I.shoes||"#e6e6e6")),z("sole",Ce(I.shoes&&I.shoes!=="#fafafa"&&I.shoes!=="#e6e6e6"?"#f2f2f2":"#cfcfcf")),z("piping",Ce(I.piping||"#ffffff")),z("brow",Ce(Zc(I.hair||"#141010",.8))),z("lips",Ce(Zc(O,.62),"skin")),z("cap",Ce(I.cap||"#111111")),T.shoulder.children[0].material=R.shoulder.children[0].material=Ce(I.suit);for(const At of[T,R])At.fore.material=At.elbowJ.material=V==="tee"?Ce(O,"skin"):Ce(I.suit),At.armStripe.visible=V==="track";d.forEach(At=>{At.visible=V==="track"}),f.visible=V==="track",v.visible=V!=="hoodie",_.visible=m.visible=V==="hoodie",p.forEach(At=>{At.visible=V==="hoodie"}),L.visible=!!I.cap,w.clear(),n.hair=[];const st=Ce(I.hair||"#141010"),tt=(At,Yt,X,Z,_t)=>{const ut=i(At,null,w,Yt,X,Z,_t);return ut.material=st,ut},it=I.hairStyle||0;if(it===0&&tt(Ft.hairCap,0,.03,-.018,{s:[1,1.08,1.08],r:[-.42,0,0]}),it===1&&tt(Ft.afro,0,.1,-.065,{s:[.95,.88,.95]}),it===2&&(tt(Ft.hairCap,0,.03,-.018,{s:[1.02,1.1,1.1],r:[-.42,0,0]}),tt(Ft.hairBack,0,-.12,-.01,{s:[1,1,.92]})),it===3&&tt(Ft.hairCap,0,.02,-.014,{s:[.98,.9,1.03],r:[-.42,0,0]}),it===4){tt(Ft.hairCap,0,.03,-.018,{s:[1,1.08,1.08],r:[-.42,0,0]});for(let At=-2;At<=2;At++)tt(Ft.braid,At*.045,-.13,-.11+Math.abs(At)*.012,{r:[.12,0,0]})}it===5&&(tt(Ft.hairCap,0,.03,-.018,{s:[1,1.08,1.08],r:[-.42,0,0]}),tt(Ft.bun,0,.15,-.07)),w.scale.setScalar(I.cap&&it===1?.8:1),I.cap&&it===1?w.position.y=-.02:w.position.y=0},t.setLook(s);let g=Math.random()*6,y=0,N=Math.random()*10,F=2+Math.random()*4;return t.sitting=!1,t.animate=(I,V)=>{N+=I,F-=I;const O=F<0?.1:1;if(F<-.12&&(F=2+Math.random()*4),S.forEach(it=>{it.scale.y=O}),t.riding==="bike"){g+=I*(2+V*1.2);const it=Math.sin(g)*Math.min(1,V/2);c.thigh.rotation.x=-1+it*.45,l.thigh.rotation.x=-1-it*.45,c.knee.rotation.x=1.1-it*.4,l.knee.rotation.x=1.1+it*.4,T.shoulder.rotation.set(-1,0,.1),R.shoulder.rotation.set(-1,0,-.1),T.elbow.rotation.x=R.elbow.rotation.x=-.3,e.position.y=.12,h.rotation.set(.28,0,0),M.rotation.set(-.2,0,0);return}if(t.riding==="scooter"){c.thigh.rotation.x=-.15,l.thigh.rotation.x=.2,c.knee.rotation.x=.15,l.knee.rotation.x=.1,T.shoulder.rotation.set(-.9,0,.1),R.shoulder.rotation.set(-.9,0,-.1),T.elbow.rotation.x=R.elbow.rotation.x=-.35,e.position.y=.13,h.rotation.set(.08,0,0),M.rotation.set(0,0,0);return}if(t.sitting){c.thigh.rotation.x=l.thigh.rotation.x=-1.5,c.knee.rotation.x=l.knee.rotation.x=1.5,c.foot.rotation.x=l.foot.rotation.x=0,T.shoulder.rotation.set(-.45,0,.05),R.shoulder.rotation.set(-.45,0,-.05),T.elbow.rotation.x=R.elbow.rotation.x=-1,e.position.y=-.46,h.rotation.set(.05,0,0),M.rotation.y=Math.sin(N*.4)*.15,u.scale.y=1+Math.sin(N*2)*.01;return}const K=Math.min(1,V/3);y+=(K-y)*Math.min(1,I*10);const z=Math.min(1,Math.max(0,(V-5)/3));g+=I*(4.2+V*1.35)*(y>.02?1:0);const st=Math.sin(g)*y,tt=.55+z*.35;c.thigh.rotation.x=st*tt,l.thigh.rotation.x=-st*tt,c.knee.rotation.x=Math.max(0,Math.sin(g-1.2))*(.75+z*.25)*y+.04,l.knee.rotation.x=Math.max(0,Math.sin(g+Math.PI-1.2))*(.75+z*.25)*y+.04,c.foot.rotation.x=-c.knee.rotation.x*.3,l.foot.rotation.x=-l.knee.rotation.x*.3,T.shoulder.rotation.set(-st*tt*.85,0,.07*(1-y)+.03),R.shoulder.rotation.set(st*tt*.85,0,-.07*(1-y)-.03),T.elbow.rotation.x=-.18-(.35+z*.9)*y*(.6+.4*Math.max(0,-Math.sin(g))),R.elbow.rotation.x=-.18-(.35+z*.9)*y*(.6+.4*Math.max(0,Math.sin(g))),h.rotation.set(.04+z*.18*y,st*.1,0),a.rotation.y=-st*.08,e.position.y=Math.abs(Math.cos(g))*.045*y-.015*y,u.scale.y=1+Math.sin(N*2.1)*.012*(1-y),M.rotation.y=Math.sin(N*.35)*.35*(1-y),M.rotation.x=Math.sin(N*.23)*.05*(1-y),e.rotation.z=Math.sin(N*.8)*.012*(1-y)},t.animate(0,0),t}function Ks(s,t={}){const{bg:e="rgba(10,14,30,0.75)",fg:n="#ffffff",size:i=34,maxWidth:r=520}=t,a=document.createElement("canvas"),o=a.getContext("2d");o.font=`bold ${i}px Arial, sans-serif`;const c=xv(o,s,r),l=Math.min(r,Math.max(...c.map(v=>o.measureText(v).width)))+36,h=c.length*(i+8)+22;a.width=Math.ceil(l),a.height=Math.ceil(h),o.font=`bold ${i}px Arial, sans-serif`,o.fillStyle=e,Mv(o,0,0,a.width,a.height,18),o.fill(),o.fillStyle=n,o.textAlign="center",o.textBaseline="top",c.forEach((v,_)=>o.fillText(v,a.width/2,12+_*(i+8)));const u=new Vs(a);u.colorSpace=Ve;const d=new Gg(new $h({map:u,depthTest:!1,transparent:!0})),f=.0085;return d.scale.set(a.width*f,a.height*f,1),d.renderOrder=10,d}function xv(s,t,e){const n=t.split(" "),i=[];let r="";for(const a of n){const o=r?r+" "+a:a;s.measureText(o).width>e&&r?(i.push(r),r=a):r=o}return r&&i.push(r),i}function Mv(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}const xi=60,Fn=1;class Sv{constructor(t){this.scene=t,this.placeMeshes=[],this.lamps=[],this.windowMats=[],this.zones=[{x:52,z:-11.6,w:10,d:3,solid:!0},{x:49,z:-48,w:18,d:13,solid:!1},{x:-1,z:-37,w:96,d:5,solid:!1}],this.buildLights(),this.buildGround(),this.buildPlaces(),this.buildProps(),this.buildGrid()}buildLights(){const t=this.scene;this.sky=new Bt("#9fd3ff"),t.background=this.sky.clone(),t.fog=new vl(this.sky.clone(),70,170),this.hemi=new sv("#dff1ff","#4c6b3c",.9),t.add(this.hemi),this.sun=new ov("#fff4e0",2.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const e=this.sun.shadow.camera;e.left=-45,e.right=45,e.top=45,e.bottom=-45,e.near=1,e.far=160,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,t.add(this.sun,this.sun.target)}setTime(t,e){const n=(t-6)/12*Math.PI,i=Math.sin(n),r=qs.clamp(i*1.6+.25,0,1),a=qs.clamp(1-Math.abs(i)*3,0,1)*(i>-.3?1:0),o=new Bt("#9fd3ff"),c=new Bt("#1b2a5c"),l=new Bt("#f29a6b"),h=c.clone().lerp(o,r).lerp(l,a*.45);this.scene.background.copy(h),this.scene.fog.color.copy(h),this.sun.intensity=.55+r*1.8,this.sun.color.set(r<.2?"#9fb4ff":a>.3?"#ffc48a":"#fff4e0"),this.hemi.intensity=.75+r*.35,this.hemi.color.set(r>.3?"#dff1ff":"#7f93c9");const u=t/24*Math.PI*2,d=e?e.x:0,f=e?e.z:0;this.sun.position.set(d+Math.cos(u)*40,25+Math.max(i,.15)*50,f+Math.sin(u)*30-20),this.sun.target.position.set(d,0,f);const v=1-r;for(const _ of this.lamps)_.material.emissiveIntensity=v>.4?1.6:0;for(const _ of this.windowMats)_.emissiveIntensity=v>.4?.9:.05}buildGround(){const t=new wt(new oi(260,260),new le({color:"#5f9b4c"}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,t.name="ground",this.scene.add(t),this.ground=t;const e=new le({color:"#c9c3b6"}),n=new le({color:"#8f8a80"}),i=(a,o,c,l)=>{const h=new wt(new Vt(c+.6,.06,l+.6),n);h.position.set(a,.02,o),h.receiveShadow=!0,this.scene.add(h);const u=new wt(new Vt(c,.08,l),e);u.position.set(a,.04,o),u.receiveShadow=!0,this.scene.add(u)};i(0,0,6,110),i(0,0,110,6),i(30,12,44,4),i(-1,-37,92,4);for(const a of ce){const[o,c]=a.door,l=a.pathZ!==void 0?a.pathZ:Math.sign(c)*2;Math.abs(c-l)>.5&&i(o,(c+l)/2,3,Math.abs(c-l))}const r=new wt(new xe(7,7,.1,32),new le({color:"#d8d0c0"}));r.position.set(0,.06,0),r.receiveShadow=!0,this.scene.add(r)}windowTexture(t,e,n){const i=document.createElement("canvas");i.width=256,i.height=256;const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.globalAlpha=.08,r.fillStyle="#000";for(let l=0;l<256;l+=16)r.fillRect(0,l,256,1);r.globalAlpha=1;const a=256/e,o=256/n;for(let l=0;l<e;l++)for(let h=0;h<n;h++)r.fillStyle="#23324a",r.fillRect(h*o+o*.22,l*a+a*.22,o*.56,a*.5),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(h*o+o*.22,l*a+a*.22,o*.56,a*.08);const c=new Vs(i);return c.colorSpace=Ve,c}emissiveWindows(t,e){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,256,256);const r=256/t,a=256/e;for(let o=0;o<t;o++)for(let c=0;c<e;c++)Math.random()<.55&&(i.fillStyle="#ffd98a",i.fillRect(c*a+a*.22,o*r+r*.22,a*.56,r*.5));return new Vs(n)}signTexture(t,e,n="#ffffff"){const i=document.createElement("canvas");i.width=512,i.height=96;const r=i.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.fillStyle=n,r.font="bold 54px Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(t.toUpperCase(),256,50,490);const a=new Vs(i);return a.colorSpace=Ve,a}buildPlaces(){for(const t of ce){const e=new nn;e.position.set(t.x,0,t.z);const n=Math.max(1,Math.round(t.h/3.2)),i=Math.max(2,Math.round(t.w/3)),r=this.windowTexture(t.colour,n,i),a=this.emissiveWindows(n,i),o=new le({map:r,emissive:"#ffd98a",emissiveMap:a,emissiveIntensity:.05});this.windowMats.push(o);const c=new le({color:t.colour}),l=new wt(new Vt(t.w,t.h,t.d),[o,o,c,c,o,o]);l.position.y=t.h/2,l.castShadow=l.receiveShadow=!0,l.userData.place=t,e.add(l),this.placeMeshes.push(l);const h=new le({color:t.roof});if(t.w<=12){const _=new wt(new xe(.01,t.w*.75,2.4,4,1),h);_.rotation.y=Math.PI/4,_.scale.set(1,1,t.d/t.w),_.position.y=t.h+1.2,_.castShadow=!0,_.userData.place=t,e.add(_),this.placeMeshes.push(_)}else{const _=new wt(new Vt(t.w+.4,.6,t.d+.4),h);_.position.y=t.h+.3,_.castShadow=!0,_.userData.place=t,e.add(_),this.placeMeshes.push(_);const m=new wt(new Vt(3,1.4,2.5),new le({color:"#9aa0a6"}));m.position.set(t.w*.25,t.h+1.1,0),m.castShadow=!0,e.add(m)}const u=t.door[1]>t.z?1:-1,d=new wt(new Vt(2.2,2.8,.2),new le({color:"#3a2a20"}));d.position.set(t.door[0]-t.x,1.4,u*(t.d/2+.05)),e.add(d);const f=new wt(new Vt(3.6,.2,1.4),new le({color:t.roof}));f.position.set(t.door[0]-t.x,3.1,u*(t.d/2+.7)),f.castShadow=!0,e.add(f);const v=new wt(new oi(Math.min(t.w-1,8),1.5),new rn({map:this.signTexture(t.name,t.roof),side:Tn}));v.position.set(t.door[0]-t.x,Math.min(t.h-.9,4.4),u*(t.d/2+.06)),u<0&&(v.rotation.y=Math.PI),e.add(v),t.marker=new C(t.door[0],0,t.door[1]),this.scene.add(e)}}buildProps(){const t=El(7);this.treeSpots=[],this.foliage=[];const e=new le({color:"#6b4528"}),n=["#3f7d3a","#4f9444","#2f6b34","#5c9e3c"].map(g=>new le({color:g})),i=new xe(.22,.32,2.2,6),r=new Sl(1.6,0),a=new sa(1.6,3.6,7),o=(g,y)=>{if(this.blockedAt(g,y,2.5)||Math.abs(g)<5||Math.abs(y)<5||this.zones.some(K=>Math.abs(g-K.x)<K.w/2+1.5&&Math.abs(y-K.z)<K.d/2+1.5))return;const N=new nn,F=new wt(i,e);F.position.y=1.1,F.castShadow=!0,N.add(F);const I=t()<.35,V=new wt(I?a:r,n[Math.floor(t()*n.length)].clone());V.material.transparent=!0,this.foliage.push(V),V.position.y=I?3.6:3.1,V.castShadow=!0,V.rotation.y=t()*6;const O=.8+t()*.6;N.scale.setScalar(O),N.add(V),N.position.set(g,0,y),this.scene.add(N),this.treeSpots.push([g,y])};for(let g=-48;g<=48;g+=12)o(-6,g),o(6,g+6),o(g,-6),o(g+6,6);for(let g=0;g<70;g++)o((t()*2-1)*56,(t()*2-1)*56);const c=new le({color:"#2b2f36"}),l=new xe(.08,.1,4,6),h=new Ge(.3,8,6),u=(g,y)=>{const N=new wt(l,c);N.position.set(g,2,y),N.castShadow=!0,this.scene.add(N);const F=new le({color:"#fff3c4",emissive:"#ffd27a",emissiveIntensity:0}),I=new wt(h,F);I.position.set(g,4.1,y),this.scene.add(I),this.lamps.push(I)};for(let g=-45;g<=45;g+=15)u(3.6,g+3),u(g+3,-3.6);const d=new le({color:"#7a5233"});for(let g=0;g<4;g++){const y=g*Math.PI/2+Math.PI/4,N=new wt(new Vt(2.2,.5,.7),d);N.position.set(Math.cos(y)*5.5,.35,Math.sin(y)*5.5),N.rotation.y=-y+Math.PI/2,N.castShadow=!0,this.scene.add(N)}const f=new wt(new xe(2.4,2.6,.7,24),new le({color:"#b7b0a2"}));f.position.y=.4,f.castShadow=!0,this.scene.add(f);const v=new wt(new xe(2.1,2.1,.1,24),new le({color:"#4fa3d9",emissive:"#1d4f73",emissiveIntensity:.3}));v.position.y=.72,this.scene.add(v),this.fountain={x:0,z:0,r:2.8};const _=new nn,m=new le({color:"#c8102e"}),p=new le({color:"#1b2433",emissive:"#ffd98a",emissiveIntensity:.05});this.windowMats.push(p);const M=new wt(new Vt(9.5,4,2.6),m);M.position.y=2.3,M.castShadow=!0,_.add(M);for(const g of[1.9,3.5]){const y=new wt(new Vt(9.6,.8,2.65),p);y.position.y=g,_.add(y)}const S=new xe(.5,.5,2.7,12),w=new le({color:"#111"});for(const g of[-3.2,3.2]){const y=new wt(S,w);y.rotation.x=Math.PI/2,y.position.set(g,.5,0),_.add(y)}const L=new wt(new oi(2.4,.5),new rn({map:this.signTexture("Town centre","#111","#ffb000")}));L.position.set(0,4.1,1.31),_.add(L),_.position.set(52,0,-11.6),this.scene.add(_);const A=new wt(new Vt(16,.06,11),new le({color:"#3f9a4a"}));A.position.set(49,.03,-48),A.receiveShadow=!0,this.scene.add(A);const T=new rn({color:"#f4f4f4"}),R=(g,y,N,F)=>{const I=new wt(new Vt(N,.07,F),T);I.position.set(g,.05,y),this.scene.add(I)};R(49,-53.4,15.4,.12),R(49,-42.6,15.4,.12),R(41.3,-48,.12,10.9),R(56.7,-48,.12,10.9),R(49,-48,.12,10.9);const $=new le({color:"#ffffff"});for(const g of[41.3,56.7]){for(const N of[-49.3,-46.7]){const F=new wt(new xe(.08,.08,1.6),$);F.position.set(g,.8,N),this.scene.add(F)}const y=new wt(new Vt(.16,.16,2.8),$);y.position.set(g,1.6,-48),this.scene.add(y)}}buildGrid(){const t=Math.round(xi*2/Fn);this.n=t,this.blocked=new Uint8Array(t*t);const e=(i,r,a,o)=>{for(let c=r;c<=o;c+=Fn*.5)for(let l=i;l<=a;l+=Fn*.5){const[h,u]=this.cell(l,c);h>=0&&u>=0&&h<t&&u<t&&(this.blocked[u*t+h]=1)}},n=.7;for(const i of ce)e(i.x-i.w/2-n,i.z-i.d/2-n,i.x+i.w/2+n,i.z+i.d/2+n);for(const[i,r]of this.treeSpots)e(i-.6,r-.6,i+.6,r+.6);e(-this.fountain.r,-this.fountain.r,this.fountain.r,this.fountain.r);for(const i of this.zones)i.solid&&e(i.x-i.w/2-n,i.z-i.d/2-n,i.x+i.w/2+n,i.z+i.d/2+n);for(const i of ce){const[r,a]=this.cell(i.door[0],i.door[1]);r>=0&&a>=0&&(this.blocked[a*t+r]=0)}}cell(t,e){return[Math.floor((t+xi)/Fn),Math.floor((e+xi)/Fn)]}cellCentre(t,e){return[t*Fn-xi+Fn/2,e*Fn-xi+Fn/2]}isBlocked(t,e){return t<0||e<0||t>=this.n||e>=this.n||this.blocked[e*this.n+t]===1}blockedAt(t,e,n){for(const i of ce)if(Math.abs(t-i.x)<i.w/2+n&&Math.abs(e-i.z)<i.d/2+n||Math.hypot(t-i.door[0],e-i.door[1])<4)return!0;return!1}collides(t,e,n=.45){for(const i of ce)if(Math.abs(t-i.x)<i.w/2+n&&Math.abs(e-i.z)<i.d/2+n)return!0;if(Math.hypot(t-this.fountain.x,e-this.fountain.z)<this.fountain.r+n)return!0;for(const i of this.zones)if(i.solid&&Math.abs(t-i.x)<i.w/2+n&&Math.abs(e-i.z)<i.d/2+n)return!0;return Math.abs(t)>xi-1||Math.abs(e)>xi-1}}function El(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Mi=.5,bv={lecture:1e3,library:1250,canteen:1500,halls:1750,su:2e3,degesh:2250},Qc=["#d93636","#262626","#34995a","#f2bf33","#8c59bf","#e6e6e6","#f2802a","#4cb3d9"],no={},io=(s,t={})=>{const e=s+JSON.stringify(t);return no[e]||(no[e]=new le({color:s,...t}))};class wv{constructor(t,e,n){this.id=e,this.place=n,this.ox=bv[e],this.group=new nn,this.group.position.set(this.ox,0,0),this.group.visible=!1,t.add(this.group),this.rects=[],this.gates=[],this.hotspots=[],this.placeMeshes=[],this.foliage=[],this.npcs=[],this.seats=[];const i=eu[e];this.W=i.W,this.D=i.D,this.floor(i.floor||"#cfc6b4"),i.make(this),this.hotspot({id:"exit",kind:"exit",x:0,z:this.D/2-1.2,label:"Exit",icon:"🚪"}),this.buildGrid()}floor(t){const e=new wt(new Vt(this.W,.1,this.D),io(t));e.position.y=-.05,e.receiveShadow=!0,this.group.add(e),this.ground=e;const n=4,i=.4,r=this.W,a=this.D;this.box(r+i*2,n,i,"#e9e4da",0,-a/2-i/2,{solid:!1}),this.box(i,n,a,"#e2ddd2",-r/2-i/2,0,{solid:!1}),this.box(i,n,a,"#e2ddd2",r/2+i/2,0,{solid:!1}),this.box(r/2-1.8,.6,i,"#d8d2c6",-r/4-.9,a/2+i/2,{solid:!1}),this.box(r/2-1.8,.6,i,"#d8d2c6",r/4+.9,a/2+i/2,{solid:!1}),this.box(3,.02,1.6,"#3a3f4a",0,a/2-.9,{solid:!1,y:.01})}box(t,e,n,i,r,a,o={}){const c=new wt(new Vt(t,e,n),o.material||io(i,o.emissive?{emissive:o.emissive,emissiveIntensity:o.ei??.6}:{}));return c.position.set(r,(o.y??0)+e/2,a),c.castShadow=o.shadow!==!1,c.receiveShadow=!0,o.rotY&&(c.rotation.y=o.rotY),this.group.add(c),o.solid!==!1&&this.rects.push({x0:r-t/2,x1:r+t/2,z0:a-n/2,z1:a+n/2}),c}cyl(t,e,n,i,r,a={}){const o=new wt(new xe(t,t,e,20),io(n));return o.position.set(i,(a.y??0)+e/2,r),o.castShadow=!0,o.receiveShadow=!0,this.group.add(o),a.solid!==!1&&this.rects.push({x0:i-t,x1:i+t,z0:r-t,z1:r+t}),o}glassWall(t,e,n){const i=n-e,r=(e+n)/2;this.box(i,.9,.25,"#9aa3ad",r,t);const a=new wt(new Vt(i,1.8,.08),new le({color:"#bfe3ff",transparent:!0,opacity:.25,depthWrite:!1}));a.position.set(r,1.8,t),this.group.add(a)}cardGate(t,e=-2.6,n=2.6){this.glassWall(t,-this.W/2,e),this.glassWall(t,n,this.W/2);const i=3,r=(n-e)/i,a=[];for(let o=0;o<=i;o++){const c=e+o*r;this.box(.3,1.05,1.2,"#5b6370",c,t,{solid:!1}),this.box(.18,.06,.3,"#111",c,t+.4,{y:1.06,solid:!1,emissive:"#2747ff",ei:1})}for(let o=0;o<i;o++){const c=new nn;c.position.set(e+o*r+.15,.85,t);const l=new wt(new Vt(r-.3,.12,.12),new le({color:"#e5484d",emissive:"#e5484d",emissiveIntensity:.3}));l.position.x=(r-.3)/2,c.add(l),this.group.add(c),a.push({pivot:c,bar:l})}this.gates.push({z:t,x0:e,x1:n,open:!1,bars:a,t:0}),this.rects.push({x0:-this.W/2,x1:e,z0:t-.3,z1:t+.3}),this.rects.push({x0:n,x1:this.W/2,z0:t-.3,z1:t+.3})}hotspot(t){this.hotspots.push(t);const e=new wt(new aa(.45,.7,28),new rn({color:t.kind==="exit"?"#ffffff":"#ffcf3d",transparent:!0,opacity:.85,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.set(t.x,.04,t.z),this.group.add(e);const n=Ks(`${t.icon||""} ${t.label}`.trim(),{size:26,bg:t.kind==="exit"?"rgba(10,14,30,0.8)":"rgba(255,207,61,0.92)",fg:t.kind==="exit"?"#fff":"#1a1300"});n.position.set(t.x,2.1,t.z),this.group.add(n);const i=new wt(new xe(.9,.9,2.2,10),new rn({visible:!1}));i.position.set(t.x,1.1,t.z),i.userData.hotspot=t,this.group.add(i),this.placeMeshes.push(i),t.ring=e,t.labelSprite=n}npc(t,e,n={}){const i=this.rng||(this.rng=El(this.ox)),r=n.look||{skin:Fi[Math.floor(i()*Fi.length)],hair:Pi[Math.floor(i()*4)],hairStyle:Math.floor(i()*4),suit:n.suit||Qc[Math.floor(i()*Qc.length)],piping:"#f0f0f0",trousers:["#26304a","#3b3b3b","#5a4a3a"][Math.floor(i()*3)]},a=oa(r);a.position.set(t,0,e),a.rotation.y=n.face??Math.PI,a.sitting=!!n.sit,this.group.add(a);const o={c:a,kind:n.kind||"idle",x:t,z:e,phase:i()*6,speed:0};return this.npcs.push(o),!n.sit&&!n.walk&&this.rects.push({x0:t-.35,x1:t+.35,z0:e-.35,z1:e+.35}),o}screen(t,e,n,i,r,a=0){const o=document.createElement("canvas");o.width=1024,o.height=Math.round(1024*e/t);const c=new Vs(o);c.colorSpace=Ve;const l=new wt(new oi(t,e),new rn({map:c}));return l.position.set(n,i,r),l.rotation.y=a,this.group.add(l),{mesh:l,draw:(u,d=[],f="#f5f7ff",v="#14183a")=>{const _=o.getContext("2d");_.fillStyle=f,_.fillRect(0,0,o.width,o.height),_.fillStyle="#2747ff",_.fillRect(0,0,o.width,18),_.fillStyle=v,_.textAlign="center",_.font="bold 64px Arial",_.fillText(u,o.width/2,120,o.width-60),_.font="42px Arial",d.forEach((m,p)=>_.fillText(m,o.width/2,210+p*64,o.width-80)),c.needsUpdate=!0}}}buildGrid(){this.n=Math.ceil(Math.max(this.W,this.D)/Mi)+2,this.blocked=new Uint8Array(this.n*this.n);const t=.35;for(let e=0;e<this.n;e++)for(let n=0;n<this.n;n++){const[i,r]=this.cellCentre(n,e);this.collides(i,r,t)&&(this.blocked[e*this.n+n]=1)}}cell(t,e){return[Math.floor((t-this.ox+this.W/2)/Mi),Math.floor((e+this.D/2)/Mi)]}cellCentre(t,e){return[t*Mi-this.W/2+Mi/2+this.ox,e*Mi-this.D/2+Mi/2]}isBlocked(t,e){return t<0||e<0||t>=this.n||e>=this.n||this.blocked[e*this.n+t]===1}collides(t,e,n=.45){const i=t-this.ox;if(Math.abs(i)>this.W/2-n||e<-this.D/2+n||e>this.D/2-n)return!0;for(const r of this.rects)if(i>r.x0-n&&i<r.x1+n&&e>r.z0-n&&e<r.z1+n)return!0;for(const r of this.gates)if(!r.open&&i>r.x0-n&&i<r.x1+n&&Math.abs(e-r.z)<.3+n)return!0;return!1}get gate(){return this.gates[0]||null}behindGate(t){const e=this.gate;return!!e&&!e.open&&t<e.z}openGates(t=!0,e=null){for(const n of this.gates)n.open=t,n.from=e===null?null:e>n.z?"out":"in",n.openedAt=performance.now();this.buildGrid()}sideOf(t){const e=this.gate;return e?t>e.z?"out":"in":"out"}toWorld(t){return[t.x+this.ox,t.z]}get entrance(){return[this.ox,this.D/2-3.4]}show(t){this.group.visible=t,t||this.openGates(!1)}update(t,e,n){const i=this.gate;if(i&&i.open&&n){const r=this.sideOf(n.z),a=Math.abs(n.z-i.z);(i.from&&r!==i.from&&a>1.1||e-i.openedAt>25e3)&&this.openGates(!1)}for(const r of this.gates){r.t+=((r.open?1:0)-r.t)*Math.min(1,t*8);for(const a of r.bars)a.pivot.rotation.z=r.t*1.45,a.bar.material.color.set(r.open?"#39d98a":"#e5484d"),a.bar.material.emissive.set(r.open?"#39d98a":"#e5484d")}for(const r of this.npcs)if(r.kind==="lecturer"){r.phase+=t*.5;const a=r.x+Math.sin(r.phase)*3.5,o=a-r.c.position.x;r.c.position.x=a,r.c.rotation.y=Math.abs(o)>.002?(o>0?Math.PI/2:-Math.PI/2)*.6:0,r.c.animate(t,Math.abs(o)/Math.max(t,.016))}else r.kind==="dance"?(r.phase+=t*6,r.c.animate(t,3),r.c.position.y=Math.abs(Math.sin(r.phase))*.25,r.c.rotation.y+=t*.8):r.c.animate(t,0);for(const r of this.hotspots){const a=n?Math.hypot(n.x-(r.x+this.ox),n.z-r.z):99;r.labelSprite.position.y=2.1+Math.sin(e/400+r.x)*.08,r.labelSprite.material.opacity=a<14?1:.55,r.ring.material.opacity=.55+Math.sin(e/300)*.3}this.lights&&this.lights(t,e)}}const eu={lecture:{W:28,D:30,floor:"#b9b2a4",make(s){var e;s.box(5,1.1,1.4,"#7a5233",-9,9.5),s.npc(-9,8.3,{face:0,suit:"#1f2a44"}),s.hotspot({id:"tutor",x:-9,z:11.4,label:"Personal tutor",icon:"🧑‍🏫",actions:["Tutor"],blurb:"Office hours Tuesday and Thursday, 13:00-16:00. Once a week."}),s.box(1.3,2.2,1,"#c8102e",11.6,10,{}),s.box(.08,1.4,2.6,"#f4efe2",-13.9,10,{y:.9,solid:!1}),s.hotspot({id:"vending",x:11.6,z:11.6,label:"Vending machine",icon:"🥤",actions:["Vending"]}),s.hotspot({id:"board",kind:"board",x:-12.4,z:11.8,label:"Timetable",icon:"📋"}),s.cardGate(6),s.hotspot({id:"card",kind:"card",x:0,z:7.6,label:"Tap in",icon:"💳"}),s.hotspot({id:"cardout",kind:"cardout",x:0,z:4.5,label:"Tap out",icon:"💳"}),s.box(.35,1.2,.35,"#2b2f36",3.6,4.6),s.box(.3,.05,.25,"#111",3.6,4.6,{y:1.2,solid:!1,emissive:"#39d98a",ei:1}),s.hotspot({id:"register",kind:"register",x:3.6,z:3.75,label:"Register attendance",icon:"✅"}),s.box(20,.25,4,"#6b5440",0,-12.6,{solid:!1,shadow:!1}),s.box(1.2,1.2,.8,"#4a3624",6,-11.2),s.slides=s.screen(12,5.2,0,2.9,-14.75),s.slides.draw("Lecture Theatre 1",["Next lecture: check the Uni app","Please take a seat"],"#f5f7ff"),s.lecturer=s.npc(-1,-11.6,{face:0,kind:"lecturer",suit:"#3b3b3b",walk:!0});const t=[-7,-4,-1,2];for(const n of t)for(const i of[-1,1]){const r=i*6.2;s.box(10,.78,.5,"#8a6a4a",r,n),s.box(10,.45,.45,"#5c4430",r,n+.8);for(let a=0;a<8;a++){const o=r-4.4+a*1.25;if(n===-1&&i===-1&&a===7){s.seats.push([o,n+.8]);continue}(((e=s.rng)==null?void 0:e.call(s))<.45||!s.rng&&a%2)&&s.npc(o,n+.85,{sit:!0,face:Math.PI})}}s.hotspot({id:"seat",kind:"seat",x:0,z:-.2,label:"Take a seat",icon:"🪑",actions:["Lecture"]})}},library:{W:26,D:24,floor:"#8f7b63",make(s){s.cardGate(5),s.hotspot({id:"card",kind:"card",x:0,z:6.6,label:"Tap in",icon:"💳"}),s.hotspot({id:"cardout",kind:"cardout",x:0,z:3.4,label:"Tap out",icon:"💳"}),s.box(.7,1.4,.5,"#2747ff",-3.4,2.4),s.box(.5,.35,.05,"#111",-3.4,2.67,{y:1,solid:!1,emissive:"#5b8cff",ei:1}),s.hotspot({id:"kiosk",kind:"kiosk",x:-3.4,z:3.5,label:"Borrow / return books",icon:"📖"});const t=["#c8102e","#2747ff","#1f9d63","#f2b630","#8c59bf","#e6e6e6"];for(const e of[-10.4,-7.6])for(const n of[-7.5,7.5]){s.box(9,2.6,.8,"#5a3d27",n,e);for(let i=0;i<18;i++)s.box(.35,.5+i%3*.08,.6,t[i%t.length],n-4.2+i*.5,e+.12,{y:1.9,solid:!1,shadow:!1})}for(const[e,n]of[[-8,-2.5],[-8,1.2],[8,-2.5]])s.box(4.4,.8,1.4,"#a07850",e,n),s.box(.15,.6,.15,"#222",e-1.6,n,{y:.8,solid:!1}),s.box(.5,.12,.3,"#ffe6a3",e-1.6,n,{y:1.4,solid:!1,emissive:"#ffd27a",ei:1}),s.npc(e+.8,n-1.1,{sit:!0,face:0});s.hotspot({id:"desk",x:-4.5,z:-.6,label:"Find a desk",icon:"📚",actions:["LibraryStudy","Coursework","Revise"],blurb:"Quiet zone. Study, coursework and revision."}),s.box(4,1.1,1.2,"#2b2f36",8,1.6),s.npc(8,.6,{face:0,suit:"#3d7bd9"}),s.hotspot({id:"help",x:8,z:3.1,label:"Help desk",icon:"🙋",actions:["LibraryJob"],blurb:"The library always needs an extra pair of hands."})}},canteen:{W:26,D:20,floor:"#d7d0c0",make(s){s.box(14,1,1.4,"#9aa0a6",-3,-7.6);const t=["#e0a030","#c8102e","#f2d966","#4f9444","#a0522d","#f5f5f5"];for(let n=0;n<10;n++)s.box(1,.12,.8,t[n%t.length],-9.2+n*1.3,-7.6,{y:1,solid:!1,shadow:!1});for(const n of[-8,-3,2])s.npc(n,-8.8,{face:0,suit:"#f4f4f4"});s.screen(7,2.2,-3,3.1,-9.75).draw("TODAY'S MENU",["Breakfast 7-11 · Full English £3.50","Lunch 11-15 · Jollof & chicken £4.50","Dinner 17-21 · Pasta bake £4.00"],"#14183a","#ffcf3d"),s.hotspot({id:"counter",x:-3,z:-5.8,label:"Food counter",icon:"🍛",actions:["CanteenBreakfast","CanteenLunch","CanteenDinner"],blurb:"Hot food three times a day."}),s.box(1.8,2.6,.2,"#6b5440",9.5,-9.8,{solid:!1}),s.hotspot({id:"kitchen",x:9.5,z:-8.2,label:"Kitchen (shifts)",icon:"👨‍🍳",actions:["CanteenShift"],blurb:"Staff only. Shifts pay £45."});for(const n of[-8,-3,2,7])for(const i of[-1.5,3.5])s.cyl(.95,.75,"#efe8d8",n,i),(n+i)%2&&(s.npc(n,i-1.3,{sit:!0,face:0}),s.npc(n,i+1.3,{sit:!0,face:Math.PI}))}},halls:{W:20,D:16,floor:"#b48a62",make(s){s.box(6.5,.02,5,"#2747ff",-5.5,-4,{solid:!1,y:.01}),s.box(2.2,.6,3.8,"#f4f4f4",-7.6,-5),s.box(2.2,.25,.8,"#ffffff",-7.6,-6.5,{y:.6,solid:!1}),s.box(2.2,.15,2.6,"#1a38d9",-7.6,-4.4,{y:.6,solid:!1}),s.box(2.6,.8,1.1,"#8a6a4a",-3.4,-7.2),s.box(.9,.5,.1,"#111",-3.4,-7.4,{y:.8,solid:!1,emissive:"#5b8cff",ei:.8}),s.box(1.8,2.4,1,"#6b4528",-9,.2),s.hotspot({id:"bed",x:-5.4,z:-4.6,label:"Bed",icon:"🛏️",actions:["Sleep"],blurb:"Your bed. Sleep after 20:00 (or when exhausted)."}),s.hotspot({id:"wardrobe",kind:"wardrobe",x:-7.4,z:.6,label:"Wardrobe",icon:"👕"}),s.box(6,1,1.2,"#d9d2bf",6,-7.2),s.box(.9,1.9,1,"#e8e8e8",9.2,-7.2),s.box(3,.8,1.6,"#a07850",5,-2.2),s.npc(3,-2.2,{face:Math.PI/2}),s.npc(7,-2.2,{face:-Math.PI/2}),s.hotspot({id:"kitchen",x:5,z:.2,label:"Flat kitchen",icon:"🍳",actions:["Cook","HostParty"],blurb:"Cook your groceries, or throw a party after 20:00."}),s.box(.8,.9,.7,"#3a3f4a",4.2,-7.2,{y:1,solid:!1}),s.box(2.2,.1,2,"#dfe7ee",.6,-6.8,{solid:!1});const t=new wt(new Vt(2.2,2.2,.06),new le({color:"#bfe3ff",transparent:!0,opacity:.35,depthWrite:!1}));t.position.set(.6,1.1,-5.8),s.group.add(t),s.box(.1,.1,.4,"#c0c0c0",.6,-7.6,{y:2,solid:!1}),s.rects.push({x0:-.5,x1:1.7,z0:-7.9,z1:-5.8}),s.hotspot({id:"shower",x:.6,z:-4.9,label:"Bathroom",icon:"🚿",actions:["Shower"],blurb:"Keep your Hygiene up. Low hygiene halves your Rep gains."});for(const e of[-6.6,-5.4])s.box(1,1,.9,"#f2f2f2",e,5.9),s.cyl(.3,.02,"#2b2f36",e,5.43,{y:.55,solid:!1});s.hotspot({id:"laundry",x:-6,z:4.4,label:"Laundry",icon:"🧺",actions:["Laundry"],blurb:"Washing once a week keeps you fresh. £3 a load."}),s.box(.08,1.2,1.8,"#f4efe2",9.85,3.5,{y:1,solid:!1}),s.hotspot({id:"notices",x:8.6,z:3.5,label:"Notices",icon:"📌",actions:["Housing"],blurb:"Accommodation notices and the rent office number."})}},su:{W:24,D:20,floor:"#2c2140",make(s){s.box(11,1.15,1.3,"#4a2e1f",-5.5,-7.2),s.box(11,2.2,.4,"#2b1a12",-5.5,-9.6,{solid:!1});for(let n=0;n<12;n++)s.box(.2,.5,.2,["#39d98a","#ffcf3d","#ff5d6c"][n%3],-10.5+n*.9,-9.4,{y:1.3,solid:!1,emissive:"#ffffff",ei:.2,shadow:!1});s.npc(-6,-8.4,{face:0,suit:"#121214"}),s.hotspot({id:"bar",x:-5.5,z:-5.4,label:"SU bar",icon:"🍻",actions:["SUHangout"],blurb:"Drinks, music and your whole year group."});const t=[];for(let n=0;n<5;n++)for(let i=0;i<4;i++){const r=new le({color:"#222",emissive:"#ff4f7b",emissiveIntensity:.4}),a=new wt(new Vt(1.5,.05,1.5),r);a.position.set(3.5+n*1.6,.03,-7+i*1.6),s.group.add(a),t.push(a)}for(const[n,i]of[[5,-6],[7.5,-4.5],[9,-6.5],[6,-3]])s.npc(n,i,{kind:"dance",walk:!0});const e=["#ff4f7b","#2747ff","#39d98a","#ffcf3d","#8a3dff"];s.lights=(n,i)=>t.forEach((r,a)=>r.material.emissive.set(e[(a+Math.floor(i/450))%e.length])),s.box(3.6,.9,1.2,"#2747ff",7,3.5),s.npc(7,2.3,{face:0,suit:"#ffcf3d"}),s.hotspot({id:"stall",x:7,z:5.2,label:"Societies stall",icon:"🎭",actions:["JoinSociety"],blurb:"Afrobeats Dance, Gaming, Debate, Football and 40 more."});for(const n of[-9,-5])s.box(2.6,.8,1.2,"#6a3fd1",n,2),s.npc(n,3.1,{sit:!0,face:Math.PI})}}};eu.degesh={W:22,D:16,floor:"#1c1c24",make(s){s.screen(8,1.6,0,3.2,-7.75).draw("DEGESH",["Muted Chaos · campus pop-up"],"#0b0b10","#ffcf3d"),Jo.forEach((n,i)=>{const r=-8.4+i*4.2,a=-4.6;s.box(.08,1.9,.08,"#888",r-1.4,a,{solid:!1}),s.box(.08,1.9,.08,"#888",r+1.4,a,{solid:!1}),s.box(2.9,.06,.06,"#aaa",r,a,{y:1.85,solid:!1});const o=gn.filter(h=>(h.cat||"track")===n.id);o.forEach((h,u)=>s.box(.42,n.id==="cap"||n.id==="shoes"?.3:.9,.5,h.suit,r-1.1+u*(2.2/Math.max(1,o.length-1)),a,{y:n.id==="cap"||n.id==="shoes"?1.3:.9,solid:!1})),s.rects.push({x0:r-1.5,x1:r+1.5,z0:a-.4,z1:a+.4});const c=o[1]||o[0],l={skin:"#e8e8e8",hair:"#e8e8e8",hairStyle:3,suit:"#3a3a44",piping:"#ffffff",top:"track",cap:null,shoes:null};n.id==="cap"?l.cap=c.suit:n.id==="shoes"?l.shoes=c.suit:(l.suit=c.suit,l.piping=c.piping||"#fff",l.top=n.id),s.npc(r,a+1,{look:l,face:0}),s.hotspot({id:"rack-"+n.id,kind:"shop",cat:n.id,x:r,z:a+2.4,label:n.name,icon:n.icon})}),s.box(4,1.1,1.2,"#ffcf3d",7,3.6),s.npc(7,2.6,{face:0,look:{skin:"#734a30",hair:"#141010",hairStyle:1,suit:"#121214",piping:"#ffcf3d",top:"hoodie",cap:"#1a38d9",shoes:"#fafafa"}}),s.hotspot({id:"staff",x:7,z:5.2,label:"Staff counter",icon:"💼",actions:["DegeshShift","TrainerFlip"],blurb:"Work a shift on the floor, or flip trainers on the resale table."}),s.box(.1,2.2,1.6,"#bfe3ff",-10.9,3,{solid:!1,emissive:"#9fd3ff",ei:.35}),s.hotspot({id:"mirror",kind:"wardrobe",x:-9.6,z:3,label:"Mirror (your wardrobe)",icon:"🪞"});const e=new rn({color:"#ffcf3d",transparent:!0,opacity:.12,depthWrite:!1});for(let n=0;n<5;n++){const i=new wt(new ia(1.6,24),e);i.rotation.x=-Math.PI/2,i.position.set(-8.4+n*4.2,.02,-2.6),s.group.add(i)}}};const Dr="freshers_web_save_v1",Ev=30,Tv=12,rs=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],Ot=s=>(s<0?"-":"")+"£"+(Math.abs(s)/100).toFixed(2),Us=(s,t,e)=>Math.max(t,Math.min(e,s)),ue=s=>s[Math.floor(Math.random()*s.length)],th=5,eh={mum:{name:"Mum ❤️",icon:"👩🏾"},flat:{name:"Flat 12 group chat",icon:"🏠"},uni:{name:"Uni Portal",icon:"🎓"}};class nu{constructor(){this.listeners={},this.paused=!0,this.fastForward=!1,this.asleep=!1,this.state=null}on(t,e){var n;((n=this.listeners)[t]||(n[t]=[])).push(e)}emit(t,...e){(this.listeners[t]||[]).forEach(n=>n(...e))}notify(t,e="info"){this.emit("notify",t,e)}static hasSave(){try{return!!localStorage.getItem(Dr)}catch{return!1}}newGame(t){this.state={v:1,name:t.name,look:t.look,outfit:"royal",owned:["royal"],day:1,hour:8,money:hv,stats:{grades:55,energy:90,rep:10,stress:15},heat:0,housing:0,businesses:[],mission:{i:0,step:0,progress:0},attended:{},perDay:{},incomeToday:{},chatted:{},ledger:[],gameOver:!1,pos:null},this.migrate(this.state),this.state.v=th,this.apply("LoanDrop",Lr,"Student loan, term 1"),this.notify(`Your student loan landed: +${Ot(Lr)}`,"money"),this.quietMsgs=!0,this.message("mum","Mum","Have you settled in? Text me back when you see this ❤️"),this.message("flat","Priya","Welcome to Flat 12! Kitchen rota is on the fridge 🙃"),this.seedFeed(),this.message("uni","Uni Portal","Welcome to term 1. Your timetable, coursework and exams are in the Uni app. Exams are in week 4."),this.quietMsgs=!1,this.snapshotDay(),this.save(!0),this.emit("changed"),this.emit("mission")}load(){try{const t=JSON.parse(localStorage.getItem(Dr));return!t||!(t.v>=1)?!1:(t.v===1&&t.mission.i>=1&&(t.mission.i+=1),t.v<3&&t.mission.i>=uv&&(t.mission.i+=1),t.v<4&&t.mission.i>=dv&&(t.mission.i+=1),t.v<5&&t.mission.i>=fv&&(t.mission.i+=1),this.migrate(t),t.v=th,this.state=t,t.feed.length||this.seedFeed(),this.snapshotDay(),this.emit("changed"),this.emit("mission"),!0)}catch{return!1}}migrate(t){var e,n,i,r;t.friends||(t.friends={}),t.feed||(t.feed=[]),t.threads||(t.threads={}),t.flags||(t.flags={}),t.uni||(t.uni={assign:{},marks:[],held:0,attended:0,revision:0}),(e=t.uni).assign||(e.assign={}),(n=t.uni).marks||(n.marks=[]),t.partner===void 0&&(t.partner=null),t.calls||(t.calls=[]),t.cap===void 0&&(t.cap=null),t.shoes===void 0&&(t.shoes=null),t.loans||(t.loans=[]),(i=t.uni).log||(i.log=[]),(r=t.uni).register||(r.register={}),t.stats.hunger===void 0&&(t.stats.hunger=75),t.stats.hygiene===void 0&&(t.stats.hygiene=85),t.groceries||(t.groceries=0),t.vehicles||(t.vehicles=[]),t.perWeek||(t.perWeek={}),t.flags&&t.flags.laundry===void 0&&(t.flags.laundry=t.day)}save(t=!1){try{localStorage.setItem(Dr,JSON.stringify(this.state))}catch{}t||this.notify("Game saved")}wipe(){try{localStorage.removeItem(Dr)}catch{}}get s(){return this.state}get weekdayIndex(){return(this.s.day-1)%7+1}get weekday(){return rs[this.weekdayIndex-1]}get week(){return Math.floor((this.s.day-1)/7)+1}get timeText(){const t=Math.floor(this.s.hour),e=Math.floor((this.s.hour-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}get term(){return Math.floor((this.s.day-1)/Qa)+1}get dayInTerm(){return(this.s.day-1)%Qa+1}get weekInTerm(){return Math.floor((this.dayInTerm-1)/7)+1}get examWeek(){return this.weekInTerm===4}dayLabel(t){const e=(this.term-1)*Qa+t;return`${rs[(e-1)%7].slice(0,3)} (day ${e})`}get period(){const t=this.s.hour;return t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night"}tick(t){if(!this.state||this.paused||this.s.gameOver)return;const e=this.fastForward?Tv:1;this.advance(t*e/Ev)}advance(t){let e=t;for(;e>1e-9&&!this.s.gameOver;){const n=Math.floor(this.s.hour+1e-9)+1,i=n-this.s.hour;e>=i-1e-9?(this.s.hour=n,e-=i,this.onHour()):(this.s.hour+=e,e=0)}this.emit("time")}onHour(){const t=()=>this.s;this.s.hour>=24&&(this.s.hour-=24,this.s.day+=1,this.onNewDay());const e=this.s.hour;if(this.change("hunger",this.asleep?-1.5:-4,!0),this.change("hygiene",this.asleep?-.8:-2.2,!0),t().stats.hunger<=0&&!this.asleep&&(this.change("energy",-4,!0),this.change("stress",2,!0)),this.asleep||(this.change("energy",-2.5,!0),this.change("stress",.6,!0)),this.s.heat>0){const r=this.heatLevel;this.s.heat=Math.max(0,this.s.heat-(this.asleep?6:3)),this.heatLevel<r&&(this.heatLevel===1&&this.notify("Security have stopped watching you."),this.heatLevel===0&&this.notify("Things have cooled off."))}if(this.examWeek)for(const r of ps){const a=`${this.term}:exam:${r.module}`;r.wd===this.weekdayIndex&&e===r.start+r.hours&&!this.s.uni.assign[a]&&(this.s.uni.assign[a]={done:!0,mark:0},this.s.uni.marks.push({term:this.term,title:`${r.module} exam`,mark:0}),this.change("grades",-6,!0),this.notify(`You missed your ${r.module} exam. 0%. Grades -6`,"bad"),this.message("uni","Uni Portal",`You did not attend the ${r.module} exam. Mark recorded: 0%.`))}else for(const r of fs)r.day===this.weekdayIndex&&e===r.start+r.hours&&(this.s.uni.held++,this.s.attended[this.lectureKey(r)]?this.s.uni.attended++:(this.change("grades",-6,!0),this.notify(`You missed ${r.module}. Grades -6`,"bad")));this.hourlyMessages(e);const n=this.s.stats,i=this.s.flags;n.hunger<20&&i.hungryWarn!==this.s.day&&!this.asleep&&(i.hungryWarn=this.s.day,this.notify("You're starving. Eat something: canteen, meal deal, or cook in your flat.","bad")),n.hygiene<25&&i.smellWarn!==this.s.day&&!this.asleep&&(i.smellWarn=this.s.day,this.notify("People are keeping their distance... time for a shower 😬 (Rep gains halved)","bad")),this.s.day-(i.laundry??this.s.day)>=7&&i.laundryWarn!==this.s.day&&e===10&&(i.laundryWarn=this.s.day,this.message("flat","Priya","Whose laundry basket is overflowing in the hall 👀 Do your washing please")),this.checkLimits(),this.emit("changed")}onNewDay(){if(this.s.perDay={},this.s.incomeToday={},this.weekdayIndex===1){const n=Gn[this.s.housing].rent;this.apply("Rent",n,"Weekly rent")?this.notify(`Rent paid: -${Ot(n)}`,"money"):this.notify("You couldn't pay rent. The landlord is not happy.","bad")}let t=0;for(const n of this.s.businesses){const i=Bs.find(r=>r.id===n);i&&this.apply("Business",i.perDay,i.name)&&(t+=i.perDay)}t>0&&this.notify(`Your businesses made ${Ot(t)} overnight`,"money");const e=this.s;if(this.uniNewDay(),this.loanNewDay(),e.partner){const n=e.partner;n.lastSeen!==void 0&&e.day-n.lastSeen>2&&(n.bond=Math.max(0,n.bond-4)),n.bond<=0&&(this.message("partner",n.name,"I don't think this is working. We barely talk. Let's just be friends."),this.notify(`${n.name} broke up with you. Keep in touch next time.`,"bad"),e.friends[n.name]=40,e.partner=null,this.change("stress",15,!0))}for(let n=0;n<2;n++)this.addPost(ue(Qo),ue(vv),5+Math.floor(Math.random()*60))}assignKey(t){return`${this.term}:${t.id}`}assignState(t){var e,n;return(e=this.s.uni.assign)[n=this.assignKey(t)]||(e[n]={work:0,done:!1,mark:null})}openAssignments(){const t=this.dayInTerm;return Gr.filter(e=>e.set<=t&&t<=e.due&&!this.assignState(e).done).sort((e,n)=>e.due-n.due)}currentExam(){return this.examWeek&&ps.find(t=>t.wd===this.weekdayIndex&&this.s.hour>=t.start&&this.s.hour<t.start+t.hours)||null}examKey(t){return`${this.term}:exam:${t.module}`}uniNewDay(){const t=this.dayInTerm,e=this.s;t===1&&e.day>1&&this.endTerm();for(const n of Gr){const i=this.assignState(n);t===n.set&&this.message("uni","Uni Portal",`New coursework: ${n.title} (${n.module}). Due ${this.dayLabel(n.due)} 23:59. Work on it in the Library, then submit in the Uni app.`),t===n.due-2&&!i.done&&this.message("uni","Uni Portal",`Reminder: ${n.title} is due in 2 days. Progress ${Math.min(i.work,n.work)}/${n.work}.`),t===n.due+1&&!i.done&&(i.done=!0,i.mark=0,e.uni.marks.push({term:this.term,title:n.title,mark:0}),this.change("grades",-5,!0),this.notify(`You missed the deadline for ${n.title}. 0%. Grades -5`,"bad"),this.message("uni","Uni Portal",`${n.title} was not submitted. Mark recorded: 0%.`))}t===15&&this.message("uni","Uni Portal","Exam timetable is out: Statistics Mon 10:00, Academic Writing Tue 10:00, Intro to Uni Life Wed 14:00, all in the Sports Hall in week 4. Revision is open in the Library."),t===21&&this.message("uni","Uni Portal","Exams start tomorrow. Good luck! Sports Hall, bring your student card.")}submit(t){const e=Gr.find(r=>r.id===t);if(!e||!this.openAssignments().includes(e))return!1;const n=this.assignState(e);if(n.work<e.work)return this.notify(`Not finished: ${n.work}/${e.work} sessions done. Work on it in the Library.`,"bad"),!1;const i=Math.round(Us(36+this.s.stats.grades*.32+(n.work-e.work)*4+Math.random()*12,20,95));return n.done=!0,n.mark=i,this.s.uni.marks.push({term:this.term,title:e.title,mark:i}),this.change("grades",Math.round((i-50)/6)+3,!0),this.notify(`Submitted ${e.title}. Mark: ${i}% (${Bn(i)})`,"good"),this.message("uni","Uni Portal",`Your mark for ${e.title}: ${i}% (${Bn(i)}).`),this.completed("Submit"),this.emit("changed"),!0}endTerm(){var a;const t=this.s,e=this.term-1,n=t.uni.marks.filter(o=>o.term===e),i=n.length?Math.round(n.reduce((o,c)=>o+c.mark,0)/n.length):0,r=t.uni.held?Math.round(t.uni.attended/t.uni.held*100):100;if(this.emit("termreport",{term:e,marks:n,avg:i,cls:Bn(i),attendance:r}),this.message("uni","Uni Portal",`Term ${e} results: average ${i}% (${Bn(i)}). Attendance ${r}%. Term ${this.term} starts today.`),e%Za===0){const o=e/Za,c=t.uni.marks.filter(h=>h.term>e-Za),l=c.length?Math.round(c.reduce((h,u)=>h+u.mark,0)/c.length):0;this.emit("yearreport",{year:o,avg:l,cls:Bn(l),money:t.money,worth:this.netWorth,rep:t.stats.rep,businesses:t.businesses.length,friends:Object.keys(t.friends).length,partner:((a=t.partner)==null?void 0:a.name)||null,missions:t.mission.i,outfits:t.owned.length}),this.completed("Year")}t.uni.held=0,t.uni.attended=0,t.uni.revision=0,this.apply("LoanDrop",Lr,`Student loan, term ${this.term}`)&&this.notify(`Term ${this.term} student loan landed: +${Ot(Lr)}`,"money")}get uniAverage(){const t=this.s.uni.marks;return t.length?Math.round(t.reduce((e,n)=>e+n.mark,0)/t.length):null}message(t,e,n){var r;const i=(r=this.s.threads)[t]||(r[t]={msgs:[],unread:0});i.msgs.push({from:e,text:n,day:this.s.day,time:this.timeText}),i.msgs.length>60&&i.msgs.shift(),e!=="me"&&i.unread++,this.quietMsgs||this.emit("msg",t,e,n)}get unread(){return Object.values(this.s.threads).reduce((t,e)=>t+(e.unread||0),0)}hourlyMessages(t){const e=this.s;if(t===19&&Math.random()<.6&&this.message("flat",ue(Xc),ue(mv)),t===12&&Math.random()<.3&&this.message("mum","Mum",ue(gv)),t===18&&this.weekdayIndex===7&&(this.asleep?this.message("mum","Mum","Sunday call? Tell me how the week went."):this.emit("incoming","mum")),e.partner&&(t===9&&Math.random()<.6&&this.message("partner",e.partner.name,ue(pv)),t===21&&!this.asleep&&Math.random()<.2&&e.flags.call_partner!==e.day&&this.emit("incoming","partner")),t===17&&Math.random()<.35){const n=Object.entries(e.friends).filter(([,i])=>i>=20);if(n.length){const[i]=ue(n);this.message("f:"+i,i,ue(["SU tonight?","Canteen?","You going to the lecture tomorrow?","Five-a-side later? ⚽","Bored. Entertain me"]))}}}replies(t){const e=this.s.flags,n=this.week;if(t==="mum")return[{id:"mumok",text:"All good mum ❤️",used:e.mumok===this.s.day},{id:"mummoney",text:"Can you send money? 🙏",used:e.mummoney===n}];if(t==="flat")return[{id:"flatlol",text:"😂😂",used:e.flatlol===this.s.day},{id:"flatmilk",text:"Who took my milk??",used:e.flatmilk===this.s.day},{id:"flatparty",text:"Party at ours Friday?",used:e.flatparty===this.s.day}];if(t==="partner")return[];if(t.startsWith("f:")){const i=t.slice(2);return[{id:"hi",text:"You good?",used:e["hi"+i]===this.s.day},{id:"notes",text:"Got the lecture notes?",used:e["notes"+i]===this.s.day},{id:"money",text:"Lend me £10?",used:e["money"+i]===n}]}return[]}reply(t,e,n){const i=this.replies(t).find(h=>h.id===e);if(!i||i.used)return!1;const r=this.s.flags,a=this.s;this.message(t,"me",i.text);let o=null,c=null,l=()=>{};if(t==="mum")c="Mum",e==="mumok"?(r.mumok=a.day,o=ue(["Good. Eat well! ❤️","Thank God. Call me Sunday.","Proud of you my child."]),l=()=>{this.change("stress",-5,!0),this.completed("TextMum")}):(r.mummoney=this.week,Math.random()<.6?(o="I've sent £20. Don't waste it.",l=()=>{this.apply("Gift",2e3,"Mum"),this.notify("Mum sent you £20","money"),this.completed("TextMum")}):(o="Budget, my child. Budget.",l=()=>this.completed("TextMum")));else if(t==="flat")r[e]=a.day,c=ue(Xc),o=e==="flatparty"?"Yesss. I'll bring speakers 🔊":ue(["Nah that was 4B 100%","LOL","Not me 👀","Say less","Respect"]),l=()=>{this.change("stress",-2,!0),this.change("rep",1,!0)};else if(t.startsWith("f:")){const h=t.slice(2),u=a.friends[h]||0;c=h,e==="hi"&&(r["hi"+h]=a.day,o=ue(Is.hi),l=()=>{a.friends[h]=Math.min(100,u+4),this.change("stress",-2,!0)}),e==="notes"&&(r["notes"+h]=a.day,u>=30?(o=ue(Is.notes),l=()=>{this.change("grades",2,!0),this.notify(`${h} sent you their notes. Grades +2`,"good")}):o=ue(Is.notesNo)),e==="money"&&(r["money"+h]=this.week,u>=50&&Math.random()<.7?(o=ue(Is.money),l=()=>{this.apply("Gift",1e3,`Borrowed from ${h}`),this.notify(`${h} lent you £10`,"money")}):(o=ue(Is.moneyNo),l=()=>{a.friends[h]=Math.max(0,u-3)}));const d=l;l=()=>{d(),this.completed("FriendText")}}return setTimeout(()=>{this.state&&(this.message(t,c,o),l(),this.emit("changed"),n==null||n())},900+Math.random()*800),!0}befriend(t){const e=this.s,n=!(t in e.friends);e.friends[t]=Math.min(100,(e.friends[t]||0)+12),n&&(this.notify(`${t} is now in your Friends. Text them from your phone.`,"good"),this.message("f:"+t,t,ue(["Nice meeting you! This is my number 📱","Yo, saved your number","Hey! Add me on Campusgram"])))}addPost(t,e,n,i=!1){this.s.feed.unshift({who:t,text:e,likes:n,day:this.s.day,time:this.timeText,mine:i}),this.s.feed.length>40&&this.s.feed.pop(),this.emit("feed")}contacts(){var n;const t=this.s,e=[{id:"mum",name:"Mum ❤️",kind:"mum"}];t.partner&&e.push({id:"partner",name:t.partner.name,kind:"partner"});for(const[i,r]of Object.entries(t.friends).sort((a,o)=>o[1]-a[1]))i!==((n=t.partner)==null?void 0:n.name)&&e.push({id:"f:"+i,name:i,kind:"friend",level:r});return e}callBlocked(t){return this.s.flags["call_"+t]===this.s.day?"Already spoke today":t.startsWith("f:")&&(this.s.friends[t.slice(2)]||0)<20?"Not close enough to call yet (20+)":null}callTopics(t){const e=this.s;if(t==="mum")return[{id:"uni",text:"Tell her about uni"},{id:"money",text:"Ask for money"},{id:"love",text:"Say you love her"}];if(t==="partner")return[{id:"sweet",text:"Sweet talk"},{id:"date",text:"Plan a date"}];const n=t.slice(2),i=e.friends[n]||0,r=[{id:"catch",text:"Catch up"},{id:"invite",text:"Come to the SU tonight?"}];return!e.partner&&i>=60&&r.push({id:"askout",text:"❤️ Ask them out"}),r}startCall(t){const e=this.callBlocked(t);if(e)return this.notify(e,"bad"),null;this.s.flags["call_"+t]=this.s.day;const n=t==="mum"?"mum":t==="partner"?"partner":"friend";return this.s.calls.unshift({who:t,day:this.s.day,time:this.timeText}),this.s.calls.length>20&&this.s.calls.pop(),t==="mum"&&this.completed("CallMum"),n==="friend"&&this.completed("CallFriend"),n==="partner"&&(this.s.partner.lastSeen=this.s.day),ue($c[n].hello)}callSay(t,e){const n=this.s,i=$c;if(this.advance(.25),t==="mum"){if(e==="uni")return this.change("stress",-8,!0),this.emit("changed"),ue(i.mum.uni);if(e==="love")return this.change("stress",-4,!0),this.emit("changed"),ue(i.mum.love);if(e==="money")return n.flags.mummoney===this.week||Math.random()<.4?(n.flags.mummoney=this.week,ue(i.mum.moneyNo)):(n.flags.mummoney=this.week,this.apply("Gift",3e3,"Mum"),this.notify("Mum sent you £30","money"),this.emit("changed"),ue(i.mum.money))}if(t==="partner"){if(e==="sweet")return n.partner.bond=Math.min(100,n.partner.bond+5),this.change("stress",-6,!0),this.emit("changed"),ue(i.partner.sweet);if(e==="date")return"Yes! Where are we going? (Pick a date in your chat with me)"}if(t.startsWith("f:")){const r=t.slice(2),a=n.friends[r]||0;if(e==="catch")return n.friends[r]=Math.min(100,a+6),this.change("stress",-5,!0),this.emit("changed"),ue(i.friend.catch);if(e==="invite")return a>=30&&Math.random()<.8?(n.friends[r]=Math.min(100,a+4),n.flags.suInvite=n.day,this.emit("changed"),ue(i.friend.invite)+" (Bonus Rep at the SU tonight)"):ue(i.friend.inviteNo);if(e==="askout")return this.askOut(r).text}return"..."}askOutBlocked(t){return this.s.partner?`You're with ${this.s.partner.name}`:(this.s.friends[t]||0)<60?"Get closer first (friendship 60+)":this.s.flags["askout"+t]===this.week?"You already asked this week":null}askOut(t){const e=this.askOutBlocked(t);if(e)return this.notify(e,"bad"),{ok:!1,text:e};const n=this.s,i=n.friends[t];n.flags["askout"+t]=this.week;const r=Math.min(.92,.35+n.stats.rep/200+(i-60)/80);return Math.random()<r?(n.partner={name:t,bond:50,since:n.day,lastSeen:n.day},this.change("rep",5,!0),this.change("stress",-10,!0),this.notify(`${t} said yes! You're going out now ❤️`,"good"),this.message("partner",t,"So... this is happening 😊 Plan us a date?"),this.addPost(t,`Off the market ❤️ (with ${n.name})`,30+Math.floor(Math.random()*60)),this.completed("AskOut"),this.emit("changed"),{ok:!0,text:"Honestly? I was hoping you'd ask. Yes! 😊"}):(n.friends[t]=Math.max(0,i-8),this.change("stress",8,!0),this.notify(`${t} said they'd rather stay friends. Ouch.`,"bad"),this.emit("changed"),{ok:!1,text:"Aw... I think we're better as friends. Sorry!"})}dateBlocked(t){if(!this.s.partner)return"You need a partner first";if(this.s.flags.date===this.s.day)return"One date a day";const e=this.s.hour;return t.open&&!(e>=t.open[0]&&e<t.open[1])?`Only ${t.open[0]}:00-${t.open[1]}:00`:this.canAfford(t.cost)?null:"Can't afford it"}goOnDate(t){const e=Qh.find(a=>a.id===t),n=e?this.dateBlocked(e):"No such date";if(n)return this.notify(n,"bad"),!1;const i=this.s,r=i.partner;return this.apply("Social",e.cost,`Date with ${r.name}`)?(i.flags.date=i.day,this.advance(e.hours),r.bond=Math.min(100,r.bond+e.bond),r.lastSeen=i.day,this.change("stress",e.stress,!0),this.change("rep",e.rep,!0),this.change("energy",-5,!0),this.notify(`Lovely date with ${r.name}. Stress ${e.stress}, bond +${e.bond}`,"good"),this.message("partner",r.name,ue(["That was so nice 🥰","Again soon?","Best day this week ❤️"])),this.completed("Date"),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}breakUp(){const t=this.s;if(!t.partner)return;const e=t.partner.name;this.message("partner",e,"Oh. Okay. Take care of yourself."),t.friends[e]=30,t.partner=null,this.change("stress",10,!0),this.notify(`You and ${e} broke up.`,"bad"),this.emit("changed")}barber(t){return this.apply("Shop",as,"Barber")?(this.advance(1.5),this.s.look=t,this.change("rep",2,!0),this.notify("Fresh trim. Rep +2","good"),this.emit("restyle",t),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1)}get netWorth(){return this.s.money+this.s.businesses.reduce((t,e)=>{var n;return t+Math.round((((n=Bs.find(i=>i.id===e))==null?void 0:n.price)||0)*.8)},0)}myStats(){return{worth:this.netWorth,rep:Math.round(this.s.stats.rep),avg:this.uniAverage??0,day:this.s.day}}rivals(){const t=this.s.day;return Qo.map((e,n)=>{let i=0;for(const a of e)i=(i*33+a.charCodeAt(0))%9973;const r=a=>i*(a+7)%1e3/1e3;return{name:e,npc:!0,worth:Math.round(6e4+r(1)*18e4+t*(800+r(2)*2600)),rep:Math.min(100,Math.round(8+r(3)*30+t*(.2+r(4)*.9))),avg:Math.round(42+r(5)*30)}})}seedFeed(){this.addPost("Amara","Moving day done. Flat 12 represent 🏠",34),this.addPost("Kofi","Who else is in Statistics on Thursday 👀",12),this.addPost("DEGESH","Pop-up is open on campus. Royal Blue, Jet Black, Cream, Forest. Red Drop is limited 🔥",120)}canPost(){return this.s.flags.posted===this.s.day?"You already posted today":null}postSelfie(t){if(this.canPost())return this.notify(this.canPost(),"bad"),null;const e=this.s,n=gn.find(o=>o.id===e.outfit),i=e.outfit!=="royal"&&t==="degesh"?to.degesh:to[t]||to.default,r=Math.round(4+e.stats.rep*1.4+((n==null?void 0:n.rep)||0)*3+Object.keys(e.friends).length*2+Math.random()*12);e.flags.posted=e.day,this.addPost(e.name,i,r,!0);const a=Math.min(6,1+Math.floor(r/20));return this.change("rep",a,!0),this.notify(`Your post got ${r} likes. Rep +${a}`,"good"),this.completed("Post"),this.emit("changed"),{who:e.name,text:i,likes:r}}get heatLevel(){const t=this.s.heat;return t>=60?3:t>=40?2:t>=20?1:0}get heatName(){return["Clean","People are talking","Security watching","Fined"][this.heatLevel]}change(t,e,n=!1){var i;if(t==="heat")return this.addHeat(e);t==="rep"&&e>0&&this.s.stats.hygiene!==void 0&&this.s.stats.hygiene<25&&(e=Math.ceil(e/2)),t==="hygiene"&&e>0&&this.s.day-(((i=this.s.flags)==null?void 0:i.laundry)??this.s.day)>=7&&(e=Math.min(e,70-this.s.stats.hygiene)),this.s.stats[t]=Us((this.s.stats[t]??50)+e,0,100),n||this.checkLimits()}addHeat(t){if(t<=0)return;const e=this.heatLevel;this.s.heat=Us(this.s.heat+t,0,100);const n=this.heatLevel;if(n>e&&(n===1&&this.notify("Heat 1: people are talking about you. Maybe lie low.","bad"),n===2&&this.notify("Heat 2: campus security are watching. No more mischief until things cool off.","bad"),n===3)){const i=this.apply("Fine",4e3,"Accommodation fine");this.notify(i?"Heat 3: Accommodation fined you £40.00.":"Heat 3: you couldn't pay the fine. It's going on your record.","bad"),this.change("stress",10,!0),this.s.heat=45}}checkLimits(){if(!(this.s.gameOver||this.resolving)){this.resolving=!0;try{const t=this.s.stats;t.energy<=0&&(this.notify("You passed out from exhaustion and lost the morning.","bad"),this.sleepFor(10),t.energy=35,t.stress=Us(t.stress+10,0,100)),t.stress>=100&&(this.notify("Burnout. You spend the day in bed recovering.","bad"),this.sleepFor(12),t.stress=60,t.energy=Math.max(t.energy,50)),t.grades<=0&&(this.s.gameOver=!0,this.notify("Kicked out: your grades hit zero.","bad"),this.emit("gameover"))}finally{this.resolving=!1}}}sleepFor(t){this.asleep=!0,this.advance(t),this.asleep=!1}apply(t,e,n){const i=Pr[t];if(!i||e<=0||e>i.max)return!1;if(i.income){const r=this.s.incomeToday[t]||0;if(i.cap&&r+e>i.cap)return!1;this.s.incomeToday[t]=r+e,this.s.money+=e}else{if(this.s.money-e<-5e4)return!1;this.s.money-=e}return this.s.ledger.unshift({day:this.s.day,time:this.timeText,type:t,amount:i.income?e:-e,note:n}),this.s.ledger.length>60&&this.s.ledger.pop(),this.emit("money",i.income?e:-e),!0}canAfford(t){return this.s.money-t>=-5e4}lectureKey(t){return`${this.s.day}:${t.start}`}currentLecture(){return this.examWeek?null:fs.find(t=>t.day===this.weekdayIndex&&this.s.hour>=t.start&&this.s.hour<t.start+t.hours)||null}nextLectureText(){if(this.examWeek){const t=ps.filter(n=>!this.s.uni.assign[this.examKey(n)]&&(n.wd>this.weekdayIndex||n.wd===this.weekdayIndex&&this.s.hour<n.start+n.hours));if(!t.length)return"Exams done for this term";const e=t[0];return`EXAM ${rs[e.wd-1].slice(0,3)} ${e.start}:00 ${e.module} (Sports Hall)`}for(let t=0;t<8;t++){const e=(this.weekdayIndex-1+t)%7+1,n=fs.filter(a=>a.day===e&&!(t===0&&a.start+a.hours<=this.s.hour)).sort((a,o)=>a.start-o.start);if(!n.length)continue;const i=n[0];return t===0&&this.s.hour>=i.start?`NOW: ${i.module} (until ${i.start+i.hours}:00)`:`${t===0?"Today":t===1?"Tomorrow":rs[e-1]} ${String(i.start).padStart(2,"0")}:00 - ${i.module}`}return"None this week"}blocked(t){const e=li[t];if(!e)return null;if(this.s.gameOver)return"You have been kicked out";const n=this.s.hour;if(e.open&&!(n>=e.open[0]&&n<e.open[1]))return`Open ${e.open[0]}:00-${e.open[1]===24?"00":e.open[1]}:00`;if(e.perDay&&(this.s.perDay[t]||0)>=e.perDay)return e.perDay===1?"Done for today":"That is enough for today";if(e.needsLecture){const r=this.currentLecture();if(!r)return`No lecture right now. ${this.nextLectureText()}`;if(this.s.attended[this.lectureKey(r)])return"Already attended"}if(e.needsGroceries&&!this.s.groceries)return"No groceries. Buy some at the Corner Shop or the market";if(e.days&&!e.days.includes(this.weekdayIndex))return`Office hours: ${e.days.map(r=>rs[r-1].slice(0,3)).join(" & ")} ${e.open[0]}:00-${e.open[1]}:00`;if(e.perWeek&&this.s.perWeek[t]===this.week)return"Already done this week";if(e.needsAssignment&&!this.openAssignments().length)return"No coursework set right now (check the Uni app)";if(e.needsAssignment&&!this.openAssignments().find(a=>this.assignState(a).work<a.work+2))return"Coursework is ready: submit it in the Uni app";if(e.needsRevision&&this.dayInTerm<15)return"Revision opens in week 3";if(e.needsRevision&&this.dayInTerm>24)return"Exams are over for this term";if(e.needsExam&&this.s.flags.lostCard)return"You need your student card for exams. Replace it at Student Services";if(e.needsExam){const r=this.currentExam();if(!r)return this.examWeek?"No exam right now. Check the Uni app":"Exams are in week 4 of each term";if(this.s.uni.assign[this.examKey(r)])return"Already sat this one"}return(e.stats&&e.stats.heat>0||e.fail&&e.fail.stats&&e.fail.stats.heat>0)&&this.heatLevel>=2?"Security are watching you. Lie low first":e.money&&!Pr[e.money.type].income&&!this.canAfford(e.money.amount)?"Can't afford it":null}doActivity(t){const e=this.blocked(t);if(e)return this.notify(e,"bad"),!1;const n=li[t],i=n.needsLecture?this.currentLecture():null,r=n.needsExam?this.currentExam():null,a=n.needsAssignment?this.openAssignments().find(u=>this.assignState(u).work<u.work+2):null,o=a?this.assignState(a):null,c=r?this.examKey(r):null;if(c&&(this.s.uni.assign[c]={done:!0,mark:null}),n.money&&!Pr[n.money.type].income&&!this.apply(n.money.type,n.money.amount,n.name))return this.notify("Card declined.","bad"),!1;if(this.s.perDay[t]=(this.s.perDay[t]||0)+1,i&&(this.s.attended[this.lectureKey(i)]=!0),this.advance(n.hours),n.fail&&Math.random()<n.fail.chance){const u=n.fail;u.money&&this.apply(u.money.type,u.money.amount,n.name+" (went wrong)"),t==="Club"&&Math.random()<.5&&(this.s.flags.lostCard=!0,this.notify("Your student card was in that wallet. Get a new one at Student Services.","bad"));for(const[d,f]of Object.entries(u.stats||{}))this.change(d,f,!0);return this.checkLimits(),this.notify(u.text,"bad"),this.emit("changed"),!0}n.money&&Pr[n.money.type].income&&this.apply(n.money.type,n.money.amount,n.name);for(const[u,d]of Object.entries(n.stats||{}))this.change(u,d,!0);this.checkLimits();let l=n.done,h="";if(a){const u=a,d=o,f=this.s.loans.find(v=>{var _;return((_=Li.find(m=>m.id===v.id))==null?void 0:_.module)===u.module});d.work+=f?2:1,f&&(h=" Your library book helped: double progress."),l=(d.work>=u.work?`${u.title}: ready to submit (${Math.min(d.work,u.work)}/${u.work}). Submit it in the Uni app on your phone.`:`${u.title}: ${d.work}/${u.work} sessions done.`)+h}if(n.groceries&&(this.s.groceries+=n.groceries),n.needsGroceries&&(this.s.groceries=Math.max(0,this.s.groceries-1)),t==="Laundry"&&(this.s.flags.laundry=this.s.day),n.perWeek&&(this.s.perWeek[t]=this.week),t==="SUHangout"&&this.weekdayIndex===3&&this.s.hour>=18&&(this.change("rep",4,!0),l+=" Wednesday society night: Rep +4"),n.needsRevision&&(this.s.uni.revision+=this.s.loans.length?2:1,this.s.loans.length&&(l+=" (Library books: double revision)")),t==="SUHangout"&&this.s.flags.suInvite===this.s.day&&(this.change("rep",4,!0),l+=" Your mate came too: Rep +4",this.s.flags.suInvite=-1),r){const u=Math.round(Us(30+this.s.stats.grades*.3+Math.min(this.s.uni.revision,6)*4+Math.random()*10,15,95));this.s.uni.assign[c]={done:!0,mark:u},this.s.uni.marks.push({term:this.term,title:`${r.module} exam`,mark:u}),this.change("grades",Math.round((u-50)/6)+2,!0),l=`${r.module} exam: ${u}% (${Bn(u)})`,this.message("uni","Uni Portal",`Provisional result, ${r.module} exam: ${u}%.`)}return this.notify(l,"good"),this.completed(t),(n.tags||[]).forEach(u=>this.completed(u)),i&&this.completed("Lecture:"+i.module),this.emit("changed"),!0}canSleep(){const t=this.s.hour;return t>=20||t<5||this.s.stats.energy<30?null:"Too early (after 20:00, or when exhausted)"}sleep(){const t=this.canSleep();if(t)return this.notify(t,"bad"),!1;const e=(8-this.s.hour+24)%24||24;return this.sleepFor(e),this.s.stats.energy=100,this.change("stress",Gn[this.s.housing].sleepStress,!0),this.notify(`Morning. Day ${this.s.day}, ${this.weekday}.`),this.completed("Sleep"),this.emit("dayreport",this.dayReport()),this.snapshotDay(),this.save(!0),this.emit("changed"),!0}chatWith(t){return this.s.chatted[t]===this.s.day?(this.notify(`You've already caught up with ${t} today`),!1):(this.s.chatted[t]=this.s.day,this.befriend(t),this.change("rep",1,!0),this.change("stress",-3,!0),this.advance(.25),this.completed("Chat"),this.emit("changed"),!0)}replaceCard(){return this.s.flags.lostCard?this.apply("Shop",1e3,"Replacement student card")?(this.s.flags.lostCard=!1,this.advance(.25),this.notify("New student card printed. Try not to lose this one.","good"),this.emit("changed"),!0):(this.notify("Card declined.","bad"),!1):!1}hardshipBlocked(){return this.s.flags.hardship===this.term?"One application per term":this.s.money>=5e3?"Only if you have under £50":null}hardship(){const t=this.hardshipBlocked();return t?(this.notify(t,"bad"),!1):(this.s.flags.hardship=this.term,this.advance(1),this.apply("Grant",15e3,"Hardship fund"),this.notify("Hardship fund approved: +£150","money"),this.emit("changed"),!0)}buyOutfit(t){const e=gn.find(n=>n.id===t);return!e||this.s.owned.includes(t)?!1:this.apply("Shop",e.price,"DEGESH: "+e.name)?(this.s.owned.push(t),this.change("rep",e.rep,!0),this.putOn(e),this.notify(`Bought the ${e.name}. Rep +${e.rep}`,"good"),this.completed("BuyOutfit"),this.emit("look"),this.emit("changed"),!0):(this.notify("Card declined. You can't afford that yet.","bad"),!1)}putOn(t){cv.includes(t.cat||"track")?this.s.outfit=t.id:t.cat==="cap"?this.s.cap=t.id:t.cat==="shoes"&&(this.s.shoes=t.id)}wear(t){const e=gn.find(n=>n.id===t);!e||!this.s.owned.includes(t)||(e.cat==="cap"&&this.s.cap===t?this.s.cap=null:e.cat==="shoes"&&this.s.shoes===t?this.s.shoes=null:this.putOn(e),this.emit("look"),this.emit("changed"))}isWearing(t){return this.s.outfit===t||this.s.cap===t||this.s.shoes===t}outfitLook(t=this.s){const e=gn.find(r=>r.id===(t==null?void 0:t.outfit))||gn[0],n=gn.find(r=>r.id===(t==null?void 0:t.cap)),i=gn.find(r=>r.id===(t==null?void 0:t.shoes));return{suit:e.suit,piping:e.piping||"#ffffff",top:e.cat||"track",cap:(n==null?void 0:n.suit)||null,shoes:(i==null?void 0:i.suit)||null}}buyVehicle(t){const e=zs.find(n=>n.id===t);return!e||this.s.vehicles.includes(t)?!1:this.s.stats.rep<e.needRep?(this.notify(`You need Rep ${e.needRep} for that.`,"bad"),!1):this.apply("Invest",e.price,"Bought "+e.name)?(this.s.vehicles.push(t),this.s.riding=t,this.change("rep",3,!0),this.notify(`You bought a ${e.name}. Tap 🚲 Ride to hop on and off.`,"good"),this.completed("BuyVehicle"),this.emit("ride"),this.emit("changed"),!0):(this.notify("You can't afford that yet.","bad"),!1)}toggleRide(){if(!this.s.vehicles.length)return;const t=[...this.s.vehicles].sort((e,n)=>zs.find(i=>i.id===n).speed-zs.find(i=>i.id===e).speed)[0];this.s.riding=this.s.riding?null:t,this.emit("ride")}get rideSpeed(){var t;return this.s.riding&&((t=zs.find(e=>e.id===this.s.riding))==null?void 0:t.speed)||1}get openVisit(){return this.s.uni.log.find(t=>!t.out)||null}tapIn(t){const e=this.s,n=!e.uni.log.some(i=>i.day===e.day);this.openVisit&&(this.openVisit.out="(no tap out)"),e.uni.log.unshift({day:e.day,where:t,in:this.timeText,out:null,at:e.day*24+e.hour}),e.uni.log.length>40&&e.uni.log.pop(),this.notify(n?`Tapped in at the ${t}, ${this.timeText}. Your first tap of the day is logged.`:`Tapped in at the ${t}, ${this.timeText}`,"good"),this.completed("TapIn"),this.emit("changed")}tapOut(t){const e=this.openVisit;if(!e)return;e.out=this.timeText;const n=Math.round((this.s.day*24+this.s.hour-e.at)*60);this.notify(`Tapped out of the ${t}, ${this.timeText} · ${Math.floor(n/60)}h ${n%60}m on site`,"good"),this.emit("changed")}forgotTapOut(){const t=this.openVisit;t&&(t.out="(no tap out)",this.notify("You left without tapping out. It's logged.","bad"))}registerKey(){const t=this.currentLecture();return t?`${this.s.day}:${t.start}`:null}isRegistered(){const t=this.registerKey();return!!(t&&this.s.uni.register[t])}registerAttendance(){const t=this.currentLecture();if(!t)return{ok:!1,text:`No lecture to register for right now. ${this.nextLectureText()}`};const e=this.registerKey();if(this.s.uni.register[e])return{ok:!0,text:`Already registered for ${t.module}`};const n=this.s.hour>t.start+.25;return this.s.uni.register[e]={module:t.module,time:this.timeText,late:n,day:this.s.day},this.completed("Register"),this.emit("changed"),{ok:!0,late:n,text:`${t.module}: attendance recorded ${this.timeText}${n?" (late)":" ✓ on time"}`}}borrowBook(t){const e=this.s,n=Li.find(i=>i.id===t);return!n||e.loans.some(i=>i.id===t)?!1:e.loans.length>=Jr?(this.notify(`You can only have ${Jr} books out at once.`,"bad"),!1):(e.loans.push({id:t,due:e.day+Kc}),this.notify(`Borrowed "${n.title}". Due back day ${e.day+Kc}.`,"good"),this.completed("Borrow"),this.emit("changed"),!0)}returnBook(t){var r;const e=this.s,n=e.loans.find(a=>a.id===t);if(!n)return!1;const i=Math.max(0,e.day-n.due);return e.loans=e.loans.filter(a=>a.id!==t),i?(this.apply("Fine",Math.min(i*jc,1e4),"Library late fee"),this.notify(`Returned ${i} day${i>1?"s":""} late. Fine: ${Ot(i*jc)}`,"bad")):this.notify(`Returned "${(r=Li.find(a=>a.id===t))==null?void 0:r.title}". Thanks!`,"good"),this.emit("changed"),!0}loanNewDay(){for(const t of this.s.loans){const e=Li.find(n=>n.id===t.id);t.due-this.s.day===1&&this.message("uni","Library",`Reminder: "${e.title}" is due back tomorrow.`),this.s.day-t.due===1&&this.message("uni","Library",`"${e.title}" is overdue. Late fees are £1 a day until you return it.`)}}moveHouse(t){if(t===this.s.housing)return!1;if(t===1){if(!this.apply("Rent",Gn[1].deposit,"Studio flat deposit"))return this.notify("You can't cover the deposit yet.","bad"),!1;this.change("rep",5,!0),this.notify(`You moved into a studio flat. Rent is now ${Ot(Gn[1].rent)} a week, but you sleep much better.`,"good")}else this.notify("You moved back into halls. Cheaper, louder.");return this.s.housing=t,this.completed("MoveHouse"),this.emit("changed"),!0}buyBusiness(t){const e=Bs.find(n=>n.id===t);return!e||this.s.businesses.includes(t)?!1:this.s.stats.rep<e.needRep?(this.notify(`You need Rep ${e.needRep} to get this deal.`,"bad"),!1):this.apply("Invest",e.price,"Bought "+e.name)?(this.s.businesses.push(t),this.change("rep",5,!0),this.notify(`You own ${e.name}. It pays ${Ot(e.perDay)} every morning.`,"good"),this.completed("BuyBusiness"),this.emit("changed"),!0):(this.notify("You can't afford that yet.","bad"),!1)}get dailyIncome(){return this.s.businesses.reduce((t,e)=>{var n;return t+(((n=Bs.find(i=>i.id===e))==null?void 0:n.perDay)||0)},0)}get mission(){return Zo[this.s.mission.i]||null}get missionStep(){const t=this.mission;return t&&t.steps[this.s.mission.step]||null}completed(t){this.emit("activity",t);const e=this.missionStep;if(!e||e.id.toLowerCase()!==t.toLowerCase())return;const n=this.s.mission;n.progress++,n.progress>=e.count?(n.step++,n.progress=0,this.missionStep?this.notify(`Mission updated: ${this.missionStep.text}`,"mission"):this.finishMission()):this.notify(`${e.text} (${n.progress}/${e.count})`,"mission"),this.emit("mission")}finishMission(){const t=this.mission,e=t.reward||{};let n="";e.money&&this.apply("MissionReward",e.money,"Mission: "+t.title)&&(n+=` +${Ot(e.money)}`),e.rep&&(this.change("rep",e.rep,!0),n+=` Rep +${e.rep}`),e.grades&&this.change("grades",e.grades,!0),this.notify(t.done+n,"mission"),this.emit("missiondone",t),this.s.mission={i:this.s.mission.i+1,step:0,progress:0},this.mission&&this.notify(`New mission: ${this.mission.title}. ${this.mission.intro}`,"mission")}snapshotDay(){const t=this.s;this.daySnap={day:t.day,money:t.money,grades:t.stats.grades,rep:t.stats.rep,stress:t.stats.stress,heat:t.heat,mission:t.mission.i,did:[]},this.dayHooked||(this.dayHooked=!0,this.on("activity",e=>{var i;if(!this.daySnap||e==="Sleep"||e.startsWith("Lecture:"))return;const n=((i=li[e])==null?void 0:i.name.replace(/ \(.*\)$/,""))||{Chat:"Chatted",BuyOutfit:"New fit",BuyBusiness:"Bought a business",MoveHouse:"Moved house",Submit:"Handed in coursework",Post:"Posted on Campusgram",TextMum:"Texted Mum",FriendText:"Texted a friend"}[e];!n||["CanteenMeal","Town"].includes(e)||this.daySnap.did.push(n)}))}dayReport(){const t=this.daySnap,e=this.s,n={};return t.did.forEach(i=>{n[i]=(n[i]||0)+1}),{day:t.day,weekday:rs[(t.day-1)%7],money:e.money-t.money,grades:e.stats.grades-t.grades,rep:e.stats.rep-t.rep,stress:e.stats.stress-t.stress,heat:e.heat-t.heat,did:Object.entries(n).map(([i,r])=>r>1?`${i} x${r}`:i),missions:e.mission.i-t.mission}}}function Tl(s,t,e){const n=s.n;let[i,r]=s.cell(t[0],t[1]),[a,o]=s.cell(e[0],e[1]);if(s.isBlocked(a,o)&&([a,o]=nh(s,a,o)),s.isBlocked(i,r)&&([i,r]=nh(s,i,r)),a<0)return null;const c=(w,L)=>L*n+w,l=c(i,r),h=c(a,o),u=new Float32Array(n*n).fill(1/0),d=new Int32Array(n*n).fill(-1),f=new Uint8Array(n*n),v=new Rv,_=(w,L)=>{const A=Math.abs(w-a),T=Math.abs(L-o);return Math.max(A,T)+.414*Math.min(A,T)};u[l]=0,v.push(l,_(i,r));const m=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];let p=0;for(;v.size&&p++<4e4;){const w=v.pop();if(w===h)break;if(f[w])continue;f[w]=1;const L=w%n,A=w/n|0;for(const[T,R,$]of m){const g=L+T,y=A+R;if(s.isBlocked(g,y)||T&&R&&(s.isBlocked(L+T,A)||s.isBlocked(L,A+R)))continue;const N=c(g,y),F=u[w]+$;F<u[N]&&(u[N]=F,d[N]=w,v.push(N,F+_(g,y)))}}if(d[h]===-1&&h!==l)return null;const M=[];for(let w=h;w!==-1&&(M.push(w),w!==l);w=d[w]);M.reverse();const S=M.map(w=>s.cellCentre(w%n,w/n|0));return S[S.length-1]=[e[0],e[1]],s.isBlocked(...s.cell(e[0],e[1]))&&(S[S.length-1]=s.cellCentre(a,o)),Cv(s,[[t[0],t[1]],...S])}function nh(s,t,e){for(let n=1;n<12;n++)for(let i=-n;i<=n;i++)for(let r=-n;r<=n;r++)if(Math.max(Math.abs(r),Math.abs(i))===n&&!s.isBlocked(t+r,e+i))return[t+r,e+i];return[-1,-1]}function Av(s,t,e){const n=Math.hypot(e[0]-t[0],e[1]-t[1]),i=Math.ceil(n/.35);for(let r=1;r<i;r++){const a=r/i,o=t[0]+(e[0]-t[0])*a,c=t[1]+(e[1]-t[1])*a;for(const[l,h]of[[0,0],[.35,0],[-.35,0],[0,.35],[0,-.35]])if(s.isBlocked(...s.cell(o+l,c+h)))return!1}return!0}function Cv(s,t){if(t.length<3)return t.slice(1);const e=[];let n=0;for(;n<t.length-1;){let i=n+1;for(let r=t.length-1;r>n+1;r--)if(Av(s,t[n],t[r])){i=r;break}e.push(t[i]),n=i}return e}class Rv{constructor(){this.k=[],this.p=[]}get size(){return this.k.length}push(t,e){const n=this.k,i=this.p;n.push(t),i.push(e);let r=n.length-1;for(;r>0;){const a=r-1>>1;if(i[a]<=i[r])break;[n[r],n[a]]=[n[a],n[r]],[i[r],i[a]]=[i[a],i[r]],r=a}}pop(){const t=this.k,e=this.p,n=t[0],i=t.pop(),r=e.pop();if(t.length){t[0]=i,e[0]=r;let a=0;for(;;){const o=2*a+1,c=o+1;let l=a;if(o<t.length&&e[o]<e[l]&&(l=o),c<t.length&&e[c]<e[l]&&(l=c),l===a)break;[t[a],t[l]]=[t[l],t[a]],[e[a],e[l]]=[e[l],e[a]],a=l}}return n}}const ih=["#d93636","#262626","#34995a","#f2bf33","#8c59bf","#e6e6e6","#f2802a","#4cb3d9","#121214"],sh=["#26304a","#3b3b3b","#5a4a3a","#1f2a44"],Pv=new xe(.7,.7,2.2,8),Lv=new rn({visible:!1});class Dv{constructor(t,e){this.scene=t,this.world=e,this.list=[],this.hitMeshes=[];const n=El(42);Qo.forEach((i,r)=>{const a={skin:Fi[Math.floor(n()*Fi.length)],hair:Pi[Math.floor(n()*4)],hairStyle:Math.floor(n()*4),suit:ih[r%ih.length],piping:"#f0f0f0",trousers:sh[Math.floor(n()*sh.length)]},o=oa(a),c=this.randomSpot(n);o.position.set(c[0],0,c[1]),t.add(o);const l=new wt(Pv,Lv);l.position.y=1.1,o.add(l);const h={name:i,char:o,path:[],wait:n()*4,speed:1.6+n()*.8,bubble:null,bubbleUntil:0,nextLine:5+n()*25,rng:n};l.userData.student=h,this.hitMeshes.push(l),this.list.push(h)})}randomSpot(t){for(let e=0;e<30;e++)if(t()<.55){const n=ce[Math.floor(t()*ce.length)],i=t()<.5?-1:1,r=n.door[0]+i*(2.5+t()*2),a=n.door[1]+(n.door[1]>0?-1.5:1.5)*t();if(!this.world.collides(r,a,.6))return[r,a]}else{const n=t()<.5,i=(t()*2-1)*48,r=n?t()*4-2:i,a=n?i:t()*4-2;if(!this.world.collides(r,a,.6))return[r,a]}return[0,-10]}say(t,e,n=5){t.bubble&&t.char.remove(t.bubble),t.bubble=Ks(`${t.name}: ${e}`,{bg:"rgba(255,255,255,0.92)",fg:"#111",size:30,maxWidth:420}),t.bubble.position.y=2.75,t.char.add(t.bubble),t.bubbleUntil=performance.now()+n*1e3}update(t,e,n){for(const i of this.list){let r=0;if(i.talkUntil&&n<i.talkUntil)i.char.lookAt(e.x,0,e.z);else if(i.wait>0)i.wait-=t;else if(i.path.length){const[a,o]=i.path[0],c=i.char.position,l=a-c.x,h=o-c.z,u=Math.hypot(l,h);if(u<.2)i.path.shift(),i.path.length||(i.wait=3+i.rng()*9);else{const d=Math.min(u,i.speed*t);c.x+=l/u*d,c.z+=h/u*d;const f=Math.atan2(l,h);i.char.rotation.y=js(i.char.rotation.y,f,Math.min(1,t*8)),r=i.speed}}else{const a=this.randomSpot(i.rng);i.path=Tl(this.world,[i.char.position.x,i.char.position.z],a)||[],i.path.length||(i.wait=2)}i.char.animate(t,r),i.bubble&&performance.now()>i.bubbleUntil&&(i.char.remove(i.bubble),i.bubble=null),i.nextLine-=t,i.nextLine<=0&&(i.nextLine=20+i.rng()*30,i.char.position.distanceTo(e)<22&&this.say(i,Yc[Math.floor(i.rng()*Yc.length)],4.5))}}chat(t,e,n){if(t.talkUntil=performance.now()+5e3,!e.chatWith(t.name))return;const i=qc[Math.floor(Math.random()*qc.length)];this.say(t,`Alright ${n}! ${i}`,6),e.notify(`${t.name}: "${i}" (Rep +1)`,"good")}}function js(s,t,e){let n=(t-s+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),s+n*e}const Xt=s=>document.getElementById(s),ge=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ir=["Tolu","Jordan","Femi","Aaliyah","Kai","Simi","Ola","Remi","Zara","Dami","Leah","Musa","Chidi","Ife","Theo","Nia","Bayo","Esme","Yusuf","Ada"];class Iv{constructor(t,e){this.game=t,this.hooks=e,this.screens=Xt("screens"),this.sheetOpen=!1,this.campusLog=[],this.pendingTerm=null,this.pendingYear=null,t.on("notify",(n,i)=>this.toast(n,i)),t.on("changed",()=>this.updateHud()),t.on("time",()=>this.updateClock()),t.on("mission",()=>this.updateMission()),t.on("dayreport",n=>this.showDayReport(n)),t.on("gameover",()=>this.showGameOver()),t.on("yearreport",n=>{this.pendingYear=n}),t.on("termreport",n=>{this.pendingTerm=n,setTimeout(()=>{this.pendingTerm&&!this.sheetOpen&&this.showTermReport()},60)}),Xt("bMissions").onclick=()=>this.showMissions(),Xt("bPhone").onclick=()=>this.hooks.openPhone(),Xt("bBag").onclick=()=>this.showWardrobe(),Xt("bBiz").onclick=()=>this.showBusinesses(),Xt("bMenu").onclick=()=>this.showMenu(),Xt("mGo").onclick=()=>this.missionAction()}open(t,{dismiss:e=!0,cls:n=""}={}){var r,a;this.close();const i=document.createElement("div");return i.className="screen",i.innerHTML=`<div class="sheet ${n}">${t}</div>`,e&&i.addEventListener("pointerdown",o=>{o.target===i&&this.close()}),this.screens.appendChild(i),this.sheetOpen=!0,(a=(r=this.hooks).onSheet)==null||a.call(r,!0),i}close(){var t,e;this.screens.innerHTML="",this.sheetOpen&&(this.sheetOpen=!1,(e=(t=this.hooks).onSheet)==null||e.call(t,!1))}bind(t,e,n){t.querySelectorAll(e).forEach(i=>i.addEventListener("click",()=>n(i.dataset.id,i)))}showTitle({hasSave:t,profile:e,onNew:n,onContinue:i,onEdit:r}){const a=this.open(`
      <div class="logo">FRESHERS</div>
      <div class="by">A DEGESH GAME &middot; ${Hc}</div>
      <p>You've just started uni in London. Your student loan has landed, rent leaves every Monday, and the flat next door keeps nicking your milk.</p>
      <p><b>Tap anywhere to walk. Tap a building to go in.</b> Work, study, party, buy DEGESH fits and businesses, and meet other students online.</p>
      ${t?`<button class="primary" id="tContinue">Continue as ${ge((e==null?void 0:e.name)||"you")}</button><button class="ghost" id="tNew">New game</button>`:'<button class="primary" id="tNew">Start uni</button>'}
      ${t?'<button class="ghost" id="tEdit">Change look</button>':""}
    `,{dismiss:!1});a.id="title",a.querySelector(".sheet").style.background="transparent",a.querySelector(".sheet").style.border="0",a.querySelector(".sheet").style.boxShadow="none";const o=a.querySelector("#tContinue");o&&(o.onclick=()=>{this.close(),i()}),a.querySelector("#tNew").onclick=()=>{if(t&&!a.dataset.sure){a.dataset.sure=1,a.querySelector("#tNew").textContent="Sure? This wipes your save. Tap again";return}this.close(),n()};const c=a.querySelector("#tEdit");c&&(c.onclick=()=>{this.close(),r()})}showCreator(t,e){const n={...t.look};let i=t.name||Ir[Math.floor(Math.random()*Ir.length)];const r=()=>{const a=this.open(`
        <h2>Create your fresher</h2>
        <p class="sub">You start in a DEGESH Royal Blue tracksuit. More colourways at the DEGESH Pop-up.</p>
        <label class="k">Name</label>
        <div class="row"><input class="name" id="cName" maxlength="16" value="${ge(i)}" style="flex:1" /><button class="chip" id="cRand">Random</button></div>
        <label class="k">Skin tone</label>
        <div class="row">${Fi.map((c,l)=>`<button class="swatch ${n.skin===c?"on":""}" data-id="${l}" data-k="skin" style="background:${c}"></button>`).join("")}</div>
        <label class="k">Hair colour</label>
        <div class="row">${Pi.map((c,l)=>`<button class="swatch ${n.hair===c?"on":""}" data-id="${l}" data-k="hair" style="background:${c}"></button>`).join("")}</div>
        <label class="k">Hair style</label>
        <div class="row">${Gc.map((c,l)=>`<button class="chip ${n.hairStyle===l?"on":""}" data-id="${l}" data-k="style">${c}</button>`).join("")}</div>
        <button class="primary" id="cGo">Looks good</button>
      `,{dismiss:!1});a.style.placeItems="center start",a.style.background="rgba(5,9,26,0.25)";const o=a.querySelector("#cName");o.oninput=()=>{i=o.value},a.querySelector("#cRand").onclick=()=>{i=Ir[Math.floor(Math.random()*Ir.length)],r()},this.bind(a,"[data-k]",(c,l)=>{const h=Number(c);l.dataset.k==="skin"&&(n.skin=Fi[h]),l.dataset.k==="hair"&&(n.hair=Pi[h]),l.dataset.k==="style"&&(n.hairStyle=h),this.hooks.previewLook(n),r()}),a.querySelector("#cGo").onclick=()=>{this.close(),e({name:(i||"").trim().slice(0,16)||"Fresher",look:n})}};this.hooks.previewLook(n),r()}showHud(){Xt("hud").classList.remove("hidden"),this.updateHud(),this.updateMission()}updateClock(){const t=this.game;t.state&&(Xt("clock").textContent=`${t.weekday} ${t.timeText} · ${t.period}${t.fastForward?"  ⏩":""}`,Xt("week").textContent=`Day ${t.s.day} · Week ${t.week}`)}updateHud(){const t=this.game;if(!t.state)return;const e=t.s;Xt("pname").textContent=e.name,Xt("money").textContent=Ot(e.money),Xt("money").classList.toggle("neg",e.money<0);for(const[n,i]of[["Grades",e.stats.grades],["Energy",e.stats.energy],["Hunger",e.stats.hunger??75],["Hygiene",e.stats.hygiene??85],["Rep",e.stats.rep],["Stress",e.stats.stress],["Heat",e.heat]])Xt("b"+n).style.width=`${Math.max(0,Math.min(100,i))}%`,Xt("v"+n).textContent=Math.round(i);Xt("heatNote").textContent=e.heat>0?t.heatName:"",Xt("nextLecture").textContent="Next lecture: "+t.nextLectureText(),this.updateClock()}missionPlace(){const t=this.game.missionStep;if(!t)return null;const e=t.id.startsWith("Lecture")?"Lecture":t.id;if(e==="Sleep")return ce.find(i=>i.id==="halls");if(e==="BuyOutfit")return ce.find(i=>i.id==="degesh");if(e==="BuyBusiness")return ce.find(i=>i.id==="hub");if(e==="MoveHouse")return ce.find(i=>i.id==="halls");if(e==="BuyVehicle")return ce.find(i=>i.id==="bus");if(["Cook","Shower","Laundry"].includes(e))return ce.find(i=>i.id==="halls");if(e==="Tutor")return ce.find(i=>i.id==="lecture");if(e==="TapIn"||e==="Borrow")return ce.find(i=>i.id==="library");if(e==="Register")return ce.find(i=>i.id==="lecture");const n=i=>i.some(r=>{var a,o;return r===e||((o=(a=li[r])==null?void 0:a.tags)==null?void 0:o.includes(e))});return ce.find(i=>n(i.actions))||(n(Os.actions)?ce.find(i=>i.id==="bus"):null)}updateMission(){const t=this.game;if(!t.state)return;const e=t.mission,n=t.missionStep;if(!e||!n){Xt("mK").textContent="All missions complete",Xt("mT").textContent="Free play: grow your businesses, buy the student house, rule campus.",Xt("mGo").classList.add("hidden");return}const i=n.count>1?` (${t.s.mission.progress}/${n.count})`:"";Xt("mK").textContent=`Mission ${t.s.mission.i+1}/${Zo.length}: ${e.title} · step ${t.s.mission.step+1}/${e.steps.length}`,Xt("mT").textContent=n.text+i;const r=Wc[n.id];Xt("mGo").textContent=r?"📱 Open phone":"Take me there",Xt("mGo").classList.toggle("hidden",!r&&!this.missionPlace())}missionAction(){const t=this.game.missionStep,e=t&&Wc[t.id];if(e)return this.hooks.openPhone(e);this.hooks.goTo(this.missionPlace(),t==null?void 0:t.id)}toast(t,e="info"){const n=document.createElement("div");n.className=`toast card ${e}`,n.textContent=t;const i=Xt("toasts");i.prepend(n);const r=innerWidth<760||innerHeight<500?3:4;for(;i.children.length>r;)i.lastChild.remove();setTimeout(()=>n.remove(),6e3)}setPrompt(t){const e=Xt("prompt");if(!t){e.classList.add("hidden");return}e.textContent=t,e.classList.remove("hidden")}openPlace(t){const e=this.game,n=[];for(const a of t.actions)if(a==="Sleep"){const o=e.canSleep();n.push(fe("Sleep",o||`Until 08:00 · ${Gn[e.s.housing].name}`,o?"":"🛌",!!o,"Sleep"))}else if(a==="Housing")n.push(fe("Accommodation office",`You live in: ${Gn[e.s.housing].name}`,"›",!1,"Housing"));else if(a==="DegeshShop")n.push(fe("Browse the DEGESH shop","New tracksuits, more Rep","›",!1,"DegeshShop"));else if(a==="Businesses")n.push(fe("Buy a business","Earn money every morning","›",!1,"Businesses"));else if(a==="Hardship"){const o=e.hardshipBlocked();n.push(fe("Apply to the hardship fund",o||"£150 if you are under £50. Once a term","+£150",!!o,"Hardship"))}else if(a==="Vehicles")n.push(fe("Bike shop","Bikes and e-scooters to get round campus faster","🚲 ›",!1,"Vehicles"));else if(a==="NewCard"){const o=e.s.flags.lostCard;n.push(fe("Replace your student card",o?"Lost it? Get a new one printed. You need it for lectures, the library and exams":"Your card works fine",Ot(1e3),!o,"NewCard"))}else if(a==="Barber")n.push(fe("Barber: new hairstyle","Change your hair style and colour (1.5h incl. bus) · Rep +2",Ot(as),!e.canAfford(as),"Barber"));else if(a==="Town")n.push(fe("Catch the bus into town","Restaurant shifts, clubs, the cinema and the market","🚌 ›",!1,"Town"));else{const o=li[a],c=e.blocked(a),l=o.money?o.money.type==="JobWage"||o.money.type==="HustleProfit"?`+${Ot(o.money.amount)}`:Ot(o.money.amount):"",h=o.hours>=1?`${o.hours}h`:`${Math.round(o.hours*60)}min`;n.push(fe(o.name,c||Uv(o),[l,h].filter(Boolean).join(" · "),!!c,a))}const i=this.nextOpening(t);i&&n.push(fe(`Wait until ${String(i).padStart(2,"0")}:00`,"Skip ahead to when it starts","⏳",!1,"Wait:"+i));const r=this.open(`<h2>${ge(t.name)}</h2><p class="sub">${ge(t.blurb)}</p>${n.join("")}<button class="ghost" id="xClose">${t.virtual?"Get the bus back":"Leave"}</button>`);r.querySelector("#xClose").onclick=()=>this.close(),this.bind(r,".opt",a=>{var o,c;if(a==="Sleep"){this.close(),e.sleep();return}if(a==="Housing")return this.showHousing();if(a==="DegeshShop")return this.showShop("track");if(a==="Businesses")return this.showBusinesses(!0);if(a==="Hardship")return e.hardship(),this.openPlace(t);if(a==="Town")return this.openPlace(Os);if(a==="Barber")return this.showBarber();if(a==="NewCard")return e.replaceCard(),this.openPlace(t);if(a==="Vehicles")return this.showVehicles();if(!((c=(o=this.hooks).onActivity)!=null&&c.call(o,a,t))){if(a.startsWith("Wait:")){e.advance(Number(a.slice(5))-e.s.hour+.01),this.openPlace(t);return}e.doActivity(a),this.openPlace(t)}})}nextOpening(t){const e=this.game,n=e.s.hour;let i=null;for(const r of t.actions){const a=li[r];if(!a||!e.blocked(r))continue;let o=null;if(a.needsLecture){const c=e.examWeek?null:fs.find(l=>l.day===e.weekdayIndex&&l.start>n);c&&(o=c.start)}else if(a.needsExam){const c=e.examWeek?ps.find(l=>l.wd===e.weekdayIndex&&l.start>n):null;c&&(o=c.start)}else a.open&&n<a.open[0]&&(o=a.open[0]);o!==null&&o-n<=8&&(i===null||o<i)&&(i=o)}return t.actions.includes("Sleep")&&e.canSleep()&&n<20&&20-n<=8&&(i=i===null?20:Math.min(i,20)),i}showHousing(){const t=this.game,e=t.s.housing,n=Gn.map((r,a)=>{if(a===e)return fe(r.name,`Rent ${Ot(r.rent)}/week · where you live now`,"Home",!0,a);const o=r.deposit?`${Ot(r.deposit)} deposit`:"Free to move",c=r.deposit&&!t.canAfford(r.deposit);return fe(`Move to: ${r.name}`,`Rent ${Ot(r.rent)}/week · sleep clears ${-r.sleepStress} Stress`,o,c,a)}),i=this.open(`<h2>Accommodation office</h2><p class="sub">Rent leaves every Monday. Your own place means proper sleep.</p>${n.join("")}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",r=>{t.moveHouse(Number(r)),this.showHousing()})}showWardrobe(){const t=this.game,e=gn.filter(r=>t.s.owned.includes(r.id)),n=Jo.map(r=>{const a=e.filter(o=>(o.cat||"track")===r.id);return a.length?`<label class="k">${r.icon} ${r.name}</label>`+a.map(o=>{const c=t.isWearing(o.id),l=c&&(r.id==="cap"||r.id==="shoes");return fe(o.name,c?"Wearing":"In your wardrobe",l?"Take off":c?"✓":"Wear",c&&!l,o.id,o.suit)}).join(""):""}).join(""),i=this.open(`<h2>Wardrobe</h2><p class="sub">Tap something to wear it. More at the DEGESH store (south side of campus).</p>${n}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",r=>{t.wear(r),this.showWardrobe()})}showVehicles(){const t=this.game,e=zs.map(i=>{if(t.s.vehicles.includes(i.id))return fe(i.name,`${i.blurb} · yours`,"✓",!0,i.id);const r=t.s.stats.rep<i.needRep?`Needs Rep ${i.needRep}`:"";return fe(i.name,r||i.blurb,Ot(i.price),!!r||!t.canAfford(i.price),i.id)}),n=this.open(`<h2>Bike shop</h2><p class="sub">Get round campus faster. Use the 🚲 button to hop on and off.</p>${e.join("")}<button class="ghost" id="xClose">Back</button>`);n.querySelector("#xClose").onclick=()=>this.openPlace(Os),this.bind(n,".opt",i=>{t.buyVehicle(i),this.showVehicles()})}showShop(t="track",e=null){const n=this.game,i=Jo.map(l=>`<button class="chip ${l.id===t?"on":""}" data-cat="${l.id}">${l.icon} ${l.name}</button>`).join(""),a=gn.filter(l=>(l.cat||"track")===t).map(l=>{const h=n.s.owned.includes(l.id),d=n.isWearing(l.id)?'<span class="tag">Wearing</span>':h?`<button class="chip" data-wear="${l.id}">Wear</button>`:`<button class="chip buy" data-buy="${l.id}" ${n.canAfford(l.price)?"":"disabled"}>Buy ${Ot(l.price)}</button>`;return`<div class="item ${e===l.id?"trying":""}">
        <div class="sw" style="background:${l.suit}">${l.piping?`<i style="background:${l.piping}"></i>`:""}</div>
        <div class="nm"><b>${ge(l.name)}</b><small>${l.price?`${Ot(l.price)} · `:""}Rep +${l.rep}</small></div>
        <div class="acts">${h?"":`<button class="chip" data-try="${l.id}">${e===l.id?"Trying ✓":"Try on"}</button>`}${d}</div></div>`}).join(""),o=this.open(`<h2>DEGESH</h2><p class="sub">Balance ${Ot(n.s.money)}. Try things on before you buy. Every new piece gets you Rep.</p>
      <div class="row" style="margin-bottom:10px">${i}</div><div class="shop">${a}</div>
      <button class="ghost" id="xClose">Done</button>`,{cls:"shopsheet"});o.style.placeItems="center start",o.style.background="rgba(5,9,26,0.2)";const c=()=>{var l,h;(h=(l=this.hooks).tryOn)==null||h.call(l,null)};o.querySelectorAll("[data-cat]").forEach(l=>l.onclick=()=>{c(),this.showShop(l.dataset.cat)}),o.querySelectorAll("[data-try]").forEach(l=>l.onclick=()=>{var u,d;const h=gn.find(f=>f.id===l.dataset.try);(d=(u=this.hooks).tryOn)==null||d.call(u,h),this.showShop(t,h.id)}),o.querySelectorAll("[data-buy]").forEach(l=>l.onclick=()=>{c(),n.buyOutfit(l.dataset.buy),this.showShop(t)}),o.querySelectorAll("[data-wear]").forEach(l=>l.onclick=()=>{c(),n.wear(l.dataset.wear),this.showShop(t)}),o.querySelector("#xClose").onclick=()=>{c(),this.close()},o.addEventListener("pointerdown",l=>{l.target===o&&c()})}showLibrary(){const t=this.game,e=t.s,n=e.loans.map(a=>{const o=Li.find(l=>l.id===a.id),c=a.due-e.day;return fe(`Return: ${o.title}`,`${o.module} · ${c<0?`${-c} days overdue (£1/day)`:c===0?"due today":`due in ${c} days (day ${a.due})`}`,"↩︎ Return",!1,"r:"+a.id)}).join(""),i=Li.filter(a=>!e.loans.some(o=>o.id===a.id)).map(a=>fe(`Borrow: ${a.title}`,`${a.module} · helps your coursework and revision`,"📖 Borrow",e.loans.length>=Jr,"b:"+a.id)).join(""),r=this.open(`<h2>Self-service</h2><p class="sub">Books on loan: ${e.loans.length}/${Jr}. Loans last 7 days. A book for a module doubles your coursework progress on it, and any book doubles revision.</p>
      ${n?`<label class="k">Your loans</label>${n}`:""}<label class="k">On the shelves</label>${i}<button class="ghost" id="xClose">Done</button>`);r.querySelector("#xClose").onclick=()=>this.close(),this.bind(r,".opt",a=>{a.startsWith("r:")?t.returnBook(a.slice(2)):t.borrowBook(a.slice(2)),this.showLibrary()})}showBusinesses(t=!1){const e=this.game,n=Bs.map(r=>{if(e.s.businesses.includes(r.id))return fe(r.name,`${r.blurb} · yours`,`+${Ot(r.perDay)}/day`,!0,r.id);const a=e.s.stats.rep<r.needRep?`Needs Rep ${r.needRep}`:"";return t?fe(r.name,a||r.blurb,`${Ot(r.price)} · +${Ot(r.perDay)}/day`,!!a||!e.canAfford(r.price),r.id):fe(r.name,a||`${r.blurb} · buy it at the Hustle Hub`,`${Ot(r.price)} · +${Ot(r.perDay)}/day`,!0,r.id)}),i=this.open(`<h2>${t?"Hustle Hub":"Your businesses"}</h2><p class="sub">Businesses pay you every morning. You earn <b>${Ot(e.dailyIncome)}</b> a day right now.</p>${n.join("")}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",r=>{e.buyBusiness(r),this.showBusinesses(t)})}showBank(){const t=this.game,e=t.s.ledger.slice(0,25).map(i=>`<tr><td>Day ${i.day} ${i.time}</td><td>${ge(i.note)}</td><td class="amt ${i.amount>=0?"pos":"negc"}">${i.amount>=0?"+":""}${Ot(i.amount)}</td></tr>`).join(""),n=this.open(`<h2>Bank</h2><p class="sub">Balance <b>${Ot(t.s.money)}</b> · overdraft up to £500 · rent ${Ot(Gn[t.s.housing].rent)} every Monday · businesses +${Ot(t.dailyIncome)}/day</p><table class="ledger">${e||"<tr><td>No transactions yet</td></tr>"}</table><button class="ghost" id="xClose">Close</button>`);n.querySelector("#xClose").onclick=()=>this.close()}showMissions(){const t=this.game,e=Zo.map((r,a)=>{const o=a<t.s.mission.i?"✓ Done":a===t.s.mission.i?"Now":"Locked";return fe(r.title,a===t.s.mission.i&&t.missionStep?t.missionStep.text:r.intro,o,a!==t.s.mission.i,a)}),n=fs.map(r=>`${["","Mon","Tue","Wed","Thu","Fri"][r.day]} ${r.start}:00 ${r.module}`).join(" · "),i=this.open(`<h2>Missions</h2><p class="sub">Timetable (Lecture Block): ${n}. Miss one and Grades drop.</p>${e.join("")}<button class="ghost" id="xClose">Close</button>`);i.querySelector("#xClose").onclick=()=>this.close(),this.bind(i,".opt",()=>{this.close(),this.missionAction()})}showMenu(){const t=this.hooks.isMuted(),e=this.open(`
      <h2>Menu</h2><p class="sub">Freshers ${Hc}. Your progress saves automatically in this browser.</p>
      ${fe("How to play","Tap the ground to walk, tap a building to go in. Drag to turn the camera, scroll or pinch to zoom. WASD works too.","",!0,"help")}
      ${fe(t?"Sound: off":"Sound: on","Tap to switch",t?"🔇":"🔊",!1,"mute")}
      ${fe("Save now","Also saves every time you sleep","",!1,"save")}
      ${fe("Main menu","New game, change look","",!1,"title")}
      <button class="ghost" id="xClose">Back to uni</button>`);e.querySelector("#xClose").onclick=()=>this.close(),this.bind(e,".opt",n=>{n==="mute"&&(this.hooks.toggleMute(),this.showMenu()),n==="save"&&(this.game.save(),this.close()),n==="title"&&(this.game.save(!0),location.reload())})}showDayReport(t){const e=(i,r,a,o)=>{const c=o?t[r]:Math.round(t[r]);if(!c)return`<tr><td>${i}</td><td class="amt" style="color:var(--muted)">no change</td></tr>`;const l=c>0===a;return`<tr><td>${i}</td><td class="amt ${l?"pos":"negc"}">${c>0?"+":""}${o?Ot(c):c}</td></tr>`},n=this.open(`<h2>Day ${t.day} wrap-up</h2><p class="sub">${t.weekday}</p>
      <table class="ledger">${e("Money","money",!0,!0)}${e("Grades","grades",!0)}${e("Rep","rep",!0)}${e("Stress","stress",!1)}${t.heat?e("Heat","heat",!1):""}</table>
      <p class="sub" style="margin-top:12px">${t.did.length?"You did: "+ge(t.did.join(", ")):"You did nothing much. Tomorrow's a new day."}</p>
      ${t.missions?`<p style="color:var(--gold);font-weight:800">Missions completed: ${t.missions}</p>`:""}
      <button class="primary" id="xClose">New day</button>`);n.querySelector("#xClose").onclick=()=>{this.close(),this.pendingTerm&&this.showTermReport()}}showTermReport(){const t=this.pendingTerm;if(this.pendingTerm=null,!t)return;const e=t.marks.map(i=>`<tr><td>${ge(i.title)}</td><td class="amt ${i.mark>=40?"pos":"negc"}">${i.mark}%</td></tr>`).join(""),n=this.open(`<h2>Term ${t.term} results</h2><p class="sub">Average <b>${t.avg}%</b> · <b style="color:var(--gold)">${ge(t.cls)}</b> · attendance ${t.attendance}%</p>
      <table class="ledger">${e||"<tr><td>No marks this term. Hand in your coursework!</td></tr>"}</table>
      <p class="sub" style="margin-top:12px">A new term starts today and your next student loan has landed.</p>
      <button class="primary" id="xClose">Start term ${t.term+1}</button>`);n.querySelector("#xClose").onclick=()=>{this.close(),this.pendingYear&&this.showYearReport()}}showYearReport(){const t=this.pendingYear;if(this.pendingYear=null,!t)return;const e=(i,r)=>`<tr><td>${i}</td><td class="amt">${r}</td></tr>`,n=this.open(`<div class="logo" style="font-family:'Archivo Black';font-size:44px;text-align:center;line-height:1">YEAR ${t.year}<br>COMPLETE</div>
      <p class="sub" style="text-align:center;margin-top:10px">You survived year ${t.year} of uni. Here's how it went.</p>
      <table class="ledger">
        ${e("Year average",`${t.avg}% · <span style="color:var(--gold)">${ge(t.cls)}</span>`)}
        ${e("Net worth",Ot(t.worth))}
        ${e("Rep",Math.round(t.rep))}
        ${e("Businesses owned",t.businesses)}
        ${e("Friends",t.friends)}
        ${e("Relationship",t.partner?"❤️ "+ge(t.partner):"Single")}
        ${e("DEGESH fits",t.outfits)}
        ${e("Missions done",t.missions)}
      </table>
      <p class="sub" style="margin-top:12px">Screenshot this and flex it. Year ${t.year+1} starts now: same campus, bigger goals.</p>
      <button class="primary" id="xClose">Start year ${t.year+1}</button>`,{dismiss:!1});n.querySelector("#xClose").onclick=()=>this.close()}showCard(t,e){const n=this.hooks.cardInfo();let i=0;for(const l of n.name)i=(i*31+l.charCodeAt(0))%1e5;const r=`FU${String(26e6+i*7).slice(0,8)}`,a=this.open(`
      <div class="idcard" id="idcard">
        <div class="top"><b>FRESHERS UNIVERSITY</b><span>STUDENT</span></div>
        <div class="mid"><div class="photo" style="background:${n.look.skin}"><i style="background:${n.look.hair}"></i></div>
          <div class="who"><b>${ge(n.name)}</b><small>Student no. ${r}</small><small>Valid until 07/2029</small></div></div>
        <div class="nfc">))))</div>
      </div>
      <div class="lec-k" style="margin-bottom:8px">${ge(t.title||"Card reader")}</div>
      <div class="reader" id="reader"><span class="light"></span><span id="readerText">Tap your card on the reader</span></div>
      <button class="primary" id="tapCard">💳 Tap card</button>
      <button class="ghost" id="xClose">Not now</button>`,{cls:"cardsheet"}),o=l=>{this.close(),e(l)},c=()=>{a.querySelector("#tapCard").disabled=!0,a.querySelector("#idcard").classList.add("tapping"),setTimeout(()=>{var u,d,f,v;const l=a.querySelector("#reader");if(n.lost){l.classList.add("bad"),a.querySelector("#readerText").textContent="CARD BLOCKED: reported lost. Replace it at Student Services (£10).",(d=(u=this.hooks).beep)==null||d.call(u,!1);const _=a.querySelector("#tapCard");_.disabled=!1,_.textContent="OK",_.onclick=()=>o(!1);return}const h=t.onTap?t.onTap():{ok:!0,text:"ACCESS GRANTED ✓"};if(l.classList.add(h.ok?"ok":"bad"),a.querySelector("#readerText").textContent=h.text,(v=(f=this.hooks).beep)==null||v.call(f,h.ok),h.ok)setTimeout(()=>o(!0),1100);else{const _=a.querySelector("#tapCard");_.disabled=!1,_.textContent="OK",_.onclick=()=>o(!1)}},550)};a.querySelector("#tapCard").onclick=c,a.querySelector("#idcard").onclick=c,a.querySelector("#xClose").onclick=()=>o(!1)}showLecture(t,e){let n=0,i=null;const r=t.a.map((c,l)=>({t:c,right:l===0})).sort(()=>Math.random()-.5),a=()=>{if(clearTimeout(i),n>=t.slides.length)return o();t.onSlide(t.slides[n]);const c=this.open(`<div class="lec-k">${ge(t.module)} · slide ${n+1}/${t.slides.length}</div>
        <div class="lec-t">${ge(t.slides[n])}</div>
        <div class="lec-dots">${t.slides.map((l,h)=>`<i class="${h<=n?"on":""}"></i>`).join("")}</div>
        <button class="primary" id="lNext">${n<t.slides.length-1?"Next slide ›":"Question time ›"}</button>`,{dismiss:!1,cls:"lecsheet"});c.classList.add("lecwrap"),c.querySelector("#lNext").onclick=()=>{n++,a()},i=setTimeout(()=>{n++,a()},4500)},o=()=>{t.onSlide("Quick question!");const c=this.open(`<div class="lec-k">${ge(t.module)} · quick question</div>
        <div class="lec-t">${ge(t.q)}</div>
        ${r.map((l,h)=>`<button class="opt" data-id="${h}"><span style="flex:1"><div class="l">${ge(l.t)}</div></span></button>`).join("")}`,{dismiss:!1,cls:"lecsheet"});c.classList.add("lecwrap"),this.bind(c,".opt",l=>{const h=r[Number(l)].right,u=this.open(`<div class="lec-k">${ge(t.module)}</div>
          <div class="lec-t">${h?"✅ Correct!":"❌ Not quite"}</div>
          <p class="sub" style="text-align:center">${h?"Bonus Grades +2.":`The answer was: ${ge(t.a[0])}`} The lecture wraps up.</p>
          <button class="primary" id="lDone">Finish lecture (2h)</button>`,{dismiss:!1,cls:"lecsheet"});u.classList.add("lecwrap"),u.querySelector("#lDone").onclick=()=>{this.close(),e(h)}})};a()}showBarber(){const t=this.game,e={...this.hooks.getLook()},n=()=>{const i=this.open(`<h2>Barber</h2><p class="sub">Fresh cut, ${Ot(as)}. Takes 1.5 hours with the bus.</p>
        <label class="k">Hair style</label>
        <div class="row">${Gc.map((r,a)=>`<button class="chip ${e.hairStyle===a?"on":""}" data-id="${a}" data-k="style">${r}</button>`).join("")}</div>
        <label class="k">Hair colour</label>
        <div class="row">${Pi.map((r,a)=>`<button class="swatch ${e.hair===r?"on":""}" data-id="${a}" data-k="hair" style="background:${r}"></button>`).join("")}</div>
        <button class="primary" id="bGo" ${t.canAfford(as)?"":"disabled"}>Get the cut · ${Ot(as)}</button>
        <button class="ghost" id="xClose">Not today</button>`);i.style.placeItems="center start",i.style.background="rgba(5,9,26,0.25)",this.bind(i,"[data-k]",(r,a)=>{a.dataset.k==="style"&&(e.hairStyle=Number(r)),a.dataset.k==="hair"&&(e.hair=Pi[Number(r)]),this.hooks.previewLook(e),n()}),i.querySelector("#bGo").onclick=()=>{t.barber(e)&&this.close()},i.querySelector("#xClose").onclick=()=>{this.hooks.previewLook(this.hooks.getLook()),this.openPlace(Os)}};this.hooks.previewLook(e),n()}showGameOver(){this.open('<h2>Kicked out</h2><p class="sub">Your grades hit zero. Uni is over... for this run.</p><button class="primary" id="xNew">Start again</button>',{dismiss:!1}).querySelector("#xNew").onclick=()=>{this.game.wipe(),location.reload()}}showChat(t){Xt("chat").classList.remove("hidden"),Xt("chatForm").onsubmit=e=>{e.preventDefault();const n=Xt("chatInput").value.trim();n&&t(n),Xt("chatInput").value="",Xt("chatInput").blur()}}addChat(t,e,n=!1){var a,o;this.campusLog.push({name:t,text:e,me:n}),this.campusLog.length>60&&this.campusLog.shift(),(o=(a=this.hooks).onCampus)==null||o.call(a);const i=Xt("chatLog"),r=document.createElement("div");for(r.innerHTML=`<b>${ge(t)}:</b> ${ge(e)}`,i.appendChild(r);i.children.length>40;)i.firstChild.remove();i.scrollTop=i.scrollHeight}setOnline(t,e){Xt("online").classList.toggle("live",t),Xt("onlineText").textContent=t?`${e} online`:"Offline (single-player)"}}function fe(s,t,e,n,i,r){const a=r?`<span class="swatch" style="background:${r};width:28px;height:28px;border-radius:8px;flex:none"></span>`:"";return`<button class="opt" data-id="${i}" ${n?"disabled":""}>${a}<span style="flex:1"><div class="l">${ge(s)}</div><div class="d">${ge(t||"")}</div></span><span class="r">${ge(e||"")}</span></button>`}function Uv(s){const t=s.stats||{},e=[];return t.grades&&e.push(`Grades ${t.grades>0?"+":""}${t.grades}`),t.rep&&e.push(`Rep ${t.rep>0?"+":""}${t.rep}`),t.energy&&e.push(`Energy ${t.energy>0?"+":""}${t.energy}`),t.stress&&e.push(`Stress ${t.stress>0?"+":""}${t.stress}`),t.heat&&e.push(`Heat +${t.heat}`),s.fail&&e.push(`${Math.round(s.fail.chance*100)}% risk`),e.join(" · ")}const Nv="modulepreload",kv=function(s,t){return new URL(s,t).href},rh={},Fv=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=Promise.allSettled(e.map(l=>{if(l=kv(l,n),l in rh)return;rh[l]=!0;const h=l.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const _=a[v];if(_.href===l&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":Nv,h||(f.as="script"),f.crossOrigin="",f.href=l,c&&f.setAttribute("nonce",c),document.head.appendChild(f),h)return new Promise((v,_)=>{f.addEventListener("load",v),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},Ov=.2;class Bv{constructor(t,e){this.scene=t,this.ui=e,this.others=new Map,this.players=new Map,this.stats=new Map,this.handlers={},this.live=!1,this.id=Math.random().toString(36).slice(2,10),this.sendTimer=0,this.last=null}async connect(t){this.profile=t;let e=null;try{const n=await fetch("./config.json",{cache:"no-store"});n.ok&&(e=await n.json())}catch{}if(!e||!e.supabaseUrl||!e.supabaseAnonKey){this.ui.setOnline(!1);return}try{const{createClient:n}=await Fv(async()=>{const{createClient:r}=await import("./index-B5W6PeoS.js");return{createClient:r}},[],import.meta.url),i=n(e.supabaseUrl,e.supabaseAnonKey,{realtime:{params:{eventsPerSecond:20}}});this.channel=i.channel(e.room||"freshers-campus",{config:{presence:{key:this.id},broadcast:{self:!1}}}),this.channel.on("presence",{event:"sync"},()=>this.syncPresence()),this.channel.on("broadcast",{event:"pos"},({payload:r})=>this.onPos(r)),this.channel.on("broadcast",{event:"chat"},({payload:r})=>this.onChat(r)),this.channel.on("broadcast",{event:"look"},({payload:r})=>this.onLook(r)),this.channel.on("broadcast",{event:"dm"},({payload:r})=>{var a,o;r.to===this.id&&((o=(a=this.handlers).onDM)==null||o.call(a,r))}),this.channel.on("broadcast",{event:"post"},({payload:r})=>{var a,o;return(o=(a=this.handlers).onPost)==null?void 0:o.call(a,r)}),this.channel.subscribe(async r=>{r==="SUBSCRIBED"?(await this.channel.track({name:t.name,look:t.look,stats:this.myStats||null}),this.live=!0,this.ui.showChat(a=>this.sendChat(a)),this.syncPresence()):(r==="CHANNEL_ERROR"||r==="TIMED_OUT"||r==="CLOSED")&&(this.live=!1,this.ui.setOnline(!1))})}catch(n){console.warn("[Freshers] online mode unavailable",n),this.ui.setOnline(!1)}}syncPresence(){var n,i;const t=this.channel.presenceState(),e=new Set(Object.keys(t).filter(r=>r!==this.id));this.players.clear(),this.stats.clear();for(const r of e){const a=t[r][t[r].length-1];this.players.set(r,a.name),this.stats.set(r,a.stats||null),this.others.has(r)||this.spawn(r,a.name,a.look)}(i=(n=this.handlers).onPlayers)==null||i.call(n);for(const r of[...this.others.keys()])e.has(r)||this.despawn(r);this.ui.setOnline(!0,e.size+1)}spawn(t,e,n){const i=oa(n);i.visible=!1;const r=Ks(e,{size:28});r.position.y=2.4,i.add(r),this.scene.add(i),this.others.set(t,{char:i,label:r,name:e,look:n,target:null,speed:0})}despawn(t){const e=this.others.get(t);e&&(this.scene.remove(e.char),this.others.delete(t))}onPos(t){this.others.has(t.id)||this.spawn(t.id,t.name||"Fresher",t.look||{});const e=this.others.get(t.id);e.char.visible||(e.char.position.set(t.x,0,t.z),e.char.visible=!0),e.target=new C(t.x,0,t.z),e.yaw=t.r}onLook(t){const e=this.others.get(t.id);e&&(e.look=t.look,e.char.setLook(t.look))}onChat(t){this.ui.addChat(t.name,t.text);const e=this.others.get(t.id);e&&this.bubble(e.char,`${t.name}: ${t.text}`)}bubble(t,e){t.userData.bubble&&t.remove(t.userData.bubble);const n=Ks(e,{bg:"rgba(255,255,255,0.92)",fg:"#111",size:30,maxWidth:420});n.position.y=3,t.add(n),t.userData.bubble=n,clearTimeout(t.userData.bubbleTimer),t.userData.bubbleTimer=setTimeout(()=>{t.remove(n),t.userData.bubble===n&&(t.userData.bubble=null)},6e3)}sendChat(t){if(!this.live)return;const e={id:this.id,name:this.profile.name,text:t.slice(0,120)};this.channel.send({type:"broadcast",event:"chat",payload:e}),this.ui.addChat(this.profile.name,e.text,!0),this.playerChar&&this.bubble(this.playerChar,`${this.profile.name}: ${e.text}`)}updateStats(t){const e=JSON.stringify(t);e!==this.lastStats&&(this.lastStats=e,this.myStats=t,this.live&&this.channel.track({name:this.profile.name,look:this.profile.look,stats:t}))}sendDM(t,e){return this.live?(this.channel.send({type:"broadcast",event:"dm",payload:{id:this.id,to:t,name:this.profile.name,text:e.slice(0,200)}}),!0):!1}sendPost(t){this.live&&this.channel.send({type:"broadcast",event:"post",payload:{id:this.id,...t}})}sendLook(t){this.profile.look=t,this.live&&this.channel.send({type:"broadcast",event:"look",payload:{id:this.id,look:t}})}update(t,e){this.playerChar=e;for(const r of this.others.values()){if(!r.target)continue;const a=r.char.position,o=a.distanceTo(r.target),c=Math.min(o,Math.max(4,o*4)*t);o>15?a.copy(r.target):o>.01&&a.add(r.target.clone().sub(a).setLength(c)),r.yaw!==void 0&&(r.char.rotation.y=js(r.char.rotation.y,r.yaw,Math.min(1,t*10))),r.char.animate(t,o>.05?Math.min(8,o/Math.max(t,.016)):0)}if(!this.live)return;this.sendTimer-=t;const n=e.position,i=!this.last||Math.abs(this.last.x-n.x)>.05||Math.abs(this.last.z-n.z)>.05;this.sendTimer<=0&&(i||this.sendTimer<-3)&&(this.sendTimer=Ov,this.last={x:n.x,z:n.z},this.channel.send({type:"broadcast",event:"pos",payload:{id:this.id,name:this.profile.name,look:this.profile.look,x:+n.x.toFixed(2),z:+n.z.toFixed(2),r:+e.rotation.y.toFixed(2)}}))}}const Et=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ah=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],zv=[{id:"messages",name:"Messages",ic:"💬",bg:"linear-gradient(135deg,#3a8bff,#2747ff)"},{id:"calls",name:"Calls",ic:"📞",bg:"linear-gradient(135deg,#5ef08f,#16a34a)"},{id:"friends",name:"Friends",ic:"👥",bg:"linear-gradient(135deg,#46e09a,#1f9d63)"},{id:"uni",name:"Uni",ic:"🎓",bg:"linear-gradient(135deg,#a77bff,#6a3fd1)"},{id:"timetable",name:"Timetable",ic:"📅",bg:"linear-gradient(135deg,#ffb36b,#ff7a2f)"},{id:"gram",name:"Campusgram",ic:"📸",bg:"linear-gradient(135deg,#ffcf3d,#ff4f7b 55%,#8a3dff)"},{id:"bank",name:"Bank",ic:"💷",bg:"linear-gradient(135deg,#2fbf7f,#0f6b45)"},{id:"jobs",name:"Jobs",ic:"💼",bg:"linear-gradient(135deg,#ffd76b,#d99a14)"},{id:"map",name:"Map",ic:"🗺️",bg:"linear-gradient(135deg,#69c2ff,#2d7fd9)"},{id:"ranks",name:"Leaderboard",ic:"🏆",bg:"linear-gradient(135deg,#ffe08a,#e0a400)"},{id:"missions",name:"Missions",ic:"🎯",bg:"linear-gradient(135deg,#ff6b6b,#c8102e)"},{id:"settings",name:"Settings",ic:"⚙️",bg:"linear-gradient(135deg,#8a93a6,#4a5266)"}];class Hv{constructor(t,e,n){this.game=t,this.ui=e,this.hooks=n,this.view=null,this.live=new Map,t.on("msg",(i,r)=>{if(r==="me")return this.badge();if(this.isOpen()&&this.view.app==="chat"&&this.view.arg===i)t.s.threads[i].unread=0,this.refresh();else{const o=t.s.threads[i],c=o==null?void 0:o.msgs[o.msgs.length-1];e.toast(`📱 ${r}: ${(c==null?void 0:c.text)||""}`,"msg"),this.isOpen()&&["home","messages","friends"].includes(this.view.app)&&this.refresh()}this.badge()}),t.on("feed",()=>{this.isOpen()&&this.view.app==="gram"&&this.refresh()})}isOpen(){return!!document.querySelector(".sheet.phone")&&!!this.view}receiveDM(t){const e="p:"+t.id,n=this.live.get(e)||{name:t.name,msgs:[],unread:0};n.name=t.name,n.msgs.push({from:t.name,text:t.text,time:this.game.timeText}),this.live.set(e,n),this.isOpen()&&this.view.app==="chat"&&this.view.arg===e?this.refresh():(n.unread++,this.ui.toast(`📱 ${t.name} (online): ${t.text}`,"msg"),this.isOpen()&&this.refresh()),this.badge()}onCampus(){this.isOpen()&&this.view.app==="chat"&&this.view.arg==="campus"&&this.refresh()}onPlayers(){this.isOpen()&&["messages","friends"].includes(this.view.app)&&this.refresh()}unreadCount(){let t=this.game.state?this.game.unread:0;for(const e of this.live.values())t+=e.unread;return t}badge(){const t=document.getElementById("phoneBadge");if(!t)return;const e=this.unreadCount();t.textContent=e>9?"9+":e,t.classList.toggle("hidden",!e)}open(t="home",e=null){if(t.startsWith("chat:")&&(e=t.slice(5),t="chat"),t==="partner"&&(this.game.s.partner?(t="chat",e="partner"):t="friends"),t==="missions")return this.view=null,this.ui.showMissions();if(t==="settings")return this.view=null,this.ui.showMenu();this.view={app:t,arg:e},this.render()}refresh(){this.isOpen()&&this.render(!0)}incoming(t){var e,n;if(!this.game.s.gameOver&&!(t==="partner"&&!this.game.s.partner)){if(this.ui.sheetOpen||this.game.paused){t==="mum"?this.game.message("mum","Mum","📞 Missed call. Call me back when you can!"):this.game.message("partner",this.game.s.partner.name,"📞 Missed call. Call me later?");return}this.view={app:"ringing",arg:t},this.render(),(n=(e=this.hooks).ring)==null||n.call(e)}}close(){this.view=null,this.ui.close()}render(t=!1){var f,v,_,m,p;const e=this.game,n=this.view,i=t?(f=document.querySelector(".phone .ph-input input"))==null?void 0:f.value:"",r=t&&((_=(v=document.activeElement)==null?void 0:v.closest)==null?void 0:_.call(v,".ph-input")),a=t?(m=document.querySelector(".phone .ph-body"))==null?void 0:m.scrollTop:0,o=((p=this[`app_${n.app}`])==null?void 0:p.call(this,n.arg))||{title:"Phone",html:""},c=n.app==="home"?"":`<div class="ph-top"><button class="ph-back" data-act="back">‹</button><b>${Et(o.title)}</b>${o.sub?`<small>${Et(o.sub)}</small>`:""}</div>`,l=`
      <div class="ph-status"><span>${e.timeText}</span><span class="ph-notch"></span><span>Day ${e.s.day} · 📶 🔋<button class="ph-x" data-act="close" aria-label="Close phone">✕</button></span></div>
      ${c}
      <div class="ph-body ${n.app==="home"?"home":""} ${n.app==="chat"?"chatbody":""}">${o.html}</div>
      ${o.foot?`<div class="ph-foot">${o.foot}</div>`:""}
      <button class="ph-home" data-act="home" aria-label="Home"></button>`,h=this.ui.open(l,{cls:"phone"});h.classList.add("phone-wrap"),h.querySelectorAll("[data-act]").forEach(M=>M.addEventListener("click",S=>{S.preventDefault(),this.act(M.dataset.act,M)}));const u=h.querySelector(".ph-input");if(u){const M=u.querySelector("input");i&&(M.value=i),r&&M.focus(),u.addEventListener("submit",S=>{S.preventDefault();const w=M.value.trim();w&&(M.value="",this.send(w))})}const d=h.querySelector(".ph-body");n.app==="chat"?d.scrollTop=d.scrollHeight:t&&(d.scrollTop=a),this.badge()}act(t,e){var o,c;const n=this.game,[i,...r]=t.split(":"),a=r.join(":");if(i==="close")return this.close();if(i==="home")return this.view.app==="home"?this.close():this.open("home");if(i==="back")return this.open(this.view.app==="chat"?this.view.from||"messages":"home");if(i==="app")return this.open(a);if(i==="chat"){const l=this.view.app;this.open("chat",a),this.view.from=l;return}if(i==="reply")return n.reply(this.view.arg,a),this.refresh();if(i==="go"){const l=a==="bus"||a==="town"?ce.find(h=>h.id==="bus"):ce.find(h=>h.id===a);this.close(),this.hooks.goTo(l);return}if(i==="submit")return n.submit(a),this.refresh();if(i==="post"){const l=n.postSelfie(this.hooks.nearestPlaceId());return l&&((c=(o=this.hooks).onPost)==null||c.call(o,l)),this.refresh()}if(i==="wear")return this.close(),this.ui.showWardrobe();if(i==="call"){const l=n.startCall(a);return l?(this.call={id:a,lines:[{from:"them",text:l}],said:new Set},this.view={app:"call",arg:a},this.render()):this.refresh()}if(i==="answer"){const l=this.view.arg;n.s.flags["call_"+l]=-1;const h=n.startCall(l);return this.call={id:l,lines:[{from:"them",text:h||"Hello?"}],said:new Set},l==="mum"&&(n.change("stress",-6,!0),n.emit("changed")),this.view={app:"call",arg:l},this.render()}if(i==="decline")return this.view.arg==="mum"?n.message("mum","Mum","You did not pick up. Call me back o!"):n.s.partner&&n.message("partner",n.s.partner.name,"Missed you. Call me later?"),this.close();if(i==="say"){const l=this.call,h=(n.callTopics(l.id).find(u=>u.id===a)||{}).text;return l.said.add(a),l.lines.push({from:"me",text:h}),l.lines.push({from:"them",text:n.callSay(l.id,a)}),a==="date"?(this.call=null,this.open("chat","partner")):this.render()}if(i==="hangup")return this.call=null,this.open("calls");if(i==="askout")return n.askOut(a),this.refresh();if(i==="date")return n.goOnDate(a)?this.close():this.refresh();if(i==="breakup")return n.breakUp(),this.open("friends");if(i==="rank")return this.rankBy=a,this.refresh()}send(t){const e=this.view.arg;if(e==="campus")return this.hooks.sendCampus(t),this.refresh();if(e.startsWith("p:")){const n=this.hooks.net(),i=this.live.get(e);if(!(n!=null&&n.sendDM(e.slice(2),t))){this.ui.toast("You're offline. Messages to players need a connection.","bad");return}i.msgs.push({from:"me",text:t,time:this.game.timeText}),this.refresh()}}app_home(){const t=this.game,e=t.openAssignments().filter(r=>t.assignState(r).work>=r.work||r.due-t.dayInTerm<=2).length,n={messages:this.unreadCount(),uni:e},i=t.examWeek?" · EXAM WEEK":"";return{title:"Home",html:`<div class="ph-clock">${t.timeText}</div>
        <div class="ph-date">${t.weekday} · Term ${t.term}, week ${t.weekInTerm} of 4${i}</div>
        <div class="ph-apps">${zv.map(r=>`<button class="ph-app" data-act="app:${r.id}"><span class="ic" style="background:${r.bg}">${r.ic}${n[r.id]?`<i class="badge">${n[r.id]}</i>`:""}</span>${r.name}</button>`).join("")}</div>`}}app_messages(){var o;const t=this.game,e=this.hooks.net(),n=Object.entries(t.s.threads).map(([c,l])=>({id:c,th:l,last:l.msgs[l.msgs.length-1]})).sort((c,l)=>(l.last?l.last.day*100+parseFloat(l.last.time):0)-(c.last?c.last.day*100+parseFloat(c.last.time):0)),i=(c,l,h,u,d,f="")=>`<button class="ph-row" data-act="${c}"><span class="av">${l}</span><span class="tx"><b>${Et(h)}</b><small>${Et(u||"")}</small></span>${d?`<i class="badge">${d}</i>`:f}</button>`,r=e==null?void 0:e.live;let a=i("chat:campus","🌍","Campus chat",r?`${e.players.size+1} online now · everyone on campus`:"Offline: online chat needs a connection",0);for(const c of n){const l=Ur(c.id,t);a+=i("chat:"+c.id,l.icon,l.name,c.last?(c.last.from==="me"?"You: ":"")+c.last.text:"",c.th.unread)}for(const[c,l]of this.live)a+=i("chat:"+c,"🟢",l.name+" (online)",(o=l.msgs[l.msgs.length-1])==null?void 0:o.text,l.unread);if(r&&e.players.size){a+='<div class="ph-h">Online now</div>';for(const[c,l]of e.players)this.live.has("p:"+c)||(a+=i("chat:p:"+c,"🟢",l,"Real player · tap to message",0,'<span class="ph-pill">Message</span>'))}return{title:"Messages",html:a}}app_chat(t){var l,h;const e=this.game;let n,i,r="",a="";if(t==="campus"){n="Campus chat";const u=this.hooks.net();a=u!=null&&u.live?`${u.players.size+1} online`:"Offline",i=this.ui.campusLog.map(d=>({from:d.me?"me":d.name,text:d.text})),r=u!=null&&u.live?oh("Message everyone on campus"):'<p class="ph-note">Online chat needs a connection.</p>'}else if(t.startsWith("p:")){const u=this.live.get(t)||{name:((l=this.hooks.net())==null?void 0:l.players.get(t.slice(2)))||"Player",msgs:[],unread:0};this.live.set(t,u),u.unread=0,n=u.name,a="Real player · online",i=u.msgs,r=oh(`Message ${u.name}`)}else{const u=(h=e.s.threads)[t]||(h[t]={msgs:[],unread:0});u.unread=0,n=Ur(t,e).name,i=u.msgs,t.startsWith("f:")&&(a=so(e.s.friends[t.slice(2)]||0));const f=e.replies(t);t==="uni"?r='<button class="ph-pill big" data-act="app:uni">Open the Uni app</button>':t==="partner"&&e.s.partner?(a=`Together · bond ${e.s.partner.bond}`,r=`<div class="ph-h" style="margin-top:0">Plan a date</div><div class="ph-chips">${Qh.map(v=>{const _=e.dateBlocked(v);return`<button class="ph-chip" data-act="date:${v.id}" ${_?"disabled":""} title="${Et(_||"")}">${Et(v.name)} · ${Ot(v.cost)}</button>`}).join("")}</div>`):f.length&&(r=`<div class="ph-chips">${f.map(v=>`<button class="ph-chip" data-act="reply:${v.id}" ${v.used?"disabled":""}>${Et(v.text)}${v.used?" ✓":""}</button>`).join("")}</div>`)}const o=t==="flat"||t==="campus",c=`<div class="msgs">${i.length?i.map(u=>`<div class="bub ${u.from==="me"?"me":"them"}">${o&&u.from!=="me"?`<b>${Et(u.from)}</b>`:""}${Et(u.text)}${u.time?`<small>${Et(u.time)}</small>`:""}</div>`).join(""):'<p class="ph-note">No messages yet. Say hi!</p>'}</div>`;return this.badge(),{title:n,sub:a,html:c,foot:r}}app_friends(){var r;const t=this.game,e=this.hooks.net(),n=Object.entries(t.s.friends).sort((a,o)=>o[1]-a[1]);let i="";if(t.s.partner){const a=t.s.partner;i+=`<div class="ph-love"><span class="av">❤️</span><span class="tx"><b>${Et(a.name)}</b><small>Together since day ${a.since} · bond ${a.bond}/100. Keep in touch or it fades.</small><span class="lv"><i style="width:${a.bond}%;background:#ff4f7b"></i></span></span><button class="ph-pill" data-act="chat:partner">Text</button></div>
        <button class="ph-link" data-act="breakup">Break up</button>`}i+=n.length?"":'<p class="ph-note">Tap students walking around campus to chat. Everyone you meet shows up here, and you can text them.</p>';for(const[a,o]of n){if(a===((r=t.s.partner)==null?void 0:r.name))continue;const c=!t.s.partner&&o>=60;i+=`<div class="ph-row"><span class="av">${Et(a[0])}</span><button class="tx" data-act="chat:f:${Et(a)}" style="background:none;text-align:left"><b>${Et(a)}</b><small>${so(o)}</small><span class="lv"><i style="width:${o}%"></i></span></button>${c?`<button class="ph-pill pink" data-act="askout:${Et(a)}" ${t.askOutBlocked(a)?"disabled":""}>❤️ Ask out</button>`:""}<button class="ph-pill" data-act="chat:f:${Et(a)}">Text</button></div>`}if(e!=null&&e.live&&e.players.size){i+='<div class="ph-h">Real players online</div>';for(const[a,o]of e.players)i+=`<button class="ph-row" data-act="chat:p:${a}"><span class="av">🟢</span><span class="tx"><b>${Et(o)}</b><small>On campus right now</small></span><span class="ph-pill">Message</span></button>`}return i+='<p class="ph-note">Chat in person, text and call to get closer. Mates (30+) share notes, close friends (50+) lend money, and at 60+ you can ask them out.</p>',{title:"Friends",sub:`${n.length} friends`,html:i}}app_uni(){var c;const t=this.game,e=t.s,n=t.dayInTerm,i=t.uniAverage,r=e.uni.held?Math.round(e.uni.attended/e.uni.held*100):100;let a=`<div class="ph-cards">
      <div class="ph-card"><small>Term ${t.term} · week ${t.weekInTerm}</small><b>${t.examWeek?"Exam week":`Day ${n} of 28`}</b></div>
      <div class="ph-card"><small>Average</small><b>${i===null?"–":`${i}% · ${Bn(i)}`}</b></div>
      <div class="ph-card"><small>Attendance</small><b>${r}%</b></div></div>`;a+='<div class="ph-h">Coursework</div>';for(const l of Gr){const h=t.assignState(l);let u,d="";if(h.done)u=h.mark===0?'<span class="neg">Missed · 0%</span>':`<span class="pos">Submitted · ${h.mark}% (${Bn(h.mark)})</span>`;else if(n<l.set)u=`Set on ${t.dayLabel(l.set)}`;else{const f=l.due-n;u=`Due ${t.dayLabel(l.due)} 23:59 · ${Math.min(h.work,l.work)}/${l.work} sessions${f<=2?` · <span class="neg">${f===0?"due today":f+" days left"}</span>`:""}`,d=h.work>=l.work?`<button class="ph-pill gold" data-act="submit:${l.id}">Submit</button>`:'<button class="ph-pill" data-act="go:library">Library</button>'}a+=`<div class="ph-row static"><span class="av">📝</span><span class="tx"><b>${Et(l.title)}</b><small>${Et(l.module)} · ${u}</small></span>${d}</div>`}a+='<div class="ph-h">Exams · week 4, Sports Hall</div>';for(const l of ps){const h=e.uni.assign[t.examKey(l)],u=h?h.mark===0?'<span class="neg">Missed · 0%</span>':h.mark==null?"In progress":`<span class="pos">${h.mark}% (${Bn(h.mark)})</span>`:`${ah[l.wd-1]} ${l.start}:00 · revision so far: ${e.uni.revision}`;a+=`<div class="ph-row static"><span class="av">🖊️</span><span class="tx"><b>${Et(l.module)}</b><small>${u}</small></span>${!h&&t.examWeek?'<button class="ph-pill" data-act="go:sports">Go</button>':""}</div>`}a+='<div class="ph-h">Lecture register</div>';const o=Object.values(e.uni.register||{}).slice(-6).reverse();return a+=o.length?o.map(l=>`<div class="ph-line"><span>Day ${l.day} · ${Et(l.module)}</span><b class="${l.late?"neg":"pos"}">${Et(l.time)}${l.late?" late":" ✓"}</b></div>`).join(""):'<p class="ph-note">Tap your card on the green reader in the lecture theatre to register.</p>',a+='<div class="ph-h">Card log (tap in / out)</div>',a+=(e.uni.log||[]).slice(0,6).map(l=>`<div class="ph-line"><span>Day ${l.day} · ${Et(l.where)}</span><b>${Et(l.in)} → ${Et(l.out||"on site")}</b></div>`).join("")||'<p class="ph-note">No taps yet. Tap in at the Lecture Block or Library gates.</p>',(c=e.loans)!=null&&c.length&&(a+='<div class="ph-h">Library loans</div>',a+=e.loans.map(l=>{const h=Li.find(d=>d.id===l.id),u=l.due-e.day;return`<div class="ph-line"><span>${Et((h==null?void 0:h.title)||l.id)}</span><b class="${u<0?"neg":""}">${u<0?`${-u}d overdue`:`due day ${l.due}`}</b></div>`}).join("")),e.uni.marks.length&&(a+='<div class="ph-h">All marks</div>',a+=e.uni.marks.slice(-10).reverse().map(l=>`<div class="ph-line"><span>T${l.term} · ${Et(l.title)}</span><b>${l.mark}%</b></div>`).join("")),a+='<p class="ph-note">Do coursework sessions in the Library, then submit here before 23:59 on the deadline. Revision opens in week 3. Your term average decides your grade: 70+ First, 60+ 2:1, 50+ 2:2, 40+ Third.</p>',{title:"Uni Portal",sub:`Term ${t.term}`,html:a}}app_timetable(){const t=this.game;let e="";for(let n=1;n<=7;n++){const i=n===t.weekdayIndex,r=t.examWeek?ps.filter(a=>a.wd===n).map(a=>`<span class="slot exam">${a.start}:00 EXAM: ${Et(a.module)} · Sports Hall</span>`):fs.filter(a=>a.day===n).map(a=>{const o=t.s.attended[`${t.s.day-t.weekdayIndex+n}:${a.start}`];return`<span class="slot">${String(a.start).padStart(2,"0")}:00–${a.start+a.hours}:00 ${Et(a.module)} · Lecture Block${o?" ✓":""}</span>`});e+=`<div class="ph-day ${i?"today":""}"><b>${ah[n-1]}</b><div>${r.join("")||'<span class="slot free">Free</span>'}</div></div>`}return e+='<p class="ph-note">Miss a lecture and Grades drop. Week 4 of every term is exam week, with no lectures.</p>',{title:"Timetable",sub:`Week ${t.weekInTerm} of term ${t.term}`,html:e}}app_bank(){const t=this.game,e=t.s,n=e.ledger.slice(0,30).map(i=>`<div class="ph-line"><span>Day ${i.day} ${i.time} · ${Et(i.note)}</span><b class="${i.amount>=0?"pos":"neg"}">${i.amount>=0?"+":""}${Ot(i.amount)}</b></div>`).join("");return{title:"Bank",html:`<div class="ph-balance"><small>Current account</small><b class="${e.money<0?"neg":""}">${Ot(e.money)}</b><small>Overdraft up to £500 · rent ${Ot(Gn[e.housing].rent)} every Monday · businesses +${Ot(t.dailyIncome)}/day</small></div>
        <div class="ph-h">Transactions</div>${n||'<p class="ph-note">No transactions yet.</p>'}`}}app_jobs(){const t=this.game,e=Object.entries(li).filter(([,i])=>{var r,a;return((r=i.money)==null?void 0:r.type)==="JobWage"||((a=i.money)==null?void 0:a.type)==="HustleProfit"});let n="";for(const[i,r]of e){const a=ce.find(l=>l.actions.includes(i))||(Os.actions.includes(i)?{id:"bus",name:"Town (bus stop)"}:null),o=t.blocked(i),c=r.open?`${r.open[0]}:00–${r.open[1]===24?"00":r.open[1]}:00`:"";n+=`<button class="ph-row" data-act="go:${a==null?void 0:a.id}"><span class="av">💼</span><span class="tx"><b>${Et(r.name)}</b><small>${Et((a==null?void 0:a.name)||"")} · ${c}${o?" · "+Et(o):""}</small></span><span class="ph-pill gold">+${Ot(r.money.amount)}</span></button>`}return n+=`<div class="ph-h">Passive income</div><button class="ph-row" data-act="go:hub"><span class="av">🏢</span><span class="tx"><b>Your businesses</b><small>${t.s.businesses.length} owned · buy more at the Hustle Hub</small></span><span class="ph-pill gold">+${Ot(t.dailyIncome)}/day</span></button>`,{title:"Jobs",sub:"Tap a job to walk there",html:n}}app_map(){return{title:"Map",sub:"Tap to walk there",html:[...ce].sort((e,n)=>e.name.localeCompare(n.name)).map(e=>`<button class="ph-row" data-act="go:${e.id}"><span class="av" style="background:${e.colour}"></span><span class="tx"><b>${Et(e.name)}</b><small>${Et(e.blurb)}</small></span><span class="ph-pill">Go</span></button>`).join("")}}app_calls(){const t=this.game;let e='<div class="ph-h" style="margin-top:4px">Contacts</div>';for(const n of t.contacts()){const i=t.callBlocked(n.id),r=n.kind==="mum"?"Family":n.kind==="partner"?`Partner · bond ${t.s.partner.bond}`:so(n.level);e+=`<div class="ph-row"><span class="av">${n.kind==="mum"?"👩🏾":n.kind==="partner"?"❤️":Et(n.name[0])}</span><span class="tx"><b>${Et(n.name)}</b><small>${Et(i||r)}</small></span><button class="ph-pill green" data-act="call:${Et(n.id)}" ${i?"disabled":""}>📞 Call</button></div>`}return t.contacts().length<2&&(e+='<p class="ph-note">Chat to students on campus to add friends. You can call friends at 20+.</p>'),t.s.calls.length&&(e+='<div class="ph-h">Recent</div>',e+=t.s.calls.slice(0,8).map(n=>`<div class="ph-line"><span>${Et(Ur(n.who,t).name)}</span><b>Day ${n.day} ${Et(n.time)}</b></div>`).join("")),{title:"Calls",sub:"One call each a day",html:e}}app_ringing(t){var n;const e=t==="mum"?"Mum ❤️":((n=this.game.s.partner)==null?void 0:n.name)||"Unknown";return{title:"Incoming call",html:`<div class="ph-callscreen ringing"><div class="big-av">${t==="mum"?"👩🏾":"❤️"}</div><b>${Et(e)}</b><small>is calling…</small></div>`,foot:'<div class="ph-callbtns"><button class="ph-round red" data-act="decline">✕<small>Decline</small></button><button class="ph-round green" data-act="answer">📞<small>Answer</small></button></div>'}}app_call(t){const e=this.game,n=this.call;if(!n)return this.app_calls();const i=Ur(t,e).name,r=e.callTopics(t).filter(a=>!n.said.has(a.id));return{title:i,sub:"On a call",html:`<div class="ph-callscreen"><div class="big-av">${t==="mum"?"👩🏾":t==="partner"?"❤️":Et(i[0])}</div><b>${Et(i)}</b><small>${n.lines.length>1?"Connected":"Connected · say something"}</small></div>
        <div class="msgs">${n.lines.map(a=>`<div class="bub ${a.from==="me"?"me":"them"}">${Et(a.text)}</div>`).join("")}</div>`,foot:`<div class="ph-chips">${r.map(a=>`<button class="ph-chip" data-act="say:${a.id}">${Et(a.text)}</button>`).join("")}</div><button class="ph-pill big red" data-act="hangup" style="margin-top:8px">End call</button>`}}app_ranks(){const t=this.game,e=this.hooks.net(),n=this.rankBy||"worth",i=[{name:t.s.name+" (you)",me:!0,...t.myStats()},...t.rivals()];if(e!=null&&e.live)for(const[c,l]of e.stats)l&&i.push({name:(e.players.get(c)||"Player")+" 🟢",live:!0,...l});i.sort((c,l)=>(l[n]||0)-(c[n]||0));const r=c=>n==="worth"?Ot(c.worth):n==="rep"?`Rep ${c.rep}`:`${c.avg}%`,o=`<div class="ph-chips" style="margin-bottom:8px">${[["worth","Net worth"],["rep","Rep"],["avg","Grades"]].map(([c,l])=>`<button class="ph-chip ${n===c?"on":""}" data-act="rank:${c}">${l}</button>`).join("")}</div>`+i.slice(0,25).map((c,l)=>`<div class="ph-rank ${c.me?"me":""}"><span class="pos">${l<3?["🥇","🥈","🥉"][l]:l+1}</span><b>${Et(c.name)}</b><span class="val">${r(c)}</span></div>`).join("")+`<p class="ph-note">${e!=null&&e.live?"Real players online show with 🟢. ":""}Net worth is your money plus what your businesses are worth.</p>`;return{title:"Leaderboard",sub:e!=null&&e.live?`${e.players.size+1} online`:"Campus",html:o}}app_gram(){var a;const t=this.game,e=t.canPost(),n=this.hooks.nearestPlaceId(),i=((a=ce.find(o=>o.id===n))==null?void 0:a.name)||"campus";let r=`<button class="ph-post" data-act="post" ${e?"disabled":""}><span>📷</span><span><b>${e?"Posted today":"Post a selfie"}</b><small>${e?"Come back tomorrow":`At ${Et(i)} · better fits and more Rep = more likes`}</small></span></button>`;return r+=t.s.feed.map(o=>`<div class="ph-feed ${o.mine?"mine":""}"><div class="who"><span class="av">${Et(o.who[0]||"?")}</span><b>${Et(o.who)}</b><small>Day ${o.day} ${Et(o.time||"")}</small></div><div class="pic" style="background:${Gv(o.who+o.text)}">${Et(o.text)}</div><div class="likes">❤️ ${o.likes}</div></div>`).join("")||'<p class="ph-note">Nothing yet. New posts appear every morning.</p>',{title:"Campusgram",html:r}}}function Ur(s,t){return s==="partner"?{name:t!=null&&t.s.partner?`❤️ ${t.s.partner.name}`:"Ex",icon:"❤️"}:eh[s]?eh[s]:s.startsWith("f:")?{name:s.slice(2),icon:s[2]}:{name:s,icon:"💬"}}function so(s){return s>=60?`Close friend · ${s}`:s>=30?`Mate · ${s}`:`Acquaintance · ${s}`}function oh(s){return`<form class="ph-input"><input maxlength="200" placeholder="${Et(s)}" autocomplete="off" /><button>Send</button></form>`}function Gv(s){let t=0;for(const e of s)t=(t*31+e.charCodeAt(0))%360;return`linear-gradient(135deg, hsl(${t} 70% 45%), hsl(${(t+60)%360} 70% 30%))`}let Be=null,Di=!1;try{Di=localStorage.getItem("freshers_muted")==="1"}catch{}const Vv=()=>Di;function iu(){Di=!Di;try{localStorage.setItem("freshers_muted",Di?"1":"0")}catch{}}function la(){if(!Be)try{Be=new(window.AudioContext||window.webkitAudioContext)}catch{return}Be.state==="suspended"&&Be.resume()}function Si(s,{len:t=.09,type:e="sine",vol:n=.12,gap:i=0}={}){if(Di||!Be)return;let r=Be.currentTime;for(const a of s){const o=Be.createOscillator(),c=Be.createGain();o.type=e,Array.isArray(a)?(o.frequency.setValueAtTime(a[0],r),o.frequency.linearRampToValueAtTime(a[1],r+t)):o.frequency.value=a,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(n,r+.008),c.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(c).connect(Be.destination),o.start(r),o.stop(r+t+.02),r+=t+i}}function Wv(s=.05,t=.05){if(Di||!Be)return;const e=Math.floor(Be.sampleRate*s),n=Be.createBuffer(1,e,Be.sampleRate),i=n.getChannelData(0);let r=0;for(let c=0;c<e;c++)r+=(Math.random()*2-1-r)*.2,i[c]=r*(1-c/e);const a=Be.createBufferSource(),o=Be.createGain();o.gain.value=t,a.buffer=n,a.connect(o).connect(Be.destination),a.start()}const Ue={tap:()=>Si([[700,900]],{len:.05,vol:.05}),action:()=>Si([[880,1320]],{len:.09}),moneyIn:()=>Si([988,1319],{len:.07,type:"square",vol:.05}),moneyOut:()=>Si([[520,330]],{len:.14,type:"triangle",vol:.1}),notify:()=>Si([660],{len:.06,vol:.06}),bad:()=>Si([[300,200]],{len:.16,type:"sawtooth",vol:.04}),mission:()=>Si([523,659,784,1047],{len:.11,type:"square",vol:.05}),step:()=>Wv(.045,.06)},su="freshers_web_profile_v1",lh=5.2,ch=8.5,Yn=document.getElementById("scene"),Al=matchMedia("(pointer: coarse)").matches,Kn=new Bg({canvas:Yn,antialias:!Al,powerPreference:"high-performance"});Kn.setPixelRatio(Math.min(devicePixelRatio,Al?1.5:2));Kn.shadowMap.enabled=!0;Kn.shadowMap.type=ph;Kn.toneMapping=mh;Kn.toneMappingExposure=1.05;Kn.outputColorSpace=Ve;const Sn=new zg,Cn=new ln(45,1,.5,400),qn=new Sv(Sn),Q=new nu;function $v(){try{return JSON.parse(localStorage.getItem(su))}catch{return null}}function ru(s){try{localStorage.setItem(su,JSON.stringify(s))}catch{}}let ae=$v();const au={skin:Fi[1],hair:Pi[0],hairStyle:0};function bn(s,t=null){return{...s,...Q.outfitLook(t||Q.state||{outfit:"royal"})}}const lt=oa(bn((ae==null?void 0:ae.look)||au,{outfit:"royal"}));lt.position.set(Vc[0],0,Vc[1]);lt.rotation.y=Math.PI;Sn.add(lt);const nr=new Dv(Sn,qn);let Ns=null;const Vr=document.getElementById("ride");function ca(){var t;const s=Q.state&&!vt?Q.s.riding:null;Ns&&(lt.remove(Ns),Ns=null),s&&(Ns=yv(s),lt.add(Ns)),lt.riding=s,Vr.classList.toggle("hidden",!(Q.state&&((t=Q.s.vehicles)!=null&&t.length))),Vr.classList.toggle("on",!!s),Vr.innerHTML=`${s==="scooter"?"🛴":"🚲"}<small>${s?"Get off":"Ride"}</small>`}Vr.addEventListener("click",()=>{vt||Q.toggleRide()});Q.on("ride",()=>ca());let ks=null;function Xv(s){ks&&lt.remove(ks),ks=Ks(s,{size:28,bg:"rgba(255,207,61,0.9)",fg:"#1a1300"}),ks.position.y=2.45,lt.add(ks)}const ci=new wt(new aa(.35,.55,24),new rn({color:"#ffcf3d",transparent:!0,opacity:0,depthWrite:!1}));ci.rotation.x=-Math.PI/2;ci.position.y=.1;Sn.add(ci);const en=new wt(new bl(.55),new le({color:"#ffcf3d",emissive:"#ffb000",emissiveIntensity:.6}));en.visible=!1;Sn.add(en);let ye=null;const Me=new Iv(Q,{previewLook:s=>lt.setLook(bn(s)),goTo:(s,t)=>{s&&ha(s,t)},onActivity:s=>s==="Lecture"&&(vt==null?void 0:vt.id)==="lecture"?uu():!1,cardInfo:()=>({name:ae.name,look:ae.look,lost:!!Q.s.flags.lostCard}),beep:s=>s?Ue.moneyIn():Ue.bad(),tryOn:s=>{if(!s)return lt.setLook(bn(ae.look));const t={...Q.s};["track","hoodie","tee"].includes(s.cat||"track")?t.outfit=s.id:s.cat==="cap"?t.cap=s.id:t.shoes=s.id,lt.setLook(bn(ae.look,t))},isMuted:Vv,toggleMute:iu,onSheet:s=>{Ii=s,s&&(Re=[],un=null,yn=null)},openPhone:s=>sn.open(s||"home"),getLook:()=>ae.look,onCampus:()=>sn==null?void 0:sn.onCampus()}),sn=new Hv(Q,Me,{goTo:s=>{s&&ha(s)},net:()=>ye,sendCampus:s=>ye==null?void 0:ye.sendChat(s),nearestPlaceId:()=>{let s=null,t=12;for(const e of ce){const n=Math.hypot(lt.position.x-e.door[0],lt.position.z-e.door[1]);n<t&&(t=n,s=e.id)}return s||"default"},onPost:s=>ye==null?void 0:ye.sendPost({name:s.who,text:s.text,likes:s.likes}),ring:()=>{Ue.notify(),setTimeout(()=>Ue.notify(),350),setTimeout(()=>Ue.notify(),700)}});Q.on("incoming",s=>setTimeout(()=>sn.incoming(s),80));Q.on("restyle",s=>{ae.look={...ae.look,hair:s.hair,hairStyle:s.hairStyle},ru(ae),lt.setLook(bn(ae.look)),ye==null||ye.sendLook(bn(ae.look))});let Ii=!1;Q.on("notify",(s,t)=>{t==="bad"?Ue.bad():t==="mission"?Ue.mission():Ue.notify()});Q.on("money",s=>s>0?Ue.moneyIn():Ue.moneyOut());Q.on("activity",()=>Ue.action());Q.on("look",()=>{lt.setLook(bn(ae.look)),ye==null||ye.sendLook(bn(ae.look))});Q.on("mission",()=>fa());function Wr(s){s?(Q.wipe(),Q.newGame(ae)):Q.load()||Q.newGame(ae),lt.setLook(bn(ae.look)),Xv(ae.name),Q.s.pos&&lt.position.set(Q.s.pos[0],0,Q.s.pos[1]),Me.showHud(),ca(),fa(),Q.paused=!1,Q.notify(`Welcome to uni, ${ae.name}. Tap the gold button to see where to go.`,"mission"),ye=new Bv(Sn,Me),ye.handlers={onDM:t=>sn.receiveDM(t),onPost:t=>Q.addPost(t.name||"Fresher",String(t.text||"").slice(0,80),Number(t.likes)||0),onPlayers:()=>sn.onPlayers()},ye.connect({name:ae.name,look:bn(ae.look)}),sn.badge()}function ou(){const s=nu.hasSave()&&!!ae;Me.showTitle({hasSave:s,profile:ae,onContinue:()=>Wr(!1),onNew:()=>ae?Wr(!0):tl(()=>Wr(!0)),onEdit:()=>tl(()=>ou())})}function tl(s){Me.showCreator(ae||{name:"",look:au},t=>{ae=t,ru(t),Q.state&&(Q.s.name=t.name,Q.s.look=t.look),lt.setLook(bn(t.look)),s()})}let vt=null;const ro={};let Wn=null,si=null,An=!1;const Zr=()=>vt||qn;function lu(s,t){var n;const e=ro[n=s.id]||(ro[n]=new wv(Sn,s.id,s));vt&&vt!==e&&vt.show(!1),vt=e,e.show(!0),Re=[],un=null,yn=null,Wn=null,si=null,lt.position.set(e.entrance[0],0,e.entrance[1]),lt.rotation.y=Math.PI,Qt.target.copy(lt.position),document.body.classList.add("indoors"),ca(),Ue.action(),Q.notify(`You walked into the ${s.name}.`),fa(),t&&hu(t)}function Cl(){if(!vt)return;const s=vt.place;vt.gate&&vt.sideOf(lt.position.z)==="in"&&Q.forgotTapOut(),vt.show(!1),vt=null,An=!1,lt.sitting=!1,Re=[],Wn=null,si=null,lt.position.set(s.door[0],0,s.door[1]+(s.door[1]>s.z?1.4:-1.4)),lt.rotation.y=s.door[1]>s.z?0:Math.PI,Qt.target.copy(lt.position),document.body.classList.remove("indoors"),ca(),fa()}const hh={TapIn:"card",Register:"register",Borrow:"kiosk",BuyOutfit:"shop"};function Js(s){return(vt==null?void 0:vt.hotspots.find(t=>t.kind===s))||null}function cu(s){if(!vt||!s)return null;if(hh[s])return Js(hh[s]);const t=s.startsWith("Lecture")?"Lecture":s;return vt.hotspots.find(e=>(e.actions||[]).some(n=>{var i,r;return n===t||((r=(i=li[n])==null?void 0:i.tags)==null?void 0:r.includes(t))}))||null}function hu(s){const t=cu(s);t&&Ui(t)}let os=!1;function Ui(s){const t=vt.gate;if(t&&!t.open&&s.kind!=="card"&&s.kind!=="cardout"){const i=vt.sideOf(lt.position.z),r=vt.sideOf(s.z);i!==r&&(si=s,s=Js(i==="out"?"card":"cardout"))}Wn=s,un=null,yn=null;const[e,n]=vt.toWorld(s);Zs(e,n)}function Rl(s){const t=vt.place;if(s.kind==="exit")return Cl();const e=()=>{if(si){const n=si;si=null,setTimeout(()=>Ui(n),150)}};if(s.kind==="card"||s.kind==="cardout"){const n=s.kind==="cardout";return vt.gate.open?e():Me.showCard({title:`${t.name}: tap ${n?"out":"in"}`,onTap:()=>({ok:!0,text:n?"TAPPED OUT ✓ See you soon":"ACCESS GRANTED ✓ Tapped in"})},i=>{if(!i){si=null;return}n?Q.tapOut(t.name):Q.tapIn(t.name),vt.openGates(!0,lt.position.z),e()})}if(s.kind==="register")return Me.showCard({title:"Lecture attendance register",onTap:()=>Q.registerAttendance()},n=>{n&&os&&Q.currentLecture()?setTimeout(()=>Ui(Js("seat")),150):os=!1});if(s.kind==="kiosk")return Me.showCard({title:"Library self-service",onTap:()=>({ok:!0,text:"CARD READ ✓"})},n=>{n&&setTimeout(()=>Me.showLibrary(),150)});if(s.kind==="shop")return Me.showShop(s.cat);if(s.kind==="board")return sn.open("timetable");if(s.kind==="wardrobe")return Me.showWardrobe();if(s.kind==="seat"){if(Q.currentLecture()&&!Q.isRegistered()&&!Q.blocked("Lecture"))return os=!0,Q.notify("Register your attendance first: tap your card on the green reader."),Ui(Js("register"));if(os&&Q.currentLecture()&&(os=!1,uu()))return}if(s.kind==="seat")return Me.openPlace({...t,name:"Lecture Theatre 1",blurb:`Your lectures. ${Q.nextLectureText()}`,actions:["Lecture"]});Me.openPlace({...t,name:`${t.name}: ${s.label}`,blurb:s.blurb||t.blurb,actions:s.actions})}function Yv(){if(!vt)return null;for(const s of vt.hotspots){const[t,e]=vt.toWorld(s);if(Math.hypot(lt.position.x-t,lt.position.z-e)<1.5)return s}return null}function uu(){if(Q.blocked("Lecture"))return!1;if(!Q.isRegistered())return Me.close(),os=!0,Q.notify("Register your attendance first: tap your card on the green reader."),Ui(Js("register")),!0;const s=Q.currentLecture(),t=Jc[s.module]||Jc["Intro to Uni Life"],e=t[Math.floor(Math.random()*t.length)],n=Q.s.hour>s.start+.25;Me.close();const[i,r]=vt.seats[0];return Re=[],lt.position.set(vt.ox+i,0,r),lt.rotation.y=Math.PI,lt.sitting=!0,An=!0,vt.slides.draw(s.module,[e.slides[0]]),n&&Q.notify("You walked in late. The lecturer gives you a look.","bad"),Me.showLecture({module:s.module,slides:e.slides,q:e.q,a:e.a,late:n,onSlide:a=>vt.slides.draw(s.module,[a])},a=>{Q.doActivity("Lecture"),a&&(Q.change("grades",2,!0),Q.notify("You got the question right. Bonus Grades +2","good"),Q.emit("changed")),vt.slides.draw("Lecture Theatre 1",["That's all for today","Remember your coursework deadlines"]),lt.sitting=!1,An=!1,lt.position.set(vt.ox,0,-.2)}),!0}let Re=[],un=null,yn=null;const qe=new Set;let ao=0;function Zs(s,t){Re=Tl(Zr(),[lt.position.x,lt.position.z],[s,t])||[],ci.position.set(s,.1,t),ci.material.opacity=1}let el=null;function ha(s,t=null){if(vt){if(vt.id===s.id){t?hu(t):Q.notify(`You're already in the ${s.name}.`);return}Cl()}un=s,yn=null,el=t,Zs(s.door[0],s.door[1]+(s.door[1]>s.z?.6:-.6))}function ua(s,t=null){tu.includes(s.id)?lu(s,t):Me.openPlace(s)}function qv(){for(const s of ce)if(Math.hypot(lt.position.x-s.door[0],lt.position.z-s.door[1])<2.6)return s;return null}function Kv(s){if(!Q.state)return;let t=0;const e=(qe.has("KeyD")||qe.has("ArrowRight")?1:0)-(qe.has("KeyA")||qe.has("ArrowLeft")?1:0),n=(qe.has("KeyS")||qe.has("ArrowDown")?1:0)-(qe.has("KeyW")||qe.has("ArrowUp")?1:0),i=qe.has("ShiftLeft")||qe.has("ShiftRight"),r=Ii||Q.paused||Q.s.gameOver||An;be.active&&(uh=be.x,dh=be.y);const a=be.active?uh:e,o=be.active?dh:n;if(!r&&(a||o)){Re=[],un=null,yn=null;const c=new C(-Math.sin(Qt.yaw),0,-Math.cos(Qt.yaw)),l=new C(-c.z,0,c.x),h=Math.min(1,Math.hypot(a,o)),u=l.multiplyScalar(a).add(c.multiplyScalar(-o)).normalize();t=(i||be.active&&h>.92?ch:lh*(be.active?Math.max(.45,h):1))*(vt?1:Q.rideSpeed),Jv(u.x*t*s,u.z*t*s),lt.rotation.y=js(lt.rotation.y,Math.atan2(u.x,u.z),Math.min(1,s*12))}else if(!r&&Re.length){const[c,l]=Re[0],h=c-lt.position.x,u=l-lt.position.z,d=Math.hypot(h,u);if(t=(d+jv()>18||i?ch:lh)*(vt?1:Q.rideSpeed),d<.15)Re.shift();else{const v=Math.min(d,t*s);lt.position.x+=h/d*v,lt.position.z+=u/d*v,lt.rotation.y=js(lt.rotation.y,Math.atan2(h,u),Math.min(1,s*12))}Re.length||Zv()}if(!r&&yn){const c=yn.char.position;if(Math.hypot(c.x-lt.position.x,c.z-lt.position.z)<2){const h=yn;yn=null,Re=[],nr.chat(h,Q,ae.name)}else(!Re.length||Math.random()<s*2)&&(Re=Tl(Zr(),[lt.position.x,lt.position.z],[c.x,c.z])||[])}if(lt.animate(s,t),t>0&&(ao-=s,ao<=0&&(ao=t>7?.27:.38,Ue.step())),vt){const c=Yv();Ss=c,Ms=null,Me.setPrompt(!Ii&&!An&&c&&!Wn?`${c.icon||""} Tap: ${c.label}`:null);const l=vt.place.door;Q.state&&(Q.s.pos=[l[0],l[1]+(l[1]>vt.place.z?1.4:-1.4)])}else{const c=qv();Ss=null,Me.setPrompt(!Ii&&c&&!un?tu.includes(c.id)?`🚪 Go inside: ${c.name}`:`Tap to go into ${c.name}`:null),Ms=c,Q.state&&(Q.s.pos=[+lt.position.x.toFixed(1),+lt.position.z.toFixed(1)])}}let Ms=null,Ss=null,uh=0,dh=0;document.getElementById("prompt").addEventListener("click",()=>{Ss?Rl(Ss):Ms&&ua(Ms)});function jv(){let s=0;for(let t=1;t<Re.length;t++)s+=Math.hypot(Re[t][0]-Re[t-1][0],Re[t][1]-Re[t-1][1]);return s}function Jv(s,t){const e=lt.position;Zr().collides(e.x+s,e.z,.45)||(e.x+=s),Zr().collides(e.x,e.z+t,.45)||(e.z+=t)}function Zv(){if(Wn){const s=Wn;Wn=null,Rl(s);return}if(un){const s=un,t=el;un=null,el=null,ua(s,t)}}const Qt={yaw:.35,pitch:.82,dist:19,target:new C,manualAt:-1e9,side:"south"};function du(s){const t=An&&vt?new C(vt.ox,0,-8.5):vt?lt.position.clone().add(new C(0,0,-3.5)):lt.position;Qt.target.lerp(t,Math.min(1,s*(An?2.5:6)));const e=lt.position.z;if(e>8?Qt.side="north":e<3&&(Qt.side="south"),!(qe.size>0||be.active)&&performance.now()-Qt.manualAt>6e3){const c=vt?0:Qt.side==="north"?Math.PI+.35:.35;Qt.yaw=js(Qt.yaw,c,Math.min(1,s*1.8))}const i=An?19:vt?Math.min(Qt.dist,15):Qt.dist,r=An?.62:vt?Math.max(Qt.pitch,.9):Qt.pitch,a=Math.cos(r),o=Math.sin(r);Cn.position.set(Qt.target.x+Math.sin(Qt.yaw)*i*a,Qt.target.y+i*o,Qt.target.z+Math.cos(Qt.yaw)*i*a),Cn.lookAt(Qt.target.x,Qt.target.y+1,Qt.target.z)}const oo=new Zh;let Qv=0;function t_(){if(++Qv%3||vt)return;const t=lt.position.clone().add(new C(0,1.4,0)).clone().sub(Cn.position);oo.set(Cn.position,t.clone().normalize()),oo.far=t.length();const e=new Set(oo.intersectObjects(qn.foliage,!1).map(n=>n.object));for(const n of qn.foliage){const i=e.has(n)?.25:1;n.material.opacity!==i&&(n.material.opacity+=(i-n.material.opacity)*.5,Math.abs(n.material.opacity-i)<.05&&(n.material.opacity=i),n.material.depthWrite=n.material.opacity>.9)}}const ls=new Zh,$n=new Map;let Ai=null;function e_(s,t){const e=Yn.getBoundingClientRect();ls.setFromCamera(new at((s-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1),Cn)}function n_(s,t){if(!Q.state||Ii||Q.paused||(la(),e_(s,t),An))return;if(vt){const r=ls.intersectObjects(vt.placeMeshes,!1);if(r.length){Ue.tap(),Ui(r[0].object.userData.hotspot);return}const a=ls.intersectObject(vt.ground,!1)[0];a&&(Wn=null,si=null,Zs(a.point.x,a.point.z),Ue.tap());return}const e=ls.intersectObjects(nr.hitMeshes,!1);if(e.length){yn=e[0].object.userData.student,un=null,Ue.tap();return}const n=ls.intersectObjects(qn.placeMeshes,!1);if(n.length){const r=n[0].object.userData.place;Ue.tap(),Math.hypot(lt.position.x-r.door[0],lt.position.z-r.door[1])<3?ua(r):ha(r);return}const i=ls.intersectObject(qn.ground,!1)[0];i&&(un=null,yn=null,Zs(i.point.x,i.point.z),Ue.tap())}Yn.addEventListener("pointerdown",s=>{if(la(),Yn.setPointerCapture(s.pointerId),$n.set(s.pointerId,{x:s.clientX,y:s.clientY,sx:s.clientX,sy:s.clientY,button:s.button}),$n.size===2){const[t,e]=[...$n.values()];Ai={pinch:Math.hypot(t.x-e.x,t.y-e.y),dist:Qt.dist}}});Yn.addEventListener("pointermove",s=>{const t=$n.get(s.pointerId);if(!t)return;const e=s.clientX-t.x,n=s.clientY-t.y;if(t.x=s.clientX,t.y=s.clientY,$n.size===2&&(Ai!=null&&Ai.pinch)){const[i,r]=[...$n.values()];Qt.dist=qs.clamp(Ai.dist*Ai.pinch/Math.max(20,Math.hypot(i.x-r.x,i.y-r.y)),10,48);return}(Math.hypot(t.x-t.sx,t.y-t.sy)>(s.pointerType==="touch"?14:8)||t.button===2)&&(t.dragged=!0,Qt.manualAt=performance.now(),Qt.yaw-=e*.006,Qt.pitch=qs.clamp(Qt.pitch+n*.004,.45,1.35))});const fu=s=>{const t=$n.get(s.pointerId);$n.delete(s.pointerId),$n.size<2&&(Ai=null),t&&!t.dragged&&t.button!==2&&s.type==="pointerup"&&n_(s.clientX,s.clientY)};Yn.addEventListener("pointerup",fu);Yn.addEventListener("pointercancel",fu);Yn.addEventListener("contextmenu",s=>s.preventDefault());Yn.addEventListener("wheel",s=>{s.preventDefault(),Qt.dist=qs.clamp(Qt.dist*(s.deltaY>0?1.1:.9),10,48)},{passive:!1});addEventListener("keydown",s=>{s.target.tagName!=="INPUT"&&(qe.add(s.code),la(),Q.state&&(s.code==="KeyE"&&!Ii&&(Ss?Rl(Ss):Ms&&ua(Ms)),s.code==="Escape"&&Q.state&&!Q.s.gameOver&&Me.close(),s.code==="KeyF"&&da(!0),s.code==="KeyM"&&iu(),s.code==="KeyP"&&!Q.s.gameOver&&(sn.isOpen()?sn.close():sn.open("home"))))});addEventListener("keyup",s=>{qe.delete(s.code),s.code==="KeyF"&&da(!1)});addEventListener("blur",()=>{qe.clear(),da(!1)});const pu=document.getElementById("ff");function da(s){Q.fastForward=s,pu.classList.toggle("on",s),Me.updateClock()}pu.addEventListener("click",()=>da(!Q.fastForward));const be={active:!1,x:0,y:0,id:null},Oi=document.getElementById("joy"),mu=document.getElementById("joyKnob");Al&&(document.body.classList.add("touch"),Oi.classList.remove("hidden"));const gu=s=>{const t=Oi.getBoundingClientRect(),e=t.width/2;let n=s.clientX-(t.left+e),i=s.clientY-(t.top+e);const r=Math.hypot(n,i);r>e&&(n*=e/r,i*=e/r),be.x=n/e,be.y=i/e,Math.hypot(be.x,be.y)<.15&&(be.x=0,be.y=0),mu.style.transform=`translate(${n}px, ${i}px)`};Oi.addEventListener("pointerdown",s=>{s.preventDefault(),la(),be.active=!0,be.id=s.pointerId;try{Oi.setPointerCapture(s.pointerId)}catch{}Re=[],un=null,Wn=null,gu(s)});Oi.addEventListener("pointermove",s=>{be.active&&s.pointerId===be.id&&gu(s)});const vu=s=>{s.pointerId===be.id&&(be.active=!1,be.x=be.y=0,mu.style.transform="")};Oi.addEventListener("pointerup",vu);Oi.addEventListener("pointercancel",vu);function fa(){const s=Q.state?Me.missionPlace():null;if(vt){const t=Q.missionStep,e=s&&s.id===vt.id&&t?cu(t.id):null;en.visible=!!e,e&&(en.userData.pos=vt.toWorld(e));return}en.visible=!!s,s&&(en.userData.at=s,en.userData.pos=s.door)}const Qr=document.querySelector("#minimap canvas"),Gt=Qr.getContext("2d");function i_(){const s=Qr.width,t=s/120,e=o=>(o+60)*t,n=o=>(o+60)*t;Gt.fillStyle="#4f8a40",Gt.fillRect(0,0,s,s),Gt.fillStyle="#cfc8b8",Gt.fillRect(e(-3),0,6*t,s),Gt.fillRect(0,n(-3),s,6*t),Gt.fillRect(e(-47),n(-39),92*t,4*t),Gt.fillRect(e(8),n(10),44*t,4*t),Gt.fillStyle="#3f9a4a",Gt.fillRect(e(41),n(-53.5),16*t,11*t),Gt.fillStyle="#c8102e",Gt.fillRect(e(47),n(-13),10*t,3*t);for(const o of ce)Gt.fillStyle=o.colour,Gt.fillRect(e(o.x-o.w/2),n(o.z-o.d/2),o.w*t,o.d*t);Gt.fillStyle="#ffffff";for(const o of nr.list)Gt.beginPath(),Gt.arc(e(o.char.position.x),n(o.char.position.z),3,0,7),Gt.fill();if(ye){Gt.fillStyle="#39d98a";for(const o of ye.others.values())Gt.beginPath(),Gt.arc(e(o.char.position.x),n(o.char.position.z),4,0,7),Gt.fill()}if(en.visible){const o=en.userData.at;Gt.fillStyle="#ffcf3d",Gt.fillRect(e(o.door[0])-6,n(o.door[1])-6,12,12)}const i=e(lt.position.x),r=n(lt.position.z),a=lt.rotation.y;Gt.save(),Gt.translate(i,r),Gt.rotate(-a+Math.PI),Gt.fillStyle="#ffcf3d",Gt.strokeStyle="#000",Gt.lineWidth=2,Gt.beginPath(),Gt.moveTo(0,-10),Gt.lineTo(7,8),Gt.lineTo(-7,8),Gt.closePath(),Gt.fill(),Gt.stroke(),Gt.restore()}Qr.addEventListener("click",s=>{const t=Qr.getBoundingClientRect(),e=(s.clientX-t.left)/t.width*120-60,n=(s.clientY-t.top)/t.height*120-60;Zs(e,n)});function _u(){const s=innerWidth,t=innerHeight;Kn.setSize(s,t,!1),Cn.aspect=s/t,Cn.fov=s<t?60:45,Cn.updateProjectionMatrix()}addEventListener("resize",_u);_u();const s_=new lv;function yu(){const s=Math.min(.05,s_.getDelta()),t=performance.now();if(Q.state&&!Ii&&Q.tick(s),Kv(s),nr.update(s,vt?new C(9999,0,9999):lt.position,t),ye==null||ye.update(s,lt),du(s),t_(),ci.material.opacity>0&&(ci.material.opacity=Math.max(0,ci.material.opacity-s*1.2)),en.visible){const e=en.userData.pos;en.position.set(e[0],(vt?2.9:3.2)+Math.sin(t/300)*.25,e[1]),en.rotation.y+=s*2}vt?(qn.setTime(13,lt.position),Sn.background.set("#121a33"),Sn.fog.color.set("#121a33"),vt.update(s,t,lt.position)):qn.setTime(Q.state?Q.s.hour:15,lt.position),Kn.render(Sn,Cn),Q.state&&!vt&&i_(),requestAnimationFrame(yu)}qn.setTime(15,lt.position);du(1);Kn.render(Sn,Cn);document.getElementById("loading").remove();requestAnimationFrame(yu);setInterval(()=>Q.state&&!Q.s.gameOver&&Q.save(!0),3e4);setInterval(()=>{Q.state&&ye&&ye.updateStats(Q.myStats())},15e3);document.addEventListener("visibilitychange",()=>{document.hidden&&Q.state&&Q.save(!0)});ae?ou():tl(()=>Wr(!0));window.__tapHot=s=>Ui(s);window.__freshers={cam:Qt,game:Q,player:lt,ui:Me,phone:sn,walkToPlace:ha,PLACES:ce,students:nr,enterInterior:lu,exitInterior:Cl,get inside(){return vt},get net(){return ye}};
