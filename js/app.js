(()=>{var kc="170",es={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$u=0,Ah=1,Ju=2;var qd=1,Qu=2,ei=3,Fn=0,qe=1,ee=2,pn=0,Rs=1,Lt=2,Ch=3,Ph=4,tf=5,Gi=100,ef=101,nf=102,sf=103,rf=104,of=200,af=201,lf=202,cf=203,_l=204,xl=205,hf=206,df=207,uf=208,ff=209,pf=210,mf=211,gf=212,_f=213,xf=214,vl=0,yl=1,Ml=2,Is=3,El=4,bl=5,Sl=6,wl=7,Yd=0,vf=1,yf=2,wi=0,Hc=1,zc=2,Gc=3,Ur=4,Mf=5,Vc=6,Wc=7;var Zd=300,Ls=301,Us=302,xr=303,Tl=304,ca=306,Ti=1e3,ii=1001,Rl=1002,Dn=1003,Ef=1004;var Xr=1005;var fn=1006,Oa=1007;var Wi=1008;var ai=1009,jd=1010,Kd=1011,vr=1012,Xc=1013,Xi=1014,si=1015,Ze=1016,qc=1017,Yc=1018,Os=1020,$d=35902,Jd=1021,Qd=1022,Pn=1023,tu=1024,eu=1025,As=1026,Ns=1027,nu=1028,Zc=1029,iu=1030,jc=1031;var Kc=1033,Ro=33776,Ao=33777,Co=33778,Po=33779,Al=35840,Cl=35841,Pl=35842,Dl=35843,Il=36196,Ll=37492,Ul=37496,Ol=37808,Nl=37809,Bl=37810,Fl=37811,kl=37812,Hl=37813,zl=37814,Gl=37815,Vl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,Do=36492,jl=36494,Kl=36495,su=36283,$l=36284,Jl=36285,Ql=36286;var Io=2300,tc=2301,Na=2302,Dh=2400,Ih=2401,Lh=2402;var bf=3200,$c=3201;var ru=0,Sf=1,Si="",Ce="srgb",Ws="srgb-linear",ha="linear",_e="srgb";var as=7680;var Uh=519,wf=512,Tf=513,Rf=514,ou=515,Af=516,Cf=517,Pf=518,Df=519,ec=35044;var Oh="300 es",ri=2e3,Lo=2001,li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,Cs=Math.PI/180,Bs=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function Jc(i,t){return(i%t+t)%t}function If(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lf(i,t,e){return i!==t?(e-i)/(t-i):0}function fr(i,t,e){return(1-e)*i+e*t}function Uf(i,t,e,n){return fr(i,t,1-Math.exp(-e*n))}function Of(i,t=1){return t-Math.abs(Jc(i,t*2)-t)}function Nf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ff(i,t){return i+Math.floor(Math.random()*(t-i+1))}function kf(i,t){return i+Math.random()*(t-i)}function Hf(i){return i*(.5-Math.random())}function zf(i){i!==void 0&&(Nh=i);let t=Nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gf(i){return i*Cs}function Vf(i){return i*Bs}function Wf(i){return(i&i-1)===0&&i!==0}function Xf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oe={DEG2RAD:Cs,RAD2DEG:Bs,generateUUID:Bn,clamp:ze,euclideanModulo:Jc,mapLinear:If,inverseLerp:Lf,lerp:fr,damp:Uf,pingpong:Of,smoothstep:Nf,smootherstep:Bf,randInt:Ff,randFloat:kf,randFloatSpread:Hf,seededRandom:zf,degToRad:Gf,radToDeg:Vf,isPowerOfTwo:Wf,ceilPowerOfTwo:Xf,floorPowerOfTwo:qf,setQuaternionFromProperEuler:Yf,normalize:ye,denormalize:Cn},Z=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],_=s[7],w=s[2],b=s[5],y=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*m+a*M+l*b,r[6]=o*p+a*_+l*y,r[1]=c*x+h*v+d*w,r[4]=c*m+h*M+d*b,r[7]=c*p+h*_+d*y,r[2]=u*x+f*v+g*w,r[5]=u*m+f*M+g*b,r[8]=u*p+f*_+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ba=new te;function au(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zf(){let i=yr("canvas");return i.style.display="block",i}var Bh={};function dr(i){i in Bh||(Bh[i]=!0,console.warn(i))}function jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Kf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $f(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fh=[.64,.33,.3,.6,.15,.06],kh=[.2126,.7152,.0722],Hh=[.3127,.329],zh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[Ws]:{primaries:Fh,whitePoint:Hh,transfer:ha,toXYZ:zh,fromXYZ:Gh,luminanceCoefficients:kh,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Fh,whitePoint:Hh,transfer:_e,toXYZ:zh,fromXYZ:Gh,luminanceCoefficients:kh,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});var ls,nc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ls===void 0&&(ls=yr("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jf=0,Uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fa(s[o].image)):r.push(Fa(s[o]))}else r=Fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qf=0,an=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=fn,o=Wi,a=Pn,l=ai,c=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Bn(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Zd;an.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,w=(p+1)/2,b=(h+u)/4,y=(d+x)/4,R=(g+m)/4;return M>_&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=y/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=R/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Uo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oo=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-a,p=l*u+c*f+h*g+d*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let w=Math.sqrt(M),b=Math.atan2(w,p*v);m=Math.sin(m*b)/w,a=Math.sin(a*b)/w}let _=a*v;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+x*_,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new T,Vh=new sn,vn=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Yr.subVectors(this.max,nr),cs.subVectors(t.a,nr),hs.subVectors(t.b,nr),ds.subVectors(t.c,nr),xi.subVectors(hs,cs),vi.subVectors(ds,hs),Oi.subVectors(cs,ds);let e=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-Oi.z,Oi.y,xi.z,0,-xi.x,vi.z,0,-vi.x,Oi.z,0,-Oi.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-Oi.y,Oi.x,0];return!Ha(e,cs,hs,ds,Yr)||(e=[1,0,0,0,1,0,0,0,1],!Ha(e,cs,hs,ds,Yr))?!1:(Zr.crossVectors(xi,vi),e=[Zr.x,Zr.y,Zr.z],Ha(e,cs,hs,ds,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Kn=[new T,new T,new T,new T,new T,new T,new T,new T],wn=new T,qr=new vn,cs=new T,hs=new T,ds=new T,xi=new T,vi=new T,Oi=new T,nr=new T,Yr=new T,Zr=new T,Ni=new T;function Ha(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ni.fromArray(i,r);let a=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=t.dot(Ni),c=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tp=new vn,ir=new T,za=new T,ci=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(za)),this.expandByPoint(ir.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new T,Ga=new T,jr=new T,yi=new T,Va=new T,Kr=new T,Wa=new T,Ri=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ga.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(Ga);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jr),a=yi.dot(this.direction),l=-yi.dot(jr),c=yi.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ga).addScaledVector(jr,u),f}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){Va.subVectors(e,t),Kr.subVectors(n,t),Wa.crossVectors(Va,Kr);let o=this.direction.dot(Wa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,t);let l=a*this.direction.dot(Kr.crossVectors(yi,Kr));if(l<0)return null;let c=a*this.direction.dot(Va.cross(yi));if(c<0||l+c>o)return null;let h=-a*yi.dot(Wa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Mi.crossVectors(n,dn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Mi.crossVectors(n,dn)),Mi.normalize(),$r.crossVectors(dn,Mi),s[0]=Mi.x,s[4]=$r.x,s[8]=dn.x,s[1]=Mi.y,s[5]=$r.y,s[9]=dn.y,s[2]=Mi.z,s[6]=$r.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],M=n[7],_=n[11],w=n[15],b=s[0],y=s[4],R=s[8],S=s[12],E=s[1],A=s[5],I=s[9],U=s[13],N=s[2],V=s[6],z=s[10],Q=s[14],Y=s[3],tt=s[7],ot=s[11],bt=s[15];return r[0]=o*b+a*E+l*N+c*Y,r[4]=o*y+a*A+l*V+c*tt,r[8]=o*R+a*I+l*z+c*ot,r[12]=o*S+a*U+l*Q+c*bt,r[1]=h*b+d*E+u*N+f*Y,r[5]=h*y+d*A+u*V+f*tt,r[9]=h*R+d*I+u*z+f*ot,r[13]=h*S+d*U+u*Q+f*bt,r[2]=g*b+x*E+m*N+p*Y,r[6]=g*y+x*A+m*V+p*tt,r[10]=g*R+x*I+m*z+p*ot,r[14]=g*S+x*U+m*Q+p*bt,r[3]=v*b+M*E+_*N+w*Y,r[7]=v*y+M*A+_*V+w*tt,r[11]=v*R+M*I+_*z+w*ot,r[15]=v*S+M*U+_*Q+w*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=d*m*c-x*u*c+x*l*f-a*m*f-d*l*p+a*u*p,M=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,_=h*x*c-g*d*c+g*a*f-o*x*f-h*a*p+o*d*p,w=g*d*l-h*x*l-g*a*u+o*x*u+h*a*m-o*d*m,b=e*v+n*M+s*_+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/b;return t[0]=v*y,t[1]=(x*u*r-d*m*r-x*s*f+n*m*f+d*s*p-n*u*p)*y,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*y,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*y,t[4]=M*y,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*y,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*y,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*y,t[8]=_*y,t[9]=(g*d*r-h*x*r-g*n*f+e*x*f+h*n*p-e*d*p)*y,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*y,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*y,t[12]=w*y,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*y,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*y,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,x=o*h,m=o*d,p=a*d,v=l*c,M=l*h,_=l*d,w=n.x,b=n.y,y=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+_)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(u+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+M)*y,s[9]=(m-v)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let c=1/r,h=1/o,d=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ri){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,g;if(a===ri)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Lo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,g,x;if(a===ri)g=(o+r)*d,x=-2*d;else if(a===Lo)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},us=new T,Tn=new Me,ep=new T(0,0,0),np=new T(1,1,1),Mi=new T,$r=new T,dn=new T,Wh=new Me,Xh=new sn,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ip=0,qh=new T,fs=new sn,Jn=new Me,Jr=new T,sr=new T,sp=new T,rp=new sn,Yh=new T(1,0,0),Zh=new T(0,1,0),jh=new T(0,0,1),Kh={type:"added"},op={type:"removed"},ps={type:"childadded",child:null},Xa={type:"childremoved",child:null},Fe=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new T,e=new kn,n=new sn,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new te}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(sr,Jr,this.up):Jn.lookAt(Jr,sr,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(Jn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new T(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new T,Qn=new T,qa=new T,ti=new T,ms=new T,gs=new T,$h=new T,Ya=new T,Za=new T,ja=new T,Ka=new we,$a=new we,Ja=new we,ni=class i{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),Qn.subVectors(n,e),qa.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(Qn),l=Rn.dot(qa),c=Qn.dot(Qn),h=Qn.dot(qa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ka.setScalar(0),$a.setScalar(0),Ja.setScalar(0),Ka.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,n),Ja.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector($a,r.y),o.addScaledVector(Ja,r.z),o}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),Qn.subVectors(t,e),Rn.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Rn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,n),gs.subVectors(r,n),Ya.subVectors(t,n);let l=ms.dot(Ya),c=gs.dot(Ya);if(l<=0&&c<=0)return e.copy(n);Za.subVectors(t,s);let h=ms.dot(Za),d=gs.dot(Za);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ms,o);ja.subVectors(t,r);let f=ms.dot(ja),g=gs.dot(ja);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(gs,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return $h.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector($h,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Jc(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qa(o,r,t+1/3),this.g=Qa(o,r,t),this.b=Qa(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ae.fromWorkingColorSpace(tn.copy(this),t),Math.round(ze(tn.r*255,0,255))*65536+Math.round(ze(tn.g*255,0,255))*256+Math.round(ze(tn.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Ce){ae.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Qr);let n=fr(Ei.h,Qr.h,e),s=fr(Ei.s,Qr.s,e),r=fr(Ei.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new lt;lt.NAMES=lu;var ap=0,Hn=class extends li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Bn(),this.name="",this.blending=Rs,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=xl,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_l&&(n.blendSrc=this.blendSrc),this.blendDst!==xl&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zt=class extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new T,to=new Z,he=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}};var No=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bo=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},lp=0,xn=new Me,tl=new Fe,_s=new T,un=new vn,rr=new vn,Xe=new T,se=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(au(t)?Bo:No)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return tl.lookAt(t),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(un.min,rr.min),un.expandByPoint(Xe),Xe.addVectors(un.max,rr.max),un.expandByPoint(Xe)):(un.expandByPoint(rr.min),un.expandByPoint(rr.max))}un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(_s.fromBufferAttribute(t,c),Xe.add(_s)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new T,l[R]=new T;let c=new T,h=new T,d=new T,u=new Z,f=new Z,g=new Z,x=new T,m=new T;function p(R,S,E){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,E),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,E),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(A),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[R].add(x),a[S].add(x),a[E].add(x),l[R].add(m),l[S].add(m),l[E].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,S=v.length;R<S;++R){let E=v[R],A=E.start,I=E.count;for(let U=A,N=A+I;U<N;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new T,_=new T,w=new T,b=new T;function y(R){w.fromBufferAttribute(s,R),b.copy(w);let S=a[R];M.copy(S),M.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(b,S);let A=_.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,A)}for(let R=0,S=v.length;R<S;++R){let E=v[R],A=E.start,I=E.count;for(let U=A,N=A+I;U<N;U+=3)y(t.getX(U+0)),y(t.getX(U+1)),y(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,d=new T;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new he(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new Me,Bi=new Ri,eo=new ci,Qh=new T,no=new T,io=new T,so=new T,el=new T,ro=new T,td=new T,oo=new T,gt=class extends Fe{constructor(t=new se,e=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(el.fromBufferAttribute(d,t),o?ro.addScaledVector(el,h):ro.addScaledVector(el.sub(e),h))}e.add(ro)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(eo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(eo,Qh)===null||Bi.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=M;_<w;_+=3){let b=a.getX(_),y=a.getX(_+1),R=a.getX(_+2);s=ao(this,p,t,n,c,h,d,b,y,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=ao(this,o,t,n,c,h,d,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=M;_<w;_+=3){let b=_,y=_+1,R=_+2;s=ao(this,p,t,n,c,h,d,b,y,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,M=m+1,_=m+2;s=ao(this,o,t,n,c,h,d,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cp(i,t,e,n,s,r,o,a){let l;if(t.side===qe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Fn,a),l===null)return null;oo.copy(a),oo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:i}}function ao(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,no),i.getVertexPosition(l,io),i.getVertexPosition(c,so);let h=cp(i,t,e,n,no,io,so,td);if(h){let d=new T;ni.getBarycoord(td,no,io,so,d),s&&(h.uv=ni.getInterpolatedAttribute(s,a,l,c,d,new Z)),r&&(h.uv1=ni.getInterpolatedAttribute(r,a,l,c,d,new Z)),o&&(h.normal=ni.getInterpolatedAttribute(o,a,l,c,d,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new T,materialIndex:0};ni.getNormal(no,io,so,u.normal),h.face=u,h.barycoord=d}return h}var hi=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function g(x,m,p,v,M,_,w,b,y,R,S){let E=_/y,A=w/R,I=_/2,U=w/2,N=b/2,V=y+1,z=R+1,Q=0,Y=0,tt=new T;for(let ot=0;ot<z;ot++){let bt=ot*A-U;for(let Xt=0;Xt<V;Xt++){let oe=Xt*E-I;tt[x]=oe*v,tt[m]=bt*M,tt[p]=N,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[p]=b>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(Xt/y),d.push(1-ot/R),Q+=1}}for(let ot=0;ot<R;ot++)for(let bt=0;bt<y;bt++){let Xt=u+bt+V*ot,oe=u+bt+V*(ot+1),J=u+(bt+1)+V*(ot+1),ut=u+(bt+1)+V*ot;l.push(Xt,oe,ut),l.push(oe,J,ut),Y+=6}a.addGroup(f,Y,S),f+=Y,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function hp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Mn={clone:Fs,merge:nn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fo=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new T,ed=new Z,nd=new Z,Ke=class extends Fo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,ed,nd),e.subVectors(nd,ed)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,vs=1,rc=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(xs,vs,t,e);s.layers=this.layers,this.add(s);let r=new Ke(xs,vs,t,e);r.layers=this.layers,this.add(r);let o=new Ke(xs,vs,t,e);o.layers=this.layers,this.add(o);let a=new Ke(xs,vs,t,e);a.layers=this.layers,this.add(a);let l=new Ke(xs,vs,t,e);l.layers=this.layers,this.add(l);let c=new Ke(xs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ko=class extends an{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oc=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ko(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:pn});r.uniforms.tEquirect.value=e;let o=new gt(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=fn),new rc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},nl=new T,fp=new T,pp=new te,An=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nl.subVectors(n,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(nl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),s=this.coplanarPoint(nl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new ci,lo=new T,Er=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,m-f,_-p).normalize(),n[1].setComponents(l+r,u+c,m+f,_+p).normalize(),n[2].setComponents(l+o,u+h,m+g,_+v).normalize(),n[3].setComponents(l-o,u-h,m-g,_-v).normalize(),n[4].setComponents(l-a,u-d,m-x,_-M).normalize(),e===ri)n[5].setComponents(l+a,u+d,m+x,_+M).normalize();else if(e===Lo)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qi=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let M=0;M<c;M++){let _=M*d-r;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let M=v+c*p,_=v+c*(p+1),w=v+1+c*(p+1),b=v+1+c*p;f.push(M,_,b),f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,Hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,p0=`struct PhysicalMaterial {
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tm=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Im=`#define LAMBERT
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
}`,Lm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,Gm=`#define TOON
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
}`,Vm=`uniform float size;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:gp,alphahash_pars_fragment:_p,alphamap_fragment:xp,alphamap_pars_fragment:vp,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:Ep,aomap_pars_fragment:bp,batching_pars_vertex:Sp,batching_vertex:wp,begin_vertex:Tp,beginnormal_vertex:Rp,bsdfs:Ap,iridescence_fragment:Cp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Up,color_fragment:Op,color_pars_fragment:Np,color_pars_vertex:Bp,color_vertex:Fp,common:kp,cube_uv_reflection_fragment:Hp,defaultnormal_vertex:zp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Vp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Kp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:l0,envmap_vertex:Jp,fog_vertex:Qp,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:o0,lights_pars_begin:a0,lights_toon_fragment:c0,lights_toon_pars_fragment:h0,lights_phong_fragment:d0,lights_phong_pars_fragment:u0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:_0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:M0,map_fragment:E0,map_pars_fragment:b0,map_particle_fragment:S0,map_particle_pars_fragment:w0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:R0,morphinstance_vertex:A0,morphcolor_vertex:C0,morphnormal_vertex:P0,morphtarget_pars_vertex:D0,morphtarget_vertex:I0,normal_fragment_begin:L0,normal_fragment_maps:U0,normal_pars_fragment:O0,normal_pars_vertex:N0,normal_vertex:B0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:G0,opaque_fragment:V0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:J0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tm,skinbase_vertex:em,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:om,tonemapping_fragment:am,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:hm,uv_pars_fragment:dm,uv_pars_vertex:um,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:_m,backgroundCube_frag:xm,cube_vert:vm,cube_frag:ym,depth_vert:Mm,depth_frag:Em,distanceRGBA_vert:bm,distanceRGBA_frag:Sm,equirect_vert:wm,equirect_frag:Tm,linedashed_vert:Rm,linedashed_frag:Am,meshbasic_vert:Cm,meshbasic_frag:Pm,meshlambert_vert:Dm,meshlambert_frag:Im,meshmatcap_vert:Lm,meshmatcap_frag:Um,meshnormal_vert:Om,meshnormal_frag:Nm,meshphong_vert:Bm,meshphong_frag:Fm,meshphysical_vert:km,meshphysical_frag:Hm,meshtoon_vert:zm,meshtoon_frag:Gm,points_vert:Vm,points_frag:Wm,shadow_vert:Xm,shadow_frag:qm,sprite_vert:Ym,sprite_frag:Zm},_t={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Nn={basic:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new lt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:nn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:nn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new lt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:nn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:nn([_t.points,_t.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:nn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:nn([_t.common,_t.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:nn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:nn([_t.sprite,_t.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:nn([_t.common,_t.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:nn([_t.lights,_t.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Nn.physical={uniforms:nn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var co={r:0,b:0,g:0},ki=new kn,jm=new Me;function Km(i,t,e,n,s,r,o){let a=new lt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1,_=g(v);_===null?p(a,l):_&&_.isColor&&(p(_,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===ca)?(h===void 0&&(h=new gt(new hi(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:Fs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(M.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(ki)),h.material.toneMapped=ae.getTransfer(_.colorSpace)!==_e,(d!==_||u!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new gt(new qi(2,2),new Ee({name:"BackgroundMaterial",uniforms:Fs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(co,cu(i)),n.buffers.color.setClear(co.r,co.g,co.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m}}function $m(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(E,A,I,U,N){let V=!1,z=d(U,I,A);r!==z&&(r=z,c(r.object)),V=f(E,U,I,N),V&&g(E,U,I,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(E,A,I,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function d(E,A,I){let U=I.wireframe===!0,N=n[E.id];N===void 0&&(N={},n[E.id]=N);let V=N[A.id];V===void 0&&(V={},N[A.id]=V);let z=V[U];return z===void 0&&(z=u(l()),V[U]=z),z}function u(E){let A=[],I=[],U=[];for(let N=0;N<e;N++)A[N]=0,I[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:U,object:E,attributes:{},index:null}}function f(E,A,I,U){let N=r.attributes,V=A.attributes,z=0,Q=I.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ot=N[Y],bt=V[Y];if(bt===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(bt=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(bt=E.instanceColor)),ot===void 0||ot.attribute!==bt||bt&&ot.data!==bt.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function g(E,A,I,U){let N={},V=A.attributes,z=0,Q=I.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ot=V[Y];ot===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(ot=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(ot=E.instanceColor));let bt={};bt.attribute=ot,ot&&ot.data&&(bt.data=ot.data),N[Y]=bt,z++}r.attributes=N,r.attributesNum=z,r.index=U}function x(){let E=r.newAttributes;for(let A=0,I=E.length;A<I;A++)E[A]=0}function m(E){p(E,0)}function p(E,A){let I=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;I[E]=1,U[E]===0&&(i.enableVertexAttribArray(E),U[E]=1),N[E]!==A&&(i.vertexAttribDivisor(E,A),N[E]=A)}function v(){let E=r.newAttributes,A=r.enabledAttributes;for(let I=0,U=A.length;I<U;I++)A[I]!==E[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function M(E,A,I,U,N,V,z){z===!0?i.vertexAttribIPointer(E,A,I,N,V):i.vertexAttribPointer(E,A,I,U,N,V)}function _(E,A,I,U){x();let N=U.attributes,V=I.getAttributes(),z=A.defaultAttributeValues;for(let Q in V){let Y=V[Q];if(Y.location>=0){let tt=N[Q];if(tt===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(tt=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(tt=E.instanceColor)),tt!==void 0){let ot=tt.normalized,bt=tt.itemSize,Xt=t.get(tt);if(Xt===void 0)continue;let oe=Xt.buffer,J=Xt.type,ut=Xt.bytesPerElement,It=J===i.INT||J===i.UNSIGNED_INT||tt.gpuType===Xc;if(tt.isInterleavedBufferAttribute){let pt=tt.data,Ht=pt.stride,jt=tt.offset;if(pt.isInstancedInterleavedBuffer){for(let qt=0;qt<Y.locationSize;qt++)p(Y.location+qt,pt.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let qt=0;qt<Y.locationSize;qt++)m(Y.location+qt);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let qt=0;qt<Y.locationSize;qt++)M(Y.location+qt,bt/Y.locationSize,J,ot,Ht*ut,(jt+bt/Y.locationSize*qt)*ut,It)}else{if(tt.isInstancedBufferAttribute){for(let pt=0;pt<Y.locationSize;pt++)p(Y.location+pt,tt.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let pt=0;pt<Y.locationSize;pt++)m(Y.location+pt);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let pt=0;pt<Y.locationSize;pt++)M(Y.location+pt,bt/Y.locationSize,J,ot,bt*ut,bt/Y.locationSize*pt*ut,It)}}else if(z!==void 0){let ot=z[Q];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(Y.location,ot);break;case 3:i.vertexAttrib3fv(Y.location,ot);break;case 4:i.vertexAttrib4fv(Y.location,ot);break;default:i.vertexAttrib1fv(Y.location,ot)}}}}v()}function w(){R();for(let E in n){let A=n[E];for(let I in A){let U=A[I];for(let N in U)h(U[N].object),delete U[N];delete A[I]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let A=n[E.id];for(let I in A){let U=A[I];for(let N in U)h(U[N].object),delete U[N];delete A[I]}delete n[E.id]}function y(E){for(let A in n){let I=n[A];if(I[E.id]===void 0)continue;let U=I[E.id];for(let N in U)h(U[N].object),delete U[N];delete I[E.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Jm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Pn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let R=y===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ai&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==si&&!R)}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:w,maxSamples:b}}function tg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new An,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,_=p.clippingState||null;l.value=_,_=h(g,u,M,f);for(let w=0;w!==M;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function eg(i){let t=new WeakMap;function e(o,a){return a===xr?o.mapping=Ls:a===Tl&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xr||a===Tl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new oc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ks=class extends Fo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ws=4,id=[.125,.215,.35,.446,.526,.582],Vi=20,il=new ks,sd=new lt,sl=null,rl=0,ol=0,al=!1,zi=(1+Math.sqrt(5))/2,ys=1/zi,rd=[new T(-zi,ys,0),new T(zi,ys,0),new T(-ys,0,zi),new T(ys,0,zi),new T(0,zi,-ys),new T(0,zi,ys),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Hs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sl,rl,ol),this._renderer.xr.enabled=al,t.scissorTest=!1,ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Ze,format:Pn,colorSpace:Ws,depthBuffer:!1},s=od(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return s}_compileMaterial(t){let e=new gt(this._lodPlanes[0],t);this._renderer.compile(e,il)}_sceneToCubeUV(t,e,n,s){let a=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(sd),h.toneMapping=wi,h.autoClear=!1;let f=new zt({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new gt(new hi,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(sd),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;ho(s,v*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ls||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ho(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,il)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rd[(s-r-1)%rd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new gt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);let p=[],v=0;for(let y=0;y<Vi;++y){let R=y/x,S=Math.exp(-R*R/2);p.push(S),y===0?v+=S:y<m&&(v+=2*S)}for(let y=0;y<p.length;y++)p[y]=p[y]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;let _=this._sizeLods[s],w=3*_*(s>M-ws?s-M+ws:0),b=4*(this._cubeSize-_);ho(e,w,b,3*_,2*_),l.setRenderTarget(e),l.render(d,il)}};function ng(i){let t=[],e=[],n=[],s=i,r=i-ws+1+id.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ws?l=id[o-i+ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let b=0;b<f;b++){let y=b%3*2/3-1,R=b>2?0:-1,S=[y,R,0,y+2/3,R,0,y+2/3,R+1,0,y,R,0,y+2/3,R+1,0,y,R+1,0];v.set(S,x*g*b),M.set(u,m*g*b);let E=[b,b,b,b,b,b];_.set(E,p*g*b)}let w=new se;w.setAttribute("position",new he(v,x)),w.setAttribute("uv",new he(M,m)),w.setAttribute("faceIndex",new he(_,p)),t.push(w),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function od(i,t,e){let n=new Ue(i,t,e);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ho(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ig(i,t,e){let n=new Float32Array(Vi),s=new T(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:pn,depthTest:!1,depthWrite:!1})}function ad(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:pn,depthTest:!1,depthWrite:!1})}function ld(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pn,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function sg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===xr||l===Tl,h=l===Ls||l===Us;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Hs(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Hs(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let M=0,_=v.length;M<_;M+=3){let w=v[M+0],b=v[M+1],y=v[M+2];u.push(w,b,b,y,y,w)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let w=M+0,b=M+1,y=M+2;u.push(w,b,b,y,y,w)}}else return;let m=new(au(u)?Bo:No)(u,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function ag(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function lg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,t,e){let n=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*w*4*d),y=new Oo(b,_,w,d);y.type=si,y.needsUpdate=!0;let R=M*4;for(let E=0;E<d;E++){let A=m[E],I=p[E],U=v[E],N=_*w*4*E;for(let V=0;V<A.count;V++){let z=V*R;f===!0&&(s.fromBufferAttribute(A,V),b[N+z+0]=s.x,b[N+z+1]=s.y,b[N+z+2]=s.z,b[N+z+3]=0),g===!0&&(s.fromBufferAttribute(I,V),b[N+z+4]=s.x,b[N+z+5]=s.y,b[N+z+6]=s.z,b[N+z+7]=0),x===!0&&(s.fromBufferAttribute(U,V),b[N+z+8]=s.x,b[N+z+9]=s.y,b[N+z+10]=s.z,b[N+z+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new Z(_,w)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function hg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ho=class extends an{constructor(t,e,n,s,r,o,a,l,c,h=As){if(h!==As&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=Xi),n===void 0&&h===Ns&&(n=Os),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Dn,this.minFilter=l!==void 0?l:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},du=new an,cd=new Ho(1,1),uu=new Oo,fu=new sc,pu=new ko,hd=[],dd=[],ud=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function Xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function da(i,t){let e=dd[t];e===void 0&&(e=new Int32Array(t),dd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),Ve(e,n)}}function gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),Ve(e,n)}}function _g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;ud.set(n),i.uniformMatrix4fv(this.addr,!1,ud),Ve(e,n)}}function xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function Tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cd.compareFunction=ou,r=cd):r=du,e.setTexture2D(t||r,s)}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fu,s)}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pu,s)}function Cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uu,s)}function Pg(i){switch(i){case 5126:return dg;case 35664:return ug;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Eg;case 36294:return bg;case 36295:return Sg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Cg}}function Dg(i,t){i.uniform1fv(this.addr,t)}function Ig(i,t){let e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function Lg(i,t){let e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ug(i,t){let e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Og(i,t){let e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ng(i,t){let e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bg(i,t){let e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fg(i,t){i.uniform1iv(this.addr,t)}function kg(i,t){i.uniform2iv(this.addr,t)}function Hg(i,t){i.uniform3iv(this.addr,t)}function zg(i,t){i.uniform4iv(this.addr,t)}function Gg(i,t){i.uniform1uiv(this.addr,t)}function Vg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function Xg(i,t){i.uniform4uiv(this.addr,t)}function qg(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||du,r[o])}function Yg(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fu,r[o])}function Zg(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||pu,r[o])}function jg(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||uu,r[o])}function Kg(i){switch(i){case 5126:return Dg;case 35664:return Ig;case 35665:return Lg;case 35666:return Ug;case 35674:return Og;case 35675:return Ng;case 35676:return Bg;case 5124:case 35670:return Fg;case 35667:case 35671:return kg;case 35668:case 35672:return Hg;case 35669:case 35673:return zg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return jg}}var ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}},lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}},cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ll=/(\w+)(\])?(\[|\.)?/g;function md(i,t){i.seq.push(t),i.map[t.id]=t}function $g(i,t,e){let n=i.name,s=n.length;for(ll.lastIndex=0;;){let r=ll.exec(n),o=ll.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){md(e,c===void 0?new ac(a,i,t):new lc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new cc(a),md(e,d)),e=d}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$g(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jg=37297,Qg=0;function t_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var _d=new te;function e_(i){ae._getMatrix(_d,ae.workingColorSpace,i);let t=`mat3( ${_d.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+t_(i.getShaderSource(t),o)}else return s}function n_(i,t){let e=e_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i_(i,t){let e;switch(t){case Hc:e="Linear";break;case zc:e="Reinhard";break;case Gc:e="Cineon";break;case Ur:e="ACESFilmic";break;case Vc:e="AgX";break;case Wc:e="Neutral";break;case Mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uo=new T;function s_(){ae.getLuminanceCoefficients(uo);let i=uo.x.toFixed(4),t=uo.y.toFixed(4),e=uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function o_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ur(i){return i!==""}function vd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(l_,h_)}var c_=new Map;function h_(i,t){let e=ie[t];if(e===void 0){let n=c_.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hc(e)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(i){return i.replace(d_,u_)}function u_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ed(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function f_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function p_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Us:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function g_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yd:t="ENVMAP_BLENDING_MULTIPLY";break;case vf:t="ENVMAP_BLENDING_MIX";break;case yf:t="ENVMAP_BLENDING_ADD";break}return t}function __(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function x_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=f_(e),c=p_(e),h=m_(e),d=g_(e),u=__(e),f=r_(e),g=o_(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),p.length>0&&(p+=`
`)):(m=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),p=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?ie.tonemapping_pars_fragment:"",e.toneMapping!==wi?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=hc(o),o=vd(o,e),o=yd(o,e),a=hc(a),a=vd(a,e),a=yd(a,e),o=Md(o),a=Md(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+m+o,_=v+p+a,w=gd(s,s.VERTEX_SHADER,M),b=gd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(w).trim(),N=s.getShaderInfoLog(b).trim(),V=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,b);else{let Q=xd(s,w,"vertex"),Y=xd(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+Q+`
`+Y)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||N==="")&&(z=!1);z&&(A.diagnostics={runnable:V,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(w),s.deleteShader(b),R=new Ds(s,x),S=a_(s,x)}let R;this.getUniforms=function(){return R===void 0&&y(this),R};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Jg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var v_=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uc(t),e.set(t,n)),n}},uc=class{constructor(t){this.id=v_++,this.code=t,this.usedTimes=0}};function y_(i,t,e,n,s,r,o){let a=new Mr,l=new dc,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,E,A,I,U){let N=I.fog,V=U.geometry,z=S.isMeshStandardMaterial?I.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),Y=Q&&Q.mapping===ca?Q.image.height:null,tt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,bt=ot!==void 0?ot.length:0,Xt=0;V.morphAttributes.position!==void 0&&(Xt=1),V.morphAttributes.normal!==void 0&&(Xt=2),V.morphAttributes.color!==void 0&&(Xt=3);let oe,J,ut,It;if(tt){let ve=Nn[tt];oe=ve.vertexShader,J=ve.fragmentShader}else oe=S.vertexShader,J=S.fragmentShader,l.update(S),ut=l.getVertexShaderID(S),It=l.getFragmentShaderID(S);let pt=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),jt=U.isInstancedMesh===!0,qt=U.isBatchedMesh===!0,ce=!!S.map,nt=!!S.matcap,dt=!!Q,L=!!S.aoMap,Ft=!!S.lightMap,st=!!S.bumpMap,At=!!S.normalMap,mt=!!S.displacementMap,Vt=!!S.emissiveMap,Tt=!!S.metalnessMap,D=!!S.roughnessMap,C=S.anisotropy>0,W=S.clearcoat>0,K=S.dispersion>0,it=S.iridescence>0,$=S.sheen>0,Ut=S.transmission>0,xt=C&&!!S.anisotropyMap,Rt=W&&!!S.clearcoatMap,re=W&&!!S.clearcoatNormalMap,at=W&&!!S.clearcoatRoughnessMap,Ct=it&&!!S.iridescenceMap,Wt=it&&!!S.iridescenceThicknessMap,Yt=$&&!!S.sheenColorMap,Pt=$&&!!S.sheenRoughnessMap,le=!!S.specularMap,ne=!!S.specularColorMap,Re=!!S.specularIntensityMap,B=Ut&&!!S.transmissionMap,yt=Ut&&!!S.thicknessMap,j=!!S.gradientMap,et=!!S.alphaMap,St=S.alphaTest>0,Mt=!!S.alphaHash,Jt=!!S.extensions,Be=wi;S.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Be=i.toneMapping);let Je={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:J,defines:S.defines,customVertexShaderID:ut,customFragmentShaderID:It,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:qt,batchingColor:qt&&U._colorsTexture!==null,instancing:jt,instancingColor:jt&&U.instanceColor!==null,instancingMorph:jt&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ws,alphaToCoverage:!!S.alphaToCoverage,map:ce,matcap:nt,envMap:dt,envMapMode:dt&&Q.mapping,envMapCubeUVHeight:Y,aoMap:L,lightMap:Ft,bumpMap:st,normalMap:At,displacementMap:u&&mt,emissiveMap:Vt,normalMapObjectSpace:At&&S.normalMapType===Sf,normalMapTangentSpace:At&&S.normalMapType===ru,metalnessMap:Tt,roughnessMap:D,anisotropy:C,anisotropyMap:xt,clearcoat:W,clearcoatMap:Rt,clearcoatNormalMap:re,clearcoatRoughnessMap:at,dispersion:K,iridescence:it,iridescenceMap:Ct,iridescenceThicknessMap:Wt,sheen:$,sheenColorMap:Yt,sheenRoughnessMap:Pt,specularMap:le,specularColorMap:ne,specularIntensityMap:Re,transmission:Ut,transmissionMap:B,thicknessMap:yt,gradientMap:j,opaque:S.transparent===!1&&S.blending===Rs&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:Mt,combine:S.combine,mapUv:ce&&x(S.map.channel),aoMapUv:L&&x(S.aoMap.channel),lightMapUv:Ft&&x(S.lightMap.channel),bumpMapUv:st&&x(S.bumpMap.channel),normalMapUv:At&&x(S.normalMap.channel),displacementMapUv:mt&&x(S.displacementMap.channel),emissiveMapUv:Vt&&x(S.emissiveMap.channel),metalnessMapUv:Tt&&x(S.metalnessMap.channel),roughnessMapUv:D&&x(S.roughnessMap.channel),anisotropyMapUv:xt&&x(S.anisotropyMap.channel),clearcoatMapUv:Rt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(S.sheenRoughnessMap.channel),specularMapUv:le&&x(S.specularMap.channel),specularColorMapUv:ne&&x(S.specularColorMap.channel),specularIntensityMapUv:Re&&x(S.specularIntensityMap.channel),transmissionMapUv:B&&x(S.transmissionMap.channel),thicknessMapUv:yt&&x(S.thicknessMap.channel),alphaMapUv:et&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(At||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(ce||et),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ht,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Xt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:ce&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:Vt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ee,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Jt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&S.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function p(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)E.push(A),E.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(v(E,S),M(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function v(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function M(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let E=g[S.type],A;if(E){let I=Nn[E];A=Mn.clone(I.uniforms)}else A=S.uniforms;return A}function w(S,E){let A;for(let I=0,U=h.length;I<U;I++){let N=h[I];if(N.cacheKey===E){A=N,++A.usedTimes;break}}return A===void 0&&(A=new x_(i,E,S,r),h.push(A)),A}function b(S){if(--S.usedTimes===0){let E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function y(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:y,programs:h,dispose:R}}function M_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function E_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,x,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||E_),n.length>1&&n.sort(u||bd),s.length>1&&s.sort(u||bd)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function b_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Sd,i.set(n,[o])):s>=r.length?(o=new Sd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function S_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new lt};break;case"SpotLight":e={position:new T,direction:new T,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":e={color:new lt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function w_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var T_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A_(i){let t=new S_,e=w_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);let s=new T,r=new Me,o=new Me;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,w=0,b=0,y=0;c.sort(R_);for(let S=0,E=c.length;S<E;S++){let A=c[S],I=A.color,U=A.intensity,N=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*U,d+=I.g*U,u+=I.b*U;else if(A.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(A.sh.coefficients[z],U);y++}else if(A.isDirectionalLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Q=A.shadow,Y=e.get(A);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=A.shadow.matrix,v++}n.directional[f]=z,f++}else if(A.isSpotLight){let z=t.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(I).multiplyScalar(U),z.distance=N,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,n.spot[x]=z;let Q=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,Q.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[x]=Q.matrix,A.castShadow){let Y=e.get(A);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=V,_++}x++}else if(A.isRectAreaLight){let z=t.get(A);z.color.copy(I).multiplyScalar(U),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=z,m++}else if(A.isPointLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){let Q=A.shadow,Y=e.get(A);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=z,g++}else if(A.isHemisphereLight){let z=t.get(A);z.skyColor.copy(A.color).multiplyScalar(U),z.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==y)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=y,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=y,n.version=T_++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let M=c[p];if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function wd(i){let t=new A_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function C_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wd(i),t.set(s,[a])):r>=o.length?(a=new wd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var br=class extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`;function I_(i,t,e){let n=new Er,s=new Z,r=new Z,o=new we,a=new br({depthPacking:$c}),l=new fc,c={},h=e.maxTextureSize,d={[Fn]:qe,[qe]:Fn,[ee]:ee},u=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:P_,fragmentShader:D_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new se;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let p=this.type;this.render=function(b,y,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=i.getRenderTarget(),E=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(pn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==ei&&this.type===ei,N=p===ei&&this.type!==ei;for(let V=0,z=b.length;V<z;V++){let Q=b[V],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let tt=Y.getFrameExtents();if(s.multiply(tt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,Y.mapSize.y=r.y)),Y.map===null||U===!0||N===!0){let bt=this.type!==ei?{minFilter:Dn,magFilter:Dn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ue(s.x,s.y,bt),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let ot=Y.getViewportCount();for(let bt=0;bt<ot;bt++){let Xt=Y.getViewport(bt);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),I.viewport(o),Y.updateMatrices(Q,bt),n=Y.getFrustum(),_(y,R,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===ei&&v(Y,R),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,E,A)};function v(b,y){let R=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ue(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,R,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,R,f,x,null)}function M(b,y,R,S){let E=null,A=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)E=A;else if(E=R.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){let I=E.uuid,U=y.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let V=N[U];V===void 0&&(V=E.clone(),N[U]=V,y.addEventListener("dispose",w)),E=V}if(E.visible=y.visible,E.wireframe=y.wireframe,S===ei?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:d[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=i.properties.get(E);I.light=R}return E}function _(b,y,R,S,E){if(b.visible===!1)return;if(b.layers.test(y.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===ei)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let U=t.update(b),N=b.material;if(Array.isArray(N)){let V=U.groups;for(let z=0,Q=V.length;z<Q;z++){let Y=V[z],tt=N[Y.materialIndex];if(tt&&tt.visible){let ot=M(b,tt,S,E);b.onBeforeShadow(i,b,y,R,U,ot,Y),i.renderBufferDirect(R,null,U,ot,b,Y),b.onAfterShadow(i,b,y,R,U,ot,Y)}}}else if(N.visible){let V=M(b,N,S,E);b.onBeforeShadow(i,b,y,R,U,V,null),i.renderBufferDirect(R,null,U,V,b,null),b.onAfterShadow(i,b,y,R,U,V,null)}}let I=b.children;for(let U=0,N=I.length;U<N;U++)_(I[U],y,R,S,E)}function w(b){b.target.removeEventListener("dispose",w);for(let R in c){let S=c[R],E=b.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var L_={[vl]:yl,[Ml]:Sl,[El]:wl,[Is]:bl,[yl]:vl,[Sl]:Ml,[wl]:El,[bl]:Is};function U_(i,t){function e(){let B=!1,yt=new we,j=null,et=new we(0,0,0,0);return{setMask:function(St){j!==St&&!B&&(i.colorMask(St,St,St,St),j=St)},setLocked:function(St){B=St},setClear:function(St,Mt,Jt,Be,Je){Je===!0&&(St*=Be,Mt*=Be,Jt*=Be),yt.set(St,Mt,Jt,Be),et.equals(yt)===!1&&(i.clearColor(St,Mt,Jt,Be),et.copy(yt))},reset:function(){B=!1,j=null,et.set(-1,0,0,0)}}}function n(){let B=!1,yt=!1,j=null,et=null,St=null;return{setReversed:function(Mt){if(yt!==Mt){let Jt=t.get("EXT_clip_control");yt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let Be=St;St=null,this.setClear(Be)}yt=Mt},getReversed:function(){return yt},setTest:function(Mt){Mt?pt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(Mt){j!==Mt&&!B&&(i.depthMask(Mt),j=Mt)},setFunc:function(Mt){if(yt&&(Mt=L_[Mt]),et!==Mt){switch(Mt){case vl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=Mt}},setLocked:function(Mt){B=Mt},setClear:function(Mt){St!==Mt&&(yt&&(Mt=1-Mt),i.clearDepth(Mt),St=Mt)},reset:function(){B=!1,j=null,et=null,St=null,yt=!1}}}function s(){let B=!1,yt=null,j=null,et=null,St=null,Mt=null,Jt=null,Be=null,Je=null;return{setTest:function(ve){B||(ve?pt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(ve){yt!==ve&&!B&&(i.stencilMask(ve),yt=ve)},setFunc:function(ve,bn,Zn){(j!==ve||et!==bn||St!==Zn)&&(i.stencilFunc(ve,bn,Zn),j=ve,et=bn,St=Zn)},setOp:function(ve,bn,Zn){(Mt!==ve||Jt!==bn||Be!==Zn)&&(i.stencilOp(ve,bn,Zn),Mt=ve,Jt=bn,Be=Zn)},setLocked:function(ve){B=ve},setClear:function(ve){Je!==ve&&(i.clearStencil(ve),Je=ve)},reset:function(){B=!1,yt=null,j=null,et=null,St=null,Mt=null,Jt=null,Be=null,Je=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,w=null,b=null,y=new lt(0,0,0),R=0,S=!1,E=null,A=null,I=null,U=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=Q>=2);let tt=null,ot={},bt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),oe=new we().fromArray(bt),J=new we().fromArray(Xt);function ut(B,yt,j,et){let St=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(B,Mt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<j;Jt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(yt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Mt}let It={};It[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Is),st(!1),At(Ah),pt(i.CULL_FACE),L(pn);function pt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Ht(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function jt(B,yt){return d[B]!==yt?(i.bindFramebuffer(B,yt),d[B]=yt,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=yt),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function qt(B,yt){let j=f,et=!1;if(B){j=u.get(yt),j===void 0&&(j=[],u.set(yt,j));let St=B.textures;if(j.length!==St.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Jt=St.length;Mt<Jt;Mt++)j[Mt]=i.COLOR_ATTACHMENT0+Mt;j.length=St.length,et=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,et=!0);et&&i.drawBuffers(j)}function ce(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let nt={[Gi]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};nt[sf]=i.MIN,nt[rf]=i.MAX;let dt={[of]:i.ZERO,[af]:i.ONE,[lf]:i.SRC_COLOR,[_l]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[hf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function L(B,yt,j,et,St,Mt,Jt,Be,Je,ve){if(B===pn){x===!0&&(Ht(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),B!==tf){if(B!==m||ve!==S){if((p!==Gi||_!==Gi)&&(i.blendEquation(i.FUNC_ADD),p=Gi,_=Gi),ve)switch(B){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lt:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,M=null,w=null,b=null,y.set(0,0,0),R=0,m=B,S=ve}return}St=St||yt,Mt=Mt||j,Jt=Jt||et,(yt!==p||St!==_)&&(i.blendEquationSeparate(nt[yt],nt[St]),p=yt,_=St),(j!==v||et!==M||Mt!==w||Jt!==b)&&(i.blendFuncSeparate(dt[j],dt[et],dt[Mt],dt[Jt]),v=j,M=et,w=Mt,b=Jt),(Be.equals(y)===!1||Je!==R)&&(i.blendColor(Be.r,Be.g,Be.b,Je),y.copy(Be),R=Je),m=B,S=!1}function Ft(B,yt){B.side===ee?Ht(i.CULL_FACE):pt(i.CULL_FACE);let j=B.side===qe;yt&&(j=!j),st(j),B.blending===Rs&&B.transparent===!1?L(pn):L(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let et=B.stencilWrite;a.setTest(et),et&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Vt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(B){E!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),E=B)}function At(B){B!==$u?(pt(i.CULL_FACE),B!==A&&(B===Ah?i.cullFace(i.BACK):B===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),A=B}function mt(B){B!==I&&(z&&i.lineWidth(B),I=B)}function Vt(B,yt,j){B?(pt(i.POLYGON_OFFSET_FILL),(U!==yt||N!==j)&&(i.polygonOffset(yt,j),U=yt,N=j)):Ht(i.POLYGON_OFFSET_FILL)}function Tt(B){B?pt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function D(B){B===void 0&&(B=i.TEXTURE0+V-1),tt!==B&&(i.activeTexture(B),tt=B)}function C(B,yt,j){j===void 0&&(tt===null?j=i.TEXTURE0+V-1:j=tt);let et=ot[j];et===void 0&&(et={type:void 0,texture:void 0},ot[j]=et),(et.type!==B||et.texture!==yt)&&(tt!==j&&(i.activeTexture(j),tt=j),i.bindTexture(B,yt||It[B]),et.type=B,et.texture=yt)}function W(){let B=ot[tt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Yt(B){oe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),oe.copy(B))}function Pt(B){J.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function le(B,yt){let j=c.get(yt);j===void 0&&(j=new WeakMap,c.set(yt,j));let et=j.get(B);et===void 0&&(et=i.getUniformBlockIndex(yt,B.name),j.set(B,et))}function ne(B,yt){let et=c.get(yt).get(B);l.get(yt)!==et&&(i.uniformBlockBinding(yt,et,B.__bindingPointIndex),l.set(yt,et))}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,ot={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,w=null,b=null,y=new lt(0,0,0),R=0,S=!1,E=null,A=null,I=null,U=null,N=null,oe.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Ht,bindFramebuffer:jt,drawBuffers:qt,useProgram:ce,setBlending:L,setMaterial:Ft,setFlipSided:st,setCullFace:At,setLineWidth:mt,setPolygonOffset:Vt,setScissorTest:Tt,activeTexture:D,bindTexture:C,unbindTexture:W,compressedTexImage2D:K,compressedTexImage3D:it,texImage2D:Ct,texImage3D:Wt,updateUBOMapping:le,uniformBlockBinding:ne,texStorage2D:re,texStorage3D:at,texSubImage2D:$,texSubImage3D:Ut,compressedTexSubImage2D:xt,compressedTexSubImage3D:Rt,scissor:Yt,viewport:Pt,reset:Re}}function Td(i,t,e,n){let s=O_(n);switch(e){case Jd:return i*t;case tu:return i*t;case eu:return i*t*2;case nu:return i*t/s.components*s.byteLength;case Zc:return i*t/s.components*s.byteLength;case iu:return i*t*2/s.components*s.byteLength;case jc:return i*t*2/s.components*s.byteLength;case Qd:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Kc:return i*t*4/s.components*s.byteLength;case Ro:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Al:case Pl:return Math.max(i,8)*Math.max(t,8)/2;case Il:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Do:case jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case su:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O_(i){switch(i){case ai:case jd:return{byteLength:1,components:1};case vr:case Kd:case Ze:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Xi:case Xc:case si:return{byteLength:4,components:1};case $d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function N_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Z,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,C){return f?new OffscreenCanvas(D,C):yr("canvas")}function x(D,C,W){let K=1,it=Tt(D);if((it.width>W||it.height>W)&&(K=W/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let $=Math.floor(K*it.width),Ut=Math.floor(K*it.height);d===void 0&&(d=g($,Ut));let xt=C?g($,Ut):d;return xt.width=$,xt.height=Ut,xt.getContext("2d").drawImage(D,0,0,$,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+$+"x"+Ut+")."),xt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,C,W,K,it=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $=C;if(C===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8)),C===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),C===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8)),C===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),C===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),C===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),C===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),C===i.RGBA){let Ut=it?ha:ae.getTransfer(K);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=Ut===_e?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(D,C){let W;return D?C===null||C===Xi||C===Os?W=i.DEPTH24_STENCIL8:C===si?W=i.DEPTH32F_STENCIL8:C===vr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Xi||C===Os?W=i.DEPTH_COMPONENT24:C===si?W=i.DEPTH_COMPONENT32F:C===vr&&(W=i.DEPTH_COMPONENT16),W}function w(D,C){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Dn&&D.minFilter!==fn?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function b(D){let C=D.target;C.removeEventListener("dispose",b),R(C),C.isVideoTexture&&h.delete(C)}function y(D){let C=D.target;C.removeEventListener("dispose",y),E(C)}function R(D){let C=n.get(D);if(C.__webglInit===void 0)return;let W=D.source,K=u.get(W);if(K){let it=K[C.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(D),Object.keys(K).length===0&&u.delete(W)}n.remove(D)}function S(D){let C=n.get(D);i.deleteTexture(C.__webglTexture);let W=D.source,K=u.get(W);delete K[C.__cacheKey],o.memory.textures--}function E(D){let C=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(C.__webglFramebuffer[K]))for(let it=0;it<C.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(C.__webglFramebuffer[K][it]);else i.deleteFramebuffer(C.__webglFramebuffer[K]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[K])}else{if(Array.isArray(C.__webglFramebuffer))for(let K=0;K<C.__webglFramebuffer.length;K++)i.deleteFramebuffer(C.__webglFramebuffer[K]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let K=0;K<C.__webglColorRenderbuffer.length;K++)C.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[K]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let W=D.textures;for(let K=0,it=W.length;K<it;K++){let $=n.get(W[K]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(W[K])}n.remove(D)}let A=0;function I(){A=0}function U(){let D=A;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),A+=1,D}function N(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function V(D,C){let W=n.get(D);if(D.isVideoTexture&&mt(D),D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){let K=D.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,D,C);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+C)}function z(D,C){let W=n.get(D);if(D.version>0&&W.__version!==D.version){J(W,D,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+C)}function Q(D,C){let W=n.get(D);if(D.version>0&&W.__version!==D.version){J(W,D,C);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+C)}function Y(D,C){let W=n.get(D);if(D.version>0&&W.__version!==D.version){ut(W,D,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+C)}let tt={[Ti]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},ot={[Dn]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Oa]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},bt={[wf]:i.NEVER,[Df]:i.ALWAYS,[Tf]:i.LESS,[ou]:i.LEQUAL,[Rf]:i.EQUAL,[Pf]:i.GEQUAL,[Af]:i.GREATER,[Cf]:i.NOTEQUAL};function Xt(D,C){if(C.type===si&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===fn||C.magFilter===Oa||C.magFilter===Xr||C.magFilter===Wi||C.minFilter===fn||C.minFilter===Oa||C.minFilter===Xr||C.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,tt[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,tt[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,tt[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ot[C.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ot[C.minFilter]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,bt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Dn||C.minFilter!==Xr&&C.minFilter!==Wi||C.type===si&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function oe(D,C){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",b));let K=C.source,it=u.get(K);it===void 0&&(it={},u.set(K,it));let $=N(C);if($!==D.__cacheKey){it[$]===void 0&&(it[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[$].usedTimes++;let Ut=it[D.__cacheKey];Ut!==void 0&&(it[D.__cacheKey].usedTimes--,Ut.usedTimes===0&&S(C)),D.__cacheKey=$,D.__webglTexture=it[$].texture}return W}function J(D,C,W){let K=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(K=i.TEXTURE_3D);let it=oe(D,C),$=C.source;e.bindTexture(K,D.__webglTexture,i.TEXTURE0+W);let Ut=n.get($);if($.version!==Ut.__version||it===!0){e.activeTexture(i.TEXTURE0+W);let xt=ae.getPrimaries(ae.workingColorSpace),Rt=C.colorSpace===Si?null:ae.getPrimaries(C.colorSpace),re=C.colorSpace===Si||xt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let at=x(C.image,!1,s.maxTextureSize);at=Vt(C,at);let Ct=r.convert(C.format,C.colorSpace),Wt=r.convert(C.type),Yt=M(C.internalFormat,Ct,Wt,C.colorSpace,C.isVideoTexture);Xt(K,C);let Pt,le=C.mipmaps,ne=C.isVideoTexture!==!0,Re=Ut.__version===void 0||it===!0,B=$.dataReady,yt=w(C,at);if(C.isDepthTexture)Yt=_(C.format===Ns,C.type),Re&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Yt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Yt,at.width,at.height,0,Ct,Wt,null));else if(C.isDataTexture)if(le.length>0){ne&&Re&&e.texStorage2D(i.TEXTURE_2D,yt,Yt,le[0].width,le[0].height);for(let j=0,et=le.length;j<et;j++)Pt=le[j],ne?B&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Pt.width,Pt.height,Ct,Wt,Pt.data):e.texImage2D(i.TEXTURE_2D,j,Yt,Pt.width,Pt.height,0,Ct,Wt,Pt.data);C.generateMipmaps=!1}else ne?(Re&&e.texStorage2D(i.TEXTURE_2D,yt,Yt,at.width,at.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Ct,Wt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Yt,at.width,at.height,0,Ct,Wt,at.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ne&&Re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Yt,le[0].width,le[0].height,at.depth);for(let j=0,et=le.length;j<et;j++)if(Pt=le[j],C.format!==Pn)if(Ct!==null)if(ne){if(B)if(C.layerUpdates.size>0){let St=Td(Pt.width,Pt.height,C.format,C.type);for(let Mt of C.layerUpdates){let Jt=Pt.data.subarray(Mt*St/Pt.data.BYTES_PER_ELEMENT,(Mt+1)*St/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Mt,Pt.width,Pt.height,1,Ct,Jt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Pt.width,Pt.height,at.depth,Ct,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Yt,Pt.width,Pt.height,at.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Pt.width,Pt.height,at.depth,Ct,Wt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Yt,Pt.width,Pt.height,at.depth,0,Ct,Wt,Pt.data)}else{ne&&Re&&e.texStorage2D(i.TEXTURE_2D,yt,Yt,le[0].width,le[0].height);for(let j=0,et=le.length;j<et;j++)Pt=le[j],C.format!==Pn?Ct!==null?ne?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Pt.width,Pt.height,Ct,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Yt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?B&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Pt.width,Pt.height,Ct,Wt,Pt.data):e.texImage2D(i.TEXTURE_2D,j,Yt,Pt.width,Pt.height,0,Ct,Wt,Pt.data)}else if(C.isDataArrayTexture)if(ne){if(Re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Yt,at.width,at.height,at.depth),B)if(C.layerUpdates.size>0){let j=Td(at.width,at.height,C.format,C.type);for(let et of C.layerUpdates){let St=at.data.subarray(et*j/at.data.BYTES_PER_ELEMENT,(et+1)*j/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,Ct,Wt,St)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Ct,Wt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Yt,at.width,at.height,at.depth,0,Ct,Wt,at.data);else if(C.isData3DTexture)ne?(Re&&e.texStorage3D(i.TEXTURE_3D,yt,Yt,at.width,at.height,at.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Ct,Wt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Yt,at.width,at.height,at.depth,0,Ct,Wt,at.data);else if(C.isFramebufferTexture){if(Re)if(ne)e.texStorage2D(i.TEXTURE_2D,yt,Yt,at.width,at.height);else{let j=at.width,et=at.height;for(let St=0;St<yt;St++)e.texImage2D(i.TEXTURE_2D,St,Yt,j,et,0,Ct,Wt,null),j>>=1,et>>=1}}else if(le.length>0){if(ne&&Re){let j=Tt(le[0]);e.texStorage2D(i.TEXTURE_2D,yt,Yt,j.width,j.height)}for(let j=0,et=le.length;j<et;j++)Pt=le[j],ne?B&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Ct,Wt,Pt):e.texImage2D(i.TEXTURE_2D,j,Yt,Ct,Wt,Pt);C.generateMipmaps=!1}else if(ne){if(Re){let j=Tt(at);e.texStorage2D(i.TEXTURE_2D,yt,Yt,j.width,j.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Wt,at)}else e.texImage2D(i.TEXTURE_2D,0,Yt,Ct,Wt,at);m(C)&&p(K),Ut.__version=$.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ut(D,C,W){if(C.image.length!==6)return;let K=oe(D,C),it=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+W);let $=n.get(it);if(it.version!==$.__version||K===!0){e.activeTexture(i.TEXTURE0+W);let Ut=ae.getPrimaries(ae.workingColorSpace),xt=C.colorSpace===Si?null:ae.getPrimaries(C.colorSpace),Rt=C.colorSpace===Si||Ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let re=C.isCompressedTexture||C.image[0].isCompressedTexture,at=C.image[0]&&C.image[0].isDataTexture,Ct=[];for(let et=0;et<6;et++)!re&&!at?Ct[et]=x(C.image[et],!0,s.maxCubemapSize):Ct[et]=at?C.image[et].image:C.image[et],Ct[et]=Vt(C,Ct[et]);let Wt=Ct[0],Yt=r.convert(C.format,C.colorSpace),Pt=r.convert(C.type),le=M(C.internalFormat,Yt,Pt,C.colorSpace),ne=C.isVideoTexture!==!0,Re=$.__version===void 0||K===!0,B=it.dataReady,yt=w(C,Wt);Xt(i.TEXTURE_CUBE_MAP,C);let j;if(re){ne&&Re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,le,Wt.width,Wt.height);for(let et=0;et<6;et++){j=Ct[et].mipmaps;for(let St=0;St<j.length;St++){let Mt=j[St];C.format!==Pn?Yt!==null?ne?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,Mt.width,Mt.height,Yt,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,le,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,Mt.width,Mt.height,Yt,Pt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,le,Mt.width,Mt.height,0,Yt,Pt,Mt.data)}}}else{if(j=C.mipmaps,ne&&Re){j.length>0&&yt++;let et=Tt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,le,et.width,et.height)}for(let et=0;et<6;et++)if(at){ne?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct[et].width,Ct[et].height,Yt,Pt,Ct[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,le,Ct[et].width,Ct[et].height,0,Yt,Pt,Ct[et].data);for(let St=0;St<j.length;St++){let Jt=j[St].image[et].image;ne?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Jt.width,Jt.height,Yt,Pt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,le,Jt.width,Jt.height,0,Yt,Pt,Jt.data)}}else{ne?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Yt,Pt,Ct[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,le,Yt,Pt,Ct[et]);for(let St=0;St<j.length;St++){let Mt=j[St];ne?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Yt,Pt,Mt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,le,Yt,Pt,Mt.image[et])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),$.__version=it.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function It(D,C,W,K,it,$){let Ut=r.convert(W.format,W.colorSpace),xt=r.convert(W.type),Rt=M(W.internalFormat,Ut,xt,W.colorSpace),re=n.get(C),at=n.get(W);if(at.__renderTarget=C,!re.__hasExternalTextures){let Ct=Math.max(1,C.width>>$),Wt=Math.max(1,C.height>>$);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,$,Rt,Ct,Wt,C.depth,0,Ut,xt,null):e.texImage2D(it,$,Rt,Ct,Wt,0,Ut,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),At(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,it,at.__webglTexture,0,st(C)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,it,at.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(D,C,W){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){let K=C.depthTexture,it=K&&K.isDepthTexture?K.type:null,$=_(C.stencilBuffer,it),Ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=st(C);At(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,$,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,$,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,$,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,D)}else{let K=C.textures;for(let it=0;it<K.length;it++){let $=K[it],Ut=r.convert($.format,$.colorSpace),xt=r.convert($.type),Rt=M($.internalFormat,Ut,xt,$.colorSpace),re=st(C);W&&At(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Rt,C.width,C.height):At(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Rt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(C.depthTexture);K.__renderTarget=C,(!K.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);let it=K.__webglTexture,$=st(C);if(C.depthTexture.format===As)At(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(C.depthTexture.format===Ns)At(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function jt(D){let C=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let K=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),K){let it=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),C.__depthDisposeCallback=it}C.__boundDepthTexture=K}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ht(C.__webglFramebuffer,D)}else if(W){C.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[K]),C.__webglDepthbuffer[K]===void 0)C.__webglDepthbuffer[K]=i.createRenderbuffer(),pt(C.__webglDepthbuffer[K],D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),pt(C.__webglDepthbuffer,D,!1);else{let K=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(D,C,W){let K=n.get(D);C!==void 0&&It(K.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&jt(D)}function ce(D){let C=D.texture,W=n.get(D),K=n.get(C);D.addEventListener("dispose",y);let it=D.textures,$=D.isWebGLCubeRenderTarget===!0,Ut=it.length>1;if(Ut||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=C.version,o.memory.textures++),$){W.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[xt]=[];for(let Rt=0;Rt<C.mipmaps.length;Rt++)W.__webglFramebuffer[xt][Rt]=i.createFramebuffer()}else W.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let xt=0;xt<C.mipmaps.length;xt++)W.__webglFramebuffer[xt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let xt=0,Rt=it.length;xt<Rt;xt++){let re=n.get(it[xt]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&At(D)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let xt=0;xt<it.length;xt++){let Rt=it[xt];W.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[xt]);let re=r.convert(Rt.format,Rt.colorSpace),at=r.convert(Rt.type),Ct=M(Rt.internalFormat,re,at,Rt.colorSpace,D.isXRRenderTarget===!0),Wt=st(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Ct,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,W.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,C);for(let xt=0;xt<6;xt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Rt=0;Rt<C.mipmaps.length;Rt++)It(W.__webglFramebuffer[xt][Rt],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Rt);else It(W.__webglFramebuffer[xt],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let xt=0,Rt=it.length;xt<Rt;xt++){let re=it[xt],at=n.get(re);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Xt(i.TEXTURE_2D,re),It(W.__webglFramebuffer,D,re,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(re)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,K.__webglTexture),Xt(xt,C),C.mipmaps&&C.mipmaps.length>0)for(let Rt=0;Rt<C.mipmaps.length;Rt++)It(W.__webglFramebuffer[Rt],D,C,i.COLOR_ATTACHMENT0,xt,Rt);else It(W.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,xt,0);m(C)&&p(xt),e.unbindTexture()}D.depthBuffer&&jt(D)}function nt(D){let C=D.textures;for(let W=0,K=C.length;W<K;W++){let it=C[W];if(m(it)){let $=v(D),Ut=n.get(it).__webglTexture;e.bindTexture($,Ut),p($),e.unbindTexture()}}}let dt=[],L=[];function Ft(D){if(D.samples>0){if(At(D)===!1){let C=D.textures,W=D.width,K=D.height,it=i.COLOR_BUFFER_BIT,$=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(D),xt=C.length>1;if(xt)for(let Rt=0;Rt<C.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Rt=0;Rt<C.length;Rt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Rt]);let re=n.get(C[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,it,i.NEAREST),l===!0&&(dt.length=0,L.length=0,dt.push(i.COLOR_ATTACHMENT0+Rt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(dt.push($),L.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Rt=0;Rt<C.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Rt]);let re=n.get(C[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function st(D){return Math.min(s.maxSamples,D.samples)}function At(D){let C=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function mt(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function Vt(D,C){let W=D.colorSpace,K=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Ws&&W!==Si&&(ae.getTransfer(W)===_e?(K!==Pn||it!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function Tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=Q,this.setTextureCube=Y,this.rebindTextures=qt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=At}function B_(i,t){function e(n,s=Si){let r,o=ae.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$d)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jd)return i.BYTE;if(n===Kd)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Xc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Ze)return i.HALF_FLOAT;if(n===Jd)return i.ALPHA;if(n===Qd)return i.RGB;if(n===Pn)return i.RGBA;if(n===tu)return i.LUMINANCE;if(n===eu)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===nu)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===iu)return i.RG;if(n===jc)return i.RG_INTEGER;if(n===Kc)return i.RGBA_INTEGER;if(n===Ro||n===Ao||n===Co||n===Po)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Cl||n===Pl||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ll)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ol||n===Nl||n===Bl||n===Fl||n===kl||n===Hl||n===zl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===jl||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===su||n===$l||n===Jl||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pc=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ct=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},F_={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`,mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:k_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gt(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gc=class extends li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=new mc,m=e.getContextAttributes(),p=null,v=null,M=[],_=[],w=new Z,b=null,y=new Ke;y.viewport=new we;let R=new Ke;R.viewport=new we;let S=[y,R],E=new pc,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ut=M[J];return ut===void 0&&(ut=new pr,M[J]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(J){let ut=M[J];return ut===void 0&&(ut=new pr,M[J]=ut),ut.getGripSpace()},this.getHand=function(J){let ut=M[J];return ut===void 0&&(ut=new pr,M[J]=ut),ut.getHandSpace()};function U(J){let ut=_.indexOf(J.inputSource);if(ut===-1)return;let It=M[ut];It!==void 0&&(It.update(J.inputSource,J.frame,c||o),It.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let J=0;J<M.length;J++){let ut=_[J];ut!==null&&(_[J]=null,M[J].disconnect(ut))}A=null,I=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,v=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ue(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ut=null,It=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?Ns:As,It=m.stencil?Os:Xi);let Ht={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Ue(u.textureWidth,u.textureHeight,{format:Pn,type:ai,depthTexture:new Ho(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(J){for(let ut=0;ut<J.removed.length;ut++){let It=J.removed[ut],pt=_.indexOf(It);pt>=0&&(_[pt]=null,M[pt].disconnect(It))}for(let ut=0;ut<J.added.length;ut++){let It=J.added[ut],pt=_.indexOf(It);if(pt===-1){for(let jt=0;jt<M.length;jt++)if(jt>=_.length){_.push(It),pt=jt;break}else if(_[jt]===null){_[jt]=It,pt=jt;break}if(pt===-1)break}let Ht=M[pt];Ht&&Ht.connect(It)}}let z=new T,Q=new T;function Y(J,ut,It){z.setFromMatrixPosition(ut.matrixWorld),Q.setFromMatrixPosition(It.matrixWorld);let pt=z.distanceTo(Q),Ht=ut.projectionMatrix.elements,jt=It.projectionMatrix.elements,qt=Ht[14]/(Ht[10]-1),ce=Ht[14]/(Ht[10]+1),nt=(Ht[9]+1)/Ht[5],dt=(Ht[9]-1)/Ht[5],L=(Ht[8]-1)/Ht[0],Ft=(jt[8]+1)/jt[0],st=qt*L,At=qt*Ft,mt=pt/(-L+Ft),Vt=mt*-L;if(ut.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Vt),J.translateZ(mt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ht[10]===-1)J.projectionMatrix.copy(ut.projectionMatrix),J.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let Tt=qt+mt,D=ce+mt,C=st-Vt,W=At+(pt-Vt),K=nt*ce/D*Tt,it=dt*ce/D*Tt;J.projectionMatrix.makePerspective(C,W,K,it,Tt,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function tt(J,ut){ut===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ut.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ut=J.near,It=J.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(It=x.depthFar)),E.near=R.near=y.near=ut,E.far=R.far=y.far=It,(A!==E.near||I!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),A=E.near,I=E.far),y.layers.mask=J.layers.mask|2,R.layers.mask=J.layers.mask|4,E.layers.mask=y.layers.mask|R.layers.mask;let pt=J.parent,Ht=E.cameras;tt(E,pt);for(let jt=0;jt<Ht.length;jt++)tt(Ht[jt],pt);Ht.length===2?Y(E,y,R):E.projectionMatrix.copy(y.projectionMatrix),ot(J,E,pt)};function ot(J,ut,It){It===null?J.matrix.copy(ut.matrixWorld):(J.matrix.copy(It.matrixWorld),J.matrix.invert(),J.matrix.multiply(ut.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ut.projectionMatrix),J.projectionMatrixInverse.copy(ut.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Bs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let bt=null;function Xt(J,ut){if(h=ut.getViewerPose(c||o),g=ut,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let pt=!1;It.length!==E.cameras.length&&(E.cameras.length=0,pt=!0);for(let jt=0;jt<It.length;jt++){let qt=It[jt],ce=null;if(f!==null)ce=f.getViewport(qt);else{let dt=d.getViewSubImage(u,qt);ce=dt.viewport,jt===0&&(t.setRenderTargetTextures(v,dt.colorTexture,u.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(v))}let nt=S[jt];nt===void 0&&(nt=new Ke,nt.layers.enable(jt),nt.viewport=new we,S[jt]=nt),nt.matrix.fromArray(qt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(qt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ce.x,ce.y,ce.width,ce.height),jt===0&&(E.matrix.copy(nt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),pt===!0&&E.cameras.push(nt)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let jt=d.getDepthInformation(It[0]);jt&&jt.isValid&&jt.texture&&x.init(t,jt,s.renderState)}}for(let It=0;It<M.length;It++){let pt=_[It],Ht=M[It];pt!==null&&Ht!==void 0&&Ht.update(pt,ut,c||o)}bt&&bt(J,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}let oe=new hu;oe.setAnimationLoop(Xt),this.setAnimationLoop=function(J){bt=J},this.dispose=function(){}}},Hi=new kn,z_=new Me;function G_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,Hi.copy(_),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(Hi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let _=M.program;n.uniformBlockBinding(v,_)}function c(v,M){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(u(v),r[v.id]=b)}function h(v){let M=d();v.__bindingPointIndex=M;let _=i.createBuffer(),w=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let M=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,y=_.length;b<y;b++){let R=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,E=R.length;S<E;S++){let A=R[S];if(f(A,b,S,w)===!0){let I=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],N=0;for(let V=0;V<U.length;V++){let z=U[V],Q=x(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,I+N,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,N),N+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,M,_,w){let b=v.value,y=M+"_"+_;if(w[y]===void 0)return typeof b=="number"||typeof b=="boolean"?w[y]=b:w[y]=b.clone(),!0;{let R=w[y];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return w[y]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(v){let M=v.uniforms,_=0,w=16;for(let y=0,R=M.length;y<R;y++){let S=Array.isArray(M[y])?M[y]:[M[y]];for(let E=0,A=S.length;E<A;E++){let I=S[E],U=Array.isArray(I.value)?I.value:[I.value];for(let N=0,V=U.length;N<V;N++){let z=U[N],Q=x(z),Y=_%w,tt=Y%Q.boundary,ot=Y+tt;_+=tt,ot!==0&&w-ot<Q.storage&&(_+=w-ot),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=Q.storage}}}let b=_%w;return b>0&&(_+=w-b),v.__size=_,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var zo=class{constructor(t={}){let{canvas:e=Zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=wi,this.toneMappingExposure=1;let _=this,w=!1,b=0,y=0,R=null,S=-1,E=null,A=new we,I=new we,U=null,N=new lt(0),V=0,z=e.width,Q=e.height,Y=1,tt=null,ot=null,bt=new we(0,0,z,Q),Xt=new we(0,0,z,Q),oe=!1,J=new Er,ut=!1,It=!1,pt=new Me,Ht=new Me,jt=new T,qt=new we,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function dt(){return R===null?Y:1}let L=n;function Ft(P,k){return e.getContext(P,k)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),L===null){let k="webgl2";if(L=Ft(k,P),L===null)throw Ft(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let st,At,mt,Vt,Tt,D,C,W,K,it,$,Ut,xt,Rt,re,at,Ct,Wt,Yt,Pt,le,ne,Re,B;function yt(){st=new rg(L),st.init(),ne=new B_(L,st),At=new Qm(L,st,t,ne),mt=new U_(L,st),At.reverseDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),Vt=new lg(L),Tt=new M_,D=new N_(L,st,mt,Tt,At,ne,Vt),C=new eg(_),W=new sg(_),K=new mp(L),Re=new $m(L,K),it=new og(L,K,Vt,Re),$=new hg(L,it,K,Vt),Yt=new cg(L,At,D),at=new tg(Tt),Ut=new y_(_,C,W,st,At,Re,at),xt=new G_(_,Tt),Rt=new b_,re=new C_(st),Wt=new Km(_,C,W,mt,$,f,l),Ct=new I_(_,$,At),B=new V_(L,Vt,At,mt),Pt=new Jm(L,st,Vt),le=new ag(L,st,Vt),Vt.programs=Ut.programs,_.capabilities=At,_.extensions=st,_.properties=Tt,_.renderLists=Rt,_.shadowMap=Ct,_.state=mt,_.info=Vt}yt();let j=new gc(_,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=st.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=st.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(P){P!==void 0&&(Y=P,this.setSize(z,Q,!1))},this.getSize=function(P){return P.set(z,Q)},this.setSize=function(P,k,X=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,Q=k,e.width=Math.floor(P*Y),e.height=Math.floor(k*Y),X===!0&&(e.style.width=P+"px",e.style.height=k+"px"),this.setViewport(0,0,P,k)},this.getDrawingBufferSize=function(P){return P.set(z*Y,Q*Y).floor()},this.setDrawingBufferSize=function(P,k,X){z=P,Q=k,Y=X,e.width=Math.floor(P*X),e.height=Math.floor(k*X),this.setViewport(0,0,P,k)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(bt)},this.setViewport=function(P,k,X,q){P.isVector4?bt.set(P.x,P.y,P.z,P.w):bt.set(P,k,X,q),mt.viewport(A.copy(bt).multiplyScalar(Y).round())},this.getScissor=function(P){return P.copy(Xt)},this.setScissor=function(P,k,X,q){P.isVector4?Xt.set(P.x,P.y,P.z,P.w):Xt.set(P,k,X,q),mt.scissor(I.copy(Xt).multiplyScalar(Y).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(P){mt.setScissorTest(oe=P)},this.setOpaqueSort=function(P){tt=P},this.setTransparentSort=function(P){ot=P},this.getClearColor=function(P){return P.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(P=!0,k=!0,X=!0){let q=0;if(P){let H=!1;if(R!==null){let ft=R.texture.format;H=ft===Kc||ft===jc||ft===Zc}if(H){let ft=R.texture.type,Et=ft===ai||ft===Xi||ft===vr||ft===Os||ft===qc||ft===Yc,Ot=Wt.getClearColor(),Nt=Wt.getClearAlpha(),Kt=Ot.r,Qt=Ot.g,Bt=Ot.b;Et?(g[0]=Kt,g[1]=Qt,g[2]=Bt,g[3]=Nt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Kt,x[1]=Qt,x[2]=Bt,x[3]=Nt,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}k&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Rt.dispose(),re.dispose(),Tt.dispose(),C.dispose(),W.dispose(),$.dispose(),Re.dispose(),B.dispose(),Ut.dispose(),j.dispose(),j.removeEventListener("sessionstart",yh),j.removeEventListener("sessionend",Mh),Ui.stop()};function et(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let P=Vt.autoReset,k=Ct.enabled,X=Ct.autoUpdate,q=Ct.needsUpdate,H=Ct.type;yt(),Vt.autoReset=P,Ct.enabled=k,Ct.autoUpdate=X,Ct.needsUpdate=q,Ct.type=H}function Mt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Jt(P){let k=P.target;k.removeEventListener("dispose",Jt),Be(k)}function Be(P){Je(P),Tt.remove(P)}function Je(P){let k=Tt.get(P).programs;k!==void 0&&(k.forEach(function(X){Ut.releaseProgram(X)}),P.isShaderMaterial&&Ut.releaseShaderCache(P))}this.renderBufferDirect=function(P,k,X,q,H,ft){k===null&&(k=ce);let Et=H.isMesh&&H.matrixWorld.determinant()<0,Ot=Zu(P,k,X,q,H);mt.setMaterial(q,Et);let Nt=X.index,Kt=1;if(q.wireframe===!0){if(Nt=it.getWireframeAttribute(X),Nt===void 0)return;Kt=2}let Qt=X.drawRange,Bt=X.attributes.position,ue=Qt.start*Kt,Ae=(Qt.start+Qt.count)*Kt;ft!==null&&(ue=Math.max(ue,ft.start*Kt),Ae=Math.min(Ae,(ft.start+ft.count)*Kt)),Nt!==null?(ue=Math.max(ue,0),Ae=Math.min(Ae,Nt.count)):Bt!=null&&(ue=Math.max(ue,0),Ae=Math.min(Ae,Bt.count));let Pe=Ae-ue;if(Pe<0||Pe===1/0)return;Re.setup(H,q,Ot,X,Nt);let on,me=Pt;if(Nt!==null&&(on=K.get(Nt),me=le,me.setIndex(on)),H.isMesh)q.wireframe===!0?(mt.setLineWidth(q.wireframeLinewidth*dt()),me.setMode(L.LINES)):me.setMode(L.TRIANGLES);else if(H.isLine){let kt=q.linewidth;kt===void 0&&(kt=1),mt.setLineWidth(kt*dt()),H.isLineSegments?me.setMode(L.LINES):H.isLineLoop?me.setMode(L.LINE_LOOP):me.setMode(L.LINE_STRIP)}else H.isPoints?me.setMode(L.POINTS):H.isSprite&&me.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)me.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let kt=H._multiDrawStarts,jn=H._multiDrawCounts,ge=H._multiDrawCount,Sn=Nt?K.get(Nt).bytesPerElement:1,os=Tt.get(q).currentProgram.getUniforms();for(let hn=0;hn<ge;hn++)os.setValue(L,"_gl_DrawID",hn),me.render(kt[hn]/Sn,jn[hn])}else if(H.isInstancedMesh)me.renderInstances(ue,Pe,H.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,jn=Math.min(X.instanceCount,kt);me.renderInstances(ue,Pe,jn)}else me.render(ue,Pe)};function ve(P,k,X){P.transparent===!0&&P.side===ee&&P.forceSinglePass===!1?(P.side=qe,P.needsUpdate=!0,Wr(P,k,X),P.side=Fn,P.needsUpdate=!0,Wr(P,k,X),P.side=ee):Wr(P,k,X)}this.compile=function(P,k,X=null){X===null&&(X=P),p=re.get(X),p.init(k),M.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),P!==X&&P.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let q=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ft=H.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){let Ot=ft[Et];ve(Ot,X,H),q.add(Ot)}else ve(ft,X,H),q.add(ft)}),M.pop(),p=null,q},this.compileAsync=function(P,k,X=null){let q=this.compile(P,k,X);return new Promise(H=>{function ft(){if(q.forEach(function(Et){Tt.get(Et).currentProgram.isReady()&&q.delete(Et)}),q.size===0){H(P);return}setTimeout(ft,10)}st.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let bn=null;function Zn(P){bn&&bn(P)}function yh(){Ui.stop()}function Mh(){Ui.start()}let Ui=new hu;Ui.setAnimationLoop(Zn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(P){bn=P,j.setAnimationLoop(P),P===null?Ui.stop():Ui.start()},j.addEventListener("sessionstart",yh),j.addEventListener("sessionend",Mh),this.render=function(P,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,k,R),p=re.get(P,M.length),p.init(k),M.push(p),Ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),J.setFromProjectionMatrix(Ht),It=this.localClippingEnabled,ut=at.init(this.clippingPlanes,It),m=Rt.get(P,v.length),m.init(),v.push(m),j.enabled===!0&&j.isPresenting===!0){let ft=_.xr.getDepthSensingMesh();ft!==null&&Ua(ft,k,-1/0,_.sortObjects)}Ua(P,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(tt,ot),nt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,nt&&Wt.addToRenderList(m,P),this.info.render.frame++,ut===!0&&at.beginShadows();let X=p.state.shadowsArray;Ct.render(X,P,k),ut===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){let ft=k.cameras;if(H.length>0)for(let Et=0,Ot=ft.length;Et<Ot;Et++){let Nt=ft[Et];bh(q,H,P,Nt)}nt&&Wt.render(P);for(let Et=0,Ot=ft.length;Et<Ot;Et++){let Nt=ft[Et];Eh(m,P,Nt,Nt.viewport)}}else H.length>0&&bh(q,H,P,k),nt&&Wt.render(P),Eh(m,P,k);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(_,P,k),Re.resetDefaultState(),S=-1,E=null,M.pop(),M.length>0?(p=M[M.length-1],ut===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ua(P,k,X,q){if(P.visible===!1)return;if(P.layers.test(k.layers)){if(P.isGroup)X=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(k);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||J.intersectsSprite(P)){q&&qt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ht);let Et=$.update(P),Ot=P.material;Ot.visible&&m.push(P,Et,Ot,X,qt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||J.intersectsObject(P))){let Et=$.update(P),Ot=P.material;if(q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),qt.copy(P.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),qt.copy(Et.boundingSphere.center)),qt.applyMatrix4(P.matrixWorld).applyMatrix4(Ht)),Array.isArray(Ot)){let Nt=Et.groups;for(let Kt=0,Qt=Nt.length;Kt<Qt;Kt++){let Bt=Nt[Kt],ue=Ot[Bt.materialIndex];ue&&ue.visible&&m.push(P,Et,ue,X,qt.z,Bt)}}else Ot.visible&&m.push(P,Et,Ot,X,qt.z,null)}}let ft=P.children;for(let Et=0,Ot=ft.length;Et<Ot;Et++)Ua(ft[Et],k,X,q)}function Eh(P,k,X,q){let H=P.opaque,ft=P.transmissive,Et=P.transparent;p.setupLightsView(X),ut===!0&&at.setGlobalState(_.clippingPlanes,X),q&&mt.viewport(A.copy(q)),H.length>0&&Vr(H,k,X),ft.length>0&&Vr(ft,k,X),Et.length>0&&Vr(Et,k,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function bh(P,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Ue(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Ze:ai,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ft=p.state.transmissionRenderTarget[q.id],Et=q.viewport||A;ft.setSize(Et.z,Et.w);let Ot=_.getRenderTarget();_.setRenderTarget(ft),_.getClearColor(N),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),nt&&Wt.render(X);let Nt=_.toneMapping;_.toneMapping=wi;let Kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ut===!0&&at.setGlobalState(_.clippingPlanes,q),Vr(P,X,q),D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft),st.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,ue=k.length;Bt<ue;Bt++){let Ae=k[Bt],Pe=Ae.object,on=Ae.geometry,me=Ae.material,kt=Ae.group;if(me.side===ee&&Pe.layers.test(q.layers)){let jn=me.side;me.side=qe,me.needsUpdate=!0,Sh(Pe,X,q,on,me,kt),me.side=jn,me.needsUpdate=!0,Qt=!0}}Qt===!0&&(D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft))}_.setRenderTarget(Ot),_.setClearColor(N,V),Kt!==void 0&&(q.viewport=Kt),_.toneMapping=Nt}function Vr(P,k,X){let q=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ft=P.length;H<ft;H++){let Et=P[H],Ot=Et.object,Nt=Et.geometry,Kt=q===null?Et.material:q,Qt=Et.group;Ot.layers.test(X.layers)&&Sh(Ot,k,X,Nt,Kt,Qt)}}function Sh(P,k,X,q,H,ft){P.onBeforeRender(_,k,X,q,H,ft),P.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(_,k,X,q,P,ft),H.transparent===!0&&H.side===ee&&H.forceSinglePass===!1?(H.side=qe,H.needsUpdate=!0,_.renderBufferDirect(X,k,q,H,P,ft),H.side=Fn,H.needsUpdate=!0,_.renderBufferDirect(X,k,q,H,P,ft),H.side=ee):_.renderBufferDirect(X,k,q,H,P,ft),P.onAfterRender(_,k,X,q,H,ft)}function Wr(P,k,X){k.isScene!==!0&&(k=ce);let q=Tt.get(P),H=p.state.lights,ft=p.state.shadowsArray,Et=H.state.version,Ot=Ut.getParameters(P,H.state,ft,k,X),Nt=Ut.getProgramCacheKey(Ot),Kt=q.programs;q.environment=P.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(P.isMeshStandardMaterial?W:C).get(P.envMap||q.environment),q.envMapRotation=q.environment!==null&&P.envMap===null?k.environmentRotation:P.envMapRotation,Kt===void 0&&(P.addEventListener("dispose",Jt),Kt=new Map,q.programs=Kt);let Qt=Kt.get(Nt);if(Qt!==void 0){if(q.currentProgram===Qt&&q.lightsStateVersion===Et)return Th(P,Ot),Qt}else Ot.uniforms=Ut.getUniforms(P),P.onBeforeCompile(Ot,_),Qt=Ut.acquireProgram(Ot,Nt),Kt.set(Nt,Qt),q.uniforms=Ot.uniforms;let Bt=q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Bt.clippingPlanes=at.uniform),Th(P,Ot),q.needsLights=Ku(P),q.lightsStateVersion=Et,q.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Qt,q.uniformsList=null,Qt}function wh(P){if(P.uniformsList===null){let k=P.currentProgram.getUniforms();P.uniformsList=Ds.seqWithValue(k.seq,P.uniforms)}return P.uniformsList}function Th(P,k){let X=Tt.get(P);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Zu(P,k,X,q,H){k.isScene!==!0&&(k=ce),D.resetTextureUnits();let ft=k.fog,Et=q.isMeshStandardMaterial?k.environment:null,Ot=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ws,Nt=(q.isMeshStandardMaterial?W:C).get(q.envMap||Et),Kt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Bt=!!X.morphAttributes.position,ue=!!X.morphAttributes.normal,Ae=!!X.morphAttributes.color,Pe=wi;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Pe=_.toneMapping);let on=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,me=on!==void 0?on.length:0,kt=Tt.get(q),jn=p.state.lights;if(ut===!0&&(It===!0||P!==E)){let _n=P===E&&q.id===S;at.setState(q,P,_n)}let ge=!1;q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==jn.state.version||kt.outputColorSpace!==Ot||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==Nt||q.fog===!0&&kt.fog!==ft||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==at.numPlanes||kt.numIntersection!==at.numIntersection)||kt.vertexAlphas!==Kt||kt.vertexTangents!==Qt||kt.morphTargets!==Bt||kt.morphNormals!==ue||kt.morphColors!==Ae||kt.toneMapping!==Pe||kt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,kt.__version=q.version);let Sn=kt.currentProgram;ge===!0&&(Sn=Wr(q,k,H));let os=!1,hn=!1,tr=!1,De=Sn.getUniforms(),On=kt.uniforms;if(mt.useProgram(Sn.program)&&(os=!0,hn=!0,tr=!0),q.id!==S&&(S=q.id,hn=!0),os||E!==P){mt.buffers.depth.getReversed()?(pt.copy(P.projectionMatrix),Kf(pt),$f(pt),De.setValue(L,"projectionMatrix",pt)):De.setValue(L,"projectionMatrix",P.projectionMatrix),De.setValue(L,"viewMatrix",P.matrixWorldInverse);let gi=De.map.cameraPosition;gi!==void 0&&gi.setValue(L,jt.setFromMatrixPosition(P.matrixWorld)),At.logarithmicDepthBuffer&&De.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&De.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,hn=!0,tr=!0)}if(H.isSkinnedMesh){De.setOptional(L,H,"bindMatrix"),De.setOptional(L,H,"bindMatrixInverse");let _n=H.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),De.setValue(L,"boneTexture",_n.boneTexture,D))}H.isBatchedMesh&&(De.setOptional(L,H,"batchingTexture"),De.setValue(L,"batchingTexture",H._matricesTexture,D),De.setOptional(L,H,"batchingIdTexture"),De.setValue(L,"batchingIdTexture",H._indirectTexture,D),De.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&De.setValue(L,"batchingColorTexture",H._colorsTexture,D));let er=X.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&Yt.update(H,X,Sn),(hn||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,De.setValue(L,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(On.envMap.value=Nt,On.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(On.envMapIntensity.value=k.environmentIntensity),hn&&(De.setValue(L,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&ju(On,tr),ft&&q.fog===!0&&xt.refreshFogUniforms(On,ft),xt.refreshMaterialUniforms(On,q,Y,Q,p.state.transmissionRenderTarget[P.id]),Ds.upload(L,wh(kt),On,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ds.upload(L,wh(kt),On,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&De.setValue(L,"center",H.center),De.setValue(L,"modelViewMatrix",H.modelViewMatrix),De.setValue(L,"normalMatrix",H.normalMatrix),De.setValue(L,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let _n=q.uniformsGroups;for(let gi=0,_i=_n.length;gi<_i;gi++){let Rh=_n[gi];B.update(Rh,Sn),B.bind(Rh,Sn)}}return Sn}function ju(P,k){P.ambientLightColor.needsUpdate=k,P.lightProbe.needsUpdate=k,P.directionalLights.needsUpdate=k,P.directionalLightShadows.needsUpdate=k,P.pointLights.needsUpdate=k,P.pointLightShadows.needsUpdate=k,P.spotLights.needsUpdate=k,P.spotLightShadows.needsUpdate=k,P.rectAreaLights.needsUpdate=k,P.hemisphereLights.needsUpdate=k}function Ku(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,k,X){Tt.get(P.texture).__webglTexture=k,Tt.get(P.depthTexture).__webglTexture=X;let q=Tt.get(P);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,k){let X=Tt.get(P);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(P,k=0,X=0){R=P,b=k,y=X;let q=!0,H=null,ft=!1,Et=!1;if(P){let Nt=Tt.get(P);if(Nt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Nt.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Nt.__hasExternalTextures)D.rebindTextures(P,Tt.get(P.texture).__webglTexture,Tt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Bt=P.depthTexture;if(Nt.__boundDepthTexture!==Bt){if(Bt!==null&&Tt.has(Bt)&&(P.width!==Bt.image.width||P.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}let Kt=P.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Et=!0);let Qt=Tt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Qt[k])?H=Qt[k][X]:H=Qt[k],ft=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?H=Tt.get(P).__webglMultisampledFramebuffer:Array.isArray(Qt)?H=Qt[X]:H=Qt,A.copy(P.viewport),I.copy(P.scissor),U=P.scissorTest}else A.copy(bt).multiplyScalar(Y).floor(),I.copy(Xt).multiplyScalar(Y).floor(),U=oe;if(mt.bindFramebuffer(L.FRAMEBUFFER,H)&&q&&mt.drawBuffers(P,H),mt.viewport(A),mt.scissor(I),mt.setScissorTest(U),ft){let Nt=Tt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Nt.__webglTexture,X)}else if(Et){let Nt=Tt.get(P.texture),Kt=k||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.__webglTexture,X||0,Kt)}S=-1},this.readRenderTargetPixels=function(P,k,X,q,H,ft,Et){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Et!==void 0&&(Ot=Ot[Et]),Ot){mt.bindFramebuffer(L.FRAMEBUFFER,Ot);try{let Nt=P.texture,Kt=Nt.format,Qt=Nt.type;if(!At.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=P.width-q&&X>=0&&X<=P.height-H&&L.readPixels(k,X,q,H,ne.convert(Kt),ne.convert(Qt),ft)}finally{let Nt=R!==null?Tt.get(R).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(P,k,X,q,H,ft,Et){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Et!==void 0&&(Ot=Ot[Et]),Ot){let Nt=P.texture,Kt=Nt.format,Qt=Nt.type;if(!At.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=P.width-q&&X>=0&&X<=P.height-H){mt.bindFramebuffer(L.FRAMEBUFFER,Ot);let Bt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Bt),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),L.readPixels(k,X,q,H,ne.convert(Kt),ne.convert(Qt),0);let ue=R!==null?Tt.get(R).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,ue);let Ae=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await jf(L,Ae,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Bt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(Bt),L.deleteSync(Ae),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,k=null,X=0){P.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,P=arguments[1]);let q=Math.pow(2,-X),H=Math.floor(P.image.width*q),ft=Math.floor(P.image.height*q),Et=k!==null?k.x:0,Ot=k!==null?k.y:0;D.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Et,Ot,H,ft),mt.unbindTexture()},this.copyTextureToTexture=function(P,k,X=null,q=null,H=0){P.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,P=arguments[1],k=arguments[2],H=arguments[3]||0,X=null);let ft,Et,Ot,Nt,Kt,Qt,Bt,ue,Ae,Pe=P.isCompressedTexture?P.mipmaps[H]:P.image;X!==null?(ft=X.max.x-X.min.x,Et=X.max.y-X.min.y,Ot=X.isBox3?X.max.z-X.min.z:1,Nt=X.min.x,Kt=X.min.y,Qt=X.isBox3?X.min.z:0):(ft=Pe.width,Et=Pe.height,Ot=Pe.depth||1,Nt=0,Kt=0,Qt=0),q!==null?(Bt=q.x,ue=q.y,Ae=q.z):(Bt=0,ue=0,Ae=0);let on=ne.convert(k.format),me=ne.convert(k.type),kt;k.isData3DTexture?(D.setTexture3D(k,0),kt=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(D.setTexture2DArray(k,0),kt=L.TEXTURE_2D_ARRAY):(D.setTexture2D(k,0),kt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let jn=L.getParameter(L.UNPACK_ROW_LENGTH),ge=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Sn=L.getParameter(L.UNPACK_SKIP_PIXELS),os=L.getParameter(L.UNPACK_SKIP_ROWS),hn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Nt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qt);let tr=P.isDataArrayTexture||P.isData3DTexture,De=k.isDataArrayTexture||k.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let On=Tt.get(P),er=Tt.get(k),_n=Tt.get(On.__renderTarget),gi=Tt.get(er.__renderTarget);mt.bindFramebuffer(L.READ_FRAMEBUFFER,_n.__webglFramebuffer),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let _i=0;_i<Ot;_i++)tr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(P).__webglTexture,H,Qt+_i),P.isDepthTexture?(De&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(k).__webglTexture,H,Ae+_i),L.blitFramebuffer(Nt,Kt,ft,Et,Bt,ue,ft,Et,L.DEPTH_BUFFER_BIT,L.NEAREST)):De?L.copyTexSubImage3D(kt,H,Bt,ue,Ae+_i,Nt,Kt,ft,Et):L.copyTexSubImage2D(kt,H,Bt,ue,Ae+_i,Nt,Kt,ft,Et);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else De?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(kt,H,Bt,ue,Ae,ft,Et,Ot,on,me,Pe.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,H,Bt,ue,Ae,ft,Et,Ot,on,Pe.data):L.texSubImage3D(kt,H,Bt,ue,Ae,ft,Et,Ot,on,me,Pe):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,H,Bt,ue,ft,Et,on,me,Pe.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,H,Bt,ue,Pe.width,Pe.height,on,Pe.data):L.texSubImage2D(L.TEXTURE_2D,H,Bt,ue,ft,Et,on,me,Pe);L.pixelStorei(L.UNPACK_ROW_LENGTH,jn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Sn),L.pixelStorei(L.UNPACK_SKIP_ROWS,os),L.pixelStorei(L.UNPACK_SKIP_IMAGES,hn),H===0&&k.generateMipmaps&&L.generateMipmap(kt),mt.unbindTexture()},this.copyTextureToTexture3D=function(P,k,X=null,q=null,H=0){return P.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,P=arguments[2],k=arguments[3],H=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,k,X,q,H)},this.initRenderTarget=function(P){Tt.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),mt.unbindTexture()},this.resetState=function(){b=0,y=0,R=null,mt.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Go=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},_c=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new T,Vo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ye=class extends Hn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ms,or=new T,Es=new T,bs=new T,Ss=new Z,ar=new Z,mu=new Me,fo=new T,lr=new T,po=new T,Rd=new Z,cl=new Z,Ad=new Z,$e=class extends Fe{constructor(t=new Ye){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _c(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Vo(n,3,0,!1)),Ms.setAttribute("uv",new Vo(n,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new Z(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;mo(fo.set(-.5,-.5,0),bs,o,Es,s,r),mo(lr.set(.5,-.5,0),bs,o,Es,s,r),mo(po.set(.5,.5,0),bs,o,Es,s,r),Rd.set(0,0),cl.set(1,0),Ad.set(1,1);let a=t.ray.intersectTriangle(fo,lr,po,!1,or);if(a===null&&(mo(lr.set(-.5,.5,0),bs,o,Es,s,r),cl.set(0,1),a=t.ray.intersectTriangle(fo,po,lr,!1,or),a===null))return;let l=t.ray.origin.distanceTo(or);l<t.near||l>t.far||e.push({distance:l,point:or.clone(),uv:ni.getInterpolation(or,fo,lr,po,Rd,cl,Ad,new Z),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function mo(i,t,e,n,s,r){Ss.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ar.x=r*Ss.x-s*Ss.y,ar.y=s*Ss.x+r*Ss.y):ar.copy(Ss),i.copy(t),i.x+=ar.x,i.y+=ar.y,i.applyMatrix4(mu)}var mn=class extends Hn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wo=new T,Xo=new T,Cd=new Me,cr=new Ri,go=new ci,hl=new T,Pd=new T,Ai=class extends Fe{constructor(t=new se,e=new mn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wo.fromBufferAttribute(e,s-1),Xo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wo.distanceTo(Xo);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;Cd.copy(s).invert(),cr.copy(t.ray).applyMatrix4(Cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),M=_o(this,t,cr,l,p,v);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=_o(this,t,cr,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=_o(this,t,cr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=_o(this,t,cr,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _o(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Wo.fromBufferAttribute(o,s),Xo.fromBufferAttribute(o,r),e.distanceSqToSegment(Wo,Xo,hl,Pd)>n)return;hl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(hl);if(!(l<t.near||l>t.far))return{distance:l,point:Pd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Dd=new T,Id=new T,di=class extends Ai{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Dd.fromBufferAttribute(e,s),Id.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dd.distanceTo(Id);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sr=class extends Hn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ld=new Me,xc=new Ri,xo=new ci,vo=new T,Yi=class extends Fe{constructor(t=new se,e=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=r,t.ray.intersectsSphere(xo)===!1)return;Ld.copy(s).invert(),xc.copy(t.ray).applyMatrix4(Ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,x=f;g<x;g++){let m=c.getX(g);vo.fromBufferAttribute(d,m),Ud(vo,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,x=f;g<x;g++)vo.fromBufferAttribute(d,g),Ud(vo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ud(i,t,e,n,s,r,o){let a=xc.distanceSqToPoint(i);if(a<e){let l=new T;xc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ln=class extends an{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Z:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new T,s=[],r=[],o=[],a=new T,l=new Me;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ze(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Z){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vc=class extends wr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var yo=new T,dl=new th,ul=new th,fl=new th,Tr=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yo.subVectors(s[0],s[1]).add(s[0]),c=yo);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),dl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,m),ul.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,m),fl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ul.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),fl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(dl.calc(l),ul.calc(l),fl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Od(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function W_(i,t){let e=1-i;return e*e*t}function X_(i,t){return 2*(1-i)*i*t}function q_(i,t){return i*i*t}function mr(i,t,e,n){return W_(i,t)+X_(i,e)+q_(i,n)}function Y_(i,t){let e=1-i;return e*e*e*t}function Z_(i,t){let e=1-i;return 3*e*e*i*t}function j_(i,t){return 3*(1-i)*i*i*t}function K_(i,t){return i*i*i*t}function gr(i,t,e,n,s){return Y_(i,t)+Z_(i,e)+j_(i,n)+K_(i,s)}var qo=class extends yn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yc=class extends yn{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y),gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yo=class extends yn{constructor(t=new Z,e=new Z){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends yn{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends yn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends yn{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y),mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Z){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Od(a,l.x,c.x,h.x,d.x),Od(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this}},$o=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Tr,CubicBezierCurve:qo,CubicBezierCurve3:yc,EllipseCurve:wr,LineCurve:Yo,LineCurve3:Mc,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:jo,SplineCurve:Ko}),Ec=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $o[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new $o[s.type]().fromJSON(s))}return this}},Zi=class extends Ec{constructor(t){super(),this.type="Path",this.currentPoint=new Z,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Yo(this.currentPoint.clone(),new Z(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zo(this.currentPoint.clone(),new Z(t,e),new Z(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new qo(this.currentPoint.clone(),new Z(t,e),new Z(n,s),new Z(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ko(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new wr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jo=class i extends se{constructor(t=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ze(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new T,u=new Z,f=new T,g=new T,x=new T,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let M=n+v*h*s,_=Math.sin(M),w=Math.cos(M);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*_,d.y=t[b].y,d.z=t[b].x*w,o.push(d.x,d.y,d.z),u.x=v/e,u.y=b/(t.length-1),a.push(u.x,u.y);let y=l[3*b+0]*_,R=l[3*b+1],S=l[3*b+0]*w;c.push(y,R,S)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,w=_,b=_+t.length,y=_+t.length+1,R=_+1;r.push(w,b,R),r.push(y,R,b)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var pe=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function v(){let _=new T,w=new T,b=0,y=(e-t)/n;for(let R=0;R<=r;R++){let S=[],E=R/r,A=E*(e-t)+t;for(let I=0;I<=s;I++){let U=I/s,N=U*l+a,V=Math.sin(N),z=Math.cos(N);w.x=A*V,w.y=-E*n+m,w.z=A*z,d.push(w.x,w.y,w.z),_.set(V,y,z).normalize(),u.push(_.x,_.y,_.z),f.push(U,1-E),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let E=x[S][R],A=x[S+1][R],I=x[S+1][R+1],U=x[S][R+1];(t>0||S!==0)&&(h.push(E,A,U),b+=3),(e>0||S!==r-1)&&(h.push(A,I,U),b+=3)}c.addGroup(p,b,0),p+=b}function M(_){let w=g,b=new Z,y=new T,R=0,S=_===!0?t:e,E=_===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let N=I/s*l+a,V=Math.cos(N),z=Math.sin(N);y.x=S*z,y.y=m*E,y.z=S*V,d.push(y.x,y.y,y.z),u.push(0,E,0),b.x=V*.5+.5,b.y=z*.5*E+.5,f.push(b.x,b.y),g++}for(let I=0;I<s;I++){let U=w+I,N=A+I;_===!0?h.push(N,N+1,U):h.push(N+1,N,U),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ci=class i extends pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qo=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new T,_=new T,w=new T;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],_),f(e[b+2],w),l(M,_,w,v)}function l(v,M,_,w){let b=w+1,y=[];for(let R=0;R<=b;R++){y[R]=[];let S=v.clone().lerp(_,R/b),E=M.clone().lerp(_,R/b),A=b-R;for(let I=0;I<=A;I++)I===0&&R===b?y[R][I]=S:y[R][I]=S.clone().lerp(E,I/A)}for(let R=0;R<b;R++)for(let S=0;S<2*(b-R)-1;S++){let E=Math.floor(S/2);S%2===0?(u(y[R][E+1]),u(y[R+1][E]),u(y[R][E])):(u(y[R][E+1]),u(y[R+1][E+1]),u(y[R+1][E]))}}function c(v){let M=new T;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new T;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;o.push(_,1-w)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let M=o[v+0],_=o[v+2],w=o[v+4],b=Math.max(M,_,w),y=Math.min(M,_,w);b>.9&&y<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let v=new T,M=new T,_=new T,w=new T,b=new Z,y=new Z,R=new Z;for(let S=0,E=0;S<r.length;S+=9,E+=6){v.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),b.set(o[E+0],o[E+1]),y.set(o[E+2],o[E+3]),R.set(o[E+4],o[E+5]),w.copy(v).add(M).add(_).divideScalar(3);let A=m(w);x(b,E+0,v,A),x(y,E+2,M,A),x(R,E+4,_,A)}}function x(v,M,_,w){w<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Mo=new T,Eo=new T,pl=new T,bo=new ni,ta=class extends se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Cs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=bo;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),bo.getNormal(pl),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){let M=(v+1)%3,_=d[v],w=d[M],b=bo[h[v]],y=bo[h[M]],R=`${_}_${w}`,S=`${w}_${_}`;S in u&&u[S]?(pl.dot(u[S].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(y.x,y.y,y.z)),u[S]=null):R in u||(u[R]={index0:c[v],index1:c[M],normal:pl.clone()})}}for(let g in u)if(u[g]){let{index0:x,index1:m}=u[g];Mo.fromBufferAttribute(a,x),Eo.fromBufferAttribute(a,m),f.push(Mo.x,Mo.y,Mo.z),f.push(Eo.x,Eo.y,Eo.z)}this.setAttribute("position",new Zt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Pi=class extends Zi{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Zi().fromJSON(s))}return this}},$_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=gu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=nx(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)d=i[g],u=i[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Rr(r,o,e,a,l,f,0),o}};function gu(i,t,e,n,s){let r,o;if(s===fx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Nd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Nd(r,i[r],i[r+1],o);return o&&ua(o,o.next)&&(Cr(o),o=o.next),o}function ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ua(e,e.next)||Le(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Rr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ax(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Q_(i,n,s,r):J_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=tx(ji(i),t,e),Rr(i,t,e,n,s,r,2)):o===2&&ex(i,t,e,n,s,r):Rr(ji(i),t,e,n,s,r,1);break}}}function J_(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ts(s,a,r,l,o,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Q_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Le(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=bc(f,g,t,e,n),v=bc(x,m,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ts(a,h,l,d,c,u,M.x,M.y)&&Le(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ts(a,h,l,d,c,u,_.x,_.y)&&Le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ts(a,h,l,d,c,u,M.x,M.y)&&Le(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ts(a,h,l,d,c,u,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function tx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ua(s,r)&&_u(s,n,n.next,r)&&Ar(s,r)&&Ar(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Cr(n),Cr(n.next),n=i=r),n=n.next}while(n!==i);return ji(n)}function ex(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hx(o,a)){let l=xu(o,a);o=ji(o,o.next),l=ji(l,l.next),Rr(o,t,e,n,s,r,0),Rr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function nx(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=gu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(cx(c));for(s.sort(ix),r=0;r<s.length;r++)e=sx(s[r],e);return e}function ix(i,t){return i.x-t.x}function sx(i,t){let e=rx(i,t);if(!e)return t;let n=xu(e,i);return ji(n,n.next),ji(e,e.next)}function rx(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ts(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Ar(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&ox(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function ox(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function ax(i,t,e,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ts(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function hx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dx(i,t)&&(Ar(i,t)&&Ar(t,i)&&ux(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||ua(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ua(i,t){return i.x===t.x&&i.y===t.y}function _u(i,t,e,n){let s=wo(Le(i,t,e)),r=wo(Le(i,t,n)),o=wo(Le(e,n,i)),a=wo(Le(e,n,t));return!!(s!==r&&o!==a||s===0&&So(i,e,t)||r===0&&So(i,n,t)||o===0&&So(e,i,n)||a===0&&So(e,t,n))}function So(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wo(i){return i>0?1:i<0?-1:0}function dx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_u(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ar(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function ux(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xu(i,t){let e=new Sc(i.i,i.x,i.y),n=new Sc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nd(i,t,e,n){let s=new Sc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _r=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bd(t),Fd(n,t);let o=t.length;e.forEach(Bd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Fd(n,e[l]);let a=$_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ki=class i extends se{constructor(t=new Pi([new Z(.5,.5),new Z(-.5,.5),new Z(-.5,-.5),new Z(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:px,M,_=!1,w,b,y,R;p&&(M=p.getSpacedPoints(h),_=!0,u=!1,w=p.computeFrenetFrames(h,!1),b=new T,y=new T,R=new T),u||(m=0,f=0,g=0,x=0);let S=a.extractPoints(c),E=S.shape,A=S.holes;if(!_r.isClockWise(E)){E=E.reverse();for(let nt=0,dt=A.length;nt<dt;nt++){let L=A[nt];_r.isClockWise(L)&&(A[nt]=L.reverse())}}let U=_r.triangulateShape(E,A),N=E;for(let nt=0,dt=A.length;nt<dt;nt++){let L=A[nt];E=E.concat(L)}function V(nt,dt,L){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(dt,L)}let z=E.length,Q=U.length;function Y(nt,dt,L){let Ft,st,At,mt=nt.x-dt.x,Vt=nt.y-dt.y,Tt=L.x-nt.x,D=L.y-nt.y,C=mt*mt+Vt*Vt,W=mt*D-Vt*Tt;if(Math.abs(W)>Number.EPSILON){let K=Math.sqrt(C),it=Math.sqrt(Tt*Tt+D*D),$=dt.x-Vt/K,Ut=dt.y+mt/K,xt=L.x-D/it,Rt=L.y+Tt/it,re=((xt-$)*D-(Rt-Ut)*Tt)/(mt*D-Vt*Tt);Ft=$+mt*re-nt.x,st=Ut+Vt*re-nt.y;let at=Ft*Ft+st*st;if(at<=2)return new Z(Ft,st);At=Math.sqrt(at/2)}else{let K=!1;mt>Number.EPSILON?Tt>Number.EPSILON&&(K=!0):mt<-Number.EPSILON?Tt<-Number.EPSILON&&(K=!0):Math.sign(Vt)===Math.sign(D)&&(K=!0),K?(Ft=-Vt,st=mt,At=Math.sqrt(C)):(Ft=mt,st=Vt,At=Math.sqrt(C/2))}return new Z(Ft/At,st/At)}let tt=[];for(let nt=0,dt=N.length,L=dt-1,Ft=nt+1;nt<dt;nt++,L++,Ft++)L===dt&&(L=0),Ft===dt&&(Ft=0),tt[nt]=Y(N[nt],N[L],N[Ft]);let ot=[],bt,Xt=tt.concat();for(let nt=0,dt=A.length;nt<dt;nt++){let L=A[nt];bt=[];for(let Ft=0,st=L.length,At=st-1,mt=Ft+1;Ft<st;Ft++,At++,mt++)At===st&&(At=0),mt===st&&(mt=0),bt[Ft]=Y(L[Ft],L[At],L[mt]);ot.push(bt),Xt=Xt.concat(bt)}for(let nt=0;nt<m;nt++){let dt=nt/m,L=f*Math.cos(dt*Math.PI/2),Ft=g*Math.sin(dt*Math.PI/2)+x;for(let st=0,At=N.length;st<At;st++){let mt=V(N[st],tt[st],Ft);pt(mt.x,mt.y,-L)}for(let st=0,At=A.length;st<At;st++){let mt=A[st];bt=ot[st];for(let Vt=0,Tt=mt.length;Vt<Tt;Vt++){let D=V(mt[Vt],bt[Vt],Ft);pt(D.x,D.y,-L)}}}let oe=g+x;for(let nt=0;nt<z;nt++){let dt=u?V(E[nt],Xt[nt],oe):E[nt];_?(y.copy(w.normals[0]).multiplyScalar(dt.x),b.copy(w.binormals[0]).multiplyScalar(dt.y),R.copy(M[0]).add(y).add(b),pt(R.x,R.y,R.z)):pt(dt.x,dt.y,0)}for(let nt=1;nt<=h;nt++)for(let dt=0;dt<z;dt++){let L=u?V(E[dt],Xt[dt],oe):E[dt];_?(y.copy(w.normals[nt]).multiplyScalar(L.x),b.copy(w.binormals[nt]).multiplyScalar(L.y),R.copy(M[nt]).add(y).add(b),pt(R.x,R.y,R.z)):pt(L.x,L.y,d/h*nt)}for(let nt=m-1;nt>=0;nt--){let dt=nt/m,L=f*Math.cos(dt*Math.PI/2),Ft=g*Math.sin(dt*Math.PI/2)+x;for(let st=0,At=N.length;st<At;st++){let mt=V(N[st],tt[st],Ft);pt(mt.x,mt.y,d+L)}for(let st=0,At=A.length;st<At;st++){let mt=A[st];bt=ot[st];for(let Vt=0,Tt=mt.length;Vt<Tt;Vt++){let D=V(mt[Vt],bt[Vt],Ft);_?pt(D.x,D.y+M[h-1].y,M[h-1].x+L):pt(D.x,D.y,d+L)}}}J(),ut();function J(){let nt=s.length/3;if(u){let dt=0,L=z*dt;for(let Ft=0;Ft<Q;Ft++){let st=U[Ft];Ht(st[2]+L,st[1]+L,st[0]+L)}dt=h+m*2,L=z*dt;for(let Ft=0;Ft<Q;Ft++){let st=U[Ft];Ht(st[0]+L,st[1]+L,st[2]+L)}}else{for(let dt=0;dt<Q;dt++){let L=U[dt];Ht(L[2],L[1],L[0])}for(let dt=0;dt<Q;dt++){let L=U[dt];Ht(L[0]+z*h,L[1]+z*h,L[2]+z*h)}}n.addGroup(nt,s.length/3-nt,0)}function ut(){let nt=s.length/3,dt=0;It(N,dt),dt+=N.length;for(let L=0,Ft=A.length;L<Ft;L++){let st=A[L];It(st,dt),dt+=st.length}n.addGroup(nt,s.length/3-nt,1)}function It(nt,dt){let L=nt.length;for(;--L>=0;){let Ft=L,st=L-1;st<0&&(st=nt.length-1);for(let At=0,mt=h+m*2;At<mt;At++){let Vt=z*At,Tt=z*(At+1),D=dt+Ft+Vt,C=dt+st+Vt,W=dt+st+Tt,K=dt+Ft+Tt;jt(D,C,W,K)}}}function pt(nt,dt,L){l.push(nt),l.push(dt),l.push(L)}function Ht(nt,dt,L){qt(nt),qt(dt),qt(L);let Ft=s.length/3,st=v.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);ce(st[0]),ce(st[1]),ce(st[2])}function jt(nt,dt,L,Ft){qt(nt),qt(dt),qt(Ft),qt(dt),qt(L),qt(Ft);let st=s.length/3,At=v.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);ce(At[0]),ce(At[1]),ce(At[3]),ce(At[1]),ce(At[2]),ce(At[3])}function qt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function ce(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $o[s.type]().fromJSON(s)),new i(n,t.options)}},px={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Z(r,o),new Z(a,l),new Z(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Z(o,1-l),new Z(c,1-d),new Z(u,1-g),new Z(x,1-p)]:[new Z(a,1-l),new Z(h,1-d),new Z(f,1-g),new Z(m,1-p)]}};function mx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pr=class i extends Qo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$i=class i extends Qo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ui=class i extends se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new T,g=new Z;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,M=v,_=v+n+1,w=v+n+2,b=v+1;a.push(M,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var zn=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new T,u=new T,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],M=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let b=w/e;d.x=-t*Math.cos(s+b*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+b*r)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(b+_,1-M),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let M=h[p][v+1],_=h[p][v],w=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&f.push(M,_,b),(p!==n-1||l<Math.PI)&&f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fi=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new T,d=new T,u=new T;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ea=class i extends se{constructor(t=new jo(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,l=new T,c=new Z,h=new T,d=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),p()}function m(M){h=t.getPointAt(M/e,h);let _=o.normals[M],w=o.binormals[M];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,R=Math.sin(y),S=-Math.cos(y);l.x=S*_.x+R*w.x,l.y=S*_.y+R*w.y,l.z=S*_.z+R*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let w=(s+1)*(M-1)+(_-1),b=(s+1)*M+(_-1),y=(s+1)*M+_,R=(s+1)*(M-1)+_;g.push(w,b,R),g.push(b,y,R)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new $o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var na=class extends Ee{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Gn=class extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vn=class extends Gn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function To(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,a=2*e-n;break;case Lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,l=2*n-e;break;case Lh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+v*o[c+w]+M*o[l+w]+_*o[d+w];return r}},Tc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Rc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=To(e,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:To(t.times,Array),values:To(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&gx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=tc;var Ji=class extends In{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Io;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends In{};Ac.prototype.ValueTypeName="color";var Cc=class extends In{};Cc.prototype.ValueTypeName="number";var Pc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends In{InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends In{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Io;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends In{};Dc.prototype.ValueTypeName="vector";var kd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ic=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},_x=new Ic,Dr=class{constructor(t){this.manager=t!==void 0?t:_x,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lc=class extends Dr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=kd.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=yr("img");function l(){h(),kd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var sa=class extends Dr{constructor(t){super(t)}load(t,e,n,s){let r=new an,o=new Lc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Gs=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ra=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ml=new Me,Hd=new T,zd=new T,Ir=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hd),zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zd),e.updateMatrixWorld(),ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uc=class extends Ir{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Bs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},oa=class extends Gs{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Uc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Gd=new Me,hr=new T,gl=new T,Oc=class extends Ir{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Z(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(hr),gl.copy(n.position),gl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(gl),n.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),Gd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd)}},Ln=class extends Gs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Nc=class extends Ir{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vs=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Vd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Vd(){return performance.now()}var eh="\\[\\]\\.:\\/",xx=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",vx="[^"+eh.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",nh),Mx=/(WCOD+)?/.source.replace("WCOD",vx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),Sx=new RegExp("^"+yx+Mx+Ex+bx+"$"),wx=["material","materials","bones","map"],Bc=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Bc;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ov=new Float32Array(1);var Wd=new Me,aa=class{constructor(t,e,n=0,s=1/0){this.ray=new Ri(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wd),this}intersectObject(t,e=!0,n=[]){return Fc(t,this,n,e),n.sort(Xd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fc(t[s],this,n,e);return n.sort(Xd),n}};function Xd(i,t){return i.distance-t.distance}function Fc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Fc(r[o],t,e,!0)}}var Lr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var la=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kc);var vu={type:"change"},rh={type:"start"},Mu={type:"end"},fa=new Ri,yu=new An,Tx=Math.cos(70*Oe.DEG2RAD),We=new T,cn=2*Math.PI,Te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sh=1e-6,pa=class extends la{constructor(t,e=null){super(t,e),this.state=Te.NONE,this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:es.ROTATE,MIDDLE:es.DOLLY,RIGHT:es.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new sn,this._lastTargetPosition=new T,this._quat=new sn().setFromUnitVectors(t.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lr,this._sphericalDelta=new Lr,this._scale=1,this._panOffset=new T,this._rotateStart=new Z,this._rotateEnd=new Z,this._rotateDelta=new Z,this._panStart=new Z,this._panEnd=new Z,this._panDelta=new Z,this._dollyStart=new Z,this._dollyEnd=new Z,this._dollyDelta=new Z,this._dollyDirection=new T,this._mouse=new Z,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ax.bind(this),this._onPointerDown=Rx.bind(this),this._onPointerUp=Cx.bind(this),this._onContextMenu=Nx.bind(this),this._onMouseWheel=Ix.bind(this),this._onKeyDown=Lx.bind(this),this._onTouchStart=Ux.bind(this),this._onTouchMove=Ox.bind(this),this._onMouseDown=Px.bind(this),this._onMouseMove=Dx.bind(this),this._interceptControlDown=Bx.bind(this),this._interceptControlUp=Fx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vu),this.update(),this.state=Te.NONE}update(t=null){let e=this.object.position;We.copy(e).sub(this.target),We.applyQuaternion(this._quat),this._spherical.setFromVector3(We),this.autoRotate&&this.state===Te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=cn:n>Math.PI&&(n-=cn),s<-Math.PI?s+=cn:s>Math.PI&&(s-=cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(We.setFromSpherical(this._spherical),We.applyQuaternion(this._quatInverse),e.copy(this.target).add(We),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=We.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=We.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fa.origin.copy(this.object.position),fa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fa.direction))<Tx?this.object.lookAt(this.target):(yu.setFromNormalAndCoplanarPoint(this.object.up,this.target),fa.intersectPlane(yu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sh||this._lastTargetPosition.distanceToSquared(this.target)>sh?(this.dispatchEvent(vu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?cn/60*this.autoRotateSpeed*t:cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){We.setFromMatrixColumn(e,0),We.multiplyScalar(-t),this._panOffset.add(We)}_panUp(t,e){this.screenSpacePanning===!0?We.setFromMatrixColumn(e,1):(We.setFromMatrixColumn(e,0),We.crossVectors(this.object.up,We)),We.multiplyScalar(t),this._panOffset.add(We)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;We.copy(s).sub(this.target);let r=We.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Z,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Rx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ax(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Cx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mu),this.state=Te.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Px(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Te.DOLLY;break;case es.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}break;case es.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(rh)}function Dx(i){switch(this.state){case Te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ix(i){this.enabled===!1||this.enableZoom===!1||this.state!==Te.NONE||(i.preventDefault(),this.dispatchEvent(rh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mu))}function Lx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Ux(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Te.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Te.TOUCH_PAN;break;default:this.state=Te.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Te.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Te.TOUCH_DOLLY_ROTATE;break;default:this.state=Te.NONE}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(rh)}function Ox(i){switch(this._trackPointer(i),this.state){case Te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Te.NONE}}function Nx(i){this.enabled!==!1&&i.preventDefault()}function Bx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Fx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},kx=new ks(-1,1,1,-1,0,1),oh=class extends se{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},Hx=new oh,Wn=class{constructor(t){this._mesh=new gt(Hx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,kx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ys=class extends rn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ee?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Mn.clone(t.uniforms),this.material=new Ee({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Wn(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Or=class extends rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ma=class extends rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ga=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Z);this._width=n.width,this._height=n.height,e=new Ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ys(qs),this.copyPass.material.blending=pn,this.clock=new Vs}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Or!==void 0&&(o instanceof Or?n=!0:o instanceof ma&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _a=class extends rn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new lt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Eu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Zs=class i extends rn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Z(t.x,t.y):new Z(256,256),this.clearColor=new lt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ue(r,o,{type:Ze}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new Ue(r,o,{type:Ze});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ue(r,o,{type:Ze});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Eu;this.highPassUniforms=Mn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Z(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=qs;this.copyUniforms=Mn.clone(h.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Lt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new lt,this.oldClearAlpha=1,this.basic=new zt,this.fsQuad=new Wn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Z(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ee({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Z(.5,.5)},direction:{value:new Z(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Zs.BlurDirectionX=new Z(1,0);Zs.BlurDirectionY=new Z(0,1);var js=class i extends rn{constructor(t,e,n,s){super(),this.renderScene=e,this.renderCamera=n,this.selectedObjects=s!==void 0?s:[],this.visibleEdgeColor=new lt(1,1,1),this.hiddenEdgeColor=new lt(.1,.04,.02),this.edgeGlow=0,this.usePatternTexture=!1,this.edgeThickness=1,this.edgeStrength=3,this.downSampleRatio=2,this.pulsePeriod=0,this._visibilityCache=new Map,this._selectionCache=new Set,this.resolution=t!==void 0?new Z(t.x,t.y):new Z(256,256);let r=Math.round(this.resolution.x/this.downSampleRatio),o=Math.round(this.resolution.y/this.downSampleRatio);this.renderTargetMaskBuffer=new Ue(this.resolution.x,this.resolution.y),this.renderTargetMaskBuffer.texture.name="OutlinePass.mask",this.renderTargetMaskBuffer.texture.generateMipmaps=!1,this.depthMaterial=new br,this.depthMaterial.side=ee,this.depthMaterial.depthPacking=$c,this.depthMaterial.blending=pn,this.prepareMaskMaterial=this.getPrepareMaskMaterial(),this.prepareMaskMaterial.side=ee,this.prepareMaskMaterial.fragmentShader=h(this.prepareMaskMaterial.fragmentShader,this.renderCamera),this.renderTargetDepthBuffer=new Ue(this.resolution.x,this.resolution.y,{type:Ze}),this.renderTargetDepthBuffer.texture.name="OutlinePass.depth",this.renderTargetDepthBuffer.texture.generateMipmaps=!1,this.renderTargetMaskDownSampleBuffer=new Ue(r,o,{type:Ze}),this.renderTargetMaskDownSampleBuffer.texture.name="OutlinePass.depthDownSample",this.renderTargetMaskDownSampleBuffer.texture.generateMipmaps=!1,this.renderTargetBlurBuffer1=new Ue(r,o,{type:Ze}),this.renderTargetBlurBuffer1.texture.name="OutlinePass.blur1",this.renderTargetBlurBuffer1.texture.generateMipmaps=!1,this.renderTargetBlurBuffer2=new Ue(Math.round(r/2),Math.round(o/2),{type:Ze}),this.renderTargetBlurBuffer2.texture.name="OutlinePass.blur2",this.renderTargetBlurBuffer2.texture.generateMipmaps=!1,this.edgeDetectionMaterial=this.getEdgeDetectionMaterial(),this.renderTargetEdgeBuffer1=new Ue(r,o,{type:Ze}),this.renderTargetEdgeBuffer1.texture.name="OutlinePass.edge1",this.renderTargetEdgeBuffer1.texture.generateMipmaps=!1,this.renderTargetEdgeBuffer2=new Ue(Math.round(r/2),Math.round(o/2),{type:Ze}),this.renderTargetEdgeBuffer2.texture.name="OutlinePass.edge2",this.renderTargetEdgeBuffer2.texture.generateMipmaps=!1;let a=4,l=4;this.separableBlurMaterial1=this.getSeperableBlurMaterial(a),this.separableBlurMaterial1.uniforms.texSize.value.set(r,o),this.separableBlurMaterial1.uniforms.kernelRadius.value=1,this.separableBlurMaterial2=this.getSeperableBlurMaterial(l),this.separableBlurMaterial2.uniforms.texSize.value.set(Math.round(r/2),Math.round(o/2)),this.separableBlurMaterial2.uniforms.kernelRadius.value=l,this.overlayMaterial=this.getOverlayMaterial();let c=qs;this.copyUniforms=Mn.clone(c.uniforms),this.materialCopy=new Ee({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:pn,depthTest:!1,depthWrite:!1}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new lt,this.oldClearAlpha=1,this.fsQuad=new Wn(null),this.tempPulseColor1=new lt,this.tempPulseColor2=new lt,this.textureMatrix=new Me;function h(d,u){let f=u.isPerspectiveCamera?"perspective":"orthographic";return d.replace(/DEPTH_TO_VIEW_Z/g,f+"DepthToViewZ")}}dispose(){this.renderTargetMaskBuffer.dispose(),this.renderTargetDepthBuffer.dispose(),this.renderTargetMaskDownSampleBuffer.dispose(),this.renderTargetBlurBuffer1.dispose(),this.renderTargetBlurBuffer2.dispose(),this.renderTargetEdgeBuffer1.dispose(),this.renderTargetEdgeBuffer2.dispose(),this.depthMaterial.dispose(),this.prepareMaskMaterial.dispose(),this.edgeDetectionMaterial.dispose(),this.separableBlurMaterial1.dispose(),this.separableBlurMaterial2.dispose(),this.overlayMaterial.dispose(),this.materialCopy.dispose(),this.fsQuad.dispose()}setSize(t,e){this.renderTargetMaskBuffer.setSize(t,e),this.renderTargetDepthBuffer.setSize(t,e);let n=Math.round(t/this.downSampleRatio),s=Math.round(e/this.downSampleRatio);this.renderTargetMaskDownSampleBuffer.setSize(n,s),this.renderTargetBlurBuffer1.setSize(n,s),this.renderTargetEdgeBuffer1.setSize(n,s),this.separableBlurMaterial1.uniforms.texSize.value.set(n,s),n=Math.round(n/2),s=Math.round(s/2),this.renderTargetBlurBuffer2.setSize(n,s),this.renderTargetEdgeBuffer2.setSize(n,s),this.separableBlurMaterial2.uniforms.texSize.value.set(n,s)}updateSelectionCache(){let t=this._selectionCache;function e(n){n.isMesh&&t.add(n)}t.clear();for(let n=0;n<this.selectedObjects.length;n++)this.selectedObjects[n].traverse(e)}changeVisibilityOfSelectedObjects(t){let e=this._visibilityCache;for(let n of this._selectionCache)t===!0?n.visible=e.get(n):(e.set(n,n.visible),n.visible=t)}changeVisibilityOfNonSelectedObjects(t){let e=this._visibilityCache,n=this._selectionCache;function s(r){if(r.isMesh||r.isSprite){if(!n.has(r)){let o=r.visible;(t===!1||e.get(r)===!0)&&(r.visible=t),e.set(r,o)}}else(r.isPoints||r.isLine)&&(t===!0?r.visible=e.get(r):(e.set(r,r.visible),r.visible=t))}this.renderScene.traverse(s)}updateTextureMatrix(){this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.renderCamera.projectionMatrix),this.textureMatrix.multiply(this.renderCamera.matrixWorldInverse)}render(t,e,n,s,r){if(this.selectedObjects.length>0){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,r&&t.state.buffers.stencil.setTest(!1),t.setClearColor(16777215,1),this.updateSelectionCache(),this.changeVisibilityOfSelectedObjects(!1);let a=this.renderScene.background;if(this.renderScene.background=null,this.renderScene.overrideMaterial=this.depthMaterial,t.setRenderTarget(this.renderTargetDepthBuffer),t.clear(),t.render(this.renderScene,this.renderCamera),this.changeVisibilityOfSelectedObjects(!0),this._visibilityCache.clear(),this.updateTextureMatrix(),this.changeVisibilityOfNonSelectedObjects(!1),this.renderScene.overrideMaterial=this.prepareMaskMaterial,this.prepareMaskMaterial.uniforms.cameraNearFar.value.set(this.renderCamera.near,this.renderCamera.far),this.prepareMaskMaterial.uniforms.depthTexture.value=this.renderTargetDepthBuffer.texture,this.prepareMaskMaterial.uniforms.textureMatrix.value=this.textureMatrix,t.setRenderTarget(this.renderTargetMaskBuffer),t.clear(),t.render(this.renderScene,this.renderCamera),this.renderScene.overrideMaterial=null,this.changeVisibilityOfNonSelectedObjects(!0),this._visibilityCache.clear(),this._selectionCache.clear(),this.renderScene.background=a,this.fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=this.renderTargetMaskBuffer.texture,t.setRenderTarget(this.renderTargetMaskDownSampleBuffer),t.clear(),this.fsQuad.render(t),this.tempPulseColor1.copy(this.visibleEdgeColor),this.tempPulseColor2.copy(this.hiddenEdgeColor),this.pulsePeriod>0){let l=.625+Math.cos(performance.now()*.01/this.pulsePeriod)*.75/2;this.tempPulseColor1.multiplyScalar(l),this.tempPulseColor2.multiplyScalar(l)}this.fsQuad.material=this.edgeDetectionMaterial,this.edgeDetectionMaterial.uniforms.maskTexture.value=this.renderTargetMaskDownSampleBuffer.texture,this.edgeDetectionMaterial.uniforms.texSize.value.set(this.renderTargetMaskDownSampleBuffer.width,this.renderTargetMaskDownSampleBuffer.height),this.edgeDetectionMaterial.uniforms.visibleEdgeColor.value=this.tempPulseColor1,this.edgeDetectionMaterial.uniforms.hiddenEdgeColor.value=this.tempPulseColor2,t.setRenderTarget(this.renderTargetEdgeBuffer1),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.separableBlurMaterial1,this.separableBlurMaterial1.uniforms.colorTexture.value=this.renderTargetEdgeBuffer1.texture,this.separableBlurMaterial1.uniforms.direction.value=i.BlurDirectionX,this.separableBlurMaterial1.uniforms.kernelRadius.value=this.edgeThickness,t.setRenderTarget(this.renderTargetBlurBuffer1),t.clear(),this.fsQuad.render(t),this.separableBlurMaterial1.uniforms.colorTexture.value=this.renderTargetBlurBuffer1.texture,this.separableBlurMaterial1.uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetEdgeBuffer1),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.separableBlurMaterial2,this.separableBlurMaterial2.uniforms.colorTexture.value=this.renderTargetEdgeBuffer1.texture,this.separableBlurMaterial2.uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetBlurBuffer2),t.clear(),this.fsQuad.render(t),this.separableBlurMaterial2.uniforms.colorTexture.value=this.renderTargetBlurBuffer2.texture,this.separableBlurMaterial2.uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetEdgeBuffer2),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.overlayMaterial,this.overlayMaterial.uniforms.maskTexture.value=this.renderTargetMaskBuffer.texture,this.overlayMaterial.uniforms.edgeTexture1.value=this.renderTargetEdgeBuffer1.texture,this.overlayMaterial.uniforms.edgeTexture2.value=this.renderTargetEdgeBuffer2.texture,this.overlayMaterial.uniforms.patternTexture.value=this.patternTexture,this.overlayMaterial.uniforms.edgeStrength.value=this.edgeStrength,this.overlayMaterial.uniforms.edgeGlow.value=this.edgeGlow,this.overlayMaterial.uniforms.usePatternTexture.value=this.usePatternTexture,r&&t.state.buffers.stencil.setTest(!0),t.setRenderTarget(n),this.fsQuad.render(t),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}this.renderToScreen&&(this.fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=n.texture,t.setRenderTarget(null),this.fsQuad.render(t))}getPrepareMaskMaterial(){return new Ee({uniforms:{depthTexture:{value:null},cameraNearFar:{value:new Z(.5,.5)},textureMatrix:{value:null}},vertexShader:`#include <morphtarget_pars_vertex>
				#include <skinning_pars_vertex>

				varying vec4 projTexCoord;
				varying vec4 vPosition;
				uniform mat4 textureMatrix;

				void main() {

					#include <skinbase_vertex>
					#include <begin_vertex>
					#include <morphtarget_vertex>
					#include <skinning_vertex>
					#include <project_vertex>

					vPosition = mvPosition;

					vec4 worldPosition = vec4( transformed, 1.0 );

					#ifdef USE_INSTANCING

						worldPosition = instanceMatrix * worldPosition;

					#endif

					worldPosition = modelMatrix * worldPosition;

					projTexCoord = textureMatrix * worldPosition;

				}`,fragmentShader:`#include <packing>
				varying vec4 vPosition;
				varying vec4 projTexCoord;
				uniform sampler2D depthTexture;
				uniform vec2 cameraNearFar;

				void main() {

					float depth = unpackRGBAToDepth(texture2DProj( depthTexture, projTexCoord ));
					float viewZ = - DEPTH_TO_VIEW_Z( depth, cameraNearFar.x, cameraNearFar.y );
					float depthTest = (-vPosition.z > viewZ) ? 1.0 : 0.0;
					gl_FragColor = vec4(0.0, depthTest, 1.0, 1.0);

				}`})}getEdgeDetectionMaterial(){return new Ee({uniforms:{maskTexture:{value:null},texSize:{value:new Z(.5,.5)},visibleEdgeColor:{value:new T(1,1,1)},hiddenEdgeColor:{value:new T(1,1,1)}},vertexShader:`varying vec2 vUv;

				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;

				uniform sampler2D maskTexture;
				uniform vec2 texSize;
				uniform vec3 visibleEdgeColor;
				uniform vec3 hiddenEdgeColor;

				void main() {
					vec2 invSize = 1.0 / texSize;
					vec4 uvOffset = vec4(1.0, 0.0, 0.0, 1.0) * vec4(invSize, invSize);
					vec4 c1 = texture2D( maskTexture, vUv + uvOffset.xy);
					vec4 c2 = texture2D( maskTexture, vUv - uvOffset.xy);
					vec4 c3 = texture2D( maskTexture, vUv + uvOffset.yw);
					vec4 c4 = texture2D( maskTexture, vUv - uvOffset.yw);
					float diff1 = (c1.r - c2.r)*0.5;
					float diff2 = (c3.r - c4.r)*0.5;
					float d = length( vec2(diff1, diff2) );
					float a1 = min(c1.g, c2.g);
					float a2 = min(c3.g, c4.g);
					float visibilityFactor = min(a1, a2);
					vec3 edgeColor = 1.0 - visibilityFactor > 0.001 ? visibleEdgeColor : hiddenEdgeColor;
					gl_FragColor = vec4(edgeColor, 1.0) * vec4(d);
				}`})}getSeperableBlurMaterial(t){return new Ee({defines:{MAX_RADIUS:t},uniforms:{colorTexture:{value:null},texSize:{value:new Z(.5,.5)},direction:{value:new Z(.5,.5)},kernelRadius:{value:1}},vertexShader:`varying vec2 vUv;

				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 texSize;
				uniform vec2 direction;
				uniform float kernelRadius;

				float gaussianPdf(in float x, in float sigma) {
					return 0.39894 * exp( -0.5 * x * x/( sigma * sigma))/sigma;
				}

				void main() {
					vec2 invSize = 1.0 / texSize;
					float sigma = kernelRadius/2.0;
					float weightSum = gaussianPdf(0.0, sigma);
					vec4 diffuseSum = texture2D( colorTexture, vUv) * weightSum;
					vec2 delta = direction * invSize * kernelRadius/float(MAX_RADIUS);
					vec2 uvOffset = delta;
					for( int i = 1; i <= MAX_RADIUS; i ++ ) {
						float x = kernelRadius * float(i) / float(MAX_RADIUS);
						float w = gaussianPdf(x, sigma);
						vec4 sample1 = texture2D( colorTexture, vUv + uvOffset);
						vec4 sample2 = texture2D( colorTexture, vUv - uvOffset);
						diffuseSum += ((sample1 + sample2) * w);
						weightSum += (2.0 * w);
						uvOffset += delta;
					}
					gl_FragColor = diffuseSum/weightSum;
				}`})}getOverlayMaterial(){return new Ee({uniforms:{maskTexture:{value:null},edgeTexture1:{value:null},edgeTexture2:{value:null},patternTexture:{value:null},edgeStrength:{value:1},edgeGlow:{value:1},usePatternTexture:{value:0}},vertexShader:`varying vec2 vUv;

				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;

				uniform sampler2D maskTexture;
				uniform sampler2D edgeTexture1;
				uniform sampler2D edgeTexture2;
				uniform sampler2D patternTexture;
				uniform float edgeStrength;
				uniform float edgeGlow;
				uniform bool usePatternTexture;

				void main() {
					vec4 edgeValue1 = texture2D(edgeTexture1, vUv);
					vec4 edgeValue2 = texture2D(edgeTexture2, vUv);
					vec4 maskColor = texture2D(maskTexture, vUv);
					vec4 patternColor = texture2D(patternTexture, 6.0 * vUv);
					float visibilityFactor = 1.0 - maskColor.g > 0.0 ? 1.0 : 0.5;
					vec4 edgeValue = edgeValue1 + edgeValue2 * edgeGlow;
					vec4 finalColor = edgeStrength * maskColor.r * edgeValue;
					if(usePatternTexture)
						finalColor += + visibilityFactor * (1.0 - maskColor.r) * (1.0 - patternColor.r);
					gl_FragColor = finalColor;
				}`,blending:Lt,depthTest:!1,depthWrite:!1,transparent:!0})}};js.BlurDirectionX=new Z(1,0);js.BlurDirectionY=new Z(0,1);var bu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var xa=class extends rn{constructor(){super();let t=bu;this.uniforms=Mn.clone(t.uniforms),this.material=new na({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Wn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ur?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var va=[{id:"long",code:"01",name:"\u9F99",en:"DRAGON PHASE",ui:"#ff465b",ink:"#ffb0b9",screenIndex:0,energy:{core:[4.8,.14,.24],mid:[3.55,.045,.1],deep:[1.7,.005,.025],soft:[5.6,.78,.82]}},{id:"ying",code:"02",name:"\u9E70",en:"EAGLE PHASE",ui:"#3d9eff",ink:"#a8d7ff",screenIndex:4,energy:{core:[.16,1.35,5.2],mid:[.04,.68,3.55],deep:[.005,.14,1.45],soft:[.3,2.2,5.6]}},{id:"xi",code:"03",name:"\u7280",en:"RHINO PHASE",ui:"#39df86",ink:"#a3ffca",screenIndex:3,energy:{core:[.32,4.7,1.25],mid:[.1,3.15,.72],deep:[.015,1.15,.25],soft:[.82,5.1,1.95]}},{id:"hu",code:"04",name:"\u864E",en:"TIGER PHASE",ui:"#ffae32",ink:"#ffdca1",screenIndex:1,energy:{core:[5.4,2.05,.16],mid:[4.05,1.18,.045],deep:[1.8,.32,.008],soft:[5.9,3.9,.82]}},{id:"he",code:"05",name:"\u7352",en:"MASTIFF PHASE",ui:"#e9f3f7",ink:"#ffffff",screenIndex:2,energy:{core:[3.25,3.4,3.65],mid:[2.42,2.56,2.82],deep:[.92,1,1.16],soft:[4.5,4.65,4.95]}}],zx=new Map(va.map(i=>[i.id,i]));function Di(i){return zx.get(i)||va[0]}var Su="assets/img/texture01.jpg";var wu="assets/img/texture02.jpg";var Tu="assets/img/texture03.jpg";var Ru="assets/img/texture04.jpg";var Au="assets/img/texture05.jpg";var Cu=[Su,wu,Tu,Ru,Au];var vt=Math.PI*2,Dt=Math.PI,Se=Dt/2,Ea=i=>Math.min(1,Math.max(0,i)),Ne=(i,t,e)=>{let n=Ea((e-i)/(t-i));return n*n*(3-2*n)};function Pu(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ss(i,t,{repeat:e=[1,1],srgb:n=!0}={}){let s=document.createElement("canvas");s.width=i,s.height=i;let r=s.getContext("2d");t(r,i);let o=new ln(s);return o.wrapS=Ti,o.wrapT=Ti,o.repeat.set(e[0],e[1]),o.anisotropy=8,n&&(o.colorSpace=Ce),o}function ya(i,t,e,n,s,r,o,a=!1){let l=Pu(e),c=i.createLinearGradient(0,0,t,t);c.addColorStop(0,n),c.addColorStop(.48,a?"#0b1b2b":"#b7c9dc"),c.addColorStop(1,s),i.fillStyle=c,i.fillRect(0,0,t,t);for(let g=0;g<38;g+=1){let x=l()*t,m=l()*t,p=20+l()*t*.32,v=4+l()*36;i.fillStyle=l()>.5?"rgba(255,255,255,.035)":"rgba(7,22,38,.055)",i.fillRect(x,m,p,v)}let h=a?5:4,d=t/h;i.lineWidth=Math.max(1,t/420);for(let g=0;g<=h;g+=1){let x=g*d;i.strokeStyle=r,i.strokeRect(x+1,1,t-2,t-2),i.beginPath(),i.moveTo(x,0),i.lineTo(x,t),i.moveTo(0,x),i.lineTo(t,x),i.stroke()}i.strokeStyle=a?"rgba(93,172,220,.16)":"rgba(19,47,76,.22)";for(let g=0;g<30;g+=1){let x=d*(1+Math.floor(l()*(h-1)))+(l()>.5?14:-12),m=l()*t,p=12+l()*82;i.beginPath(),l()>.45?(i.moveTo(x,m),i.lineTo(x+p,m)):(i.moveTo(x,m),i.lineTo(x,m+p*.55)),i.stroke()}for(let g=0;g<78;g+=1){let x=Math.floor(l()*h)*d+8,m=Math.floor(l()*h)*d+8;i.beginPath(),i.arc(x+l()*(d-16),m+l()*(d-16),t/380,0,vt),i.fillStyle=a?"rgba(134,194,224,.32)":"rgba(20,52,82,.36)",i.fill()}i.fillStyle=o;for(let g=0;g<(a?4:3);g+=1){let x=16+Math.floor(l()*(h-1))*d,m=t-22-Math.floor(l()*2)*18;i.globalAlpha=.7,i.fillRect(x,m,24+l()*38,2),i.globalAlpha=1}i.font=`${Math.round(t*.023)}px "Rajdhani", sans-serif`,i.fillStyle=a?"rgba(158,231,255,.38)":"rgba(17,45,70,.42)",i.fillText("EPR \u8DEF STRUCTURAL",17,25),i.fillText("QA 07",t-52,t-17);let u=i.getImageData(0,0,t,t),f=u.data;for(let g=0;g<f.length;g+=4){let x=(l()-.5)*12;f[g]=Math.max(0,Math.min(255,f[g]+x)),f[g+1]=Math.max(0,Math.min(255,f[g+1]+x)),f[g+2]=Math.max(0,Math.min(255,f[g+2]+x))}i.putImageData(u,0,0)}function Yx(i,t,e,n,s,r){let o=Pu(771);i.fillStyle=e,i.fillRect(0,0,t,t);let a=8,l=8,c=t/a,h=t/l;for(let d=0;d<l;d+=1)for(let u=0;u<a;u+=1){let f=i.createLinearGradient(u*c,d*h,(u+1)*c,(d+1)*h);f.addColorStop(0,n),f.addColorStop(1,e),i.fillStyle=f,i.fillRect(u*c+2,d*h+2,c-4,h-4),i.strokeStyle=s,i.lineWidth=1,i.strokeRect(u*c+2.5,d*h+2.5,c-5,h-5),o()>.9&&(i.fillStyle=r,i.globalAlpha=.3,i.fillRect(u*c+5,d*h+5,c-10,2),i.globalAlpha=1)}i.strokeStyle="rgba(207,251,255,.16)",i.lineWidth=2;for(let d=0;d<5;d+=1){let u=10+d*(t-20)/4;i.beginPath(),i.moveTo(u,0),i.lineTo(u,t),i.stroke()}}function Zx(i,t){i.fillStyle="#0b1119",i.fillRect(0,0,t,t),i.save(),i.translate(t/2,t/2),i.rotate(-Dt/4);for(let n=-t;n<t*1.2;n+=38)i.fillStyle="#d7a33d",i.fillRect(n,-t,18,t*2);i.restore();let e=i.createLinearGradient(0,0,0,t);e.addColorStop(0,"rgba(255,255,255,.18)"),e.addColorStop(1,"rgba(0,0,0,.3)"),i.fillStyle=e,i.fillRect(0,0,t,t)}function jx(i,t,e){i.clearRect(0,0,t,t),i.textAlign="left",i.textBaseline="alphabetic",i.fillStyle=e.color||"rgba(230,248,255,.9)",e.primary&&(i.font=`700 ${e.primarySize||128}px "Orbitron", sans-serif`,i.fillText(e.primary,6,e.primaryY||130)),e.secondary&&(i.fillStyle=e.color2||"rgba(142,210,232,.72)",i.font=`500 ${e.secondarySize||30}px "Rajdhani", sans-serif`,i.fillText(e.secondary,9,e.secondaryY||170)),e.code&&(i.fillStyle=e.color2||"rgba(142,210,232,.6)",i.font=`600 ${e.codeSize||23}px "Rajdhani", sans-serif`,i.fillText(e.code,9,e.codeY||204)),e.rule!==!1&&(i.strokeStyle=e.color2||"rgba(142,210,232,.5)",i.lineWidth=2,i.beginPath(),i.moveTo(8,e.ruleY||150),i.lineTo(e.ruleW||t-24,e.ruleY||150),i.stroke())}function Nr(i="rgba(255,255,255,1)",t="rgba(255,255,255,0)",e=128){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=s.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);r.addColorStop(0,i),r.addColorStop(.18,i),r.addColorStop(.52,t),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,e,e);let o=new ln(n);return o.colorSpace=Ce,o}function Kx(){let i=ss(512,(z,Q)=>ya(z,Q,737,"#e1e8ef","#91a9c1","rgba(31,63,91,.3)","rgba(255,166,74,.8)",!1)),t=ss(512,(z,Q)=>{ya(z,Q,737,"#b9b9b9","#747474","rgba(20,20,20,.8)","rgba(255,255,255,.3)",!1)},{srgb:!1}),e=ss(512,(z,Q)=>ya(z,Q,149,"#10243a","#050c17","rgba(80,157,204,.28)","rgba(90,228,255,.9)",!0)),n=ss(512,(z,Q)=>{ya(z,Q,149,"#7c7c7c","#1c1c1c","rgba(5,5,5,.8)","rgba(255,255,255,.2)",!0)},{srgb:!1}),s=ss(512,(z,Q)=>Yx(z,Q,"#061a33","#0d3e70","rgba(114,218,255,.34)","#62e6ff")),r=ss(256,Zx),o=Nr("rgba(255,255,255,1)","rgba(190,239,255,.3)"),a=Nr("rgba(132,252,255,.9)","rgba(41,183,255,.24)"),l=Nr("rgba(255,177,210,.95)","rgba(255,56,124,.26)"),c=Nr("rgba(255,222,175,.92)","rgba(255,128,55,.2)"),h=Nr("rgba(255,255,255,1)","rgba(186,245,255,.2)"),d=new Vn({color:12833761,map:i,bumpMap:t,bumpScale:.028,metalness:.38,roughness:.32,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:1.05}),u=d.clone();u.color.setHex(15923195),u.roughness=.24,u.metalness=.28;let f=new Gn({color:13228262,metalness:.28,roughness:.48,envMapIntensity:.85}),g=new Vn({color:796482,map:e,bumpMap:n,bumpScale:.022,metalness:.76,roughness:.24,clearcoat:.6,clearcoatRoughness:.28,envMapIntensity:1.35}),x=g.clone();x.color.setHex(1326180),x.roughness=.19,x.clearcoat=.8;let m=new Gn({color:330515,metalness:.7,roughness:.34,envMapIntensity:.7}),p=new Gn({color:3820895,metalness:.92,roughness:.27,envMapIntensity:1.2}),v=new Gn({color:9413813,metalness:.9,roughness:.24,envMapIntensity:1.15}),M=new Gn({color:13797976,metalness:.82,roughness:.33,envMapIntensity:1.2}),_=new Vn({color:13230572,metalness:1,roughness:.1,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.8}),w=new Vn({color:14214896,metalness:.18,roughness:.28,clearcoat:1,clearcoatRoughness:.14,emissive:1718602,emissiveIntensity:.12,envMapIntensity:1.2}),b=new Vn({color:15661567,map:i,metalness:.18,roughness:.3,clearcoat:.4,clearcoatRoughness:.26,side:ee,envMapIntensity:1.35}),y=new Vn({color:2850525,map:s,emissive:735846,emissiveIntensity:1.1,metalness:.55,roughness:.22,clearcoat:.8,clearcoatRoughness:.15,envMapIntensity:1.7}),R=new Gn({color:16777215,map:r,metalness:.25,roughness:.5}),S=new zt({color:new lt(.22,2.15,2.65),transparent:!0,opacity:.98,toneMapped:!1}),E=new zt({color:new lt(.09,.72,2.45),transparent:!0,opacity:.82,toneMapped:!1}),A=new zt({color:new lt(2.55,.16,.57),transparent:!0,opacity:.95,toneMapped:!1}),I=new zt({color:new lt(1.9,2.65,3),transparent:!0,opacity:.88,toneMapped:!1}),U=new zt({color:new lt(2.4,1.08,.22),transparent:!0,opacity:.95,toneMapped:!1}),N=new Vn({color:7596799,metalness:.1,roughness:.08,transmission:.3,thickness:.4,transparent:!0,opacity:.42,clearcoat:1,emissive:1609927,emissiveIntensity:.7,envMapIntensity:2.2,depthWrite:!1}),V=new zt({color:new lt(.4,1,1.2),transparent:!0,opacity:.9,toneMapped:!1});return{white:d,whiteSilk:u,ivory:f,navy:g,navySilk:x,ink:m,gunmetal:p,titanium:v,copper:M,chrome:_,ceramic:w,radiator:b,solar:y,hazard:R,glowCyan:S,glowBlue:E,glowPink:A,glowWhite:I,glowWarm:U,glowGlass:N,bladeEdge:V,maps:{whiteMap:i,darkMap:e,cellMap:s,hazardMap:r,starWhiteMap:o,glowCyanMap:a,glowPinkMap:l,glowWarmMap:c,glowWhiteMap:h,whiteBump:t,darkBump:n}}}function O(i,t,e,n,s=0,r=0,o=0){let a=new gt(new hi(i,t,e),n);return a.position.set(s,r,o),a}function rt(i,t,e,n,s,r=0,o=0,a=48,l=!1){let c=new pe(i,t,e,a,1,l);c.rotateZ(-Se);let h=new gt(c,n);return h.position.set(s,r,o),h}function de(i,t,e,n,s=0,r=0,o=0,a=32,l=!1){let c=new gt(new pe(i,t,e,a,1,l),n);return c.position.set(s,r,o),c}function ht(i,t,e,n=0,s=16,r=72,o=vt){let a=new fi(i,t,s,r,o);a.rotateY(Se);let l=new gt(a,e);return l.position.x=n,l}function xe(i,t,e,n=0,s=8,r=40){let o=new fi(i,t,s,r);o.rotateX(Se);let a=new gt(o,e);return a.position.y=n,a}function ke(i,t,e,{bevel:n=.02,segments:s=1}={}){let r=new Pi;r.moveTo(i[0][0],i[0][1]);for(let l=1;l<i.length;l+=1)r.lineTo(i[l][0],i[l][1]);r.closePath();let o=new Ki(r,{depth:t,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelSegments:s,curveSegments:8});return o.translate(0,0,-t/2),o.rotateY(Se),new gt(o,e)}function is(i,t,e,n,s,r=8,o=0){let a=new Pi,l=new Zi;for(let d=0;d<r;d+=1){let u=o+d/r*vt,f=Math.cos(u)*i,g=Math.sin(u)*i,x=Math.cos(u)*t,m=Math.sin(u)*t;d===0?(a.moveTo(f,g),l.moveTo(x,m)):(a.lineTo(f,g),l.lineTo(x,m))}a.closePath(),l.closePath(),a.holes.push(l);let c=new Ki(a,{depth:e,bevelEnabled:!1});c.translate(0,0,-e/2),c.rotateY(Se);let h=new gt(c,n);return h.position.x=s,h}function Xn(i,t,e,n,s){let r=new Pi;r.absarc(0,0,i,0,vt,!1);let o=new Zi;o.absarc(0,0,t,0,vt,!0),r.holes.push(o);let a=new Ki(r,{depth:e,bevelEnabled:!1,curveSegments:48});a.translate(0,0,-e/2),a.rotateY(Se);let l=new gt(a,n);return l.position.x=s,l}function ah(i,t,e,n=48,s=6){let r=new Tr(i),o=new ea(r,n,t,s,!1);return new gt(o,e)}function $x(i,t,e,{width:n=2.1,height:s=.8,tone:r="light"}={}){let o=ss(512,(l,c)=>jx(l,c,{primary:i,secondary:t,code:e,color:r==="light"?"rgba(18,43,65,.95)":"rgba(228,249,255,.94)",color2:r==="light"?"rgba(27,82,111,.8)":"rgba(102,220,255,.72)",primarySize:92,primaryY:116,ruleY:140,ruleW:390,secondarySize:27,secondaryY:180,codeSize:22,codeY:210}),{repeat:[1,1]});o.wrapS=o.wrapT=ii;let a=new zt({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1});return new gt(new qi(n,s),a)}function $t(i,t,e,n=.8){let s=new Ye({map:i,color:t,transparent:!0,opacity:n,blending:Lt,depthWrite:!1,toneMapped:!1}),r=new $e(s);return r.scale.set(e,e,1),r}function Jx(i,t,e,n,s,r=.035,o=0){let a=new ct;for(let l=0;l<n;l+=1){let c=o+l/n*vt,h=new gt(new pe(r,r,.04,6),t);h.rotation.x=Se,h.position.set(s,Math.cos(c)*e,Math.sin(c)*e),h.rotation.y=c,a.add(h)}return i.add(a),a}function Qx(i,t){return i.userData.part=t,i.traverse(e=>{e.isMesh&&(e.userData.part=t,e.castShadow=!1,e.receiveShadow=!1)}),i}function be(i,t,e,n,s=10){let r=new T().subVectors(t,i),o=r.length(),a=new pe(e,e,o,s,1,!1),l=new gt(a,n);return l.position.copy(i).add(t).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new T(0,1,0),r.normalize()),l}function Ma(i,t,e,n=.02){let s=new Pi;s.moveTo(i[0][0],i[0][1]);for(let o=1;o<i.length;o+=1)s.lineTo(i[o][0],i[o][1]);s.closePath();let r=new Ki(s,{depth:t,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelSegments:1,curveSegments:8});return r.translate(0,0,-t/2),new gt(r,e)}var ba=class{constructor(){this.materials=Kx(),this.root=new ct,this.root.name="EPR-LS07",this.root.rotation.set(.02,-.03,.075),this.root.position.set(1.25,.18,0),this.explode=0,this.explodeTarget=0,this.armorId="long",this.armorBindings=[],this.armorLights=[],this.plasmaRingRotation=0,this.plasmaRingTargetRotation=0,this.plasmaRingTween=null,this.cradleEmitters=[],this.partGroups=new Map,this.partMeshes=new Map,this.assemblies=[],this.spinners=[],this.bladeRoots=[],this.bladeConnectors=[],this.bladeSecondaries=[],this.scissorArms=[],this.petalLaser=null,this.petalNetApexes=[],this.petalEnergyRelay=null,this.engineEnergy=null,this.energyFlow=null,this.energyBeam=null,this.earthRadius=70,this.earthTarget=new T(-132.8,-487.3,-979.3),this.earthTargetLocal=new T(-132.8,-487.3,-979.3),this.earthAimPoint=new T(-65.6,-7,-51.9),this.earthAimPointLocal=new T(-65.6,-7,-51.9),this.axialLinks=[],this.energyClaws=[],this.energySparks=[],this.energyRings=[],this.interstageDishes=[],this.energyBridge=null,this.hexHalves=[],this.cradlePipes=[],this.cradlePipeCoreMat=null,this.plasmaMuzzles=[],this.plasmaRedMat=null,this.finRoots=[],this.radiatorPanels=[],this.railProngs=[],this.cablePulses=[],this.beacons=[],this.energySprites=[],this.nodeSprites=[],this.pinkLights=[],this.floatingBits=[],this._createGroup("bus"),this._createGroup("fins"),this._createGroup("radiator"),this._createGroup("thruster"),this._createGroup("sensor"),this._createGroup("cradle"),this._createGroup("hub"),this._createGroup("core"),this._createGroup("blade"),this._createGroup("rails"),this.partGroups.get("thruster").position.set(-9.85,0,0),this.partGroups.get("bus").position.set(-5.5,0,0),this.partGroups.get("fins").position.set(-5.5,0,0),this.partGroups.get("radiator").position.set(-5.5,0,0),this.partGroups.get("sensor").position.set(-5.5,0,0),this.partGroups.get("cradle").position.set(-2.7,0,0),this.partGroups.get("hub").position.set(.64,0,0),this.partGroups.get("core").position.set(.64,0,0),this.partGroups.get("blade").position.set(6.52,0,0),this.partGroups.get("rails").position.set(7.12,0,0),this._buildBus(this.partGroups.get("bus")),this._buildFins(this.partGroups.get("fins")),this._buildRadiators(this.partGroups.get("radiator")),this._buildThruster(this.partGroups.get("thruster")),this._buildSensor(this.partGroups.get("sensor")),this._buildCradle(this.partGroups.get("cradle")),this._buildHub(this.partGroups.get("hub")),this._buildCore(this.partGroups.get("core")),this._buildBlades(this.partGroups.get("blade")),this._buildRails(this.partGroups.get("rails")),this._buildInterstageDishes(),this._buildEnergyBridge(this.partGroups.get("bus")),this._buildEnergyLaunch(),this._buildPetalEnergyRelay();for(let[t,e]of this.partGroups){Qx(e,t);let n=[];e.traverse(s=>{s.isMesh&&n.push(s)}),this.partMeshes.set(t,n)}this._buildAxialLinks(),this._setupAssemblies(),this._collectBeacons(),this._bindArmorMaterials(),this.setArmorTheme("long")}_createGroup(t){let e=new ct;return e.name=`EPR-${t.toUpperCase()}`,e.userData.part=t,this.root.add(e),this.partGroups.set(t,e),e}_buildInterstageDishes(){let t=this.materials,n=2.2*1.2*1.5,s=n*1.5,r=t.ivory.clone();r.color.setHex(14477294),r.metalness=.58,r.roughness=.3,r.side=ee,r.needsUpdate=!0;let o=[{id:"01",parent:this.partGroups.get("thruster"),x:-5.23,radius:n*.5,inner:.75,closedTilt:-.82,openTilt:-.25,supportFrom:-5.93,supportRadius:.78,rib:t.titanium,rim:t.chrome},{id:"02",parent:this.partGroups.get("bus"),x:-6.97,radius:s*.5,inner:.93,closedTilt:.82,openTilt:.25,supportFrom:-6.27,supportRadius:.9,rib:t.copper,rim:t.titanium}];for(let a of o){let l=a.parent,c=12,h=a.inner,d=a.radius-h,u=new ct;u.name=`EPR-FAN-DISH-${a.id}`,u.position.x=a.x,l.add(u),u.add(ht(h*.96,.05,t.titanium,0,8,64)),u.add(ht(h*.8,.03,t.chrome,.02,6,56)),u.add(ht(h*.62,.024,t.glowCyan,.04,6,48));for(let g=0;g<6;g+=1){let x=g/6*vt+Dt/12,m=O(.055,h*.5,.07,t.titanium,0,Math.cos(x)*h*.72,Math.sin(x)*h*.72);m.rotation.x=x,u.add(m)}l.add(ht(h*.82,.028,t.titanium,a.supportFrom,6,48)),l.add(ht(h*.66,.016,t.glowCyan,a.supportFrom,6,48));for(let g=0;g<3;g+=1){let x=g/3*vt+Dt/6,m=new T(a.supportFrom,Math.cos(x)*a.supportRadius,Math.sin(x)*a.supportRadius),p=new T(a.x,Math.cos(x)*h*.92,Math.sin(x)*h*.92);l.add(be(m,p,.028,t.titanium,8));let v=m.clone().lerp(p,.55),M=O(.14,.14,.14,t.ink,v.x,v.y,v.z);l.add(M);let _=O(.22,.2,.2,t.whiteSilk,a.supportFrom+.08,m.y,m.z);_.rotation.x=x,l.add(_)}let f=[];for(let g=0;g<c;g+=1){let x=g/c*vt,m=new ct;m.rotation.x=x,u.add(m);let p=new gt(new pe(.06,.06,.3,10),t.chrome);p.rotation.x=Se,p.position.y=h,m.add(p),m.add(O(.26,.16,.22,t.gunmetal,0,h*.99,0));let v=new ct;v.position.y=h,v.rotation.z=a.closedTilt,m.add(v);let M=vt*h/c*.82,_=vt*a.radius/c*.82,w=[[-M*.5,.015],[M*.5,.015],[_*.5,d*.975],[-_*.5,d*.975]];v.add(ke(w,.055,r,{bevel:.01,segments:1}));for(let b of[-1,1]){v.add(be(new T(b*.05,.01,0),new T(b*.075,d*.975,0),.014,a.rib,6));for(let y of[-1,1])v.add(be(new T(b*.05,.02,y*M*.46),new T(b*.075,d*.975,y*_*.46),.011,a.rim,5));v.add(O(.018,.025,_*.7,t.glowCyan,b*.095,d*.982,0))}v.add(O(.12,.028,_*.92,t.gunmetal,0,d*.58,0)),v.add(O(.12,.045,_+.05,a.rim,0,d*.975,0)),f.push(v)}this.interstageDishes.push({group:u,petals:f,closedTilt:a.closedTilt,openTilt:a.openTilt})}}_buildEnergyBridge(t){let e=this.materials,n=new ct;n.name="EPR-ENERGY-BRIDGE",n.position.set(-3.14,0,0),t.add(n);let s=new zt({color:new lt(.34,2.8,3.3),transparent:!0,opacity:0,blending:Lt,depthWrite:!1,toneMapped:!1,side:ee}),r=new zt({color:new lt(.45,2.2,2.6),transparent:!0,opacity:.08,blending:Lt,depthWrite:!1,toneMapped:!1}),o=new zt({color:new lt(.6,3.2,3.6),transparent:!0,opacity:.08,blending:Lt,depthWrite:!1,toneMapped:!1,side:ee});n.add(rt(.36,.58,.34,e.ink,.14,0,0,28)),n.add(ht(.64,.04,e.titanium,.02,8,56)),n.add(ht(.48,.028,e.glowCyan,.2,6,48));for(let b=0;b<4;b+=1){let y=b/4*vt+Dt/4,R=new T(.02,Math.cos(y)*.53,Math.sin(y)*.53),S=new T(.38,Math.cos(y)*.78,Math.sin(y)*.78);n.add(be(R,S,.032,e.titanium,8));let E=O(.2,.16,.16,e.whiteSilk,.16,Math.cos(y)*.62,Math.sin(y)*.62);E.rotation.x=y,n.add(E)}let a=new ct;n.add(a),a.add(rt(.52,.52,1.16,e.ink,.95,0,0,24)),a.add(rt(.44,.44,1.1,s,.95,0,0,20));for(let b=0;b<8;b+=1){let y=b/8*vt+Dt/8,R=O(1.14,.2,.43,e.whiteSilk,.95,Math.cos(y)*.8,Math.sin(y)*.8);R.rotation.x=y,a.add(R);let S=O(1.22,.055,.09,e.titanium,.95,Math.cos(y)*.94,Math.sin(y)*.94);S.rotation.x=y,a.add(S);let E=O(.94,.018,.11,r,.95,Math.cos(y+Dt/8)*.92,Math.sin(y+Dt/8)*.92);if(E.rotation.x=y+Dt/8,a.add(E),b%2===0){let A=O(.16,.045,.16,e.glowPink,.94,Math.cos(y)*.96,Math.sin(y)*.96);A.rotation.x=y,a.add(A)}}a.add(ht(.94,.055,e.titanium,.37,8,64)),a.add(ht(.99,.045,e.ink,1.53,8,64)),a.add(ht(.72,.024,o,.61,6,48)),a.add(ht(.8,.022,o,1.28,6,48));for(let b=0;b<3;b+=1){let y=b/3*vt+Dt/6,R=new T(.42,Math.cos(y)*.58,Math.sin(y)*.58),S=new T(1.48,Math.cos(y)*.58,Math.sin(y)*.58);a.add(be(R,S,.022,e.chrome,6));let E=O(.28,.07,.13,e.gunmetal,.58,Math.cos(y)*.7,Math.sin(y)*.7);E.rotation.x=y,a.add(E)}let l=new ct;a.add(l),l.add(ht(.9,.026,e.glowCyan,.76,6,56));for(let b=0;b<6;b+=1){let y=b/6*vt,R=O(.16,.035,.3,e.whiteSilk,.76,Math.cos(y)*.93,Math.sin(y)*.93);R.rotation.x=y,l.add(R)}n.add(rt(.66,.58,.22,e.titanium,1.63,0,0,24)),n.add(ht(.6,.03,e.chrome,1.75,6,48));let c=new ct;c.position.x=1.55,n.add(c),c.add(rt(.46,.52,.96,e.gunmetal,.5,0,0,24)),c.add(rt(.34,.4,.92,e.ink,.5,0,0,18));for(let b=0;b<3;b+=1){let y=b/3*vt+Dt/3,R=O(.84,.09,.16,e.whiteSilk,.48,Math.cos(y)*.52,Math.sin(y)*.52);R.rotation.x=y,c.add(R);let S=O(.7,.018,.05,r,.48,Math.cos(y+.12)*.57,Math.sin(y+.12)*.57);S.rotation.x=y+.12,c.add(S)}c.add(ht(.54,.03,e.titanium,.09,6,44)),c.add(ht(.54,.03,e.titanium,.89,6,44)),c.add(rt(.42,.35,.08,e.whiteSilk,.97,0,0,20)),c.add(ht(.4,.022,o,.99,6,36)),c.add(O(.06,.02,.16,e.glowCyan,.98,.34,0));let h=new ct;n.add(h),h.position.x=2.43,h.add(rt(1.16,1.16,.13,e.ink,0,0,0,36,!0)),h.add(ht(1.17,.075,e.whiteSilk,0,8,64)),h.add(ht(1.02,.05,e.titanium,.08,6,56)),h.add(ht(.83,.035,o,-.03,6,48)),h.add(ht(.66,.035,e.chrome,.03,6,40));for(let b=0;b<8;b+=1){let y=b/8*vt+Dt/8,R=O(.26,.16,.18,b%2?e.whiteSilk:e.titanium,0,Math.cos(y)*1.04,Math.sin(y)*1.04);R.rotation.x=y,h.add(R);let S=O(.1,.035,.08,b===0?e.glowPink:e.glowCyan,-.1,Math.cos(y)*1.18,Math.sin(y)*1.18);S.rotation.x=y,h.add(S);let E=O(.1,.06,.5,e.gunmetal,.01,Math.cos(y)*.74,Math.sin(y)*.74);E.rotation.x=y,h.add(E)}for(let b=0;b<3;b+=1){let y=b/3*vt+Dt/6,R=O(.34,.11,.18,e.whiteSilk,-.22,Math.cos(y)*.78,Math.sin(y)*.78);R.rotation.x=y,h.add(R),h.add(O(.08,.04,.05,e.glowCyan,-.4,Math.cos(y)*.78,Math.sin(y)*.78))}h.add(rt(.44,.52,.44,e.gunmetal,.32,0,0,24)),h.add(ht(.55,.035,e.titanium,.54,6,48));for(let b=0;b<3;b+=1){let y=b/3*vt+Dt/6,R=O(.48,.055,.08,e.whiteSilk,.3,Math.cos(y)*.82,Math.sin(y)*.82);R.rotation.x=y,h.add(R)}let d=[];for(let b=0;b<4;b+=1){let y=new ct;y.rotation.x=Dt/4+b*Dt/2,h.add(y),y.add(O(.18,.34,.22,e.whiteSilk,-.14,1.28,0)),y.add(O(.1,.06,.16,e.gunmetal,-.14,1.43,0)),y.add(O(.2,.06,.26,e.whiteSilk,-.14,1.46,0)),y.add(O(.09,.025,.18,e.glowCyan,-.25,1.46,0));let R=$t(e.maps.glowCyanMap,10419199,.38,0);R.position.set(-.24,1.46,0),y.add(R),d.push(R)}let u=new ct;h.add(u),u.add(ht(.9,.02,e.glowCyan,.02,5,44));for(let b=0;b<6;b+=1){let y=b/6*vt;u.add(O(.1,.035,.22,e.titanium,.02,Math.cos(y)*.9,Math.sin(y)*.9).rotateX(y))}let f=Dt/4,g=[[-.16,.02],[-.21,.18],[-.15,1.55],[-.08,2.06],[0,2.2],[.08,2.06],[.15,1.55],[.21,.18],[.16,.02]],x=[];for(let b=0;b<4;b+=1){let y=new ct;y.rotation.x=f+b*Dt/2,n.add(y),y.add(O(.36,.54,.42,e.whiteSilk,1.05,1.13,0)),y.add(O(.26,.24,.3,e.gunmetal,1.05,1.37,0));let R=new ct;R.position.set(1.05,1.38,0),R.rotation.z=Dt/4,y.add(R);let S=new gt(new pe(.16,.16,.42,16),e.ink);S.rotation.x=Se,R.add(S);for(let N of[-.21,.21]){let V=new gt(new pe(.1,.1,.035,12),e.titanium);V.rotation.x=Se,V.position.z=N,R.add(V)}let E=ke(g,.16,e.whiteSilk,{bevel:.018,segments:1});R.add(E);let A=ke(g.map(([N,V])=>[N*.55,V]),.05,e.navySilk,{bevel:.008,segments:1});A.position.x=.1,R.add(A);for(let N of[-1,1])R.add(be(new T(N*.07,.05,0),new T(N*.1,2.05,0),.018,e.titanium,6)),R.add(O(.016,1.4,.025,e.glowCyan,N*.1,1.05,.13));R.add(O(.25,.12,.34,e.gunmetal,0,.12,0)),R.add(O(.3,.05,.22,e.titanium,0,.34,0)),R.add(O(.23,.18,.34,e.whiteSilk,.02,2.14,0)),R.add(O(.14,.05,.24,e.glowCyan,.02,2.22,0));for(let[N,V]of[[-.14,-.03],[0,0],[.14,.03]]){let z=O(.11,.22,.075,e.ink,.02,2.26,N);z.rotation.x=V,R.add(z),R.add(O(.065,.045,.05,e.glowCyan,.02,2.37,N+V))}let I=be(new T(.17,.25,.12),new T(.17,1.3,.12),.026,e.chrome,8);R.add(I);let U=$t(e.maps.glowCyanMap,10419199,.42,0);U.position.set(.02,2.2,0),R.add(U),x.push({pivot:R,tipGlow:U})}let m=new ct;n.add(m);let p=[];for(let b=0;b<4;b+=1){let y=o.clone();y.opacity=0;let R=ht(.65+b*.045,.018,y,0,5,36);m.add(R),p.push({mesh:R,material:y,phase:b/4,speed:.13+b*.011})}let v=[];for(let b=0;b<10;b+=1){let y=$t(e.maps.glowCyanMap,b%3===0?16747460:9435647,.28+b%3*.08,0);y.userData.phase=b/10,y.userData.speed=.16+b%4*.022,y.userData.angle=b*2.13%vt,y.userData.radius=.62+b%3*.11,m.add(y),v.push(y)}let M=new Ln(7206911,0,5.2,2);M.position.set(.95,.25,0),n.add(M);let _=$t(e.maps.glowCyanMap,8255743,2.1,0);_.position.set(.95,0,0),n.add(_);let w=$t(e.maps.glowCyanMap,10025983,.9,0);w.position.set(2.4,0,0),n.add(w),this.energyBridge={group:n,body:a,collar:l,slide:c,ringGroup:h,ringRotor:u,claws:x,coreMat:s,windowMat:r,ringGlowMat:o,pulseGroup:m,pulseRings:p,pulses:v,chargeLight:M,halo:_,dockFlare:w,ringPadGlows:d,clawArmLength:2.2}}_buildAxialLinks(){let t=this.materials,e=[{id:"thruster-bus",aGroup:"thruster",aLocal:new T(-5.93,0,0),bGroup:"bus",bLocal:new T(-6.27,0,0),radius:1.06,sleeve:t.navySilk,glow:t.glowCyan,style:"bellows",extended:!0},{id:"bus-cradle",aGroup:"bus",aLocal:new T(-3.14,0,0),bGroup:"cradle",bLocal:new T(-2.96,0,0),radius:1.18,sleeve:t.whiteSilk,glow:t.glowBlue,style:"cage"},{id:"cradle-hub",aGroup:"cradle",aLocal:new T(.08,0,0),bGroup:"hub",bLocal:new T(-.68,0,0),radius:1.28,sleeve:t.titanium,glow:t.glowCyan,style:"telescope"},{id:"blade-rails",aGroup:"blade",aLocal:new T(.58,0,0),bGroup:"rails",bLocal:new T(1.04,0,0),radius:.95,sleeve:t.navySilk,glow:t.glowCyan,style:"coil"}];for(let n of e){let s=new ct;s.name=`EPR-AXIAL-${n.id.toUpperCase()}`,this.root.add(s),this._decorateAxialLink(s,n),this.axialLinks.push({...n,group:s});for(let a=0;a<2;a+=1){let l=new zt({color:new lt(3.2,.035,.08),transparent:!0,opacity:0,blending:Lt,depthWrite:!1,side:ee,toneMapped:!1}),c=xe(n.radius*.92,.07,l,0,8,48);s.add(c);let h=$t(t.maps.glowPinkMap,16720952,n.radius*1.75,0);h.visible=!1,s.add(h),this.axialEnergyPulses.push({ring:c,mat:l,glow:h,phase:a*.5+this.axialLinks.length*.11,speed:.15+this.axialLinks.length%3*.02})}let r=new zt({color:new lt(3.4,.02,.055),transparent:!0,opacity:0,blending:Lt,depthWrite:!1,toneMapped:!1}),o=de(n.radius*.105,n.radius*.085,.9,r,0,.5,0,10);s.add(o),this.axialEnergyCores.push({core:o,mat:r})}}_decorateAxialLink(t,e){let n=this.materials,s=e.radius,r=e.sleeve,o=e.glow;t.add(de(.032*s,.032*s,.94,n.chrome,0,.5,0,8)),t.add(de(.018*s,.018*s,.9,o,0,.5,0,6)),t.add(de(.3*s,.37*s,.052,n.ink,0,.026,0,24)),t.add(xe(.38*s,.016,n.chrome,.052,6,40)),t.add(de(.2*s,.29*s,.1,r,0,.1,0,24)),t.add(xe(.26*s,.013,n.titanium,.155,6,36));for(let a=0;a<4;a+=1){let l=a/4*vt+Dt/4;t.add(O(.045*s,.018,.03*s,n.ink,Math.cos(l)*.27*s,.062,Math.sin(l)*.27*s).rotateY(-l))}if(e.style==="bellows"){for(let a=0;a<7;a+=1)t.add(xe((.2+a*.008)*s,.012,a%2?n.titanium:n.ink,.18+a*.025,6,30));t.add(de(.16*s,.2*s,.18,n.gunmetal,0,.3,0,18)),t.add(O(.065*s,.014,.065*s,n.hazard,.21*s,.2,0,0))}else if(t.add(de(.2*s,.16*s,.17,r,0,.245,0,20)),t.add(xe(.22*s,.014,n.chrome,.17,6,36)),t.add(xe(.195*s,.012,n.glowCyan,.325,5,32)),e.style==="coil")for(let a=0;a<5;a+=1)t.add(xe(.205*s,.012,n.titanium,.2+a*.035,5,28));t.add(de(.3*s,.22*s,.055,n.whiteSilk,0,.4,0,26)),t.add(xe(.31*s,.017,n.ink,.43,8,40)),t.add(de(.14*s,.14*s,.15,o,0,.51,0,20));for(let a=0;a<4;a+=1){let l=a/4*vt+Dt/4,c=new gt(new pe(.014*s,.014*s,.22,6),n.chrome);c.position.set(Math.cos(l)*.22*s,.51,Math.sin(l)*.22*s),t.add(c),t.add(O(.03*s,.015,.03*s,n.ink,Math.cos(l)*.22*s,.4,Math.sin(l)*.22*s).rotateY(-l))}if(t.add(xe(.235*s,.017,n.glowCyan,.45,6,36)),t.add(xe(.19*s,.02,n.glowCyan,.51,6,30)),t.add(xe(.235*s,.012,n.chrome,.58,6,36)),e.extended){for(let a=0;a<6;a+=1)t.add(xe(.215*s,.013,a%2?n.titanium:n.ink,.2+a*.115,5,32));for(let a=0;a<4;a+=1){let l=a/4*vt+Dt/4,c=new gt(new pe(.009*s,.009*s,.74,5),n.chrome);c.position.set(Math.cos(l)*.23*s,.5,Math.sin(l)*.23*s),t.add(c)}t.add(xe(.245*s,.017,n.glowCyan,.56,6,36));for(let a of[.36,.74])t.add(O(.04*s,.018,.2*s,n.hazard,.19*s,a,0))}if(t.add(de(.16*s,.2*s,.08,n.gunmetal,0,.63,0,18)),t.add(de(.2*s,.15*s,.15,r,0,.72,0,20)),t.add(xe(.22*s,.014,n.titanium,.79,6,34)),t.add(de(.12*s,.17*s,.08,n.ink,0,.85,0,16)),e.style==="telescope"||e.style==="cage")for(let a=0;a<4;a+=1){let l=a/4*vt,c=new gt(new pe(.011*s,.011*s,.44,5),n.chrome);c.position.set(Math.cos(l)*.17*s,.68,Math.sin(l)*.17*s),t.add(c)}t.add(de(.27*s,.17*s,.055,n.whiteSilk,0,.9,0,24)),t.add(xe(.28*s,.015,n.chrome,.93,6,36)),t.add(de(.31*s,.38*s,.055,n.ink,0,.974,0,24)),t.add(xe(.39*s,.018,o,.998,8,40));for(let a of[1,-1]){let l=O(.07*s,.035,.2*s,n.whiteSilk,0,.39,a*.28*s);l.rotation.x=a*.16,t.add(l)}}_updateAxialLinks(){let t=new T(0,1,0),e=new T,n=new T,s=new T;for(let r of this.axialLinks){e.copy(this.partGroups.get(r.aGroup).position).add(r.aLocal),n.copy(this.partGroups.get(r.bGroup).position).add(r.bLocal),s.copy(n).sub(e);let o=s.length();r.group.visible=o>.12,r.group.position.copy(e),r.group.quaternion.setFromUnitVectors(t,s.normalize()),r.group.scale.set(1,Math.max(.2,o),1)}}_setupAssemblies(){let t=[{id:"bus",dir:[-1,-.02,0],dist:3.1,delay:.1},{id:"thruster",dir:[-1,.02,0],dist:4.2,delay:.02},{id:"fins",dir:[-1,-.08,0],dist:3.35,delay:.18},{id:"radiator",dir:[-1,-.12,0],dist:3.8,delay:.22},{id:"sensor",dir:[-.25,1,.35],dist:3.55,delay:.3},{id:"cradle",dir:[-1,.1,0],dist:2.15,delay:.36},{id:"hub",dir:[-.5,.04,.04],dist:1.15,delay:.4},{id:"blade",dir:[.9,0,.12],dist:2,delay:.44},{id:"core",dir:[.7,-.68,.22],dist:3.5,delay:.54},{id:"rails",dir:[1,.03,0],dist:3.5,delay:.48}];for(let e of t){let n=this.partGroups.get(e.id);this.assemblies.push({...e,group:n,base:n.position.clone(),dir:new T(...e.dir).normalize()})}this.radiatorPanels.forEach(({pivot:e,base:n})=>{e.userData.baseRot=n});for(let e of this.beacons)e.userData.phase=Math.random()*vt}_collectBeacons(){this.beacons=[],this.root.traverse(t=>{t.isSprite&&t.userData.beacon&&this.beacons.push(t)})}setExplode(t,e=!1){this.explodeTarget=Ea(t),e&&(this.explode=this.explodeTarget)}getSelectableMeshes(){return Array.from(this.partMeshes.values()).flat()}getPartMeshes(t){return this.partMeshes.get(t)||[]}getPartGroup(t){return this.partGroups.get(t)}getPartCenter(t){let e=this.partMeshes.get(t);if(!e?.length)return new T;let n=new vn,s=new vn;for(let r of e)r.updateWorldMatrix(!0,!1),s.setFromObject(r),n.union(s);return n.getCenter(new T)}_updateEnergyBridge(t,e){if(!this.energyBridge)return;let n=this.energyBridge,s=this.partGroups.get("bus").position.x,r=this.partGroups.get("cradle").position.x,o=Math.max(.6,r-s+.18),a=Ne(.34,.97,e),l=Ne(.64,.995,e),c=.75+Math.sin(t*4.1)*.16+Math.sin(t*9.2)*.08,h=o-.55;n.ringGroup.position.x=h,n.slide.scale.x=.4+1.34*a,n.slide.rotation.x=a*.95,n.ringRotor.rotation.x=l*.7,n.collar.rotation.x=t*.11*(.25+l),n.coreMat.opacity=.05+l*.42*c,n.windowMat.opacity=.045+l*.5*c,n.ringGlowMat.opacity=.05+l*.48*c,n.chargeLight.intensity=l*(3.8+c*2.2),n.halo.material.opacity=l*.2*c,n.dockFlare.material.opacity=l*.7*c,n.dockFlare.position.x=h-.12,n.dockFlare.scale.setScalar(.75+l*.45+Math.sin(t*4.6)*.1);let d=h-.13,u=Math.atan2(-(d-1.05),.08),f=Ne(.3,.97,e);for(let g of n.claws)g.pivot.rotation.z=Oe.lerp(Dt/4,u,f),g.tipGlow.material.opacity=.18+l*.7*c;for(let g of n.ringPadGlows)g.material.opacity=.12+l*.65*c;if(n.pulseGroup.visible=l>.01,n.pulseGroup.visible){let g=h-.18,x=.58;for(let m of n.pulseRings){let p=(t*m.speed+m.phase)%1;m.mesh.position.x=g+(x-g)*p,m.mesh.position.y=0,m.mesh.position.z=0,m.mesh.scale.setScalar(.86+p*.22),m.material.opacity=l*Math.sin(p*Dt)*.55*c}for(let m of n.pulses){let p=(t*m.userData.speed+m.userData.phase)%1,v=m.userData.radius*(.8+Math.sin(p*Dt)*.25);m.position.set(g+(x-g)*p,Math.cos(m.userData.angle)*v,Math.sin(m.userData.angle)*v),m.material.opacity=l*Math.sin(p*Dt)*.8*c}}}update(t,e,{spin:n=!0,energy:s=1}={}){let r=this.explodeTarget,o=1-Math.exp(-e*3.8);this.explode+=(r-this.explode)*o,Math.abs(r-this.explode)<5e-4&&(this.explode=r);let a=this.explode,l=a*a*(3-2*a);for(let _ of this.assemblies){let w=Ne(_.delay,Math.min(.995,_.delay+.38),a);_.group.position.copy(_.base).addScaledVector(_.dir,_.dist*w)}this._updateAxialLinks(),this._updateEnergyBridge(t,a);let c=Ne(.18,.95,a);for(let _ of this.interstageDishes)for(let w=0;w<_.petals.length;w+=1){let b=Ne(.18+w*.004,.95,a);_.petals[w].rotation.z=Oe.lerp(_.closedTilt,_.openTilt,b)}if(this.hubLink){let _=this.partGroups.get("hub").position,w=this.partGroups.get("blade").position,b=Math.max(0,w.x-_.x),y=Math.max(.001,(b-.86)/1.16);this.hubLink.scale.x=y,this.hubLink.visible=b>.9,this.hubLinkEndGlow&&(this.hubLinkEndGlow.visible=b>.9,this.hubLinkEndGlow.position.x=this.hubLink.position.x+y*1.12)}if(this.hubLinkEnergyMat&&(this.hubLinkEnergyMat.opacity=.1+a*.5+Math.sin(t*4.2)*.06,this.hubLinkPulse)){let _=t*.13%1;this.hubLinkPulse.position.x=.1+_*1,this.hubLinkPulse.material.opacity=.12+Math.sin(_*Dt)*.55}if(this.hubRingSecond&&this.hubRingThird){let _=Ne(.18,.95,a),w=this.hubRingBaseX-this.hubRingSecondTravel*_,b=this.hubRingBaseX+this.hubRingThirdTravel*_,y=1+.2*_;this.hubRingSecond.position.x=w,this.hubRingThird.position.x=b,this.hubRingThird.scale.setScalar(y);let R=this.hubRingThreadLines.geometry.attributes.position,S=0;for(let E=0;E<32;E+=1){let A=E/32*vt;R.setXYZ(S,w,Math.cos(A)*this.hubRingR2,Math.sin(A)*this.hubRingR2),S+=1,R.setXYZ(S,b,Math.cos(A)*this.hubRingR3*y,Math.sin(A)*this.hubRingR3*y),S+=1}for(let E=0;E<6;E+=1){let A=E/6*vt+Dt/12;R.setXYZ(S,this.hubRingBaseX,Math.cos(A)*this.hubRingR1,Math.sin(A)*this.hubRingR1),S+=1,R.setXYZ(S,w,Math.cos(A)*this.hubRingR2,Math.sin(A)*this.hubRingR2),S+=1}R.needsUpdate=!0}this.rotorHub&&(this.rotorHub.visible=a>.025,this.rotorHub.scale.setScalar(.82+.18*Ne(.02,.5,a)));if(this.morphStart!=null){this.morphStart<0&&(this.morphStart=t);let mq=(t-this.morphStart)/.85,mm=mq>=1?0:mq<.4?mq/.4:1-(mq-.4)/.6;this.morphF=.5-.5*Math.cos(Math.PI*mm),mq>=1&&(this.morphStart=null)}let mf=1-.34*(this.morphF||0);let h=n?.115:.018;this.bladeRotor.rotation.x=t*h,this.gearRing.rotation.x=t*-.17,this.hubInner.rotation.x=t*.23,this.coreSpin.rotation.x=t*.74,this.coreSpin.rotation.z=Math.sin(t*.33)*.16,this.coreSpin.scale.setScalar(1+.26*(this.morphF||0)),this.coreHalo&&(this.coreHalo.material.opacity=.12+.5*(this.morphF||0));for(let _=0;_<this.bladeRoots.length;_+=1){let w=this.bladeRoots[_],b=Ne(.28,1,a)*mf;w.holder.position.y=3*b,w.holder.rotation.y=.24+(_%2===0?1:-1)*.34*b,w.holder.rotation.z=(_%2===0?-1:1)*.018*b;let y=this.bladeConnectors[_];if(y){let R=.8+w.holder.position.y-.04,S=Ea((R-y.baseY)/y.length);y.group.scale.y=Math.max(.16,S),y.group.rotation.y=w.holder.rotation.y*.3}}for(let _=0;_<this.bladeSecondaries.length;_+=1){let w=this.bladeSecondaries[_],b=Ne(.4,1,a);w.position.y=.9*b,w.rotation.y=-.12+(_%2===0?-1:1)*.19*b}this._updatePetalLasers(a,t),this._updatePetalEnergyRelay(a,t);let d=Ne(.2,.92,a);for(let _ of this.energyClaws)_.shoulder.rotation.z=Oe.lerp(_.closedAngles[0],_.openAngles[0],d),_.elbow.rotation.z=Oe.lerp(_.closedAngles[1],_.openAngles[1],d),_.wrist.rotation.z=Oe.lerp(_.closedAngles[2],_.openAngles[2],d),_.tipGlow.material.opacity=.38+d*.35;this.energyCore&&(this.energyCore.material.opacity=.23+d*.2+Math.sin(t*2.4)*.025),this.energyFilament&&(this.energyFilament.material.opacity=.56+d*.2),this.energyHalo&&(this.energyHalo.material.opacity=.17+d*.1),this.energyPortLight&&(this.energyPortLight.intensity=2.2+d*1.2+Math.sin(t*3.1)*.25);for(let _ of this.energyRings){let w=1+Math.sin(t*2.1+_.userData.phase)*.035;_.scale.set(w,w,w)}for(let _ of this.energySparks){let w=(t*_.userData.speed+_.userData.phase)%1,b=_.userData.radius*(1-w*.72);_.position.set(-7.38-w*2.25,Math.cos(_.userData.angle)*b,Math.sin(_.userData.angle)*b),_.material.opacity=Math.sin(w*Dt)*.6}let u=Ne(.3,.96,a),f=Ne(.35,1,a);for(let _=0;_<this.railProngs.length;_+=1){let w=this.railProngs[_],b=f;w.hinge.rotation.z=.24*b;for(let y of w.shells)y.front.position.x=y.baseFront+.7*u,y.front.position.y=y.baseY+.34*u,y.rear.position.x=y.baseRear-.4*u,y.rear.position.y=y.baseY+.22*u,y.front.rotation.z=.055*u,y.rear.rotation.z=-.035*u}for(let _ of this.railSupports){let b=1+(Math.max(0,_.x-1.3)*Math.sin(.24)+.2)*f/2.38;_.group.scale.y=b,_.group.scale.z=b}for(let _ of this.railPulses){let w=(t*_.speed+_.offset)%1;_.sprite.position.x=1.75+w*6.9,_.sprite.material.opacity=u*Math.sin(w*Dt)*.8}for(let _ of this.railAggregatePulses){let w=(t*_.speed+_.offset)%1;_.sprite.position.x=3.15+w*3.5,_.sprite.material.opacity=.12+u*Math.sin(w*Dt)*.55}this._updateEnergyLaunch(a,t);for(let _ of this.radiatorPanels){let w=Ne(.3,1,a);_.pivot.rotation.x=Oe.lerp(_.base,_.target,w),_.pivot.rotation.z=_.baseZ+(_.targetZ-_.baseZ)*w}for(let _ of this.finRoots){let w=Ne(.25,1,a);_.holder.position.y=.85*w,_.holder.rotation.y=_.twist*w}let g=.78+Math.sin(t*2.9)*.14+Math.sin(t*8.3)*.07,x=s*(.94+Math.sin(t*1.7)*.06);this.materials.glowCyan.opacity=.76+Math.sin(t*3.4)*.17,this.materials.glowPink.opacity=.72+Math.sin(t*3.05+1.2)*.2,this.materials.glowWhite.opacity=.7+Math.sin(t*4.1)*.12,this.materials.bladeEdge.opacity=.65+Math.sin(t*2.2)*.18,this.coreLight.intensity=1.35*x+Math.sin(t*7)*.24,this.coreHalo.material.opacity=.24+Math.sin(t*2.7)*.07,this.coreHalloSprite.scale.setScalar(2.9+Math.sin(t*2.2)*.18),this.coreSphere.scale.setScalar(.96+Math.sin(t*3.6)*.04);for(let _=0;_<this.nodeSprites.length;_+=1){let w=this.nodeSprites[_];w.material.opacity=.48+Math.sin(t*(2.2+_%5*.21)+_*1.31)*.25}for(let _=0;_<this.pinkLights.length;_+=1){let w=this.pinkLights[_];w.intensity=1.3+Math.sin(t*2.4+_*1.8)*.55}for(let _ of this.cablePulses){let w=(t*_.speed+_.offset)%1;_.sprite.position.copy(_.curve.getPointAt(w)),_.sprite.material.opacity=.25+Math.sin(w*Dt)*.55}let m=Ne(.28,.92,a),p=Ne(.3,.98,a),v=1-Math.exp(-3.6*p)*Math.cos(5.4*p);for(let _ of this.hexHalves){_.group.rotation.x=_.dir*_.openAngle*m;let w=_.closedGap+(_.openGap-_.closedGap)*v;for(let b of _.layers)b.group.position.x=b.sign*w;for(let b of _.guides)for(let y of b.rods){let R=Math.max(.008,w-.23),S=R*.55;y.outer.scale.x=Math.max(.008,S),y.outer.position.x=y.dir*(.23+S*.5),y.inner.scale.x=Math.max(.008,R-S),y.inner.position.x=y.dir*(.23+S+(R-S)*.5),y.midCollar.position.x=y.dir*(.23+S),y.endCollar.position.x=y.dir*(.23+R)}}let M=Ne(.52,.98,a);this.cradlePipeCoreMat&&(this.cradlePipeCoreMat.opacity=.03+M*.7*(.82+Math.sin(t*5.1)*.13));for(let _ of this.cradlePipes){for(let w of _.pulses){let b=(t*w.speed+w.phase)%1;w.sprite.position.set(-.52-b*2.25,_.radius,0),w.sprite.material.opacity=M*Math.sin(b*Dt)*.8}_.endGlow.material.opacity=.12+M*.62}for(let _ of this.plasmaMuzzles)_.material.opacity=.32+Math.sin(t*3.7)*.12+M*.16;for(let _ of this.beacons){let w=(t*(.7+(_.userData.speed||.8))+(_.userData.phase||0))%1;_.material.opacity=w<.08?1:.12+Math.sin(t*2.1)*.05}if(this.root.position.y=.18+Math.sin(t*.45)*.035,this.root.rotation.z=.075+Math.sin(t*.33)*.005,this.plasmaRing)if(this.plasmaRingTween){let _=this.plasmaRingTween,w=Ea((performance.now()*.001-_.start)/_.duration),b=w*w*(3-2*w);this.plasmaRingRotation=Oe.lerp(_.from,_.to,b),this.plasmaRing.rotation.x=this.plasmaRingRotation,w>=1&&(this.plasmaRingTween=null)}else this.plasmaRing.rotation.x=this.plasmaRingRotation}_buildBus(t){let e=this.materials,n=e.white.clone();n.flatShading=!0,n.needsUpdate=!0;let s=e.navy.clone();s.flatShading=!0,s.needsUpdate=!0;let r=rt(1.28,1.28,3.1,n,-4.78,0,0,8);r.rotation.x=Dt/8,t.add(r),t.add(rt(1.05,1.05,3.5,e.ink,-4.8,0,0,16)),t.add(rt(.92,.92,3.72,e.gunmetal,-4.78,0,0,16));for(let c of[-6.34,-5.92,-5.28,-4.6,-3.93,-3.31]){let h=is(c===-6.34||c===-3.31?1.38:1.35,1.19,.075,c===-5.28?e.titanium:e.gunmetal,c);h.rotation.x=Dt/8,t.add(h)}for(let c of[-5.56,-4.94,-4.28,-3.62]){let h=is(1.31,1.23,.032,e.ink,c);h.rotation.x=Dt/8,t.add(h)}for(let c=0;c<8;c+=1){let h=c/8*vt+Dt/8,d=O(2.94,.09,.12,c%2?e.ink:e.gunmetal,-4.78,Math.cos(h)*1.29,Math.sin(h)*1.29);d.rotation.x=h,t.add(d)}for(let c of[1,-1]){let h=O(2.08,.46,.14,e.whiteSilk,-4.88,.58,c*1.28);h.rotation.z=c*.02,t.add(h),t.add(O(1.88,.035,.15,e.titanium,-4.88,.33,c*1.305));let d=O(1.7,.27,.13,e.ivory,-4.67,-.82,c*1.28);t.add(d),t.add(O(.12,.16,.14,e.ink,-5.58,-.82,c*1.305)),t.add(O(.12,.16,.14,e.ink,-3.75,-.82,c*1.305))}let o=[[-4.88,.02,1.295,0,0,0],[-4.88,.02,-1.295,0,Dt,0],[-4.88,1.292,.02,0,Se,Se],[-4.88,-1.292,.02,0,-Se,Se]];for(let[c,h,d,u,f]of o){let g=O(1.26,.56,.026,e.solar,c,h,d);g.rotation.set(f,u,0),t.add(g);let x=O(1.45,.68,.04,e.ink,c,h,d);x.rotation.set(f,u,0),t.add(x)}for(let c of[1,-1]){t.add(O(1.5,.035,.045,e.glowCyan,-4.87,.91,c*1.284)),t.add(O(.72,.025,.05,e.glowBlue,-5.73,.98,c*1.25));for(let h=0;h<4;h+=1)t.add(O(.16,.035,.045,e.chrome,-5.38+h*.25,.71,c*1.292))}for(let c of[1,-1]){let h=new ct;h.position.set(-4.93,.3,c*1.43),t.add(h),h.add(O(1.13,.55,.48,e.whiteSilk)),h.add(O(.88,.21,.49,s,.05,.19,c*.01)),h.add(O(.58,.11,.5,e.glowBlue,-.14,.01,0)),h.add(O(.36,.06,.51,e.ink,.34,-.08,0));let d=rt(.12,.12,.06,e.glowCyan,.52,-.15,c*.1,16);d.rotation.x=c*.2,h.add(d);for(let u of[-.42,.36])for(let f of[-.17,.17])h.add(rt(.035,.035,.025,e.chrome,u,.285,f,8));h.add(O(.18,.42,.12,e.titanium,-.58,-.03,-c*.09))}for(let c of[1,-1]){let h=new ct;if(h.position.set(-4.82,c*1.38,0),t.add(h),h.add(O(1.2,.22,.68,e.ivory)),h.add(O(.7,.18,.46,e.navy,.1,c*.18,0)),h.add(O(.36,.06,.52,e.glowBlue,-.36,c*.04,0)),h.add(O(.15,.25,.72,e.ink,-.67,c*.03,0)),c>0){let d=$x("EPR","ORBITAL LAUNCHER / 07","LS-07 \u8DEF DEEP SPACE DIV.",{width:1.8,height:.68,tone:"light"});d.position.set(-4.78,.4,1.33),d.rotation.z=0,t.add(d)}}let a=new ct;a.position.set(-4.76,1.02,.46),t.add(a),a.add(O(1.7,.08,.28,e.gunmetal));for(let c=0;c<5;c+=1)a.add(O(.08,.03,.36,e.ink,-.62+c*.31,.06,0));for(let c of[-.36,.36]){t.add(rt(.045,.045,2.5,e.chrome,-4.98,1.05,c,8));for(let h=0;h<3;h+=1)t.add(rt(.075,.075,.09,e.ink,-5.65+h*.72,1.05,c,8))}t.add(is(1.42,1.13,.18,e.ink,-6.21)),t.add(is(1.34,1.18,.1,e.hazard,-6.05));for(let[c,h]of[[.82,.72],[-.78,-.72],[.32,-.92]])t.add(O(.52,.28,.34,e.copper,-5.92,c,h)),t.add(O(.56,.05,.38,e.ink,-5.92,c+.16,h));t.add(rt(1.15,1.26,.24,e.ink,-3.22)),t.add(is(1.3,1.09,.12,e.titanium,-3.12)),t.add(rt(.92,.92,.34,e.gunmetal,-3.02)),t.add(ht(.94,.045,e.glowCyan,-2.92)),Jx(t,e.titanium,1.13,20,-3.17,.027);let l=O(.6,.018,.08,e.hazard,-5.7,-1.04,.94);l.rotation.x=.32,t.add(l),this.busLabelAnchor=new T(-4.75,.5,1.33)}_buildFins(t){let e=this.materials;[{angle:Dt*.22,light:16736120,twist:-.1},{angle:Dt*.78,light:16753498,twist:.1},{angle:Dt*1.22,light:8253439,twist:.12},{angle:Dt*1.78,light:16736120,twist:-.12}].forEach((s,r)=>{let o=new ct;o.position.set(-4.54,0,0),o.rotation.x=s.angle,t.add(o);let a=new ct;o.add(a);let c=Ma([[-.58,1.04],[.68,1.02],[.92,1.62],[.62,2.44],[.16,3.22],[.02,2.64],[-.2,2.2],[-.76,1.64]],.13,e.navy,.025);a.add(c);let h=Ma([[-.38,1.55],[.45,1.48],[.55,1.92],[.25,2.24],[-.18,2.05]],.16,e.whiteSilk,.018);h.position.z=.09,a.add(h);let d=Ma([[-.28,1.74],[.25,1.66],[.28,1.94],[.06,2.08],[-.22,2.01]],.17,e.glowBlue,.01);d.position.z=.17,a.add(d);let u=O(1.25,.075,.18,e.titanium,.04,1.8,0);u.rotation.z=-.23,a.add(u);let f=O(.92,.02,.06,e.glowCyan,.32,2.22,.15);f.rotation.z=-.34,a.add(f),a.add(O(.22,.25,.28,e.ink,-.12,1.13,0)),a.add(O(.06,.7,.06,e.chrome,-.3,1.55,.18));let g=$t(e.maps.glowPinkMap,s.light,.36,.9);g.position.set(.33,3.08,.06),g.userData.beacon=!0,g.userData.speed=.54+r*.1,a.add(g);let x=new gt(new zn(.04,8,6),e.glowWhite);x.position.set(.18,3.2,0),a.add(x),this.finRoots.push({root:o,holder:a,twist:s.twist,baseRot:s.angle})})}_buildRadiators(t){let e=this.materials,n=[{side:1,x:-5.12,z:.9,base:-.32,target:.18,baseZ:.08,targetZ:.34},{side:-1,x:-5.12,z:-.9,base:.32,target:-.18,baseZ:-.08,targetZ:-.34}];for(let r of n){let o=new ct;o.position.set(r.x,.18,r.z),t.add(o);let a=new ct;a.position.set(-.2,0,r.side*1.12),o.add(a);let l=O(2.1,.075,1.8,e.radiator);a.add(l);let c=new ct;a.add(c);let h=e.titanium;c.add(O(2.22,.08,.055,h,0,.02,.9)),c.add(O(2.22,.08,.055,h,0,.02,-.9)),c.add(O(.055,.08,1.85,h,1.08,.02,0)),c.add(O(.055,.08,1.85,h,-1.08,.02,0)),c.add(O(1.55,.06,.035,e.glowBlue,0,.065,.71)),c.add(O(1.95,.02,.09,e.ink,0,.055,0));for(let f=0;f<6;f+=1)c.add(O(.04,.065,1.55,f===2?e.glowCyan:e.titanium,-.78+f*.31,.055,.08));o.add(rt(.14,.14,.42,e.gunmetal,0,0,.12,16)),o.add(O(.34,.12,.35,e.ink,0,0,0));let d=be(new T(r.x+.2,.2,r.z*.8),new T(r.x+.2,.32,r.z+r.side*.86),.035,e.chrome,8);t.add(d);let u=O(1.4,.02,.08,r.side>0?e.glowCyan:e.glowBlue,-.25,.07,r.side*1.72);a.add(u),this.radiatorPanels.push({pivot:o,face:l,base:r.base,target:r.target,baseZ:r.baseZ,targetZ:r.targetZ,side:r.side})}let s=O(1.6,.12,.48,e.whiteSilk,-5.18,.36,0);t.add(s),t.add(O(.9,.04,.18,e.glowBlue,-5.18,.44,0));for(let r of[1,-1])t.add(O(.26,.22,.42,e.ink,-5.6,.2,r*.73))}_buildThruster(t){let e=this.materials,n=e.gunmetal.clone();n.side=ee;let s=rt(.54,.96,.92,n,-6.85,0,0,32,!0);t.add(s),t.add(ht(.96,.065,e.titanium,-7.31,10,64)),t.add(ht(.77,.055,e.ink,-7.12,8,48)),t.add(rt(.54,.54,.18,e.ink,-6.37)),t.add(rt(.62,.62,.24,e.hazard,-6.23));let r=e.glowBlue.clone();r.opacity=.28;let o=rt(.3,.88,.82,r,-6.9,0,0,24,!0);o.material.side=ee,t.add(o),t.add(rt(.69,.69,.03,e.glowCyan,-7.28,0,0,24));let a=new gt(new Ci(.74,3.1,28,1,!0),new zt({color:6286079,transparent:!0,opacity:.075,side:ee,blending:Lt,depthWrite:!1,toneMapped:!1}));a.rotation.z=Se,a.position.set(-8.85,0,0),t.add(a),this.plume=a;for(let c=0;c<4;c+=1){let h=c/4*vt+Dt/4,d=new T(-6.24,Math.cos(h)*.65,Math.sin(h)*.65),u=new T(-6.7,Math.cos(h)*.9,Math.sin(h)*.9);t.add(be(d,u,.055,e.titanium,8)),t.add(O(.24,.12,.12,e.ink,-6.35,Math.cos(h)*.73,Math.sin(h)*.73).rotateX(h))}for(let c=0;c<4;c+=1){let h=Dt/4+c/4*vt,d=new ct;d.position.set(-6.02,Math.cos(h)*1.05,Math.sin(h)*1.05),d.rotation.x=h,t.add(d);let u=rt(.12,.2,.3,e.ink,-.12,0,0,12,!0);d.add(u),d.add(rt(.13,.13,.03,e.glowWarm,-.27,0,0,12)),d.add(O(.28,.2,.16,e.ivory,.14,0,0));let f=$t(e.maps.glowWarmMap,16752476,.25,.5);f.position.set(-.3,0,0),f.userData.beacon=!0,d.add(f)}this._buildEnergyPort(t),this._buildEnergyClaws(t),t.add(be(new T(-5.92,1.15,-.32),new T(-6.2,1.72,-.5),.035,e.chrome,8)),t.add(O(.18,.09,.09,e.ink,-6.2,1.74,-.5));let l=$t(e.maps.glowPinkMap,16733823,.32,.7);l.position.set(-6.31,1.75,-.52),l.userData.beacon=!0,t.add(l),t.add(is(1.1,.79,.11,e.titanium,-6.18))}_buildEnergyPort(t){let e=this.materials,n=new zt({color:5695743,transparent:!0,opacity:.075,side:ee,blending:Lt,depthWrite:!1,toneMapped:!1}),s=new gt(new Ci(.78,3.15,32,1,!0),n);s.rotation.z=Se,s.position.x=-8.9,t.add(s),this.energyOuter=s;let r=new zt({color:new lt(.4,3.4,4.2),transparent:!0,opacity:.32,side:ee,blending:Lt,depthWrite:!1,toneMapped:!1}),o=new gt(new Ci(.34,2.3,24,1,!0),r);o.rotation.z=Se,o.position.x=-8.18,t.add(o),this.energyCore=o;let a=new zt({color:new lt(.9,4.4,4.8),transparent:!0,opacity:.7,blending:Lt,depthWrite:!1,toneMapped:!1}),l=rt(.035,.07,2.2,a,-8.25,0,0,8);t.add(l),this.energyFilament=l;let c=[[-7.42,.62,e.glowCyan],[-7.86,.54,e.titanium],[-8.3,.45,e.glowBlue],[-8.74,.34,e.glowPink],[-9.16,.24,e.glowCyan]];for(let u=0;u<c.length;u+=1){let[f,g,x]=c[u],m=ht(g,.018,x,f,6,48);m.userData.baseScale=1,m.userData.phase=u*1.2,t.add(m),this.energyRings.push(m)}let h=$t(e.maps.glowCyanMap,8058367,1.8,.24);h.position.set(-7.9,0,0),t.add(h),this.energyHalo=h;let d=new Ln(6418431,2.5,5.2,2);d.position.set(-7.7,.15,0),t.add(d),this.energyPortLight=d;for(let u=0;u<9;u+=1){let f=$t(e.maps.glowCyanMap,u%3===0?16742826:9173247,.12+u%4*.035,.42),g=u/9;f.userData.phase=g,f.userData.angle=u*2.39%vt,f.userData.radius=.18+u%3*.16,f.userData.speed=.07+u%4*.017,t.add(f),this.energySparks.push(f)}t.add(ht(.98,.045,e.titanium,-6.96,10,64)),t.add(ht(.86,.022,e.glowCyan,-6.9,6,56));for(let u=0;u<3;u+=1){let f=u/3*vt,g=O(.24,.2,.26,e.whiteSilk,-6.94,Math.cos(f)*.9,Math.sin(f)*.9);g.rotation.x=f,t.add(g),t.add(O(.1,.08,.12,e.glowCyan,-6.86,Math.cos(f)*.98,Math.sin(f)*.98))}}_buildEnergyClaws(t){let e=this.materials,n=[1.7,1.65,1.55],s=[{root:.35,tip:.23},{root:.3,tip:.19},{root:.25,tip:.1}],r=[1.25,.5,.6],o=[.035,-.02,.02],a=(c,h=.155,d=.46)=>{let u=O(h*2.5,h*2.25,d*1.1,e.gunmetal,0,0,0);c.add(u);let f=new gt(new pe(h,h,d,20),e.ink);f.rotation.x=Se,c.add(f);for(let x of[-d*.56,d*.56]){let m=new gt(new pe(h*.66,h*.66,.035,14),e.titanium);m.rotation.x=Se,m.position.z=x,c.add(m)}let g=new gt(new fi(h*1.25,.014,5,28),e.glowCyan);g.position.z=d*.58,c.add(g)},l=(c,h,d,u,f)=>{let g=Oe.lerp(d,u,.52),x=[[-d*.48,.012],[-d*.6,h*.12],[-g*.6,h*.56],[-u*.62,h*.87],[-u*.35,h*.985],[0,h*1.025],[u*.35,h*.985],[u*.62,h*.87],[g*.6,h*.56],[d*.6,h*.12],[d*.48,.012]],m=ke(x,.16,e.whiteSilk,{bevel:.014,segments:1});c.add(m);let p=x.map(([_,w])=>[_*.62,w]),v=ke(p,.045,e.navySilk,{bevel:.009,segments:1});v.position.x=.09,c.add(v),c.add(de(.055,.07,h*.9,e.gunmetal,0,h*.46,0,8));for(let _ of[.17,.36,.55,.73,.88]){let w=Oe.lerp(d,u,_)*1.16;c.add(O(.2,.032,w,_===.55?e.titanium:e.ink,0,h*_,0)),(_===.36||_===.73)&&c.add(O(.025,h*.11,.032,e.glowCyan,.095,h*(_+.045),w*.5))}c.add(O(.02,h*.48,.026,e.glowCyan,.095,h*.48,g*.48)),c.add(O(.02,h*.34,.026,e.glowCyan,.095,h*.38,-g*.48));let M=de(.024,.024,h*.56,e.chrome,.155,h*.42,-g*.37,8);if(c.add(M),c.add(O(.18,.14,d*1.32,e.whiteSilk,0,h*.035,0)),c.add(O(.22,.07,d*.68,e.titanium,0,h*.11,0)),c.add(O(.22,.16,u*1.55,e.gunmetal,0,h*.975,0)),f===2){let _=new gt(new Ci(.075,.28,4,1,!1),e.ink);_.position.y=h*1.02+.12,c.add(_),c.add(de(.035,.018,.09,e.glowCyan,0,h*1.02+.28,0,7))}return c};for(let c=0;c<3;c+=1){let h=c/3*vt,d=new ct;d.rotation.x=h,t.add(d);let u=new ct;u.position.set(-6.9,.98,0),d.add(u),u.add(O(.48,.34,.5,e.whiteSilk,0,-.08,0)),u.add(O(.34,.28,.36,e.ink,0,-.2,0)),a(u,.17,.5);let f=new ct;u.add(f),l(f,n[0],s[0].root,s[0].tip,0);let g=new ct;g.position.y=n[0],f.add(g),a(g,.14,.42),l(g,n[1],s[1].root,s[1].tip,1);let x=new ct;x.position.y=n[1],g.add(x),a(x,.12,.38),l(x,n[2],s[2].root,s[2].tip,2);let m=$t(e.maps.glowCyanMap,7730431,.42,.55);m.position.y=n[2]*1.02+.3,x.add(m),this.nodeSprites.push(m),f.rotation.z=r[0],g.rotation.z=r[1],x.rotation.z=r[2],this.energyClaws.push({root:d,mount:u,shoulder:f,elbow:g,wrist:x,closedAngles:r,openAngles:o,lengths:n,tipGlow:m})}}_buildSensor(t){let e=this.materials,n=new T(-2.86,1.02,.34);t.add(be(n,new T(-2.9,1.66,.38),.075,e.gunmetal,10)),t.add(de(.2,.24,.22,e.ink,-2.9,1.68,.38,16)),t.add(ht(.22,.035,e.chrome,0).rotateY(Se).translateX(-2.9).translateY(1.68).translateZ(.38));let s=new ct;s.position.set(-2.9,1.78,.38),s.rotation.z=-.38,s.rotation.x=-.2,t.add(s),s.add(rt(.17,.2,.45,e.titanium,0,0,0,16)),s.add(rt(.11,.11,.22,e.ink,.2,0,0,16));let r=new ct;r.rotation.z=-.72,r.rotation.x=.24,r.position.set(.34,0,0),s.add(r);let o=[];for(let g=0;g<=10;g+=1){let x=g/10;o.push(new Z(.05+x*.68,x*x*.2))}let a=new Jo(o,28),l=e.ceramic.clone();l.side=ee,l.color.setHex(15267067);let c=new gt(a,l);c.rotation.x=Se,r.add(c);let h=new gt(a,e.glowBlue);h.scale.setScalar(.88),h.position.y=.012,h.material.side=ee,r.add(h),r.add(de(.03,.03,.4,e.chrome,0,.28,0,8));let d=new gt(new $i(.095,0),e.glowWarm);d.position.y=.49,r.add(d);for(let g=0;g<4;g+=1){let x=g/4*vt;r.add(be(new T(Math.cos(x)*.64,.2,Math.sin(x)*.64),new T(Math.cos(x)*.08,.42,Math.sin(x)*.08),.012,e.chrome,5))}let u=new ct;u.position.set(-2.92,1.34,-.42),t.add(u),u.add(de(.24,.3,.25,e.ink,0,-.03,0,16)),u.add(O(.4,.22,.46,e.whiteSilk,0,.09,0));for(let g=-1;g<=1;g+=2){let x=rt(.1,.13,.15,e.gunmetal,.23,.07,g*.13,12);u.add(x);let m=rt(.07,.07,.02,e.glowWarm,.315,.07,g*.13,12);u.add(m)}let f=$t(e.maps.glowWarmMap,16761207,.26,.55);f.position.set(.3,.13,0),f.userData.beacon=!0,u.add(f);for(let g=0;g<2;g+=1){let x=g*Dt,m=rt(.075,.1,.3,e.titanium,-2.68,1.52,x===0?.26:-.22,12);t.add(m),t.add(rt(.042,.042,.015,e.glowCyan,-2.5,1.52,x===0?.26:-.22,12))}t.add(is(.39,.27,.1,e.titanium,-2.74).rotateY(-.16))}_buildCradle(t){let e=this.materials;t.add(rt(.72,.9,.72,e.gunmetal,-2.68)),t.add(rt(.56,.56,.92,e.ink,-2.04)),t.add(rt(.46,.62,.7,e.titanium,-1.52)),t.add(Xn(.92,.76,.12,e.ink,-2.36)),t.add(ht(.72,.045,e.glowCyan,-2.16)),t.add(ht(.58,.035,e.chrome,-1.87)),t.add(ht(.47,.035,e.glowPink,-1.23));for(let n=0;n<4;n+=1){let s=n/4*vt+Dt/4,r=new T(-2.96,Math.cos(s)*.92,Math.sin(s)*.92),o=new T(-1.18,Math.cos(s)*.44,Math.sin(s)*.44);t.add(be(r,o,.04,e.titanium,7)),t.add(O(.48,.12,.12,e.whiteSilk,-2.56,Math.cos(s)*.79,Math.sin(s)*.79).rotateX(s))}this._buildHexStabilizer(t),this._buildCradlePlasmaRing(t),this._buildCradleEnergyPipes(t);for(let n=0;n<6;n+=1){let s=n/6*vt;t.add(rt(.035,.035,.5,e.chrome,-2.28,Math.cos(s)*.84,Math.sin(s)*.84,6))}}_buildHexStabilizer(t){let e=this.materials,n=2.15,s=n*Math.sqrt(3)*.5,r=-.72,o=[[0,n],[s,n*.5],[s,-n*.5],[0,-n],[-s,-n*.5],[-s,n*.5]],a=[{idx:[0,1,2,3],dir:1},{idx:[0,5,4,3],dir:-1}],l=new gt(new pe(.045,.045,n*2.06,10),e.chrome);l.rotation.x=Se,l.position.set(r,0,0),t.add(l);for(let h of[-1,1]){let d=n*h,u=new gt(new pe(.22,.22,.34,14),e.ink);u.rotation.x=Se,u.position.set(r,0,d),t.add(u);let f=new gt(new pe(.12,.12,.045,12),e.titanium);f.rotation.x=Se,f.position.set(r,0,d+h*.18),t.add(f),t.add(O(.34,.2,.34,e.whiteSilk,r-.02,0,d).rotateX(0)),t.add(O(.12,.065,.12,e.glowCyan,r-.2,0,d))}t.add(ht(.62,.045,e.titanium,r,8,56)),t.add(ht(.42,.025,e.glowCyan,r,6,40));for(let h of[-1,1])t.add(be(new T(-2.06,0,h*.32),new T(r,0,h*.62),.04,e.titanium,8)),t.add(be(new T(-1.82,0,0),new T(r,0,h*n*.74),.032,e.titanium,8));let c=(h,d,u,f,g,x)=>{h.add(rt(f*1.12,f*1.12,.5,e.gunmetal,0,d,u,10));let m=[];for(let p of[-1,1]){let v=rt(f*.68,f*.68,1,e.titanium,0,d,u,8),M=rt(f*.4,f*.4,1,e.chrome,0,d,u,8),_=rt(f*.86,f*.86,.09,e.whiteSilk,0,d,u,8),w=rt(f*.92,f*.92,.12,e.glowCyan,0,d,u,8);v.scale.x=.01,M.scale.x=.01,h.add(v),h.add(M),h.add(_),h.add(w),m.push({dir:p,outer:v,inner:M,midCollar:_,endCollar:w})}x.push({rods:m})};for(let h of a){let d=new ct;d.position.x=r,t.add(d);let u=[],f=[];for(let g of[-1,1]){let x=new ct;x.position.x=g*.25,d.add(x),f.push({group:x,sign:g});for(let m=0;m<3;m+=1){let p=o[h.idx[m]],v=o[h.idx[m+1]];x.add(be(new T(0,p[0],p[1]),new T(0,v[0],v[1]),.17,e.whiteSilk,6)),x.add(be(new T(0,p[0]*.91,p[1]*.91),new T(0,v[0]*.91,v[1]*.91),.064,e.ink,5))}for(let m of h.idx){let[p,v]=o[m];x.add(O(.2,.11,.14,e.titanium,0,p,v)),x.add(O(.08,.035,.06,e.glowCyan,.12,p,v))}}for(let g=0;g<3;g+=1){let x=o[h.idx[g]],m=o[h.idx[g+1]];d.add(be(new T(0,x[0]*.93,x[1]*.93),new T(0,m[0]*.93,m[1]*.93),.02,e.glowCyan,4));let p=(x[0]+m[0])*.5,v=(x[1]+m[1])*.5;d.add(O(.42,.12,.2,e.titanium,0,p,v)),c(d,p,v,.08,.08,u),d.add(O(.08,.035,.08,e.glowPink,.24,p,v))}for(let g of h.idx){let[x,m]=o[g];c(d,x,m,.12,.14,u),!(g===0||g===3)&&(d.add(rt(.22,.22,.4,e.ink,0,x,m,8)),d.add(O(.32,.22,.22,e.whiteSilk,.02,x,m)),d.add(O(.14,.06,.08,e.glowCyan,.23,x,m)),d.add(O(.08,.05,.08,e.glowPink,-.2,x,m)))}this.hexHalves.push({group:d,dir:h.dir,openAngle:.55,layers:f,guides:u,closedGap:.25,openGap:.75})}}_buildCradlePlasmaRing(t){let e=this.materials,n=2.15*1.3,s=-.72,r=new ct;r.name="EPR-PLASMA-RING",r.position.x=s,t.add(r),r.add(ht(n,.07,e.whiteSilk,-.1,8,96)),r.add(ht(n,.05,e.titanium,.1,8,96)),r.add(ht(n-.13,.02,e.glowCyan,.01,6,80));for(let _=0;_<30;_+=1){let w=_/30*vt,b=O(.2,.09,.34,_%3===0?e.titanium:e.whiteSilk,0,Math.cos(w)*n,Math.sin(w)*n);b.rotation.x=w,r.add(b),_%4===0&&r.add(O(.08,.025,.06,e.glowCyan,.19,Math.cos(w)*n,Math.sin(w)*n))}r.add(rt(.52,.58,.55,e.ink,0,0,0,24)),r.add(ht(.62,.04,e.titanium,0,6,48));let o=Array.from({length:5},(_,w)=>Dt/2+w/5*vt);for(let _ of o){let w=new T(0,Math.cos(_)*.58,Math.sin(_)*.58),b=new T(0,Math.cos(_)*n,Math.sin(_)*n);r.add(be(w,b,.034,e.titanium,8)),r.add(O(.34,.18,.4,e.gunmetal,0,Math.cos(_)*n,Math.sin(_)*n).rotateX(_))}let a=new zt({color:new lt(4.2,.35,.28),transparent:!0,opacity:.82,blending:Lt,depthWrite:!1,toneMapped:!1,side:ee});this.plasmaRedMat=a;let l=[[-.27,.18],[-.11,.34],[.27,.34],[.27,-.34],[-.27,-.34]],h=[[-.27,.23],[.28,.17],[.24,-.22],[-.22,-.28]].map(([_,w])=>[_*.8,w*.8]),d=1.7,u=.1,f=.034,g=new se;g.setAttribute("position",new Zt([0,u*.5,-.22,d,f*.5,-.06,d,f*.5,.16,0,u*.5,.21,0,-u*.5,-.22,d,-f*.5,-.06,d,-f*.5,.16,0,-u*.5,.21],3)),g.setIndex([0,1,2,0,2,3,4,7,6,4,6,5,0,4,5,0,5,1,3,2,6,3,6,7,0,3,7,0,7,4,1,5,6,1,6,2]),g.computeVertexNormals();let x=e.whiteSilk.clone();x.side=ee;let m=new sa,p=Cu.map(_=>{let w=m.load(_);return w.colorSpace=Ce,w.anisotropy=8,w}),v=[15089957,14255403,12698562,4888680,3826346],M=0;for(let _ of o){let w=new ct;w.position.set(0,Math.cos(_)*n,Math.sin(_)*n),w.rotation.x=_,r.add(w);let b=M%p.length,y=p[b],R=new zt({color:v[b],toneMapped:!1,transparent:!0,opacity:.95});w.userData.emblemIndex=b,M+=1;let S=ke(l,.78,e.whiteSilk,{bevel:.014,segments:1});S.position.x=.48,w.add(S),w.add(ke(l.map(([tt,ot])=>[tt*.62,ot*.66]),.82,e.ink,{bevel:.006,segments:1}).translateX(.49));let E=[];for(let tt of[-1,1]){let ot=O(.58,.45,.045,e.ink,.47,.01,tt*.292);w.add(ot);let bt=new zt({map:y,toneMapped:!1,color:16777215,side:Fn}),Xt=new gt(new qi(.46,.36),bt);Xt.position.set(.47,.02,tt*.322),tt<0&&(Xt.rotation.y=Math.PI),w.add(Xt),E.push({mesh:Xt,side:tt});let oe=tt*.331;w.add(O(.5,.012,.01,R,.47,.205,oe)),w.add(O(.5,.012,.01,R,.47,-.165,oe)),w.add(O(.012,.38,.01,R,.235,.02,oe)),w.add(O(.012,.38,.01,R,.705,.02,oe))}this.cradleEmitters.push({emitter:w,index:b,screens:E});for(let tt of[.22,.45,.68])w.add(O(.035,.72,.035,e.titanium,tt,0,0));for(let tt of[-1,1]){let ot=O(.3,.045,.32,e.whiteSilk,.93,tt*.3,0);ot.rotation.z=tt*.16,w.add(ot);let bt=O(.3,.3,.045,e.whiteSilk,.93,0,tt*.26);bt.rotation.x=tt*.14,w.add(bt)}w.add(ht(.18,.025,e.glowPink,.92,5,30)),w.add(rt(.22,.16,.12,e.gunmetal,.99,0,0,12));let A=new ct;A.position.set(.5,.34,0),A.rotation.y=0,w.add(A),A.add(O(.58,.025,.17,e.ink,.08,.006,0)),A.add(O(.58,.1,.05,e.whiteSilk,.08,.055,-.08)),A.add(O(.58,.1,.05,e.whiteSilk,.08,.055,.08)),A.add(O(.06,.1,.21,e.whiteSilk,-.18,.055,0)),A.add(O(.06,.1,.21,e.whiteSilk,.38,.055,0)),A.add(O(.16,.24,.14,e.gunmetal,.08,-.09,0));for(let tt of[-.15,.31])for(let ot of[-.11,.11])A.add(rt(.025,.025,.06,e.chrome,tt,.09,ot,8));let I=new ct;I.position.set(.5,.335,0),I.rotation.y=0,w.add(I);let U=new ct;U.rotation.x=Se,I.add(U),U.add(new gt(g,x)),U.add(be(new T(0,u*.5+.005,-.22),new T(d,f*.5+.005,-.06),.018,e.ink,6)),U.add(be(new T(0,u*.5+.002,.21),new T(d,f*.5+.002,.16),.012,e.titanium,5));for(let tt of[.55,1.05])U.add(O(.02,.008,.3,e.ink,tt,.054,0));let N=$t(e.maps.glowCyanMap,10419199,.2,.55);N.position.set(d-.01,.055,.12),U.add(N);let V=ke(h,1.47,e.ink,{bevel:.012,segments:1});V.position.x=-.755,w.add(V);let z=ke(h.map(([tt,ot])=>[tt*.82,ot*.82]),1.5,e.titanium,{bevel:.006,segments:1});z.position.x=-.77,w.add(z),w.add(O(.16,.56,.5,e.gunmetal,-.015,0,0));for(let tt of[-.25,-.85,-1.25])for(let ot of[-1,1])w.add(O(.224,.128,.028,e.ink,tt,.016,ot*.188)),w.add(O(.184,.084,.016,a,tt,.016,ot*.204));for(let[tt,ot]of[[.208,0],[-.192,0],[0,.204],[0,-.204]])w.add(O(1.4,.018,.018,e.titanium,-.77,tt,ot));let Q=ke(h.map(([tt,ot])=>[tt*.64,ot*.64]),.035,a,{bevel:.004,segments:1});Q.position.x=-1.57,w.add(Q),w.add(ke(h.map(([tt,ot])=>[tt*1.04,ot*1.04]),.045,e.gunmetal,{bevel:.004,segments:1}).translateX(-1.55));for(let[tt,ot]of[[-.176,.144],[.176,.12],[.152,-.144],[-.144,-.16]]){let bt=O(.16,.06,.06,e.whiteSilk,-1.59,ot,tt);w.add(bt)}let Y=$t(e.maps.glowPinkMap,16730716,.64,.8);Y.position.set(-1.59,0,0),w.add(Y),this.plasmaMuzzles.push(Y),w.add(O(.3,.2,.46,e.titanium,.02,0,0)),w.add(O(.2,.1,.5,e.whiteSilk,.12,.12,0))}for(let _=0;_<5;_+=1){let w=o[_]+vt/10,b=new ct;b.position.set(0,Math.cos(w)*n,Math.sin(w)*n),b.rotation.x=w,r.add(b),b.add(O(.44,.26,.34,e.whiteSilk,.1,0,0)),b.add(O(.28,.12,.24,e.ink,.1,.12,0)),b.add(O(.07,.05,.18,e.glowCyan,.27,.15,0)),b.add(O(.035,.28,.035,e.chrome,.16,.28,0)),b.add(O(.09,.045,.09,e.glowPink,.16,.43,0)),b.add(O(.26,.16,.3,e.gunmetal,.28,-.06,0))}r.add(rt(.32,.44,.9,e.gunmetal,.55,0,0,18)),this.plasmaRing=r}_buildCradleEnergyPipes(t){let e=this.materials,n=new zt({color:new lt(.32,2.7,3.2),transparent:!0,opacity:.035,blending:Lt,depthWrite:!1,toneMapped:!1});this.cradlePipeCoreMat=n;let s=2.5;t.add(rt(.5,.54,.34,e.ink,-1.28,0,0,20)),t.add(ht(.5,.028,e.glowCyan,-1.28,6,40)),t.add(rt(.7,.74,.36,e.ink,-2.6,0,0,24)),t.add(ht(.7,.03,e.glowCyan,-2.6,6,48));for(let r=0;r<4;r+=1){let o=Dt/4+r/4*vt,a=new ct;a.rotation.x=o,t.add(a),a.add(rt(.075,.075,2.34,e.whiteSilk,-1.63,s,0,10)),a.add(rt(.042,.042,2.28,e.gunmetal,-1.63,s,0,8)),a.add(rt(.024,.024,2.24,n,-1.63,s,0,6)),a.add(O(1.92,.02,.035,e.glowCyan,-1.63,s+.085,0)),a.add(O(1.92,.016,.025,e.glowCyan,-1.63,s,.086)),a.add(O(1.92,.016,.025,e.glowCyan,-1.63,s,-.086));for(let p of[-.52,-1.08,-1.68,-2.72]){let v=ht(.125,.018,e.titanium,p,5,28);v.position.y=s,a.add(v)}a.add(O(.24,.24,.24,e.gunmetal,-.47,s,0)),a.add(O(.26,.26,.26,e.gunmetal,-2.8,s,0)),a.add(O(.18,.07,.09,e.glowCyan,-.6,s+.08,0)),a.add(O(.14,.14,.05,e.glowPink,-2.84,s,0));let l=[];for(let p=0;p<2;p+=1){let v=$t(e.maps.glowCyanMap,p===0?9435391:16741293,.3,0);v.position.set(-.55,s,0),a.add(v),l.push({sprite:v,phase:p*.5+r*.09,speed:.12+r*.008})}let c=$t(e.maps.glowCyanMap,9435391,.5,0);c.position.set(-2.84,s,0),a.add(c);let h=o,d=new T(-.72,Math.cos(h)*2.795,Math.sin(h)*2.795),u=new T(-.72,Math.cos(h)*s,Math.sin(h)*s);t.add(be(d,u,.035,e.titanium,6)),t.add(O(.2,.13,.2,e.gunmetal,-.72,Math.cos(h)*s,Math.sin(h)*s)),t.add(O(.08,.045,.1,e.glowCyan,-.72,Math.cos(h)*s,Math.sin(h)*s));let f=new T(-1.28,Math.cos(h)*.5,Math.sin(h)*.5),g=new T(-.56,Math.cos(h)*s,Math.sin(h)*s);t.add(be(f,g,.04,e.titanium,6)),t.add(be(new T(-1.24,Math.cos(h)*.54,Math.sin(h)*.54),new T(-.54,Math.cos(h)*(s-.05),Math.sin(h)*(s-.05)),.014,e.glowCyan,4)),t.add(O(.18,.18,.18,e.gunmetal,-.56,Math.cos(h)*s,Math.sin(h)*s));let x=new T(-2.6,Math.cos(h)*.7,Math.sin(h)*.7),m=new T(-2.7,Math.cos(h)*s,Math.sin(h)*s);t.add(be(x,m,.045,e.titanium,6)),t.add(O(.18,.18,.18,e.gunmetal,-2.7,Math.cos(h)*s,Math.sin(h)*s)),this.cradlePipes.push({holder:a,radius:s,pulses:l,endGlow:c})}}_buildHub(t){let e=this.materials,n=new ct;n.position.x=-.18,t.add(n),this.gearRing=n,n.add(ht(1.46,.08,e.titanium,0,10,96)),n.add(Xn(1.57,1.37,.08,e.ink,0));for(let o=0;o<36;o+=1){let a=o/36*vt,l=O(.1,.18,.11,o%3===0?e.whiteSilk:e.gunmetal,0,Math.cos(a)*1.56,Math.sin(a)*1.56);l.rotation.x=a,n.add(l)}for(let o=0;o<12;o+=1){let a=o/12*vt,l=O(.32,.08,.2,e.ink,.02,Math.cos(a)*1.32,Math.sin(a)*1.32);l.rotation.x=a,n.add(l)}let s=new ct;for(let o=0;o<12;o+=1){let a=o/12*vt+Dt/12,l=new gt(new zn(.035,6,5),e.glowCyan);l.position.set(.07,Math.cos(a)*1.45,Math.sin(a)*1.45),s.add(l)}n.add(s);let r=new ct;t.add(r),this.hubInner=r,r.add(rt(.72,.72,1.26,e.gunmetal,.05,0,0,28)),r.add(rt(.58,.65,.52,e.ink,.44,0,0,24)),r.add(ht(.75,.055,e.whiteSilk,-.41)),r.add(ht(.61,.045,e.titanium,.31)),r.add(ht(.49,.035,e.chrome,.55)),r.add(ht(.7,.028,e.glowCyan,.68)),r.add(Xn(1.08,.94,.07,e.ink,-.56)),r.add(Xn(.96,.83,.06,e.titanium,.76));for(let o=0;o<18;o+=1){let a=o/18*vt,l=O(.14,.18,.18,e.ink,.15,Math.cos(a)*.74,Math.sin(a)*.74);l.rotation.x=a,r.add(l)}for(let o=0;o<6;o+=1){let a=o/6*vt,l=new ct;l.rotation.x=a,t.add(l),l.add(O(.36,.38,.83,e.whiteSilk,.1,.92,0)),l.add(O(.18,.2,.62,e.ink,.28,.92,0)),l.add(O(.2,.12,.2,e.glowCyan,.33,1.19,0));let c=new gt(new pe(.065,.065,.5,10),e.chrome);c.rotation.z=Se,c.position.set(.02,.94,0),l.add(c),l.add(O(.42,.11,.18,e.titanium,-.16,.69,0))}t.add(ht(1.14,.04,e.chrome,-.22)),t.add(ht(1.24,.022,e.glowPink,.11));for(let o=0;o<3;o+=1){let a=o/3*vt+Dt/6,l=rt(.06,.06,.75,e.whiteSilk,.12,Math.cos(a)*1.02,Math.sin(a)*1.02,8);l.rotation.x=a,t.add(l)}t.add(Xn(.42,.24,.18,e.ink,.84)),t.add(Xn(.3,.17,.08,e.titanium,.95)),this._buildHubRings(t),this._buildHubLink(t)}_buildHubRings(t){let e=this.materials,n=-.18,r=1.57*1.2,o=r*2*.8,a=o*1.5;t.add(ht(r,.026,e.titanium,n,6,128)),t.add(ht(r+.035,.009,e.glowCyan,n,4,128));for(let m=0;m<6;m+=1){let p=m/6*vt+Dt/6,v=new T(n,Math.cos(p)*1.6,Math.sin(p)*1.6),M=new T(n,Math.cos(p)*r,Math.sin(p)*r);t.add(be(v,M,.018,e.titanium,5)),t.add(O(.1,.08,.1,e.whiteSilk,n,Math.cos(p)*r,Math.sin(p)*r))}let l=new ct;l.position.x=n,t.add(l),l.add(ht(o,.03,e.whiteSilk,0,6,160)),l.add(ht(o+.04,.01,e.glowBlue,0,4,160));let c=new ct;c.position.x=n,t.add(c),c.add(ht(a,.04,e.titanium,0,6,192)),c.add(ht(a,.012,e.glowCyan,-.015,4,192));let h=vt*.1,d=vt*a*h/vt;for(let m=0;m<8;m+=1){let p=m*(vt/8)+vt/16,v=new ct;v.rotation.x=p,c.add(v),v.add(O(1.12,.16,d*.96,e.whiteSilk,0,a,0)),v.add(O(.96,.02,d*.82,e.ink,0,a+.09,0)),v.add(O(.04,.2,d*.96,e.titanium,-.55,a,0)),v.add(O(.04,.2,d*.96,e.titanium,.55,a,0)),v.add(O(.03,.03,d*.7,e.glowCyan,0,a+.1,0)),v.add(O(.2,.3,.2,e.gunmetal,0,a-.16,0))}let u=new mn({color:12578815,transparent:!0,opacity:.28,blending:Lt,depthWrite:!1,toneMapped:!1}),f=38,g=new se;g.setAttribute("position",new he(new Float32Array(f*2*3),3));let x=new di(g,u);x.frustumCulled=!1,t.add(x),this.hubRingSecond=l,this.hubRingThird=c,this.hubRingThreadLines=x,this.hubRingBaseX=n,this.hubRingR1=r,this.hubRingR2=o,this.hubRingR3=a,this.hubRingSecondTravel=1.25,this.hubRingThirdTravel=2.3}_buildHubLink(t){let e=this.materials,n=new ct;n.position.x=.74,t.add(n),this.hubLink=n;let s=new zt({color:new lt(.24,2.5,3.2),transparent:!0,opacity:.2,blending:Lt,depthWrite:!1,toneMapped:!1});this.hubLinkEnergyMat=s,n.add(rt(.14,.14,1.12,s,.58,0,0,16));let r=$t(e.maps.glowCyanMap,9369855,.55,.5);r.position.set(.4,0,0),n.add(r),this.hubLinkPulse=r,n.add(rt(.4,.4,.09,e.ink,.045,0,0,28)),n.add(rt(.32,.35,.16,e.whiteSilk,.17,0,0,28)),n.add(ht(.36,.03,e.titanium,.11,8,64)),n.add(ht(.34,.02,e.glowCyan,.24,6,56)),n.add(rt(.24,.27,.14,e.gunmetal,.32,0,0,24));for(let l=0;l<8;l+=1){let c=l/8*vt,h=O(.22,.05,.08,l%2?e.titanium:e.ink,.46,Math.cos(c)*.27,Math.sin(c)*.27);h.rotation.x=c,n.add(h)}n.add(rt(.28,.24,.1,e.whiteSilk,.46,0,0,24)),n.add(ht(.3,.026,e.chrome,.53,6,56)),n.add(rt(.22,.2,.2,e.gunmetal,.61,0,0,24)),n.add(rt(.16,.16,.14,e.glowBlue,.71,0,0,22)),n.add(rt(.23,.17,.055,e.whiteSilk,.65,0,0,22)),n.add(rt(.23,.17,.055,e.whiteSilk,.78,0,0,22)),n.add(ht(.25,.024,e.glowCyan,.64,6,60)),n.add(ht(.25,.024,e.glowCyan,.79,6,60)),n.add(rt(.19,.24,.18,e.navySilk,.88,0,0,22)),n.add(ht(.28,.028,e.titanium,.83,8,56));for(let l=0;l<4;l+=1){let c=l/4*vt+Dt/4,h=O(.2,.34,.035,e.whiteSilk,.93,Math.cos(c)*.2,Math.sin(c)*.2);h.rotation.x=c,h.rotation.z=.34,n.add(h),n.add(O(.08,.1,.045,e.glowCyan,.97,Math.cos(c)*.3,Math.sin(c)*.3))}n.add(rt(.36,.3,.1,e.whiteSilk,.99,0,0,28)),n.add(ht(.37,.022,e.chrome,.955,6,64)),n.add(rt(.27,.33,.09,e.gunmetal,1.06,0,0,24)),n.add(ht(.3,.02,e.glowPink,1.02,5,48));for(let l=0;l<4;l+=1){let c=l/4*vt+Dt/4,h=new gt(new pe(.016,.016,.92,6),e.chrome);h.rotation.z=Se,h.position.set(.48,Math.cos(c)*.315,Math.sin(c)*.315),n.add(h)}let o=rt(.44,.31,.065,e.whiteSilk,1.11,0,0,28);n.add(o),n.add(ht(.43,.02,e.glowCyan,1.145,6,64));let a=$t(e.maps.glowCyanMap,7926527,.8,.28);a.position.x=1.12,t.add(a),this.hubLinkEndGlow=a,this.hubLinkEndGlow.visible=!1}playMorph(){this.morphStart=-1,this.morphF=0}_buildCore(t){let e=this.materials,n=new ct;n.position.x=.52,t.add(n),this.coreSpin=n;let s=new zt({color:new lt(1.15,2.5,2.95),toneMapped:!1});this.coreSphere=new gt(new Pr(.33,4),s),n.add(this.coreSphere);let r=e.glowGlass.clone();this.coreShellMat=r;let o=new gt(new zn(.48,56,40),r);n.add(o),this.coreHalo=new gt(new zn(.65,24,18),new zt({color:5236991,transparent:!0,opacity:.12,blending:Lt,side:qe,depthWrite:!1,toneMapped:!1})),n.add(this.coreHalo),this.coreHalloSprite=$t(e.maps.glowCyanMap,7796991,2.9,.3),n.add(this.coreHalloSprite),this.coreLight=new Ln(6812927,1.35,5.4,2),n.add(this.coreLight);for(let l=0;l<6;l+=1){let c=ht(.57+l*.018,.018,l%2?e.glowCyan:e.titanium,-.2+l*.08,6,48);c.rotation.x=l*.45,c.rotation.y=l*.2,n.add(c)}for(let l=0;l<4;l+=1){let c=l/4*vt+Dt/4,h=ah([new T(-.42,Math.cos(c)*.48,Math.sin(c)*.48),new T(-.08,Math.cos(c)*.7,Math.sin(c)*.7),new T(.36,Math.cos(c)*.48,Math.sin(c)*.48)],.028,e.chrome,24,5);n.add(h)}for(let l=0;l<12;l+=1){let c=l/12*vt,h=new gt(new $i(.045,0),l%3?e.glowCyan:e.glowPink);h.position.set(.22,Math.cos(c)*.72,Math.sin(c)*.72),n.add(h)}{let R=.48;[-.24,0,.24].forEach(function(jx){let rr=Math.sqrt(Math.max(0,R*R-jx*jx))+1e-3,ring=ht(rr+.005,.005,e.chrome,jx);n.add(ring);for(let jj=0;jj<14;jj+=1){let th=jj/14*vt,rv=new gt(new zn(.011,8,6),e.chrome);rv.position.set(jx,rr*Math.cos(th),rr*Math.sin(th)),n.add(rv)}})}let a=new Ln(16736154,1.8,4.2,2);a.position.set(.5,.3,.15),t.add(a),this.pinkLights.push(a)}_bladeShape(t=1,e=0){return[[-.33,.8],[-.74,1.56],[-.94,2.65],[-.86,3.8],[-.55,5.2],[-.22,6.52],[.02,7.12],[.31,6.28],[.64,5.05],[.88,3.7],[.82,2.3],[.55,1.34],[.35,.78]].map(([s,r])=>[s*t+e,r*t])}_buildBladeConnector(t,e){let n=this.materials,s=.52,r=1.8,o=new ct;o.position.y=s,t.add(o),this.bladeConnectors.push({group:o,baseY:s,length:r,index:e}),o.add(de(.37,.31,.2,n.gunmetal,0,.1,0,24)),o.add(de(.29,.35,.12,n.ink,0,.25,0,20)),o.add(xe(.38,.028,n.titanium,.035,8,48)),o.add(xe(.4,.018,n.glowPink,.31,6,48));for(let l=0;l<8;l+=1){let c=l/8*vt,h=O(.035,.14,.07,l%2?n.titanium:n.ink,Math.cos(c)*.285,.43,Math.sin(c)*.285);h.rotation.y=-c,o.add(h)}o.add(de(.24,.28,.2,n.ink,0,.44,0,20)),o.add(xe(.3,.025,n.chrome,.54,6,40)),o.add(de(.3,.25,.22,n.whiteSilk,0,.64,0,24)),o.add(xe(.315,.02,n.titanium,.55,6,40)),o.add(xe(.29,.02,n.ink,.74,6,40));for(let l=0;l<6;l+=1){let c=l/6*vt;o.add(O(.035,.08,.06,n.chrome,Math.cos(c)*.3,.66,Math.sin(c)*.3).rotateY(-c))}o.add(de(.2,.22,.26,n.gunmetal,0,.89,0,18)),o.add(de(.165,.165,.24,n.glowBlue,0,1.08,0,20)),o.add(de(.235,.205,.08,n.whiteSilk,0,1,0,22)),o.add(de(.235,.205,.08,n.whiteSilk,0,1.2,0,22)),o.add(xe(.255,.026,n.glowCyan,1,6,48)),o.add(xe(.255,.026,n.glowCyan,1.2,6,48)),o.add(xe(.19,.018,n.chrome,1.07,5,40)),o.add(xe(.285,.024,n.glowCyan,1.18,6,48)),o.add(de(.255,.225,.075,n.whiteSilk,0,1.24,0,24)),o.add(de(.18,.18,.17,n.glowBlue,0,1.35,0,22)),o.add(xe(.225,.025,n.glowCyan,1.28,6,48)),o.add(xe(.225,.025,n.glowCyan,1.44,6,48)),o.add(de(.33,.22,.09,n.whiteSilk,0,1.52,0,24)),o.add(de(.27,.32,.1,n.navySilk,0,1.61,0,22)),o.add(de(.38,.26,.12,n.whiteSilk,0,1.73,0,24)),o.add(xe(.38,.026,n.chrome,1.79,6,48)),o.add(xe(.405,.034,n.glowCyan,1.75,8,56)),o.add(xe(.28,.018,n.glowPink,1.58,5,40)),o.add(O(.035,.3,.028,n.glowCyan,.26,1.42,0)),o.add(O(.028,.22,.026,n.glowCyan,-.25,1.4,0));let a=$t(n.maps.glowCyanMap,8451583,.62,.42);a.position.y=1.35,o.add(a),this.nodeSprites.push(a);for(let l of[1,-1]){let c=O(.2,.32,.035,n.whiteSilk,l*.24,1.38,0);c.rotation.z=l*.52,o.add(c),o.add(O(.12,.035,.045,n.glowCyan,l*.31,1.42,.028))}for(let l=0;l<4;l+=1){let c=l/4*vt+Dt/4,h=new pe(.014,.014,.84,6),d=new gt(h,n.chrome);d.position.set(Math.cos(c)*.22,.46,Math.sin(c)*.22),o.add(d)}}_buildRotorHub(t){let e=this.materials,n=new ct;n.visible=!1,t.add(n),this.rotorHub=n,n.add(rt(.72,.58,.34,e.ink,0,0,0,32)),n.add(rt(.62,.55,.24,e.gunmetal,.04,0,0,32)),n.add(rt(.47,.39,.3,e.whiteSilk,.28,0,0,28)),n.add(ht(.58,.032,e.titanium,-.18,8,64)),n.add(ht(.64,.025,e.glowCyan,-.04,6,64)),n.add(ht(.5,.026,e.glowPink,.26,6,56)),n.add(rt(.34,.42,.16,e.navySilk,.46,0,0,24)),n.add(ht(.43,.024,e.chrome,.51,6,56)),n.add(rt(.46,.34,.16,e.gunmetal,-.3,0,0,28)),n.add(ht(.47,.026,e.ink,-.36,8,56)),n.add(ht(.36,.018,e.glowCyan,-.38,5,48));for(let r=0;r<6;r+=1){let o=r/6*vt,a=O(.3,.16,.26,e.whiteSilk,-.02,Math.cos(o)*.58,Math.sin(o)*.58);a.rotation.x=o,n.add(a),n.add(O(.06,.08,.05,e.glowCyan,.14,Math.cos(o)*.66,Math.sin(o)*.66).rotateX(o))}for(let r=0;r<12;r+=1){let o=r/12*vt,a=O(.08,.22,.12,r%3===0?e.titanium:e.ink,.18,Math.cos(o)*.55,Math.sin(o)*.55);a.rotation.x=o,n.add(a)}let s=$t(e.maps.glowCyanMap,8058367,1.1,.22);s.position.set(-.28,0,0),n.add(s),this.nodeSprites.push(s)}_buildPetalEnergyRelay(){let t=this.materials,e=this.partGroups.get("cradle"),n=new ct;n.name="EPR-PETAL-RELAY-RECEIVER",n.position.set(-1.56,0,0),e.add(n);let s=new zt({color:new lt(3.2,.08,.18),transparent:!0,opacity:.16,blending:Lt,depthWrite:!1,toneMapped:!1,side:ee}),r=new zt({color:new lt(3.8,.12,.24),transparent:!0,opacity:.4,blending:Lt,depthWrite:!1,toneMapped:!1,side:ee}),o=new zt({color:new lt(4.4,.16,.28),transparent:!0,opacity:.42,blending:Lt,depthWrite:!1,toneMapped:!1,side:ee});n.add(Xn(1.08,.55,.2,t.ink,0)),n.add(ht(1.18,.07,t.titanium,-.04,8,64)),n.add(ht(1.1,.035,s,-.12,6,64)),n.add(ht(.52,.03,s,.08,6,48)),n.add(rt(.46,.52,.26,t.gunmetal,-.1,0,0,24)),n.add(Xn(.52,.34,.06,t.ink,-.23));let a=$t(t.maps.glowPinkMap,16724040,1.5,0);a.position.set(-.27,0,0),n.add(a);let l=$t(t.maps.glowPinkMap,16724040,2.7,0);l.position.set(-.28,0,0),n.add(l);let c=[],h=.72;for(let u=0;u<6;u+=1){let f=u/6*vt,g=Math.cos(f)*h,x=Math.sin(f)*h,m=new ct;m.position.set(.02,g,x),n.add(m),m.add(O(.2,.22,.19,t.gunmetal,0,0,0)),m.add(rt(.13,.15,.16,r,.13,0,0,12)),m.add(ht(.16,.025,t.titanium,.045,6,32));let p=$t(t.maps.glowPinkMap,16724040,.44,0);p.position.set(.24,0,0),m.add(p),c.push({pod:m,local:new T(.24,g,x),glow:p})}let d=[];for(let u=0;u<6;u+=1){let f=new zt({color:new lt(4.2,.12,.22),transparent:!0,opacity:0,blending:Lt,depthWrite:!1,depthTest:!0,toneMapped:!1}),g=new zt({color:new lt(2.2,.035,.08),transparent:!0,opacity:0,blending:Lt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:ee}),x=new gt(new pe(.037,.043,1,8,1,!0),f),m=new gt(new pe(.125,.15,1,8,1,!0),g);x.frustumCulled=!1,m.frustumCulled=!1,x.visible=!1,m.visible=!1,x.renderOrder=11,m.renderOrder=10,this.root.add(x,m);let p=$t(t.maps.glowPinkMap,16724040,.55,0),v=$t(t.maps.glowPinkMap,16724040,.62,0);p.visible=!1,v.visible=!1,this.root.add(p,v);let M=[];for(let _=0;_<2;_+=1){let w=$t(t.maps.glowPinkMap,16743048,.36,0);w.visible=!1,this.root.add(w),M.push({sprite:w,offset:(_*.5+u*.07)%1,speed:.24+u*.012})}d.push({core:x,glow:m,coreMat:f,glowMat:g,originGlow:p,targetGlow:v,pulses:M})}this.petalEnergyRelay={receiver:n,ringMat:s,portMat:r,coreMat:o,coreGlow:a,ringHalo:l,ports:c,beams:d}}_buildEnergyLaunch(){let t=this.materials,e=this.partGroups.get("thruster"),n=new ct;n.position.set(-7.16,0,0),e.add(n);let s=(U,N)=>{let V=new Ci(U,1,28,1,!0);return V.translate(0,.5,0),V.rotateZ(Se),new gt(V,N)},r=new zt({color:16722493,transparent:!0,opacity:0,side:ee,blending:Lt,depthWrite:!1,toneMapped:!1}),o=new zt({color:16743560,transparent:!0,opacity:0,side:ee,blending:Lt,depthWrite:!1,toneMapped:!1}),a=s(1.02,r),l=s(.34,o),c=new zt({color:16728146,transparent:!0,opacity:0,wireframe:!0,blending:Lt,depthWrite:!1,toneMapped:!1}),h=s(1.06,c);n.add(a,l,h);let d=new Fe;d.position.x=-1,n.add(d);let u=$t(t.maps.glowPinkMap,16722493,1.1,0);u.position.x=-1,n.add(u),this.engineEnergy={group:n,outer:a,core:l,wire:h,tip:d,tipGlow:u,outerMat:r,coreMat:o,wireMat:c};let f=new se;f.setAttribute("position",new he(new Float32Array(72*3),3));let g=new mn({color:9436159,transparent:!0,opacity:0,blending:Lt,depthWrite:!1,toneMapped:!1}),x=new Ai(f,g);x.frustumCulled=!1,this.root.add(x);let m=[];for(let U=0;U<40;U+=1){let N=$t(U%5===0?t.maps.glowWarmMap:t.maps.glowCyanMap,U%5===0?16766090:9436159,.7+U%4*.08,0);this.root.add(N),m.push({sprite:N,offset:U/40,speed:.22+U%7*.018})}let p=new zt({color:9436159,transparent:!0,opacity:0,blending:Lt,depthWrite:!1,toneMapped:!1}),v=[],M=new pe(.1,.1,1,6,1,!0);for(let U=0;U<36;U+=1){let N=new gt(M,p);N.frustumCulled=!1,N.visible=!1,this.root.add(N),v.push(N)}this.energyFlow={line:x,geo:f,mat:g,sprites:m,tubes:v,tubeMat:p,curve:null},x.visible=!1;for(let U of m)U.sprite.visible=!1;for(let U of v)U.visible=!1;let _=new ct;this.root.add(_);let w=new zt({color:16721213,transparent:!0,opacity:0,blending:Lt,depthWrite:!1,depthTest:!0,toneMapped:!1}),b=new zt({color:16713495,transparent:!0,opacity:0,blending:Lt,depthWrite:!1,depthTest:!0,toneMapped:!1}),y=new gt(new pe(.55,.65,1,10,1,!0),w),R=new gt(new pe(1.8,2.15,1,12,1,!0),b);y.frustumCulled=!1,R.frustumCulled=!1,y.renderOrder=20,R.renderOrder=21,_.add(R,y);let S=$t(t.maps.glowPinkMap,16723781,44,0);S.material.depthTest=!0,S.renderOrder=22,this.root.add(S);let E=new gt(new ui(2.4,4.4,64),new zt({color:16719669,transparent:!0,opacity:0,side:ee,blending:Lt,depthWrite:!1,toneMapped:!1}));E.frustumCulled=!1,E.visible=!1,E.material.depthTest=!0,E.renderOrder=23,this.root.add(E);let A=$t(t.maps.glowPinkMap,16722493,2.2,0);A.material.depthTest=!1,A.renderOrder=24,this.root.add(A);let I=[];for(let U=0;U<24;U+=1){let N=$t(t.maps.glowPinkMap,U%4===0?16756830:16724808,1.1,0);N.material.depthTest=!1,N.renderOrder=25,this.root.add(N),I.push({sprite:N,offset:U/24,speed:.18+U%5*.016})}this.energyBeam={group:_,core:y,glow:R,coreMat:w,glowMat:b,impact:S,impactRing:E,originGlow:A,pulses:I},this.root.updateMatrixWorld(!0),this.setEarthTarget(this.earthTarget)}setEarthTarget(t){this.earthTarget.copy(t),this.root.updateMatrixWorld(!0),this.earthTargetLocal.copy(this.earthTarget),this.root.worldToLocal(this.earthTargetLocal)}setEarthAimPoint(t){this.earthAimPoint.copy(t),this.root.updateMatrixWorld(!0),this.earthAimPointLocal.copy(this.earthAimPoint),this.root.worldToLocal(this.earthAimPointLocal)}_updateEnergyLaunch(t,e){let n=Ne(.68,.94,t),s=Ne(.3,.72,t),r=Ne(.9,.995,t),o=this.energyFlow,a=this.energyBeam,l=this.engineEnergy;if(!o||!a||!l)return;let c=.18+6.4*n;l.group.visible=n>.005,l.group.scale.x=c;for(let A of[this.plume,this.energyOuter,this.energyCore,this.energyFilament])A&&(A.visible=n<.05);l.outerMat.opacity=.26*n,l.coreMat.opacity=.9*n,l.wireMat.opacity=.34*n,l.tipGlow.material.opacity=.8*n,l.tipGlow.scale.setScalar(1.1+.25*n),o.line.visible=!1;for(let A of o.sprites)A.sprite.visible=!1;for(let A of o.tubes)A.visible=!1;for(let A of this.axialEnergyPulses){let I=(e*A.speed+A.phase)%1,U=1-I,N=Math.sin(I*Dt);A.ring.position.y=U,A.ring.material.opacity=s*N*.95,A.glow.position.y=U,A.glow.visible=s>.01,A.glow.material.opacity=s*N*.7}for(let A of this.axialEnergyCores)A.mat.opacity=s*(.36+Math.sin(e*4.3)*.08);this.root.updateMatrixWorld(!0);let h=this.partGroups.get("thruster");h.updateWorldMatrix(!0,!1);let d=h.localToWorld(new T(-7.16,0,0)),f=h.worldToLocal(this.earthAimPoint.clone()).sub(new T(-7.16,0,0)).normalize();l.group.quaternion.setFromUnitVectors(new T(-1,0,0),f),this.root.updateMatrixWorld(!0);let g=new T;l.tip.getWorldPosition(g);let x=this.root.worldToLocal(g),m=this.earthAimPointLocal,p=m.clone().sub(x),v=p.length();if(v<.01)return;let M=p.multiplyScalar(1/v),_=m.clone(),w=_.clone().sub(x),b=w.length(),y=x.clone().add(_).multiplyScalar(.5),R=new sn().setFromUnitVectors(new T(0,1,0),w.clone().normalize()),S=r>.005;a.group.visible=S,a.impact.visible=!1,a.originGlow.visible=S,a.impactRing.visible=!1;for(let A of a.pulses)A.sprite.visible=S;if(!S){a.impactRing.material.opacity=0;return}for(let A of[a.core,a.glow])A.position.copy(y),A.quaternion.copy(R),A.scale.set(1,b,1);a.coreMat.opacity=.88*r,a.glowMat.opacity=.16*r,a.impact.position.copy(_),a.impact.material.opacity=.82*r,a.impact.scale.setScalar(11+Math.sin(e*4.6)*1.5),a.impactRing.position.copy(_).addScaledVector(M,1.5),a.impactRing.quaternion.setFromUnitVectors(new T(0,0,1),M);let E=.8+Math.sin(e*3.2)*.18;a.impactRing.scale.setScalar(.75+E*.3),a.impactRing.material.opacity=.68*r*E,a.impactRing.visible=!1,a.originGlow.position.copy(x),a.originGlow.material.opacity=.72*r;for(let A of a.pulses){let I=(e*A.speed+A.offset)%1;A.sprite.position.copy(x).lerp(_,I),A.sprite.material.opacity=r*Math.sin(I*Dt)*.8}}_bindArmorMaterial(t,e="mid"){!t||!t.color||this.armorBindings.push({material:t,role:e})}_bindArmorMaterials(){let t=this.engineEnergy;t&&(this._bindArmorMaterial(t.outerMat,"deep"),this._bindArmorMaterial(t.coreMat,"core"),this._bindArmorMaterial(t.wireMat,"mid"),this._bindArmorMaterial(t.tipGlow.material,"soft"));let e=this.energyBeam;e&&(this._bindArmorMaterial(e.coreMat,"core"),this._bindArmorMaterial(e.glowMat,"deep"),this._bindArmorMaterial(e.impact.material,"mid"),this._bindArmorMaterial(e.impactRing.material,"mid"),this._bindArmorMaterial(e.originGlow.material,"core"),e.pulses.forEach((o,a)=>{this._bindArmorMaterial(o.sprite.material,a%4===0?"soft":"mid")}));for(let o of this.axialEnergyPulses)this._bindArmorMaterial(o.mat,"mid"),this._bindArmorMaterial(o.glow.material,"soft");for(let o of this.axialEnergyCores)this._bindArmorMaterial(o.mat,"core");let n=this.energyBridge;n&&(this._bindArmorMaterial(n.coreMat,"core"),this._bindArmorMaterial(n.windowMat,"mid"),this._bindArmorMaterial(n.ringGlowMat,"mid"),this._bindArmorMaterial(n.halo.material,"soft"),this._bindArmorMaterial(n.dockFlare.material,"soft"),n.pulseRings.forEach(o=>this._bindArmorMaterial(o.material,"mid")),n.pulses.forEach(o=>this._bindArmorMaterial(o.material,"mid")),n.claws.forEach(o=>this._bindArmorMaterial(o.tipGlow.material,"mid")),n.ringPadGlows.forEach(o=>this._bindArmorMaterial(o.material,"mid")));let s=this.petalLaser;s&&(this._bindArmorMaterial(s.netMat,"mid"),this._bindArmorMaterial(s.beamMat,"mid"),this._bindArmorMaterial(s.bigBeamMat,"core"),this._bindArmorMaterial(s.bigGlowMat,"deep"),this._bindArmorMaterial(s.outlineMat,"mid"),s.apexSprites.forEach(o=>this._bindArmorMaterial(o.material,"soft")));let r=this.petalEnergyRelay;r&&(this._bindArmorMaterial(r.ringMat,"mid"),this._bindArmorMaterial(r.portMat,"soft"),this._bindArmorMaterial(r.coreMat,"core"),this._bindArmorMaterial(r.coreGlow.material,"core"),this._bindArmorMaterial(r.ringHalo.material,"soft"),r.ports.forEach(o=>this._bindArmorMaterial(o.glow.material,"soft")),r.beams.forEach(o=>{this._bindArmorMaterial(o.coreMat,"core"),this._bindArmorMaterial(o.glowMat,"deep"),this._bindArmorMaterial(o.originGlow.material,"soft"),this._bindArmorMaterial(o.targetGlow.material,"mid"),o.pulses.forEach(a=>this._bindArmorMaterial(a.sprite.material,"mid"))})),this._bindArmorMaterial(this.plasmaRedMat,"mid");for(let o of this.plasmaMuzzles)this._bindArmorMaterial(o.material,"soft");for(let o of this.cradlePipes){for(let a of o.pulses)this._bindArmorMaterial(a.sprite.material,"mid");this._bindArmorMaterial(o.endGlow.material,"soft")}this._bindArmorMaterial(this.cradlePipeCoreMat,"core"),this._bindArmorMaterial(this.hubLinkEnergyMat,"core"),this.hubLinkPulse&&this._bindArmorMaterial(this.hubLinkPulse.material,"mid"),this.hubLinkEndGlow&&this._bindArmorMaterial(this.hubLinkEndGlow.material,"soft"),this._bindArmorMaterial(this.railEnergyMat,"mid");for(let o of this.railPulses)this._bindArmorMaterial(o.sprite.material,"mid");for(let o of this.railTipGlows)this._bindArmorMaterial(o.material,"soft");for(let o of this.railAggregatePulses)this._bindArmorMaterial(o.sprite.material,"soft");this.energyOuter&&this._bindArmorMaterial(this.energyOuter.material,"deep"),this.energyCore&&this._bindArmorMaterial(this.energyCore.material,"core"),this.energyFilament&&this._bindArmorMaterial(this.energyFilament.material,"soft"),this.energyHalo&&this._bindArmorMaterial(this.energyHalo.material,"soft");for(let o of this.energySparks)this._bindArmorMaterial(o.material,"mid");for(let o of this.energyClaws)this._bindArmorMaterial(o.tipGlow.material,"mid");this._bindArmorMaterial(this.coreSphere?.material,"core"),this._bindArmorMaterial(this.coreHalo?.material,"soft"),this._bindArmorMaterial(this.coreHalloSprite?.material,"soft"),this.energyRings.forEach((o,a)=>{if(!o.material?.isMeshBasicMaterial)return;let l=o.material.clone();o.material=l,this._bindArmorMaterial(l,a%2===0?"mid":"deep")}),this.armorLights=[this.coreLight,this.energyBridge?.chargeLight,this.energyPortLight].filter(Boolean),this.armorGlassMaterials=[this.railGlassMat,this.coreShellMat].filter(Boolean)}getArmorScreenView(t="long"){let e=Di(t),n=this.cradleEmitters.find(a=>a.index===e.screenIndex);if(!n)return null;let s=n.screens.find(a=>a.side>0)||n.screens[0];this.root.updateMatrixWorld(!0),n.emitter.updateWorldMatrix(!0,!0),s.mesh.updateWorldMatrix(!0,!1);let r=new T;s.mesh.getWorldPosition(r);let o=new T(0,0,1).applyQuaternion(s.mesh.getWorldQuaternion(new sn));return{point:r,normal:o,profile:e,screen:s}}focusArmorScreen(t="long",{immediate:e=!1}={}){let n=Di(t),s=n.screenIndex??0,r=-(Dt/2+s/5*vt),o=this.plasmaRingRotation,a=r-o;return a=((a+Dt)%vt+vt)%vt-Dt,this.plasmaRingTargetRotation=o+a,e?(this.plasmaRingRotation=this.plasmaRingTargetRotation,this.plasmaRingTween=null,this.plasmaRing&&(this.plasmaRing.rotation.x=this.plasmaRingRotation)):this.plasmaRingTween={from:o,to:this.plasmaRingTargetRotation,start:performance.now()*.001,duration:1.15},n}setArmorTheme(t="long"){let e=Di(t);this.armorId=e.id;let n={};for(let[r,o]of Object.entries(e.energy))n[r]=new lt(...o);for(let r of this.armorBindings){let o=n[r.role]||n.mid;r.material.color.copy(o)}let s=new lt(e.ui);for(let r of this.armorLights)r.color.copy(s);for(let r of this.armorGlassMaterials)r.color.copy(s),r.emissive.copy(s),r.emissiveIntensity=.9;return this.focusArmorScreen(e.id),e}_updatePetalEnergyRelay(t,e){let n=this.petalEnergyRelay;if(!n)return;let s=Ne(.85,.97,t),r=.84+Math.sin(e*6.4)*.12;n.ringMat.opacity=.1+s*.5*r,n.portMat.opacity=.16+s*.6*r,n.coreMat.opacity=.16+s*.72*r,n.coreGlow.material.opacity=.18+s*.72*r,n.ringHalo&&(n.ringHalo.material.opacity=.08+s*.5*r);for(let g of n.ports)g.glow.material.opacity=.14+s*.72*r;let o=this.petalNetApexes,a=s>.004&&o?.length===6;for(let g of n.beams){g.core.visible=a,g.glow.visible=a,g.originGlow.visible=a,g.targetGlow.visible=a;for(let x of g.pulses)x.sprite.visible=a}if(!a)return;this.root.updateMatrixWorld(!0),this.bladeRotor.updateMatrixWorld(!0),this.partGroups.get("cradle").updateMatrixWorld(!0),n.receiver.updateMatrixWorld(!0);let l=o.map(g=>{let x=this.bladeRotor.localToWorld(g.clone());return this.root.worldToLocal(x)}),c=n.ports.map(g=>{let x=n.receiver.localToWorld(g.local.clone());return this.root.worldToLocal(x)}),h=new T(0,1,0),d=new T,u=new T,f=new sn;for(let g=0;g<n.beams.length;g+=1){let x=n.beams[g],m=l[g],p=c[g%c.length];d.subVectors(p,m);let v=d.length();if(v<.02){x.core.visible=!1,x.glow.visible=!1,x.originGlow.visible=!1,x.targetGlow.visible=!1;continue}u.addVectors(m,p).multiplyScalar(.5),f.setFromUnitVectors(h,d.multiplyScalar(1/v));for(let M of[x.core,x.glow])M.position.copy(u),M.quaternion.copy(f),M.scale.set(1,v,1);x.coreMat.opacity=.82*s*r,x.glowMat.opacity=.16*s*r,x.originGlow.position.copy(m),x.originGlow.material.opacity=.8*s*r,x.targetGlow.position.copy(p),x.targetGlow.material.opacity=.72*s*r;for(let M of x.pulses){let _=(e*M.speed+M.offset)%1;M.sprite.position.copy(m).lerp(p,_),M.sprite.material.opacity=s*Math.sin(_*Dt)*.82}}}_updatePetalLasers(t,e){let n=this.petalLaser;if(!n)return;let s=Ne(.82,.995,t),r=s>.005;n.netMesh.visible=r,n.beams.visible=r,n.outline.visible=!1;for(let R of n.bigBeams)R.visible=r;for(let R of n.bigGlows)R.visible=r;for(let R of n.apexSprites)R.visible=r;if(!r)return;this.bladeRotor.updateMatrixWorld(!0);let o=[],a=[],l=[],c=[],h=new T(0,7.05,0),d=new T(0,14.05,0),u=new T(0,8.45,0);for(let R of this.bladeRoots){let S=R.holder,E=S.localToWorld(h.clone());this.bladeRotor.worldToLocal(E),o.push(E);let A=S.localToWorld(d.clone());this.bladeRotor.worldToLocal(A),a.push(A)}for(let R of this.scissorArms){let S=[],E=[];for(let A of R){let I=A.localToWorld(u.clone());this.bladeRotor.worldToLocal(I),S.push(I);let U=A.localToWorld(new T(0,0,0));this.bladeRotor.worldToLocal(U),E.push(U)}l.push(S),c.push(E)}let f=n.netGeo.attributes.position,g=n.beamGeo.attributes.position,x=n.outlineGeo.attributes.position,m=(R,S,E,A)=>{R.setXYZ(S,E.x,E.y,E.z),R.setXYZ(S+1,A.x,A.y,A.z)},p=0,v=0,M=0,_=new T(0,1,0),w=new T,b=new T;for(let R=0;R<6;R+=1){let S=a[R],E=l[R][0],A=l[R][1],I=c[R][0],U=c[R][1];for(let[V,z]of[[I,E],[I,U],[U,A]])f.setXYZ(p,V.x,V.y,V.z),p+=1,f.setXYZ(p,z.x,z.y,z.z),p+=1,f.setXYZ(p,S.x,S.y,S.z),p+=1;m(g,v,E,S),v+=2,m(g,v,A,S),v+=2,n.apexSprites[R].position.copy(S),w.addVectors(o[R],S).multiplyScalar(.5),b.subVectors(S,o[R]);let N=b.length();if(N>.001){b.multiplyScalar(1/N);for(let V of[n.bigBeams[R],n.bigGlows[R]])V.position.copy(w),V.scale.set(1,N,1),V.quaternion.setFromUnitVectors(_,b)}}this.petalNetApexes=a.map(R=>R.clone()),f.needsUpdate=!0,g.needsUpdate=!0,x.needsUpdate=!0;let y=.82+Math.sin(e*7.2)*.12;n.netMat.opacity=s*.6*y,n.beamMat.opacity=s*.7,n.bigBeamMat.opacity=s*.98*y,n.bigGlowMat.opacity=s*.3*y;for(let R of n.apexSprites)R.material.opacity=s*.7*y}_buildBlades(t){let e=this.materials,n=new ct;t.add(n),this.bladeRotor=n,this._buildRotorHub(n);let s=e.ceramic,r=this._bladeShape(),o=[[-.12,1.2],[-.39,2.2],[-.28,3.7],[-.09,5.1],[.03,6],[.16,5],[.33,3.7],[.33,2.2],[.16,1.2]],a=[[-.06,.93],[-.16,2.3],[-.11,4.2],[0,6.8],[.1,4.2],[.13,2.1],[.1,.94]],l=[[-.12,0],[-.21,3.6],[-.1,7.8],[0,8.45],[.1,7.7],[.18,3.5],[.1,0]],c=[[1.54,-.38,.42],[2.44,.23,.32],[3.28,-.26,.29],[4.1,.12,.26],[4.92,-.12,.22],[5.66,.05,.16]];for(let d=0;d<6;d+=1){let u=new ct;u.rotation.x=d/6*vt,n.add(u);let f=new ct;u.add(f),this.bladeRoots.push({root:u,holder:f,index:d}),this._buildBladeConnector(u,d);let g=ke(r,.18,s,{bevel:.048,segments:3});g.position.x=0,f.add(g);let x=ke(this._bladeShape(.9,-.16),.1,e.navySilk,{bevel:.024});x.position.x=-.15,x.position.z=.02,f.add(x);let m=ke(this._bladeShape(.72,.36),.07,e.navy,{bevel:.02});m.position.x=-.24,f.add(m);let p=ke(o,.035,e.solar,{bevel:.008});p.position.x=-.36,p.scale.z=1.04,f.add(p),f.add(O(.025,1.15,.66,e.solar,-.385,2.35,0)),f.add(O(.025,1.35,.62,e.solar,-.385,3.85,0)),f.add(O(.025,1,.55,e.solar,-.385,5.05,0)),f.add(O(.045,4.7,.075,e.titanium,-.322,3.9,0));for(let A of[1.9,3.05,4.2,5.35])f.add(O(.03,.06,.76,e.glowPink,-.325,A,0));for(let A of[-1,1])f.add(O(.025,3.9,.035,e.glowPink,-.326,3.8,A*.44));let v=ke(o,.06,e.navy,{bevel:.013});v.position.x=.115,v.position.z=.02,f.add(v);let M=ke(a,.05,e.whiteSilk,{bevel:.012});M.position.x=.174,f.add(M);let _=ke([[.01,5.85],[.29,6.22],[.02,7.08],[-.19,6.5]],.055,e.navySilk,{bevel:.01});_.position.x=.15,f.add(_);let w=O(.025,2.8,.032,e.glowPink,.205,3.4,.02);f.add(w);let b=O(.018,2.6,.018,e.glowCyan,.19,3.55,.6);b.rotation.z=.055,f.add(b);let y=O(.018,2.35,.018,e.bladeEdge,.19,3.34,-.52);y.rotation.z=-.06,f.add(y);for(let[A,I]of[[1.94,.65],[3.2,.9],[4.52,.72],[5.48,.4]]){let U=O(.035,.04,I,e.gunmetal,.19,A,0);U.rotation.y=.05,f.add(U),f.add(O(.042,.07,.055,e.titanium,.19,A,I/2)),f.add(O(.042,.07,.055,e.titanium,.19,A,-I/2))}f.add(rt(.17,.17,.5,e.titanium,0,.76,0,16)),f.add(rt(.1,.1,.56,e.ink,.12,.76,0,16)),f.add(ht(.27,.026,e.chrome,.27));let R=O(.34,.24,.46,e.whiteSilk,.08,1.05,0);f.add(R);for(let[A,I,U]of c){let N=new gt(new Pr(U*.25,1),e.glowPink);N.position.set(.205,A,I),f.add(N);let V=$t(e.maps.glowPinkMap,16734868,U*1.45,.7);V.position.set(.22,A,I),f.add(V),this.nodeSprites.push(V)}for(let[A,I,U]of[[2.1,.9,.12],[3.7,1.02,-.16],[5.15,.72,.08]]){let N=$t(e.maps.glowPinkMap,16735640,I,.22);N.position.set(.23,A,U),f.add(N),this.nodeSprites.push(N)}let S=$t(e.maps.glowWhiteMap,15400959,.55,.5);S.position.set(.04,7.12,.02),f.add(S),f.add(O(.12,.68,.14,e.ink,-.1,.94,.3).rotateX(.2));let E=[];for(let A of[-1,1]){let I=new ct;I.position.set(0,.75,A*1.05),I.rotation.x=A*.03,f.add(I);let U=ke(l,.065,e.whiteSilk,{bevel:.012,segments:1});U.position.x=-.03,I.add(U);let N=ke(l.map(([z,Q])=>[z*.62,Q]),.035,e.navySilk,{bevel:.006,segments:1});N.position.x=.025,I.add(N),I.add(O(.018,3.8,.022,e.glowPink,.035,4.1,0)),I.add(O(.018,3.4,.02,e.glowPink,.035,4,.09)),I.add(O(.018,3.4,.02,e.glowPink,.035,4,-.09)),I.add(rt(.1,.1,.24,e.titanium,0,.08,0,12)),I.add(O(.2,.16,.42,e.gunmetal,0,.2,0));let V=$t(e.maps.glowPinkMap,16734864,.25,.45);V.position.set(0,8.4,0),I.add(V),E.push(I)}this.scissorArms.push(E)}for(let d=0;d<6;d+=1){let u=new ct;u.rotation.x=d/6*vt+vt/12,n.add(u);let f=new ct;u.add(f),this.bladeSecondaries.push(f);let x=ke([[-.34,1],[-.6,2.2],[-.38,4.05],[-.08,5.16],[.26,4.15],[.39,2.34],[.18,1.1]],.1,e.navySilk,{bevel:.02});x.position.x=-.2,f.add(x);let m=O(.035,2.95,.04,e.glowCyan,-.06,2.86,.06);m.rotation.z=.045,f.add(m);let p=ke([[-.17,1.4],[-.3,2.4],[-.13,3.4],[.02,2.2],[.12,1.35]],.055,e.whiteSilk,{bevel:.012});p.position.x=-.12,f.add(p);let v=$t(e.maps.glowPinkMap,16735898,.36,.5);v.position.set(-.12,4.9,.03),f.add(v),this.nodeSprites.push(v)}let h=new ct;h.rotation.x=.35,n.add(h);for(let d of[1,-1]){let u=Ma([[-.3,1.4],[.2,1.58],[.8,2.16],[.25,2.32],[-.2,2]],.06,d>0?e.whiteSilk:e.titanium,.012);u.rotation.z=d*.04,u.position.z=d*.2,h.add(u)}this._buildPetalLaserNet(n)}_buildPetalLaserNet(t){let e=this.materials,n=512,s=document.createElement("canvas");s.width=n,s.height=n;let r=s.getContext("2d");r.clearRect(0,0,n,n),r.fillStyle="rgba(255, 255, 255, 0.012)",r.fillRect(0,0,n,n),r.strokeStyle="rgba(255, 255, 255, 0.95)",r.lineWidth=1.8,r.shadowColor="rgba(255, 255, 255, 0.9)",r.shadowBlur=5;let o=48,a=o*Math.sqrt(3),l=(A,I)=>{r.beginPath();for(let U=0;U<6;U+=1){let N=Dt/6+U*Dt/3,V=A+Math.cos(N)*o,z=I+Math.sin(N)*o;U===0?r.moveTo(V,z):r.lineTo(V,z)}r.closePath(),r.stroke()};for(let A=-2;A<10;A+=1)for(let I=-2;I<10;I+=1){let U=I*o*1.5,N=A*a+(I%2?a*.5:0);l(U,N)}let c=new ln(s);c.colorSpace=Ce,c.wrapS=Ti,c.wrapT=Ti,c.repeat.set(2,2);let h=new zt({map:c,transparent:!0,opacity:0,side:ee,blending:Lt,depthWrite:!1,depthTest:!1,toneMapped:!1}),d=new se;d.setAttribute("position",new he(new Float32Array(18*3*3),3));let u=new Float32Array(18*3*2);for(let A=0;A<18;A+=1)u[A*6+0]=0,u[A*6+1]=0,u[A*6+2]=1,u[A*6+3]=0,u[A*6+4]=.5,u[A*6+5]=1;d.setAttribute("uv",new he(u,2));let f=new gt(d,h);f.frustumCulled=!1,f.renderOrder=10,f.visible=!1,t.add(f);let g=new se;g.setAttribute("position",new he(new Float32Array(12*2*3),3));let x=new mn({color:16738948,transparent:!0,opacity:0,blending:Lt,depthWrite:!1,toneMapped:!1}),m=new di(g,x);m.frustumCulled=!1,m.visible=!1,t.add(m);let p=new pe(.052,.052,1,8,1,!0),v=new pe(.15,.15,1,8,1,!0),M=new zt({color:16714290,transparent:!0,opacity:0,blending:Lt,depthWrite:!1,toneMapped:!1}),_=new zt({color:16720971,transparent:!0,opacity:0,blending:Lt,depthWrite:!1,toneMapped:!1,side:ee}),w=[],b=[];for(let A=0;A<6;A+=1){let I=new gt(p,M);I.visible=!1,I.frustumCulled=!1,t.add(I),w.push(I);let U=new gt(v,_);U.visible=!1,U.frustumCulled=!1,t.add(U),b.push(U)}let y=new se;y.setAttribute("position",new he(new Float32Array(6*2*3),3));let R=new mn({color:16738958,transparent:!0,opacity:0,blending:Lt,depthWrite:!1,toneMapped:!1}),S=new di(y,R);S.frustumCulled=!1,S.visible=!1,t.add(S);let E=[];for(let A=0;A<6;A+=1){let I=$t(e.maps.glowPinkMap,16726883,.8,0);I.visible=!1,t.add(I),E.push(I)}this.petalLaser={netMesh:f,netGeo:d,netMat:h,beams:m,beamGeo:g,beamMat:x,bigBeams:w,bigGlows:b,bigBeamMat:M,bigGlowMat:_,outline:S,outlineGeo:y,outlineMat:R,apexSprites:E}}_buildRails(t){let e=this.materials,n=e.glowWarm.clone(),s=e.glowGlass.clone();this.railEnergyMat=n,this.railGlassMat=s;let r=5,o=Array.from({length:r},(m,p)=>Se+p/r*vt),a=1.9,l=7.4,c=5.05,h=.43,d=3.35;this.railProngs=[],this.railPulses=[],this.railTipGlows=[],this.axialEnergyPulses=[],this.axialEnergyCores=[],this.railAggregatePulses=[],this.railSupports=[];for(let m=0;m<r;m+=1){let p=o[m],v=new ct;v.rotation.x=p,t.add(v);let M=new ct;M.position.set(1.3,a,0),v.add(M);let _=new ct;_.position.x=-1.3,M.add(_),_.add(rt(.2,.2,l,s,c,0,0,20)),_.add(rt(.115,.115,l-.18,n,c,0,0,16));for(let y=1.9;y<=8.1;y+=.78){let R=ht(.235,.024,e.titanium,y,6,24);_.add(R)}_.add(rt(.31,.38,.46,e.ink,1.34,0,0,20)),_.add(rt(.22,.27,.32,e.chrome,1.62,0,0,18)),_.add(ht(.34,.035,e.titanium,1.48,8,36)),_.add(ht(.3,.028,e.glowPink,1.56,8,36)),_.add(rt(.3,.36,.46,e.ink,8.55,0,0,20)),_.add(ht(.32,.035,e.titanium,8.36,8,36)),_.add(ht(.265,.026,n,8.74,8,36)),_.add(rt(.12,.17,.3,n,8.96,0,0,14));let w=$t(e.maps.glowWarmMap,16761466,.55,.6);w.position.set(9.12,0,0),_.add(w),this.nodeSprites.push(w),this.railTipGlows.push(w);let b=[];for(let y=0;y<6;y+=1){let R=y/6*vt,S=new ct;S.rotation.x=R,_.add(S);let E=new ct;E.position.set(6.35,h,0),S.add(E);let A=new ct;A.position.set(3,h,0),S.add(A);for(let[I,U]of[[E,!0],[A,!1]]){I.add(O(d,.13,.4,e.whiteSilk,0,0,0)),I.add(O(d*.96,.03,.34,e.titanium,0,.075,0)),I.add(O(d*.9,.02,.28,e.ink,0,-.075,0));for(let N of[-1,1])I.add(O(d,.1,.05,e.titanium,0,.02,N*.2));I.add(O(.07,.15,.4,e.ink,d/2-.04,0,0)),I.add(O(.5,.025,.05,e.glowPink,U?.32:-.32,.09,0)),I.add(O(.18,.18,.18,e.gunmetal,0,-.09,0)),U&&I.add(O(.22,.08,.42,e.hazard,.9,.08,0))}b.push({pivot:S,front:E,rear:A,baseFront:6.35,baseRear:3,baseY:h})}for(let y=0;y<4;y+=1){let R=$t(e.maps.glowWarmMap,16758889,.28,0);R.position.set(2.2,0,0),_.add(R),this.railPulses.push({sprite:R,offset:y/4,speed:.13+m*.006+y*.004})}this.railProngs.push({angleRoot:v,hinge:M,content:_,baseRadius:a,shells:b})}for(let m of[2.46,6.3]){let p=new ct;p.position.x=m,t.add(p);for(let v=0;v<r;v+=1){let M=o[v],_=o[(v+1)%r],w=new T(0,Math.cos(M)*2.38,Math.sin(M)*2.38),b=new T(0,Math.cos(_)*2.38,Math.sin(_)*2.38);p.add(ah([w,w.clone().lerp(b,.5).multiplyScalar(1.02),b],.04,e.titanium,16,5)),p.add(O(.3,.22,.24,e.ink,0,Math.cos(M)*2.36,Math.sin(M)*2.36).rotateX(M)),p.add(O(.16,.08,.1,e.glowPink,.08,Math.cos(M)*2.48,Math.sin(M)*2.48).rotateX(M));let y=new T(0,Math.cos(M)*.74,Math.sin(M)*.74);p.add(be(y,w,.03,e.chrome,6))}p.add(ht(.76,.03,e.glowPink,0,8,40)),this.railSupports.push({group:p,x:m})}let u=new ct;u.position.x=1.28,t.add(u);for(let m=0;m<r;m+=1){let p=o[m],v=o[(m+1)%r],M=new T(0,Math.cos(p)*2,Math.sin(p)*2),_=new T(0,Math.cos(v)*2,Math.sin(v)*2);u.add(ah([M,M.clone().lerp(_,.5).multiplyScalar(1.03),_],.045,e.titanium,18,5)),u.add(be(new T(-.5,0,0),M,.04,e.ink,6))}u.add(ht(.55,.03,e.glowPink,.12)),u.add(Xn(.64,.52,.1,e.ink,-.18));let f=new ct;t.add(f);let g=5,x=3.8;f.add(rt(.6,.68,x,e.ink,g,0,0,30,!0)),f.add(rt(.48,.54,x-.08,s,g,0,0,28,!0)),f.add(rt(.3,.34,x-.5,n,g,0,0,20));for(let m of[3.4,4.4,5.4,6.4])f.add(rt(.7,.7,.16,e.whiteSilk,m,0,0,28)),f.add(ht(.71,.028,e.titanium,m+.1,8,44));f.add(rt(.88,.63,.74,e.ink,2.92,0,0,30,!0)),f.add(ht(.87,.05,n,2.58,8,48)),f.add(rt(.56,.82,.36,e.ink,7.06,0,0,28,!0)),f.add(ht(.57,.035,n,7.2,8,40)),f.add(Xn(.5,.34,.08,n,7.35));for(let m=0;m<r;m+=1){let p=o[m];f.add(be(new T(5,Math.cos(p)*.72,Math.sin(p)*.72),new T(5,Math.cos(p)*1.82,Math.sin(p)*1.82),.045,e.titanium,8))}for(let m=0;m<5;m+=1){let p=$t(e.maps.glowWarmMap,16761466,.32,0);p.position.set(3.4+m*.75,0,0),f.add(p),this.railAggregatePulses.push({sprite:p,offset:m/5,speed:.11+m*.008})}t.add(rt(.07,.12,3.2,e.chrome,5,0,0,12)),t.add(rt(.025,.025,2.7,e.glowCyan,5,0,0,6)),this.railAggregate={group:f,center:g,length:x}}};var En=Math.PI*2,pi=Math.PI,tv=i=>Math.min(1,Math.max(0,i)),ev=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Sa(i="rgba(255,255,255,1)",t="rgba(125,238,255,.2)",e=256){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=s.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);r.addColorStop(0,i),r.addColorStop(.16,i),r.addColorStop(.45,t),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,e,e);let o=new ln(n);return o.colorSpace=Ce,o}function nv(i="rgba(255,255,255,1)",t="rgba(72,170,255,.15)"){let s=document.createElement("canvas");s.width=512,s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(512/2,128/2,0,512/2,128/2,512/2);o.addColorStop(0,i),o.addColorStop(.08,"rgba(255,255,255,.5)"),o.addColorStop(.35,t),o.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=o,r.fillRect(0,0,512,128),r.globalCompositeOperation="destination-in";let a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.5,"rgba(0,0,0,1)"),a.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(0,0,512,128);let l=new ln(s);return l.colorSpace=Ce,l}function iv(i=1,t=256){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=n.createImageData(t,t),r=u=>Math.min(1,Math.max(0,u)),o=u=>{let f=r(u);return f*f*(3-2*f)},a=(u,f,g)=>{let x=Math.sin(u*127.1+f*311.7+g*74.7)*43758.5453;return x-Math.floor(x)},l=(u,f,g)=>{let x=Math.floor(u),m=Math.floor(f),p=o(u-x),v=o(f-m),M=a(x,m,g),_=a(x+1,m,g),w=a(x,m+1,g),b=a(x+1,m+1,g);return M+(_-M)*p+(w+(b-w)*p-(M+(_-M)*p))*v},c=(u,f,g)=>{let x=0,m=.53,p=1;for(let v=0;v<4;v+=1)x+=l(u*p,f*p,g+v*7.31)*m,p*=2.03,m*=.49;return x},h=i*19.37;for(let u=0;u<t;u+=1)for(let f=0;f<t;f+=1){let g=f/t*2-1,x=u/t*2-1,m=Math.sqrt(g*g+x*x),p=Math.pow(Math.max(0,1-m),1.55),v=o((1-m)*5.2),M=c(f*.0115+h,u*.0115-h*.4,i),_=c(f*.026-h*.7,u*.023+h*.3,i+13),w=c(f*.039-h*1.3,u*.037+h*.8,i+31),b=o((w-.38)/.44),y=Math.pow(o((M-.23)/.46),1)*(.46+b*.72);y=Math.max(y,Math.pow(o((_-.39)/.4),1.35)*.62),y*=.62+.38*o((_-.2)/.55);let R=o((M*.7+_*.5-.34)/.5),S=Math.exp(-m*m*3.6),E=r((y+S*.2)*p*v*(.9+R*.18));E=o((E-.055)/.55);let A=(u*t+f)*4;s.data[A]=255,s.data[A+1]=255,s.data[A+2]=255,s.data[A+3]=Math.round(Math.pow(E,.68)*255)}n.putImageData(s,0,0);let d=new ln(e);return d.colorSpace=Ce,d.minFilter=fn,d.magFilter=fn,d}function sv(i=256){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=e.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.08,"rgba(255,255,255,.92)"),s.addColorStop(.22,"rgba(185,231,255,.32)"),s.addColorStop(.52,"rgba(80,146,210,.055)"),s.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=s,e.fillRect(0,0,i,i),e.globalCompositeOperation="lighter";for(let o of[0,Math.PI/2]){e.save(),e.translate(n,n),e.rotate(o);let a=e.createLinearGradient(-n,0,n,0);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.44,"rgba(255,255,255,.035)"),a.addColorStop(.5,"rgba(255,255,255,.72)"),a.addColorStop(.56,"rgba(255,255,255,.035)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(-n,-1.1,i,2.2),e.restore()}let r=new ln(t);return r.colorSpace=Ce,r}function rv(i){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,512);n.addColorStop(0,"#070d18"),n.addColorStop(.24,"#11273b"),n.addColorStop(.48,"#0b1c2b"),n.addColorStop(.53,"#07101b"),n.addColorStop(.75,"#0c2136"),n.addColorStop(1,"#02050a"),e.fillStyle=n,e.fillRect(0,0,1024,512),e.globalCompositeOperation="screen";let s=(l,c,h,d,u)=>{let f=e.createRadialGradient(l,c,0,l,c,Math.max(h,d));f.addColorStop(0,u),f.addColorStop(.24,u.replace(/[\d.]+\)$/,"0.12)")),f.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(l,c),e.scale(h/Math.max(h,d),d/Math.max(h,d)),e.translate(-l,-c),e.fillStyle=f,e.fillRect(l-h,c-d,h*2,d*2),e.restore()};s(180,155,360,150,"rgba(72,148,214,.42)"),s(820,350,380,170,"rgba(25,100,150,.3)"),s(420,70,410,110,"rgba(196,231,255,.18)"),s(690,210,250,80,"rgba(255,96,140,.16)");for(let[l,c,h,d,u]of[[38,212,390,3,"rgba(179,242,255,.78)"],[592,128,310,2,"rgba(255,202,155,.55)"],[286,330,410,2,"rgba(82,149,255,.45)"],[0,405,1024,2,"rgba(219,247,255,.08)"]])e.fillStyle=u,e.fillRect(l,c,h,d);e.globalCompositeOperation="source-over";let r=new ln(t);r.mapping=xr,r.colorSpace=Ce;let o=new Hs(i),a=o.fromEquirectangular(r).texture;return o.dispose(),r.dispose(),a}var ov={uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new Z(1,1)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uResolution;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      vec2 centered = uv - 0.5;
      float aberration = dot(centered, centered) * 0.0024;
      vec3 color;
      color.r = texture2D(tDiffuse, uv + centered * aberration).r;
      color.g = texture2D(tDiffuse, uv).g;
      color.b = texture2D(tDiffuse, uv - centered * aberration).b;

      float scan = sin(uv.y * uResolution.y * 1.12 + uTime * 1.4) * 0.5 + 0.5;
      color.rgb *= 1.0 - scan * 0.012;

      float grain = fract(sin(dot(uv * uResolution + uTime, vec2(12.9898, 78.233))) * 43758.5453);
      color.rgb += (grain - 0.5) * 0.012;

      float vignette = smoothstep(0.96, 0.26, length(centered * vec2(1.08, 1.0)));
      color.rgb *= mix(0.52, 1.0, vignette);
      color.rgb += vec3(0.002, 0.007, 0.013);

      gl_FragColor = vec4(color, 1.0);
    }
  `},lh={uniforms:{uTime:{value:0},uSunDir:{value:new T(-.45,.42,-.55).normalize()}},vertexShader:`
    varying vec3 vDir;
    void main() {
      vDir = normalize(position);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    varying vec3 vDir;
    uniform float uTime;
    uniform vec3 uSunDir;

    float hash(vec3 p) {
      p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }
    float noise(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
            mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
            mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
    }
    float fbm(vec3 p) {
      float value = 0.0;
      float amp = 0.52;
      for (int i = 0; i < 5; i++) {
        value += amp * noise(p);
        p = p * 2.03 + vec3(1.4, -2.1, 0.8);
        amp *= 0.5;
      }
      return value;
    }

    void main() {
      vec3 dir = normalize(vDir);
      float band = exp(-pow((dir.y + dir.x * 0.2 + 0.04) * 2.7, 2.0));
      float crossBand = exp(-pow((dir.y - dir.x * 0.46 + 0.12) * 3.8, 2.0));
      float n = fbm(dir * 2.6 + vec3(3.1, 1.2, -2.0) + uTime * 0.0015);
      float n2 = fbm(dir * 5.1 + vec3(-1.4, 4.3, 2.7));
      float dust = smoothstep(0.34, 0.72, n) * band;
      float filament = smoothstep(0.52, 0.8, n2) * band;

      vec3 color = vec3(0.0015, 0.0035, 0.0085);
      color += vec3(0.026, 0.064, 0.118) * dust;
      color += vec3(0.050, 0.017, 0.046) * filament * 0.58;
      color += vec3(0.065, 0.17, 0.26) * smoothstep(0.40, 0.95, n2) * band * 0.25;
      color += vec3(0.032, 0.058, 0.105) * crossBand * smoothstep(0.42, 0.9, n2) * 0.16;

      float sun = max(dot(dir, uSunDir), 0.0);
      color += vec3(0.4, 0.57, 0.76) * pow(sun, 360.0) * 2.2;
      color += vec3(0.075, 0.17, 0.28) * pow(sun, 12.0) * 0.16;

      float vignette = smoothstep(1.1, 0.2, length(dir.xy));
      color *= mix(0.42, 1.0, vignette);

      gl_FragColor = vec4(color, 1.0);
    }
  `},av=`
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vPos;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPos = normalize(position);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,lv=`
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vPos;
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform sampler2D uEarthMap;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.71, 0.23, 0.47));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.07 + vec3(0.7, -1.4, 2.2);
      a *= 0.49;
    }
    return v;
  }
  float ridged(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 4; i++) {
      v += a * (1.0 - abs(noise(p) * 2.0 - 1.0));
      p = p * 2.15 + vec3(-1.2, 0.8, 1.7);
      a *= 0.48;
    }
    return v;
  }

  void main() {
    vec3 n = normalize(vNormalW);
    vec3 p = normalize(vPos);
    vec3 v = normalize(vViewDir);
    vec3 L = normalize(uSunDir);

    float lon = atan(p.z, p.x) / 6.2831853 + 0.5;
    float lat = asin(clamp(p.y, -1.0, 1.0)) / 3.14159265 + 0.5;
    vec3 texColor = texture2D(uEarthMap, vec2(lon, lat)).rgb;
    float texLuma = dot(texColor, vec3(0.299, 0.587, 0.114));
    float landMask = smoothstep(0.16, 0.30, texLuma);
    vec3 color = texColor;

    // Long, soft cloud bands and cyclonic curls.
    float swirl = ridged(p * 4.4 + vec3(0.4, -1.2, 1.7) + uTime * 0.00035);
    float cloudNoise = fbm(p * 5.8 + vec3(-1.2, 2.6, 0.4) + uTime * 0.00025);
    cloudNoise += 0.38 * ridged(p * 12.0 + vec3(5.1, -2.2, 3.4));
    float cloudMask = smoothstep(0.69, 0.86, cloudNoise * 0.78 + swirl * 0.34);
    cloudMask *= smoothstep(0.38, 0.62, fbm(p * 3.1 + vec3(2.3, 4.1, -3.0)));
    cloudMask = clamp(cloudMask * 1.35, 0.0, 0.9);
    color = mix(color, vec3(0.66, 0.82, 0.93), cloudMask * 0.8);

    float diffuse = clamp(dot(n, L), 0.0, 1.0) * (1.0 - cloudMask * 0.5);
    float softDay = smoothstep(-0.18, 0.2, diffuse);
    float spec = pow(max(dot(reflect(-L, n), v), 0.0), 42.0) * (1.0 - cloudMask) * (0.12 + 0.78 * (1.0 - landMask));
    float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0);
    float sunRim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 1.0) * smoothstep(0.0, 0.5, diffuse);

    color *= 0.09 + diffuse * 0.95;
    color += vec3(0.23, 0.5, 0.85) * rim * 0.17;
    color += vec3(0.35, 0.65, 0.95) * sunRim * 0.045;
    color += spec * vec3(0.85, 0.96, 1.0);
    color *= softDay * 0.92 + 0.08;

    // Airglow highlight along the limb, kept pale so the HUD stays legible.
    float limb = smoothstep(0.66, 0.98, 1.0 - abs(dot(n, v)));
    color += vec3(0.20, 0.52, 0.98) * limb * 0.38;

    gl_FragColor = vec4(color * 0.92, 1.0);
  }
`;var wa=class{constructor(t,e={}){this.canvas=t,this.hooks=e,this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.autoRotateWanted=!this.reducedMotion,this.selectedId=null,this.hoveredId=null,this.cameraTween=null,this.elapsed=0,this.pointer=new Z(-2,-2),this.pointerDown=null,this.pointerInside=!1,this.lastClientX=0,this.lastClientY=0,this._raycaster=new aa,this._pickFrame=0,this.scene=new Go,this.scene.background=new lt(66314),this.camera=new Ke(37,1,.1,3e3),this.camera.position.set(18.5,8.7,21.5),this.renderer=new zo({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Ce,this.renderer.toneMapping=Ur,this.renderer.toneMappingExposure=1.04,this.renderer.setPixelRatio(/hq/i.test(location.search)?Math.min(window.devicePixelRatio||1,1.5):Math.min(window.devicePixelRatio||1,1.25)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.setClearColor(66314,1),this.scene.environment=rv(this.renderer),this.scene.environmentIntensity=1.22,this.controls=new pa(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.rotateSpeed=.82,this.controls.zoomSpeed=.72,this.controls.panSpeed=.55,this.controls.screenSpacePanning=!0,this.controls.minDistance=7,this.controls.maxDistance=600,this.controls.minPolarAngle=.001,this.controls.maxPolarAngle=pi-.001,this.controls.maxTargetRadius=32,this.controls.target.set(.15,.35,0),this.controls.autoRotate=this.autoRotateWanted&&!this.reducedMotion,this.controls.autoRotateSpeed=.42,this.controls.update(),this._setupPostprocessing(),this._buildSky(),this._buildNebulaField(),this._buildEarth(),this._buildStars(),this._buildBrightStars(),this._buildLights(),this._buildDebris(),this._buildLauncher(),this.launcher.root.quaternion.setFromUnitVectors(new T(-1,0,0),new T().subVectors(this.earthCenter,this.launcher.root.position).normalize()),this.launcher.setEarthTarget(this.earthCenter),this.launcher.setEarthAimPoint(this.earthCenter.clone()),this._buildReticle(),this._bindEvents(),this.defaultTarget=new T(0,0,0),this.defaultDirection=new T(.1,.12,.99).normalize(),this.appliedCamera=!1,this._onResize(),this.clock=new Vs,this._applyDefaultView(!1),this.idleStart=performance.now()}_setupPostprocessing(){this.composer=new ga(this.renderer),this.composer.renderTarget1.samples=2,this.composer.renderTarget2.samples=2,this.renderPass=new _a(this.scene,this.camera),this.composer.addPass(this.renderPass),this.outlinePass=new js(new Z(window.innerWidth,window.innerHeight),this.scene,this.camera),this.outlinePass.edgeStrength=2.8,this.outlinePass.edgeGlow=.55,this.outlinePass.edgeThickness=1.2,this.outlinePass.pulsePeriod=2.4,this.outlinePass.visibleEdgeColor.set(9565951),this.outlinePass.hiddenEdgeColor.set(2645877),this.outlinePass.selectedObjects=[],this.composer.addPass(this.outlinePass),this.bloomPass=new Zs(new Z(window.innerWidth,window.innerHeight),.62,.52,.82),this.composer.addPass(this.bloomPass),this.filmPass=new Ys(ov),this.composer.addPass(this.filmPass),this.outputPass=new xa,this.composer.addPass(this.outputPass)}_buildSky(){let t=new zn(1200,48,32),e=new Ee({uniforms:Mn.clone(lh.uniforms),vertexShader:lh.vertexShader,fragmentShader:lh.fragmentShader,side:qe,depthWrite:!1});this.sky=new gt(t,e),this.sky.renderOrder=-10,this.scene.add(this.sky);let n=Sa("rgba(255,251,243,1)","rgba(109,185,255,.28)",256),s=new $e(new Ye({map:n,color:16773079,transparent:!0,opacity:.65,blending:Lt,depthWrite:!1,toneMapped:!1}));s.position.set(-380,260,-480),s.scale.set(180,180,1),this.scene.add(s),this.sunSprite=s;let r=new $e(new Ye({map:nv("rgba(255,241,218,.8)","rgba(72,148,255,.08)"),transparent:!0,opacity:.24,blending:Lt,depthWrite:!1,toneMapped:!1}));r.position.set(-320,250,-470),r.scale.set(420,48,1),this.scene.add(r);let o=new $e(new Ye({map:Sa("rgba(64,148,255,.1)","rgba(24,61,128,.02)",256),transparent:!0,opacity:.5,blending:Lt,depthWrite:!1,toneMapped:!1}));o.position.set(250,-100,-600),o.scale.set(900,440,1),this.scene.add(o)}_buildNebulaField(){let t=iv(7,256);this.nebulaSprites=[];let e=[{x:300,y:160,z:-700,sx:520,sy:310,color:6212077,opacity:.26,rot:.18},{x:-320,y:120,z:-680,sx:480,sy:290,color:8943359,opacity:.22,rot:-.25},{x:330,y:-150,z:-700,sx:500,sy:300,color:16738997,opacity:.24,rot:.26},{x:-300,y:-120,z:-650,sx:440,sy:270,color:5880031,opacity:.18,rot:-.16},{x:200,y:30,z:-950,sx:640,sy:380,color:5077447,opacity:.1,rot:.12},{x:0,y:110,z:-820,sx:760,sy:440,color:5208248,opacity:.08,rot:.12},{x:0,y:-230,z:-720,sx:620,sy:360,color:7031963,opacity:.06,rot:-.2},{x:-200,y:30,z:-900,sx:600,sy:360,color:8283849,opacity:.1,rot:-.1},{x:0,y:-60,z:760,sx:620,sy:360,color:5077447,opacity:.08,rot:.2}];for(let s of e){let r=new Ye({map:t,color:s.color,transparent:!0,opacity:s.opacity,blending:Lt,depthTest:!0,depthWrite:!1,toneMapped:!1}),o=new $e(r);o.position.set(s.x,s.y,s.z),o.scale.set(s.sx,s.sy,1),r.rotation=s.rot,o.renderOrder=-8,this.scene.add(o),this.nebulaSprites.push({sprite:o,material:r,base:s.opacity,phase:Math.random()*En})}let n=new $e(new Ye({map:t,color:10209766,transparent:!0,opacity:.4,blending:Lt,depthTest:!0,depthWrite:!1,toneMapped:!1}));n.position.set(330,-210,-620),n.scale.set(280,70,1),n.material.rotation=-.46,n.renderOrder=-7,this.scene.add(n),this.nebulaSprites.push({sprite:n,material:n.material,base:.4,phase:1.7})}_buildBrightStars(){let t=sv(256),e=[14678015,12180991,16769213,15194111,16777215],n=(()=>{let r=91;return()=>(r=r*1664525+1013904223>>>0,r/4294967296)})();this.brightStars=[];let s=(r,o,a,l,c,h)=>{let d=new Ye({map:t,color:h,transparent:!0,opacity:c,blending:Lt,depthTest:!0,depthWrite:!1,toneMapped:!1}),u=new $e(d);u.position.set(r,o,a),u.scale.set(l,l,1),u.renderOrder=-4,this.scene.add(u),this.brightStars.push({sprite:u,material:d,base:c,phase:Math.random()*En,speed:.18+n()*.3})};s(120,180,-520,32,.9,14678015),s(-140,160,-520,26,.8,16769213),s(260,-110,-540,26,.82,12575999),s(-120,-190,-520,24,.75,15327487),s(200,40,-600,22,.7,16777215);for(let r=0;r<30;r+=1){let o=740+n()*240,a=n()*En,l=Math.acos(Oe.lerp(-1,1,n())),c=e[Math.floor(n()*e.length)],h=new Ye({map:t,color:c,transparent:!0,opacity:.55+n()*.35,blending:Lt,depthTest:!0,depthWrite:!1,toneMapped:!1}),d=new $e(h);d.position.set(o*Math.sin(l)*Math.cos(a),o*Math.cos(l),o*Math.sin(l)*Math.sin(a));let u=10+n()*20;d.scale.set(u,u,1),d.renderOrder=-4,this.scene.add(d),this.brightStars.push({sprite:d,material:h,base:h.opacity,phase:n()*En,speed:.18+n()*.34})}}_buildEarth(){this.earthCenter=new T(-80,0,-120);let e=new T(-.38,.72,.58).normalize();let _c0=document.createElement("canvas");_c0.width=_c0.height=4;let _g0=_c0.getContext("2d");_g0.fillStyle="#1c4d7a",_g0.fillRect(0,0,4,4);let _t0=new ln(_c0);_t0.colorSpace=Ce;let n=new Ee({uniforms:{uTime:{value:0},uSunDir:{value:e},uEarthMap:{value:_t0}},vertexShader:av,fragmentShader:lv});this.earth=new gt(new zn(70,96,64),n),this.earth.position.copy(this.earthCenter),this.earth.rotation.set(.12,1.55,-.12),this.scene.add(this.earth);let _img=new Image();_img.onload=()=>{let _c=document.createElement("canvas");_c.width=_img.width;_c.height=_img.height;_c.getContext("2d").drawImage(_img,0,0);let _t=new ln(_c);_t.colorSpace=Ce;n.uniforms.uEarthMap.value=_t};_img.src="assets/img/texture06.jpg";let s=Sa("rgba(149,232,255,.55)","rgba(42,107,255,.06)",256);this.earthHalo=new $e(new Ye({map:s,color:7854591,transparent:!0,opacity:.32,blending:Lt,depthWrite:!1,depthTest:!0,toneMapped:!1})),this.earthHalo.position.copy(this.earthCenter),this.earthHalo.scale.set(70*2.65,70*2.65,1),this.scene.add(this.earthHalo);let r=new $e(new Ye({map:s,color:12447743,transparent:!0,opacity:.16,blending:Lt,depthWrite:!1,depthTest:!0,toneMapped:!1}));r.position.copy(this.earthCenter),r.scale.set(70*2.16,70*2.16,1),this.scene.add(r),this.earthHaloInner=r;let o=Sa("rgba(231,250,255,.8)","rgba(74,155,255,.1)",256);this.earthRim=new $e(new Ye({map:o,color:14285823,transparent:!0,opacity:.22,blending:Lt,depthWrite:!1,depthTest:!0,toneMapped:!1})),this.earthRim.position.copy(this.earthCenter),this.earthRim.scale.set(70*2.08,70*2.08,1),this.scene.add(this.earthRim)}_buildStars(){let e=new Float32Array(13800),n=new Float32Array(4600*3),s=new Float32Array(4600),r=new Float32Array(4600),o=[new lt(9366527),new lt(15069951),new lt(16767430),new lt(7379415),new lt(12971263)];for(let y=0;y<4600;y+=1){let R=540+Math.random()*420,S=Math.random()*En,E=Math.acos(Oe.lerp(-1,1,Math.random()));e[y*3]=R*Math.sin(E)*Math.cos(S),e[y*3+1]=R*Math.cos(E),e[y*3+2]=R*Math.sin(E)*Math.sin(S);let A=o[Math.floor(Math.random()*o.length)],I=.62+Math.random()*.75;n[y*3]=A.r*I,n[y*3+1]=A.g*I,n[y*3+2]=A.b*I,s[y]=Math.random()<.84?1.1+Math.random()*2.3:3.4+Math.random()*3.2,r[y]=Math.random()*En}let a=new se;a.setAttribute("position",new he(e,3)),a.setAttribute("color",new he(n,3)),a.setAttribute("aSize",new he(s,1)),a.setAttribute("aPhase",new he(r,1));let l=new Ee({uniforms:{uTime:{value:0},uDpr:{value:Math.min(window.devicePixelRatio||1,2)}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:Lt,vertexShader:`
        attribute float aSize;
        attribute float aPhase;
        varying vec3 vColor;
        varying float vTwinkle;
        uniform float uTime;
        uniform float uDpr;
        void main() {
          vColor = color;
          vTwinkle = 0.7 + 0.3 * sin(uTime * 0.85 + aPhase);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uDpr;
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float d = length(p);
          float core = smoothstep(0.16, 0.0, d);
          float halo = smoothstep(0.5, 0.08, d);
          float alpha = (core * 0.9 + halo * 0.32) * vTwinkle;
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(vColor * (0.9 + core * 1.7), alpha);
        }
      `});this.stars=new Yi(a,l),this.stars.frustumCulled=!1,this.stars.renderOrder=-5,this.scene.add(this.stars);let c=2800,h=new Float32Array(c*3),d=new Float32Array(c*3),u=new Float32Array(c),f=new Float32Array(c);for(let y=0;y<c;y+=1){let R=520+Math.random()*470,S=Math.random()*En,E=(Math.random()+Math.random()+Math.random()-1.5)*.09,A=pi/2+E+Math.sin(S*3.1)*.018;h[y*3]=R*Math.sin(A)*Math.cos(S),h[y*3+1]=R*Math.cos(A),h[y*3+2]=R*Math.sin(A)*Math.sin(S);let I=o[Math.floor(Math.random()*o.length)],U=.55+Math.random()*.85;d[y*3]=I.r*U,d[y*3+1]=I.g*U,d[y*3+2]=I.b*U,u[y]=.7+Math.random()*2,f[y]=Math.random()*En}let g=new se;g.setAttribute("position",new he(h,3)),g.setAttribute("color",new he(d,3)),g.setAttribute("aSize",new he(u,1)),g.setAttribute("aPhase",new he(f,1));let x=l.clone();x.uniforms.uDpr.value=l.uniforms.uDpr.value,this.starsBand=new Yi(g,x),this.starsBand.frustumCulled=!1,this.starsBand.renderOrder=-4.6,this.starsBand.rotation.set(.45,.16,.58),this.scene.add(this.starsBand);let m=560,p=new Float32Array(m*3),v=new Float32Array(m),M=new Float32Array(m*3),_=new Float32Array(m);for(let y=0;y<m;y+=1){let R=26+Math.random()*78,S=Math.random()*En,E=Math.acos(Oe.lerp(-.7,.9,Math.random()));p[y*3]=Math.cos(S)*R*Math.sin(E),p[y*3+1]=Math.cos(E)*R*.6,p[y*3+2]=Math.sin(S)*R*Math.sin(E),v[y]=.35+Math.random()*.8,_[y]=Math.random()*En;let A=o[Math.floor(Math.random()*o.length)];M[y*3]=A.r*.7,M[y*3+1]=A.g*.7,M[y*3+2]=A.b*.7}let w=new se;w.setAttribute("position",new he(p,3)),w.setAttribute("color",new he(M,3)),w.setAttribute("aSize",new he(v,1)),w.setAttribute("aPhase",new he(_,1));let b=l.clone();b.uniforms.uDpr.value=l.uniforms.uDpr.value,this.starsDust=new Yi(w,b),this.starsDust.frustumCulled=!1,this.scene.add(this.starsDust)}_buildLights(){this.scene.add(new ra(9422813,66572,.28));let t=new ts(16773343,2.35);t.position.set(-12,15,16),this.scene.add(t),this.keyLight=t;let e=new ts(8169983,.95);e.position.set(-15,3,-13),this.scene.add(e),this.fillLight=e;let n=new ts(9368831,1.3);n.position.set(4,-8,-15),this.scene.add(n),this.rimLight=n;let s=new ts(14217983,.56);s.position.set(16,5,14),this.scene.add(s),this.frontLight=s;let r=new Ln(16731534,3,9.5,2);r.position.set(1.5,2.8,1.8),this.scene.add(r),this.pinkLight=r;let o=new Ln(3049215,2.3,16,2);o.position.set(2,-4.5,3.5),this.scene.add(o),this.earthBounce=o;let a=new oa(13235967,11,38,.55,.9,1.5);a.position.set(8,13,12),a.target.position.set(0,0,0),this.scene.add(a,a.target);let l=new Ln(9755135,16,11,2);l.position.set(-3.3,2.4,5.2),this.scene.add(l),this.busFill=l}_buildDebris(){let e=new se,n=[],s=[];for(let o=0;o<72;o+=1){let a=12+Math.random()*13,l=Math.random()*En,c=Math.acos(Oe.lerp(-.5,.6,Math.random()));n.push(a*Math.sin(c)*Math.cos(l),Math.cos(c)*a*.35,a*Math.sin(c)*Math.sin(l)),s.push(.02+Math.random()*.08)}e.setAttribute("position",new Zt(n,3)),e.setAttribute("aSize",new Zt(s,1));let r=new Sr({color:9623784,size:.055,transparent:!0,opacity:.5,depthWrite:!1,blending:Lt,sizeAttenuation:!0});this.debris=new Yi(e,r),this.scene.add(this.debris)}_buildLauncher(){this.launcher=new ba,this.launcher.root.renderOrder=2,this.scene.add(this.launcher.root),this.selectableMeshes=this.launcher.getSelectableMeshes(),this.partGroupCache=new Map;for(let[t,e]of this.launcher.partGroups)this.partGroupCache.set(t,e)}_buildReticle(){let t=new ct;t.position.set(0,.3,0),this.scene.add(t),this.reticle=t;let e=new zt({color:6547967,transparent:!0,opacity:.11,blending:Lt,depthWrite:!1,side:ee,toneMapped:!1}),n=new gt(new fi(9.2,.01,4,220,pi*1.35),e);n.rotation.set(pi/2+.1,.16,.42),t.add(n);let s=new gt(new fi(10.7,.008,4,220,pi*.85),e.clone());s.material.opacity=.07,s.rotation.set(pi/2-.18,.08,1.8),t.add(s);let r=new gt(new ui(11.9,12,220,1,.2,pi*1.15),e.clone());r.material.opacity=.05,r.rotation.x=pi/2+.08,t.add(r),this.reticleRings=[n,s,r];let o=new ct;for(let a=0;a<54;a+=1){let l=a/54*En,c=a%6===0?.5:.22,h=new zt({color:7596543,transparent:!0,opacity:a%6===0?.18:.08,depthWrite:!1,toneMapped:!1}),d=new gt(new hi(c,.01,.012),h);d.position.set(Math.cos(l)*12.6,0,Math.sin(l)*12.6),d.rotation.y=-l,o.add(d)}o.rotation.x=pi/2+.08,t.add(o),this.reticleTicks=o}_bindEvents(){this._onResize=this._onResize.bind(this),window.addEventListener("resize",this._onResize),this.controls.addEventListener("start",()=>{this.cameraTween&&(this.cameraTween=null,this.controls.autoRotate=!1),this.canvas.classList.add("is-dragging")}),this.controls.addEventListener("end",()=>{this.canvas.classList.remove("is-dragging"),this.autoRotateWanted&&!this.reducedMotion&&(this.controls.autoRotate=!0)}),this.canvas.addEventListener("pointerenter",t=>{this.pointerInside=!0,this._setPointer(t),this.hooks.onCursor&&this.hooks.onCursor(!0,this.hoveredId,t.clientX,t.clientY)}),this.canvas.addEventListener("pointerleave",()=>{this.pointerInside=!1,this.pointer.set(-2,-2),this._setHovered(null),this.hooks.onCursor&&this.hooks.onCursor(!1)}),this.canvas.addEventListener("pointermove",t=>{this._setPointer(t),this.pointerInside||(this.pointerInside=!0),this.hooks.onCursor&&this.hooks.onCursor(!0,this.hoveredId,t.clientX,t.clientY)}),this.canvas.addEventListener("pointerdown",t=>{this.pointerDown={x:t.clientX,y:t.clientY,time:performance.now()}}),this.canvas.addEventListener("pointerup",t=>{if(!this.pointerDown)return;let e=t.clientX-this.pointerDown.x,n=t.clientY-this.pointerDown.y,s=performance.now()-this.pointerDown.time;if(this.pointerDown=null,e*e+n*n>36||s>620)return;this._setPointer(t);let r=this._pickPart();r?this.hooks.onPick&&this.hooks.onPick(r):this.hooks.onPickBackground&&this.hooks.onPickBackground()}),window.addEventListener("pointerup",()=>{this.pointerDown=null}),this.canvas.addEventListener("dblclick",t=>{this._setPointer(t);let e=this._pickPart();e&&this.hooks.onFocusPick&&this.hooks.onFocusPick(e)})}_setPointer(t){let e=this.canvas.getBoundingClientRect();this.lastClientX=t.clientX,this.lastClientY=t.clientY,this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1}_pickPart(){if(!this.selectableMeshes?.length)return null;this._raycaster.setFromCamera(this.pointer,this.camera);let t=this._raycaster.intersectObjects(this.selectableMeshes,!1);if(!t.length)return null;for(let e of t){let n=e.object;for(;n&&!n.userData.part;)n=n.parent;if(n?.userData.part)return n.userData.part}return null}_setHovered(t){this.hoveredId!==t&&(this.hoveredId=t,this._refreshOutline(),this.hooks.onHover&&this.hooks.onHover(t),this.pointerInside&&this.hooks.onCursor&&this.hooks.onCursor(!0,t,this.lastClientX,this.lastClientY),this.canvas.classList.toggle("is-hovering",!!t))}setSelected(t){this.selectedId=t,this._refreshOutline()}_refreshOutline(){let t=new Set;this.selectedId&&t.add(this.selectedId),this.hoveredId&&t.add(this.hoveredId);let e=[];for(let n of t){let s=this.partGroupCache.get(n);s&&e.push(s)}this.outlinePass.selectedObjects=e}setAutoRotate(t){this.autoRotateWanted=t,t?this.cameraTween||(this.controls.autoRotate=!this.reducedMotion):this.controls.autoRotate=!1}toggleAutoRotate(){return this.setAutoRotate(!this.autoRotateWanted),this.autoRotateWanted}_defaultCamera(){let t=this.camera.aspect,e=window.innerWidth,n=44,s=this.defaultDirection.clone();return t<.7?(n=58,s.set(.16,.16,.97).normalize()):t<.95?(n=48,s.set(.14,.14,.98).normalize()):e<=1180?n=46:e<1360?n=52:e<1500&&(n=50),{position:this.defaultTarget.clone().addScaledVector(s,n),target:this.defaultTarget.clone()}}_applyDefaultView(t=!0){let{position:e,target:n}=this._defaultCamera();if(!t||this.reducedMotion){this.camera.position.copy(e),this.controls.target.copy(n),this.controls.update(),this.appliedCamera=!0;return}this._startCameraTween(e,n,1.8)}resetView(t=!0,e=1.3){if(this.controls.autoRotate=this.autoRotateWanted&&!this.reducedMotion,t){let{position:n,target:s}=this._defaultCamera();this._startCameraTween(n,s,e)}else{let{position:n,target:s}=this._defaultCamera();this.camera.position.copy(n),this.controls.target.copy(s),this.controls.update()}}museumView(t=!0){let e=new T(-48,.5,-58),n=new T(.08,.13,.99).normalize(),s=300;this.controls.maxTargetRadius=500;let r=e.clone().addScaledVector(n,s);this.controls.autoRotate=!1,t?this._startCameraTween(r,e,1.8):(this.cameraTween=null,this.camera.position.copy(r),this.controls.target.copy(e),this.controls.update())}museumHeroView(t,e=!0){if(!t)return;this.controls.maxTargetRadius=500,this.controls.autoRotate=!1;let n=this.defaultDirection.clone(),r=t.clone().addScaledVector(n,64);e?this._startCameraTween(r,t.clone(),1.45):(this.cameraTween=null,this.camera.position.copy(r),this.controls.target.copy(t),this.controls.update())}focusScreen(t,e,n=.95){if(!t||!e)return;let s=e.clone().normalize(),r=t.clone().addScaledVector(s,1.05);r.y+=.045,r.x+=.035,this.controls.autoRotate=!1,this._startCameraTween(r,t.clone(),n)}setView(t){let r=(this.camera.aspect<.9?56:window.innerWidth<=1180?49:55)*(t==="front"?.8:t==="top"?.96:t==="side"?1.03:1),o=new T(.3,.25,0),a;t==="front"?a=new T(1,.14,.18).normalize():t==="side"?a=new T(-.14,.22,1).normalize():t==="top"?a=new T(.25,1,.2).normalize():a=this.defaultDirection.clone(),this._startCameraTween(o.clone().addScaledVector(a,r),o,1.2),this.controls.autoRotate=!1}focusOnPart(t,e,n=1.15){let s=this.partGroupCache.get(t);if(!s)return!1;let r=new vn().setFromObject(s);if(r.isEmpty())return!1;let o=r.getBoundingSphere(new ci),a=o.center.clone(),l=new T(...e?.dir||[.7,.25,.7]).normalize(),c=e?.dist??12;this.camera.aspect<.9&&(c*=1.25),c=Math.max(c,o.radius/Math.tan(Oe.degToRad(this.camera.fov*.5))*1.1+1.6),c=Math.min(c,44);let d=a,u=a.clone().addScaledVector(l,c);return this._startCameraTween(u,d,n),this.controls.autoRotate=!1,!0}focusOnPoint(t,e=[.8,.3,.7],n=12){let s=new T(...e).normalize();this._startCameraTween(t.clone().addScaledVector(s,n),t.clone(),1.15),this.controls.autoRotate=!1}_startCameraTween(t,e,n=1.1){let s=this.camera.position.clone(),r=this.controls.target.clone();s.distanceTo(t)<.02&&r.distanceTo(e)<.02||(this.cameraTween={elapsed:0,duration:n,fromPos:s,toPos:t.clone(),fromTarget:r,toTarget:e.clone()},this.controls.autoRotate=!1)}setExplode(t){this.launcher.setExplode(t)}getExplode(){return this.launcher.explode}getExplodeTarget(){return this.launcher.explodeTarget}projectPartAnchor(t,e){let n=this.partGroupCache.get(t);if(!n)return null;let r=n.localToWorld(e.clone()).clone().project(this.camera);return r.z>1||r.z<-1?null:{x:(r.x*.5+.5)*window.innerWidth,y:(-r.y*.5+.5)*window.innerHeight,visible:r.z<1&&r.x>-1.2&&r.x<1.2&&r.y>-1.2&&r.y<1.2}}getScreenPosition(t,e=0){let n=t.clone().project(this.camera);return{x:(n.x*.5+.5)*window.innerWidth,y:(-n.y*.5+.5)*window.innerHeight,z:n.z}}_onResize(){let t=window.innerWidth,e=window.innerHeight,n=t<820;this.camera.aspect=t/e,this.camera.fov=n?48:37,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(/hq/i.test(location.search)?Math.min(window.devicePixelRatio||1,n?1.3:1.6):Math.min(window.devicePixelRatio||1,1.25)),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e),this.filmPass.uniforms.uResolution.value.set(t*this.renderer.getPixelRatio(),e*this.renderer.getPixelRatio()),this.stars&&(this.stars.material.uniforms.uDpr.value=Math.min(window.devicePixelRatio||1,2)),this.starsDust&&(this.starsDust.material.uniforms.uDpr.value=Math.min(window.devicePixelRatio||1,2)),this.starsBand&&(this.starsBand.material.uniforms.uDpr.value=Math.min(window.devicePixelRatio||1,2))}update(t){let e=this.elapsed+=t;if(this.launcher){let s=this.launcher.explode,o=1-.2*(s*s*(3-2*s));Math.abs(this.camera.zoom-o)>2e-4&&(this.camera.zoom=o,this.camera.updateProjectionMatrix())}if(this.cameraTween){let s=this.cameraTween;s.elapsed+=t;let r=tv(s.elapsed/s.duration),o=ev(r);this.camera.position.lerpVectors(s.fromPos,s.toPos,o),this.controls.target.lerpVectors(s.fromTarget,s.toTarget,o),this.camera.lookAt(this.controls.target),r>=1&&(this.cameraTween=null,this.autoRotateWanted&&(this.controls.autoRotate=!0),this.controls.update())}else this.controls.update(t);if(this.pointerInside&&!this.pointerDown&&!this.cameraTween){let s=this.pointer.x*.15,r=this.pointer.y*.08;this.controls.target.x+=(this.controls.target.x-s-this.controls.target.x)*0}this.launcher.update(e,t,{spin:!this.reducedMotion,energy:1});let n=this.launcher.partGroups.get("bus");n&&this.busFill.position.set(n.position.x+this.launcher.root.position.x+1.7,n.position.y+2.35,n.position.z+5.1),this.sky.material.uniforms.uTime.value=e,this.stars.material.uniforms.uTime.value=e,this.starsDust.material.uniforms.uTime.value=e,this.stars.rotation.y+=t*.0018,this.starsDust.rotation.y+=t*.0035,this.starsBand&&(this.starsBand.material.uniforms.uTime.value=e,this.starsBand.rotation.y+=t*.0011);for(let s of this.brightStars||[])s.material.opacity=s.base*(.78+Math.sin(e*s.speed+s.phase)*.22);for(let s of this.nebulaSprites||[])s.material.opacity=s.base*(.92+Math.sin(e*.1+s.phase)*.08);if(this.earth.material.uniforms.uTime.value=e,this.sunSprite.material.opacity=.42+Math.sin(e*.52)*.03,this.earthBounce.intensity=2.2+Math.sin(e*.76)*.24,this.busFill.intensity=15+Math.sin(e*1.1)*1.2,this.pinkLight.position.y=2.8+Math.sin(e*.8)*.35,this.pinkLight.intensity=2.8+Math.sin(e*2.1)*.35,this.reticle.rotation.y=e*.012,this.reticle.rotation.z=Math.sin(e*.2)*.02,this.reticleTicks.rotation.z=e*.02,this.debris.rotation.y+=t*.006,this.debris.rotation.x=Math.sin(e*.1)*.04,this.filmPass.uniforms.uTime.value=e,this._pickFrame=(this._pickFrame+1)%3,this.pointerInside&&this._pickFrame===0&&!this.pointerDown){let s=this._pickPart();this._setHovered(s)}this.composer.render(t)}dispose(){window.removeEventListener("resize",this._onResize),this.controls.dispose(),this.renderer.dispose(),this.composer.dispose(),this.scene.traverse(t=>{if(t.geometry&&t.geometry.dispose?.(),t.material){let e=Array.isArray(t.material)?t.material:[t.material];for(let n of e){for(let s of Object.values(n))s?.isTexture&&s.dispose();n.dispose?.()}}})}};var qn={code:"ERP-OPT // LS-07",name:"\u8F68\u9053\u5149\u80FD\u4F20\u8F93\u9635\u5217",en:"ORBITAL PHOTON TRANSFER ARRAY",authority:"ERP \u7814\u7A76\u6240",division:"\u5149\u80FD\u4F20\u8F93\u6280\u672F\u90E8",orbit:"\u9AD8\u8F68\u9053 / 40,000 km",callsign:"\u5929\u7A79\u5149\u6865",mode:"\u5149\u80FD\u4F20\u8F93\u6A21\u5F0F",summary:"\u7531\u5E9F\u5F03\u519B\u7528\u592A\u7A7A\u5E73\u53F0\u6539\u9020\u7684\u8F68\u9053\u7EA7\u5149\u80FD\u4F20\u8F93\u9635\u5217\u3002\u5341\u4E2A\u529F\u80FD\u6BB5\u7EC4\u6210\u5B8C\u6574\u94FE\u8DEF\uFF1A\u516D\u7247\u5149\u80FD\u91C7\u96C6\u5E06\u6C47\u805A\u5149\u573A\uFF0C\u76F8\u4F4D\u8C03\u5236\u67A2\u7EBD\u540C\u6B65\u6CE2\u524D\uFF0C\u80FD\u91CF\u538B\u7F29\u6838\u5FC3\u5B8C\u6210\u538B\u7F29\u4E0E\u76F8\u4F4D\u9501\u5B9A\uFF0C\u4E94\u8DEF\u5B9A\u5411\u53D1\u5C04\u9635\u5C06\u80FD\u91CF\u8026\u5408\u5230\u4E3B\u8F74\uFF1B\u516D\u76F8\u63A5\u6536\u8026\u5408\u73AF\u63A5\u6536\u82B1\u74E3\u5149\u7F51\u7684\u4E2D\u7EE7\u6FC0\u5149\uFF0C\u80FD\u91CF\u7F13\u51B2\u4E3B\u8F74\u7A33\u5B9A\u8282\u62CD\uFF0C\u8F68\u9053\u4FDD\u6301\u6295\u5C04\u6BB5\u6CBF\u4E2D\u8F74\u628A\u5149\u675F\u6295\u5411\u5730\u9762\uFF0C\u76EE\u6807\u6D4B\u5B9A\u8231\u63D0\u4F9B\u5750\u6807\u89E3\u7B97\uFF0C\u6307\u5411\u6821\u6B63\u7FFC\u4E0E\u4F59\u70ED\u8017\u6563\u7FFC\u4FDD\u969C\u6307\u5411\u548C\u70ED\u5E73\u8861\u3002",stats:[{label:"\u8F74\u5411\u5168\u957F",value:"186",unit:"m",note:"OVERALL LENGTH"},{label:"\u91C7\u96C6\u5E06\u5C55\u5F00\u8DE8\u5EA6",value:"162",unit:"m",note:"COLLECTOR SPAN"},{label:"\u5E73\u53F0\u603B\u8D28\u91CF",value:"2,100",unit:"t",note:"EST. MASS"},{label:"\u8FD0\u884C\u8F68\u9053",value:"40,000",unit:"km",note:"HIGH ORBIT"}],performance:[{label:"\u5149\u80FD\u6C47\u805A\u7387",value:91,unit:"%"},{label:"\u53D8\u5F62\u673A\u6784\u5B8C\u6210\u5EA6",value:96,unit:"%"},{label:"\u4F20\u8F93\u4FE1\u9053\u7A33\u5B9A\u5EA6",value:84,unit:"%"},{label:"\u70ED\u63A7\u4F59\u91CF",value:73,unit:"%"}]},Ta=[{id:"core",index:1,name:"\u80FD\u91CF\u538B\u7F29\u6838\u5FC3",en:"ENERGY COMPRESSION CORE",code:"EPR-CMP / 01",group:"COMPRESS",accent:"#86f9ff",status:"\u538B\u7F29\u7A33\u5B9A",summary:"\u8D1F\u8D23\u5C06\u91C7\u96C6\u5149\u80FD\u538B\u7F29\u3001\u76F8\u4F4D\u540C\u6B65\u5E76\u9501\u5B9A\u5230\u4F20\u8F93\u8282\u62CD\u7684\u80FD\u91CF\u6574\u5907\u6BB5\uFF1B\u5C55\u5F00\u540E\u5916\u9732\u6838\u5FC3\u4EE5\u5FEB\u901F\u6392\u70ED\u3002",detail:"\u5149\u80FD\u91C7\u96C6\u5E06\u6C47\u5165\u7684\u5149\u80FD\u5728\u6B64\u88AB\u538B\u7F29\u3001\u76F8\u4F4D\u540C\u6B65\u5E76\u6CE8\u5165\u4F20\u8F93\u4FE1\u9053\u3002\u5C55\u5F00\u72B6\u6001\u4E0B\u6838\u5FC3\u5916\u9732\uFF0C\u5229\u7528\u6DF1\u7A7A\u73AF\u5883\u5FEB\u901F\u6392\u70ED\u3002\u5267\u96C6\u8BBE\u5B9A\u4E2D\u7684\u4F20\u8F93\u8FC7\u7A0B\u8017\u80FD\u6781\u9AD8\uFF0C\u6838\u5FC3\u5468\u56F4\u53EF\u89C1\u9AD8\u4EAE\u6D8C\u52A8\u5149\u573A\u3002",specs:[["\u7EA6\u675F\u5F62\u5F0F","\u53CC\u73AF\u78C1\u74F6"],["\u80FD\u91CF\u6C47\u805A\u7387","91%"],["\u8109\u51B2\u8282\u62CD","1.2 Hz"]],bullets:["\u5341\u4E8C\u7EC4\u8D85\u5BFC\u7EA6\u675F\u73AF","\u78C1\u60AC\u6D6E\u81EA\u7A33\u8F93\u51FA","\u4F20\u8F93\u7ED3\u675F\u540E\u81EA\u52A8\u6CC4\u538B"],anchor:[.55,1.05,0],focus:{dir:[.75,.34,.56],dist:7.4}},{id:"blade",index:2,name:"\u5149\u80FD\u91C7\u96C6\u5E06\u9635",en:"PHOTON COLLECTOR ARRAY",code:"EPR-COL / 02",group:"COLLECT",accent:"#a8f7ff",status:"\u91C7\u5149\u5C55\u5F00",summary:"\u516D\u7247\u5149\u80FD\u91C7\u96C6\u5E06\u6784\u6210\u4E3B\u91C7\u96C6\u9762\uFF1B\u6BCF\u7247\u4E24\u4FA7\u7684\u526A\u5F0F\u5C55\u5F00\u81C2\u4E0E\u4E3B\u74E3\u5C16\u7AEF\u6C47\u6210\u516D\u7247\u5149\u80FD\u8026\u5408\u7F51\uFF0C\u4E3A\u540E\u7EA7\u63D0\u4F9B\u7A33\u5B9A\u5149\u573A\u3002",detail:"\u6BCF\u7247\u5E06\u677F\u7531\u767D\u74F7\u88C5\u7532\u3001\u6DF1\u84DD\u627F\u529B\u9AA8\u4E0E\u7C89\u8272\u80FD\u91CF\u5BFC\u69FD\u7EC4\u6210\u3002\u8868\u9762\u94FA\u8BBE\u8D85\u9AD8\u6548\u7387\u592A\u7A7A\u5149\u4F0F\u9635\u5217\uFF0C\u7C89\u6676\u80FD\u91CF\u8282\u70B9\u8D1F\u8D23\u5C06\u5149\u80FD\u9010\u7EA7\u6C47\u5165\u73AF\u5F62\u67A2\u7EBD\u3002\u539F\u6709\u7684\u516D\u7247\u5C0F\u82B1\u74E3\u4FDD\u7559\uFF0C\u4F46\u4E0D\u518D\u6539\u53D8\u5927\u5C0F\u3001\u4E5F\u4E0D\u53D1\u5C04\u6FC0\u5149\u3002\u6BCF\u7247\u5927\u82B1\u74E3\u5DE6\u53F3\u4E24\u4FA7\u5404\u65B0\u589E\u4E00\u6839\u72EC\u7ACB\u526A\u5F0F\u4FA7\u81C2\uFF0C\u957F\u5EA6\u7EA6\u4E3A\u5927\u82B1\u74E3\u7684 1.3 \u500D\uFF0C\u50CF\u526A\u5200\u4E00\u6837\u5939\u4F4F\u5927\u82B1\u74E3\uFF1B\u4E24\u4FA7\u81C2\u5C16\u7AEF\u5404\u53D1\u5C04\u4E00\u675F\u540C\u8272\u6FC0\u5149\u3002\u5927\u82B1\u74E3\u5C16\u7AEF\u6CBF\u81EA\u8EAB\u5149\u8F74\u53D1\u5C04\u4E00\u675F\u66F4\u7C97\u3001\u5F3A\u5EA6\u7EA6\u4E24\u500D\u7684\u6FC0\u5149\uFF0C\u4E09\u675F\u5728\u5927\u82B1\u74E3\u5C16\u5916\u7EA6\u4E00\u4E2A\u82B1\u74E3\u957F\u5EA6\u5904\u6C47\u5408\uFF0C\u5F62\u6210\u516D\u7247\u540C\u8272\u900F\u660E\u516D\u8FB9\u5F62\u5149\u7F51\u3002\u5149\u7F51\u662F\u6574\u7247\u8FDE\u7EED\u533A\u57DF\uFF0C\u4ECE\u4E24\u4FA7\u526A\u5F0F\u81C2\u6839\u90E8\u4E00\u76F4\u94FA\u5230\u6C47\u5408\u70B9\uFF0C\u4E2D\u95F4\u4E0D\u518D\u5206\u7247\u3002\u6839\u90E8\u901A\u8FC7\u516D\u7EC4\u4E0D\u540C\u76F4\u5F84\u7684\u4F38\u7F29\u8FDE\u63A5\u7BA1\u63A5\u5165\u67A2\u7EBD\uFF0C\u5C55\u5F00\u65F6\u5BF9\u89D2\u8DE8\u5EA6\u7EA6 162 m\u3002",specs:[["\u82B1\u74E3\u6570\u91CF","6 \u5927 + 6 \u5C0F"],["\u526A\u5F0F\u4FA7\u81C2","12 \xD7 1.3 \u74E3\u957F"],["\u4FA7\u81C2\u6FC0\u5149","12 \u675F"],["\u4E3B\u74E3\u6FC0\u5149","6 \u675F / 2\xD7 \u5F3A\u5EA6"]],bullets:["\u6BCF\u7247\u5927\u82B1\u74E3\u4E24\u4FA7\u5404 1 \u5BF9\u526A\u5F0F\u81C2","\u5C0F\u82B1\u74E3\u4E0D\u518D\u53D1\u5C04 / \u4E0D\u518D\u957F\u5927","\u4E3B\u74E3\u66F4\u7EA2\u66F4\u7C97 / \u6574\u7247\u8FDE\u7EED\u5149\u7F51"],anchor:[.25,4.8,.6],focus:{dir:[.82,.22,.53],dist:20}},{id:"hub",index:3,name:"\u76F8\u4F4D\u8C03\u5236\u67A2\u7EBD",en:"PHASE MODULATION HUB",code:"EPR-PHS / 03",group:"PHASE",accent:"#9ceeff",status:"\u76F8\u4F4D\u9501\u5B9A",summary:"\u8FDE\u63A5\u91C7\u96C6\u5E06\u4E0E\u4F20\u8F93\u4E3B\u8F74\u7684\u76F8\u4F4D\u8C03\u5236\u67A2\u7EBD\uFF1B\u591A\u5C42\u540C\u5FC3\u73AF\u5206\u5C42\u8C03\u76F8\u3001\u53CD\u5411\u914D\u5E73\uFF0C\u628A\u516D\u7247\u5E06\u7684\u5149\u573A\u9001\u5165\u538B\u7F29\u6838\u5FC3\u3002",detail:"\u73AF\u5F62\u67A2\u7EBD\u5267\u96C6\u4E2D\u662F\u9635\u5217\u4ECE\u76D1\u63A7\u5F62\u6001\u5207\u6362\u4E3A\u4F20\u8F93\u5F62\u6001\u7684\u6838\u5FC3\u90E8\u4EF6\u3002\u5185\u5916\u53CC\u73AF\u53CD\u5411\u65CB\u8F6C\uFF0C\u4EE5\u62B5\u6D88\u5E06\u677F\u5C55\u5F00\u4EA7\u751F\u7684\u89D2\u52A8\u91CF\uFF1B\u73AF\u5F62\u9F7F\u5708\u540C\u65F6\u4F5C\u4E3A\u53D1\u5C04\u7BA1\u4E0E\u80FD\u91CF\u7F13\u51B2\u4E3B\u8F74\u7684\u673A\u68B0\u57FA\u51C6\u3002\u5916\u56F4\u65B0\u589E\u4E09\u73AF\uFF1A\u7B2C\u4E00\u73AF\u76F4\u5F84\u4E3A\u67A2\u7EBD\u7684 1.2 \u500D\uFF0C\u7B2C\u4E8C\u73AF\u4E3A\u7B2C\u4E00\u73AF\u7684 1.6 \u500D\uFF0C\u7B2C\u4E09\u73AF\u4E3A\u7B2C\u4E8C\u73AF\u7684 1.5 \u500D\uFF1B\u7B2C\u4E8C\u3001\u4E09\u73AF\u7684\u76F4\u5F84\u90FD\u5728\u539F\u65B9\u6848\u4E0A\u7F29\u81F3 0.8 \u500D\uFF0C\u524D\u4E24\u73AF\u523B\u610F\u505A\u7EC6\u3002\u5C55\u793A\u65F6\u7B2C\u4E8C\u73AF\u4FDD\u6301\u5E73\u884C\u5E76\u671D\u516D\u76F8\u63A5\u6536\u8026\u5408\u73AF\u65B9\u5411\u5E73\u79FB 1.25\uFF0C\u7B2C\u4E09\u73AF\u671D\u5149\u80FD\u91C7\u96C6\u5E06\u65B9\u5411\u5E73\u79FB 2.3 \u5E76\u6301\u7EED\u653E\u5927\u5230\u539F\u5C3A\u5BF8\u7684 1.2 \u500D\uFF1B\u4E8C\u3001\u4E09\u73AF\u4E4B\u95F4\u7684 32 \u6839\u900F\u660E\u7EC6\u4E1D\u968F\u4F4D\u7F6E\u548C\u534A\u5F84\u5B9E\u65F6\u53D8\u957F\u3002\u67A2\u7EBD\u4E0E\u82B1\u74E3\u7684\u8F74\u5411\u95F4\u8DDD\u7531\u7EA6 1.96 \u589E\u81F3 5.88\uFF08\u4E09\u500D\uFF09\uFF0C\u8FDE\u63A5\u6BB5\u6539\u4E3A\u5E26\u53D1\u5149\u5185\u82AF\u548C\u6D41\u52A8\u8109\u51B2\u7684\u80FD\u91CF\u8F93\u51FA\u7BA1\u3002\u7B2C\u4E09\u73AF\u4E0A\u7684 8 \u5757\u957F\u65B9\u5F62\u88C5\u7532\u677F\u7FFB\u8F6C 90\xB0\u3001\u5782\u76F4\u4E8E\u73AF\u9762\u5B89\u88C5\uFF0C\u6CBF\u73AF\u5468\u4ECD\u8986\u76D6\u7EA6 80% \u7684\u5F27\u6BB5\uFF0C\u5F62\u6210\u4E00\u5708\u7AD6\u7ACB\u88C5\u7532\u9CCD\u3002\u516D\u5927\u8231\u6BB5\u4E4B\u95F4\u7531\u4E94\u7EC4\u7EC6\u957F\u53D8\u5F84\u4F38\u7F29\u7BA1\u4E32\u8054\uFF0C\u5C55\u5F00\u65F6\u4E2D\u592E\u4F38\u7F29\u4E3B\u8F74\u4E0E\u516D\u7EC4\u9636\u68AF\u5F0F\u82B1\u74E3\u8FDE\u63A5\u7BA1\u7EE7\u7EED\u5EF6\u4F38\u3002",specs:[["\u7B2C\u4E8C\u73AF","1.6\xD7 \u7B2C\u4E00\u73AF / \u8F74\u5411\u5E73\u79FB"],["\u7B2C\u4E09\u73AF","2.4\xD7 \u7B2C\u4E00\u73AF / \u653E\u5927 1.2\xD7"],["\u7B2C\u4E09\u73AF\u8D34\u7247","8 \u5757 / \u5782\u76F4\u73AF\u9762"],["\u67A2\u7EBD\u2014\u82B1\u74E3","3\xD7 \u95F4\u8DDD / \u80FD\u91CF\u8F93\u51FA\u7BA1"]],bullets:["\u7B2C\u4E8C/\u4E09\u73AF\u76F4\u5F84\u7F29\u81F3 0.8\xD7","8 \u5757\u7ACB\u5F0F\u88C5\u7532\u9CCD / \u8986\u76D6 80% \u5F27\u6BB5","\u900F\u660E\u7EC6\u4E1D\u968F\u4F4D\u79FB\u53D8\u957F"],anchor:[-.2,1.8,0],focus:{dir:[.35,.3,.89],dist:24}},{id:"rails",index:4,name:"\u4E94\u8DEF\u5B9A\u5411\u53D1\u5C04\u9635",en:"FIVE-CHANNEL EMITTER ARRAY",code:"EPR-EMT / 04",group:"EMIT",accent:"#ffd089",status:"\u4E94\u8DEF\u5F85\u53D1",summary:"\u4E94\u8DEF\u5B9A\u5411\u53D1\u5C04\u9635\uFF1A\u4E94\u6839\u5E76\u5217\u80FD\u91CF\u7BA1\u5728\u5C55\u5F00\u65F6\u9732\u51FA\uFF0C\u4E2D\u592E\u5408\u675F\u5BFC\u7BA1\u5C06\u80FD\u91CF\u4F1A\u805A\u5230\u5B9A\u5411\u6295\u5C04\u7AEF\u3002",detail:"\u6BCF\u6839\u53D1\u5C04\u7BA1\u7531\u5185\u90E8\u53D1\u5149\u80FD\u91CF\u7BA1\u3001\u516D\u5217\u7EB5\u5411\u673A\u68B0\u5916\u58F3\u548C\u524D\u540E\u4E24\u6BB5\u9501\u73AF\u7EC4\u6210\u3002\u5F62\u6001\u9501\u5B9A\u65F6\u5916\u58F3\u95ED\u5408\uFF0C\u628A\u80FD\u91CF\u7BA1\u5305\u5728\u5185\u90E8\uFF1B\u5C55\u5F00\u65F6\u6574\u6839\u53D1\u5C04\u7BA1\u4EE5\u5DE6\u7AEF\u57FA\u5EA7\u4E3A\u94F0\u70B9\u56FA\u5B9A\uFF0C\u53F3\u7AEF\u6295\u5C04\u53E3\u5411\u5916\u5468\u6446\u5F00\uFF0C\u4E94\u6839\u53D1\u5C04\u7BA1\u5448\u653E\u5C04\u72B6\u5F20\u5F00\uFF1B\u5916\u58F3\u540C\u65F6\u5206\u6210\u524D\u540E\u4E24\u6BB5\u5E76\u6CBF\u5F84\u5411\u5411\u5916\u80A2\u89E3\uFF0C\u516D\u5217\u88C5\u7532\u7247\u7FFB\u51FA\uFF0C\u9732\u51FA\u6574\u6839\u80FD\u91CF\u7BA1\u3002\u4E94\u8FB9\u5F62\u652F\u6491\u6846\u968F\u6295\u5C04\u53E3\u5916\u6446\u540C\u6B65\u6269\u5F20\u3002\u4E94\u6839\u53D1\u5C04\u7BA1\u4EE5 72\xB0 \u5747\u5E03\uFF0C\u7531\u4E94\u8FB9\u5F62\u652F\u6491\u6846\u548C\u57FA\u5EA7\u8054\u7ED3\u3002\u4E94\u6839\u80FD\u91CF\u7BA1\u4E2D\u592E\u53E6\u6709\u4E00\u6839\u805A\u5408\u80FD\u91CF\u7BA1\uFF1A\u957F\u5EA6\u53EA\u6709\u53D1\u5C04\u7BA1\u7684\u4E00\u534A\uFF0C\u4F46\u76F4\u5F84\u660E\u663E\u66F4\u5927\uFF0C\u5C3E\u90E8\u4E3A\u7C7B\u4F3C\u5F15\u64CE\u55B7\u53E3\u7684\u5587\u53ED\u5F62\u805A\u5408\u53E3\uFF0C\u5185\u90E8\u6709\u91D1\u8272\u8109\u51B2\u5411\u53D1\u5C04\u7AEF\u6C47\u805A\u3002",specs:[["\u53D1\u5C04\u7BA1\u6570\u91CF","5 \u6839 / 72\xB0 \u5747\u5E03"],["\u53D1\u5C04\u7BA1\u957F\u5EA6","60 m / \u63A8\u6F14"],["\u5916\u58F3\u89E3\u4F53","6 \u5217 \xD7 \u524D\u540E 2 \u6BB5"],["\u4E2D\u592E\u805A\u5408\u7BA1","\u534A\u957F / \u52A0\u7C97"]],bullets:["\u5DE6\u7AEF\u94F0\u63A5 / \u53F3\u7AEF\u6295\u5C04\u53E3\u5916\u6446","\u5206\u6BB5\u62A4\u58F3\u5C55\u5F00 / \u9732\u51FA\u5BFC\u80FD\u7BA1","\u4E2D\u592E\u534A\u957F\u5408\u675F\u5BFC\u7BA1","\u4E94\u8054\u53D1\u5C04\u6846\u968F\u52A8\u5916\u6269"],anchor:[6.25,1.45,.2],focus:{dir:[.78,.28,.56],dist:21}},{id:"cradle",index:5,name:"\u516D\u76F8\u63A5\u6536\u8026\u5408\u73AF",en:"SIX-PHASE COUPLING RING",code:"EPR-RCV / 05",group:"RECEIVE",accent:"#a8f7ff",status:"\u63A5\u6536\u5C31\u7EEA",summary:"\u516D\u76F8\u63A5\u6536\u8026\u5408\u73AF\uFF1A\u516D\u8DEF\u82B1\u74E3\u5149\u7F51\u4E2D\u7EE7\u6FC0\u5149\u5728\u6B64\u63A5\u6536\uFF0C\u7ECF\u516D\u76F8\u8026\u5408\u540E\u9001\u56DE\u80FD\u91CF\u4E3B\u8F74\uFF1B\u73AF\u67B6\u540C\u65F6\u627F\u62C5\u5C55\u5F00\u8F7D\u8377\u3002",detail:"\u4E24\u5C42\u6B63\u516D\u8FB9\u5F62\u73AF\u67B6\u56FA\u5B9A\u5728\u5E73\u884C\u4E8E\u5149\u80FD\u91C7\u96C6\u5E06\u7684\u5E73\u9762\u5185\uFF0C\u5C55\u5F00\u65F6\u4E0D\u518D\u5411\u5916\u7FFB\u6298\uFF1B\u4E0A\u4E0B\u4E24\u534A\u6539\u4E3A\u7ED5\u73AF\u5FC3\u7EB5\u5411\u8F74\u5728\u73AF\u5E73\u9762\u5185\u5404\u81EA\u65CB\u8F6C\u7EA6 \xB131.5\xB0\uFF0C\u76F4\u63A5\u6CBF\u5706\u5468\u65B9\u5411\u6253\u5F00\u3002\u4E24\u5C42\u73AF\u67B6\u540C\u65F6\u4EE5\u8F74\u5411\u4E2D\u70B9\u4E3A\u8F74\u5FC3\u505A\u5F39\u7C27\u5F0F\u4F38\u5C55\uFF0C\u9501\u5B9A\u65F6\u95F4\u8DDD\u7EA6 0.5\uFF0C\u5168\u5C55\u5F00\u65F6\u7EA6 1.5\uFF0C\u5E26\u8F7B\u5FAE\u8FC7\u51B2\uFF1B\u73AF\u6881\u4E3B\u622A\u9762\u589E\u81F3\u4E24\u500D\uFF0C\u4E2D\u592E\u8FDE\u63A5\u5BFC\u6746\u6539\u4E3A\u56FA\u5B9A\u5957\u7B52\u52A0\u4E24\u4FA7\u591A\u7EA7\u4F38\u7F29\u6746\uFF0C\u968F\u5C42\u95F4\u8DDD\u540C\u6B65\u62BD\u957F\u3002\u4E94\u5177\u53D1\u5C04\u5668\u6CBF\u7B49\u79BB\u5B50\u73AF\u5747\u5E03\uFF0C\u524D\u6BB5\u53D1\u5C04\u7BA1\u5728\u4E0A\u4E00\u7248 2 \u500D\u57FA\u7840\u4E0A\u518D\u589E\u81F3 1.5 \u500D\u957F\u5EA6\uFF0C\u4E0D\u89C4\u5219\u56DB\u8FB9\u5F62\u622A\u9762\u7F29\u81F3 0.8 \u500D\uFF0C\u4ECD\u4EE5\u80FD\u91CF\u6295\u5C04\u53E3\u671D\u5411\u80FD\u91CF\u7F13\u51B2\u4E3B\u8F74\uFF1B\u540E\u6BB5\u4E3A\u7F3A\u89D2\u957F\u65B9\u4F53\uFF0C\u4E24\u4FA7\u8BBE\u84DD\u8272\u80FD\u91CF\u663E\u793A\u5C4F\u548C\u5C0F\u5C3E\u7FFC\uFF0C\u9876\u9762\u6CBF\u4E3B\u8F74\u65B9\u5411\u5F00\u69FD\uFF0C\u673A\u7FFC\u4EE5\u5782\u76F4\u4E8E\u9876\u9762\u7684\u59FF\u6001\u5782\u76F4\u63D2\u5165\u627F\u529B\u5EA7\uFF0C\u7FFC\u6839\u7A7F\u8FC7\u8499\u76AE\u5E76\u4FDD\u7559\u72EC\u7ACB\u5957\u7B52\u4E0E\u89D2\u90E8\u8FDE\u63A5\u4EF6\uFF1B\u672B\u7AEF\u4E0D\u518D\u9644\u52A0\u5C0F\u7FFC\u7247\u3002\u4E94\u5177\u53D1\u5C04\u5668\u4E24\u4FA7\u7684\u663E\u793A\u5C4F\u5404\u663E\u793A\u4E00\u679A\u4E13\u5C5E\u5FBD\u8BB0\uFF0C\u540C\u4E00\u5177\u4E24\u4FA7\u4E3A\u540C\u4E00\u56FE\u6848\uFF0C\u4E94\u5177\u4F9D\u6B21\u4E3A\u7EA2\u3001\u6A59\u3001\u94F6\u3001\u7EFF\u3001\u84DD\uFF1B\u5C4F\u5E55\u8FB9\u6846\u5206\u522B\u8DDF\u968F\u5BF9\u5E94\u5FBD\u8BB0\u7684\u4E3B\u8272\u3002\u56DB\u6761\u7EC6\u957F\u80FD\u91CF\u5BFC\u7BA1\u5916\u7F6E\u5728\u516D\u8FB9\u5F62\u67B6\u4E0E\u7B49\u79BB\u5B50\u73AF\u4E4B\u95F4\uFF0C\u524D\u540E\u4E24\u7AEF\u901A\u8FC7\u56DB\u5411\u96C6\u6D41\u81C2\u63A5\u5165\u6574\u4F53\u4E3B\u8F74\u3002",specs:[["\u63A5\u6536\u73AF","\u53CC\u5C42 / 0.5\u21941.5"],["\u8026\u5408\u73AF","1.3\xD7 / \u5C45\u4E2D\u5939\u6301"],["\u63A5\u6536/\u53D1\u5C04\u5355\u5143","5 \xD7 \u52A0\u957F / \u7F29\u622A\u9762"],["\u4E94\u8272\u5FBD\u8BB0\u5C4F","5 \xD7 \u53CC\u9762 / \u8FB9\u6846\u540C\u8272"],["\u80FD\u91CF\u5BFC\u7BA1","4 \xD7 \u4E3B\u8F74\u4E92\u8054"]],bullets:["\u73AF\u9762\u5185 \xB131.5\xB0 \u65CB\u8F6C","0.5\u21921.5 \u5F39\u7C27\u4F38\u5C55 / \u73AF\u6881\xD72","\u591A\u7EA7\u4F38\u7F29\u5BFC\u6746","\u5782\u76F4\u63D2\u5165\u5F0F / \u5E73\u884C\u4E3B\u8F74\u673A\u7FFC","\u4E94\u8272\u5FBD\u8BB0\u5C4F / \u53CC\u9762\u540C\u5FBD\u8BB0 / \u8FB9\u6846\u5206\u8272"],anchor:[-.8,2.4,0],focus:{dir:[.35,.3,.89],dist:18}},{id:"bus",index:6,name:"\u80FD\u91CF\u7F13\u51B2\u4E3B\u8F74",en:"ENERGY BUFFER SPINE",code:"EPR-BUF / 06",group:"BUFFER",accent:"#80cbff",status:"\u7F13\u51B2\u6B63\u5E38",summary:"\u80FD\u91CF\u7F13\u51B2\u4E3B\u8F74\uFF1A\u5185\u7F6E\u50A8\u80FD\u4E0E\u8282\u62CD\u8C03\u8282\uFF0C\u5E73\u6291\u91C7\u96C6\u6CE2\u52A8\uFF0C\u4E3A\u6295\u5C04\u6BB5\u63D0\u4F9B\u8FDE\u7EED\u80FD\u91CF\u3002",detail:"\u5E73\u53F0\u603B\u957F\u7EA6 52 m\uFF08\u63A8\u6F14\uFF09\uFF0C\u5916\u58F3\u91C7\u7528\u6A21\u5757\u5316\u767D\u74F7\u9694\u70ED\u74E6\uFF0C\u5185\u90E8\u4E3A\u77F3\u58A8-\u94DD\u8702\u7A9D\u627F\u529B\u8231\u3002\u9762\u5411\u8F68\u9053\u4FDD\u6301\u6295\u5C04\u6BB5\u7684\u5C3E\u7AEF\u8FDE\u63A5\u6BB5\u4E2D\uFF0C\u4E24\u9762\u5341\u4E8C\u74E3\u6CE2\u675F\u6574\u5F62\u9505\u5728\u4E0A\u4E00\u7248\u6BD4\u4F8B\u4E0A\u6574\u4F53\u653E\u5927 1.5 \u500D\uFF1A\u524D\u9505\u4E3A\u5F15\u64CE\u63A5\u53E3\u7684 1.8 \u500D\uFF0C\u540E\u9505\u4E3A\u524D\u9505\u7684 1.5 \u500D\uFF0C\u4E2D\u592E\u7559\u51FA\u957F\u4F38\u7F29\u7BA1\u901A\u9053\u3002\u9762\u5411\u516D\u76F8\u63A5\u6536\u8026\u5408\u73AF\u7684\u4E00\u7AEF\u589E\u8BBE\u5706\u67F1\u5F62\u80FD\u91CF\u4F20\u8F93\u88C5\u7F6E\uFF1A\u5168\u5C55\u5F00\u65F6\u524D\u7AEF\u534A\u5706\u67F1\u65CB\u8F6C\u4F38\u957F\u5E76\u63D2\u5165\u5206\u5C42\u5BF9\u63A5\u73AF\uFF0C\u56DB\u7EC4\u5355\u6BB5\u53CD\u6293\u5F0F\u9501\u722A\u4ECE 45\xB0 \u56DE\u6536\u59FF\u6001\u6446\u5411\u63A5\u6536\u8026\u5408\u73AF\uFF0C\u722A\u5C16\u843D\u5728\u73AF\u5F62\u63A5\u6536\u5EA7\u4E0A\uFF1B\u5145\u80FD\u8109\u51B2\u7531\u63A5\u6536\u8026\u5408\u73AF\u65B9\u5411\u6D41\u5411\u80FD\u91CF\u7F13\u51B2\u4E3B\u8F74\u3002",specs:[["\u8F74\u5411\u957F\u5EA6","52 m / \u63A8\u6F14"],["\u6CE2\u675F\u6574\u5F62\u9505","1.8\xD7 / 1.5\xD7"],["\u6574\u5F62\u9505\u7ED3\u6784","12 \u74E3 / \u653E\u5927 1.5\xD7"],["\u80FD\u91CF\u4F20\u8F93","\u65CB\u8F6C\u4F38\u7F29\u5706\u67F1"],["\u9501\u722A","4 \xD7 \u5355\u6BB5\u53CD\u6293 / 45\xB0"]],bullets:["\u516B\u8FB9\u5F62\u6A21\u5757\u5316\u627F\u529B\u8231","\u53CC\u6247\u5F62\u6CE2\u675F\u6574\u5F62\u9505 / \u52A0\u957F\u8FDE\u63A5\u7BA1","\u5706\u67F1\u5145\u80FD / \u5206\u5C42\u5BF9\u63A5\u73AF","\u56DB\u7EC4\u5355\u6BB5\u53CD\u6293\u5F0F\u9501\u722A"],anchor:[-4.6,1.6,.7],focus:{dir:[.36,.28,.89],dist:10.6}},{id:"fins",index:7,name:"\u6307\u5411\u6821\u6B63\u7FFC",en:"POINTING TRIM FINS",code:"EPR-ATD / 07",group:"POINT",accent:"#47a1ff",status:"\u6307\u5411\u6821\u6B63",summary:"\u6307\u5411\u6821\u6B63\u7FFC\uFF1A\u5728\u5C55\u5F00\u4E0E\u6295\u5C04\u671F\u95F4\u5FAE\u8C03\u9635\u5217\u6307\u5411\uFF0C\u6291\u5236\u5E06\u9635\u89D2\u52A8\u91CF\u6270\u52A8\u3002",detail:"\u7FFC\u9762\u5185\u90E8\u5E03\u7F6E\u51B7\u6C14\u5BFC\u7BA1\u4E0E\u5D4C\u5165\u5F0F\u76F8\u63A7\u9635\uFF0C\u517C\u5177\u6C14\u52A8\u914D\u5E73\u3001RCS \u4E0E\u8FD1\u573A\u901A\u4FE1\u529F\u80FD\u3002\u7FFC\u5C16\u88C5\u6709\u72EC\u7ACB\u5BFC\u822A\u706F\u3002",specs:[["\u7FFC\u7247\u6570\u91CF","4 + 4"],["\u914D\u5E73\u529B\u77E9","38 kN\xB7m"],["\u54CD\u5E94\u5EF6\u8FDF","\u2264 110 ms"]],bullets:["\u540E\u63A0\u53CC\u7FFC\u9762\u5E03\u5C40","\u7FFC\u5C16\u4E09\u8272\u5BFC\u822A\u706F","\u8FD1\u573A\u76F8\u63A7\u9635\u901A\u4FE1"],anchor:[-4.2,-1.7,.4],focus:{dir:[.1,-.36,.93],dist:9.8}},{id:"radiator",index:8,name:"\u4F59\u70ED\u8017\u6563\u7FFC",en:"WASTE-HEAT RADIATOR",code:"EPR-THR / 08",group:"THERMAL",accent:"#d8fbff",status:"\u6563\u70ED\u5FAA\u73AF",summary:"\u4F59\u70ED\u8017\u6563\u7FFC\uFF1A\u6392\u51FA\u538B\u7F29\u6838\u5FC3\u4E0E\u53D1\u5C04\u9635\u7684\u5E9F\u70ED\uFF0C\u4FDD\u8BC1\u8FDE\u7EED\u4F20\u8F93\u95F4\u9694\u3002",detail:"\u8F90\u5C04\u677F\u5185\u4FA7\u4E3A\u6D41\u4F53\u5FAE\u901A\u9053\uFF0C\u5916\u4FA7\u8986\u76D6\u4F4E\u5438\u6536\u7387\u767D\u74F7\u6D82\u5C42\u3002\u8FDE\u7EED\u4F20\u8F93\u4F1A\u5BFC\u81F4\u70ED\u91CF\u6025\u5267\u7D2F\u79EF\uFF0C\u6563\u70ED\u7FFC\u7684\u5C55\u5F00\u89D2\u5EA6\u76F4\u63A5\u51B3\u5B9A\u4E0B\u4E00\u6B21\u4F20\u8F93\u7684\u6700\u77ED\u95F4\u9694\u3002",specs:[["\u8F90\u5C04\u9762\u79EF","9.8 m\xB2"],["\u6392\u653E\u529F\u7387","148 kW"],["\u5C55\u5F00\u89D2\u5EA6","0\xB0 \u2014 116\xB0"]],bullets:["\u53CC\u9762\u767D\u74F7\u8F90\u5C04\u6D82\u5C42","\u5FAE\u901A\u9053\u6DB2\u6C28\u56DE\u8DEF","\u9634\u5F71\u671F\u81EA\u52A8\u6536\u62E2"],anchor:[-5.1,-2.25,0],focus:{dir:[.18,-.55,.81],dist:9.5}},{id:"thruster",index:9,name:"\u8F68\u9053\u4FDD\u6301\u6295\u5C04\u6BB5",en:"ORBIT-KEEPING PROJECTOR",code:"EPR-OKP / 09",group:"ORBIT",accent:"#c6a2ff",status:"\u6295\u5C04\u5F85\u547D",summary:"\u8F68\u9053\u4FDD\u6301\u6295\u5C04\u6BB5\uFF1A\u7EF4\u6301\u8F68\u9053\u5E76\u4F5C\u4E3A\u6700\u7EC8\u5149\u80FD\u6295\u5C04\u7AEF\u53E3\uFF0C\u6CBF\u4E2D\u8F74\u628A\u5149\u675F\u9001\u5F80\u5730\u9762\u3002",detail:"\u4E3B\u53D1\u52A8\u673A\u4E0E\u56DB\u53F0\u6E38\u6807\u63A8\u529B\u5668\u8D1F\u8D23\u56DB\u4E07\u516C\u91CC\u9AD8\u8F68\u9053\u7684\u59FF\u6001\u56DE\u6B63\u4E0E\u8F68\u9053\u7EF4\u6301\u3002\u80FD\u91CF\u51FA\u53E3\u4F7F\u7528\u4E09\u5C42\u529B\u573A\u9525\u4E0E\u5FAA\u73AF\u8109\u51B2\u73AF\u6784\u6210\u4F20\u8F93\u67F1\uFF1B\u4E09\u74E3\u4E09\u6BB5\u5F0F\u5939\u722A\u5728\u9501\u5B9A\u9636\u6BB5\u7531\u80A9\u3001\u8098\u3001\u8155\u4E09\u7EC4\u5173\u8282\u8737\u66F2\uFF0C\u5305\u8986\u5E76\u8D8A\u8FC7\u80FD\u91CF\u67F1\u672B\u7AEF\uFF1B\u62D6\u52A8\u5C55\u5F00\u65F6\u4E09\u7EA7\u5173\u8282\u540C\u6B65\u4F38\u76F4\uFF0C\u6700\u7EC8\u4EE5\u4E0E\u82B1\u74E3\u9635\u5217\u76F8\u540C\u7684\u5F84\u5411\u59FF\u6001\u9501\u5B9A\u3002\u5C3E\u7AEF\u8FDE\u63A5\u6BB5\u7684\u524D\u9505\u5728\u653E\u5927\u540E\u4E3A\u5F15\u64CE\u63A5\u53E3\u7684 1.8 \u500D\uFF0C\u4E0E\u540E\u9505\u4E00\u8D77\u4EE5\u5341\u4E8C\u74E3\u6247\u5F62\u7ED3\u6784\u968F\u62C6\u89E3\u8FC7\u7A0B\u6536\u653E\u3002",specs:[["\u4E3B\u63A8\u529B","24 kN"],["\u6295\u5C04\u7AEF\u53E3","\u4E09\u74E3\u4E09\u6BB5\u722A"],["\u5939\u722A / \u80FD\u91CF\u67F1","1.55 : 1"],["\u5C55\u5F00\u59FF\u6001","\u5E73\u884C\u82B1\u74E3\u9635\u5217"]],bullets:["\u4E09\u74E3\u4E09\u6BB5\u5F0F\u673A\u68B0\u5939\u722A","\u4E09\u7EA7\u5173\u8282\u6536\u62E2 / \u5168\u5C55\u5F00\u7ACB\u8D77","\u52A0\u957F\u8FDE\u63A5\u7BA1 / \u53CC\u6247\u5F62\u6CE2\u675F\u6574\u5F62\u9505"],anchor:[-7.3,.1,0],focus:{dir:[.4,.24,.88],dist:23}},{id:"sensor",index:10,name:"\u76EE\u6807\u6D4B\u5B9A\u8231",en:"TARGET ACQUISITION SENSOR",code:"EPR-TGT / 10",group:"TARGET",accent:"#ffb66b",status:"\u76EE\u6807\u9501\u5B9A",summary:"\u76EE\u6807\u6D4B\u5B9A\u8231\uFF1A\u63D0\u4F9B\u5730\u9762\u76EE\u6807\u6355\u83B7\u3001\u5750\u6807\u89E3\u7B97\u4E0E\u4F20\u8F93\u94FE\u8DEF\u6821\u51C6\u3002",detail:"\u789F\u5F62\u661F\u95F4\u5929\u7EBF\u8D1F\u8D23\u901A\u4FE1\u4E2D\u7EE7\uFF0C\u591A\u5149\u8C31\u955C\u7EC4\u8D1F\u8D23\u9501\u5B9A\u5730\u8868\u5F02\u80FD\u517D\u80FD\u91CF\u4FE1\u53F7\u3002\u89C2\u6D4B\u8231\u540C\u65F6\u4E3A\u6295\u5C04\u94FE\u8DEF\u63D0\u4F9B\u5750\u6807\u89E3\u7B97\uFF0C\u76D1\u63A7\u6A21\u5F0F\u4E0B\u4F18\u5148\u4FDD\u8BC1\u8D85\u8FDC\u8DDD\u79BB\u6210\u50CF\u7A33\u5B9A\u3002",specs:[["\u76EE\u6807\u5206\u8FA8\u7387","1.5 \u4EBF\u50CF\u7D20"],["\u8BC6\u522B\u500D\u7387","30 \u4E07\u500D"],["\u6307\u5411\u7CBE\u5EA6","0.08\u2033"]],bullets:["\u661F\u95F4\u94FE\u8DEF\u5929\u7EBF","\u591A\u5149\u8C31\u76EE\u6807\u955C\u7EC4","\u4F20\u8F93\u5750\u6807\u89E3\u7B97"],anchor:[-2.9,2.3,.25],focus:{dir:[.34,.66,.67],dist:7.8}}],mi=new Map(Ta.map(i=>[i.id,i]));var ch=7137535;var cv=(i,t,e="#6ce8ff")=>{let n=document.createElement("canvas");n.width=720,n.height=220;let s=n.getContext("2d");s.clearRect(0,0,n.width,n.height),s.fillStyle="rgba(3, 14, 22, 0.82)",s.fillRect(0,0,n.width,n.height),s.strokeStyle=e,s.globalAlpha=.55,s.lineWidth=2,s.strokeRect(2,2,n.width-4,n.height-4),s.globalAlpha=1,s.fillStyle=e,s.fillRect(0,0,8,n.height),s.fillStyle="#e9fdff",s.font='600 58px "Microsoft YaHei", "Noto Sans SC", sans-serif',s.fillText(i,34,86),s.fillStyle=e,s.font='400 34px Bahnschrift, "Arial Narrow", sans-serif',s.fillText(t,34,150);let r=new ln(n);return r.colorSpace=Ce,r.anisotropy=8,r},Du=(i,t,e)=>{let n=new Ye({map:cv(i,t,e),transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),s=new $e(n);return s.scale.set(7.4,2.08,1),s.renderOrder=40,s},hv=(i,t,e,n)=>{let s=new ct;s.position.copy(i);let r=new gt(new ui(1.8,2.2,64),new zt({color:n,transparent:!0,opacity:.38,side:ee,blending:Lt,depthWrite:!1,toneMapped:!1}));r.renderOrder=30,s.add(r);let o=new gt(new ui(.64,.7,48),new zt({color:n,transparent:!0,opacity:.25,side:ee,blending:Lt,depthWrite:!1,toneMapped:!1}));o.renderOrder=30,s.add(o);let a=new di(new ta(new $i(.72,0)),new mn({color:n,transparent:!0,opacity:.72,depthWrite:!1,toneMapped:!1}));a.renderOrder=31,s.add(a);let l=new gt(new pe(.018,.018,2.4,6,1,!0),new zt({color:n,transparent:!0,opacity:.22,blending:Lt,depthWrite:!1,toneMapped:!1}));l.position.y=1.2,s.add(l);let c=Du(e,t,n);return c.scale.set(17,5.2,1),c.position.set(0,2.15,0),s.add(c),{group:s,ring:r,inner:o,diamond:a,beacon:l,tag:c,baseY:i.y}};function Iu(i,{heroRoot:t=null}={}){let e=new ct;e.name="EPR-OPEN-ORBIT-MUSEUM",i.add(e);let n=new T(-80,0,-120),s=108,r=.17,o=I=>new T(n.x+Math.cos(I)*s,n.y+Math.sin(I)*s*Math.cos(r),n.z+Math.sin(I)*s*Math.sin(r)),a=I=>new T(-Math.sin(I),Math.cos(I)*Math.cos(r),Math.cos(I)*Math.sin(r)),l=[];for(let I=0;I<=240;I+=1)l.push(o(I/240*Math.PI*2));let c=new se().setFromPoints(l),h=new mn({color:ch,transparent:!0,opacity:.34,blending:Lt,depthWrite:!1,toneMapped:!1}),d=new Ai(c,h);d.renderOrder=20,e.add(d);let u=l.map(I=>I.clone().add(new T(0,.42,0))),f=new Ai(new se().setFromPoints(u),new mn({color:ch,transparent:!0,opacity:.11,blending:Lt,depthWrite:!1,toneMapped:!1}));f.renderOrder=19,e.add(f);let g=[];for(let I=0;I<=96;I+=1){let U=I/96*Math.PI*2,N=o(U),V=a(U),z=new T(-V.y,V.x,V.z).normalize(),Q=I%8===0?.8:.24;g.push(N.x-z.x*Q,N.y-z.y*Q,N.z-z.z*Q),g.push(N.x+z.x*Q,N.y+z.y*Q,N.z+z.z*Q)}let x=new di(new se().setAttribute("position",new Zt(g,3)),new mn({color:ch,transparent:!0,opacity:.36,depthWrite:!1,toneMapped:!1}));x.renderOrder=21,e.add(x);let p=[{offset:Oe.degToRad(62),accent:"#6ce8ff",code:"02"},{offset:Oe.degToRad(135),accent:"#ffb15e",code:"03"},{offset:Oe.degToRad(230),accent:"#8dffcf",code:"04"},{offset:Oe.degToRad(302),accent:"#ff6475",code:"05"}].map(I=>{let U=new lt(I.accent).getHex(),N=hv(o(I.offset),"RESERVED BERTH",`${I.code} \xB7 \u5F85\u5E03\u5C55`,U);return N.offset=I.offset,N});for(let I of p)e.add(I.group);let v=Du("01 \xB7 \u8F68\u9053\u5149\u80FD\u4F20\u8F93\u9635\u5217","HERO EXHIBIT / LS-07","#eafcff");v.position.set(0,19.5,-2),v.scale.set(17,5.2,1),e.add(v);let M=t?t.quaternion.clone():null,_=t?t.scale.clone():null,w=!1,b=.06,y=0,R=0;return{group:e,arc:d,berths:p,heroTag:v,update:I=>{w||(y+=Math.max(0,I-R)*b),R=I;let U=y,N=o(U);t&&(t.position.copy(N),t.quaternion.copy(M),t.scale.copy(_)),v.position.set(N.x,N.y+19.5,N.z);for(let V=0;V<p.length;V+=1){let z=p[V],Q=U+z.offset,Y=o(Q);z.group.position.set(Y.x,Y.y,Y.z),z.diamond.rotation.y=I*.32+V*.8,z.diamond.rotation.x=.35+Math.sin(I*.4+V)*.12,z.ring.material.opacity=.28+Math.sin(I*1.1+V)*.08,z.inner.material.opacity=.18+Math.sin(I*1.7+V)*.06,z.beacon.material.opacity=.14+Math.sin(I*1.4+V)*.05,z.group.position.y=Y.y+Math.sin(I*.5+V)*.06}h.opacity=.28+Math.sin(I*.7)*.04},setPaused:I=>{w=!!I},syncHeroToCurrent:()=>{t&&t.position.copy(o(y))}}}var Gt=i=>document.querySelector(i),Br=i=>Array.from(document.querySelectorAll(i)),Aa=(i,t,e)=>Math.min(e,Math.max(t,i)),Qs=i=>Aa(i,0,1),dv=i=>String(Math.max(0,Math.round(i))).padStart(3,"0"),fe=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Un=new URLSearchParams(window.location.search),uv=Un.get("skip")==="1"||Un.get("nointro")==="1"||Un.get("skip")==="true",Lu=Number.parseFloat(Un.get("explode")??"0"),kr=Qs(Number.isFinite(Lu)?Lu/100:0),Uu=mi.has(Un.get("select"))?Un.get("select"):null,fv=Di(Un.get("phase")||Un.get("armor")||"long").id,pv=/museum\.html$/i.test(window.location.pathname)||Un.get("museum")==="1",zu=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,G={selected:null,hovered:null,explodeTarget:kr,explodeDisplay:kr,autoRotate:Un.get("rotate")!=="0"&&!zu,labels:Un.get("labels")!=="0",armor:fv,sound:!1,booted:!1,stageReady:!1,bootProgress:0,bootSkipRequested:!1,bootTimer:null,bootRaf:null,demoActive:!1,demoStart:0,demoLastTarget:0,demoPhase:"reset",demoPhaseStart:0,helpOpen:!1,inspectorOpen:!1,toastTimer:null,fpsFrames:0,fpsTime:0,lastUiPercent:-1,didFirstFrame:!1,introStarted:!1,museumMode:pv,museumOverview:!1},F={canvas:Gt("#scene"),bootScreen:Gt("#bootScreen"),bootBar:Gt("#bootBar"),bootPct:Gt("#bootPct"),bootLog:Gt("#bootLog"),partList:Gt("#partList"),moduleCount:Gt("#moduleCount"),subtagList:Gt("#subtagList"),subtagCount:Gt("#subtagCount"),panelContent:Gt("#panelContent"),inspector:Gt("#inspector"),inspectorCount:Gt("#inspectorCount"),inspectorClose:Gt("#inspectorClose"),archiveBtn:Gt("#archiveBtn"),moduleRail:Gt("#moduleRail"),panelToggle:Gt("#panelToggle"),museumHud:Gt("#museumHud"),museumEnterBtn:Gt("#museumEnterBtn"),museumBackBtn:Gt("#museumBackBtn"),explodeRange:Gt("#explodeRange"),explodePct:Gt("#explodePct"),explodeStage:Gt("#explodeStage"),explodeStageEn:Gt("#explodeStageEn"),explodeBtn:Gt("#explodeBtn"),explodeBtnLabel:Gt("#explodeBtnLabel"),demoBtn:Gt("#demoBtn"),lockStatus:Gt("#lockStatus"),autoRotateBtn:Gt("#rotateBtn"),labelsBtn:Gt("#labelsBtn"),soundBtn:Gt("#soundBtn"),resetBtn:Gt("#resetBtn"),helpBtn:Gt("#helpBtn"),fullscreenBtn:Gt("#fullscreenBtn"),armorPicker:Gt("#armorPicker"),armorBtn:Gt("#armorBtn"),armorMenu:Gt("#armorMenu"),armorOptions:Gt("#armorOptions"),armorName:Gt("#armorName"),armorSwatch:Gt("#armorSwatch"),armorCurrentEn:Gt("#armorCurrentEn"),helpModal:Gt("#helpModal"),cursor:Gt("#cursor"),cursorLabel:Gt("#cursorLabel"),toast:Gt("#toast"),tagLayer:Gt("#tagLayer"),tagSvg:Gt("#tagSvg"),clock:Gt("#clockReadout"),fps:Gt("#fpsReadout"),webglError:Gt("#webglError"),rangeTicks:Br(".range-ticks span")},Pa=[{id:"blade",dx:152,dy:-92,side:"right"},{id:"rails",dx:118,dy:70,side:"right"},{id:"bus",dx:-116,dy:18,side:"left"},{id:"thruster",dx:-96,dy:46,side:"left"},{id:"core",dx:-72,dy:112,side:"left"},{id:"sensor",dx:-148,dy:-112,side:"left"},{id:"hub",dx:-128,dy:26,side:"left"},{id:"cradle",dx:-112,dy:-92,side:"left"},{id:"fins",dx:-118,dy:96,side:"left"},{id:"radiator",dx:-100,dy:132,side:"left"},{id:"rails-tubes",part:"rails",code:"04A",name:"\u4E94\u8DEF\u5BFC\u80FD\u7BA1",en:"FIVE-CHANNEL WAVEGUIDES",accent:"#ffd089",anchor:[6,2.3,.8],dx:164,dy:-106,side:"right",sub:!0,minExplode:0},{id:"rails-shells",part:"rails",code:"04B",name:"\u5206\u6BB5\u53D1\u5C04\u62A4\u58F3",en:"SEGMENTED EMITTER SHELLS",accent:"#ffd089",anchor:[4.3,2.7,-.8],dx:146,dy:26,side:"right",sub:!0,minExplode:0},{id:"rails-aggregate",part:"rails",code:"04C",name:"\u4E2D\u592E\u5408\u675F\u5BFC\u7BA1",en:"CENTRAL BEAM COMBINER",accent:"#ffd089",anchor:[5,.1,0],dx:128,dy:120,side:"right",sub:!0,minExplode:0},{id:"rails-frame",part:"rails",code:"04D",name:"\u4E94\u8054\u53D1\u5C04\u6846",en:"FIVE-CHANNEL EMITTER FRAME",accent:"#ffd089",anchor:[6.2,.2,2.4],dx:176,dy:150,side:"right",sub:!0,minExplode:0},{id:"hub-rings",part:"hub",code:"03A",name:"\u76F8\u4F4D\u8C03\u8C10\u73AF\u7EC4",en:"PHASE TUNING RING SET",accent:"#9ceeff",anchor:[0,3.6,.2],dx:-128,dy:38,side:"left",sub:!0,minExplode:0},{id:"hub-fins",part:"hub",code:"03B",name:"\u76F8\u4F4D\u6574\u5F62\u9CCD",en:"PHASE-SHAPING FINS",accent:"#9ceeff",anchor:[0,4.5,0],dx:-122,dy:-46,side:"left",sub:!0,minExplode:0},{id:"cradle-screens",part:"cradle",code:"05A",name:"\u4E94\u8272\u5FBD\u8BB0\u5C4F",en:"FIVE-COLOR EMBLEM DISPLAYS",accent:"#a8f7ff",anchor:[.9,2.1,.9],dx:-130,dy:-72,side:"left",sub:!0,minExplode:0},{id:"cradle-wings",part:"cradle",code:"05B",name:"\u7FFC\u9762\u6821\u6B63\u7EC4\u4EF6",en:"WING TRIM ASSEMBLY",accent:"#a8f7ff",anchor:[.2,2.9,-1.4],dx:-128,dy:58,side:"left",sub:!0,minExplode:0},{id:"blade-arms",part:"blade",code:"02A",name:"\u5149\u7F51\u5C55\u5F00\u81C2",en:"NET DEPLOYMENT ARMS",accent:"#ff5f98",anchor:[0,6.8,.8],dx:152,dy:-122,side:"right",sub:!0,minExplode:0},{id:"blade-net",part:"blade",code:"02B",name:"\u5149\u80FD\u8026\u5408\u7F51",en:"PHOTON COUPLING MESH",accent:"#ff5f98",anchor:[0,11.8,0],dx:158,dy:-48,side:"right",sub:!0,minExplode:.78}],Ra=[{threshold:.18,cn:"\u5F62\u6001\u9501\u5B9A",en:"HARD DOCK"},{threshold:.48,cn:"\u82B1\u74E3\u5C55\u5F00",en:"PETAL DEPLOY"},{threshold:.76,cn:"\u67A2\u7EBD\u89E3\u9501",en:"RING RELEASE"},{threshold:.94,cn:"\u6838\u5FC3\u5206\u79BB",en:"CORE EXPOSED"},{threshold:1.01,cn:"\u5168\u5C55\u5F00 \xB7 \u516D\u6BB5\u8FDE\u9501",en:"SIX-SEGMENT LINK"}],uh=class{constructor(){this.context=null,this.master=null,this.ambientNodes=[],this.enabled=!1}async setEnabled(t){return t?(this.ensure(),this.context?(await this.context.resume(),this.master.gain.cancelScheduledValues(this.context.currentTime),this.master.gain.setTargetAtTime(.16,this.context.currentTime,.5),this.enabled=!0,!0):!1):(this.enabled=!1,this.master&&this.context&&(this.master.gain.cancelScheduledValues(this.context.currentTime),this.master.gain.setTargetAtTime(0,this.context.currentTime,.18)),!1)}ensure(){if(this.context)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.context=new t,this.master=this.context.createGain(),this.master.gain.value=0,this.master.connect(this.context.destination);let e=this.context.createGain();e.gain.value=.13;let n=this.context.createBiquadFilter();n.type="lowpass",n.frequency.value=180,n.Q.value=.8,e.connect(n),n.connect(this.master);let s=this.context.createOscillator();s.type="sine",s.frequency.value=42;let r=this.context.createOscillator();r.type="triangle",r.frequency.value=63.1;let o=this.context.createGain();o.gain.value=.2,s.connect(e),r.connect(o),o.connect(e),s.start(),r.start();let a=this.context.createGain();a.gain.value=.008;let l=this.context.createBiquadFilter();l.type="bandpass",l.frequency.value=920,l.Q.value=.6,a.connect(l),l.connect(this.master);let c=this.context.createOscillator();c.type="sine",c.frequency.value=864;let h=this.context.createOscillator();h.frequency.value=.09;let d=this.context.createGain();d.gain.value=.007,h.connect(d),d.connect(a.gain),c.connect(a),c.start(),h.start(),this.ambientNodes=[s,r,c,h]}tone(t,e,n,s=.035,r="sine"){if(!this.enabled||!this.context)return;let o=this.context.currentTime,a=this.context.createOscillator(),l=this.context.createGain();a.type=r,a.frequency.setValueAtTime(t,o),a.frequency.exponentialRampToValueAtTime(Math.max(18,e),o+n),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(s,o+.015),l.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(l),l.connect(this.master),a.start(o),a.stop(o+n+.02)}click(){this.tone(740,560,.055,.018,"square")}select(){this.tone(880,1380,.1,.028,"sine"),window.setTimeout(()=>this.tone(1320,1040,.09,.014,"sine"),68)}whoosh(){this.tone(290,52,.88,.04,"sawtooth"),this.tone(520,180,.55,.014,"triangle")}lock(){this.tone(190,76,.38,.04,"triangle"),this.tone(680,330,.22,.015,"square")}},je=new uh,wt=null,Yn=null,fh=null,Ii=null;function Ou(){F.webglError.classList.add("is-visible"),F.bootScreen.classList.add("is-done"),document.body.classList.remove("is-booting"),document.body.classList.add("is-ready")}function mv(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}function gv(){let i=Array.from(F.bootLog.querySelectorAll("span"));i.forEach(n=>n.classList.remove("is-active","is-done"));let t=0,e=()=>{t>0&&i[t-1]&&(i[t-1].classList.remove("is-active"),i[t-1].classList.add("is-done")),t<i.length&&(i[t].classList.add("is-active"),t+=1,window.setTimeout(e,420))};e()}function Ks(i){let t=Qs(i);G.bootProgress=t,F.bootBar.style.width=`${t*100}%`,F.bootPct.textContent=String(Math.round(t*100)).padStart(2,"0")}function gh(){if(G.booted)return;G.bootSkipRequested=!0,Ks(1),Ii&&(cancelAnimationFrame(Ii),Ii=null),G.bootTimer&&(clearInterval(G.bootTimer),G.bootTimer=null),Array.from(F.bootLog.querySelectorAll("span")).forEach(t=>{t.classList.remove("is-active"),t.classList.add("is-done")}),Da()}function Da(){G.booted||!F.canvas||!G.bootProgress||G.bootProgress<.999||!G.stageReady||(Ii&&(cancelAnimationFrame(Ii),Ii=null),G.bootTimer&&(clearInterval(G.bootTimer),G.bootTimer=null),G.booted=!0,F.bootScreen.classList.add("is-done"),document.body.classList.remove("is-booting"),document.body.classList.add("is-ready"),window.setTimeout(()=>{document.body.classList.contains("is-ready")&&F.bootScreen.setAttribute("aria-hidden","true")},1100),Uu&&window.setTimeout(()=>Li(Uu,{focus:!1,silent:!0}),360))}function _v(){if(G.introStarted)return;if(G.introStarted=!0,gv(),uv){Ks(1),gh();return}let i=performance.now(),t=zu?500:2050;Ks(0);let e=()=>{let n=performance.now()-i,s=Qs(n/t),r=1-Math.pow(1-s,3);Ks(r*.985),s<1?Ii=requestAnimationFrame(e):(Ks(1),Array.from(F.bootLog.querySelectorAll("span")).forEach(a=>{a.classList.remove("is-active"),a.classList.add("is-done")}),Da())};Ii=requestAnimationFrame(e)}function xv(){if(!F.subtagList)return;let i=Pa.filter(t=>t.sub);F.subtagCount&&(F.subtagCount.textContent=String(i.length)),F.subtagList.innerHTML=i.map(t=>{let e=mi.get(t.part);return e?`
        <button class="subtag-item" type="button" data-part="${e.id}" style="--accent:${t.accent||e.accent}">
          <span class="subtag-item__code">${fe(t.code||"")}</span>
          <span>${fe(t.name||e.name)}</span>
        </button>`:""}).join(""),F.subtagList.addEventListener("click",t=>{let e=t.target.closest("[data-part]");e&&Li(e.dataset.part,{focus:!0})})}function vv(){F.partList.innerHTML=Ta.map(i=>`
      <button class="part-item" type="button" data-part="${i.id}" style="--accent:${i.accent}" aria-pressed="false">
        <span class="part-item__index">${String(i.index).padStart(2,"0")}</span>
        <span class="part-item__copy">
          <span class="part-item__name">${fe(i.name)}</span>
          <span class="part-item__en">${fe(i.en)}</span>
        </span>
        <span class="part-item__status"><i class="part-item__dot"></i>${fe(i.status)}</span>
      </button>`).join(""),F.partList.addEventListener("click",i=>{let t=i.target.closest("[data-part]");t&&Li(t.dataset.part,{focus:!0})})}function _h(){Br(".part-item").forEach(i=>{let t=i.dataset.part===G.selected;i.classList.toggle("is-active",t),i.setAttribute("aria-pressed",String(t))}),Br(".tag").forEach(i=>{i.classList.toggle("is-active",i.dataset.part===G.selected)}),Br(".tag-svg line").forEach(i=>{i.classList.toggle("is-active",i.dataset.part===G.selected)})}function Gu(){let i=qn.performance.map(e=>`
        <div class="perf-row">
          <span class="pl">${fe(e.label)}</span>
          <span class="bar"><i style="width:${e.value}%"></i></span>
          <span class="pv">${e.value}</span>
        </div>`).join(""),t=qn.stats.map(e=>`
        <div class="stat-cell">
          <div class="lbl">${fe(e.label)}<i>${fe(e.note)}</i></div>
          <div class="val">${fe(e.value)}<span>${fe(e.unit)}</span></div>
        </div>`).join("");F.panelContent.innerHTML=`
    <article class="doc-overview">
      <div class="doc-top">
        <span class="doc-code">${fe(qn.code)}</span>
        <span class="doc-badge">${fe(qn.mode)}</span>
      </div>
      <div class="doc-hero">
        <div class="doc-kicker">${fe(qn.authority)} / ${fe(qn.division)}</div>
        <h2 class="doc-title">${fe(qn.name)}</h2>
        <div class="doc-en">${fe(qn.en)}</div>
        <p class="doc-summary">${fe(qn.summary)}</p>
      </div>
      <div class="stat-grid">${t}</div>
      <div class="section-label"><b>SYSTEM PERFORMANCE</b> / \u7CFB\u7EDF\u72B6\u6001</div>
      <div class="perf-list">${i}</div>
      <div class="doc-actions">
        <button class="primary-btn" type="button" data-doc-action="demo">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4l13 8-13 8Z"/></svg>
          <span>\u542F\u52A8\u53D8\u5F62</span>
        </button>
        <button class="ghost-btn" type="button" data-doc-action="focus-core">
          <span>\u6838\u5FC3\u6863\u6848</span>
        </button>
      </div>
      <p class="doc-note">\u6570\u636E\u4E3A\u57FA\u4E8E\u5267\u96C6\u753B\u9762\u4E0E\u516C\u5F00\u53F0\u8BCD\u7684\u5408\u7406\u5316\u63A8\u6F14\u3002\u64CD\u4F5C\uFF1A\u9F20\u6807\u5DE6\u952E\u62D6\u62FD\u73AF\u7ED5\uFF0C\u6EDA\u8F6E\u7F29\u653E\uFF0C\u70B9\u51FB\u4EFB\u610F\u7ED3\u6784\u8FDB\u5165\u90E8\u4EF6\u6863\u6848\u3002</p>
    </article>
  `,F.inspectorCount.textContent="OVERVIEW",Vu()}function yv(i){let t=i.specs.map(([n,s])=>`
        <div class="spec-row">
          <dt>${fe(n)}</dt>
          <dd>${fe(s)}</dd>
        </div>`).join(""),e=i.bullets.map(n=>`<li>${fe(n)}</li>`).join("");F.panelContent.innerHTML=`
    <article class="part-doc" style="--accent:${i.accent}">
      <div class="part-doc-head">
        <div class="part-number">${String(i.index).padStart(2,"0")}</div>
        <div class="part-kicker">${fe(i.code)} / ${fe(i.group)}</div>
        <h2 class="part-name">${fe(i.name)}</h2>
        <div class="part-en">${fe(i.en)}</div>
        <div class="part-status">${fe(i.status)}</div>
      </div>
      <p class="part-summary">${fe(i.summary)}</p>
      <dl class="spec-list">${t}</dl>
      <div class="section-label"><b>FUNCTION NOTES</b> / \u529F\u80FD\u8282\u70B9</div>
      <ul class="bullet-list">${e}</ul>
      <p class="part-detail">${fe(i.detail)}</p>
      <div class="doc-actions">
        <button class="primary-btn" type="button" data-doc-action="focus">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>
          <span>\u955C\u5934\u805A\u7126</span>
        </button>
        <button class="ghost-btn" type="button" data-doc-action="back">
          <span>\u8FD4\u56DE\u603B\u89C8</span>
        </button>
      </div>
    </article>
  `,F.inspectorCount.textContent=`PART ${String(i.index).padStart(2,"0")}`,Vu()}function Vu(){let i=F.panelContent.querySelector('[data-doc-action="focus"]'),t=F.panelContent.querySelector('[data-doc-action="back"]');i&&i.addEventListener("click",()=>{G.selected&&Wu(G.selected)}),t&&t.addEventListener("click",()=>{Hr({silent:!1})});let e=F.panelContent.querySelector('[data-doc-action="demo"]');e&&e.addEventListener("click",()=>xh());let n=F.panelContent.querySelector('[data-doc-action="focus-core"]');n&&n.addEventListener("click",()=>Li("core",{focus:!0}))}function Mv(){if(!F.archiveBtn)return;let i=!!G.inspectorOpen;F.archiveBtn.classList.toggle("is-on",i),F.archiveBtn.classList.toggle("has-part",!i&&!!G.selected),F.archiveBtn.setAttribute("aria-expanded",String(i)),F.archiveBtn.setAttribute("aria-label",i?"\u6536\u8D77\u7ED3\u6784\u6863\u6848":"\u6253\u5F00\u7ED3\u6784\u6863\u6848"),document.body.classList.toggle("archive-open",i)}function $s(){if(!F.panelToggle||!F.moduleRail)return;let i=F.moduleRail.classList.contains("is-open");F.panelToggle.classList.toggle("is-on",i),F.panelToggle.setAttribute("aria-expanded",String(i)),F.panelToggle.setAttribute("aria-label",i?"\u6536\u8D77\u6A21\u5757\u77E9\u9635":"\u6253\u5F00\u6A21\u5757\u77E9\u9635"),F.panelToggle.dataset.tip=i?"\u6536\u8D77\u6A21\u5757\u77E9\u9635":"\u6A21\u5757\u77E9\u9635",F.moduleRail.inert=!i,F.moduleRail.setAttribute("aria-hidden",String(!i)),F.moduleCount&&(F.moduleCount.textContent=`${Ta.length} \u529F\u80FD\u6BB5 / ${Pa.length} \u6807\u6CE8`)}function Gr(){F.inspector&&(F.inspector.classList.toggle("is-open",G.inspectorOpen),F.inspector.setAttribute("aria-hidden",String(!G.inspectorOpen)),F.inspector.inert=!G.inspectorOpen,Mv())}function Fr(i,{silent:t=!1}={}){let e=!!F.inspector?.contains(document.activeElement);G.inspectorOpen=!!i,G.inspectorOpen&&(F.moduleRail.classList.remove("is-open"),$s()),Gr(),!G.inspectorOpen&&e&&F.archiveBtn.focus(),t||(je.click(),gn(G.inspectorOpen?"\u7ED3\u6784\u6863\u6848 / \u5DF2\u5C55\u5F00":"\u7ED3\u6784\u6863\u6848 / \u5DF2\u6536\u8D77"))}function Li(i,{focus:t=!1,silent:e=!1}={}){let n=mi.get(i);!n||!wt||(G.selected=i,wt.setSelected(i),yv(n),_h(),Gr(),F.moduleRail.classList.remove("is-open"),$s(),t&&Wu(i),e||(je.select(),gn(`\u5DF2\u9009\u4E2D / ${n.name}`)))}function Wu(i){if(!wt)return;let t=mi.get(i);t&&(wt.focusOnPart(i,t.focus,1.1),gn(`\u955C\u5934\u805A\u7126 / ${t.name}`))}function Hr({silent:i=!1}={}){G.selected=null,wt&&wt.setSelected(null),Gu(),_h(),Gr(),i||(je.click(),gn("\u8FD4\u56DE\u6574\u673A\u603B\u89C8"))}function Ev(){if(!F.moduleRail)return;let i=!F.moduleRail.classList.contains("is-open");F.moduleRail.classList.toggle("is-open",i),$s(),i&&G.inspectorOpen&&Fr(!1,{silent:!0}),i&&je.click()}function Ia(i,{fromUser:t=!0}={}){let e=Qs(i);G.explodeTarget=e,t&&(G.demoActive=!1,F.demoBtn.classList.remove("is-playing"),La()),wt&&wt.setExplode(e),Js(e)}function Js(i){let t=Qs(i),e=Math.round(t*100);G.explodeDisplay=t,F.explodePct.textContent=dv(e),F.explodeRange.value=String(e),F.explodeRange.style.setProperty("--fill",`${e}%`),e>=92?(F.lockStatus.textContent="6-SEG LINKED",F.lockStatus.classList.remove("is-off"),F.lockStatus.classList.add("is-linked")):(F.lockStatus.textContent=e<50?"ENGAGED":"RELEASED",F.lockStatus.classList.toggle("is-off",e>=50),F.lockStatus.classList.remove("is-linked")),F.explodeBtnLabel.textContent=i>.5?"\u91CD\u7EC4":"\u62C6\u89E3",F.explodeBtn.setAttribute("aria-label",i>.5?"\u91CD\u7EC4\u536B\u661F":"\u62C6\u89E3\u536B\u661F"),F.explodeBtn.classList.toggle("is-active",i>.5);let n=Ra[0];for(let r of Ra)if(t<=r.threshold){n=r;break}t>=.94&&(n=Ra[4]),F.explodeStage.textContent=n.cn,F.explodeStageEn.textContent=n.en;let s=Ra.indexOf(n);F.rangeTicks.forEach((r,o)=>{r.classList.toggle("is-active",o===Math.min(s,F.rangeTicks.length-1))})}function Nu(){if(G.demoActive){La();return}let i=G.explodeTarget>.5?0:1;Ia(i,{fromUser:!0}),je.whoosh(),gn(i>.5?"\u62C6\u89E3\u5E8F\u5217\u542F\u52A8 / DISASSEMBLY":"\u91CD\u7EC4\u5E8F\u5217\u542F\u52A8 / REASSEMBLY")}function xh(){if(wt){if(G.demoActive){La();return}G.demoActive=!0,G.demoStart=performance.now(),G.demoLastTarget=0,G.demoPhase="reset",G.demoPhaseStart=performance.now(),F.demoBtn.classList.add("is-playing"),F.demoBtn.querySelector(".btn-copy b").textContent="\u505C\u6B62\u6F14\u793A",wt.resetView(!0),wt.setAutoRotate(!1),Ia(0,{fromUser:!1}),je.whoosh(),gn("12 \u79D2\u53D8\u5F62\u5E8F\u5217 / AUTO CYCLE")}}function La(){G.demoActive&&(G.demoActive=!1,F.demoBtn.classList.remove("is-playing"),F.demoBtn.querySelector(".btn-copy b").textContent="12s \u53D8\u5F62\u6F14\u793A",wt.setExplode(G.explodeTarget),wt.setAutoRotate(G.autoRotate))}function bv(i){if(!G.demoActive)return;let t=(i-G.demoPhaseStart)/1e3,e=0;if(G.demoPhase==="reset")e=0,t>=1.3&&(wt.launcher.focusArmorScreen(G.armor),G.demoPhase="align",G.demoPhaseStart=i);else if(G.demoPhase==="align"){if(e=0,t>=1.15){let n=wt.launcher.getArmorScreenView(G.armor);n&&wt.focusScreen(n.point,n.normal,.95),G.demoPhase="focus",G.demoPhaseStart=i}}else if(G.demoPhase==="focus")e=0,t>=2.15&&(wt.resetView(!0,1.4),G.demoPhase="return",G.demoPhaseStart=i);else if(G.demoPhase==="return")e=0,t>=1.45&&(G.demoPhase="expand",G.demoPhaseStart=i);else if(G.demoPhase==="expand"){let n=Qs(t/3.9);e=n*n*(3-2*n),t>=3.9&&(e=1,G.demoPhase="hold",G.demoPhaseStart=i)}else if(e=1,t>=2){G.demoActive=!1,F.demoBtn.classList.remove("is-playing"),F.demoBtn.querySelector(".btn-copy b").textContent="12s \u53D8\u5F62\u6F14\u793A",wt&&(wt.setExplode(1),wt.setAutoRotate(G.autoRotate)),G.explodeTarget=1,Js(1),gn("\u53D8\u5F62\u5E8F\u5217\u5B8C\u6210 / CYCLE COMPLETE");return}G.explodeTarget=e,wt&&wt.setExplode(e),Js(e),G.demoLastTarget<.5&&e>=.5&&je.whoosh(),G.demoLastTarget=e}function Bu(){wt&&(G.autoRotate=wt.toggleAutoRotate(),je.click(),rs(F.autoRotateBtn,G.autoRotate),gn(G.autoRotate?"\u81EA\u52A8\u73AF\u7ED5\u5DF2\u5F00\u542F / ORBIT ON":"\u81EA\u52A8\u73AF\u7ED5\u5DF2\u6682\u505C / ORBIT PAUSED"))}function Fu(){G.labels=!G.labels,document.body.classList.toggle("tags-on",G.labels),document.body.classList.toggle("tags-off",!G.labels),rs(F.labelsBtn,G.labels),je.click(),gn(G.labels?"\u90E8\u4EF6\u6807\u6CE8\u5DF2\u5F00\u542F / TAGS ON":"\u90E8\u4EF6\u6807\u6CE8\u5DF2\u5173\u95ED / TAGS OFF")}function rs(i,t){i&&(i.classList.toggle("is-on",t),i.setAttribute("aria-pressed",String(t)))}async function ku(){if(G.sound)await je.setEnabled(!1),G.sound=!1;else{let i=await je.setEnabled(!0);G.sound=!!i}F.soundBtn.classList.toggle("is-muted",!G.sound),F.soundBtn.setAttribute("aria-pressed",String(G.sound)),G.sound&&je.select(),gn(G.sound?"\u58F0\u97F3\u94FE\u8DEF\u5DF2\u5EFA\u7ACB / AUDIO ON":"\u58F0\u97F3\u94FE\u8DEF\u5DF2\u5173\u95ED / AUDIO OFF")}function hh(){wt&&(wt.resetView(!0),wt.setAutoRotate(G.autoRotate),je.click(),gn("\u89C6\u89D2\u5DF2\u590D\u4F4D / VIEW RESET"))}function Sv(i){if(!wt)return;wt.setView(i),je.click(),gn(`\u955C\u5934\u5207\u6362 / ${{hero:"\u4E3B\u89C6\u89D2",front:"\u6B63\u89C6",side:"\u4FA7\u89C6",top:"\u4FEF\u89C6"}[i]||i}`)}function Ca(){G.helpOpen||(G.helpOpen=!0,wt&&(G.helpWasAutoRotate=G.autoRotate,wt.setAutoRotate(!1)),F.helpModal.classList.add("is-open"),F.helpModal.setAttribute("aria-hidden","false"),je.click())}function dh(){G.helpOpen&&(G.helpOpen=!1,F.helpModal.classList.remove("is-open"),F.helpModal.setAttribute("aria-hidden","true"),wt&&wt.setAutoRotate(G.helpWasAutoRotate??G.autoRotate),je.click())}function Hu(){let i=document.documentElement;if(document.fullscreenElement)document.exitFullscreen?.();else{let t=i.requestFullscreen?.();t?.catch&&t.catch(()=>gn("\u5168\u5C4F\u8BF7\u6C42\u672A\u83B7\u6D4F\u89C8\u5668\u5141\u8BB8"))}je.click()}function gn(i){F.toast.textContent=i,F.toast.classList.add("is-visible"),G.toastTimer&&clearTimeout(G.toastTimer),G.toastTimer=window.setTimeout(()=>{F.toast.classList.remove("is-visible")},2200)}function wv(i,t=null,e=0,n=0){if(!F.cursor)return;if(!i||window.matchMedia("(pointer: coarse)").matches){F.cursor.classList.remove("is-visible","is-hovering");return}F.cursor.classList.add("is-visible"),F.cursor.style.left=`${e}px`,F.cursor.style.top=`${n}px`;let s=t?mi.get(t):null;F.cursor.classList.toggle("is-hovering",!!s),F.cursorLabel.textContent=s?s.name:"",document.body.style.cursor=""}function Tv(i){if(G.hovered=i,i){let t=mi.get(i);F.canvas.setAttribute("aria-label",`\u9009\u4E2D ${t?.name||""}\uFF0CERP \u8F68\u9053\u536B\u661F\u53D1\u5C04\u5668\u4E09\u7EF4\u62C6\u89E3\u53EF\u89C6\u5316`)}else F.canvas.setAttribute("aria-label","ERP \u8F68\u9053\u536B\u661F\u53D1\u5C04\u5668\u4E09\u7EF4\u62C6\u89E3\u53EF\u89C6\u5316")}function Rv(){if(!wt)return;F.tagLayer.innerHTML="",F.tagSvg.innerHTML="";let i="http://www.w3.org/2000/svg";for(let t of Pa){let e=t.part||t.id,n=mi.get(e);if(!n)continue;let s=document.createElementNS(i,"g");s.dataset.tag=t.id;let r=document.createElementNS(i,"line");r.dataset.part=n.id;let o=document.createElementNS(i,"circle");o.setAttribute("r","1.4"),o.dataset.part=n.id;let a=document.createElementNS(i,"circle");a.setAttribute("r","5.5"),a.setAttribute("class","tag-ring"),s.append(r,a,o),F.tagSvg.appendChild(s);let l=document.createElement("button");l.type="button",l.className=`tag ${t.side==="left"?"is-left":"is-right"}${t.sub?" is-sub":""}`,l.dataset.tag=t.id,l.dataset.part=n.id,l.style.setProperty("--accent",t.accent||n.accent);let c=t.code||String(n.index).padStart(2,"0"),h=t.name||n.name,d=t.en||n.en;l.innerHTML=`
      <span class="tag-index">${fe(c)}</span>
      <span class="tag-name"><b>${fe(h)}</b><em>${fe(d)}</em></span>
    `,l.addEventListener("click",()=>Li(n.id,{focus:!0})),F.tagLayer.appendChild(l)}}function Av(){if(!wt||!G.labels||!G.booted)return;let i=window.innerWidth<=900,t=F.moduleRail.classList.contains("is-open")?334:44,e=G.inspectorOpen&&window.innerWidth>900?356:t,n=window.innerWidth>1180?{minX:44,maxX:window.innerWidth-e,minY:116,maxY:window.innerHeight-178}:{minX:44,maxX:window.innerWidth-e,minY:96,maxY:window.innerHeight-164},s=[];for(let r of Pa){let o=r.part||r.id,a=mi.get(o);if(!a)continue;let l=F.tagLayer.querySelector(`.tag[data-tag="${r.id}"]`),c=F.tagSvg.querySelector(`g[data-tag="${r.id}"]`);if(!l||!c)continue;if(r.minExplode&&G.explodeDisplay<r.minExplode){l.style.visibility="hidden",l.style.opacity="0",c.style.opacity="0";continue}let h=wt.projectPartAnchor(o,new T(...r.anchor||a.anchor));if(!h||!h.visible||i){l.style.visibility="hidden",l.style.opacity="0",c.style.opacity="0";continue}if(!l._tagSize){let _=l.getBoundingClientRect();l._tagSize={width:_.width||100,height:_.height||30}}let d=l._tagSize.width,u=l._tagSize.height,f=h.x+r.dx,g=h.y+r.dy;f=r.side==="left"?Aa(f,n.minX+d,n.maxX):Aa(f,n.minX,n.maxX-d),g=Aa(g,n.minY,n.maxY);let x=[0,36,-36,72,-72,108,-108,144,-144],m=null;for(let _ of x){let w=g+_;if(w<n.minY||w>n.maxY)continue;let b=r.side==="left"?f-d:f,y=w-u/2,R={left:b,right:b+d,top:y,bottom:y+u};if(!s.some(E=>!(R.right+8<E.left||R.left>E.right+8||R.bottom+6<E.top||R.top>E.bottom+6))){m={x:f,y:w,box:R};break}}if(!m){l.style.visibility="hidden",l.style.opacity="0",c.style.opacity="0";continue}s.push(m.box),f=m.x,g=m.y,l.classList.toggle("is-left",r.side==="left"),l.style.visibility="visible",l.style.opacity="",l.style.left=`${f}px`,l.style.top=`${g}px`,l.style.transform=r.side==="left"?`translate(-${d}px, -50%)`:"translate(0, -50%)";let p=c.querySelector("line"),v=c.querySelector("circle:not(.tag-ring)"),M=c.querySelector(".tag-ring");if(p&&v&&M){let _=h.x,w=h.y,b=r.side==="left"?f-6:f-5;p.setAttribute("x1",_.toFixed(1)),p.setAttribute("y1",w.toFixed(1)),p.setAttribute("x2",b.toFixed(1)),p.setAttribute("y2",g.toFixed(1)),v.setAttribute("cx",_.toFixed(1)),v.setAttribute("cy",w.toFixed(1)),M.setAttribute("cx",_.toFixed(1)),M.setAttribute("cy",w.toFixed(1)),c.style.opacity="1"}}}function Cv(){if(!F.clock)return;let i=new Date,t=i.getSeconds();if(G.lastClockSecond!==t){G.lastClockSecond=t;try{F.clock.textContent=i.toLocaleTimeString("en-GB",{hour12:!1,timeZone:"Asia/Shanghai"})}catch{F.clock.textContent=i.toTimeString().slice(0,8)}}}function Pv(){F.armorOptions&&(F.armorOptions.innerHTML=va.map(i=>`
    <button class="armor-option" type="button" role="menuitemradio" aria-checked="false" tabindex="-1"
      data-armor="${i.id}" style="--swatch:${i.ui}">
      <span class="armor-option__code">${i.code}</span>
      <i class="armor-option__swatch" aria-hidden="true"></i>
      <span class="armor-option__copy"><b>${fe(i.name)}</b><em>${fe(i.en)}</em></span>
      <span class="armor-option__check" aria-hidden="true">\u2713</span>
    </button>
  `).join(""))}function Xu(){let i=Di(G.armor);if(F.armorPicker&&F.armorPicker.style.setProperty("--armor",i.ui),F.armorName&&(F.armorName.textContent=i.name),F.armorCurrentEn&&(F.armorCurrentEn.textContent=i.en),F.armorBtn&&F.armorBtn.setAttribute("aria-label",`\u9009\u62E9\u4E94\u76F8\u6A21\u5F0F\uFF0C\u5F53\u524D${i.name}`),!F.armorOptions)return;let t=F.armorOptions.querySelectorAll("[data-armor]");for(let e of t){let n=e.dataset.armor===i.id;e.classList.toggle("is-selected",n),e.setAttribute("aria-checked",String(n)),e.tabIndex=n?0:-1}}function zr(i,{focus:t=!1,returnFocus:e=!1}={}){if(!F.armorPicker||!F.armorBtn||!F.armorMenu)return;let n=!!i;F.armorPicker.classList.toggle("is-open",n),F.armorBtn.setAttribute("aria-expanded",String(n)),F.armorMenu.toggleAttribute("inert",!n),n&&t?requestAnimationFrame(()=>{(F.armorOptions?.querySelector(".armor-option.is-selected")||F.armorOptions?.querySelector(".armor-option"))?.focus({preventScroll:!0})}):!n&&e&&F.armorBtn.focus({preventScroll:!0})}function qu(i,{silent:t=!1}={}){let e=Di(i);G.armor=e.id,wt?.launcher?.setArmorTheme?.(e.id),wt?.launcher?.playMorph?.(),Xu(),!t&&G.cycle&&Nv(),t||zr(!1,{returnFocus:!0})}function Nv(){if(G.cycle){G.cycle=!1,clearInterval(G.cycleTimer),G.cycleTimer=null,Kv();return}G.cycle=!0,G.cycleOrigin=G.armor,clearInterval(G.cycleTimer),G.cycleTimer=setInterval(()=>{if(!wt)return;let n=va.findIndex(x=>x.id===G.armor),x=va[(n+1)%va.length];qu(x.id,{silent:!0}),x.id===G.cycleOrigin&&(clearInterval(G.cycleTimer),G.cycleTimer=null,G.cycle=!1,Kv())},6500),Kv()}function Kv(){if(!F.armorCycle)return;F.armorCycle.classList.toggle("is-on",!!G.cycle),F.armorCycle.setAttribute("aria-pressed",String(!!G.cycle));let i=F.armorCycle.querySelector("b");i&&(i.textContent=G.cycle?"\u8F6E\u64AD\u4E2D":"\u4E94\u76F8\u8F6E\u64AD")}function Dv(){F.armorCycle=document.getElementById("armorCycle"),F.armorCycle&&(F.armorCycle.addEventListener("click",Nv),Kv()),Pv(),Xu(),!(!F.armorBtn||!F.armorMenu||!F.armorOptions)&&(F.armorBtn.addEventListener("click",i=>{i.stopPropagation();let t=!F.armorPicker.classList.contains("is-open");zr(t,{focus:t})}),F.armorOptions.addEventListener("click",i=>{let t=i.target.closest?.("[data-armor]");t&&qu(t.dataset.armor)}),F.armorMenu.addEventListener("keydown",i=>{let t=Array.from(F.armorOptions.querySelectorAll("[data-armor]")),e=t.indexOf(document.activeElement);if(i.key==="ArrowDown"||i.key==="ArrowUp"){i.preventDefault();let n=i.key==="ArrowDown"?1:-1,s=(e+n+t.length)%t.length;t[s]?.focus({preventScroll:!0})}else if(i.key==="Home"||i.key==="End"){i.preventDefault();let n=i.key==="Home"?0:t.length-1;t[n]?.focus({preventScroll:!0})}}),document.addEventListener("pointerdown",i=>{F.armorPicker.classList.contains("is-open")&&(F.armorPicker.contains(i.target)||zr(!1))}))}function vh(i){if(!wt||!fh)return;for(let n of wt.launcher.root.children)fh.has(n)||(n.visible=!i);let t=wt.launcher,e=n=>{if(n){if(Array.isArray(n)){n.forEach(e);return}n.visible!==void 0&&(n.visible=!i)}};e(t.energyBeam?.group),e(t.energyBeam?.core),e(t.energyBeam?.glow),e(t.energyBeam?.impact),e(t.energyBeam?.impactRing),e(t.energyBeam?.originGlow);for(let n of t.energyBeam?.pulses||[])e(n.sprite);if(e(t.energyFlow?.line),e(t.energyFlow?.tubes),e(t.energyFlow?.sprites),e(t.engineEnergy?.group),t.petalLaser){e(t.petalLaser.netMesh),e(t.petalLaser.outline),e(t.petalLaser.beams),e(t.petalLaser.bigBeams),e(t.petalLaser.bigGlows),e(t.petalLaser.apexSprites);for(let n of t.petalLaser.apexSprites||[])e(n)}if(t.petalEnergyRelay){e(t.petalEnergyRelay.receiver),e(t.petalEnergyRelay.beams);for(let n of t.petalEnergyRelay.beams||[])for(let s of n.pulses||[])e(s.sprite);e(t.petalEnergyRelay.ports),e(t.petalEnergyRelay.coreGlow),e(t.petalEnergyRelay.ringHalo)}}function ph(i=!0){!wt||!G.museumMode||(G.museumOverview=!0,document.body.classList.add("is-museum"),F.museumHud&&(F.museumHud.hidden=!1),F.museumBackBtn&&(F.museumBackBtn.hidden=!0),Yn&&(Yn.group.visible=!0,Yn.setPaused(!1),Yn.update(wt.elapsed)),vh(!0),wt.setAutoRotate(!1),wt.museumView(i),G.selected&&Hr({silent:!0}))}function mh(){!wt||!G.museumMode||(G.museumOverview=!1,document.body.classList.remove("is-museum"),F.museumHud&&(F.museumHud.hidden=!0),F.museumBackBtn&&(F.museumBackBtn.hidden=!1),Yn&&(Yn.setPaused(!0),Yn.group.visible=!1),vh(!1),wt.museumHeroView(wt.launcher.root.position,!0),wt.setAutoRotate(!1),G.autoRotate=!1,F.autoRotateBtn&&rs(F.autoRotateBtn,!1))}function Iv(){Dv(),F.panelToggle.addEventListener("click",Ev),F.archiveBtn.addEventListener("click",()=>Fr(!G.inspectorOpen)),F.inspectorClose.addEventListener("click",()=>Fr(!1)),F.autoRotateBtn.addEventListener("click",Bu),F.labelsBtn.addEventListener("click",Fu),F.soundBtn.addEventListener("click",ku),F.resetBtn.addEventListener("click",hh),F.helpBtn.addEventListener("click",Ca),F.fullscreenBtn.addEventListener("click",Hu),F.explodeBtn.addEventListener("click",Nu),F.demoBtn.addEventListener("click",xh),F.museumEnterBtn?.addEventListener("click",()=>mh()),F.museumBackBtn?.addEventListener("click",()=>ph(!0)),F.explodeRange.addEventListener("input",i=>{let t=Number(i.target.value)/100;Ia(t,{fromUser:!0})}),F.explodeRange.addEventListener("pointerdown",()=>{G.demoActive&&La()}),Br("[data-close-modal]").forEach(i=>i.addEventListener("click",dh)),F.helpModal.addEventListener("click",i=>{i.target===F.helpModal&&dh()}),window.addEventListener("keydown",i=>{if(i.defaultPrevented)return;let t=i.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")return;let e=i.key.toLowerCase();if(e==="escape"){F.armorPicker?.classList.contains("is-open")?zr(!1,{returnFocus:!0}):G.helpOpen?dh():G.inspectorOpen?Fr(!1):F.moduleRail.classList.contains("is-open")?(F.moduleRail.classList.remove("is-open"),$s()):G.selected&&Hr();return}if(e===" "||i.code==="Space"){i.preventDefault(),Nu();return}if(e==="r")return hh();if(e==="a")return Bu();if(e==="l")return Fu();if(e==="m")return ku();if(e==="f")return Hu();if(e==="?"||e==="/"&&i.shiftKey||e==="h")return Ca();["1","2","3","4"].includes(e)&&(e==="1"?hh():Sv(["hero","front","side","top"][Number(e)-1]))}),F.bootScreen.addEventListener("click",gh),document.addEventListener("mousemove",i=>{F.cursor.classList.contains("is-visible")&&i.target.closest?.("button, .panel, .dock, .tag, input")&&F.cursor.classList.remove("is-visible","is-hovering")}),document.addEventListener("mouseleave",()=>{F.cursor.classList.remove("is-visible","is-hovering")}),window.addEventListener("resize",()=>{Gr(),F.moduleRail.classList.remove("is-open"),zr(!1),$s()})}async function Lv(){if(!mv()){Ou();return}try{await document.fonts.ready.catch(()=>{}),wt=new wa(F.canvas,{onHover:Tv,onPick:i=>{if(G.museumMode&&G.museumOverview){mh();return}Li(i,{focus:!1}),je.click()},onPickBackground:()=>{G.selected&&Hr()},onFocusPick:i=>{Li(i,{focus:!0})},onCursor:(i,t,e,n)=>wv(i,t,e,n)}),window.__stage=wt,wt.launcher.setExplode(kr,!0),wt.launcher.setArmorTheme(G.armor),wt.setAutoRotate(G.autoRotate),Js(kr),rs(F.autoRotateBtn,G.autoRotate),rs(F.labelsBtn,G.labels),F.soundBtn.classList.add("is-muted"),document.body.classList.toggle("tags-on",G.labels),document.body.classList.toggle("tags-off",!G.labels),Rv(),$s(),Gu(),_h(),Gr(),wt.ready=!0,G.stageReady=!0,G.museumMode&&(wt.launcher.setExplode(1,!0),G.explodeTarget=1,Js(1),Yn=Iu(wt.scene,{heroRoot:wt.launcher.root}),fh=new Set([...wt.launcher.partGroups.values(),...wt.launcher.root.children.filter(i=>i.name&&i.name.startsWith("EPR-AXIAL"))]),ph(!1)),Da(),window.__app={ready:()=>wt?.ready===!0,explode:i=>Ia(i,{fromUser:!1}),select:(i,t=!0)=>Li(i,{focus:t,silent:!0}),deselect:()=>Hr({silent:!0}),archive:(i=!G.inspectorOpen)=>Fr(!!i,{silent:!0}),rotate:i=>{wt&&(G.autoRotate=!!i,wt.setAutoRotate(G.autoRotate),rs(F.autoRotateBtn,G.autoRotate))},labels:i=>{G.labels=!!i,document.body.classList.toggle("tags-on",G.labels),document.body.classList.toggle("tags-off",!G.labels),rs(F.labelsBtn,G.labels)},view:i=>wt.setView(i),armor:i=>qu(i,{silent:!0}),reset:()=>wt.resetView(!0),demo:()=>xh(),help:()=>Ca(),museum:()=>ph(!0),hero:()=>mh(),skip:()=>{gh(),wt?.controls?.update()},state:()=>({selected:G.selected,armor:G.armor,demoPhase:G.demoPhase,demoActive:G.demoActive,explode:G.explodeTarget,labels:G.labels,autoRotate:G.autoRotate,inspectorOpen:G.inspectorOpen,booted:G.booted,museumMode:G.museumMode,museumOverview:G.museumOverview})}}catch(i){console.error(`[ERP-LS07] initialization failed: ${i?.stack||i?.message||i}`),Ou()}}function Yu(){if(requestAnimationFrame(Yu),!wt)return;let i=Math.min(wt.clock.getDelta(),.05);wt.update(i),Yn&&(Yn.update(wt.elapsed),G.museumOverview&&vh(!0)),G.demoActive&&bv(performance.now()),G.frameIndex=(G.frameIndex||0)+1,G.frameIndex%2===0&&Av(),Cv(),G.didFirstFrame||(G.didFirstFrame=!0,document.body.classList.add("scene-running"))}async function Uv(){vv(),xv(),Iv(),Js(kr),Ks(0),_v(),await Lv(),Yu(),Da()}Uv();})();
