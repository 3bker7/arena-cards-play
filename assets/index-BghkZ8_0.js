(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uh="169",Zp=0,ru=1,Jp=2,nd=1,id=2,wi=3,Li=0,ln=1,ft=2,Zi=0,er=1,Fn=2,ou=3,au=4,$p=5,hs=100,Qp=101,em=102,tm=103,nm=104,im=200,sm=201,rm=202,om=203,sl=204,rl=205,am=206,cm=207,lm=208,hm=209,um=210,fm=211,dm=212,pm=213,mm=214,ol=0,al=1,cl=2,lr=3,ll=4,hl=5,ul=6,fl=7,sd=0,gm=1,_m=2,Ji=0,xm=1,vm=2,ym=3,rd=4,Mm=5,Sm=6,wm=7,cu="attached",bm="detached",od=300,hr=301,ur=302,dl=303,pl=304,ka=306,Di=1e3,Xn=1001,ba=1002,pn=1003,ad=1004,Wr=1005,cn=1006,ua=1007,ni=1008,Ni=1009,cd=1010,ld=1011,oo=1012,fh=1013,xs=1014,qn=1015,yo=1016,dh=1017,ph=1018,fr=1020,hd=35902,ud=1021,fd=1022,Nn=1023,dd=1024,pd=1025,tr=1026,dr=1027,Ha=1028,mh=1029,md=1030,gh=1031,_h=1033,fa=33776,da=33777,pa=33778,ma=33779,ml=35840,gl=35841,_l=35842,xl=35843,vl=36196,yl=37492,Ml=37496,Sl=37808,wl=37809,bl=37810,El=37811,Al=37812,Tl=37813,Rl=37814,Cl=37815,Pl=37816,Il=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,ga=36492,Fl=36494,Ol=36495,gd=36283,Bl=36284,zl=36285,kl=36286,Em=2200,Am=2201,Tm=2202,ao=2300,co=2301,rc=2302,Ws=2400,Xs=2401,Ea=2402,xh=2500,Rm=2501,Cm=0,_d=1,Hl=2,Pm=3200,Im=3201,xd=0,Lm=1,Yi="",Dt="srgb",tn="srgb-linear",vh="display-p3",Va="display-p3-linear",Aa="linear",wt="srgb",Ta="rec709",Ra="p3",Ts=7680,lu=519,Dm=512,Nm=513,Um=514,vd=515,Fm=516,Om=517,Bm=518,zm=519,Vl=35044,hu=35048,uu="300 es",Ri=2e3,Ca=2001;class bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fu=1234567;const jr=Math.PI/180,pr=180/Math.PI;function On(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function kt(i,e,t){return Math.max(e,Math.min(t,i))}function yh(i,e){return(i%e+e)%e}function km(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hm(i,e,t){return i!==e?(t-i)/(e-i):0}function Yr(i,e,t){return(1-t)*i+t*e}function Vm(i,e,t,n){return Yr(i,e,1-Math.exp(-t*n))}function Gm(i,e=1){return e-Math.abs(yh(i,e*2)-e)}function Wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function jm(i,e){return i+Math.random()*(e-i)}function Ym(i){return i*(.5-Math.random())}function Km(i){i!==void 0&&(fu=i);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zm(i){return i*jr}function Jm(i){return i*pr}function $m(i){return(i&i-1)===0&&i!==0}function Qm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function e0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function t0(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const n0={DEG2RAD:jr,RAD2DEG:pr,generateUUID:On,clamp:kt,euclideanModulo:yh,mapLinear:km,inverseLerp:Hm,lerp:Yr,damp:Vm,pingpong:Gm,smoothstep:Wm,smootherstep:Xm,randInt:qm,randFloat:jm,randFloatSpread:Ym,seededRandom:Km,degToRad:Zm,radToDeg:Jm,isPowerOfTwo:$m,ceilPowerOfTwo:Qm,floorPowerOfTwo:e0,setQuaternionFromProperEuler:t0,normalize:xt,denormalize:Vn};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,s,r,o,a,c,l){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],S=s[1],y=s[4],w=s[7],C=s[2],A=s[5],E=s[8];return r[0]=o*x+a*S+c*C,r[3]=o*p+a*y+c*A,r[6]=o*m+a*w+c*E,r[1]=l*x+h*S+u*C,r[4]=l*p+h*y+u*A,r[7]=l*m+h*w+u*E,r[2]=f*x+d*S+g*C,r[5]=f*p+d*y+g*A,r[8]=f*m+d*w+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oc.makeScale(e,t)),this}rotate(e){return this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oc=new $e;function yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){const i=lo("canvas");return i.style.display="block",i}const du={};function _a(i){i in du||(du[i]=!0,console.warn(i))}function s0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function r0(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function o0(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pu=new $e().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),mu=new $e().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pr={[tn]:{transfer:Aa,primaries:Ta,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Dt]:{transfer:wt,primaries:Ta,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Va]:{transfer:Aa,primaries:Ra,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(mu),fromReference:i=>i.applyMatrix3(pu)},[vh]:{transfer:wt,primaries:Ra,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(mu),fromReference:i=>i.applyMatrix3(pu).convertLinearToSRGB()}},a0=new Set([tn,Va]),lt={enabled:!0,_workingColorSpace:tn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!a0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Pr[e].toReference,s=Pr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Pr[i].primaries},getTransfer:function(i){return i===Yi?Aa:Pr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Pr[e].luminanceCoefficients)}};function nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ac(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Rs;class c0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rs===void 0&&(Rs=lo("canvas")),Rs.width=e.width,Rs.height=e.height;const n=Rs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=nr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(nr(t[n]/255)*255):t[n]=nr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let l0=0;class Md{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cc(s[o].image)):r.push(cc(s[o]))}else r=cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?c0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let h0=0;class Vt extends bs{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=Xn,s=Xn,r=cn,o=ni,a=Nn,c=Ni,l=Vt.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=On(),this.name="",this.source=new Md(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=od;Vt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,n=0,s=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,w=(d+1)/2,C=(m+1)/2,A=(h+f)/4,E=(u+x)/4,b=(g+p)/4;return y>w&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=E/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=b/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class u0 extends bs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Md(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vs extends u0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sd extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class f0 extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class je{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let p=1-a;const m=c*f+l*d+h*g+u*x,S=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const C=Math.sqrt(y),A=Math.atan2(C,m*S);p=Math.sin(p*A)/C,a=Math.sin(a*A)/C}const w=a*S;if(c=c*p+f*w,l=l*p+d*w,h=h*p+g*w,u=u*p+x*w,p===1-a){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lc=new R,gu=new je;class xn{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),Ro.subVectors(this.max,Ir),Cs.subVectors(e.a,Ir),Ps.subVectors(e.b,Ir),Is.subVectors(e.c,Ir),Bi.subVectors(Ps,Cs),zi.subVectors(Is,Ps),ns.subVectors(Cs,Is);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ns.z,ns.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ns.z,0,-ns.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ns.y,ns.x,0];return!hc(t,Cs,Ps,Is,Ro)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,Cs,Ps,Is,Ro))?!1:(Co.crossVectors(Bi,zi),t=[Co.x,Co.y,Co.z],hc(t,Cs,Ps,Is,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gi=[new R,new R,new R,new R,new R,new R,new R,new R],zn=new R,To=new xn,Cs=new R,Ps=new R,Is=new R,Bi=new R,zi=new R,ns=new R,Ir=new R,Ro=new R,Co=new R,is=new R;function hc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);const a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),h=n.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const d0=new xn,Lr=new R,uc=new R;class ui{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):d0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);const t=Lr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(uc)),this.expandByPoint(Lr.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new R,fc=new R,Po=new R,ki=new R,dc=new R,Io=new R,pc=new R;class Mo{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fc.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(fc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Po),a=ki.dot(this.direction),c=-ki.dot(Po),l=ki.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fc).addScaledVector(Po,f),d}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){dc.subVectors(t,e),Io.subVectors(n,e),pc.crossVectors(dc,Io);let o=this.direction.dot(pc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);const c=a*this.direction.dot(Io.crossVectors(ki,Io));if(c<0)return null;const l=a*this.direction.dot(dc.cross(ki));if(l<0||c+l>o)return null;const h=-a*ki.dot(pc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ce{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,p){Ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,p)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ce().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p0,e,m0)}lookAt(e,t,n){const s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Hi.crossVectors(n,bn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Hi.crossVectors(n,bn)),Hi.normalize(),Lo.crossVectors(bn,Hi),s[0]=Hi.x,s[4]=Lo.x,s[8]=bn.x,s[1]=Hi.y,s[5]=Lo.y,s[9]=bn.y,s[2]=Hi.z,s[6]=Lo.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],S=n[3],y=n[7],w=n[11],C=n[15],A=s[0],E=s[4],b=s[8],P=s[12],_=s[1],M=s[5],D=s[9],U=s[13],V=s[2],W=s[6],B=s[10],q=s[14],X=s[3],ne=s[7],de=s[11],ce=s[15];return r[0]=o*A+a*_+c*V+l*X,r[4]=o*E+a*M+c*W+l*ne,r[8]=o*b+a*D+c*B+l*de,r[12]=o*P+a*U+c*q+l*ce,r[1]=h*A+u*_+f*V+d*X,r[5]=h*E+u*M+f*W+d*ne,r[9]=h*b+u*D+f*B+d*de,r[13]=h*P+u*U+f*q+d*ce,r[2]=g*A+x*_+p*V+m*X,r[6]=g*E+x*M+p*W+m*ne,r[10]=g*b+x*D+p*B+m*de,r[14]=g*P+x*U+p*q+m*ce,r[3]=S*A+y*_+w*V+C*X,r[7]=S*E+y*M+w*W+C*ne,r[11]=S*b+y*D+w*B+C*de,r[15]=S*P+y*U+w*q+C*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],S=u*p*l-x*f*l+x*c*d-a*p*d-u*c*m+a*f*m,y=g*f*l-h*p*l-g*c*d+o*p*d+h*c*m-o*f*m,w=h*x*l-g*u*l+g*a*d-o*x*d-h*a*m+o*u*m,C=g*u*c-h*x*c-g*a*f+o*x*f+h*a*p-o*u*p,A=t*S+n*y+s*w+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return e[0]=S*E,e[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*E,e[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*m+n*c*m)*E,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,e[4]=y*E,e[5]=(h*p*r-g*f*r+g*s*d-t*p*d-h*s*m+t*f*m)*E,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*m-t*c*m)*E,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*E,e[8]=w*E,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*m-t*u*m)*E,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*m+t*a*m)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=C*E,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*p+t*u*p)*E,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*p-t*a*p)*E,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,S=c*l,y=c*h,w=c*u,C=n.x,A=n.y,E=n.z;return s[0]=(1-(x+m))*C,s[1]=(d+w)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(d-w)*A,s[5]=(1-(f+m))*A,s[6]=(p+S)*A,s[7]=0,s[8]=(g+y)*E,s[9]=(p-S)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ls.set(s[0],s[1],s[2]).length();const o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],kn.copy(this);const l=1/r,h=1/o,u=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ri){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,g;if(a===Ri)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ca)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ri){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h;let g,x;if(a===Ri)g=(o+r)*u,x=-2*u;else if(a===Ca)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ls=new R,kn=new Ce,p0=new R(0,0,0),m0=new R(1,1,1),Hi=new R,Lo=new R,bn=new R,_u=new Ce,xu=new je;class at{constructor(e=0,t=0,n=0,s=at.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}at.DEFAULT_ORDER="XYZ";class Mh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let g0=0;const vu=new R,Ds=new je,xi=new Ce,Do=new R,Dr=new R,_0=new R,x0=new je,yu=new R(1,0,0),Mu=new R(0,1,0),Su=new R(0,0,1),wu={type:"added"},v0={type:"removed"},Ns={type:"childadded",child:null},mc={type:"childremoved",child:null};class Tt extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new R,t=new at,n=new je,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new $e}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(Mu,e)}rotateZ(e){return this.rotateOnAxis(Su,e)}translateOnAxis(e,t){return vu.copy(e).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(Mu,e)}translateZ(e){return this.translateOnAxis(Su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Do.copy(e):Do.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Dr,Do,this.up):xi.lookAt(Do,Dr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(xi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,_0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,x0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Tt.DEFAULT_UP=new R(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new R,vi=new R,gc=new R,yi=new R,Us=new R,Fs=new R,bu=new R,_c=new R,xc=new R,vc=new R,yc=new ut,Mc=new ut,Sc=new ut;class Gn{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),vi.subVectors(n,t),gc.subVectors(e,t);const o=Hn.dot(Hn),a=Hn.dot(vi),c=Hn.dot(gc),l=vi.dot(vi),h=vi.dot(gc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return yc.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),yc.fromBufferAttribute(e,t),Mc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(Mc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),vi.subVectors(e,t),Hn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Hn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Gn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Us.subVectors(s,n),Fs.subVectors(r,n),_c.subVectors(e,n);const c=Us.dot(_c),l=Fs.dot(_c);if(c<=0&&l<=0)return t.copy(n);xc.subVectors(e,s);const h=Us.dot(xc),u=Fs.dot(xc);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Us,o);vc.subVectors(e,r);const d=Us.dot(vc),g=Fs.dot(vc);if(g>=0&&d<=g)return t.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Fs,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return bu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(bu,a);const m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},No={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=yh(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wc(o,r,e+1/3),this.g=wc(o,r,e),this.b=wc(o,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=wd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=ac(e.r),this.g=ac(e.g),this.b=ac(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return lt.fromWorkingColorSpace(sn.copy(this),e),Math.round(kt(sn.r*255,0,255))*65536+Math.round(kt(sn.g*255,0,255))*256+Math.round(kt(sn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(sn.copy(this),t);const n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Dt){lt.fromWorkingColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,s=sn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(No);const n=Yr(Vi.h,No.h,t),s=Yr(Vi.s,No.s,t),r=Yr(Vi.l,No.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Be;Be.NAMES=wd;let y0=0;class oi extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=On(),this.name="",this.type="Material",this.blending=er,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=rl,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sl&&(n.blendSrc=this.blendSrc),this.blendDst!==rl&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ct extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new at,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new R,Uo=new ge;class Gt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vl,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vl&&(e.usage=this.usage),e}}class bd extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ed extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let M0=0;const Cn=new Ce,bc=new Tt,Os=new R,En=new xn,Nr=new xn,qt=new R;class Bt extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yd(e)?Ed:bd)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=[];for(let n=0,s=e.length;n<s;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new st(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(En.min,Nr.min),En.expandByPoint(qt),qt.addVectors(En.max,Nr.max),En.expandByPoint(qt)):(En.expandByPoint(Nr.min),En.expandByPoint(Nr.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qt.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(e,l),qt.add(Os)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let b=0;b<n.count;b++)a[b]=new R,c[b]=new R;const l=new R,h=new R,u=new R,f=new ge,d=new ge,g=new ge,x=new R,p=new R;function m(b,P,_){l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,b),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const M=1/(d.x*g.y-g.x*d.y);isFinite(M)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(M),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(M),a[b].add(x),a[P].add(x),a[_].add(x),c[b].add(p),c[P].add(p),c[_].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let b=0,P=S.length;b<P;++b){const _=S[b],M=_.start,D=_.count;for(let U=M,V=M+D;U<V;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const y=new R,w=new R,C=new R,A=new R;function E(b){C.fromBufferAttribute(s,b),A.copy(C);const P=a[b];y.copy(P),y.sub(C.multiplyScalar(C.dot(P))).normalize(),w.crossVectors(A,P);const M=w.dot(c[b])<0?-1:1;o.setXYZW(b,y.x,y.y,y.z,M)}for(let b=0,P=S.length;b<P;++b){const _=S[b],M=_.start,D=_.count;for(let U=M,V=M+D;U<V;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new Gt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eu=new Ce,ss=new Mo,Fo=new ui,Au=new R,Oo=new R,Bo=new R,zo=new R,Ec=new R,ko=new R,Tu=new R,Ho=new R;class re extends Tt{constructor(e=new Bt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Ec.fromBufferAttribute(u,e),o?ko.addScaledVector(Ec,h):ko.addScaledVector(Ec.sub(t),h))}t.add(ko)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(Fo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Fo,Au)===null||ss.origin.distanceToSquared(Au)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=o[p.materialIndex],S=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let w=S,C=y;w<C;w+=3){const A=a.getX(w),E=a.getX(w+1),b=a.getX(w+2);s=Vo(this,m,e,n,l,h,u,A,E,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const S=a.getX(p),y=a.getX(p+1),w=a.getX(p+2);s=Vo(this,o,e,n,l,h,u,S,y,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=o[p.materialIndex],S=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let w=S,C=y;w<C;w+=3){const A=w,E=w+1,b=w+2;s=Vo(this,m,e,n,l,h,u,A,E,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const S=p,y=p+1,w=p+2;s=Vo(this,o,e,n,l,h,u,S,y,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function S0(i,e,t,n,s,r,o,a){let c;if(e.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Li,a),c===null)return null;Ho.copy(a),Ho.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ho);return l<t.near||l>t.far?null:{distance:l,point:Ho.clone(),object:i}}function Vo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Oo),i.getVertexPosition(c,Bo),i.getVertexPosition(l,zo);const h=S0(i,e,t,n,Oo,Bo,zo,Tu);if(h){const u=new R;Gn.getBarycoord(Tu,Oo,Bo,zo,u),s&&(h.uv=Gn.getInterpolatedAttribute(s,a,c,l,u,new ge)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,a,c,l,u,new ge)),o&&(h.normal=Gn.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new R,materialIndex:0};Gn.getNormal(Oo,Bo,zo,f.normal),h.face=f,h.barycoord=u}return h}class Ke extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function g(x,p,m,S,y,w,C,A,E,b,P){const _=w/E,M=C/b,D=w/2,U=C/2,V=A/2,W=E+1,B=b+1;let q=0,X=0;const ne=new R;for(let de=0;de<B;de++){const ce=de*M-U;for(let We=0;We<W;We++){const Ze=We*_-D;ne[x]=Ze*S,ne[p]=ce*y,ne[m]=V,l.push(ne.x,ne.y,ne.z),ne[x]=0,ne[p]=0,ne[m]=A>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(We/E),u.push(1-de/b),q+=1}}for(let de=0;de<b;de++)for(let ce=0;ce<E;ce++){const We=f+ce+W*de,Ze=f+ce+W*(de+1),ie=f+(ce+1)+W*(de+1),J=f+(ce+1)+W*de;c.push(We,Ze,J),c.push(Ze,ie,J),X+=6}a.addGroup(d,X,P),d+=X,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ke(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function mr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function un(i){const e={};for(let t=0;t<i.length;t++){const n=mr(i[t]);for(const s in n)e[s]=n[s]}return e}function w0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ad(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const b0={clone:mr,merge:un};var E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Td extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new R,Ru=new ge,Cu=new ge;class on extends Td{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,Cu),t.subVectors(Cu,Ru)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Bs=-90,zs=1;class T0 extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Bs,zs,e,t);s.layers=this.layers,this.add(s);const r=new on(Bs,zs,e,t);r.layers=this.layers,this.add(r);const o=new on(Bs,zs,e,t);o.layers=this.layers,this.add(o);const a=new on(Bs,zs,e,t);a.layers=this.layers,this.add(a);const c=new on(Bs,zs,e,t);c.layers=this.layers,this.add(c);const l=new on(Bs,zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rd extends Vt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class R0 extends vs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rd(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Zi});r.uniforms.tEquirect.value=t;const o=new re(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=cn),new T0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ac=new R,C0=new R,P0=new $e;class qi{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ac.subVectors(n,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||P0.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new ui,Go=new R;class Sh{constructor(e=new qi,t=new qi,n=new qi,s=new qi,r=new qi,o=new qi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],S=s[13],y=s[14],w=s[15];if(n[0].setComponents(c-r,f-l,p-d,w-m).normalize(),n[1].setComponents(c+r,f+l,p+d,w+m).normalize(),n[2].setComponents(c+o,f+h,p+g,w+S).normalize(),n[3].setComponents(c-o,f-h,p-g,w-S).normalize(),n[4].setComponents(c-a,f-u,p-x,w-y).normalize(),t===Ri)n[5].setComponents(c+a,f+u,p+x,w+y).normalize();else if(t===Ca)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Go.x=s.normal.x>0?e.max.x:e.min.x,Go.y=s.normal.y>0?e.max.y:e.min.y,Go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Cd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function I0(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class gn extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const S=m*f-o;for(let y=0;y<l;y++){const w=y*u-r;g.push(w,-S,0),x.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){const y=S+l*m,w=S+l*(m+1),C=S+1+l*(m+1),A=S+1+l*m;d.push(y,w,A),d.push(w,C,A)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.width,e.height,e.widthSegments,e.heightSegments)}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,ng=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`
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
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Pg=`struct PhysicalMaterial {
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
}`,Ig=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g_=`float getShadowMask() {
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
}`,__=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,v_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,M_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L_=`uniform sampler2D t2D;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,k_=`#define DISTANCE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`uniform float scale;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,Y_=`#define LAMBERT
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
}`,K_=`#define MATCAP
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
}`,Z_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,$_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,tx=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:N0,alphamap_pars_fragment:U0,alphatest_fragment:F0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:k0,batching_vertex:H0,begin_vertex:V0,beginnormal_vertex:G0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:q0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Z0,color_fragment:J0,color_pars_fragment:$0,color_pars_vertex:Q0,color_vertex:eg,common:tg,cube_uv_reflection_fragment:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:ag,colorspace_fragment:cg,colorspace_pars_fragment:lg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:fg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:bg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:_g,fog_pars_fragment:xg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:yg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:wg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Tg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Pg,lights_fragment_begin:Ig,lights_fragment_maps:Lg,lights_fragment_end:Dg,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:kg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:jg,morphtarget_vertex:Yg,normal_fragment_begin:Kg,normal_fragment_maps:Zg,normal_pars_fragment:Jg,normal_pars_vertex:$g,normal_vertex:Qg,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:o_,premultiplied_alpha_fragment:a_,project_vertex:c_,dithering_fragment:l_,dithering_pars_fragment:h_,roughnessmap_fragment:u_,roughnessmap_pars_fragment:f_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:__,skinning_pars_vertex:x_,skinning_vertex:v_,skinnormal_vertex:y_,specularmap_fragment:M_,specularmap_pars_fragment:S_,tonemapping_fragment:w_,tonemapping_pars_fragment:b_,transmission_fragment:E_,transmission_pars_fragment:A_,uv_pars_fragment:T_,uv_pars_vertex:R_,uv_vertex:C_,worldpos_vertex:P_,background_vert:I_,background_frag:L_,backgroundCube_vert:D_,backgroundCube_frag:N_,cube_vert:U_,cube_frag:F_,depth_vert:O_,depth_frag:B_,distanceRGBA_vert:z_,distanceRGBA_frag:k_,equirect_vert:H_,equirect_frag:V_,linedashed_vert:G_,linedashed_frag:W_,meshbasic_vert:X_,meshbasic_frag:q_,meshlambert_vert:j_,meshlambert_frag:Y_,meshmatcap_vert:K_,meshmatcap_frag:Z_,meshnormal_vert:J_,meshnormal_frag:$_,meshphong_vert:Q_,meshphong_frag:ex,meshphysical_vert:tx,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ox,shadow_vert:ax,shadow_frag:cx,sprite_vert:lx,sprite_frag:hx},we={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ei={basic:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Be(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:un([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:un([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Be(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:un([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:un([we.points,we.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:un([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:un([we.common,we.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:un([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:un([we.sprite,we.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:un([we.common,we.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:un([we.lights,we.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ei.physical={uniforms:un([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Wo={r:0,b:0,g:0},os=new at,ux=new Ce;function fx(i,e,t,n,s,r,o){const a=new Be(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function x(S){let y=!1;const w=g(S);w===null?m(a,c):w&&w.isColor&&(m(w,1),y=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(S,y){const w=g(y);w&&(w.isCubeTexture||w.mapping===ka)?(h===void 0&&(h=new re(new Ke(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:mr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),os.copy(y.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(os)),h.material.toneMapped=lt.getTransfer(w.colorSpace)!==wt,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new re(new gn(2,2),new $n({name:"BackgroundMaterial",uniforms:mr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(w.colorSpace)!==wt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,y){S.getRGB(Wo,Ad(i)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(a,c)},render:x,addToRenderList:p}}function dx(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(_,M,D,U,V){let W=!1;const B=u(U,D,M);r!==B&&(r=B,l(r.object)),W=d(_,U,D,V),W&&g(_,U,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,w(_,M,D,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,M,D){const U=D.wireframe===!0;let V=n[_.id];V===void 0&&(V={},n[_.id]=V);let W=V[M.id];W===void 0&&(W={},V[M.id]=W);let B=W[U];return B===void 0&&(B=f(c()),W[U]=B),B}function f(_){const M=[],D=[],U=[];for(let V=0;V<t;V++)M[V]=0,D[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:D,attributeDivisors:U,object:_,attributes:{},index:null}}function d(_,M,D,U){const V=r.attributes,W=M.attributes;let B=0;const q=D.getAttributes();for(const X in q)if(q[X].location>=0){const de=V[X];let ce=W[X];if(ce===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor)),de===void 0||de.attribute!==ce||ce&&de.data!==ce.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function g(_,M,D,U){const V={},W=M.attributes;let B=0;const q=D.getAttributes();for(const X in q)if(q[X].location>=0){let de=W[X];de===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(de=_.instanceColor));const ce={};ce.attribute=de,de&&de.data&&(ce.data=de.data),V[X]=ce,B++}r.attributes=V,r.attributesNum=B,r.index=U}function x(){const _=r.newAttributes;for(let M=0,D=_.length;M<D;M++)_[M]=0}function p(_){m(_,0)}function m(_,M){const D=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;D[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),V[_]!==M&&(i.vertexAttribDivisor(_,M),V[_]=M)}function S(){const _=r.newAttributes,M=r.enabledAttributes;for(let D=0,U=M.length;D<U;D++)M[D]!==_[D]&&(i.disableVertexAttribArray(D),M[D]=0)}function y(_,M,D,U,V,W,B){B===!0?i.vertexAttribIPointer(_,M,D,V,W):i.vertexAttribPointer(_,M,D,U,V,W)}function w(_,M,D,U){x();const V=U.attributes,W=D.getAttributes(),B=M.defaultAttributeValues;for(const q in W){const X=W[q];if(X.location>=0){let ne=V[q];if(ne===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),ne!==void 0){const de=ne.normalized,ce=ne.itemSize,We=e.get(ne);if(We===void 0)continue;const Ze=We.buffer,ie=We.type,J=We.bytesPerElement,ue=ie===i.INT||ie===i.UNSIGNED_INT||ne.gpuType===fh;if(ne.isInterleavedBufferAttribute){const le=ne.data,Me=le.stride,Se=ne.offset;if(le.isInstancedInterleavedBuffer){for(let Ee=0;Ee<X.locationSize;Ee++)m(X.location+Ee,le.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ee=0;Ee<X.locationSize;Ee++)p(X.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Ee=0;Ee<X.locationSize;Ee++)y(X.location+Ee,ce/X.locationSize,ie,de,Me*J,(Se+ce/X.locationSize*Ee)*J,ue)}else{if(ne.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)m(X.location+le,ne.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let le=0;le<X.locationSize;le++)p(X.location+le);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let le=0;le<X.locationSize;le++)y(X.location+le,ce/X.locationSize,ie,de,ce*J,ce/X.locationSize*le*J,ue)}}else if(B!==void 0){const de=B[q];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(X.location,de);break;case 3:i.vertexAttrib3fv(X.location,de);break;case 4:i.vertexAttrib4fv(X.location,de);break;default:i.vertexAttrib1fv(X.location,de)}}}}S()}function C(){b();for(const _ in n){const M=n[_];for(const D in M){const U=M[D];for(const V in U)h(U[V].object),delete U[V];delete M[D]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;const M=n[_.id];for(const D in M){const U=M[D];for(const V in U)h(U[V].object),delete U[V];delete M[D]}delete n[_.id]}function E(_){for(const M in n){const D=n[M];if(D[_.id]===void 0)continue;const U=D[_.id];for(const V in U)h(U[V].object),delete U[V];delete D[_.id]}}function b(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function px(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x];for(let x=0;x<f.length;x++)t.update(g,n,f[x])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Nn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const b=E===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ni&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==qn&&!b)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){const E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:C,maxSamples:A}}function gx(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new qi,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const S=r?0:n,y=S*4;let w=m.clippingState||null;c.value=w,w=h(g,f,y,d);for(let C=0;C!==y;++C)w[C]=t[C];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,w=d;y!==x;++y,w+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function _x(i){let e=new WeakMap;function t(o,a){return a===dl?o.mapping=hr:a===pl&&(o.mapping=ur),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===dl||a===pl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new R0(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class wh extends Td{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qs=4,Pu=[.125,.215,.35,.446,.526,.582],us=20,Tc=new wh,Iu=new Be;let Rc=null,Cc=0,Pc=0,Ic=!1;const ls=(1+Math.sqrt(5))/2,ks=1/ls,Lu=[new R(-ls,ks,0),new R(ls,ks,0),new R(-ks,0,ls),new R(ks,0,ls),new R(0,ls,-ks),new R(0,ls,ks),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Du{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rc,Cc,Pc),this._renderer.xr.enabled=Ic,e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:yo,format:Nn,colorSpace:tn,depthBuffer:!1},s=Nu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xx(r)),this._blurMaterial=vx(r,e,t)}return s}_compileMaterial(e){const t=new re(this._lodPlanes[0],e);this._renderer.compile(t,Tc)}_sceneToCubeUV(e,t,n,s){const a=new on(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Iu),h.toneMapping=Ji,h.autoClear=!1;const d=new ct({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new re(new Ke,d);let x=!1;const p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(Iu),x=!0);for(let m=0;m<6;m++){const S=m%3;S===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):S===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const y=this._cubeSize;Xo(s,S*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===hr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Xo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Tc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lu[(s-r-1)%Lu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new re(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*us-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):us;p>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${us}`);const m=[];let S=0;for(let E=0;E<us;++E){const b=E/x,P=Math.exp(-b*b/2);m.push(P),E===0?S+=P:E<p&&(S+=2*P)}for(let E=0;E<m.length;E++)m[E]=m[E]/S;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const w=this._sizeLods[s],C=3*w*(s>y-qs?s-y+qs:0),A=4*(this._cubeSize-w);Xo(t,C,A,3*w,2*w),c.setRenderTarget(t),c.render(u,Tc)}}function xx(i){const e=[],t=[],n=[];let s=i;const r=i-qs+1+Pu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-qs?c=Pu[o-i+qs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,S=new Float32Array(x*g*d),y=new Float32Array(p*g*d),w=new Float32Array(m*g*d);for(let A=0;A<d;A++){const E=A%3*2/3-1,b=A>2?0:-1,P=[E,b,0,E+2/3,b,0,E+2/3,b+1,0,E,b,0,E+2/3,b+1,0,E,b+1,0];S.set(P,x*g*A),y.set(f,p*g*A);const _=[A,A,A,A,A,A];w.set(_,m*g*A)}const C=new Bt;C.setAttribute("position",new Gt(S,x)),C.setAttribute("uv",new Gt(y,p)),C.setAttribute("faceIndex",new Gt(w,m)),e.push(C),s>qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nu(i,e,t){const n=new vs(i,e,t);return n.texture.mapping=ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vx(i,e,t){const n=new Float32Array(us),s=new R(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Uu(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Fu(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function yx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===dl||c===pl,h=c===hr||c===ur;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Du(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Du(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Mx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&_a("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,e,t,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const S=d.array;x=d.version;for(let y=0,w=S.length;y<w;y+=3){const C=S[y+0],A=S[y+1],E=S[y+2];f.push(C,A,A,E,E,C)}}else if(g!==void 0){const S=g.array;x=g.version;for(let y=0,w=S.length/3-1;y<w;y+=3){const C=y+0,A=y+1,E=y+2;f.push(C,A,A,E,E,C)}}else return;const p=new(yd(f)?Ed:bd)(f,1);p.version=x;const m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function wx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function u(f,d,g,x){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let m=0;for(let S=0;S<g;S++)m+=d[S];for(let S=0;S<x.length;S++)t.update(m,n,x[S])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,e,t){const n=new WeakMap,s=new ut;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let _=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let w=0;g===!0&&(w=1),x===!0&&(w=2),p===!0&&(w=3);let C=a.attributes.position.count*w,A=1;C>e.maxTextureSize&&(A=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const E=new Float32Array(C*A*4*u),b=new Sd(E,C,A,u);b.type=qn,b.needsUpdate=!0;const P=w*4;for(let M=0;M<u;M++){const D=m[M],U=S[M],V=y[M],W=C*A*4*M;for(let B=0;B<D.count;B++){const q=B*P;g===!0&&(s.fromBufferAttribute(D,B),E[W+q+0]=s.x,E[W+q+1]=s.y,E[W+q+2]=s.z,E[W+q+3]=0),x===!0&&(s.fromBufferAttribute(U,B),E[W+q+4]=s.x,E[W+q+5]=s.y,E[W+q+6]=s.z,E[W+q+7]=0),p===!0&&(s.fromBufferAttribute(V,B),E[W+q+8]=s.x,E[W+q+9]=s.y,E[W+q+10]=s.z,E[W+q+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new ge(C,A)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ax(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class Pd extends Vt{constructor(e,t,n,s,r,o,a,c,l,h=tr){if(h!==tr&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===tr&&(n=xs),n===void 0&&h===dr&&(n=fr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Id=new Vt,Ou=new Pd(1,1),Ld=new Sd,Dd=new f0,Nd=new Rd,Bu=[],zu=[],ku=new Float32Array(16),Hu=new Float32Array(9),Vu=new Float32Array(4);function wr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ga(i,e){let t=zu[e];t===void 0&&(t=new Int32Array(e),zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Cx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Ix(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),Xt(t,n)}}function Lx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Hu.set(n),i.uniformMatrix3fv(this.addr,!1,Hu),Xt(t,n)}}function Dx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),Xt(t,n)}}function Nx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ux(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Ox(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Bx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function kx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Hx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Vx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=vd,r=Ou):r=Id,t.setTexture2D(e||r,s)}function Gx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dd,s)}function Wx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Nd,s)}function Xx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ld,s)}function qx(i){switch(i){case 5126:return Tx;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return Ix;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Nx;case 35667:case 35671:return Ux;case 35668:case 35672:return Fx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return zx;case 36295:return kx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}function jx(i,e){i.uniform1fv(this.addr,e)}function Yx(i,e){const t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function Kx(i,e){const t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function Zx(i,e){const t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function Jx(i,e){const t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $x(i,e){const t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qx(i,e){const t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ev(i,e){i.uniform1iv(this.addr,e)}function tv(i,e){i.uniform2iv(this.addr,e)}function nv(i,e){i.uniform3iv(this.addr,e)}function iv(i,e){i.uniform4iv(this.addr,e)}function sv(i,e){i.uniform1uiv(this.addr,e)}function rv(i,e){i.uniform2uiv(this.addr,e)}function ov(i,e){i.uniform3uiv(this.addr,e)}function av(i,e){i.uniform4uiv(this.addr,e)}function cv(i,e,t){const n=this.cache,s=e.length,r=Ga(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Id,r[o])}function lv(i,e,t){const n=this.cache,s=e.length,r=Ga(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Dd,r[o])}function hv(i,e,t){const n=this.cache,s=e.length,r=Ga(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Nd,r[o])}function uv(i,e,t){const n=this.cache,s=e.length,r=Ga(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ld,r[o])}function fv(i){switch(i){case 5126:return jx;case 35664:return Yx;case 35665:return Kx;case 35666:return Zx;case 35674:return Jx;case 35675:return $x;case 35676:return Qx;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return ov;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}class dv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qx(t.type)}}class pv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fv(t.type)}}class mv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Lc=/(\w+)(\])?(\[|\.)?/g;function Gu(i,e){i.seq.push(e),i.map[e.id]=e}function gv(i,e,t){const n=i.name,s=n.length;for(Lc.lastIndex=0;;){const r=Lc.exec(n),o=Lc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gu(t,l===void 0?new dv(a,i,e):new pv(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new mv(a),Gu(t,u)),t=u}}}class xa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);gv(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Wu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _v=37297;let xv=0;function vv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function yv(i){const e=lt.getPrimaries(lt.workingColorSpace),t=lt.getPrimaries(i);let n;switch(e===t?n="":e===Ra&&t===Ta?n="LinearDisplayP3ToLinearSRGB":e===Ta&&t===Ra&&(n="LinearSRGBToLinearDisplayP3"),i){case tn:case Va:return[n,"LinearTransferOETF"];case Dt:case vh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Xu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+vv(i.getShaderSource(e),o)}else return s}function Mv(i,e){const t=yv(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Sv(i,e){let t;switch(e){case xm:t="Linear";break;case vm:t="Reinhard";break;case ym:t="Cineon";break;case rd:t="ACESFilmic";break;case Sm:t="AgX";break;case wm:t="Neutral";break;case Mm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qo=new R;function wv(){lt.getLuminanceCoefficients(qo);const i=qo.x.toFixed(4),e=qo.y.toFixed(4),t=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Ev(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Av(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xr(i){return i!==""}function qu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ju(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(i){return i.replace(Tv,Cv)}const Rv=new Map;function Cv(i,e){let t=Je[e];if(t===void 0){const n=Rv.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gl(t)}const Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(i){return i.replace(Pv,Iv)}function Iv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ku(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Lv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===id?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Dv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function Uv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sd:e="ENVMAP_BLENDING_MULTIPLY";break;case gm:e="ENVMAP_BLENDING_MIX";break;case _m:e="ENVMAP_BLENDING_ADD";break}return e}function Fv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Ov(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Lv(t),l=Dv(t),h=Nv(t),u=Uv(t),f=Fv(t),d=bv(t),g=Ev(r),x=s.createProgram();let p,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`)):(p=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),m=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Mv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=Gl(o),o=qu(o,t),o=ju(o,t),a=Gl(a),a=qu(a,t),a=ju(a,t),o=Yu(o),a=Yu(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=S+p+o,w=S+m+a,C=Wu(s,s.VERTEX_SHADER,y),A=Wu(s,s.FRAGMENT_SHADER,w);s.attachShader(x,C),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(M){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(C).trim(),V=s.getShaderInfoLog(A).trim();let W=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,A);else{const q=Xu(s,C,"vertex"),X=Xu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+D+`
`+q+`
`+X)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||V==="")&&(B=!1);B&&(M.diagnostics={runnable:W,programLog:D,vertexShader:{log:U,prefix:p},fragmentShader:{log:V,prefix:m}})}s.deleteShader(C),s.deleteShader(A),b=new xa(s,x),P=Av(s,x)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let P;this.getAttributes=function(){return P===void 0&&E(this),P};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,_v)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}let Bv=0;class zv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kv(e),t.set(e,n)),n}}class kv{constructor(e){this.id=Bv++,this.code=e,this.usedTimes=0}}function Hv(i,e,t,n,s,r,o){const a=new Mh,c=new zv,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures;let g=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,D,U,V){const W=U.fog,B=V.geometry,q=_.isMeshStandardMaterial?U.environment:null,X=(_.isMeshStandardMaterial?t:e).get(_.envMap||q),ne=X&&X.mapping===ka?X.image.height:null,de=x[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,We=ce!==void 0?ce.length:0;let Ze=0;B.morphAttributes.position!==void 0&&(Ze=1),B.morphAttributes.normal!==void 0&&(Ze=2),B.morphAttributes.color!==void 0&&(Ze=3);let ie,J,ue,le;if(de){const yn=ei[de];ie=yn.vertexShader,J=yn.fragmentShader}else ie=_.vertexShader,J=_.fragmentShader,c.update(_),ue=c.getVertexShaderID(_),le=c.getFragmentShaderID(_);const Me=i.getRenderTarget(),Se=V.isInstancedMesh===!0,Ee=V.isBatchedMesh===!0,Ne=!!_.map,ee=!!_.matcap,I=!!X,oe=!!_.aoMap,fe=!!_.lightMap,ae=!!_.bumpMap,pe=!!_.normalMap,Pe=!!_.displacementMap,ye=!!_.emissiveMap,L=!!_.metalnessMap,v=!!_.roughnessMap,N=_.anisotropy>0,F=_.clearcoat>0,k=_.dispersion>0,O=_.iridescence>0,Q=_.sheen>0,Z=_.transmission>0,se=N&&!!_.anisotropyMap,me=F&&!!_.clearcoatMap,$=F&&!!_.clearcoatNormalMap,K=F&&!!_.clearcoatRoughnessMap,Ae=O&&!!_.iridescenceMap,ve=O&&!!_.iridescenceThicknessMap,_e=Q&&!!_.sheenColorMap,He=Q&&!!_.sheenRoughnessMap,Ve=!!_.specularMap,dt=!!_.specularColorMap,z=!!_.specularIntensityMap,Ie=Z&&!!_.transmissionMap,te=Z&&!!_.thicknessMap,he=!!_.gradientMap,Te=!!_.alphaMap,Le=_.alphaTest>0,ot=!!_.alphaHash,Ut=!!_.extensions;let vn=Ji;_.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(vn=i.toneMapping);const ht={shaderID:de,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:J,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:Ee,batchingColor:Ee&&V._colorsTexture!==null,instancing:Se,instancingColor:Se&&V.instanceColor!==null,instancingMorph:Se&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:tn,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:ee,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:ne,aoMap:oe,lightMap:fe,bumpMap:ae,normalMap:pe,displacementMap:d&&Pe,emissiveMap:ye,normalMapObjectSpace:pe&&_.normalMapType===Lm,normalMapTangentSpace:pe&&_.normalMapType===xd,metalnessMap:L,roughnessMap:v,anisotropy:N,anisotropyMap:se,clearcoat:F,clearcoatMap:me,clearcoatNormalMap:$,clearcoatRoughnessMap:K,dispersion:k,iridescence:O,iridescenceMap:Ae,iridescenceThicknessMap:ve,sheen:Q,sheenColorMap:_e,sheenRoughnessMap:He,specularMap:Ve,specularColorMap:dt,specularIntensityMap:z,transmission:Z,transmissionMap:Ie,thicknessMap:te,gradientMap:he,opaque:_.transparent===!1&&_.blending===er&&_.alphaToCoverage===!1,alphaMap:Te,alphaTest:Le,alphaHash:ot,combine:_.combine,mapUv:Ne&&p(_.map.channel),aoMapUv:oe&&p(_.aoMap.channel),lightMapUv:fe&&p(_.lightMap.channel),bumpMapUv:ae&&p(_.bumpMap.channel),normalMapUv:pe&&p(_.normalMap.channel),displacementMapUv:Pe&&p(_.displacementMap.channel),emissiveMapUv:ye&&p(_.emissiveMap.channel),metalnessMapUv:L&&p(_.metalnessMap.channel),roughnessMapUv:v&&p(_.roughnessMap.channel),anisotropyMapUv:se&&p(_.anisotropyMap.channel),clearcoatMapUv:me&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:$&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:He&&p(_.sheenRoughnessMap.channel),specularMapUv:Ve&&p(_.specularMap.channel),specularColorMapUv:dt&&p(_.specularColorMap.channel),specularIntensityMapUv:z&&p(_.specularIntensityMap.channel),transmissionMapUv:Ie&&p(_.transmissionMap.channel),thicknessMapUv:te&&p(_.thicknessMap.channel),alphaMapUv:Te&&p(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(pe||N),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!B.attributes.uv&&(Ne||Te),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:V.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:We,morphTextureStride:Ze,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:vn,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&lt.getTransfer(_.map.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ft,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ut&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&_.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function S(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)M.push(D),M.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(y(M,_),w(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function y(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function w(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),_.push(a.mask)}function C(_){const M=x[_.type];let D;if(M){const U=ei[M];D=b0.clone(U.uniforms)}else D=_.uniforms;return D}function A(_,M){let D;for(let U=0,V=h.length;U<V;U++){const W=h[U];if(W.cacheKey===M){D=W,++D.usedTimes;break}}return D===void 0&&(D=new Ov(i,M,_,r),h.push(D)),D}function E(_){if(--_.usedTimes===0){const M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function b(_){c.remove(_)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:C,acquireProgram:A,releaseProgram:E,releaseShaderCache:b,programs:h,dispose:P}}function Vv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ju(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,f,d,g,x,p){const m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(u,f,d,g,x,p){const m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||Gv),n.length>1&&n.sort(f||Zu),s.length>1&&s.sort(f||Zu)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Wv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ju,i.set(n,[o])):s>=r.length?(o=new Ju,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Be};break;case"SpotLight":t={position:new R,direction:new R,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function qv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let jv=0;function Yv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kv(i){const e=new Xv,t=qv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const s=new R,r=new Ce,o=new Ce;function a(l){let h=0,u=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,S=0,y=0,w=0,C=0,A=0,E=0;l.sort(Yv);for(let P=0,_=l.length;P<_;P++){const M=l[P],D=M.color,U=M.intensity,V=M.distance,W=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=D.r*U,u+=D.g*U,f+=D.b*U;else if(M.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(M.sh.coefficients[B],U);E++}else if(M.isDirectionalLight){const B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const q=M.shadow,X=t.get(M);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=M.shadow.matrix,S++}n.directional[d]=B,d++}else if(M.isSpotLight){const B=e.get(M);B.position.setFromMatrixPosition(M.matrixWorld),B.color.copy(D).multiplyScalar(U),B.distance=V,B.coneCos=Math.cos(M.angle),B.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),B.decay=M.decay,n.spot[x]=B;const q=M.shadow;if(M.map&&(n.spotLightMap[C]=M.map,C++,q.updateMatrices(M),M.castShadow&&A++),n.spotLightMatrix[x]=q.matrix,M.castShadow){const X=t.get(M);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=W,w++}x++}else if(M.isRectAreaLight){const B=e.get(M);B.color.copy(D).multiplyScalar(U),B.halfWidth.set(M.width*.5,0,0),B.halfHeight.set(0,M.height*.5,0),n.rectArea[p]=B,p++}else if(M.isPointLight){const B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),B.distance=M.distance,B.decay=M.decay,M.castShadow){const q=M.shadow,X=t.get(M);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=M.shadow.matrix,y++}n.point[g]=B,g++}else if(M.isHemisphereLight){const B=e.get(M);B.skyColor.copy(M.color).multiplyScalar(U),B.groundColor.copy(M.groundColor).multiplyScalar(U),n.hemi[m]=B,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const b=n.hash;(b.directionalLength!==d||b.pointLength!==g||b.spotLength!==x||b.rectAreaLength!==p||b.hemiLength!==m||b.numDirectionalShadows!==S||b.numPointShadows!==y||b.numSpotShadows!==w||b.numSpotMaps!==C||b.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=w+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,b.directionalLength=d,b.pointLength=g,b.spotLength=x,b.rectAreaLength=p,b.hemiLength=m,b.numDirectionalShadows=S,b.numPointShadows=y,b.numSpotShadows=w,b.numSpotMaps=C,b.numLightProbes=E,n.version=jv++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){const y=l[m];if(y.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(y.isSpotLight){const w=n.spot[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const w=n.rectArea[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const w=n.hemi[x];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function $u(i){const e=new Kv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Zv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new $u(i),e.set(s,[a])):r>=o.length?(a=new $u(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Jv extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $v extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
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
}`;function ty(i,e,t){let n=new Sh;const s=new ge,r=new ge,o=new ut,a=new Jv({depthPacking:Im}),c=new $v,l={},h=t.maxTextureSize,u={[Li]:ln,[ln]:Li,[ft]:ft},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Qv,fragmentShader:ey}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new re(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let m=this.type;this.render=function(A,E,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const P=i.getRenderTarget(),_=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Zi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=m!==wi&&this.type===wi,V=m===wi&&this.type!==wi;for(let W=0,B=A.length;W<B;W++){const q=A[W],X=q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ne=X.getFrameExtents();if(s.multiply(ne),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,X.mapSize.y=r.y)),X.map===null||U===!0||V===!0){const ce=this.type!==wi?{minFilter:pn,magFilter:pn}:{};X.map!==null&&X.map.dispose(),X.map=new vs(s.x,s.y,ce),X.map.texture.name=q.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const de=X.getViewportCount();for(let ce=0;ce<de;ce++){const We=X.getViewport(ce);o.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),D.viewport(o),X.updateMatrices(q,ce),n=X.getFrustum(),w(E,b,X.camera,q,this.type)}X.isPointLightShadow!==!0&&this.type===wi&&S(X,b),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,_,M)};function S(A,E){const b=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new vs(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,b,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,b,d,x,null)}function y(A,E,b,P){let _=null;const M=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(M!==void 0)_=M;else if(_=b.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=_.uuid,U=E.uuid;let V=l[D];V===void 0&&(V={},l[D]=V);let W=V[U];W===void 0&&(W=_.clone(),V[U]=W,E.addEventListener("dispose",C)),_=W}if(_.visible=E.visible,_.wireframe=E.wireframe,P===wi?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,b.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=i.properties.get(_);D.light=b}return _}function w(A,E,b,P,_){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===wi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const U=e.update(A),V=A.material;if(Array.isArray(V)){const W=U.groups;for(let B=0,q=W.length;B<q;B++){const X=W[B],ne=V[X.materialIndex];if(ne&&ne.visible){const de=y(A,ne,P,_);A.onBeforeShadow(i,A,E,b,U,de,X),i.renderBufferDirect(b,null,U,de,A,X),A.onAfterShadow(i,A,E,b,U,de,X)}}}else if(V.visible){const W=y(A,V,P,_);A.onBeforeShadow(i,A,E,b,U,W,null),i.renderBufferDirect(b,null,U,W,A,null),A.onAfterShadow(i,A,E,b,U,W,null)}}const D=A.children;for(let U=0,V=D.length;U<V;U++)w(D[U],E,b,P,_)}function C(A){A.target.removeEventListener("dispose",C);for(const b in l){const P=l[b],_=A.target.uuid;_ in P&&(P[_].dispose(),delete P[_])}}}const ny={[ol]:al,[cl]:ul,[ll]:fl,[lr]:hl,[al]:ol,[ul]:cl,[fl]:ll,[hl]:lr};function iy(i){function e(){let z=!1;const Ie=new ut;let te=null;const he=new ut(0,0,0,0);return{setMask:function(Te){te!==Te&&!z&&(i.colorMask(Te,Te,Te,Te),te=Te)},setLocked:function(Te){z=Te},setClear:function(Te,Le,ot,Ut,vn){vn===!0&&(Te*=Ut,Le*=Ut,ot*=Ut),Ie.set(Te,Le,ot,Ut),he.equals(Ie)===!1&&(i.clearColor(Te,Le,ot,Ut),he.copy(Ie))},reset:function(){z=!1,te=null,he.set(-1,0,0,0)}}}function t(){let z=!1,Ie=!1,te=null,he=null,Te=null;return{setReversed:function(Le){Ie=Le},setTest:function(Le){Le?ue(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Le){te!==Le&&!z&&(i.depthMask(Le),te=Le)},setFunc:function(Le){if(Ie&&(Le=ny[Le]),he!==Le){switch(Le){case ol:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Le}},setLocked:function(Le){z=Le},setClear:function(Le){Te!==Le&&(i.clearDepth(Le),Te=Le)},reset:function(){z=!1,te=null,he=null,Te=null}}}function n(){let z=!1,Ie=null,te=null,he=null,Te=null,Le=null,ot=null,Ut=null,vn=null;return{setTest:function(ht){z||(ht?ue(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(ht){Ie!==ht&&!z&&(i.stencilMask(ht),Ie=ht)},setFunc:function(ht,yn,mi){(te!==ht||he!==yn||Te!==mi)&&(i.stencilFunc(ht,yn,mi),te=ht,he=yn,Te=mi)},setOp:function(ht,yn,mi){(Le!==ht||ot!==yn||Ut!==mi)&&(i.stencilOp(ht,yn,mi),Le=ht,ot=yn,Ut=mi)},setLocked:function(ht){z=ht},setClear:function(ht){vn!==ht&&(i.clearStencil(ht),vn=ht)},reset:function(){z=!1,Ie=null,te=null,he=null,Te=null,Le=null,ot=null,Ut=null,vn=null}}}const s=new e,r=new t,o=new n,a=new WeakMap,c=new WeakMap;let l={},h={},u=new WeakMap,f=[],d=null,g=!1,x=null,p=null,m=null,S=null,y=null,w=null,C=null,A=new Be(0,0,0),E=0,b=!1,P=null,_=null,M=null,D=null,U=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,B=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=B>=1):q.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=B>=2);let X=null,ne={};const de=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),We=new ut().fromArray(de),Ze=new ut().fromArray(ce);function ie(z,Ie,te,he){const Te=new Uint8Array(4),Le=i.createTexture();i.bindTexture(z,Le),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<te;ot++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Ie+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Le}const J={};J[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),r.setFunc(lr),fe(!1),ae(ru),ue(i.CULL_FACE),I(Zi);function ue(z){l[z]!==!0&&(i.enable(z),l[z]=!0)}function le(z){l[z]!==!1&&(i.disable(z),l[z]=!1)}function Me(z,Ie){return h[z]!==Ie?(i.bindFramebuffer(z,Ie),h[z]=Ie,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ie),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Se(z,Ie){let te=f,he=!1;if(z){te=u.get(Ie),te===void 0&&(te=[],u.set(Ie,te));const Te=z.textures;if(te.length!==Te.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,ot=Te.length;Le<ot;Le++)te[Le]=i.COLOR_ATTACHMENT0+Le;te.length=Te.length,he=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,he=!0);he&&i.drawBuffers(te)}function Ee(z){return d!==z?(i.useProgram(z),d=z,!0):!1}const Ne={[hs]:i.FUNC_ADD,[Qp]:i.FUNC_SUBTRACT,[em]:i.FUNC_REVERSE_SUBTRACT};Ne[tm]=i.MIN,Ne[nm]=i.MAX;const ee={[im]:i.ZERO,[sm]:i.ONE,[rm]:i.SRC_COLOR,[sl]:i.SRC_ALPHA,[um]:i.SRC_ALPHA_SATURATE,[lm]:i.DST_COLOR,[am]:i.DST_ALPHA,[om]:i.ONE_MINUS_SRC_COLOR,[rl]:i.ONE_MINUS_SRC_ALPHA,[hm]:i.ONE_MINUS_DST_COLOR,[cm]:i.ONE_MINUS_DST_ALPHA,[fm]:i.CONSTANT_COLOR,[dm]:i.ONE_MINUS_CONSTANT_COLOR,[pm]:i.CONSTANT_ALPHA,[mm]:i.ONE_MINUS_CONSTANT_ALPHA};function I(z,Ie,te,he,Te,Le,ot,Ut,vn,ht){if(z===Zi){g===!0&&(le(i.BLEND),g=!1);return}if(g===!1&&(ue(i.BLEND),g=!0),z!==$p){if(z!==x||ht!==b){if((p!==hs||y!==hs)&&(i.blendEquation(i.FUNC_ADD),p=hs,y=hs),ht)switch(z){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}m=null,S=null,w=null,C=null,A.set(0,0,0),E=0,x=z,b=ht}return}Te=Te||Ie,Le=Le||te,ot=ot||he,(Ie!==p||Te!==y)&&(i.blendEquationSeparate(Ne[Ie],Ne[Te]),p=Ie,y=Te),(te!==m||he!==S||Le!==w||ot!==C)&&(i.blendFuncSeparate(ee[te],ee[he],ee[Le],ee[ot]),m=te,S=he,w=Le,C=ot),(Ut.equals(A)===!1||vn!==E)&&(i.blendColor(Ut.r,Ut.g,Ut.b,vn),A.copy(Ut),E=vn),x=z,b=!1}function oe(z,Ie){z.side===ft?le(i.CULL_FACE):ue(i.CULL_FACE);let te=z.side===ln;Ie&&(te=!te),fe(te),z.blending===er&&z.transparent===!1?I(Zi):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),s.setMask(z.colorWrite);const he=z.stencilWrite;o.setTest(he),he&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Pe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(z){P!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),P=z)}function ae(z){z!==Zp?(ue(i.CULL_FACE),z!==_&&(z===ru?i.cullFace(i.BACK):z===Jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),_=z}function pe(z){z!==M&&(W&&i.lineWidth(z),M=z)}function Pe(z,Ie,te){z?(ue(i.POLYGON_OFFSET_FILL),(D!==Ie||U!==te)&&(i.polygonOffset(Ie,te),D=Ie,U=te)):le(i.POLYGON_OFFSET_FILL)}function ye(z){z?ue(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function L(z){z===void 0&&(z=i.TEXTURE0+V-1),X!==z&&(i.activeTexture(z),X=z)}function v(z,Ie,te){te===void 0&&(X===null?te=i.TEXTURE0+V-1:te=X);let he=ne[te];he===void 0&&(he={type:void 0,texture:void 0},ne[te]=he),(he.type!==z||he.texture!==Ie)&&(X!==te&&(i.activeTexture(te),X=te),i.bindTexture(z,Ie||J[z]),he.type=z,he.texture=Ie)}function N(){const z=ne[X];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function F(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function k(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function O(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(z){We.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),We.copy(z))}function _e(z){Ze.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ze.copy(z))}function He(z,Ie){let te=c.get(Ie);te===void 0&&(te=new WeakMap,c.set(Ie,te));let he=te.get(z);he===void 0&&(he=i.getUniformBlockIndex(Ie,z.name),te.set(z,he))}function Ve(z,Ie){const he=c.get(Ie).get(z);a.get(Ie)!==he&&(i.uniformBlockBinding(Ie,he,z.__bindingPointIndex),a.set(Ie,he))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},X=null,ne={},h={},u=new WeakMap,f=[],d=null,g=!1,x=null,p=null,m=null,S=null,y=null,w=null,C=null,A=new Be(0,0,0),E=0,b=!1,P=null,_=null,M=null,D=null,U=null,We.set(0,0,i.canvas.width,i.canvas.height),Ze.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ue,disable:le,bindFramebuffer:Me,drawBuffers:Se,useProgram:Ee,setBlending:I,setMaterial:oe,setFlipSided:fe,setCullFace:ae,setLineWidth:pe,setPolygonOffset:Pe,setScissorTest:ye,activeTexture:L,bindTexture:v,unbindTexture:N,compressedTexImage2D:F,compressedTexImage3D:k,texImage2D:K,texImage3D:Ae,updateUBOMapping:He,uniformBlockBinding:Ve,texStorage2D:me,texStorage3D:$,texSubImage2D:O,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:se,scissor:ve,viewport:_e,reset:dt}}function Qu(i,e,t,n){const s=sy(n);switch(t){case ud:return i*e;case dd:return i*e;case pd:return i*e*2;case Ha:return i*e/s.components*s.byteLength;case mh:return i*e/s.components*s.byteLength;case md:return i*e*2/s.components*s.byteLength;case gh:return i*e*2/s.components*s.byteLength;case fd:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case _h:return i*e*4/s.components*s.byteLength;case fa:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:case xl:return Math.max(i,16)*Math.max(e,8)/4;case ml:case _l:return Math.max(i,8)*Math.max(e,8)/2;case vl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ga:case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gd:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sy(i){switch(i){case Ni:case cd:return{byteLength:1,components:1};case oo:case ld:case yo:return{byteLength:2,components:1};case dh:case ph:return{byteLength:2,components:4};case xs:case fh:case qn:return{byteLength:4,components:1};case hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ry(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,v){return d?new OffscreenCanvas(L,v):lo("canvas")}function x(L,v,N){let F=1;const k=ye(L);if((k.width>N||k.height>N)&&(F=N/Math.max(k.width,k.height)),F<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const O=Math.floor(F*k.width),Q=Math.floor(F*k.height);u===void 0&&(u=g(O,Q));const Z=v?g(O,Q):u;return Z.width=O,Z.height=Q,Z.getContext("2d").drawImage(L,0,0,O,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+O+"x"+Q+")."),Z}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),L;return L}function p(L){return L.generateMipmaps&&L.minFilter!==pn&&L.minFilter!==cn}function m(L){i.generateMipmap(L)}function S(L,v,N,F,k=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let O=v;if(v===i.RED&&(N===i.FLOAT&&(O=i.R32F),N===i.HALF_FLOAT&&(O=i.R16F),N===i.UNSIGNED_BYTE&&(O=i.R8)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.R8UI),N===i.UNSIGNED_SHORT&&(O=i.R16UI),N===i.UNSIGNED_INT&&(O=i.R32UI),N===i.BYTE&&(O=i.R8I),N===i.SHORT&&(O=i.R16I),N===i.INT&&(O=i.R32I)),v===i.RG&&(N===i.FLOAT&&(O=i.RG32F),N===i.HALF_FLOAT&&(O=i.RG16F),N===i.UNSIGNED_BYTE&&(O=i.RG8)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RG8UI),N===i.UNSIGNED_SHORT&&(O=i.RG16UI),N===i.UNSIGNED_INT&&(O=i.RG32UI),N===i.BYTE&&(O=i.RG8I),N===i.SHORT&&(O=i.RG16I),N===i.INT&&(O=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RGB8UI),N===i.UNSIGNED_SHORT&&(O=i.RGB16UI),N===i.UNSIGNED_INT&&(O=i.RGB32UI),N===i.BYTE&&(O=i.RGB8I),N===i.SHORT&&(O=i.RGB16I),N===i.INT&&(O=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),N===i.UNSIGNED_INT&&(O=i.RGBA32UI),N===i.BYTE&&(O=i.RGBA8I),N===i.SHORT&&(O=i.RGBA16I),N===i.INT&&(O=i.RGBA32I)),v===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),v===i.RGBA){const Q=k?Aa:lt.getTransfer(F);N===i.FLOAT&&(O=i.RGBA32F),N===i.HALF_FLOAT&&(O=i.RGBA16F),N===i.UNSIGNED_BYTE&&(O=Q===wt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function y(L,v){let N;return L?v===null||v===xs||v===fr?N=i.DEPTH24_STENCIL8:v===qn?N=i.DEPTH32F_STENCIL8:v===oo&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===xs||v===fr?N=i.DEPTH_COMPONENT24:v===qn?N=i.DEPTH_COMPONENT32F:v===oo&&(N=i.DEPTH_COMPONENT16),N}function w(L,v){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==cn?Math.log2(Math.max(v.width,v.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?v.mipmaps.length:1}function C(L){const v=L.target;v.removeEventListener("dispose",C),E(v),v.isVideoTexture&&h.delete(v)}function A(L){const v=L.target;v.removeEventListener("dispose",A),P(v)}function E(L){const v=n.get(L);if(v.__webglInit===void 0)return;const N=L.source,F=f.get(N);if(F){const k=F[v.__cacheKey];k.usedTimes--,k.usedTimes===0&&b(L),Object.keys(F).length===0&&f.delete(N)}n.remove(L)}function b(L){const v=n.get(L);i.deleteTexture(v.__webglTexture);const N=L.source,F=f.get(N);delete F[v.__cacheKey],o.memory.textures--}function P(L){const v=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(v.__webglFramebuffer[F]))for(let k=0;k<v.__webglFramebuffer[F].length;k++)i.deleteFramebuffer(v.__webglFramebuffer[F][k]);else i.deleteFramebuffer(v.__webglFramebuffer[F]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[F])}else{if(Array.isArray(v.__webglFramebuffer))for(let F=0;F<v.__webglFramebuffer.length;F++)i.deleteFramebuffer(v.__webglFramebuffer[F]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let F=0;F<v.__webglColorRenderbuffer.length;F++)v.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[F]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const N=L.textures;for(let F=0,k=N.length;F<k;F++){const O=n.get(N[F]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(N[F])}n.remove(L)}let _=0;function M(){_=0}function D(){const L=_;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),_+=1,L}function U(L){const v=[];return v.push(L.wrapS),v.push(L.wrapT),v.push(L.wrapR||0),v.push(L.magFilter),v.push(L.minFilter),v.push(L.anisotropy),v.push(L.internalFormat),v.push(L.format),v.push(L.type),v.push(L.generateMipmaps),v.push(L.premultiplyAlpha),v.push(L.flipY),v.push(L.unpackAlignment),v.push(L.colorSpace),v.join()}function V(L,v){const N=n.get(L);if(L.isVideoTexture&&pe(L),L.isRenderTargetTexture===!1&&L.version>0&&N.__version!==L.version){const F=L.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(N,L,v);return}}t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function W(L,v){const N=n.get(L);if(L.version>0&&N.__version!==L.version){Ze(N,L,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function B(L,v){const N=n.get(L);if(L.version>0&&N.__version!==L.version){Ze(N,L,v);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function q(L,v){const N=n.get(L);if(L.version>0&&N.__version!==L.version){ie(N,L,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}const X={[Di]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},ne={[pn]:i.NEAREST,[ad]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},de={[Dm]:i.NEVER,[zm]:i.ALWAYS,[Nm]:i.LESS,[vd]:i.LEQUAL,[Um]:i.EQUAL,[Bm]:i.GEQUAL,[Fm]:i.GREATER,[Om]:i.NOTEQUAL};function ce(L,v){if(v.type===qn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===cn||v.magFilter===ua||v.magFilter===Wr||v.magFilter===ni||v.minFilter===cn||v.minFilter===ua||v.minFilter===Wr||v.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,X[v.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,X[v.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,X[v.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ne[v.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ne[v.minFilter]),v.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,de[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===pn||v.minFilter!==Wr&&v.minFilter!==ni||v.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function We(L,v){let N=!1;L.__webglInit===void 0&&(L.__webglInit=!0,v.addEventListener("dispose",C));const F=v.source;let k=f.get(F);k===void 0&&(k={},f.set(F,k));const O=U(v);if(O!==L.__cacheKey){k[O]===void 0&&(k[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),k[O].usedTimes++;const Q=k[L.__cacheKey];Q!==void 0&&(k[L.__cacheKey].usedTimes--,Q.usedTimes===0&&b(v)),L.__cacheKey=O,L.__webglTexture=k[O].texture}return N}function Ze(L,v,N){let F=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(F=i.TEXTURE_3D);const k=We(L,v),O=v.source;t.bindTexture(F,L.__webglTexture,i.TEXTURE0+N);const Q=n.get(O);if(O.version!==Q.__version||k===!0){t.activeTexture(i.TEXTURE0+N);const Z=lt.getPrimaries(lt.workingColorSpace),se=v.colorSpace===Yi?null:lt.getPrimaries(v.colorSpace),me=v.colorSpace===Yi||Z===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let $=x(v.image,!1,s.maxTextureSize);$=Pe(v,$);const K=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type);let ve=S(v.internalFormat,K,Ae,v.colorSpace,v.isVideoTexture);ce(F,v);let _e;const He=v.mipmaps,Ve=v.isVideoTexture!==!0,dt=Q.__version===void 0||k===!0,z=O.dataReady,Ie=w(v,$);if(v.isDepthTexture)ve=y(v.format===dr,v.type),dt&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,ve,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,ve,$.width,$.height,0,K,Ae,null));else if(v.isDataTexture)if(He.length>0){Ve&&dt&&t.texStorage2D(i.TEXTURE_2D,Ie,ve,He[0].width,He[0].height);for(let te=0,he=He.length;te<he;te++)_e=He[te],Ve?z&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,_e.width,_e.height,K,Ae,_e.data):t.texImage2D(i.TEXTURE_2D,te,ve,_e.width,_e.height,0,K,Ae,_e.data);v.generateMipmaps=!1}else Ve?(dt&&t.texStorage2D(i.TEXTURE_2D,Ie,ve,$.width,$.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$.width,$.height,K,Ae,$.data)):t.texImage2D(i.TEXTURE_2D,0,ve,$.width,$.height,0,K,Ae,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ve&&dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ve,He[0].width,He[0].height,$.depth);for(let te=0,he=He.length;te<he;te++)if(_e=He[te],v.format!==Nn)if(K!==null)if(Ve){if(z)if(v.layerUpdates.size>0){const Te=Qu(_e.width,_e.height,v.format,v.type);for(const Le of v.layerUpdates){const ot=_e.data.subarray(Le*Te/_e.data.BYTES_PER_ELEMENT,(Le+1)*Te/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Le,_e.width,_e.height,1,K,ot,0,0)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,_e.width,_e.height,$.depth,K,_e.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,ve,_e.width,_e.height,$.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,_e.width,_e.height,$.depth,K,Ae,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,ve,_e.width,_e.height,$.depth,0,K,Ae,_e.data)}else{Ve&&dt&&t.texStorage2D(i.TEXTURE_2D,Ie,ve,He[0].width,He[0].height);for(let te=0,he=He.length;te<he;te++)_e=He[te],v.format!==Nn?K!==null?Ve?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,_e.width,_e.height,K,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,te,ve,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?z&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,_e.width,_e.height,K,Ae,_e.data):t.texImage2D(i.TEXTURE_2D,te,ve,_e.width,_e.height,0,K,Ae,_e.data)}else if(v.isDataArrayTexture)if(Ve){if(dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ve,$.width,$.height,$.depth),z)if(v.layerUpdates.size>0){const te=Qu($.width,$.height,v.format,v.type);for(const he of v.layerUpdates){const Te=$.data.subarray(he*te/$.data.BYTES_PER_ELEMENT,(he+1)*te/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,$.width,$.height,1,K,Ae,Te)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,K,Ae,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,$.width,$.height,$.depth,0,K,Ae,$.data);else if(v.isData3DTexture)Ve?(dt&&t.texStorage3D(i.TEXTURE_3D,Ie,ve,$.width,$.height,$.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,K,Ae,$.data)):t.texImage3D(i.TEXTURE_3D,0,ve,$.width,$.height,$.depth,0,K,Ae,$.data);else if(v.isFramebufferTexture){if(dt)if(Ve)t.texStorage2D(i.TEXTURE_2D,Ie,ve,$.width,$.height);else{let te=$.width,he=$.height;for(let Te=0;Te<Ie;Te++)t.texImage2D(i.TEXTURE_2D,Te,ve,te,he,0,K,Ae,null),te>>=1,he>>=1}}else if(He.length>0){if(Ve&&dt){const te=ye(He[0]);t.texStorage2D(i.TEXTURE_2D,Ie,ve,te.width,te.height)}for(let te=0,he=He.length;te<he;te++)_e=He[te],Ve?z&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,K,Ae,_e):t.texImage2D(i.TEXTURE_2D,te,ve,K,Ae,_e);v.generateMipmaps=!1}else if(Ve){if(dt){const te=ye($);t.texStorage2D(i.TEXTURE_2D,Ie,ve,te.width,te.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,K,Ae,$)}else t.texImage2D(i.TEXTURE_2D,0,ve,K,Ae,$);p(v)&&m(F),Q.__version=O.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function ie(L,v,N){if(v.image.length!==6)return;const F=We(L,v),k=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+N);const O=n.get(k);if(k.version!==O.__version||F===!0){t.activeTexture(i.TEXTURE0+N);const Q=lt.getPrimaries(lt.workingColorSpace),Z=v.colorSpace===Yi?null:lt.getPrimaries(v.colorSpace),se=v.colorSpace===Yi||Q===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const me=v.isCompressedTexture||v.image[0].isCompressedTexture,$=v.image[0]&&v.image[0].isDataTexture,K=[];for(let he=0;he<6;he++)!me&&!$?K[he]=x(v.image[he],!0,s.maxCubemapSize):K[he]=$?v.image[he].image:v.image[he],K[he]=Pe(v,K[he]);const Ae=K[0],ve=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),He=S(v.internalFormat,ve,_e,v.colorSpace),Ve=v.isVideoTexture!==!0,dt=O.__version===void 0||F===!0,z=k.dataReady;let Ie=w(v,Ae);ce(i.TEXTURE_CUBE_MAP,v);let te;if(me){Ve&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,He,Ae.width,Ae.height);for(let he=0;he<6;he++){te=K[he].mipmaps;for(let Te=0;Te<te.length;Te++){const Le=te[Te];v.format!==Nn?ve!==null?Ve?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Te,0,0,Le.width,Le.height,ve,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Te,He,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Te,0,0,Le.width,Le.height,ve,_e,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Te,He,Le.width,Le.height,0,ve,_e,Le.data)}}}else{if(te=v.mipmaps,Ve&&dt){te.length>0&&Ie++;const he=ye(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,He,he.width,he.height)}for(let he=0;he<6;he++)if($){Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,K[he].width,K[he].height,ve,_e,K[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,He,K[he].width,K[he].height,0,ve,_e,K[he].data);for(let Te=0;Te<te.length;Te++){const ot=te[Te].image[he].image;Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Te+1,0,0,ot.width,ot.height,ve,_e,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Te+1,He,ot.width,ot.height,0,ve,_e,ot.data)}}else{Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ve,_e,K[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,He,ve,_e,K[he]);for(let Te=0;Te<te.length;Te++){const Le=te[Te];Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Te+1,0,0,ve,_e,Le.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Te+1,He,ve,_e,Le.image[he])}}}p(v)&&m(i.TEXTURE_CUBE_MAP),O.__version=k.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function J(L,v,N,F,k,O){const Q=r.convert(N.format,N.colorSpace),Z=r.convert(N.type),se=S(N.internalFormat,Q,Z,N.colorSpace);if(!n.get(v).__hasExternalTextures){const $=Math.max(1,v.width>>O),K=Math.max(1,v.height>>O);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,O,se,$,K,v.depth,0,Q,Z,null):t.texImage2D(k,O,se,$,K,0,Q,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,k,n.get(N).__webglTexture,0,fe(v)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,k,n.get(N).__webglTexture,O),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(L,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,L),v.depthBuffer){const F=v.depthTexture,k=F&&F.isDepthTexture?F.type:null,O=y(v.stencilBuffer,k),Q=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=fe(v);ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,O,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,O,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,O,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,L)}else{const F=v.textures;for(let k=0;k<F.length;k++){const O=F[k],Q=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),se=S(O.internalFormat,Q,Z,O.colorSpace),me=fe(v);N&&ae(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,se,v.width,v.height):ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(L,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);const F=n.get(v.depthTexture).__webglTexture,k=fe(v);if(v.depthTexture.format===tr)ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0);else if(v.depthTexture.format===dr)ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0);else throw new Error("Unknown depthTexture format")}function Me(L){const v=n.get(L),N=L.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==L.depthTexture){const F=L.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),F){const k=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,F.removeEventListener("dispose",k)};F.addEventListener("dispose",k),v.__depthDisposeCallback=k}v.__boundDepthTexture=F}if(L.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");le(v.__webglFramebuffer,L)}else if(N){v.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[F]),v.__webglDepthbuffer[F]===void 0)v.__webglDepthbuffer[F]=i.createRenderbuffer(),ue(v.__webglDepthbuffer[F],L,!1);else{const k=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=v.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,O)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ue(v.__webglDepthbuffer,L,!1);else{const F=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,k)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(L,v,N){const F=n.get(L);v!==void 0&&J(F.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Me(L)}function Ee(L){const v=L.texture,N=n.get(L),F=n.get(v);L.addEventListener("dispose",A);const k=L.textures,O=L.isWebGLCubeRenderTarget===!0,Q=k.length>1;if(Q||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=v.version,o.memory.textures++),O){N.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[Z]=[];for(let se=0;se<v.mipmaps.length;se++)N.__webglFramebuffer[Z][se]=i.createFramebuffer()}else N.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)N.__webglFramebuffer[Z]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Q)for(let Z=0,se=k.length;Z<se;Z++){const me=n.get(k[Z]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ae(L)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Z=0;Z<k.length;Z++){const se=k[Z];N.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[Z]);const me=r.convert(se.format,se.colorSpace),$=r.convert(se.type),K=S(se.internalFormat,me,$,se.colorSpace,L.isXRRenderTarget===!0),Ae=fe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,K,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,N.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(N.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),ce(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps&&v.mipmaps.length>0)for(let se=0;se<v.mipmaps.length;se++)J(N.__webglFramebuffer[Z][se],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se);else J(N.__webglFramebuffer[Z],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);p(v)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){for(let Z=0,se=k.length;Z<se;Z++){const me=k[Z],$=n.get(me);t.bindTexture(i.TEXTURE_2D,$.__webglTexture),ce(i.TEXTURE_2D,me),J(N.__webglFramebuffer,L,me,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,0),p(me)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,F.__webglTexture),ce(Z,v),v.mipmaps&&v.mipmaps.length>0)for(let se=0;se<v.mipmaps.length;se++)J(N.__webglFramebuffer[se],L,v,i.COLOR_ATTACHMENT0,Z,se);else J(N.__webglFramebuffer,L,v,i.COLOR_ATTACHMENT0,Z,0);p(v)&&m(Z),t.unbindTexture()}L.depthBuffer&&Me(L)}function Ne(L){const v=L.textures;for(let N=0,F=v.length;N<F;N++){const k=v[N];if(p(k)){const O=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Q=n.get(k).__webglTexture;t.bindTexture(O,Q),m(O),t.unbindTexture()}}}const ee=[],I=[];function oe(L){if(L.samples>0){if(ae(L)===!1){const v=L.textures,N=L.width,F=L.height;let k=i.COLOR_BUFFER_BIT;const O=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(L),Z=v.length>1;if(Z)for(let se=0;se<v.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let se=0;se<v.length;se++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[se]);const me=n.get(v[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,N,F,0,0,N,F,k,i.NEAREST),c===!0&&(ee.length=0,I.length=0,ee.push(i.COLOR_ATTACHMENT0+se),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ee.push(O),I.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let se=0;se<v.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Q.__webglColorRenderbuffer[se]);const me=n.get(v[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const v=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function fe(L){return Math.min(s.maxSamples,L.samples)}function ae(L){const v=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function pe(L){const v=o.render.frame;h.get(L)!==v&&(h.set(L,v),L.update())}function Pe(L,v){const N=L.colorSpace,F=L.format,k=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||N!==tn&&N!==Yi&&(lt.getTransfer(N)===wt?(F!==Nn||k!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}function ye(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=M,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=B,this.setTextureCube=q,this.rebindTextures=Se,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ae}function oy(i,e){function t(n,s=Yi){let r;const o=lt.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return i.BYTE;if(n===ld)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===fh)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===yo)return i.HALF_FLOAT;if(n===ud)return i.ALPHA;if(n===fd)return i.RGB;if(n===Nn)return i.RGBA;if(n===dd)return i.LUMINANCE;if(n===pd)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===Ha)return i.RED;if(n===mh)return i.RED_INTEGER;if(n===md)return i.RG;if(n===gh)return i.RG_INTEGER;if(n===_h)return i.RGBA_INTEGER;if(n===fa||n===da||n===pa||n===ma)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===_l||n===xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===yl||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===yl)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===wl||n===bl||n===El||n===Al||n===Tl||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===Fl||n===Ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ga)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gd||n===Bl||n===zl||n===kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class ay extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Jt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cy={type:"move"};class Dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hy=`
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

}`;class uy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Vt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $n({vertexShader:ly,fragmentShader:hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fy extends bs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=new uy,p=t.getContextAttributes();let m=null,S=null;const y=[],w=[],C=new ge;let A=null;const E=new on;E.layers.enable(1),E.viewport=new ut;const b=new on;b.layers.enable(2),b.viewport=new ut;const P=[E,b],_=new ay;_.layers.enable(1),_.layers.enable(2);let M=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let J=y[ie];return J===void 0&&(J=new Dc,y[ie]=J),J.getTargetRaySpace()},this.getControllerGrip=function(ie){let J=y[ie];return J===void 0&&(J=new Dc,y[ie]=J),J.getGripSpace()},this.getHand=function(ie){let J=y[ie];return J===void 0&&(J=new Dc,y[ie]=J),J.getHandSpace()};function U(ie){const J=w.indexOf(ie.inputSource);if(J===-1)return;const ue=y[J];ue!==void 0&&(ue.update(ie.inputSource,ie.frame,l||o),ue.dispatchEvent({type:ie.type,data:ie.inputSource}))}function V(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",W);for(let ie=0;ie<y.length;ie++){const J=w[ie];J!==null&&(w[ie]=null,y[ie].disconnect(J))}M=null,D=null,x.reset(),e.setRenderTarget(m),d=null,f=null,u=null,s=null,S=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",V),s.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){const J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new vs(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,ue=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=p.stencil?dr:tr,ue=p.stencil?fr:xs);const Me={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new vs(f.textureWidth,f.textureHeight,{format:Nn,type:Ni,depthTexture:new Pd(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(ie){for(let J=0;J<ie.removed.length;J++){const ue=ie.removed[J],le=w.indexOf(ue);le>=0&&(w[le]=null,y[le].disconnect(ue))}for(let J=0;J<ie.added.length;J++){const ue=ie.added[J];let le=w.indexOf(ue);if(le===-1){for(let Se=0;Se<y.length;Se++)if(Se>=w.length){w.push(ue),le=Se;break}else if(w[Se]===null){w[Se]=ue,le=Se;break}if(le===-1)break}const Me=y[le];Me&&Me.connect(ue)}}const B=new R,q=new R;function X(ie,J,ue){B.setFromMatrixPosition(J.matrixWorld),q.setFromMatrixPosition(ue.matrixWorld);const le=B.distanceTo(q),Me=J.projectionMatrix.elements,Se=ue.projectionMatrix.elements,Ee=Me[14]/(Me[10]-1),Ne=Me[14]/(Me[10]+1),ee=(Me[9]+1)/Me[5],I=(Me[9]-1)/Me[5],oe=(Me[8]-1)/Me[0],fe=(Se[8]+1)/Se[0],ae=Ee*oe,pe=Ee*fe,Pe=le/(-oe+fe),ye=Pe*-oe;if(J.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(ye),ie.translateZ(Pe),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Me[10]===-1)ie.projectionMatrix.copy(J.projectionMatrix),ie.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const L=Ee+Pe,v=Ne+Pe,N=ae-ye,F=pe+(le-ye),k=ee*Ne/v*L,O=I*Ne/v*L;ie.projectionMatrix.makePerspective(N,F,k,O,L,v),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function ne(ie,J){J===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(J.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let J=ie.near,ue=ie.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(ue=x.depthFar)),_.near=b.near=E.near=J,_.far=b.far=E.far=ue,(M!==_.near||D!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,D=_.far);const le=ie.parent,Me=_.cameras;ne(_,le);for(let Se=0;Se<Me.length;Se++)ne(Me[Se],le);Me.length===2?X(_,E,b):_.projectionMatrix.copy(E.projectionMatrix),de(ie,_,le)};function de(ie,J,ue){ue===null?ie.matrix.copy(J.matrixWorld):(ie.matrix.copy(ue.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(J.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(J.projectionMatrix),ie.projectionMatrixInverse.copy(J.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=pr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ie){c=ie,f!==null&&(f.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let ce=null;function We(ie,J){if(h=J.getViewerPose(l||o),g=J,h!==null){const ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let le=!1;ue.length!==_.cameras.length&&(_.cameras.length=0,le=!0);for(let Se=0;Se<ue.length;Se++){const Ee=ue[Se];let Ne=null;if(d!==null)Ne=d.getViewport(Ee);else{const I=u.getViewSubImage(f,Ee);Ne=I.viewport,Se===0&&(e.setRenderTargetTextures(S,I.colorTexture,f.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(S))}let ee=P[Se];ee===void 0&&(ee=new on,ee.layers.enable(Se),ee.viewport=new ut,P[Se]=ee),ee.matrix.fromArray(Ee.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ee.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Se===0&&(_.matrix.copy(ee.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),le===!0&&_.cameras.push(ee)}const Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")){const Se=u.getDepthInformation(ue[0]);Se&&Se.isValid&&Se.texture&&x.init(e,Se,s.renderState)}}for(let ue=0;ue<y.length;ue++){const le=w[ue],Me=y[ue];le!==null&&Me!==void 0&&Me.update(le,J,l||o)}ce&&ce(ie,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const Ze=new Cd;Ze.setAnimationLoop(We),this.setAnimationLoop=function(ie){ce=ie},this.dispose=function(){}}}const as=new at,dy=new Ce;function py(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ad(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,y,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,S,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=e.get(m),y=S.envMap,w=S.envMapRotation;y&&(p.envMap.value=y,as.copy(w),as.x*=-1,as.y*=-1,as.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),p.envMapRotation.value.setFromMatrix4(dy.makeRotationFromEuler(as)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,S,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function my(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const w=y.program;n.uniformBlockBinding(S,w)}function l(S,y){let w=s[S.id];w===void 0&&(g(S),w=h(S),s[S.id]=w,S.addEventListener("dispose",p));const C=y.program;n.updateUBOMapping(S,C);const A=e.render.frame;r[S.id]!==A&&(f(S),r[S.id]=A)}function h(S){const y=u();S.__bindingPointIndex=y;const w=i.createBuffer(),C=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,w),w}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const y=s[S.id],w=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,E=w.length;A<E;A++){const b=Array.isArray(w[A])?w[A]:[w[A]];for(let P=0,_=b.length;P<_;P++){const M=b[P];if(d(M,A,P,C)===!0){const D=M.__offset,U=Array.isArray(M.value)?M.value:[M.value];let V=0;for(let W=0;W<U.length;W++){const B=U[W],q=x(B);typeof B=="number"||typeof B=="boolean"?(M.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,D+V,M.__data)):B.isMatrix3?(M.__data[0]=B.elements[0],M.__data[1]=B.elements[1],M.__data[2]=B.elements[2],M.__data[3]=0,M.__data[4]=B.elements[3],M.__data[5]=B.elements[4],M.__data[6]=B.elements[5],M.__data[7]=0,M.__data[8]=B.elements[6],M.__data[9]=B.elements[7],M.__data[10]=B.elements[8],M.__data[11]=0):(B.toArray(M.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,w,C){const A=S.value,E=y+"_"+w;if(C[E]===void 0)return typeof A=="number"||typeof A=="boolean"?C[E]=A:C[E]=A.clone(),!0;{const b=C[E];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return C[E]=A,!0}else if(b.equals(A)===!1)return b.copy(A),!0}return!1}function g(S){const y=S.uniforms;let w=0;const C=16;for(let E=0,b=y.length;E<b;E++){const P=Array.isArray(y[E])?y[E]:[y[E]];for(let _=0,M=P.length;_<M;_++){const D=P[_],U=Array.isArray(D.value)?D.value:[D.value];for(let V=0,W=U.length;V<W;V++){const B=U[V],q=x(B),X=w%C,ne=X%q.boundary,de=X+ne;w+=ne,de!==0&&C-de<q.storage&&(w+=C-de),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=w,w+=q.storage}}}const A=w%C;return A>0&&(w+=C-A),S.__size=w,S.__cache={},this}function x(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function p(S){const y=S.target;y.removeEventListener("dispose",p);const w=o.indexOf(y.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Ud{constructor(e={}){const{canvas:t=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const d=new Uint32Array(4),g=new Int32Array(4);let x=null,p=null;const m=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=Ji,this.toneMappingExposure=1;const y=this;let w=!1,C=0,A=0,E=null,b=-1,P=null;const _=new ut,M=new ut;let D=null;const U=new Be(0);let V=0,W=t.width,B=t.height,q=1,X=null,ne=null;const de=new ut(0,0,W,B),ce=new ut(0,0,W,B);let We=!1;const Ze=new Sh;let ie=!1,J=!1;const ue=new Ce,le=new Ce,Me=new R,Se=new ut,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function ee(){return E===null?q:1}let I=n;function oe(T,H){return t.getContext(T,H)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uh}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Le,!1),I===null){const H="webgl2";if(I=oe(H,T),I===null)throw oe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let fe,ae,pe,Pe,ye,L,v,N,F,k,O,Q,Z,se,me,$,K,Ae,ve,_e,He,Ve,dt,z;function Ie(){fe=new Mx(I),fe.init(),Ve=new oy(I,fe),ae=new mx(I,fe,e,Ve),pe=new iy(I),ae.reverseDepthBuffer&&pe.buffers.depth.setReversed(!0),Pe=new bx(I),ye=new Vv,L=new ry(I,fe,pe,ye,ae,Ve,Pe),v=new _x(y),N=new yx(y),F=new I0(I),dt=new dx(I,F),k=new Sx(I,F,Pe,dt),O=new Ax(I,k,F,Pe),ve=new Ex(I,ae,L),$=new gx(ye),Q=new Hv(y,v,N,fe,ae,dt,$),Z=new py(y,ye),se=new Wv,me=new Zv(fe),Ae=new fx(y,v,N,pe,O,f,c),K=new ty(y,O,ae),z=new my(I,Pe,ae,pe),_e=new px(I,fe,Pe),He=new wx(I,fe,Pe),Pe.programs=Q.programs,y.capabilities=ae,y.extensions=fe,y.properties=ye,y.renderLists=se,y.shadowMap=K,y.state=pe,y.info=Pe}Ie();const te=new fy(y,I);this.xr=te,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(W,B,!1))},this.getSize=function(T){return T.set(W,B)},this.setSize=function(T,H,j=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,B=H,t.width=Math.floor(T*q),t.height=Math.floor(H*q),j===!0&&(t.style.width=T+"px",t.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(W*q,B*q).floor()},this.setDrawingBufferSize=function(T,H,j){W=T,B=H,q=j,t.width=Math.floor(T*j),t.height=Math.floor(H*j),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(de)},this.setViewport=function(T,H,j,Y){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,H,j,Y),pe.viewport(_.copy(de).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(ce)},this.setScissor=function(T,H,j,Y){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,H,j,Y),pe.scissor(M.copy(ce).multiplyScalar(q).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(T){pe.setScissorTest(We=T)},this.setOpaqueSort=function(T){X=T},this.setTransparentSort=function(T){ne=T},this.getClearColor=function(T){return T.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(T=!0,H=!0,j=!0){let Y=0;if(T){let G=!1;if(E!==null){const xe=E.texture.format;G=xe===_h||xe===gh||xe===mh}if(G){const xe=E.texture.type,Re=xe===Ni||xe===xs||xe===oo||xe===fr||xe===dh||xe===ph,Fe=Ae.getClearColor(),Oe=Ae.getClearAlpha(),Ge=Fe.r,Xe=Fe.g,ze=Fe.b;Re?(d[0]=Ge,d[1]=Xe,d[2]=ze,d[3]=Oe,I.clearBufferuiv(I.COLOR,0,d)):(g[0]=Ge,g[1]=Xe,g[2]=ze,g[3]=Oe,I.clearBufferiv(I.COLOR,0,g))}else Y|=I.COLOR_BUFFER_BIT}H&&(Y|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),j&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),se.dispose(),me.dispose(),ye.dispose(),v.dispose(),N.dispose(),O.dispose(),dt.dispose(),z.dispose(),Q.dispose(),te.dispose(),te.removeEventListener("sessionstart",Jh),te.removeEventListener("sessionend",$h),ts.stop()};function he(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=Pe.autoReset,H=K.enabled,j=K.autoUpdate,Y=K.needsUpdate,G=K.type;Ie(),Pe.autoReset=T,K.enabled=H,K.autoUpdate=j,K.needsUpdate=Y,K.type=G}function Le(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){const H=T.target;H.removeEventListener("dispose",ot),Ut(H)}function Ut(T){vn(T),ye.remove(T)}function vn(T){const H=ye.get(T).programs;H!==void 0&&(H.forEach(function(j){Q.releaseProgram(j)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,j,Y,G,xe){H===null&&(H=Ee);const Re=G.isMesh&&G.matrixWorld.determinant()<0,Fe=qp(T,H,j,Y,G);pe.setMaterial(Y,Re);let Oe=j.index,Ge=1;if(Y.wireframe===!0){if(Oe=k.getWireframeAttribute(j),Oe===void 0)return;Ge=2}const Xe=j.drawRange,ze=j.attributes.position;let _t=Xe.start*Ge,St=(Xe.start+Xe.count)*Ge;xe!==null&&(_t=Math.max(_t,xe.start*Ge),St=Math.min(St,(xe.start+xe.count)*Ge)),Oe!==null?(_t=Math.max(_t,0),St=Math.min(St,Oe.count)):ze!=null&&(_t=Math.max(_t,0),St=Math.min(St,ze.count));const Pt=St-_t;if(Pt<0||Pt===1/0)return;dt.setup(G,Y,Fe,j,Oe);let Sn,pt=_e;if(Oe!==null&&(Sn=F.get(Oe),pt=He,pt.setIndex(Sn)),G.isMesh)Y.wireframe===!0?(pe.setLineWidth(Y.wireframeLinewidth*ee()),pt.setMode(I.LINES)):pt.setMode(I.TRIANGLES);else if(G.isLine){let ke=Y.linewidth;ke===void 0&&(ke=1),pe.setLineWidth(ke*ee()),G.isLineSegments?pt.setMode(I.LINES):G.isLineLoop?pt.setMode(I.LINE_LOOP):pt.setMode(I.LINE_STRIP)}else G.isPoints?pt.setMode(I.POINTS):G.isSprite&&pt.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)pt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))pt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const ke=G._multiDrawStarts,$t=G._multiDrawCounts,mt=G._multiDrawCount,Bn=Oe?F.get(Oe).bytesPerElement:1,As=ye.get(Y).currentProgram.getUniforms();for(let wn=0;wn<mt;wn++)As.setValue(I,"_gl_DrawID",wn),pt.render(ke[wn]/Bn,$t[wn])}else if(G.isInstancedMesh)pt.renderInstances(_t,Pt,G.count);else if(j.isInstancedBufferGeometry){const ke=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,$t=Math.min(j.instanceCount,ke);pt.renderInstances(_t,Pt,$t)}else pt.render(_t,Pt)};function ht(T,H,j){T.transparent===!0&&T.side===ft&&T.forceSinglePass===!1?(T.side=ln,T.needsUpdate=!0,Ao(T,H,j),T.side=Li,T.needsUpdate=!0,Ao(T,H,j),T.side=ft):Ao(T,H,j)}this.compile=function(T,H,j=null){j===null&&(j=T),p=me.get(j),p.init(H),S.push(p),j.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),T!==j&&T.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const Y=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const xe=G.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){const Fe=xe[Re];ht(Fe,j,G),Y.add(Fe)}else ht(xe,j,G),Y.add(xe)}),S.pop(),p=null,Y},this.compileAsync=function(T,H,j=null){const Y=this.compile(T,H,j);return new Promise(G=>{function xe(){if(Y.forEach(function(Re){ye.get(Re).currentProgram.isReady()&&Y.delete(Re)}),Y.size===0){G(T);return}setTimeout(xe,10)}fe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let yn=null;function mi(T){yn&&yn(T)}function Jh(){ts.stop()}function $h(){ts.start()}const ts=new Cd;ts.setAnimationLoop(mi),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(T){yn=T,te.setAnimationLoop(T),T===null?ts.stop():ts.start()},te.addEventListener("sessionstart",Jh),te.addEventListener("sessionend",$h),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(H),H=te.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,H,E),p=me.get(T,S.length),p.init(H),S.push(p),le.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ze.setFromProjectionMatrix(le),J=this.localClippingEnabled,ie=$.init(this.clippingPlanes,J),x=se.get(T,m.length),x.init(),m.push(x),te.enabled===!0&&te.isPresenting===!0){const xe=y.xr.getDepthSensingMesh();xe!==null&&tc(xe,H,-1/0,y.sortObjects)}tc(T,H,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(X,ne),Ne=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ne&&Ae.addToRenderList(x,T),this.info.render.frame++,ie===!0&&$.beginShadows();const j=p.state.shadowsArray;K.render(j,T,H),ie===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=x.opaque,G=x.transmissive;if(p.setupLights(),H.isArrayCamera){const xe=H.cameras;if(G.length>0)for(let Re=0,Fe=xe.length;Re<Fe;Re++){const Oe=xe[Re];eu(Y,G,T,Oe)}Ne&&Ae.render(T);for(let Re=0,Fe=xe.length;Re<Fe;Re++){const Oe=xe[Re];Qh(x,T,Oe,Oe.viewport)}}else G.length>0&&eu(Y,G,T,H),Ne&&Ae.render(T),Qh(x,T,H);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(y,T,H),dt.resetDefaultState(),b=-1,P=null,S.pop(),S.length>0?(p=S[S.length-1],ie===!0&&$.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function tc(T,H,j,Y){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ze.intersectsSprite(T)){Y&&Se.setFromMatrixPosition(T.matrixWorld).applyMatrix4(le);const Re=O.update(T),Fe=T.material;Fe.visible&&x.push(T,Re,Fe,j,Se.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ze.intersectsObject(T))){const Re=O.update(T),Fe=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Se.copy(T.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Se.copy(Re.boundingSphere.center)),Se.applyMatrix4(T.matrixWorld).applyMatrix4(le)),Array.isArray(Fe)){const Oe=Re.groups;for(let Ge=0,Xe=Oe.length;Ge<Xe;Ge++){const ze=Oe[Ge],_t=Fe[ze.materialIndex];_t&&_t.visible&&x.push(T,Re,_t,j,Se.z,ze)}}else Fe.visible&&x.push(T,Re,Fe,j,Se.z,null)}}const xe=T.children;for(let Re=0,Fe=xe.length;Re<Fe;Re++)tc(xe[Re],H,j,Y)}function Qh(T,H,j,Y){const G=T.opaque,xe=T.transmissive,Re=T.transparent;p.setupLightsView(j),ie===!0&&$.setGlobalState(y.clippingPlanes,j),Y&&pe.viewport(_.copy(Y)),G.length>0&&Eo(G,H,j),xe.length>0&&Eo(xe,H,j),Re.length>0&&Eo(Re,H,j),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function eu(T,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new vs(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?yo:Ni,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const xe=p.state.transmissionRenderTarget[Y.id],Re=Y.viewport||_;xe.setSize(Re.z,Re.w);const Fe=y.getRenderTarget();y.setRenderTarget(xe),y.getClearColor(U),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),Ne&&Ae.render(j);const Oe=y.toneMapping;y.toneMapping=Ji;const Ge=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ie===!0&&$.setGlobalState(y.clippingPlanes,Y),Eo(T,j,Y),L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ze=0,_t=H.length;ze<_t;ze++){const St=H[ze],Pt=St.object,Sn=St.geometry,pt=St.material,ke=St.group;if(pt.side===ft&&Pt.layers.test(Y.layers)){const $t=pt.side;pt.side=ln,pt.needsUpdate=!0,tu(Pt,j,Y,Sn,pt,ke),pt.side=$t,pt.needsUpdate=!0,Xe=!0}}Xe===!0&&(L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe))}y.setRenderTarget(Fe),y.setClearColor(U,V),Ge!==void 0&&(Y.viewport=Ge),y.toneMapping=Oe}function Eo(T,H,j){const Y=H.isScene===!0?H.overrideMaterial:null;for(let G=0,xe=T.length;G<xe;G++){const Re=T[G],Fe=Re.object,Oe=Re.geometry,Ge=Y===null?Re.material:Y,Xe=Re.group;Fe.layers.test(j.layers)&&tu(Fe,H,j,Oe,Ge,Xe)}}function tu(T,H,j,Y,G,xe){T.onBeforeRender(y,H,j,Y,G,xe),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(y,H,j,Y,T,xe),G.transparent===!0&&G.side===ft&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,y.renderBufferDirect(j,H,Y,G,T,xe),G.side=Li,G.needsUpdate=!0,y.renderBufferDirect(j,H,Y,G,T,xe),G.side=ft):y.renderBufferDirect(j,H,Y,G,T,xe),T.onAfterRender(y,H,j,Y,G,xe)}function Ao(T,H,j){H.isScene!==!0&&(H=Ee);const Y=ye.get(T),G=p.state.lights,xe=p.state.shadowsArray,Re=G.state.version,Fe=Q.getParameters(T,G.state,xe,H,j),Oe=Q.getProgramCacheKey(Fe);let Ge=Y.programs;Y.environment=T.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(T.isMeshStandardMaterial?N:v).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",ot),Ge=new Map,Y.programs=Ge);let Xe=Ge.get(Oe);if(Xe!==void 0){if(Y.currentProgram===Xe&&Y.lightsStateVersion===Re)return iu(T,Fe),Xe}else Fe.uniforms=Q.getUniforms(T),T.onBeforeCompile(Fe,y),Xe=Q.acquireProgram(Fe,Oe),Ge.set(Oe,Xe),Y.uniforms=Fe.uniforms;const ze=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=$.uniform),iu(T,Fe),Y.needsLights=Yp(T),Y.lightsStateVersion=Re,Y.needsLights&&(ze.ambientLightColor.value=G.state.ambient,ze.lightProbe.value=G.state.probe,ze.directionalLights.value=G.state.directional,ze.directionalLightShadows.value=G.state.directionalShadow,ze.spotLights.value=G.state.spot,ze.spotLightShadows.value=G.state.spotShadow,ze.rectAreaLights.value=G.state.rectArea,ze.ltc_1.value=G.state.rectAreaLTC1,ze.ltc_2.value=G.state.rectAreaLTC2,ze.pointLights.value=G.state.point,ze.pointLightShadows.value=G.state.pointShadow,ze.hemisphereLights.value=G.state.hemi,ze.directionalShadowMap.value=G.state.directionalShadowMap,ze.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ze.spotShadowMap.value=G.state.spotShadowMap,ze.spotLightMatrix.value=G.state.spotLightMatrix,ze.spotLightMap.value=G.state.spotLightMap,ze.pointShadowMap.value=G.state.pointShadowMap,ze.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=Xe,Y.uniformsList=null,Xe}function nu(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=xa.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function iu(T,H){const j=ye.get(T);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function qp(T,H,j,Y,G){H.isScene!==!0&&(H=Ee),L.resetTextureUnits();const xe=H.fog,Re=Y.isMeshStandardMaterial?H.environment:null,Fe=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:tn,Oe=(Y.isMeshStandardMaterial?N:v).get(Y.envMap||Re),Ge=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Xe=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ze=!!j.morphAttributes.position,_t=!!j.morphAttributes.normal,St=!!j.morphAttributes.color;let Pt=Ji;Y.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Pt=y.toneMapping);const Sn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,pt=Sn!==void 0?Sn.length:0,ke=ye.get(Y),$t=p.state.lights;if(ie===!0&&(J===!0||T!==P)){const Rn=T===P&&Y.id===b;$.setState(Y,T,Rn)}let mt=!1;Y.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==$t.state.version||ke.outputColorSpace!==Fe||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Oe||Y.fog===!0&&ke.fog!==xe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==$.numPlanes||ke.numIntersection!==$.numIntersection)||ke.vertexAlphas!==Ge||ke.vertexTangents!==Xe||ke.morphTargets!==ze||ke.morphNormals!==_t||ke.morphColors!==St||ke.toneMapping!==Pt||ke.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,ke.__version=Y.version);let Bn=ke.currentProgram;mt===!0&&(Bn=Ao(Y,H,G));let As=!1,wn=!1,nc=!1;const Lt=Bn.getUniforms(),Oi=ke.uniforms;if(pe.useProgram(Bn.program)&&(As=!0,wn=!0,nc=!0),Y.id!==b&&(b=Y.id,wn=!0),As||P!==T){ae.reverseDepthBuffer?(ue.copy(T.projectionMatrix),r0(ue),o0(ue),Lt.setValue(I,"projectionMatrix",ue)):Lt.setValue(I,"projectionMatrix",T.projectionMatrix),Lt.setValue(I,"viewMatrix",T.matrixWorldInverse);const Rn=Lt.map.cameraPosition;Rn!==void 0&&Rn.setValue(I,Me.setFromMatrixPosition(T.matrixWorld)),ae.logarithmicDepthBuffer&&Lt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Lt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),P!==T&&(P=T,wn=!0,nc=!0)}if(G.isSkinnedMesh){Lt.setOptional(I,G,"bindMatrix"),Lt.setOptional(I,G,"bindMatrixInverse");const Rn=G.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Lt.setValue(I,"boneTexture",Rn.boneTexture,L))}G.isBatchedMesh&&(Lt.setOptional(I,G,"batchingTexture"),Lt.setValue(I,"batchingTexture",G._matricesTexture,L),Lt.setOptional(I,G,"batchingIdTexture"),Lt.setValue(I,"batchingIdTexture",G._indirectTexture,L),Lt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&Lt.setValue(I,"batchingColorTexture",G._colorsTexture,L));const ic=j.morphAttributes;if((ic.position!==void 0||ic.normal!==void 0||ic.color!==void 0)&&ve.update(G,j,Bn),(wn||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,Lt.setValue(I,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Oi.envMap.value=Oe,Oi.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(Oi.envMapIntensity.value=H.environmentIntensity),wn&&(Lt.setValue(I,"toneMappingExposure",y.toneMappingExposure),ke.needsLights&&jp(Oi,nc),xe&&Y.fog===!0&&Z.refreshFogUniforms(Oi,xe),Z.refreshMaterialUniforms(Oi,Y,q,B,p.state.transmissionRenderTarget[T.id]),xa.upload(I,nu(ke),Oi,L)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(xa.upload(I,nu(ke),Oi,L),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Lt.setValue(I,"center",G.center),Lt.setValue(I,"modelViewMatrix",G.modelViewMatrix),Lt.setValue(I,"normalMatrix",G.normalMatrix),Lt.setValue(I,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Rn=Y.uniformsGroups;for(let sc=0,Kp=Rn.length;sc<Kp;sc++){const su=Rn[sc];z.update(su,Bn),z.bind(su,Bn)}}return Bn}function jp(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Yp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,H,j){ye.get(T.texture).__webglTexture=H,ye.get(T.depthTexture).__webglTexture=j;const Y=ye.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=j===void 0,Y.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){const j=ye.get(T);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,j=0){E=T,C=H,A=j;let Y=!0,G=null,xe=!1,Re=!1;if(T){const Oe=ye.get(T);if(Oe.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Oe.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(Oe.__hasExternalTextures)L.rebindTextures(T,ye.get(T.texture).__webglTexture,ye.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ze=T.depthTexture;if(Oe.__boundDepthTexture!==ze){if(ze!==null&&ye.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}const Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Re=!0);const Xe=ye.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[H])?G=Xe[H][j]:G=Xe[H],xe=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?G=ye.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?G=Xe[j]:G=Xe,_.copy(T.viewport),M.copy(T.scissor),D=T.scissorTest}else _.copy(de).multiplyScalar(q).floor(),M.copy(ce).multiplyScalar(q).floor(),D=We;if(pe.bindFramebuffer(I.FRAMEBUFFER,G)&&Y&&pe.drawBuffers(T,G),pe.viewport(_),pe.scissor(M),pe.setScissorTest(D),xe){const Oe=ye.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Oe.__webglTexture,j)}else if(Re){const Oe=ye.get(T.texture),Ge=H||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.__webglTexture,j||0,Ge)}b=-1},this.readRenderTargetPixels=function(T,H,j,Y,G,xe,Re){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Fe=Fe[Re]),Fe){pe.bindFramebuffer(I.FRAMEBUFFER,Fe);try{const Oe=T.texture,Ge=Oe.format,Xe=Oe.type;if(!ae.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Y&&j>=0&&j<=T.height-G&&I.readPixels(H,j,Y,G,Ve.convert(Ge),Ve.convert(Xe),xe)}finally{const Oe=E!==null?ye.get(E).__webglFramebuffer:null;pe.bindFramebuffer(I.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,H,j,Y,G,xe,Re){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Fe=Fe[Re]),Fe){const Oe=T.texture,Ge=Oe.format,Xe=Oe.type;if(!ae.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-Y&&j>=0&&j<=T.height-G){pe.bindFramebuffer(I.FRAMEBUFFER,Fe);const ze=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ze),I.bufferData(I.PIXEL_PACK_BUFFER,xe.byteLength,I.STREAM_READ),I.readPixels(H,j,Y,G,Ve.convert(Ge),Ve.convert(Xe),0);const _t=E!==null?ye.get(E).__webglFramebuffer:null;pe.bindFramebuffer(I.FRAMEBUFFER,_t);const St=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await s0(I,St,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ze),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,xe),I.deleteBuffer(ze),I.deleteSync(St),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,j=0){T.isTexture!==!0&&(_a("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-j),G=Math.floor(T.image.width*Y),xe=Math.floor(T.image.height*Y),Re=H!==null?H.x:0,Fe=H!==null?H.y:0;L.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,Re,Fe,G,xe),pe.unbindTexture()},this.copyTextureToTexture=function(T,H,j=null,Y=null,G=0){T.isTexture!==!0&&(_a("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],H=arguments[2],G=arguments[3]||0,j=null);let xe,Re,Fe,Oe,Ge,Xe;j!==null?(xe=j.max.x-j.min.x,Re=j.max.y-j.min.y,Fe=j.min.x,Oe=j.min.y):(xe=T.image.width,Re=T.image.height,Fe=0,Oe=0),Y!==null?(Ge=Y.x,Xe=Y.y):(Ge=0,Xe=0);const ze=Ve.convert(H.format),_t=Ve.convert(H.type);L.setTexture2D(H,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const St=I.getParameter(I.UNPACK_ROW_LENGTH),Pt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Sn=I.getParameter(I.UNPACK_SKIP_PIXELS),pt=I.getParameter(I.UNPACK_SKIP_ROWS),ke=I.getParameter(I.UNPACK_SKIP_IMAGES),$t=T.isCompressedTexture?T.mipmaps[G]:T.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,$t.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$t.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,G,Ge,Xe,xe,Re,ze,_t,$t.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,G,Ge,Xe,$t.width,$t.height,ze,$t.data):I.texSubImage2D(I.TEXTURE_2D,G,Ge,Xe,xe,Re,ze,_t,$t),I.pixelStorei(I.UNPACK_ROW_LENGTH,St),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Sn),I.pixelStorei(I.UNPACK_SKIP_ROWS,pt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ke),G===0&&H.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),pe.unbindTexture()},this.copyTextureToTexture3D=function(T,H,j=null,Y=null,G=0){T.isTexture!==!0&&(_a("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],H=arguments[3],G=arguments[4]||0);let xe,Re,Fe,Oe,Ge,Xe,ze,_t,St;const Pt=T.isCompressedTexture?T.mipmaps[G]:T.image;j!==null?(xe=j.max.x-j.min.x,Re=j.max.y-j.min.y,Fe=j.max.z-j.min.z,Oe=j.min.x,Ge=j.min.y,Xe=j.min.z):(xe=Pt.width,Re=Pt.height,Fe=Pt.depth,Oe=0,Ge=0,Xe=0),Y!==null?(ze=Y.x,_t=Y.y,St=Y.z):(ze=0,_t=0,St=0);const Sn=Ve.convert(H.format),pt=Ve.convert(H.type);let ke;if(H.isData3DTexture)L.setTexture3D(H,0),ke=I.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)L.setTexture2DArray(H,0),ke=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const $t=I.getParameter(I.UNPACK_ROW_LENGTH),mt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Bn=I.getParameter(I.UNPACK_SKIP_PIXELS),As=I.getParameter(I.UNPACK_SKIP_ROWS),wn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Pt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Oe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ge),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe),T.isDataTexture||T.isData3DTexture?I.texSubImage3D(ke,G,ze,_t,St,xe,Re,Fe,Sn,pt,Pt.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(ke,G,ze,_t,St,xe,Re,Fe,Sn,Pt.data):I.texSubImage3D(ke,G,ze,_t,St,xe,Re,Fe,Sn,pt,Pt),I.pixelStorei(I.UNPACK_ROW_LENGTH,$t),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Bn),I.pixelStorei(I.UNPACK_SKIP_ROWS,As),I.pixelStorei(I.UNPACK_SKIP_IMAGES,wn),G===0&&H.generateMipmaps&&I.generateMipmap(ke),pe.unbindTexture()},this.initRenderTarget=function(T){ye.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){C=0,A=0,E=null,pe.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===vh?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===Va?"display-p3":"srgb"}}class Eh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new Eh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fd extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new at,this.environmentIntensity=1,this.environmentRotation=new at,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gy{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vl,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new R;class Ah{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ah(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ef=new R,tf=new ut,nf=new ut,_y=new R,sf=new Ce,jo=new R,Nc=new ui,rf=new Ce,Uc=new Mo;class xy extends re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cu,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingBox.expandByPoint(jo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingSphere.expandByPoint(jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nc.copy(this.boundingSphere),Nc.applyMatrix4(s),e.ray.intersectsSphere(Nc)!==!1&&(rf.copy(s).invert(),Uc.copy(e.ray).applyMatrix4(rf),!(this.boundingBox!==null&&Uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;tf.fromBufferAttribute(s.attributes.skinIndex,e),nf.fromBufferAttribute(s.attributes.skinWeight,e),ef.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=nf.getComponent(r);if(o!==0){const a=tf.getComponent(r);sf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(_y.copy(ef).applyMatrix4(sf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Od extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Th extends Vt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=pn,h=pn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const of=new Ce,vy=new Ce;class Rh{constructor(e=[],t=[]){this.uuid=On(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ce;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:vy;of.multiplyMatrices(a,t[r]),of.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Rh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Th(t,e,e,Nn,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Od),this.bones.push(o),this.boneInverses.push(new Ce().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Ai extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hs=new Ce,af=new Ce,Yo=[],cf=new xn,yy=new Ce,Ur=new re,Fr=new ui;class Ti extends re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),cf.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(cf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Fr.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),af.multiplyMatrices(n,Hs),Ur.matrixWorld=af,Ur.raycast(e,Yo);for(let o=0,a=Yo.length;o<a;o++){const c=Yo[o];c.instanceId=r,c.object=this,t.push(c)}Yo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Th(new Float32Array(s*this.count),s,this.count,Ha,qn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Bd extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pa=new R,Ia=new R,lf=new Ce,Or=new Mo,Ko=new ui,Fc=new R,hf=new R;class Ch extends Tt{constructor(e=new Bt,t=new Bd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pa.fromBufferAttribute(t,s-1),Ia.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pa.distanceTo(Ia);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;lf.copy(s).invert(),Or.copy(e.ray).applyMatrix4(lf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){const m=h.getX(x),S=h.getX(x+1),y=Zo(this,e,Or,c,m,S);y&&t.push(y)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(d),m=Zo(this,e,Or,c,x,p);m&&t.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){const m=Zo(this,e,Or,c,x,x+1);m&&t.push(m)}if(this.isLineLoop){const x=Zo(this,e,Or,c,g-1,d);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zo(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(Pa.fromBufferAttribute(o,s),Ia.fromBufferAttribute(o,r),t.distanceSqToSegment(Pa,Ia,Fc,hf)>n)return;Fc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Fc);if(!(c<e.near||c>e.far))return{distance:c,point:hf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const uf=new R,ff=new R;class My extends Ch{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uf.distanceTo(ff);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sy extends Ch{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class zd extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const df=new Ce,Wl=new Mo,Jo=new ui,$o=new R;class wy extends Tt{constructor(e=new Bt,t=new zd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;df.copy(s).invert(),Wl.copy(e.ray).applyMatrix4(df);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){const p=l.getX(g);$o.fromBufferAttribute(u,p),pf($o,p,c,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)$o.fromBufferAttribute(u,g),pf($o,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function pf(i,e,t,n,s,r,o){const a=Wl.distanceSqToPoint(i);if(a<t){const c=new R;Wl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Xl extends Vt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ge:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new R,s=[],r=[],o=[],a=new R,c=new Ce;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(kt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ph extends fi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class by extends Ph{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Qo=new R,Oc=new Ih,Bc=new Ih,zc=new Ih;class Ey extends fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Qo.subVectors(s[0],s[1]).add(s[0]),l=Qo);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Oc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,p),Bc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,p),zc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Bc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),zc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Oc.calc(c),Bc.calc(c),zc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function mf(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Ay(i,e){const t=1-i;return t*t*e}function Ty(i,e){return 2*(1-i)*i*e}function Ry(i,e){return i*i*e}function Kr(i,e,t,n){return Ay(i,e)+Ty(i,t)+Ry(i,n)}function Cy(i,e){const t=1-i;return t*t*t*e}function Py(i,e){const t=1-i;return 3*t*t*i*e}function Iy(i,e){return 3*(1-i)*i*i*e}function Ly(i,e){return i*i*i*e}function Zr(i,e,t,n,s){return Cy(i,e)+Py(i,t)+Iy(i,n)+Ly(i,s)}class kd extends fi{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,s.x,r.x,o.x,a.x),Zr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dy extends fi{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,s.x,r.x,o.x,a.x),Zr(e,s.y,r.y,o.y,a.y),Zr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hd extends fi{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ny extends fi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vd extends fi{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,s.x,r.x,o.x),Kr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uy extends fi{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,s.x,r.x,o.x),Kr(e,s.y,r.y,o.y),Kr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gd extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(mf(a,c.x,l.x,h.x,u.x),mf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var ql=Object.freeze({__proto__:null,ArcCurve:by,CatmullRomCurve3:Ey,CubicBezierCurve:kd,CubicBezierCurve3:Dy,EllipseCurve:Ph,LineCurve:Hd,LineCurve3:Ny,QuadraticBezierCurve:Vd,QuadraticBezierCurve3:Uy,SplineCurve:Gd});class Fy extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ql[s.type]().fromJSON(s))}return this}}class jl extends Fy{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hd(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Vd(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new kd(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Gd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new Ph(e,t,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Wa extends Bt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=kt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new R,f=new ge,d=new R,g=new R,x=new R;let p=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let S=0;S<=t;S++){const y=n+S*h*s,w=Math.sin(y),C=Math.cos(y);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*w,u.y=e[A].y,u.z=e[A].x*C,o.push(u.x,u.y,u.z),f.x=S/t,f.y=A/(e.length-1),a.push(f.x,f.y);const E=c[3*A+0]*w,b=c[3*A+1],P=c[3*A+0]*C;l.push(E,b,P)}}for(let S=0;S<t;S++)for(let y=0;y<e.length-1;y++){const w=y+S*e.length,C=w,A=w+e.length,E=w+e.length+1,b=w+1;r.push(C,A,b),r.push(E,b,A)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.points,e.segments,e.phiStart,e.phiLength)}}class La extends Wa{constructor(e=1,t=1,n=4,s=8){const r=new jl;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new La(e.radius,e.length,e.capSegments,e.radialSegments)}}class So extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new R,h=new ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ue extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],p=n/2;let m=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function S(){const w=new R,C=new R;let A=0;const E=(t-e)/n;for(let b=0;b<=r;b++){const P=[],_=b/r,M=_*(t-e)+e;for(let D=0;D<=s;D++){const U=D/s,V=U*c+a,W=Math.sin(V),B=Math.cos(V);C.x=M*W,C.y=-_*n+p,C.z=M*B,u.push(C.x,C.y,C.z),w.set(W,E,B).normalize(),f.push(w.x,w.y,w.z),d.push(U,1-_),P.push(g++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){const _=x[P][b],M=x[P+1][b],D=x[P+1][b+1],U=x[P][b+1];e>0&&(h.push(_,M,U),A+=3),t>0&&(h.push(M,D,U),A+=3)}l.addGroup(m,A,0),m+=A}function y(w){const C=g,A=new ge,E=new R;let b=0;const P=w===!0?e:t,_=w===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*_,0),f.push(0,_,0),d.push(.5,.5),g++;const M=g;for(let D=0;D<=s;D++){const V=D/s*c+a,W=Math.cos(V),B=Math.sin(V);E.x=P*B,E.y=p*_,E.z=P*W,u.push(E.x,E.y,E.z),f.push(0,_,0),A.x=W*.5+.5,A.y=B*.5*_+.5,d.push(A.x,A.y),g++}for(let D=0;D<s;D++){const U=C+D,V=M+D;w===!0?h.push(V,V+1,U):h.push(V+1,V,U),b+=3}l.addGroup(m,b,w===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ue(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rt extends Ue{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new rt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xa extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new R,w=new R,C=new R;for(let A=0;A<t.length;A+=3)d(t[A+0],y),d(t[A+1],w),d(t[A+2],C),c(y,w,C,S)}function c(S,y,w,C){const A=C+1,E=[];for(let b=0;b<=A;b++){E[b]=[];const P=S.clone().lerp(w,b/A),_=y.clone().lerp(w,b/A),M=A-b;for(let D=0;D<=M;D++)D===0&&b===A?E[b][D]=P:E[b][D]=P.clone().lerp(_,D/M)}for(let b=0;b<A;b++)for(let P=0;P<2*(A-b)-1;P++){const _=Math.floor(P/2);P%2===0?(f(E[b][_+1]),f(E[b+1][_]),f(E[b][_])):(f(E[b][_+1]),f(E[b+1][_+1]),f(E[b+1][_]))}}function l(S){const y=new R;for(let w=0;w<r.length;w+=3)y.x=r[w+0],y.y=r[w+1],y.z=r[w+2],y.normalize().multiplyScalar(S),r[w+0]=y.x,r[w+1]=y.y,r[w+2]=y.z}function h(){const S=new R;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];const w=p(S)/2/Math.PI+.5,C=m(S)/Math.PI+.5;o.push(w,1-C)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const y=o[S+0],w=o[S+2],C=o[S+4],A=Math.max(y,w,C),E=Math.min(y,w,C);A>.9&&E<.1&&(y<.2&&(o[S+0]+=1),w<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,y){const w=S*3;y.x=e[w+0],y.y=e[w+1],y.z=e[w+2]}function g(){const S=new R,y=new R,w=new R,C=new R,A=new ge,E=new ge,b=new ge;for(let P=0,_=0;P<r.length;P+=9,_+=6){S.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),A.set(o[_+0],o[_+1]),E.set(o[_+2],o[_+3]),b.set(o[_+4],o[_+5]),C.copy(S).add(y).add(w).divideScalar(3);const M=p(C);x(A,_+0,S,M),x(E,_+2,y,M),x(b,_+4,w,M)}}function x(S,y,w,C){C<0&&S.x===1&&(o[y]=S.x-1),w.x===0&&w.z===0&&(o[y]=C/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.vertices,e.indices,e.radius,e.details)}}class Wd extends jl{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new jl().fromJSON(s))}return this}}const Oy={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Xd(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=Vy(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return ho(r,o,t,a,c,d,0),o}};function Xd(i,e,t,n,s){let r,o;if(s===Qy(i,e,t,n)>0)for(r=e;r<t;r+=n)o=gf(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=gf(r,i[r],i[r+1],o);return o&&qa(o,o.next)&&(fo(o),o=o.next),o}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qa(t,t.next)||Rt(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(i,e,t,n,s,r,o){if(!i)return;!o&&r&&jy(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?zy(i,n,s,r):By(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),fo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ky(ys(i),e,t),ho(i,e,t,n,s,r,2)):o===2&&Hy(i,e,t,n,s,r):ho(ys(i),e,t,n,s,r,1);break}}}function By(i){const e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&js(s,a,r,c,o,l,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zy(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Rt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,m=Yl(d,g,e,t,n),S=Yl(x,p,e,t,n);let y=i.prevZ,w=i.nextZ;for(;y&&y.z>=m&&w&&w.z<=S;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&js(a,h,c,u,l,f,y.x,y.y)&&Rt(y.prev,y,y.next)>=0||(y=y.prevZ,w.x>=d&&w.x<=x&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&js(a,h,c,u,l,f,w.x,w.y)&&Rt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&js(a,h,c,u,l,f,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;w&&w.z<=S;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&js(a,h,c,u,l,f,w.x,w.y)&&Rt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function ky(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!qa(s,r)&&qd(s,n,n.next,r)&&uo(s,r)&&uo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),fo(n),fo(n.next),n=i=r),n=n.next}while(n!==i);return ys(n)}function Hy(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zy(o,a)){let c=jd(o,a);o=ys(o,o.next),c=ys(c,c.next),ho(o,e,t,n,s,r,0),ho(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vy(i,e,t,n){const s=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Xd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Ky(l));for(s.sort(Gy),r=0;r<s.length;r++)t=Wy(s[r],t);return t}function Gy(i,e){return i.x-e.x}function Wy(i,e){const t=Xy(i,e);if(!t)return e;const n=jd(t,i);return ys(n,n.next),ys(t,t.next)}function Xy(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&js(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),uo(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&qy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function qy(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function jy(i,e,t,n){let s=i;do s.z===0&&(s.z=Yl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yy(s)}function Yy(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Yl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ky(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function js(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Zy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Jy(i,e)&&(uo(i,e)&&uo(e,i)&&$y(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||qa(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qa(i,e){return i.x===e.x&&i.y===e.y}function qd(i,e,t,n){const s=ta(Rt(i,e,t)),r=ta(Rt(i,e,n)),o=ta(Rt(t,n,i)),a=ta(Rt(t,n,e));return!!(s!==r&&o!==a||s===0&&ea(i,t,e)||r===0&&ea(i,n,e)||o===0&&ea(t,i,n)||a===0&&ea(t,e,n))}function ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ta(i){return i>0?1:i<0?-1:0}function Jy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uo(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function $y(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function jd(i,e){const t=new Kl(i.i,i.x,i.y),n=new Kl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gf(i,e,t,n){const s=new Kl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Jr{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Jr.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];_f(e),xf(n,e);let o=e.length;t.forEach(_f);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,xf(n,t[c]);const a=Oy.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function _f(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Lh extends Bt{constructor(e=new Wd([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:e1;let y,w=!1,C,A,E,b;m&&(y=m.getSpacedPoints(h),w=!0,f=!1,C=m.computeFrenetFrames(h,!1),A=new R,E=new R,b=new R),f||(p=0,d=0,g=0,x=0);const P=a.extractPoints(l);let _=P.shape;const M=P.holes;if(!Jr.isClockWise(_)){_=_.reverse();for(let ee=0,I=M.length;ee<I;ee++){const oe=M[ee];Jr.isClockWise(oe)&&(M[ee]=oe.reverse())}}const U=Jr.triangulateShape(_,M),V=_;for(let ee=0,I=M.length;ee<I;ee++){const oe=M[ee];_=_.concat(oe)}function W(ee,I,oe){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(I,oe)}const B=_.length,q=U.length;function X(ee,I,oe){let fe,ae,pe;const Pe=ee.x-I.x,ye=ee.y-I.y,L=oe.x-ee.x,v=oe.y-ee.y,N=Pe*Pe+ye*ye,F=Pe*v-ye*L;if(Math.abs(F)>Number.EPSILON){const k=Math.sqrt(N),O=Math.sqrt(L*L+v*v),Q=I.x-ye/k,Z=I.y+Pe/k,se=oe.x-v/O,me=oe.y+L/O,$=((se-Q)*v-(me-Z)*L)/(Pe*v-ye*L);fe=Q+Pe*$-ee.x,ae=Z+ye*$-ee.y;const K=fe*fe+ae*ae;if(K<=2)return new ge(fe,ae);pe=Math.sqrt(K/2)}else{let k=!1;Pe>Number.EPSILON?L>Number.EPSILON&&(k=!0):Pe<-Number.EPSILON?L<-Number.EPSILON&&(k=!0):Math.sign(ye)===Math.sign(v)&&(k=!0),k?(fe=-ye,ae=Pe,pe=Math.sqrt(N)):(fe=Pe,ae=ye,pe=Math.sqrt(N/2))}return new ge(fe/pe,ae/pe)}const ne=[];for(let ee=0,I=V.length,oe=I-1,fe=ee+1;ee<I;ee++,oe++,fe++)oe===I&&(oe=0),fe===I&&(fe=0),ne[ee]=X(V[ee],V[oe],V[fe]);const de=[];let ce,We=ne.concat();for(let ee=0,I=M.length;ee<I;ee++){const oe=M[ee];ce=[];for(let fe=0,ae=oe.length,pe=ae-1,Pe=fe+1;fe<ae;fe++,pe++,Pe++)pe===ae&&(pe=0),Pe===ae&&(Pe=0),ce[fe]=X(oe[fe],oe[pe],oe[Pe]);de.push(ce),We=We.concat(ce)}for(let ee=0;ee<p;ee++){const I=ee/p,oe=d*Math.cos(I*Math.PI/2),fe=g*Math.sin(I*Math.PI/2)+x;for(let ae=0,pe=V.length;ae<pe;ae++){const Pe=W(V[ae],ne[ae],fe);le(Pe.x,Pe.y,-oe)}for(let ae=0,pe=M.length;ae<pe;ae++){const Pe=M[ae];ce=de[ae];for(let ye=0,L=Pe.length;ye<L;ye++){const v=W(Pe[ye],ce[ye],fe);le(v.x,v.y,-oe)}}}const Ze=g+x;for(let ee=0;ee<B;ee++){const I=f?W(_[ee],We[ee],Ze):_[ee];w?(E.copy(C.normals[0]).multiplyScalar(I.x),A.copy(C.binormals[0]).multiplyScalar(I.y),b.copy(y[0]).add(E).add(A),le(b.x,b.y,b.z)):le(I.x,I.y,0)}for(let ee=1;ee<=h;ee++)for(let I=0;I<B;I++){const oe=f?W(_[I],We[I],Ze):_[I];w?(E.copy(C.normals[ee]).multiplyScalar(oe.x),A.copy(C.binormals[ee]).multiplyScalar(oe.y),b.copy(y[ee]).add(E).add(A),le(b.x,b.y,b.z)):le(oe.x,oe.y,u/h*ee)}for(let ee=p-1;ee>=0;ee--){const I=ee/p,oe=d*Math.cos(I*Math.PI/2),fe=g*Math.sin(I*Math.PI/2)+x;for(let ae=0,pe=V.length;ae<pe;ae++){const Pe=W(V[ae],ne[ae],fe);le(Pe.x,Pe.y,u+oe)}for(let ae=0,pe=M.length;ae<pe;ae++){const Pe=M[ae];ce=de[ae];for(let ye=0,L=Pe.length;ye<L;ye++){const v=W(Pe[ye],ce[ye],fe);w?le(v.x,v.y+y[h-1].y,y[h-1].x+oe):le(v.x,v.y,u+oe)}}}ie(),J();function ie(){const ee=s.length/3;if(f){let I=0,oe=B*I;for(let fe=0;fe<q;fe++){const ae=U[fe];Me(ae[2]+oe,ae[1]+oe,ae[0]+oe)}I=h+p*2,oe=B*I;for(let fe=0;fe<q;fe++){const ae=U[fe];Me(ae[0]+oe,ae[1]+oe,ae[2]+oe)}}else{for(let I=0;I<q;I++){const oe=U[I];Me(oe[2],oe[1],oe[0])}for(let I=0;I<q;I++){const oe=U[I];Me(oe[0]+B*h,oe[1]+B*h,oe[2]+B*h)}}n.addGroup(ee,s.length/3-ee,0)}function J(){const ee=s.length/3;let I=0;ue(V,I),I+=V.length;for(let oe=0,fe=M.length;oe<fe;oe++){const ae=M[oe];ue(ae,I),I+=ae.length}n.addGroup(ee,s.length/3-ee,1)}function ue(ee,I){let oe=ee.length;for(;--oe>=0;){const fe=oe;let ae=oe-1;ae<0&&(ae=ee.length-1);for(let pe=0,Pe=h+p*2;pe<Pe;pe++){const ye=B*pe,L=B*(pe+1),v=I+fe+ye,N=I+ae+ye,F=I+ae+L,k=I+fe+L;Se(v,N,F,k)}}}function le(ee,I,oe){c.push(ee),c.push(I),c.push(oe)}function Me(ee,I,oe){Ee(ee),Ee(I),Ee(oe);const fe=s.length/3,ae=S.generateTopUV(n,s,fe-3,fe-2,fe-1);Ne(ae[0]),Ne(ae[1]),Ne(ae[2])}function Se(ee,I,oe,fe){Ee(ee),Ee(I),Ee(fe),Ee(I),Ee(oe),Ee(fe);const ae=s.length/3,pe=S.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);Ne(pe[0]),Ne(pe[1]),Ne(pe[3]),Ne(pe[1]),Ne(pe[2]),Ne(pe[3])}function Ee(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function Ne(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return t1(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ql[s.type]().fromJSON(s)),new Lh(n,e.options)}}const e1={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,c),new ge(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-u),new ge(f,1-g),new ge(x,1-m)]:[new ge(a,1-c),new ge(h,1-u),new ge(d,1-g),new ge(p,1-m)]}};function t1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ii extends Xa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ii(e.radius,e.detail)}}class gr extends Xa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gr(e.radius,e.detail)}}class Fi extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/s,d=new R,g=new ge;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const p=x*(n+1);for(let m=0;m<n;m++){const S=m+p,y=S,w=S+n+1,C=S+n+2,A=S+1;a.push(y,w,A),a.push(w,C,A)}}this.setIndex(a),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Qe extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new R,f=new R,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const S=[],y=m/n;let w=0;m===0&&o===0?w=.5/t:m===n&&c===Math.PI&&(w=-.5/t);for(let C=0;C<=t;C++){const A=C/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(A+w,1-y),S.push(l++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const y=h[m][S+1],w=h[m][S],C=h[m+1][S],A=h[m+1][S+1];(m!==0||o>0)&&d.push(y,w,A),(m!==n-1||c<Math.PI)&&d.push(w,C,A)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qe(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ct extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new R,u=new R,f=new R;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(x,p,S),o.push(p,m,S)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class De extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xd,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new at,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class di extends De{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function na(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function n1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function i1(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vf(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Yd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class wo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class s1 extends wo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xs:r=e,a=2*t-n;break;case Ea:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xs:o=e,c=2*n-t;break;case Ea:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,S=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,w=d*p-d*x;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+S*o[l+C]+y*o[c+C]+w*o[u+C];return r}}class Kd extends wo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class r1 extends wo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class pi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new r1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new s1(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ao:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&n1(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=co;class br extends pi{constructor(e,t,n){super(e,t,n)}}br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=ao;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;class Zd extends pi{}Zd.prototype.ValueTypeName="color";class _r extends pi{}_r.prototype.ValueTypeName="number";class o1 extends wo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let h=l+a;l!==h;l+=4)je.slerpFlat(r,0,o,l-a,o,l,c);return r}}class xr extends pi{InterpolantFactoryMethodLinear(e){return new o1(this.times,this.values,this.getValueSize(),e)}}xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;class Er extends pi{constructor(e,t,n){super(e,t,n)}}Er.prototype.ValueTypeName="string";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=ao;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;class vr extends pi{}vr.prototype.ValueTypeName="vector";class Zl{constructor(e="",t=-1,n=[],s=xh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=On(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(c1(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(pi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=i1(c);c=vf(c,1,h),l=vf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new _r(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,x){if(d.length!==0){const p=[],m=[];Yd(d,p,m,g),p.length!==0&&x.push(new u(f,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(const x in d){const p=[],m=[];for(let S=0;S!==f[g].morphTargets.length;++S){const y=f[g];p.push(y.time),m.push(y.morphTarget===x?1:0)}s.push(new _r(".morphTargetInfluence["+x+"]",p,m))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(vr,d+".position",f,"pos",s),n(xr,d+".quaternion",f,"rot",s),n(vr,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function a1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _r;case"vector":case"vector2":case"vector3":case"vector4":return vr;case"color":return Zd;case"quaternion":return xr;case"bool":case"boolean":return br;case"string":return Er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function c1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=a1(i.type);if(i.times===void 0){const t=[],n=[];Yd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class l1{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const Jd=new l1;class Ar{constructor(e){this.manager=e!==void 0?e:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";const Mi={};class h1 extends Error{constructor(e,t){super(e),this.response=t}}class $d extends Ar{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ki.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:s});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Mi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let x=0;const p=new ReadableStream({start(m){S();function S(){u.read().then(({done:y,value:w})=>{if(y)m.close();else{x+=w.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let A=0,E=h.length;A<E;A++){const b=h[A];b.onProgress&&b.onProgress(C)}m.enqueue(w),S()}},y=>{m.error(y)})}}});return new Response(p)}else throw new h1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Ki.add(e,l);const h=Mi[e];delete Mi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Mi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class u1 extends Ar{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ki.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=lo("img");function c(){h(),Ki.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Tr extends Ar{constructor(e){super(e)}load(e,t,n,s){const r=new Vt,o=new u1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class ja extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Qd extends ja{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const kc=new Ce,yf=new R,Mf=new R;class Dh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sh,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),Mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mf),t.updateMatrixWorld(),kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class f1 extends Dh{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=pr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class d1 extends ja{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new f1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Sf=new Ce,Br=new R,Hc=new R;class p1 extends Dh{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Br.setFromMatrixPosition(e.matrixWorld),n.position.copy(Br),Hc.copy(n.position),Hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hc),n.updateMatrixWorld(),s.makeTranslation(-Br.x,-Br.y,-Br.z),Sf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sf)}}class Nh extends ja{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new p1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class m1 extends Dh{constructor(){super(new wh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class po extends ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new m1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class $r{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class g1 extends Ar{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ki.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ki.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ki.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ki.add(e,c),r.manager.itemStart(e)}}class _1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=wf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function wf(){return performance.now()}class x1{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){je.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const o=this._workIndex*r;je.multiplyQuaternionsFlat(e,o,e,t,e,n),je.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){const o=1-s;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*s}}}const Uh="\\[\\]\\.:\\/",v1=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",y1="[^"+Uh.replace("\\.","")+"]",M1=/((?:WC+[\/:])*)/.source.replace("WC",Fh),S1=/(WCOD+)?/.source.replace("WCOD",y1),w1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),b1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),E1=new RegExp("^"+M1+S1+w1+b1+"$"),A1=["material","materials","bones","map"];class T1{constructor(e,t,n){const s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v1,"")}static parseTrackName(e){const t=E1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);A1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=T1;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class R1{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Ws,endingEnd:Ws};for(let l=0;l!==o;++l){const h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Am,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Rm:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case xh:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const o=n===Tm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Em){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){const a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=Xs,s.endingEnd=Xs):(e?s.endingStart=this.zeroSlopeAtStart?Xs:Ws:s.endingStart=Ea,t?s.endingEnd=this.zeroSlopeAtEnd?Xs:Ws:s.endingEnd=Ea)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const C1=new Float32Array(1);class P1 extends bs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){const f=s[u],d=f.name;let g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}const x=t&&t._propertyBindings[u].binding.parsedPath;g=new x1(gt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Kd(new Float32Array(2),new Float32Array(2),1,C1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let o=typeof e=="string"?Zl.findByName(s,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=xh),c!==void 0){const u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new R1(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Zl.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const bf=new Ce;class I1{constructor(e,t,n=0,s=1/0){this.ray=new Mo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(e,t=!0,n=[]){return Jl(e,this,n,t),n.sort(Ef),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Jl(e[s],this,n,t);return n.sort(Ef),n}}function Ef(i,e){return i.distance-e.distance}function Jl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Jl(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uh);function Ci(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Bt;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Af(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const g=Af(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Af(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Gt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Tf(i,e){if(e===Cm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Hl||e===_d){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Hl)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class ep extends Ar{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new F1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new q1(t)}),this.register(function(t){return new j1(t)}),this.register(function(t){return new Y1(t)}),this.register(function(t){return new z1(t)}),this.register(function(t){return new k1(t)}),this.register(function(t){return new H1(t)}),this.register(function(t){return new V1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new G1(t)}),this.register(function(t){return new B1(t)}),this.register(function(t){return new X1(t)}),this.register(function(t){return new W1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new K1(t)}),this.register(function(t){return new Z1(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=$r.extractUrlBase(e);o=$r.resolveURL(l,this.path)}else o=$r.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new $d(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tp){try{o[tt.KHR_BINARY_GLTF]=new J1(e)}catch(u){s&&s(u);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new hM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new N1;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new $1(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new Q1;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new eM;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function L1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class D1{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Be(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],tn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new po(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Nh(h),l.distance=u;break;case"spot":l=new d1(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,bi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class N1{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,n){const s=[];e.color=new Be(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}}class U1{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class F1{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}}class O1{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class B1{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class z1{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class k1{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class H1{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],tn),Promise.all(r)}}class V1{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class G1{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],tn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Dt)),Promise.all(r)}}class W1{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class X1{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class q1{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class j1{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Y1{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class K1{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class Z1{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const g of u){const x=new Ce,p=new R,m=new je,S=new R(1,1,1),y=new Ti(g.geometry,g.material,f);for(let w=0;w<f;w++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&S.fromBufferAttribute(c.SCALE,w),y.setMatrixAt(w,x.compose(p,m,S));for(const w in c)if(w==="_COLOR_0"){const C=c[w];y.instanceColor=new Ai(C.array,C.itemSize,C.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&g.geometry.setAttribute(w,c[w]);Tt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const tp="glTF",zr=12,Rf={JSON:1313821514,BIN:5130562};class J1{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-zr,r=new DataView(e,zr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Rf.JSON){const l=new Uint8Array(e,zr+o,a);this.content=n.decode(l)}else if(c===Rf.BIN){const l=zr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class $1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=$l[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=$l[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=ir[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const g in d.attributes){const x=d.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}u(d)},a,l,tn,f)})})}}class Q1{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class eM{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class np extends wo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,p=-2*d+3*f,m=d-f,S=1-p,y=m-f+u;for(let w=0;w!==a;w++){const C=o[x+w+a],A=o[x+w+c]*h,E=o[g+w+a],b=o[g+w]*h;r[w]=S*C+y*A+p*E+m*b}return r}}const tM=new je;class nM extends np{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return tM.fromArray(r).normalize().toArray(r),r}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cf={9728:pn,9729:cn,9984:ad,9985:ua,9986:Wr,9987:ni},Pf={33071:Xn,33648:ba,10497:Di},Vc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$l={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iM={CUBICSPLINE:void 0,LINEAR:co,STEP:ao},Gc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new De({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),i.DefaultMaterial}function cs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function oM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function aM(i){let e;const t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wc(t.attributes):e=i.indices+":"+Wc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Wc(i.targets[n]);return e}function Wc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ql(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const lM=new Ce;class hM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new L1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Tr(this.options.manager):this.textureLoader=new g1(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $d(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return cs(r,a,s),bi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load($r.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Vc[s.type],a=ir[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Gt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Vc[s.type],l=ir[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let x,p;if(d&&d!==u){const m=Math.floor(f/d),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let y=t.cache.get(S);y||(x=new l(a,m*d,s.count*d/h),y=new gy(x,d/h),t.cache.add(S,y)),p=new Ah(y,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),p=new Gt(x,c,g);if(s.sparse!==void 0){const m=Vc.SCALAR,S=ir[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,C=new S(o[1],y,s.sparse.count*m),A=new l(o[2],w,s.sparse.count*c);a!==null&&(p=new Gt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,b=C.length;E<b;E++){const P=C[E];if(p.setX(P,A[E*c]),c>=2&&p.setY(P,A[E*c+1]),c>=3&&p.setZ(P,A[E*c+2]),c>=4&&p.setW(P,A[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Cf[f.magFilter]||cn,h.minFilter=Cf[f.minFilter]||ni,h.wrapS=Pf[f.wrapS]||Di,h.wrapT=Pf[f.wrapT]||Di,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){const p=new Vt(x);p.needsUpdate=!0,f(p)}),t.load($r.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),bi(u,o),u.userData.mimeType=o.mimeType||cM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new zd,oi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Bd,oi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return De}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[tt.KHR_MATERIALS_UNLIT]){const u=s[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],tn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ft);const h=r.alphaMode||Gc.OPAQUE;if(h===Gc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Gc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ct&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ct&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ct){const u=r.emissiveFactor;a.emissive=new Be().setRGB(u[0],u[1],u[2],tn)}return r.emissiveTexture!==void 0&&o!==ct&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),bi(u,r),t.associations.set(u,{materials:e}),r.extensions&&cs(s,u,r),u})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return If(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=aM(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=If(new Bt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?sM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const x=h[d],p=o[d];let m;const S=l[d];if(p.mode===Pn.TRIANGLES||p.mode===Pn.TRIANGLE_STRIP||p.mode===Pn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new xy(x,S):new re(x,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Pn.TRIANGLE_STRIP?m.geometry=Tf(m.geometry,_d):p.mode===Pn.TRIANGLE_FAN&&(m.geometry=Tf(m.geometry,Hl));else if(p.mode===Pn.LINES)m=new My(x,S);else if(p.mode===Pn.LINE_STRIP)m=new Ch(x,S);else if(p.mode===Pn.LINE_LOOP)m=new Sy(x,S);else if(p.mode===Pn.POINTS)m=new wy(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&oM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),bi(m,r),p.extensions&&cs(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&cs(s,u[0],r),u[0];const f=new Jt;r.extensions&&cs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(n0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new wh(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),bi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Ce;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Rh(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",S)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let S=0,y=f.length;S<y;S++){const w=f[S],C=d[S],A=g[S],E=x[S],b=p[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const P=n._createAnimationTracks(w,C,A,E,b);if(P)for(let _=0;_<P.length;_++)m.push(P[_])}return new Zl(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,lM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Od:l.length>1?h=new Jt:l.length===1?h=l[0]:h=new Tt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),bi(h,r),r.extensions&&cs(n,h,r),r.matrix!==void 0){const u=new Ce;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Jt;n.name&&(r.name=s.createUniqueName(n.name)),bi(r,n),n.extensions&&cs(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof oi||f instanceof Vt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Wi[r.path]===Wi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Wi[r.path]){case Wi.weights:l=_r;break;case Wi.rotation:l=xr;break;case Wi.position:case Wi.scale:l=vr;break;default:switch(n.itemSize){case 1:l=_r;break;case 2:case 3:default:l=vr;break}break}const h=s.interpolation!==void 0?iM[s.interpolation]:co,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+Wi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ql(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof xr?nM:np;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function uM(i,e,t){const n=e.attributes,s=new xn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),a.normalized){const h=Ql(ir[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new R,c=new R;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const x=Ql(ir[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new ui;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function If(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=$l[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return lt.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),bi(i,e),uM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?rM(i,e.targets,t):i})}function fM(i){const e=new Map,t=new Map,n=i.clone();return ip(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ip(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ip(i.children[n],e.children[n],t)}const dM={},pM=dM&&"./"||"./";function Pi(i){const e=typeof window<"u"&&window.__ASSET_MAP;return e&&e[i]||pM+i}const Qr={};async function mM(){const i=new ep;for(const e of["casters/blocky_05_wizard","casters/blocky_19_princess","casters/blocky_01_hero"])try{Qr[e.split("/")[1]]=await i.loadAsync(Pi("models/"+e+".glb"))}catch(t){console.warn("caster model fail",e,t)}for(const e of["Soldier","Parrot"])try{Qr[e]=await i.loadAsync(Pi("models/"+e+".glb"))}catch(t){console.warn("model fail",e,t)}}const mo=new Tr().load(Pi("tex/rocky_terrain_02_Diffuse.jpg"));mo.wrapS=mo.wrapT=Di;mo.repeat.set(2.5,1.6);mo.colorSpace=Dt;const sp=mo.clone();sp.needsUpdate=!0;sp.repeat.set(3.4,2.2);const Ya=new Set;function rp(i){return Ya.has(i)}const Lf=new Map;function Oh(i,e){let t=Lf.get(i);return t||(t=e(),Ya.add(t),Lf.set(i,t)),t}const fn=(i,e={})=>Oh("M|"+i+"|"+JSON.stringify(e),()=>new De({color:i,roughness:.65,metalness:.12,...e})),Yt=(i,e=0,t=0)=>Oh("MET|"+i+"|"+e+"|"+t,()=>new De({color:i,metalness:.7,roughness:.35,emissive:e,emissiveIntensity:t})),Xi=i=>Oh("G|"+i,()=>new ct({color:i})),an={};{const i=new Tr;for(const e of["plate","cloth","leather","robe","scale","skin"]){const t=i.load(Pi("tex/det_"+e+".jpg"));t.wrapS=t.wrapT=Di,t.repeat.set(2.2,2.2),t.anisotropy=4,an[e]=t}}const gM=(()=>{const i=new Tr().load(Pi("tex/face_warrior.jpg"));return i.colorSpace=Dt,i.anisotropy=8,i})(),go=+(new URLSearchParams(location.search).get("ub")||5),_M={knight:"plate",bulwark:"plate",lancer:"cloth",giant:"cloth",goblins:"cloth",shadow:"cloth",archers:"leather",bomber:"leather",reaper:"scale",thunderbird:"scale",wizard:"robe",frost:"robe",mender:"robe"},Et={knight:{name:"فارس",ic:"⚔️",cost:3,kind:"unit",n:1,hp:620,dmg:80,cd:1.1,range:1.5,speed:2.2,color:4881368},archers:{name:"رماة",ic:"🏹",cost:3,kind:"unit",n:2,hp:190,dmg:42,cd:.9,range:5.5,speed:2.1,color:5685882,ranged:!0},giant:{name:"عملاق",ic:"🗿",cost:5,kind:"unit",n:1,hp:2100,dmg:130,cd:1.5,range:1.9,speed:1.3,color:12158287,buildings:!0,scale:1.7},wizard:{name:"ساحر",ic:"🧙",cost:5,kind:"unit",n:1,hp:360,dmg:115,cd:1.4,range:5,speed:1.9,color:12602072,ranged:!0,splash:1.9},goblins:{name:"عفاريت",ic:"👺",cost:2,kind:"unit",n:3,hp:150,dmg:55,cd:.7,range:1.2,speed:3.6,color:8311359,scale:.7},fireball:{name:"كرة نار",ic:"🔥",cost:4,kind:"spell",r:3.2,dmg:340,color:14705722},zap:{name:"صاعقة",ic:"⚡",cost:2,kind:"spell",r:3,dmg:110,color:16769354,stun:.45},shadow:{name:"قناص الظل",ic:"🎯",cost:4,kind:"unit",n:1,hp:210,dmg:150,cd:2.1,range:7.5,speed:2,color:3836538,ranged:!0,ambush:!0,scale:.95},lancer:{name:"فارس العاصفة",ic:"🪶",cost:4,kind:"unit",n:1,hp:380,dmg:90,cd:1.2,range:1.6,speed:2.5,color:14198858,charge:!0},mender:{name:"المداوي",ic:"➕",cost:4,kind:"unit",n:1,hp:300,dmg:30,cd:1,range:4,speed:1.9,color:7332e3,ranged:!0,heal:26},bulwark:{name:"حارس الصخر",ic:"🛡️",cost:4,kind:"unit",n:1,hp:1100,dmg:60,cd:1.3,range:1.6,speed:1.2,color:9079446,shield:!0,scale:1.3},bomber:{name:"المفجّر",ic:"💣",cost:3,kind:"unit",n:1,hp:140,dmg:360,cd:.6,range:1.2,speed:3.4,color:14705722,bomb:!0,scale:.85},frost:{name:"ساحرة الصقيع",ic:"❄️",cost:4,kind:"unit",n:1,hp:280,dmg:55,cd:1.2,range:4.8,speed:1.9,color:9427199,ranged:!0,slowHit:!0,splash:1.4},reaper:{name:"صائد الدماء",ic:"🩸",cost:3,kind:"unit",n:1,hp:360,dmg:70,cd:.9,range:1.5,speed:2.7,color:11545162,lifesteal:!0},thunderbird:{name:"طائر الرعد",ic:"🦅",cost:4,kind:"unit",n:1,hp:430,dmg:95,cd:1.3,range:5.8,speed:2.7,color:7321855,ranged:!0,flying:!0,chain:!0}},op=Object.keys(Et);function xM(i){const e=new Jt,t=(n,s={})=>new ct({color:n,...s});if(i==="fireball"){const n=new re(new ii(.62,2),t(16766042));e.add(n);const s=new re(new ii(.86,1),t(16747039,{transparent:!0,opacity:.85}));e.add(s);const r=new re(new ii(1.08,1),t(14697242,{transparent:!0,opacity:.55,wireframe:!1}));e.add(r);for(let a=0;a<9;a++){const c=a/9*Math.PI*2,l=1.3+a%3*.55,h=new re(new rt(.3-a%3*.04,l,7),t(a%2?16742938:16756782,{transparent:!0,opacity:.9}));h.position.set(Math.cos(c)*.55+.9,Math.sin(c)*.55+.9,0),h.lookAt(h.position.clone().add(new R(1.6,1.6,0))),h.rotateX(Math.PI/2),e.add(h)}const o=new re(new Qe(.18,8,8),t(16774080));o.position.set(-.25,.2,.55),e.add(o)}else if(i==="zap"){const n=[[.15,1.6],[-.35,.55],[.1,.5],[-.5,-.55],[-.05,-.45],[-.35,-1.6],[.55,-.2],[.1,-.25],[.5,.75],[.05,.72]],s=new Wd;n.forEach(([c,l],h)=>h?s.lineTo(c,l):s.moveTo(c,l)),s.closePath();const r=new Lh(s,{depth:.28,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});r.translate(0,0,-.14),e.add(new re(r,t(16769354)));const o=new re(r.clone(),t(7327999,{transparent:!0,opacity:.45}));o.scale.set(1.22,1.12,1.2),o.position.z=-.35,e.add(o);const a=new re(new Ct(1.35,.045,8,40),t(12577535,{transparent:!0,opacity:.8}));e.add(a);for(let c=0;c<7;c++){const l=c*.9+.3,h=new re(new gr(.07+c%3*.03),t(16774832));h.position.set(Math.cos(l)*1.25,Math.sin(l)*1.25,.1),e.add(h)}}return e}const yr={};function vM(i){let e;try{e=new Ud({antialias:!0,alpha:!0,preserveDrawingBuffer:!0})}catch{return}const t=132;e.setSize(t,t),e.setClearAlpha(0),e.outputColorSpace=Dt;const n=new Fd;n.add(new Qd(14674687,4206666,3.4));const s=new po(16773856,3.6);s.position.set(2.4,4.2,3.4),n.add(s);const r=new po(8961023,1.8);r.position.set(-3,2,-3),n.add(r);const o=new on(30,1,.1,60);for(const a of i)try{const c=Et[a]&&Et[a].kind==="spell",l=c?xM(a):cp(a,0);if(!l)continue;c||l.traverse(S=>{S.isMesh&&(S.geometry.type==="RingGeometry"||S.geometry.type==="CircleGeometry")&&(S.visible=!1)}),c||l.traverse(S=>{S.isMesh&&S.material&&S.material.emissive&&!S.userData.dress&&(S.material=S.material.clone(),S.material.emissive=S.material.color.clone().multiplyScalar(.7),S.material.emissiveIntensity=1)}),l.userData.mixer&&l.userData.mixer.update(.02),l.rotation.y=c?0:+new URLSearchParams(location.search).get("pr")||.8,l.updateMatrixWorld(!0);const h=new xn().setFromObject(l,!0),u=h.getCenter(new R),f=h.getSize(new R),d=new Jt;d.add(l),l.position.sub(u),n.add(d);const x=Math.max(f.y,f.x*1.05,f.z)*(c?1.18:1.22)/2/Math.tan(o.fov*Math.PI/360),p=c?0:.55,m=c?0:.12;o.position.set(Math.sin(p)*Math.cos(m)*x,Math.sin(m)*x,Math.cos(p)*Math.cos(m)*x),o.lookAt(0,0,0),o.updateProjectionMatrix(),e.render(n,o),yr[a]=e.domElement.toDataURL("image/png"),n.remove(d)}catch(c){console.warn("portrait fail",a,c)}e.dispose()}const Ms=[3112191,16726858],ap={wizard:{robe:3877496,trim:14727242,staff:2.3,orb:16743669,hood:"tall"},frost:{robe:9226216,trim:15924223,staff:1.9,orb:12579071,hood:"cowl",aura:10478847},mender:{robe:14208942,trim:5232778,staff:0,orb:8257456,hood:"soft",handGlow:!0}},et={steel:new De({color:10660789,metalness:.78,roughness:.34}),dark:new De({color:3883079,metalness:.45,roughness:.62}),wood:new De({color:7162410,roughness:.88}),cloth:new De({color:9071173,roughness:.95,side:ft}),cloak:new De({color:3814208,roughness:.95,side:ft}),skin:new De({color:14657662,roughness:.72}),eye:new ct({color:1577494})};Object.values(et).forEach(i=>Ya.add(i));const yM={knight:{helm:"great",shield:"kite",weapon:"sword",pauldrons:!0},lancer:{helm:"cone",shield:"round",weapon:"spear"},bulwark:{helm:"flat",shield:"tower",weapon:"mace"},giant:{helm:"none",shield:"none",weapon:"club",yoke:!0},archers:{helm:"hood",shield:"none",weapon:"bow",quiver:!0},reaper:{helm:"hood2",shield:"none",weapon:"scythe"},shadow:{helm:"hood2",shield:"none",weapon:"none",cape:!0},bomber:{helm:"cap",shield:"none",weapon:"bomb",satchel:!0},goblins:{helm:"point",shield:"none",weapon:"dagger"},frost:{helm:"none",shield:"none",weapon:"none"}},Ka=new ct({color:658966,side:ln});Ya.add(Ka);function MM(i,e){i.updateMatrixWorld(!0);const t={};i.traverse(b=>{b.isBone&&(t[b.name.replace(/^mixamorig:?/,"")]=b)}),i.traverse(b=>{b.name&&/visor/i.test(b.name)&&(b.visible=!1)});const n=.6,s=b=>t[b]?t[b].getWorldPosition(new R):null,r=s("Head"),o=s("Spine2"),a=s("Spine"),c=s("Hips"),l=s("RightHand"),h=s("LeftHand"),u=new De({color:12174028,metalness:.6,roughness:.3,map:an.plate}),f=new De({color:4881368,metalness:.45,roughness:.42,map:an.plate}),d=new De({color:2897218,metalness:.5,roughness:.55}),g=new De({color:2304048,metalness:.3,roughness:.8,map:an.scale}),x=new De({color:14201946,metalness:.75,roughness:.35}),p=new De({color:4863271,roughness:.88,map:an.leather}),m=new De({color:1316380,roughness:.95,metalness:0}),S=new De({color:Ms[e===1?1:0],roughness:.9,metalness:0,map:an.cloth,side:ft}),y=new Map,w=(b,P,_,M,D)=>{const U=t[b];if(!U||!M)return;U.updateMatrixWorld(!0);const V=U.getWorldPosition(new R),W=V.clone().addScaledVector(M.clone().sub(V),n),B=D?D.clone():new je,q=new Ce().compose(W,B,new R(n,n,n)),X=new Ce().copy(U.matrixWorld).invert().multiply(q),ne=P.clone().applyMatrix4(X),de=b+"|"+_.uuid;y.has(de)||y.set(de,{bone:b,mat:_,geos:[]}),y.get(de).geos.push(ne)},C=(b,P,_)=>new R(b,P,_),A=(b,P,_,M,D,U,V)=>{const W=s(b),B=s(P);if(!W||!B)return;const q=W.clone().lerp(B,U||0),X=B.clone().lerp(W,V||0),ne=X.clone().sub(q),de=ne.length()*n,ce=new je().setFromUnitVectors(C(0,1,0),ne.clone().normalize());w(b,new Ue(_,M,de,12),D,q.clone().lerp(X,.5),ce)},E=(b,P,_,M,D)=>w(b,P,_,M,D?new je().setFromEuler(D):null);if(r){const b=(P,_,M)=>C(r.x+P,r.y+_,r.z+M);E("Head",new Ue(.15,.158,.3,16),u,b(0,.1,0)),E("Head",new Ke(.17,.028,.03),m,b(0,.135,.142)),E("Head",new Ke(.026,.13,.03),m,b(0,.045,.148)),E("Head",new Ue(.163,.163,.022,16),x,b(0,-.048,0)),E("Head",new Ue(.118,.135,.09,12),g,b(0,-.115,0))}if(o){const b=(P,_,M)=>C(o.x+P,o.y+_,o.z+M);E("Spine2",new Ue(.215,.192,.28,16),f,b(0,-.02,0)),E("Spine2",new Ue(.218,.218,.024,16),x,b(0,.125,0));for(const P of[-1,1])E("Spine2",new Qe(.128,14,10,0,Math.PI*2,0,Math.PI*.62),u,b(P*.215,.07,0));E("Spine2",new Ct(.118,.03,8,16),S,b(0,.145,0),new at(Math.PI/2-.15,0,0))}if(a){const b=(P,_,M)=>C(a.x+P,a.y+_,a.z+M);E("Spine",new Ue(.198,.228,.2,14),g,b(0,-.08,0))}c&&E("Hips",new Ct(.178,.028,6,16),p,C(c.x,c.y+.03,c.z),new at(Math.PI/2,0,0));for(const b of["Left","Right"]){A(b+"Arm",b+"ForeArm",.075,.065,f,.12,.1),A(b+"ForeArm",b+"Hand",.068,.057,u,.1,.06);const P=s(b+"Hand");P&&E(b+"Hand",new Ke(.095,.1,.115),p,C(P.x,P.y+.01,P.z+.02)),A(b+"UpLeg",b+"Leg",.1,.088,f,.1,.12),A(b+"Leg",b+"Foot",.085,.074,d,.1,.1);const _=s(b+"Foot");_&&E(b+"Foot",new Ke(.115,.085,.21),d,C(_.x,_.y+.015,_.z+.045))}if(h){const b=(M,D,U)=>C(h.x+M,h.y+D,h.z+U),P=new Ue(.3,.03,.8,4);P.scale(1,1,.22),P.rotateY(Math.PI/4),E("LeftHand",P,f,b(-.06,0,.12));const _=new Ue(.298,.245,.13,4);_.scale(1,1,.22),_.rotateY(Math.PI/4),E("LeftHand",_,S,b(-.06,.265,.12)),E("LeftHand",new Qe(.048,10,8),x,b(-.06,.1,.155))}if(l){const b=(P,_,M)=>C(l.x+P,l.y+_,l.z+M);E("RightHand",new Ke(.046,.78,.016),u,b(0,.4,.02)),E("RightHand",new Ke(.22,.03,.035),x,b(0,.03,.02)),E("RightHand",new Ue(.019,.019,.11,8),p,b(0,-.04,.02)),E("RightHand",new Qe(.034,8,6),x,b(0,-.105,.02))}for(const{bone:b,mat:P,geos:_}of y.values()){const M=_.length===1?_[0]:Ci(_,!1);if(!M)continue;const D=new re(M,P);D.castShadow=!0,D.userData.dress=!0;const U=new re(M,Ka);U.scale.multiplyScalar(1.035),U.userData.dress=!0,D.add(U),t[b].add(D)}}function SM(i,e){i.updateMatrixWorld(!0);const t={};i.traverse(C=>{C.isBone&&(t[C.name.replace(/^mixamorig:?/,"")]=C)}),i.traverse(C=>{C.name&&/visor/i.test(C.name)&&(C.visible=!1)});const n=.6,s=C=>t[C]?t[C].getWorldPosition(new R):null,r=s("Head"),o=s("Spine2"),a=s("Hips"),c=new De({color:14462583,roughness:.58,metalness:0,map:an.skin}),l=new De({color:12158287,roughness:.66,metalness:0,map:an.skin}),h=new De({color:9067059,roughness:.74,metalness:0,map:an.skin}),u=new De({color:5916210,roughness:.85,metalness:0,map:an.leather}),f=new De({color:8022610,roughness:.95,metalness:0,map:an.cloth,side:ft}),d=new De({color:1316380,roughness:.95,metalness:0}),g=new De({color:Ms[e===1?1:0],roughness:.88,metalness:0,map:an.cloth}),x=new Map,p=(C,A,E,b,P)=>{const _=t[C];if(!_||!b)return;_.updateMatrixWorld(!0);const M=_.getWorldPosition(new R),D=M.clone().addScaledVector(b.clone().sub(M),n),U=P?P.clone():new je,V=new Ce().compose(D,U,new R(n,n,n)),W=new Ce().copy(_.matrixWorld).invert().multiply(V),B=A.clone().applyMatrix4(W),q=C+"|"+E.uuid;x.has(q)||x.set(q,{bone:C,mat:E,geos:[]}),x.get(q).geos.push(B)},m=(C,A,E)=>new R(C,A,E),S=(C,A,E,b,P,_,M)=>{const D=s(C),U=s(A);if(!D||!U)return;const V=D.clone().lerp(U,_||0),W=U.clone().lerp(D,M||0),B=W.clone().sub(V),q=B.length()*n,X=new je().setFromUnitVectors(m(0,1,0),B.clone().normalize());p(C,new Ue(E,b,q,10),P,V.clone().lerp(W,.5),X)},y=(C,A,E,b,P)=>p(C,A,E,b,P?new je().setFromEuler(P):null),w=(C,A,E)=>new at(C,A,E);if(o){const C=(V,W,B)=>m(o.x+V,o.y+W,o.z+B),A=new Qe(1,13,9);A.scale(.5,.3,.27),y("Spine2",A,c,C(0,.257,.075));const E=C(-.367,.34,.492),b=C(.4,-.11,.392),P=b.clone().sub(E).normalize(),_=m(.1,.42,1).normalize(),M=new R().crossVectors(_,P).normalize(),D=new R().crossVectors(M,_).normalize(),U=new je().setFromRotationMatrix(new Ce().makeBasis(D,M,_));p("Spine2",new Ke(.735,.15,.06),g,E.clone().lerp(b,.5),U)}for(const C of[1,-1]){const A=C>0?"Right":"Left",E=s(A+"Arm");if(!E)continue;const b=new Qe(1,9,6);b.scale(.23,.25,.23),y(A+"Arm",b,c,m(E.x+C*.135,E.y+.15,E.z-C*.052))}if(r){const C=(A,E,b)=>m(r.x+A,r.y+E,r.z+b);y("Head",new Qe(.17,12,9),c,C(0,.243,.037)),y("Head",new Ke(.23,.06,.07),l,C(0,.375,.19),w(.15,0,0)),y("Head",new Ke(.17,.035,.04),d,C(0,.33,.215)),y("Head",new Ct(.148,.027,5,9),u,C(0,.36,.01),w(Math.PI/2-.1,0,0))}for(const C of[1,-1]){const A=C>0?"Right":"Left",E=s(A+"Hand");if(!E)continue;const b=(M,D,U)=>m(E.x+M,E.y+D,E.z+U);S(A+"Arm",A+"ForeArm",.135,.115,l,.06,.05),S(A+"ForeArm",A+"Hand",.115,.095,l,.05,.02);const P=C>0?1.08:1,_=new Qe(1,10,7);_.scale(.17*P,.22*P,.185*P),y(A+"Hand",_,l,b(0,-.1,.05)),y(A+"Hand",new Ke(.2*P,.18,.21*P),l,b(0,-.3,.06)),y(A+"Hand",new Ct(.115,.032,5,8),u,b(0,-.03,.045),w(1.35,0,0))}if(a){const C=(A,E,b)=>m(a.x+A,a.y+E,a.z+b);y("Hips",new Ct(.31,.06,6,12),u,C(0,.075,0),w(Math.PI/2,0,0)),y("Hips",new Ke(.13,.1,.045),u,C(0,.05,.33)),y("Hips",new Ue(.34,.42,.38,11,1,!0),f,C(0,-.13,0)),y("Hips",new gn(.24,.34),f,C(0,-.2,.42),w(.08,0,0))}for(const C of[1,-1]){const A=C>0?"Right":"Left",E=s(A+"Foot");E&&(S(A+"UpLeg",A+"Leg",.14,.115,l,.05,.08),S(A+"Leg",A+"Foot",.11,.09,l,.06,.42),S(A+"Leg",A+"Foot",.115,.095,u,.55,.04),y(A+"Foot",new Ke(.17,.11,.31),h,m(E.x,E.y+.02,E.z+.075)))}for(const{bone:C,mat:A,geos:E}of x.values()){const b=E.length===1?E[0]:Ci(E,!1);if(!b)continue;const P=new re(b,A);P.castShadow=!0,P.userData.dress=!0;const _=new re(b,Ka);_.scale.multiplyScalar(1.035),_.userData.dress=!0,P.add(_),t[C].add(P)}}function wM(i,e){i.updateMatrixWorld(!0);const t={};i.traverse(b=>{b.isBone&&(t[b.name.replace(/^mixamorig:?/,"")]=b)}),i.traverse(b=>{b.name&&/visor/i.test(b.name)&&(b.visible=!1)});const n=.6,s=b=>t[b]?t[b].getWorldPosition(new R):null,r=s("Head"),o=s("Spine2"),a=s("Spine1"),c=s("Spine"),l=s("Hips"),h=s("RightHand"),u=new De({color:4881318,roughness:.92,metalness:0,map:an.cloth,side:ft}),f=new De({color:3825538,roughness:.95,metalness:0,map:an.cloth,side:ft}),d=new De({color:16777215,roughness:.12,metalness:.1,emissive:9427199,emissiveIntensity:.35}),g=new De({color:14218495,roughness:.15,metalness:.15,emissive:9427199,emissiveIntensity:.5}),x=new De({color:3030349,roughness:.55,metalness:.35}),p=new De({color:1316380,roughness:.95,metalness:0}),m=new De({color:Ms[e===1?1:0],roughness:.9,metalness:0,map:an.cloth,side:ft}),S=new Map,y=(b,P,_,M,D)=>{const U=t[b];if(!U||!M)return;U.updateMatrixWorld(!0);const V=U.getWorldPosition(new R),W=V.clone().addScaledVector(M.clone().sub(V),n),B=D?D.clone():new je,q=new Ce().compose(W,B,new R(n,n,n)),X=new Ce().copy(U.matrixWorld).invert().multiply(q),ne=P.clone().applyMatrix4(X),de=ne.index?ne.toNonIndexed():ne,ce=b+"|"+_.uuid;S.has(ce)||S.set(ce,{bone:b,mat:_,geos:[]}),S.get(ce).geos.push(de)},w=(b,P,_)=>new R(b,P,_),C=(b,P,_,M,D,U,V)=>{const W=s(b),B=s(P);if(!W||!B)return;const q=W.clone().lerp(B,U||0),X=B.clone().lerp(W,V||0),ne=X.clone().sub(q),de=ne.length()*n,ce=new je().setFromUnitVectors(w(0,1,0),ne.clone().normalize());y(b,new Ue(_,M,de,10),D,q.clone().lerp(X,.5),ce)},A=(b,P,_,M,D)=>y(b,P,_,M,D?new je().setFromEuler(D):null),E=(b,P,_)=>new at(b,P,_);if(r){const b=(_,M,D)=>w(r.x+_,r.y+M,r.z+D);A("Head",new Qe(.392,14,10,Math.PI/2+1.05,Math.PI*2-2.1),u,b(-.007,.168,.037));const P=new Qe(.208,12,9);P.scale(1,1.08,.72),A("Head",P,p,b(.002,.152,.162)),A("Head",new Ct(.333,.023,5,14,4.4),g,b(.002,.143,.253),E(0,0,-.55)),A("Head",new rt(.083,.6,5),d,b(.002,.693,.037),E(-.06,0,0)),A("Head",new rt(.07,.467,5),d,b(.16,.602,.037),E(-.06,0,-.32)),A("Head",new rt(.07,.467,5),d,b(-.16,.602,.037),E(-.06,0,.32)),A("Head",new rt(.125,.167,5),d,b(0,.427,.037)),A("Head",new rt(.125,.167,5),d,b(.142,.42,.037)),A("Head",new rt(.125,.167,5),d,b(-.142,.42,.037))}if(o){const b=(_,M,D)=>w(o.x+_,o.y+M,o.z+D);A("Spine2",new Ue(.267,.433,.267,12,1,!0),u,b(.017,.132,-.008));const P=new gr(.085);P.scale(.62,1.7,.62),A("Spine2",P,g,b(.017,.007,.383))}if(a){const b=(P,_,M)=>w(a.x+P,a.y+_,a.z+M);A("Spine1",new Ue(.392,.425,.567,12),u,b(.02,.165,-.02))}if(c){const b=(P,_,M)=>w(c.x+P,c.y+_,c.z+M);A("Spine",new Ct(.408,.03,5,14),m,b(.01,.038,-.012),E(Math.PI/2,0,0))}if(l){const b=(P,_,M)=>w(l.x+P,l.y+_,l.z+M);A("Hips",new Ue(.417,.45,.167,12,1,!0),u,b(-.007,.178,.008));for(let P=0;P<9;P++){const _=P/9*Math.PI*2,M=P%2===0,D=new rt(.142,M?.6:.5,4);D.rotateY(Math.PI/4),D.scale(1,1,.45);const U=w(Math.sin(_)*.179,-.984,Math.cos(_)*.179).normalize(),V=new je().setFromUnitVectors(w(0,1,0),U);y("Hips",D,P===0?m:u,b(Math.sin(_)*.408,M?-.147:-.113,Math.cos(_)*.408),V)}}for(const b of[1,-1]){const P=b>0?"Right":"Left";C(P+"Arm",P+"ForeArm",.133,.12,u,.05,.05),C(P+"ForeArm",P+"Hand",.12,.175,u,.05,.02);const _=s(P+"Hand");_&&A(P+"Hand",new Ke(.095,.1,.115),f,w(_.x,_.y+.01,_.z+.02)),C(P+"UpLeg",P+"Leg",.15,.13,f,.08,.1),C(P+"Leg",P+"Foot",.13,.112,f,.08,.12);const M=s(P+"Foot");M&&A(P+"Foot",new Ke(.115,.085,.21),f,w(M.x,M.y+.015,M.z+.045))}if(h){const b=(_,M,D)=>w(h.x+_,h.y+M,h.z+D);A("RightHand",new Ue(.033,.033,1.03,8),x,b(0,.037,0)),A("RightHand",new rt(.075,.14,6),g,b(0,.603,0),E(Math.PI,0,0));const P=new gr(.105);P.scale(.62,2.6,.62),A("RightHand",P,g,b(0,.87,0))}for(const{bone:b,mat:P,geos:_}of S.values()){const M=_.length===1?_[0]:Ci(_,!1);if(!M)continue;const D=new re(M,P);D.castShadow=!0,D.userData.dress=!0;const U=new re(M,Ka);U.scale.multiplyScalar(1.035),U.userData.dress=!0,D.add(U),t[b].add(D)}}function bM(i,e,t,n){const s=yM[t];if(!s)return;e.updateMatrixWorld(!0);const r={};i.traverse(x=>{x.isBone&&(r[x.name.replace(/^mixamorig:?/,"")]=x)});const o=x=>r[x]?r[x].getWorldPosition(new R):null,a=.6,c=(x,p,m,S,y)=>{const w=r[x];if(!w)return null;w.updateMatrixWorld(!0);const C=y?new je().setFromEuler(y):new je,A=w.getWorldPosition(new R),E=A.clone().addScaledVector(S.clone().sub(A),a),b=new Ce().compose(E,C,new R(1,1,1)),P=new Ce().copy(w.matrixWorld).invert().multiply(b),_=new re(p,m);return P.decompose(_.position,_.quaternion,_.scale),_.scale.multiplyScalar(a),_.castShadow=!0,_.userData.dress=!0,w.add(_),_};if(t==="knight"){MM(i,n);return}if(t==="giant"){SM(i,n);return}if(t==="frost"){wM(i,n);return}const l=(x,p,m)=>new R(x,p,m),h=o("Head"),u=o("RightHand"),f=o("LeftHand"),d=o("Spine2"),g=o("Hips");if(i.traverse(x=>{x.name&&/visor/i.test(x.name)&&(x.visible=!1)}),h){c("Head",new Qe(.135,16,12),et.skin,l(h.x,h.y+.12,h.z+.01));const x=new De({map:gM,roughness:.74,metalness:0}),p=new Qe(.139,18,18,Math.PI/2-.62,1.24,.92,1.3);c("Head",p,x,l(h.x,h.y+.12,h.z+.01))}if(h&&s.helm==="great"&&(c("Head",new Ue(.155,.17,.3,8),et.steel,l(h.x,h.y+.13,h.z)),c("Head",new Ke(.24,.045,.06),et.dark,l(h.x,h.y+.155,h.z+.11))),h&&s.helm==="cone"&&c("Head",new rt(.16,.34,8),et.steel,l(h.x,h.y+.2,h.z)),h&&s.helm==="flat"&&(c("Head",new Ue(.16,.16,.22,10),et.steel,l(h.x,h.y+.14,h.z)),c("Head",new Ue(.19,.19,.035,10),et.dark,l(h.x,h.y+.04,h.z))),h&&s.helm==="hood"&&c("Head",new rt(.19,.36,9),et.cloth,l(h.x,h.y+.2,h.z-.02)),h&&s.helm==="hood2"&&c("Head",new rt(.2,.42,9),et.cloak,l(h.x,h.y+.2,h.z-.02)),h&&s.helm==="point"&&c("Head",new rt(.15,.3,7),et.cloak,l(h.x,h.y+.19,h.z)),h&&s.helm==="cap"&&c("Head",new Ue(.15,.16,.12,8),et.cloth,l(h.x,h.y+.18,h.z)),d){if(s.pauldrons)for(const x of[-1,1])c("Spine2",new Qe(.15,10,8),et.steel,l(d.x+x*.21,d.y+.06,d.z));if(s.yoke)for(const x of[-1,1])c("Spine2",new Qe(.19,12,10),et.steel,l(d.x+x*.245,d.y-.06,d.z));s.quiver&&c("Spine2",new Ue(.07,.07,.42,8),et.wood,l(d.x-.17,d.y+.1,d.z-.16),new at(.3,0,.35)),s.cape&&c("Spine2",new gn(.66,1.05),et.cloak,l(d.x,d.y-.42,d.z-.16),new at(.16,0,0))}if(g&&s.satchel&&c("Hips",new Ke(.28,.24,.16),et.cloth,l(g.x+.2,g.y-.02,g.z+.05)),g&&t==="giant"&&c("Hips",new Ct(.31,.055,6,16),et.wood,l(g.x,g.y+.04,g.z),new at(Math.PI/2,0,0)),f){if(s.shield==="kite"){const x=new Ue(.03,.26,.62,4);x.scale(1,1,.22),x.rotateY(Math.PI/4),c("LeftHand",x,et.steel,l(f.x-.05,f.y+.04,f.z+.11)),c("LeftHand",new Ct(.2,.022,5,12),et.dark,l(f.x-.05,f.y+.16,f.z+.12),new at(0,Math.PI/2,0))}s.shield==="round"&&c("LeftHand",new Ue(.24,.24,.045,14),et.steel,l(f.x,f.y+.02,f.z+.08),new at(Math.PI/2,0,0)),s.shield==="tower"&&(c("LeftHand",new Ke(.52,.82,.07),et.steel,l(f.x-.05,f.y+.1,f.z+.12)),c("LeftHand",new Ke(.58,.07,.09),et.dark,l(f.x-.05,f.y+.5,f.z+.12))),s.weapon==="bow"&&(c("LeftHand",new Ct(.4,.036,6,22,Math.PI*1.35),et.wood,l(f.x,f.y+.06,f.z+.02),new at(0,Math.PI/2,Math.PI*.325)),c("LeftHand",new Ue(.028,.028,.16,6),et.dark,l(f.x,f.y+.06,f.z+.02)),c("LeftHand",new Ue(.006,.006,.78,4),et.dark,l(f.x,f.y+.06,f.z-.02))),s.weapon==="dagger"&&c("LeftHand",new Ke(.035,.3,.02),et.steel,l(f.x,f.y-.1,f.z+.04))}if(u){const x=s.weapon;x==="sword"&&(c("RightHand",new Ke(.055,.92,.022),et.steel,l(u.x,u.y-.3,u.z+.05)),c("RightHand",new Ke(.13,.04,.04),et.dark,l(u.x,u.y+.14,u.z+.05))),x==="spear"&&(c("RightHand",new Ue(.026,.026,2.3,6),et.wood,l(u.x,u.y+.25,u.z+.04)),c("RightHand",new rt(.055,.22,6),et.steel,l(u.x,u.y+1.5,u.z+.04))),x==="mace"&&(c("RightHand",new Ue(.045,.05,.78,6),et.wood,l(u.x,u.y-.22,u.z+.04)),c("RightHand",new Qe(.13,10,8),et.steel,l(u.x,u.y-.62,u.z+.04))),x==="club"&&(c("RightHand",new Ue(.09,.13,1.25,7),et.wood,l(u.x,u.y-.3,u.z+.04)),c("RightHand",new Qe(.24,10,8),et.wood,l(u.x,u.y-.95,u.z+.04))),x==="scythe"&&(c("RightHand",new Ue(.03,.03,2,6),et.dark,l(u.x,u.y+.2,u.z+.04)),c("RightHand",new Ct(.34,.032,5,12,Math.PI*.8),et.steel,l(u.x+.18,u.y+1.1,u.z+.04),new at(0,0,Math.PI*.15))),x==="bomb"&&c("RightHand",new Qe(.14,12,10),et.dark,l(u.x,u.y-.12,u.z+.04)),x==="dagger"&&c("RightHand",new Ke(.035,.3,.02),et.steel,l(u.x,u.y-.1,u.z+.04))}}function EM(i,e,t){const n=ap[t];if(!n)return;e.updateMatrixWorld(!0);const s={};i.traverse(_=>{_.isBone&&(s[_.name.replace(/^mixamorig:?/,"")]=_)});const r=_=>s[_]?s[_].getWorldPosition(new R):new R,o=new De({color:n.robe,roughness:.9,metalness:0,side:ft}),a=new De({color:n.trim,roughness:.5,metalness:.35,side:ft}),c=_=>new ct({color:_}),l=(_,M,D,U)=>{const V=s[_];if(!V)return;V.updateMatrixWorld(!0);const W=new Ce().compose(D,U||new je,new R(1,1,1));new Ce().copy(V.matrixWorld).invert().multiply(W).decompose(M.position,M.quaternion,M.scale),M.castShadow=!0,M.userData.dress=!0,V.add(M)},h=r("Hips"),u=r("Neck"),f=r("Head"),d=r("LeftArm"),g=r("RightArm"),x=r("LeftHand"),p=r("RightHand"),m=[];for(let _=0;_<=8;_++){const M=_/8;m.push(new ge(.19+.21*Math.pow(M,1.25)+.02*Math.sin(M*6),.5+(1-M)*(h.y+.12-.5)))}l("Hips",new re(new Wa(m,18),o),new R(h.x,.04,h.z));const S=new re(new Ct(.4,.03,6,20),a);l("Hips",S,new R(h.x,.54,h.z),new je().setFromEuler(new at(Math.PI/2,0,0)));const y=u.y-h.y+.1;l("Spine1",new re(new Ue(.2,.27,y,14,1,!0),o),new R(h.x,h.y+y/2-.05,h.z));const w=new re(new Ct(.27,.045,6,16),a);l("Spine",w,new R(h.x,h.y+.06,h.z),new je().setFromEuler(new at(Math.PI/2,0,0))),l("Spine2",new re(new rt(.42,.3,14,1,!0),o),new R(u.x,u.y-.12,u.z)),i.traverse(_=>{_.name==="vanguard_visor"&&(_.visible=!1)});const C=new De({color:14723712,roughness:.7});l("Head",new re(new Qe(n.hood==="soft"?.125:.15,16,12),C),new R(f.x,f.y+.13,f.z+.02));const A=new ct({color:1708566});for(const _ of[-1,1])l("Head",new re(new Qe(.022,8,6),A),new R(f.x+_*.055,f.y+.16,f.z+.15));l("Head",new re(new Qe(.2,14,10,Math.PI*.5+.2,Math.PI*1.6,0,Math.PI*.75),o),new R(f.x,f.y+.11,f.z-.06));const E=new Qe(.24,16,12,Math.PI/2+1.05,Math.PI*2-2.1),b=new re(E,o);if(b.scale.set(1,n.hood==="cowl"?1.05:1.1,1.05),l("Head",b,new R(f.x,f.y+.11,f.z-.07)),n.hood==="tall"){const _=new re(new rt(.2,.6,12,1,!0),o);l("Head",_,new R(f.x,f.y+.52,f.z-.09),new je().setFromEuler(new at(-.35,0,0)))}if(n.hood==="cowl"){const _=new re(new Ct(.215,.025,6,16,Math.PI*1.45),a);l("Head",_,new R(f.x,f.y+.1,f.z+.04),new je().setFromEuler(new at(0,0,Math.PI*.78)))}const P=(_,M,D)=>{const U=_.clone().sub(M),V=U.length()*1.05,W=new re(new Ue(.1,.27,V,12,1,!0),o);l(D,W,_.clone().add(M).multiplyScalar(.5),new je().setFromUnitVectors(new R(0,1,0),U.normalize()));const B=new re(new Ct(.27,.025,6,14),a);l(D,B,M.clone().add(new R(0,.02,0)),new je().setFromUnitVectors(new R(0,0,1),U.clone().normalize()))};if(P(d,x,"LeftArm"),P(g,p,"RightArm"),n.staff){const _=p.x,M=p.z,D=p.y-.55;l("RightHand",new re(new Ue(.035,.045,n.staff,8),new De({color:4862754,roughness:.8})),new R(_,D+n.staff/2,M)),l("RightHand",new re(new Qe(.12,12,10),c(n.orb)),new R(_,D+n.staff+.08,M));const U=new re(new Qe(.22,12,10),new ct({color:n.orb,transparent:!0,opacity:.28,depthWrite:!1,blending:Fn}));if(l("RightHand",U,new R(_,D+n.staff+.08,M)),t==="wizard"){const V=new re(new Ct(.09,.018,6,12),a);l("RightHand",V,new R(_,D+n.staff-.06,M),new je().setFromEuler(new at(Math.PI/2,0,0)))}}if(n.handGlow){l("LeftHand",new re(new Qe(.11,12,10),c(n.orb)),x.clone().add(new R(0,-.05,.1))),l("LeftHand",new re(new Qe(.24,12,10),new ct({color:n.orb,transparent:!0,opacity:.3,depthWrite:!1,blending:Fn})),x.clone().add(new R(0,-.05,.1)));const _=new re(new Ke(.18,.05,.02),a),M=new re(new Ke(.05,.18,.02),a);l("Spine2",_,new R(u.x,u.y-.22,u.z+.26)),l("Spine2",M,new R(u.x,u.y-.22,u.z+.26))}if(n.aura){for(let M=0;M<5;M++){const D=M/5*Math.PI*2,U=new re(new gr(.07+M%2*.03),new ct({color:14219007}));l("Spine1",U,new R(h.x+Math.cos(D)*.5,h.y+.25+M%3*.12,h.z+Math.sin(D)*.5))}const _=new re(new Fi(.55,.75,28),new ct({color:n.aura,transparent:!0,opacity:.5,side:ft,depthWrite:!1,blending:Fn}));_.rotation.x=-Math.PI/2,_.position.y=.07,e.add(_)}}function cp(i,e){const t=Et[i],n=t.scale||1,s=new Jt,r=new Jt;s.add(r);const o=Ms[e],a=i==="goblins"?8311359:15780256,c=new re(new La(.3,.44,4,10),fn(t.color));c.position.y=1,c.castShadow=!0,r.add(c);const l=new re(new Ct(.32,.06,6,14),fn(o,{emissive:o,emissiveIntensity:.35}));l.rotation.x=Math.PI/2,l.position.y=1,r.add(l);const h=new re(new Qe(.26,14,12),fn(a));h.position.y=1.6,h.castShadow=!0,r.add(h);for(const D of[-.09,.09]){const U=new re(new Qe(.042,6,6),Xi(1118481));U.position.set(D,1.63,.23),r.add(U)}const u=(D,U,V,W)=>{const B=new Jt;B.position.set(D,U,0);const q=new re(new La(.09,V,3,8),fn(W));return q.position.y=-V/2,q.castShadow=!0,B.add(q),r.add(B),B},f=u(-.15,.62,.44,3814224),d=u(.15,.62,.44,3814224),g=u(-.4,1.28,.4,a),x=u(.4,1.28,.4,a);s.userData.limbs={legL:f,legR:d,armL:g,armR:x,body:r},r.traverse(D=>{D.isMesh&&(D.userData.proc=!0)});const p=(D,U,V,W,B,q=0,X=0,ne=0)=>{const de=new re(D,U);return de.position.set(V,W,B),de.rotation.set(q,X,ne),de.castShadow=!0,r.add(de),de};i==="shadow"&&(p(new rt(.37,.58,10),Yt(1324090),0,1.92,0),p(new Ue(.05,.05,1.75,8),Yt(2837074),.44,1.14,.2,Math.PI/2,0,0),p(new Ke(.3,.06,.06),Xi(8388576),.44,1.18,1)),i==="lancer"&&(p(new Ue(.035,.035,2.7,8),Yt(14205040),.5,1.28,.15,Math.PI/2.3,0,0),p(new rt(.1,.4,6),Yt(16771488,8939008,.6),.5,1.6,1.42,Math.PI/2.3,0,0),p(new gn(.42,.26),new ct({color:16765514,side:ft}),.5,2.02,.62)),i==="mender"&&(p(new Ke(.38,.1,.1),Xi(8257456),.48,1.5,.32),p(new Ke(.1,.38,.1),Xi(8257456),.48,1.5,.32)),i==="bulwark"&&(p(new Ke(.1,.8,.55),Yt(9079446,2241348,.15),-.45,1.1,.2),p(new rt(.17,.24,6),Yt(9079446),-.45,1.62,.2)),i==="bomber"&&(p(new Qe(.25,12,10),Yt(2763310,5579264,.3),.5,1.02,.34),p(new Ue(.02,.02,.22,6),Yt(6965802),.5,1.3,.34)),i==="frost"&&(p(new Ue(.035,.045,1.95,8),Yt(12577279,2779786,.4),.48,1.3,.1),p(new ii(.17,0),Xi(14218495),.48,2.26,.1),p(new rt(.1,.3,5),Xi(12577279),-.19,1.98,0),p(new rt(.1,.3,5),Xi(12577279),.19,1.98,0)),i==="reaper"&&(p(new Ue(.04,.04,1.95,8),Yt(3807780),.46,1.3,0),p(new Ct(.36,.045,6,16,Math.PI*.95),Yt(12595274,6684696,.5),.46,1.88,.06,Math.PI/2,0,Math.PI*.1),p(new rt(.32,.75,8,1,!0),Yt(5902368,3342344,.3),0,1.38,-.3,.5,0,0)),i==="wizard"&&(p(new Qe(.15,12,12),Xi(16743669),.45,1.16,.3),p(new rt(.3,.5,8),fn(6958795),0,1.92,0)),i==="knight"&&(p(new Ue(.2,.22,.22,10),Yt(14674175,3364215,.5),0,1.78,0),p(new Ke(.07,1,.1),Yt(14674175,3364215,.5),.42,1,.3)),i==="giant"&&p(new Ke(.7,.18,.38),Yt(11569760),0,1.5,-.05),i==="archers"&&p(new Ct(.36,.03,6,16,Math.PI),Yt(8014370),.42,1.1,.32,0,Math.PI/2,Math.PI/2),i==="thunderbird"&&(p(new rt(.5,1.2,4),Yt(8369919,2245768,.5),0,1.3,0,Math.PI/2,0,0),r.position.y=1.6);let m=1;const S=go,y=new URLSearchParams(location.search).has("casters"),w=["knight","lancer","bulwark","giant","reaper","bomber","goblins","shadow","archers"].concat(y?[]:["mender","wizard","frost"]),C={wizard:"blocky_05_wizard",frost:"blocky_19_princess",mender:"blocky_01_hero"},A=y&&C[i]&&Qr[C[i]];let E=i==="thunderbird"?Qr.Parrot:w.includes(i)?Qr.Soldier:null;A&&(E=A,r.traverse(D=>{D.isMesh&&(D.visible=!1)}));const b=!A&&i!=="knight"&&i!=="frost"&&ap[i]&&E;b&&r.traverse(D=>{D.isMesh&&(D.visible=!1)});const P=r.children.slice();if(E){r.traverse(ce=>{ce.isMesh&&ce.userData.proc&&(ce.visible=!1)});const D=fM(E.scene),U=new Be(t.color);D.traverse(ce=>{if(ce.isMesh){ce.castShadow=!0,ce.material=ce.material.clone(),ce.material.color&&(A?ce.material.color.lerp(U,i==="frost"?.45:i==="mender"?.3:.12):ce.material.color.multiply(U).multiplyScalar(1.18));const We=_M[i]||"cloth";ce.material.map=an[We];const Ze={plate:[.45,.55],cloth:[.92,0],leather:[.8,.05],scale:[.55,.35],robe:[.9,0]},ie=Ze[We]||Ze.cloth;ce.material.roughness=ie[0],ce.material.metalness=ie[1]}}),D.updateMatrixWorld(!0);const V=new xn().setFromObject(D,!0),W=new R;V.getSize(W);const B=i==="thunderbird"?1.2:1.95,q=W.y>.01&&isFinite(W.y)?B/W.y:1;D.scale.multiplyScalar(q),i!=="thunderbird"&&(D.position.y=-V.min.y*q),window.__soldierBox=[W.x,W.y,W.z,q],i==="thunderbird"&&(D.rotation.y=Math.PI,r.position.y=2.2),r.add(D);const X=new P1(D),ne={};for(const ce of E.animations)ne[ce.name]=X.clipAction(ce);if(ne.idle&&!ne.Idle&&(ne.Idle=ne.idle),ne.walk&&!ne.Walk&&(ne.Walk=ne.walk),ne.Idle&&ne.Idle.play(),ne.Walk&&(ne.Walk.play(),ne.Walk.weight=0),ne.parrot_A_&&(ne.parrot_A_.play(),ne.parrot_A_.timeScale=1.6),X.update(.01),b)s.updateMatrixWorld(!0),EM(D,s,i);else{for(const ce of P)ce.visible=!1;s.updateMatrixWorld(!0),bM(D,s,i,e)}s.userData.mixer=X,s.userData.acts=ne,m=1;const de={};D.traverse(ce=>{ce.isBone&&(de[ce.name.replace(/^mixamorig:?/,"")]=ce)}),s.userData.bones=de}const _=new re(new Fi(.52,.72,28),new ct({color:o,transparent:!0,opacity:.75,blending:Fn,depthWrite:!1,side:ft}));_.rotation.x=-Math.PI/2,_.position.y=.05,s.add(_);const M=new re(new So(.5,16),new ct({color:0,transparent:!0,opacity:.32,depthWrite:!1}));return M.rotation.x=-Math.PI/2,M.position.y=.03,s.add(M),s.scale.setScalar(n*m*S),s.userData.fly=!!t.flying,s.userData.animT=Math.random()*6,s}function eh(i,e){const t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t*3;s+=3)n[s]=e.r,n[s+1]=e.g,n[s+2]=e.b;return i.setAttribute("color",new Gt(n,3)),i}const Ys=new R,Ks=new je,Zs=new at;function Xc(i,e,t,n,s,r,o,a){for(let c=0;c<s;c++){const l=(c+.5)/s*Math.PI*2+(Math.random()-.5)*.06,h=2*Math.PI*e/s*(.8+Math.random()*.17),u=n*(.84+Math.random()*.14),f=r*(.85+Math.random()*.3),d=new Ke(h,u,f);Zs.set((Math.random()-.5)*.035,l,(Math.random()-.5)*.035,"YXZ"),Ks.setFromEuler(Zs);const g=e+(Math.random()-.5)*.05;Ys.set(Math.sin(l)*g,t+(Math.random()-.5)*.02,Math.cos(l)*g),d.applyMatrix4(new Ce().compose(Ys,Ks,new R(1,1,1)));const x=o.clone().offsetHSL(0,(Math.random()-.5)*.02,a+(Math.random()-.5)*.075);i.push(eh(d,x))}}function AM(i){const e=new Jt,t=fn(14198904),n=fn(2763310);if(i==="archer"){const s=fn(4156218),r=new re(new Ue(.17,.21,.58,8),s);r.position.y=.78;const o=new re(new Qe(.16,10,8),t);o.position.y=1.16;const a=new re(new rt(.2,.32,8),s);a.position.y=1.25;const c=new re(new Ue(.065,.055,.52,6),n);c.position.set(-.09,.26,0);const l=c.clone();l.position.x=.09;const h=new re(new Ct(.3,.032,6,14,Math.PI*1.2),fn(7031338));h.position.set(.24,.88,.1),h.rotation.set(Math.PI/2,0,.5);const u=new re(new Ue(.012,.012,.56,4),fn(15262416));u.position.set(.36,.88,.1),u.rotation.z=.25;const f=new re(new Ue(.075,.075,.5,8),fn(5913122));f.position.set(-.15,.88,-.16),f.rotation.z=.35,e.add(r,o,a,c,l,h,u,f)}else{const s=new re(new rt(.32,1,10),fn(3811934));s.position.y=.5;const r=new re(new Qe(.22,10,8),fn(4863347));r.position.y=.96;const o=new re(new Qe(.15,10,8),t);o.position.y=1.14;const a=new re(new rt(.21,.38,8),fn(2366014));a.position.y=1.26;const c=new re(new Ue(.035,.035,1.6,6),fn(5916208));c.position.set(.3,.8,0);const l=new re(new Qe(.13,10,8),new ct({color:10475775}));l.position.set(.3,1.62,0);const h=new Nh(10475775,1.6,3.2,1.6);h.position.set(.3,1.62,0),e.add(s,r,o,a,c,l,h)}return e.traverse(s=>{s.isMesh&&(s.castShadow=!0)}),e}function TM(i,e,t){const n=new Jt,s=Ms[i],r=e?4.2:3,o=e?6.2:4.7,a=[],c=new Be(10327690),l=new re(new Ue(r*.93,r*1.02,o,24),new De({color:5065027,roughness:1}));l.position.y=o/2,l.receiveShadow=!0,l.castShadow=!0,n.add(l),Xc(a,r*1.08,.38,.78,Math.round(r*5.2),.62,c,-.1);const h=e?8:7;for(let P=0;P<h;P++){const _=P/(h-1),M=.95+P*((o-1)/h)+.5,D=r*(1-_*.07);Xc(a,D,M,(o-1)/h,Math.round(D*5.6),.42,c,-.02-(1-_)*.05)}for(let P=0;P<14;P++){const _=P/14*Math.PI*2,M=new Ue(.16,.3,.62,4);M.rotateY(Math.PI/4),M.rotateX(Math.PI/2),Zs.set(0,_,0,"YXZ"),Ks.setFromEuler(Zs),Ys.set(Math.sin(_)*r*.99,o-.32,Math.cos(_)*r*.99),M.applyMatrix4(new Ce().compose(Ys,Ks,new R(1,1,1))),a.push(eh(M,c.clone().offsetHSL(0,0,-.06+Math.random()*.05)))}Xc(a,r*1.12,o+.18,.52,Math.round(r*5.8),.5,c,.02);for(let P=0;P<12;P++){if(P%2)continue;const _=P/12*Math.PI*2,M=new Ue(.42,.58,1.25,4);M.rotateY(Math.PI/4),Zs.set(0,_,0,"YXZ"),Ks.setFromEuler(Zs),Ys.set(Math.sin(_)*r*1.1,o+1,Math.cos(_)*r*1.1),M.applyMatrix4(new Ce().compose(Ys,Ks,new R(1,1,1))),a.push(eh(M,c.clone().offsetHSL(0,0,.04+Math.random()*.06)))}const u=new De({color:1644307,roughness:1});for(const[P,_]of[[.5,o*.45],[2.6,o*.58],[4.4,o*.38]]){const M=new re(new Ke(.3,e?1.3:1,.5),u);M.position.set(Math.sin(P)*r*.97,_,Math.cos(P)*r*.97),M.rotation.y=P,n.add(M);const D=new re(new Ue(.15,.15,.5,8,1,!1,0,Math.PI),u);D.rotation.set(Math.PI/2,0,P),D.position.set(Math.sin(P)*r*.97,_+(e?.65:.5),Math.cos(P)*r*.97),n.add(D)}const f=new re(Ci(a,!1),new De({vertexColors:!0,roughness:.95,metalness:.02}));f.castShadow=!0,f.receiveShadow=!0,n.add(f);const d=new re(new gn(1.7,2.2),new De({color:s,roughness:.85,side:ft}));d.position.set(0,o*.55,r*1.18),d.castShadow=!0,n.add(d);const g=new re(new Ue(.06,.06,2.8,6),new De({color:3025445,roughness:1}));g.position.set(0,o+2,0),n.add(g);const x=new re(new gn(1.5,.9),new ct({color:s,side:ft}));if(x.position.set(.75,o+2.9,0),n.add(x),e){const P=new re(new rt(1.5,1.7,6),Yt(16765773,5583616,.6));P.position.y=o+3.6,P.castShadow=!0,n.add(P)}const p=new re(new Ue(r*1.06,r*1.06,.26,28),new De({color:7038557,roughness:1}));p.position.y=o+.33,p.receiveShadow=!0,n.add(p);const m=new re(new Ue(r*.8,r*.8,.06,24),new De({color:5656905,roughness:1}));m.position.y=o+.47,m.receiveShadow=!0,n.add(m);const S=(i===0?-1:1)*r*.99,y=new re(new Ke(1.9,2.5,.5),new De({color:4867647,roughness:1}));y.position.set(0,1.25,S*1.01),n.add(y);const w=new re(new Ke(1.45,2.1,.22),new De({color:5913122,roughness:.95}));w.position.set(0,1.05,S*1.06),n.add(w);for(const P of[.6,1.5]){const _=new re(new Ke(1.5,.12,.05),new De({color:2894896,metalness:.7,roughness:.5}));_.position.set(0,P,S*1.13),n.add(_)}const C=new re(new Ue(.75,.75,.3,12,1,!1,0,Math.PI),new De({color:4867647,roughness:1}));C.rotation.set(Math.PI/2,0,0),C.position.set(0,2.1,S*1.02),n.add(C),n.userData.gate=w;const A=[];if(t)for(let _=0;_<3;_++){const M=(_-1)*.5+(t==="archer"?.35:-.35),D=AM(t);D.position.set(Math.sin(M)*r*.52,o+.5,Math.cos(M)*r*.52),D.rotation.y=M+Math.PI,D.scale.setScalar(1.15),D.visible=!1,n.add(D),A.push(D)}n.userData.flag=d,n.userData.h=o,n.userData.figs=A;const E=new Set([d,x,w,f,...A]),b=new Map;for(const P of[...n.children]){if(!P.isMesh||E.has(P)||P.material.type!=="MeshStandardMaterial"||P.material.transparent)continue;P.updateMatrix();const _=P.geometry.clone();for(const V of Object.keys(_.attributes))["position","normal","uv"].includes(V)||_.deleteAttribute(V);_.applyMatrix4(P.matrix);const M=_.index?_.toNonIndexed():_,D=[P.material.color.getHex(),P.material.roughness,P.material.metalness,P.material.emissive.getHex(),P.material.side].join("|");b.has(D)||b.set(D,{mat:P.material,list:[],recv:!1});const U=b.get(D);U.list.push(M),U.recv=U.recv||P.receiveShadow,n.remove(P)}for(const{mat:P,list:_,recv:M}of b.values()){const D=Ci(_,!1);if(!D)continue;const U=new re(D,P);U.castShadow=!0,U.receiveShadow=!0,n.add(U)}return n}const qc=260,RM=new Qe(.12,6,6),CM=new ct({color:16777215,transparent:!0,opacity:1,blending:Fn,depthWrite:!1}),ia=[];let Kt=null;const Df=new Ce,PM=new R,IM=new R,LM=new je,Vs=new Be,jc=new Ce().makeScale(0,0,0);function Nf(i,e){Df.compose(PM.set(i.x,i.y,i.z),LM,IM.set(i.s,i.s,i.s)),Kt.setMatrixAt(e,Df);const t=.95*(i.life/i.max);Kt.setColorAt(e,Vs.setRGB(i.cr*t,i.cg*t,i.cb*t))}const Ht={init(i){Kt=new Ti(RM,CM,qc),Kt.instanceMatrix.setUsage(hu),Kt.frustumCulled=!1;for(let e=0;e<qc;e++)ia.push({life:0,max:1,vx:0,vy:0,vz:0,g:0,size:1,x:0,y:0,z:0,s:0,cr:1,cg:1,cb:1,drawn:!1}),Kt.setMatrixAt(e,jc),Kt.setColorAt(e,Vs.setRGB(0,0,0));Kt.instanceColor.setUsage(hu),Kt.instanceMatrix.needsUpdate=!0,Kt.instanceColor.needsUpdate=!0,i.add(Kt),lp(i)},spawn(i,e,t,n,s,r,o,a,c,l=0){const h=ia.find(u=>u.life<=0);h&&(h.x=i,h.y=e,h.z=t,h.s=a,h.vx=n,h.vy=s,h.vz=r,h.g=l,h.life=c,h.max=c,h.size=a,Vs.setHex(o),h.cr=Vs.r,h.cg=Vs.g,h.cb=Vs.b,h.drawn=!0,Nf(h,ia.indexOf(h)),Kt.instanceMatrix.needsUpdate=!0,Kt.instanceColor.needsUpdate=!0)},burst(i,e,t,n,s=10,r=4,o=.5,a=.9,c=-6){for(let l=0;l<s;l++){const h=Math.random()*Math.PI*2,u=Math.random()*Math.PI-Math.PI/2,f=r*(.4+Math.random()*.8);this.spawn(i,e,t,Math.cos(h)*Math.cos(u)*f,Math.sin(u)*f+r*.4,Math.sin(h)*Math.cos(u)*f,n,a*(.6+Math.random()*.8),o*(.7+Math.random()*.6),c)}},dust(i,e,t=12167562){this.burst(i,.2,e,t,6,2,.5,.8,-3)},update(i){if(!Kt)return;let e=!1,t=!1;for(let n=0;n<qc;n++){const s=ia[n];if(s.life<=0){s.drawn&&(Kt.setMatrixAt(n,jc),s.drawn=!1,e=!0);continue}if(s.life-=i,s.life<=0){Kt.setMatrixAt(n,jc),s.drawn=!1,e=!0;continue}s.vy+=s.g*i,s.x+=s.vx*i,s.y+=s.vy*i,s.z+=s.vz*i,s.y<.05&&(s.y=.05,s.vy*=-.35,s.vx*=.7,s.vz*=.7);const r=s.life/s.max;s.s=s.size*(.5+r*.8),Nf(s,n),e=!0,t=!0}e&&(Kt.instanceMatrix.needsUpdate=!0),t&&(Kt.instanceColor.needsUpdate=!0)}},DM=12,NM=new Fi(.4,.55,40),Da=[];let UM=0;function lp(i){if(!Da.length)for(let e=0;e<DM;e++){const t=new re(NM,new ct({color:16777215,transparent:!0,opacity:.85,side:ft,depthWrite:!1,blending:Fn}));t.rotation.x=-Math.PI/2,t.position.y=.1,t.visible=!1,i.add(t),Da.push({m:t,busy:!1,seq:0})}}const sr=[];function Es(i,e,t,n,s=2,r=.5){lp(i);let o=Da.find(c=>!c.busy);if(!o){o=Da.reduce((l,h)=>l.seq<h.seq?l:h);const c=sr.findIndex(l=>l.slot===o);c>=0&&sr.splice(c,1)}o.busy=!0,o.seq=++UM;const a=o.m;a.material.color.setHex(n),a.material.opacity=.85,a.position.set(e,.1,t),a.scale.setScalar(.8),a.visible=!0,sr.push({m:a,slot:o,t:0,life:r,r:s})}function FM(i){for(let e=sr.length-1;e>=0;e--){const t=sr[e];t.t+=i;const n=t.t/t.life;if(n>=1){t.m.visible=!1,t.slot.busy=!1,sr.splice(e,1);continue}const s=.4+n*t.r;t.m.scale.setScalar(s/.5),t.m.material.opacity=.85*(1-n)}}let qe=null,gs=null,hp=new URLSearchParams(location.search).has("mute");const Yc={},OM={hit:.06,slash:.06,slam:.09,hitBig:.09,giantRoar:.5,bowShoot:.07,bowHit:.07,heal:.15,castFire:.12,castIce:.12,castLightning:.1,castThunder:.15,castMagic:.12,spell:.1,zap:.08,gate:.25,tower:.25},BM=24;let th=0;function Bh(){if(qe)return qe.state==="suspended"&&qe.resume(),qe;const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;qe=new i;const e=qe.createDynamicsCompressor();return e.threshold.value=-14,e.knee.value=18,e.ratio.value=12,e.attack.value=.002,e.release.value=.18,e.connect(qe.destination),gs=qe.createGain(),gs.gain.value=.5,gs.connect(e),qe}function zM(){Bh()}let sa=null;function kM(){if(!sa){sa=qe.createBuffer(1,qe.sampleRate*2,qe.sampleRate);const i=sa.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}return sa}function zh(i){const e=qe.createBufferSource();return e.buffer=kM(),e.loop=!0,e.loopStart=Math.random()*1.2,e.loopEnd=e.loopStart+Math.max(.05,i),e}function up(i,e,t,n,s){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(n,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+s)}function rr(i){th++,i.onended=()=>{th--}}function vt(i,e,t,n,s,r=0,o=null){const a=qe.currentTime+r,c=qe.createOscillator(),l=qe.createGain();c.type=i,c.frequency.setValueAtTime(Math.max(20,e),a),c.frequency.exponentialRampToValueAtTime(Math.max(20,t),a+n),up(l,a,.01,s,n),c.connect(l),l.connect(o||gs),rr(c),c.start(a),c.stop(a+n+.05)}function jt(i,e,t,n,s=0,r=1,o="lowpass",a=null,c=.005){const l=qe.currentTime+s,h=zh(i),u=qe.createBiquadFilter(),f=qe.createGain();u.type=o,u.Q.value=r,u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(Math.max(40,t),l+i),up(f,l,c,n,i),h.connect(u),u.connect(f),f.connect(a||gs),rr(h),h.start(l),h.stop(l+i+.05)}function Uf(){const i=qe.currentTime,e=.75,t=qe.createGain();t.connect(gs),t.gain.setValueAtTime(1e-4,i),t.gain.exponentialRampToValueAtTime(.85,i+.12),t.gain.setValueAtTime(.85,i+e-.25),t.gain.exponentialRampToValueAtTime(1e-4,i+e);const n=qe.createOscillator(),s=qe.createGain();n.frequency.value=9,s.gain.value=.3,n.connect(s),s.connect(t.gain),rr(n),n.start(i),n.stop(i+e);for(const c of[280,720]){const l=qe.createBiquadFilter();l.type="bandpass",l.Q.value=4,l.frequency.setValueAtTime(c,i),l.frequency.linearRampToValueAtTime(c*.8,i+e),l.connect(t);for(const h of[0,4,-3]){const u=qe.createOscillator();u.type="sawtooth",u.frequency.setValueAtTime(82+h,i),u.frequency.exponentialRampToValueAtTime(58+h*.7,i+e);const f=qe.createGain();f.gain.value=.3,u.connect(f),f.connect(l),rr(u),u.start(i),u.stop(i+e+.05)}}const r=zh(e),o=qe.createBiquadFilter(),a=qe.createGain();o.type="bandpass",o.Q.value=1.1,o.frequency.setValueAtTime(500,i),o.frequency.exponentialRampToValueAtTime(300,i+e),a.gain.value=.35,r.connect(o),o.connect(a),a.connect(t),rr(r),r.start(i),r.stop(i+e+.05),vt("sine",55,34,e,.5,0)}const nh={play(){vt("triangle",330,660,.16,.35),vt("sine",660,990,.12,.18,.06)},hit(){jt(.09,2600,400,.35),vt("square",180,80,.07,.12)},hitBig(){jt(.2,1800,120,.6),vt("sawtooth",120,40,.22,.3)},spell(){jt(.45,3200,200,.6),vt("sawtooth",220,55,.4,.25)},zap(){for(let i=0;i<5;i++)vt("square",900+Math.random()*900,200,.05,.18,i*.035);jt(.18,5e3,800,.3)},gate(){jt(.5,900,60,.8),vt("sine",90,35,.5,.6)},tower(){jt(1.1,1400,50,.9),vt("sine",70,28,1,.7),vt("sawtooth",60,25,.9,.25,.05)},win(){[523,659,784,1046].forEach((i,e)=>vt("triangle",i,i,.35,.35,e*.13))},lose(){[392,330,262,196].forEach((i,e)=>vt("sawtooth",i,i*.98,.4,.22,e*.18))},deny(){vt("square",140,110,.12,.2)},slash(){jt(.13,3800,700,.4,0,2.5,"bandpass"),vt("square",1250,700,.05,.07,.03),jt(.05,2400,900,.22,.03)},slam(){jt(.24,900,90,.75),vt("sine",115,34,.3,.65),jt(.12,300,80,.3,.01)},bowShoot(){vt("triangle",210,90,.09,.25),jt(.16,1600,3200,.14,.01,1.5,"bandpass")},bowHit(){vt("sine",240,90,.08,.3),jt(.06,1800,500,.25)},heal(){vt("sine",784,784,.28,.2),vt("sine",1046,1046,.34,.18,.09),vt("triangle",1318,1318,.3,.1,.18)},giantRoar(){Uf()},roar(){Uf()},castFire(){jt(.32,500,2600,.4,0,1.2,"bandpass",null,.09),jt(.4,1500,150,.5,.1),vt("sawtooth",160,60,.35,.16,.08)},castIce(){vt("sine",900,2100,.3,.2),[1568,2093,2637].forEach((i,e)=>vt("triangle",i,i*1.01,.4,.09,.06+e*.05)),jt(.25,6e3,8e3,.08,0,1,"highpass")},castLightning(){jt(.06,7e3,2500,.6,0,.7,"highpass");for(let i=0;i<5;i++)vt("square",900+Math.random()*900,200,.05,.16,.04+i*.035);jt(.2,5e3,800,.28,.03)},castThunder(){vt("sine",68,26,.9,.8),jt(.8,420,60,.55,0,.8,"lowpass",null,.02),vt("sawtooth",48,24,.7,.18,.03)},castMagic(){nh.spell()}};function hi(i,e=.04){if(hp)return;const t=Bh();if(!t||t.state!=="running")return;const n=t.currentTime,s=Math.max(e,OM[i]||0);if(!(Yc[i]&&n-Yc[i]<s)&&!(th>=BM)){Yc[i]=n;try{nh[i]&&nh[i]()}catch{}}}let ti=null;function HM(){if(!(hp||!Bh()||ti))try{const e=qe.createGain();e.gain.value=0,e.connect(gs),e.gain.linearRampToValueAtTime(.16,qe.currentTime+2.5);const t=zh(2);t.loop=!0;const n=qe.createBiquadFilter();n.type="lowpass",n.Q.value=.6,n.frequency.value=480;const s=qe.createOscillator(),r=qe.createGain();s.frequency.value=.07,r.gain.value=220,s.connect(r),r.connect(n.frequency);const o=qe.createGain();o.gain.value=.5,t.connect(n),n.connect(o),o.connect(e),t.start(),s.start(),ti={bus:e,windSrc:t,lfo:s,timer:0};const a=()=>{if(ti){try{if(Math.random()<.5)vt("sine",95,46,.5,.16,0,e),vt("sine",90,44,.55,.13,.55,e);else{const c=qe.currentTime,l=qe.createGain();l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(.12,c+.5),l.gain.exponentialRampToValueAtTime(1e-4,c+1.6);const h=qe.createBiquadFilter();h.type="bandpass",h.frequency.value=620,h.Q.value=1.4,h.connect(l),l.connect(e);for(const u of[116,174]){const f=qe.createOscillator();f.type="sawtooth",f.frequency.value=u,f.connect(h),rr(f),f.start(c),f.stop(c+1.7)}}}catch{}ti.timer=setTimeout(a,7e3+Math.random()*7e3)}};ti.timer=setTimeout(a,4e3+Math.random()*4e3)}catch{ti=null}}function VM(){if(!ti||!qe){ti=null;return}const i=ti;ti=null;try{clearTimeout(i.timer),i.bus.gain.cancelScheduledValues(qe.currentTime),i.bus.gain.setValueAtTime(i.bus.gain.value,qe.currentTime),i.bus.gain.linearRampToValueAtTime(0,qe.currentTime+.8),setTimeout(()=>{try{i.windSrc.stop(),i.lfo.stop(),i.bus.disconnect()}catch{}},900)}catch{}}const fp=["boulder_01","rock_moss_set_01","dead_tree_trunk_02","shrub_01","fern_02","wooden_barrels_01","modular_fort_01"];let Ff=20261204;const Ye=()=>(Ff=Ff*16807%2147483647)/2147483647,be=(i,e)=>i+Ye()*(e-i),Za=new URLSearchParams(location.search).get("spacing")==="old"?1:+new URLSearchParams(location.search).get("spacing")||(innerWidth/innerHeight<.9?2.95:1.34),Nt=+(new URLSearchParams(location.search).get("xk")||(innerWidth/innerHeight<.9?.72:1)),Js=Za/2.1,zt=20*Za+.4,va=[[-23,15.5],[23,15.5],[-23,-15.5],[23,-15.5],[0,20],[0,-20]].map(([i,e])=>[i*Nt,e*Za]),In=2.1,Mn=i=>1.8*Math.sin(i*.09),Ln=[-23*Nt,0,23*Nt],or=2.6,Ja=[[-15*Nt,-9*Js,3.6],[15*Nt,9*Js,3.6]],kh=[[-20*Nt,12*Js,3.8],[20*Nt,-12*Js,3.8],[-20*Nt,-26*Js/1.4,3.6],[20*Nt,26*Js/1.4,3.6]];function dp(i,e){for(const t of Ln)if(Math.abs(i-t)<or)return!1;return Math.abs(e-Mn(i))<In}function dn(i,e){if(dp(i,e))return!0;for(const[t,n,s]of Ja)if(Math.hypot(i-t,e-n)<s)return!0;return!1}function GM(i,e){for(let t=0;t<6&&dn(i,e);t++)if(dp(i,e)){const n=Mn(i);e=n+(e>=n?1:-1)*(In+.5)}else for(const[n,s,r]of Ja){const o=i-n,a=e-s,c=Math.hypot(o,a);if(c<r+.3){const l=(r+.5)/(c||.001);i=n+o*l,e=s+a*l}}return[i,e]}function WM(i,e){if(Math.abs(i)<6&&Math.abs(e)<14.5*Za/1.34)return!1;for(const[t,n]of va)if(Math.hypot(i-t,e-n)<5.2)return!1;if(dn(i,e))return!1;for(const t of Ln)if(Math.abs(i-t)<or+1&&Math.abs(e-Mn(t))<In+2)return!1;for(const[t,n,s]of kh)if(Math.hypot(i-t,e-n)<s+1.5)return!1;return!0}const Of={boulder_01:15,rock_moss_set_01:13,dead_tree_trunk_02:26,shrub_01:48,fern_02:11,wooden_barrels_01:12,modular_fort_01:20,pine_sapling_small:8};function XM(i,e){const t=i.attributes.position,n=i.attributes.uv,s=i.index,r=t.count;if(r<300)return i;i.computeBoundingBox();const o=i.boundingBox,a=new R;o.getSize(a);const c=Math.max(a.x,a.y,a.z)/e,l=new Map,h=new Int32Array(r),u=[],f=[],d=[];for(let m=0;m<r;m++){const S=Math.floor((t.getX(m)-o.min.x)/c),y=Math.floor((t.getY(m)-o.min.y)/c),w=Math.floor((t.getZ(m)-o.min.z)/c),C=S+","+y+","+w;let A=l.get(C);A===void 0&&(A=u.length/3,l.set(C,A),u.push(0,0,0),f.push(0,0),d.push(0)),h[m]=A,u[A*3]+=t.getX(m),u[A*3+1]+=t.getY(m),u[A*3+2]+=t.getZ(m),n&&(f[A*2]+=n.getX(m),f[A*2+1]+=n.getY(m)),d[A]++}for(let m=0;m<d.length;m++)u[m*3]/=d[m],u[m*3+1]/=d[m],u[m*3+2]/=d[m],f[m*2]/=d[m],f[m*2+1]/=d[m];const g=[],x=s?s.count:r;for(let m=0;m<x;m+=3){const S=h[s?s.getX(m):m],y=h[s?s.getX(m+1):m+1],w=h[s?s.getX(m+2):m+2];S!==y&&y!==w&&S!==w&&g.push(S,y,w)}const p=new Bt;return p.setAttribute("position",new st(u,3)),n&&p.setAttribute("uv",new st(f,2)),p.setIndex(g),p.computeVertexNormals(),p}const eo=[],ya=[],Ma=[];function Hh(i){let e=i;for(const t of ya){const n=t.userData.tri||0;n<=e?(t.visible=!0,e-=n):t.visible=!1}}function pp(i){for(const e of eo)e.userData.trees||(e.count=Math.max(0,Math.round((e.userData.full||e.count)*i)))}function mp(i){const e=Math.max(.8,Math.min(1,i)),t=Math.max(.3,Math.min(1,2*i-1));for(const n of eo){if(!n.userData.trees)continue;const s=n.userData.far?t:e;n.count=Math.max(0,Math.round((n.userData.full||n.count)*s))}}async function qM(i,e){const t=new Tr,[n,s,r]=await Promise.all([t.loadAsync(Pi("tex/rocky_terrain_02_Diffuse.jpg")).catch(()=>null),t.loadAsync(Pi("tex/rocky_terrain_02_nor_gl.jpg")).catch(()=>null),t.loadAsync(Pi("tex/rocky_terrain_02_Rough.jpg")).catch(()=>null)]);for(const v of[n,s,r])v&&(v.wrapS=v.wrapT=Di,v.repeat.set(18,18),v.anisotropy=4,v.colorSpace!==void 0&&(v.colorSpace=Dt));const o=new De({map:n||null,normalMap:s||null,roughnessMap:r||null,color:n?13031068:8030814,roughness:.95,metalness:0}),a=(()=>{const N=document.createElement("canvas");N.width=N.height=2048;const F=N.getContext("2d"),k=420,O=2048/k,Q=K=>(K+k/2)*O,Z=K=>(K+k/2)*O;if(n&&n.image)for(let ve=0;ve<4;ve++)for(let _e=0;_e<4;_e++)F.drawImage(n.image,ve*512,_e*512,512,512);else F.fillStyle="#7a7a52",F.fillRect(0,0,2048,2048);const se=F.createRadialGradient(2048/2,2048/2,2048*.06,2048/2,2048/2,2048*.46);se.addColorStop(0,"rgba(132,162,84,.92)"),se.addColorStop(.45,"rgba(104,140,70,.88)"),se.addColorStop(.75,"rgba(60,92,50,.92)"),se.addColorStop(1,"rgba(32,48,30,.97)"),F.globalCompositeOperation="multiply",F.fillStyle=se,F.fillRect(0,0,2048,2048),F.globalCompositeOperation="source-over";const me=(K,Ae,ve,_e,He)=>{const Ve=Math.max(ve,_e)*O,dt=F.createRadialGradient(Q(K),Z(Ae),0,Q(K),Z(Ae),Ve);dt.addColorStop(0,He.replace("ALPHA",.55)),dt.addColorStop(1,He.replace("ALPHA",0)),F.fillStyle=dt,F.beginPath(),F.arc(Q(K),Z(Ae),Ve,0,6.284),F.fill()};for(let K=0;K<180;K++){const Ae=Ye()*6.283,ve=(22+Ye()*26)*(Ye()<.5?.78:1.12);me(Math.cos(Ae)*ve*.72,Math.sin(Ae)*ve*1.5,be(4,11),be(5,14),"rgba(62,84,46,ALPHA)")}for(let K=0;K<42;K++){const Ae=Ye()*6.283,ve=Ye()*20;me(Math.cos(Ae)*ve*.7,Math.sin(Ae)*ve*1.6,be(2.5,6),be(3,8),"rgba(150,146,98,ALPHA)")}for(let K=-70;K<=70;K+=.8){const Ae=Mn(K);for(const ve of[-1,1])me(K,Ae+ve*(In+be(.4,2)),be(.8,1.8),be(.6,1.4),"rgba(186,180,158,ALPHA)")}for(const K of Ln){const ve=F.createLinearGradient(Q(K-2.2),0,Q(K+2.2),0);ve.addColorStop(0,"rgba(150,132,96,0)"),ve.addColorStop(.18,"rgba(146,126,90,.34)"),ve.addColorStop(.38,"rgba(116,96,64,.62)"),ve.addColorStop(.5,"rgba(104,84,56,.7)"),ve.addColorStop(.62,"rgba(116,96,64,.62)"),ve.addColorStop(.82,"rgba(146,126,90,.34)"),ve.addColorStop(1,"rgba(150,132,96,0)"),F.fillStyle=ve,F.fillRect(Q(K-2.2),Z(-zt-3),Q(K+2.2)-Q(K-2.2),Z(zt+3)-Z(-zt-3));for(const _e of[-1.05,1.05]){const He=F.createLinearGradient(Q(K+_e-.45),0,Q(K+_e+.45),0);He.addColorStop(0,"rgba(74,58,38,0)"),He.addColorStop(.5,"rgba(74,58,38,.5)"),He.addColorStop(1,"rgba(74,58,38,0)"),F.fillStyle=He,F.fillRect(Q(K+_e-.45),Z(-zt-3),Q(K+_e+.45)-Q(K+_e-.45),Z(zt+3)-Z(-zt-3))}for(let _e=0;_e<320;_e++){const He=K+be(-2.75,2.75),Ve=be(-zt-2,zt+2);me(He,Ve,be(.25,1.1),be(.2,.9),Ye()<.55?"rgba(88,70,46,ALPHA)":"rgba(160,142,104,ALPHA)")}}for(const K of Ln)me(K,Mn(K),6,4.5,"rgba(112,90,60,ALPHA)");me(0,0,10,8,"rgba(120,98,66,ALPHA)");const $=new Xl(N);return $.colorSpace=Dt,$.anisotropy=8,$.needsUpdate=!0,$})();o.map=a,o.color.set(16777215),o.needsUpdate=!0;const c=new re(new gn(420,420,1,1),o);c.rotation.x=-Math.PI/2,c.receiveShadow=!0,i.add(c);{const v=[];for(let me=0;me<3;me++){const $=new rt(.085,.32,3).toNonIndexed();$.translate(0,.16,0),$.rotateZ((me-1)*.38),$.rotateY(me*2.1),v.push($)}const N=Ci(v,!1),F=new De({color:8228682,roughness:1,flatShading:!0}),k=[],O=[],Q=new ii(.16,0),Z=new De({color:10327170,roughness:1,flatShading:!0}),se=()=>{for(let me=0;me<40;me++){const $=be(-28,28),K=be(-zt+2,zt-2);let Ae=99;for(const _e of Ln)Ae=Math.min(Ae,Math.abs($-_e));if(Ae<2.6||dn($,K))continue;let ve=99;for(const[_e,He]of va)ve=Math.min(ve,Math.hypot($-_e,K-He));if(!(ve<4.4))return[$,K]}return null};for(let me=0;me<300;me++){const $=se();if(!$)continue;const K=be(.55,1.35);k.push(new Ce().compose(new R($[0],0,$[1]),new je().setFromEuler(new at(0,Ye()*6.283,0)),new R(K,be(.7,1.5),K)))}for(let me=0;me<150;me++){const $=se();if(!$)continue;const K=be(.35,1.1);O.push(new Ce().compose(new R($[0],.04,$[1]),new je().setFromEuler(new at(Ye(),Ye()*6.283,Ye())),new R(K,K*.7,K)))}for(const[me,$,K,Ae]of[[N,F,k,!1],[Q,Z,O,!1]]){if(!K.length)continue;const ve=new Ti(me,$,K.length);K.forEach((_e,He)=>ve.setMatrixAt(He,_e)),ve.castShadow=Ae,ve.receiveShadow=!0,i.add(ve),ve.userData.full=ve.count,eo.push(ve)}}{const v=new Qe(1,10,6),N=[];for(let O=0;O<16;O++){const Q=be(-24*Nt,24*Nt),Z=be(-zt*.85,zt*.85);if(dn(Q,Z))continue;let se=99;for(const $ of Ln)se=Math.min(se,Math.abs(Q-$));if(se<4.2)continue;let me=99;for(const[$,K]of va)me=Math.min(me,Math.hypot(Q-$,Z-K));me<6||N.push(new Ce().compose(new R(Q,-.14,Z),new je().setFromEuler(new at(0,Ye()*6.283,0)),new R(be(1.6,3.4),be(.1,.22),be(1.6,3.4))))}const F=new De({color:9280095,roughness:1}),k=new Ti(v,F,N.length);N.forEach((O,Q)=>k.setMatrixAt(Q,O)),k.receiveShadow=!0,i.add(k)}i.background=new Be(11124178);const l=new re(new Qe(150,24,16),new $n({side:ln,depthWrite:!1,uniforms:{top:{value:new Be(7312315)},bot:{value:new Be(11124178)}},vertexShader:"varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bot; varying float h; void main(){ gl_FragColor = vec4(mix(bot, top, clamp(h*1.35+0.18,0.0,1.0)), 1.0); }"}));i.add(l),new De({color:9275002,roughness:1});const h=26.5*Nt,u=zt;{const F=document.createElement("canvas");F.width=256,F.height=512;const k=F.getContext("2d");k.fillStyle="rgba(0,0,0,0)",k.clearRect(0,0,256,512),k.filter="blur(7px)",k.fillStyle="rgba(30,26,16,.7)",k.fillRect(6,6,244,500),k.globalCompositeOperation="destination-out",k.fillStyle="#000",k.fillRect(20,20,216,472),k.globalCompositeOperation="source-over",k.fillStyle="rgba(214,200,140,.3)",k.fillRect(20,20,216,472);const O=new Xl(F);O.colorSpace=Dt;const Q=new re(new gn(h*2+3,u*2+3),new ct({map:O,transparent:!0,depthWrite:!1}));Q.rotation.x=-Math.PI/2,Q.position.y=.02,Q.renderOrder=1,i.add(Q)}const f=new De({color:4153198,roughness:.18,metalness:.35,transparent:!0,opacity:.92}),d=new De({color:7037776,roughness:1});for(const[v,N,F]of Ja){const k=new re(new So(F,40),f);k.rotation.x=-Math.PI/2,k.position.set(v,.05,N),i.add(k);const O=new re(new Fi(F-.1,F+.8,40),d);O.rotation.x=-Math.PI/2,O.position.set(v,.04,N),i.add(O)}const g=(v,N,F,k,O)=>{const Q=new gn(72,v*2,72,8);Q.rotateX(-Math.PI/2);const Z=Q.attributes.position,se=new Float32Array(Z.count*3),me=new Be;for(let K=0;K<Z.count;K++){const Ae=Z.getZ(K);Z.setZ(K,Ae+Mn(Z.getX(K))),O&&Z.setY(K,O(Math.abs(Ae)/v)),k&&(k(me,Math.abs(Ae)/v),se.set([me.r,me.g,me.b],K*3))}k&&Q.setAttribute("color",new Gt(se,3)),Q.computeVertexNormals();const $=new re(Q,F);return $.position.y=N,$.receiveShadow=!0,i.add($),$},x=new De({vertexColors:!0,roughness:1}),p=new De({vertexColors:!0,roughness:.12,metalness:.25,transparent:!0,opacity:.98}),m=v=>v<.74?0:.22*Math.sin(Math.PI*Math.min(1,(v-.74)/.26)*.85);g(In+2,.02,x,(v,N)=>{v.set(9075800).lerp(new Be(6972484),Math.min(1,Math.max(0,(N-.72)/.28))),N<.8&&v.lerp(new Be(11837550),.5)},m),g(In+.5,.06,p,(v,N)=>{v.set(932952).lerp(new Be(2914960),Math.pow(N,3))});const S=new ii(.18,0),y=new ii(.5,1),w=new rt(.05,1.1,4),C=new De({color:11840408,roughness:1,flatShading:!0}),A=new De({color:8222828,roughness:1,flatShading:!0}),E=new De({color:8165948,roughness:.9,side:ft}),b=[],P=[],_=[],M=v=>Ln.some(N=>Math.abs(v-N)<or+.8),D=(v,N,F,k,O,Q,Z)=>new Ce().compose(new R(v,N,F),new je().setFromEuler(new at(0,Z,0)),new R(k,O,Q));for(let v=0;v<260;v++){const N=be(-30,30),F=Ye()<.5?-1:1,k=In+be(.5,1.7);if(M(N))continue;const O=Mn(N)+F*k;if(b.push(D(N,.1,O,be(.6,1.6),be(.5,1),be(.6,1.6),Ye()*6)),v%9===0&&P.push(D(N,.2,Mn(N)+F*(In+be(1,2)),be(.7,1.5),be(.5,1),be(.7,1.5),Ye()*6)),v%4===0)for(let Q=0;Q<4;Q++)_.push(D(N+be(-.3,.3),.5,Mn(N)+F*(In+be(.5,1.3))+be(-.3,.3),1,be(.7,1.6),1,Ye()*6))}for(const[v,N,F,k]of[[S,C,b,!1],[y,A,P,!0],[w,E,_,!1]]){const O=new Ti(v,N,F.length);F.forEach((Q,Z)=>O.setMatrixAt(Z,Q)),O.castShadow=k,O.receiveShadow=!0,i.add(O),O.userData.full=O.count,eo.push(O)}const U=[],V=new Ue(.55,.6,.16,7),W=new De({color:9275516,roughness:1,flatShading:!0});for(const v of Ln)for(let N=0;N<22;N++){const F=v+be(-or,or)*.9,k=Mn(F)+be(-3.2,In+1.1);U.push(D(F,.07,k,be(.8,1.5),1,be(.8,1.5),Ye()*6))}{const v=new Ti(V,W,U.length);U.forEach((N,F)=>v.setMatrixAt(F,N)),v.receiveShadow=!0,v.castShadow=!1,i.add(v)}let B=4242;const q=()=>(B=B*1664525+1013904223>>>0)/4294967296,X=(v,N,F=.08)=>{const k=v.attributes.position.count,O=new Float32Array(k*3),Q=new Be(N);for(let Z=0;Z<k;Z++){const se=1+(q()-.5)*F*2;O[Z*3]=Q.r*se,O[Z*3+1]=Q.g*se,O[Z*3+2]=Q.b*se}return v.setAttribute("color",new Gt(O,3)),v},ne=(v,N,F,k,O,Q=1)=>{const Z=new ii(v,0).toNonIndexed(),se=Z.attributes.position;for(let me=0;me<se.count;me+=3){const $=1+(q()-.5)*.5;for(let K=0;K<3;K++)se.setXYZ(me+K,se.getX(me+K)*$,se.getY(me+K)*$*Q,se.getZ(me+K)*$)}return Z.translate(N,F,k),Z.computeVertexNormals(),X(Z,O,.12)},de=(v,N,F=0,k=4863268)=>{const O=new Ue(v*.95,v*1.5,N*.18,6).toNonIndexed();O.translate(0,N*.09,0);const Q=new Ue(v*.45,v*.95,N*.84,6).toNonIndexed();return Q.translate(v*F*.3,N*.56,0),[X(O,k,.05),X(Q,k,.05)]},ce=(v,N,F,k,O,Q)=>{const Z=new Ue(N*.3,N,v,5).toNonIndexed();return Z.translate(0,v/2,0),Z.rotateZ(k),Z.rotateY(F),Z.translate(0,O,0),X(Z,Q,.06)},We={oak:()=>{const v=de(.27,2.5,.05);return v.push(ne(1.1,0,3.35,0,3107372,.82),ne(.92,.88,2.95,.34,3896883,.78),ne(.88,-.82,3.05,-.38,2644010,.82),ne(.78,.16,4.1,.18,4489274,.78),ne(.68,-.52,3.75,.55,3501616,.72),ne(.6,.55,3.85,-.5,4027702,.7)),v},fir:()=>{const v=de(.21,2.1,0,4206623);return v.push(ne(.88,0,2.35,0,2377515,.72),ne(.74,.06,3.15,.05,2840371,.78),ne(.6,-.04,3.95,-.03,3369788,.82),ne(.44,.03,4.7,0,3897924,.9),ne(.27,0,5.4,0,4423498,1.05)),v},birch:()=>{const v=de(.14,3.1,-.04,14077883);return v.push(ne(.72,.18,3.55,0,7313978,.8),ne(.58,-.44,3.05,.2,6588730,.78),ne(.52,.5,2.95,-.18,8036418,.78),ne(.42,.06,4.15,.1,8562762,.86),ne(.3,-.2,4.6,-.3,9220434,.9)),v},dead:()=>{const v=de(.19,2.8,.04,7035462);return v.push(ce(1.6,.1,.4,.82,2,7035462),ce(1.3,.09,2.5,-1,2.4,7035462),ce(.95,.07,4.2,.55,2.9,7035462),ce(.7,.06,5.4,-.75,3.2,7035462)),v},bush:()=>[ne(.62,0,.42,0,4880952,.8),ne(.48,.48,.33,.2,4156978,.78),ne(.44,-.44,.3,-.2,5670207,.78),ne(.34,.1,.66,.3,6130756,.8)]},Ze=new De({vertexColors:!0,roughness:.95,flatShading:!0}),ie={},J={},ue={};for(const v in We)ie[v]=Ci(We[v]().map(N=>N.index?N.toNonIndexed():N),!1),J[v]=[],ue[v]=[];const le=29*Nt,Me=zt+3,Se=v=>1+.2*Math.sin(v*3+1.1)+.13*Math.sin(v*7+2.3)+.07*Math.sin(v*11+.4),Ee=(v,N)=>{const F=Math.atan2(N/Me,v/le);return Math.hypot(v/le,N/Me)/Se(F)},Ne=(v,N)=>{for(const F of Ln)if(Math.abs(v-F)<5)return!1;for(const[F,k]of va)if(Math.hypot(v-F,N-k)<6.2)return!1;return!dn(v,N)},ee=.58,I=Ci([...de(.17,1.7,.03,3812382),ne(.85,0,2.2,0,2771496,.9)],!1);ie.far=I,J.far=[],ue.far=[];const oe=(v,N,F,k,O,Q=0)=>{const Z=q(),se=O||(Z<.32?"oak":Z<.6?"fir":Z<.74?"birch":Z<.82?"dead":"bush"),me=O==="far",$=Math.pow(q(),2.4),K=F*ee*(.55+$*1.5+q()*.3),Ae=new je().setFromEuler(new at((q()-.5)*.08,q()*6.283,(q()-.5)*.08)),ve=new Ce().compose(new R(v,Q,N),Ae,new R(K*(.88+q()*.24),K*(.82+q()*.5),K*(.88+q()*.24)));if((k?ue:J)[se].push(ve),!me&&se!=="bush"&&q()<.5){const _e=q()*6.283,He=K*(.5+q()*1.1);oe(v+Math.cos(_e)*He,N+Math.sin(_e)*He,F*.42,k,"bush",Q)}},fe=(v,N,F,k=!1)=>{const O=new Be;for(const Q in ie){const Z=N[Q];if(!Z.length)continue;const se=new Ti(ie[Q],Ze,Z.length);Z.forEach((me,$)=>{se.setMatrixAt($,me);const K=.86+q()*.28;se.setColorAt($,O.setRGB(K,K*(.98+q()*.06),K*.96))}),se.instanceMatrix.needsUpdate=!0,se.instanceColor&&(se.instanceColor.needsUpdate=!0),se.castShadow=F,se.receiveShadow=!0,i.add(se),se.userData.full=se.count,se.userData.trees=!0,se.userData.far=k,eo.push(se)}},ae=J,pe=ue,Pe=kh.map(([v,N,F])=>[v,N,F]);for(let v=0;v<8;v++)for(let N=0;N<40;N++){const F=be(-25*Nt,25*Nt),k=be(-zt*.78,zt*.78);if(!(!Ne(F,k)||Math.abs(F)<9)){Pe.push([F,k,be(2.8,4.6)]);break}}for(const[v,N,F]of Pe){const k=14+Math.floor(Ye()*8);for(let O=0;O<k;O++){const Q=Ye()*6.283,Z=Math.sqrt(Ye())*F,se=v+Math.cos(Q)*Z,me=N+Math.sin(Q)*Z;Ne(se,me)&&oe(se,me,be(.85,1.5))}for(let O=0;O<7;O++){const Q=Ye()*6.283,Z=F+be(1.2,7.5),se=v+Math.cos(Q)*Z,me=N+Math.sin(Q)*Z;Ne(se,me)&&oe(se,me,be(.55,.95))}for(let O=0;O<4;O++){const Q=Ye()*6.283,Z=Math.sqrt(Ye())*F;Ma.push([Ye()<.5?"shrub_01":"fern_02",v+Math.cos(Q)*Z,N+Math.sin(Q)*Z,be(1.1,1.8),Ye()*6.283,!1])}Ma.push(["dead_tree_trunk_02",v+be(-1,1),N+be(-1,1),be(.8,1.1),Ye()*6.283,!0])}for(let v=-30;v<=30;v+=1.7)if(!Ln.some(N=>Math.abs(v-N)<6.5))for(const N of[-1,1]){if(Ye()<.18)continue;const F=Mn(v)+N*(In+be(2,6));Ne(v,F)&&oe(v+be(-.9,.9),F,be(.7,1.3))}const ye=26.5*Nt,L=zt;for(let v=0;v<150;v++){const N=v/150*Math.PI*2+be(-.02,.02),F=Math.sin(N)>.25,k=F?be(6,12):be(3,9),O=Math.cos(N)*(ye+k),Q=Math.sin(N)*(L+k);oe(O,Q,F?be(.9,1.4):be(1.1,1.9),!0),Ye()<.65&&oe(O+be(-4,4),Q+be(-4,4),be(.7,1.4),!0),Ye()<.35&&oe(O+be(-5,5),Q+be(-5,5),be(.6,1.2),!0);for(let Z=0;Z<4;Z++){if(Ye()<.45)continue;const se=be(1,15),me=Math.cos(N)*(ye+k-se),$=Math.sin(N)*(L+k-se);Math.abs(me)>ye-1&&Math.abs($)>L-1||Ne(me,$)&&(Math.abs(me)<ye*.92&&Math.abs($)<L*.92||oe(me+be(-2,2),$+be(-2,2),be(.6,1.2)))}Ye()<.12&&Ma.push(["boulder_01",O+be(-4,4),Q+be(-4,4),be(.9,1.6),Ye()*6.283,!1])}for(let v=0;v<2e3;v++){const N=Ye()*6.283,F=1+Math.pow(Ye(),.72)*2.4,k=Math.cos(N)*le*F,O=Math.sin(N)*Me*F;if(Math.abs(k)>180||Math.abs(O)>180)continue;const Q=Ee(k,O);Q<1||Ye()>Math.max(.04,1.12-Q*.55)||oe(k,O,be(.75,1.6)*(1-Math.min(.45,(Q-1)*.22)),!0,"far")}for(let v=0;v<120;v++){const N=Ye()*6.283,F=.82+Ye()*.22,k=Math.cos(N)*le*F*Se(N),O=Math.sin(N)*Me*F*Se(N);Ne(k,O)&&oe(k,O,be(.7,1.3),Ee(k,O)>1)}return fe(null,ae,!0),fe(null,pe,!1,!0),{ground:c,count:fp.length}}async function jM(i){const e=new ep,t={};await Promise.all(fp.map(async g=>{try{t[g]=await e.loadAsync(Pi(`models/${g}_1k.gltf`))}catch(x){console.warn("env model failed",g,x)}}));let n=0,s=0;for(const g of Object.keys(t))t[g].scene.traverse(x=>{!x.isMesh||!Of[g]||g==="pine_sapling_small"||(n+=(x.geometry.index?x.geometry.index.count:x.geometry.attributes.position.count)/3,x.geometry=XM(x.geometry,Of[g]),s+=x.geometry.index.count/3)});window.__envTris=[n,s];const r={boulder_01:3,rock_moss_set_01:2.4,dead_tree_trunk_02:5,shrub_01:1.5,fern_02:1.1,wooden_barrels_01:1.7,modular_fort_01:4.2},o={},a=g=>{const x=t[g];if(!x)return 1;if(!o[g]){const p=new xn().setFromObject(x.scene),m=new R;p.getSize(m),o[g]=Math.max(m.x,m.y,m.z)||1}return(r[g]||2)/o[g]},c=new Map,l=new Map,h=(g,x,p,m,S,y)=>{const w=t[g];if(!w)return;const C=a(g)*m,A=new Ce().compose(new R(x,0,p),new je().setFromAxisAngle(new R(0,1,0),S),new R(C,C,C));w.scene.updateMatrixWorld(!0),w.scene.traverse(E=>{if(!E.isMesh)return;const b=E.geometry.clone();for(const _ of Object.keys(b.attributes))["position","normal","uv"].includes(_)||b.deleteAttribute(_);b.attributes.uv||b.setAttribute("uv",new st(new Float32Array(b.attributes.position.count*2),2)),b.attributes.normal||b.computeVertexNormals(),b.applyMatrix4(new Ce().multiplyMatrices(A,E.matrixWorld));const P=b.index?b.toNonIndexed():b;c.has(E.material)||c.set(E.material,[]),c.get(E.material).push(P),y&&l.set(E.material,!0)})},u=()=>{for(const[g,x]of c){const p=Ci(x,!1);if(!p)continue;const m=new re(p,g);m.castShadow=!!l.get(g),m.receiveShadow=!0,i.add(m),m.userData.tri=(p.index?p.index.count:p.attributes.position.count)/3,ya.push(m)}ya.sort((g,x)=>x.userData.tri-g.userData.tri),window.__bakedMeshes=c.size},f=(g,x,p,m,S)=>{let y=0,w=0;for(;y<x&&w++<x*40;){const C=be(-30,30),A=be(-(zt-7),zt-7);WM(C,A)&&(h(g,C,A,be(p,m),Ye()*Math.PI*2,S),y++)}};f("boulder_01",16,.7,1.7,!0),f("rock_moss_set_01",12,.8,1.6,!0),f("dead_tree_trunk_02",8,.8,1.4,!0),f("shrub_01",18,.8,1.4,!1),f("fern_02",20,.8,1.5,!1),f("wooden_barrels_01",6,.9,1.2,!0),f("modular_fort_01",6,.9,1.3,!0);const d=[[14,-7,4.2],[-5,10.5,3.4],[5,-10.5,3.4],[-14,11,3],[14,-11,3]];for(const[g,x,p]of d)for(let m=0;m<9;m++){const S=Ye()*Math.PI*2,y=Math.sqrt(Ye())*p*.92;h(Ye()<.55?"shrub_01":"fern_02",g+Math.cos(S)*y,x+Math.sin(S)*y,be(1.05,1.9),Ye()*6.283,!1)}for(const g of Ma)h(g[0],g[1],g[2],g[3],g[4],g[5]);return u(),ya.length}const rn=128,Ei=8,kr=Ei*Ei;function ra(i,e,t){let n=(i%t+t)%t*374761393+(e%t+t)%t*668265263;return n=(n^n>>13)*1274126177,((n^n>>16)>>>0)/4294967295}function YM(i,e,t){const n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=ra(n,s,t),h=ra(n+1,s,t),u=ra(n,s+1,t),f=ra(n+1,s+1,t);return(l+(h-l)*a)*(1-c)+(u+(f-u)*a)*c}function KM(){const i=performance.now(),e=rn*rn,t=new Float32Array(kr*e),n=[{f:3,ax:.62,ay:.28,amp:.5,rot:0},{f:6,ax:-.41,ay:.55,amp:.27,rot:.1},{f:12,ax:.22,ay:-.66,amp:.15,rot:-.14},{f:24,ax:-.34,ay:-.19,amp:.08,rot:.22}];for(let u=0;u<kr;u++){const f=u/kr,d=u*e;for(let g=0;g<rn;g++){const x=g/rn-.5;for(let p=0;p<rn;p++){const m=p/rn-.5;let S=0;for(let y=0;y<4;y++){const w=n[y],C=w.rot*f*Math.PI*2,A=Math.cos(C),E=Math.sin(C),b=m*A-x*E+.5,P=m*E+x*A+.5;S+=w.amp*YM((b+w.ax*f)*w.f,(P+w.ay*f)*w.f,w.f)}t[d+g*rn+p]=S}}}let s=1/0,r=-1/0;for(let u=0;u<t.length;u++){const f=t[u];f<s&&(s=f),f>r&&(r=f)}const o=1/Math.max(1e-4,r-s),a=document.createElement("canvas");a.width=a.height=rn*Ei;const c=a.getContext("2d"),l=c.createImageData(rn*Ei,rn*Ei),h=l.data;for(let u=0;u<kr;u++){const f=u%Ei*rn,d=(u/Ei|0)*rn;for(let g=0;g<rn;g++)for(let x=0;x<rn;x++){const p=(t[u*e+g*rn+x]-s)*o,m=Math.max(0,Math.min(255,Math.pow(p,1.05)*255)),S=((d+g)*rn*Ei+f+x)*4;h[S]=m,h[S+1]=m,h[S+2]=m,h[S+3]=255}}return c.putImageData(l,0,0),{canvas:a,grid:Ei,frames:kr,ms:performance.now()-i}}const ZM=new URLSearchParams(location.search).get("spacing")||(innerWidth/innerHeight<.9?3.4:1.34),Hr=+ZM/2.1,Vr=+(new URLSearchParams(location.search).get("xk")||(innerWidth/innerHeight<.9?.76:1)),JM=[[14*Vr,-7*Hr,4.2],[-5*Vr,10.5*Hr,3.4],[5*Vr,-10.5*Hr,3.4],[-14*Vr,11*Hr,3],[14*Vr,-11*Hr,3]];function $M(i,e,t){const r=new Uint8Array(7296).fill(255),o=new Th(r,96,76,Ha);o.minFilter=o.magFilter=cn,o.wrapS=o.wrapT=Xn,o.needsUpdate=!0;const a=(()=>{const J=new Tr().load("./tex/smoke_atlas.png");return J.minFilter=ni,J.magFilter=cn,J.wrapS=J.wrapT=Xn,J.anisotropy=4,J})(),c=120,l=new gn(1,1),h=new Float32Array(c*4),u=new Float32Array(c),f=new Float32Array(c);l.setAttribute("aSeed",new Ai(h,4)),l.setAttribute("aTile",new Ai(u,1)),l.setAttribute("aAlpha",new Ai(f,1));const d=new $n({uniforms:{tAtlas:{value:a},uTime:{value:0}},transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
      attribute vec4 aSeed; attribute float aTile; attribute float aAlpha;
      uniform float uTime;
      varying vec2 vUv; varying float vTile; varying float vAlpha; varying float vFade;
      varying vec4 vSeed; varying float vQuadY;
      void main(){
        vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        float sc = length(instanceMatrix[0].xyz);
        float T = uTime; float ph = aSeed.w * 6.2831;
        // drift, re-tuned in batch 1 to move like ground fog instead of sliding scenery:
        // under the per-puff travel there is now a very slow bank-wide swell (75 s in x,
        // 90 s in z) driven by WORLD position, not by the per-instance seed, so the whole
        // bank leans, settles and breathes as one body of air. the medium churn terms
        // (88 s and 118 s) are cut ~30% (0.85 -> 0.60, 0.75 -> 0.53), and so are the
        // swell/thin cycles below (grow 0.22 -> 0.15, fade 0.38 -> 0.27): what is left
        // is the slow travel (300 s and 385 s) plus the swell — fog, not a conveyor.
        float swell = sin(T * 0.0838 + ip.x * 0.045 + ip.z * 0.028);
        float swellZ = cos(T * 0.0698 + ip.z * 0.038 - ip.x * 0.021);
        vec3 drift;
        drift.x = sin(T * 0.0209 + aSeed.x * 6.2831) * 3.6 + sin(T * 0.0713 + aSeed.y * 6.2831) * 0.60 + swell * 1.3;
        drift.z = cos(T * 0.0163 + aSeed.y * 6.2831) * 2.8 + sin(T * 0.0531 + aSeed.z * 6.2831) * 0.53 + swellZ * 1.0;
        drift.y = sin(T * 0.0117 + aSeed.z * 6.2831) * 0.8 + swell * 0.25;
        // each billow still swells and thins on its own cycle (34 s and 47 s), gentler
        // than before, and the bank-wide swell breathes through size and density too
        float grow = 1.0 + 0.15 * sin(T * 0.1849 + ph) + 0.10 * sin(T * 0.0713 + ph * 1.7) + 0.07 * swell;
        float fade = 0.68 + 0.27 * sin(T * 0.1337 + ph * 0.63 + 1.1) + 0.05 * swell;
        vec4 mv = modelViewMatrix * vec4(ip + drift, 1.0);
        mv.xy += position.xy * sc * grow;
        // four rotations and a mirror per instance, so nine puff tiles read as seventy two
        // shapes instead of nine repeats when the camera is pulled in close
        vec2 tuv = uv - 0.5;
        float rot = floor(aSeed.x * 4.0);
        if (rot > 2.5) tuv = vec2(-tuv.y, tuv.x);
        else if (rot > 1.5) tuv = -tuv;
        else if (rot > 0.5) tuv = vec2(tuv.y, -tuv.x);
        if (aSeed.z > 0.5) tuv.x = -tuv.x;
        // realism pass (field team): a very slow per-puff roll — direction and rate from
        // the seed, a full turn takes minutes — so no billboard sits frozen in its
        // stamped pose. the 0.86 shrink keeps the rotated corners inside the atlas
        // tile, where alpha is already near zero, so a neighbour tile never bleeds in.
        float ra = T * (aSeed.y - 0.5) * 0.10;
        float ca = cos(ra), sa = sin(ra);
        tuv = mat2(ca, -sa, sa, ca) * tuv * 0.86;
        vUv = tuv + 0.5; vTile = aTile; vAlpha = aAlpha; vFade = fade;
        vSeed = aSeed; vQuadY = position.y + 0.5;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D tAtlas;
      uniform float uTime;
      varying vec2 vUv; varying float vTile; varying float vAlpha; varying float vFade;
      varying vec4 vSeed; varying float vQuadY;
      // cheap hash value noise for edge erosion: two octaves, no texture fetch, and the
      // domain is the puff's own 0..1 quad, so the ALU cost is bounded by the smoke
      // pixels already being blended — it adds no pass, no texture and no draw call
      float shash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float snoise(vec2 p){
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = shash(i); float b = shash(i + vec2(1.0, 0.0));
        float c = shash(i + vec2(0.0, 1.0)); float d = shash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      void main(){
        vec2 cell = vec2(mod(vTile, 3.0), floor(vTile / 3.0));
        float d = texture2D(tAtlas, (cell + vUv) / 3.0).r;
        // erosion: slowly drifting noise eats the silhouette, hardest where the atlas
        // density is already low, so the rim dissolves into irregular wisps instead of
        // ending on the stamped circular edge of the tile — the biggest single reason
        // the bank read as cartoon solids. the dense core is barely touched.
        vec2 np = vUv * 5.0 + vSeed.xy * 41.0;
        float n = snoise(np + vec2(uTime * 0.013, -uTime * 0.009)) * 0.65
                + snoise(np * 2.3 - vec2(uTime * 0.021, uTime * 0.006) + vSeed.z * 17.0) * 0.35;
        float er = clamp(d - (1.0 - n) * 0.46 * (1.0 - d * 0.85), 0.0, 1.0);
        float a = pow(er, 0.9) * vAlpha * vFade * 1.12;
        if (a < 0.01) discard;
        // real war smoke colour: a dust grey-brown body, cool and dark at the shadowed
        // base, warm where the sun catches the top of the billow; each puff is tinted
        // slightly differently from its own seed so the bank is not one flat colour
        float top = clamp(vQuadY, 0.0, 1.0);
        float light = smoothstep(0.12, 0.88, d) * 0.52 + top * 0.48;
        vec3 shade = vec3(0.225, 0.205, 0.185);
        vec3 mid   = vec3(0.455, 0.425, 0.385);
        vec3 lit   = vec3(0.845, 0.790, 0.700);
        vec3 col = mix(shade, mid, smoothstep(0.05, 0.55, d));
        col = mix(col, lit, clamp(light - 0.18, 0.0, 1.0));
        col *= mix(vec3(0.96, 0.97, 1.02), vec3(1.05, 1.01, 0.93), vSeed.z);
        col *= 0.92 + 0.16 * vSeed.w;
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.96));
      }`}),g=[];{const J=new Ce,ue=new R,le=new R,Me=new je;for(let Se=0;Se<c;Se++){const Ee=Math.random(),Ne=(Math.random()-.5)*66,ee=Se%2,I=ee?24+6*Math.sin(Ne*.28+1.3)+3.2*Math.sin(Ne*.62-.7)+1.6*Math.sin(Ne*1.35):22.5+5.2*Math.sin(Ne*.31-2.4)+3.6*Math.sin(Ne*.55+1.9)+1.4*Math.sin(Ne*1.21+.5),oe=ee?-(I-Math.pow(Ee,.5)*54):I-Math.pow(Ee,.5)*54,fe=.8+Math.random()*5.5,ae=(6+Math.random()*8.5+Math.max(0,-oe)*.14)*1.35;J.compose(ue.set(Ne,fe,oe),Me,le.set(ae,ae,ae));const pe=.5+.5*Math.sin(Ne*.19+(ee?2.1:.4))*Math.sin(oe*.115-(ee?.9:2.6)),Pe=1-.38*Math.min(1,fe/6);g.push({x:Ne,z:oe,y:fe,side:ee,base:(.52+Math.random()*.36)*1.12*(.5+.85*pe)*Pe,m:J.clone()}),h[Se*4]=Math.random(),h[Se*4+1]=Math.random(),h[Se*4+2]=Math.random(),u[Se]=Math.floor(Math.random()*9)}}const x=new Ti(l,d,c);for(let J=0;J<c;J++)x.setMatrixAt(J,g[J].m);x.instanceMatrix.needsUpdate=!0,x.frustumCulled=!1,x.renderOrder=4,i.add(x);const p=14,m=3,S=p*m,y=new gn(1,1),w=new Float32Array(S*4),C=new Float32Array(S),A=new Float32Array(S);y.setAttribute("aSeed",new Ai(w,4)),y.setAttribute("aTile",new Ai(C,1)),y.setAttribute("aAlpha",new Ai(A,1));const E=new Ti(y,d,S);E.frustumCulled=!1,E.renderOrder=4,i.add(E);const b=[];for(let J=0;J<S;J++){b.push({dx:(Math.random()-.5)*9.5,dz:1.4+Math.random()*7,y:.5+Math.pow(Math.random(),.9)*6.1,sc:(4+Math.random()*4.4)*1.3,base:.78+Math.random()*.22});for(let ue=0;ue<4;ue++)w[J*4+ue]=Math.random();C[J]=Math.floor(Math.random()*9)}y.attributes.aTile.needsUpdate=!0,y.attributes.aSeed.needsUpdate=!0;const P=e*2.4,_=t*2.4,M=e*26,D=t*14,U=(()=>{const J=KM(),ue=new Xl(J.canvas);return ue.minFilter=ue.magFilter=cn,ue.generateMipmaps=!1,ue.wrapS=ue.wrapT=Xn,ue.needsUpdate=!0,console.log("smoke atlas",J.grid+"x"+J.grid,J.ms.toFixed(0)+"ms"),window.__atlas=J.canvas,ue})(),V=[{y:1,w:.42},{y:3,w:.32},{y:5.6,w:.22}],W=[],B=new Jt;V.forEach((J,ue)=>{const le=new $n({uniforms:{tVeil:{value:o},uTime:{value:0},uLayer:{value:ue},uMaskScale:{value:new ge(M/P,D/_)},tAtlas:{value:U}},transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`varying vec2 vUv; varying vec3 vW;
        void main(){ vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform sampler2D tVeil; uniform sampler2D tAtlas; uniform float uTime; uniform vec2 uMaskScale; uniform float uLayer;
        varying vec2 vUv; varying vec3 vW;
        vec2 frameCell(float f){ return vec2(mod(f, 8.0), floor(f / 8.0)); }
        float smp(vec2 uv, vec2 cell){ return texture2D(tAtlas, (cell + uv * 0.9922 + 0.0039) / 8.0).r; }
        void main(){
          // the mask covers a fixed rect around the arena; outside it the texture clamps to solid
          vec2 muv = (vUv - 0.5) * uMaskScale + 0.5;
          float mask = texture2D(tVeil, muv).r;
          // the atlas used to step ten frames a second through a 6.4 s loop, which is the short
          // looping video he was seeing. it now runs 64 frames over 96 s and blends between
          // neighbouring frames, so no step is ever visible.
          float fr = uTime * 0.6667;
          float f0 = mod(floor(fr), 64.0), ff = fract(fr);
          vec2 c0 = frameCell(f0), c1 = frameCell(mod(f0 + 1.0, 64.0));
          vec2 P = vW.xz;
          float lay = uLayer;
          // three time scales: a slow bank-wide roll (84 s), a medium churn (23 s), fine grain (7 s)
          float macro = sin(uTime * 0.0748 + P.y * 0.021 + lay);
          float meso  = sin(uTime * 0.2732 + P.x * 0.024 - lay);
          float micro = sin(uTime * 0.8976 + P.y * 0.11 + P.x * 0.07);
          vec2 warp = vec2(macro, cos(uTime * 0.0628 + P.x * 0.024 - lay)) * (0.20 + lay * 0.07);
          warp += vec2(meso, micro) * 0.055;
          vec2 tA = fract(P * (0.036 + lay * 0.012) + warp + vec2(uTime * 0.0060, -uTime * 0.0042));
          mat2 R = mat2(0.87, 0.50, -0.50, 0.87);
          vec2 tB = fract(R * P * (0.0115 + lay * 0.0042) + warp * 0.5 + vec2(-uTime * 0.0022, uTime * 0.0016));
          float sA = mix(smp(tA, c0), smp(tA, c1), ff);
          float sB = mix(smp(tB, c0), smp(tB, c1), ff);
          float churn = sA * 0.58 + sB * 0.42;
          // cluster the bank into lobes with gaps, so it reads as billows rather than a wash
          float cluster = smoothstep(0.22, 0.72, sB * 0.75 + sA * 0.25);
          // atmosphere, not a cover: a bank lying over the enemy half, thinning toward the middle,
          // with the arena still readable through it. vision and reveals thin it locally.
          float far = smoothstep(23.0, -38.0, vW.z);
          float bank = mix(0.16, 1.45, far);
          // ragged leading edge so the near boundary never reads as a line or an arc
          float lead = smoothstep(3.0, -13.0, vW.z) * (1.0 - smoothstep(-15.0, -32.0, vW.z));
          bank *= mix(1.0, 0.12 + 1.45 * sA, lead * 0.9);
          // a slow breath across the whole bank (120 s) so even a still frame keeps moving
          bank *= 0.94 + 0.06 * sin(uTime * 0.0524 + vW.z * 0.03);
          float clear = mix(0.30, 1.0, mask);
          float w = mix(0.62, 0.34, lay / 2.0);
          bank *= 0.30 + 1.00 * cluster;
          float a = bank * clear * w * (0.35 + 1.05 * pow(churn, 1.3));
          // sunlit smoke, not soot: cool grey in shade, warm near-white where it catches the key light
          vec3 shadeC = vec3(0.520, 0.550, 0.590);
          vec3 litC   = vec3(0.960, 0.935, 0.885);
          vec3 col = mix(shadeC, litC, smoothstep(0.36, 0.66, churn));
          col = mix(col, litC, 0.28 * lay);
          gl_FragColor = vec4(col, clamp(a, 0.0, 0.80));
        }`});le.uniforms.uLayer.value=ue,le.userData.w=J.w,W.push(le);const Me=new re(new gn(M,D),le);Me.rotation.x=-Math.PI/2,Me.position.y=J.y,Me.renderOrder=2+ue,B.add(Me)}),i.add(B);const q=B,X=P,ne=_;let de=-1,ce=100,We=1,Ze=24;function ie(J){const ue=r,le=We>=1?1:2;for(let Me=0;Me<76;Me+=le){const Se=(.5-Me/75)*ne;for(let Ee=0;Ee<96;Ee+=le){const Ne=(Ee/95-.5)*X;let ee=0;for(let oe=0;oe<J.length;oe++){const fe=J[oe],ae=Ne-fe.x,pe=Se-fe.z,Pe=fe.r,ye=ae*ae+pe*pe;if(ye<Pe*Pe){const L=1-Math.sqrt(ye)/Pe;L>ee&&(ee=L)}}const I=Math.max(0,Math.min(255,(1-ee)*255))|0;for(let oe=0;oe<le;oe++)for(let fe=0;fe<le;fe++){const ae=Me+oe,pe=Ee+fe;ae<76&&pe<96&&(ue[ae*96+pe]=I)}}}o.needsUpdate=!0}return{plane:q,tex:o,smokeMat:W[0],smokeMats:W,setDetail(J){We=J>=1?1:.5,ce=We>=1?100:240;const ue=Math.max(.45,Math.min(1,J));x.count=Math.max(1,Math.round(c*ue)),E.count=Math.max(1,Math.round(S*ue));for(let le=0;le<B.children.length;le++)B.children[le].visible=!0},layers(){return{puffs:x.count,plumes:E.count,sheets:B.children.length}},densityAt(J,ue,le){const Me=Math.max(0,Math.min(1,(23-ue)/50));let Se=0;if(le)for(let Ee=0;Ee<le.length;Ee++){const Ne=le[Ee],ee=J-Ne.x,I=ue-Ne.z,oe=Ne.r,fe=ee*ee+I*I;if(fe<oe*oe){const ae=1-Math.sqrt(fe)/oe;ae>Se&&(Se=ae)}}return Math.max(0,Math.min(1,(.15+.85*Me)*(1-Se*.9)))},setFront(J){Ze=Math.max(14,Math.min(32,J))},setPlumes(J){const ue=new Ce,le=new R,Me=new R,Se=new je;for(let Ee=0;Ee<S;Ee++){const Ne=Math.floor(Ee/p),ee=J[Ne],I=b[Ee];if(!ee){ue.makeScale(1e-4,1e-4,1e-4),E.setMatrixAt(Ee,ue),A[Ee]=0;continue}ue.compose(le.set(ee.x+I.dx,I.y,ee.z+I.dz),Se,Me.set(I.sc,I.sc,I.sc)),E.setMatrixAt(Ee,ue),A[Ee]=I.base*(1-.66*Math.min(1,I.y/6.6))*(ee.k===void 0?1:ee.k)}E.instanceMatrix.needsUpdate=!0,y.attributes.aAlpha.needsUpdate=!0},update(J){const ue=performance.now();if(ue-de>=ce){de=ue,ie(J);for(let Me=0;Me<g.length;Me++){const Se=g[Me];let Ee=0;for(let I=0;I<J.length;I++){const oe=J[I],fe=Se.x-oe.x,ae=Se.z-oe.z,pe=oe.r*.95,Pe=fe*fe+ae*ae;if(Pe<pe*pe){const ye=1-Math.sqrt(Pe)/pe;ye>Ee&&(Ee=ye)}}const Ne=Se.side?-Se.z:Se.z,ee=Math.max(0,Math.min(1,(Ze-Ne)/10));f[Me]=Se.base*(1-.75*Ee)*(.25+.75*ee)}l.attributes.aAlpha.needsUpdate=!0}const le=ue/1e3;for(const Me of W)Me.uniforms.uTime.value=le;d.uniforms.uTime.value=le}}}const Bf={linear:i=>i,out:i=>1-Math.pow(1-i,3),in:i=>i*i*i,snap:i=>1-Math.pow(1-i,5),soft:i=>i*i*(3-2*i)};function Gr(i,e){if(!i||!i.length)return 0;if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){const[n,s]=i[t-1],[r,o,a]=i[t],c=r>n?(e-n)/(r-n):1;return s+(o-s)*(Bf[a]||Bf.linear)(c)}return i[i.length-1][1]}const Kc={_base:1.5,goblins:2.3,bomber:2.1},QM=1.033;function eS(i,e){const t=Kc[i]!==void 0?Kc[i]:Kc._base,n=e.speed/(t*(e.scale||1));return Math.max(.3,Math.min(2.6,n))}const zf={_base:{bob:.015,lean:.06},giant:{bob:.032,lean:.035},bulwark:{bob:.01,lean:.03},goblins:{bob:.022,lean:.1},bomber:{bob:.02,lean:.12},shadow:{bob:.004,lean:.02},thunderbird:{bob:0,lean:0},lancer:{bob:.016,lean:.08},reaper:{bob:.014,lean:.09},archers:{bob:.01,lean:.05},wizard:{bob:.008,lean:.03},frost:{bob:.006,lean:.02},mender:{bob:.012,lean:.04}},tS=i=>zf[i]||zf._base,Zc={spine:{y:[[0,0],[.35,-16,"out"],[.5,20,"snap"],[1,0,"soft"]],x:[[0,0],[.35,4],[.5,9,"snap"],[1,0,"soft"]]},armR:{z:[[0,0],[.35,-78,"out"],[.5,14,"snap"],[1,0,"soft"]],x:[[0,0],[.35,-18,"out"],[.5,30,"snap"],[1,0,"soft"]]},foreR:{x:[[0,0],[.35,-12],[.5,-34,"snap"],[1,0,"soft"]]},armL:{z:[[0,0],[.35,22,"out"],[.5,-14,"snap"],[1,0,"soft"]]},head:{y:[[0,0],[.5,10],[1,0,"soft"]]}},kf={spine:{y:[[0,0],[.3,8,"out"],[.5,-6,"snap"],[1,0,"soft"]],x:[[0,0],[.3,4],[.5,10,"snap"],[1,0,"soft"]]},armR:{x:[[0,0],[.3,24,"out"],[.5,-88,"snap"],[1,0,"soft"]],z:[[0,0],[.3,-8],[.5,-2],[1,0,"soft"]]},foreR:{x:[[0,0],[.3,18,"out"],[.5,-4,"snap"],[1,0,"soft"]]},armL:{x:[[0,0],[.3,-14,"out"],[.5,16,"snap"],[1,0,"soft"]]},head:{x:[[0,0],[.5,5],[1,0,"soft"]]}},nS={spine:{y:[[0,0],[.4,20,"out"],[.55,-6,"snap"],[1,0,"soft"]],x:[[0,0],[.4,4],[1,0,"soft"]]},armL:{x:[[0,0],[.3,-80,"out"],[.55,-84],[1,0,"soft"]]},armR:{x:[[0,0],[.4,-30,"out"],[.55,10,"snap"],[1,0,"soft"]],z:[[0,0],[.4,55,"out"],[.55,0,"snap"],[1,0,"soft"]]},foreR:{x:[[0,0],[.4,-34,"out"],[.55,-6],[1,0,"soft"]]},head:{y:[[0,0],[.4,12],[1,0,"soft"]]}},Hf={spine:{x:[[0,0],[.4,-8,"out"],[.55,10,"snap"],[1,0,"soft"]]},armR:{x:[[0,0],[.4,-120,"out"],[.55,-40,"snap"],[1,0,"soft"]]},foreR:{x:[[0,0],[.4,-24,"out"],[.55,-8],[1,0,"soft"]]},armL:{x:[[0,0],[.4,-40,"out"],[.55,-14,"snap"],[1,0,"soft"]],z:[[0,0],[.4,20],[1,0,"soft"]]},head:{x:[[0,0],[.4,-6],[.55,4],[1,0,"soft"]]}},iS={knight_slash:{id:"knight_slash",family:"melee_heavy",role:"basic",windup:.28,strikeAt:.34,recover:.42,hitStop:.045,fxSlot:"slash_arc",bones:Zc},knight_pierce:{id:"knight_pierce",family:"melee_heavy",role:"signature",windup:.3,strikeAt:.38,recover:.5,hitStop:.06,fxSlot:"pierce_line",bones:{spine:{y:[[0,0],[.35,10,"out"],[.5,-8,"snap"],[1,0,"soft"]],x:[[0,0],[.35,6,"out"],[.5,12,"snap"],[1,0,"soft"]]},armR:{x:[[0,0],[.35,28,"out"],[.5,-96,"snap"],[1,0,"soft"]],z:[[0,0],[.35,-10],[.5,-4],[1,0,"soft"]]},foreR:{x:[[0,0],[.35,22,"out"],[.5,-6,"snap"],[1,0,"soft"]]},armL:{x:[[0,0],[.35,-20,"out"],[.5,24,"snap"],[1,0,"soft"]]},head:{x:[[0,0],[.5,6],[1,0,"soft"]]}},rootDash:[[0,0],[.38,0,"out"],[.55,.35,"snap"],[.8,.35],[1,.3,"soft"]]},bulwark_bash:{id:"bulwark_bash",family:"melee_heavy",role:"basic",windup:.4,strikeAt:.48,recover:.55,hitStop:.07,fxSlot:"shield_bash",bones:{spine:{x:[[0,0],[.4,-8,"out"],[.52,16,"snap"],[1,0,"soft"]],y:[[0,0],[.4,6],[.52,-5,"snap"],[1,0,"soft"]]},armL:{x:[[0,0],[.4,14,"out"],[.52,-52,"snap"],[1,0,"soft"]],z:[[0,0],[.52,8],[1,0,"soft"]]},armR:{x:[[0,0],[.4,16,"out"],[.52,-8],[1,0,"soft"]]},head:{x:[[0,0],[.52,8],[1,0,"soft"]]}},rootDash:[[0,0],[.42,0,"out"],[.56,.18,"snap"],[.8,.18],[1,.15,"soft"]]},bulwark_slash:{id:"bulwark_slash",family:"melee_heavy",role:"basic",windup:.38,strikeAt:.46,recover:.55,hitStop:.06,fxSlot:"slash_arc",bones:Zc},giant_slam:{id:"giant_slam",family:"melee_heavy",role:"basic",windup:.6,strikeAt:.72,recover:.63,hitStop:.09,fxSlot:"slam_ground",bones:{spine:{x:[[0,0],[.45,-15,"out"],[.58,27,"snap"],[1,0,"soft"]],y:[[0,0],[.45,-6],[.58,6,"snap"],[1,0,"soft"]]},armR:{x:[[0,0],[.45,-165,"out"],[.58,22,"snap"],[1,0,"soft"]],z:[[0,0],[.45,-14],[.58,4],[1,0,"soft"]]},foreR:{x:[[0,0],[.45,-20,"out"],[.58,-8],[1,0,"soft"]]},armL:{x:[[0,0],[.45,-38,"out"],[.58,10,"snap"],[1,0,"soft"]]},head:{x:[[0,0],[.45,-10],[.58,14,"snap"],[1,0,"soft"]]}}},giant_slash:{id:"giant_slash",family:"melee_heavy",role:"basic",windup:.5,strikeAt:.62,recover:.6,hitStop:.07,fxSlot:"slash_arc",bones:Zc},goblin_stab:{id:"goblin_stab",family:"melee_agile",role:"basic",windup:.12,strikeAt:.16,recover:.24,hitStop:.02,fxSlot:"stab_quick",jitter:.09,bones:kf},goblin_swarm:{id:"goblin_swarm",family:"melee_agile",role:"signature",windup:.14,strikeAt:.18,recover:.26,hitStop:.02,fxSlot:"stab_quick",jitter:.09,bones:{spine:{y:[[0,0],[.3,-8,"out"],[.5,8,"snap"],[1,0,"soft"]],x:[[0,0],[.3,4],[.5,11,"snap"],[1,0,"soft"]]},armR:{x:[[0,0],[.3,24,"out"],[.45,-88,"snap"],[.62,10],[1,0,"soft"]]},armL:{x:[[0,0],[.3,-10],[.45,18,"out"],[.62,-80,"snap"],[1,0,"soft"]]},foreR:{x:[[0,0],[.45,-4],[1,0,"soft"]]},foreL:{x:[[0,0],[.62,-4],[1,0,"soft"]]},head:{x:[[0,0],[.5,6],[1,0,"soft"]]}}},reaper_x:{id:"reaper_x",family:"melee_agile",role:"basic",windup:.2,strikeAt:.24,strikes:[.24,.36],dmgMuls:[.5,.5],recover:.34,hitStop:.03,fxSlot:"reaper_x",bones:{spine:{y:[[0,0],[.25,-22,"out"],[.36,16,"snap"],[.5,-14,"snap"],[1,0,"soft"]],x:[[0,0],[.36,8,"snap"],[.55,10,"snap"],[1,0,"soft"]]},armR:{z:[[0,0],[.25,-70,"out"],[.36,20,"snap"],[.44,-64,"snap"],[.55,16,"snap"],[1,0,"soft"]],x:[[0,0],[.25,-14],[.36,26,"snap"],[.44,-10],[.55,22,"snap"],[1,0,"soft"]]},foreR:{x:[[0,0],[.36,-30,"snap"],[.55,-24,"snap"],[1,0,"soft"]]},armL:{z:[[0,0],[.25,18],[.5,-12,"snap"],[1,0,"soft"]]},head:{y:[[0,0],[.36,8],[.55,-6],[1,0,"soft"]]}}},reaper_harvest:{id:"reaper_harvest",family:"melee_agile",role:"signature",windup:.32,strikeAt:.4,recover:.48,hitStop:.06,fxSlot:"harvest_spin",bones:{spine:{y:[[0,0],[.35,-40,"out"],[.5,170,"snap"],[.75,300,"snap"],[1,360,"soft"]],x:[[0,0],[.35,8],[.6,12],[1,0,"soft"]]},armR:{z:[[0,0],[.35,-95,"out"],[.75,-95],[1,0,"soft"]]},armL:{z:[[0,0],[.35,80,"out"],[.75,80],[1,0,"soft"]]},foreR:{x:[[0,0],[.35,-10],[1,0,"soft"]]}}},bomber_lob:{id:"bomber_lob",family:"melee_agile",role:"basic",windup:.18,strikeAt:.24,recover:.22,hitStop:0,fxSlot:"bomb_lob",bones:{spine:{x:[[0,0],[.35,-12,"out"],[.52,16,"snap"],[1,0,"soft"]]},armR:{x:[[0,0],[.35,-150,"out"],[.52,30,"snap"],[1,0,"soft"]],z:[[0,0],[.35,-10],[1,0,"soft"]]},foreR:{x:[[0,0],[.35,-30,"out"],[.52,-6],[1,0,"soft"]]},armL:{x:[[0,0],[.35,-140,"out"],[.52,26,"snap"],[1,0,"soft"]],z:[[0,0],[.35,12],[1,0,"soft"]]},foreL:{x:[[0,0],[.35,-28,"out"],[.52,-6],[1,0,"soft"]]},head:{x:[[0,0],[.35,-8],[.52,8,"snap"],[1,0,"soft"]]}},rootDash:[[0,0],[.4,0],[.55,.12,"snap"],[1,.08,"soft"]]},lancer_jab:{id:"lancer_jab",family:"melee_agile",role:"basic",windup:.2,strikeAt:.26,recover:.32,hitStop:.03,fxSlot:"spear_jab",bones:kf},lancer_lunge:{id:"lancer_lunge",family:"melee_agile",role:"signature",windup:.26,strikeAt:.34,recover:.4,hitStop:.04,fxSlot:"charge_line",bones:{spine:{y:[[0,0],[.35,8,"out"],[.5,-6,"snap"],[1,0,"soft"]],x:[[0,0],[.35,8,"out"],[.5,15,"snap"],[1,0,"soft"]]},armR:{x:[[0,0],[.35,26,"out"],[.5,-98,"snap"],[1,0,"soft"]],z:[[0,0],[.35,-20],[.5,-16],[1,0,"soft"]]},foreR:{x:[[0,0],[.35,20,"out"],[.5,-4,"snap"],[1,0,"soft"]]},armL:{x:[[0,0],[.35,-18,"out"],[.5,22,"snap"],[1,0,"soft"]]},head:{x:[[0,0],[.5,6],[1,0,"soft"]]}},rootDash:[[0,0],[.4,0,"out"],[.55,.5,"snap"],[.8,.5],[1,.44,"soft"]]},archer_shot:{id:"archer_shot",family:"ranged_bow",role:"basic",windup:.3,strikeAt:.34,recover:.26,hitStop:0,fxSlot:"arrow_release",jitter:.07,bones:nS},archer_volley:{id:"archer_volley",family:"ranged_bow",role:"signature",windup:.38,strikeAt:.46,recover:.34,hitStop:0,fxSlot:"arrow_volley",bones:{spine:{x:[[0,0],[.4,-12,"out"],[.55,6,"snap"],[1,0,"soft"]],y:[[0,0],[.4,14,"out"],[.55,-4,"snap"],[1,0,"soft"]]},armL:{x:[[0,0],[.35,-112,"out"],[.55,-104],[1,0,"soft"]]},armR:{x:[[0,0],[.4,-34,"out"],[.55,8,"snap"],[1,0,"soft"]],z:[[0,0],[.4,50,"out"],[.55,0,"snap"],[1,0,"soft"]]},head:{x:[[0,0],[.4,-14],[.55,2],[1,0,"soft"]]}}},shadow_shot:{id:"shadow_shot",family:"ranged_bow",role:"basic",windup:.1,strikeAt:.14,recover:1.1,hitStop:0,fxSlot:"shadow_shot",fade:!0,bones:{armR:{x:[[0,0],[.08,-12],[.14,-64,"snap"],[.3,-20],[1,0,"soft"]]},spine:{y:[[0,0],[.14,6,"snap"],[1,0,"soft"]]}}},shadow_ambush:{id:"shadow_ambush",family:"ranged_bow",role:"signature",windup:.08,strikeAt:.1,recover:1.1,hitStop:0,fxSlot:"shadow_ambush",fade:!0,bones:{armR:{x:[[0,0],[.06,-14],[.12,-78,"snap"],[.3,-22],[1,0,"soft"]]},spine:{y:[[0,0],[.12,8,"snap"],[1,0,"soft"]]}}},wizard_blast:{id:"wizard_blast",family:"caster",role:"basic",windup:.45,strikeAt:.52,recover:.48,hitStop:.04,fxSlot:"cast_blast",bones:Hf},wizard_meteor:{id:"wizard_meteor",family:"caster",role:"signature",windup:.52,strikeAt:.6,recover:.55,hitStop:.05,fxSlot:"cast_meteor",bones:{spine:{x:[[0,0],[.35,-12,"out"],[.58,12,"snap"],[1,0,"soft"]]},armR:{x:[[0,0],[.35,-150,"out"],[.48,-150],[.58,-46,"snap"],[1,0,"soft"]],z:[[0,0],[.35,-30],[.48,25,"snap"],[.58,0],[1,0,"soft"]]},foreR:{x:[[0,0],[.35,-26,"out"],[.58,-8],[1,0,"soft"]]},armL:{x:[[0,0],[.35,-60,"out"],[.58,-18,"snap"],[1,0,"soft"]]},head:{x:[[0,0],[.35,-10],[.58,6],[1,0,"soft"]]}}},frost_shard:{id:"frost_shard",family:"caster",role:"basic",windup:.28,strikeAt:.34,recover:.34,hitStop:.015,fxSlot:"cast_shard",bones:Hf},frost_nova:{id:"frost_nova",family:"caster",role:"signature",windup:.32,strikeAt:.4,recover:.42,hitStop:.02,fxSlot:"frost_nova",bones:{spine:{x:[[0,0],[.35,-6],[.52,20,"snap"],[1,0,"soft"]]},armR:{x:[[0,0],[.35,-100,"out"],[.52,55,"snap"],[1,0,"soft"]]},foreR:{x:[[0,0],[.35,-20,"out"],[.52,-4],[1,0,"soft"]]},armL:{x:[[0,0],[.35,-50,"out"],[.52,10,"snap"],[1,0,"soft"]]},head:{x:[[0,0],[.52,10],[1,0,"soft"]]}}},mender_wave:{id:"mender_wave",family:"caster",role:"basic",windup:.32,strikeAt:.4,recover:.3,hitStop:0,fxSlot:"heal_wave",bones:{spine:{x:[[0,0],[.45,-5,"soft"],[.6,6,"soft"],[1,0,"soft"]]},armR:{x:[[0,0],[.45,-70,"soft"],[.6,-50,"soft"],[1,0,"soft"]],z:[[0,0],[.45,25,"soft"],[.6,5],[1,0,"soft"]]},armL:{x:[[0,0],[.45,-66,"soft"],[.6,-48,"soft"],[1,0,"soft"]],z:[[0,0],[.45,-22,"soft"],[1,0,"soft"]]},head:{x:[[0,0],[.45,-4],[1,0,"soft"]]}}},mender_grace:{id:"mender_grace",family:"caster",role:"signature",windup:.38,strikeAt:.46,recover:.4,hitStop:0,fxSlot:"heal_grace",bones:{spine:{x:[[0,0],[.4,22,"soft"],[.55,26],[1,0,"soft"]]},armR:{x:[[0,0],[.4,-130,"soft"],[.55,-120],[1,0,"soft"]],z:[[0,0],[.4,-25,"soft"],[1,0,"soft"]]},armL:{x:[[0,0],[.4,-126,"soft"],[.55,-116],[1,0,"soft"]],z:[[0,0],[.4,25,"soft"],[1,0,"soft"]]},head:{x:[[0,0],[.4,14],[1,0,"soft"]]}}},bird_zap:{id:"bird_zap",family:"flyer",role:"basic",windup:.22,strikeAt:.28,recover:.3,hitStop:.02,fxSlot:"bird_zap",bones:{},rootDash:[[0,0],[.45,0],[.58,.1,"snap"],[1,.04,"soft"]],rootY:[[0,0],[.4,.16,"out"],[.55,-.05,"snap"],[1,0,"soft"]]},bird_dive:{id:"bird_dive",family:"flyer",role:"signature",windup:.3,strikeAt:.55,recover:.55,hitStop:.03,fxSlot:"bird_dive",dashToTarget:!0,bones:{},rootDash:[[0,0],[.25,0,"out"],[.5,1,"snap"],[.65,1],[1,0,"soft"]],rootY:[[0,0],[.22,.3,"out"],[.5,-1.45,"snap"],[.65,-1.45],[1,0,"soft"]]}},sS={knight:["knight_slash","knight_slash","knight_pierce"],bulwark:["bulwark_bash","bulwark_bash","bulwark_slash"],giant:["giant_slam","giant_slam","giant_slash"],goblins:["goblin_stab","goblin_stab","goblin_swarm"],reaper:["reaper_x","reaper_x","reaper_harvest"],bomber:["bomber_lob"],lancer:["lancer_jab","lancer_jab","lancer_lunge"],archers:["archer_shot","archer_shot","archer_shot","archer_volley"],shadow:["shadow_ambush","shadow_shot","shadow_shot"],wizard:["wizard_blast","wizard_blast","wizard_meteor"],frost:["frost_shard","frost_shard","frost_nova"],mender:["mender_wave","mender_wave","mender_grace"],thunderbird:["bird_zap","bird_zap","bird_zap","bird_dive"]};function rS(i,e){const t=sS[i];return t&&iS[t[e%t.length]]||null}function oS(i,e=0){const t=i.strikes||[i.strikeAt];return{skill:i,t:-(e||0),fired:0,struck:!1,strikes:t,total:t[t.length-1]+i.recover,done:!1}}function aS(i,e){if(!i||i.done)return null;const t=i.t;i.t+=e;const n=i.strikes[i.fired];return n!==void 0&&t<n&&i.t>=n?(i.fired++,i.struck=!0,"strike"):i.t>=i.total?(i.done=!0,"done"):null}const cS=i=>Math.max(0,Math.min(1,i.t/i.total)),Mt=new URLSearchParams(location.search),Vh=Mt.get("spacing")==="old"?1:+Mt.get("spacing")||(innerWidth/innerHeight<.9?2.85:1.2),ds=26*Nt,si=20*Vh,Sa=2.5,Mr=180,ji=23*Nt,gp=13*Vh,Vf=+(Mt.get("mana")||.62),lS=Mt.has("noai"),At=new Ud({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:new URLSearchParams(location.search).has("shot")});At.setPixelRatio(Math.min(devicePixelRatio||1,new URLSearchParams(location.search).has("hipx")?2:1.5));At.setSize(innerWidth,innerHeight);At.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),window.__glLost=(window.__glLost||0)+1,console.error("webgl context lost, draw buffers are gone; waiting for restore"),aw()},!1);At.domElement.addEventListener("webglcontextrestored",()=>{window.__glRestored=(window.__glRestored||0)+1,console.error("webgl context restored"),cw(),At.shadowMap.needsUpdate=!0,nt.traverse(i=>{i.material&&(Array.isArray(i.material)?i.material:[i.material]).forEach(e=>{e.needsUpdate=!0})})},!1);At.shadowMap.enabled=!Mt.has("noshadow");At.shadowMap.type=id;At.toneMapping=rd;At.toneMappingExposure=1.2;document.getElementById("app").appendChild(At.domElement);const nt=new Fd;nt.background=new Be(9677245);nt.fog=new Eh(11124178,170,340);const yt=new on(46,innerWidth/innerHeight,1,1200),Gh=document.createElement("div");Gh.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden";document.body.appendChild(Gh);const $i=[];let fs=!1;try{fs=localStorage.getItem("arena.dmg")==="1"}catch{}function hS(i,e,t,n){if(!ws||!fs)return;if($i.length>36){const r=$i.shift();r.el.parentNode&&r.el.parentNode.removeChild(r.el)}const s=document.createElement("div");s.textContent=String(Math.round(n)),s.style.cssText="position:absolute;font:700 12px/1 system-ui,-apple-system,sans-serif;color:#fff3d0;text-shadow:0 1px 2px #000b;transform:translate(-50%,-50%)",Gh.appendChild(s),$i.push({x:i,y:e,z:t,t:.45,el:s})}const uS=new R;function fS(i){for(let e=$i.length-1;e>=0;e--){const t=$i[e];if(t.t-=i,t.t<=0){t.el.parentNode&&t.el.parentNode.removeChild(t.el),$i.splice(e,1);continue}const n=uS.set(t.x,t.y+(.45-t.t)*3,t.z).project(yt);t.el.style.left=((n.x+1)/2*innerWidth).toFixed(1)+"px",t.el.style.top=((1-n.y)/2*innerHeight).toFixed(1)+"px",t.el.style.opacity=String(Math.min(.9,t.t*3.2))}}let $s=0,ih=null;const _p=new R(0,0,1),dS=46,pS=innerWidth/innerHeight<.9,Gf=(pS?(Math.tan(dS*Math.PI/180)*48).toFixed(2):"38")+",48",mS=new R(0,+(Mt.get("dir")||Gf).split(",")[0],+(Mt.get("dir")||Gf).split(",")[1]).normalize();function Wh(){const i=document.getElementById("hand"),e=i&&i.getBoundingClientRect().height||110;return{l:6,r:innerWidth-6,t:64,b:innerHeight-e-10}}function xp(){return it.filter(i=>i.tower).map(i=>{const e=new xn().setFromObject(i.obj);return i.king&&i.team===0&&(e.min.y=Math.max(e.min.y,.3)),{e:i,box:e}})}function _o(i){let e=1e9,t=-1e9,n=1e9,s=-1e9;for(const r of[i.min.x,i.max.x])for(const o of[i.min.y,i.max.y])for(const a of[i.min.z,i.max.z]){const c=new R(r,o,a).project(yt),l=(c.x+1)/2*innerWidth,h=(1-c.y)/2*innerHeight;l<e&&(e=l),l>t&&(t=l),h<n&&(n=h),h>s&&(s=h)}return{minx:e,maxx:t,miny:n,maxy:s}}function gS(){const i=Wh(),e=26.5*Nt,t=si+1.2,n=_o(new xn(new R(-e,0,-t),new R(e,0,t))),s=(Math.min(n.maxx,i.r)-Math.max(n.minx,i.l))/(i.r-i.l),r=(Math.min(n.maxy,i.b)-Math.max(n.miny,i.t))/(i.b-i.t);return{w:+s.toFixed(2),h:+r.toFixed(2)}}function _S(){const i=Wh();return xp().map(({e,box:t})=>{const n=_o(t);return{x:e.x,z:e.z,king:e.king,team:e.team,px:[Math.round(n.minx),Math.round(n.maxx),Math.round(n.miny),Math.round(n.maxy)],inside:n.minx>=i.l&&n.maxx<=i.r&&n.miny>=i.t&&n.maxy<=i.b}})}function vp(){xS();const i=+(Mt.get("zoom")||1);i!==1&&(yt.position.multiplyScalar(i),yt.lookAt(0,0,_p.z),yt.updateMatrixWorld()),ih=yt.position.clone();{const e=yt.position.length();nt.fog.near=e+60,nt.fog.far=e+260}}function xS(){if(yt.fov=+(Mt.get("fov")||(innerWidth/innerHeight<.9?50:46)),yt.updateProjectionMatrix(),Mt.get("cam")){const[l,h,u]=Mt.get("cam").split(",").map(Number);yt.position.set(0,l,h),yt.lookAt(0,0,u);return}const i=Wh(),e=xp(),t=e.find(l=>l.e.king&&l.e.team===0),n=26.5*Nt,s=[[-n,0],[n,0]].map(([l,h])=>new R(l,0,h)),r=l=>{let h=_p.z;for(let u=0;u<60;u++){const f=new R(0,0,h);if(yt.position.copy(f).addScaledVector(mS,l),yt.lookAt(f),yt.updateMatrixWorld(),yt.updateProjectionMatrix(),!t)break;const d=i.b-_o(t.box).maxy;if(Math.abs(d)<.5)break;h+=(d>0?-1:1)*Math.min(3,Math.abs(d)/12)}},o=l=>{r(l);let h=1e9,u=-1e9,f=1e9;for(const{box:d}of e){const g=_o(d);h=Math.min(h,g.minx),u=Math.max(u,g.maxx),f=Math.min(f,g.miny)}if(h<i.l||u>i.r||f<i.t)return!1;for(const d of s){const g=d.clone().project(yt),x=(g.x+1)/2*innerWidth;if(x<i.l||x>i.r)return!1}return!0};let a=16,c=700;if(!o(c)){r(c);return}for(let l=0;l<24;l++){const h=(a+c)/2;o(h)?c=h:a=h}r(c)}nt.add(new Qd(10406143,4865838,1.15));const Dn=new po(16767400,3.5);Dn.position.set(-30,26,13);Dn.castShadow=!0;Dn.shadow.mapSize.set(Mt.has("lowshadow")?1024:2048,Mt.has("lowshadow")?1024:2048);const Rr=Dn.shadow.camera;Rr.left=-48;Rr.right=48;Rr.top=44;Rr.bottom=-44;Rr.near=1;Rr.far=120;Dn.shadow.bias=-8e-4;Dn.shadow.normalBias=.18;nt.add(Dn);const yp=new po(9419519,1.05);yp.position.set(14,16,-26);nt.add(yp);const Wf=document.getElementById("load"),Xf=document.getElementById("bootfill"),qf=document.getElementById("bootpct");let Qs=6;const $a=i=>{Qs=Math.max(Qs,Math.min(100,i)),Xf&&(Xf.style.width=Qs.toFixed(0)+"%"),qf&&(qf.textContent=Qs.toFixed(0)+"%")};$a(6);const vS=setInterval(()=>$a(Qs+(Qs<60?1.8:.5)),200);Jd.onProgress=(i,e,t)=>{t>0&&$a(8+82*(e/t))};const Mp=qM(nt).catch(i=>console.warn("env",i)),yS=mM().catch(i=>console.warn("models",i));Ht.init(nt);const Ii=$M(nt,ds,si);Mt.has("nofog")&&(Ii.plane.visible=!1);const MS=()=>Ii.plane.visible,An=[],Sr=6,SS=90,Sp=60,ai=[],oa=9.5,sh=16,xo=2,wS=20;let Qi=1,ar=0,es=!1,Yn=1,Ss=0,jn=!1,to=0;function wp(i,e){const t=new Jt;t.position.set(i,0,e);const n=new re(new So(oa,40),new ct({color:12576511,transparent:!0,opacity:.14,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.06,t.add(n);const s=new re(new Fi(oa*.96,oa,48),new ct({color:10475775,transparent:!0,opacity:.55,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.07,t.add(s);const r=new re(new Ue(.16,.5,7,8,1,!0),new ct({color:12576511,transparent:!0,opacity:.18,depthWrite:!1,side:ft}));r.position.y=3.5,t.add(r),nt.add(t);const o=document.createElement("div");o.className="scouttag",o.textContent=String(sh),Gp.appendChild(o),ai.push({x:i,z:e,r:oa,t:sh,grp:t,rim:s,disc:n,beam:r,el:o})}function bS(i){for(let e=ai.length-1;e>=0;e--){const t=ai[e];if(t.t-=i,t.t<=0){nt.remove(t.grp),t.el.parentNode&&t.el.parentNode.removeChild(t.el),ai.splice(e,1);continue}const n=t.t/sh;t.rim.scale.setScalar(.35+n*.65),t.rim.material.opacity=.25+n*.35,t.disc.material.opacity=.07+n*.1,t.beam.material.opacity=.07+n*.14,t.el.textContent=Math.ceil(t.t)}}function Qa(i,e){const t=new Jt;t.position.set(i,0,e);const n=new re(new Ue(.05,.09,1,8),new De({color:3810836,roughness:1}));n.position.y=.5,n.castShadow=!0,t.add(n);const s=new re(new Ue(.22,.1,.18,12),new De({color:2763308,metalness:.8,roughness:.5}));s.position.y=1.02,t.add(s);const r=new Nh(16751162,6,12,1.4);r.position.y=1.4,t.add(r);const o=new re(new Fi(Sr-.12,Sr,64),new ct({color:16752704,transparent:!0,opacity:.55,side:ft,depthWrite:!1,blending:Fn}));o.rotation.x=-Math.PI/2,o.position.y=.09,t.add(o);const a=(f,d)=>new ct({color:f,transparent:!0,opacity:d,blending:Fn,depthWrite:!1,side:ft}),c=new Jt;c.position.y=1.12;const l=new re(new rt(.52,1.55,12,1,!0),a(16738840,.8));l.position.y=.78;const h=new re(new rt(.29,.98,12,1,!0),a(16770720,.95));h.position.y=.5;const u=new re(new Qe(.66,14,10),a(16747050,.2));u.position.y=.55,c.add(l,h,u),t.add(c),nt.add(t),An.push({x:i,z:e,t:SS,grp:t,light:r,rim:o,fire:c,seed:Math.random()*9}),Es(nt,i,e,16752704,2.2,.5),to=1}function ES(i){for(let e=An.length-1;e>=0;e--){const t=An[e];t.t-=i,t.light.intensity=3+Math.sin(It*17+e)*.6+Math.random()*.3;const n=1+Math.sin(It*13+t.seed)*.09+Math.sin(It*31+t.seed*2)*.05;t.fire.scale.set(1/n,n,1/n),t.fire.rotation.y+=i*2.4,t.rim.material.opacity=.4+Math.sin(It*5+t.seed)*.12,t.t<=0&&(nt.remove(t.grp),An.splice(e,1),to=1)}Tn||(Ss-=i,Ss<=0&&Yn<1&&(Yn=1))}const it=[],bp=document.getElementById("choice");let Ui=null,rh=0,oh=!1,Ot=[10,10],ri=[0,0],It=0,Tn=!1,Xh=-1;function cr(i,e,t=1){const n=e?0:t*23*Nt,s=(i===0?1:-1)*(e?20:15.5)*Vh,r=e?null:(i===0?t>0:t<0)?"archer":"mage",o={tower:!0,king:e,side:t,team:i,x:n,z:s,hp:e?3600:2200,maxhp:e?3600:2200,r:e?4.2:3,cd:0,dead:!1,owner:i,startTeam:i,state:"intact",seenDmg:!1,hitT:0,shakeAmp:0,bar:null,gateMax:e?0:650,gateHp:e?0:650,gateBroken:!!e,garrison:[],defCd:0,obj:TM(i,e,r)},a=e?7.6:5.8,c=e?4.5:3.3,l=new re(new Ue(c,c*1.08,a,14,1,!0),new ct({color:16774096,transparent:!0,opacity:0,depthWrite:!1,blending:Fn,side:ft}));l.position.y=a/2,l.visible=!1,l.renderOrder=3,o.obj.add(l),o.shell=l;const h=new ct({color:5790822,transparent:!0,opacity:.42,depthWrite:!1,depthTest:!1}),u=o.obj.clone(!0);return u.traverse(f=>{f.isMesh&&(f.material=h,f.renderOrder=4,f.castShadow=!1,f.receiveShadow=!1)}),u.visible=!1,o.obj.add(u),o.ghost=u,o.obj.position.set(o.x,0,o.z),nt.add(o.obj),it.push(o),e||_s(o,"guard"),o}function _s(i,e){if(!i||i.king||i.garrison.length>=3)return!1;const t=i.garrison.length,n=Et[e],s={kind:e,hp:n?Math.round(n.hp*.55):240,maxhp:n?Math.round(n.hp*.55):240,dmg:n?Math.round(n.dmg*.6):44,range:n?Math.max(6,n.range):8,fig:t};i.garrison.push(s);const r=i.obj.userData.figs||[];return r[t]&&(r[t].visible=!0,r[t].scale.setScalar(n&&n.scale?1.15*n.scale:1.15)),!0}function AS(i,e){let t=e;for(;t>0&&i.garrison.length;){const n=i.garrison[0];t>=n.hp?(t-=n.hp,i.garrison.shift(),LS(i)):(n.hp-=t,t=0)}i.garrison.length||FS(i)}for(const i of[0,1])cr(i,!1,-1),cr(i,!1,1),cr(i,!0);const Na=new Map,vo=new Map,Ua=new Map,qh=(i,e)=>i+"|"+e;function Ep(i){const e=[],t=[],n=new Set,s=[],r=new Set;i.traverse(o=>{if(!o.isMesh||!o.material)return;const a=Array.isArray(o.material)?o.material:[o.material];for(const c of a)!rp(c)&&!r.has(c)&&(r.add(c),s.push(c)),c.emissiveIntensity!==void 0&&(e.push([c,c.emissiveIntensity]),n.has(c)||(n.add(c),t.push(c)))}),i.userData.flashBase=e,i.userData.flashMats=t,i.userData.allMats=s}function TS(i){const e=i.userData;if(i.visible=!0,i.rotation.set(0,0,0),e.flashBase)for(const[t,n]of e.flashBase)t.emissiveIntensity=n;if(e.allMats)for(const t of e.allMats)t.opacity=1,t.transparent=!1;if(e.mixer&&e.acts){for(const t of Object.keys(e.acts)){const n=e.acts[t];n&&(n.reset(),n.play(),n.weight=t==="Walk"||t==="walk"?0:1)}e.mixer.update(.01)}if(e.limbs)for(const t of["legL","legR","armL","armR"])e.limbs[t]&&(e.limbs[t].rotation.x=0);e.limbs&&e.limbs.body&&e.bodyBaseY!==void 0&&(e.limbs.body.position.y=e.bodyBaseY,e.limbs.body.rotation.x=0),e.animT=Math.random()*6,e.poolScale!==void 0&&i.scale.setScalar(e.poolScale)}function RS(i,e){const t=Na.get(qh(i,e));if(t&&t.length){const s=t.pop();return TS(s),s}const n=cp(i,e);return n.userData.poolScale=n.scale.x,Ep(n),n}function CS(i){const e=i.userData;e.mixer&&e.mixer.stopAllAction(),i.traverse(t=>{if(!t.isMesh)return;t.geometry&&!t.isSkinnedMesh&&t.geometry.dispose();const n=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(const s of n)rp(s)||s.dispose()})}function Ap(i){if(!i.obj||i.tower||i.objPooled)return;i.objPooled=!0,i.obj.parent&&nt.remove(i.obj),i.camo&&(i.camo.parent&&nt.remove(i.camo),i.camo.geometry.dispose(),i.camo.material.dispose(),i.camo=null);const e=qh(i.type,i.team);vo.set(e,Math.max(0,(vo.get(e)||1)-1));const t=(Ua.get(e)||0)+2;let n=Na.get(e);n||(n=[],Na.set(e,n)),n.length<t?n.push(i.obj):CS(i.obj)}function PS(){const i={};for(const[e,t]of Na)i[e]={pooled:t.length,live:vo.get(e)||0,peak:Ua.get(e)||0};return i}function jh(i,e,t,n,s=0){const r=Et[i],o=qh(i,e),a=(vo.get(o)||0)+1;vo.set(o,a),a>(Ua.get(o)||0)&&Ua.set(o,a);const c={type:i,team:e,C:r,x:t,z:n,hp:r.hp,maxhp:r.hp,r:.45*(r.scale||1),cd:Math.random()*.3,target:null,dead:!1,spawn:.001+s,atkT:0,slow:0,stun:0,walk:0,moved:0,walkTS:eS(i,r),walkW:0,bobPh:Math.random()*6,atkCount:0,atkState:null,pendingHit:null,atkDash:0,atkY:0,atkDashMax:0,obj:RS(i,e)};return c.obj.position.set(t,0,n),c.obj.scale.multiplyScalar(1.42),nt.add(c.obj),it.push(c),i==="giant"&&hi("giantRoar",.5),c}function Kn(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}const Yh=i=>!!(i.tower&&i.king&&it.some(e=>e.tower&&!e.king&&!e.dead&&e.state!=="razed"&&e.owner===i.team));function IS(i){i.obj&&i.obj.userData.gate&&(i.obj.userData.gate.visible=!1),Ht.burst(i.x,1.2,i.z,14205072,16,6,.6,1.1),Es(nt,i.x,i.z,16765066,2.6,.5)}function LS(i){const e=i.obj&&i.obj.userData.figs;if(e&&e.length){const t=e.filter(n=>n.visible).pop();t&&(t.visible=!1)}Ht.burst(i.x,3.4,i.z,16765088,10,4,.5,.9)}function ci(i,e,t){if(!(i.dead||Tn)&&!Yh(i)){if(i.tower)i.seenDmg=!0,i.hitT=Vp,i.shakeAmp=Math.min(.16,i.shakeAmp+.05+e/1400),$s=Math.min(.5,$s+e/900+.05);else if(i.obj){i.flashT=.16;const n=i.obj.position.y+1.5+(i.C&&i.C.scale?i.C.scale:1)*1.1;hS(i.x,n,i.z,e),Ht.burst(i.x,1.3+n*.35,i.z,16767392,3,2.6,.28,.5)}if(i.C&&i.C.shield&&t&&t.C&&t.C.ranged&&(e*=.45),i.tower&&!i.king&&!i.gateBroken){i.gateHp-=e,Ht.burst(i.x,1.4,i.z,13153418,4,3,.3,.6),i.gateHp<=0&&(i.gateHp=0,i.gateBroken=!0,hi("gate",.3),IS(i));return}if(i.tower&&!i.king&&i.garrison.length){AS(i,e),Ht.burst(i.x,3.2,i.z,16765088,4,3,.3,.6);return}i.hp-=e,Ht.burst(i.x,i.tower?2.6:1.4*(i.C&&i.C.scale||1),i.z,i.tower?16769184:16751226,i.tower?9:6,4,.38,.8),i.hp<=0&&!i.dead&&DS(i,t)}}function DS(i,e){if(i.dead=!0,i.pendingHit=null,i.atkState=null,i.tower){const t=i.team===0?1:0;ri[t]+=i.king?3:1,Ht.burst(i.x,2.5,i.z,16761962,26,9,1,1.5),Es(nt,i.x,i.z,16752704,5,.7),!i.king&&i.team===1&&Qa(i.x,i.z),i.king&&Dp(t)}else Ht.burst(i.x,.9,i.z,13421772,10,4,.55,.9),Ap(i);e&&e.C&&e.C.lifesteal&&!e.dead&&(e.hp=Math.min(e.maxhp,e.hp+40))}function Tp(){for(const i of[0,1]){const e=i===0?1:0;ri[i]=it.filter(t=>t.tower&&!t.king&&t.startTeam===e&&t.owner!==e).length}}function NS(i){hi("tower",.3),i.state="razed",i.dead=!0,i.owner=-1,i.obj.scale.set(1,.22,1);const e=new re(new Ue(i.r*1.05,i.r*1.25,.5,14),new De({color:9406588,roughness:1}));e.position.set(i.x,.25,i.z),e.receiveShadow=!0,e.castShadow=!0,nt.add(e);for(let t=0;t<9;t++){const n=new re(new Ke(.45+Math.random()*.8,.35+Math.random()*.5,.45+Math.random()*.8),new De({color:10261898,roughness:1})),s=Math.random()*6.283,r=i.r*(.9+Math.random()*.8);n.position.set(i.x+Math.cos(s)*r,.18,i.z+Math.sin(s)*r),n.rotation.y=Math.random()*3,n.castShadow=!0,nt.add(n)}Qa(i.x,i.z),An.length&&(An[An.length-1].t=1e9),Ht.burst(i.x,2.2,i.z,16761962,22,8,.9,1.3),Es(nt,i.x,i.z,16752704,5,.7)}function US(i,e){i.state="occupied",i.owner=e,i.team=e,i.garrison=[],i.gateHp=500,i.gateBroken=!0,_s(i,"guard"),_s(i,"guard"),_s(i,"guard");const t=new Be(Ms[e]);i.obj.userData.gate&&(i.obj.userData.gate.visible=!1);const n=i.obj.userData.figs||[];n.forEach(r=>{r.traverse(o=>{o.isMesh&&o.material&&o.material.color&&(o.material=o.material.clone(),o.geometry.type!=="SphereGeometry"||o.material.type)})}),n.forEach(r=>r.traverse(o=>{o.isMesh&&o.material&&o.material.emissive&&(o.material.emissive=t.clone().multiplyScalar(.25))}));const s=i.obj.userData.flag;s&&s.material.color.set(t),Ht.burst(i.x,3,i.z,Ms[e],16,5,.6,1)}function FS(i){if(i.state==="razed"||i.state==="occupied")return;i.state="open";const e=i.owner===0?1:0;Tp(),e===0?(Ui=i,rh=14,bp.classList.add("on")):bo(i,Math.random()<.5?"raze":"occupy")}function bo(i,e){if(!i||i.state==="razed"||i.state==="occupied"){jf();return}const t=i.owner===0?1:0;jf(),e==="raze"?NS(i):US(i,t),Tp()}function jf(){Ui=null,bp.classList.remove("on")}document.getElementById("chRaze").addEventListener("click",()=>{Ui&&bo(Ui,"raze")});document.getElementById("chOcc").addEventListener("click",()=>{Ui&&bo(Ui,"occupy")});function ah(i,e,t){let n=null,s=e;for(const r of it){if(r.dead||r.team===i.team||t&&!r.tower||Yh(r)||r.hid||r.C&&r.C.flying&&i.C&&!i.C.ranged)continue;const o=Kn(i,r)-(r.r||0);o<s&&(s=o,n=r)}return n}function OS(i){let e=null,t=1e9;for(const n of it){if(n.dead||!n.tower||n.team===i.team||Yh(n))continue;const s=Math.abs(n.x-i.x)*1.3+Math.abs(n.z-i.z)*.5+(n.king?4:0);s<t&&(t=s,e=n)}return e}const Rp={knight:"slash",lancer:"slash",reaper:"slash",goblins:"slash",giant:"slam",bulwark:"slam",bomber:"slam",archers:"bowHit",shadow:"bowHit",wizard:"castMagic",frost:"castIce",thunderbird:"castLightning",mender:"heal"},wa=[];let Fa=0;const BS={spine:"Spine1",head:"Head",armR:"RightArm",foreR:"RightForeArm",armL:"LeftArm",foreL:"LeftForeArm",hips:"Hips",shoulderR:"RightShoulder",shoulderL:"LeftShoulder"},Jc=Math.PI/180,Yf=new je,Kf=new at;function zS(i){const e=i.atkState,t=i.obj&&i.obj.userData;if(!e||!t||!t.bones){i.atkDash=0,i.atkY=0;return}const n=cS(e),s=e.skill.bones||{};for(const r of Object.keys(s)){const o=t.bones[BS[r]||r];if(!o)continue;const a=s[r];Kf.set(Gr(a.x,n)*Jc,Gr(a.y,n)*Jc,Gr(a.z,n)*Jc),Yf.setFromEuler(Kf),o.quaternion.multiply(Yf)}i.atkDash=e.skill.rootDash?Gr(e.skill.rootDash,n):0,i.atkY=e.skill.rootY?Gr(e.skill.rootY,n):0,e.skill.fade&&kS(i,e,n)}function kS(i,e,t){const n=i.obj&&i.obj.userData;if(!n||!n.allMats)return;const s=e.skill.strikeAt/e.total;let r=0;if(t>s){const a=(t-s)/(1-s);r=a<.3?a/.3:a>.8?Math.max(0,(1-a)/.2):1}const o=1-.75*r;for(const a of n.allMats)a.transparent=o<1,a.opacity=o}function HS(i){const e=i.obj&&i.obj.userData;if(e&&e.allMats)for(const t of e.allMats)t.opacity=1,t.transparent=!1}function VS(i){const e=i.pendingHit;if(!e)return;const t=i.C,n=e.tgt,s=i.atkState?i.atkState.skill:null,r=i.atkState,o=r&&r.strikes?r.strikes.length:1,a=r?Math.min(o-1,Math.max(0,r.fired-1)):0;a>=o-1&&(i.pendingHit=null);const c=t.range+(n&&n.r!==void 0?n.r:i.r||0),l=!!(n&&!n.dead&&Kn(i,n)<=c+.45);if(e.rec&&(e.rec.applied===null&&(e.rec.applied=It),e.rec.strikes.push(It),e.rec.whiff=!l),!l)return;const h=e.dmg*(s&&s.dmgMuls?s.dmgMuls[a]??1:1);if(i.team===1&&i.obj&&!i.obj.visible||hi(Rp[i.type]||(t.dmg>=120||t.bomb?"hitBig":"hit"),.07),i.type==="giant"&&Math.random()<.35&&hi("giantRoar",.5),i.revealT=1.1,ci(n,h,i),Ht.burst(n.x,1.1,n.z,i.team===0?10406143:16752808,5,3,.3,.7),a===0){if(t.splash)for(const u of it)!u.dead&&u.team!==i.team&&u!==n&&Kn(u,n)<t.splash&&ci(u,h*.5,i);if(t.slowHit&&n.C&&(n.slow=1.3),t.chain){let u=0;for(const f of it)u>=2||f.dead||f.team===i.team||f===n||Kn(f,n)<4&&(ci(f,h*.55,i),u++)}}s&&s.hitStop>0&&(Fa=Math.max(Fa,s.hitStop))}function GS(i,e){const t=i.C,n=rS(i.type,i.atkCount||0);if(n){i.atkCount=(i.atkCount||0)+1,i.cd=t.cd,i.atkT=.18;let r=t.dmg;t.charge&&i.moved>5&&(r*=1.6),t.ambush&&!i.usedAmbush&&(r*=1.7,i.usedAmbush=!0),i.atkState=oS(n,n.jitter?Math.random()*n.jitter:0),i.atkDashMax=n.dashToTarget?Math.max(0,Kn(i,e)-(e&&e.r||.5)):0;const o={type:i.type,skill:n.id,t0:It,strikeAt:n.strikeAt,applied:null,strikes:[],whiff:!1};wa.push(o),wa.length>200&&wa.shift(),i.pendingHit={tgt:e,dmg:r,rec:o};return}if(i.team===1&&i.obj&&!i.obj.visible||hi(Rp[i.type]||(t.dmg>=120||t.bomb?"hitBig":"hit"),.07),i.type==="giant"&&Math.random()<.35&&hi("giantRoar",.5),i.revealT=1.1,i.cd=t.cd,i.atkT=.18,i.obj&&e){const r=i.x-e.x,o=i.z-e.z,a=Math.hypot(r,o)||1;i.recoil={x:r/a*.28,z:o/a*.28,t:.16}}let s=t.dmg;if(t.charge&&i.moved>5&&(s*=1.6),t.ambush&&!i.usedAmbush&&(s*=1.7,i.usedAmbush=!0),ci(e,s,i),Ht.burst(e.x,1.1,e.z,i.team===0?10406143:16752808,5,3,.3,.7),t.splash)for(const r of it)!r.dead&&r.team!==i.team&&r!==e&&Kn(r,e)<t.splash&&ci(r,s*.5,i);if(t.slowHit&&e.C&&(e.slow=1.3),t.chain){let r=0;for(const o of it)r>=2||o.dead||o.team===i.team||o===e||Kn(o,e)<4&&(ci(o,s*.55,i),r++)}}function WS(i,e){for(const t of it){if(t.dead||t.team!==0)continue;const n=t.tower?13:8;if(Math.hypot(t.x-i,t.z-e)<n)return!0}for(const t of An)if(Math.hypot(t.x-i,t.z-e)<Sr+.5)return!0;return!1}function XS(i){const e=jS.some(([r,o,a])=>Math.hypot(i.x-r,i.z-o)<a),t=it.some(r=>!r.dead&&!r.tower&&r.team!==i.team&&Math.hypot(r.x-i.x,r.z-i.z)<3),n=An.some(r=>Math.hypot(r.x-i.x,r.z-i.z)<Sr),s=it.some(r=>r.tower&&!r.dead&&r.team!==i.team&&Math.hypot(r.x-i.x,r.z-i.z)<Sr);i.inB=e,i.hid=e&&i.revealT<=0&&!t&&!n&&!s,i.team===1?i.obj.visible=!i.hid&&WS(i.x,i.z):e&&!i.camo&&(i.camo=new re(new Fi(.7,.95,32),new ct({color:6750088,transparent:!0,opacity:.8,side:ft,depthWrite:!1,blending:Fn})),i.camo.rotation.x=-Math.PI/2,nt.add(i.camo))}function qS(i){i.camo&&(i.camo.visible=!!i.inB,i.camo.position.set(i.x,.12,i.z),i.camo.scale.setScalar(1+Math.sin(It*5)*.08))}const jS=JM.concat(kh);function YS(i,e,t){if(i.dead)return;if(i.spawn>0){i.spawn-=e;const h=Math.max(0,Math.min(1,1-i.spawn/.35));i.obj.scale.setScalar((i.C.scale||1)*go*h),i.spawn<=0&&i.obj.scale.setScalar((i.C.scale||1)*go);return}if(i.stun>0){i.stun-=e;return}if(i.slow>0&&(i.slow-=e),i.cd-=e,i.atkT=Math.max(0,i.atkT-e),i.atkState){const h=aS(i.atkState,e);h==="strike"?VS(i):h==="done"&&(i.atkState.skill.fade&&HS(i),i.atkState=null,i.atkDash=0,i.atkY=0,i.atkDashMax=0)}const n=i.C;if(i.revealT=Math.max(0,(i.revealT||0)-e),t&&XS(i),i.team!==1&&qS(i),n.heal)for(const h of it)h===i||h.dead||h.tower||h.team!==i.team||h.hp>=h.maxhp||Kn(h,i)<3.6&&(h.hp=Math.min(h.maxhp,h.hp+n.heal*e),Math.random()<e*6&&Ht.spawn(h.x,1.4,h.z,0,1.2,0,8257456,.6,.5));let s=i.target;if((!s||s.dead||Kn(i,s)>9)&&(s=ah(i,n.buildings?30:7.5,n.buildings)),s||(s=OS(i)),i.target=s,!s)return;const r=n.range+(s.r||i.r||0),o=Kn(i,s);if(o>r){const h=n.speed*(i.slow>0?.45:1)*e,u=Math.atan2(s.x-i.x,s.z-i.z);let f=i.x+Math.sin(u)*h,d=i.z+Math.cos(u)*h,g=u;if(!n.flying&&dn(f,d)){let x=Ln[0];for(const y of Ln)Math.abs(y-i.x)<Math.abs(x-i.x)&&(x=y);const p=i.z>=Mn(i.x)?1:-1,m=Math.abs(x-i.x)<or*.6,S=Math.atan2(x-i.x,m?Mn(x)-i.z:Mn(x)+p*(In+.9)-i.z);if(f=i.x+Math.sin(S)*h,d=i.z+Math.cos(S)*h,g=S,dn(f,d)){const y=Math.sign(x-i.x)*h;Math.abs(x-i.x)>.3&&!dn(i.x+y,i.z)&&(f=i.x+y,d=i.z,g=y>0?Math.PI/2:-Math.PI/2)}if(dn(f,d)&&dn(i.x,i.z))f=i.x+Math.sin(S)*h,d=i.z+Math.cos(S)*h,g=S;else if(dn(f,d)){g=u;const y=i.x+Math.sin(u)*h;if(!dn(y,i.z))f=y,d=i.z;else{const w=i.z+Math.cos(u)*h;if(!dn(i.x,w))f=i.x,d=w;else{f=i.x,d=i.z;for(const[C,A,E]of Ja){const b=i.x-C,P=i.z-A,_=Math.hypot(b,P)||.001;if(_>E+1.6)continue;let M=-P/_,D=b/_;M*(s.x-i.x)+D*(s.z-i.z)<0&&(M=-M,D=-D);const U=b/_*.25*h,V=P/_*.25*h,W=i.x+M*h+U,B=i.z+D*h+V;dn(W,B)||(f=W,d=B,g=Math.atan2(M,D));break}}}}}i.x=f,i.z=d,i.moved+=h,i.walk+=h,i.obj.rotation.y=g}else i.cd<=0&&GS(i,s);if(i.obj.position.set(i.x,(i.C.flying?2.2+Math.sin(It*2+i.obj.userData.animT)*.18:0)+(i.atkY||0),i.z),i.atkDash){const h=i.obj.rotation.y,u=i.atkDashMax||1;i.obj.position.x+=Math.sin(h)*i.atkDash*u,i.obj.position.z+=Math.cos(h)*i.atkDash*u}const a=i.obj.userData,c=o>r;i.walkW=Math.max(0,Math.min(1,(i.walkW||0)+(c?e:-e)/.15)),a.mixer&&(a.acts&&a.acts.Walk&&(a.acts.Walk.weight=i.walkW,a.acts.Walk.timeScale=(i.walkTS||1)*(i.slow>0?.45:1)),a.acts&&a.acts.Idle&&(a.acts.Idle.weight=1-i.walkW),a.mixer.update(e),i.atkState&&zS(i));const l=i.obj.userData.limbs;if(l){const h=Math.sin(i.walk*6)*(o>r?.5:.12);l.legL.rotation.x=h,l.legR.rotation.x=-h,l.armL.rotation.x=-h*.7,l.armR.rotation.x=h*.7+(i.atkT>0?-1.1:0);const u=tS(i.type);a.bodyBaseY===void 0&&(a.bodyBaseY=l.body.position.y),i.bobPh=(i.bobPh||0)+(c?e*(i.walkTS||1)/QM*Math.PI*2:0),l.body.position.y=a.bodyBaseY+Math.abs(Math.sin(i.bobPh))*u.bob*i.walkW,l.body.rotation.x=u.lean*i.walkW}}function KS(i,e,t,n){const s=Et[i];Es(nt,t,n,s.color,s.r*1.6,.5),Ht.burst(t,.8,n,s.color,26,7,.6,1.3);for(const r of it)r.dead||r.team===e||Kn(r,{x:t,z:n})<s.r+(r.r||0)&&(ci(r,s.dmg,null),s.stun&&r.C&&(r.stun=s.stun))}function no(i,e,t,n){const s=Et[i];if(!s||Ot[e]<s.cost||Tn)return!1;if(s.kind==="unit"){const r=Math.max(Math.min(Math.abs(n),gp),Sa)*(e===0?1:-1),o=Math.max(-ji,Math.min(ji,t));for(let a=0;a<s.n;a++){const c=s.n>1?(a-(s.n-1)/2)*1:0,l=s.n>1?a%2*.6:0,[h,u]=s.flying?[Math.max(-ji,Math.min(ji,o+c)),r+l]:GM(Math.max(-ji,Math.min(ji,o+c)),r+l);jh(i,e,h,u,a*.08)}Es(nt,o,r,e===0?3112191:16726858,1.6,.45)}else{const r=e===0?Math.min(n,-Sa):Math.max(n,Sa);KS(i,e,Math.max(-ds,Math.min(ds,t)),Math.max(-si,Math.min(si,r)))}return Ot[e]-=s.cost,s.kind==="spell"?hi(i==="fireball"?"castFire":i==="zap"?"castLightning":"castMagic",.1):e===0&&hi("play",.05),!0}let Wn=+(Mt.get("level")||(()=>{try{return localStorage.getItem("arena.level")}catch{return 0}})()||1);[1,2,3].includes(Wn)||(Wn=1);const Cp={1:{think:1.7,phase:-1,spells:!1,cap:-1,mana:.85},2:{think:1,phase:0,spells:!0,cap:0,mana:1},3:{think:.6,phase:1,spells:!0,cap:1,mana:1.12}};function Pp(i){Wn=i;try{localStorage.setItem("arena.level",String(i))}catch{}}let Qn=6;const $c=[0,0];function Ip(i,e=1){if(Tn||lS||(Qn-=i,Qn>0))return;const t=e===0?1:-1,n=Cp[Wn],s=It>=Mr-60&&!Mt.has("nopush"),r=Math.max(s?Wn===1?1:2:0,Math.min(2,(It<60?0:It<120?1:2)+n.phase)),o=Ot[e],a=Object.keys(Et).filter(g=>Et[g].cost<=o);if(!a.length){Qn=.4;return}const c=a.filter(g=>Et[g].kind==="unit"),l=a.filter(g=>Et[g].kind==="spell"),h=it.filter(g=>!g.dead&&g.team===e&&!g.tower),u=it.filter(g=>!g.dead&&g.team!==e&&!g.tower&&g.z*t>0),f=g=>e===1?Math.max(-(si-.6),Math.min(-3,g)):Math.min(si-.6,Math.max(3,g)),d=g=>Math.max(-ji,Math.min(ji,g));if(l.length&&r>=1&&n.spells)for(const g of u){const x=u.filter(p=>Math.hypot(p.x-g.x,p.z-g.z)<3.2);if(x.length>=3){const p=x.reduce((S,y)=>S+y.x,0)/x.length,m=x.reduce((S,y)=>S+y.z,0)/x.length;no(l[0],e,d(p),f(m)),Qn=1.4+Math.random();return}}if(u.length&&c.length&&(r>0||It>25)){const g=u.reduce((m,S)=>S.z*t>m.z*t?S:m),x=m=>{const S=Et[m];let y=0;return S.ranged&&!g.C.ranged&&(y+=2),!S.ranged&&g.C.ranged&&(y+=1),S.splash&&(y+=1),S.cost<=3&&(y+=1),g.C.scale>1.3&&S.shield&&(y+=2),y},p=c.slice().sort((m,S)=>x(S)-x(m))[0];no(p,e,d(g.x*.9+(Math.random()-.5)*2),f(g.z+t*2.6)),Qn=((r===0?2.4:r===1?1.3:.9)+Math.random()*.8)*n.think;return}if(c.length){const g=(r===0?3:r===1?5:7)+n.cap+(s?Wn===1?2:5:0);if(h.length>=g){Qn=.8;return}if(!s&&o<5&&Math.random()<.5){Qn=.7;return}let x=0;h.length?x=h.reduce((y,w)=>y+w.x,0)/h.length>0?1:-1:x=Math.random()<.5?-1:1,s&&It<Mr-52&&($c[e]=x),s&&$c[e]&&(x=$c[e]);const p=s?c.slice().sort((y,w)=>Et[w].cost-Et[y].cost)[0]:c[Math.floor(Math.random()*c.length)],m=d(x*(15+Math.random()*3)),S=f(t*(s?Sa+1+Math.random()*3:gp*.92+Math.random()*3));no(p,e,m,S),Qn=s?(1.2+Math.random()*.9)*(Wn===1?1.5:Wn===2?1:.8):(r===0?4.2+Math.random()*1.8:r===1?2.2+Math.random()*1.2:1.2+Math.random()*.8)*n.think;return}Qn=.6}let Qc=4;const Zf=["goblins","archers","lancer","bomber","knight","bulwark","reaper","giant"];function ZS(){if(it.filter(t=>!t.tower&&!t.dead).length>=34)return;const e=[-13,0,13];for(const t of[0,1]){const n=e[Math.floor(Math.random()*3)]+(Math.random()-.5)*4,s=Zf[Math.floor(Math.random()*Zf.length)],r=2+Math.floor(Math.random()*2),o=t===0?15:-15;for(let a=0;a<r;a++)jh(s,t,n+(a-1)*2.4,o+a%2*1.8,a*.14)}}let el=0;function Lp(i){if(Tn)return;It+=i;const e=It>=Mr-60?2:1;if(e===2&&!oh){oh=!0;const s=document.getElementById("surge");s&&(s.classList.add("on"),setTimeout(()=>s.classList.remove("on"),2600))}const t=document.getElementById("manawrap");t&&t.classList.toggle("surge",e===2),Ot[0]=Math.min(10,Ot[0]+i*Vf*e),Ot[1]=Math.min(10,Ot[1]+i*Vf*Cp[Wn].mana*e),el=(el+1)%3;let n=0;Qc-=i,Qc<=0&&(Qc=(Mt.has("waves")?5:7)+Math.random()*4,ZS());for(const s of it)if(!s.dead){if(s.tower){if(s.team=s.owner,s.garrison.length&&(s.defCd-=i,s.defCd<=0)){s.defCd=1.1;for(const r of s.garrison){const o=ah(s,r.range,!1);if(o){ci(o,r.dmg,s),Ht.burst(o.x,1,o.z,10406143,4,3,.3,.6);break}}}if(s.cd-=i,s.cd<=0){const r=ah(s,10.5,!1);r&&(s.cd=1,ci(r,60,s),Ht.burst(r.x,1.2,r.z,16769184,5,3,.3,.7))}continue}YS(s,i,n++%3===el)}if(Ip(i,1),Ui&&(rh-=i,rh<=0&&bo(Ui,"raze")),ES(i),to-=i,to<=0){to=.1;const s=[];Np=s;for(const a of it)a.dead||a.team!==0||s.push({x:a.x,z:a.z,r:Wp(a)});for(const a of An)s.push({x:a.x,z:a.z,r:Sr+.5});for(const a of ai)s.push({x:a.x,z:a.z,r:a.r});let r=0;for(const a of it)!a.dead&&a.team===0&&!a.tower&&(r=Math.max(r,-a.z));Ii.setFront(24+Math.max(-4,Math.min(4,(r-6)*.18)));const o=[];for(const a of it)a.tower&&a.team===1&&!a.dead&&o.push({x:a.x,z:a.z,k:a.seen?.28:1});Ii.setPlumes(o),Ii.update(s)}ow(),bS(i),Qi<1&&(ar-=i,ar<=0&&(Qi=1,ar=0,Un())),Ht.update(i),FM(i),It>=Mr&&Dp(ri[0]>ri[1]?0:ri[1]>ri[0]?1:-1),kp()}function Dp(i){if(Tn)return;Tn=!0,Xh=i,VM(),hi(i===0?"win":"lose",.5);const e=document.getElementById("msg");e.classList.add("on"),e.querySelector("h1").textContent=i===0?"كسبت!":i===1?"خسرت":"تعادل"}let Zn=Mt.has("nocoach")?9:0;function li(i){if(i<=Zn&&i!==0)return;Zn=i;const e=document.getElementById("coach"),t=document.getElementById("manawrap"),n=["المانا بتتشحن لوحدها. كل كارت ليه تكلفة، والكارت بيشتغل لما المانا تكفيه","اضغط على مكان في ساحتك (النصف القريب) عشان تنزل القوة","برافو! كمل، المانا بترجع تتشحن","لو ضغطت على برج من أبراجك وانت مختار كارت قوة، القوة بتتحصن على البرج وبتدافع عنه"];if(!e)return;const s=document.getElementById("hint");if(s&&(s.style.display=i<4?"none":""),i>=4){e.classList.remove("on"),t&&t.classList.remove("pulse"),document.querySelectorAll(".card.hl").forEach(r=>r.classList.remove("hl"));return}e.firstElementChild.textContent=n[i],e.classList.add("on"),t&&t.classList.toggle("pulse",i===0),i===2&&setTimeout(()=>li(3),2600),i===3&&setTimeout(()=>{Zn===3&&li(4)},15e3)}window.__coach=li;let Np=[],ps=op.slice().sort(()=>Math.random()-.5),Jn=ps.splice(0,4),Zt=-1;const mn=document.getElementById("hand");function Un(){mn.innerHTML="",Jn.forEach((t,n)=>{const s=Et[t],r=document.createElement("div");r.className="card"+(n===Zt?" sel":"")+(Ot[0]<s.cost?" off":""),r.style.setProperty("--c","#"+s.color.toString(16).padStart(6,"0")),r.dataset.i=n,r.innerHTML=`<div class="cost">${s.cost}</div><div class="ic">${yr[t]?`<img class="pt" src="${yr[t]}" alt="">`:s.ic}</div><div class="nm">${s.name}</div>`,mn.appendChild(r)});const i=document.createElement("div");i.className="card fc"+(jn?" sel":"")+(Yn<1?" off":""),i.style.setProperty("--c","#ff7a1f"),i.innerHTML=`<div class="cost">${Yn>=1?0:Math.ceil(Ss)}</div><div class="ic"><span class="flm"></span></div><div class="nm">شعلة</div>`,mn.appendChild(i);const e=document.createElement("div");e.className="card fc"+(es?" sel":"")+(Qi<1||Ot[0]<xo?" off":""),e.style.setProperty("--c","#7fd8ff"),e.innerHTML=`<div class="cost">${Qi>=1?xo:Math.ceil(ar)}</div><div class="ic">🔭</div><div class="nm">كشاف</div>`,mn.appendChild(e)}let en=null;const JS=62,Up=document.getElementById("handPrev"),Fp=document.getElementById("handNext");function $S(i){const e=Jn.length;e&&(i=Math.max(0,Math.min(e-1,i)),Zt=i,jn=!1,es=!1,Zn<1&&li(1),Un())}function ec(i){const e=Zt<0?i>0?-1:Jn.length:Zt;$S(e+i)}Up.addEventListener("touchstart",i=>{i.preventDefault(),ec(-1)},{passive:!1});Up.addEventListener("click",i=>{i.preventDefault(),ec(-1)});Fp.addEventListener("touchstart",i=>{i.preventDefault(),ec(1)},{passive:!1});Fp.addEventListener("click",i=>{i.preventDefault(),ec(1)});function QS(i,e){const t=[...mn.children];for(let r=0;r<t.length;r++){const o=t[r].getBoundingClientRect();if(i>=o.left-2&&i<=o.right+2&&e>=o.top-14&&e<=o.bottom+14)return r}let n=-1,s=1e9;for(let r=0;r<t.length;r++){const o=t[r].getBoundingClientRect(),a=Math.hypot(i-(o.left+o.width/2),e-(o.top+o.height/2));a<s&&(s=a,n=r)}return s<90?n:-1}function Op(i,e){en={x0:i,y0:e,i0:QS(i,e),moved:0,steps:0,base:Zt}}function Bp(i,e){if(!en)return;const t=i-en.x0,n=e-en.y0,s=Math.hypot(t,n);if(s>en.moved&&(en.moved=s),en.moved<10)return;const r=Math.round(t/JS);if(r!==en.steps){en.steps=r;const o=Jn.length;if(o){const a=en.base<0?r>0?-1:o:en.base,c=Math.max(0,Math.min(o-1,a+r));c!==Zt&&(Zt=c,jn=!1,es=!1,Zn<1&&li(1),Un())}}}function zp(){if(!en)return;const i=en.moved<12,e=en.i0;if(en=null,!i||e<0)return;const t=Jn.length;e<t?(Zt=Zt===e?-1:e,jn=!1,Zt>=0&&Zn<1&&li(1)):e===t?Yn>=1&&(jn=!jn,Zt=-1):e===t+1&&Qi>=1&&Ot[0]>=xo&&(es=!es,Zt=-1,jn=!1),Un()}mn.addEventListener("touchstart",i=>{if(!i.touches.length)return;i.preventDefault();const e=i.touches[0];Op(e.clientX,e.clientY)},{passive:!1});mn.addEventListener("touchmove",i=>{if(!en||!i.touches.length)return;i.preventDefault();const e=i.touches[0];Bp(e.clientX,e.clientY)},{passive:!1});mn.addEventListener("touchend",i=>{i.preventDefault(),zp()},{passive:!1});mn.addEventListener("touchcancel",()=>{en=null},{passive:!0});mn.addEventListener("pointerdown",i=>{if(i.pointerType!=="touch"){i.preventDefault(),Op(i.clientX,i.clientY);try{mn.setPointerCapture(i.pointerId)}catch{}}});mn.addEventListener("pointermove",i=>{i.pointerType!=="touch"&&Bp(i.clientX,i.clientY)});mn.addEventListener("pointerup",i=>{i.pointerType!=="touch"&&zp()});function kp(){document.getElementById("timer").textContent=`${Math.floor(Math.max(0,Mr-It)/60)}:${String(Math.max(0,Math.floor(Mr-It)%60)).padStart(2,"0")}`,document.getElementById("score").innerHTML=`<span class="me">${ri[0]}</span><span style="opacity:.5">-</span><span class="foe">${ri[1]}</span>`,document.getElementById("mana").style.width=Ot[0]/10*100+"%";const i=document.getElementById("manalab");i&&(i.textContent="المانا "+Math.floor(Ot[0])),[...mn.children].forEach((t,n)=>{const s=Et[Jn[n]];s&&t.classList.toggle("off",Ot[0]<s.cost)});const e=mn.querySelector(".fc");if(e){const t=Yn>=1;e.classList.toggle("off",!t),e.classList.toggle("sel",jn);const n=e.querySelector(".cost");n&&(n.textContent=t?"0":String(Math.ceil(Ss)))}}const Jf=new I1,tl=new ge,ew=new qi(new R(0,1,0),0),Si=new R;addEventListener("pointerdown",zM,{once:!0});At.domElement.addEventListener("pointerdown",i=>{if(Tn||(tl.x=i.clientX/innerWidth*2-1,tl.y=-(i.clientY/innerHeight)*2+1,Jf.setFromCamera(tl,yt),!Jf.ray.intersectPlane(ew,Si)))return;if(es&&Qi>=1&&Ot[0]>=xo){wp(Math.max(-ds,Math.min(ds,Si.x)),Math.max(-si,Math.min(si,Si.z))),Ot[0]-=xo,Qi=0,ar=wS,es=!1,Un();return}if(jn&&Yn>=1){Qa(Math.max(-ds,Math.min(ds,Si.x)),Math.max(-si,Math.min(si,Si.z))),Yn=0,Ss=Sp,jn=!1,Un();return}if(Zt<0)return;const e=Jn[Zt];if(Et[e]&&Et[e].kind==="unit"){const t=it.find(n=>n.tower&&!n.king&&n.owner===0&&n.garrison.length<3&&Math.hypot(n.x-Si.x,n.z-Si.z)<n.r*1.15);if(t&&Ot[0]>=Et[e].cost){Ot[0]-=Et[e].cost,_s(t,e),Es(nt,t.x,t.z,3112191,1.9,.5),Ht.burst(t.x,3.4,t.z,10406143,8,4,.4,.8),ps.push(e),Jn[Zt]=ps.shift(),Zt=-1,Un(),Zn<4&&li(4);return}t&&Zn<4&&li(4)}no(e,0,Si.x,Si.z)&&(ps.push(e),Jn[Zt]=ps.shift(),Zt=-1,Zn<2&&li(2),Un())});let ws=Mt.has("skipdeck");const Oa={"-1":"wizard",1:"archers"};function tw(){for(const i of it)!i.tower||i.king||i.team!==0||(i.garrison=[],(i.obj.userData.figs||[]).forEach(e=>{e.visible=!1}),_s(i,Oa[i.side>0?"1":"-1"]))}function Hp(){document.querySelectorAll("#levels button").forEach(i=>{i.classList.toggle("sel",+i.dataset.lv===Wn),i.onclick=e=>{e.preventDefault(),Pp(+i.dataset.lv),Hp()}})}function Kh(){Hp();const i=document.getElementById("deck");if(!i)return;const e=["archers","wizard","knight","giant","lancer","bulwark"];for(const t of["-1","1"]){const n=i.querySelector('[data-side="'+t+'"]');if(n){n.innerHTML="";for(const s of e){const r=document.createElement("button");r.className="g"+(Oa[t]===s?" sel":""),r.innerHTML='<span class="ic">'+(yr[s]?'<img src="'+yr[s]+'">':Et[s].ic)+'</span><span class="nm">'+Et[s].name+"</span>",r.addEventListener("click",o=>{o.preventDefault(),Oa[t]=s,Kh()}),n.appendChild(r)}}}}function Zh(){if(ws)return;ws=!0,HM();const i=document.getElementById("deck");i&&i.classList.remove("on"),tw(),Un(),Zn<9&&(Zn=-1,li(0))}const Vp=.26,Gp=document.getElementById("bars"),ch=[],aa=new R;let qr=0,Gs=0,lh=0;function ca(i,e,t){aa.set(i,e,t).project(yt),qr=(aa.x+1)*.5*innerWidth,Gs=(1-aa.y)*.5*innerHeight,lh=aa.z}function nw(i){if(i.bar)return i.bar;let e=ch.pop();if(!e){const t=document.createElement("div");t.className="hb";const n=document.createElement("i");t.appendChild(n),Gp.appendChild(t),e={el:t,fill:n,col:"",w:0,h:0}}return i.bar=e,e}function ms(i){const e=i.bar;e&&(i.bar=null,e.el.style.display!=="none"&&(e.el.style.display="none"),ch.length<90&&ch.push(e))}function iw(){const i=innerWidth,e=innerHeight;for(const t of it){if(t.dead){t.bar&&ms(t);continue}const n=t.hp>0?t.hp/t.maxhp:0;let s,r,o,a,c,l,h=0;if(t.tower)l=t.seenDmg||t.hitT>0||n<1,s=t.king?5.6:4.2,r=t.king?8.6:6.7,o=t.king?4:7,a=6,c=24,h=t.king?4.2:3;else{const w=t.C&&t.C.scale||1;l=n<.999,s=1.35*w,r=2.35*w,o=4,a=4,c=12}if(!l){t.bar&&ms(t);continue}if(ca(t.x,r,t.z),lh>1){t.bar&&ms(t);continue}const u=qr,f=Gs;ca(t.x,r+1,t.z);let d=s*Math.abs(f-Gs);d<c?d=c:d>150&&(d=150);let g=f;if(h&&(ca(t.x,r,t.z-h),Gs<g&&(g=Gs)),u<-60||u>i+60||g<-30||g>e+40){t.bar&&ms(t);continue}const x=nw(t),p=d|0;(x.w!==p||x.h!==o)&&(x.el.style.width=p+"px",x.el.style.height=o+"px",x.w=p,x.h=o);const m=t.tower?t.team===0?"#3d86ff":"#ff4d5c":t.team===0?"#6aa6ff":"#ff7d89";x.col!==m&&(x.fill.style.background=m,x.col=m),x.el.style.left=(u|0)+"px",x.el.style.top=(g-o-a|0)+"px",x.fill.style.width=(n>=.999?100:n<.03?3:n*100).toFixed(1)+"%";const S=Ii.densityAt(t.x,t.z,Np);(t.team===0||S<.35?1:0)?x.el.style.display!=="block"&&(x.el.style.display="block"):x.el.style.display!=="none"&&(x.el.style.display="none")}for(const t of ai){ca(t.x,3,t.z);const n=lh>1||qr<-40||qr>i+40;t.el.style.display=n?"none":"block",n||(t.el.style.left=(qr|0)+"px",t.el.style.top=(Gs|0)+"px")}}function sw(i){for(const e of it){if(!e.tower||e.hitT<=0)continue;if(e.hitT-=i,e.hitT<=0){e.hitT=0,e.shakeAmp=0,e.obj.position.set(e.x,0,e.z),e.obj.scale.setScalar((e.C&&e.C.scale||1)*go),e.shell&&(e.shell.visible=!1,e.shell.material.opacity=0);continue}const t=e.hitT/Vp,n=e.shakeAmp*t;e.obj.position.x=e.x+Math.sin(e.hitT*110)*n,e.obj.position.z=e.z+Math.cos(e.hitT*88)*n*.7,e.obj.scale.setScalar((e.C&&e.C.scale||1)*go*(1+t*.022)),e.shell&&(e.shell.visible=!0,e.shell.material.opacity=t*.38)}}const rw={giant:8.5,bulwark:7.5,knight:7,lancer:8,wizard:9.5,archers:10,shadow:10.5,bomber:7.5,goblins:8,thunderbird:11,mender:8,skeleton:7};function Wp(i){return i.tower?i.king?13.5:11:i.C&&rw[i.type]||7.5}function ow(){const i=MS(),e=[];for(const t of it)!t.dead&&t.team===0&&e.push(t);for(const t of it){if(t.dead||t.team===0)continue;if(!i){t.seen=!0,t.obj&&(t.obj.visible=!0),t.ghost&&(t.ghost.visible=!1);continue}let n=!1;for(const s of e){const r=Wp(s);if(Math.abs(t.x-s.x)<r&&Math.abs(t.z-s.z)<r&&Math.hypot(t.x-s.x,t.z-s.z)<r){n=!0;break}}if(!n){for(const s of ai)if(Math.hypot(t.x-s.x,t.z-s.z)<s.r){n=!0;break}}if(t.seen=n,t.tower){t.obj&&(t.obj.visible=!0),t.ghost&&(t.ghost.visible=!1),!n&&t.bar&&ms(t);continue}t.obj&&(t.obj.visible=n),!n&&t.bar&&ms(t)}}const _n=[{dpr:1.5,shadow:Mt.has("lowshadow")?1024:2048,shadows:!0,tree:1,cover:1,smoke:1,budget:9e5,label:"full"},{dpr:1.5,shadow:Mt.has("lowshadow")?1024:2048,shadows:!0,tree:1,cover:1,smoke:.6,label:"smoke 60%"},{dpr:1.25,shadow:Mt.has("lowshadow")?1024:2048,shadows:!0,tree:1,cover:1,smoke:.6,label:"pixel 1.25"},{dpr:1.25,shadow:1024,shadows:!0,tree:1,cover:1,smoke:.6,label:"shadow 1k"},{dpr:1,shadow:1024,shadows:!0,tree:1,cover:1,smoke:.6,label:"pixel 1.0"},{dpr:1,shadow:1024,shadows:!1,tree:1,cover:1,smoke:.6,label:"shadow off"},{dpr:1,shadow:1024,shadows:!1,tree:1,cover:.7,smoke:.5,label:"props 70%",budget:17e4},{dpr:1,shadow:1024,shadows:!1,tree:.9,cover:.5,smoke:.5,label:"props 45%",budget:1e5}],io=document.getElementById("glBanner"),la=document.getElementById("qToast"),nl=document.getElementById("fpsBox");function aw(){if(!io)return;const i=new Date().toLocaleTimeString("en-GB");io.textContent="فقد الجهاز سياق الرسومات (WebGL) — "+i+" — الجودة: "+_n[bt].label+" — fps "+(Cr||0).toFixed(0),io.style.display="block"}function cw(){io&&setTimeout(()=>{io.style.display="none"},2500)}let $f=null;function lw(i){la&&(la.textContent=i,la.style.display="block",clearTimeout($f),$f=setTimeout(()=>{la.style.display="none"},4500))}nl&&(Mt.has("nofps")?nl.style.display="none":setInterval(()=>{nl.textContent=(Cr||0).toFixed(0)+" fps"},500));const Ba=Mt.has("q")?Math.max(0,Math.min(_n.length-1,+Mt.get("q")||0)):-1,hw=(()=>{try{const i=parseInt(localStorage.getItem("arena.q"),10);return Number.isFinite(i)?Math.max(0,Math.min(_n.length-1,i)):0}catch{return 0}})();let bt=Ba>=0?Ba:hw,Qf=!1;const hh=new Set;let ed=-1,td=-99,Cr=0;function za(i){i=Math.max(0,Math.min(_n.length-1,i));const e=_n[i],t=bt,n=i!==bt||!Qf;if(bt=i,Qf=!0,n){if(Ba<0)try{localStorage.setItem("arena.q",String(bt))}catch{}At.setPixelRatio(Math.min(devicePixelRatio||1,e.dpr)),At.setSize(innerWidth,innerHeight),At.shadowMap.enabled!==e.shadows&&(At.shadowMap.enabled=e.shadows,nt.traverse(s=>{s.material&&(Array.isArray(s.material)?s.material:[s.material]).forEach(r=>{r.needsUpdate=!0})})),Dn.shadow.mapSize.x!==e.shadow&&(Dn.shadow.mapSize.set(e.shadow,e.shadow),Dn.shadow.map&&(Dn.shadow.map.dispose(),Dn.shadow.map=null)),mp(e.tree),pp(e.cover),Hh(e.budget||1e9),Ii.setDetail(e.smoke),i>t&&lw("خُفّضت الجودة إلى "+e.label+" · fps "+(Cr||0).toFixed(0))}return n}function so(i){if((!so.last||performance.now()-so.last>3e3)&&(so.last=performance.now(),console.log("fps",i.toFixed(1),"quality",_n[bt].label,"dpr",_n[bt].dpr)),Cr=i,i<42&&bt<_n.length-1){ed===bt&&performance.now()/1e3-td<12&&hh.add(bt);const e=i<20?2:1;return za(bt+e),Qt.cool=2,Qt.good=0,e}return i>57&&bt>0&&!hh.has(bt-1)?++Qt.good>=13?(Qt.good=0,ed=bt-1,td=performance.now()/1e3,za(bt-1),Qt.cool=4,-1):0:(Qt.good=0,0)}const Qt={n:0,t:0,warm:1,good:0,cool:0};function uw(i){if(!ws||Tn||Ba>=0||i>3||(Qt.n++,Qt.t+=i,Qt.t<.6))return;const e=Qt.n/Qt.t;if(Qt.n=0,Qt.t=0,Qt.warm>0){Qt.warm--;return}if(Qt.cool>0){Qt.cool--;return}so(e)}Mp.then(()=>{mp(_n[bt].tree),pp(_n[bt].cover),Hh(_n[bt].budget||1e9)});za(bt);(()=>{const i=document.getElementById("dmgToggle");if(!i)return;const e=()=>{i.classList.toggle("on",fs),i.textContent=fs?"أرقام ✓":"أرقام"};e(),i.addEventListener("click",t=>{t.stopPropagation(),fs=!fs;try{localStorage.setItem("arena.dmg",fs?"1":"0")}catch{}e()})})();window.__quality={level:()=>bt,label:()=>_n[bt].label,set:za,sim:i=>{for(let e=0;e<6;e++)so(i)},fps:()=>Cr,bad:()=>[...hh]};const fw=new _1;window.__perf={d:[],info:null,reset(){this.d=[]}};function Xp(){const i=fw.getDelta(),e=Math.min(.05,i);if(window.__perf.d.length<900&&window.__perf.d.push(i*1e3),window.__perf.info={calls:At.info.render.calls,tris:At.info.render.triangles},ws){let t=e;Fa>0&&(Fa-=e,t=e*.08),Lp(t)}uw(i),sw(e),fS(e);for(const t of it){if(t.flashT>0){t.flashT-=e;const n=Math.max(0,t.flashT/.16);if(t.obj){t.obj.userData.flashMats||Ep(t.obj);const s=t.obj.userData.flashMats;for(let r=0;r<s.length;r++)s[r].emissiveIntensity=1+6*n}}if(t.recoil){t.recoil.t-=e;const n=Math.max(0,t.recoil.t/.16);t.obj&&(t.obj.position.x=t.x+t.recoil.x*n,t.obj.position.z=t.z+t.recoil.z*n),t.recoil.t<=0&&(t.recoil=null,t.obj&&(t.obj.position.x=t.x,t.obj.position.z=t.z))}}if($s=Math.max(0,$s-e*1.6),ih){const t=$s*$s*2.4;yt.position.copy(ih),t>.001&&(yt.position.x+=(Math.random()-.5)*t,yt.position.y+=(Math.random()-.5)*t*.6,yt.position.z+=(Math.random()-.5)*t),yt.updateMatrixWorld()}At.render(nt,yt),iw(),ro&&(il++,ha+=i,ha>=.5&&(ro.textContent=Math.round(il/ha)+" fps  "+At.info.render.calls+" calls  "+Math.round(At.info.render.triangles/1e3)+"k tris  q"+bt+" "+_n[bt].label,il=0,ha=0)),requestAnimationFrame(Xp)}let ro=null,il=0,ha=0;new URLSearchParams(location.search).has("fps")&&(ro=document.createElement("div"),ro.style.cssText="position:fixed;left:6px;top:6px;z-index:99;font:12px monospace;color:#9f9;background:#000a;padding:3px 6px;border-radius:4px;pointer-events:none",document.body.appendChild(ro));Un();kp();Kh();if(ws)Zh();else{const i=document.getElementById("deck");i&&i.classList.add("on")}document.getElementById("startBtn").addEventListener("click",i=>{i.preventDefault(),Zh()});vp();document.getElementById("again").addEventListener("click",()=>location.reload());Promise.all([Mp,yS]).finally(()=>{if(!Mt.has("noportraits"))try{vM(Object.keys(Et)),Un(),Kh()}catch(i){console.warn("portraits",i)}clearInterval(vS),$a(100),jM(nt).then(i=>{console.log("props ready",i),Hh(_n[bt].budget||1e9)}).catch(i=>console.warn("props",i)),setTimeout(()=>{Wf&&Wf.classList.add("done")},140),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{window.__ready=!0},300)))});window.__cam=yt;window.__scene=nt;window.__setLevel=Pp;window.__level=()=>Wn;window.__portraits=yr;window.__info=At.info;window.__game={ents:it,mana:Ot,state:()=>({over:Tn,crowns:ri,t:It,winner:Xh})};window.__dbg={waterAt:dn,play:no,aiStep:Ip,fitCheck:_S,arenaCoverage:gS,resolveChoice:bo,fillSlot:_s,start:Zh,get started(){return ws},guardPick:Oa,get pendingTower(){return Ui},get ents(){return it},get mana(){return Ot},get hand(){return Jn},get time(){return It},get over(){return Tn},get flames(){return An},get reveals(){return ai},placeReveal(i,e){wp(i,e)},get flameReady(){return Yn},placeFlame(i,e){Qa(i,e),Yn=0,Ss=Sp},advance(i){for(let e=0;e<i&&!Tn;e++)Lp(1/30)},reset(){for(const i of $i)i.el.parentNode&&i.el.parentNode.removeChild(i.el);$i.length=0;for(const i of it)ms(i),i.tower?i.obj&&i.obj.parent&&nt.remove(i.obj):Ap(i);it.length=0;for(const i of[0,1])cr(i,!1,-1),cr(i,!1,1),cr(i,!0);for(const i of An)nt.remove(i.grp);An.length=0,oh=!1,Ot=[10,10],ri=[0,0],It=0,Tn=!1,Xh=-1,ps=op.slice().sort(()=>Math.random()-.5),Jn=ps.splice(0,4),Yn=1,Ss=0,jn=!1,Qn=1.5;for(const i of ai)nt.remove(i.grp),i.el.parentNode&&i.el.parentNode.removeChild(i.el);ai.length=0,Qi=1,ar=0,es=!1,document.getElementById("msg").classList.remove("on"),Un()},spawn(i,e,t,n){const s=jh(i,e,t,n,0);return s.spawn=.001,s},damage(i,e){ci(i,e,null)},proj(i,e){const t=new R(i,0,e).project(yt);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]},fogLayers(){return Ii.layers?Ii.layers():null},poolStats(){return PS()},get atkTrace(){return wa},unitPx(){return it.filter(i=>!i.tower&&i.obj).map(i=>{const e=new xn().setFromObject(i.obj),t=_o(e);return{type:i.type,px:Math.round(t.maxy-t.miny),w:Math.round(t.maxx-t.minx)}})}};addEventListener("resize",()=>{yt.aspect=innerWidth/innerHeight,yt.updateProjectionMatrix(),At.setSize(innerWidth,innerHeight),vp()});if(Mt.has("diag")){const i=document.createElement("div");i.style.cssText="position:fixed;left:6px;top:6px;z-index:99999;background:rgba(0,0,0,.74);color:#9fe8ff;font:11px/1.4 monospace;padding:6px 8px;border-radius:6px;white-space:pre;pointer-events:none",document.body.appendChild(i),setInterval(()=>{const e=At.info.render,t=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):-1;i.textContent="fps "+(Cr||0).toFixed(1)+"  q "+_n[bt].label+"  dpr "+At.getPixelRatio()+`
tris `+Math.round(e.triangles/1e3)+"k  calls "+e.calls+`
gl lost `+(window.__glLost||0)+"  restored "+(window.__glRestored||0)+`
heap `+(t<0?"n/a":t+" MB")+"  "+(navigator.hardwareConcurrency||"?")+" cores"},500)}Xp();
