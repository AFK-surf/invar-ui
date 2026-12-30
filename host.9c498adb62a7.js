(()=>{const rw='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',nw='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',iw='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"';function o_(e){if(e<=0)return 0;let t=1;for(;t<=e/2;)t<<=1;return t}function up(e,t){if(e<=0)return 0;if(t<=0||t>=e)return e;const r=o_(t);return r>=256?r:256}function dp(e,t){if(e<=256)return 0;let r=Math.floor(e/2);if(t>0&&t<e){const i=o_(t);i>0&&i<r&&(r=i)}return r>=256?r:0}const ku=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",pp=new URLSearchParams(location.search),b={},ow=typeof document<"u"?String(document.title||"").trim():"";let a_=null,mp=null;const Du=new Map,aw=e=>(mp?mp.get(e):null)??pp.get(e)??"";b.env=e=>{const t=typeof location<"u"?location.search:"";t!==a_&&(a_=t,mp=t?new URLSearchParams(t):null,Du.clear());const r=String(e);if(Du.has(r))return Du.get(r);const i=aw(r);return Du.set(r,i),i};let Ce=null,hp=0;const nc=13,oa=20,ic=21,xn=22,gp=xn+1,aa=xn+2,Lu=[0,2,7,11,oa],gs=[];Lu.forEach((e,t)=>{gs[e]=aa+1+t});const Si=aa+1+Lu.length,Yn=8,bn=32,_s=(e,t)=>{const r=-e[t+23],i=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(i,1),Math.max(r-i*4096,1)]};function _p(){return Array.from({length:bn},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,gamutP3:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let J,n,Fi,jn,xp,Ot=new Array(Si).fill(null),la,oc,po,ac,lc,sc,fc,Et=0,_t=null,mo=new Array(Yn+1).fill(null),ho,Pu,$n,xs=0,bs,cc=null,qr,Fe,st,er,yt=1,Vt=[[0,0]],bp=256,Se=4096,uc=!1,vs=null,ws=null,Es=!1,vn=null,wn=null,on=new Array(Yn+1).fill(null),Kr=null,Hr=null,En=0,sa=!1,go=0,fa=!1,Ue=null,Xe=null,mr=0,_o=!1,Qn=null,tr=0,Rr=0,sl=0,xo=!1,Gt=!1,fl=!1,dc=0,vp=null,ys=!1;const pc=new Set;let Z="pending",ze=null,zt=0,Ft=!1,mc=!1,wp=!1,l_=!1,Re=null,Ie=null,Ep=0,Cu=0,an=null,s_=0,hr=0;const lw=64*1024*1024;let rr=null,ca=null,kt=new Map,yp=!1,Uu=null,Tp=!1;b.ready=new Promise(e=>{Uu=e});function sw(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),i=String(e.userAgent||""),o=/iphone|ipad|ipod|ios|ipados|android|mobile/i,a=/\btablet\b(?!\s*pc)/i;if(o.test(t)||o.test(r)||o.test(i)||a.test(t)||a.test(r)||a.test(i))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(i))&&l>1||!/win|mac/i.test(t+" "+r+" "+i)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(i)&&l>1)}catch{return!1}}function fw(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function f_(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function Rp(){return String(b.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function Ap(){const e=Rp();return e&&e!=="auto"?null:sw()?"wgpu-mobile-fallback":fw()?"wgpu-safari-fallback":null}function Nu(){const e=Rp();return!e||e==="auto"?"webgpu":e}function Iu(){return Nu()==="webgpu"&&!Ap()&&!Ft}function bt(){return Z==="webgpu"&&!!(Re&&!Re.lost&&Re.device)}function ua(e,t=null){if(Z=e,ze=t,!Tp&&(Tp=!0,Uu)){const r=Uu;Uu=null,r({backend:Z,fallbackReason:ze})}}function da(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",i=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(i)}}catch{}}let yn=-1,bo=0,nr=[],pa=[],Qe,hc=!1,Mp=!1,Dt=new Array(Si).fill(null),ln=0,sn=0,Jn=1;const Zn=()=>ln||J.width,ei=()=>sn||J.height,ki=()=>Jn||ge;let Sp={},gr=0,Yt=0,ge=1,gc=0,_c=0,ti=!1,Be=typeof document<"u"?document:null,Vr=window;const Ze=16,le=new Array(Ze).fill(null);let Q=0,Xt=0,Di=!0,ir=null,Li=null,vo=0,Ts=0;function Fp(e){const t=e&&e.screen&&e.screen.orientation;return t&&typeof t.angle=="number"?(t.angle%360+360)%360:e&&typeof e.orientation=="number"?(e.orientation%360+360)%360:null}function kp(e,t){return e!==null&&t!==null&&((e-t)%180+180)%180===90}const P=64,c_=1024;let c=new Float32Array(P*4096),Tn=!1,Pi=0;window.__logs=[];const u_=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,Bu=pp.get("shot_at"),et=Bu===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(Bu)?Number(Bu):-2;let xc=0,ma=0,ri=!1,Ou=-1,Gu=1e3/60;const bc=(()=>{const e=b.env("INVAR_FRAME_WORKER");if(e==="0"||et!==-1||typeof Worker!="function"||typeof Blob!="function"||typeof HTMLCanvasElement!="function"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return!1;if(e==="1")return!0;const t=String(typeof navigator<"u"&&navigator.userAgent||"");return/android/i.test(t)&&/chrome\/\d/i.test(t)&&!/; wv\)|\b(?:micromessenger|xweb|mmwebsdk|tbs|qqbrowser|mqqbrowser)\b/i.test(t)})(),ha=!bc&&et===-1&&b.env("INVAR_FINGERS_BY_FRAME")!=="0"&&(()=>{const e=typeof navigator<"u"&&navigator||{};return typeof PointerEvent=="function"&&typeof PointerEvent.prototype.getCoalescedEvents=="function"&&(/iphone|ipad|ipod/i.test(String(e.userAgent||""))||/mac/i.test(String(e.platform||""))&&e.maxTouchPoints>1)})();function cw(){let t=0,r=0,i=!1,o=0,a=-1;const l=(u,d)=>{t=0,a=-1,o=12,postMessage([u,performance.timeOrigin+d])},s=u=>performance.timeOrigin+u>r+1,f=u=>{if(t)s(u)&&l(t,u);else if(a=u,--o<=0){i=!1;return}requestAnimationFrame(f)};onmessage=({data:u})=>{if(r=u[1],a>=0&&performance.now()-a<16&&s(a)){if(l(u[0],a),i)return;i=!0,requestAnimationFrame(f);return}t=u[0],!i&&(i=!0,o=12,requestAnimationFrame(f))}}let Ar=null,zu=!1,vc=[],uw=1,wo=0,Eo=0,dw=0,d_=-1;const p_=150;let Rs=0,m_=0;function h_(e=p_){Rs||(Rs=setTimeout(()=>{if(Rs=0,!Eo||!Ar)return;const t=m_+p_-performance.now();if(t>0)return h_(t);zu=!1,Xu()},e))}function g_(e){wo&&(cancelAnimationFrame(wo),wo=0),Eo=0,d_=Math.min(e,performance.now()),ha?yw(e):xw(e);const t=vc;vc=[];for(const r of t)r.f&&!X&&r.f(e)}function Xu(){wo||(wo=requestAnimationFrame(e=>{wo=0,g_(e)}))}function As(){if(ha){X||Xu();return}if(!(Eo||!Ar)){Eo=++dw,m_=performance.now();try{Ar.postMessage([Eo,performance.timeOrigin+d_])}catch{x_();return}zu?h_():Xu()}}function __(){fn.clear(),cn.clear(),wo&&(cancelAnimationFrame(wo),wo=0),Eo=0,Rs&&(clearTimeout(Rs),Rs=0),Ar&&Ar.terminate(),Ar=!1}function x_(){Ms(!0),__(),vc.length&&!X&&Xu()}function pw(){if(Ar!==null)return!!Ar;Ar=!1;try{const e=URL.createObjectURL(new Blob([`(${cw})()`],{type:"text/javascript"}));try{Ar=new Worker(e)}finally{URL.revokeObjectURL(e)}Ar.onerror=t=>{t.preventDefault&&t.preventDefault(),x_()},Ar.onmessage=({data:t})=>{t[0]===Eo&&(zu=!0,g_(t[1]-performance.timeOrigin))},document.addEventListener("visibilitychange",()=>{zu=!1,document.visibilityState==="hidden"&&(Ms(!0),fn.clear()),Eo&&(Eo=0,As())})}catch{Ar=!1}return!!Ar}function b_(e){if(!ha&&(!bc||!pw()))return requestAnimationFrame(e);const t=-uw++;return vc.push({id:t,f:e}),As(),t}function Dp(e){if(e>0)cancelAnimationFrame(e);else for(const t of vc)t.id===e&&(t.f=null)}const fn=new Map,mw=5,hw=8,v_=24,gw=12;let w_=-1;function _w(e){const t=fn.get(e.pointerId);if(!t)return;const r=typeof e.getCoalescedEvents=="function"?e.getCoalescedEvents():null,i=Ru(e);for(const o of r&&r.length>0?r:[e]){const a=Math.max(o.timeStamp>0?o.timeStamp:e.timeStamp,t.newest+.01);t.newest=a,t.next.push({clientX:o.clientX,clientY:o.clientY,timeStamp:a,view:i})}As()}function E_(e,t){return t.timeStamp>e.said?t:Pp()>0?{...t,timeStamp:e.said}:null}function xw(e){const t=e-mw,r=[];let i=!1;for(const[o,a]of fn){const l=r.length;let s=!1,f=!1;for(;a.next.length>0&&a.next[0].timeStamp<=t;){a.before=a.last,a.last=a.next.shift(),s=!0;const x=E_(a,a.last);x&&r.push({id:o,f:a,e:x}),f=x!==null&&x!==a.last}const u=a.next.length>0?a.last:a.before,d=a.next.length>0?a.next[0]:a.last,p=u&&d?d.timeStamp-u.timeStamp:0,h=a.next.length>0||s,m=!h&&a.past&&t-a.last.timeStamp<Math.max(2*p,v_),g=s&&!a.past&&a.last.timeStamp<=a.said;let _=null,v=!1;if(g&&a.next.length===0)_={...a.last,timeStamp:t};else if(p>=2&&p<=20&&(h||m)){const x=Math.min(t,d.timeStamp+Math.min(p/2,hw)),y=(x-u.timeStamp)/p;if(_={clientX:u.clientX+(d.clientX-u.clientX)*y,clientY:u.clientY+(d.clientY-u.clientY)*y,timeStamp:x,view:d.view},v=a.next.length===0&&x>d.timeStamp,m){for(const w of["clientX","clientY"])Math.abs(d[w]-a.down[w])<gw&&(_[w]=a.at[w]);_.clientX===a.at.clientX&&_.clientY===a.at.clientY&&(_=null)}}else r.length>l||(a.past&&(a.next.length>0||t-a.last.timeStamp<v_)?v=!0:(a.past||g)&&(_={...a.last,timeStamp:t}));f&&a.next.length===0?(_=null,v=!1):_&&_.timeStamp>a.newest&&Pp()>0&&(_=null,v=!0),_&&_.timeStamp>(r.length>l?r[r.length-1].e.timeStamp:a.said)&&r.push({id:o,f:a,e:_}),a.past=v,i=i||a.next.length>0||a.past}y_(r),i&&As()}function y_(e){const t=new Map;e.sort((r,i)=>r.e.timeStamp-i.e.timeStamp);for(const r of e)t.set(r.id,r);for(const r of e)fn.get(r.id)===r.f&&(r.f.said=r.e.timeStamp,r.f.at=r.e,rn(t.get(r.id)===r?11:14,r.e,r.id))}function Ms(e=!1){if(Q!==0)return;if(ha){Lp(1/0),cn.clear();return}const t=[];for(const[r,i]of fn){const o=t.length;for(const l of i.next){const s=E_(i,l);s&&t.push({id:r,f:i,e:s})}let a=!1;i.next.length>0&&(i.before=null,i.last=i.next[i.next.length-1],i.next=[],a=!i.past&&t.length===o),t.length>o?i.past=!1:(a||e&&i.past)&&t.push({id:r,f:i,e:{...i.last,timeStamp:i.said}})}y_(t)}const bw=21,vw=40,cn=new Map;let Ss=-1,Wu=-1;const T_=(e,t)=>({clientX:e.clientX,clientY:e.clientY,timeStamp:e.timeStamp>0?e.timeStamp:t.timeStamp,view:Ru(t)});function ww(e,t){const r=T_(t&&t.length>0?t[t.length-1]:e,e);r.timeStamp>0&&(Ss=cn.size>0?Math.max(Ss,r.timeStamp):r.timeStamp,cn.set(e.pointerId,{last:r,next:[]}))}function Ew(e,t){const r=typeof t.getCoalescedEvents=="function"?t.getCoalescedEvents():null;for(const i of r&&r.length>0?r:[t]){const o=T_(i,t),a=e.next.length>0?e.next[e.next.length-1]:e.last;o.timeStamp=Math.max(o.timeStamp,a.timeStamp),e.next.push(o)}As()}function yw(e){const t=Math.round((e-Wu)*.12),r=Wu+t/.12,i=t>0&&t<7&&Math.abs(e-r)<1.5?r+(e-r)*.1:e,o=Math.min(i-Wu,17);Wu=i;let a=-1;for(const l of cn.values())l.next.length>0&&(a=Math.max(a,l.next[l.next.length-1].timeStamp));if(!(a<0)){Lp(Math.min(Math.max(i-bw,Ss+o*.75),a));for(const l of cn.values())if(l.next.length>0){As();break}}}function Lp(e){const t=[...cn],r=[];for(const[o,a]of t){let l=a.last;for(const s of a.next){const f=s.timeStamp-l.timeStamp;if(s.timeStamp<=e)r.push({id:o,f:a,e:s});else if(e>Ss&&e>l.timeStamp&&f<=vw){const u=(e-l.timeStamp)/f;r.push({id:o,f:a,between:!0,e:{clientX:l.clientX+(s.clientX-l.clientX)*u,clientY:l.clientY+(s.clientY-l.clientY)*u,timeStamp:e,view:s.view}})}if(s.timeStamp>e)break;l=s}}if(R_(r))return;const i=[];for(const[o,a]of t)for(const l of a.next)i.push({id:o,f:a,e:l});R_(i)}function R_(e){const t=cn.size>0,r=new Map;e.sort((i,o)=>i.e.timeStamp-o.e.timeStamp);for(const i of e)r.set(i.f,i);for(const i of e){const{id:o,f:a,e:l}=i;if(a.next.length!==0&&(i.between||(a.last=a.next.shift()),Ss=Math.max(Ss,l.timeStamp),rn(r.get(a)===i?11:14,l,o),t&&cn.size===0))return!1}return!0}const qu=new WeakMap;function A_(e){let t=qu.get(e);if(t)return t;t=e;const r=["width","height"];if(bc&&Q===0&&Object.isExtensible(e)&&r.every(i=>(Object.getOwnPropertyDescriptor(e,i)||{configurable:!0}).configurable)){try{t=e.transferControlToOffscreen()}catch{t=e}const i=t;if(i!==e)for(const o of r)Object.defineProperty(e,o,{configurable:!0,get:()=>i[o],set:a=>{i[o]=a}})}return qu.set(e,t),t}const Tw=50;let Ku=-1;const M_=40,S_=100,Rw=250,F_=100,Je={timer:0,beatAt:0,freeAt:-1,until:-1,touches:new Map};function k_(){if(X){Hu();return}const e=performance.now();e-Je.beatAt>M_+S_&&(Je.freeAt=e),Je.beatAt=e}function Aw(e,t,r){Je.touches.has(e)||Je.touches.set(e,new Set),Je.touches.get(e).add(t);const i=performance.now();Je.beatAt=i,Je.freeAt=r>0&&i-r>S_?i:-1,Je.until=-1,Hu(),D_()}function Hu(){Je.timer&&clearTimeout(Je.timer),Je.timer=0}function yo(e,t){const r=Je.touches.get(e);r&&(t===void 0?r.clear():r.delete(t),r.size===0&&Je.touches.delete(e),!(Je.touches.size>0)&&(Hu(),Je.freeAt=Je.until=-1))}function D_(){Je.timer=setTimeout(()=>{k_(),Je.timer&&D_()},M_)}function Pp(){return et>=0||(Je.timer&&k_(),!Je.timer)?0:Je.until>=0?Math.max(0,Je.until-Je.beatAt):Je.freeAt>=0&&Je.beatAt-Je.freeAt<Rw?F_:0}b.touchHoldWaitMs=()=>{const e=Pp();return e>0&&Je.until<0&&(Je.until=Je.beatAt+F_),e};function L_(e,t){const r=performance.now(),i=Math.max(P_(e,r),Math.min(Ku,r));return t.at=i>t.at?i:r}function P_(e,t){return e<=t&&t-e<Tw?e:t}function Cp(e){const t=performance.now();if(Tn=!1,Pi=0,typeof e=="number"&&e>=0){if(Ou>=0){const i=e-Ou;i>=3&&i<=25&&(ks=ks*.8+i*.2,Gu+=(i-Gu)*(i<Gu?.5:.02))}Ou=e}else Ou=-1;Op(),ri=!0,yp=!1,tv();const r=et>=0?xc:L_(e,Sw);if(Np.at=-1,_a=r,Ce.frame(gr,Math.max(1,Yt-fp()),ge,r),_a=-1,ri=!1,!X){if(tg(),et===-2){ma++;const i="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(Bu);window.__shot={frame:ma,t:r,fail:i},b.log("SHOT FAIL: "+i);return}if(et<0){if(ma++,Vu||pA(t),Yi(),Q===0&&vo>0)if(!Dr&&performance.now()<vo&&Ts-- >0)Di=!0,ti=!1,b.requestFrame();else{const i=Fp(Vr);i!==null&&(Li=i),vo=0,Ts=0}return}if(!yp&&(ma++,!(H_>0))){if(r>=et){window.__shot={frame:ma,t:r},b.log(`SHOT ${ma} ${r}`);return}xc=ma*(1e3/60),b.requestFrame()}}}let cl=!1,X=!1,Vu=!1,Ci=null,_r=0,Up=0,ul=0,wc=!1,C_=!1,Yu=!1,To=null;const Mw=5e3;let ga=!1,Fs=0,ju=!1;b.stop=()=>{if(X=!0,el=null,rr){try{rr.abort()}catch{}rr=null}if(ir){try{ir.disconnect()}catch{}ir=null}for(let e=0;e<Ze;e++){const t=le[e];if(t){if(t.canvasAbort){try{t.canvasAbort.abort()}catch{}t.canvasAbort=null}if(t.sizeObserver){try{t.sizeObserver.disconnect()}catch{}t.sizeObserver=null}}}Hu(),Nh(),$o(),Rg(),AR(),Fr=null;for(const e of le)e&&(e.blPyCache=null);vf.clear(),Ur=new Float32Array(0),Vi=null,typeof $f=="function"&&$f(),oE(),Os&&(clearTimeout(Os),Os=0),typeof U0=="function"&&U0(!1);for(const e of ke.values())Vl(e)&&wf(e);for(const e of ke.values())if(e.kind===4&&(Sd(e),e.wgpuCtx)){try{e.wgpuCtx.unconfigure()}catch{}e.wgpuCtx=null}zn.clear();for(const e of He.values())Af(e),rg(e);for(const e of mu)e.clear();for(const e of ke.values())e.kind===6&&(e.camGen++,hd(e));typeof op=="function"&&op(),Tp||ua("none","stopped"),Pi&&Dp(Pi),eo&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(eo),eo=0),Zi.clear(),__(),Tn=!1,Pi=0;for(let e=1;e<Ze;e++){const t=le[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof b.micStop=="function"&&b.micStop(),kw(),typeof hv=="function"&&hv(),typeof Rv=="function"&&Rv(),et>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=_a>=0?_a:xc;window.__shot={frame:ma,t,fail:e},b.log("SHOT FAIL: "+e)}},b.stopped=()=>X,b.requestFrame=()=>{X||!Ce||!cl||window.__done!==void 0||window.__shot!==void 0||(Tn||(Tn=!0,Pi=b_(Cp)),Xt&&ZA())};function U_(){if(!Tn||!Pi||et>=0||Q!==0)return;Dp(Pi);const e=Vu;Vu=!0;try{Cp()}finally{Vu=e}}b.framesPaced=e=>{et>=0||!(e>0)||1e3/e<=ks*1.5?b.requestFrame():b.wakeAfter(Math.max(1,1e3/e-.5*ks))};const Np={at:-1},Sw={at:-1};let _a=-1,ks=1e3/60,dl=-1;b.wakeAfter=e=>{if(X||et>=0)return;const t=Q,r=t===0?null:le[t],i=r?r.wake:Np,o=r?f=>{r.closed||r.win.requestAnimationFrame(f)}:b_,a=(_a>=0?_a:performance.now())+e;if(i.at>=0&&i.at<=a)return;i.at=a;const l=f=>{if(X){i.at=-1,dl=-1;return}if(dl>=0&&f-dl>0&&f-dl<100&&(ks=f-dl),dl=f,i.at===a){if(P_(r?ep(f,r.win):f,performance.now())<a-.5){o(l);return}i.at=-1,dl=-1,!(X||!Ce||!cl||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&Yv(r,f):Tn||(Tn=!0,Cp(f)))}},s=Math.max(0,a-performance.now()-2*ks);setTimeout(()=>{X||o(l)},s)},b.now=()=>{if(et>=0)return xc;const e=performance.now();return ri||(Ku=e),e},b.ownClock=()=>et>=0,b.wallMs=()=>et>=0?179e10+xc:Date.now(),b.utcOffsetMin=e=>et>=0?0:-new Date(e).getTimezoneOffset();const Fw=3,$u=16*1024*1024,Yr=new Map,Ro=new Map;let N_=1,I_=1;b.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const i=N_++,o=document.createElement("input");o.type="file",o.multiple=t!==3,t===1&&(o.accept="image/*,video/*"),t===3&&(o.accept="image/*",o.capture="environment"),t===4&&(o.webkitdirectory=!0,o.directory=!0);const a={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};Yr.set(i,a);const l=(s,f=[])=>{if(a.cancelled||Yr.get(i)!==a){for(const u of f)Ro.delete(u);return}a.state===0&&(a.files=s,a.heldIds=f,a.state=1,B_(i,a),b.requestFrame())};return o.addEventListener("cancel",()=>l([])),o.addEventListener("change",async()=>{const s=[],f=[];for(const u of o.files||[]){if(a.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>$u){const p=I_++;Ro.set(p,u),f.push(p),s.push({name:d,bytes:new Uint8Array(0),info:`${p}	${u.size}	`})}else try{s.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(s,f)}),o.click(),i},b.pickState=e=>{const t=Yr.get(e);return t?(t.drop&&Pw(e,t),t.state):-1},b.pickCount=e=>Yr.get(e)?.files.length||0,b.pickName=(e,t)=>Yr.get(e)?.files[t]?.name||"",b.pickBytes=(e,t)=>Yr.get(e)?.files[t]?.bytes||new Uint8Array(0),b.pickInfo=(e,t)=>{const r=Yr.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},b.pickEnd=e=>{const t=Yr.get(e);if(t){if(t.cancelled=!0,t.drop=null,Ds.delete(e),!t.taken)for(const r of t.heldIds)Ro.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}Yr.delete(e)};function B_(e,t){Te&&queueMicrotask(()=>{X||!Te||t.cancelled||Yr.get(e)!==t||Te(Fw,e,1)})}function kw(){for(const e of Yr.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);Yr.clear(),Ro.clear(),Ds.clear(),Ec=$u}b.heldFile=e=>{const t=Ro.get(e);return Ro.delete(e),t||null},b.pickRelease=e=>{Ro.delete(e)};const O_=50,G_=256*1024*1024,Dw=32;let Ec=$u;b.setDropInlineLimit=e=>{const t=Number(e);Ec=!Number.isFinite(t)||t<0?$u:Math.min(Math.floor(t),G_)},b.dropInlineLimit=()=>Ec;const Ds=new Set,Lw=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],i=a=>typeof a.webkitGetAsEntry=="function"?a.webkitGetAsEntry():typeof a.getAsEntry=="function"?a.getAsEntry():void 0;if(r.length>0&&r.every(a=>a.kind!=="file"||typeof a.webkitGetAsEntry=="function"||typeof a.getAsEntry=="function")){for(const a of r){if(t.length>=O_)break;if(a.kind!=="file")continue;let l=null;try{l=i(a)}catch{l=null}if(l&&l.isDirectory===!0)continue;let s=null;try{s=typeof a.getAsFile=="function"?a.getAsFile():null}catch{s=null}s&&t.push(s)}return t}for(const a of Array.from(e.files||[])){if(t.length>=O_)break;a&&t.push(a)}return t};b.dropFiles=e=>{if(X)return 0;const t=Lw(e);if(t.length===0)return 0;for(;Ds.size>=Dw;)b.pickEnd(Ds.values().next().value);const r=N_++;return Yr.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),Ds.add(r),r};const Pw=async(e,t)=>{const r=t.list=t.drop;t.drop=null,Ds.delete(e);const i=t.reading=[],o=t.heldIds;let a=0;const l=(s,f)=>{const u=I_++;Ro.set(u,s),o.push(u),i.push({name:f,bytes:new Uint8Array(0),info:`${u}	${s.size}	`})};for(let s=0;s<r.length&&!(t.cancelled||X);s++){const f=r[s];r[s]=null;const u=String(f.name||""),d=Number(f.size)||0;if(Ec===0||d>Ec||a+d>G_){l(f,u);continue}try{const p=new Uint8Array(await f.arrayBuffer());if(t.cancelled||X)break;a+=p.length,i.push({name:u,bytes:p,info:`0	${p.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||X||Yr.get(e)!==t){for(const s of o)Ro.delete(s);return}t.files=i,t.state=1,B_(e,t),b.requestFrame()},Ls=new Map,yc=[],Cw=6e4;let Uw=1;const z_=e=>{for(let t=yc.length-1;t>=0;t--)if(!(!e&&performance.now()-yc[t].at<Cw)){try{URL.revokeObjectURL(yc[t].url)}catch{}yc.splice(t,1)}};window.addEventListener("pagehide",()=>z_(!0));const Nw=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";b.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const i=Uw++;return Ls.set(i,{name:Nw(e),mime:String(t||""),way:r,parts:[],state:0}),i},b.keepAppend=(e,t)=>{const r=Ls.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],b.requestFrame(),0}},b.keepFinish=e=>{const t=Ls.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,z_(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));yc.push({url:r,at:performance.now()});const i=document.createElement("a");i.href=r,i.download=t.name,i.rel="noopener",i.style.display="none",document.body.appendChild(i),i.click(),i.remove(),t.state=1}catch(r){b.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],b.requestFrame()}},b.keepState=e=>{const t=Ls.get(e);return t?t.state:3},b.keepWhere=e=>{const t=Ls.get(e);return t&&t.state===1?t.name:""},b.keepEnd=e=>{Ls.delete(e)},b.setAppState=e=>{let t=-1,r="";const i=()=>{if(X)return;const o=b.windowsNow?b.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),a=b.windowsSaid?b.windowsSaid():"";o===t&&a===r||(t=o,r=a,ha&&Ms(),e(o),b.requestFrame())};b.tellState=i,document.addEventListener("visibilitychange",i),window.addEventListener("focus",i),window.addEventListener("blur",i),window.addEventListener("pageshow",i),queueMicrotask(i)};const Qu=new Map;let Ip="",Tc=-1;b.pushToken="",b.pushService="",b.noticeTapped=e=>{Ip=String(e),b.requestFrame()};const X_=()=>typeof Notification<"u",W_=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;b.noticeShow=(e,t,r,i,o,a)=>{if(!X_()||Notification.permission!=="granted"){b.log(W_(t,r,i));return}try{const l=new Notification(r,a?{body:i,tag:t||void 0,silent:!0}:{body:i,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),b.noticeTapped(o)},t&&(Qu.get(t)?.close(),Qu.set(t,l))}catch{b.log(W_(t,r,i))}},b.noticeCancel=e=>{Qu.get(e)?.close(),Qu.delete(e)},b.noticeState=e=>{if(!X_())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(Tc=-1,Notification.requestPermission().then(t=>{Tc=t==="granted"?1:0,b.requestFrame()},()=>{Tc=0,b.requestFrame()}),1);if(e===2){const t=Tc;return t!==-1&&(Tc=-1),t}return 0},b.noticeText=e=>{if(e===1)return b.pushToken;if(e===2)return b.pushToken?b.pushService:"";if(e!==0)return"";const t=Ip;return Ip="",t};const Mr=[];let xa=[],pl=null;const q_=typeof TextEncoder=="function"?new TextEncoder:null,Ju=e=>{if(!e)return 0;if(q_)return q_.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const i=e.charCodeAt(r);i<128?t+=1:i<2048?t+=2:i>=55296&&i<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};b.post=(e,t,r)=>{if(X||!e)return;const i=Mr.length===0,o=String(e),a=String(t),l=r?new Uint8Array(r):new Uint8Array(0);Mr.push([o,a,l,Ju(o)+Ju(a)+l.length]),i&&(Te?queueMicrotask(()=>{X||Te(Ow,0,0)}):b.requestFrame())},b.postTake=()=>(Mr.length>0&&(xa=xa.concat(Mr.splice(0))),xa.length),b.postPeekBytes=()=>xa.length===0?-1:xa[0][3],b.postNext=()=>(pl=xa.shift()||null,pl?pl[0]:""),b.postJson=()=>pl?pl[1]:"",b.postBytes=()=>pl?pl[2]:new Uint8Array(0),b.postDrop=e=>{const t=String(e||"");let r=0;for(let i=0;i<Mr.length;i++)Mr[i][0]!==t&&(Mr[r++]=Mr[i]);Mr.length=r,xa=xa.filter(i=>i[0]!==t)},b.autoLaunch=()=>!1,b.setAutoLaunch=()=>!1,b.hotkeySet=()=>!1,b.hotkeyClear=()=>{};const ct=1,K_=2,Iw=6,Bw=9,Ow=11,Gw=12,zw=13,Xw=18,Zu=19,Ww=20,qw=21,Bp=22,e0=23,Rc=26,Kw=27,Hw=31,Vw=30,Yw=25;let Te=null,H_=0,jw="";const Ps=new Set;b.setOutside=e=>(Te=e,!0),b.frameAwaiting=(e,t)=>{H_=e,jw=t};function tt(e,t,r){if(!(X||!Te)){if(r!==0){const i=e+":"+t;if(Ps.has(i))return;Ps.add(i)}queueMicrotask(()=>{!X&&Te&&Te(e,t,r)})}}function Op(){$w(),GR()}function $w(){const e=Vr.devicePixelRatio||1;let t=!1;if(e!==ge&&(ge=e,t=!0,Br(),gR(Q),Di=!0),!Di&&ir)return;Di=!1;const r=J.getBoundingClientRect();gc=r.left,_c=r.top,ti=!0;const i=gr!==r.width,o=i||Yt!==r.height;gr=r.width,Yt=r.height;const a=Math.round(gr*ge),l=Math.round(Yt*ge),s=J.width!==a||J.height!==l;if(s&&(J.width=a,J.height=l),Z==="webgpu"&&Ie&&(t||o||s)?(Ie.cvOk=!1,Ie.swapOk=!1,un=!1):(t||o||s)&&(dt=!1),Jv&&Q===0&&lp(),Q===0){const f=Fp(Vr);Dr||et>=0||r.width===r.height?(f!==null&&(Li=f),vo=0,Ts=0):Li===null?f!==null&&(Li=f):vo>0?(i||f!==null&&!kp(f,Li))&&(f!==null&&(Li=f),vo=0,Ts=0):kp(f,Li)&&!i?(vo=performance.now()+1500,Ts=180):f!==null&&(Li=f)}}const V_=`#version 300 es
${Y_("","")}`;function Y_(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
  // (an instance's 16 vec4 a row of 16 texels of u_inst, 64 instances to a row: one attribute, well within WebGL2's 16)
  uniform highp sampler2D u_inst;
  uniform int u_base_inst;
  vec4 a_rect, a_p, a_color, a_c2, a_clip, a_pad, a_rc, a_rs, a_rot, a_rr, a_oclip, a_orc, a_ors, a_fade, a_fadex, a_rclip;
  uniform vec2 u_vp;
  uniform float u_scale;
  uniform vec2 u_origin;
  uniform vec4 u_gb;${e}
  flat out vec4 v_rot;
  flat out vec4 v_rect; flat out vec4 v_packed; flat out vec4 v_color; flat out vec4 v_c2; flat out vec4 v_clip; flat out vec4 v_pad;
  flat out vec4 v_rc; flat out vec4 v_rr; flat out vec4 v_oclip; flat out vec4 v_orc;
  // (both rounded rects' corners' smoothness, -1 to 1, a corner's two in one: 14 varyings, gl_FragCoord the 15th)
  flat out uvec4 v_rs_ors;
  flat out vec4 v_rclip;
  // how far each pixel is into its fades (scene.pion 52-59: from its left, top, right, foot; 1 and past: whole), worked
  // out where it is drawn at its corners and taken across it as it goes straight
  out vec4 v_ramp;
  // A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
  // it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
  // where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
  highp float mb_qpx(highp float c, highp float s) {
    highp float p = c * s;
    if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) return p;
    return floor(p * 64.0 + 0.5) / 64.0;
  }
  void main() {
    int inst_i = u_base_inst + gl_InstanceID;
    ivec2 inst_at = ivec2((inst_i & 63) << 4, inst_i >> 6);
    a_rect = texelFetch(u_inst, inst_at, 0);
    a_p = texelFetch(u_inst, inst_at + ivec2(1, 0), 0);
    a_color = texelFetch(u_inst, inst_at + ivec2(2, 0), 0);
    a_c2 = texelFetch(u_inst, inst_at + ivec2(3, 0), 0);
    a_clip = texelFetch(u_inst, inst_at + ivec2(4, 0), 0);
    a_pad = texelFetch(u_inst, inst_at + ivec2(5, 0), 0);
    a_rc = texelFetch(u_inst, inst_at + ivec2(6, 0), 0);
    a_rs = texelFetch(u_inst, inst_at + ivec2(7, 0), 0);
    a_rot = texelFetch(u_inst, inst_at + ivec2(8, 0), 0);
    a_rr = texelFetch(u_inst, inst_at + ivec2(9, 0), 0);
    a_oclip = texelFetch(u_inst, inst_at + ivec2(10, 0), 0);
    a_orc = texelFetch(u_inst, inst_at + ivec2(11, 0), 0);
    a_ors = texelFetch(u_inst, inst_at + ivec2(12, 0), 0);
    a_fade = texelFetch(u_inst, inst_at + ivec2(13, 0), 0);
    a_fadex = texelFetch(u_inst, inst_at + ivec2(14, 0), 0);
    a_rclip = texelFetch(u_inst, inst_at + ivec2(15, 0), 0);
    int vid = int(a_quad.z + 0.5);
    vec2 corner = a_quad.xy;
    ${t?`#ifdef MB_VERTEX_KIND
    const int kind = MB_VERTEX_KIND;
    #else
    ${r}
    #endif`:r}
    bool merged_liquid = kind == 6 && a_pad.w > 0.0;
    bool tail_05 = (kind == 0 || kind == 5) && a_pad.w < -0.5 && a_pad.y == 0.0 && a_pad.z == 0.0;
    float grow = kind == 2 ? (a_p.w * 3.0 + (a_pad.x <= -2.5 ? 14.0 : 2.0)) : (kind == 6 && a_pad.w <= 0.0) ? ((a_pad.w <= -2.5) ? 14.0 : ((a_pad.w < -0.5) ? 9.0 : 2.0)) : (tail_05 ? ((a_pad.w <= -2.5) ? 14.0 : 9.0) : ((kind == 0 || kind == 4 || kind == 5 || kind == 8 || kind == 9 || kind == 16) ? 1.0 : 0.0));
    vec2 pos = a_rect.xy - grow + corner * (a_rect.zw + 2.0 * grow);
    if (merged_liquid) pos = mix(u_gb.xy, u_gb.zw, corner);
    // turned (scene.pion 32-35): drawn turned about its point; fragment recovers exact p/cp from gl_FragCoord
    vec2 at = pos;
    // Without rotation, carry the rounded pixel origin in the unused pivot (a 64th of a pixel, mb_qpx). The stage
    // boundary prevents FMA.
    vec4 vrot = vec4(0.0, 0.0, kind != 17 && !merged_liquid ? vec2(mb_qpx(a_rect.x, u_scale), mb_qpx(a_rect.y, u_scale)) : a_rect.xy * u_scale);
    float pw = 1.0;
    vec2 pq = vec2(0.0);
    if (kind == 17) {
      at = (vid == 0) ? a_rot.xy : ((vid == 1 || vid == 4) ? a_rot.zw : ((vid == 2 || vid == 3) ? a_rr.xy : a_rr.zw));
      pw = max((vid == 0) ? a_fade.x : ((vid == 1 || vid == 4) ? a_fade.y : ((vid == 2 || vid == 3) ? a_fade.z : a_fade.w)), 1e-4);
      float lpad = max(a_pad.y, 0.0);
      pq = vec2(-lpad, -lpad) + corner * (a_p.zw + 2.0 * lpad);
    } else if (a_rot.x != 0.0) {
      float c = cos(a_rot.x), s = sin(a_rot.x);
      vec2 d = pos - a_rot.yz;
      at = a_rot.yz + vec2(c * d.x - s * d.y, s * d.x + c * d.y);
      float k = a_rot.w > 0.5 ? 2.0 : 1.0;
      vrot = vec4(c * k, s * k, a_rot.yz);
    }
    vec2 rel = at - u_origin;
    vec2 ndc = vec2(rel.x / u_vp.x * 2.0 - 1.0, 1.0 - rel.y / u_vp.y * 2.0);
    vec4 rc = a_rc;
    vec4 orc = a_orc;
    bool off_clip = false;
    if (a_rot.x == 0.0 && kind != 17 && !merged_liquid) {
      vec2 p0 = a_rect.xy - grow;
      vec2 p1 = a_rect.xy + a_rect.zw + grow;
      vec2 qlo = min(p0, p1);
      vec2 qhi = max(p0, p1);
      // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 0.5 points at 1x and up)
      float ep = max(1.5, 0.5 * u_scale + 1.0) / max(u_scale, 1.0e-6);
      bool rc_pos = max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0;
      vec2 r_hi = max(a_rclip.zw, a_rclip.xy);
      if (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
          qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
          qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep ||
          (rc_pos && (qhi.x < a_rclip.x - ep || qlo.x > r_hi.x + ep || qhi.y < a_rclip.y - ep || qlo.y > r_hi.y + ep))) {
        off_clip = true;
      } else {
        if (rc_pos && !(kind == 4 && a_pad.z > 0.5) &&
            qlo.x >= a_rclip.x + ep && qlo.y >= a_rclip.y + ep &&
            qhi.x <= a_rclip.z - ep && qhi.y <= a_rclip.w - ep) {
          vec4 lim = rc * mix(vec4(1.75), vec4(1.25), step(vec4(1.0), a_rs)) + 1.0;
          if (!(qlo.x < a_rclip.x + lim.x && qlo.y < a_rclip.y + lim.x)) rc.x = 0.0;
          if (!(qhi.x > a_rclip.z - lim.y && qlo.y < a_rclip.y + lim.y)) rc.y = 0.0;
          if (!(qhi.x > a_rclip.z - lim.z && qhi.y > a_rclip.w - lim.z)) rc.z = 0.0;
          if (!(qlo.x < a_rclip.x + lim.w && qhi.y > a_rclip.w - lim.w)) rc.w = 0.0;
        }
        if (min(min(orc.x, orc.y), min(orc.z, orc.w)) >= 0.0 &&
            max(max(orc.x, orc.y), max(orc.z, orc.w)) > 0.0 &&
            qlo.x >= a_oclip.x + ep && qlo.y >= a_oclip.y + ep &&
            qhi.x <= a_oclip.z - ep && qhi.y <= a_oclip.w - ep) {
          vec4 olim = orc * mix(vec4(1.75), vec4(1.25), step(vec4(1.0), a_ors)) + 1.0;
          if (!(qlo.x < a_oclip.x + olim.x && qlo.y < a_oclip.y + olim.x)) orc.x = 0.0;
          if (!(qhi.x > a_oclip.z - olim.y && qlo.y < a_oclip.y + olim.y)) orc.y = 0.0;
          if (!(qhi.x > a_oclip.z - olim.z && qhi.y > a_oclip.w - olim.z)) orc.z = 0.0;
          if (!(qlo.x < a_oclip.x + olim.w && qhi.y > a_oclip.w - olim.w)) orc.w = 0.0;
        }
      }
    }
    gl_Position = off_clip ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(ndc * pw, 0.0, pw);
    v_rot = vrot;
    vec4 v_p = a_p;
    v_rect = a_rect; v_color = a_color; v_c2 = a_c2; v_clip = a_clip; v_pad = a_pad; v_rc = rc; v_rr = a_rr;${t}
    v_rclip = a_rclip;
    // (a glyph's or shape tile's p.x: how it is turned, for its texels taken whole where it is not;
    // for kind 1, preserve horizontal gradient flag a_p.x in v_p.w before overwriting v_p.x)
    if (kind == 1) v_p.w = a_p.x;
    if (kind == 1 || kind == 3 || kind == 7 || kind == 11) v_p.x = a_rot.x;
    if (kind == 4 && a_pad.z > 0.5) v_pad.x = a_rot.w;
    v_oclip = a_oclip; v_orc = orc;
    v_rs_ors = uvec4(packSnorm2x16(vec2(a_rs.x, a_ors.x)), packSnorm2x16(vec2(a_rs.y, a_ors.y)),
                     packSnorm2x16(vec2(a_rs.z, a_ors.z)), packSnorm2x16(vec2(a_rs.w, a_ors.w)));
    // Leave a varying slot for gl_FragCoord. Kinds are below 32, so adding the four
    // fade flags after the adaptive rewrite preserves even 6.25 exactly.
    float fade_mask = (a_fadex.y < 0.0 ? 1.0 : 0.0) + (a_fade.y < 0.0 ? 2.0 : 0.0)
                    + (a_fadex.w < 0.0 ? 4.0 : 0.0) + (a_fade.w < 0.0 ? 8.0 : 0.0);
    v_packed = v_p;
    v_packed.y += fade_mask * 32.0;
    if (kind == 17) {
      v_rr = a_fadex;
      v_ramp = vec4(pq, 0.0, 0.0);
    } else {
      vec2 cq = a_rot.w > 0.5 ? at : pos;
      v_ramp = vec4(a_fadex.y != 0.0 ? (cq.x - a_fadex.x) / abs(a_fadex.y) : 2.0, a_fade.y != 0.0 ? (cq.y - a_fade.x) / abs(a_fade.y) : 2.0,
        a_fadex.w != 0.0 ? (a_fadex.z - cq.x) / abs(a_fadex.w) : 2.0, a_fade.w != 0.0 ? (a_fade.z - cq.y) / abs(a_fade.w) : 2.0);
    }
  }`}const j_=`
  // corner.sl begin (scripts/chk corner-sl: not edited here)
  #define float2 vec2
  #define float4 vec4
  // smooth.pion's corners for the renderers; scripts/chk corner-sl makes corner_sl.h and web/host.js from it.
  //
  // How smooth a corner of radius r is where room is half its box's shorter side: 0 a circle's or a capsule's end, 1
  // superellipse(1.5) over r a quarter longer; between, as far as the room goes.
  float mb_smoothness(float r, float room) {
    return r <= 0.0 ? 0.0 : clamp((room - r) / (0.25 * r), 0.0, 1.0);
  }
  // How much of its curve a capsule's end has room for along a side of half ha.
  float mb_capsule_room(float ha, float rr) {
    return min((ha - rr) / (0.4 * rr), 1.0);
  }
  // A capsule's end as Apple draws one (smooth.pion capsule_ease): how much further in than the circle it lies, in r, u r
  // from the tip, k the share of the room the curve takes along the edge the box has (mb_capsule_room); an octic from the circle's height and
  // first three rates of change at 1 - 0.675 k to the edge's at 1 + 0.4 k, with k^2.5 t^4 (1 - t)^4: how much it bends
  // never jumps or turns at once.
  float mb_capsule_ease(float u, float k) {
    float u0 = 1.0 - 0.675 * k;
    float u1 = 1.0 + 0.4 * k;
    if (k <= 0.0 || u <= u0 || u >= u1) return 0.0;
    float h = u1 - u0;
    float t = (u - u0) / h;
    float t2 = t * t;
    float t3 = t2 * t;
    float t4 = t3 * t;
    float m = 1.0 - t;
    float m2 = m * m;
    float s = sqrt(u0 * (2.0 - u0));
    float v = 1.0 - u0;
    float s3 = s * s * s;
    float c0 = 1.0 - s;
    float c1 = -v / s * h;
    float c2 = h * h / s3;
    float c3 = -3.0 * v * h * h * h / (s3 * s * s);
    float w0 = 1.0 - t4 * (35.0 - 84.0 * t + 70.0 * t2 - 20.0 * t3);
    float w1 = t - t4 * (20.0 - 45.0 * t + 36.0 * t2 - 10.0 * t3);
    float w2 = (t2 - t4 * (10.0 - 20.0 * t + 15.0 * t2 - 4.0 * t3)) / 2.0;
    float w3 = (t3 - t4 * (4.0 - 6.0 * t + 4.0 * t2 - t3)) / 6.0;
    float eased = c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + k * k * sqrt(k) * t4 * m2 * m2;
    float circ = u < 1.0 ? 1.0 - sqrt(u * (2.0 - u)) : 0.0;
    return eased - circ;
  }
  #ifndef MB_CORNER_SCALARS
  // The signed distance of p (from a box's middle) from that box, hs its half sides, its corners r (at most the shorter
  // half) s smooth: |x|^n + |y|^n = R^n about each corner's centre, n from 2 to 2^1.5 and R from r to 1.25 r as s goes
  // from 0 to 1. 0 on the curve; off it, the curve's value over how fast it grows there (along its normal, to first
  // order). At s = 0 a round corner's, as before. Only within band of the curve is it worked out (two powers a pixel):
  // the curve lies between the circle of R and that of R 2^(1/2 - 1/n) (under 1.107 R), and further than band inside
  // the one or outside the other the round distance has its sign and is as far, which is all a cover, an edge band
  // wide or a shadow that blurred says of it. (mb_sd_corner below: this and a capsule's end easing into its edges.)
  float mb_corner_shape(float2 p, float2 hs, float r, float s, float band) {
    float R = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
    float2 q = abs(p) - hs + R;
    float2 m = max(q, 0.0);
    float l = length(m);
    if (s <= 0.0 || min(m.x, m.y) <= 0.0 || l <= R - band || l >= 1.107 * R + band) return l + min(max(q.x, q.y), 0.0) - R;
    float hi = max(m.x, m.y);
    float t = min(m.x, m.y) / hi;
    if (s >= 1.0) {
      // wholly smooth (nearly every corner): the two factors below as polynomials in t, no power (smooth.pion
      // smooth_a, smooth_b: within 2e-5 of them, a hundredth of a pixel over a radius of 200)
      float A = 1.0000098 + t * (-0.00106380035 + t * (0.0390446602 + t * (1.21491043 + t * (-1.49650831 + t * (1.90947795 + t * (-2.77580972 + t * (2.11536546 + t * -0.591224537)))))));
      float B = 1.00001404 + t * (-0.00136262193 + t * (0.039570688 + t * (0.648050719 + t * (-0.725922772 + t * (0.327888394 + t * (-0.914717465 + t * (1.13728689 + t * -0.403984265)))))));
      return hi * A - R * B;
    }
    float n = 2.0 + 0.8284271247461903 * s;
    float tn1 = pow(t, n - 1.0);
    float tn = tn1 * t;
    float u = pow(1.0 + tn, 1.0 / n);
    return (hi * u - R) * (1.0 + tn) / (u * sqrt(1.0 + tn1 * tn1));
  }
  // How much further out than the round corner's (rr) a point is once the corner eases into one of its box's edges:
  // along the point's coordinate that way and ha that half side, across and hc the other's (from the box's middle,
  // positive); as far as the corner has no room across, moved along the round corner's normal
  // (smooth.pion capsule_tail).
  float mb_capsule_tail(float along, float across, float ha, float hc, float rr) {
    float k = mb_capsule_room(ha, rr);
    float tight = 1.0 - mb_smoothness(rr, hc);
    if (k <= 0.0 || tight <= 0.0) return 0.0;
    float e = mb_capsule_ease((ha - along) / rr, k);
    if (e == 0.0) return 0.0;
    float qa = along - ha + rr;
    float qc = across - hc + rr;
    float ma = max(qa, 0.0);
    float mc = max(qc, 0.0);
    float l = sqrt(ma * ma + mc * mc);
    float n = l > 0.0 ? mc / l : (qc >= qa ? 1.0 : 0.0);
    return tight * e * rr * n;
  }
  // The signed distance of p (from a box's middle) from that box (mb_corner_shape's), a capsule's end easing into its
  // long edges.
  float mb_sd_corner(float2 p, float2 hs, float r, float s, float band) {
    if (s < 0.0) return mb_corner_shape(p, hs, r, 0.0, band);
    float d = mb_corner_shape(p, hs, r, s, band);
    float rr = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
    if (s >= 1.0 || rr <= 0.0) return d;
    float2 a = abs(p);
    return d + (1.0 - s) * (mb_capsule_tail(a.x, a.y, hs.x, hs.y, rr) + mb_capsule_tail(a.y, a.x, hs.y, hs.x, rr));
  }
  // Which of a box's corners' radii r (top left, top right, bottom right, bottom left: scene.pion 36-39) p (from its
  // middle) is drawn by: the one of its quarter's corner.
  float mb_corner_of(float2 p, float4 r) {
    return p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z);
  }
  // The signed distance of p from a clip (scene.pion 16-19 and 24-31, or its outer's 40-51): c its rect (x0 y0 x1 y1), r
  // its corners (top left, then clockwise; 0 square), s how smooth each is. A corner is the curve of the box whose corner
  // it is, where that box has it (its radius as that box drew it): drawn there whatever the clip's own size, so a band a
  // few points high sharing a frame's corner is cut by the frame's very curve, not by one flattened to its half height.
  // Each corner against its own corner point; the rect's edges straight.
  float mb_clip_corner(float2 p, float2 k, float2 inward, float2 hs, float r, float s, float band) {
    float R = r * (1.0 + 0.25 * max(s, 0.0));
    float2 hv = max(hs, float2(R, R));
    return mb_sd_corner(max(hv - (p - k) * inward, float2(0.0, 0.0)), hv, r, s, band);
  }
  float mb_sd_clip(float2 p, float4 c, float4 r, float4 s, float band) {
    float2 hs = max((c.zw - c.xy) * 0.5, float2(0.0, 0.0));
    float2 q = abs(p - (c.xy + hs)) - hs;
    float d = length(max(q, float2(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
    float2 tl = p - c.xy;
    float2 br = c.zw - p;
    if (r.x > 0.0) {
      float lx = r.x * (s.x < 0.0 ? 1.0 : (s.x >= 1.0 ? 1.25 : 1.75));
      if (tl.x < lx && tl.y < lx) d = max(d, mb_clip_corner(p, c.xy, float2(1.0, 1.0), hs, r.x, s.x, band));
    }
    if (r.y > 0.0) {
      float ly = r.y * (s.y < 0.0 ? 1.0 : (s.y >= 1.0 ? 1.25 : 1.75));
      if (br.x < ly && tl.y < ly) d = max(d, mb_clip_corner(p, c.zy, float2(-1.0, 1.0), hs, r.y, s.y, band));
    }
    if (r.z > 0.0) {
      float lz = r.z * (s.z < 0.0 ? 1.0 : (s.z >= 1.0 ? 1.25 : 1.75));
      if (br.x < lz && br.y < lz) d = max(d, mb_clip_corner(p, c.zw, float2(-1.0, -1.0), hs, r.z, s.z, band));
    }
    if (r.w > 0.0) {
      float lw = r.w * (s.w < 0.0 ? 1.0 : (s.w >= 1.0 ? 1.25 : 1.75));
      if (tl.x < lw && br.y < lw) d = max(d, mb_clip_corner(p, c.xw, float2(1.0, -1.0), hs, r.w, s.w, band));
    }
    return d;
  }
  // A box's own corners: r at most its shorter half, as smooth as its size has room for (band: mb_sd_corner's).
  // Negative r encodes a circular-arc corner of radius -r (View::circular_corners).
  float mb_sd_box(float2 p, float2 hs, float r, float band) {
    float room = min(hs.x, hs.y);
    if (r < 0.0) return mb_sd_corner(p, hs, min(-r, room), -1.0, band);
    float rr = min(r, room);
    return mb_sd_corner(p, hs, rr, mb_smoothness(rr, room), band);
  }
  #if defined(ONE_KIND) && (ONE_KIND < 0 || ONE_KIND == 2)
  // A shadow as Core Animation draws one (CALayer shadowRadius: a Gaussian blur of the shape, sigma its radius): the box
  // of half sides hs about p, its corners r, blurred by sigma; how much of it covers p, 0 \u2026 1. The blur across worked
  // out whole (erf); along, four samples of the Gaussian over where it is not nothing (Evan Wallace's rounded box shadow).
  float mb_erf(float x) {
    float s = sign(x);
    float a = abs(x);
    float t = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
    t = t * t;
    return s - s / (t * t);
  }
  float mb_shadow_row(float x, float y, float sigma, float r, float2 hs) {
    float delta = min(hs.y - r - abs(y), 0.0);
    float curved = hs.x - r + sqrt(max(0.0, r * r - delta * delta));
    float k = 0.7071067811865476 / sigma;
    return 0.5 * (mb_erf((x + curved) * k) - mb_erf((x - curved) * k));
  }
  float mb_shadow(float2 p, float2 hs, float r, float sigma) {
    float rr = min(abs(r), min(hs.x, hs.y));
    float lo = clamp(-3.0 * sigma, p.y - hs.y, p.y + hs.y);
    float hi = clamp(3.0 * sigma, p.y - hs.y, p.y + hs.y);
    float st = (hi - lo) / 4.0;
    float y = lo + st * 0.5;
    float v = 0.0;
    for (int i = 0; i < 4; i++) {
      float g = exp(-(y * y) / (2.0 * sigma * sigma)) / (2.5066282746310002 * sigma);
      v += mb_shadow_row(p.x, p.y - y, sigma, rr, hs) * g * st;
      y += st;
    }
    return v;
  }
  #endif
  #if defined(ONE_KIND) && (ONE_KIND < 0 || ONE_KIND == 18)
  // A convex quad or triangle (kind 18, packages/ui/src/shape.pion): vertices v0..v3 in clockwise order (Y-down),
  // local to the instance's rect; mask bits 0..3 enable analytic AA on exterior edges while interior shared
  // triangulation diagonals clip hard (d <= 0) with zero seam. On the interior side (d <= 0) analytic AA uses
  // distance to the edge segment [a, b] so an obtuse sliver triangle's exterior edge cannot fade pixels past its
  // endpoints, while the exterior side (d > 0) keeps perpendicular line distance so adjacent obtuse exterior edges
  // do not clip each other's outer AA fringe.
  float mb_quad_edge(float2 lp, float2 a, float2 b, int aa, float scale) {
    float2 e = b - a;
    float len = length(e);
    if (len < 1e-6) return 1.0;
    float2 p = lp - a;
    float d = dot(p, float2(e.y, -e.x)) / len;
    if (aa == 0) return d <= 0.0 ? 1.0 : 0.0;
    if (d <= 0.0) {
      float s = dot(p, e) / len;
      float dist = s < 0.0 ? length(p) : (s > len ? length(lp - b) : -d);
      return clamp(0.5 + dist * scale, 0.0, 1.0);
    }
    return clamp(0.5 - d * scale, 0.0, 1.0);
  }
  float mb_quad_cover(float2 lp, float2 v0, float2 v1, float2 v2, float2 v3, int mask, float scale) {
    float c = mb_quad_edge(lp, v0, v1, mask & 1, scale);
    c = min(c, mb_quad_edge(lp, v1, v2, mask & 2, scale));
    c = min(c, mb_quad_edge(lp, v2, v3, mask & 4, scale));
    c = min(c, mb_quad_edge(lp, v3, v0, mask & 8, scale));
    return c;
  }
  #endif
  #if defined(ONE_KIND) && (ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 1 || ONE_KIND == 2 || ONE_KIND == 4 || ONE_KIND == 5 || ONE_KIND == 6 || ONE_KIND == 11 || ONE_KIND == 13 || ONE_KIND == 16 || ONE_KIND == 20 || ONE_KIND == 21)
  // How far to move a smooth ground (glass's frost) at the pixel px (in pixels) before it is written to 8 bits a
  // channel, in steps of 1/255: Skia's ordered dither (GrDitherEffect, an 8x8 Bayer matrix by the pixel's place), never
  // half a step either way. Without it a slope of a few steps across a wide frost is written as flat bands, an edge where
  // each step is (contour lines); with it each pixel is the step above or below as often as the slope is near it, and
  // a value already on a step stays it.
  float mb_dither(float2 px) {
    int x = int(floor(px.x)) & 7;
    int y = (int(floor(px.y)) & 7) ^ x;
    int m = ((y & 1) << 5) | ((x & 1) << 4) | ((y & 2) << 2) | ((x & 2) << 1) | ((y & 4) >> 1) | ((x & 4) >> 2);
    return float(m) / 64.0 - 63.0 / 128.0;
  }
  #endif
  #endif
  // corner.sl end
  `,Qw=`
  // A contained blur extends the picture at its actual curved boundary, rather than cropping all four straight edges
  // to a corner's inset. Points already in the picture stay where they are. Near a curve, keep a little inside its
  // antialiased edge so the bilinear sample itself cannot bring in the background outside the clip.
  #ifndef MB_CONTAINED_LOOP
  #define MB_CONTAINED_LOOP
  #endif
  float mb_max4(float4 v) { return max(max(v.x, v.y), max(v.z, v.w)); }
  float mb_contained_rect_dist(float2 p, float4 c) {
    float2 hs = (c.zw - c.xy) * 0.5;
    float2 q = abs(p - c.xy - hs) - hs;
    return length(max(q, float2(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  }
  // The same clip as mb_sd_clip, traversed so a runtime shader compiler need only compile one corner's calculation.
  float mb_contained_clip_dist(float2 p, float4 c, float4 r, float4 s) {
    float2 hs = max((c.zw - c.xy) * 0.5, float2(0.0, 0.0));
    float2 q = abs(p - (c.xy + hs)) - hs;
    float d = length(max(q, float2(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
    MB_CONTAINED_LOOP for (int i = 0; i < 4; i++) {
      if (r[i] > 0.0) {
        float2 inward = float2(i == 0 || i == 3 ? 1.0 : -1.0, i < 2 ? 1.0 : -1.0);
        float2 corner = float2(inward.x > 0.0 ? c.x : c.z, inward.y > 0.0 ? c.y : c.w);
        d = max(d, mb_clip_corner(p, corner, inward, hs, r[i], s[i], 1e9));
      }
    }
    return d;
  }
  float mb_contained_dist(float2 p, float4 box, float4 rr, float4 clip, float4 rc, float4 rs,
                          float4 outer, float4 orc, float4 ors) {
    float2 hs = (box.zw - box.xy) * 0.5;
    float2 q = p - box.xy - hs;
    float d = max(mb_sd_box(q, hs, mb_corner_of(q, rr), 1e9), mb_contained_clip_dist(p, clip, rc, rs));
    if (mb_max4(orc) > 0.0) d = max(d, mb_contained_clip_dist(p, outer, orc, ors));
    return d;
  }
  // Skip the distance and search entirely along the straight parts of the edges and in the middle of the picture.
  bool mb_contained_corner(float2 p, float4 c, float4 r, float pad) {
    // A capsule's easing can reach two radii along its long edge.
    float4 ar = abs(r);
    float4 R = ar * 2.5 + float4(pad, pad, pad, pad);
    return (ar.x > 0.0 && p.x < c.x + R.x && p.y < c.y + R.x) ||
           (ar.y > 0.0 && p.x > c.z - R.y && p.y < c.y + R.y) ||
           (ar.z > 0.0 && p.x > c.z - R.z && p.y > c.w - R.z) ||
           (ar.w > 0.0 && p.x < c.x + R.w && p.y > c.w - R.w);
  }
  float2 mb_contained_point(float2 p, float4 box, float4 rr, float4 clip, float4 rc, float4 rs,
                            float4 outer, float4 orc, float4 ors, float pixel) {
    float pad = 1.5 * pixel;
    if (!mb_contained_corner(p, box, rr, pad) && !mb_contained_corner(p, clip, rc, pad) &&
        !mb_contained_corner(p, outer, orc, pad)) return p;
    float2 lo = max(box.xy, clip.xy), hi = min(box.zw, clip.zw);
    if (mb_max4(orc) > 0.0) { lo = max(lo, outer.xy); hi = min(hi, outer.zw); }
    float2 inside = (lo + hi) * 0.5;
    float2 outside = p;
    float id = 0.0, inset = 0.0;
    // One distance evaluation in the shader: check p, find an interior point, then bisect towards the edge twelve times.
    // A clip can leave only a corner of the box visible, so try each shape's centre clamped to the intersection too.
    MB_CONTAINED_LOOP for (int i = 0; i < 17; i++) {
      float2 probe = p;
      if (i == 1) probe = (lo + hi) * 0.5;
      else if (i == 2) probe = clamp((clip.xy + clip.zw) * 0.5, lo, hi);
      else if (i == 3) probe = clamp((box.xy + box.zw) * 0.5, lo, hi);
      else if (i == 4) probe = mb_max4(orc) > 0.0 ? clamp((outer.xy + outer.zw) * 0.5, lo, hi) : inside;
      else if (i > 4) probe = (outside + inside) * 0.5;
      float d = mb_contained_dist(probe, box, rr, clip, rc, rs, outer, orc, ors);
      if (i == 0) {
        if (d <= -pad) return p;
        // Near a straight edge, the original pixel is already picture even in the antialiasing band.
        float straight = max(mb_contained_rect_dist(p, box), mb_contained_rect_dist(p, clip));
        if (mb_max4(orc) > 0.0) straight = max(straight, mb_contained_rect_dist(p, outer));
        if (d <= straight + 0.001 * pixel) return p;
      } else if (i <= 4) {
        if (i == 1 || d < id) { inside = probe; id = d; }
        if (i == 4) {
          if (id >= 0.0) return p;
          inset = min(pad, -id * 0.5);
        }
      } else if (d > -inset) outside = probe;
      else inside = probe;
    }
    return inside;
  }
  `,$_=`
  float mb_srgb_to_lin(float c) {
    return c <= 0.04045 ? (c / 12.92) : pow(max((c + 0.055) / 1.055, 0.0), 2.4);
  }
  float mb_wcag_luma(vec3 c) {
    return 0.2126 * mb_srgb_to_lin(c.r) + 0.7152 * mb_srgb_to_lin(c.g) + 0.0722 * mb_srgb_to_lin(c.b);
  }
  // (the trimmed mean of what is behind box c \xB1 h, and the least and most of it, each but the one most apart)
  vec3 mb_backdrop_wcag_range(vec2 c, vec2 h) {
    float sum = 0.0;
    float mx1 = -1.0, mx2 = -1.0;
    float mn1 = 2.0, mn2 = 2.0;
    for (int iy = -1; iy <= 1; iy++) {
      float py = c.y + float(iy) * (h.y * 0.60);
      for (int ix = -2; ix <= 2; ix++) {
        float px = c.x + float(ix) * (h.x * 0.38);
        float y = mb_wcag_luma(backdrop(vec2(px, py)));
        sum += y;
        if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
        if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
      }
    }
    return vec3((sum - mx1 - mx2 - mn1 - mn2) / 11.0, mn2, mx2);
  }
  float mb_backdrop_wcag_luma_rect(vec2 c, vec2 h) {
    return mb_backdrop_wcag_range(c, h).x;
  }
  float mb_lin_to_srgb(float y) {
    y = clamp(y, 0.0, 1.0);
    return y <= 0.0031308 ? (12.92 * y) : (1.055 * pow(max(y, 0.0), 1.0 / 2.4) - 0.055);
  }
  vec2 mb_bare_half(float v) {
    float w = floor(v / 4096.0);
    return vec2(w, v - w * 4096.0);
  }
  vec3 mb_bare_ink_for(vec3 rgb, float Lbg) {
    float ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
    if (ch > 0.08) return rgb;
    float origL = luma(rgb);
    float origY = mb_wcag_luma(rgb);
    float target = 4.65;
    float out_c;
    if (Lbg >= 0.1792) {
      float pref = origL < 0.5 ? origL : clamp(1.0 - origL, 0.02, 0.45);
      float y_pref = origL < 0.5 ? origY : mb_srgb_to_lin(pref);
      float y_max = max(0.0, (Lbg + 0.05) / target - 0.05);
      if (origL < 0.5 && origY <= y_max) return rgb;
      out_c = mb_lin_to_srgb(min(y_pref, y_max));
    } else {
      float pref = origL >= 0.5 ? origL : clamp(1.06 - origL, 0.55, 0.98);
      float y_pref = origL >= 0.5 ? origY : mb_srgb_to_lin(pref);
      float y_min = min(1.0, target * (Lbg + 0.05) - 0.05);
      if (origL >= 0.5 && origY >= y_min) return rgb;
      out_c = mb_lin_to_srgb(max(y_pref, y_min));
    }
    return vec3(out_c);
  }
  // (the ink bare words of ink rgb take over r, what is behind them: one ink by the trimmed mean r.x)
  vec3 mb_bare_ink_pick(vec3 rgb, vec3 r) {
    return mb_bare_ink_for(rgb, r.x);
  }
`,Jw=`
  uniform highp sampler2D u_bd;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform float u_through;
  uniform highp sampler2D u_ad;
  uniform vec4 u_ad_box[16];
  uniform int u_ad_n;
  uniform int u_ad_cur;
  uniform highp sampler2D u_veil;
  vec4 backdrop4(vec2 p) {
    return textureLod(u_bd, clamp(p * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw), 0.0);
  }
  vec3 backdrop(vec2 p) {
    return backdrop4(p).rgb;
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_ink_luma(vec3 c) { return dot(c * c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_backdrop_luma_rect(vec2 c, vec2 h, float hole_y) {
    float sum = 0.0;
    float mx1 = -1.0, mx2 = -1.0;
    float mn1 = 2.0, mn2 = 2.0;
    for (int iy = -1; iy <= 1; iy++) {
      float py = c.y + float(iy) * (h.y * 0.60);
      for (int ix = -2; ix <= 2; ix++) {
        float px = c.x + float(ix) * (h.x * 0.38);
        vec4 smp = backdrop4(vec2(px, py));
        float a = (u_through > 0.5) ? clamp(smp.a, 0.0, 1.0) : 1.0;
        float y = mb_ink_luma(clamp(smp.rgb + vec3((1.0 - a) * hole_y), 0.0, 1.0));
        sum += y;
        if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
        if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
      }
    }
    return (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
  }
  float mb_unpack16(vec2 rg) {
    float hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
    float lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
    return (hi * 256.0 + lo) / 65535.0;
  }
  vec4 ad_sample_ink(vec2 ac, vec2 self_c, float fallback_r, bool prefer_dark) {
    if (u_ad_n > 0) {
      int best = -1, best_score = -1;
      float best_d = 1e9;
      vec4 best_px = vec4(0.0);
      for (int i = 0; i < 16; i++) {
        if (i >= u_ad_n) break;
        vec4 box = u_ad_box[i];
        float d = length(ac - box.xy);
        if (d <= 2.0) {
          vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
          int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
          bool slot_dark = (code >= 48 && code <= 95);
          bool in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
          bool in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
          bool in_cur = ((u_ad_cur & (1 << i)) != 0);
          int score = (in_strict ? 8 : (in_box ? 4 : 0)) + (in_cur ? 2 : 0) + (slot_dark == prefer_dark ? 1 : 0);
          if (score > best_score || (score == best_score && d < best_d)) {
            best = i; best_score = score; best_d = d; best_px = px;
          }
        }
      }
      if (best < 0) {
        best_score = -1;
        best_d = 1e9;
        for (int i = 0; i < 16; i++) {
          if (i >= u_ad_n) break;
          vec4 box = u_ad_box[i];
          vec2 diff = abs(ac - box.xy);
          if (diff.x <= box.z + 2.0 && diff.y <= box.w + 2.0) {
            float d = length(diff);
            vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
            int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
            bool slot_dark = (code >= 48 && code <= 95);
            bool in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
            bool in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
            bool in_cur = ((u_ad_cur & (1 << i)) != 0);
            int score = (in_strict ? 8 : (in_box ? 4 : 0)) + (in_cur ? 2 : 0) + (slot_dark == prefer_dark ? 1 : 0);
            if (score > best_score || (score == best_score && d < best_d)) {
              best = i; best_score = score; best_d = d; best_px = px;
            }
          }
        }
      }
      if (best >= 0) {
        return vec4(mb_unpack16(best_px.rg), best_px.a, best_px.b, 1.0);
      }
    }
    float bgL = mb_backdrop_luma_rect(ac, vec2(max(fallback_r, 1.0)), prefer_dark ? 0.0 : 1.0);
    float fbLatch = prefer_dark ? (64.0 / 255.0) : 0.0;
    return vec4(1.0 - smoothstep(0.06, 0.34, bgL), bgL, fbLatch, 0.0);
  }
  vec3 mb_adaptive_ink_at(vec3 rgb, vec2 ac, float fallback_r, vec4 rect) {
    float ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
    float origL = luma(rgb);
    if (ch > 0.08) return rgb;
    vec4 cap = ad_sample_ink(ac, rect.xy + rect.zw * 0.5, fallback_r, origL >= 0.5);
    float capsuleDarkT = cap.x;
    float capsuleBgL = cap.y;
    float capsuleLatch = cap.z;
    if (origL >= 0.5) {
      if (cap.w < 0.5) return rgb;
      int code = int(floor(clamp(capsuleLatch, 0.0, 1.0) * 255.0 + 0.5));
      if (code < 48 || code > 95) return rgb;
      float liftW = smoothstep(0.03, 0.08, capsuleBgL);
      return mix(rgb, max(rgb, vec3(0.95)), liftW);
    }
    int code = int(floor(clamp(capsuleLatch, 0.0, 1.0) * 255.0 + 0.5));
    if (code >= 160) {
      float inkT = smoothstep(0.0, 1.0, capsuleDarkT);
      float lightL = clamp(1.06 - origL, 0.68, 0.98);
      return mix(rgb, vec3(lightL), inkT);
    }
    if (origL > 0.16) {
      float darkT = smoothstep(0.0, 1.0, capsuleDarkT);
      return mix(rgb, min(rgb, vec3(0.20)), darkT);
    }
    return rgb;
  }
  ${$_}
  vec3 mb_bare_adaptive_ink_at(vec3 rgb, vec2 ac, vec2 h) {
    return mb_bare_ink_pick(rgb, mb_backdrop_wcag_range(ac, max(h, vec2(1.0))));
  }
  // (bare words' ink, their box ac \xB1 h: between their ink on the light side of grey and on the dark side as their state
  // says (st.g, eased over time: VEIL_FS), or picked now where they have none)
  vec3 mb_bare_ink_held(vec3 rgb, vec2 ac, vec2 h, vec4 st) {
    if (st.a < 0.5) return mb_bare_adaptive_ink_at(rgb, ac, h);
    float bg = mb_backdrop_wcag_luma_rect(ac, max(h, vec2(1.0)));
    return mix(mb_bare_ink_for(rgb, min(bg, 0.1791)), mb_bare_ink_for(rgb, max(bg, 0.1792)), st.g);
  }
  // (the state of bare words whose slot the host put in p.z, as -(slot + 1); none: a = 0)
  vec4 mb_bare_state(float pz) {
    return pz < 0.0 ? texelFetch(u_veil, ivec2(int(-pz + 0.5) - 1, 0), 0) : vec4(0.0);
  }
  vec2 ad_sample(vec2 ac, float fallback_r, bool is_dark_glass, float tint_a) {
    if (u_ad_n > 0) {
      int best = -1;
      float best_d = 1e9;
      vec4 best_px = vec4(0.0);
      for (int i = 0; i < 16; i++) {
        if (i >= u_ad_n) break;
        float d = length(ac - u_ad_box[i].xy);
        if (d <= 2.0 && d < best_d) {
          vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
          int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
          bool slot_dark = (code >= 48 && code <= 95);
          if (slot_dark != is_dark_glass) continue;
          best = i; best_d = d; best_px = px;
        }
      }
      if (best < 0) {
        best_d = 1e9;
        for (int i = 0; i < 16; i++) {
          if (i >= u_ad_n) break;
          vec2 diff = abs(ac - u_ad_box[i].xy);
          if (diff.x <= u_ad_box[i].z + 2.0 && diff.y <= u_ad_box[i].w + 2.0) {
            float d = length(diff);
            if (d < best_d) {
              vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
              int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
              bool slot_dark = (code >= 48 && code <= 95);
              if (slot_dark != is_dark_glass) continue;
              best = i; best_d = d; best_px = px;
            }
          }
        }
      }
      if (best >= 0) {
        return vec2(mb_unpack16(best_px.rg), 1.0);
      }
    }
    float bgL = mb_backdrop_luma_rect(ac, vec2(max(fallback_r, 1.0)), is_dark_glass ? 0.0 : 1.0);
    float baseDens = mix(0.404, tint_a, smoothstep(0.405, 0.46, tint_a));
    float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
    if (is_dark_glass) return vec2(smoothstep(0.08, 0.42, bgL) * (1.0 - extra), 0.0);
    float c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
    float effBgL = c_eq * c_eq;
    return vec2((1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra), 0.0);
  }`,Q_=`#version 300 es
${Y_(Jw,`
    if (vid % 3 != 1) {
      if (kind == 7) {
        // inked by how light what is under its glass is, looked at round the glass's middle and locally
        // (bare, slot 23 below 0: one ink for the whole text, from its own box, held over time as its state says)
        v_color.rgb = a_pad.w < 0.0 ? mb_bare_ink_held(a_color.rgb, a_pad.yz, mb_bare_half(-a_pad.w), mb_bare_state(a_p.z))
                                    : mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect);
      } else if (kind == 10 || kind == 11 || kind == 18) {
        // (bare: inked by what is behind the line's or the shape's own middle (a shape's offset in p.zw), one ink for all of it)
        if (a_pad.w > 0.0) v_color.rgb = mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect);
        else if (a_pad.w < 0.0)
          v_color.rgb = mb_bare_adaptive_ink_at(a_color.rgb, a_rect.xy + a_rect.zw * 0.5 + ((kind == 11 || kind == 18) ? a_p.zw : vec2(0.0)),
                                                vec2(max(-a_pad.w * 0.5, 1.0)));
      } else if (kind == 0 && a_pad.w < 0.0 && !tail_05) {
        vec4 col = a_color;
        float ch = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
        vec4 cap = ad_sample_ink(a_pad.yz, a_rect.xy + a_rect.zw * 0.5, -a_pad.w * 0.5, false);
        int code = int(floor(clamp(cap.z, 0.0, 1.0) * 255.0 + 0.5));
        float darkT = (code >= 160) ? cap.x : 0.0;
        if (ch <= 0.08 && luma(col.rgb) < 0.5) {
          col.rgb = mix(col.rgb, vec3(1.0), darkT);
          col.a = mix(col.a, (col.a >= 0.75) ? col.a : min(col.a * 1.45, 0.28), darkT);
        } else if (ch > 0.08 && luma(col.rgb) < 0.35) {
          col.rgb = mix(col.rgb, min(col.rgb * 1.65 + vec3(0.28, 0.20, 0.18), vec3(1.0)), darkT);
          col.a = mix(col.a, (col.a >= 0.75) ? col.a : min(col.a * 1.45, 0.36), darkT);
        }
        v_color = col;
      } else if (kind == 6 && a_c2.z < -0.5) {
        if (smoothstep(0.105, 0.305, a_color.a) > 0.0) {
          bool is_dark_v = (luma(a_color.rgb) < 0.35);
          bool merged_v = (a_pad.w > 0.0);
          vec2 ac = merged_v ? ((u_gb.xy + u_gb.zw) * 0.5) : (a_rect.xy + a_rect.zw * 0.5);
          float ar = (merged_v ? max(min(u_gb.z - u_gb.x, u_gb.w - u_gb.y) * 0.5, 1.0) : max(min(a_rect.z, a_rect.w) * 0.5, 1.0)) * 0.5;
          vec2 ad = ad_sample(ac, ar, is_dark_v, a_color.a);
          v_pad.x = ad.x;
          v_p.y = 6.0 + ad.y * 0.25;
        }
      }
    }`)}`;function Zw(e){return e===nc||e===oa?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function eE(e){if(e===null)return V_;if(e===-1)return Q_;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+Q_.slice(t.length)}function J_(e){return e===0||e===7||e===11}function tE(e,t,r=!1){const i=`#version 300 es
`,o=t?J_(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",a=r?`#define MB_COMPACT 1
`:"";return i+"#define ONE_KIND "+e+`
`+o+a+rE.slice(i.length)}const rE=`#version 300 es
  precision highp float;
  precision highp int;
  #ifndef ONE_KIND
  #define ONE_KIND -1
  #endif
  // Liquid glass compile-time specialization:
  //   ONE_KIND 6  : merged liquid group (sd_group, no single shape, no droplet, no bubble tail)
  //   ONE_KIND 20 : regular single liquid glass (col.a > 0.106, no bubble tail, no droplet, no clear branch)
  //   ONE_KIND 21 : clear / droplet single liquid glass (col.a <= 0.104, no bubble tail, no regular glass branches)
  //   ONE_KIND 13 : full single liquid glass (bubble-tail liquid glass & full single-shape parity)
  #if ONE_KIND < 0 || ONE_KIND == 6 || ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21
  #define MB_HAS_LIQUID 1
  #else
  #define MB_HAS_LIQUID 0
  #endif
  #if ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21
  #define MB_SINGLE_LIQUID 1
  #else
  #define MB_SINGLE_LIQUID 0
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 13 || ONE_KIND == 21
  #define MB_HAS_DROPLET 1
  #else
  #define MB_HAS_DROPLET 0
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5 || ONE_KIND == 13
  #define MB_HAS_BUBBLE 1
  #else
  #define MB_HAS_BUBBLE 0
  #endif
  #if ONE_KIND != 21
  #define MB_HAS_REG_LIQUID 1
  #else
  #define MB_HAS_REG_LIQUID 0
  #endif
  #if ONE_KIND != 20
  #define MB_HAS_CLEAR_LIQUID 1
  #else
  #define MB_HAS_CLEAR_LIQUID 0
  #endif
  flat in vec4 v_rot;
  flat in vec4 v_rect; flat in vec4 v_packed; flat in vec4 v_color; flat in vec4 v_c2; flat in vec4 v_clip; flat in vec4 v_pad;
  flat in vec4 v_rc; flat in vec4 v_rr; flat in vec4 v_oclip; flat in vec4 v_orc;
  flat in uvec4 v_rs_ors;
  flat in vec4 v_rclip;
  in vec4 v_ramp;
  vec4 v_p;
  // (v_rs_ors taken apart: main)
  vec4 v_rs;
  vec4 v_ors;
  uniform float u_scale;
  uniform float u_top;
  uniform bool u_blur_layer;
  uniform float u_gamut;
  uniform vec2 u_origin;
  // the glyphs' atlas: an array of pages 4096 square (a glyph on page p is p pages down: H.atlasPages)
  uniform highp sampler2DArray u_atlas;
  uniform sampler2D u_img;
  uniform int u_img_mips;
  // glass (packages/ui/src/glass.pion): the blurred copy under it and where a point is in it (uv = p * u_map.xy + u_map.zw, kept
  // in u_uvc), a liquid group's shapes and corners, how many
  uniform highp sampler2D u_bd;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  // a liquid group's bounds (as the vertex shader has them)
  uniform vec4 u_gb;
  uniform vec4 u_shape[8];
  uniform vec4 u_rad[8];
  uniform int u_n;
  uniform float u_through;
  uniform vec2 u_glight;
  uniform highp sampler2D u_ad;
  uniform vec4 u_ad_box[16];
  uniform int u_ad_n;
  out vec4 o;
  vec3 mb_luma_weights(float gf) { return (int(gf + 0.5) & 1) != 0 ? vec3(0.2289746, 0.6917385, 0.0792869) : vec3(0.2126, 0.7152, 0.0722); }
  float mb_srgb_to_lin_1(float v) { return v <= 0.04045 ? v / 12.92 : pow(max((v + 0.055) / 1.055, 0.0), 2.4); }
  float mb_lin_to_srgb_1(float v) { float x = clamp(v, 0.0, 1.0); return x <= 0.0031308 ? x * 12.92 : 1.055 * pow(x, 1.0 / 2.4) - 0.055; }
  vec3 mb_srgb_to_p3(vec3 c) {
    vec3 l = vec3(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
    vec3 p = vec3(0.8224619687 * l.r + 0.1775380313 * l.g, 0.0331941989 * l.r + 0.9668058011 * l.g, 0.0170826307 * l.r + 0.0723974407 * l.g + 0.9105199286 * l.b);
    return vec3(mb_lin_to_srgb_1(p.r), mb_lin_to_srgb_1(p.g), mb_lin_to_srgb_1(p.b));
  }
  vec4 mb_srgb_premul_to_p3(vec4 p) {
    if (p.a <= 1e-5) return p;
    vec3 unp = clamp(p.rgb / p.a, 0.0, 1.0);
    return vec4(mb_srgb_to_p3(unp) * p.a, p.a);
  }
  vec3 mb_p3_to_srgb(vec3 c) {
    vec3 l = vec3(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
    vec3 s = vec3(1.2249401763 * l.r - 0.2249401763 * l.g, -0.0420569547 * l.r + 1.0420569547 * l.g, -0.0196375546 * l.r - 0.0786360456 * l.g + 1.0982736002 * l.b);
    return vec3(mb_lin_to_srgb_1(s.r), mb_lin_to_srgb_1(s.g), mb_lin_to_srgb_1(s.b));
  }
  vec4 mb_p3_premul_to_srgb(vec4 p) {
    if (p.a <= 1e-5) return p;
    vec3 unp = clamp(p.rgb / p.a, 0.0, 1.0);
    return vec4(mb_p3_to_srgb(unp) * p.a, p.a);
  }
  vec4 mb_convert_ext_tex(vec4 pic, float gf_f) {
    int gf = int(gf_f + 0.5);
    if ((gf & 2) != 0) return mb_p3_premul_to_srgb(pic);
    if ((gf & 4) != 0) return mb_srgb_premul_to_p3(pic);
    return pic;
  }
  ${j_}
  #if ONE_KIND == 4
  float mb_cr(float x) {
    x = abs(x);
    if (x >= 2.0) return 0.0;
    if (x < 1.0) return (1.5 * x - 2.5) * x * x + 1.0;
    return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
  }
  void mb_cr5(float tc, float inv_sz, float s, out float u[5], out float w[5]) {
    float c = floor(tc), f = tc - c, is = 1.0 / s;
    float k0 = mb_cr((-3.0 - f) * is), k1 = mb_cr((-2.0 - f) * is);
    float k2 = mb_cr((-1.0 - f) * is), k3 = mb_cr(( 0.0 - f) * is);
    float k4 = mb_cr(( 1.0 - f) * is), k5 = mb_cr(( 2.0 - f) * is);
    float k6 = mb_cr(( 3.0 - f) * is), k7 = mb_cr(( 4.0 - f) * is);
    float wA = k0 + k1, wC = k3 + k4, wE = k6 + k7;
    float sum = wA + k2 + wC + k5 + wE;
    float norm = sum > 1e-6 ? 1.0 / sum : 1.0;
    u[0] = (c - 2.5 + (wA < -1e-6 ? k1 / wA : 0.0)) * inv_sz;
    u[1] = (c - 0.5) * inv_sz;
    u[2] = (c + 0.5 + (wC >  1e-6 ? k4 / wC : 0.0)) * inv_sz;
    u[3] = (c + 2.5) * inv_sz;
    u[4] = (c + 3.5 + (wE < -1e-6 ? k7 / wE : 0.0)) * inv_sz;
    w[0] = wA * norm; w[1] = k2 * norm; w[2] = wC * norm; w[3] = k5 * norm; w[4] = wE * norm;
  }
  vec4 mb_sample_pic(vec2 uv, vec2 dudx, vec2 dudy) {
    vec2 sz = vec2(textureSize(u_img, 0));
    vec2 rate = vec2(length(dudx * sz), length(dudy * sz));
    if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005)
      return textureLod(u_img, uv, 0.0);
    if (max(rate.x, rate.y) <= 1.005) {
      vec2 pos = uv * sz - 0.5;
      vec2 tc = floor(pos), f = pos - tc;
      vec2 f2 = f * f, f3 = f2 * f;
      vec2 w0 = -0.5 * f3 + f2 - 0.5 * f;
      vec2 w1 =  1.5 * f3 - 2.5 * f2 + 1.0;
      vec2 w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
      vec2 w3 =  0.5 * f3 - 0.5 * f2;
      vec2 w12 = w1 + w2;
      vec2 t0 = (tc - 0.5) / sz;
      vec2 t12 = (tc + 0.5 + w2 / w12) / sz;
      vec2 t3 = (tc + 2.5) / sz;
      vec4 c =
        (textureLod(u_img, vec2(t0.x,  t0.y),  0.0) * w0.x  +
         textureLod(u_img, vec2(t12.x, t0.y),  0.0) * w12.x +
         textureLod(u_img, vec2(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
        (textureLod(u_img, vec2(t0.x,  t12.y), 0.0) * w0.x  +
         textureLod(u_img, vec2(t12.x, t12.y), 0.0) * w12.x +
         textureLod(u_img, vec2(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
        (textureLod(u_img, vec2(t0.x,  t3.y),  0.0) * w0.x  +
         textureLod(u_img, vec2(t12.x, t3.y),  0.0) * w12.x +
         textureLod(u_img, vec2(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
      c.a = clamp(c.a, 0.0, 1.0);
      c.rgb = clamp(c.rgb, 0.0, c.a);
      return c;
    }
    float rmin = min(rate.x, rate.y);
    int mips = max(u_img_mips, 1);
    int L = (mips > 1 && rmin > 2.0) ? min(int(max(0.0, ceil(log2(rmin)) - 1.0)), mips - 1) : 0;
    vec2 msz = vec2(textureSize(u_img, L));
    vec2 s = vec2(length(dudx * msz), length(dudy * msz));
    if (max(s.x, s.y) > 2.05) return textureGrad(u_img, uv, dudx, dudy);
    float ux[5], wx[5], uy[5], wy[5];
    mb_cr5(uv.x * msz.x - 0.5, 1.0 / msz.x, max(s.x, 1.0), ux, wx);
    mb_cr5(uv.y * msz.y - 0.5, 1.0 / msz.y, max(s.y, 1.0), uy, wy);
    vec4 c = vec4(0.0);
    float lv = float(L);
    for (int j = 0; j < 5; j++) {
      vec4 row = vec4(0.0);
      for (int i = 0; i < 5; i++)
        row += textureLod(u_img, vec2(ux[i], uy[j]), lv) * wx[i];
      c += row * wy[j];
    }
    c.a = clamp(c.a, 0.0, 1.0);
    c.rgb = clamp(c.rgb, 0.0, c.a);
    return c;
  }
  #elif ONE_KIND < 0
  vec4 mb_sample_pic(vec2 uv, vec2 dudx, vec2 dudy) {
    return textureGrad(u_img, uv, dudx, dudy);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5 || ONE_KIND == 8 || MB_HAS_LIQUID
  float sd_rr(vec2 p, vec4 r, vec4 rad) {
    vec2 hs = r.zw * 0.5;
    return mb_sd_box(p - r.xy - hs, hs, mb_corner_of(p - r.xy - hs, rad), 1e9);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5
  // a notch cut into the top edge (scene.pion 21-23): a circle about the top's middle (pad.y below it, pad.z its
  // radius), met by the edge through fillets (pad.w): the rounded intersection with what is outside the circle
  float notch_cut(float d, vec2 p, vec4 r, vec4 pad) {
    if (pad.z <= 0.0) return d;
    float b = pad.z - length(p - vec2(r.x + r.z * 0.5, r.y + pad.y));
    float f = max(pad.w, 0.0);
    vec2 u = max(vec2(f + d, f + b), 0.0);
    return min(-f, max(d, b)) + length(u);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 2 || ONE_KIND == 5 || ONE_KIND == 13
  vec2 mb_unpack_pair(float pv) {
    float p = floor(pv + 0.5);
    float hi = floor(p / 2048.0);
    return vec2(hi / 2047.0, (p - hi * 2048.0) / 2047.0);
  }
  float mb_prog_bezier(float r, vec4 cb) {
    float x = 1.0 - clamp(r, 0.0, 1.0);
    if (x <= 0.0) return 1.0;
    if (x >= 1.0) return 0.0;
    float ax = 3.0 * cb.x - 3.0 * cb.z + 1.0;
    float bx = 3.0 * cb.z - 6.0 * cb.x;
    float cx = 3.0 * cb.x;
    float lo = 0.0, hi = 1.0, t = x, step = 1.0;
    for (int i = 0; i < 24; i++) {
      float fx = ((ax * t + bx) * t + cx) * t - x;
      if (fx == 0.0) break;
      if (fx < 0.0) lo = t; else hi = t;
      if (hi - lo <= 2e-6) { t = 0.5 * (lo + hi); break; }
      float dx = (3.0 * ax * t + 2.0 * bx) * t + cx;
      if (dx > 1e-6 && abs(2.0 * fx) < step * dx) {
        float dt = fx / dx;
        float nt = t - dt;
        if (nt > lo && nt < hi) {
          if (abs(dt) <= 2e-6 && dx > 0.02) { t = nt; break; }
          step = abs(dt);
          t = nt;
          continue;
        }
      }
      step = 0.5 * (hi - lo);
      t = 0.5 * (lo + hi);
    }
    float u = 1.0 - t;
    float y = 3.0 * u * u * t * cb.y + 3.0 * u * t * t * cb.w + t * t * t;
    return clamp(1.0 - y, 0.0, 1.0);
  }
  float sd_popover_arrow(vec2 p, vec4 r, vec4 rad, float pad_w) {
    vec2 hs0 = r.zw * 0.5;
    float d_box = mb_sd_box(p - r.xy - hs0, hs0, mb_corner_of(p - r.xy - hs0, rad), 1e9);
    float code = -pad_w - 3.0;
    int side = int(floor(code / 4096.0));
    float off = (code - float(side) * 4096.0) * 0.5;
    float edge_len = (side < 2) ? r.z : r.w;
    float cross_len = (side < 2) ? r.w : r.z;
    float r_a = (side == 0) ? rad.x : ((side == 1) ? rad.w : ((side == 2) ? rad.x : rad.y));
    float r_b = (side == 0) ? rad.y : ((side == 1) ? rad.z : ((side == 2) ? rad.w : rad.z));
    float min_off = min(edge_len * 0.5, max(abs(r_a), 4.0) + 14.0);
    float max_off = max(edge_len * 0.5, edge_len - max(abs(r_b), 4.0) - 14.0);
    off = clamp(off, min_off, max_off);
    vec2 q;
    if (side == 0) q = vec2(p.x - (r.x + off), p.y - r.y);
    else if (side == 1) q = vec2(p.x - (r.x + off), (r.y + r.w) - p.y);
    else if (side == 2) q = vec2(p.y - (r.y + off), p.x - r.x);
    else q = vec2(p.y - (r.y + off), (r.x + r.z) - p.x);
    float edge_margin = min(off, edge_len - off);
    float base_y = min(min(22.0, cross_len * 0.5), max(2.0, edge_margin - 15.0));
    float apex_y = -7.5;
    float tip_r = 2.5;
    float half_b = base_y - apex_y;
    vec2 u = vec2(abs(q.x), q.y);
    vec2 v = u - vec2(0.0, apex_y);
    vec2 e = vec2(half_b, half_b);
    float t = clamp(dot(v, e) / max(dot(e, e), 1e-6), 0.0, 1.0);
    vec2 w1 = v - e * t;
    vec2 w2 = vec2(max(u.x - half_b, 0.0), u.y - base_y);
    float d2 = min(dot(w1, w1), dot(w2, w2));
    float s_in = max((v.x - v.y) * 0.70710678, u.y - base_y);
    float d_tri = (s_in < 0.0 ? -sqrt(d2) : sqrt(d2)) - tip_r;
    float h_sm = max(4.0 - abs(d_box - d_tri), 0.0) * 0.25;
    return min(d_box, d_tri) - h_sm * h_sm;
  }
  #endif
  #if MB_HAS_BUBBLE
  vec2 mb_cbez_dw(vec2 q, vec2 p0, vec2 p1, vec2 p2, vec2 p3, int n) {
    vec2 a = p0;
    float d2 = 1e20;
    float w = 0.0;
    float inv_n = 1.0 / float(n);
    for (int i = 1; i <= 12; i++) {
      if (i > n) break;
      float t = float(i) * inv_n;
      float m = 1.0 - t;
      float m2 = m * m, t2 = t * t;
      vec2 b = (m2 * m) * p0 + (3.0 * m2 * t) * p1 + (3.0 * m * t2) * p2 + (t2 * t) * p3;
      vec2 pa = q - a, ba = b - a;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
      vec2 diff = pa - ba * h;
      d2 = min(d2, dot(diff, diff));
      if ((a.y > q.y) != (b.y > q.y)) {
        if (q.x < a.x + (q.y - a.y) * (b.x - a.x) / (b.y - a.y)) w = 1.0 - w;
      }
      a = b;
    }
    return vec2(d2, w);
  }
  float sd_bubble_shape(vec2 p, vec4 r, vec4 rad, float pad_w) {
    if (r.z <= 0.0 || r.w <= 0.0) return 1e6;
    if (pad_w > -0.5) {
      vec2 hs0 = r.zw * 0.5;
      return mb_sd_box(p - r.xy - hs0, hs0, mb_corner_of(p - r.xy - hs0, rad), 1e9);
    }
    if (pad_w <= -2.5) {
      return sd_popover_arrow(p, r, rad, pad_w);
    }
    float tail_side = (pad_w > -1.5) ? 1.0 : -1.0;
    float w = r.z, h = r.w;
    vec2 lp = vec2(tail_side > 0.0 ? (p.x - r.x) : (r.x + w - p.x), p.y - r.y);
    float tl = tail_side > 0.0 ? rad.x : rad.y;
    float tr = tail_side > 0.0 ? rad.y : rad.x;
    float bl = tail_side > 0.0 ? rad.w : rad.z;
    vec2 hs = vec2(w * 0.5, h * 0.5);
    vec2 c = lp - hs;
    float r_quad = (c.x < 0.0 && c.y < 0.0) ? tl : ((c.x >= 0.0 && c.y < 0.0) ? tr : ((c.x < 0.0 && c.y >= 0.0) ? bl : 0.0));
    float d_smooth = mb_sd_box(c, hs, r_quad, 1e9);
    float ts = clamp(min(w, h) / 36.0, 0.55, 1.0);
    vec2 q = (lp - vec2(w, h)) / ts;
    if (q.x <= -18.0 && d_smooth > 0.0) return d_smooth;
    if (q.x <= -36.0 || q.y <= -30.0) return d_smooth;
    if (d_smooth <= 0.0 && max(-18.0 - q.x, -11.5 - q.y) * ts >= -d_smooth) return d_smooth;
    vec2 r0 = mb_cbez_dw(q, vec2(0.0, -11.5), vec2(0.0, -5.6), vec2(1.7, -2.2), vec2(4.45, -1.65), 12);
    vec2 r1 = mb_cbez_dw(q, vec2(4.45, -1.65), vec2(5.48, -1.48), vec2(5.45, -0.15), vec2(4.05, 0.0), 6);
    vec2 r2 = mb_cbez_dw(q, vec2(4.05, 0.0), vec2(0.8, 0.0), vec2(-4.2, -0.8), vec2(-7.5, -3.5), 10);
    vec2 r3 = mb_cbez_dw(q, vec2(-7.5, -3.5), vec2(-10.5, -1.2), vec2(-13.8, 0.0), vec2(-18.0, 0.0), 10);
    float ud_t = sqrt(min(min(r0.x, r1.x), min(r2.x, r3.x)));
    if (q.x > -18.0 && q.y > -11.5) {
      int wsum = int(r0.y + r1.y + r2.y + r3.y + 0.5);
      bool in_core = (wsum == 1 || wsum == 3);
      float d_tail = (in_core ? -ud_t : ud_t) * ts;
      return max(d_tail, max(-lp.y, -lp.x));
    }
    if (d_smooth <= 0.0) {
      return max(d_smooth, -ud_t * ts);
    }
    if (q.x > 0.0) {
      return min(d_smooth, ud_t * ts);
    }
    return d_smooth;
  }
  #endif
  #if MB_HAS_LIQUID
  #if MB_HAS_BUBBLE
  #define MB_SD_SINGLE(p, r, rad, pw) sd_bubble_shape(p, r, rad, pw)
  #else
  float mb_sd_single_rr(vec2 p, vec4 r, vec4 rad) {
    if (r.z <= 0.0 || r.w <= 0.0) return 1e6;
    return sd_rr(p, r, rad);
  }
  #define MB_SD_SINGLE(p, r, rad, pw) mb_sd_single_rr(p, r, rad)
  #endif
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 6
  float smin_k(float a, float b, float k) {
    if (k <= 0.0) return min(a, b);
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }
  float sd_group(vec2 p, float k) {
    float d = 1e9;
    for (int i = 0; i < 8; i++) {
      if (i >= u_n) break;
      d = smin_k(d, sd_rr(p, u_shape[i], u_rad[i]), k);
    }
    return d;
  }
  #endif
  #if MB_HAS_LIQUID
  // Integral of linear ramp from 0 to w (contourOffset = 0, width w in device px)
  float mb_contour_int(float t, float w) {
    float u = clamp(t, 0.0, w);
    return u - u * u / (2.0 * w);
  }
  float mb_bevel_F(float t, float w0, float L) {
    if (t <= w0) return t;
    return w0 + L * (1.0 - exp(-(t - w0) / max(L, 0.0001)));
  }
  float mb_bevel_cov(float sd_px, float sc, float w0_pt, float L_pt) {
    float invS = 1.0 / max(sc, 1.0);
    float s0 = max(sd_px - 0.5, 0.0) * invS;
    float s1 = max(sd_px + 0.5, 0.0) * invS;
    if (s1 <= s0) return 0.0;
    return max(sc * (mb_bevel_F(s1, w0_pt, L_pt) - mb_bevel_F(s0, w0_pt, L_pt)), 0.0);
  }
  #endif
  #if MB_HAS_DROPLET
  float mb_snell_intersect(float s, float ior, float H_opt) {
    float invLen = inversesqrt(1.0 + s * s);
    float cosI = invLen;
    float sinI = abs(s) * invLen;
    float eta = 1.0 / ior;
    float sinT = sinI * eta;
    float cosT = sqrt(max(1.0 - sinT * sinT, 0.0001));
    float k = eta * cosI - cosT;
    float Tr = k * (s * invLen);
    float Tz = -eta + k * invLen;
    return H_opt * (Tr / max(-Tz, 0.0001));
  }
  vec2 mb_droplet_snell(float d, float rawAmount, float halfMinor, int role, float ior) {
    float hs = clamp(halfMinor / 19.2, 0.72, 1.25);
    float refScale = clamp(rawAmount / 9.0, 0.0, 2.0);
    float medialTaper = 1.0 - smoothstep(0.68 * halfMinor, 0.96 * halfMinor, d);
    float s_lip = 0.0;
    float s_cap = 0.0;
    float H_opt = 0.0;
    if (role == 1) {
      float r_lip = 5.0 * hs;
      float L_lip = 1.15 * hs;
      s_lip = 10.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
      H_opt = 9.4 * hs * refScale;
    } else if (role == 2) {
      float r_lip = 3.8 * hs;
      float L_lip = 0.52 * hs;
      s_lip = 6.3 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
      float u = max(d - 1.20 * hs, 0.0) / (2.80 * hs);
      s_cap = 1.28 * 1.847264 * u * u * exp(-u) * medialTaper;
      H_opt = 10.6 * hs * refScale;
    } else if (role == 3) {
      float r_lip = 2.15 * hs;
      float L_lip = 0.42 * hs;
      s_lip = 14.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
      float u = max(d - 1.95 * hs, 0.0) / (1.80 * hs);
      float capCut = 1.0 - smoothstep(7.5 * hs, 10.5 * hs, d);
      s_cap = 1.16 * 1.847264 * u * u * exp(-u) * capCut * medialTaper;
      H_opt = 10.6 * hs * refScale;
    } else if (role == 5) {
      float r_lip = 12.0 * hs;
      float L_lip = 4.6 * hs;
      s_lip = 2.6 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
      H_opt = 5.4 * hs * min(refScale, 1.5);
    } else {
      float r_lip = 4.4 * hs;
      float L_lip = 1.75 * hs;
      s_lip = 1.45 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
      float u = max(d - 2.6 * hs, 0.0) / (2.4 * hs);
      float capCut = 1.0 - smoothstep(8.5 * hs, 12.0 * hs, d);
      s_cap = 0.55 * 1.847264 * u * u * exp(-u) * capCut * medialTaper;
      H_opt = 3.2 * hs * min(refScale, 1.5);
    }
    return vec2(mb_snell_intersect(s_lip - s_cap, ior, H_opt), s_lip);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 5 || MB_HAS_LIQUID
  vec4 backdrop4(vec2 p) {
    return textureLod(u_bd, clamp(p * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw), 0.0);
  }
  vec3 backdrop(vec2 p) {
    return backdrop4(p).rgb;
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  #endif
  // A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
  // it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
  // where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
  highp float mb_qpx(highp float c, highp float s) {
    highp float p = c * s;
    if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) return p;
    return floor(p * 64.0 + 0.5) / 64.0;
  }
  highp vec4 mb_qpx4(highp vec4 c, highp float s) { return vec4(mb_qpx(c.x, s), mb_qpx(c.y, s), mb_qpx(c.z, s), mb_qpx(c.w, s)); }
  // The point and clip a rounded clip is worked out from: where cp is the pixel itself (px_clip), its middle fpx less the
  // clip's corner, both in pixels and the clip quantized (mb_qpx4), so a pixel and its clip moved whole pixels together
  // are covered the same to the bit.
  vec4 mb_clip_at(vec4 c, vec2 cp, vec2 fpx, bool px_clip, out vec2 lp) {
    if (!px_clip) { lp = cp; return c; }
    vec4 cq = mb_qpx4(c, u_scale);
    lp = (fpx - cq.xy) / u_scale;
    return vec4(0.0, 0.0, (cq.zw - cq.xy) / u_scale);
  }
  #ifndef MB_PLAIN_CLIP
  // how much of the pixel at p its rounded clip keeps (r: the corners' radii, top left, then clockwise; s: how smooth
  // each is), its edge covered as a box's own (0.5 - d * scale), so what it cuts meets the ground of the box that cuts it
  float clip_cover(vec2 p, vec4 c, vec4 r, vec4 s, float scale) {
    #ifdef MB_COMPACT
    float band = 1.0 + 2.0 / scale;
    float d = mb_sd_clip(p, c, vec4(0.0), vec4(0.0), band);
    vec2 hs = max((c.zw - c.xy) * 0.5, vec2(0.0));
    vec2 tl = p - c.xy, br = c.zw - p;
    for (int i = 0; i < 4; ++i) {
      if (r[i] > 0.0) {
        float lim = r[i] * (s[i] < 0.0 ? 1.0 : (s[i] >= 1.0 ? 1.25 : 1.75));
        bool left = i == 0 || i == 3, top = i < 2;
        if ((left ? tl.x : br.x) < lim && (top ? tl.y : br.y) < lim) {
          vec2 corner = vec2(left ? c.x : c.z, top ? c.y : c.w);
          vec2 inward = vec2(left ? 1.0 : -1.0, top ? 1.0 : -1.0);
          d = max(d, mb_clip_corner(p, corner, inward, hs, r[i], s[i], band));
        }
      }
    }
    #else
    float d = mb_sd_clip(p, c, r, s, 1.0 + 2.0 / scale);
    #endif
    return clamp(0.5 - d * scale, 0.0, 1.0);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 10
  float mb_sd_quad_bezier(vec2 pos, vec2 A, vec2 B, vec2 C) {
    vec2 a = B - A;
    vec2 b = A - 2.0 * B + C;
    vec2 c = a * 2.0;
    vec2 d = A - pos;
    vec2 ac = C - A;
    float bb = dot(b, b);
    float t_lin = clamp(dot(pos - A, ac) / max(dot(ac, ac), 1e-12), 0.0, 1.0);
    // Collinear fallback for normalized [0,1] coords (residual <= ~1.25e-6 * chord length)
    if (bb <= 1e-10 * max(dot(a, a), 1e-8)) {
      return length(pos - A - ac * t_lin);
    }
    vec2 vl = d + (c + b * t_lin) * t_lin;
    float bestT = t_lin;
    float res = dot(vl, vl);
    float kk = 1.0 / bb;
    float kx = kk * dot(a, b);
    float ky = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
    float kz = kk * dot(d, a);
    float p = ky - kx * kx;
    float p3 = p * p * p;
    float q = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
    float h = q * q + 4.0 * p3;
    if (h >= 0.0) {
      float sh = sqrt(h);
      vec2 x = (vec2(sh, -sh) - q) * 0.5;
      vec2 uv = sign(x) * pow(max(abs(x), vec2(1e-20)), vec2(1.0 / 3.0));
      float t = clamp(uv.x + uv.y - kx, 0.0, 1.0);
      vec2 v = d + (c + b * t) * t;
      float dd = dot(v, v);
      if (dd < res) { res = dd; bestT = t; }
    } else {
      float z = sqrt(-p);
      float denom = min(p * z * 2.0, -1e-12);
      float ang = acos(clamp(q / denom, -1.0, 1.0)) / 3.0;
      float m = cos(ang);
      float n = sin(ang) * 1.732050808;
      float t0 = clamp((m + m) * z - kx, 0.0, 1.0);
      float t1 = clamp((-n - m) * z - kx, 0.0, 1.0);
      float t2 = clamp((n - m) * z - kx, 0.0, 1.0);
      vec2 v0 = d + (c + b * t0) * t0;
      vec2 v1 = d + (c + b * t1) * t1;
      vec2 v2 = d + (c + b * t2) * t2;
      float d0 = dot(v0, v0), d1 = dot(v1, v1), d2 = dot(v2, v2);
      if (d0 < res) { res = d0; bestT = t0; }
      if (d1 < res) { res = d1; bestT = t1; }
      if (d2 < res) { res = d2; bestT = t2; }
    }
    // 2 safeguarded Newton-Raphson steps eliminate float32 Cardano cancellation on shallow curves
    for (int ni = 0; ni < 2; ni++) {
      vec2 vn = d + (c + b * bestT) * bestT;
      vec2 dp = c + 2.0 * b * bestT;
      float fp = dot(dp, dp) + 2.0 * dot(vn, b);
      if (fp > 1e-12) {
        float nt = clamp(bestT - dot(vn, dp) / fp, 0.0, 1.0);
        vec2 nv = d + (c + b * nt) * nt;
        float nd = dot(nv, nv);
        if (nd < res) { res = nd; bestT = nt; } else { break; }
      } else { break; }
    }
    return sqrt(res);
  }
  #endif
  // what it shows at p, as if uncut
  void shade(vec2 p, float fade_r, float cover) {
    bool axis_aligned = dot(v_rot.xy, v_rot.xy) == 0.0;
    vec2 screen_px = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) + u_origin * u_scale;
    vec2 local_px = screen_px - v_rot.zw, size_px = v_rect.zw * u_scale;
    int kind = (MB_SINGLE_LIQUID != 0) ? 6 : (ONE_KIND >= 0 ? ONE_KIND : int(v_p.y + 0.5));
    #if ONE_KIND < 0 || ONE_KIND == 9
    // a native view's hole: covered as a box's own edge (mb_sd_box: its smooth or circular corners), erased by that
    // cover (drawn destination-out), so its edge meets the element under the canvas without steps
    if (kind == 9) { vec2 hh = v_rect.zw * 0.5; vec2 hq = p - v_rect.xy - hh; float a = clamp(0.5 - mb_sd_box(hq, hh, mb_corner_of(hq, v_rr), 1.0 + 2.0 / u_scale) * u_scale, 0.0, 1.0); if (a <= 0.0) discard; o = vec4(0.0, 0.0, 0.0, a * v_color.a); return; }
    #endif
    vec4 col = v_color;
    #if ONE_KIND < 0 || ONE_KIND == 18
    if (kind == 18) {
      vec2 lp = p - v_rect.xy;
      float a = mb_quad_cover(lp, v_c2.xy * v_rect.zw, v_c2.zw * v_rect.zw, v_rr.xy * v_rect.zw, v_rr.zw * v_rect.zw, int(v_p.x + 0.5), u_scale);
      o = vec4(col.rgb, 1.0) * (col.a * a);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 10
    if (kind == 10) {
      // stroke type in p.z: segment (0), quadratic Bezier (1), circular arc (2)
      // Evaluate in rect-local coordinates (translation-stable to ~1 ulp of world coords).
      vec2 lp = p - v_rect.xy;
      float d;
      if (v_p.z > 1.5) {
        vec2 q0 = lp - v_rr.xy;
        vec2 q = vec2(abs(-q0.x * v_c2.y + q0.y * v_c2.x), q0.x * v_c2.x + q0.y * v_c2.y);
        vec2 sc = v_c2.zw;
        float ra = v_rr.z;
        bool cap = (sc.x <= 0.0 && sc.y > 0.0) || (sc.y * q.x > sc.x * q.y);
        d = (cap ? length(q - sc * ra) : abs(length(q) - ra)) - v_p.x;
      } else if (v_p.z > 0.5) {
        float s = max(max(v_rect.z, v_rect.w), 1.0);
        vec2 sz = v_rect.zw / s;
        d = mb_sd_quad_bezier(lp / s, v_c2.xy * sz, v_rr.xy * sz, v_c2.zw * sz) * s - v_p.x;
      } else {
        vec2 a = v_c2.xy * v_rect.zw, c = v_c2.zw * v_rect.zw;
        vec2 ab = c - a;
        float h = clamp(dot(lp - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
        d = length(lp - a - ab * h) - v_p.x;
      }
      o = vec4(col.rgb, 1.0) * col.a * clamp(0.5 - d * u_scale, 0.0, 1.0);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 1 || ONE_KIND == 3 || ONE_KIND == 7 || ONE_KIND == 11
    if (kind == 1 || kind == 3 || kind == 7 || kind == 11) {
      // within its own cell (c2: where in the atlas, in texels), however its rect is stretched or turned: a sample
      // past the cell's edge texels would blend in what lies beside it (another glyph, one left from before the
      // atlas started over). One drawn as big as its picture, not turned, its corner on a pixel: each pixel its
      // texel's centre, as win_render.cpp takes it (worked out of where it is across the rect, a float's division
      // took a texel's neighbour in where its rounding fell, at 3, 2.625 and 1.5 pixels a point and far across)
      vec2 off = abs(v_rect.zw * u_scale - v_c2.zw);
      vec2 r0 = v_rect.xy * u_scale, r0i = floor(r0 + 0.5);
      bool exact = v_p.x == 0.0 && max(off.x, off.y) <= 0.05 && max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05;
      bool local_glyph = u_blur_layer && axis_aligned && (kind == 1 || kind == 3);
      vec2 tex = exact ? floor((local_glyph ? screen_px : p * u_scale) - r0i) + 0.5
          : (local_glyph ? local_px / size_px : (p - v_rect.xy) / v_rect.zw) * v_c2.zw;
      vec2 atlas_sz = vec2(textureSize(u_atlas, 0).xy);
      float layer = max(floor(v_c2.y / atlas_sz.y), 0.0);
      vec2 at = vec2(v_c2.x, v_c2.y - layer * atlas_sz.y);
      vec2 uv = clamp(at + tex, at + 0.5, at + v_c2.zw - 0.5) / atlas_sz;
      vec4 t = texture(u_atlas, vec3(uv, layer));
      // Only true kind-1 glyphs support horizontal text gradients; kind-11 icons sharing ONE_KIND=1 may carry a
      // non-zero offset in v_p.w and must not be mistaken for gradient text.
      if (kind == 1 && int(v_p.y + 0.5) == 1 && v_p.w > 0.5) {
        float gt = clamp(local_glyph ? local_px.x / max(size_px.x, 1e-6) : (p.x - v_rect.x) / max(v_rect.z, 1e-6), 0.0, 1.0);
        vec4 c0 = vec4(col.rgb * col.a, col.a);
        vec4 c1 = vec4(v_rr.rgb * v_rr.a, v_rr.a);
        o = mix(c0, c1, gt) * t.a;
        return;
      }
      #if ONE_KIND < 0 || ONE_KIND == 1 || ONE_KIND == 11
      if ((kind == 11 || int(v_p.y + 0.5) == 11) && v_pad.w == 0.0 && (v_pad.y != 0.0 || v_pad.z != 0.0)) {
        vec2 guv = (p - v_rect.xy) / max(v_rect.zw, vec2(1e-6));
        float gt = clamp(v_pad.x + guv.x * v_pad.y + guv.y * v_pad.z, 0.0, 1.0);
        vec4 c0 = vec4(col.rgb * col.a, col.a);
        vec4 c1 = vec4(v_rr.rgb * v_rr.a, v_rr.a);
        vec4 gf = mix(c0, c1, gt);
        gf.rgb = clamp(gf.rgb + vec3(mb_dither(p * u_scale) * gf.a / 255.0), vec3(0.0), vec3(gf.a));
        o = gf * t.a;
        return;
      }
      #endif
      if (kind == 3 && (int(u_gamut + 0.5) & 1) != 0) t = mb_srgb_premul_to_p3(t);
      if (kind == 3 && v_p.w > 0.0) t.rgb = mix(t.rgb, vec3(dot(t.rgb, mb_luma_weights(u_gamut))), v_p.w);
      o = (kind == 1 || kind == 7 || kind == 11) ? vec4(col.rgb, 1.0) * (t.a * col.a) : t * col.a;
      return;
    }
    #endif
    #if MB_HAS_LIQUID
    if (kind == 6) {
      // Copyright 2025, Tim Lehmann for whynotmake.it. Adapted from flutter_liquid_glass
      // liquid_glass_final_render_core.glsl, Apache-2.0.
      float k = v_pad.w;
      #if ONE_KIND != 6
      vec4 s_rr = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
      #endif
      float d;
      float halfMinor = 1e9;
      vec2 extSpineVec = vec2(0.0, 0.0);
      bool analytic_grad = false;
      vec2 a_normal = vec2(0.0, 0.0);
      #if MB_SINGLE_LIQUID
      vec2 hs = v_rect.zw * 0.5;
      halfMinor = min(hs.x, hs.y);
      vec2 ct = v_rect.xy + hs;
      vec2 ch = max(hs - vec2(halfMinor, halfMinor), vec2(0.0, 0.0));
      extSpineVec = p - clamp(p, ct - ch, ct + ch);
      #ifdef MB_COMPACT
      bool interior = false;
      d = 0.0;
      #endif
      if (v_pad.w >= -0.5 && v_rect.z > 0.0 && v_rect.w > 0.0) {
        float rmax = min(max(max(s_rr.x, s_rr.y), max(s_rr.z, s_rr.w)), halfMinor);
        float reach = ((rmax <= 0.8 * halfMinor) ? (rmax * 1.25) : min(rmax * 1.75, halfMinor * 1.4)) + 0.51;
        vec2 rel = p - ct;
        vec2 ap = abs(rel);
        float dx = ap.x - hs.x;
        float dy = ap.y - hs.y;
        if (ap.x <= hs.x - reach && dy >= dx + 0.51 && ap.y >= 0.51) {
          d = dy;
          a_normal = vec2(0.0, rel.y >= 0.0 ? 1.0 : -1.0);
          analytic_grad = true;
        } else if (ap.y <= hs.y - reach && dx >= dy + 0.51 && ap.x >= 0.51) {
          d = dx;
          a_normal = vec2(rel.x >= 0.0 ? 1.0 : -1.0, 0.0);
          analytic_grad = true;
        } else if (ap.x <= hs.x - reach && ap.y <= hs.y - reach) {
          d = max(dx, dy);
      #ifdef MB_COMPACT
          interior = true;
        }
      }
      if (!analytic_grad && !interior) d = MB_SD_SINGLE(p, v_rect, s_rr, v_pad.w);
      #else
        } else {
          d = MB_SD_SINGLE(p, v_rect, s_rr, v_pad.w);
        }
      } else {
        d = MB_SD_SINGLE(p, v_rect, s_rr, v_pad.w);
      }
      #endif
      #else
      #if ONE_KIND != 6
      if (k <= 0.0) {
        vec2 hs = v_rect.zw * 0.5;
        halfMinor = min(hs.x, hs.y);
        vec2 ct = v_rect.xy + hs;
        vec2 ch = max(hs - vec2(halfMinor, halfMinor), vec2(0.0, 0.0));
        extSpineVec = p - clamp(p, ct - ch, ct + ch);
        if (v_pad.w >= -0.5 && v_rect.z > 0.0 && v_rect.w > 0.0) {
          float rmax = min(max(max(s_rr.x, s_rr.y), max(s_rr.z, s_rr.w)), halfMinor);
          float reach = ((rmax <= 0.8 * halfMinor) ? (rmax * 1.25) : min(rmax * 1.75, halfMinor * 1.4)) + 0.51;
          vec2 rel = p - ct;
          vec2 ap = abs(rel);
          float dx = ap.x - hs.x;
          float dy = ap.y - hs.y;
          if (ap.x <= hs.x - reach && dy >= dx + 0.51 && ap.y >= 0.51) {
            d = dy;
            a_normal = vec2(0.0, rel.y >= 0.0 ? 1.0 : -1.0);
            analytic_grad = true;
          } else if (ap.y <= hs.y - reach && dx >= dy + 0.51 && ap.x >= 0.51) {
            d = dx;
            a_normal = vec2(rel.x >= 0.0 ? 1.0 : -1.0, 0.0);
            analytic_grad = true;
          } else if (ap.x <= hs.x - reach && ap.y <= hs.y - reach) {
            d = max(dx, dy);
          } else {
            d = sd_bubble_shape(p, v_rect, s_rr, v_pad.w);
          }
        } else {
          d = sd_bubble_shape(p, v_rect, s_rr, v_pad.w);
        }
      } else
      #endif
      {
        d = 1e9;
        for (int i = 0; i < 8; i++) {
          if (i >= u_n) break;
          float di = sd_rr(p, u_shape[i], u_rad[i]);
          vec2 hsi = u_shape[i].zw * 0.5;
          float hi = min(hsi.x, hsi.y);
          vec2 cti = u_shape[i].xy + hsi;
          vec2 chi = max(hsi - vec2(hi, hi), vec2(0.0, 0.0));
          vec2 vi = p - clamp(p, cti - chi, cti + chi);
          if (i == 0) {
            d = di;
            halfMinor = hi;
            extSpineVec = vi;
          } else {
            float h = max(k - abs(d - di), 0.0) / k;
            float w = d < di ? 0.5 * h : 1.0 - 0.5 * h;
            d = min(d, di) - h * h * k * 0.25;
            halfMinor = mix(halfMinor, hi, w);
            extSpineVec = mix(extSpineVec, vi, w);
          }
        }
      }
      #endif
      halfMinor = max(halfMinor, 1.0);
      float sd_px = -d * u_scale;
      float materialAlpha = clamp(sd_px + 0.5, 0.0, 1.0);
      float edgeW = max(0.90 * u_scale, 2.6);
      float outward = -sd_px;
      float ext_cov = (outward > -0.5) ? (mb_contour_int(max(outward + 0.5, 0.0), edgeW)
                    - mb_contour_int(max(outward - 0.5, 0.0), edgeW)) : 0.0;
      if (materialAlpha < 0.01 && ext_cov < 0.01) discard;
      #if !MB_HAS_REG_LIQUID
      const float regMix = 0.0;
      const bool is_clear = true;
      bool is_adaptive = false;
      float spot_raw = (v_c2.z < -0.5) ? (-v_c2.z - 1.0) : v_c2.z;
      const bool is_dark = false;
      float clearVeil = smoothstep(0.005, 0.102, col.a);
      #elif !MB_HAS_CLEAR_LIQUID
      float regMix = smoothstep(0.105, 0.305, col.a);
      const bool is_clear = false;
      bool is_adaptive = v_c2.z < -0.5;
      float spot_raw = is_adaptive ? (-v_c2.z - 1.0) : v_c2.z;
      bool is_dark = (luma(col.rgb) < 0.35);
      const float clearVeil = 0.0;
      #else
      float regMix = smoothstep(0.105, 0.305, col.a);
      bool is_clear = (regMix <= 0.0);
      bool is_adaptive = v_c2.z < -0.5;
      float spot_raw = is_adaptive ? (-v_c2.z - 1.0) : v_c2.z;
      bool is_dark = (!is_clear && luma(col.rgb) < 0.35);
      float clearVeil = is_clear ? smoothstep(0.005, 0.102, col.a) : 0.0;
      #endif
      #if MB_HAS_DROPLET
      float droplet = is_clear ? (1.0 - clearVeil) : 0.0;
      #if MB_SINGLE_LIQUID
      bool is_drop = (droplet > 0.001);
      #else
      bool is_drop = (droplet > 0.001) && (k <= 0.0);
      #endif
      #endif
      float inward = max(-d, 0.0);
      // Negative bezel opts into whole-aperture medial-spine convex-dome minification;
      // abs(v_c2.y) intentionally keeps |bezel| as the interior fog/bevel-shadow width.
      bool convexDome = (v_c2.y < 0.0);
      float rawBevel = abs(v_c2.y);
      float rawAmount = max(v_pad.y, 0.0);
      float colChroma = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
      float solidFade = 1.0 - smoothstep(0.88, 0.99, col.a);
      float lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
      float clearBevel = min(rawBevel * lensScale, halfMinor * 0.72);
      float clearAmount = min(rawAmount * lensScale, halfMinor * 0.58);
      float regBevel = min(rawBevel * 0.90, 0.58 * halfMinor);
      float regAmount = min(rawAmount * 0.96, 0.88 * halfMinor);
      float bevel = mix(clearBevel, regBevel, regMix);
      float amount = mix(clearAmount, regAmount, regMix);
      vec2 surfaceNormal = vec2(0.0, 0.0);
      float shortening = 0.0;
      vec2 disp = vec2(0.0, 0.0);
      #if MB_HAS_DROPLET
      bool need_grad = (inward < max(bevel, 23.0)) || (ext_cov > 0.0) || is_drop;
      #else
      bool need_grad = (inward < max(bevel, 23.0)) || (ext_cov > 0.0);
      #endif
      if (need_grad) {
        if (analytic_grad) {
          surfaceNormal = a_normal;
          shortening = 1.0;
        } else {
          float e = 0.5;
          #if MB_SINGLE_LIQUID
          #ifdef MB_COMPACT
          vec4 distances = vec4(0.0);
          for (int i = 0; i < 4; ++i) {
            float delta = (i & 1) == 0 ? e : -e;
            vec2 offset = i < 2 ? vec2(delta, 0.0) : vec2(0.0, delta);
            distances[i] = MB_SD_SINGLE(p + offset, v_rect, s_rr, v_pad.w);
          }
          vec2 grad = (distances.xz - distances.yw) / (2.0 * e);
          #else
          vec2 grad = vec2(
              MB_SD_SINGLE(p + vec2(e, 0.0), v_rect, s_rr, v_pad.w) - MB_SD_SINGLE(p - vec2(e, 0.0), v_rect, s_rr, v_pad.w),
              MB_SD_SINGLE(p + vec2(0.0, e), v_rect, s_rr, v_pad.w) - MB_SD_SINGLE(p - vec2(0.0, e), v_rect, s_rr, v_pad.w)
            ) / (2.0 * e);
          #endif
          #elif ONE_KIND == 6
          vec2 grad = vec2(
              sd_group(p + vec2(e, 0.0), k) - sd_group(p - vec2(e, 0.0), k),
              sd_group(p + vec2(0.0, e), k) - sd_group(p - vec2(0.0, e), k)
            ) / (2.0 * e);
          #else
          vec2 grad = k <= 0.0
            ? vec2(
                sd_bubble_shape(p + vec2(e, 0.0), v_rect, s_rr, v_pad.w) - sd_bubble_shape(p - vec2(e, 0.0), v_rect, s_rr, v_pad.w),
                sd_bubble_shape(p + vec2(0.0, e), v_rect, s_rr, v_pad.w) - sd_bubble_shape(p - vec2(0.0, e), v_rect, s_rr, v_pad.w)
              ) / (2.0 * e)
            : vec2(
                sd_group(p + vec2(e, 0.0), k) - sd_group(p - vec2(e, 0.0), k),
                sd_group(p + vec2(0.0, e), k) - sd_group(p - vec2(0.0, e), k)
              ) / (2.0 * e);
          #endif
          float gradLen = length(grad);
          surfaceNormal = gradLen > 0.0001 ? grad / gradLen : vec2(0.0, 0.0);
          shortening = sqrt(clamp(gradLen, 0.0, 1.0));
        }
        if (!convexDome && inward < bevel && bevel > 0.001 && amount > 0.0) {
          float bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
          // iOS 27.0 Glass::clear() inverted-refraction caustic spans ~73% of 14pt bevel (2.20x rawAmount).
          float clearVeilR = smoothstep(0.005, 0.102, col.a) * (1.0 - smoothstep(0.001, 0.008, abs(v_p.w))) * (1.0 - regMix);
          float clearBevelX = pow(bevelX, mix(1.0, 0.78, clearVeilR));
          float clearAmt = amount * mix(1.0, 2.20, clearVeilR);
          float clearMag = clearAmt * (1.0 - sqrt(max(1.0 - clearBevelX * clearBevelX, 0.0))) * shortening;
          float regMag = amount * (1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0))) * shortening;
          float mag = mix(clearMag, regMag, regMix);
          disp = surfaceNormal * (-mag);
        }
      }
      if (convexDome && rawAmount > 0.0) {
        float domeR = max(halfMinor, 1.0);
        float sl = length(extSpineVec);
        float rFrac = clamp(sl / domeR, 0.0, 1.0);
        vec2 domeDir = sl > 0.0001 ? (extSpineVec / sl) : vec2(0.0, 0.0);
        disp = domeDir * min(rawAmount, domeR * 0.70) * (0.35 * rFrac + 0.65 * rFrac * rFrac);
      }
      int dropRole = (v_p.w <= -8.0) ? int(floor((-v_p.w + 4.0) / 16.0)) : 0;
      float rawZoomDelta = (v_p.w <= -8.0) ? ((-v_p.w) - float(dropRole) * 16.0) : ((v_p.w < 0.0) ? (-v_p.w) : 0.0);
      float lensZoom = clamp(1.0 + rawZoomDelta, 1.0, 3.0);
      vec2 sampleBase = p;
      if (lensZoom > 1.0001) {
        #if MB_SINGLE_LIQUID
        vec2 zoomC = v_rect.xy + v_rect.zw * 0.5;
        #elif ONE_KIND == 6
        vec2 zoomC = (u_gb.xy + u_gb.zw) * 0.5;
        #else
        vec2 zoomC = (k <= 0.0) ? (v_rect.xy + v_rect.zw * 0.5) : ((u_gb.xy + u_gb.zw) * 0.5);
        #endif
        float zoomMask = (dropRole == 4) ? smoothstep(0.22, 0.52, inward / halfMinor) : 1.0;
        float invZoom = mix(1.0, 1.0 / lensZoom, zoomMask);
        sampleBase = zoomC + (p - zoomC) * invZoom;
      }
      #if MB_HAS_DROPLET
      bool isRoleSlid = (dropRole == 1);
      bool isRoleSw = (dropRole == 2);
      bool isRoleSeg = (dropRole == 3);
      bool isRoleTab = (dropRole == 4);
      bool isRoleLoupe = (dropRole == 5);
      bool isModernDrop = is_drop && (dropRole >= 1) && (dropRole <= 5);
      float snellSLip = 0.0;
      float snellDmag = 0.0;
      float dropHairline = 0.0;
      float pressAmt = 0.0;
      float menAA = 0.0;
      float tabRimS = 0.0;
      if (is_drop) {
        pressAmt = clamp(v_c2.x, 0.0, 1.0);
        dropHairline = (1.0 - smoothstep(0.18, 0.62, inward)) * pressAmt;
        if (isModernDrop) {
          vec2 sn = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, 1.52);
          snellSLip = sn.y;
          snellDmag = clamp(sn.x * shortening, -halfMinor, halfMinor);
          vec2 dropDisp = surfaceNormal * snellDmag;
          if (isRoleSlid && snellSLip > 0.6 && pressAmt > 0.001) {
            menAA = 0.35 * smoothstep(0.6, 2.0, snellSLip) * pressAmt * droplet;
          }
          disp = mix(disp, dropDisp, droplet);
        } else {
          float bevelX = (bevel > 0.001) ? (1.0 - clamp(inward / bevel, 0.0, 1.0)) : 0.0;
          vec2 paraxialDisp = -surfaceNormal * (bevelX * bevelX * 3.6 * pressAmt);
          vec2 dropDisp = mix(paraxialDisp, surfaceNormal * 0.85, dropHairline);
          float dLen = length(dropDisp);
          if (dLen > halfMinor) dropDisp *= (halfMinor / dLen);
          disp = mix(disp, dropDisp, droplet);
        }
      }
      vec3 refractColor;
      if (isModernDrop) {
        // Lifted tab-bar lens (role 4, chroma > 0.04), fitted directly to real iOS 27.0 _UILiquidLensView 3x captures:
        // - Backdrop pass (ClearGlassView) uses pure isotropic zero-at-boundary strictly-monotonic bell magBell
        //   (0 at rimD=0 -> +5.3pt peak at rimD=7.8pt -> 0 at rimD=17.5pt; max slope < 1.0): guarantees C0 zero-gap
        //   upward/downward tab-bar border junction and exact 0.000pt flat crystal interior (rimD >= 17.5pt). Active
        //   icons sit above in their own content_lens (kind == 8) pass for pure outward contour magnification.
        // - Refined subtle chromatic dispersion: silky pastel prism on top/bottom lips, whisper-light on curved sides.
        float rimS = isRoleTab ? clamp((abs(v_pad.z) - 0.04) / 0.12, 0.0, 1.0) * droplet : 0.0;
        tabRimS = rimS;
        float rimW = (rimS > 0.0 && pressAmt > 0.001 && d < 0.25) ? 1.0 - smoothstep(-0.25, 0.25, d) : 0.0;
        if (rimW > 0.0) {
          float rimHs = halfMinor / 36.6;
          float rimD = inward / max(rimHs, 0.001);
          #if MB_SINGLE_LIQUID
          vec2 rimLo = v_rect.xy;
          vec2 rimHi = v_rect.xy + v_rect.zw;
          #else
          vec2 rimLo = (k <= 0.0) ? v_rect.xy : u_gb.xy;
          vec2 rimHi = (k <= 0.0) ? (v_rect.xy + v_rect.zw) : u_gb.zw;
          #endif
          vec2 rimOut = p - (rimLo + rimHi) * 0.5;
          float rimOutL = length(rimOut);
          vec2 rimNv = rimOutL > 0.001 ? normalize(mix(surfaceNormal, rimOut / rimOutL, 0.3)) : surfaceNormal;
          vec2 rimT = vec2(rimNv.y, -rimNv.x);
          float uRim = clamp(rimD / 17.5, 0.0, 1.0);
          float magBell = (uRim > 0.0 && uRim < 1.0) ? (39.0 * pow(uRim, 1.30) * pow(1.0 - uRim, 1.60)) : 0.0;
          vec2 rimDisp = rimNv * (magBell * rimHs * pressAmt);
          float rimM = clamp(0.115 * rimD - 0.08, 0.0, 1.0);
          vec2 rimQ0 = p + rimDisp;
          vec3 rimMid = backdrop(mix(sampleBase + disp, rimQ0, rimS));
          refractColor = rimMid;
          if (rimM < 1.0) {
            float sideScale = 0.20 + 0.80 * rimNv.y * rimNv.y;
            float wR0 = 0.085; float wG0 = 0.380; float wB0 = 0.085;
            vec3 rimAcc = rimMid * vec3(wR0, wG0, wB0);
            float sumR = wR0; float sumG = wG0; float sumB = wB0;
            for (int rk = 1; rk <= 6; rk++) {
              float u = float(rk) / 6.0;
              float wO = 0.05 + 0.36 * u;
              float wG = max(0.0, 0.24 * (1.0 - u / 0.72));
              float tOff = u * 4.9 * sideScale * rimHs * pressAmt;
              float nOff = u * 0.42 * sideScale * rimHs * pressAmt;
              vec2 qA = p + rimDisp + rimNv * nOff + rimT * tOff;
              vec2 qB = p + rimDisp - rimNv * nOff - rimT * tOff;
              vec3 cA = backdrop(mix(sampleBase + disp, qA, rimS));
              vec3 cB = backdrop(mix(sampleBase + disp, qB, rimS));
              rimAcc += vec3(cA.r * wO, (cA.g + cB.g) * wG, cB.b * wO);
              sumR += wO; sumG += 2.0 * wG; sumB += wO;
            }
            rimAcc /= vec3(sumR, sumG, sumB);
            refractColor = mix(rimAcc, rimMid, rimM);
          }
          if (rimW < 1.0) refractColor = mix(backdrop(sampleBase + disp), refractColor, rimW);
        } else if (abs(v_pad.z) > 0.001 && snellSLip > (isRoleLoupe ? 0.05 : 0.15) && pressAmt > 0.001) {
          float iorR = isRoleLoupe ? 1.38 : 1.47;
          float iorB = isRoleLoupe ? 1.70 : 1.58;
          float dispR = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorR).x * shortening;
          float dispB = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorB).x * shortening;
          float caW = (isRoleLoupe ? smoothstep(0.05, 0.40, snellSLip) : smoothstep(0.15, 1.20, snellSLip)) * clamp(abs(v_pad.z) / 0.04, 0.0, 1.0) * droplet;
          float dR = clamp(mix(snellDmag, dispR, caW), -halfMinor, halfMinor);
          float dB = clamp(mix(snellDmag, dispB, caW), -halfMinor, halfMinor);
          vec2 dispR2 = mix(disp, surfaceNormal * dR, droplet);
          vec2 dispB2 = mix(disp, surfaceNormal * dB, droplet);
          refractColor = vec3(
            backdrop(sampleBase + dispR2).r,
            backdrop(sampleBase + disp).g,
            backdrop(sampleBase + dispB2).b
          );
        } else {
          refractColor = backdrop(sampleBase + disp);
        }
      } else if (inward >= bevel || abs(v_pad.z) * (1.0 - regMix) * amount * u_scale <= 0.25) {
        refractColor = backdrop(sampleBase + disp);
      } else {
        float ds = v_pad.z * 0.5 * (1.0 - regMix);
        refractColor = vec3(
          backdrop(sampleBase + disp * (1.0 + ds)).r,
          backdrop(sampleBase + disp).g,
          backdrop(sampleBase + disp * (1.0 - ds)).b
        );
      }
      if (menAA > 0.01) {
        float aaOff = isModernDrop ? 0.25 : 0.35;
        vec2 nOff = surfaceNormal * aaOff;
        vec2 tOff = vec2(-surfaceNormal.y, surfaceNormal.x) * aaOff;
        vec2 mc = sampleBase + disp;
        vec3 menAvg = (backdrop(mc + nOff + tOff) + backdrop(mc + nOff - tOff)
                     + backdrop(mc - nOff + tOff) + backdrop(mc - nOff - tOff)) * 0.25;
        refractColor = mix(refractColor, menAvg, menAA);
      }
      #else
      vec3 refractColor;
      if (inward >= bevel || abs(v_pad.z) * (1.0 - regMix) * amount * u_scale <= 0.25) {
        refractColor = backdrop(sampleBase + disp);
      } else {
        float ds = v_pad.z * 0.5 * (1.0 - regMix);
        refractColor = vec3(
          backdrop(sampleBase + disp * (1.0 + ds)).r,
          backdrop(sampleBase + disp).g,
          backdrop(sampleBase + disp * (1.0 - ds)).b
        );
      }
      #endif
      float bgA = (u_through > 0.5) ? clamp(backdrop4(sampleBase + disp).a, 0.0, 1.0) : 1.0;
      vec3 emission;
      float transmittance;
      float lift;
      float chromaGain;
      float contourStr;
      float contourDirAmt;
      float bevelShadowStr;
      float glintLum;
      float glintFaceGain;
      float glintVib;
      float fogT = 0.0;
      float darkAdGlareW = 0.0;
      float darkMixSaved = 0.0;
      float brightTSaved = 0.0;
      float regExtra = 0.0;
      #if MB_HAS_CLEAR_LIQUID
      if (is_clear) {
        // iOS 27 clear liquid glass: col.a == 0.0 keeps crystal-clear zero-veil optical lens
        // (lifted tab-bar / toggle / slider thumb & loupe), while Glass::clear() (col.a ~ 0.102)
        // matches iOS 27.0 (+32/255 emission, 0.95 transmittance, 1.10 chroma, channel clamp).
        emission = vec3(1.0, 1.0, 1.0) * (0.1255 * clearVeil);
        transmittance = mix(1.0, 0.95, clearVeil);
        lift = 0.0;
        chromaGain = mix(1.08, 1.06, clearVeil);
        contourStr = 0.0;
        contourDirAmt = mix(0.32, 0.77, clearVeil);
        bevelShadowStr = 0.0;
        glintLum = mix(1.85, 1.35, clearVeil);
        glintFaceGain = mix(0.14, 0.25, clearVeil);
        glintVib = mix(2.4, 1.5, clearVeil);
      }
      #endif
      #if MB_HAS_REG_LIQUID
      #if MB_HAS_CLEAR_LIQUID
      else if (is_adaptive) {
      #else
      if (is_adaptive) {
      #endif
        bool is_inverting = (v_p.z < 0.0);
        float val = v_pad.x;
        bool ad_slotted = (v_p.y > 6.1);
        if (u_through > 0.5) val *= bgA;
        float baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
        if (is_dark) {
          float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          float denseT = val * solidFade;
          fogT = denseT * 0.65;
          brightTSaved = 0.0;
          regExtra = extra;
          float darkPow = pow(extra, 1.00);
          float darkCPow = pow(extra, 1.05);
          float darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
          vec3 darkEm = mix(vec3((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
          float darkTrans = mix(0.59, 0.0, darkPow);
          float darkLift = mix(0.55, 0.0, extra);
          float darkChroma = mix(1.05, 0.0, darkCPow);
          emission = darkEm;
          transmittance = mix(darkTrans, min(darkTrans, 0.24), denseT);
          lift = mix(darkLift, 0.10, denseT);
          chromaGain = mix(darkChroma, 0.55, denseT);
          darkAdGlareW = (1.0 - extra);
          contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
          glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
        } else if (is_inverting && ad_slotted) {
          float darkMix = val * solidFade;
          fogT = 0.0;
          darkMixSaved = darkMix;
          float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          float lightPow = pow(extra, 1.35);
          float lightBaseDens = mix(0.525, 1.0, lightPow);
          float darkDens = baseDens;
          float darkExtra = clamp((darkDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          regExtra = mix(extra, darkExtra, darkMix);
          float darkPow = pow(darkExtra, 1.00);
          float darkCPow = pow(darkExtra, 1.05);
          float darkBump = 3.5 * smoothstep(0.0, 0.16, darkExtra) * (1.0 - smoothstep(0.22, 0.38, darkExtra));
          vec3 lightEm = mix(vec3(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightBaseDens;
          vec3 darkEm = mix(vec3((34.0 + darkBump) / 255.0), vec3(32.0 / 255.0), pow(darkExtra, 1.5));
          float lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
          emission = mix(lightEm, darkEm, darkMix);
          transmittance = mix(1.0 - lightBaseDens, mix(0.59, 0.0, darkPow), darkMix);
          lift = mix(lightLift, mix(0.55, 0.0, darkExtra), darkMix);
          chromaGain = mix(mix(1.00, 0.0, lightPow), mix(1.05, 0.0, darkCPow), darkMix);
          contourStr = mix(0.43, 0.88, darkMix);
          contourDirAmt = mix(0.77, 1.0, darkMix);
          bevelShadowStr = 0.036;
          glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
        } else {
          float denseT = val * solidFade;
          fogT = denseT * 0.60;
          darkMixSaved = 0.0;
          float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          regExtra = extra;
          float lightPow = pow(extra, 1.35);
          float lightBaseDens = mix(0.525, 1.0, lightPow);
          float lightDens = mix(lightBaseDens, max(lightBaseDens, 0.74), denseT);
          float lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
          emission = mix(vec3(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
          transmittance = 1.0 - lightDens;
          lift = lightLift * (1.0 - 0.5 * denseT);
          chromaGain = mix(mix(1.00, 0.0, lightPow), 0.55, denseT);
          contourStr = 0.43;
          contourDirAmt = 0.77;
          bevelShadowStr = 0.036;
          glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
        }
      } else if (is_dark) {
        float darkDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
        float extra = clamp((darkDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        regExtra = extra;
        float darkPow = pow(extra, 1.00);
        float darkCPow = pow(extra, 1.05);
        float darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
        emission = mix(vec3((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
        transmittance = mix(0.59, 0.0, darkPow);
        lift = mix(0.55, 0.0, extra);
        chromaGain = mix(1.05, 0.0, darkCPow);
        contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      } else {
        float baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
        float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        regExtra = extra;
        float lightPow = pow(extra, 1.35);
        float lightDens = mix(0.525, 1.0, lightPow);
        emission = mix(vec3(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
        transmittance = 1.0 - lightDens;
        lift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
        chromaGain = mix(1.00, 0.0, lightPow);
        contourStr = 0.43; contourDirAmt = 0.77; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      }
      if (regMix > 0.001 && fogT > 0.001) {
        vec2 fc = sampleBase + disp;
        float rD = mix(3.2, 4.2, fogT);
        vec3 s1 = backdrop(fc + vec2( rD,  rD));
        vec3 s2 = backdrop(fc + vec2(-rD,  rD));
        vec3 s3 = backdrop(fc + vec2( rD, -rD));
        vec3 s4 = backdrop(fc + vec2(-rD, -rD));
        vec3 lowC = (refractColor * 2.0 + s1 + s2 + s3 + s4) * (1.0 / 6.0);
        float interior = (bevel > 0.001) ? smoothstep(0.30 * bevel, 0.85 * bevel, inward) : 1.0;
        float dampW = interior * (fogT * 0.72) * regMix;
        refractColor = mix(refractColor, lowC, dampW);
      }
      if (regMix > 0.0 && regMix < 1.0) {
        emission = mix(vec3(0.1255, 0.1255, 0.1255), emission, regMix);
        transmittance = mix(0.95, transmittance, regMix);
        lift = mix(0.0, lift, regMix);
        chromaGain = mix(1.06, chromaGain, regMix);
        contourStr = mix(0.0, contourStr, regMix);
        contourDirAmt = mix(0.77, contourDirAmt, regMix);
        bevelShadowStr = mix(0.0, bevelShadowStr, regMix);
        glintLum = mix(1.35, glintLum, regMix);
        glintFaceGain = mix(0.25, glintFaceGain, regMix);
        glintVib = mix(1.5, glintVib, regMix);
      }
      #endif
      vec3 rawRefractColor = refractColor;
      vec3 extRimEnv = refractColor;
      float extRimValid = 0.0;
      float extBlurT = 0.0;
      #if MB_HAS_REG_LIQUID
      float extDensFade = 1.0 - smoothstep(0.35, 0.85, regExtra);
      float extRadLen = length(extSpineVec);
      vec2 extRadDir = extRadLen > 0.001 ? extSpineVec / extRadLen : vec2(0.0, 1.0);
      if (regMix > 0.001 && solidFade > 0.001 && extDensFade > 0.001 && colChroma < 0.16 && inward < 76.0) {
        float extBlur = max(v_p.w, 0.0);
        float extRefrSigned = min(v_pad.y, v_pad.y * (1.0 + abs(v_pad.z)));
        float extRefrGate = smoothstep(-1.0, 0.0, v_pad.y);
        float extMaxReach = max(3.0 * extBlur + extRefrSigned - 2.0, 0.0) * extRefrGate;
        if (extMaxReach > 1.0) {
          extBlurT = smoothstep(2.0, 10.0, extBlur);
          float extBaseValid = smoothstep(1.0, 4.0, extMaxReach) * extDensFade * extRefrGate;
          float extTintGate = 1.0 - smoothstep(0.08, 0.16, colChroma);
          float diffTail = exp(-max(inward - 2.0, 0.0) / 30.0) * (1.0 - smoothstep(52.0, 76.0, inward));
          float radCenterGate = smoothstep(0.18, 0.55, extRadLen / max(halfMinor, 1.0));
          float wideGate = smoothstep(4.0, 10.0, extBlur) * smoothstep(24.0, 48.0, halfMinor) * diffTail * radCenterGate;
          if (wideGate > 0.001) {
            vec2 rDir = extRadDir;
            vec2 tDir = vec2(-rDir.y, rDir.x);
            float dOutNear = inward + min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.60);
            float dOutFar  = inward + min(mix(18.0, 40.0, extBlurT), extMaxReach * 0.88);
            float spread   = min(14.0 + 0.36 * inward, extMaxReach * 0.45);
            float dBack    = min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.45);
            vec3 wNear = backdrop(p + rDir * dOutNear);
            vec3 wFarL = backdrop(p + rDir * dOutFar - tDir * spread);
            vec3 wFarR = backdrop(p + rDir * dOutFar + tDir * spread);
            vec3 wBack = backdrop(p - rDir * dBack);
            vec3 wideAmb = wNear * 0.24 + (wFarL + wFarR) * 0.32 + wBack * 0.12;
            float ambDelta = smoothstep(0.008, 0.052, length(wideAmb - refractColor));
            float ambY = luma(wideAmb);
            vec3 ambCh = wideAmb - vec3(ambY);
            float ambChLen = length(ambCh);
            float refY = luma(refractColor);
            float refChLen = length(refractColor - vec3(refY));
            float neutralRefGate = 1.0 - smoothstep(0.06, 0.16, refChLen);
            float regDarkAmb = is_dark ? (1.0 - brightTSaved) : darkMixSaved;
            float lightHeadroom = min(refY + 0.036 * diffTail * smoothstep(0.01, 0.08, ambChLen) * neutralRefGate, mix(0.995, 0.945, smoothstep(0.015, 0.08, ambChLen)));
            float lightAmbY = clamp(lightHeadroom, 0.0, 0.995);
            vec3 lightAmbD = ambCh * mix(1.00, 1.48, diffTail * neutralRefGate);
            float sLA = 1.0;
            if (lightAmbD.r > 0.0001) sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.r); else if (lightAmbD.r < -0.0001) sLA = min(sLA, lightAmbY / (-lightAmbD.r));
            if (lightAmbD.g > 0.0001) sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.g); else if (lightAmbD.g < -0.0001) sLA = min(sLA, lightAmbY / (-lightAmbD.g));
            if (lightAmbD.b > 0.0001) sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.b); else if (lightAmbD.b < -0.0001) sLA = min(sLA, lightAmbY / (-lightAmbD.b));
            vec3 lightAmbTarget = clamp(vec3(lightAmbY) + lightAmbD * clamp(sLA, 0.0, 1.0), 0.0, 1.0);
            float darkAmbY = clamp(mix(refY, ambY, 0.65) + 0.024 * diffTail * smoothstep(0.01, 0.08, ambChLen), 0.0, 0.995);
            vec3 darkAmbD = ambCh * mix(0.90, 1.12, diffTail);
            float sDA = 1.0;
            if (darkAmbD.r > 0.0001) sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.r); else if (darkAmbD.r < -0.0001) sDA = min(sDA, darkAmbY / (-darkAmbD.r));
            if (darkAmbD.g > 0.0001) sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.g); else if (darkAmbD.g < -0.0001) sDA = min(sDA, darkAmbY / (-darkAmbD.g));
            if (darkAmbD.b > 0.0001) sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.b); else if (darkAmbD.b < -0.0001) sDA = min(sDA, darkAmbY / (-darkAmbD.b));
            vec3 darkAmbTarget = clamp(vec3(darkAmbY) + darkAmbD * clamp(sDA, 0.0, 1.0), 0.0, 1.0);
            vec3 ambTarget = mix(lightAmbTarget, darkAmbTarget, regDarkAmb);
            float ambStr = mix(0.48, 0.30, regDarkAmb) * neutralRefGate;
            float ambW = ambStr * wideGate * extBaseValid * extTintGate * solidFade * regMix * ambDelta * bgA;
            refractColor = mix(refractColor, ambTarget, ambW);
          }
          if (need_grad && inward < 1.3) {
            vec2 rimDirRaw = mix(surfaceNormal, extRadDir, 0.36 * extBlurT);
            float rimDirLen = length(rimDirRaw);
            vec2 rimDir = rimDirLen > 0.001 ? rimDirRaw / rimDirLen : surfaceNormal;
            vec2 pEdge = p + surfaceNormal * inward;
            float dRimNear = min(mix(6.5, 18.0, extBlurT), extMaxReach);
            float dRimFar  = min(mix(10.0, 38.0, extBlurT), extMaxReach);
            vec3 rNear = backdrop(pEdge + rimDir * dRimNear);
            vec3 rFar  = backdrop(pEdge + rimDir * dRimFar);
            extRimEnv = mix(rNear, rFar, mix(0.42, 0.72, extBlurT));
            extRimValid = extBaseValid * shortening * bgA;
          }
        }
      }
      float tintDarkEnv = (1.0 - smoothstep(0.18, 0.55, luma(refractColor))) * bgA;
      float regDarkContour = tintDarkEnv * max(is_dark ? 1.0 : darkMixSaved, smoothstep(0.08, 0.16, colChroma));
      float regExtContour = mix(0.34, 0.85, regDarkContour) * solidFade;
      contourStr = mix(contourStr, regExtContour, regMix);
      #else
      float tintDarkEnv = 0.0;
      #endif
      float Y = luma(refractColor);
      float regDarkOpt = is_dark ? 1.0 : darkMixSaved;
      float transLum = clamp(Y * (1.0 + lift * (1.0 - Y)), 0.0, 1.0);
      float Lt = clamp(transLum * transmittance, 0.0, 1.0);
      float baseLum = Lt;
      float kneeScale = 1.0;
      float darkKneeW = 0.0;
      #if MB_HAS_REG_LIQUID
      // Symmetric monotonic p=4 gentle-knee for non-adaptive Regular overlays (extra > 0.09, e.g. 0x80 Menu/Alert, 0xCC Sheet/Drawer):
      // - Dark overlays (regDarkOpt=1): caps Lt at Lcap=0.295*(1-regExtra) (0x80 Lcap=0.247 -> pure white ~99/255, gray97 ~89/255 vs native 86) while softer chroma knee preserves vivid iOS 27.0 color bleed.
      // - Light overlays (regDarkOpt=0): floors darkness D=max(transmittance-Lt,0) at Dcap=0.205 -> pure black ~202/255 with continuous grayscale translucency.
      // Branchless C1 blend: strictly monotonic in Y and col.a, zero change to 0x67 controls (at frost=0, normal contrast) or adaptive glass.
      float overlayKnee = smoothstep(0.09, 0.16, regExtra) * regMix * (is_adaptive ? 0.0 : 1.0);
      darkKneeW = overlayKnee * regDarkOpt;
      if (overlayKnee > 0.0) {
        float lightKneeW = overlayKnee * (1.0 - regDarkOpt) * bgA;
        float kt = transLum * 2.0;
        float kt2 = kt * kt;
        float kDenom = 1.0 + kt2 * kt2;
        float kInv = pow(kDenom, -0.25);
        float Lc = Lt * kInv;
        float D = max(transmittance - Lt, 0.0);
        float dt = D / 0.205;
        float dt2 = dt * dt;
        float dInv = pow(1.0 + dt2 * dt2, -0.25);
        float Dc = D * dInv;
        baseLum = Lt + (Lc - Lt) * darkKneeW + (max(transmittance - Dc, 0.0) - Lt) * lightKneeW;
        float darkKS = pow(kDenom, -0.075);
        kneeScale = 1.0 + (darkKS - 1.0) * darkKneeW + (dInv - 1.0) * lightKneeW;
      }
      #endif
      vec3 chromaVec = (refractColor - vec3(Y)) * (chromaGain * abs(v_p.z) * kneeScale);
      #if MB_HAS_REG_LIQUID
      if (darkAdGlareW > 0.001) {
        if (baseLum > 0.18) {
          float over = baseLum - 0.18;
          float capped = 0.18 + 0.115 * (over / (over + 0.115));
          float newLum = mix(baseLum, capped, darkAdGlareW);
          chromaVec *= (newLum / max(baseLum, 0.0001));
          baseLum = newLum;
        }
        vec3 testRaw = emission + vec3(baseLum) + chromaVec;
        float peak = max(testRaw.r, max(testRaw.g, testRaw.b));
        if (peak > 0.44) {
          float lum0 = luma(emission) + baseLum;
          float s = clamp((0.44 - lum0) / max(peak - lum0, 0.0001), 0.0, 1.0);
          chromaVec *= mix(1.0, s, darkAdGlareW);
        }
      }
      #endif
      vec3 transmittedColor = vec3(baseLum) + chromaVec;
      vec3 rawBase = emission + transmittedColor;
      // Exact Wave 3 legacy mapping for zero-veil lenses (col.a == 0); channel-clamped saturation for Clear glass
      float maxC = max(rawBase.r, max(rawBase.g, rawBase.b));
      vec3 legacyBase = rawBase;
      if (maxC > 1.0) {
        float lumL = clamp(luma(emission) + baseLum, 0.0, 0.999);
        float sL = clamp((1.0 - lumL) / max(maxC - lumL, 0.0001), 0.0, 1.0);
        legacyBase = vec3(lumL) + (rawBase - vec3(lumL)) * sL;
      }
      legacyBase = clamp(legacyBase, 0.0, 1.0);
      float clearClampW = smoothstep(0.005, 0.102, col.a);
      vec3 baseColor = mix(legacyBase, clamp(rawBase, vec3(0.0), vec3(1.0)), clearClampW);
      #if MB_HAS_REG_LIQUID
      if (regMix > 0.001 && (maxC > 1.0 || min(rawBase.r, min(rawBase.g, rawBase.b)) < 0.0)) {
        float lumR = clamp(luma(emission) + baseLum, 0.001, 0.999);
        vec3 dC = rawBase - vec3(lumR);
        float s = 1.0;
        if (dC.r > 0.0001) s = min(s, (1.0 - lumR) / dC.r);
        else if (dC.r < -0.0001) s = min(s, lumR / (-dC.r));
        if (dC.g > 0.0001) s = min(s, (1.0 - lumR) / dC.g);
        else if (dC.g < -0.0001) s = min(s, lumR / (-dC.g));
        if (dC.b > 0.0001) s = min(s, (1.0 - lumR) / dC.b);
        else if (dC.b < -0.0001) s = min(s, lumR / (-dC.b));
        vec3 regProjected = clamp(vec3(lumR) + dC * clamp(s, 0.0, 1.0), 0.0, 1.0);
        float projMix = mix(0.25, mix(0.08, 0.35, regDarkOpt), smoothstep(0.08, 0.16, regExtra));
        vec3 regMapped = mix(clamp(rawBase, 0.0, 1.0), regProjected, projMix);
        baseColor = mix(baseColor, regMapped, regMix);
      }
      #endif
      float holeTrans = is_dark ? min(transmittance, mix(0.295, 0.247, darkKneeW)) : transmittance;
      float ga = (u_through > 0.5) ? (1.0 - (1.0 - bgA) * clamp(holeTrans, 0.0, 1.0)) : 1.0;
      // Honor explicit chromatic tints (non-neutral) if a caller requests colored liquid glass
      #if MB_HAS_BUBBLE
      bool isTailBubble = (v_pad.w < -0.5);
      #else
      const bool isTailBubble = false;
      #endif
      float prominentT = smoothstep(0.81, 0.85, col.a);
      if (colChroma > 0.08 && col.a > 0.001) {
        float tintW = col.a <= 0.40
          ? col.a * 1.15
          : mix(0.46, 0.98, smoothstep(0.40, 0.58, col.a));
        vec3 prominentBase = mix(baseColor, col.rgb, tintW);
        float prominentGa = mix(ga, 1.0, tintW);
        #if MB_HAS_BUBBLE
        if (isTailBubble && prominentT < 0.999) {
          float tClear = 1.0 - smoothstep(0.54, 0.60, col.a);
          vec3 refChroma = refractColor - vec3(Y);
          vec3 clearGlass = clamp(col.rgb * (0.635 + 0.375 * clamp(Y, 0.0, 1.0)) + refChroma * 0.24, vec3(0.0), vec3(1.0));
          float regTintW = (col.a <= 0.65)
            ? clamp(col.a * (0.67 / 0.65), 0.0, 0.67)
            : mix(0.67, 0.99, clamp((col.a - 0.65) / 0.15, 0.0, 1.0));
          vec3 darkFrost = vec3(34.0 / 255.0) + refractColor * 0.59;
          vec3 lightFrost = vec3(253.0 / 255.0) * 0.525 + refractColor * 0.475;
          vec3 frostedBase = mix(darkFrost, lightFrost, smoothstep(0.20, 0.65, Y));
          vec3 regGlass = clamp(mix(frostedBase, col.rgb, regTintW) + refChroma * mix(0.14, 0.06, clamp((col.a - 0.65) / 0.15, 0.0, 1.0)), vec3(0.0), vec3(1.0));
          vec3 glassColor = mix(regGlass, clearGlass, tClear);
          float glassGa = mix(ga, 1.0, clamp(mix(regTintW, col.a * 1.40, tClear), 0.0, 1.0));
          baseColor = mix(glassColor, prominentBase, prominentT);
          ga = mix(glassGa, prominentGa, prominentT);
        } else
        #endif
        {
          baseColor = prominentBase;
          ga = prominentGa;
        }
      }
      float spot = 0.0;
      if (spot_raw > 0.5) {
        float q = spot_raw - 1.0;
        float qx = floor(q * 0.000244140625);
        float qy = q - qx * 4096.0;
        vec2 gp = v_rect.xy + vec2(qx * 0.5 - 256.0, qy * 0.5 - 256.0);
        float gr = max(min(v_rect.z, v_rect.w) * 1.5, 64.0);
        spot = 1.0 - smoothstep(gr * 0.1, gr, length(p - gp));
        float spotGain = (isTailBubble && colChroma > 0.08 && prominentT < 0.999) ? 0.16 : 0.08;
        baseColor = clamp(baseColor + vec3(spotGain * spot), 0.0, 1.0);
      }
      vec2 rn = vec2(0.0, 0.0);
      float tangency = 0.0;
      if (need_grad) {
        vec2 la = u_glight;
        rn = vec2(
          surfaceNormal.x * la.x + surfaceNormal.y * la.y,
          -surfaceNormal.x * la.y + surfaceNormal.y * la.x
        );
        tangency = abs(rn.x);
      }
      vec3 result = baseColor;
      #if MB_HAS_REG_LIQUID
      // (a) Inner bevel shadow (subtracts only transmittedColor; lightFacing = -rn.y)
      if (bevelShadowStr >= 0.001 && inward < 23.0) {
        float lightFacing = -rn.y;
        float shadowShift = 6.0 * lightFacing;
        float penumbra = 2.0 * shadowShift;
        float bevelLeading = penumbra > 0.001 ? smoothstep(0.0, penumbra, inward) : 1.0;
        float bevelFalloff = 1.0 - smoothstep(0.0, 16.0, inward - shadowShift);
        float wrappedFacing = smoothstep(0.0, 1.0, lightFacing * 0.5 + 0.5);
        float bevelDir = mix(1.0, wrappedFacing, 0.5);
        float bevelShadow = clamp(bevelLeading * bevelFalloff * bevelDir * bevelShadowStr, 0.0, 1.0);
        result = max(result - transmittedColor * bevelShadow, vec3(0.0));
      }
      #endif
      // (b) Glint (clear glass top/bottom specular rim + unified bevel wall for Glass::clear)
      float clearVeilC = smoothstep(0.005, 0.102, col.a);
      if (v_c2.x > 0.01 && inward < 6.0 && regMix < 0.999) {
        float glintProfile = mix(
                           clamp(1.0 - inward / 1.2, 0.0, 1.0) + 0.21 * clamp(1.0 - inward / 4.8, 0.0, 1.0),
                           clamp(1.0 - inward / 1.35, 0.0, 1.0) + 0.24 * clamp(1.0 - inward / 5.5, 0.0, 1.0),
                           clearVeilC);
        float dirLobe = pow(max(1.0 - tangency, 0.0), mix(0.85, 1.35, clearVeilC));
        float lobe = mix(mix(0.30, 0.08, clearVeilC), 1.0, dirLobe);
        #if MB_HAS_DROPLET
        float tabRimAmt = droplet * (isRoleTab ? clamp((abs(v_pad.z) - 0.04) / 0.12, 0.0, 1.0) : 0.0);
        float glintGain = max(0.58 * clearVeilC, 0.44 * tabRimAmt);
        #else
        float glintGain = 0.58 * clearVeilC;
        #endif
        float glint = clamp(v_c2.x * glintGain * lobe * glintProfile + spot * 0.08 * glintProfile, 0.0, 1.0) * (1.0 - regMix);
        float resLum = luma(result);
        vec3 glintTarget = vec3(glintLum) + result * glintFaceGain + (result - vec3(resLum)) * glintVib;
        result = clamp(mix(result, glintTarget, glint), 0.0, 1.0);
        ga = mix(ga, 1.0, glint);
      }
      float clrWallW = clearVeilC * (1.0 - regMix);
      if (clrWallW > 0.001 && inward < 4.0) {
        float clrAcross = pow(max(1.0 - rn.y * rn.y, 0.0), 1.8);
        float clrInvS = 1.0 / max(u_scale, 1.0);
        float clrW0 = mix(max(0.20, 0.50 * clrInvS), max(0.28, 0.75 * clrInvS), clrAcross);
        float clrL  = mix(0.06, 0.12, clrAcross);
        float clrCov = mb_bevel_cov(sd_px, u_scale, clrW0, clrL);
        float clrHair = clamp(clrCov / max(materialAlpha, 0.001), 0.0, 1.0) * clrAcross * clrWallW;
        if (clrHair > 0.001) {
          vec3 clrEnv = backdrop(p + surfaceNormal * 1.2);
          float clrBrightGate = smoothstep(0.55, 0.90, luma(clrEnv)) * 0.55;
          vec3 clrWall = pow(max(clrEnv, vec3(1e-6)), vec3(1.75)) * 0.695;
          result = mix(result, clrWall, clrHair * clrBrightGate);
        }
      }
      #if MB_HAS_REG_LIQUID
      if (regMix > 0.001) {
        float regDark = is_dark ? 1.0 : darkMixSaved;
        float regDarkRim = regDark * tintDarkEnv;
        float tintChroma = smoothstep(0.08, 0.16, colChroma);
        if (v_c2.x > 0.01 && inward < 12.0 && solidFade > 0.001) {
          float along = -rn.y;
          float lit = max(along, 0.0);
          float opp = max(-along, 0.0);
          float lit2 = lit * lit;
          float opp2 = opp * opp;
          float diagPos = max(rn.x * rn.y, 0.0) * 2.0;
          float diagNeg = max(-rn.x * rn.y, 0.0) * 2.0;
          float regLobe = 1.0 * (lit2 * lit2) + mix(0.96, 0.94, regDark) * (opp2 * opp2) + mix(0.22, 0.30, regDark) * (diagPos * diagPos) + mix(0.18, 0.24, regDark) * (diagNeg * diagNeg) + 0.06 * regDark;
          float regCore = exp(-max(0.0, inward - 0.15) / 0.55);
          float regTailLight = exp(-inward / 2.2);
          float regTailDark  = exp(-inward / 3.8);
          float regTail = mix(regTailLight, regTailDark, regDark);
          float resY = luma(result);
          float regEaseLight = 1.0 / max(1.0 - 0.75 * resY, 0.25);
          float regEase = mix(regEaseLight, pow(max(1.0 - resY, 0.0), 0.25), regDarkRim);
          float regRimGain = 1.0 * clamp(v_c2.x / 0.6, 0.0, 1.5);
          float regCoreW = mix(0.21, 0.24, regDark) * (1.0 - tintChroma);
          float regTailW = mix(0.030, 0.055, regDark) * (1.0 - tintChroma);
          float lipY = resY;
          if (inward < 3.0 && regDarkRim < 0.999 && tintChroma < 0.999) {
            vec2 tang = vec2(-surfaceNormal.y, surfaceNormal.x) * 3.0;
            vec3 lt1 = backdrop(sampleBase + disp + tang);
            vec3 lt2 = backdrop(sampleBase + disp - tang);
            float avgBgY = (Y + luma(lt1) + luma(lt2)) * (1.0 / 3.0);
            lipY = clamp(luma(emission) + clamp(avgBgY * (1.0 + lift * (1.0 - avgBgY)) * transmittance, 0.0, 1.0), 0.0, 1.0);
          }
          float brightLip = smoothstep(0.77, 0.92, lipY) * (1.0 - regDarkRim) * (1.0 - tintChroma);
          float lipProfile = exp(-max(0.0, inward - 0.70) / 0.55);
          float tailShort = (v_pad.w < -0.5) ? shortening : 1.0;
          float regRim = (regRimGain * regLobe * (regEase * (regCoreW * regCore + regTailW * regTail) + 0.72 * brightLip * lipProfile) + spot * 0.10 * regCore) * solidFade * regMix * tailShort;
          float regDarkEff = is_dark ? (1.0 - brightTSaved) : darkMixSaved;
          float extRimCoreMask = 1.0 - smoothstep(0.55, 0.95, inward);
          vec3 rimSrc = mix(refractColor, extRimEnv, extRimValid * extRimCoreMask * (1.0 - tintChroma));
          float rimSrcY = luma(rimSrc);
          vec3 rimSrcChroma = rimSrc - vec3(rimSrcY);
          float rimPeak = max(0.0, max(rimSrcChroma.r, max(rimSrcChroma.g, rimSrcChroma.b)));
          float extRimW = extRimValid * extRimCoreMask * (1.0 - tintChroma);
          vec3 rimTarget = clamp(vec3(1.0 - rimPeak * 0.25 * extRimW) + rimSrcChroma * mix(1.0, mix(1.12, 1.40, regDarkEff), extRimW), 0.0, 1.0);
          vec3 neutralRimRes = mix(result, rimTarget, clamp(regRim, 0.0, 1.0));
          float gaRim = mix(ga, 1.0, clamp(regRim, 0.0, 1.0));
          if (extRimValid > 0.001 && inward < 1.2 && tintChroma < 0.999) {
            float extRimGate = smoothstep(0.0, 0.6, v_c2.x);
            float extDiff = smoothstep(0.02, 0.18, length(extRimEnv - rawRefractColor));
            float extLip = exp(-inward / 0.28) * (1.0 - smoothstep(0.65, 1.05, inward));
            float extDir = mix(0.62, 1.0, min(abs(rn.y) * 1.15, 1.0));
            float extY = luma(extRimEnv);
            vec3 extCh = extRimEnv - vec3(extY);
            float lightLum = clamp(mix(0.985, extY, mix(0.24, 0.14, extBlurT)), 0.84, 0.985);
            vec3 lightD = extCh * mix(0.95, 0.55, extBlurT);
            float sL = 1.0;
            if (lightD.r > 0.0001) sL = min(sL, (1.0 - lightLum) / lightD.r); else if (lightD.r < -0.0001) sL = min(sL, lightLum / (-lightD.r));
            if (lightD.g > 0.0001) sL = min(sL, (1.0 - lightLum) / lightD.g); else if (lightD.g < -0.0001) sL = min(sL, lightLum / (-lightD.g));
            if (lightD.b > 0.0001) sL = min(sL, (1.0 - lightLum) / lightD.b); else if (lightD.b < -0.0001) sL = min(sL, lightLum / (-lightD.b));
            vec3 extReflLight = clamp(vec3(lightLum) + lightD * clamp(sL, 0.0, 1.0), 0.0, 1.0);
            float darkLum = clamp(extY * 1.28 + 0.16, 0.0, 0.90);
            vec3 darkD = extCh * mix(2.15, 2.75, extBlurT);
            float sD = 1.0;
            if (darkD.r > 0.0001) sD = min(sD, (1.0 - darkLum) / darkD.r); else if (darkD.r < -0.0001) sD = min(sD, darkLum / (-darkD.r));
            if (darkD.g > 0.0001) sD = min(sD, (1.0 - darkLum) / darkD.g); else if (darkD.g < -0.0001) sD = min(sD, darkLum / (-darkD.g));
            if (darkD.b > 0.0001) sD = min(sD, (1.0 - darkLum) / darkD.b); else if (darkD.b < -0.0001) sD = min(sD, darkLum / (-darkD.b));
            vec3 extReflDark = clamp(vec3(darkLum) + darkD * clamp(sD, 0.0, 1.0), 0.0, 1.0);
            vec3 extRefl = mix(extReflLight, extReflDark, regDarkEff);
            float extMixW = clamp(mix(mix(0.65, 0.52, extBlurT), mix(0.88, 0.86, extBlurT), regDarkEff) * extRimGate * extDir * extLip * extDiff * extRimValid * solidFade * regMix * (1.0 - tintChroma), 0.0, 0.90);
            neutralRimRes = mix(neutralRimRes, extRefl, extMixW);
            gaRim = mix(gaRim, 1.0, extMixW);
          }
          if (tintChroma > 0.001) {
            float stainedT = isTailBubble ? (1.0 - smoothstep(0.81, 0.85, col.a)) : 0.0;
            float lightEnv = smoothstep(0.45, 0.85, Y) * stainedT;
            float tintCore = exp(-inward / 0.80);
            float tintTail = exp(-inward / 3.2);
            float lightRimMask = mix(1.0, smoothstep(0.38, 0.65, inward) * 0.40, lightEnv);
            float tintRimAmt = clamp(regRimGain * regLobe * (0.95 * tintCore + 0.12 * tintTail) * solidFade * regMix * tailShort * lightRimMask, 0.0, 1.0);
            vec3 rLin = pow(max(result, vec3(0.0)), vec3(2.2));
            float brightTint = smoothstep(0.40, 0.70, resY);
            vec3 tintLit = pow(clamp(rLin * (1.0 + mix(1.05, 0.65, brightTint) * tintRimAmt) + vec3(mix(0.007, 0.002, brightTint) * tintRimAmt), vec3(0.0), vec3(1.0)), vec3(1.0 / 2.2));
            #if MB_HAS_BUBBLE
            if (stainedT > 0.001) {
              float tReg = smoothstep(0.54, 0.62, col.a);
              float outerDarkW = (1.0 - smoothstep(0.28, 0.58, inward)) * lightEnv * solidFade * regMix;
              tintLit *= mix(1.0, 0.86, outerDarkW);
              float tintPeak = smoothstep(0.38, 0.62, inward) * exp(-max(0.0, inward - 0.65) / 0.55);
              float tintEdge = exp(-inward / 0.55);
              float rimProfile = mix(tintEdge, tintPeak, lightEnv);
              float rimStrength = mix(1.0, 0.82, lightEnv);
              float rimAmt = clamp(regRimGain * (regLobe * 0.68 + 0.10) * rimProfile * rimStrength * solidFade * regMix * stainedT * tailShort, 0.0, 0.68);
              vec3 specCol = clamp(col.rgb * mix(1.65, 1.45, tReg) + vec3(mix(0.24, 0.12, tReg)), vec3(0.0), vec3(1.0));
              tintLit = mix(tintLit, specCol, rimAmt);
            }
            #endif
            result = mix(neutralRimRes, tintLit, tintChroma);
            ga = mix(gaRim, mix(ga, 1.0, tintRimAmt), tintChroma);
          } else {
            result = neutralRimRes;
            ga = gaRim;
          }
        }
      }
      #endif
      #if MB_HAS_DROPLET
      if (isModernDrop) {
        float backdropLuma = clamp(Y, 0.0, 1.0);
        float brightBg = smoothstep(0.35, 0.75, backdropLuma);
        float liftGain = isRoleLoupe ? 0.020 : (isRoleTab ? 0.025 : (isRoleSeg ? 0.014 : 0.098));
        vec3 dropRes = clamp(refractColor + vec3(liftGain * pressAmt * (1.0 - backdropLuma)), 0.0, 1.0);
        float domeScale = clamp(v_rect.w / 38.4, 0.80, 1.35);
        float sizeGate = smoothstep(28.0, 36.0, v_rect.w);
        float roleVol = isRoleLoupe ? 0.0 : (isRoleSeg ? 0.65 : (isRoleTab ? mix(0.32, 0.30, brightBg) : 1.0));
        float upperFace = smoothstep(-0.15, 0.85, -surfaceNormal.y);
        float qTop = (inward - 8.5 * domeScale) / (6.2 * domeScale);
        float topEnv = exp(-qTop * qTop) * upperFace * smoothstep(0.55, 1.80, inward);
        dropRes *= (1.0 - mix(0.20, 0.082, brightBg) * roleVol * sizeGate * pressAmt * topEnv);
        float sideArc = pow(max(abs(surfaceNormal.x), 0.0), 1.6);
        float sideEnv = exp(-max(inward - 1.5, 0.0) / 4.2) * smoothstep(0.25, 1.20, inward);
        dropRes *= (1.0 - mix(0.16, 0.065, brightBg) * (isRoleLoupe ? 0.0 : (isRoleSeg ? 0.55 : (isRoleTab ? mix(0.25, 0.28, brightBg) : 1.0))) * sizeGate * pressAmt * sideArc * sideEnv);
        float lowerFace = smoothstep(0.10, 0.85, surfaceNormal.y);
        float lowEnv = exp(-max(inward - 2.0, 0.0) / 5.5) * smoothstep(0.50, 1.60, inward);
        dropRes = clamp(dropRes + vec3(mix(0.032, 0.025, brightBg) * lowerFace * lowEnv * (isRoleLoupe ? mix(0.65, 0.45, brightBg) : (isRoleSeg ? 0.45 : (isRoleTab ? mix(0.30, 0.60, brightBg) : 1.0))) * sizeGate * pressAmt), 0.0, 1.0);
        // iOS 27 3D crystal dome volume for lifted tab lens (1.4..13.5pt bevel wall + lower caustic; flat center >= 18pt):
        // silky translucent thickness shading strictly in the 1.4..13.5pt bevel wall + luminous lower caustic bounce;
        // flat center plateau (>= 18pt) stays 100% pure optical transparent glass (zero brightness shift, midDiff == 0).
        if (isRoleTab && tabRimS > 0.001 && pressAmt > 0.001 && inward < 14.0) {
          float wallBand = smoothstep(1.4, 4.2, inward) * (1.0 - smoothstep(8.2, 13.5, inward));
          float dirShade = mix(0.38, 1.0, smoothstep(-0.55, 0.75, -surfaceNormal.y) * 0.62 + 0.38 * abs(surfaceNormal.x));
          dropRes *= (1.0 - mix(0.14, 0.036, brightBg) * wallBand * dirShade * pressAmt * tabRimS);
          float botGlow = smoothstep(0.15, 0.90, surfaceNormal.y) * smoothstep(0.8, 2.6, inward) * (1.0 - smoothstep(5.0, 11.0, inward));
          dropRes = clamp(dropRes + vec3(mix(0.044, 0.026, brightBg) * botGlow * pressAmt * tabRimS), 0.0, 1.0);
        }
        // Stage A: Razor-thin inner 3D crystal specular rim (0.9pt crisp white crescent)
        bool isThinLens = isRoleTab || isRoleLoupe;
        if (pressAmt > 0.001 && inward < 12.0) {
          float litTop = max(-surfaceNormal.y, 0.0);
          float litBot = max(surfaceNormal.y, 0.0);
          float lobeFloor = isRoleTab ? mix(0.10, 0.28, tabRimS) : (isRoleLoupe ? 0.14 : 0.05);
          float dirLobe = 0.96 * (litTop * litTop * litTop) + 1.00 * (litBot * litBot * litBot) + lobeFloor;
          float rimStart = isRoleSw ? 0.60 : 0.45;
          float rimPeak  = isRoleSw ? 0.95 : 0.75;
          float rimRise = smoothstep(rimStart, rimPeak, inward);
          float rimInset = max(inward - rimPeak, 0.0);
          float rimEnv = rimRise * (0.90 * exp(-rimInset / 0.36) + 0.12 * exp(-rimInset / 1.15));
          float tabRimBoost = isRoleTab ? mix(0.28, 0.52, tabRimS) : (isRoleLoupe ? 0.34 : 0.24);
          float tabRimBright = isRoleTab ? mix(0.34, 0.58, tabRimS) : (isRoleLoupe ? 0.34 : 0.14);
          float rimStr = mix(tabRimBoost, tabRimBright, brightBg) * dirLobe * rimEnv * pressAmt;
          dropRes = mix(dropRes, vec3(1.0), clamp(rimStr, 0.0, 1.0));
        }
        // Stage B: Slim Apple-exact closed-form analytic 3D bevel wall (precision pearl-silver lip Y~214 on light, never thick black border)
        float across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.35);
        float invS = 1.0 / max(u_scale, 1.0);
        float hsWall = clamp(halfMinor / 19.2, 0.72, 1.25);
        float w0_top = (isRoleSw ? 0.30 : (isThinLens ? mix(0.18, 0.20, brightBg) : 0.24)) * hsWall;
        float w0_side = isThinLens ? max(0.24 * hsWall, 0.95 * invS) : max(0.52 * hsWall, 1.55 * invS);
        float w0_eff = mix(w0_top, w0_side, across);
        float L_eff  = (isThinLens ? mix(mix(0.08, 0.13, across), mix(0.10, 0.13, across), brightBg) : mix(0.12, 0.42, across)) * hsWall;
        float wallCov = mb_bevel_cov(sd_px, u_scale, w0_eff, L_eff);
        float wallRaw = clamp(wallCov / max(materialAlpha, 0.001), 0.0, 1.0);
        float wallBlend = wallRaw * (isThinLens ? 0.82 : 0.94) * pressAmt;
        if (wallBlend > 0.001) {
          vec3 envBg = backdrop(p + surfaceNormal * 1.2);
          float envY = luma(envBg);
          float envChroma = max(envBg.r, max(envBg.g, envBg.b)) - min(envBg.r, min(envBg.g, envBg.b));
          float brightEnv = smoothstep(0.35, 0.75, envY);
          float satEnv = smoothstep(0.10, 0.35, envChroma);
          float wallMix = isThinLens ? (wallRaw * mix(mix(0.62, 0.56, tabRimS), mix(0.92, 0.76, tabRimS), brightEnv) * pressAmt) : wallBlend;
          float tabMulDark = mix(0.50, 0.62, tabRimS);
          float tabMulBright = mix(mix(0.79, 0.72, across), mix(0.84, 0.79, across), tabRimS);
          float neutralMul = isThinLens ? mix(tabMulDark, tabMulBright, brightEnv) : mix(0.26, mix(0.80, 0.72, across), brightEnv);
          vec3 neutralTint = envBg * neutralMul;
          vec3 satTint = pow(max(envBg, vec3(0.0001)), vec3(1.25)) * mix(0.72, 0.84, isRoleTab ? tabRimS : 0.0);
          dropRes = mix(dropRes, mix(neutralTint, satTint, satEnv), wallMix);
        }
        // Stage C: Segmented prismatic edge dispersion AFTER Stage B
        if (!isRoleLoupe && pressAmt > 0.001 && inward < 12.0 && abs(v_pad.z) > 0.005) {
          float chromaGate = smoothstep(0.005, 0.04, abs(v_pad.z));
          float pBand = smoothstep(0.45, 0.75, inward) * (1.0 - smoothstep(1.35, 2.20, inward)) * pressAmt * chromaGate * (1.0 - tabRimS);
          float hw = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
          vec3 pDark = mix(vec3(-0.025, 0.015, 0.045), vec3(0.048, 0.012, -0.032), hw);
          vec3 pLight = mix(vec3(-0.085, 0.0, 0.0), vec3(-0.015, -0.075, -0.135), hw);
          vec3 pAdd = mix(pDark, pLight, brightBg);
          dropRes = clamp(dropRes + pAdd * pBand, 0.0, 1.0);
        }
        result = mix(result, dropRes, droplet);
      } else if (is_drop) {
        float backdropLuma = clamp(Y, 0.0, 1.0);
        float brightBg = smoothstep(0.35, 0.75, backdropLuma);
        float liftGain = isRoleTab ? 0.025 : (isRoleSeg ? 0.008 : 0.101);
        float lensLift = liftGain * pressAmt * (1.0 - backdropLuma) * (1.0 - dropHairline);
        result = clamp(result + vec3(lensLift), 0.0, 1.0);
        float domeScale = clamp(v_rect.w / 38.0, 0.85, 1.35);
        float sizeGate = smoothstep(28.0, 36.0, v_rect.w);
        float upperFace = smoothstep(0.0, 0.75, -surfaceNormal.y);
        float qDome = (inward - 9.2 * domeScale) / (5.6 * domeScale);
        float domeEnv = exp(-qDome * qDome) * upperFace * smoothstep(0.65, 1.85, inward);
        float domeStr = mix(0.196, 0.086, brightBg) * sizeGate;
        result *= (1.0 - domeStr * domeEnv * pressAmt);
        float lightSh = smoothstep(0.75, 1.80, inward) * (1.0 - smoothstep(4.5, 8.5, inward))
                      * upperFace * brightBg * sizeGate;
        result *= (1.0 - 0.032 * lightSh * pressAmt);
        if (pressAmt > 0.001 && inward < 12.0) {
          float along = surfaceNormal.y;
          float lit = max(along, 0.0);
          float opp = max(-along, 0.0);
          float lobe = 1.0 * (lit * lit * lit) + 1.0 * (opp * opp * opp) + 0.14;
          float insetPt = max(0.0, inward - 0.60);
          float core = exp(-insetPt / 0.48);
          float shoulder = exp(-insetPt / 1.8);
          float ease = pow(max(1.0 - clamp(luma(result), 0.0, 1.0), 0.0), 0.30);
          float rimGain = isRoleSeg ? 0.85 : (isRoleTab ? 0.75 : 1.0);
          float rimLight = pressAmt * rimGain * lobe * ease * (0.205 * core + 0.025 * shoulder) * (1.0 - dropHairline);
          result = mix(result, vec3(1.0), clamp(rimLight, 0.0, 1.0));
        }
        if (isRoleSeg && pressAmt > 0.01) {
          float prismBand = smoothstep(0.40, 0.80, inward) * (1.0 - smoothstep(1.15, 1.85, inward))
                          * (1.0 - dropHairline) * pressAmt;
          if (prismBand > 0.001) {
            float hW = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
            vec3 rawD = mix(vec3(-0.045, 0.015, 0.030), vec3(0.075, -0.015, -0.060), hW);
            vec3 darkPrism = (rawD - vec3(luma(rawD))) * 0.60 * prismBand;
            vec3 lightPrism = mix(vec3(-0.068, 0.0, 0.0), vec3(-0.055, -0.148, -0.188), hW) * prismBand;
            vec3 pD = mix(darkPrism, lightPrism, brightBg);
            float sP = 1.0;
            if (pD.r > 0.0001) sP = min(sP, (1.0 - result.r) / pD.r); else if (pD.r < -0.0001) sP = min(sP, result.r / (-pD.r));
            if (pD.g > 0.0001) sP = min(sP, (1.0 - result.g) / pD.g); else if (pD.g < -0.0001) sP = min(sP, result.g / (-pD.g));
            if (pD.b > 0.0001) sP = min(sP, (1.0 - result.b) / pD.b); else if (pD.b < -0.0001) sP = min(sP, result.b / (-pD.b));
            result = clamp(result + pD * clamp(sP, 0.0, 1.0), 0.0, 1.0);
          }
        }
        if (dropHairline > 0.001) {
          float across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.75);
          float shadeTB = mix(0.047, 0.161, brightBg);
          float shadeEnds = mix(0.063, 0.239, brightBg);
          float shade = mix(shadeTB, shadeEnds, across) * pressAmt;
          result = max(result - vec3(shade * dropHairline), vec3(0.0));
        }
      }
      #endif
      result = clamp(result + mb_dither(p * u_scale) / 255.0, 0.0, 1.0);
      // (c) External dark contour (iOS 27.0: Regular controls place their bevel contour strictly outside the silhouette so circles keep full geometric width)
      float extUseCov = ext_cov;
      float contourDir = mix(1.0, tangency, contourDirAmt);
      #if MB_HAS_REG_LIQUID
      if (outward > -0.5 && regMix > 0.001 && solidFade > 0.001) {
        float extAcross = pow(max(1.0 - rn.y * rn.y, 0.0), mix(1.6, 2.2, regDarkContour));
        float extRegDir = mix(mix(0.30, 1.0, extAcross), extAcross, regDarkContour);
        float extW0 = mix(0.28, 0.36, extAcross);
        float extL  = mix(0.08, 0.14, extAcross);
        float regExtCov = mb_bevel_cov(outward, u_scale, extW0, extL);
        extUseCov = mix(ext_cov, regExtCov, regMix);
        contourDir = mix(contourDir, extRegDir, regMix);
      }
      #endif
      float extTintSuppress = isTailBubble ? mix(1.0 - smoothstep(0.08, 0.16, colChroma), 1.0, prominentT) : 1.0;
      float extA = extUseCov * contourStr * contourDir * extTintSuppress * v_c2.w;
      float visA = materialAlpha * v_c2.w;
      if (u_through > 0.5) ga = max(ga, max(result.r, max(result.g, result.b)));
      float outA = clamp(visA * ga + extA, 0.0, 1.0) * cover;
      if (u_through > 1.5) {
        float covA = clamp(visA + extA, 0.0, 1.0) * cover;
        float eraseK = (1.0 - outA > 1e-4 && cover > 1e-4) ? clamp((covA - outA) / (1.0 - outA), 0.0, 1.0) / cover : 0.0;
        o = vec4(0.0, 0.0, 0.0, eraseK);
        return;
      }
      o = vec4(result * visA, clamp(visA * ga + extA, 0.0, 1.0));
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 8
    if (kind == 8) {
      vec4 s_rr = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
      float d = sd_rr(p, v_rect, s_rr);
      float materialAlpha = clamp(0.5 - d * u_scale, 0.0, 1.0);
      if (materialAlpha < 0.005) discard;
      float halfMinor = max(min(v_rect.z, v_rect.w) * 0.5, 1.0);
      float inward = max(-d, 0.0);
      float rawBevel = max(v_c2.y, 0.0);
      float rawAmount = max(v_c2.z, 0.0);
      float lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
      float bevel = rawBevel * lensScale;
      float amount = rawAmount * lensScale;
      vec2 disp = vec2(0.0, 0.0);
      if (inward < bevel && bevel > 0.001 && amount > 0.001) {
        float e = 0.5;
        vec2 grad = vec2(
          sd_rr(p + vec2(e, 0.0), v_rect, s_rr) - sd_rr(p - vec2(e, 0.0), v_rect, s_rr),
          sd_rr(p + vec2(0.0, e), v_rect, s_rr) - sd_rr(p - vec2(0.0, e), v_rect, s_rr)
        ) / (2.0 * e);
        float gradLen = length(grad);
        vec2 surfaceNormal = gradLen > 0.0001 ? grad / gradLen : vec2(0.0, 0.0);
        float shortening = sqrt(clamp(gradLen, 0.0, 1.0));
        float bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
        // Sharp optical contour lenses (blur == 0, e.g. lifted tab lens icons) use a strictly monotonic quadratic
        // profile (max |dmag/dinw| = 2*amount/bevel < 1) so thin icon strokes magnify smoothly along the glass contour
        // without ever folding backwards or detaching at inward -> 0; defocused morph lenses keep the spherical curve.
        float curve = (v_p.w <= 0.05) ? (bevelX * bevelX) : (1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0)));
        float mag = amount * curve * shortening;
        disp = surfaceNormal * (-mag);
      }
      vec2 uv = (p + disp) * u_map.xy + u_map.zw;
      vec4 fg = vec4(0.0);
      if (uv.x >= u_uvc.x && uv.x <= u_uvc.z && uv.y >= u_uvc.y && uv.y <= u_uvc.w) {
        fg = texture(u_bd, uv);
      }
      o = fg * (materialAlpha * col.a);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 2 || ONE_KIND == 4 || ONE_KIND == 5 || ONE_KIND == 16
    vec2 hs = v_rect.zw * 0.5;
    vec2 c = v_rect.xy + hs;
    // worked out as near the curve as its cover, its edge or its blur reaches
    float band = 1.0 + 2.0 / u_scale + (kind == 2 ? max(v_p.w, 0.5) : max(v_p.z, 0.0));
    // (its corner by p: v_rr, each its own)
    vec2 local_q = axis_aligned && (kind == 4 || (u_blur_layer && (kind == 0 || kind == 2)))
        ? local_px / u_scale - hs : p - c;
    float rad = mb_corner_of(local_q, v_rr);
    float d = mb_sd_box(local_q, hs, rad, band);
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5
    bool tail_05 = (kind == 0 || kind == 5) && v_pad.w < -0.5 && v_pad.y == 0.0 && v_pad.z == 0.0;
    vec4 s_rr0 = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
    if (tail_05) {
      d = sd_bubble_shape(p, v_rect, s_rr0, v_pad.w);
    } else if ((kind == 0 && v_pad.w >= 0.0) || kind == 5) {
      d = notch_cut(d, p, v_rect, v_pad);
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 4
    if (kind == 4) {
      vec2 uv = v_c2.xy + clamp(axis_aligned ? local_px / size_px : (p - v_rect.xy) / v_rect.zw, 0.0, 1.0) * v_c2.zw;
      vec2 dudx = (axis_aligned ? dFdx(vec2(gl_FragCoord.x, u_top - gl_FragCoord.y)) / max(size_px, 1e-6) : dFdx(p) / max(v_rect.zw, 1e-6)) * v_c2.zw;
      vec2 dudy = (axis_aligned ? dFdy(vec2(gl_FragCoord.x, u_top - gl_FragCoord.y)) / max(size_px, 1e-6) : dFdy(p) / max(v_rect.zw, 1e-6)) * v_c2.zw;
      vec4 pic = mb_sample_pic(clamp(uv, 0.0, 1.0), dudx, dudy);
      if (v_pad.z >= -0.5) pic = mb_convert_ext_tex(pic, u_gamut);
      float edge = clamp(0.5 - d * u_scale, 0.0, 1.0);
      if (v_pad.z > 0.5) {
        // Only picture edges inside the frame cut it; the frame's clip covers shared edges once.
        vec2 size = v_rect.zw / v_c2.zw, lo = v_rect.xy - v_c2.xy * size, hi = lo + size;
        vec2 a = lo - p, b = p - hi;
        if (axis_aligned) { a = -v_c2.xy * size - local_px / u_scale; b = local_px / u_scale - (1.0 - v_c2.xy) * size; }
        if (v_c2.x >= 0.0) a.x = -1e9; if (v_c2.y >= 0.0) a.y = -1e9;
        if (v_c2.x + v_c2.z <= 1.0) b.x = -1e9; if (v_c2.y + v_c2.w <= 1.0) b.y = -1e9;
        vec2 q = max(a, b);
        float pd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
        pic *= v_pad.w * clamp(0.5 - pd * u_scale, 0.0, 1.0);
        pic += vec4(col.rgb * v_pad.y, v_pad.y) * (1.0 - pic.a);
        if (v_pad.x < 0.5 && max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) <= 0.0 &&
            max(max(v_rc.x, v_rc.y), max(v_rc.z, v_rc.w)) > 0.0 &&
            (axis_aligned
                // (in pixels as its rect_px, the clip quantized: damage span_shift.pion span_pic_inside)
                ? all(greaterThanEqual(mb_qpx4(v_rclip, u_scale).xy, v_rot.zw)) && all(lessThanEqual(mb_qpx4(v_rclip, u_scale).zw - v_rot.zw, size_px))
                : all(greaterThanEqual(v_rclip.xy, v_rect.xy)) && all(lessThanEqual(v_rclip.zw, v_rect.xy + v_rect.zw)))) edge = 1.0;
      } else if (v_pad.z < -0.5) {
        // Template alpha-mask tint (matches pixels::tinted / SwiftUI .renderingMode(.template)).
        pic = vec4(col.rgb * pic.a, pic.a);
      } else if (v_p.z > 0.0) {
        // the edge it took in (view_host.pion picture_take_ring: p.z its width, col.rgb its colour, pad.y its alpha):
        // over it inside its box, both cut once by its one outer edge below, no a (1 - a) of it left at that edge
        float inner = clamp(0.5 - (d + v_p.z) * u_scale, 0.0, 1.0);
        vec4 bc = vec4(col.rgb, 1.0) * v_pad.y;
        pic = mix(bc + pic * (1.0 - bc.a), pic, inner);
      } else {
        pic.rgb *= col.rgb;
      }
      if (v_p.w > 0.0) pic.rgb = mix(pic.rgb, vec3(dot(pic.rgb, mb_luma_weights(u_gamut))), v_p.w);
      o = pic * (col.a * edge);
      return;
    }
    #endif
    #if ONE_KIND < 0
    if (kind == 17) {
      vec2 lp = v_ramp.xy;
      vec2 sz = max(v_p.zw, vec2(1e-6));
      vec2 lhs = sz * 0.5;
      vec2 lq = lp - lhs;
      vec4 r4 = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
      float kband = v_pad.z > 0.0 ? v_pad.z : 1e9;
      float ld = mb_sd_box(lq, lhs, mb_corner_of(lq, r4), kband);
      float fw = max(length(vec2(dFdx(ld), dFdy(ld))), 1e-4);
      float edge = clamp(0.5 - ld / fw, 0.0, 1.0);
      vec2 uv_raw = v_c2.xy + (lp / sz) * v_c2.zw;
      vec2 uv = v_c2.xy + clamp(lp / sz, 0.0, 1.0) * v_c2.zw;
      vec2 dudx = dFdx(uv_raw);
      vec2 dudy = dFdy(uv_raw);
      vec4 pic = textureGrad(u_img, clamp(uv, 0.0, 1.0), dudx, dudy);
      pic = mb_convert_ext_tex(pic, u_gamut);
      pic.rgb *= col.rgb;
      o = pic * (col.a * edge);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 2
    if (kind == 2) {
      bool p3_dither = (int(u_gamut + 0.5) & 1) != 0;
      // inside its box alone (c2.x below 0, CSS's inset box-shadow): what lies outside the hole its edge makes (moved
      // by c2.yz, pulled in by c2.w, its corners less c2.w) inside the box, blurred by p.w (0: a sharp edge, the
      // box's cover less the hole's, so an edge the hole shares with the box leaves nothing)
      if (v_c2.x < -0.5) {
        vec2 q = local_q - v_c2.yz;
        vec2 hh = max(hs - vec2(v_c2.w), vec2(0.0));
        float r0 = mb_corner_of(q, v_rr); float hr_abs = max(abs(r0) - v_c2.w, 0.0); float hr = r0 < 0.0 ? -hr_abs : hr_abs;
        float inb = clamp(0.5 - d * u_scale, 0.0, 1.0);
        float sa = v_p.w > 0.0 ? inb * (1.0 - mb_shadow(q, hh, hr, v_p.w))
                               : max(inb - clamp(0.5 - mb_sd_box(q, hh, hr, band) * u_scale, 0.0, 1.0), 0.0);
        float eff_a = col.a * sa;
        if (p3_dither && eff_a > 0.0 && eff_a < 1.0) eff_a = clamp(eff_a + mb_dither(p * u_scale) / 255.0, 0.0, 1.0);
        o = vec4(col.rgb, 1.0) * eff_a;
        return;
      }
      if (v_pad.x <= -2.5) {
        vec4 s_rr2 = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
        float d_sh = sd_popover_arrow(p, v_rect, s_rr2, v_pad.x);
        float sig = max(v_p.w, 0.25);
        float a = 0.5 * (1.0 - mb_erf(d_sh / (sig * 1.41421356)));
        if (v_c2.x > 0.5) {
          float db = sd_popover_arrow(p + vec2(0.0, v_c2.y), v_rect, s_rr2, v_pad.x);
          a *= clamp(0.5 + db * u_scale, 0.0, 1.0);
        }
        float eff_a = col.a * a;
        if (p3_dither && eff_a > 0.0 && eff_a < 1.0) eff_a = clamp(eff_a + mb_dither(p * u_scale) / 255.0, 0.0, 1.0);
        o = vec4(col.rgb, 1.0) * eff_a;
        return;
      }
      // as Core Animation's: the shape blurred, sigma its radius (corner.sl mb_shadow)
      float a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
      // glass's: only outside its box (c2.y above it)
      if (v_c2.x > 0.5) {
        vec2 q = local_q + vec2(0.0, v_c2.y);
        float db = mb_sd_box(q, hs, mb_corner_of(q, v_rr), band);
        a *= clamp(0.5 + db * u_scale, 0.0, 1.0);
      }
      float eff_a = col.a * a;
      if (p3_dither && eff_a > 0.0 && eff_a < 1.0) eff_a = clamp(eff_a + mb_dither(p * u_scale) / 255.0, 0.0, 1.0);
      o = vec4(col.rgb, 1.0) * eff_a;
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5 || ONE_KIND == 16
    float a = clamp(0.5 - d * u_scale, 0.0, 1.0);
    #if ONE_KIND < 0 || ONE_KIND == 16
    // Plain non-adaptive kind-0 boxes share ONE_KIND=16 on the base VS; gate the gradient path on the instance's
    // real kind in v_p.y so kind-0 instances fall through to the fill/border/hollow path below.
    if (kind == 16 && int(v_p.y + 0.5) == 16) {
      // a linear gradient (CSS's): col at its start, c2 at its end, along pad.yz through its middle, as long as its
      // corners need; mixed premultiplied, dithered as it is written to 8 bits (corner.sl mb_dither)
      vec2 gd = v_pad.yz / max(length(v_pad.yz), 1e-6);
      float gt = clamp(dot(p - c, gd) / max(abs(v_rect.z * gd.x) + abs(v_rect.w * gd.y), 1e-6) + 0.5, 0.0, 1.0);
      vec4 gf = mix(vec4(col.rgb, 1.0) * col.a, vec4(v_c2.rgb, 1.0) * v_c2.a, gt);
      gf.rgb = clamp(gf.rgb + vec3(mb_dither(p * u_scale) * gf.a / 255.0), vec3(0.0), vec3(gf.a));
      o = gf * a;
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 5
    if (kind == 5) {
      // frosted: the blurred copy, saturated, the tint over it; the rim (a hairline inside the edge, the top left lit,
      // the foot and right less), 0.5 wide
      bool prog_glass = (v_pad.z < -0.5);
      if (prog_glass && u_through > 0.5) {
        vec4 b4 = backdrop4(p);
        vec3 g3 = b4.rgb;
        float ga = b4.a;
        float f_clamped = clamp(fade_r, 0.0, 1.0);
        float soft_w;
        if (v_pad.z < -1.5) {
          vec2 p1 = mb_unpack_pair(v_pad.y);
          vec2 p2 = mb_unpack_pair(v_pad.w);
          soft_w = mb_prog_bezier(f_clamped, vec4(p1, p2));
        } else {
          float s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
          float s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
          float m_soft = 0.52 * s3 + 0.48 * s5;
          soft_w = pow(max(m_soft, 0.0), 0.92);
        }
        float ps = soft_w;
        float sat = mix(1.0, v_p.z, ps);
        g3 = max(mix(vec3(luma(g3)), g3, sat), vec3(0.0));
        ga = min(max(ga, max(g3.r, max(g3.g, g3.b))), 1.0);
        float ta = col.a * soft_w;
        g3 = g3 * (1.0 - ta) + col.rgb * ta;
        ga = ga * (1.0 - ta) + ta;
        if (v_c2.x + v_c2.y + v_c2.z > 0.0) {
          float edge = clamp(0.5 + (d + 0.5) * u_scale, 0.0, 1.0);
          float lit = clamp(0.5 + (tail_05 ? sd_bubble_shape(p - 0.5, v_rect, s_rr0, v_pad.w) : notch_cut(sd_rr(p - 0.5, v_rect, v_rr), p - 0.5, v_rect, v_pad)) * u_scale, 0.0, 1.0);
          float back = clamp(0.5 + (tail_05 ? sd_bubble_shape(p + 0.5, v_rect, s_rr0, v_pad.w) : notch_cut(sd_rr(p + 0.5, v_rect, v_rr), p + 0.5, v_rect, v_pad)) * u_scale, 0.0, 1.0);
          vec4 w4 = vec4(g3, ga);
          w4 = mix(w4, vec4(1.0), v_c2.x * edge);
          w4 = mix(w4, vec4(1.0), v_c2.y * lit);
          w4 = mix(w4, vec4(1.0), v_c2.z * back);
          g3 = w4.rgb;
          ga = w4.a;
        }
        float dn = mb_dither(p * u_scale) * ps / 255.0;
        if (ga > 0.0 && ga < 1.0) ga = clamp(ga + dn, 0.0, 1.0);
        g3 = clamp(g3 + dn, vec3(0.0), vec3(ga));
        float edge_a = smoothstep(0.0, 0.04, fade_r);
        float visA = a * v_c2.w * edge_a;
        if (u_through > 1.5) {
          float outA = clamp(visA * ga, 0.0, 1.0) * cover;
          float covA = clamp(visA, 0.0, 1.0) * cover;
          float eraseK = (1.0 - outA > 1e-4 && cover > 1e-4) ? clamp((covA - outA) / (1.0 - outA), 0.0, 1.0) / cover : 0.0;
          o = vec4(0.0, 0.0, 0.0, eraseK);
          return;
        }
        o = vec4(g3, ga) * visA;
        return;
      }
      vec3 g3 = backdrop(p);
      // UIScrollEdgeEffect.soft's veil and saturation follow its mask, Core Animation's easeInEaseOut
      // (cubic-bezier(0.42, 0, 0.58, 1)) closed form within 1/255: 0.52 smoothstep + 0.48 smootherstep, to the 0.92
      float f_clamped = clamp(fade_r, 0.0, 1.0);
      float soft_w;
      if (prog_glass && v_pad.z < -1.5) {
        vec2 p1 = mb_unpack_pair(v_pad.y);
        vec2 p2 = mb_unpack_pair(v_pad.w);
        soft_w = mb_prog_bezier(f_clamped, vec4(p1, p2));
      } else {
        float s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
        float s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
        float m_soft = 0.52 * s3 + 0.48 * s5;
        soft_w = pow(max(m_soft, 0.0), 0.92);
      }
      float ps = prog_glass ? soft_w : 1.0;
      float sat = prog_glass ? mix(1.0, v_p.z, ps) : v_p.z;
      g3 = max(mix(vec3(luma(g3)), g3, sat), 0.0);
      float ta = prog_glass ? (col.a * soft_w) : col.a;
      g3 = g3 * (1.0 - ta) + col.rgb * ta;
      if (v_c2.x + v_c2.y + v_c2.z > 0.0) {
        float edge = clamp(0.5 + (d + 0.5) * u_scale, 0.0, 1.0);
        float lit = clamp(0.5 + (tail_05 ? sd_bubble_shape(p - 0.5, v_rect, s_rr0, v_pad.w) : notch_cut(sd_rr(p - 0.5, v_rect, v_rr), p - 0.5, v_rect, v_pad)) * u_scale, 0.0, 1.0);
        float back = clamp(0.5 + (tail_05 ? sd_bubble_shape(p + 0.5, v_rect, s_rr0, v_pad.w) : notch_cut(sd_rr(p + 0.5, v_rect, v_rr), p + 0.5, v_rect, v_pad)) * u_scale, 0.0, 1.0);
        g3 = mix(g3, vec3(1.0), v_c2.x * edge);
        g3 = mix(g3, vec3(1.0), v_c2.y * lit);
        g3 = mix(g3, vec3(1.0), v_c2.z * back);
      }
      // dithered as it is written to 8 bits, so its slopes do not band (corner.sl mb_dither)
      g3 += mb_dither(p * u_scale) * ps / 255.0;
      float edge_a = prog_glass ? smoothstep(0.0, 0.04, fade_r) : 1.0;
      o = vec4(g3, 1.0) * (a * v_c2.w * edge_a);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 16
    vec4 fill = vec4(col.rgb, 1.0) * col.a;
    if (v_p.z > 0.0) {
      float inner = clamp(0.5 - (d + v_p.z) * u_scale, 0.0, 1.0);
      if (v_c2.a < 0.0) {
        float ra = min(-v_c2.a, 1.0);
        float denom = 1.0 - a * (1.0 - inner) * cover * ra;
        o = (col.a > 0.0 && denom > 1e-4 && cover > 1e-4) ? fill * min((a * inner) / denom, 1.0 / cover) : vec4(0.0);
        return;
      }
      vec4 bc = vec4(v_c2.rgb, 1.0) * v_c2.a;
      fill = mix(bc, fill, inner);
    }
    o = fill * a;
    #endif
    #endif
    #endif
  }
  #if (ONE_KIND < 0 || ONE_KIND == 4) && !defined(MB_PLAIN_CLIP) && !defined(MB_ROUND_CLIP)
  float reveal_cover(vec2 cp, vec2 at_p, vec2 fpx, bool px_clip) {
    vec4 oq = mb_qpx4(v_oclip, u_scale);
    vec2 from_c = px_clip ? (fpx - 0.5 * (oq.xy + oq.zw)) / u_scale : cp - 0.5 * (v_oclip.xy + v_oclip.zw);
    float core_r = -v_orc.x;
    float band_w = max(core_r * (-v_ors.x), 1.0 / u_scale);
    float t = clamp((length(from_c) - core_r) / band_w, 0.0, 1.0);
    float cov = t * t * (3.0 - 2.0 * t);
    if (t > 0.0 && t < 1.0) {
      vec2 px = at_p * u_scale;
      float guard = min(2.0 * min(cov, 1.0 - cov), 2.0 / 255.0);
      cov += mb_dither(px + floor(px.yx * 0.5)) * guard;
    }
    return cov;
  }
  #endif
  // cut to its square, hard; then to its rounded rects, covered as edges are
  void main() {
    v_p = v_packed;
    float fade_mask = floor(v_packed.y / 32.0);
    v_p.y -= fade_mask * 32.0;
    vec2 sm0 = unpackSnorm2x16(v_rs_ors.x), sm1 = unpackSnorm2x16(v_rs_ors.y);
    vec2 sm2 = unpackSnorm2x16(v_rs_ors.z), sm3 = unpackSnorm2x16(v_rs_ors.w);
    v_rs = vec4(sm0.x, sm1.x, sm2.x, sm3.x);
    v_ors = vec4(sm0.y, sm1.y, sm2.y, sm3.y);
    vec2 at_p = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) / u_scale + u_origin;
    vec2 p = at_p, cp = at_p;
    float rl = dot(v_rot.xy, v_rot.xy);
    if (rl > 0.5) {
      vec2 cs = rl > 2.0 ? v_rot.xy * 0.5 : v_rot.xy;
      vec2 d = at_p - v_rot.zw;
      p = v_rot.zw + vec2(cs.x * d.x + cs.y * d.y, -cs.y * d.x + cs.x * d.y);
      cp = rl > 2.0 ? at_p : p;
    }
    float cover = 1.0;
    // cut to its square, hard; then to its rounded rects, covered as edges are: where cp is the pixel itself, in pixels
    // against the clips' edges quantized (mb_qpx), so a pixel moved whole pixels with them is cut and covered the same
    bool px_clip = rl <= 0.5 || rl > 2.0;
    vec2 fpx = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) + u_origin * u_scale;
    vec2 lp;
    if (px_clip) {
      vec4 cq = mb_qpx4(v_clip, u_scale);
      if (fpx.x < cq.x || fpx.y < cq.y || fpx.x > cq.z || fpx.y > cq.w) discard;
    } else if (cp.x < v_clip.x || cp.y < v_clip.y || cp.x > v_clip.z || cp.y > v_clip.w) discard;
  #ifdef MB_PLAIN_CLIP
    bool rounded = max(max(v_rc.x, v_rc.y), max(v_rc.z, v_rc.w)) > 0.0;
    // The VS may have cleared all four radii. Where one remains, even a straight side has coverage.
    if (rounded) {
      vec4 lc = mb_clip_at(v_rclip, cp, fpx, px_clip, lp);
      float d = mb_sd_clip(lp, lc, vec4(0.0), vec4(0.0), 1.0 + 2.0 / u_scale);
      cover = clamp(0.5 - d * u_scale, 0.0, 1.0);
      if (cover <= 0.0) discard;
    }
  #elif defined(MB_COMPACT) && !defined(MB_ROUND_CLIP)
    for (int i = 0; i < 2; ++i) {
      bool inner = i == 0;
      vec4 r = inner ? v_rc : v_orc;
      bool positive = max(max(r.x, r.y), max(r.z, r.w)) > 0.0;
      bool exclude = !inner && !positive && min(min(r.x, r.y), min(r.z, r.w)) < 0.0;
      #if ONE_KIND < 0 || ONE_KIND == 4
      if (exclude && v_ors.x < 0.0 && v_ors.x > -0.5) {
        cover *= reveal_cover(cp, at_p, fpx, px_clip);
        if (cover <= 0.0) discard;
      } else
      #endif
      if (positive || exclude) {
        vec4 lc = mb_clip_at(inner ? v_rclip : v_oclip, cp, fpx, px_clip, lp);
        float a = clip_cover(lp, lc, positive ? r : -r, inner ? v_rs : v_ors, u_scale);
        cover *= exclude ? (1.0 - a) : a;
        if (cover <= 0.0) discard;
      }
    }
  #else
    if (max(max(v_rc.x, v_rc.y), max(v_rc.z, v_rc.w)) > 0.0) {
      vec4 lc = mb_clip_at(v_rclip, cp, fpx, px_clip, lp);
    #ifdef MB_ROUND_CLIP
      cover = clip_cover(lp, lc, v_rc, vec4(0.0), u_scale);
    #else
      cover = clip_cover(lp, lc, v_rc, v_rs, u_scale);
    #endif
      if (cover <= 0.0) discard;
    }
    #ifndef MB_ROUND_CLIP
    // and by the clip outside it, where it has one (positive orc: intersection; negative orc: rounded exclusion)
    bool orc_pos = max(max(v_orc.x, v_orc.y), max(v_orc.z, v_orc.w)) > 0.0;
    bool orc_neg = !orc_pos && min(min(v_orc.x, v_orc.y), min(v_orc.z, v_orc.w)) < 0.0;
    #if ONE_KIND < 0 || ONE_KIND == 4
    if (orc_neg && v_ors.x < 0.0 && v_ors.x > -0.5) {
      cover *= reveal_cover(cp, at_p, fpx, px_clip);
      if (cover <= 0.0) discard;
    } else
    #endif
    if (orc_pos || orc_neg) {
      vec4 olc = mb_clip_at(v_oclip, cp, fpx, px_clip, lp);
      float oc = clip_cover(lp, olc, orc_pos ? v_orc : -v_orc, v_ors, u_scale);
      cover *= orc_pos ? oc : (1.0 - oc);
      if (cover <= 0.0) discard;
    }
    #endif
  #endif
    // and faded out towards a cut, each pixel by where it is (scene.pion 52-59)
    int kind = (MB_SINGLE_LIQUID != 0) ? 6 : (ONE_KIND >= 0 ? ONE_KIND : int(v_p.y + 0.5));
    bool prog_glass = (kind == 5 && v_pad.z < -0.5);
    float fade_r = 1.0;
    if (kind != 17) {
      vec4 ramp = clamp(v_ramp, 0.0, 1.0);
      bvec4 eased = notEqual(ivec4(int(fade_mask)) & ivec4(1, 2, 4, 8), ivec4(0));
      bool in_smooth = false;
      if (!prog_glass && any(eased)) {
        // A zero ramp discards below. Ignore completed smooth edges beside a linear ramp.
        in_smooth = any(lessThan(mix(vec4(1.0), ramp, eased), vec4(1.0)));
        // 1 - u^3 (4 - 3u), u = 1 - t: flat to C2 where it leaves whole, steepest at t = 1/3, flat (C1) at the cut
        vec4 rq = 1.0 - ramp;
        ramp = mix(ramp, 1.0 - rq * rq * rq * (4.0 - 3.0 * rq), eased);
      }
      fade_r = ramp.x * ramp.y * ramp.z * ramp.w;
      if (fade_r <= 0.0) discard;
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 4 || ONE_KIND == 16
      // Plain boxes share ONE_KIND=16 with gradients. Check the actual instance: boxes and pictures, not gradients.
      // Cross the Bayer phases so each 16px row and column has zero mean in window pixels.
      int dk = int(v_p.y + 0.5);
      if (in_smooth && (dk == 0 || dk == 4)) {
        vec2 px = at_p * u_scale;
        float guard = min(2.0 * min(fade_r, 1.0 - fade_r), 2.0 / 255.0);
        fade_r += mb_dither(px + floor(px.yx * 0.5)) * guard;
      }
  #endif
      if (!prog_glass) {
        cover *= fade_r;
        if (cover <= 0.0) discard;
      }
    }
    shade(p, fade_r, cover);
    o *= cover;
  }`,Gp=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,zp=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_rot;
  flat in vec4 v_rect;
  flat in vec4 v_color;
  flat in vec4 v_clip;
  uniform float u_scale;
  uniform float u_top;
  uniform bool u_blur_layer;
  uniform float u_gamut;
  uniform vec2 u_origin;
  out vec4 o;
  // A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
  // it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
  // where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
  highp float mb_qpx(highp float c, highp float s) {
    highp float p = c * s;
    if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) return p;
    return floor(p * 64.0 + 0.5) / 64.0;
  }
  void main() {
    vec2 fp = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y);
    vec2 p = fp / u_scale;
    vec4 cq = vec4(mb_qpx(v_clip.x, u_scale), mb_qpx(v_clip.y, u_scale), mb_qpx(v_clip.z, u_scale), mb_qpx(v_clip.w, u_scale));
    if (fp.x < cq.x || fp.y < cq.y || fp.x > cq.z || fp.y > cq.w) discard;
    vec2 hs = v_rect.zw * 0.5;
    vec2 q = abs(u_blur_layer ? (vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) - v_rot.zw) / u_scale - hs : p - (v_rect.xy + hs)) - hs;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    o = (vec4(v_color.rgb, 1.0) * v_color.a) * clamp(0.5 - d * u_scale, 0.0, 1.0);
  }`,nE=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,iE=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${j_}
  ${Qw}
  #endif
  // The backdrop's passes: u_a.xy the source's texel, u_a.z 1 halving (dual Kawase's down), 2 a Gaussian along u_b.zw
  // of deviation u_a.w (texels), 7 that Gaussian both ways at once, 8 two halvings at once; u_b.xy the last texel's
  // centre of what the source holds
  uniform highp sampler2D u_src;
  #if POST_MODE == 0 || POST_MODE == 4
  uniform highp sampler2D u_lv1;
  uniform highp sampler2D u_lv2;
  #endif
  #if POST_MODE == 0 || POST_MODE == 4 || POST_MODE == 5
  uniform highp sampler2D u_lv3;
  #endif
  uniform vec4 u_a;
  uniform vec4 u_b;
  #if POST_MODE == 0 || POST_MODE == 3 || POST_MODE == 4 || POST_MODE == 5 || POST_MODE == 7
  uniform vec4 u_c[9];
  #endif
  out vec4 o;
  #if POST_MODE == 0 || POST_MODE == 4
  // Explicit taps avoid array constructors rejected by some Mali GLSL ES compilers.
  vec4 mb_prog_row(vec4 ux, float y, float p1, float p2) {
    return texture(u_src, vec2(ux.x, y)) * p2
         + texture(u_src, vec2(ux.y, y)) * p1
         + texture(u_src, vec2(ux.z, y)) * p1
         + texture(u_src, vec2(ux.w, y)) * p2;
  }
  // A progressive blur's look at deviation target_px (whole-size pixels) from its levels: u_src whole size, u_lv1..3
  // each Gaussian to sp^(j/k); under lv1's an exact 3x3 / 7x7 Gaussian of u_src going over to lv1, above it between
  // the levels by the log of the deviation, at sp or more the top level itself
  float mb_prog_bezier(float r, vec4 cb) {
    float x = 1.0 - clamp(r, 0.0, 1.0);
    if (x <= 0.0) return 1.0;
    if (x >= 1.0) return 0.0;
    float ax = 3.0 * cb.x - 3.0 * cb.z + 1.0;
    float bx = 3.0 * cb.z - 6.0 * cb.x;
    float cx = 3.0 * cb.x;
    float lo = 0.0, hi = 1.0, t = x, step = 1.0;
    for (int i = 0; i < 24; i++) {
      float fx = ((ax * t + bx) * t + cx) * t - x;
      if (fx == 0.0) break;
      if (fx < 0.0) lo = t; else hi = t;
      if (hi - lo <= 2e-6) { t = 0.5 * (lo + hi); break; }
      float dx = (3.0 * ax * t + 2.0 * bx) * t + cx;
      if (dx > 1e-6 && abs(2.0 * fx) < step * dx) {
        float dt = fx / dx;
        float nt = t - dt;
        if (nt > lo && nt < hi) {
          if (abs(dt) <= 2e-6 && dx > 0.02) { t = nt; break; }
          step = abs(dt);
          t = nt;
          continue;
        }
      }
      step = 0.5 * (hi - lo);
      t = 0.5 * (lo + hi);
    }
    float u = 1.0 - t;
    float y = 3.0 * u * u * t * cb.y + 3.0 * u * t * t * cb.w + t * t * t;
    return clamp(1.0 - y, 0.0, 1.0);
  }
  vec4 mb_prog_pyr(vec2 fc, vec4 m0, vec4 m1, vec4 m2, vec4 m3, float sp, float kf, float target_px) {
    int ki = int(kf + 0.5);
    if (target_px >= sp) {
      if (ki <= 1) return texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw));
      if (ki == 2) return texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw));
      return texture(u_lv3, clamp(fc * m3.xy, m3.xy * 4.0, m3.zw));
    }
    float sig1 = pow(sp, 1.0 / kf);
    if (target_px <= sig1 || kf <= 1.05) {
      vec2 uv0_min = m0.xy * 0.5, uv0_max = m0.zw;
      vec2 c_uv = fc * m0.xy;
      vec4 g_small;
      if (target_px <= 0.01) {
        g_small = texture(u_src, clamp(c_uv, uv0_min, uv0_max));
      } else if (target_px <= 0.55) {
        // Exact separable 3x3 Gaussian via 2x2 bilinear taps (center weight 0.5 split across +-o1)
        float inv2 = -0.5 / (target_px * target_px);
        float w1 = exp(inv2);
        float o1 = w1 / (0.5 + w1);
        vec2 ox = vec2(o1, 0.0) * m0.xy;
        vec2 oy = vec2(0.0, o1) * m0.xy;
        g_small = (texture(u_src, clamp(c_uv - ox - oy, uv0_min, uv0_max)) +
                   texture(u_src, clamp(c_uv + ox - oy, uv0_min, uv0_max)) +
                   texture(u_src, clamp(c_uv - ox + oy, uv0_min, uv0_max)) +
                   texture(u_src, clamp(c_uv + ox + oy, uv0_min, uv0_max))) * 0.25;
      } else {
        // Exact separable 7x7 Gaussian via 4x4 bilinear taps (zero gaps, zero comb ghosting)
        float inv2 = -0.5 / (target_px * target_px);
        float w1 = exp(inv2);
        float w2 = exp(4.0 * inv2);
        float w3 = exp(9.0 * inv2);
        float W1 = 0.5 + w1;
        float W2 = w2 + w3;
        float o1 = w1 / W1;
        float o2 = (2.0 * w2 + 3.0 * w3) / max(W2, 1e-6);
        float inv_sum = 0.5 / (W1 + W2);
        float p1 = W1 * inv_sum;
        float p2 = W2 * inv_sum;
        vec4 offsets = vec4(-o2, -o1, o1, o2);
        vec4 ux = clamp(vec4(c_uv.x) + offsets * m0.x, uv0_min.x, uv0_max.x);
        vec4 uy = clamp(vec4(c_uv.y) + offsets * m0.y, uv0_min.y, uv0_max.y);
        g_small = mb_prog_row(ux, uy.x, p1, p2) * p2
                + mb_prog_row(ux, uy.y, p1, p2) * p1
                + mb_prog_row(ux, uy.z, p1, p2) * p1
                + mb_prog_row(ux, uy.w, p1, p2) * p2;
      }
      float blend_lo = min(1.1, sig1 * 0.45);
      float bt = clamp((target_px - blend_lo) / max(sig1 - blend_lo, 1e-4), 0.0, 1.0);
      float blend1 = bt > 0.0 ? pow(bt, 1.8) : 0.0;
      if (blend1 > 0.0) return mix(g_small, texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw)), blend1);
      return g_small;
    }
    // three levels (k 3): lv2 at the soft core, 3.25 of 32 (mb_prog_level_px), between lv1 and lv3 by the log of the
    // deviation, so a core of lv2 is a level itself, never lv1 mixed in
    if (kf > 2.5) {
      float sig2 = min(pow(sp, 2.0 / 3.0), max(sig1 * 1.35, sp * 0.1015625));
      if (target_px <= sig2) {
        return mix(texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw)), texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw)), clamp(log(target_px / sig1) / max(log(sig2 / sig1), 1e-4), 0.0, 1.0));
      }
      return mix(texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw)), texture(u_lv3, clamp(fc * m3.xy, m3.xy * 4.0, m3.zw)), clamp(log(target_px / sig2) / max(log(sp / sig2), 1e-4), 0.0, 1.0));
    }
    float lv_u = clamp(1.0 + (kf - 1.0) * log(target_px / sig1) / max(log(sp / sig1), 1e-4), 1.0, kf);
    int idx = min(int(floor(lv_u)), ki - 1);
    if (idx < 0) idx = 0;
    float f = lv_u - float(idx);
    vec4 c0, c1;
    if (idx == 0) {
      c0 = texture(u_src, clamp(fc * m0.xy, m0.xy * 0.5, m0.zw));
      c1 = texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw));
    } else if (idx == 1) {
      c0 = texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw));
      c1 = texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw));
    } else {
      c0 = texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw));
      c1 = texture(u_lv3, clamp(fc * m3.xy, m3.xy * 4.0, m3.zw));
    }
    return mix(c0, c1, f);
  }
  #endif
  void main() {
    vec2 ts = u_a.xy;
    vec2 lo = ts * 0.5, hi = u_b.xy;
    #if POST_MODE == 0 || POST_MODE == 8
    if (POST_MODE == 8 || u_a.z > 7.5) {
      // Two halvings at once, for a level a wide Gaussian follows: their kernel (8 texels each way, variance 3.75
      // texels) as 4 x 4 bilinear looks, the two nearest texels each way one look, the next two the other, the look
      // placed for the same variance
      vec2 off = u_b.zw;
      vec2 lo8 = off + lo;
      vec2 c = floor(gl_FragCoord.xy) * 4.0 + 2.0;
      vec4 o4 = vec4(-3.0333333, -0.9545454, 0.9545454, 3.0333333);
      vec4 w4 = vec4(0.15625, 0.34375, 0.34375, 0.15625);
      vec4 acc = vec4(0.0);
      for (int iy = 0; iy < 4; iy++) {
        float uy = clamp(off.y + (c.y + o4[iy]) * ts.y, lo8.y, hi.y);
        vec4 row = texture(u_src, vec2(clamp(off.x + (c.x + o4.x) * ts.x, lo8.x, hi.x), uy)) * w4.x +
                   texture(u_src, vec2(clamp(off.x + (c.x + o4.y) * ts.x, lo8.x, hi.x), uy)) * w4.y +
                   texture(u_src, vec2(clamp(off.x + (c.x + o4.z) * ts.x, lo8.x, hi.x), uy)) * w4.z +
                   texture(u_src, vec2(clamp(off.x + (c.x + o4.w) * ts.x, lo8.x, hi.x), uy)) * w4.w;
        acc += row * w4[iy];
      }
      o = acc;
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 7
    if (POST_MODE == 7 || u_a.z > 6.5) {
      // A Gaussian both ways at once, its looks worked out by the host (blur2dLooks): u_c[4].x of them each way at
      // offsets and weights u_c[0..3] ((offset, weight) pairs, the centre's first: mirrored but for it); u_c[4].y 1:
      // 4 looks each way at u_c[0] offsets, u_c[1] weights, none mirrored
      vec2 uv = gl_FragCoord.xy * ts;
      int m = int(u_c[4].x + 0.5);
      bool flat4 = u_c[4].y > 0.5;
      int taps = flat4 ? 4 : 2 * m - 1;
      vec4 acc = vec4(0.0);
      float wsum = 0.0;
      for (int b = 0; b < 13; b++) {
        if (b >= taps) break;
        int bi = flat4 ? b : (b + 1) / 2;
        vec4 pb = u_c[bi / 2];
        float oy = flat4 ? u_c[0][b] : ((bi & 1) == 0 ? pb.x : pb.z);
        float wy = flat4 ? u_c[1][b] : ((bi & 1) == 0 ? pb.y : pb.w);
        if (!flat4 && (b & 1) == 0 && b > 0) oy = -oy;
        vec4 row = vec4(0.0);
        float rs = 0.0;
        for (int a = 0; a < 13; a++) {
          if (a >= taps) break;
          int ai = flat4 ? a : (a + 1) / 2;
          vec4 pa = u_c[ai / 2];
          float ox = flat4 ? u_c[0][a] : ((ai & 1) == 0 ? pa.x : pa.z);
          float wx = flat4 ? u_c[1][a] : ((ai & 1) == 0 ? pa.y : pa.w);
          if (!flat4 && (a & 1) == 0 && a > 0) ox = -ox;
          row += texture(u_src, clamp(uv + vec2(ox, oy) * ts, lo, hi)) * wx;
          rs += wx;
        }
        acc += row / rs * wy;
        wsum += wy;
      }
      o = acc / wsum;
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 6
    if (POST_MODE == 6 || u_a.z > 5.5) {
      vec2 uv = gl_FragCoord.xy * ts;
      vec2 dir = u_b.zw * ts;
      float sg = u_a.w;
      float k = -0.5 / (sg * sg);
      vec4 c0 = texture(u_src, clamp(uv, lo, hi));
      vec4 oS = c0;
      vec3 oL = pow(max(c0.rgb, vec3(0.0)), vec3(2.2));
      float wsum = 1.0;
      int n = int(ceil(sg * 3.0));
      for (int i = 1; i <= 64; i += 2) {
        if (i > n) break;
        float w1 = exp(float(i * i) * k), w2 = exp(float((i + 1) * (i + 1)) * k);
        float w = w1 + w2;
        float off = (float(i) * w1 + float(i + 1) * w2) / w;
        vec4 cp = texture(u_src, clamp(uv + dir * off, lo, hi));
        vec4 cm = texture(u_src, clamp(uv - dir * off, lo, hi));
        oS += (cp + cm) * w;
        oL += (pow(max(cp.rgb, vec3(0.0)), vec3(2.2)) + pow(max(cm.rgb, vec3(0.0)), vec3(2.2))) * w;
        wsum += 2.0 * w;
      }
      vec4 outS = oS / wsum;
      // Separable H+V bright-gated linear-light wide blur: exact for axis-aligned features, mildly directional on diagonals.
      vec3 outL = pow(max(oL / wsum, vec3(0.0)), vec3(1.0 / 2.2));
      float bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
      o = vec4(mix(outS.rgb, outL, bw), outS.a);
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 5
    if (POST_MODE == 5 || u_a.z > 4.5) {
      vec4 cSharp;
      float sg = u_a.w;
      if (sg > 0.3) {
        vec2 uv = gl_FragCoord.xy * ts;
        vec2 dir = u_b.zw * ts;
        float k = -0.5 / (sg * sg);
        vec4 o_sum = texture(u_src, clamp(uv, lo, hi));
        float wsum = 1.0;
        int n = int(ceil(sg * 3.0));
        for (int i = 1; i <= 64; i += 2) {
          if (i > n) break;
          float w1 = exp(float(i * i) * k), w2 = exp(float((i + 1) * (i + 1)) * k);
          float w = w1 + w2;
          float off = (float(i) * w1 + float(i + 1) * w2) / w;
          o_sum += (texture(u_src, clamp(uv + dir * off, lo, hi)) + texture(u_src, clamp(uv - dir * off, lo, hi))) * w;
          wsum += 2.0 * w;
        }
        cSharp = o_sum / wsum;
      } else if (u_c[4].w > 0.001) {
        vec2 uv = gl_FragCoord.xy * ts;
        vec2 ox = vec2(u_c[4].w, 0.0) * ts;
        vec2 oy = vec2(0.0, u_c[4].w) * ts;
        cSharp = (texture(u_src, clamp(uv - ox - oy, lo, hi)) +
                  texture(u_src, clamp(uv + ox - oy, lo, hi)) +
                  texture(u_src, clamp(uv - ox + oy, lo, hi)) +
                  texture(u_src, clamp(uv + ox + oy, lo, hi))) * 0.25;
      } else {
        cSharp = texture(u_src, clamp(gl_FragCoord.xy * ts, lo, hi));
      }
      vec4 cWide = texture(u_lv3, clamp(gl_FragCoord.xy * u_c[5].xy, u_c[5].zw * 0.5, u_c[4].xy));
      o = mix(cWide, cSharp, u_c[4].z);
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 4
    if (POST_MODE == 4 || u_a.z > 3.5) {
      vec2 p = u_c[0].xy + gl_FragCoord.xy * u_c[0].zw;
      float ramp = 1.0;
      if (u_c[1].y != 0.0) ramp *= clamp((p.y - u_c[1].x) / abs(u_c[1].y), 0.0, 1.0);
      if (u_c[1].w != 0.0) ramp *= clamp((u_c[1].z - p.y) / abs(u_c[1].w), 0.0, 1.0);
      if (u_c[2].y != 0.0) ramp *= clamp((p.x - u_c[2].x) / abs(u_c[2].y), 0.0, 1.0);
      if (u_c[2].w != 0.0) ramp *= clamp((u_c[2].z - p.x) / abs(u_c[2].w), 0.0, 1.0);
      float sp = max(u_c[3].x, 1.0);
      float kf = u_c[3].y;
      vec4 m0 = u_c[4], m1 = u_c[5], m2 = u_c[6], m3 = u_c[7];
      if (kf < 0.5) { o = texture(u_src, clamp(gl_FragCoord.xy * m0.xy, m0.xy * 0.5, m0.zw)); return; }
      float r = clamp(ramp, 0.0, 1.0);
      if (r <= 0.0) { o = texture(u_src, clamp(gl_FragCoord.xy * m0.xy, m0.xy * 0.5, m0.zw)); return; }
      // UIScrollEdgeEffect.soft: the mask m, easeInEaseOut (0.52 smoothstep + 0.48 smootherstep, within 1/255), drives
      // two Gaussians from the same levels, a core of 3.25/32 of the deviation (lv2 whole) under the whole deviation (lv3;
      // with fewer levels sp sqrt(m)), the halo 0.60 m of it; whole (r 1) the core still shows: no seam where the ramp tops out
      float m;
      if (u_c[3].w > 0.5) {
        m = mb_prog_bezier(r, u_c[8]);
      } else {
        float s3 = r * r * (3.0 - 2.0 * r);
        float s5 = r * r * r * (r * (r * 6.0 - 15.0) + 10.0);
        m = 0.52 * s3 + 0.48 * s5;
      }
      float core_px = sp * 0.1015625 * m;
      float w_halo = 0.60 * m;
      vec4 c_core = mb_prog_pyr(gl_FragCoord.xy, m0, m1, m2, m3, sp, kf, core_px);
      vec4 c_halo = kf > 2.5 ? texture(u_lv3, clamp(gl_FragCoord.xy * m3.xy, m3.xy * 4.0, m3.zw)) : mb_prog_pyr(gl_FragCoord.xy, m0, m1, m2, m3, sp, kf, sp * sqrt(m));
      o = mix(c_core, c_halo, w_halo);
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 3
    if (POST_MODE == 3 || u_a.z > 2.5) {
      vec2 p = u_c[0].xy + gl_FragCoord.xy * u_c[0].zw;
      p = mb_contained_point(p, u_c[1], u_c[2], u_c[3], u_c[4], u_c[5], u_c[6], u_c[7], u_c[8], u_c[0].z);
      o = texture(u_src, clamp((p - u_c[0].xy) / u_c[0].zw * ts, lo, hi));
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 1
    if (POST_MODE == 1 || u_a.z < 1.5) {
      vec2 off = u_b.zw;
      vec2 lo1 = off + lo;
      vec2 uv = off + gl_FragCoord.xy * 2.0 * ts;
      vec4 s = texture(u_src, clamp(uv, lo1, hi)) * 4.0;
      s += texture(u_src, clamp(uv - ts, lo1, hi));
      s += texture(u_src, clamp(uv + ts, lo1, hi));
      s += texture(u_src, clamp(uv + vec2(ts.x, -ts.y), lo1, hi));
      s += texture(u_src, clamp(uv + vec2(-ts.x, ts.y), lo1, hi));
      o = s / 8.0;
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 2
    vec2 uv = gl_FragCoord.xy * ts;
    vec2 dir = u_b.zw * ts;
    float sg = u_a.w;
    float k = -0.5 / (sg * sg);
    vec4 s = texture(u_src, clamp(uv, lo, hi));
    float wsum = 1.0;
    int n = int(ceil(sg * 3.0));
    for (int i = 1; i <= 64; i += 2) {
      if (i > n) break;
      float w1 = exp(float(i * i) * k), w2 = exp(float((i + 1) * (i + 1)) * k);
      float w = w1 + w2;
      float off = (float(i) * w1 + float(i + 1) * w2) / w;
      s += (texture(u_src, clamp(uv + dir * off, lo, hi)) + texture(u_src, clamp(uv - dir * off, lo, hi))) * w;
      wsum += 2.0 * w;
    }
    o = s / wsum;
    #endif
  }`,Xp=`#version 300 es
  precision highp float;
  precision highp int;
  uniform highp sampler2D u_bd;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform vec4 u_box;
  out vec4 o;
  float mb_ink_luma(vec3 c) { return dot(c * c, vec3(0.2126, 0.7152, 0.0722)); }
  void main() {
    int lx = int(gl_FragCoord.x);
    vec2 c = u_box.xy, h = u_box.zw;
    float peak = 0.0;
    if (u_uvc.z > u_uvc.x && u_uvc.w > u_uvc.y) {
      float rx = max(h.x - 4.0, 0.0);
      float ry = max(h.y - 4.0, 0.0);
      int nx = rx > 0.0 ? int(clamp(ceil(rx / 8.0), 1.0, 64.0)) : 0;
      int ny = ry > 0.0 ? int(clamp(ceil(ry / 8.0), 1.0, 8.0)) : 0;
      float sx = nx > 0 ? rx / float(nx) : 0.0;
      float sy = ny > 0 ? ry / float(ny) : 0.0;
      for (int iy = 0; iy <= 16; iy++) {
        if (iy > ny * 2) break;
        float py = c.y + float(iy - ny) * sy;
        for (int ix = lx; ix <= 128; ix += 32) {
          if (ix > nx * 2) break;
          float px = c.x + float(ix - nx) * sx;
          vec2 guv = vec2(px, py) * u_map.xy + u_map.zw;
          if (guv.x >= u_uvc.x && guv.x <= u_uvc.z && guv.y >= u_uvc.y && guv.y <= u_uvc.w) {
            float y = mb_ink_luma(clamp(texture(u_bd, guv).rgb, 0.0, 1.0));
            if (y > peak) {
              peak = y;
              if (peak >= 0.08) break;
            }
          }
        }
        if (peak >= 0.08) break;
      }
    }
    o = vec4(clamp(peak, 0.0, 1.0), 0.0, 0.0, 1.0);
  }`,Wp=`#version 300 es
  precision highp float;
  precision highp int;
  uniform highp sampler2D u_bd;
  uniform highp sampler2D u_prev;
  uniform highp sampler2D u_peak;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform vec4 u_box;
  uniform vec4 u_param;
  out vec4 o;
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_ink_luma(vec3 c) { return dot(c * c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_unpack16(vec2 rg) {
    float hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
    float lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
    return (hi * 256.0 + lo) / 65535.0;
  }
  vec2 mb_pack16(float v) {
    float q = floor(clamp(v, 0.0, 1.0) * 65535.0 + 0.5);
    float hi = floor(q / 256.0);
    float lo = q - hi * 256.0;
    return vec2(hi / 255.0, lo / 255.0);
  }
  void main() {
    float is_dark = u_param.x;
    bool is_inverting = u_param.y > 3.5;
    float p1 = u_param.y - (is_inverting ? 4.0 : 0.0);
    bool is_through = p1 > 1.5;
    float is_new = p1 - (is_through ? 2.0 : 0.0);
    float dt = u_param.z;
    float hole_y = (is_dark > 0.5) ? 0.0 : 1.0;
    vec2 c = u_box.xy, h = u_box.zw;
    float sum = 0.0, mx1 = -1.0, mx2 = -1.0, mn1 = 2.0, mn2 = 2.0;
    for (int iy = -1; iy <= 1; iy++) {
      float py = c.y + float(iy) * (h.y * 0.60);
      for (int ix = -2; ix <= 2; ix++) {
        float px = c.x + float(ix) * (h.x * 0.38);
        vec2 uv = clamp(vec2(px, py) * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw);
        vec4 smp = texture(u_bd, uv);
        float a = is_through ? clamp(smp.a, 0.0, 1.0) : 1.0;
        float y = mb_ink_luma(clamp(smp.rgb + vec3((1.0 - a) * hole_y), 0.0, 1.0));
        sum += y;
        if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
        if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
      }
    }
    float bgL = (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
    int sid = int(u_param.w + 0.5);
    vec4 prev = texelFetch(u_prev, ivec2(sid, 0), 0);
    float prevT = mb_unpack16(prev.rg);
    float latch, target;
    float slot_tint_a = (is_dark > 0.5) ? max(is_dark - (is_dark > 1.5 ? 2.0 : 1.0), 0.0) : max(-is_dark, 0.0);
    if (is_dark > 0.5) {
      float baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
      float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      target = smoothstep(0.08, 0.42, bgL) * (1.0 - extra);
      latch = 64.0 / 255.0;
    } else {
      float baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
      float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      float c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
      float effBgL = c_eq * c_eq;
      float q = floor(extra * 46.0 + 0.5);
      if (is_inverting) {
        int pcode = int(floor(clamp(prev.b, 0.0, 1.0) * 255.0 + 0.5));
        bool prev_dark = (is_new <= 0.5) && (pcode > 208);
        bool on = prev_dark ? (effBgL <= 0.21) : (effBgL < 0.14);
        target = on ? 1.0 : 0.0;
        latch = on ? ((255.0 - q) / 255.0) : ((160.0 + q) / 255.0);
      } else {
        target = (1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra);
        latch = q / 255.0;
      }
    }
    float nextT;
    if (is_new > 0.5 || dt >= 1.0 || slot_tint_a >= 0.88) nextT = target;
    else if (dt <= 0.0) nextT = prevT;
    else {
      nextT = mix(prevT, target, 1.0 - exp(-dt / 0.070));
      if (abs(nextT - target) < 0.003) nextT = target;
    }
    float outBgL = bgL;
    if (is_dark > 0.5) {
      outBgL = max(bgL, mx1);
      if (outBgL < 0.08 && u_uvc.z > u_uvc.x && u_uvc.w > u_uvc.y) {
        ivec2 psz = textureSize(u_peak, 0);
        if (psz.x >= 32 && sid < psz.y) {
          for (int lx = 0; lx < 32; lx++) {
            float y = texelFetch(u_peak, ivec2(lx, sid), 0).r;
            if (y > outBgL) {
              outBgL = y;
              if (outBgL >= 0.08) break;
            }
          }
        }
      }
    }
    o = vec4(mb_pack16(nextT), latch, clamp(outBgL, 0.0, 1.0));
  }`,Z_=`#version 300 es
  precision highp float;
  precision highp int;
  uniform highp sampler2D u_bd;
  uniform highp sampler2D u_prev;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform vec4 u_box;
  uniform vec4 u_ink;
  uniform vec4 u_param;
  out vec4 o;
  vec3 backdrop(vec2 p) {
    return textureLod(u_bd, clamp(p * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw), 0.0).rgb;
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  ${$_}
  void main() {
    vec3 r = mb_backdrop_wcag_range(u_box.xy, max(u_box.zw, vec2(1.0)));
    vec3 ink = mb_bare_ink_pick(u_ink.rgb, r);
    float yi = mb_wcag_luma(ink);
    float cr = yi < r.x ? (r.y + 0.05) / (yi + 0.05) : (yi + 0.05) / (r.z + 0.05);
    vec2 want = vec2(1.0 - smoothstep(2.0, 4.5, cr), luma(ink) < 0.5 ? 1.0 : 0.0);
    vec4 prev = texelFetch(u_prev, ivec2(int(u_param.z + 0.5), 0), 0);
    float k = (u_param.x > 0.5 || prev.a < 0.5) ? 1.0 : (u_param.y <= 0.0 ? 0.0 : 1.0 - exp(-u_param.y / u_param.w));
    vec2 now = mix(prev.rg, want, k);
    // (kept in 8 bits: a step under half of one is lost, so within three of where it goes it is there;
    // b carries exact convergence so async readback never stops early on short dt or high refresh rates)
    if (abs(now.x - want.x) < 0.013) now.x = want.x;
    if (abs(now.y - want.y) < 0.013) now.y = want.y;
    o = vec4(now, (now.x == want.x && now.y == want.y) ? 1.0 : 0.0, 1.0);
  }`;function t0(e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}function xr(e,t,r){const i=t0(n.FRAGMENT_SHADER,t),o=n.createProgram();return n.attachShader(o,e),n.attachShader(o,i),n.linkProgram(o),{p:o,vs:e,fs:i,label:r}}function ml(e){const{p:t,vs:r,fs:i,label:o}=e;try{if(n.getProgramParameter(t,n.LINK_STATUS))return t;if(n.isContextLost&&n.isContextLost())return n.deleteProgram(t),null;const a=n.getProgramInfoLog(t)||"",l=r&&!n.getShaderParameter(r,n.COMPILE_STATUS)?"VS: "+n.getShaderInfoLog(r)+`
`:"";if(l&&jn){for(const[f,u]of jn)if(u===r){jn.delete(f),n.deleteShader(u);break}}const s=i&&!n.getShaderParameter(i,n.COMPILE_STATUS)?"FS: "+n.getShaderInfoLog(i)+`
`:"";throw n.deleteProgram(t),new Error(`${o}: ${l}${s}${a||"link failed"}`)}finally{e.done=!0,i&&n.deleteShader(i)}}function Rn(e,t=n){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function oE(){if(Cs(),Ac(),n&&!(n.isContextLost&&n.isContextLost())){for(const e of Dt)Rn(e,n);for(const e of on)Rn(e,n);for(const e of[vn,wn,Kr,Hr])Rn(e,n);ue&&ue.pending&&(Rn(ue.pending,n),ue.pending=null),Mc(pa,n)}Dt=new Array(Si).fill(null),on=new Array(Yn+1).fill(null),vn=null,wn=null,Kr=null,Hr=null,nr=[];for(let e=0;e<le.length;e++){const t=le[e];if(!(!t||t.closed||t.wid===Q)){if(r0(t.prewarmTimer,t.prewarmIsIdle),i0(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])Rn(r,t.gl);for(const r of t.pendingPostProgs||[])Rn(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])Rn(r,t.gl);t.veil&&t.veil.pending&&(Rn(t.veil.pending,t.gl),t.veil.pending=null),Mc(t.pendingFences,t.gl),n0(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(Si).fill(null),t.pendingPostProgs=new Array(Yn+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function r0(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function n0(e=Qn,t=n){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===Qn&&(Qn=null)}}function Cs(){r0(go,fa),go=0,fa=!1,Ue&&Ue.drawFence&&ni(Ue.drawFence,!0),Ue=null,Xe=null,mr=0,_o=!1,sa=!1,n0(Qn,n)}function i0(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function Ac(){i0(tr,Q===0?null:le[Q]?.win),tr=0}function Mc(e,t=n){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const i=e[r];if(i){if(i.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(i.sync)}catch{}i.sync=null,i.signaled=!0}}e.length=0}}function qp(){Fr=null,En++,Q===0&&(Sr(Qe),Qe=void 0,ud()),jn=null,Cs(),Ac(),Mc(pa,n),Rr=0,sl=0,xo=!1,Gt=!1,yn=-1,bo=0,nr=[],Dt=new Array(Si).fill(null),on=new Array(Yn+1).fill(null),vn=null,wn=null,Kr=null,Hr=null}const hl=e=>e>=0&&e<=11||e===16,Kp=e=>e===nc||e===oa||e===ic;function o0(e){const t=c[e+23];if(t>0)return 6;if(t<-.5)return nc;const r=c[e+11];return r>.106?oa:r<=.104?ic:nc}const e1=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:oa},{type:"kind",idx:ic},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],t1=[11,8,6,ic,oa,"post5","post6","ad","peak",5],r1=e=>{const t=t1.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?t1.length:t},Hp=e1.slice().sort((e,t)=>r1(e)-r1(t)),n1=3,aE=4,lE=8,sE=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,ba=80,Vp=12,Yp=8,fE=48,gl=12,i1=200,o1=20,a1=100,jp=2e4,Sc=5e3,l1=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,cE=400,uE="invar-cold-first-draw",dE=[0,1,2,3,4,5,6,7,8,9,10,11,16,nc,oa,ic,xn],pE=iE.slice(16);function Ao(){return ws||(ws=t0(n.VERTEX_SHADER,nE)),ws}function mE(e){const t=Zw(e);return t===null?Fi:(jn||(jn=new Map),jn.has(t)||jn.set(t,t0(n.VERTEX_SHADER,eE(t))),jn.get(t))}function $p(e){const t=e>aa?Lu[e-aa-1]:e===gp?1:e===aa?16:e===xn?-1:e,r=e>xn,i=tE(t,r,Q===0&&!!Qe),o=xr(mE(t),i,"kind "+t+(r?" short clip":""));return o.idx=e,o.kind=t,o}function Qp(e){const t=xr(Ao(),`#version 300 es
#define POST_MODE ${e}
`+pE,"post "+e);return t.postMode=e,t}function hE(e){const t=ml(e);if(!t)return null;const r={};for(const i of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_gamut","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[i]=n.getUniformLocation(t,i);return Wt(t),_t=t,r.u_atlas&&n.uniform1i(r.u_atlas,0),r.u_img&&n.uniform1i(r.u_img,1),r.u_img_mips&&n.uniform1i(r.u_img_mips,1),r.u_bd&&n.uniform1i(r.u_bd,2),r.u_ad&&n.uniform1i(r.u_ad,4),r.u_veil&&n.uniform1i(r.u_veil,5),{p:t,u:r,gen:Et-1,adCurSent:-1}}function gE(e){const t=ml(e);if(!t)return null;const r={};for(const i of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[i]=n.getUniformLocation(t,i);return Wt(t),_t=t,r.u_src&&n.uniform1i(r.u_src,0),r.u_lv1&&n.uniform1i(r.u_lv1,1),r.u_lv2&&n.uniform1i(r.u_lv2,2),r.u_lv3&&n.uniform1i(r.u_lv3,3),{p:t,u:r}}const Jp=e=>e>=0&&(hl(e)||Kp(e))?e:xn;function a0(e,t=!1){let r=Ot[e];if(r)return r;const i=Dt[e]||$p(e);return Dt[e]=null,i.prepared?(r=i.prepared,i.done=!0):r=hE(i),r&&t?(i.prepared=r,i.fs=null,i.done=!1,Dt[e]=i):r&&(Ot[e]=r),r}function Zp(e){let t=mo[e];if(t)return t;const r=on[e]||Qp(e);return on[e]=null,t=gE(r),t&&(mo[e]=t),t}function s1(){if(la)return!0;const e=vn||xr(Fi,Gp,"flat");vn=null;const t=ml(e);return t?(la=t,oc=n.getUniformLocation(t,"u_vp"),!0):!1}function f1(){if(po)return!0;const e=wn||xr(Fi,zp,"rect");wn=null;const t=ml(e);return t?(po=t,ac=n.getUniformLocation(t,"u_vp"),lc=n.getUniformLocation(t,"u_scale"),sc=n.getUniformLocation(t,"u_top"),fc=n.getUniformLocation(t,"u_blur_layer"),!0):!1}function c1(){if(Bi)return!0;const e=Kr||xr(Ao(),Wp,"adaptive");Kr=null;const t=ml(e);if(!t)return!1;Bi=t,Sn={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])Sn[r]=n.getUniformLocation(t,r);return!0}function u1(){if(Oi)return!0;const e=Hr||xr(Ao(),Xp,"ad_peak");Hr=null;const t=ml(e);if(!t)return!1;Oi=t,Lo={};for(const r of["u_bd","u_map","u_uvc","u_box"])Lo[r]=n.getUniformLocation(t,r);return!0}function _E(e,t,r,i){if(t!==6||i)return 0;const o=Math.max(c[e+8],c[e+9],c[e+10])-Math.min(c[e+8],c[e+9],c[e+10]);let a=Math.min(Math.max((c[e+11]-.02)/.085,0),1);a=a*a*(3-2*a);let l=Math.min(Math.max((c[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let s=Math.min(Math.max((o-.08)/.08,0),1);s=s*s*(3-2*s);let f=Math.min(Math.max((c[e+11]-.72)/.08,0),1);f=1-f*f*(3-2*f);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const p=Math.min(c[e+2],c[e+3]);let h=Math.min(Math.max((p-16)/12,0),1);h=h*h*(3-2*h);let m=Math.min(Math.max((p-44)/18,0),1);return m=m*m*(3-2*m),(.68+.18*m)*u*d*h*a*Math.max(l,s*f)}function Us(e,t,r){let i=0;for(r&&e>=2.4&&(i=1);i<t&&e/(1<<i+1)>=2;)i++;const o=e/(1<<i),a=i>0?.75*(1-Math.pow(.25,i))/3+1/6:0;return{k:i,sg:Math.sqrt(Math.max(o*o-a,0))}}function em(e,t,r){const i=Math.max(e,1);if(r===3&&t===2){const o=Math.pow(i,.3333333333333333);return Math.min(Math.pow(i,2/3),Math.max(o*1.35,i*.1015625))}return Math.pow(i,t/r)}function l0(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function xE(e,t,r){if(t<=0)return r;if(c[e+53]!==0){const i=l0(t,c[e+53]);i>0&&(r[1]=Math.min(r[1],Math.max(r[1]-i,c[e+17])))}if(c[e+55]!==0){const i=l0(t,c[e+55]);i>0&&(r[3]=Math.max(r[3],Math.min(r[3]+i,c[e+19])))}if(c[e+57]!==0){const i=l0(t,c[e+57]);i>0&&(r[0]=Math.min(r[0],Math.max(r[0]-i,c[e+16])))}if(c[e+59]!==0){const i=l0(t,c[e+59]);i>0&&(r[2]=Math.max(r[2],Math.min(r[2]+i,c[e+18])))}return r}function d1(e,t,r){const i=t===5&&c[e+7]<0,o=t===5&&c[e+22]<-.5,a=t===6&&c[e+7]<0?0:Math.abs(c[e+7]),l=t===6&&c[e+7]>=-.001&&c[e+7]<=.1&&c[e+11]<.12,s=l&&c[e+11]>.01&&a<.1?1.2:a;let f=_E(e,t,s,l),u=f>.005,d=u?14:0,p=Math.min(Math.max((s-1.5)/1.5,0),1);p=p*p*(3-2*p);const h=Math.min(f/.1,1),m=s*(1-h*(1-p))*r;let g=0;for(m>=2.4&&(g=1);g<3&&m/(1<<g+1)>=2;)g++;u&&g===0&&r>=2&&(g=1),o&&(m>=2.5&&g<2?g=2:g===0&&m>.5&&(g=1)),g>=3&&(u=!1,f=0,d=0);const _=m/(1<<g),v=g>0?.75*(1-Math.pow(.25,g))/3+1/6:0,x=Math.sqrt(Math.max(_*_-v,0));return{isContained:i,isProgressive:o,isClearLiq:l,blur:s,dualW:f,isDual:u,dualWsp:d,sp:m,k:g,sg:x}}function tm(e,t){return e===11&&c[t+23]===0?1:e===0&&c[t+23]===0&&c[t+22]===0?16:Jp(e)}function Fc(e,t){if(c[e+44]!==0||c[e+45]!==0||c[e+46]!==0||c[e+47]!==0)return!1;if(c[e+24]===0&&c[e+25]===0&&c[e+26]===0&&c[e+27]===0)return!0;const r=c[e+5],i=r===0||r===16;if(!i&&r!==1&&r!==11||c[e+20]!==0||c[e+23]!==0||r===0&&c[e+22]!==0||c[e+32]!==0||c[e+35]!==0||!(t>=.25&&t<=16))return!1;const o=c[e],a=c[e+1],l=c[e+2],s=c[e+3],f=c[e+60],u=c[e+61],d=c[e+62],p=c[e+63];if(!(l>0&&s>0&&f<d&&u<p&&o>=-32768&&a>=-32768&&o+l<=32768&&a+s<=32768&&f>=-32768&&u>=-32768&&d<=32768&&p<=32768))return!1;const h=(i?1:0)+.5/t+.125,m=o-f-h,g=a-u-h,_=d-(o+l)-h,v=p-(a+s)-h,x=1+2/t;for(let y=0;y<4;y++){const w=c[e+24+y];if(w===0)continue;const E=1.25*w;if(!(E>0&&E<=32768&&c[e+28+y]===1))return!1;const A=y===0||y===3?m:_,R=y<2?g:v;if(A>E||R>E)continue;const M=Math.max(E-A,0),F=Math.max(E-R,0);if(!(E>x&&M*M+F*F<(E-x)*(E-x)))return!1}return!0}function bE(e,t){if(gs[e]===void 0||c[t+44]!==0||c[t+45]!==0||c[t+46]!==0||c[t+47]!==0)return!1;const r=t+(J_(e)?28:24);return c[r]===0&&c[r+1]===0&&c[r+2]===0&&c[r+3]===0}function _l(e,t,r){if(t===void 0)return e;const i=Dt[e];return Ot[e]||i&&(!Ot[t]||r.includes(i))?e:t}function p1(e,t){const r=t<0,i=r?-t:t;if(r?mo[i]:Ot[i])return!1;const o=r?on:Dt,a=o[i]||(o[i]=r?Qp(i):$p(i));return e.push(a),!0}function m1(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==xn)}function s0(e,t){if(t&&e.some(m1))return;const r=e.links;for(;r.length&&!(p1(e,r.shift())&&t););r.length||(e.links=null)}function rm(e,t,r=!1){if(e<=0)return[];if(Es&&po&&la&&(!ue.pending||ue.prog))return yn=dn,bo=t,nr=[],nr;if(yn===dn&&bo===t){if(nr.length){let E=0;for(let A=0;A<nr.length;A++){const R=nr[A];R&&!R.done&&(nr[E++]=R)}nr.length=E}return!ue.prog&&ue.pending&&!ue.pending.done&&!nr.includes(ue.pending)&&nr.push(ue.pending),nr.links&&s0(nr,r),nr}const i=[];!ue.prog&&ue.pending&&!ue.pending.done&&i.push(ue.pending);let o=!1,a=!1,l=0,s=0,f=!1,u=!1,d=!1,p=!1;const h=E=>{E&&!E.done&&i.push(E)},m=[];let g=0;const _=(E,A=-1)=>{if(Ot[E])return;const R=1<<E;l&R||(l|=R,m.push(E)),!(g&R)&&(A<0||!bE(E,A))&&(g|=R)},v=E=>{E>=0&&Ot[E]||(r?(i.links||=[]).push(E):p1(i,E))},x=E=>{if(mo[E])return;const A=1<<E;s&A||(s|=A,v(-E))},y=E=>{Bi||(Kr||(Kr=xr(Ao(),Wp,"adaptive")),d||(d=!0,h(Kr))),E&&!Oi&&(Hr||(Hr=xr(Ao(),Xp,"ad_peak")),p||(p=!0,h(Hr)))},w=b.env("INVAR_BLUR_FUSED")!=="0"&&!(Qe&&Q===0);for(let E=0;E<e;E++){const A=E*P,R=Math.round(c[A+5]);if(R===12)continue;if(R===14){const F=Math.abs(c[A+7]);if(F>0){const{k:S,sg:D}=Us(F*t,3,!1);S>=1&&x(1),D>.3&&x(2)}continue}const M=c[A+20]|0;if(R===8){_(8);const F=c[A+7]*t;if(F>.25){const{k:D,sg:C}=Us(F,2,!0);D>=1&&x(1),C>.3&&x(2)}const S=R0(E,e);for(let D=E+1;D<=E+S;D++){const C=Math.round(c[D*P+5]);C===5||C===6||C===8||C===9||C===12||C===14||C===15||(c[D*P+20]|0)<0||_(hl(C)?C:xn)}E+=S}else if(R===15)_(4);else if(M<0){if(R===6?_(o0(A),A):_(Jp(R)),R===5||R===6){const F=d1(A,R,t);if(F.isDual){x(1);const S=(F.dualWsp>0?F.dualWsp:14)*t/8,D=.75*(1-1/64)/3+1/6,C=Math.sqrt(Math.max(S*S-D,0));F.k===1&&C>=Bc&&w&&x(8),C>.3&&x(6),F.sg>(F.k>0?.55:.3)&&x(2),x(5)}else if(F.isProgressive){(c[A+4]!==0||c[A+24]>0||c[A+25]>0||c[A+26]>0||c[A+27]>0||c[A+44]>0||c[A+45]>0||c[A+46]>0||c[A+47]>0)&&x(3);let S=0;for(let D=1;D<=F.k;D++){x(1);const C=em(F.sp,D,F.k),K=S+.75*(1<<2*D-2),L=Math.max(C*C-K,0),N=Math.sqrt(L)/(1<<D);N>.3&&(w&&N<=_m&&x(7),(!w||N>xm)&&x(2)),S=Math.max(K,C*C)}x(4)}else{const S=F.isContained&&(c[A+4]!==0||c[A+24]>0||c[A+25]>0||c[A+26]>0||c[A+27]>0||c[A+44]>0||c[A+45]>0||c[A+46]>0||c[A+47]>0);S&&x(3),F.k>=2&&!S&&F.sg>.3&&(F.k>=3||F.sg>=Bc)&&w?(x(8),F.k>=3&&x(1)):F.k>=1&&x(1),F.sg>.3&&x(2)}if(kr>0&&R===6&&c[A+14]<-.5&&!(c[A+7]<=.1&&c[A+11]<.12)){const S=.2126*c[A+8]+.7152*c[A+9]+.0722*c[A+10];y(c[A+11]>=.05&&S<.35)}}}else if(R===6)_(xn);else if(M===0&&R===0&&jc(E))!po&&!f&&(f=!0,wn||(wn=xr(Fi,zp,"rect")),h(wn));else{const F=M===0?tm(R,A):Jp(R);M===0&&F===16&&Fc(A,t)?o=!0:M===0&&F===1&&Fc(A,t)?a=!0:_(F,M===0&&F!==oa?A:-1),M===0&&R===0&&!la&&!u&&(u=!0,vn||(vn=xr(Fi,Gp,"flat")),h(vn))}}for(const E of m)v(g&1<<E?E:_l(E,gs[E],i));if(o&&!(l&65536)&&v(_l(16,aa,i)),a&&!(l&2)&&v(_l(1,gp,i)),i.links&&s0(i,!0),!Es){let E=!Bi||!Oi;if(!E){for(const A of dE)if(!Ot[A]){E=!0;break}}if(!E){for(let A=1;A<=Yn;A++)if(!mo[A]){E=!0;break}}E||(Es=!0)}return yn=dn,bo=t,nr=i,i}const nm=e=>!!(e&&typeof e.COMPLETION_STATUS_KHR=="number"),br=()=>nm(vs),Ns=()=>!!(n&&typeof n.fenceSync=="function"&&typeof n.getSyncParameter=="function"&&n.SYNC_GPU_COMMANDS_COMPLETE===37143&&n.SYNC_STATUS===37140&&n.UNSIGNALED===37144&&n.SIGNALED===37145);function xl(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return n.flush(),pa.push(e),e}catch{}return ni(e,!0),e}function ni(e,t){if(e.sync){try{n.deleteSync(e.sync)}catch{}e.sync=null;const r=pa.indexOf(e);r>=0&&pa.splice(r,1)}e.signaled=!0,e.failed=t}function bl(e){if(!e||e.signaled)return!0;let t;try{t=n.getSyncParameter(e.sync,n.SYNC_STATUS)}catch{}return t===n.UNSIGNALED?!1:(ni(e,t!==n.SIGNALED),!0)}function f0(e){if(br()||!Ns()||!e||!e.length)return;let t=null;for(let i=0;i<e.length;i++){const o=e[i];o&&!o.done&&!o.fence&&(t||(t=[]),t.push(o))}if(!t)return;const r=xl();for(let i=0;i<t.length;i++)t[i].fence=r}function im(e){return!e||e.done?!0:(e.ready=br()?!!n.getProgramParameter(e.p,vs.COMPLETION_STATUS_KHR):bl(e.fence),e.ready)}let om=!1,c0=null;function h1(){!om||Q!==0||(om=!1,c0&&ni(c0,!1),c0=br()&&Ns()&&kc()?xl():null)}function am(e){return im(e)?!e||e.done||Q!==0||bl(c0):!1}function lm(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(Q===0&&(om=!0),r.idx!==void 0?a0(r.idx):r.postMode!==void 0?Zp(r.postMode):r.label==="rect"?f1():r.label==="flat"?s1():r.label==="adaptive"?c1():r.label==="ad_peak"?u1():r.label==="veil"&&B1())}}function sm(){return!!((br()||Ns()&&typeof requestIdleCallback=="function")&&et<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function g1(e){return e===0&&Xe.nonKhrEligible&&Xe.items===Hp&&!Qe}function kc(){return!!((br()||Ns())&&et<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!Dr&&Wn===null)}function _1(){return!br()&&Ns()&&kc()&&typeof n.flush=="function"&&typeof n.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!n.isContextLost()}function x1(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function vE(){if(!_1())return null;try{const e=b.renderInfo();if(typeof e=="string"&&l1.test(e))return x1();Q===0&&Xe&&typeof e=="string"&&sE.test(e)&&(Xe.nonKhrEligible=!0)}catch{}return null}function Is(){return document.hidden||hc||Mp||window.closed}function Sr(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function wE(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},i=()=>{e.turn===r&&(e.unlocked=!0,Sr(e))};try{const o=globalThis.navigator?.locks;return o?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||i()},Sc),o.request(uE,r.controller?{signal:r.controller.signal}:{},a=>{if(e.turn!==r)return;if(!a)return i();if(Is()||t.done||Kn()?.isContextLost()){Sr(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(i,Sc)}catch{return i()}return new Promise(s=>{r.release=s})}).catch(i),!1):(i(),!0)}catch{return i(),!0}}function EE(e,t){const r=e.find(m1);if(!r)return!1;if(!wE(t,r))return!0;const i=r.postMode!==void 0,o=!i&&!r.prepared&&(Kp(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const a=i?Zp(r.postMode):a0(r.idx,o);if(n.isContextLost())return!1;try{if(a&&ho&&bs&&Fe&&b1(r,a,i,o)&&!n.isContextLost()){const l=xl();if(!l.failed)return l.draw=!0,l.vertexOnly=o,t.fence=l,t.started=performance.now(),!0}}catch{}return Qe=null,!1}finally{t.fence||Sr(t)}}function b1(e,t,r,i,o=!1){let a,l=!0;try{if(n.activeTexture(n.TEXTURE0),o&&!r){if(Qn||(Qn=y0(n.RGBA8,1,1,!0)),a=Qn,!a)return!1;l=!1,n.bindFramebuffer(n.FRAMEBUFFER,a.fb)}else if(a=y0(r?n.RGB10_A2:n.RGBA8,1,1,!0),!a)return!1;n.bindTexture(n.TEXTURE_2D,Fe),n.bindTexture(n.TEXTURE_2D_ARRAY,qr);for(let u=1;u<=5;u++)n.activeTexture(n.TEXTURE0+u),n.bindTexture(n.TEXTURE_2D,Fe);if(n.bindVertexArray(ho),n.disable(n.SCISSOR_TEST),r){n.disable(n.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),at({t:Fe,w:1,h:1},1,1,a,1,1,e.postMode,1,1,0,!1,u)}n.enable(n.BLEND),n.viewport(0,0,1,1);const s=new Float32Array(P);s.set([0,0,1,1,0,Kp(e.kind)?6:e.kind,0,1,1,1,1,1]),s.set([0,0,1,1],16),_t!==t.p&&(Wt(t.p),_t=t.p),D1(s);const f=t.u;n.uniform2f(f.u_vp,1,1),n.uniform1f(f.u_scale,1),n.uniform1f(f.u_top,1);try{i&&n.enable(n.RASTERIZER_DISCARD),n.drawArraysInstanced(n.TRIANGLES,0,6,1)}finally{i&&n.disable(n.RASTERIZER_DISCARD),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,$n||Fe)}return!0}finally{a&&l&&(n.deleteFramebuffer(a.fb),n.deleteTexture(a.t)),Gc(),n.bindTexture(n.TEXTURE_2D,null),zi()}}function vl(){return Gt=!0,pt=!0,v1(Q,En),!1}function v1(e,t){if(X||tr)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:o=>le[e]&&!le[e].closed&&typeof le[e].win.requestAnimationFrame=="function"?le[e].win.requestAnimationFrame(o):0;if(!r)return;const i=r(()=>{let o=!1;he(e,()=>{if(!(X||En!==t||tr!==i)){if(tr=0,!n||!un||n.isContextLost&&n.isContextLost()){e===0&&Sr(Qe),Rr=0,sl=0,xo=!1,Gt=!1,o=!0;return}Ih(!0)&&um(),!tr&&!Gt&&(o=!0)}}),o&&Yi()});tr=i}function or(e,t,r){if(go)return;const i=o=>{he(e,()=>{En===t&&(go=0,fa=!1,yE(e,t,o))})};r>0?typeof setTimeout=="function"&&(fa=!1,go=setTimeout(i,r)):typeof requestIdleCallback=="function"?(fa=!0,go=requestIdleCallback(i,{timeout:fE})):typeof setTimeout=="function"&&(fa=!1,go=setTimeout(i,gl))}function ii(){Xe&&(Xe.nonKhrEligible=!1),Ue&&Ue.drawFence&&ni(Ue.drawFence,!0),Ue=null,mr=0,n0(Qn,n),Yi(!0)}function fm(){for(const e of Lu)if(Ot[gs[e]]&&!Ot[e]&&!Dt[e])return e;return-1}function cm(e,t){return Xe.cursor<t||e&&fm()>=0}function u0(){n0(Qn,n),sa=!1}function yE(e,t,r){if(X||!n||!Xe||En!==t||!sm()||n.isContextLost&&n.isContextLost()){Cs();return}const i=!br();if(i){if(!g1(e)){ii();return}if(tr||Gt){sa=!1;return}}else if(tr){or(e,t,Yp);return}const o=i?Math.min(Xe.items.length,n1):Xe.items.length;if(Ue&&Ue.phase!=="draw"){if(Ue.phase==="drawWait"){const d=Ue.drawFence;let p=!1;try{p=bl(d)}catch{ii(),Cs();return}if(!d||d.failed){ii();return}if(!p){if(++mr>=a1){ii();return}or(e,t,mr>=o1?i1:gl);return}Ue=null,mr=0,cm(i,o)?(_o=typeof requestIdleCallback=="function",or(e,t,Vp)):u0(),Yi(!0);return}const u=Ue.type==="kind"?Dt[Ue.idx]:Ue.type==="post"?on[Ue.mode]:Ue.peak?Hr:Kr;if(u&&u===Ue.pend&&!u.done){let d=!1;try{d=im(u)}catch{ii(),Cs();return}if(i&&(!u.fence||u.fence.failed)){ii();return}if(!d){if(++mr>=a1){i&&ii();return}or(e,t,mr>=o1?i1:gl);return}if(i&&Ue.type==="kind"&&!Ot[Ue.idx]){Ue.phase="draw",mr=0,_o=typeof requestIdleCallback=="function",or(e,t,0);return}}else if(i&&Ue.pend?.fence?.failed){ii();return}Ue=null,mr=0,cm(i,o)?(_o=typeof requestIdleCallback=="function",or(e,t,Vp)):i&&u0(),Yi(!0);return}if(_o&&(_o=!1,typeof requestIdleCallback=="function")){or(e,t,0);return}const a=u=>{if((Xe.retries=(Xe.retries||0)+1)>=lE){sa=!1,Xe.retries=0;return}or(e,t,u)};if(i){if(!r||typeof r.timeRemaining!="function"){or(e,t,0);return}if(Is()||r.didTimeout||r.timeRemaining()<aE){a(ba);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!i&&!Xe.checked){try{if(l1.test(b.renderInfo()))return}catch{return}Xe.checked=!0}if(kt.size||l<Xe.wheelUntil){i?a(ba):or(e,t,ba);return}const s=l-dc;if(i&&s<ba){a(Math.ceil(ba-Math.max(0,s)));return}if(!i&&s>0&&s<Yp){or(e,t,Math.ceil(Yp-s));return}if(i&&Ue&&Ue.phase==="draw"){if(Dr){a(ba);return}const{idx:u,pend:d}=Ue;if(Ot[u]||!Dt[u]||Dt[u]!==d){Ue=null,mr=0,cm(i,o)?(_o=typeof requestIdleCallback=="function",or(e,t,Vp)):u0(),Yi(!0);return}try{const p=a0(u);if(!n||n.isContextLost()){ii();return}if(p&&ho&&bs&&Fe&&b1(d,p,!1,!1,!0)&&!n.isContextLost()){const h=xl();if(!h.failed&&h.sync){Ue.phase="drawWait",Ue.drawFence=h,mr=0,Xe.retries=0,or(e,t,gl);return}}}catch{}ii();return}const f=()=>{if(!i&&typeof n.flush=="function")try{n.flush()}catch{}};for(;;){const u=Xe.cursor<o?-1:i?fm():-1;if(Xe.cursor>=o&&u<0)break;const d=u>=0?{type:"kind",idx:u}:Xe.items[Xe.cursor++];if(d.type==="kind"){let p=d.idx;if(u<0&&p===16&&(!Ot[aa]||Ot[0]||Dt[0]||Ot[16]||Dt[16])&&(p=0),Ot[p]||Dt[p])continue;const h=$p(p);if(Dt[p]=h,i){if(f0([h]),!h.fence||h.fence.failed||!h.fence.sync){ii();return}Xe.retries=0}else f();Ue={type:"kind",idx:p,pend:h},mr=0,or(e,t,gl);return}else if(d.type==="post"){if(mo[d.mode]||on[d.mode])continue;const p=Qp(d.mode);on[d.mode]=p,f(),Ue={type:"post",mode:d.mode,pend:p},mr=0,or(e,t,gl);return}else{if(d.peak?Oi||Hr:Bi||Kr)continue;const p=d.peak?Hr=xr(Ao(),Xp,"ad_peak"):Kr=xr(Ao(),Wp,"adaptive");f(),Ue={type:"ad",peak:d.peak,pend:p},mr=0,or(e,t,gl);return}}i&&u0()}function um(){X||!fl||!Xe||sa||!sm()||!br()&&(!g1(Q)||tr||Gt||Xe.cursor>=n1&&!Ue&&fm()<0)||(sa=!0,or(Q,En,ba))}let jr=null;function dm(e){jr&&jr.u.u_img_mips&&n.uniform1i(jr.u.u_img_mips,e>0?e:1)}function wl(e,t){let r=Math.max(e,t)|0,i=1;for(;r>1&&i<16;)r>>=1,i++;return i}function d0(){return Ye&&lt&&Ne&&lt===Ne[0].fb?se[1]:0}function w1(){return lt!=null&&($r.includes(lt)||Ne&&lt===Ne[0].fb)?1:0}function Bs(e){const t=a0(e);if(!t)return;jr=t;const r=t.gen!==Et,i=!!t.u.u_ad_cur&&t.adCurSent!==kn;if(_t===t.p&&!r&&!i)return;if(_t!==t.p&&(_t=t.p,Wt(t.p)),!r){i&&(t.adCurSent=kn,n.uniform1i(t.u.u_ad_cur,kn));return}t.gen=Et;const o=t.u,a=Zn(),l=ei(),s=ki();if(o.u_vp&&n.uniform2f(o.u_vp,wa>0?wa:a/s,Ea>0?Ea:l/s),o.u_origin&&n.uniform2f(o.u_origin,El,yl),o.u_scale&&n.uniform1f(o.u_scale,s),o.u_blur_layer&&n.uniform1i(o.u_blur_layer,w1()),o.u_gamut){const f=nt?1:0;n.uniform1f(o.u_gamut,f),t.gamutSent=f}o.u_top&&n.uniform1f(o.u_top,ya>0?ya:l-d0()),o.u_map&&n.uniform4fv(o.u_map,jt),o.u_uvc&&n.uniform4fv(o.u_uvc,Tt),o.u_gb&&n.uniform4fv(o.u_gb,Nc),o.u_shape&&n.uniform4fv(o.u_shape,mm),o.u_rad&&n.uniform4fv(o.u_rad,hm),o.u_n&&n.uniform1i(o.u_n,Ic),o.u_through&&n.uniform1f(o.u_through,Ni),o.u_glight&&n.uniform2f(o.u_glight,Math.cos(vr),Math.sin(vr)),o.u_ad_box&&n.uniform4fv(o.u_ad_box,Gi),o.u_ad_n&&n.uniform1i(o.u_ad_n,$s),o.u_ad_cur&&(t.adCurSent=kn,n.uniform1i(o.u_ad_cur,kn))}let Os=0;function pm(){X||Os||typeof setTimeout!="function"||(Os=setTimeout(()=>{Os=0,!X&&kg()},rv))}function Dc(e,t,r=Se,i=!0){Mt(e);const o=e.createTexture();if(!o)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,o),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,r,r,Math.max(1,t));let a=e.isContextLost()===!0;for(let l=0;l<8&&!a;l++){const s=e.getError();if(typeof s!="number"||s===e.NO_ERROR)break;a=!0}return a?(e.deleteTexture(o),Mt(e),i&&pm(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o)}function E1(e,t,r,i){const o=uc?Se:4096,a=up(o,r);let l=a;for(;l>0;){const s=Dc(e,t,l,!1);if(s)return l!==Se&&(Se=l,b.log("invar webgl2 atlas side="+l+" (desired="+o+" initial="+a+" max2d="+r+" max3d="+i+")")),s;if(e.isContextLost()===!0)break;l=dp(l,i)}return pm(),null}function va(){if(n=A_(J).getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!n)throw new Error("WebGL2 is required to run this application.");WE(n),qp(),vs=n.getExtension("KHR_parallel_shader_compile"),Xe={items:e1,cursor:0,checked:!1,wheelUntil:0},bp=n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)|0||256;const e=n.getParameter(n.MAX_TEXTURE_SIZE)|0,t=n.MAX_3D_TEXTURE_SIZE?n.getParameter(n.MAX_3D_TEXTURE_SIZE)|0:0;Ui=e||2048,Sm.delete(n);try{const r=Y1();r&&Sm.set(n,r)}catch{}n.activeTexture(n.TEXTURE0),qr=Q===0&&yt===1?E1(n,yt,e,t):Dc(n,yt,Se),Me=null,ut=null,dt=!1,Qr=!1,Ot=new Array(Si).fill(null),mo=new Array(Yn+1).fill(null),Es=!1,la=null,oc=null,zc=-1,Xc=-1,po=null,ac=lc=sc=fc=null,Bi=null,Oi=null,ws=null,xp=null,jr=null,Sp={},Sn={},Lo={},Fi=t0(n.VERTEX_SHADER,V_),wn=xr(Fi,zp,"rect"),vn=xr(Fi,Gp,"flat"),ue=g0(),Et++,_t=null,Js(),cc=null,ho=n.createVertexArray(),n.bindVertexArray(ho),Pu=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,Pu),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,3,n.FLOAT,!1,12,0),n.vertexAttribDivisor(0,0),$n=null,xs=0,bs=S1(16,1),Fe=n.createTexture(),n.bindTexture(n.TEXTURE_2D,Fe),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,1,1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),$a=!1,ja=!1,nt=0,ss()}let Ae=null,Mo=0,So=0,vt=null,Lt=null,oi=0,ai=0,El=0,yl=0,wa=0,Ea=0,ya=0;const p0=4,y1=8,TE=64;function RE(e,t){const r=Math.min(t-1,e+y1+1);for(let i=e+1;i<=r;i++){const o=Math.round(c[i*P+5]);if(o===15)return i>e+1;if(o!==0||c[i*P+20]!==0)return!1}return!1}function T1(e){if(!(c[e+18]<c[e+16]||c[e+19]<c[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(c[e+t]))return!1;for(let t=40;t<P;t++)if(c[e+t]!==0)return!1;return!0}function R1(e,t,r=!1){const i=Math.min(t-1,e+(r?TE:y1)+1);for(let o=e+1;o<=i;o++){const a=o*P,l=Math.round(c[a+5]);if(l===15){if(r){for(let f=40;f<60;f++)if(c[a+f]!==0)return-1}return o}if(!(l===0||l===2||r&&(l===1||l===3||l===11||l===16))||c[a+20]!==0)return-1}return-1}let An=[null,null,null,null],$r=[null,null,null,null],Lc=0,Pc=0,Ne=null,li=0,si=0,Fr=null;function A1(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const i=r*P;if(c[i+5]!==0&&c[i+5]!==2||c[i+23]!==0||c[i+32]!==0||c[i+35]!==0)return null}return new Uint32Array(c.buffer,c.byteOffset+(e+1)*P*4,(t-e-1)*P)}function M1(e,t,r,i,o){const a=r/o,l=i/o,s=Math.fround(o);if(e.length!==t.length||t.length%P!==0)return!1;const f=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let p=0;p<t.length;p+=P){const h=u[p+60]!==0||u[p+61]!==0||u[p+62]!==0||u[p+63]!==0,m=f[p+60]!==0||f[p+61]!==0||f[p+62]!==0||f[p+63]!==0,g=u[p+44]!==0||u[p+45]!==0||u[p+46]!==0||u[p+47]!==0,_=f[p+44]!==0||f[p+45]!==0||f[p+46]!==0||f[p+47]!==0;if(h!==m||g!==_)return!1;for(let v=0;v<P;v++){const x=f[p+v],y=u[p+v];if(Number.isNaN(x)||Number.isNaN(y))return!1;if(v===0){if(!(Math.abs(y-(x+a))<=d))return!1}else if(v===1){if(!(Math.abs(y-(x+l))<=d))return!1}else if(v>=16&&v<=19){const w=v&1?l:a;if(Math.abs(x)>=1e8){if(t[p+v]!==e[p+v])return!1}else{if(!(Math.abs(y-(x+w))<=d))return!1;const E=v&1?i:r,A=x*o,R=y*o,M=v<18,F=M?Math.ceil:Math.floor;if(F(R-.5)-F(A-.5)!==E)return!1;const S=Math.round(A-.5);if(Math.abs(A-(S+.5))<.001||Math.abs(R-(Math.floor(R)+.5))<.001)for(let D=-1;D<=1;D++){const C=Math.fround((S+D+.5)/s),K=Math.fround((S+E+D+.5)/s);if((M?C>=x:C<=x)!=(M?K>=y:K<=y))return!1}}}else if(v>=40&&v<=43){const w=v&1?l:a;if(g){if(Math.abs(x)>=1e8){if(t[p+v]!==e[p+v])return!1}else if(!(Math.abs(y-(x+w))<=d))return!1}else if(t[p+v]!==e[p+v]&&!(Math.abs(y-(x+w))<=d))return!1}else if(v>=60&&v<=63){if(h){const w=v&1?l:a;if(Math.abs(x)>=1e8){if(t[p+v]!==e[p+v])return!1}else if(!(Math.abs(y-(x+w))<=d))return!1}}else if(v===33||v===34){const w=v===33?a:l;if(t[p+v]!==e[p+v]&&!(Math.abs(y-(x+w))<=d))return!1}else if(v===52||v===54||v===56||v===58){const w=v===56||v===58?a:l;if(u[p+v+1]!==0||f[p+v+1]!==0){if(!(Math.abs(y-(x+w))<=d))return!1}else if(t[p+v]!==e[p+v])return!1}else if(t[p+v]!==e[p+v])return!1}}return!0}function AE(e,t,r,i){const o=Fr;if(!o||o.gamutP3!==(nt?1:0)||o.tw!==t||o.th!==r||o.sc!==i||o.sigma!==e.sigma||o.w!==e.w||o.h!==e.h||o.blPyW!==li||o.blPyH!==si||!Ne?.[o.k]?.t||o.k!==Us(e.sigma*i,3,!1).k||o.bits.length!==e.bits.length)return!1;if(o.px0===e.px0&&o.py0===e.py0&&o.pb0===e.pb0){for(let f=0;f<o.bits.length;f++)if(o.bits[f]!==e.bits[f])return!1;return!Wc()}if(b.env("INVAR_BLUR_SHIFT")==="0"||!(i>0))return!1;const a=e.px0-o.px0,l=e.py0-o.py0;return e.pb0-o.pb0!==-l?!1:M1(o.bits,e.bits,a,l,i)&&!Wc()}let Ui=2048;function S1(e,t){const r=n.createTexture();return n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA32F,e,t),r}const F1=new WeakMap;function Wt(e){n.useProgram(e),cc=e}function k1(e){const t=cc;if(!t)return;let r=F1.get(t);if(!r){const i=n.getUniformLocation(t,"u_inst");i&&n.uniform1i(i,6),r={loc:n.getUniformLocation(t,"u_base_inst"),sent:-1},F1.set(t,r)}r.loc&&r.sent!==e&&(n.uniform1i(r.loc,e),r.sent=e)}function D1(e){n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,bs),n.texSubImage2D(n.TEXTURE_2D,0,0,0,16,1,n.RGBA,n.FLOAT,e,0),k1(0)}const ft=new Float32Array(P);function Cc(e,t){if(!(Ne&&li>=e&&si>=t)){if(Fr=null,Ne&&n)for(const r of Ne)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);li=Math.min(Math.max(Zn(),e),Math.ceil(Math.max(e,li)/256)*256),si=Math.min(Math.max(ei(),t),Math.ceil(Math.max(t,si)/256)*256),Ne=[];for(let r=0;r<4;r++)Ne.push(fi(n.RGBA8,li+(1<<r)-1>>r,si+(1<<r)-1>>r));Ne.push(fi(n.RGBA8,li,si));for(let r=1;r<4;r++)Ne.push(fi(n.RGBA8,Ne[r].w,Ne[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function L1(e){return e>0?Ne[4+e]:Ne[4]}function ME(e,t,r){if(Lc!==t||Pc!==r){if(n)for(let i=0;i<p0;i++)An[i]&&(n.deleteTexture(An[i]),An[i]=null),$r[i]&&(n.deleteFramebuffer($r[i]),$r[i]=null);else An=[null,null,null,null],$r=[null,null,null,null];Lc=t,Pc=r}if(!An[e]){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const o=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),An[e]=i,$r[e]=o}}let Pt=_p(),Gs=0,Mn=new Int32Array(256),qt=new Int32Array(64);const Fo=[0,0,0,0];let ko=0,Do=0,zs=0;const P1=new Float32Array(32),C1=new Float32Array(32),SE=new Float32Array(36),Uc=new Float32Array(36);let Ta=0;const jt=new Float32Array(4),Tt=new Float32Array(4),Nc=new Float32Array(4),mm=new Float32Array(32),hm=new Float32Array(32);let Ic=0,Ni=0,m0=!1;function fi(e,t,r){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const o=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),{t:i,fb:o,w:Math.max(1,t),h:Math.max(1,r),format:e}}const gm=180,Bc=1.5,_m=3.5,U1=32768,xm=1.45,Ct=16,h0=32,FE=.42,kE=64,Ii=32,N1=.09,I1=.5;function bm(){const e=[];for(let t=0;t<Ct;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let Bi=null,Sn={},Oi=null,Lo={},Po=[null,null],Co=[null,null],Uo=null,Tl=null,Rl=0,rt=bm(),Xs=0,Fn=0,No=!1,Ra=0,Ws=0,kr=1,qs=0,Ks=!1,Hs=!1;function g0(){const e=[];for(let t=0;t<Ii;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ue=g0();function DE(){for(const e of ue.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function LE(){if(!ue.tex[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Ii,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),ue.tex[e]=t,ue.fb[e]=r}ue.cur=0}}function B1(){if(ue.prog)return;const e=ue.pending;ue.pending=null;const t=ml(e||xr(Ao(),Z_,"veil"));if(t){ue.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ue.U[r]=n.getUniformLocation(t,r)}}function vm(e,t){if(kr<0)return;if(kr===0){for(let i=0;i<e;i++){const o=i*P;if(c[o+23]>=0)continue;const a=Math.round(c[o+5]);if(a!==2&&a!==7||!(c[o+6]>0))continue;const l=ue.slots.findIndex(s=>s.who===c[o+6]);l>=0&&(c[o+6]=-(l+1),sr=-1)}return}let r=!1;for(let i=0;i<e;i++){const o=i*P;if(c[o+23]>=0)continue;const a=Math.round(c[o+5]);if(a!==2&&a!==7||c[o+6]===0)continue;if(c[o+6]<0){const f=Math.round(-c[o+6])-1;f>=0&&f<Ii&&(ue.slots[f].seen=t);continue}r=!0;const l=c[o+6];let s=ue.slots.findIndex(f=>f.who===l);if(s<0){let f=1/0;for(let u=0;u<Ii;u++){const d=ue.slots[u];if(d.who===0){s=u;break}d.seen!==t&&d.seen<f&&(f=d.seen,s=u)}if(s<0)continue;Object.assign(ue.slots[s],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ue.slots[s].seen=t,c[o+6]=-(s+1),sr=-1}r&&!bt()&&(!ue.prog&&!ue.pending&&(ue.pending=xr(Ao(),Z_,"veil")),LE())}function PE(e,t,r,i,o,a,l=null){if(kr<=0||!vt||!ue.tex[0])return;const s=c[e*P+20];let f=!1,u=!1;for(let d=t;d<r;d++){const p=d*P,h=Math.round(c[p+5]);if((h===5||h===6)&&c[p+20]<0&&c[p+20]!==s){if(!l)break;u=!0;continue}if(h!==7||c[p+23]>=0||c[p+6]>=0)continue;const m=l?l[d]:0;if(u?m!==(s|0):m<0)continue;const g=Math.round(-c[p+6])-1;if(g<0||g>=Ii)continue;const _=ue.slots[g];if(_.updated===a)continue;if(!f){if(!ue.prog&&(B1(),!ue.prog))return;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,ue.fb[ue.cur]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.fb[1-ue.cur]),n.blitFramebuffer(0,0,Ii,1,0,0,Ii,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,ue.fb[1-ue.cur]),n.viewport(0,0,Ii,1),n.enable(n.SCISSOR_TEST),Wt(ue.prog),_t=ue.prog,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,vt),n.uniform1i(ue.U.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,ue.tex[ue.cur]),n.uniform1i(ue.U.u_prev,1),n.uniform4fv(ue.U.u_map,jt),n.uniform4fv(ue.U.u_uvc,Tt),f=!0}const[v,x,y,w]=_s(c,p);n.scissor(g,0,1,1),n.uniform4f(ue.U.u_box,v,x,y,w),n.uniform4f(ue.U.u_ink,c[p+8],c[p+9],c[p+10],1),n.uniform4f(ue.U.u_param,_.isNew?1:0,o,g,N1),n.drawArrays(n.TRIANGLES,0,3),_.isNew?_.settleLeft=0:i?_.settleLeft=I1:_.settleLeft=Math.max(_.settleLeft-o,0),_.isNew=!1,_.updated=a,_.cx=v,_.cy=x,_.hx=y,_.hy=w}return f&&(ue.cur=1-ue.cur),f}function CE(e,t){let r=!1;for(let i=0;i<Ii;i++){const o=ue.slots[i];if(o.who!==0){if(e&&o.seen!==t){Object.assign(o,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}o.settleLeft>0&&(r=!0)}}return r}let Io=0,Vs=0,Ys=0,js=0,un=!1;const Gi=new Float32Array(Ct*4);let $s=0,kn=0,Qs=0,Aa=!1;function UE(){for(let e=0;e<Ct;e++){const t=rt[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}Xs=0,No=!1,$s=0,kn=0}function NE(){if(!Po[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Ct,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),Po[e]=t,Co[e]=r}Rl=0}}function IE(){if(Uo)return;const e=n.createTexture();n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,h0,Ct),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const t=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,t),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e,0),Uo=e,Tl=t}function wm(){if(kr<0){$s=0;return}let e=0;for(let t=0;t<Ct;t++){const r=rt[t];r.active?(Gi[t*4]=r.cx,Gi[t*4+1]=r.cy,Gi[t*4+2]=r.hx,Gi[t*4+3]=r.hy,e=t+1):(Gi[t*4]=-1e9,Gi[t*4+1]=-1e9,Gi[t*4+2]=-1e9,Gi[t*4+3]=-1e9)}$s=e}function O1(e,t,r,i,o,a,l,s=!1,f=null){if(kr<=0||a<0)return[];const u=e*P;if(Math.round(c[u+5])!==6)return[];const p=c[u+23]>0,h=[];if(p){const _=c[u+7]<=.1&&c[u+11]<.12;if(c[u+14]<-.5&&!_){const x=.2126*c[u+8]+.7152*c[u+9]+.0722*c[u+10];h.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:c[u+11]>=.05&&x<.35?c[u+11]>.42?2:1:0,isInverting:c[u+6]<0?1:0,tintA:Math.min(Math.max(c[u+11],0),1)})}}else{const _=c[u+20];for(let v=e;v<t&&h.length<Ct;v++){const x=v*P;if(c[x+20]!==_||Math.round(c[x+5])!==6||c[x+23]>0)continue;const y=c[x+7]<=.1&&c[x+11]<.12;if(!(c[x+14]<-.5)||y)continue;const E=.2126*c[x+8]+.7152*c[x+9]+.0722*c[x+10];h.push({cx:c[x]+c[x+2]*.5,cy:c[x+1]+c[x+3]*.5,hx:Math.max(c[x+2]*.5,1),hy:Math.max(c[x+3]*.5,1),isDark:c[x+11]>=.05&&E<.35?c[x+11]>.42?2:1:0,isInverting:c[x+6]<0?1:0,tintA:Math.min(Math.max(c[x+11],0),1)})}}const m=r&&r.through?1:0,g=[];for(const _ of h){let v=-1,x=0,y=!1;for(let R=0;R<Ct;R++){const M=rt[R];if(M.active&&M.seenSerial===l&&M.isDark>0==_.isDark>0&&Math.hypot(_.cx-M.cx,_.cy-M.cy)<=2){v=R,(M.isDark!==_.isDark||M.isInverting!==_.isInverting||Math.abs(M.tintA-_.tintA)>.002||M.through!==m)&&(M.isDark=_.isDark,M.isInverting=_.isInverting,M.tintA=_.tintA,M.through=m,y=!0);break}}if(v<0){let R=kE+.001;for(let F=0;F<Ct;F++){const S=rt[F];if(!S.active||S.seenSerial===l||S.isDark>0!=_.isDark>0)continue;const D=Math.hypot(_.cx-S.cx,_.cy-S.cy);D<=R&&(R=D,v=F)}if(v<0){for(let S=0;S<Ct;S++)if(!rt[S].active){v=S;break}if(v<0){let S=1/0;for(let D=0;D<Ct;D++)rt[D].seenSerial!==l&&rt[D].seenSerial<S&&(S=rt[D].seenSerial,v=D);v<0&&(v=0)}x=1;const F=rt[v];F.active=!0,F.isDark=_.isDark,F.isInverting=_.isInverting,F.through=m,F.tintA=_.tintA,F.lastBd=null,F.settleLeft=0,F.updatedSerial=0}else(rt[v].isDark!==_.isDark||rt[v].isInverting!==_.isInverting||Math.abs(rt[v].tintA-_.tintA)>.002||rt[v].through!==m)&&(rt[v].isDark=_.isDark,rt[v].isInverting=_.isInverting,rt[v].through=m,rt[v].tintA=_.tintA,y=!0);const M=rt[v];M.cx=_.cx,M.cy=_.cy,M.hx=_.hx,M.hy=_.hy,M.seenSerial=l}const w=rt[v];if(!x&&!y&&w.updatedSerial===l)continue;const E=f&&w.lastKey?f!==w.lastKey:w.lastBd!==o,A=i||y||!s&&E;w.lastKey=f,(x||A||w.settleLeft>0)&&(x||w.tintA>=.88?w.settleLeft=0:A?w.settleLeft=FE:w.settleLeft=Math.max(0,w.settleLeft-a),w.lastBd=o,w.updatedSerial=l,g.push({sid:v,isNew:x,isDark:w.isDark,isInverting:w.isInverting,through:w.through,tintA:w.tintA,cx:w.cx,cy:w.cy,hx:w.hx,hy:w.hy}))}return g}function G1(e,t,r,i,o){let a=o?0:kn;if(kr>=0&&e<t){const l=e*P;if(Math.round(c[l+5])===6){const s=c[l+23]>0,f=s?e+1:t;for(let u=e;u<f;u++){const d=u*P;if(Math.round(c[d+5])!==6||!s&&c[d+23]>0)continue;const p=c[d+7]<=.1&&c[d+11]<.12;if(c[d+14]>=-.5||p)continue;const h=.2126*c[d+8]+.7152*c[d+9]+.0722*c[d+10],m=c[d+11]>=.05&&h<.35?c[d+11]>.42?2:1:0,g=s?(r[0]+r[2])*.5:c[d]+c[d+2]*.5,_=s?(r[1]+r[3])*.5:c[d+1]+c[d+3]*.5;let v=-1;for(let x=0;x<Ct;x++){const y=rt[x];if(y.active&&(kr===0||y.seenSerial===i)&&y.isDark>0==m>0&&Math.hypot(g-y.cx,_-y.cy)<=2){v=x;break}}if(v>=0){for(let x=0;x<Ct;x++)a&1<<x&&rt[x].active&&Math.hypot(g-rt[x].cx,_-rt[x].cy)<=2&&(a&=~(1<<x));a|=1<<v}}}}return a!==kn?(kn=a,!0):!1}function BE(e,t){if(!e.length||!vt||!c1())return;NE();const r=Rl,i=1-r,o=e.some(l=>l.isDark>0);n.disable(n.BLEND),n.disable(n.SCISSOR_TEST);let a=!1;if(o&&u1()){IE(),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Fe),n.bindFramebuffer(n.FRAMEBUFFER,Tl),n.viewport(0,0,h0,Ct),n.enable(n.SCISSOR_TEST),Wt(Oi),_t=Oi,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,vt),n.uniform1i(Lo.u_bd,0),n.uniform4fv(Lo.u_map,jt),n.uniform4fv(Lo.u_uvc,Tt);for(const l of e)l.isDark<=0||(n.scissor(0,l.sid,h0,1),n.uniform4f(Lo.u_box,l.cx,l.cy,l.hx,l.hy),n.drawArrays(n.TRIANGLES,0,3));n.disable(n.SCISSOR_TEST),a=!0}n.bindFramebuffer(n.READ_FRAMEBUFFER,Co[r]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,Co[i]),n.blitFramebuffer(0,0,Ct,1,0,0,Ct,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,Co[i]),n.viewport(0,0,Ct,1),n.enable(n.SCISSOR_TEST),Wt(Bi),_t=Bi,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,vt),n.uniform1i(Sn.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Po[r]),n.uniform1i(Sn.u_prev,1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,a&&Uo?Uo:Fe),n.uniform1i(Sn.u_peak,2),n.uniform4fv(Sn.u_map,jt),n.uniform4fv(Sn.u_uvc,Tt);for(const l of e)n.scissor(l.sid,0,1,1),n.uniform4f(Sn.u_box,l.cx,l.cy,l.hx,l.hy),n.uniform4f(Sn.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),n.drawArrays(n.TRIANGLES,0,3);n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Fe),n.activeTexture(n.TEXTURE0),Rl=i}function Em(){if(et>=0)return 1/60;const e=performance.now()/1e3,t=Xs>0?Math.min(Math.max(e-Xs,0),.1):1/60;return Xs=e,t}function _0(e){if(Ra||et>=0||Dr)return;Ra=(e===0?requestAnimationFrame:r=>le[e]&&!le[e].closed?le[e].win.requestAnimationFrame(r):0)(()=>{he(e,()=>{if(Ra=0,!(X||!No&&!md()||Io<=0)&&!(tr||Gt)){if(e===0?Tn:le[e]?.pending){_0(e);return}ar=!0,pt=!1,$t=[],bt()?Re.backend.presentFromCache():Ih(!0)}})})}function ym(e,t){let r=!1;for(let i=0;i<Ct;i++){const o=rt[i];if(o.active){if(e&&o.seenSerial!==t){o.active=!1,o.settleLeft=0,o.lastBd=null;continue}o.settleLeft>0&&(r=!0)}}CE(e,t)&&(r=!0),No=r,r&&_0(Q)}function x0(){for(const e of Pt)e.valid=!1,e.refs=null;if(Ie&&Ie.glassSlots)for(let e=0;e<Ie.glassSlots.length;e++)Ie.glassSlots[e].valid=!1,Ie.glassSlots[e].refs=null}function Al(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let i=0;i<e.picked;i++)if(r[i*P+20]===t)return!0;return!1}function Dn(e){const t=Math.fround(e);for(let r=0;r<bn;r++)Al(Pt[r],t)&&(Pt[r].valid=!1,Pt[r].refs=null);if(Ie&&Ie.glassSlots)for(let r=0;r<Ie.glassSlots.length;r++)Al(Ie.glassSlots[r],t)&&(Ie.glassSlots[r].valid=!1,Ie.glassSlots[r].refs=null);if(Xt)for(let r=0;r<Ze;r++){const i=le[r];if(!(!i||r===Q)){if(i.glassSlots)for(let o=0;o<bn;o++)Al(i.glassSlots[o],t)&&(i.glassSlots[o].valid=!1,i.glassSlots[o].refs=null);if(i.wgpuWin&&i.wgpuWin.glassSlots)for(let o=0;o<i.wgpuWin.glassSlots.length;o++)Al(i.wgpuWin.glassSlots[o],t)&&(i.wgpuWin.glassSlots[o].valid=!1,i.wgpuWin.glassSlots[o].refs=null)}}}function Js(e=!1){Ae=null,Mo=0,So=0,vt=null,Lt=null,oi=0,ai=0,El=0,yl=0,wa=0,Ea=0,ya=0,An=[null,null,null,null],$r=[null,null,null,null],Lc=0,Pc=0,Ne=null,li=0,si=0,Fr=null;for(let t=0;t<bn;t++){const r=Pt[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}Po=[null,null],Co=[null,null],Uo=null,Tl=null,Rl=0,x0(),UE(),e||(ue.tex=[null,null],ue.fb=[null,null],ue.cur=0,DE(),un=!1)}function z1(e=!1){if(Ae&&n)for(const t of Ae)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(Lt&&n)for(const t of Lt)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(Fr=null,Ne&&n)for(const t of Ne)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(n){for(let t=0;t<p0;t++)An[t]&&n.deleteTexture(An[t]),$r[t]&&n.deleteFramebuffer($r[t]);for(let t=0;t<bn;t++){const r=Pt[t];r.bt&&(n.deleteFramebuffer(r.bfb),n.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)Co[t]&&n.deleteFramebuffer(Co[t]),Po[t]&&n.deleteTexture(Po[t]),!e&&ue.fb[t]&&n.deleteFramebuffer(ue.fb[t]),!e&&ue.tex[t]&&n.deleteTexture(ue.tex[t]);Tl&&n.deleteFramebuffer(Tl),Uo&&n.deleteTexture(Uo)}Js(e)}function b0(){if(Ta++,Aa){if(Xe&&Xe.items!==Hp&&(Xe.items=Hp,Xe.cursor=0),Qs=0,n)for(let e=0;e<bn;e++){const t=Pt[e];t.bt&&Ta-t.lastFrame>=gm&&(n.deleteFramebuffer(t.bfb),n.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else Qs<gm&&++Qs===gm&&(Ae||Pt.some(e=>e.bt))&&z1();if(Aa=!1,Q===0&&Da.size>0&&n&&!(n.isContextLost&&n.isContextLost()))for(const e of Da)(!e.flip||Ta-e.flip.lastFrame>=Py)&&Xo(e)}function OE(){for(let e=0;e<Ze;e++){const t=le[e];!t||e!==0&&t.closed||he(e,()=>{z1(e===0&&Qe&&Gt&&un),Qs=0,Me&&n&&(n.deleteTexture(Me.t),n.deleteFramebuffer(Me.fb)),ut&&n&&(n.deleteTexture(ut.t),n.deleteFramebuffer(ut.fb)),Me=null,ut=null,dt=!1,Qr=!1})}Ur.length>P*8192&&(Ur=new Float32Array(0)),Mn.length>4096&&(Mn=new Int32Array(256)),We.kind.length>16384&&ey(),c.length>P*8192&&!(Q===0&&Qe&&Gt)&&(c=new Float32Array(P*4096))}function Tm(){Qe&&(Sr(Qe),he(0,()=>{Ac(),Rr=0,xo=!1}))}function Rm(){he(0,()=>{Rr>0&&(xo=!0)})}function Am(){!Qe||Is()||he(0,()=>{!Gt||!un||!n||n.isContextLost()||(Qe.fence&&(Qe.started=performance.now()),v1(0,En))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)Rm(),Tm(),OE();else{Am();for(const e of ke.values())Vl(e)&&e.doc===document&&e.videoDirty&&cu(e)}}),document.addEventListener("freeze",()=>{Mp=!0,Rm(),Tm()}),document.addEventListener("resume",()=>{Mp=!1,Am()}),window.addEventListener("pagehide",e=>{if(hc=!0,!e.persisted)for(const t of He.values())Af(t);Rm(),Tm(),Qe&&!e.persisted&&he(0,()=>Mc(pa))}),window.addEventListener("pageshow",()=>{hc=!1,Am()});function X1(e,t){if(!(Ae&&Mo>=e&&So>=t)){if(Ae)for(const r of Ae)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);Mo=Math.min(Math.max(Zn(),e),Math.max(512,Math.ceil(Math.max(e,Mo)/256)*256)),So=Math.min(Math.max(ei(),t),Math.max(512,Math.ceil(Math.max(t,So)/256)*256)),Ae=[];for(let r=0;r<4;r++)Ae.push(fi(r===0?n.RGBA8:n.RGB10_A2,Mo+(1<<r)-1>>r,So+(1<<r)-1>>r));Ae.push(fi(n.RGB10_A2,Mo,So));for(let r=1;r<4;r++)Ae.push(fi(n.RGB10_A2,Ae[r].w,Ae[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function Oc(e){return e>0?Ae[4+e]:Ae[4]}function GE(e,t){return!e||e.fb==null||!n||typeof n.invalidateFramebuffer!="function"||f_()?!1:t?!!(Ne&&Ne.includes(e)):!!(Ae&&e!==Ae[0]&&Ae.includes(e))}function W1(e,t){if(Lt&&oi>=e&&ai>=t)return;if(Lt)for(const l of Lt)n.deleteTexture(l.t),n.deleteFramebuffer(l.fb);const r=Math.max(Zn(),2048),i=Math.max(ei(),2048),o=Math.max(e,Math.min(r,e+255&-256)),a=Math.max(t,Math.min(i,t+255&-256));oi=Math.max(o,oi),ai=Math.max(a,ai),Lt=[fi(n.RGBA8,oi,ai),fi(n.RGBA8,oi+1>>1,ai+1>>1),fi(n.RGBA8,oi+3>>2,ai+3>>2),fi(n.RGBA8,oi,ai)],n.bindFramebuffer(n.FRAMEBUFFER,null)}function at(e,t,r,i,o,a,l,s,f,u,d=!1,p=null,h=0,m=0){const g=Zp(l);if(!g)return!1;_t!==g.p&&(_t=g.p,Wt(g.p));const _=g.u;return n.bindFramebuffer(n.FRAMEBUFFER,i.fb),GE(i,d)&&n.invalidateFramebuffer(n.FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),d&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),n.viewport(0,0,o,a),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,e.t),_.u_a&&n.uniform4f(_.u_a,1/e.w,1/e.h,l,s),_.u_b&&(l===1||l===8?n.uniform4f(_.u_b,(h+t-.5)/e.w,(m+r-.5)/e.h,h/e.w,m/e.h):n.uniform4f(_.u_b,(t-.5)/e.w,(r-.5)/e.h,f,u)),p&&_.u_c&&n.uniform4fv(_.u_c,p),n.drawArrays(n.TRIANGLES,0,3),!0}function Gc(){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0)}let Me=null,ut=null,dt=!1,lt=null,zc=-1,Xc=-1,Dr=!1,$t=[],pt=!1,ar=!1,ci=!1,Lr=!1,Ye=!1,Qr=!1,Ml=0,Sl=0,Zs=0,ef=0,Fl=0,kl=0;const se=[0,0,0,0];let vr=0;function Mm(e=!1){if(Ie&&(Ie.cvOk=!1,Ie.swapOk=!1),e)for(const t of Object.values(le))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function q1(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==vr&&(vr=t,Et++,dt=!1,Mm(!1))}function K1(e,t,r,i){ar=!0,r<0||i<0?pt=!0:r>0&&i>0&&$t.push([e,t,r,i])}function H1(e,t,r,i,o,a){const l=o|0,s=a|0;if(!(l===0&&s===0)){if(ar=!0,Qr){pt=!0,Qr=!1;return}Qr=!0,Ml=e,Sl=t,Zs=r,ef=i,Fl=l,kl=s}}function zE(){const e=J.width,t=J.height,r=e*4,i=new Uint8Array(r*t),o=new Uint8Array(r*t);n.readPixels(0,0,e,t,n.RGBA,n.UNSIGNED_BYTE,i);for(let a=0;a<t;a++)o.set(i.subarray((t-1-a)*r,(t-a)*r),a*r);return{w:e,h:t,px:o}}const XE=["getError","checkFramebufferStatus","getProgramParameter","getShaderParameter","getProgramInfoLog","getShaderInfoLog","getUniformLocation","getAttribLocation","getActiveUniform","getUniformBlockIndex","getParameter","getExtension","readPixels","getBufferSubData","clientWaitSync","finish"],ui={calls:0,ms:0,open:0,started:0},tf=new Float64Array(5),v0=new WeakSet;function w0(e,t,r){const i=e[t];if(typeof i=="function")try{e[t]=r(i)}catch{}}const V1=e=>function(...t){const r=performance.now();try{return e.apply(this,t)}finally{ui.calls++,ui.ms+=performance.now()-r}};function WE(e){if(!v0.has(e)){v0.add(e);for(const t of XE)w0(e,t,r=>{const i=V1(r);return t==="getProgramParameter"?function(o,a){return a===37297?r.call(this,o,a):i.call(this,o,a)}:t==="readPixels"?function(...o){return(typeof o[6]=="number"?r:i).apply(this,o)}:i});w0(e,"linkProgram",t=>function(r){return ui.started++,t.call(this,r)})}}function qE(e){if(!(!e||v0.has(e))){v0.add(e),w0(e,"createRenderPipeline",t=>{const r=V1(t);return function(i){return ui.started++,r.call(this,i)}});for(const t of["createRenderPipelineAsync","createComputePipelineAsync"])w0(e,t,r=>function(i){const o=r.call(this,i);ui.started++,ui.open++;const a=()=>{ui.open--};return Promise.resolve(o).then(a,a),o})}}const Dl=e=>{if(!e||e.done||e.prepared||e.ready)return 0;try{return im(e)?0:1}catch{return 0}};b.gpuWaits=()=>{const e=Z==="webgl2"?1:Z==="webgpu"?2:0;if(!e)return null;let t=ui.open;if(e===1){t=Dl(vn)+Dl(wn)+Dl(Kr)+Dl(Hr)+Dl(ue&&ue.pending);for(let r=0;r<Dt.length;r++)t+=Dl(Dt[r]);for(let r=0;r<on.length;r++)t+=Dl(on[r])}return tf[0]=e,tf[1]=ui.calls,tf[2]=ui.ms,tf[3]=t,tf[4]=ui.started,tf};const Sm=new WeakMap;function Y1(){const e=n.getExtension("WEBGL_debug_renderer_info");return e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)}function KE(){return!Wc()&&Sm.get(n)||Y1()}function HE(e){return e===11?jf:e!==10||(el=n.getExtension("WEBGL_lose_context"),!el)?!1:(jf=!1,el.loseContext(),!0)}function Wc(){return!n||typeof n.isContextLost=="function"&&n.isContextLost()}const E0={kind:"webgl2",info:KE,readCanvasRgba:zE,drive:HE,present:ET,canPresentQuiet:Yb,renderDirty:K1,renderScrollShift:H1,glassLightAngle:q1,isLost:Wc};let mt=E0;b.backendKind=()=>Z,b.backendInfo=()=>{let e="";if(Z==="webgpu"||Z==="webgl2"&&n)try{e=String(mt.info()??"")}catch{e=""}return{backend:Z,requested:Nu(),fallbackReason:ze,renderer:e}},b.glassLightAngle=e=>mt.glassLightAngle(e),b.renderDirty=(e,t,r,i)=>mt.renderDirty(e,t,r,i),b.renderScrollShift=(e,t,r,i,o,a)=>mt.renderScrollShift(e,t,r,i,o,a);function j1(e,t,r){const i=ar,o=pt,a=$t;if(ar=!1,pt=!1,$t=[],!i||o||!e||ci)return null;const l=J.width,s=J.height,f=[];for(let u=0;u<a.length;u++){const[d,p,h,m]=a[u];if(d*ge>=l||p*ge>=s||(d+h)*ge<=0||(p+m)*ge<=0)continue;const g=Math.max(0,Math.floor(d*ge)-1),_=Math.max(0,Math.floor(p*ge)-1),v=Math.min(l,Math.ceil((d+h)*ge)+1),x=Math.min(s,Math.ceil((p+m)*ge)+1);v>g&&x>_&&(f.push([g,s-x,v-g,x-_]),t&&u>=r&&t.push([g,s-x,v,s-_]))}return f}function y0(e,t,r,i){let o,a;try{if(o=n.createTexture(),!o)return null;if(n.bindTexture(n.TEXTURE_2D,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,e,t,r),a=n.createFramebuffer(),a&&(n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,o,0),!i||n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE))return{t:o,fb:a,w:t,h:r}}catch(l){if(!i)throw l}return a&&n.deleteFramebuffer(a),o&&n.deleteTexture(o),null}function VE(e=!1){const t=J.width,r=J.height;if(Me&&Me.w===t&&Me.h===r||(Me&&(n.deleteTexture(Me.t),n.deleteFramebuffer(Me.fb)),ut&&(n.deleteTexture(ut.t),n.deleteFramebuffer(ut.fb),ut=null),Me=null,dt=!1,!(t>0&&r>0)))return;const i=Q===0&&Qe;if(i&&i.failedCanvas){if(i.failedCanvas.w===t&&i.failedCanvas.h===r)return;i.failedCanvas=null}Me=y0(n.RGBA8,t,r,e),e&&!Me&&(i.failedCanvas={w:t,h:r})}function $1(){const e=J.width,t=J.height;ut&&ut.w===e&&ut.h===t||(ut&&(n.deleteTexture(ut.t),n.deleteFramebuffer(ut.fb)),ut=null,e>0&&t>0&&(ut=y0(n.RGBA8,e,t,!0)))}function T0(){return!(gr>0)||!(Yt>0)||!(ge>0)||Math.abs(gr*ge-J.width)>=.5||Math.abs(Yt*ge-J.height)>=.5}function qc(e,t,r,i,o,a,l){let s=!0;for(;s&&r>e&&i>t;){s=!1;for(let f=0;f<l.length&&r>e&&i>t;f++){const u=l[f];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],s=!0),u[3]>=i&&u[1]<i&&(i=u[1],s=!0)),i>t&&u[1]<=t&&u[3]>=i&&(u[0]<=e&&u[2]>e&&(e=u[2],s=!0),u[2]>=r&&u[0]<r&&(r=u[0],s=!0))}}r>e&&i>t&&n.blitFramebuffer(e+o,t+a,r+o,i+a,e,t,r,i,n.COLOR_BUFFER_BIT,n.NEAREST)}const YE=3,jE=8,$E=32;function Q1(e,t,r){if(!t)return e&&{...e,parts:J1(e.parts.concat(r))};const i=J.width,o=J.height,a=Math.max(0,Math.ceil(Ml*ge-1e-6)),l=Math.min(i,Math.floor((Ml+Zs)*ge+1e-6)),s=o-Math.max(0,Math.ceil(Sl*ge-1e-6)),f=o-Math.min(o,Math.floor((Sl+ef)*ge+1e-6)),u=Fl,d=-kl;if(!e)return{bx0:a,by0Gl:f,bx1:l,by1Gl:s,dx:u,dy:d,parts:r,spent:0};const p=Z1(r);if(e.bx0!==a||e.bx1!==l||e.by0Gl!==f||e.by1Gl!==s)return null;const h=[],m=(_,v,x,y)=>{x>_&&y>v&&h.push([_,v,x-_,y-v])};for(const[_,v,x,y]of e.parts){const w=_+x,E=v+y,A=Math.max(_,a),R=Math.max(v,f),M=Math.min(w,l),F=Math.min(E,s);if(M<=A||F<=R){m(_,v,w,E);continue}m(Math.max(a,A+u),Math.max(f,R+d),Math.min(l,M+u),Math.min(s,F+d)),m(_,v,w,R),m(_,F,w,E),m(_,R,A,F),m(M,R,w,F)}const g=J1(h.concat(r));return{bx0:a,by0Gl:f,bx1:l,by1Gl:s,dx:e.dx+u,dy:e.dy+d,parts:g,spent:e.spent+YE*Math.max(0,Z1(g)-p)}}function J1(e){if(e.length>$E)return e;for(let t=0;t<e.length;t++)for(let r=t+1;r<e.length;r++){const i=e[t],o=e[r],a=Math.min(i[0],o[0]),l=Math.min(i[1],o[1]),s=Math.max(i[0]+i[2],o[0]+o[2])-a,f=Math.max(i[1]+i[3],o[1]+o[3])-l;if(!(s*f>i[2]*i[3]+o[2]*o[3]+4096)){e[t]=[a,l,s,f],e.splice(r,1),t=-1;break}}return e}const Z1=e=>e.reduce((t,r)=>t+r[2]*r[3],0);function ex(e,t){return t.length<=jE&&e.spent<=J.width*J.height&&Wn===null&&!Dr&&et<0}function QE(e,t,r,i){const o=J.width,a=J.height;if(!(o>0&&a>0)||T0())return!1;const{bx0:l,by0Gl:s,bx1:f,by1Gl:u,dx:d,dy:p}=i,h=f-l,m=u-s;if(h<=0||m<=0||Math.abs(d)>=h||Math.abs(p)>=m)return!1;const g=[];for(let w=0;w<r.length;w++){const E=r[w],A=Math.max(0,E[0]),R=Math.max(0,E[1]),M=Math.min(o,E[0]+E[2]),F=Math.min(a,E[1]+E[3]);M>A&&F>R&&g.push([A,R,M,F])}n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,e),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t),s>0&&qc(0,0,o,s,0,0,g),u<a&&qc(0,u,o,a,0,0,g),l>0&&qc(0,s,l,u,0,0,g),f<o&&qc(f,s,o,u,0,0,g);const _=Math.max(l,l+d),v=Math.min(f,f+d),x=Math.max(s,s+p),y=Math.min(u,u+p);return v>_&&y>x&&qc(_,x,v,y,-d,-p,g),n.bindFramebuffer(n.FRAMEBUFFER,t),!0}function Ll(e,t,r,i=null,o=!1,a=m0){const l=e*P,s=Math.round(c[l+5]),f=ki(),u=d1(l,s,f),{isContained:d,isProgressive:p,blur:h,dualW:m,isDual:g,dualWsp:_,sp:v,k:x,sg:y}=u,w=s===6&&c[l+23]>0,E=s===6&&!w,A=s===6&&Math.abs(c[l+7])<.01&&c[l+11]>.005&&c[l+11]<.31?2.2:1;let R=d||p?0:3*h+(s===6?c[l+21]*A*(1+Math.abs(c[l+22]))+Math.max(c[l+23],0):0)+2,M=1e9,F=1e9,S=-1e9,D=-1e9,C=0;o||(P1.fill(0),C1.fill(0));const K=P1,L=C1;for(let te=e;te<t;te++){const Y=te*P;let re=Math.max(c[Y],c[Y+16]),de=Math.max(c[Y+1],c[Y+17]),ye=Math.min(c[Y]+c[Y+2],c[Y+18]),Le=Math.min(c[Y+1]+c[Y+3],c[Y+19]);if(s===6){const _e=Math.max(E?c[Y+23]:c[l+23],0)+(E&&c[Y+23]<=-2.5?13:E&&c[Y+23]<-.5?8:0);if(re=c[Y]-_e,de=c[Y+1]-_e,ye=c[Y]+c[Y+2]+_e,Le=c[Y+1]+c[Y+3]+_e,!o&&w&&C<8){for(let be=0;be<4;be++)K[C*4+be]=c[Y+be];if(Math.max(Math.abs(c[Y+36]),Math.abs(c[Y+37]),Math.abs(c[Y+38]),Math.abs(c[Y+39]))>0)for(let be=0;be<4;be++)L[C*4+be]=c[Y+36+be];else for(let be=0;be<4;be++)L[C*4+be]=c[Y+4];C++}if(E){const be=3*h+c[Y+21]*A*(1+Math.abs(c[Y+22]))+Math.max(c[Y+23],0)+2;be>R&&(R=be)}}else if(s===5&&c[Y+21]===0&&c[Y+22]===0&&c[Y+23]<-.5){const _e=c[Y+23]<=-2.5?13:8;re=Math.max(c[Y]-_e,c[Y+16]),de=Math.max(c[Y+1]-_e,c[Y+17]),ye=Math.min(c[Y]+c[Y+2]+_e,c[Y+18]),Le=Math.min(c[Y+1]+c[Y+3]+_e,c[Y+19])}M=Math.min(M,re),F=Math.min(F,de),S=Math.max(S,ye),D=Math.max(D,Le)}const N=rf(r),I=(s===5||E)&&c[l+20]<0?N.tidAt.get(c[l+20]):null;for(let te=0;I&&te<I.length;te++){const Y=I[te];if(Y<t)continue;const re=Y*P;if(E){const de=Math.max(c[re+23],0)+(c[re+23]<=-2.5?13:c[re+23]<-.5?8:0);M=Math.min(M,c[re]-de),F=Math.min(F,c[re+1]-de),S=Math.max(S,c[re]+c[re+2]+de),D=Math.max(D,c[re+1]+c[re+3]+de);{const ye=3*h+c[re+21]*A*(1+Math.abs(c[re+22]))+Math.max(c[re+23],0)+2;ye>R&&(R=ye)}}else{const de=c[re+21]===0&&c[re+22]===0&&c[re+23]<-.5?c[re+23]<=-2.5?13:8:0;M=Math.min(M,Math.max(c[re]-de,c[re+16])),F=Math.min(F,Math.max(c[re+1]-de,c[re+17])),S=Math.max(S,Math.min(c[re]+c[re+2]+de,c[re+18])),D=Math.max(D,Math.min(c[re+1]+c[re+3]+de,c[re+19]))}}let q=M,z=F,W=S,G=D;p&&([q,z,W,G]=xE(l,h,[q,z,W,G]));for(let te=t;te<r;){const Y=te*P,re=Math.round(c[Y+5]);if(re===8){let de=Math.round(c[Y+12]);de<0&&(de=0),te+1+de>r&&(de=r-te-1),te+=1+de;continue}if((re===5||re===6)&&c[Y+20]<0&&c[Y+20]!==c[l+20])break;if((re===2||re===7||re===10||re===11||re===18)&&c[Y+23]<0&&(!i||i[te]>=0)){let de,ye,Le,_e;re===2||re===7?[de,ye,Le,_e]=_s(c,Y):re===10?(de=c[Y]+c[Y+2]*.5,ye=c[Y+1]+c[Y+3]*.5,Le=_e=Math.max(-c[Y+23]*.5,1)):(de=c[Y]+c[Y+2]*.5+c[Y+6],ye=c[Y+1]+c[Y+3]*.5+c[Y+7],Le=_e=Math.max(-c[Y+23]*.5,1)),q=Math.min(q,de-Le),z=Math.min(z,ye-_e),W=Math.max(W,de+Le),G=Math.max(G,ye+_e)}te++}const H=Zn(),$=ei(),fe=Math.max(0,Math.floor((q-R)*f)),ae=Math.min(H,Math.ceil((W+R)*f)),pe=Math.max(0,$-Math.ceil((G+R)*f)),ve=Math.min($,$-Math.floor((z-R)*f));if(ae<=fe||ve<=pe||S<=M||D<=F)return null;if(o)return{px0:fe,pb0:pe,w:ae-fe,h:ve-pe,top:$};if(Ye&&(ae<=se[0]||se[0]+se[2]<=fe||ve<=se[1]||se[1]+se[3]<=pe))return null;const we=ae-fe,ee=ve-pe,O=(d||p)&&(c[l+4]!==0||[24,25,26,27,44,45,46,47].some(te=>c[l+te]>0));let j=null;if(O){j=SE,j.set([fe/f,($-pe)/f,1/f,-1/f],0),j.set([c[l],c[l+1],c[l]+c[l+2],c[l+1]+c[l+3]],4),p&&(j[4]=Math.min(j[4],q),j[5]=Math.min(j[5],z),j[6]=Math.max(j[6],W),j[7]=Math.max(j[7],G));for(let te=0;te<4;te++)j[8+te]=c[l+36+te],j[12+te]=c[l+(c[l+24]>0||c[l+25]>0||c[l+26]>0||c[l+27]>0?60:16)+te],j[16+te]=c[l+24+te],j[20+te]=c[l+28+te],j[24+te]=c[l+40+te],j[28+te]=c[l+44+te],j[32+te]=c[l+48+te]}const ce=p?[c[l+52],c[l+53],c[l+54],c[l+55]]:null,me=p?[c[l+56],c[l+57],c[l+58],c[l+59]]:null;let De=!1,it=null;if(p&&c[l+22]<-1.5){const te=Math.floor(c[l+21]+.5),Y=Math.floor(te/2048),re=Math.floor(c[l+23]+.5),de=Math.floor(re/2048);De=!0,it=[Y/2047,(te-Y*2048)/2047,de/2047,(re-de*2048)/2047]}let Oe=0,ot=0,xt=we,Hn=ee;if(p){let te=Math.floor(M*f)-fe-2,Y=$-Math.ceil(D*f)-pe-2,re=Math.ceil(S*f)-fe+2,de=$-Math.floor(F*f)-pe+2;te<0&&(te=0),Y<0&&(Y=0),re>we&&(re=we),de>ee&&(de=ee),re<=te&&(te=0,re=we),de<=Y&&(Y=0,de=ee),Oe=te,ot=Y,xt=re-te,Hn=de-Y}let ne=(s===6||p)&&a;if(s===6||p){const te=q-R,Y=z-R,re=W+R,de=G+R;for(let ye=0;ye<N.holesN;ye++){const Le=N.holes[ye];if(Le>=e)break;if(N.kind[Le]!==9)continue;const _e=Le*P,be=Math.max(c[_e],c[_e+16]),T=Math.max(c[_e+1],c[_e+17]),k=Math.min(c[_e]+c[_e+2],c[_e+18]),ie=Math.min(c[_e+1]+c[_e+3],c[_e+19]);if(be<k&&T<ie&&be<re&&te<k&&T<de&&Y<ie){ne=!0;break}}}return{px0:fe,pb0:pe,w:we,h:ee,top:$,k:x,contained:O,progressive:p,progEaseOn:De,progEase:it,dualScale:g,dualW:m,dualWsp:_,n:C,through:ne,sg:y,sp:v,fade:ce,fadex:me,visX:Oe,visY:ot,visW:xt,visH:Hn,gb:[M-2,F-2,S+2,D+2],shape:K,rad:L,edge:j}}function R0(e,t){let r=Math.round(c[e*P+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function Fm(e){return e===8||e===14||e===15}function km(e,t){if(e[0]>=t[2]||t[0]>=e[2]||e[1]>=t[3]||t[1]>=e[3])return!1;const r=Math.max(e[2],t[2])-Math.min(e[0],t[0]),i=Math.max(e[3],t[3])-Math.min(e[1],t[1]);return r*i<=1.5*((e[2]-e[0])*(e[3]-e[1])+(t[2]-t[0])*(t[3]-t[1]))}function tx(e){for(const t of e)for(const r of e)if(!((t[2]-t[0])*(t[3]-t[1])>=(r[2]-r[0])*(r[3]-r[1])||km(t,r)))for(let i=0;i<2;i++){const o=1-i;r[o]>t[o]||r[o+2]<t[o+2]||(r[i]<=t[i]&&t[i]<r[i+2]&&r[i+2]<t[i+2]&&(t[i]=r[i+2]),t[i]<r[i]&&r[i]<t[i+2]&&t[i+2]<=r[i+2]&&(t[i+2]=r[i]))}}function Dm(e,t,r,i,o=null,a=null,l=null){if(!e||!e.length||t<=0)return;const s=Zn(),f=ei(),u=[],d=Ye;Ye=!1,Pr.clear();const p=new Set;let h=t,m=0,g=0;for(;h>0&&Math.round(c[(h-1)*P+5])===12;)h--;for(let v=0;v<h;){const x=Math.round(c[v*P+5]),y=c[v*P+20]|0;if(x===12){v++;continue}if(Fm(x)&&(g=0),x===8){v+=1+R0(v,h);continue}if(x===14||x===15){x===14?m++:m&&m--,v++;continue}if(y>=0||y===g){v++;continue}const w=c[v*P+20];p.has(w)?Pr.set(w,null):p.add(w);let E=v+1;for(;E<h&&(c[E*P+20]|0)===y&&Math.round(c[E*P+5])===x;)E++;g=y;const A=Ll(v,E,t,r,!0);if(A){o&&!m&&(x===5||x===6)&&o.set(v,{end:E,m:A});const R=[Math.max(0,A.px0-1),Math.max(0,A.pb0-1),Math.min(s,A.px0+A.w+1),Math.min(f,A.pb0+A.h+1)],M=i&&!m&&(x===5||x===6)&&!a?.some(F=>R[0]<F[2]&&R[2]>F[0]&&R[1]<F[3]&&R[3]>F[1]);u.push({start:v,end:E,box:R,probe:M,hit:!1})}v=E}for(const v of e)v[2]+=v[0],v[3]+=v[1];let _;do{_=!1;for(let v=0;v<2;v++){v===1&&tx(e);for(const x of e)for(const y of u){const w=y.box;if(!(x[0]>=w[2]||x[2]<=w[0]||x[1]>=w[3]||x[3]<=w[1])){if(y.probe){y.probe=!1;const E=Ll(y.start,y.end,t,r),A=Cm(y.start,t,h,E,r)&&(l?l(E,i,y.start):cx(E,i,y.start));A&&(l?A.tex:A.bt)&&(Ul.has(A)||Ul.size<bn-dx-1)?(Ul.add(A),Hc.set(y.start,A),Vc(y.start,A),y.hit=!0):Vc(y.start,null)}y.hit||x[0]<=w[0]&&x[1]<=w[1]&&x[2]>=w[2]&&x[3]>=w[3]||v===0&&!km(x,w)||(x[0]=Math.min(x[0],w[0]),x[1]=Math.min(x[1],w[1]),x[2]=Math.max(x[2],w[2]),x[3]=Math.max(x[3],w[3]),_=!0)}}if(v===0&&_)break}for(let v=0;v<e.length;v++){const x=e[v];for(let y=v+1;y<e.length;){const w=e[y];km(x,w)?(x[0]=Math.min(x[0],w[0]),x[1]=Math.min(x[1],w[1]),x[2]=Math.max(x[2],w[2]),x[3]=Math.max(x[3],w[3]),e.splice(y,1),_=!0):y++}}}while(_);for(const v of e)v[2]-=v[0],v[3]-=v[1];Ye=d}function Lm(e){const t=[e.w],r=[e.h];for(let i=1;i<=3;i++)t[i]=t[i-1]+1>>1,r[i]=r[i-1]+1>>1;return[t,r]}function rx(e){const t=e.k>0?.55:.3;return e.useRgba8Py?Ne[4]:e.progressive||e.contained&&e.k===0?Ae[4]:e.dualScale&&e.sg<=t?Oc(e.k):Ae[e.k]}function JE(e,t,r,i){const[o,a]=Lm(e),l=e.progressive?0:e.k,s=1<<l,f=ki();for(let u=0;u<4;u++)Nc[u]=e.gb[u];mm.set(e.shape),hm.set(e.rad),Ic=e.n,Ni=e.through?1:0,vt=t,jt[0]=f/s/r,jt[1]=-f/s/i,jt[2]=-e.px0/s/r,jt[3]=(e.top-e.pb0)/s/i,e.progressive?(Tt[0]=(e.visX+.5)/r,Tt[1]=(e.visY+.5)/i,Tt[2]=(e.visX+e.visW-.5)/r,Tt[3]=(e.visY+e.visH-.5)/i):(Tt[0]=.5/r,Tt[1]=.5/i,Tt[2]=(o[l]-.5)/r,Tt[3]=(a[l]-.5)/i)}function nx(e,t,r){r.fill(0);const i=-.5/(e*e);if(t){const o=Math.exp(i),a=Math.exp(4*i),l=Math.exp(9*i),s=.5+o,f=a+l,u=o/s,d=(2*a+3*l)/Math.max(f,1e-6),p=.5/(s+f);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=f*p,r[5]=s*p,r[6]=s*p,r[7]=f*p,r[17]=1}else{const o=Math.ceil(e*3);let a=1;r[0]=0,r[1]=1;for(let l=1;l<=o&&a<7;l+=2,a++){const s=Math.exp(l*l*i),f=Math.exp((l+1)*(l+1)*i);r[a*2]=(l*s+(l+1)*f)/(s+f),r[a*2+1]=s+f}r[16]=a}}function ZE(e){const t=e.w,r=e.h,i=e.k,o=e.contained,a=b.env("INVAR_BLUR_FUSED")!=="0"&&!(Qe&&Q===0),l=!!(lt&&Me&&lt===Me.fb&&Me.t&&i>=1&&!e.progressive&&!o),s=!!(e.progressive&&e.through&&!(Ne&&lt===Ne[0].fb));e.useRgba8Py=s,s?(Cc(t,r),Fr=null):X1(t,r);const f=s?Ne:Ae,u=s?L1:Oc;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),l||(n.bindFramebuffer(n.READ_FRAMEBUFFER,lt),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,f[0].fb),!f_()&&typeof n.invalidateFramebuffer=="function"&&n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),n.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)),Gc();const[d,p]=Lm(e);if(e.dualScale){if(!at(l?Me:Ae[0],d[0],p[0],Ae[1],d[1],p[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const m=(e.dualWsp>0?e.dualWsp:14)*ki()/8,g=.75*(1-1/64)/3+1/6,_=Math.sqrt(Math.max(m*m-g,0));if(i===1&&_>=Bc&&a){if(!at(Ae[1],d[1],p[1],Ae[3],d[3],p[3],8,0,0,0))return}else for(let R=2;R<=3;R++)if(!at(Ae[R-1],d[R-1],p[R-1],Ae[R],d[R],p[R],1,0,0,0))return;if(_>.3){const R=Oc(3);if(!at(Ae[3],d[3],p[3],R,d[3],p[3],6,_,1,0)||!at(R,d[3],p[3],Ae[3],d[3],p[3],6,_,0,1))return}const v=Uc;v.fill(0);const x=1<<3-i,y=Ae[3].w,w=Ae[3].h;v[16]=(d[3]-.5)/y,v[17]=(p[3]-.5)/w,v[18]=1-e.dualW,v[19]=i>0?.277:0,v[20]=1/(x*y),v[21]=1/(x*w),v[22]=1/y,v[23]=1/w;const E=i>0?.55:.3,A=Oc(i);if(e.sg>E){if(!at(Ae[i],d[i],p[i],A,d[i],p[i],2,e.sg,1,0))return;n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Ae[3].t),at(A,d[i],p[i],Ae[i],d[i],p[i],5,e.sg,0,1,!1,v)}else n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Ae[3].t),at(Ae[i],d[i],p[i],A,d[i],p[i],5,0,0,0,!1,v);Gc();return}if(e.progressive){if(o){if(!at(f[0],t,r,f[4],t,r,3,0,0,0,!1,e.edge))return;n.bindFramebuffer(n.READ_FRAMEBUFFER,f[4].fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,f[0].fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)}let h=0;for(let _=1;_<=i;_++){const v=em(e.sp,_,i),x=h+.75*(1<<2*_-2),y=Math.max(v*v-x,0),w=Math.sqrt(y)/(1<<_),E=d[_]*p[_]<=U1,A=a&&w>.3&&(E?w<=_m:w<=xm),R=u(_);if(A){if(!at(f[_-1],d[_-1],p[_-1],R,d[_],p[_],1,0,0,0)||(nx(w,!E,Uc),!at(R,d[_],p[_],f[_],d[_],p[_],7,w,0,0,!1,Uc)))return}else if(!at(f[_-1],d[_-1],p[_-1],f[_],d[_],p[_],1,0,0,0)||w>.3&&(!at(f[_],d[_],p[_],R,d[_],p[_],2,w,1,0)||!at(R,d[_],p[_],f[_],d[_],p[_],2,w,0,1)))return;h=Math.max(x,v*v)}const m=ki(),g=Uc;g.fill(0),g[0]=e.px0/m,g[1]=(e.top-e.pb0)/m,g[2]=1/m,g[3]=-1/m;for(let _=0;_<4;_++)g[4+_]=e.fade[_],g[8+_]=e.fadex[_];g[12]=e.sp,g[13]=i,g[15]=e.progEaseOn?1:0,e.progEaseOn&&(g[32]=e.progEase[0],g[33]=e.progEase[1],g[34]=e.progEase[2],g[35]=e.progEase[3]);for(let _=0;_<4;_++){const v=1<<_,x=f[_].w,y=f[_].h;g[16+_*4+0]=1/(v*x),g[16+_*4+1]=1/(v*y),g[16+_*4+2]=(d[_]-.5)/x,g[16+_*4+3]=(p[_]-.5)/y}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,f[1].t),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,f[2].t),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,f[3].t),n.enable(n.SCISSOR_TEST),n.scissor(e.visX,e.visY,e.visW,e.visH),at(f[0],t,r,f[4],t,r,4,0,0,0,!1,g),n.disable(n.SCISSOR_TEST),Gc();return}if(!(o&&!at(Ae[0],t,r,Ae[4],t,r,3,0,0,0,!1,e.edge))){if(i>=2&&!o&&e.sg>.3&&(i>=3||e.sg>=Bc)&&a){if(!at(l?Me:Ae[0],d[0],p[0],Ae[2],d[2],p[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let h=3;h<=i;h++)if(!at(Ae[h-1],d[h-1],p[h-1],Ae[h],d[h],p[h],1,0,0,0))return}else for(let h=1;h<=i;h++){const m=h===1&&l;if(!at(m?Me:h===1&&o?Ae[4]:Ae[h-1],d[h-1],p[h-1],Ae[h],d[h],p[h],1,0,0,0,!1,null,m?e.px0:0,m?e.pb0:0))return}if(e.sg>.3){const h=rx(e),m=o&&i===0?Ae[0]:Oc(i);if(!at(h,d[i],p[i],m,d[i],p[i],2,e.sg,1,0))return;at(m,d[i],p[i],h,d[i],p[i],2,e.sg,0,1)}}}function Pm(e,t,r,i){const o=e*P,a=Math.round(c[o+5]),l=a===17?0:c[o+32];if(l!==0&&a===6&&(c[o+23]>0||c[t*P+23]>0)){r[i]=-1/0,r[i+1]=-1/0,r[i+2]=1/0,r[i+3]=1/0;return}let s=a===2||a===14||a===15?Math.abs(c[o+7])*3+(a===2&&c[o+20]<=-2.5?14:2):1;const f=(a===0||a===5)&&c[o+21]===0&&c[o+22]===0&&c[o+23]<-.5;a===6?s=Math.max(c[o+23],c[t*P+23],0)+(c[o+23]<=-2.5?14:c[o+23]<-.5?9:2):f&&(s=c[o+23]<=-2.5?14:9),s+=1;const u=Math.min(c[o],c[o]+c[o+2])-s,d=Math.max(c[o],c[o]+c[o+2])+s,p=Math.min(c[o+1],c[o+1]+c[o+3])-s,h=Math.max(c[o+1],c[o+1]+c[o+3])+s;let m=u,g=d,_=p,v=h;if(l!==0){const x=Math.cos(l),y=Math.sin(l),w=c[o+33],E=c[o+34],A=u-w,R=d-w,M=p-E,F=h-E,S=w+x*A-y*M,D=E+y*A+x*M,C=w+x*R-y*M,K=E+y*R+x*M,L=w+x*A-y*F,N=E+y*A+x*F,I=w+x*R-y*F,q=E+y*R+x*F;m=Math.min(S,C,L,I)-1,g=Math.max(S,C,L,I)+1,_=Math.min(D,K,N,q)-1,v=Math.max(D,K,N,q)+1}if(a!==14&&a!==15&&(l===0||c[o+35]>.5)){const x=a===6&&(c[o+23]>0||c[t*P+23]>0)?t*P:o;if(c[x+16]>m&&(m=c[x+16]),c[x+17]>_&&(_=c[x+17]),c[x+18]<g&&(g=c[x+18]),c[x+19]<v&&(v=c[x+19]),(c[x+24]>0||c[x+25]>0||c[x+26]>0||c[x+27]>0)&&(c[x+60]-1>m&&(m=c[x+60]-1),c[x+61]-1>_&&(_=c[x+61]-1),c[x+62]+1<g&&(g=c[x+62]+1),c[x+63]+1<v&&(v=c[x+63]+1)),(c[x+44]>0||c[x+45]>0||c[x+46]>0||c[x+47]>0)&&(c[x+40]-1>m&&(m=c[x+40]-1),c[x+41]-1>_&&(_=c[x+41]-1),c[x+42]+1<g&&(g=c[x+42]+1),c[x+43]+1<v&&(v=c[x+43]+1)),g<=m||v<=_){r[i]=1e9,r[i+1]=1e9,r[i+2]=-1e9,r[i+3]=-1e9;return}}r[i]=m,r[i+1]=_,r[i+2]=g,r[i+3]=v}const Pl=new Float64Array(4);function ix(e,t,r){return Pm(e,t,Pl,0),Pl[2]>r[0]&&Pl[0]<r[2]&&Pl[3]>r[1]&&Pl[1]<r[3]}let dn=0;const We={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function ey(){We.f32=null,We.gen=-1,We.n=-1,We.sc=-1,We.kind=new Int32Array(0),We.box=new Float64Array(0),We.wide=new Int32Array(0),We.holes=new Int32Array(0),We.tidAt.clear(),We.ext.clear()}function rf(e){if(We.f32===c&&We.gen===dn&&We.n===e)return We;if(We.kind.length<e){const s=Math.max(e,We.kind.length+(We.kind.length>>1),256);We.kind=new Int32Array(s),We.box=new Float64Array(s*4),We.wide=new Int32Array(s),We.holes=new Int32Array(s)}const t=We.kind,r=We.wide,i=We.holes,o=We.tidAt;o.clear(),We.ext.clear(),We.boxed=!1;let a=0,l=0;for(let s=0;s<e;s++){const f=s*P,u=c[f+20],d=Math.round(c[f+5]);if(t[s]=d,u<0){const p=o.get(u);p?p.push(s):o.set(u,[s])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&c[f+23]>0)&&(r[a++]=s),d===9&&(i[l++]=s)}return We.wideN=a,We.holesN=l,We.f32=c,We.gen=dn,We.n=e,We}function Kc(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let i=0;i<e.n;i++)i>0&&c[i*P+20]!==c[(i-1)*P+20]&&(r=i),Pm(i,r,t,i*4);return e.boxed=!0,t}function Cl(e,t,r){const i=t*4;return e[i+2]>r[0]&&e[i]<r[2]&&e[i+3]>r[1]&&e[i+1]<r[3]}function ox(e,t,r,i,o){(e.sc!==i||e.donorOf!==o)&&(e.ext.clear(),e.sc=i,e.donorOf=o);const a=e.ext.get(t);if(a!==void 0)return a;const s=e.tidAt.get(t)[0];let f=s+1;for(;f<r&&c[f*P+20]===t;){const p=e.kind[f];if(p===8||p===14||p===15)break;f++}const u=Ll(s,f,r,o,!0),d=u?[u.px0/i,(u.top-(u.pb0+u.h))/i,(u.px0+u.w)/i,(u.top-u.pb0)/i]:null;return e.ext.set(t,d),d}function ax(e){const t=c[e*P+20]|0,r=bt();if(t>=Ut)return!0;if(t>Ee){const i=Ke.get(t-Ee);if(!i||!(r?i.wgpuView&&!(Re&&Re.pendingMipTex&&Re.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&Q!==0){const o=le[Q],a=o&&o.texs.get(t);if(!a||!a.tex||a.pending)return!0}return!1}if(t>It)return!0;if(t>0&&Math.round(c[e*P+5])!==9){const i=ht.get(t);if(!i||!(r?i.wgpuView&&!(Re&&Re.pendingMipTex&&Re.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&Q!==0){const o=le[Q],a=o&&o.texs.get(t);if(!a||!a.tex||a.pending)return!0}}return!1}function Cm(e,t,r,i,o=null){const a=ki(),l=Fo;l[0]=i.px0/a,l[1]=(i.top-(i.pb0+i.h))/a,l[2]=(i.px0+i.w)/a,l[3]=(i.top-i.pb0)/a;const s=rf(t),f=Kc(s),u=s.kind,d=s.wide,p=[];let h=!1;for(let w=0;w<32;w++){let E=!1;const A=(w&1)===1;for(let R=A?0:s.wideN-1;A?R<s.wideN:R>=0;R+=A?1:-1){const M=d[R];if(M>=e||!Cl(f,M,l))continue;const F=M*P,S=c[F+20];if(S<0){if(p.indexOf(S)>=0)continue;if(p.length>=32)return!1;p.push(S);const D=ox(s,S,t,a,o);D&&(D[0]<l[0]&&(l[0]=D[0],E=!0),D[1]<l[1]&&(l[1]=D[1],E=!0),D[2]>l[2]&&(l[2]=D[2],E=!0),D[3]>l[3]&&(l[3]=D[3],E=!0))}else if(u[M]===8){let D=Math.round(c[F+12]);D<0&&(D=0),M+1+D>e&&(D=e-M-1);for(let C=M+1;C<=M+D;C++){const K=u[C],L=C*P;if(K===7&&c[L+23]<0){const[N,I,q,z]=_s(c,L);N-q<l[0]&&(l[0]=N-q,E=!0),I-z<l[1]&&(l[1]=I-z,E=!0),N+q>l[2]&&(l[2]=N+q,E=!0),I+z>l[3]&&(l[3]=I+z,E=!0)}else if(K===7||(K===10||K===11||K===18)&&c[L+23]>0){const N=c[L+23]+4;c[L+21]-N<l[0]&&(l[0]=c[L+21]-N,E=!0),c[L+22]-N<l[1]&&(l[1]=c[L+22]-N,E=!0),c[L+21]+N>l[2]&&(l[2]=c[L+21]+N,E=!0),c[L+22]+N>l[3]&&(l[3]=c[L+22]+N,E=!0)}}}else if(u[M]===7&&c[F+23]<0){const[D,C,K,L]=_s(c,F);D-K<l[0]&&(l[0]=D-K,E=!0),C-L<l[1]&&(l[1]=C-L,E=!0),D+K>l[2]&&(l[2]=D+K,E=!0),C+L>l[3]&&(l[3]=C+L,E=!0)}else{const D=c[F+23]+4,C=c[F+21]-D,K=c[F+22]-D,L=c[F+21]+D,N=c[F+22]+D;C<l[0]&&(l[0]=C,E=!0),K<l[1]&&(l[1]=K,E=!0),L>l[2]&&(l[2]=L,E=!0),N>l[3]&&(l[3]=N,E=!0)}}if(!E){h=!0;break}}if(!h)return!1;Mn.length<e&&(Mn=new Int32Array(Math.max(e,Mn.length*2)));const m=t-r;let g=0,_=!1,v=0,x=0,y=0;for(let w=0;w<e;w++){const E=u[w];if(E===8){let R=Math.round(c[w*P+12]);if(R<0&&(R=0),w+1+R>e&&(R=e-w-1),_||Cl(f,w,l))for(let M=w;M<=w+R;M++){if(ax(M))return!1;Mn[v++]=M,y+=P}w+=R;continue}E===14&&(g===0&&(_=Cl(f,w,l)),g++);const A=_||Cl(f,w,l);if(E===15&&g>0&&--g===0&&(_=!1),!!A){if(ax(w))return!1;Mn[v++]=w,y+=P}}x=ty(x);for(let w=0;w<x;w+=2)y+=(qt[w+1]-qt[w])*P;return ko=y,Do=v,zs=x,!0}function lx(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){if(!!e.progEaseOn!=!!t.progEaseOn)return!1;if(e.progEaseOn){for(let r=0;r<4;r++)if(e.progEase[r]!==t.progEase[r])return!1}for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function ty(e){if(e<=2)return e;let t=!0;for(let o=2;o<e;o+=2)if(qt[o]<=qt[o-1]){t=!1;break}if(t)return e;const r=[];for(let o=0;o<e;o+=2)r.push([qt[o],qt[o+1]]);r.sort((o,a)=>o[0]-a[0]||o[1]-a[1]);let i=0;for(const[o,a]of r)i>0&&o<=qt[i-1]?a>qt[i-1]&&(qt[i-1]=a):(qt[i++]=o,qt[i++]=a);return i}function sx(e,t,r,i){if(b.env("INVAR_GLASS_SHIFT")==="0")return null;const o=e.grab;if(!o||o.contained||t.contained||o.progressive||t.progressive||o.w!==t.w||o.h!==t.h||o.top!==t.top||o.visX!==t.visX||o.visY!==t.visY||o.visW!==t.visW||o.visH!==t.visH||o.k!==t.k||o.dualScale!==t.dualScale||o.dualW!==t.dualW||o.dualWsp!==t.dualWsp||o.n!==t.n||o.through!==t.through||o.sg!==t.sg||o.sp!==t.sp)return null;const a=r*P;if(e.gkind!==c[a+5]||e.gw!==c[a+2]||e.gh!==c[a+3])return null;const l=c[a]-e.gx,s=c[a+1]-e.gy;if(l===0&&s===0||!(i>0))return null;const f=l*i,u=-s*i,d=Math.round(f),p=Math.round(u);if(Math.abs(f-d)>1/256||Math.abs(u-p)>1/256||t.px0-o.px0!==d||t.pb0-o.pb0!==p)return null;const h=1e-4;if(Math.abs(t.gb[0]-(o.gb[0]+l))>h||Math.abs(t.gb[2]-(o.gb[2]+l))>h||Math.abs(t.gb[1]-(o.gb[1]+s))>h||Math.abs(t.gb[3]-(o.gb[3]+s))>h)return null;for(let m=0;m<t.n;m++){const g=m*4;if(Math.abs(t.shape[g]-(o.shape[g]+l))>h||Math.abs(t.shape[g+1]-(o.shape[g+1]+s))>h||t.shape[g+2]!==o.shape[g+2]||t.shape[g+3]!==o.shape[g+3])return null;for(let _=0;_<4;_++)if(t.rad[g+_]!==o.rad[g+_])return null}return[l,s]}function ry(e){const t=Math.round(c[e+5]);if(t===7)return!0;const r=c[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(c[e+21]===0&&c[e+22]===0&&r<-.5&&r>-2.5):!1}function ny(e,t,r,i,o){if(Math.round(c[e+5])!==0||!(c[e+2]>=0&&c[e+3]>=0&&c[e+6]<=0&&c[e+11]>=1)||c[e+4]!==0||c[e+20]!==0||c[e+21]!==0||c[e+22]!==0||c[e+23]!==0||c[e+32]!==0||c[e+36]!==0||c[e+37]!==0||c[e+38]!==0||c[e+39]!==0||c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+24]<0||c[e+25]<0||c[e+26]<0||c[e+27]<0||c[e+44]<0||c[e+45]<0||c[e+46]<0||c[e+47]<0||c[e]>t||c[e+1]>r||c[e]+c[e+2]<i||c[e+1]+c[e+3]<o||c[e+16]>t||c[e+17]>r||c[e+18]<i||c[e+19]<o)return!1;if(c[e+60]!==0||c[e+61]!==0||c[e+62]!==0||c[e+63]!==0||c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0){const s=Math.max(c[e+24],c[e+25],c[e+26],c[e+27]),f=s>0?1.75*s+1:0;if(c[e+60]>t-f||c[e+61]>r-f||c[e+62]<i+f||c[e+63]<o+f)return!1}const l=Math.max(c[e+44],c[e+45],c[e+46],c[e+47]);if(l>0){const s=1.75*l+1;if(c[e+40]>t-s||c[e+41]>r-s||c[e+42]<i+s||c[e+43]<o+s)return!1}return!0}function Um(e,t,r,i,o,a,l,s,f,u,d,p){let m=0;if(o>=0)for(let _=0;_<4;_++){const v=c[e+o+_],x=t[r+o+_];if(v!==x)return!1;v<0&&(p=!0),v>m&&(m=v)}const g=m>0?1.75*m+1:0;for(let _=0;_<4;_++){const v=c[e+i+_],x=t[r+i+_],y=_&1?l:a;if(Math.abs(x)>=1e8){if(v!==x)return!1;continue}if(Math.abs(v-(x+y))<=1e-4)continue;if(p||v!==x)return!1;const w=_===0?s:_===1?f:_===2?u:d;if(_<2?!(v<=w-g):!(v>=w+g))return!1}return!0}function A0(e,t,r,i,o,a){const l=Math.fround(i),s=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,f=Math.fround(s*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),p=Math.fround(Math.fround(e[t+2]+s)*l),h=Math.fround(Math.fround(e[t+3]+s)*l),m=Math.max(0,Math.floor(u-f)),g=Math.max(0,Math.floor(d-f)),_=Math.min(o,Math.ceil(u+p)),v=Math.min(a,Math.ceil(d+h));return[m,g,_,v]}function fx(e,t,r,i,o,a,l,s,f,u){const p=Math.min(a.px0/s,l.px0/s,Fo[0],Fo[0]-i),h=Math.min((a.top-a.pb0-a.h)/s,(l.top-l.pb0-l.h)/s,Fo[1],Fo[1]-o),m=Math.max((a.px0+a.w)/s,(l.px0+l.w)/s,Fo[2],Fo[2]-i),g=Math.max((a.top-a.pb0)/s,(l.top-l.pb0)/s,Fo[3],Fo[3]-o),_=a.px0-l.px0,v=l.pb0-a.pb0;let x=0,y=0;for(let w=0;w<Do;w++){const E=Mn[w]*P,A=c[E+20];if(t&&t[w]&&(!(A<0)||A===c[r*P+20]||Pr.get(A)!==t[w]))return!1;let R=!0;for(let I=0;I<P;I++)if(!(I===20&&t&&t[w])&&e[y+I]!==c[E+I]){R=!1;break}const M=Math.round(c[E+5]);if(M===15&&x>0&&x--,R){if(x>0||!ny(E,p,h,m,g))return!1;y+=P;continue}if(M===17)return!1;if(M===14){const I=A0(c,E,Math.abs(c[E+7]),s,f,u),q=A0(e,y,Math.abs(e[y+7]),s,f,u);if(I[0]-q[0]!==_||I[2]-q[2]!==_||I[1]-q[1]!==v||I[3]-q[3]!==v)return!1}const S=c[E+32]!==0&&c[E+35]<=.5||x>0||M===14,D=ry(E),C=c[E+60]!==0||c[E+61]!==0||c[E+62]!==0||c[E+63]!==0,K=e[y+60]!==0||e[y+61]!==0||e[y+62]!==0||e[y+63]!==0,L=c[E+44]!==0||c[E+45]!==0||c[E+46]!==0||c[E+47]!==0,N=e[y+44]!==0||e[y+45]!==0||e[y+46]!==0||e[y+47]!==0;if(C!==K||L!==N)return!1;for(let I=0;I<P;I++){if(I===20&&t&&t[w])continue;const q=e[y+I],z=c[E+I];if(I===0){if(Math.abs(z-(q+i))>1e-4)return!1}else if(I===1){if(Math.abs(z-(q+o))>1e-4)return!1}else if(I===16){if(!Um(E,e,y,16,-1,i,o,p,h,m,g,S))return!1}else{if(I===17||I===18||I===19)continue;if(I===40)if(L){if(!Um(E,e,y,40,44,i,o,p,h,m,g,S))return!1}else for(let W=0;W<4;W++){const G=W&1?o:i;if(c[E+40+W]!==e[y+40+W]&&Math.abs(c[E+40+W]-(e[y+40+W]+G))>1e-4)return!1}else{if(I===41||I===42||I===43)continue;if(I===60){if(C&&!Um(E,e,y,60,24,i,o,p,h,m,g,S))return!1}else{if(I===61||I===62||I===63)continue;if(I===33||I===34){const W=I===33?i:o;if(c[E+32]!==0){if(Math.abs(z-(q+W))>1e-4)return!1}else if(z!==q&&Math.abs(z-(q+W))>1e-4)return!1}else if(I===52||I===54||I===56||I===58){const W=I===56||I===58?i:o;if(c[E+I+1]!==0||e[y+I+1]!==0){if(Math.abs(z-(q+W))>1e-4)return!1}else if(z!==q)return!1}else if(D&&I===21){if(Math.abs(z-(q+i))>1e-4)return!1}else if(D&&I===22){if(Math.abs(z-(q+o))>1e-4)return!1}else if(z!==q)return!1}}}}M===14&&x++,y+=P}for(let w=0;w<zs;w+=2){const E=qt[w]*P,A=qt[w+1]*P;for(let R=E;R<A;R++)if(e[y++]!==c[R])return!1}return!0}function cx(e,t,r){const i=nt?1:0;for(let o=0;o<bn;o++){const a=Pt[o];if(!a.valid||a.gamutP3!==i||a.underN!==ko||a.picked!==Do)continue;let l=!0;for(let s=0;s<6;s++)if(a.key[s]!==t[s]){l=!1;break}if(!(!l||!lx(a.grab,e))&&ux(a.under,a.refs,r))return a}for(let o=0;o<bn;o++){const a=Pt[o];if(!a.valid||a.gamutP3!==i||a.underN!==ko||a.picked!==Do)continue;let l=!0;for(let f=0;f<6;f++)if(a.key[f]!==t[f]){l=!1;break}if(!l)continue;const s=sx(a,e,r,t[2]);if(s&&fx(a.under,a.refs,r,s[0],s[1],e,a.grab,t[2],t[0],t[1]))return a}return null}function ux(e,t,r){let i=0;for(let o=0;o<Do;o++){const a=Mn[o]*P,l=c[a+20];if(t&&t[o]){if(!(l<0)||l===c[r*P+20]||Pr.get(l)!==t[o])return!1;for(let s=0;s<P;s++)if(s!==20&&e[i+s]!==c[a+s])return!1}else for(let s=0;s<P;s++)if(e[i+s]!==c[a+s])return!1;i+=P}for(let o=0;o<zs;o+=2){const a=qt[o]*P,l=qt[o+1]*P;for(let s=a;s<l;s++)if(e[i++]!==c[s])return!1}return!0}const dx=16;let di=new Int32Array(0);const Bo=new Set,M0=new Set,Ul=new Set,Hc=new Map,nf=new Map;function Nm(e,t){return e.px0+e.w+t<=se[0]||e.px0>=se[0]+se[2]+t||e.pb0+e.h+t<=se[1]||e.pb0>=se[1]+se[3]+t}let of=0,af=!1,S0=-1;function F0(e,t,r,i){if(Bo.clear(),of=0,e<=0)return 0;di.length<e&&(di=new Int32Array(e)),di.fill(0,0,e);const o=new Map;let a=!1;for(let h=0;h<e;){const m=h*P,g=Math.round(c[m+5]);if(g===8){let v=Math.round(c[m+12]);v<0&&(v=0),h+1+v>e&&(v=e-h-1),h+=1+v;continue}const _=c[m+20]|0;_<0&&(o.set(_,(o.get(_)||0)+1),g===5&&c[m+22]<-.5&&(a=!0)),h++}if(!a)return 0;const l=[];let s=-1,f=0,u=0,d=0;const p=1/(i>0?i:1);for(let h=0;h<e;){const m=h*P,g=Math.round(c[m+5]);if(g===8){let v=Math.round(c[m+12]);v<0&&(v=0),h+1+v>e&&(v=e-h-1),h+=1+v;continue}const _=c[m+20]|0;if(_<0&&g===5&&c[m+22]<-.5&&l.length<dx&&c[m+11]<=.001&&c[m+15]>=.999&&Math.abs(c[m+6]-1)<=.001&&c[m+12]===0&&c[m+13]===0&&c[m+14]===0&&c[m+32]===0&&c[m+24]===0&&c[m+25]===0&&c[m+26]===0&&c[m+27]===0&&c[m+44]===0&&c[m+45]===0&&c[m+46]===0&&c[m+47]===0&&c[m+4]===0&&c[m+36]===0&&c[m+37]===0&&c[m+38]===0&&c[m+39]===0){const v=Math.max(c[m],c[m+16]),x=Math.max(c[m+1],c[m+17]),y=Math.min(c[m]+c[m+2],c[m+18]),w=Math.min(c[m+1]+c[m+3],c[m+19]);y>v&&w>x&&o.get(_)===1&&(l.push({idx:h,tid:_,vx0:v,vy0:x,vx1:y,vy1:w}),Bo.add(_))}if((g===5||g===6)&&_<0){let v=0;if(g===6){const x=c[m+7]<0?0:Math.abs(c[m+7]),w=c[m+7]>=-.001&&c[m+7]<=.1&&c[m+11]<.12&&c[m+11]>.01&&x<.1?1.2:x,E=Math.abs(c[m+7])<.01&&c[m+11]>.005&&c[m+11]<.31?2.2:1;v=3*w+c[m+21]*E*(1+Math.abs(c[m+22]))+Math.max(c[m+23],0)+2}_!==u?(s=h,f=g,u=_,d=v):g===6&&v>d&&(d=v)}else if((g===2||g===7||g===10||g===11||g===18)&&c[m+23]<0&&c[m+32]===0&&f===6&&l.length>0){const v=Math.max(c[m],0),x=Math.max(c[m+1],0),y=Math.min(c[m]+c[m+2],t),w=Math.min(c[m+1]+c[m+3],r);if(y>v&&w>x){let E,A,R,M;g===2||g===7?[E,A,R,M]=_s(c,m):g===10?(E=c[m]+c[m+2]*.5,A=c[m+1]+c[m+3]*.5,R=M=Math.max(-c[m+23]*.5,1)):(E=c[m]+c[m+2]*.5+c[m+6],A=c[m+1]+c[m+3]*.5+c[m+7],R=M=Math.max(-c[m+23]*.5,1));const F=[Math.max(E-.76*R-p,0),Math.max(A-.6*M-p,0),Math.min(E+.76*R+p,t),Math.min(A+.6*M+p,r)];if(F[2]>F[0]&&F[3]>F[1]){const S=Math.min(v,F[0]),D=Math.min(x,F[1]),C=Math.max(y,F[2]),K=Math.max(w,F[3]),L=[F[0]-d,F[1]-d,F[2]+d,F[3]+d];for(let N=l.length-1;N>=0;N--){const I=l[N];if(!(I.idx>=s)&&I.vx0<=S&&I.vy0<=D&&I.vx1>=C&&I.vy1>=K){let q=!1,z=I.idx+1,W=0,G=!1;for(let H=I.idx+1;H<s;){const $=H*P,fe=Math.round(c[$+5]);if(fe===12){G=!1,H++;continue}if(fe===8){let pe=Math.round(c[$+12]);if(pe<0&&(pe=0),H+1+pe>e&&(pe=e-H-1),c[$+32]!==0){q=!0;break}const ve=Math.max(c[$+7],0)*3+Math.max(c[$+14],0)+4;let we=c[$],ee=c[$+1],O=c[$]+c[$+2],j=c[$+1]+c[$+3];for(let ce=H+1;ce<H+1+pe;ce++){const me=ce*P;Math.round(c[me+5])===12||c[me+2]<=0||c[me+3]<=0||(c[me]<we&&(we=c[me]),c[me+1]<ee&&(ee=c[me+1]),c[me]+c[me+2]>O&&(O=c[me]+c[me+2]),c[me+1]+c[me+3]>j&&(j=c[me+1]+c[me+3]))}if(O+ve>L[0]&&we-ve<L[2]&&j+ve>L[1]&&ee-ve<L[3]){q=!0;break}G=!1,H+=1+pe;continue}if(fe===9){if(ix(H,H,L)){q=!0;break}G=!1,H++;continue}const ae=c[$+20];if(ae<0?(!G||ae!==W)&&(z=H,W=ae,G=!0):(z=H,G=!1),ix(H,z,L)){q=!0;break}H++}q||(di[h]=I.tid,of++);break}}}}}h++}return of}function iy(e,t){const r=rx(e);let i=-1,o=-1,a=-1,l=-1,s=-1,f=-1;for(let p=0;p<bn;p++){if(M0.has(p)||Ul.has(Pt[p]))continue;const h=Pt[p];if((f<0||h.used<Pt[f].used)&&(f=p),h.used>t)continue;const m=h.bt!==null,g=m&&h.bw===r.w&&h.bh===r.h&&h.bf===r.format;h.valid?g&&(a<0||h.used<Pt[a].used)&&(a=p):g?i<0&&(i=p):m?l<0&&(l=p):o<0&&(o=p),(s<0||h.used<Pt[s].used)&&(s=p)}const u=i>=0?i:o>=0?o:a>=0?a:l>=0?l:s>=0?s:f,d=Pt[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const p=d.bt,h=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=p,r.fb=h}else{d.bt&&(n.deleteFramebuffer(d.bfb),n.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const p=fi(d.bf,d.bw,d.bh);r.t=p.t,r.fb=p.fb}return d}function oy(e,t){t.used=++Gs,t.lastFrame=Ta+1,JE(e,t.bt,t.bw,t.bh)}const Pr=new Map;function Vc(e,t){const r=c[e*P+20],i=t&&t.valid?t.key:null;Pr.has(r)?Pr.get(r)!==i&&Pr.set(r,null):Pr.set(r,i)}function ay(e,t,r,i){(!e.under||e.under.length<ko||e.under.length>Math.max(ko*4,P*64))&&(e.under=new Float32Array(Math.max(ko,P)));const o=e.under;let a=null,l=0;for(let f=0;f<Do;f++){const u=Mn[f]*P,d=c[u+20];if(d<0){const p=Pr.get(d);if(!p||d===c[i*P+20])return;(a??=[])[f]=p}for(let p=0;p<P;p++)o[l+p]=c[u+p];l+=P}for(let f=0;f<zs;f+=2){const u=qt[f]*P,d=qt[f+1]*P;o.set(c.subarray(u,d),l),l+=d-u}e.underN=ko,e.picked=Do,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const s=i*P;e.gx=c[s],e.gy=c[s+1],e.gw=c[s+2],e.gh=c[s+3],e.gkind=c[s+5],e.key=r,e.refs=a,e.gamutP3=nt?1:0,e.valid=!0}function ly(e,t,r,i,o,a,l,s,f=null){S0=-1;const u=Ll(e,t,r,f);if(!u)return Vc(e,null),!1;const d=[Zn(),ei(),ki(),o,a,l];let p=lt===Me?.fb?Hc.get(e):null,h=p||Cm(e,r,i,u,f);!p&&h&&(p=cx(u,d,e));let m=!1;if(!p){m=!0,ZE(u),p=iy(u,s);const y=!Ye||u.px0>=se[0]&&u.px0+u.w<=se[0]+se[2]&&u.pb0>=se[1]&&u.pb0+u.h<=se[1]+se[3];h&&!Lr&&y&&(ay(p,u,d,e),p.valid||(h=!1))}Vc(e,p),S0=Pt.indexOf(p),oy(u,p);const g=m&&(h||!Ks),_=O1(e,r,u,g,vt,Ws,Fn,m&&!g,p.valid?p.key:null),v=_.length>0;v&&BE(_,Ws);const x=PE(e,t,r,g,Ws,Fn,f);return wm(),m||v||x?zi():(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Fe),Et++),!0}function zi(){n.bindFramebuffer(n.FRAMEBUFFER,lt);const e=d0();n.viewport(0,0-e,Zn(),ei()),Ye?(n.enable(n.SCISSOR_TEST),n.scissor(se[0],se[1]-e,se[2],se[3])):n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),n.bindVertexArray(ho),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,$n||Fe),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,qr),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Fe),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,Po[Rl]||Fe),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,ue.tex[ue.cur]||Fe),Et++,_t=null}const lf=4096,px=16384,mx=2,sy=8,hx=140,Oo=new Int32Array(hx*5),wr=new Int32Array(hx*5),Ln={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},Pn={x0:0,y0:0,x1:0,y1:0},Qt=new Float32Array(4),Xi=[0,0],Cn=new Int32Array(11),Un=new Int32Array(11),Nn=new Int32Array(11),In=new Int32Array(11);function gx(e,t,r,i){const o=e.x0+r,a=e.y0+r,l=e.x1-r,s=e.y1-r;if(t<a||t>s||l<=o)return!1;const f=t<(e.y0+e.y1)*.5,u=f?e.r0:e.r3,d=f?e.r1:e.r2,p=f?t-a:s-t;let h=0,m=0;const g=u-r;if(g>0&&p<g){const y=g-p;h=g-Math.sqrt(Math.max(g*g-y*y,0))}const _=d-r;if(_>0&&p<_){const y=_-p;m=_-Math.sqrt(Math.max(_*_-y*y,0))}const v=o+h,x=l-m;return Xi[i]=v,Xi[i+1]=x,v<x}function fy(e,t,r,i){const o=gx(e,t,i,0),a=Xi[0],l=Xi[1],s=gx(e,r,i,0),f=Xi[0],u=Xi[1],d=Math.max(a,f),p=Math.min(l,u);return Xi[0]=d,Xi[1]=p,o&&s&&d<p}function Im(e,t,r,i,o){const a=c[e+2]*.5,l=c[e+3]*.5,s=Math.min(a,l);if(s<=r)return!1;for(let u=0;u<4;u++){const d=c[e+36+u];if(d<0){Qt[u]=Math.min(-d,s)*i;continue}const p=Math.min(d,s);if(p<=0){Qt[u]=0;continue}if(s-p<.25*p)return!1;Qt[u]=Math.min(p*1.25,s)*i}const f=r*i;return o.x0=c[e]*i+f,o.y0=(c[e+1]-t)*i+f,o.x1=(c[e]+c[e+2])*i-f,o.y1=(c[e+1]-t+c[e+3])*i-f,o.r0=Math.max(Qt[0]-f,0),o.r1=Math.max(Qt[1]-f,0),o.r2=Math.max(Qt[2]-f,0),o.r3=Math.max(Qt[3]-f,0),o.x0<o.x1&&o.y0<o.y1}function cy(e,t){for(let r=16;r<P;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&c[e+r]!==c[t+r])return!1;return!0}function _x(e,t,r,i,o,a,l){const s=t===2?c[e+7]*3+2:1;let f=Math.floor((c[e]-s)*r),u=Math.floor((c[e+1]-s)*r),d=Math.ceil((c[e]+c[e+2]+s)*r),p=Math.ceil((c[e+1]+c[e+3]+s)*r);c[e+35]<.5&&(f=Math.max(f,Math.floor(Math.max(c[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(c[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(c[e+18]*r,1e8))),p=Math.min(p,Math.ceil(Math.min(c[e+19]*r,1e8))),(c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0)&&(f=Math.max(f,Math.floor(Math.max(c[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(c[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(c[e+62]*r,1e8))+1),p=Math.min(p,Math.ceil(Math.min(c[e+63]*r,1e8))+1))),Pn.x0=Math.max(f,i),Pn.y0=Math.max(u,o),Pn.x1=Math.min(d,a),Pn.y1=Math.min(p,l)}function uy(e,t,r,i,o,a,l,s){for(let W=0;W<4;W++)if(c[e+24+W]>0||c[e+44+W]!==0)return-1;if(c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+35]>.5)return-1;_x(e,0,t,r,i,o,a);const f=c[e+2]*.5,u=c[e+3]*.5,d=Math.min(f,u);for(let W=0;W<4;W++){const G=c[e+36+W];if(G<0){Qt[W]=Math.min(-G,d)*t;continue}const H=Math.min(G,d);if(H<=0){Qt[W]=0;continue}if(d-H<.25*H)return-1;Qt[W]=Math.min(H*1.25,d)*t}const p=mx,h=c[e]*t,m=c[e+1]*t,g=(c[e]+c[e+2])*t,_=(c[e+1]+c[e+3])*t,v=Math.max(Math.ceil(c[e+16]*t)+1,r),x=Math.max(Math.ceil(c[e+17]*t)+1,i),y=Math.min(Math.floor(c[e+18]*t)-1,o),w=Math.min(Math.floor(c[e+19]*t)-1,a),E=Pn.x0,A=Pn.x1,R=Pn.y0,M=Pn.y1;let F=Math.ceil(h+p),S=Math.floor(g-p),D=Math.ceil(m+p),C=Math.floor(_-p);if(F<v&&(F=v),S>y&&(S=y),D<x&&(D=x),C>w&&(C=w),F<E||D<R||S>A||C>M||F>=S||D>=C)return-1;let K=Math.ceil(h+Math.max(Qt[0],Qt[3])),L=Math.floor(g-Math.max(Qt[1],Qt[2])),N=Math.ceil(m+Math.max(Qt[0],Qt[1])),I=Math.floor(_-Math.max(Qt[3],Qt[2]));if(K<F&&(K=F),L>S&&(L=S),N<D&&(N=D),I>C&&(I=C),K>L){const W=(K+L)/2|0;K=L=W<F?F:W>S?S:W}if(N>I){const W=(N+I)/2|0;N=I=W<D?D:W>C?C:W}Cn[0]=K,Un[0]=D,Nn[0]=L,In[0]=N,Cn[1]=F,Un[1]=N,Nn[1]=S,In[1]=I,Cn[2]=K,Un[2]=I,Nn[2]=L,In[2]=C,Cn[3]=E,Un[3]=R,Nn[3]=A,In[3]=D,Cn[4]=E,Un[4]=D,Nn[4]=K,In[4]=N,Cn[5]=L,Un[5]=D,Nn[5]=A,In[5]=N,Cn[6]=E,Un[6]=N,Nn[6]=F,In[6]=I,Cn[7]=S,Un[7]=N,Nn[7]=A,In[7]=I,Cn[8]=E,Un[8]=I,Nn[8]=K,In[8]=C,Cn[9]=L,Un[9]=I,Nn[9]=A,In[9]=C,Cn[10]=E,Un[10]=C,Nn[10]=A,In[10]=M;let q=0,z=0;for(let W=0;W<11;W++){const G=Cn[W],H=Un[W],$=Nn[W],fe=In[W];if($<=G||fe<=H)continue;const ae=z*5;l[ae]=G,l[ae+1]=H,l[ae+2]=$,l[ae+3]=fe,l[ae+4]=W<3?1:0,W<3&&(q+=($-G)*(fe-H)),z++}return q<s||q<z*px?-1:z}function dy(e){const t=Math.round(c[e*P+5]);return t===0||t===2}let k0=!0,Yc=!0;function xx(e,t,r,i,o,a,l,s,f){if(!k0)return-1;const u=e*P,d=Math.round(c[u+5]);if(c[u+32]!==0||c[u+20]!==0||c[u+23]<0)return-1;if(d===2){if(c[u+12]<-.5)return-1;if(c[u+12]>.5){if(!Im(u,c[u+13],0,r,Ln))return-1}else{if(e+1>=t)return-1;const G=u+P;if(Math.round(c[G+5])!==0||c[G+20]!==0||c[G+11]!==1||c[G+22]>0||c[G+6]>0&&c[G+15]!==1||!cy(u,G))return-1;for(let H=0;H<4;H++)if(c[G+24+H]>0||c[G+44+H]>0)return-1;if(c[G+53]!==0||c[G+55]!==0||c[G+57]!==0||c[G+59]!==0||!Im(G,0,0,r,Ln))return-1}}else if(d===0){if(c[u+22]>0)return-1;if(c[u+11]>0&&c[u+6]<=0)return Math.abs(c[u+2])*Math.abs(c[u+3])*r*r<px?-1:uy(u,r,i,o,a,l,s,f);if(c[u+11]!==0||c[u+6]<=0||!Im(u,0,c[u+6],r,Ln))return-1}else return-1;_x(u,d,r,i,o,a,l);const p=Pn.x0,h=Pn.y0,m=Pn.x1,g=Pn.y1,_=m>p&&g>h?(m-p)*(g-h):0;if(_<=lf)return-1;const v=mx,x=h,y=g;let w=Math.ceil(Ln.y0+v),E=Math.floor(Ln.y1-v);const A=Math.max(Ln.r0,Ln.r1),R=Math.max(Ln.r2,Ln.r3),M=Math.max(p,Math.ceil(Ln.x0+v)),F=Math.max(h,w),S=Math.min(m,Math.floor(Ln.x1-v)),D=Math.min(g,E);if((S>M&&D>F?(S-M)*(D-F):0)<=2*lf)return-1;let K=w+Math.ceil(A),L=E-Math.ceil(R);K>L&&(K=L=(K+L)/2|0);const N=G=>G<x?x:G>y?y:G;w=N(w),E=N(E),K=N(K),L=N(L);let I=_+lf,q=-1,z=-1;const W=Math.max(K-w,E-L);for(let G=1;G<=32&&(G===1||(W/G|0)>=sy);G*=2){let H=0,$=0;for(let fe=0;fe<2*G+3;fe++){let ae,pe;if(w>=E){if(fe>0)break;ae=x,pe=y}else if(fe===0)ae=x,pe=w;else if(fe<=G)ae=w+((K-w)*(fe-1)/G|0),pe=w+((K-w)*fe/G|0);else if(fe===G+1)ae=K,pe=L;else if(fe<=2*G+1){const ee=fe-G-2;ae=L+((E-L)*ee/G|0),pe=L+((E-L)*(ee+1)/G|0)}else ae=E,pe=y;if(ae>=pe)continue;let ve=0,we=0;if(ae>=w&&pe<=E&&fy(Ln,ae,pe,v)&&(ve=Math.max(p,Math.ceil(Xi[0])),we=Math.min(m,Math.floor(Xi[1]))),ve>=we){if(m>p){const ee=H*5;wr[ee]=p,wr[ee+1]=ae,wr[ee+2]=m,wr[ee+3]=pe,wr[ee+4]=0,H++,$+=(m-p)*(pe-ae)+lf}}else{if(ve>p){const ee=H*5;wr[ee]=p,wr[ee+1]=ae,wr[ee+2]=ve,wr[ee+3]=pe,wr[ee+4]=0,H++,$+=(ve-p)*(pe-ae)+lf}if(m>we){const ee=H*5;wr[ee]=we,wr[ee+1]=ae,wr[ee+2]=m,wr[ee+3]=pe,wr[ee+4]=0,H++,$+=(m-we)*(pe-ae)+lf}}}if($<I&&(I=$,z=H,s.set(wr.subarray(0,H*5),0)),q>=0&&$>=q)break;q=$}return z}function Wi(e,t){k1(e),n.drawArraysInstanced(n.TRIANGLES,0,6,t)}function jc(e){if(!Yc)return!1;const t=e*P;return Math.round(c[t+5])===0&&c[t+6]<=0&&c[t+20]===0&&c[t+21]===0&&c[t+22]===0&&c[t+23]===0&&c[t+24]<=0&&c[t+25]<=0&&c[t+26]<=0&&c[t+27]<=0&&c[t+32]===0&&c[t+4]>=0&&c[t+36]===0&&c[t+37]===0&&c[t+38]===0&&c[t+39]===0&&c[t+44]===0&&c[t+45]===0&&c[t+46]===0&&c[t+47]===0&&c[t+53]===0&&c[t+55]===0&&c[t+57]===0&&c[t+59]===0}function Bm(e,t,r,i,o,a){if(!(t>0&&r>0))return!1;const l=e*P;return Math.round(c[l+5])===0&&c[l+2]>0&&c[l+3]>0&&c[l+4]===0&&c[l+6]<=0&&c[l+20]===0&&c[l+21]===0&&c[l+22]===0&&c[l+23]===0&&c[l+24]<=0&&c[l+25]<=0&&c[l+26]<=0&&c[l+27]<=0&&c[l+32]===0&&c[l+36]===0&&c[l+37]===0&&c[l+38]===0&&c[l+39]===0&&c[l+44]===0&&c[l+45]===0&&c[l+46]===0&&c[l+47]===0&&c[l+53]===0&&c[l+55]===0&&c[l+57]===0&&c[l+59]===0&&c[l]<=0&&c[l+1]<=0&&c[l]+c[l+2]>=t&&c[l+1]+c[l+3]>=r&&c[l+16]<=0&&c[l+17]<=0&&c[l+18]>=t&&c[l+19]>=r&&Math.abs(c[l+11]-1)<=1e-6&&Math.abs(c[l+8]-i)<=1e-6&&Math.abs(c[l+9]-o)<=1e-6&&Math.abs(c[l+10]-a)<=1e-6}function py(e,t,r){const i=Zn(),o=ei(),a=ki(),l=d0(),s=Ye?se[0]:0,f=Ye?o-(se[1]+se[3]):0,u=Ye?se[0]+se[2]:i,d=Ye?o-se[1]:o,p=Qe&&Q===0||b.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let h=e;for(let m=e;m<t;m++){if(!dy(m))continue;if(p){const y=m*P;if(Math.round(c[y+5])===0&&c[y+11]>0&&c[y+6]<=0&&(c[y+2]*c[y+3]*a*a<p||c[y+36]===0&&c[y+37]===0&&c[y+38]===0&&c[y+39]===0||c[y+22]!==0||c[y+23]!==0))continue}const g=xx(m,r,a,s,f,u,d,Oo,p);if(g<0)continue;m>h&&Wi(h,m-h),n.enable(n.SCISSOR_TEST);let _=!1;const v=i/a,x=o/a;for(let y=0;y<g;y++){const w=y*5,E=!!(Oo[w+4]&&s1());(y===0||E!==_)&&(Wt(E?la:_t),E&&(zc!==v||Xc!==x)&&(n.uniform2f(oc,v,x),zc=v,Xc=x),_=E),n.scissor(Oo[w],o-Oo[w+3]-l,Oo[w+2]-Oo[w],Oo[w+3]-Oo[w+1]),Wi(m,1)}_&&Wt(_t),Ye?n.scissor(se[0],se[1]-l,se[2],se[3]):n.disable(n.SCISSOR_TEST),h=m+1}t>h&&Wi(h,t-h)}const Ee=12582912,Ut=16777216,Ma=20971520,D0=4194303,bx=1,Om=2,Gm=4,zm=8,Xm=16,vx=32,c3=64,L0=-1,wx=1,Ex=2,yx=4,Tx=8,my=65536,Rx=8,hy=16777216,Bn=16,gy=256,Wm=268435456,qm=1048576,Ax=1572863,_y=2097151,Ke=new Map;let Nl=new Float32Array(P*256);const pi=new Map;let $c=null,mi=null;const Km=new Float32Array(64),Hm=new Float32Array(4);function Sa(e){if(e>=Ut)return null;if(e>Ee)return Ke.get(e-Ee);if(e>Ia)return ke.get(e-Ia);if(e>It){const t=He.get(e-It);return t&&t.shown&&t.uploadedGen!==t.shownGen&&$l(t),t?.videoBinding&&(!t.shown||!t.uploadedGen)?null:t}return e?ht.get(e):null}function Mx(e,t){for(let r=0;r<t;r++){const i=r*P,o=Math.round(e[i+5]),a=e[i+20]|0;if(a>Ee&&a<Ut&&(o===4||o===17)){const l=Ke.get(a-Ee);(!l||!l.topDown)&&(e[i+13]=1-e[i+13],e[i+15]=-e[i+15])}}}const xy=4,by=1e4,vy=100,Sx=1e3,lr=new Set,sf=new Set;let qi=[],Vm=0,Qc=1/0,Fx=0,kx=0,Ym=-1/0;function wy(){let e=0;for(const t of Ke.values())e+=t.w*t.h*(t.isF16?8:4);return e}function Dx(){Ke.clear(),zn.clear(),lr.clear(),sf.clear(),qi=[],Qc=1/0,Ym=-1/0}function Lx(e){Kt(e),Xo(e),e.fb&&n.deleteFramebuffer(e.fb),e.tex&&n.deleteTexture(e.tex),e.tex=e.fb=null}function Ey(e,t,r){performance.now()-Fx>=by&&(Qc=1/0);const i=wy()+t*r*4;if(i>=Qc||n.isContextLost&&n.isContextLost())return null;const o=n.createTexture(),a=n.createFramebuffer();if(!o||!a)return o&&n.deleteTexture(o),a&&n.deleteFramebuffer(a),null;n.bindTexture(n.TEXTURE_2D,o),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,o,0);const l={tex:o,fb:a,w:t,h:r,isF16:!1,topDown:!1,job:null,unsure:!0,made:performance.now(),asked:!1};return qi.push({id:e,L:l,bytes:i,fence:null}),l}function jm(){if(Vm||!qi.length)return;const e=qi[qi.length-1];e.fence||(e.fence=xl()),Vm=setTimeout(()=>{Vm=0,he(0,$m)},xy)}function Px(e,t,r){Lx(t),Ke.delete(e),zn.delete(e);for(const i of lr){const o=Ke.get(i);o?.job?.tids.has(Ee+e)&&Px(i,o,!0)}r&&(kx=performance.now(),sf.add(e),db(e))}function $m(e=!0,t=0){if(X||!n||!qi.length)return;if(n.isContextLost&&n.isContextLost()){qi=[];return}if(e&&!qi.some(l=>l.fence&&bl(l.fence))){jm();return}const r=qi;qi=[];const i=Mt(n),o=performance.now(),a=o-Ym<Sx;for(const l of r){if(l.fence&&ni(l.fence,!1),Ke.get(l.id)!==l.L||!l.L.fb)continue;n.bindFramebuffer(n.FRAMEBUFFER,l.L.fb);const s=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(s&&!i){l.L.unsure=!1;continue}!s||a?(Qc=Math.min(Qc,l.bytes),Fx=o):Ym=o,Px(l.id,l.L,l.id!==t)}n.bindFramebuffer(n.FRAMEBUFFER,null)}function Qm(e){for(const t of lr){const r=Ke.get(t)?.job;r&&e(r,t)&&Go(t)}}function P0(e,t,r){const i=e.get(r);return i?(lr.size&&Qm(o=>o.tids.has(t+r)),e.delete(r),ra(t+r),i):null}function Cx(e,t,r,i){Qm(({cells:o})=>{for(let a=0;a<o.length;a+=4)if(o[a]<e+r&&e<o[a]+o[a+2]&&o[a+1]<t+i&&t<o[a+1]+o[a+3])return!0;return!1})}function Jc(e,t,r){const i=Ke.get(e);if(!i||!lr.size)return i;const o=i.w!==t||i.h!==r;return Qm((a,l)=>l!==e&&a.tids.has(Ee+e)&&(o||l>=qm&&l<=_y)),Ke.get(e)}function yy(e,t,r,i,o,a){const l=performance.now(),s=Jc(e,t,r),f=s&&s.job?s.job.at:l;let u=s;sf.delete(e);const d=()=>(n.bindFramebuffer(n.FRAMEBUFFER,null),0),p=()=>(u.unsure&&$m(!1,e),Ke.get(e)===u);if((!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps)&&(u&&Lx(u),Ke.delete(e),zn.delete(e),u=Ey(e,t,r),!u||(Ke.set(e,u),s&&l-s.made<vy&&!p())))return d();const h=kr>=0&&e>=qm&&e<=Ax&&Math.abs(i-Jn)<.001&&t===ln&&r===sn,m={f64:o,count:a,scale:i,whole:h,angle:vr,at:f,pends:null,tids:new Set,cells:[],going:!1},g=()=>{for(let v=0;v<a*P;v+=P){const x=o[v+20]|0,y=Math.round(o[v+5]);(x>It||x>0&&(y===4||y===17))&&m.tids.add(x),(y===1||y===3||y===7||y===11)&&m.cells.push(o[v+12],o[v+13],o[v+14],o[v+15])}},_=lr.size>0;return _&&g(),Jm(u,m)?(m.f64=Float32Array.from(typeof o.subarray=="function"?o.subarray(0,a*P):o),_||g(),u.job=m,lr.delete(e),lr.add(e),ra(Ee+e),Dn(Ee+e),dt=!1,jm(),1):p()?(jm(),C0(e,u,m),1):d()}function Jm(e,t,r=new Set){if(r.add(t),Q!==0||Xt||Qe||!kc()||typeof requestAnimationFrame!="function"||typeof setTimeout!="function"||typeof document<"u"&&document.hidden||performance.now()-t.at>=(br()?jp:Sc))return!1;if(!t.pends){const o=c;try{c=t.f64,dn++,t.pends=rm(t.count,t.scale).slice(),f0(t.pends)}finally{c=o,dn++,yn=-1,bo=0}}let i=!!e.unsure;for(const o of t.pends)am(o)||(i=!0);if(lr.size)for(const o of t.tids){const a=o>Ee?Ke.get(o-Ee):null;a&&a.job&&!r.has(a.job)&&Jm(a,a.job,r)&&(i=!0)}return i}function Ty(){let e=!1;for(const t of lr){const r=Ke.get(t)?.job?.pends;r&&!r.links&&r.every(am)&&lm(r)}for(const t of lr){const r=Ke.get(t);!r||!r.job?lr.delete(t):Jm(r,r.job)?e=!0:C0(t,r,r.job)}return e}function Ux(e,t){for(let r=0;r<e;r++){const i=c[r*P+20]|0;if(i>Ee&&i<Ut&&t(i-Ee))return!0}return!1}function Go(e){const t=Ke.get(e);return!t||!t.job||he(0,()=>C0(e,t,t.job)),t}const Zm=e=>e>Ee&&e<Ut?Go(e-Ee):Sa(e);function C0(e,t,r){const{f64:i,count:o,scale:a}=r,l=t.w,s=t.h;r.going=!0;for(const R of r.tids){const M=R>Ee?Ke.get(R-Ee):null;M&&M.job&&!M.job.going&&C0(R-Ee,M,M.job)}if(Ke.get(e)!==t||(t.job=null,lr.delete(e),t.unsure&&($m(!1),Ke.get(e)!==t)))return;r.pends&&r.pends.links&&s0(r.pends,!1),lm(r.pends);const f=o*P;if(Nl.length<f+P&&(Nl=new Float32Array(f*2+P)),f>0){if(typeof i.subarray=="function")Nl.set(i.subarray(0,f),0);else for(let R=0;R<f;R++)Nl[R]=i[R];Mx(Nl,o)}Nl.fill(0,f,f+P),dn++;const u=c,d=lt,p=ln,h=sn,m=Jn,g=Ye,_=se[0],v=se[1],x=se[2],y=se[3],w=Lr,E=kr,A=vr;try{c=Nl,lt=t.fb,r.angle!==A&&(vr=r.angle,Et++),kr=r.whole?0:-1,r.whole&&vm(o,Fn),sr=-1,dd(o),pd(o,0,0,0,!1,0,l,s,a,!1)}finally{Qe?.turn?.pend.done&&!Qe.fence&&Sr(Qe),vr=A,c=u,dn++,yn=-1,bo=0,lt=d,kr=E,sr=-1,ln=p,sn=h,Jn=m,Ye=g,se[0]=_,se[1]=v,se[2]=x,se[3]=y,Lr=w,Et++,n.bindFramebuffer(n.FRAMEBUFFER,null)}h1(),t.gamutP3=nt?1:0,t.topDown=!1,Kt(t),ra(Ee+e),Dn(Ee+e),dt=!1,t.asked&&(t.asked=!1,queueMicrotask(()=>{!X&&Te&&Te(Hw,e,0)}))}b.layerSupported=()=>Z==="webgpu"?bt()?1:0:Kn()?1:0,b.layerRender=(e,t,r,i,o,a)=>{Gh(o,a)&&(o=Ur,a=yr);const l=vr,s=he(0,()=>{const f=vr,u=l!==f;u&&(vr=l,bt()||Et++);try{if(bt())return KA(e,t,r,i,o,a);if(!n||e<=0||e>=Ut-Ee||t<=0||r<=0||!(i>0)||a<0)return 0;for(let d=0;d<a;d++)if((o[d*P+20]|0)>=Ut)return 0;return yy(e,t,r,i,o,a)}finally{u&&(vr=f,bt()||Et++)}})||0;if(s&&(Jh||zn.size)){let f;for(let u=0;u<a;u++){const d=o[u*P+20];d>It&&d<Ia&&He.get(d-It)?.videoBinding&&(f??=new Set).add(d-It)}f?zn.set(e,f):zn.delete(e)}return s},b.layerReady=e=>{if(bt())return 1;const t=Ke.get(e);return t&&t.job&&(t.asked=!0),t&&!t.job?1:0},b.layerDestroy=e=>{zn.delete(e),he(0,()=>{const t=P0(Ke,Ee,e);t&&(t.gpu3dWgpu&&Re&&Re.backend&&Re.backend.gpu3dDestroyLayer&&Re.backend.gpu3dDestroyLayer(t),Kt(t),Xo(t),t.wgpuTex&&zr(t.wgpuTex),n&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex)),Dn(Ee+e),dt=!1,Mm(!0))})},b.layerReadRgba=(e,t)=>he(0,()=>{if(Z==="webgpu"||!n||(e|0)<=0||!t||!t.byteLength)return 0;const r=Go(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const i=r.w|0,o=r.h|0,a=i*4,l=a*o;if(l<=0||t.byteLength<l)return 0;const s=n.getParameter(n.READ_FRAMEBUFFER_BINDING),f=n.getParameter(n.PACK_ALIGNMENT);try{if(Mt(n),n.bindFramebuffer(n.READ_FRAMEBUFFER,r.fb),n.getError()!==n.NO_ERROR)return 0;if(n.pixelStorei(n.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(n.readPixels(0,0,i,o,n.RGBA,n.FLOAT,u),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)for(let d=0;d<l;d++){const p=u[d];t[d]=p>0?p>=1?255:Math.round(p*255):0}else for(let d=0;d<o;d++){const p=(o-1-d)*a,h=d*a;for(let m=0;m<a;m++){const g=u[p+m];t[h+m]=g>0?g>=1?255:Math.round(g*255):0}}}else{const u=new Uint8Array(l);if(n.readPixels(0,0,i,o,n.RGBA,n.UNSIGNED_BYTE,u),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)t.set(u);else for(let d=0;d<o;d++){const p=(o-1-d)*a;t.set(u.subarray(p,p+a),d*a)}}return l}finally{n.pixelStorei(n.PACK_ALIGNMENT,f||4),n.bindFramebuffer(n.READ_FRAMEBUFFER,s)}})||0,b.layerUploadRgba=(e,t,r,i)=>he(0,()=>{if(Z==="webgpu")return Re&&Re.backend&&Re.backend.layerUploadRgba&&Re.backend.layerUploadRgba(e|0,t|0,r|0,i)?1:0;const o=t|0,a=r|0;if(!n||(e|0)<=0||o<=0||a<=0||o>16384||a>16384||!i)return 0;const l=o*4,s=l*a;if(i.byteLength<s)return 0;Go(e|0);let f=Jc(e|0,o,a);if(f&&f.isF16)return 0;const u=!!(f&&f.tex&&f.fb&&f.w===o&&f.h===a);if(!u){const S=n.getParameter(n.MAX_TEXTURE_SIZE)|0;if(S<=0||o>S||a>S)return 0}const d=new Uint8Array(s);for(let S=0;S<a;S++){const D=(a-1-S)*l;d.set(i.subarray(D,D+l),S*l)}const p=n.getParameter(n.ACTIVE_TEXTURE),h=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),m=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING),g=n.getParameter(n.UNPACK_ALIGNMENT),_=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),v=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),x=n.getParameter(n.UNPACK_ROW_LENGTH),y=n.getParameter(n.UNPACK_SKIP_ROWS),w=n.getParameter(n.UNPACK_SKIP_PIXELS);n.activeTexture(n.TEXTURE0);const E=n.getParameter(n.TEXTURE_BINDING_2D);let A=!0,R=null,M=null;try{if(!u)for(;n.getError()!==n.NO_ERROR;);if(n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),u?(n.bindTexture(n.TEXTURE_2D,f.tex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,o,a,n.RGBA,n.UNSIGNED_BYTE,d),f.mipmaps&&n.generateMipmap(n.TEXTURE_2D)):(R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,o,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texSubImage2D(n.TEXTURE_2D,0,0,0,o,a,n.RGBA,n.UNSIGNED_BYTE,d),M=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,M),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0),A=!!R&&!!M&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE),!u&&n.getError()!==n.NO_ERROR)for(A=!1;n.getError()!==n.NO_ERROR;);}catch{A=!1}finally{n.pixelStorei(n.UNPACK_ALIGNMENT,g||4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!_),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!v),n.pixelStorei(n.UNPACK_ROW_LENGTH,x|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,y|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,w|0),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,m),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,h)}let F=E;return u||(A?(f&&(Kt(f),Xo(f),F===f.tex&&(F=null),f.fb&&n.deleteFramebuffer(f.fb),f.tex&&n.deleteTexture(f.tex)),f={tex:R,fb:M,w:o,h:a,isF16:!1,f16Oom:!1,topDown:!1},Ke.set(e|0,f)):(M&&n.deleteFramebuffer(M),R&&n.deleteTexture(R))),n.bindTexture(n.TEXTURE_2D,F),n.activeTexture(p),A?(f.gamutP3=nt?1:0,f.topDown=!1,Kt(f),ra(Ee+(e|0)),Dn(Ee+(e|0)),dt=!1,1):0})||0;const Jr=new Map;let Ry=1;function U0(e,t=!1){if(!Jr.size)return;const r=[...Jr.entries()];Jr.clear();const i=[];for(const[a,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,i.push(a)));if(!i.length||X||!Te)return;const o=()=>{for(let a=0;a<i.length&&!(X||!Te);a++)Te(Rc,i[a],-1);X||b.requestFrame()};t?queueMicrotask(o):o()}b.layerReadStart=e=>{const t=e|0;if(t<=0||X)return 0;const r=Ke.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const i=r.w|0,o=r.h|0,a=Ry++;if(bt()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:zt,cancelled:!1,notified:!1,data:null,w:i,h:o};return Jr.set(a,u),Xv(t).then(d=>{if(!(u.cancelled||u.notified||X||Jr.get(a)!==u)){if(u.deviceGen!==zt||!d||!d.px){Jr.delete(a),u.notified=!0,Te&&Te(Rc,a,-1),b.requestFrame();return}u.data=d.px,u.notified=!0,Te&&Te(Rc,a,d.px.byteLength),b.requestFrame()}},()=>{u.cancelled||u.notified||X||Jr.get(a)!==u||(Jr.delete(a),u.notified=!0,Te&&Te(Rc,a,-1),b.requestFrame())}),a}const l=new Uint8Array(i*o*4);if(b.layerReadRgba(t,l)!==l.byteLength)return 0;const f={layerId:t,layerGen:0,deviceGen:zt,cancelled:!1,notified:!1,data:l,w:i,h:o};return Jr.set(a,f),queueMicrotask(()=>{f.cancelled||f.notified||X||Jr.get(a)!==f||(f.notified=!0,Te&&Te(Rc,a,l.byteLength),b.requestFrame())}),a},b.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const i=Jr.get(r);if(!i||i.cancelled||!i.data)return 0;const o=i.data.byteLength;return t.byteLength<o?0:(t.set(i.data),i.data=null,Jr.delete(r),o)},b.layerReadCancel=e=>{const t=e|0,r=Jr.get(t);r&&(r.cancelled=!0,r.data=null,Jr.delete(t))},b.layerReadRgbaAsync=async e=>{if(bt())return Xv(e|0);const t=Ke.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return b.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const Ay=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,My=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 invar_res;
uniform vec4 u_data[16];
uniform vec4 u_flip;
uniform sampler2D u_tex0;
uniform sampler2D u_tex1;
uniform sampler2D u_tex2;
uniform sampler2D u_tex3;
vec4 invar_u(int i) { return u_data[clamp(i, 0, 15)]; }
vec2 _iv_uv(vec2 uv, float fl) { return vec2(uv.x, mix(uv.y, 1.0 - uv.y, fl)); }
vec4 invar_tex0(vec2 uv) { return textureLod(u_tex0, _iv_uv(uv, u_flip.x), 0.0); }
vec4 invar_tex0_lod(vec2 uv, float lod) { return textureLod(u_tex0, _iv_uv(uv, u_flip.x), lod); }
vec4 invar_tex1(vec2 uv) { return textureLod(u_tex1, _iv_uv(uv, u_flip.y), 0.0); }
vec4 invar_tex1_lod(vec2 uv, float lod) { return textureLod(u_tex1, _iv_uv(uv, u_flip.y), lod); }
vec4 invar_tex2(vec2 uv) { return textureLod(u_tex2, _iv_uv(uv, u_flip.z), 0.0); }
vec4 invar_tex2_lod(vec2 uv, float lod) { return textureLod(u_tex2, _iv_uv(uv, u_flip.z), lod); }
vec4 invar_tex3(vec2 uv) { return textureLod(u_tex3, _iv_uv(uv, u_flip.w), 0.0); }
vec4 invar_tex3_lod(vec2 uv, float lod) { return textureLod(u_tex3, _iv_uv(uv, u_flip.w), lod); }
`,Sy=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function Nx(e){if(!n||!e||!e.src)return!1;const t=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(t,Ay),n.compileShader(t),!n.getShaderParameter(t,n.COMPILE_STATUS))return n.deleteShader(t),!1;const r=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(r,My+e.src+Sy),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return console.error("invar custom shader compile failed:",n.getShaderInfoLog(r)),n.deleteShader(t),n.deleteShader(r),!1;const i=n.createProgram();return n.attachShader(i,t),n.attachShader(i,r),n.linkProgram(i),n.deleteShader(t),n.deleteShader(r),n.getProgramParameter(i,n.LINK_STATUS)?(e.prog&&n.deleteProgram(e.prog),e.prog=i,e.uRes=n.getUniformLocation(i,"invar_res"),e.uData=n.getUniformLocation(i,"u_data"),e.uFlip=n.getUniformLocation(i,"u_flip"),e.uTex=[n.getUniformLocation(i,"u_tex0"),n.getUniformLocation(i,"u_tex1"),n.getUniformLocation(i,"u_tex2"),n.getUniformLocation(i,"u_tex3")],!0):(console.error("invar custom shader link failed:",n.getProgramInfoLog(i)),n.deleteProgram(i),!1)}function eh(){const e=Re&&!Re.lost?Re.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function th(e){if(!e)return;n&&e.prog&&n.deleteProgram(e.prog),e.prog=null;const t=eh();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}b.shaderCreate=(e,t,r="")=>he(0,()=>{if(X||!J||e<=0||typeof t!="string"||!t)return 0;const i={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(Z==="webgpu"||Z==="pending"){const o=Z==="webgpu"?eh():null;if(i.wgsl&&(Z==="pending"||o&&o.shaderCreate(i)))return th(pi.get(e)),pi.set(e,i),1;if(i.wgpu=null,!Ai("wgpu-custom-shader",Z==="webgpu"||mc,!0))return 0}return!n||!Nx(i)?0:(th(pi.get(e)),pi.set(e,i),1)})||0,b.shaderDestroy=e=>{he(0,()=>{const t=pi.get(e);t&&(pi.delete(e),th(t))})},b.shaderRun=(e,t,r,i,o,a,l,s,f)=>he(0,()=>{if(Z==="webgpu"){const w=pi.get(e);if(!w||e<=0||t<=0||r<=0||i<=0)return 0;const E=eh(),A=E&&w.wgsl?E.shaderRun(w,t,r,i,o,a,l,s,f):-1;if(A!==-1)return A?1:0;if(Z==="webgpu"&&!Ai("wgpu-custom-shader",!0,!0))return 0}if(Z==="pending"||!n||e<=0||t<=0||r<=0||i<=0)return 0;const u=Math.min(4,Math.max(0,s|0)),d=Ee+t;for(let w=0;w<u;w++){const E=l[w]|0;if(E===d||E>=Ut)return 0;if(E>=Ee){const A=Go(E-Ee);if(!A||!A.tex)return 0}}const p=pi.get(e);if(!p||!p.prog&&!Nx(p))return 0;mi===null&&(mi=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),Go(t);let h=Jc(t,r,i);const m=!h||h.w!==r||h.h!==i,g=!m&&!!h.f16Oom,_=(f&1)!==0&&mi&&!g,v=(f&2)!==0;if(!m&&h.topDown&&h.isF16===_&&!!h.mipmaps===v&&!X0(h,t,!1))return 0;if(m||h.isF16!==_||!!h.mipmaps!==v){const w=v?32-Math.clz32(Math.max(r,i)):1;h&&(Kt(h),Xo(h),h.fb&&n.deleteFramebuffer(h.fb),h.tex&&n.deleteTexture(h.tex));let E=_,A=!1,R=null,M=null;if(E){Mt(n),R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,w,n.RGBA16F,r,i);let F=!1,S=!1,D;for(;(D=n.getError())!==n.NO_ERROR;)D===n.OUT_OF_MEMORY?F=!0:S=!0;let C=n.FRAMEBUFFER_UNSUPPORTED;if(!F&&!S){for(n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,v?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0);(D=n.getError())!==n.NO_ERROR;)D===n.OUT_OF_MEMORY?F=!0:S=!0;!F&&!S&&(C=n.checkFramebufferStatus(n.FRAMEBUFFER))}if(F||S||C!==n.FRAMEBUFFER_COMPLETE)for(M&&n.deleteFramebuffer(M),R&&n.deleteTexture(R),R=null,M=null,E=!1,F&&!S?A=!0:mi=!1;n.getError()!==n.NO_ERROR;);}if(!R&&(R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,w,n.RGBA8,r,i),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,v?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE))return n.deleteFramebuffer(M),n.deleteTexture(R),n.bindFramebuffer(n.FRAMEBUFFER,null),0;h={tex:R,fb:M,w:r,h:i,isF16:E,mipmaps:v,mips:w,f16Oom:A,topDown:!1},Ke.set(t,h)}$c||($c=n.createVertexArray()),Km.fill(0);const x=Math.min(64,Math.max(0,a|0));for(let w=0;w<x;w++)Km[w]=o[w];Hm.fill(0);const y=[Fe,Fe,Fe,Fe];for(let w=0;w<u;w++){const E=l[w]|0;if(E<=0)continue;const A=Sa(E);A&&A.tex&&(y[w]=A.tex,E>Ee&&!A.topDown&&(Hm[w]=1))}n.bindFramebuffer(n.FRAMEBUFFER,h.fb),n.viewport(0,0,r,i),n.disable(n.SCISSOR_TEST),n.disable(n.BLEND),Wt(p.prog),p.uRes&&n.uniform2f(p.uRes,r,i),p.uData&&n.uniform4fv(p.uData,Km),p.uFlip&&n.uniform4fv(p.uFlip,Hm);for(let w=0;w<4;w++)n.activeTexture(n.TEXTURE0+w),n.bindTexture(n.TEXTURE_2D,y[w]),p.uTex[w]&&n.uniform1i(p.uTex[w],w);n.bindVertexArray($c),n.drawArrays(n.TRIANGLES,0,3),v&&(n.bindTexture(n.TEXTURE_2D,h.tex),n.generateMipmap(n.TEXTURE_2D));for(let w=0;w<4;w++)n.activeTexture(n.TEXTURE0+w),n.bindTexture(n.TEXTURE_2D,Fe);return n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),Wt(null),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),_t=null,Et++,h.gamutP3=void 0,h.topDown=!1,Kt(h),ra(Ee+t),Dn(Ee+t),dt=!1,1})||0;let rh=null,ff=null,cf=null,uf=null,df=null,Nt=null;function Fy(){if(rh===n&&ff&&cf&&uf&&df)return!0;rh=null,ff=null,cf=null,uf=null,df=null,Nt=null;const e=`#version 300 es
precision highp float;
layout(location=0) in vec2 a_pos;
layout(location=1) in vec2 a_uv;
uniform vec4 u_view;
out vec2 v_uv;
out vec2 v_ndc;
void main() {
  vec2 p = vec2((a_pos.x - u_view.x) * u_view.z, -(a_pos.y - u_view.y) * u_view.w);
  gl_Position = vec4(p, 0.0, 1.0);
  v_uv = a_uv;
  v_ndc = p;
}`,t=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec2 v_ndc;
uniform vec4 u_sel1;
uniform vec4 u_sel2;
uniform vec4 u_tint;
uniform vec4 u_params;
uniform vec2 u_flip;
uniform sampler2D u_t0;
uniform sampler2D u_t1;
out vec4 o_col;
void main() {
  vec2 uv0 = vec2(v_uv.x, u_flip.x > 0.5 ? (1.0 - v_uv.y) : v_uv.y);
  vec4 c = u_params.y > 0.5 ? texture(u_t0, uv0) : vec4(1.0);
  c = vec4(c.rgb * u_tint.rgb, c.a);
  float mode = u_params.x;
  float alpha = u_tint.a;
  if (mode > 1.5) {
    float a = c.a * alpha;
    o_col = vec4(a, a, a, a);
    return;
  }
  float f = 1.0;
  float s1 = dot(u_sel1, vec4(1.0));
  float s2 = dot(u_sel2, vec4(1.0));
  if (s1 > 0.5 || s2 > 0.5) {
    vec2 scr = vec2(v_ndc.x * 0.5 + 0.5, u_flip.y > 0.5 ? (v_ndc.y * 0.5 + 0.5) : (0.5 - v_ndc.y * 0.5));
    vec4 m = texture(u_t1, clamp(scr, vec2(0.0), vec2(1.0)));
    if (s1 > 0.5) f *= dot(m, u_sel1);
    if (s2 > 0.5) f *= dot(m, u_sel2);
  }
  c *= alpha * f;
  if (mode > 0.5) {
    o_col = vec4(vec3(1.0 - c.a) + c.rgb, 1.0);
    return;
  }
  o_col = c;
}`,r=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(r,e),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return n.deleteShader(r),!1;const i=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))return n.deleteShader(r),n.deleteShader(i),!1;const o=n.createProgram();return n.attachShader(o,r),n.attachShader(o,i),n.linkProgram(o),n.deleteShader(r),n.deleteShader(i),n.getProgramParameter(o,n.LINK_STATUS)?(ff=o,Nt={view:n.getUniformLocation(o,"u_view"),sel1:n.getUniformLocation(o,"u_sel1"),sel2:n.getUniformLocation(o,"u_sel2"),tint:n.getUniformLocation(o,"u_tint"),params:n.getUniformLocation(o,"u_params"),flip:n.getUniformLocation(o,"u_flip"),t0:n.getUniformLocation(o,"u_t0"),t1:n.getUniformLocation(o,"u_t1")},cf=n.createVertexArray(),uf=n.createBuffer(),df=n.createBuffer(),rh=n,!0):(n.deleteProgram(o),!1)}function Fa(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}b.meshDrawBatch=(e,t,r,i,o,a,l,s,f,u)=>he(0,()=>{if(Z==="webgpu")return Re&&Re.backend&&Re.backend.meshDrawBatch(e,t,r,i,o,a,l,s,f,u)?1:0;if(!n||e<=0||t<=0||r<=0||a<0||s<0||u<0||a>0&&(!o||o.length<a*4)||s>0&&(!l||l.length<s)||u>0&&(!f||f.length<u*24))return 0;const d=Ee+e;for(let m=0;m<u;m++){const g=m*24,_=Fa(f[g]),v=Fa(f[g+1]),x=Fa(f[g+2]),y=Fa(f[g+3]),w=Fa(f[g+4]),E=Fa(f[g+5]),A=Fa(f[g+6]);if(_===null||v===null||x===null||y===null||w===null||E===null||A===null||y===d||w===d||y>=Ut||w>=Ut||E<0||E>6||A<0||A>2||v<3||_<0||v>s-_||x<0||x>=a)return 0;const R=a-x;for(let M=0;M<v;M++){const F=l[_+M];if(F<0||F>=R)return 0}}if(lr.size)for(let m=0;m<u;m++)Zm(f[m*24+3]),Zm(f[m*24+4]);if(!Fy())return 0;Go(e);let p=Jc(e,t,r);if(p&&p.isF16)return 0;let h=!1;if(!p||p.w!==t||p.h!==r){h=!0,p&&(Kt(p),Xo(p),p.fb&&n.deleteFramebuffer(p.fb),p.tex&&n.deleteTexture(p.tex));const m=n.createTexture();n.bindTexture(n.TEXTURE_2D,m),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const g=n.createFramebuffer();if(n.bindFramebuffer(n.FRAMEBUFFER,g),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,m,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return n.deleteFramebuffer(g),n.deleteTexture(m),n.bindFramebuffer(n.FRAMEBUFFER,null),0;p={tex:m,fb:g,w:t,h:r,isF16:!1,f16Oom:!1,topDown:!1},Ke.set(e,p)}if(!i&&!h&&p.topDown&&!X0(p,e,!1))return 0;if(n.bindFramebuffer(n.FRAMEBUFFER,p.fb),n.viewport(0,0,t,r),n.disable(n.SCISSOR_TEST),n.disable(n.CULL_FACE),n.colorMask(!0,!0,!0,!0),(i||h)&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),u>0&&a>0&&s>0&&o&&l){n.enable(n.BLEND),Wt(ff),n.bindVertexArray(cf),n.bindBuffer(n.ARRAY_BUFFER,uf),n.bufferData(n.ARRAY_BUFFER,o.subarray(0,a*4),n.STREAM_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,df),n.bufferData(n.ELEMENT_ARRAY_BUFFER,l.subarray(0,s),n.STREAM_DRAW),n.enableVertexAttribArray(0),n.enableVertexAttribArray(1),Nt.t0&&n.uniform1i(Nt.t0,0),Nt.t1&&n.uniform1i(Nt.t1,1);let m=-1,g=-1;for(let _=0;_<u;_++){const v=_*24,x=f[v]|0,y=f[v+1]|0,w=f[v+2]|0;if(y<3||x<0||x+y>s||w<0||w>=a)continue;const E=f[v+3]|0,A=f[v+4]|0;let R=f[v+5]|0;if((R<0||R>6)&&(R=0),R!==m&&(R===0?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA)):R===1?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.DST_COLOR,n.ZERO,n.ZERO,n.ONE)):R===2?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)):(n.colorMask(R===3,R===4,R===5,R===6),n.blendEquationSeparate(n.MAX,n.MAX),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)),m=R),w!==g){const S=w*16;n.vertexAttribPointer(0,2,n.FLOAT,!1,16,S),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,S+8),g=w}Nt.view&&n.uniform4f(Nt.view,f[v+8],f[v+9],f[v+10],f[v+11]),Nt.sel1&&n.uniform4f(Nt.sel1,f[v+12],f[v+13],f[v+14],f[v+15]),Nt.sel2&&n.uniform4f(Nt.sel2,f[v+16],f[v+17],f[v+18],f[v+19]),Nt.tint&&n.uniform4f(Nt.tint,f[v+20],f[v+21],f[v+22],f[v+7]),Nt.params&&n.uniform4f(Nt.params,f[v+6],E>0?1:0,0,0);const M=E>0?Sa(E):null,F=A>0?Sa(A):null;Nt.flip&&n.uniform2f(Nt.flip,E>Ee&&E<Ut&&!(M&&M.topDown)?1:0,A>Ee&&A<Ut&&!(F&&F.topDown)?1:0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,M&&M.tex?M.tex:Fe),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,F&&F.tex?F.tex:Fe),n.drawElements(n.TRIANGLES,y,n.UNSIGNED_INT,x*4)}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Fe),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,Fe),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),Wt(null)}return n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),p.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Fe)),_t=null,Et++,p.gamutP3=void 0,p.topDown=!1,Kt(p),ra(Ee+e),Dn(Ee+e),dt=!1,1})||0;const Ix=[4,8,12,16,4];function Bx(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength),r=e.byteLength;let i=0;return{get pos(){return i},len:r,i32(){if(i+4>r)return null;const o=t.getInt32(i,!0);return i+=4,o},f32(){if(i+4>r)return null;const o=t.getFloat32(i,!0);return i+=4,o},bool(){const o=this.i32();return o===0||o===1?o===1:null},str(){const o=this.i32();if(o===null||o<0||o>r-i)return null;const a=o===0?"":np(e.subarray(i,i+o));return i+=o,a}}}function nh(e){if(!e||!(e.byteLength>0))return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),r=Bx(t),i=r.str(),o=r.str(),a=r.str(),l=r.str(),s=r.str();if(i===null||o===null||a===null||l===null||s===null)return null;const f=r.i32();if(f===null||f<0||f>Bn)return null;const u=[];let d=0;for(let O=0;O<f;O++){const j=r.i32(),ce=r.str();if(j===null||j<0||j>=Bn||d&1<<j||ce===null)return null;d|=1<<j,u.push({slot:j,name:ce})}const p=r.i32();if(p===null||p<0||p>Bn)return null;const h=[];let m=0;for(let O=0;O<p;O++){const j=r.i32(),ce=r.i32(),me=r.str();if(j===null||j<0||j>=Bn||ce===null||ce<0||ce>=Bn||m&1<<j||me===null)return null;m|=1<<j,h.push({texSlot:j,sampSlot:ce,name:me})}const g=r.i32(),_=r.i32();if(g===null||g<0||_===null||_<0||_>Bn)return null;const v=[];let x=0;for(let O=0;O<_;O++){const j=r.i32(),ce=r.i32(),me=r.i32();if(j===null||j<0||j>=Bn||x&1<<j||ce===null||ce<0||ce>4||me===null||me<0)return null;x|=1<<j,v.push({location:j,format:ce,offset:me})}const y=r.i32(),w=r.bool(),E=r.i32(),A=r.i32(),R=r.i32(),M=r.i32(),F=r.bool(),S=r.bool(),D=r.i32(),C=r.bool(),K=r.i32(),L=r.i32(),N=r.i32(),I=r.i32(),q=r.i32(),z=r.i32();if(y===null||y!==0&&y!==3&&y!==7||w===null||E!==1&&E!==4||A===null||A<0||A>2||R===null||R<0||R>2||M===null||M<0||M>1||F===null||S===null||D===null||D<0||D>8||C===null||K===null||L===null||N===null||I===null||q===null||z===null||K<0||K>9||L<0||L>9||N<0||N>4||I<0||I>9||q<0||q>9||z<0||z>4)return null;let W=!1,G=0,H=0,$=[{stride:g,stepMode:0,attrs:v.slice()}],fe="",ae="",pe="",ve="",we="",ee="";if(r.pos<r.len){const O=r.bool(),j=r.f32(),ce=r.f32(),me=r.i32();if(O===null||j===null||!Number.isFinite(j)||ce===null||!Number.isFinite(ce)||me===null||me<1||me>Rx)return null;W=O,G=j,H=ce,$=[];for(let De=0;De<me;De++){const it=r.i32(),Oe=r.i32();if(it===null||it<0||Oe!==0&&Oe!==1)return null;$.push({stride:it,stepMode:Oe,attrs:[]})}for(let De=0;De<_;De++){const it=r.i32();if(it===null||it<0||it>=me)return null;$[it].attrs.push(v[De])}}for(let O=0;O<$.length;O++){const j=$[O];for(let ce=0;ce<j.attrs.length;ce++){const me=j.attrs[ce],De=Ix[me.format];if(me.offset+De>j.stride)return null}}return r.pos<r.len&&(fe=r.str(),ae=r.str(),pe=r.str(),fe===null||ae===null||pe===null)||r.pos<r.len&&(ve=r.str(),we=r.str(),ee=r.str(),ve===null||we===null||ee===null)||r.pos!==r.len?null:{glslVs:i,glslFs:o,mslSrc:a,mslVs:l,mslFs:s,hlslSrc:fe,hlslVs:ae,hlslFs:pe,wgslSrc:ve,wgslVs:we,wgslFs:ee,uniformBlocks:u,textureBindings:h,streams:$,attrs:v,colorFormat:y,hasDepth:w,sampleCount:E,topology:A,cullMode:R,frontFace:M,depthTest:F,depthWrite:S,depthCompare:D,blendEnabled:C,srcRgb:K,dstRgb:L,opRgb:N,srcAlpha:I,dstAlpha:q,opAlpha:z,polygonOffsetEnabled:W,polygonOffsetFactor:G,polygonOffsetUnits:H}}function Ox(e,t){if(!t||t.byteLength<4||t.byteLength>Wm)return null;const r=e?e.length|0:0;if(r<0||r>gy)return null;const i=t instanceof Uint8Array?t:new Uint8Array(t.buffer||t,t.byteOffset||0,t.byteLength),o=new DataView(i.buffer,i.byteOffset,i.byteLength),a=i.byteLength;if(o.getInt32(0,!0)!==r)return null;if(r===0)return a===4?[]:null;const s=new Set;for(let d=0;d<r;d++){const p=e[d]|0;if(p<=0||s.has(p))return null;s.add(p)}let f=4;const u=[];for(let d=0;d<r;d++){if(f+4>a)return null;const p=o.getInt32(f,!0);if(f+=4,p<=0||p>a-f)return null;const h=nh(i.subarray(f,f+p));if(!h)return null;u.push(h),f+=p}return f===a?u:null}function Gx(e,t,r,i,o,a,l){if(!e||!(e.byteLength>0)||t<=0||r<=0||i<=0||a!==1&&a!==4)return null;const s=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),f=Bx(s),u=f.i32();if(u!==0&&u!==1)return null;const d=[f.f32(),f.f32(),f.f32(),f.f32()];for(let R=0;R<4;R++)if(d[R]===null||!Number.isFinite(d[R]))return null;const p=f.i32(),h=f.f32();if(p!==0&&p!==1||h===null||!Number.isFinite(h)||h<0||h>1||a===4&&u!==1||o&&p!==1)return null;const m=f.i32(),g=f.i32(),_=f.i32(),v=f.i32();if(m===null||g===null||_===null||v===null||m<0||g<0||_<=0||v<=0||m>t-_||g>r-v)return null;const x=f.i32();if(x===null||x<0||x>my||x*60>f.len-f.pos)return null;const y=Ee+i,w=Ut+i,E=(l&Xm)!==0,A=[];for(let R=0;R<x;R++){const M=f.i32(),F=f.i32();if(M===null||M<=0||F===null||F<1||F>Rx)return null;const S=[];for(let ee=0;ee<F;ee++){const O=f.i32();if(O===null||O<=0)return null;S.push(O)}const D=f.i32(),C=f.i32(),K=f.i32(),L=f.i32(),N=f.i32();if(D===null||D<0||C!==0&&C!==1||K===null||K<0||L===null||L<0||N===null||N<0||N>hy)return null;const I=f.i32();if(I===null||I<0||I>Bn)return null;const q=[];let z=0;for(let ee=0;ee<I;ee++){const O=f.i32(),j=f.i32();if(O===null||O<0||O>=Bn||z&1<<O||j===null||j<=0)return null;z|=1<<O,q.push({slot:O,bufId:j})}const W=f.i32();if(W===null||W<0||W>Bn)return null;const G=[];let H=0;const $=new Map;for(let ee=0;ee<W;ee++){const O=f.i32(),j=f.i32(),ce=f.i32(),me=f.i32();if(O===null||O<0||O>=Bn||j===null||j<0||j>=Bn||H&1<<O||ce===null||ce<=0||me===null||me<=0||$.has(j)&&$.get(j)!==me||ce===y||ce===w||ce===Ut||ce===Ma||ce>=Ma+D0+1||ce>Ut&&ce<Ma&&!E)return null;H|=1<<O,$.set(j,me),G.push({tslot:O,sslot:j,tid:ce,sid:me})}const fe=f.i32(),ae=f.i32(),pe=f.i32(),ve=f.i32(),we=f.i32();if(fe!==0&&fe!==1||ae===null||pe===null||ve===null||we===null||fe===1&&(ve<0||we<0))return null;A.push({pipeId:M,vbIds:S,ibId:D,ibU32:C===1,count:K,first:L,instCount:N,uniforms:q,textures:G,hasSc:fe===1,sx:ae,sy:pe,sw:ve,sh:we})}return f.pos!==f.len?null:{hasCc:u===1,cc:d,hasCd:p===1,cd:h,vx:m,vy:g,vw:_,vh:v,draws:A}}function ih(e){switch(e|0){case 0:return{bpp:4,wgpu:"rgba8unorm",kind:"u8"};case 1:return{bpp:4,wgpu:"rgba8unorm-srgb",kind:"srgb"};case 2:return{bpp:4,wgpu:"rg16float",kind:"f16x2"};case 3:return{bpp:8,wgpu:"rgba16float",kind:"f16x4"};case 6:return{bpp:16,wgpu:"rgba32float",kind:"f32x4"};default:return null}}function zx(e,t,r,i,o,a,l){if(!Number.isInteger(e)||e<=0||e>D0||!Number.isInteger(t)||!Number.isInteger(r)||t<=0||r<=0||l>0&&(t>l||r>l))return null;const s=ih(i);if(!s)return null;const f=!!o;if(i===6&&f||!a||!(a.byteLength>0))return null;const u=t*r*s.bpp;if(!Number.isSafeInteger(u)||u!==a.byteLength)return null;const d=a instanceof Uint8Array?a:new Uint8Array(a.buffer||a,a.byteOffset||0,a.byteLength);return{info:s,wantMips:f,u8:d}}const oh=new Float32Array(1),Xx=new Uint32Array(oh.buffer);function N0(e){return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function ky(e){return e<=0?0:e>=1?1:e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055}function ah(e){const t=e*255+.5;return t<=0?0:t>=255?255:t|0}function I0(e){const t=(e&32768)<<16;let r=e>>10&31,i=e&1023,o;if(r===0)if(i===0)o=t;else{for(r=113;(i&1024)===0;)i<<=1,r--;i&=1023,o=t|r<<23|i<<13}else r===31?o=t|2139095040|i<<13:o=t|r+112<<23|i<<13;return Xx[0]=o>>>0,oh[0]}function Dy(e){oh[0]=e;const t=Xx[0],r=t>>>16&32768,i=(t>>>23&255)-127+15,o=t&8388607;if(i<=0){if(i<-10)return r;const s=o|8388608,f=14-i;let u=s>>>f;const d=s&(1<<f)-1,p=1<<f-1;return(d>p||d===p&&u&1)&&u++,r|u}if(i>=31)return i===143&&o!==0?r|32256:r|31744;let a=r|i<<10|o>>>13;const l=o&8191;return(l>4096||l===4096&&a&1)&&a++,a}function Ly(e,t,r,i,o,a){const l=ih(e);if(!l||e===6)return null;const s=l.bpp,f=new Uint8Array(o*a*s),u=e===2||e===3?new DataView(t.buffer,t.byteOffset,t.byteLength):null,d=e===2||e===3?new DataView(f.buffer,f.byteOffset,f.byteLength):null;for(let p=0;p<a;p++){const h=Math.min(p*2,i-1),m=Math.min(h+1,i-1);for(let g=0;g<o;g++){const _=Math.min(g*2,r-1),v=Math.min(_+1,r-1),x=(h*r+_)*s,y=(h*r+v)*s,w=(m*r+_)*s,E=(m*r+v)*s,A=(p*o+g)*s;if(e===0)for(let R=0;R<4;R++)f[A+R]=ah((t[x+R]+t[y+R]+t[w+R]+t[E+R])*(.25/255));else if(e===1){for(let R=0;R<3;R++){const M=(N0(t[x+R]/255)+N0(t[y+R]/255)+N0(t[w+R]/255)+N0(t[E+R]/255))*.25;f[A+R]=ah(ky(M))}f[A+3]=ah((t[x+3]+t[y+3]+t[w+3]+t[E+3])*(.25/255))}else{const R=e===2?2:4;for(let M=0;M<R;M++){const F=(I0(u.getUint16(x+M*2,!0))+I0(u.getUint16(y+M*2,!0))+I0(u.getUint16(w+M*2,!0))+I0(u.getUint16(E+M*2,!0)))*.25;d.setUint16(A+M*2,Dy(F),!0)}}}}return f}function Wx(e,t,r,i,o){const a=[{w:t,h:r,data:i}];if(!o||t<=1&&r<=1)return a;let l=t,s=r,f=i;for(;l>1||s>1;){const u=l>1?l>>1:1,d=s>1?s>>1:1,p=Ly(e,f,l,s,u,d);if(!p)return null;a.push({w:u,h:d,data:p}),f=p,l=u,s=d}return a}let zo=null,pf=0,lh=0,B0=0,Zc=0,qx=0,eu=null,Il=null,Bl=null,Ki=null;const Hi=new Map,Ol=new Map,hi=new Map,ka=[],Gl=new Map;function Kx(){return b.env("INVAR_GPU3D_DEBUG")==="1"}const Py=60,Da=new Set;function mf(){ka.length=0,Hi.clear(),Ol.clear(),hi.clear(),Gl.clear(),zo=null,pf=0,lh=0,B0=0,Zc=0,qx=0,eu=null,Il=null,Bl=null,Ki=null}function Kt(e){if(!e||!e.gpu3dGl)return;const t=e.gpu3dGl;e.gpu3dGl=null,n&&n===zo&&!(n.isContextLost&&n.isContextLost())&&(t.passFb&&n.deleteFramebuffer(t.passFb),t.depthFb&&n.deleteFramebuffer(t.depthFb),t.resolvedDepthFb&&n.deleteFramebuffer(t.resolvedDepthFb),t.msaaColorRb&&n.deleteRenderbuffer(t.msaaColorRb),t.msaaDepthRb&&n.deleteRenderbuffer(t.msaaDepthRb),t.depthTex&&n.deleteTexture(t.depthTex),t.resolvedDepthTex&&n.deleteTexture(t.resolvedDepthTex))}function Xo(e){if(Da.delete(e),!e||!e.flip)return;const t=e.flip;e.flip=null,n&&!(n.isContextLost&&n.isContextLost())&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex))}function Cy(){const e=n&&n===zo&&!(n.isContextLost&&n.isContextLost());for(const t of Ke.values())Kt(t),Xo(t);if(e){for(const t of Hi.values())t.buf&&n.deleteBuffer(t.buf);for(const t of Ol.values())t.samp&&n.deleteSampler(t.samp);for(const t of hi.values())La(t),t.was&&La(t.was);for(const t of Gl.values())t.tex&&n.deleteTexture(t.tex);Ki&&n.deleteVertexArray(Ki)}mf()}function gi(){return!n||n.isContextLost&&n.isContextLost()?(mf(),!1):(zo!==n&&(mf(),zo=n,pf=n.getParameter(n.MAX_SAMPLES)|0,lh=n.getParameter(n.MAX_TEXTURE_SIZE)|0,B0=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS)|0,Zc=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS)|0,qx=n.getParameter(n.MAX_VERTEX_ATTRIBS)|0,mi===null&&(mi=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),Bl=n.DEPTH_COMPONENT32F),!0)}function Hx(){if(!gi())return!1;if(eu!==null)return eu;if(!mi||pf<4)return eu=!1,!1;let e=!1;const t=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),r=n.getParameter(n.RENDERBUFFER_BINDING);let i=null,o=null;try{Mt(n);const a=n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES);for(a&&a.length>0&&a[0]>=4&&(i=n.createRenderbuffer(),o=n.createFramebuffer(),n.bindRenderbuffer(n.RENDERBUFFER,i),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,n.RGBA16F,2,2),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,o),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,i),e=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{o&&n.deleteFramebuffer(o),i&&n.deleteRenderbuffer(i),n.bindRenderbuffer(n.RENDERBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t)}return eu=e,e}function Vx(){if(!gi())return!1;if(Il!==null)return Il;if(pf<4)return Il=!1,!1;let e=!1;const t=n.getParameter(n.READ_FRAMEBUFFER_BINDING),r=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),i=n.getParameter(n.RENDERBUFFER_BINDING),o=n.getParameter(n.ACTIVE_TEXTURE);n.activeTexture(n.TEXTURE0);const a=n.getParameter(n.TEXTURE_BINDING_2D);let l=null,s=null,f=null,u=null;try{for(Mt(n),l=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,l),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,Bl,2,2),s=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,s),n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,l),f=n.createTexture(),n.bindTexture(n.TEXTURE_2D,f),n.texStorage2D(n.TEXTURE_2D,1,Bl,2,2),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),u=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,u),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,f,0),n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.blitFramebuffer(0,0,2,2,0,0,2,2,n.DEPTH_BUFFER_BIT,n.NEAREST),e=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{s&&n.deleteFramebuffer(s),u&&n.deleteFramebuffer(u),l&&n.deleteRenderbuffer(l),f&&n.deleteTexture(f),n.bindTexture(n.TEXTURE_2D,a),n.activeTexture(o),n.bindRenderbuffer(n.RENDERBUFFER,i),n.bindFramebuffer(n.READ_FRAMEBUFFER,t),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,r)}return Il=e,e}function sh(){if(!gi())return 0;let e=bx|Xm;return pf>=4&&(e|=Om),mi&&(e|=Gm),Hx()&&(e|=zm),Vx()&&(e|=vx),e}function Uy(e){return e===1||e===2?n.ELEMENT_ARRAY_BUFFER:e===3?n.UNIFORM_BUFFER:n.ARRAY_BUFFER}function Yx(e){return e===1?2:e===2?4:0}function jx(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function zl(e,t,r,i){let o=-1;const a=r+i;if(t===2)for(let l=r;l<a;l++){const s=l*2,f=e[s]|e[s+1]<<8;f!==65535&&f>o&&(o=f)}else for(let l=r;l<a;l++){const s=l*4,f=(e[s]|e[s+1]<<8|e[s+2]<<16|e[s+3]<<24)>>>0;f!==4294967295&&f>o&&(o=f)}return o}function Ny(e,t,r,i){const o=e.sliceMaxCache;if(!o)return zl(e.shadow,t,r,i);const a=r+":"+i,l=o.get(a);if(l!==void 0)return l.max;const s=zl(e.shadow,t,r,i);return o.size>=256&&o.clear(),o.set(a,{first:r,end:r+i,max:s}),s}function Iy(e,t,r){if(!gi()||e<=0||t<0||t>3||!r||r.byteLength<=0||r.byteLength>Wm)return 0;const i=Yx(t),o=Uy(t),a=i?jx(r).slice():null,l=a||r,s=n.getParameter(o===n.ARRAY_BUFFER?n.ARRAY_BUFFER_BINDING:o===n.ELEMENT_ARRAY_BUFFER?n.ELEMENT_ARRAY_BUFFER_BINDING:n.UNIFORM_BUFFER_BINDING),f=n.createBuffer();if(!f)return 0;let u=!0;try{Mt(n),n.bindBuffer(o,f),n.bufferData(o,l,n.DYNAMIC_DRAW),n.getError()!==n.NO_ERROR&&(u=!1)}catch{u=!1}finally{n.bindBuffer(o,s)}if(!u)return n.deleteBuffer(f),0;const d=Hi.get(e);return d&&d.buf&&n.deleteBuffer(d.buf),Hi.set(e,{buf:f,usage:t,target:o,byteLen:l.byteLength,shadow:a,maxIndex:i?zl(a,i,0,Math.floor(a.byteLength/i)):0,sliceMaxCache:i?new Map:null}),1}function By(e,t,r){if(!gi()||e<=0||t<0||!r||r.byteLength<=0)return 0;const i=Hi.get(e);if(!i||!i.buf||t>i.byteLen||r.byteLength>i.byteLen-t)return 0;const o=Yx(i.usage),a=o?jx(r).slice():null,l=a||r,s=Kx();try{if(s&&Mt(n),i.target===n.ELEMENT_ARRAY_BUFFER&&n.bindVertexArray(null),n.bindBuffer(i.target,i.buf),n.bufferSubData(i.target,t,l),s){const f=n.getError();if(f!==n.NO_ERROR){for(b.log("invar webgl2 gpu3d GL error at bufferUpdate: 0x"+f.toString(16));n.getError()!==n.NO_ERROR;);return 0}}if(o){const f=Math.floor(i.byteLen/o);if(t===0&&a.byteLength===i.byteLen)i.shadow.set(a,0),i.maxIndex=zl(i.shadow,o,0,f),i.sliceMaxCache&&i.sliceMaxCache.clear();else{const u=Math.floor(t/o),d=Math.min(f,Math.ceil((t+a.byteLength)/o));if(d>u){const p=i.maxIndex,h=zl(i.shadow,o,u,d-u);i.shadow.set(a,t);const m=zl(i.shadow,o,u,d-u);if(m>=p?i.maxIndex=m:h===p&&(i.maxIndex=zl(i.shadow,o,0,f)),i.sliceMaxCache&&i.sliceMaxCache.size>0)for(const[g,_]of i.sliceMaxCache)_.first<d&&u<_.end&&i.sliceMaxCache.delete(g)}else i.shadow.set(a,t)}}return 1}catch{return 0}finally{n.bindBuffer(i.target,null)}}function Oy(e){const t=Hi.get(e);t&&(Hi.delete(e),n&&n===zo&&!(n.isContextLost&&n.isContextLost())&&t.buf&&n.deleteBuffer(t.buf))}function $x(e){return e===1?n.REPEAT:e===2?n.MIRRORED_REPEAT:n.CLAMP_TO_EDGE}function Qx(e,t){return t?e===0||e===3||e===5?n.NEAREST:n.LINEAR:e===0?n.NEAREST:e===1?n.LINEAR:e===2?n.LINEAR_MIPMAP_LINEAR:e===3?n.NEAREST_MIPMAP_NEAREST:e===4?n.LINEAR_MIPMAP_NEAREST:n.NEAREST_MIPMAP_LINEAR}function Jx(e){return e===1?n.NEVER:e===2?n.LESS:e===3?n.EQUAL:e===4?n.LEQUAL:e===5?n.GREATER:e===6?n.NOTEQUAL:e===7?n.GEQUAL:n.ALWAYS}function O0(e){return e===0?n.ZERO:e===1?n.ONE:e===2?n.SRC_COLOR:e===3?n.ONE_MINUS_SRC_COLOR:e===4?n.SRC_ALPHA:e===5?n.ONE_MINUS_SRC_ALPHA:e===6?n.DST_COLOR:e===7?n.ONE_MINUS_DST_COLOR:e===8?n.DST_ALPHA:n.ONE_MINUS_DST_ALPHA}function Zx(e){return e===1?n.FUNC_SUBTRACT:e===2?n.FUNC_REVERSE_SUBTRACT:e===3?n.MIN:e===4?n.MAX:n.FUNC_ADD}function Gy(e,t,r,i,o,a){if(!gi()||e<=0||t<0||t>2||r<0||r>2||i<0||i>5||o<0||o>5||a<0||a>8)return 0;const l=n.createSampler();if(!l)return 0;n.samplerParameteri(l,n.TEXTURE_WRAP_S,$x(t)),n.samplerParameteri(l,n.TEXTURE_WRAP_T,$x(r)),n.samplerParameteri(l,n.TEXTURE_MAG_FILTER,Qx(i,!0)),n.samplerParameteri(l,n.TEXTURE_MIN_FILTER,Qx(o,!1)),a!==0?(n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.samplerParameteri(l,n.TEXTURE_COMPARE_FUNC,Jx(a))):n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.NONE);const s=Ol.get(e);s&&s.samp&&n.deleteSampler(s.samp);const f=(i===0||i===3||i===5)&&(o===0||o===3);return Ol.set(e,{samp:l,compare:a!==0,minFilter:o,nearest:f}),1}function zy(e){const t=Ol.get(e);t&&(Ol.delete(e),n&&n===zo&&!(n.isContextLost&&n.isContextLost())&&t.samp&&n.deleteSampler(t.samp))}function Xy(){return sh()!==0?"webgl2":""}function Wy(e,t){if(e===2||e===3){if((t.byteOffset&1)===0)return new Uint16Array(t.buffer,t.byteOffset,t.byteLength>>1);const r=t.slice();return new Uint16Array(r.buffer,0,r.byteLength>>1)}if(e===6){if((t.byteOffset&3)===0)return new Float32Array(t.buffer,t.byteOffset,t.byteLength>>2);const r=t.slice();return new Float32Array(r.buffer,0,r.byteLength>>2)}return t}function qy(e,t,r,i,o,a){if(!gi())return 0;const l=zx(e,t,r,i,o,a,yf(n));if(!l)return 0;const s=Wx(i,t,r,l.u8,l.wantMips);if(!s)return 0;const f=i===0?n.RGBA8:i===1?n.SRGB8_ALPHA8:i===2?n.RG16F:i===3?n.RGBA16F:n.RGBA32F,u=i===2?n.RG:n.RGBA,d=i===2||i===3?n.HALF_FLOAT:i===6?n.FLOAT:n.UNSIGNED_BYTE,p=n.getParameter(n.ACTIVE_TEXTURE),h=n.getParameter(n.TEXTURE_BINDING_2D),m=n.getParameter(n.UNPACK_ALIGNMENT),g=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),_=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),v=n.getParameter(n.UNPACK_COLORSPACE_CONVERSION_WEBGL),x=n.getParameter(n.UNPACK_ROW_LENGTH),y=n.getParameter(n.UNPACK_SKIP_ROWS),w=n.getParameter(n.UNPACK_SKIP_PIXELS),E=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING);let A=null;try{if(Mt(n),A=n.createTexture(),!A)return 0;n.bindTexture(n.TEXTURE_2D,A),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.texStorage2D(n.TEXTURE_2D,s.length,f,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_BASE_LEVEL,0),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAX_LEVEL,s.length-1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,i===6?n.NEAREST:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,i===6?n.NEAREST:s.length>1?n.LINEAR_MIPMAP_LINEAR:n.LINEAR);for(let M=0;M<s.length;M++){const F=s[M];n.texSubImage2D(n.TEXTURE_2D,M,0,0,F.w,F.h,u,d,Wy(i,F.data))}if(n.getError()!==n.NO_ERROR){for(;n.getError()!==n.NO_ERROR;);return n.deleteTexture(A),0}}catch{for(A&&n.deleteTexture(A);n.getError()!==n.NO_ERROR;);return 0}finally{n.bindBuffer(n.PIXEL_UNPACK_BUFFER,E),n.pixelStorei(n.UNPACK_ALIGNMENT,m),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!g),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!_),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,v),n.pixelStorei(n.UNPACK_ROW_LENGTH,x|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,y|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,w|0),n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,h)}const R=Gl.get(e);return R&&R.tex&&n.deleteTexture(R.tex),Gl.set(e,{tex:A,w:t,h:r,fmt:i,levels:s.length}),1}function Ky(e){const t=Gl.get(e);t&&(Gl.delete(e),n&&n===zo&&!(n.isContextLost&&n.isContextLost())&&t.tex&&n.deleteTexture(t.tex))}function Hy(e,t){let r=0;const i=e.length;for(;r<i;){const f=e.charCodeAt(r);if(f===32||f===9||f===13||f===10)r++;else break}if(!e.startsWith("#version",r))return console.error("invar gpu3d "+t+": GLSL source must start with `#version 300 es`"),null;let o=r+8,a=-1,l=!1;for(;o<i;)if(e.charCodeAt(o)===47&&o+1<i&&e.charCodeAt(o+1)===42){const f=e.indexOf("*/",o+2);if(f===-1)return console.error("invar gpu3d "+t+": unterminated block comment after #version"),null;const u=e.indexOf(`
`,o);u!==-1&&u<f&&(l=!0),o=f+2}else if(e.charCodeAt(o)===47&&o+1<i&&e.charCodeAt(o+1)===47)for(;o<i&&e.charCodeAt(o)!==10;)o++;else if(e.charCodeAt(o)===10){a=o+1;break}else if(l){const f=e.charCodeAt(o);if(f!==32&&f!==9&&f!==13){a=o;break}o++}else o++;if(a===-1)return console.error("invar gpu3d "+t+": no code after the #version line"),null;let s=1;for(let f=0;f<a;f++)e.charCodeAt(f)===10&&s++;return{at:a,line:s}}function eb(e,t,r,i){const o=Hy(e,t);if(!o)return null;const a=o.at>0&&e.charCodeAt(o.at-1)===10?"":`
`;return e.slice(0,o.at)+a+r+"#line "+o.line+`
`+e.slice(o.at)+i}function Vy(e){return eb(e,"vertex shader",`#define main pion_gpu_user_main
`,`
#undef main
void main() {
  pion_gpu_user_main();
  gl_Position.y = -gl_Position.y;
}
`)}function Yy(e){return e.includes("gl_PointCoord")?eb(e,"fragment shader",`#define gl_PointCoord vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y)
`,""):e}function jy(e){if(!e.glslVs||!e.glslFs||e.colorFormat===3&&!mi||e.sampleCount===4&&pf<4||e.colorFormat===3&&e.sampleCount===4&&!Hx())return null;const t=Vy(e.glslVs);if(!t)return null;const r=Yy(e.glslFs);return r?{prog:null,desc:e,job:null,was:null,src:[t,r],shaders:null,fence:null,since:0,step:G0}:null}function tb(e){e.shaders=[n.VERTEX_SHADER,n.FRAGMENT_SHADER].map((t,r)=>{const i=n.createShader(t);return n.shaderSource(i,e.src[r]),n.compileShader(i),i}),e.src=null,e.prog=n.createProgram();for(const t of e.shaders)n.attachShader(e.prog,t);n.linkProgram(e.prog)}function La(e){if(e.shaders)for(const t of e.shaders)n.deleteShader(t);e.prog&&n.deleteProgram(e.prog),e.fence&&ni(e.fence,!0),e.shaders=e.prog=e.fence=null,e.step=uh}function rb(e){const{prog:t,desc:r,shaders:i}=e;if(!n.getProgramParameter(t,n.LINK_STATUS)){const o=i.findIndex(a=>!n.getShaderParameter(a,n.COMPILE_STATUS));return o>=0?console.error("invar gpu3d GLSL "+(o?"FS":"VS")+" compile failed:",n.getShaderInfoLog(i[o])):console.error("invar gpu3d GLSL link failed:",n.getProgramInfoLog(t)),La(e),!1}for(const o of i)n.deleteShader(o);e.shaders=null;for(let o=0;o<r.uniformBlocks.length;o++){const a=r.uniformBlocks[o];if(!a.name)continue;const l=n.getUniformBlockIndex(t,a.name);l!==n.INVALID_INDEX&&n.uniformBlockBinding(t,l,a.slot)}Wt(t);for(let o=0;o<r.textureBindings.length;o++){const a=r.textureBindings[o];if(!a.name)continue;const l=n.getUniformLocation(t,a.name);l&&n.uniform1i(l,a.texSlot)}return _t=null,Et++,Qy(e),!0}function $y(e){switch(e){case n.FLOAT_MAT2:case n.FLOAT_MAT2x3:case n.FLOAT_MAT2x4:return 2;case n.FLOAT_MAT3:case n.FLOAT_MAT3x2:case n.FLOAT_MAT3x4:return 3;case n.FLOAT_MAT4:case n.FLOAT_MAT4x2:case n.FLOAT_MAT4x3:return 4;default:return 1}}function Qy(e){const t=e.desc,r=new Map,i=n.getProgramParameter(e.prog,n.ACTIVE_UNIFORM_BLOCKS)|0;for(let f=0;f<i;f++){const u=n.getActiveUniformBlockParameter(e.prog,f,n.UNIFORM_BLOCK_BINDING)|0,d=n.getActiveUniformBlockParameter(e.prog,f,n.UNIFORM_BLOCK_DATA_SIZE)|0,p=r.get(u);(p===void 0||d>p)&&r.set(u,d>0?d:0)}const o=new Set,a=n.getProgramParameter(e.prog,n.ACTIVE_ATTRIBUTES)|0;for(let f=0;f<a;f++){const u=n.getActiveAttrib(e.prog,f);if(!u||!u.name||u.name.startsWith("gl_"))continue;const d=n.getAttribLocation(e.prog,u.name);if(d<0)continue;const p=(u.size>0?u.size:1)*$y(u.type);for(let h=0;h<p;h++)o.add(d+h)}const l=[];for(let f=0;f<t.streams.length;f++){const u=t.streams[f];let d=0;for(let p=0;p<u.attrs.length;p++){const h=u.attrs[p];if(!o.has(h.location))continue;const m=h.offset+Ix[h.format];m>d&&(d=m)}l.push({stride:u.stride,stepMode:u.stepMode,activeMaxEnd:d})}e.samplers=[],e.warms=!/\b([iu]sampler|sampler(?!2D\b|2DShadow\b))/.test(t.glslVs+t.glslFs);const s=t.textureBindings.length?n.getProgramParameter(e.prog,n.ACTIVE_UNIFORMS)|0:0;for(let f=0;f<s;f++){const{name:u,type:d}=n.getActiveUniform(e.prog,f),p=t.textureBindings.find(h=>h.name===u);p&&e.samplers.push({texSlot:p.texSlot,shadow:d===n.SAMPLER_2D_SHADOW})}e.uboMinSizes=r,e.streamChecks=l,e.drawSigs=new Set,e.loggedSigFails=new Set}const G0=0,fh=1,ch=2,uh=3,Jy=4,Zy=100;let z0=null;const eT=()=>et<0&&!globalThis.__mbrender&&Ns();function nb(e,t){for(const a of e)if(dh(a|0)===0)return 0;const r=[];for(const a of t){const l=jy(a);if(!l)return 0;r.push(l)}const i=eT();if(!i){for(let a=0;a<r.length;a++)if(tb(r[a]),!rb(r[a])){for(let l=0;l<a;l++)La(r[l]);return 0}}const o={ids:Array.from(e,a=>a|0),pipes:r};for(let a=0;a<r.length;a++)r[a].job=o,r[a].was=hi.get(o.ids[a])||null,hi.set(o.ids[a],r[a]);return i?(ka.push(o),z0||ob()):ib(o,!1),1}function ib(e,t){e.pipes.forEach((r,i)=>{const{was:o}=r;if(r.job=r.was=null,!t){o&&La(o);return}La(r),hi.get(e.ids[i])===r&&(o?hi.set(e.ids[i],o):hi.delete(e.ids[i]))})}function ob(){if(!ka.length||!gi())return;const e=performance.now(),t=br();let r=!1,i=!1,o=!1;const a=()=>!r||performance.now()-e<Jy,l=t?ka.slice():ka.slice(0,1),s=d=>e-d.since>jp,f=d=>l.some(p=>p.pipes.some(h=>h.step===d&&(d===G0||!bl(h.fence)&&!s(h))));let u=f(ch)||!t&&(f(G0)||f(fh));for(const d of l){let p=0,h=!1;for(const m of d.pipes){if(m.step===G0&&a()&&(t||!i))tb(m),t||(m.fence=xl()),m.since=e,m.step=fh,r=i=!0;else if(m.step===fh&&!u&&a()&&(!t||n.getProgramParameter(m.prog,vs.COMPLETION_STATUS_KHR)||s(m))){if(m.fence&&ni(m.fence,!0),m.fence=null,r=!0,!rb(m)){h=!0;break}u=!0,m.warms&&tT(m),m.fence=xl(),m.since=e,m.step=ch}else m.step===ch&&(bl(m.fence)||s(m))&&(ni(m.fence,!0),m.fence=null,m.step=uh);m.step!==uh&&p++}p&&!h||(ka.splice(ka.indexOf(d),1),ib(d,h),o=!0)}if(o&&b.requestFrame(),ka.length&&!z0){const d=()=>{cancelAnimationFrame(p.raf),clearTimeout(p.timer),z0=null,he(0,ob)},p=z0={raf:requestAnimationFrame(d),timer:setTimeout(d,Zy)}}}function tT(e){const t=e.desc,r=new Set(e.uboMinSizes.keys()),i=new Set([0]),o={fb:null,rbs:[],bufs:[],texs:[],samps:[]},a=(s,f)=>{const u=n.createBuffer();return o.bufs.push(u),n.bindBuffer(s,u),n.bufferData(s,f,n.STATIC_DRAW),u},l=(s,f)=>{const u=n.createRenderbuffer();o.rbs.push(u),n.bindRenderbuffer(n.RENDERBUFFER,u),t.sampleCount===4?n.renderbufferStorageMultisample(n.RENDERBUFFER,4,f,1,1):n.renderbufferStorage(n.RENDERBUFFER,f,1,1),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,s,n.RENDERBUFFER,u)};try{if(Ki||(Ki=n.createVertexArray()),n.bindVertexArray(null),o.fb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,o.fb),l(n.COLOR_ATTACHMENT0,t.colorFormat===3?n.RGBA16F:n.RGBA8),t.hasDepth&&l(n.DEPTH_ATTACHMENT,Bl),n.viewport(0,0,1,1),n.disable(n.SCISSOR_TEST),Wt(e.prog),n.bindVertexArray(Ki),lb(t,t.hasDepth),sb(t,t.streams.map(s=>({buf:a(n.ARRAY_BUFFER,Math.max(4,s.stride*3))}))),r.size){const s=a(n.UNIFORM_BUFFER,Math.max(16,...e.uboMinSizes.values()));for(const f of r)n.bindBufferBase(n.UNIFORM_BUFFER,f,s)}for(const{texSlot:s,shadow:f}of e.samplers){if(i.add(s),n.activeTexture(n.TEXTURE0+s),n.bindSampler(s,null),!f){n.bindTexture(n.TEXTURE_2D,Fe);continue}const u=ph(1,1);o.texs.push(u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE)}n.drawArraysInstanced(ab(t),0,3,1)}catch(s){b.log("invar webgl2 gpu3d first draw ahead: "+s)}finally{fb(r,i),_t=null,Et++,n.deleteFramebuffer(o.fb);for(const s of o.rbs)n.deleteRenderbuffer(s);for(const s of o.bufs)n.deleteBuffer(s);for(const s of o.texs)n.deleteTexture(s)}}function rT(e,t){if(!gi()||e<=0)return 0;const r=nh(t);return r?nb([e],[r]):0}function nT(e,t){if(!gi())return 0;const r=Ox(e,t);return r?r.length===0?1:nb(e,r):0}function dh(e){const t=hi.get(e);return t?t.job?0:t.prog?1:-1:-1}function iT(e){const t=hi.get(e);t&&(hi.delete(e),n&&n===zo&&!(n.isContextLost&&n.isContextLost())&&(La(t),t.was&&La(t.was)),t.was=null)}function ph(e,t){const r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,Bl,e,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}function oT(e,t,r,i,o,a,l){if(!a&&l===1)return Kt(e),!0;const s=e.gpu3dGl;if(s&&s.w===t&&s.h===r&&s.isF16===i&&s.mips===o&&s.hasDepth===a&&s.sampleCount===l&&s.colorTex===e.tex)return!0;Kt(e);const f={w:t,h:r,isF16:i,mips:o,hasDepth:a,sampleCount:l,colorTex:e.tex,passFb:null,depthTex:null,depthFb:null,msaaColorRb:null,msaaDepthRb:null,resolvedDepthTex:null,resolvedDepthFb:null};let u=!1;try{if(Mt(n),f.passFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,f.passFb),l===4){if(f.msaaColorRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,f.msaaColorRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,i?n.RGBA16F:n.RGBA8,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,f.msaaColorRb),a&&(f.msaaDepthRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,f.msaaDepthRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,Bl,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,f.msaaDepthRb),Vx())){if(f.resolvedDepthTex=ph(t,r),f.resolvedDepthFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,f.resolvedDepthFb),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,f.resolvedDepthTex,0),n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return e.gpu3dGl=f,Kt(e),!1;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,f.passFb)}}else n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e.tex,0),a&&(f.depthTex=ph(t,r),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,f.depthTex,0));for(u=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR;n.getError()!==n.NO_ERROR;);}catch{u=!1}return u?(e.gpu3dGl=f,!0):(e.gpu3dGl=f,Kt(e),!1)}function X0(e,t,r){if(!e||!e.tex||!e.fb||!!e.topDown===r)return!0;const i=e.w|0,o=e.h|0;if(i<=0||o<=0)return!1;const a=e.mipmaps?wl(i,o):1,l=!!e.isF16,s=e.tex,f=e.fb,u=e.flip;if(u&&u.tex&&u.fb&&u.w===i&&u.h===o&&!!u.isF16===l&&!!u.mipmaps==!!e.mipmaps&&(u.mips||1)===a){n.bindFramebuffer(n.READ_FRAMEBUFFER,f),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,u.fb),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,o,0,o,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,u.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Fe)),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Kt(e),e.tex=u.tex,e.fb=u.fb,e.mips=a,e.topDown=r,e.flip={tex:s,fb:f,w:i,h:o,isF16:l,mipmaps:!!e.mipmaps,mips:a,lastFrame:Ta},Da.add(e);const E=Ee+t;return Xt?tl(E):Dn(E),dt=!1,!0}Xo(e);const d=n.getParameter(n.READ_FRAMEBUFFER_BINDING),p=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),h=n.getParameter(n.ACTIVE_TEXTURE),m=n.isEnabled(n.SCISSOR_TEST),g=n.getParameter(n.COLOR_WRITEMASK);n.activeTexture(n.TEXTURE0);const _=n.getParameter(n.TEXTURE_BINDING_2D);let v=null,x=null,y=!1;try{for(Mt(n),v=n.createTexture(),n.bindTexture(n.TEXTURE_2D,v),n.texStorage2D(n.TEXTURE_2D,a,l?n.RGBA16F:n.RGBA8,i,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,e.mipmaps?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),x=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,f),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,x),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,v,0),v&&x&&n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,o,0,o,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.bindTexture(n.TEXTURE_2D,v),n.generateMipmap(n.TEXTURE_2D)),y=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{for(y=!1;n.getError()!==n.NO_ERROR;);}finally{n.colorMask(g[0],g[1],g[2],g[3]),m?n.enable(n.SCISSOR_TEST):n.disable(n.SCISSOR_TEST),n.bindTexture(n.TEXTURE_2D,y&&_===s?null:_),n.activeTexture(h),n.bindFramebuffer(n.READ_FRAMEBUFFER,d),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,p)}if(!y)return x&&n.deleteFramebuffer(x),v&&n.deleteTexture(v),!1;Kt(e),e.tex=v,e.fb=x,e.mips=a,e.topDown=r,e.flip={tex:s,fb:f,w:i,h:o,isF16:l,mipmaps:!!e.mipmaps,mips:a,lastFrame:Ta},Da.add(e);const w=Ee+t;return Xt?tl(w):Dn(w),dt=!1,!0}const ab=e=>e.topology===1?n.LINES:e.topology===2?n.POINTS:n.TRIANGLES;function lb(e,t){e.cullMode===0?n.disable(n.CULL_FACE):(n.enable(n.CULL_FACE),n.cullFace(e.cullMode===1?n.FRONT:n.BACK)),n.frontFace(e.frontFace===1?n.CCW:n.CW),t&&(e.depthTest||e.depthWrite)?(n.enable(n.DEPTH_TEST),n.depthFunc(!e.depthTest||e.depthCompare===0?n.ALWAYS:Jx(e.depthCompare))):n.disable(n.DEPTH_TEST),n.depthMask(t&&e.depthWrite),e.polygonOffsetEnabled?(n.enable(n.POLYGON_OFFSET_FILL),n.polygonOffset(e.polygonOffsetFactor,e.polygonOffsetUnits)):n.disable(n.POLYGON_OFFSET_FILL),e.blendEnabled?(n.enable(n.BLEND),n.blendEquationSeparate(Zx(e.opRgb),Zx(e.opAlpha)),n.blendFuncSeparate(O0(e.srcRgb),O0(e.dstRgb),O0(e.srcAlpha),O0(e.dstAlpha))):n.disable(n.BLEND)}function sb(e,t){for(let r=0;r<16;r++)n.disableVertexAttribArray(r);for(let r=0;r<e.streams.length;r++){const i=e.streams[r];n.bindBuffer(n.ARRAY_BUFFER,t[r].buf);const o=i.stepMode===1?1:0;for(let a=0;a<i.attrs.length;a++){const l=i.attrs[a];n.enableVertexAttribArray(l.location),l.format===4?n.vertexAttribIPointer(l.location,1,n.UNSIGNED_INT,i.stride,l.offset):n.vertexAttribPointer(l.location,l.format+1,n.FLOAT,!1,i.stride,l.offset),n.vertexAttribDivisor(l.location,o)}}}function fb(e,t){n.disable(n.SCISSOR_TEST),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.depthFunc(n.LESS),n.disable(n.POLYGON_OFFSET_FILL),n.polygonOffset(0,0),n.disable(n.CULL_FACE),n.cullFace(n.BACK),n.frontFace(n.CCW),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.clearDepth(1),n.enable(n.BLEND),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);for(const r of e)n.bindBufferBase(n.UNIFORM_BUFFER,r,null);n.bindBuffer(n.UNIFORM_BUFFER,null);for(const r of t)n.activeTexture(n.TEXTURE0+r),n.bindSampler(r,null),n.bindTexture(n.TEXTURE_2D,Fe);n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null),Wt(null)}function aT(e,t,r,i,o){if(e<=0||e>=Ut-Ee)return 0;const a=()=>{const F=Ke.get(e);F&&Kt(F)},l=()=>(a(),0);if(!gi())return l();const s=lh;if(s<=0||t<=0||r<=0||t>s||r>s)return l();const f=(i&wx)!==0,u=(i&Ex)!==0,d=(i&yx)!==0?4:1,p=(i&Tx)!==0,h=sh();if(d===4&&!(h&Om)||f&&!(h&Gm)||f&&d===4&&!(h&zm))return l();const m=Gx(o,t,r,e,u,d,h);if(!m)return l();const g=p?wl(t,r):1;Go(e);let _=Jc(e,t,r);const v=!_||!_.tex||!_.fb||_.w!==t||_.h!==r||!!_.isF16!==f||!!_.mipmaps!==p||(_.mips||1)!==g,x=[];let y=!1;for(let F=0;F<m.draws.length;F++){const S=m.draws[F],D=hi.get(S.pipeId),C=dh(S.pipeId);if(C<0)return l();C===0&&(y=!0);const K=D.desc;if(K.colorFormat===3!==f||K.hasDepth!==u||K.sampleCount!==d||S.vbIds.length<K.streams.length)return l();const L=[];for(let ee=0;ee<S.vbIds.length;ee++){const O=Hi.get(S.vbIds[ee]);if(!O||!O.buf||O.usage!==0)return l();L.push(O)}let N=null;if(S.ibId>0){if(N=Hi.get(S.ibId),!N||!N.buf||N.usage!==(S.ibU32?2:1))return l();if(S.count>0&&S.instCount>0){const ee=S.ibU32?4:2,O=S.first*ee,j=S.count*ee;if(O<0||j<0||O>N.byteLen||j>N.byteLen-O)return l()}}const I=new Map;for(let ee=0;ee<S.uniforms.length;ee++){const O=Hi.get(S.uniforms[ee].bufId);if(!O||!O.buf||O.usage!==3)return l();I.set(S.uniforms[ee].slot,O)}const q=[],z=new Map;for(let ee=0;ee<K.uniformBlocks.length;ee++){const O=K.uniformBlocks[ee].slot;if(B0>0&&O>=B0)return l();const j=I.get(O);if(!j)return l();z.set(O,j.byteLen),q.push({slot:O,buf:j.buf})}if(S.count>0&&S.instCount>0&&D.uboMinSizes)for(const[ee,O]of D.uboMinSizes){const j=z.get(ee);if(j===void 0)return b.log("invar webgl2 gpu3d missing active UBO binding at slot "+ee),l();if(j<O)return b.log("invar webgl2 gpu3d UBO size too small at slot "+ee+": "+j+" < "+O),l()}if(S.count>0&&S.instCount>0&&D.streamChecks){let ee=1/0;for(let O=0;O<D.streamChecks.length;O++){const j=D.streamChecks[O];if(j.activeMaxEnd===0)continue;const ce=L[O].byteLen;if(j.stepMode===1){const me=(S.instCount-1)*j.stride+j.activeMaxEnd;if(ce<me)return b.log("invar webgl2 gpu3d instance stream too small at stream "+O+": "+ce+" < "+me),l()}else if(N){const me=ce<j.activeMaxEnd?0:1+Math.floor((ce-j.activeMaxEnd)/j.stride);me<ee&&(ee=me)}else{const me=(S.first+S.count-1)*j.stride+j.activeMaxEnd;if(ce<me)return b.log("invar webgl2 gpu3d vertex stream too small at stream "+O+": "+ce+" < "+me),l()}}if(N&&N.maxIndex>=ee){const O=S.ibU32?4:2,j=Ny(N,O,S.first,S.count);if(j>=ee)return b.log("invar webgl2 gpu3d index out of bounds: "+j+" >= "+ee),l()}}const W=new Map,G=new Map,H=new Map,$=new Map,fe=new Map,ae=new Map;for(let ee=0;ee<S.textures.length;ee++){const O=S.textures[ee],j=Ol.get(O.sid);if(!j||!j.samp||ae.has(O.sslot)&&ae.get(O.sslot)!==O.sid)return l();let ce=null,me=-1,De=0,it=null;if(O.tid>=Ma){if(O.tid===Ma||O.tid>=Ma+D0+1)return l();const Oe=Gl.get(O.tid-Ma);if(!Oe||!Oe.tex)return l();ce=Oe.tex,me=Oe.fmt,De=Oe.fmt===0?0:Oe.fmt===1?1:Oe.fmt===2?2:Oe.fmt===3?3:4}else if(O.tid>=Ut){const Oe=O.tid-Ut,ot=Go(Oe),xt=ot&&ot.gpu3dGl;if(!ot||!xt||!xt.hasDepth||xt.colorTex!==ot.tex||xt.w!==ot.w||xt.h!==ot.h||xt.isF16!==!!ot.isF16||xt.mips!==(ot.mips||1))return ot&&Kt(ot),l();if(xt.sampleCount===4){if(!Il||!xt.resolvedDepthTex)return l();ce=xt.resolvedDepthTex}else{if(!xt.depthTex)return l();ce=xt.depthTex}De=5}else{const Oe=Zm(O.tid);if(!Oe||!Oe.tex)return l();ce=Oe.tex,O.tid>Ee&&O.tid<Ut&&(it={id:O.tid-Ee,layer:Oe},De=Oe.isF16?3:0)}if(_&&(ce===_.tex||_.gpu3dGl&&(ce===_.gpu3dGl.depthTex||ce===_.gpu3dGl.resolvedDepthTex)))return l();W.set(O.tslot,ce),G.set(O.tslot,me),H.set(O.tslot,De),$.set(O.tslot,it),ae.set(O.sslot,O.sid),fe.set(O.sslot,j)}const pe=[];let ve=(f?1:0)+(u?2:0)+(d===4?4:0)+(N?S.ibU32?16:8:0);const we=K.textureBindings.length<=11;we||(ve=""+ve);for(let ee=0;ee<K.textureBindings.length;ee++){const O=K.textureBindings[ee];if(Zc>0&&(O.texSlot>=Zc||O.sampSlot>=Zc))return l();const j=W.get(O.texSlot),ce=fe.get(O.sampSlot);if(!j||!ce||!ce.samp||G.get(O.texSlot)===6&&(ce.compare||!ce.nearest))return l();const me=$.get(O.texSlot),De=H.get(O.texSlot)*2+(ce.compare?1:0);we?ve=ve*16+De:ve+=":"+De,pe.push({tslot:O.texSlot,tex:j,samp:ce.samp,srcLayerInfo:me})}x.push({dr:S,pipe:D,vbs:L,ib:N,ubs:q,texs:pe,sigKey:ve})}if(y)return L0;const w=Kx(),E=new Set,A=new Set,R=F=>{if(!w)return!0;const S=n.getError();if(S===n.NO_ERROR)return!0;for(b.log("invar webgl2 gpu3d GL error at "+F+": 0x"+S.toString(16));n.getError()!==n.NO_ERROR;);return!1};let M=!1;try{w&&Mt(n);const F=new Set;for(let K=0;K<x.length;K++){const L=x[K].texs;for(let N=0;N<L.length;N++){const I=L[N];if(!I.srcLayerInfo)continue;const{id:q,layer:z}=I.srcLayerInfo;if(!z.topDown&&!F.has(q)&&(F.add(q),E.add(0),!X0(z,q,!0)))return a(),0;I.tex=z.tex}}if(v){E.add(0),n.activeTexture(n.TEXTURE0),Mt(n);let K=null,L=null;try{if(K=n.createTexture(),n.bindTexture(n.TEXTURE_2D,K),n.texStorage2D(n.TEXTURE_2D,g,f?n.RGBA16F:n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,p?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),L=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,L),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0),!K||!L||n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE||n.getError()!==n.NO_ERROR){for(L&&n.deleteFramebuffer(L),K&&n.deleteTexture(K);n.getError()!==n.NO_ERROR;);return a(),0}}catch{for(L&&n.deleteFramebuffer(L),K&&n.deleteTexture(K);n.getError()!==n.NO_ERROR;);return a(),0}_&&(Kt(_),Xo(_),_.fb&&n.deleteFramebuffer(_.fb),_.tex&&n.deleteTexture(_.tex),Xt?tl(Ee+e):Dn(Ee+e)),_={tex:K,fb:L,w:t,h:r,isF16:f,mipmaps:p,mips:g,f16Oom:!1,topDown:!1},Ke.set(e,_)}else if(!m.hasCc&&!_.topDown&&(E.add(0),!X0(_,e,!0)))return a(),0;if((u||d===4)&&E.add(0),!oT(_,t,r,f,g,u,d)||(Ki||(Ki=n.createVertexArray()),!Ki))return a(),0;const S=_.gpu3dGl?_.gpu3dGl.passFb:_.fb;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,S),n.viewport(m.vx,m.vy,m.vw,m.vh),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.depthMask(!0);let D=0;if(m.hasCc?(n.clearColor(m.cc[0],m.cc[1],m.cc[2],m.cc[3]),D|=n.COLOR_BUFFER_BIT):v&&(n.clearColor(0,0,0,0),D|=n.COLOR_BUFFER_BIT),u&&m.hasCd&&(n.clearDepth(m.cd),D|=n.DEPTH_BUFFER_BIT),D&&n.clear(D),!R("clear"))return a(),0;E.has(0)&&(n.activeTexture(n.TEXTURE0),n.bindSampler(0,null),n.bindTexture(n.TEXTURE_2D,Fe)),n.bindVertexArray(Ki);let C=!0;for(let K=0;K<x.length;K++){const{dr:L,pipe:N,vbs:I,ib:q,ubs:z,texs:W,sigKey:G}=x[K];if(L.count===0||L.instCount===0)continue;const H=!N.drawSigs||!N.drawSigs.has(G),$=N.desc;Wt(N.prog),lb($,u),L.hasSc?(n.enable(n.SCISSOR_TEST),n.scissor(L.sx,L.sy,L.sw,L.sh)):n.disable(n.SCISSOR_TEST),H&&Mt(n),sb($,I);for(let ae=0;ae<z.length;ae++)A.add(z[ae].slot),n.bindBufferBase(n.UNIFORM_BUFFER,z[ae].slot,z[ae].buf);for(let ae=0;ae<W.length;ae++)E.add(W[ae].tslot),n.activeTexture(n.TEXTURE0+W[ae].tslot),n.bindTexture(n.TEXTURE_2D,W[ae].tex),n.bindSampler(W[ae].tslot,W[ae].samp);const fe=ab($);if(q){n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,q.buf);const ae=L.ibU32?n.UNSIGNED_INT:n.UNSIGNED_SHORT,pe=L.ibU32?4:2;n.drawElementsInstanced(fe,L.count,ae,L.first*pe,L.instCount)}else n.drawArraysInstanced(fe,L.first,L.count,L.instCount);if(H){const ae=n.getError();if(ae===n.NO_ERROR)N.drawSigs&&N.drawSigs.add(G);else{for(;n.getError()!==n.NO_ERROR;);ae!==n.OUT_OF_MEMORY&&ae!==n.CONTEXT_LOST_WEBGL&&N.loggedSigFails&&!N.loggedSigFails.has(G)&&(N.loggedSigFails.size>=64&&N.loggedSigFails.clear(),N.loggedSigFails.add(G),b.log("invar webgl2 gpu3d GL error at first draw (sig "+G+"): 0x"+ae.toString(16))),C=!1;break}}else if(!R("draw")){C=!1;break}for(let ae=0;ae<z.length;ae++)n.bindBufferBase(n.UNIFORM_BUFFER,z[ae].slot,null);for(let ae=0;ae<W.length;ae++)n.activeTexture(n.TEXTURE0+W[ae].tslot),n.bindSampler(W[ae].tslot,null),n.bindTexture(n.TEXTURE_2D,Fe)}if(!C||d===4&&_.gpu3dGl&&(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,S),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,_.fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST),!R("blit-color")||u&&Il&&_.gpu3dGl.resolvedDepthFb&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,_.gpu3dGl.resolvedDepthFb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.DEPTH_BUFFER_BIT,n.NEAREST),!R("blit-depth")))||p&&(E.add(0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,_.tex),n.generateMipmap(n.TEXTURE_2D),!R("mipmap")))return a(),0;M=!0}catch(F){b.log("invar webgl2 gpu3d pass error: "+F),a(),M=!1}finally{n.isContextLost&&n.isContextLost()||fb(A,E),_t=null,Et++}return M?(_.topDown=!0,_.gamutP3=void 0,Xt?tl(Ee+e):Dn(Ee+e),dt=!1,1):0}function Er(){const e=Re&&!Re.lost?Re.backend:null;return e&&typeof e.gpu3dCaps=="function"?e:null}b.gpu3dCaps=()=>he(0,()=>{if(Z==="webgpu"){const e=Er();return e?e.gpu3dCaps()|0:0}return Z==="pending"?0:sh()|0})||0,b.gpu3dBackendName=()=>he(0,()=>{if(Z==="webgpu"){const e=Er();return e&&e.gpu3dBackendName?e.gpu3dBackendName():""}return Z==="pending"?"":Xy()})||"",b.gpu3dTextureCreate=(e,t,r,i,o,a)=>he(0,()=>{if(Z==="webgpu"){const l=Er();return l&&l.gpu3dTextureCreate&&l.gpu3dTextureCreate(e|0,t|0,r|0,i|0,!!o,a)?1:0}return Z==="pending"?0:qy(e|0,t|0,r|0,i|0,!!o,a)?1:0})||0,b.gpu3dTextureDestroy=e=>{he(0,()=>{const t=Er();t&&t.gpu3dTextureDestroy&&t.gpu3dTextureDestroy(e|0),ub(3,e|0),Ky(e|0)})},b.gpu3dBufferCreate=(e,t,r)=>he(0,()=>{if(Z==="webgpu"){const i=Er();return i&&i.gpu3dBufferCreate(e|0,t|0,r)?1:0}return Z==="pending"?0:Iy(e|0,t|0,r)?1:0})||0,b.gpu3dBufferUpdate=(e,t,r)=>he(0,()=>{if(Z==="webgpu"){const i=Er();return i&&i.gpu3dBufferUpdate(e|0,t|0,r)?1:0}return Z==="pending"?0:By(e|0,t|0,r)?1:0})||0,b.gpu3dBufferDestroy=e=>{he(0,()=>{const t=Er();t&&t.gpu3dBufferDestroy(e|0),ub(0,e|0),Oy(e|0)})},b.gpu3dSamplerCreate=(e,t,r,i,o,a)=>he(0,()=>{if(Z==="webgpu"){const l=Er();return l&&l.gpu3dSamplerCreate(e|0,t|0,r|0,i|0,o|0,a|0)?1:0}return Z==="pending"?0:Gy(e|0,t|0,r|0,i|0,o|0,a|0)?1:0})||0,b.gpu3dSamplerDestroy=e=>{he(0,()=>{const t=Er();t&&t.gpu3dSamplerDestroy(e|0),zy(e|0)})},b.gpu3dPipelineCreate=(e,t)=>he(0,()=>{if(Z==="webgpu"){const r=Er();return r&&r.gpu3dPipelineCreate(e|0,t)?1:0}return Z==="pending"?0:rT(e|0,t)?1:0})||0,b.gpu3dPipelinesCreate=(e,t)=>he(0,()=>{if(Z==="webgpu"){const r=Er();return r&&r.gpu3dPipelinesCreate(e,t)?1:0}return Z==="pending"?0:nT(e,t)?1:0})||0,b.gpu3dBatchGroupSet=e=>{he(0,()=>{const t=e|0,r=Er();Z==="webgpu"?r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(t):t<=0&&r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(0)})},b.gpu3dPipelineDestroy=e=>{he(0,()=>{const t=Er();t&&t.gpu3dPipelineDestroy(e|0),iT(e|0)})},b.gpu3dPipelineStatus=e=>he(0,()=>{if(Z==="webgpu"){const t=Er();return t?t.gpu3dPipelineStatus(e|0):-1}return Z==="pending"?-1:dh(e|0)})??-1;let cb=0;b.gpu3dLastError=()=>cb,b.gpu3dPassRun=(e,t,r,i,o)=>{const a=he(0,()=>{if(Z==="webgpu"){const l=Er();return l?l.gpu3dPassRun(e|0,t|0,r|0,i|0,o):0}return Z==="pending"?0:aT(e|0,t|0,r|0,i|0,o)});return cb=a===L0?4:a?0:2,a&&a!==L0?1:0};let tu=[];function lT(e,t){tu.push([e,t]),queueMicrotask(()=>{!X&&Te&&Te(Vw,0,0)})}function ub(e,t){tu=tu.filter(r=>r[0]!==e||r[1]!==t)}function db(e){queueMicrotask(()=>{!X&&Te&&Te(Kw,e,0)})}b.gpu3dTakeFailures=(e,t)=>{const r=tu.splice(0,t);for(let i=0;i<r.length;i++)e.set(r[i],i*2);return r.length},b.gpu3dReset=()=>{tu=[],he(0,()=>{const e=Er();e&&e.gpu3dReset(),Cy()})};const pn=512,W0=16,pb=new Float64Array(pn);let mb=0;for(let e=0;e<pn;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(pn-1)));pb[e]=t,mb+=t*t}const sT=.5*Math.sqrt(pn*mb),q0=new Float64Array(pn),K0=new Float64Array(pn),hb=new Float32Array(pn),mh=new Float64Array(W0),gb=new Int32Array(W0),_b=new Int32Array(W0);let _i=0,hf=0,H0=8,hh=0,gh=0,Cr=0,V0=null,xi=null,Y0=null,ru=0,_h=0,xh=0,Xl=null;const xb=16e3,gf=16e3,bb=new Int16Array(gf);let _f=0,j0=0,Wl=0,xf=0,nu=0,bh=!1,vh=0,wh=0,vb=0,wb=1,Eb=0,yb=0,Tb=0,Rb=0,Ab=1,Mb=0,Sb=0,Fb=0,kb=0,$0=0,Eh=0,Q0=0,yh=0,J0=0,Th=0,Z0=0,Rh=0,iu=null,ou=null,ed=null,au=null;function fT(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let i=85,o=Math.min(6400,r*.45);i>o*.5&&(i=o*.5);const a=(pn>>1)-1,l=o/i,s=r/pn;let f=0;for(let u=0;u<t;u++){const d=t-1-u;let p=u===0?1:f+1;p>a-d&&(p=a-d),p<1&&(p=1);const h=i*Math.pow(l,(u+1)/t);let m=Math.floor(h/s+.5);m<p&&(m=p),m>a-d&&(m=a-d),gb[u]=p,_b[u]=m,f=m}}function cT(e,t){const r=pn;for(let i=1,o=0;i<r;i++){let a=r>>1;for(;o&a;a>>=1)o^=a;if(o^=a,i<o){const l=e[i];e[i]=e[o],e[o]=l;const s=t[i];t[i]=t[o],t[o]=s}}for(let i=2;i<=r;i<<=1){const o=-2*Math.PI/i,a=Math.cos(o),l=Math.sin(o),s=i>>1;for(let f=0;f<r;f+=i){let u=1,d=0;for(let p=0;p<s;p++){const h=f+p,m=h+s,g=e[m]*u-t[m]*d,_=e[m]*d+t[m]*u;e[m]=e[h]-g,t[m]=t[h]-_,e[h]+=g,t[h]+=_;const v=u*a-d*l;d=u*l+d*a,u=v}}}}function Ah(){hh=0,gh=0,mh.fill(0),_h=0,xh=0,_f=0,j0=0,Wl=0,xf=0,nu=0,bh=!1,vh=0,wh=0,$0=0,Eh=0,Q0=0,yh=0,J0=0,Th=0,Z0=0,Rh=0}function Db(e,t,r){const i=2*Math.PI*t/e,o=Math.cos(i),l=Math.sin(i)/(2*r),s=1+l;return[(1-o)*.5/s,(1-o)/s,(1-o)*.5/s,-2*o/s,(1-l)/s]}function Lb(e,t){const r=t>=8e3&&t<=192e3?t:48e3,i=r>xb;if(i&&vb!==r){const a=Math.min(6500,r*.45);[wb,Eb,yb,Tb,Rb]=Db(r,a,.541196100146197),[Ab,Mb,Sb,Fb,kb]=Db(r,a,1.3065629648763766),vb=r}const o=xb/r;for(let a=0;a<e.length;a++){let l=e[a];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const s=l-vh+.995*wh;vh=l,wh=s;let f=s;if(i){const u=wb*f+Eb*$0+yb*Eh-Tb*Q0-Rb*yh;Eh=$0,$0=f,yh=Q0,Q0=u;const d=Ab*u+Mb*J0+Sb*Th-Fb*Z0-kb*Rh;Th=J0,J0=u,Rh=Z0,Z0=d,f=d}for(bh||(nu=f,bh=!0,xf=0),xf+=o;xf>=1;){xf-=1;let u=o>0?1-xf/o:1;u<0?u=0:u>1&&(u=1);let d=nu+(f-nu)*u;d>1?d=1:d<-1&&(d=-1);let p=Math.floor(d*32767+.5);p>32767?p=32767:p<-32768&&(p=-32768),Wl>=gf&&(_f=(_f+1)%gf,Wl=gf-1),bb[j0]=p,j0=(j0+1)%gf,Wl++}nu=f}}function Mh(){if(ou){try{ou.port.onmessage=null,ou.disconnect()}catch{}ou=null}if(ed){try{URL.revokeObjectURL(ed)}catch{}ed=null}if(iu){try{iu.onaudioprocess=null,iu.disconnect()}catch{}iu=null}if(au){try{au.disconnect()}catch{}au=null}if(Xl&&(Xl(),Xl=null),ru&&(cancelAnimationFrame(ru),ru=0),V0){for(const e of V0.getTracks())try{e.stop()}catch{}V0=null}if(Y0=null,xi){const e=xi;xi=null;try{e.close().catch(()=>{})}catch{}}}function Pb(){Te&&Te(Ww,_i,hf),b.requestFrame()}function ql(e){_i=e,e!==2&&Ah(),hf++,Pb()}function Cb(e){if(X||e!==Cr||_i!==2||!Y0)return;Y0.getFloatTimeDomainData(hb);let t=0,r=0;for(let i=0;i<pn;i++){let o=hb[i];Number.isFinite(o)?o>4?o=4:o<-4&&(o=-4):o=0;const a=o-_h+.995*xh;_h=o,xh=a,t+=a*a;const l=Math.abs(a);l>r&&(r=l),q0[i]=a*pb[i],K0[i]=0}hh=Math.min(1,Math.max(0,Math.sqrt(t/pn))),gh=Math.min(1,Math.max(0,r)),cT(q0,K0);for(let i=0;i<H0;i++){const o=gb[i],a=_b[i];let l=0;for(let s=o;s<=a;s++)l+=q0[s]*q0[s]+K0[s]*K0[s];mh[i]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/sT:0))}hf++,Pb(),ru=requestAnimationFrame(()=>Cb(e))}b.micStart=e=>{if(X)return 0;const t=Math.max(1,Math.min(W0,e|0));Cr++;const r=Cr;Mh(),H0=t,Ah(),_i=1,hf++;const i=typeof navigator<"u"?navigator.mediaDevices:null;return!i||typeof i.getUserMedia!="function"?(queueMicrotask(()=>{!X&&r===Cr&&ql(4)}),0):(i.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(a=>{if(X||r!==Cr)throw a;if(a&&a.name==="OverconstrainedError")return i.getUserMedia({audio:!0});throw a}).then(a=>{if(X||r!==Cr){for(const m of a.getTracks())try{m.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const m of a.getTracks())try{m.stop()}catch{}ql(4);return}const s=new l,f=s.createMediaStreamSource(a),u=s.createAnalyser();u.fftSize=pn,u.smoothingTimeConstant=0,f.connect(u);const d=()=>{if(typeof s.createScriptProcessor!="function")return!1;try{const m=s.createScriptProcessor(2048,1,1),g=s.createGain();return g.gain.value=0,m.onaudioprocess=_=>{if(r!==Cr||_i!==2)return;const v=_.inputBuffer;v&&v.numberOfChannels>0&&Lb(v.getChannelData(0),s.sampleRate||48e3)},f.connect(m),m.connect(g),g.connect(s.destination),iu=m,au=g,!0}catch(m){return console.warn("invar: mic ScriptProcessor PCM capture failed",m),!1}};if(!!(s.audioWorklet&&typeof s.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const m='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',g=URL.createObjectURL(new Blob([m],{type:"application/javascript"}));ed=g,s.audioWorklet.addModule(g).then(()=>{if(r!==Cr||!xi)return;const _=new AudioWorkletNode(s,"invar-mic-pcm"),v=s.createGain();v.gain.value=0,_.port.onmessage=x=>{r!==Cr||_i!==2||x.data&&x.data.length&&Lb(x.data,s.sampleRate||48e3)},f.connect(_),_.connect(v),v.connect(s.destination),ou=_,au=v}).catch(()=>{r!==Cr||!xi||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");V0=a,xi=s,Y0=u,fT(s.sampleRate||48e3,H0);for(const m of a.getAudioTracks())m.addEventListener("ended",()=>{r===Cr&&(_i===1||_i===2)&&(Mh(),ql(5))},{once:!0});const h=()=>{X||r!==Cr||_i===2||!xi||xi.state!=="running"||(Xl&&(Xl(),Xl=null),ql(2),ru=requestAnimationFrame(()=>Cb(r)))};if(s.state==="running")h();else{const m=()=>{r!==Cr||!xi||typeof xi.resume=="function"&&xi.resume().then(()=>h()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const g=()=>m();window.addEventListener("pointerdown",g,{passive:!0}),window.addEventListener("keydown",g,{passive:!0}),Xl=()=>{window.removeEventListener("pointerdown",g),window.removeEventListener("keydown",g)}}m()}}).catch(a=>{if(X||r!==Cr)return;const l=a&&a.name?a.name:"";ql(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},b.micStop=()=>{Cr++,Mh(),_i=0,Ah(),hf++},b.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(H0,Math.max(0,(t|0)-4));e[0]=_i,e[1]=hf,e[2]=hh,e[3]=gh;for(let i=0;i<r;i++)e[4+i]=mh[i];return 4+r},b.micReadPcm=(e,t)=>{if(!e||t<2||Wl<=0)return 0;const r=(t|0)>>1,i=Math.min(Wl,r);for(let o=0;o<i;o++){const a=bb[_f]&65535;_f=(_f+1)%gf,e[o*2]=a&255,e[o*2+1]=a>>8&255}return Wl-=i,i*2};const Sh=Math.PI/180;let Kl=0,Wo=0,Pa=0,Fh=0,kh=0,Dh=0,td=null,rd=-1,lu=0;function Lh(){Fh=0,kh=0,Dh=0}function Ub(){if(lu){try{clearTimeout(lu)}catch{}lu=0}}function nd(){if(Ub(),td&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",td)}catch{}td=null,rd=-1}function Nb(){Te&&Te(qw,Wo,Pa),b.requestFrame()}function id(e){Wo=e,e!==2&&Lh(),Pa++,Nb()}function Ib(e){const t=r=>{if(e!==Kl)return;Ub();const i=r&&r.beta!=null?Number(r.beta):Number.NaN,o=r&&r.gamma!=null?Number(r.gamma):Number.NaN,a=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(i)&&!Number.isFinite(o)&&!Number.isFinite(a)){nd(),id(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(rd>=0&&l-rd<15)return;rd=l,Fh=Number.isFinite(i)?i*Sh:0,kh=Number.isFinite(o)?o*Sh:0;let s=Number.isFinite(a)?a:0;s=(s%360+360)%360,s>180&&(s-=360),Dh=s*Sh,Wo=2,Pa++,Nb()};td=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(lu=setTimeout(()=>{lu=0,!(e!==Kl||Wo!==1)&&(nd(),id(4))},1e3))}b.tiltStart=()=>{Kl++;const e=Kl;nd(),Lh();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return Wo=4,Pa++,0;if(Wo=1,Pa++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(i=>{e===Kl&&(i==="granted"?Ib(e):id(3))}).catch(()=>{e===Kl&&id(3)})}catch{return Wo=3,Pa++,0}return 1}return Ib(e),1},b.tiltStop=()=>{Kl++,nd(),Wo=0,Lh(),Pa++},b.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=Wo,e[1]=Pa,e[2]=Fh,e[3]=kh,e[4]=Dh,5);const uT=512;let Ca=0,On=0,qo=0,od=0,Ua=null,ad="[]",ld=0;const Na=new Map;let mn=[],Ph=!1;function dT(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function su(){Ph||(Ph=!0,Promise.resolve().then(()=>{Ph=!1,Te&&Te(Yw,On,qo),b.requestFrame()}))}function Bb(){const e=[],t=Ua&&Ua.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function Ch(){return JSON.stringify(Bb().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function Ob(){Na.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(Na.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),Na.clear(),Ua)try{Ua.onstatechange=null}catch{}Ua=null,ad="[]",mn=[],od=0}function pT(e,t,r){if(t!==Ca||On!==1||!Na.has(e))return;const i=r&&r.data;if(!i||i.length<1||i.length>3)return;const o=dT(i[0]);if(o===0||o!==i.length)return;for(let s=1;s<o;s++)if(i[s]>=128)return;if(mn.length>=uT*3){od++,su();return}const a=o*16777216+i[0]*65536+(o>1?i[1]:0)*256+(o>2?i[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:b.now();mn.push(e,a,l),su()}b.midiStart=()=>{if(On===1)return 1;Ca++;const e=Ca;Ob();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return On=2,qo++,0;let i;try{i=t.requestMIDIAccess({sysex:!1})}catch{return On=3,qo++,0}return On=1,qo++,Promise.resolve(i).then(o=>{if(e===Ca){Ua=o;try{o.onstatechange=()=>{if(e!==Ca||On!==1)return;const a=Ch();a!==ad&&(ad=a,qo++,su())}}catch{}ad=Ch(),qo++,su()}},o=>{e===Ca&&(On=o&&o.name==="NotSupportedError"?2:3,qo++,su())}),1},b.midiStop=()=>{Ca++,Ob(),On=0,qo++},b.midiInputs=()=>On===1&&Ua?Ch():"[]",b.midiOpen=e=>{if(On!==1||!Ua)return 0;const t=Bb().find(a=>String(a.id)===String(e));if(!t)return 0;ld=ld>=2147483646?1:ld+1;const r=ld,i=Ca,o=a=>pT(r,i,a);try{t.addEventListener("midimessage",o);const a=t.open&&t.open();a&&a.catch&&a.catch(()=>{})}catch{return 0}return Na.set(r,{port:t,listener:o}),r},b.midiClose=e=>{const t=Na.get(e);if(!t)return;Na.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(Na.forEach(o=>{o.port===t.port&&(r=!0)}),!r)try{const o=t.port.close&&t.port.close();o&&o.catch&&o.catch(()=>{})}catch{}const i=[];for(let o=0;o<mn.length;o+=3)mn[o]!==e&&i.push(mn[o],mn[o+1],mn[o+2]);mn=i},b.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),i=Math.min(r,mn.length/3);e[0]=On,e[1]=qo,e[2]=od,e[3]=i,od=0;for(let o=0;o<i*3;o++)e[4+o]=mn[o];return mn=mn.slice(i*3),4+i*3};function sd(e){try{e()}catch(t){try{console.error(t)}catch{}}}function mT(){const e=vp;if(vp=null,e&&sd(e),pc.size>0){const t=Array.from(pc);pc.clear();for(const r of t)sd(r.fn)}Ko()}function fd(){return mt.isLost()?!1:(h1(),dc=typeof performance<"u"&&performance.now?performance.now():0,fl||(fl=!0,Q===0&&(ys=!0,Vi=null,mT())),!0)}let Vi=null;function bf(e,t=-1,r=0){if(!(!Vi||Q!==0||fl))try{Vi(e,t,r)}catch{}}const hT={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},fu={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},gT={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};b.setBootStage=e=>{Vi=typeof e=="function"?e:null},b.bootTracker=({bp:e,bs:t,bt:r,cfg:i}={})=>{const o=typeof i?.loading=="string"?i.loading.trim():"",a=typeof i?.starting=="string"?i.starting.trim():"",l=o!==""&&o!==fu.runtime,s=a!==""&&a!==fu.start;let f=!1,u=!1,d=-1,p=-1,h=-1,m=0,g=t&&t.textContent||(l?o:fu.runtime),_,v;r&&g&&r.setAttribute("aria-valuetext",g);const x=(w,E=-1,A=0)=>{if(f||u&&w!=="ready")return;const R=hT[w];if(R===void 0||R<d)return;let M=gT[w],F="";if(w==="shaders"&&E>=0&&A>0){if(A!==m)m=A,h=-1;else if(R===d&&E<h)return;const C=Math.min(E,A);h=Math.max(h,C),M=.65+C/A*.29,F=s?a:`Compiling shaders \xB7 ${C}/${A}`}else w!=="ready"&&(F=R<=3?l?o:fu[w]:s?a:fu[w]);const S=w!=="ready"&&M!=null;let D=M==null?null:Math.max(0,Math.min(100,Math.round(M*100)));D!==null&&(w!=="ready"&&D>=100&&(D=99),D<p&&(D=p),p=D),d=R,e&&(D===null?_!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),_=null,v=null):(D!==_||S!==v)&&(e.className=S?"run":"",e.style.width=D+"%",r?.setAttribute("aria-valuenow",""+D),_=D,v=S)),F&&F!==g&&(t&&(t.textContent=F),r?.setAttribute("aria-valuetext",F),g=F),w==="ready"&&(f=!0,Vi===x&&(Vi=null))},y=()=>{u=!0,Vi===x&&(Vi=null)};return b.setBootStage(x),{step:x,stop:y}},b.isShaderWaiting=()=>!X&&(tr!==0||Z==="pending"&&Iu()||Z==="webgpu"&&(!ys||Cu>0||Re?.glassAwaited?.())),b.setOnFirstPresented=e=>{ys?typeof e=="function"&&sd(e):vp=typeof e=="function"?e:null},b.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(ys)return sd(e),()=>{};const t={fn:e};return pc.add(t),()=>{pc.delete(t)}};function cd(){return C_||X||et>=0||typeof window<"u"&&(window.__done!==void 0||window.__shot!==void 0)}function ud(){if(Yu=!1,ul){const e=ul,t=wc;ul=0,wc=!1;try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}if(To){try{document.removeEventListener("visibilitychange",To)}catch{}To=null}}function Uh(){if(Fs){const e=Fs;Fs=0;try{typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}}function _T(){Fs||typeof setTimeout!="function"||(Fs=setTimeout(()=>{Fs=0,ga&&(ga=!1,_r=3,Ci=null,ud())},Mw))}function Nh(){C_=!0,_r=3,Ci=null,ga=!1,Uh(),ud()}function Hl(){ga&&Bt.size===0&&_n.size===0&&(ga=!1,Uh(),Ko())}function xT(){To||typeof document>"u"||typeof document.addEventListener!="function"||(To=()=>{if(!document.hidden){try{document.removeEventListener("visibilitychange",To)}catch{}To=null,Ko()}},document.addEventListener("visibilitychange",To))}function Gb(e=!1){if(ri||Tn||!e&&Q!==0||kt.size>0||tr||Gt||Ue&&!br())return!0;if(!Xt)return!1;for(let t=0;t<Ze;t++){const r=le[t];if(!(t===Q||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||r.shaderWaitRaf||r.shaderDeferred||r.prewarmInFlight&&!nm(r.extParallel)))return!0}return!1}function Yi(e=!1){Yu&&!Gb(e)&&(Yu=!1,Ko())}function bT(e){return!!(Gb(!1)||e&&typeof e.timeRemaining=="function"&&e.timeRemaining()<4)}function vT(){const e=new Float32Array(P*2);e[2]=8,e[3]=8,e[11]=1,e[16]=0,e[17]=0,e[18]=16,e[19]=16;const t=P;e[t+5]=13,e[t+12]=-1,e[t+14]=1;const r=c,i=Ye,o=Ur,a=yr,l=ji,s=Pr.size>0?Array.from(Pr.entries()):null,f=di,u=of,d=Bo.size>0?Array.from(Bo):null;try{c=e,Ur=new Float32Array(P*2),di=new Int32Array(2),Gh(e,2),tx([[0,0,10,100],[0,20,100,80]]),Dm([[0,0,8,8],[20,0,8,8]],1,null,null),Kc({n:1,box:new Float64Array(4),boxed:!1}),F0(1,16,16,1)}finally{if(c=r,Ye=i,Ur=o,yr=a,ji=l,Pr.clear(),s)for(let p=0;p<s.length;p++)Pr.set(s[p][0],s[p][1]);if(di=f,of=u,Bo.clear(),d)for(let p=0;p<d.length;p++)Bo.add(d[p])}}function Ko(){if(!(!ys||ul||To||_r>=3)){if(cd()){Nh();return}typeof requestIdleCallback=="function"?(wc=!0,ul=requestIdleCallback(zb)):typeof setTimeout=="function"&&(wc=!1,ul=setTimeout(zb,16))}}function zb(e){if(ul=0,wc=!1,cd()){Nh();return}if(typeof document<"u"&&document.hidden){xT();return}if(bT(e)){typeof requestIdleCallback=="function"?Ko():Yu=!0;return}if(_r===0){if(_r=1,Z==="webgl2"&&n&&!n.isContextLost()&&Me&&!ut&&J&&J.width>0&&J.height>0&&sm())try{$1()}finally{n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}Ko();return}if(_r===1){_r=2,vT(),Ci?Ko():_r=3;return}if(_r===2){const t=Ci;if(!t){_r=3;return}const r=Up>=7;if(r){if(Bt.size>0||_n.size>0){ga=!0,_T();return}if(Ir.size===0){_r=3,Ci=null;return}}let i=0;r&&(ju=!0);try{i=t(Up++)}catch{i=0}finally{r&&(ju=!1,Z==="webgl2"&&n&&!n.isContextLost()&&n.bindTexture(n.TEXTURE_2D,null))}i&&!cd()?Ko():(_r=3,Ci=null)}}b.setIdlePrewarm=e=>{ga=!1,Uh(),ud(),Up=0,Ci=typeof e=="function"?e:null,Ci&&!cd()&&_r>=3?_r=2:!Ci&&_r===2&&(_r=3),Ci&&ys&&Ko()};function Ih(e=!1){return e&&!un?!1:$b(Io,()=>wT(e))}function wT(e){const t=Io,r=Vs,i=Ys,o=js;Q===0&&Qe===void 0&&t>0&&Wn===null&&(Qe=vE());let a=Q===0&&Qe,l=!1;if(a){if(n.isContextLost())return Sr(a),!1;if(!kc()||typeof requestAnimationFrame!="function")Sr(a),a.fence?.draw&&(ni(a.fence,!0),a.fence=null),a.baseline=!1,a=null;else{if(Is())return Sr(a),Gt=pt=!0,!1;if(a.fence){const S=a.fence.sync;if(bl(a.fence))S&&!a.fence.failed&&(a.overdue=!1);else{if(!e||!a.overdue&&performance.now()-a.started<Sc)return vl();a.overdue=!0,ni(a.fence,!1)}a.fence.draw&&Sr(a),a.fence.failed?(l=!0,a=Qe=null):(a.fence.draw&&!a.fence.vertexOnly&&(a.baseline=!0),a.fence=null)}}}if(sf.size&&Q===0){if(e&&performance.now()-kx<Sx&&Ux(t,S=>sf.has(S)))return vl();e||sf.clear()}const s=lr.size>0&&he(0,Ty)&&Ux(t,S=>!!Ke.get(S)?.job);kr=1,Ws=Em(),Ks=(e||Hs)&&qs===Qi,Hs=!1,qs=Qi,(!a||!Gt||yn!==dn||bo!==ge)&&(Fn++,vm(t,Fn));const f=rm(t,ge,!!a);if(a&&n.isContextLost())return Sr(a),!1;if(a?.turn&&!f.includes(a.turn.pend)&&Sr(a),s)return f0(f),vl();const u=Q===0&&!fl&&Vi!==null;if(t>0&&f.length>0&&!l&&kc()&&!(n.isContextLost&&n.isContextLost())&&(Q===0?typeof requestAnimationFrame=="function":!!(le[Q]&&!le[Q].closed&&typeof le[Q].win.requestAnimationFrame=="function"))){f0(f);const D=typeof performance<"u"&&performance.now?performance.now():0;let C=0,K;for(let L=0;L<f.length;L++){const N=f[L],I=a&&a.overdue&&!N.done&&N.fence?.sync;am(N)?(C++,I&&!N.fence.failed&&(a.overdue=!1)):K=N}if(a){if(f.some(L=>L.fence?.failed))Sr(a),a=Qe=null;else{if(K)return Sr(a),a.fence=K.fence,a.started=D,u&&bf("shaders",-1,f.length),vl();if(EE(f,a))return vl()}if(n.isContextLost())return!1;if(a=Qe,a&&f.links)return vl()}else if(C<f.length){u&&bf("shaders",br()?C:-1,f.length),(!Rr||C>sl)&&(Rr=D||Number.MIN_VALUE,sl=C),Q===0&&Is()&&(xo=!0);const L=br()?jp:Sc;if(!(Rr>0&&D>Rr&&D-Rr>=L))return vl()}else u&&br()&&bf("shaders",C,f.length);!a&&Q===0&&Qe===null&&!l&&Rr>0&&!xo&&!Is()&&C===f.length&&_1()&&!f.some(L=>L.fence?.failed)&&D>Rr&&D-Rr>=cE&&(Qe=x1())}Ac(),Rr=0,sl=0,xo=!1,f.links&&s0(f,!1),lm(f),u&&bf("draw"),F0(t,J.width/ge,J.height/ge,ge),af=!0;let d=Qr;Qr=!1;const p=!ar||pt||ci||Gt;Gt=!1,p&&(d=!1);const h=d&&!dt&&!T0();d&&!h&&(!dt||!Me||Me.w!==J.width||Me.h!==J.height||T0())&&(d=!1,pt=!0);const m=!p&&!pt&&No,g=$t.length,_=m?[]:null;if(m){for(let S=0;S<Ct;S++){const D=rt[S];D.active&&D.settleLeft>0&&$t.push([D.cx-D.hx-4,D.cy-D.hy-4,D.hx*2+8,D.hy*2+8])}for(const S of ue.slots)S.who!==0&&S.settleLeft>0&&$t.push([S.cx-S.hx-2,S.cy-S.hy-2,S.hx*2+4,S.hy*2+4])}a&&a.baseline&&(a.baseline=!1,a.used=!0,pt=!0);const v=p||pt,x=!!(Me&&Me.w===J.width&&Me.h===J.height&&!n.isContextLost()&&Wn===null&&!Dr&&et<0),y=!!(v&&a&&a.used&&!n.isContextLost()),w=y||v&&x||h;if((!v||w)&&VE(y),!Me||v&&!w)return ar=!1,pt=!1,$t=[],dt=!1,lt=null,dd(t),Aa=!1,pd(t,r,i,o,!1,1,J.width,J.height,ge,!0),af=!1,ci=Lr,ym(!0,Fn),b0(),fd();let E=j1(!v&&dt,_,g),A=null,R=!1;E&&(d||Me.ride)&&(A=Q1(Me.ride,d,E),E=A&&A.parts),Me.ride=null,Ul.clear(),Hc.clear(),nf.clear(),ln=J.width,sn=J.height,Jn=ge,E&&Dm(E,t,t>0?di:null,[ln,sn,ge,r,i,o],nf,_);let M=!1;A&&(R=d&&!(a&&a.used)&&ex(A,E),R?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)):$1(),M=(R||!!ut)&&QE(Me.fb,R?null:ut.fb,E,A),R=R&&M),lt=R?null:M?ut.fb:Me.fb;const F=M||!A;if(dd(t),Aa=!1,!E||!F)pd(t,r,i,o,!1,1,J.width,J.height,ge,!0),ci=Lr;else if(E.length){let S=!1;for(const D of E){for(let C=0;C<4;C++)se[C]=D[C];pd(t,r,i,o,!0,1,J.width,J.height,ge,!0),S=S||Lr}ci=S}if(R)Me.ride=A;else if(M){const S=Me;Me=ut,ut=S}return af=!1,Ul.clear(),Hc.clear(),nf.clear(),ym(!E||!F,Fn),b0(),dt=!ci,lt=null,R?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),fd()):(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,Me.fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.blitFramebuffer(0,0,Me.w,Me.h,0,0,Me.w,Me.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,null),fd())}function ET(e,t,r,i,o){if(Hs=Vb(),ST())return Hs=!1,Em(),b0(),um(),"quiet";const a=t*P;if(c.length<a+P&&(c=new Float32Array(a*2+P)),typeof e.subarray=="function")c.set(e.subarray(0,a),0);else for(let l=0;l<a;l++)c[l]=e[l];return Mx(c,t),c.fill(0,a,a+P),c[a]=-16,c[a+1]=-16,c[a+2]=gr+32,c[a+3]=Yt+32,c[a+8]=r,c[a+9]=i,c[a+10]=o,c[a+11]=1,c[a+16]=-1e9,c[a+17]=-1e9,c[a+18]=1e9,c[a+19]=1e9,dn++,sr=-1,Io=t,Vs=r,Ys=i,js=o,un=!0,Ih(!1)?(um(),"presented"):"deferred"}function Bh(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const i=r.getContext("2d");if(!i)return;const o=i.createImageData(t.w,t.h);o.data.set(t.px),i.putImageData(o,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function yT(e){if(e){if(mt.kind==="webgpu"&&typeof mt.readCanvasRgbaAsync=="function"){const t=zt,r=Q;mt.readCanvasRgbaAsync().then(i=>{!i||zt!==t||X||r!==0&&(!le[r]||le[r].closed)||Bh(e,i)}).catch(()=>{});return}Bh(e,mt.readCanvasRgba())}}function TT(){if(Wn===null)return;const e=Wn;Wn=null,yT(e)}const vf=new Map;let Ur=new Float32Array(0),yr=0,ji=0;const Xb=8,Zr=new Float32Array(20*Xb);function Oh(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function Wb(e,t,r){const i=e[t+16],o=e[t+17],a=e[t+18],l=e[t+19];if(a<i||l<o)return!0;const s=e[t],f=e[t+1],u=e[t+2],d=e[t+3],p=s+u,h=f+d;let m=Math.max(Math.min(s,p)-r,i-2),g=Math.max(Math.min(f,h)-r,o-2),_=Math.min(Math.max(s,p)+r,Math.max(i,a)+2),v=Math.min(Math.max(f,h)+r,Math.max(o,l)+2);if(_<m||v<g)return!0;if(e[t+24]>0||e[t+25]>0||e[t+26]>0||e[t+27]>0){const x=e[t+60],y=e[t+61],w=e[t+62],E=e[t+63];if(m=Math.max(m,x-2),g=Math.max(g,y-2),_=Math.min(_,Math.max(x,w)+2),v=Math.min(v,Math.max(y,E)+2),_<m||v<g)return!0}if(e[t+44]>0||e[t+45]>0||e[t+46]>0||e[t+47]>0){const x=e[t+40],y=e[t+41],w=e[t+42],E=e[t+43];if(m=Math.max(m,x-2),g=Math.max(g,y-2),_=Math.min(_,Math.max(x,w)+2),v=Math.min(v,Math.max(y,E)+2),_<m||v<g)return!0}return!1}function RT(e){if(e.heads){e.allCullable=0,e.allUnclipped=0;return}const t=e.a,r=e.masks,i=e.n;let o=1/0,a=1/0,l=-1/0,s=-1/0,f=1;for(let u=0;u<i;u++){const d=u*P,p=Oh(t,d);if(p<0||!Number.isFinite(p)){e.allCullable=0,e.allUnclipped=0;return}const h=t[d],m=t[d+1],g=t[d+2],_=t[d+3],v=t[d+16],x=t[d+17],y=t[d+18],w=t[d+19];if(!Number.isFinite(h)||!Number.isFinite(m)||!Number.isFinite(g)||!Number.isFinite(_)||!Number.isFinite(v)||!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(w)){e.allCullable=0,e.allUnclipped=0;return}const E=h+g,A=m+_,R=Math.min(h,E)-p,M=Math.max(h,E)+p,F=Math.min(m,A)-p,S=Math.max(m,A)+p;if(R<o&&(o=R),M>l&&(l=M),F<a&&(a=F),S>s&&(s=S),f){const D=!(t[d+24]>0||t[d+25]>0||t[d+26]>0||t[d+27]>0)&&!(t[d+44]>0||t[d+45]>0||t[d+46]>0||t[d+47]>0),C=r[u]&15,K=C===15?v<=R&&y>=M&&x<=F&&w>=S:C===0&&v<=-1e5&&y>=1e5&&x<=-1e5&&w>=1e5;(!D||!K)&&(f=0)}}e.minX=o,e.minY=a,e.maxX=l,e.maxY=s,e.allCullable=1,e.allUnclipped=f&&o>=-1e5&&l<=1e5&&a>=-1e5&&s<=1e5?1:0}function AT(e){const t=e.a,r=e.n,i=new Uint32Array(t.buffer,t.byteOffset,r*P);for(let o=0;o<r;o++){const a=o*P;if(Math.round(t[a+5])===8)return 0;const l=Oh(t,a);if(l>=0&&Wb(t,a,l))return 0;for(let s=a,f=a+P;s<f;s++){const u=i[s];if(u===2147483648||(u&2147483647)>2139095040)return 0}}return 1}b.groupSet=(e,t,r,i)=>{if(e<=0)return;if(!(i>0)||t.length<i*P||r.length<i){vf.delete(e);return}const o=new Float32Array(i*P),a=new Int32Array(i);o.set(t.length===o.length?t:t.subarray(0,o.length));for(let s=0;s<i;s++)a[s]=r[s];let l=!1;for(let s=0;s<i;s++)if(o[s*P+5]===13){l=!0;break}vf.set(e,{owner:Q,a:o,masks:a,n:i,heads:l,allCullable:-1,allUnclipped:0,minX:0,minY:0,maxX:0,maxY:0,copy:-1})};function qb(e,t,r,i,o,a){e[t+16]<r&&(e[t+16]=r),e[t+17]<i&&(e[t+17]=i),e[t+18]>o&&(e[t+18]=o),e[t+19]>a&&(e[t+19]=a)}function Kb(e,t,r,i,o,a,l,s,f,u,d){const p=ji?-1:Oh(e,t);if(p>=0&&d){const g=e[t],_=e[t+1],v=e[t+2],x=e[t+3];if(s<a||f<l||Math.max(g,g+v)+i+p<a-2||Math.min(g,g+v)+i-p>s+2||Math.max(_,_+x)+o+p<l-2||Math.min(_,_+x)+o-p>f+2)return}const h=yr*P,m=Ur;m.set(e.subarray(t,t+P),h),u&&(m[h]+=i,m[h+1]+=o,r!==0&&(r&15&&(r&1&&(m[h+16]+=i),r&2&&(m[h+17]+=o),r&4&&(m[h+18]+=i),r&8&&(m[h+19]+=o)),r&240&&(r&16&&(m[h+40]+=i),r&32&&(m[h+41]+=o),r&64&&(m[h+42]+=i),r&128&&(m[h+43]+=o)),r&245760&&(r&16384&&(m[h+60]+=i),r&32768&&(m[h+61]+=o),r&65536&&(m[h+62]+=i),r&131072&&(m[h+63]+=o))),p<0&&m[h+5]===17?(m[h+32]+=i,m[h+33]+=o,m[h+34]+=i,m[h+35]+=o,m[h+36]+=i,m[h+37]+=o,m[h+38]+=i,m[h+39]+=o):r&7936&&(r&256&&(m[h+33]+=i,m[h+34]+=o),r&512&&(m[h+52]+=o),r&1024&&(m[h+54]+=o),r&2048&&(m[h+56]+=i),r&4096&&(m[h+58]+=i)),d&&qb(m,h,a,l,s,f)),!(p>=0&&Wb(m,h,p))&&(yr++,ji?ji--:Math.round(m[h+5])===8&&(ji=Math.max(0,Math.trunc(Math.fround(m[h+12]+.5)))))}function Hb(e,t,r,i){const o=Math.min(r,Math.max(1,e[t+14]|0)),a=i<Xb&&vf.get(e[t+12]|0),l=e[t+13]|0;let s=0;if(a&&a.owner===Q&&(a.heads||l>=0&&l<=a.n-o)){const u=e[t],d=e[t+1],p=e[t+16],h=e[t+17],m=e[t+18],g=e[t+19],_=!!(p||h||m||g);if(!a.heads&&!ji){if((!i&&e[t+11]>=1||_)&&(a.allCullable<0&&RT(a),a.allCullable)){if(!i&&e[t+11]>=1)return o;if(_){if(m<p||g<h||a.maxX<=1e8&&a.minX>=-1e8&&a.maxY<=1e8&&a.minY>=-1e8&&u>=-1e8&&u<=1e8&&d>=-1e8&&d<=1e8&&(a.maxX+u<p-2.0001||a.minX+u>m+2.0001||a.maxY+d<h-2.0001||a.minY+d>g+2.0001))return o;if(a.allUnclipped&&a.minX+u>=p&&a.maxX+u<=m&&a.minY+d>=h&&a.maxY+d<=g&&a.minX+u>=-1e5&&a.maxX+u<=1e5&&a.minY+d>=-1e5&&a.maxY+d<=1e5){const y=yr*P,w=Ur,E=a.masks;w.set(l===0&&o===a.n?a.a:a.a.subarray(l*P,(l+o)*P),y);for(let A=0;A<o;A++){const R=y+A*P,M=E[l+A];w[R]+=u,w[R+1]+=d,M!==0&&(M&15&&(w[R+16]+=u,w[R+17]+=d,w[R+18]+=u,w[R+19]+=d),M&240&&(M&16&&(w[R+40]+=u),M&32&&(w[R+41]+=d),M&64&&(w[R+42]+=u),M&128&&(w[R+43]+=d)),M&245760&&(M&16384&&(w[R+60]+=u),M&32768&&(w[R+61]+=d),M&65536&&(w[R+62]+=u),M&131072&&(w[R+63]+=d)),M&7936&&(M&256&&(w[R+33]+=u,w[R+34]+=d),M&512&&(w[R+52]+=d),M&1024&&(w[R+54]+=d),M&2048&&(w[R+56]+=u),M&4096&&(w[R+58]+=u))),w[R+16]<p&&(w[R+16]=p),w[R+17]<h&&(w[R+17]=h),w[R+18]>m&&(w[R+18]=m),w[R+19]>g&&(w[R+19]=g)}return yr+=o,o}}}if(!_&&u===0&&d===0&&(a.copy<0&&(a.copy=AT(a)),a.copy))return Ur.set(l===0&&o===a.n?a.a:a.a.subarray(l*P,(l+o)*P),yr*P),yr+=o,o}const v=a.a,x=a.masks;for(let y=a.heads?0:l;y<a.n&&s<o;y++){const w=y*P;if(v[w+5]!==13){Kb(v,w,x[y],u,d,p,h,m,g,!0,_),s++;continue}const E=i*20;Zr.set(v.subarray(w,w+20),E),Zr[E]+=u,Zr[E+1]+=d,Zr[E+15]+=e[t+15],_&&(Zr[E+16]||Zr[E+17]||Zr[E+18]||Zr[E+19]?qb(Zr,E,p,h,m,g):(Zr[E+16]=p,Zr[E+17]=h,Zr[E+18]=m,Zr[E+19]=g)),s+=Hb(Zr,E,o-s,i+1)}}const f=Math.min(o-s,ji);return f&&(Ur.fill(0,yr*P,(yr+f)*P),yr+=f,ji-=f),o}function MT(e,t){const r=Ur,i=1-t;let o=0;for(let a=e;a<yr;a++){const l=a*P,s=r[l+5];if(s===14){o++;continue}s===15&&(o=Math.max(0,o-1)),!o&&(r[l+11]*=i,s===0||s===16?r[l+15]*=i:(s===1&&r[l+4]>.5||s===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=i))}}function Gh(e,t){let r=0;for(;r<t&&e[r*P+5]!==13;)r++;if(r>=t)return!1;Ur.length<t*P&&(Ur=new Float32Array(2*t*P)),yr=ji=0;for(let i=0;i<t;){const o=i*P;if(e[o+5]!==13)Kb(e,o,0,0,0,0,0,0,0,!1,!1),i++;else{const a=yr;i+=Hb(e,o,t-i,0),e[o+11]&&MT(a,e[o+11])}}return!0}b.present=(e,t,r,i,o)=>{!(ar&&mt.canPresentQuiet?.())&&Gh(e,t)&&(e=Ur,t=yr);const a=mt.present(e,t,r,i,o);return a==="deferred"&&Q===0&&(yp=!0),Wn!==null&&a==="presented"&&TT(),a};function Vb(){return ar&&!Di&&!pt&&!Qr&&$t.length===0&&!ci&&!!Me&&dt&&Me.w===J.width&&Me.h===J.height}function Yb(){return Vb()&&!No&&!md()&&et<0&&!Dr&&Wn===null}function ST(){return Yb()?(ar=!1,!0):!1}let sr=-1;function dd(e){if(sr===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>Ui&&(console.warn("invar: instances past "+Ui*64+" not drawn: "+t),r=Ui),!$n||r>xs){let l=xs||16;for(;l<r;)l*=2;l>Ui&&(l=r),$n&&n.deleteTexture($n),$n=S1(c_,l),xs=l}n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,$n);const i=Math.min(t,r*64),o=i>>6,a=i&63;o>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,c_,o,n.RGBA,n.FLOAT,c,0),a>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,o,a*16,1,n.RGBA,n.FLOAT,c,o*64*P),n.activeTexture(n.TEXTURE0),sr=e}function jb(e,t){let r=0,i=0,o=0;for(let a=e;a<t;){if(Math.round(c[a*P+5])===8){a+=1+R0(a,t);continue}const l=c[a*P+20]|0;let s=a+1;if(l<0){for(;s<t&&(c[s*P+20]|0)===l;)s++;if(l!==o){o=l;const f=Ye&&!of&&nf.get(a),u=f&&f.end===s?f.m:Ll(a,s,t);u&&(!Ye||!Nm(u,0))&&(u.w>r&&(r=u.w),u.h>i&&(i=u.h))}}a=s}(r>Mo||i>So)&&(X1(r,i),zi())}function pd(e,t,r,i,o,a=1,l=J.width,s=J.height,f=ge,u=!1){const d=m0;m0=!!u&&a<.999;try{Pr.clear();const p=e*P;k0=b.env("INVAR_STRIPS")!=="0",Yc=b.env("INVAR_FAST_RECT")!=="0",Lr=!1,Ye=o;const h=lt,m=Ye,g=se[0],_=se[1],v=se[2],x=se[3];ln=l,sn=s,Jn=f,n.bindFramebuffer(n.FRAMEBUFFER,lt),n.viewport(0,0,l,s),o?(n.enable(n.SCISSOR_TEST),n.scissor(se[0],se[1],se[2],se[3])):n.disable(n.SCISSOR_TEST);let y=0;if(e&&a===1&&Yc&&l<=4096&&s<=4096&&Number.isInteger(f)&&f>=1&&f<=4&&c[0]===0&&c[1]===0&&c[2]*f===l&&c[3]*f===s&&c[11]===1&&(c[8]===0||c[8]===1)&&(c[9]===0||c[9]===1)&&(c[10]===0||c[10]===1)&&Bm(0,l/f,s/f,c[8],c[9],c[10]))for(n.clearColor(c[8],c[9],c[10],1),y=1;y<e&&jc(y);){const G=y*P;if(c[G+8]!==c[8]||c[G+9]!==c[9]||c[G+10]!==c[10]||c[G+11]!==1)break;y++}else n.clearColor(t,r,i,a);if(n.clear(n.COLOR_BUFFER_BIT),e===0){o&&(n.disable(n.SCISSOR_TEST),Ye=!1);return}const w=rm(e,f),E=_l(16,aa,w),A=_l(1,gp,w);vt=null,jt.fill(0),Tt.fill(0),Nc.fill(0),Ic=0,Ni=0,kn=0,wm(),n.bindVertexArray(ho),sr!==e&&dd(e),zi();let R=e;for(;R>0&&Math.round(c[(R-1)*P+5])===12;)R--;af||F0(e,l/f,s/f,f);const M=e>0?di:null,F=new Map;M0.clear();let S=0,D=!1,C=!1,K=-1;if(!y&&a>=1&&f>0){const G=l/f,H=s/f;for(;y<R&&Bm(y,G,H,t,r,i);)y++}const L=[];let N=0;const I=Gs,q=2/(f>0?f:1),z=o?[se[0]/f-q,(s-(se[1]+se[3]))/f-q,(se[0]+se[2])/f+q,(s-se[1])/f+q]:null;let W=null;for(;y<e;){const G=c[y*P+20]|0,H=Math.round(c[y*P+5]);if(H===12){y++;continue}if(Fm(H)&&(S=0),H===14){if(L.length>=p0){N++,y++;continue}const ne=y*P,te=Math.abs(c[ne+7]),Y=te<=0&&c[ne+6]>.5;if(Y&&y+1<e&&Math.round(c[ne+P+5])===15){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Fe),y+=2;continue}const[re,de,ye,Le]=A0(c,ne,te,f,l,s),_e=ye-re,be=Le-de,T=s-(de+be);if(_e<=0||be<=0||!Y&&te<=0){L.push({px0:re,py0:de,pb0:T,w:_e,h:be,sigma:Y?-1:te,active:!1}),y++;continue}if(o&&L.length===0&&(ye+2<=se[0]||re>=se[0]+se[2]+2||T+be+2<=se[1]||T>=se[1]+se[3]+2)){const Ge=R1(y,e,!0);if(Ge>=0){!Y&&(!Ne||_e>li||be>si)&&(n.activeTexture(n.TEXTURE2),Cc(_e,be),zi()),y=Ge+1;continue}}const k=L.length,ie={px0:re,py0:de,pb0:T,w:_e,h:be,sigma:Y?-1:te,active:!0};if(!k&&!Y&&te>0&&Number.isFinite(te)&&_e>0&&be>0){const Ge=R1(y,e);if(ie.bits=A1(y,Ge),ie.bits&&AE(ie,l,s,f)){ie.cachedLevel=Fr.k,L.push(ie),y=Ge;continue}}const U=k===0&&!Y&&re===0&&T===0&&RE(y,e);let oe=k===0&&!Y&&re===0&&T>0&&!!ie.bits&&!ya&&!wa&&!Ea&&!El&&!yl&&c[ne+5]===14;if(oe){const Ge=y+1+ie.bits.length/P;oe=c[Ge*P+5]===15;for(let wt=y+1;oe&&wt<Ge;wt++){const qe=wt*P;oe=c[qe+5]===0&&c[qe+6]===0&&c[qe+21]===0&&c[qe+22]===0&&!(M&&M[wt])&&c[qe+53]===0&&c[qe+55]===0&&c[qe+57]===0&&c[qe+59]===0}}const xe=U||oe;if(xe?Cc(_e,be):ME(k,l,s),k===0&&y+1<e&&c[ne+5]===14&&c[ne+P+5]===15&&c[ne+7]>0&&Number.isFinite(te)&&T1(ne)&&T1(ne+P)){Cc(_e,be),zi(),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Fe),y+=2;continue}!C&&K>=0&&(jb(K,e),C=!0),ie.direct=xe,L.push(ie),xe&&(Fr=null),lt=xe?Ne[0].fb:$r[k],Ye=!0,se[0]=re,se[1]=T,se[2]=_e,se[3]=be,n.bindFramebuffer(n.FRAMEBUFFER,lt),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),zi(),y++;continue}if(H===15){if(N>0){N--,y++;continue}if(L.length===0){y++;continue}const ne=L.pop();if(!ne.active){y++;continue}const te=L.length,Y=ne.sigma<0;let re=ne.cachedLevel??0;if(!Y&&ne.cachedLevel===void 0){Fr=null,ne.direct||Cc(ne.w,ne.h);const ye=Us(ne.sigma*f,3,!1);re=ye.k;const Le=ye.sg,_e=[ne.w,0,0,0],be=[ne.h,0,0,0];for(let k=1;k<=3;k++)_e[k]=_e[k-1]+1>>1,be[k]=be[k-1]+1>>1;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),ne.direct||(n.bindFramebuffer(n.FRAMEBUFFER,Ne[0].fb),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.READ_FRAMEBUFFER,$r[te]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne[0].fb),n.blitFramebuffer(ne.px0,ne.pb0,ne.px0+ne.w,ne.pb0+ne.h,0,0,ne.w,ne.h,n.COLOR_BUFFER_BIT,n.NEAREST));let T=!0;for(let k=1;k<=re&&T;k++)T=at(Ne[k-1],_e[k-1],be[k-1],Ne[k],_e[k],be[k],1,0,0,0,!0);if(T&&Le>.3){const k=L1(re);T=at(Ne[re],_e[re],be[re],k,_e[re],be[re],2,Le,1,0,!0)&&at(k,_e[re],be[re],Ne[re],_e[re],be[re],2,Le,0,1,!0)}T?ne.bits&&Ne[re]?.t&&!Wc()&&(Fr={...ne,tw:l,th:s,sc:f,blPyW:li,blPyH:si,k:re,gamutP3:nt?1:0,bits:ne.bits.slice()}):re=0}let de=L.length-1;for(;de>=0&&!L[de].active;)de--;if(de>=0){const ye=L[de];lt=$r[de],Ye=!0,se[0]=ye.px0,se[1]=ye.pb0,se[2]=ye.w,se[3]=ye.h}else lt=h,Ye=m,se[0]=g,se[1]=_,se[2]=v,se[3]=x;if(zi(),ft.set(c.subarray(y*P,(y+1)*P)),ft[0]=ne.px0/f,ft[1]=ne.py0/f,ft[2]=ne.w/f,ft[3]=ne.h/f,ft[4]=0,ft[5]=4,ft[6]=0,ft[7]=0,ft[8]=1,ft[9]=1,ft[10]=1,Y)ft[12]=ne.px0/l,ft[13]=(ne.pb0+ne.h)/s,ft[14]=ne.w/l,ft[15]=-ne.h/s;else{const ye=1<<re,Le=Ne[re].w,_e=Ne[re].h;ft[12]=0,ft[13]=ne.h/(ye*_e),ft[14]=ne.w/(ye*Le),ft[15]=-ne.h/(ye*_e)}ft[20]=ft[21]=ft[22]=ft[23]=0,ft.fill(0,32,40),Bs(4),Gg(nt?1:0),dm(1),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Y?An[te]:Ne[re].t),D1(ft),n.drawArraysInstanced(n.TRIANGLES,0,6,1),n.bindTexture(n.TEXTURE_2D,$n||Fe),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Fe),y++;continue}if(H===8){let ne=Math.round(c[y*P+12]);ne<0&&(ne=0),y+1+ne>e&&(ne=e-y-1);const te=y*P;if(ne<=0||c[te+11]<=.001||c[te+2]<=0||c[te+3]<=0){y+=1+ne;continue}Aa=!0;const Y=ki(),re=Math.max(c[te+7],0),de=Math.max(c[te+14],0),ye=re*3+de+4;let Le=c[te],_e=c[te+1],be=c[te]+c[te+2],T=c[te+1]+c[te+3],k=1e9,ie=1e9,U=-1e9,oe=-1e9,xe=!1,Ge=!1;for(let $e=y+1;$e<y+1+ne;$e++){const Pe=$e*P,ms=Math.round(c[Pe+5]);if(ms===12||c[Pe+2]<=0||c[Pe+3]<=0)continue;ms!==17&&c[Pe+32]!==0&&(xe=!0);const ia=ms===0&&c[Pe+23]<-.5&&c[Pe+21]===0&&c[Pe+22]===0,al=ms===2?Math.abs(c[Pe+7])*3+(c[Pe+20]<=-2.5?14:2):ia?c[Pe+23]<=-2.5?14:9:1,hs=c[Pe]-al,ll=c[Pe+1]-al,gt=c[Pe]+c[Pe+2]+al,cp=c[Pe+1]+c[Pe+3]+al;hs<Le&&(Le=hs),ll<_e&&(_e=ll),gt>be&&(be=gt),cp>T&&(T=cp),hs<k&&(k=hs),ll<ie&&(ie=ll),gt>U&&(U=gt),cp>oe&&(oe=cp),Ge=!0}if(!Ge){y+=1+ne;continue}let wt=c[te]-ye,qe=c[te+1]-ye,St=c[te]+c[te+2]+ye,fo=c[te+1]+c[te+3]+ye;if(!xe&&c[te+32]===0){const $e=re*3+2;if(wt=Math.max(wt,k-$e),qe=Math.max(qe,ie-$e),St=Math.min(St,U+$e),fo=Math.min(fo,oe+$e),St<=wt||fo<=qe){y+=1+ne;continue}}else wt=Le-ye,qe=_e-ye,St=be+ye,fo=T+ye;const Xr=Math.floor(wt*Y)/Y,co=Math.floor(qe*Y)/Y,Ht=Math.min(Math.max(1,Math.ceil((St-Xr)*Y)),Math.max(Zn(),2048)),Zt=Math.min(Math.max(1,Math.ceil((fo-co)*Y)),Math.max(ei(),2048));if(z&&!L.length&&!Cl(W||(W=Kc(rf(e))),y,z)){for(let $e=y+1;$e<=y+ne;$e++){const Pe=c[$e*P+20]|0;Pe>0&&Pe<=It&&!ht.get(Pe)?.tex&&(Lr=!0)}(!Lt||Ht>oi||Zt>ai)&&(n.activeTexture(n.TEXTURE2),W1(Ht,Zt),zi()),y+=1+ne;continue}W1(Ht,Zt);const il=vt;n.bindFramebuffer(n.FRAMEBUFFER,Lt[0].fb),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Fe),n.viewport(0,0,Ht,Zt),n.enable(n.SCISSOR_TEST),n.scissor(0,0,Ht,Zt),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),El=Xr,yl=co,wa=Ht/Y,Ea=Zt/Y,ya=Zt,Et++;let Wr=y+1,tc=y+1+ne;for(;Wr<tc;){const $e=c[Wr*P+20]|0,Pe=Math.round(c[Wr*P+5]);if(Pe===5||Pe===6||Pe===8||Pe===9||Pe===12||Pe===14||Pe===15||$e<0){Wr++;continue}const ms=hl(Pe);let ia=Wr+1;for(;ia<tc&&(c[ia*P+20]|0)===$e;){const gt=Math.round(c[ia*P+5]);if(gt===5||gt===6||gt===8||gt===9||gt===12||gt===14||gt===15||(ms?gt!==Pe:hl(gt)))break;ia++}let al=Fe,hs=1,ll=null;if($e>It){const gt=Sa($e);if(!gt||!gt.tex){Wr=ia;continue}al=gt.tex,ll=gt}else if($e>0){const gt=ht.get($e);gt&&gt.tex?(al=gt.tex,hs=gt.mips||1,ll=gt):Lr=!0}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,al),Bs(ms?Pe:xn),Gg(xv($e,ll)),dm(hs),Wi(Wr,ia-Wr),Wr=ia}const Rt=[Ht,Ht+1>>1,(Ht+1>>1)+1>>1],uo=[Zt,Zt+1>>1,(Zt+1>>1)+1>>1],Vn=re*Y;let{k:At,sg:rc}=Us(Vn,2,!0);if(Vn>.25){n.disable(n.BLEND),Gc();let $e=!0;for(let Pe=1;Pe<=At&&$e;Pe++)$e=at(Lt[Pe-1],Rt[Pe-1],uo[Pe-1],Lt[Pe],Rt[Pe],uo[Pe],1,0,0,0);$e&&rc>.3&&($e=at(Lt[At],Rt[At],uo[At],Lt[3],Rt[At],uo[At],2,rc,1,0)&&at(Lt[3],Rt[At],uo[At],Lt[At],Rt[At],uo[At],2,rc,0,1)),$e||(At=0)}else At=0;El=0,yl=0,wa=0,Ea=0,ya=0,vt=Lt[At].t;const ds=Lt[At].w,ps=Lt[At].h,ol=1<<At;jt[0]=Y/ol/ds,jt[1]=-Y/ol/ps,jt[2]=-(Xr*Y)/ol/ds,jt[3]=(Zt+co*Y)/ol/ps,Tt[0]=.5/ds,Tt[1]=.5/ps,Tt[2]=(Rt[At]-.5)/ds,Tt[3]=(uo[At]-.5)/ps,zi(),Bs(8),Wi(y,1),vt=il,n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Fe),y+=1+ne;continue}const $=H===9,fe=G>=0&&H!==6&&hl(H),ae=G===0&&H===0&&jc(y)&&f1(),pe=G===0&&!ae,ve=pe?tm(H,y*P):H;let we=ve;pe&&(ve===16||ve===1)&&Fc(y*P,f)&&(we=ve===16?E:A);const ee=M&&G>=0?M[y]:0;let O=y+1;for(;O<e&&(c[O*P+20]|0)===G;){const ne=Math.round(c[O*P+5]);if(ne===8||ne===14||ne===15||ne===9!==$||(G<0||fe?ne!==H:!$&&hl(ne))||G===0&&H===0&&jc(O)!==ae||pe&&(H===0||H===11)&&tm(H,O*P)!==ve||G>=0&&(M?M[O]:0)!==ee)break;we!==ve&&!Fc(O*P,f)&&(we=ve),O++}if(G<0){const ne=G!==S;Aa=!0,K<0&&(K=y);const te=ne&&o&&!L.length&&nf.get(y);if(te&&te.end===O&&!Bo.has(G)&&Nm(te.m,2)){S=G,D=!1,y=O;continue}if(C||(C=!0,jb(K,e)),G!==S&&(D=ly(y,O,e,R,t,r,i,I,M),S=G,D&&L.length===0&&S0>=0&&Bo.has(G)&&(M0.add(S0),F.set(G,{bt:vt,map:Float32Array.from(jt),uvc:Float32Array.from(Tt)}))),D){L.length===0&&G1(y,O,Nc,Fn,ne);const Y=H===6&&c[y*P+23]>0,re=(de,ye,Le)=>{if(Le&&jr&&jr.u.u_through){const _e=Ni,be=jr.u.u_through;for(let T=0;T<ye;T++){const k=de+T;Ni=2,n.uniform1f(be,2),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),Wi(k,1),Ni=_e,n.uniform1f(be,_e),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),Wi(k,1)}return}Wi(de,ye)};if(H===6&&!Y){let de=y;for(;de<O;){const ye=o0(de*P);let Le=de+1;for(;Le<O&&o0(Le*P)===ye;)Le++;Bs(_l(ye,gs[ye],w)),re(de,Le-de,Ni>.5),de=Le}}else{const de=H===6?6:hl(H)?H:xn;Bs(de),re(y,Y?1:O-y,(H===6||H===5&&c[y*P+22]<-.5)&&Ni>.5)}}y=O;continue}const j=O;if(ae){for(;y<O&&c[y*P+11]===0;)y++;if(y===O)continue;for(;c[(O-1)*P+11]===0;)O--}if(Ye&&z&&L.length===0&&!$&&H!==17&&(G===0||G>It||ht.get(G)?.tex)){const ne=W||(W=Kc(rf(e)));let te=!1;for(let Y=y;Y<O;Y++)if(Cl(ne,Y,z)){te=!0;break}if(!te){y=j;continue}}let ce=!1,me=null,De=null,it=null;if(ee<0){const ne=F.get(ee);ne&&(me=vt,De=Float32Array.from(jt),it=Float32Array.from(Tt),vt=ne.bt,jt.set(ne.map),Tt.set(ne.uvc),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Fe),Et++,ce=!0)}const Oe=()=>{ce&&(vt=me,jt.set(De),Tt.set(it),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Fe),Et++)};ae?(_t=po,Wt(po),n.uniform2f(ac,l/f,s/f),n.uniform1f(lc,f),n.uniform1f(sc,s-d0()),n.uniform1i(fc,w1())):(pe&&fe&&(we=_l(we,gs[we],w)),Bs(fe?we:xn));const ot=$?null:Sa(G),xt=Q===0||G>Ia&&G<=Ee,Hn=!ot||!ot.tex?null:xt?ot.tex:JA(le[Q],G,ot);if(!$&&G>It&&!Hn){G>Ee&&(Lr=!0),Oe(),y=j;continue}if(!$&&G>0&&G<=It&&!Hn&&(Lr=!0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Hn||Fe),!ae){let ne;if(!$&&!xt&&G>0&&G<=Ia){const te=le[Q]&&le[Q].texs?le[Q].texs.get(G):null;te&&te.gamutP3!==void 0&&(ne=te.gamutP3)}Gg($?nt?1:0:xv(G,ot,ne)),dm(Hn&&G>0&&G<=It&&ot&&ot.mips?ot.mips:1)}$?(n.enable(n.BLEND),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),Wi(y,O-y),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA)):G===0?py(y,O,e):Wi(y,O-y),Oe(),y=j}M0.clear(),L.length>0&&(lt=h,Ye=m,se[0]=g,se[1]=_,se[2]=v,se[3]=x,n.bindFramebuffer(n.FRAMEBUFFER,lt)),(o||L.length>0)&&n.disable(n.SCISSOR_TEST),Ye=!1}finally{m0=d}}const ke=new Map,Ia=8388608,Vl=e=>e.kind===1||e.kind===6;function wf(e){e.inPicture&&!X&&he(e.wid,()=>{sr=yn=-1,pt=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&zr(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=e.via2d=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function cu(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!X&&!e.doc.hidden&&he(e.wid,()=>_0(e.wid)))}function md(){if(mu[Q].size)return!0;for(const e of ke.values())if(e.wid===Q&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function FT(e){const t=e.el,r=t.videoWidth,i=t.videoHeight;if(t.readyState<2||!r||!i||t.error||e.doc.hidden||e.videoDenied)return!1;const o=bt();if((o?e.wgpuView:e.tex&&e.context===n&&e.glGen===En)&&!e.videoDirty)return e.videoValid;try{if(o){if(!zv(e,t))return!1}else{if(!n||n.isContextLost()||r>Ui||i>Ui||(n.activeTexture(n.TEXTURE1),(!e.tex||e.context!==n||e.glGen!==En)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=n,e.glGen=En,e.tex=Jg(),!e.tex)))return!1;n.bindTexture(n.TEXTURE_2D,e.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.gamutP3=n.unpackColorSpace==="display-p3"?1:0}}catch(a){return a?.name==="SecurityError"&&(e.videoDenied=!0),!1}return Qi++,!0}function $b(e,t){if(uR(e),!ke.size)return t();ln=J.width,sn=J.height,Jn=ge;const r=rf(e),i=[],o=c;for(const a of ke.values())Vl(a)&&a.wid===Q&&(a.sampled=!1);for(let a=0;a<r.holesN;a++){const l=r.holes[a],s=l*P,f=ke.get(o[s+20]-Ia);if(!f||!Vl(f)||f.wid!==Q||f.clip.style.display==="none")continue;const u=Math.max(0,o[s],o[s+16]),d=Math.max(0,o[s+1],o[s+17]),p=Math.min(ln/ge,o[s]+o[s+2],o[s+18]),h=Math.min(sn/ge,o[s+1]+o[s+3],o[s+19]);if(!(p<=u||h<=d))for(const[m,g]of r.tidAt){if(g[0]<=l||r.kind[g[0]]!==5&&r.kind[g[0]]!==6)continue;const _=ox(r,m,e,ge,null);if(!_||p<=_[0]||u>=_[2]||h<=_[1]||d>=_[3])continue;const v=f.videoRect,x=!!f.inPicture;f.sampled=!0,f.videoRect=[u,d,p-u,h-d],f.inPicture=f.videoValid=FT(f),x!==f.inPicture&&(sr=yn=-1,f.inPicture||Qi++),ar&&!pt&&(x!==f.inPicture||f.inPicture&&f.videoDirty)&&($t.push(f.videoRect),v&&Qr&&$t.push(v)),f.videoDirty=f.doc.hidden,f.inPicture&&i.push(l);break}}for(const a of ke.values())if(!(a.wid!==Q||!a.videoRect||a.sampled)){if(a.inPicture&&(sr=yn=-1,Qi++),a.inPicture&&ar&&!pt){const[l,s,f,u]=a.videoRect;$t.push(a.videoRect),Qr&&$t.push([l+Fl/ge,s+kl/ge,f,u])}a.videoRect=null,a.inPicture=!1}if(!i.length)return t();for(const a of i)r.kind[a]=o[a*P+5]=4;try{return t()}finally{for(const a of i)o[a*P+5]=9,r.f32===o&&(r.kind[a]=9)}}function Qb(e,t,r){t.frameGen=0,t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null,t.frameStamp=null;const i=(a,l)=>{if(a!==t.frameGen)return;if(t.frameRequest=null,t.frameRaf=null,X||!ke.has(e)){t.frameGoing=!1;return}const s=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;s!==t.frameStamp&&(t.frameStamp=s,cu(t),LT(e,t)),fr(e),!X&&!r.paused&&!r.ended&&ke.has(e)?o():t.frameGoing=!1},o=()=>{if(X){t.frameGoing=!1;return}const a=t.frameGen;r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback((l,s)=>i(a,s)):t.frameRaf=requestAnimationFrame(()=>i(a))};r.addEventListener("playing",()=>{!X&&!t.frameGoing&&(t.frameGoing=!0,o())})}function Jb(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=e.frameStamp=null,e.frameGoing=!1,e.frameGen++}const kT=-5,uu=-6;function Zb(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function DT(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?kT:uu}const Ef=(e,t,r)=>!X&&ke.get(e)===t&&t.camGen===r;function hd(e){const t=e.stream;e.stream=null,e.lumaAsk=e.luma=null,Zb(t),Jb(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,wf(e)}function e2(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&he(e.wid||0,()=>b.viewPlace(e.id,...e.placed))}function du(e,t,r){hd(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,Vo(e,t,-1),fr(e)}function LT(e,t){const r=t.lumaAsk,i=t.el;if(!r||!t.stream||!Ef(e,t,r.gen)||!(i.readyState>=2))return;const o=i.videoWidth|0,a=i.videoHeight|0;if(o<=0||a<=0)return;const l=r.max>0?Math.min(1,r.max/Math.max(o,a)):1,s=Math.max(1,Math.round(o*l)),f=Math.max(1,Math.round(a*l));try{const u=t.lumaCanvas||(t.lumaCanvas=document.createElement("canvas"));u.width!==s&&(u.width=s),u.height!==f&&(u.height=f);const d=u.getContext("2d",{willReadFrequently:!0});if(!d)return;d.drawImage(i,0,0,s,f);const p=d.getImageData(0,0,s,f).data,h=new Uint8Array(s*f);for(let m=0,g=0;m<h.length;m++,g+=4)h[m]=77*p[g]+150*p[g+1]+29*p[g+2]>>8;t.luma={data:h,w:s,h:f}}catch{return}t.lumaAsk=null,b.requestFrame()}function t2(e,t){const r=++t.camGen;hd(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,e2(t),fr(e);const i=Vr.navigator||(typeof navigator<"u"?navigator:null),o=i?i.mediaDevices:null;if(Vr.isSecureContext===!1||!o||typeof o.getUserMedia!="function"){du(e,t,uu);return}const a=l=>{try{return Promise.resolve(o.getUserMedia(l))}catch(s){return Promise.reject(s)}};a({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if(Ef(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return a({video:!0,audio:!1});throw l}).then(l=>{if(!Ef(e,t,r)){Zb(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{Ef(e,t,r)&&t.stream===l&&du(e,t,uu)})}catch{}let s;try{s=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{s=void 0}t.mirrored=s==="user"?!0:s==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,e2(t),t.el.srcObject=l;const f=()=>{Ef(e,t,r)&&t.stream===l&&du(e,t,uu)};let u;try{u=t.el.play?.()}catch{f();return}u&&typeof u.catch=="function"&&u.catch(f),fr(e)},l=>{Ef(e,t,r)&&du(e,t,DT(l))})}let r2=0,PT=0,$i=null;function zh(){if(!$i){$i=Be.createElement("div"),$i.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",Be.body.insertBefore($i,Be.body.firstChild);const e=J||Be.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return $i}const CT=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),UT='<script>(function(P,S){"use strict";var s=P.postMessage.bind(P);window.invarHost={post:function(t){s({invarSaid:typeof t==="string"?t:S(t)},"*")}};addEventListener("message",function(e){if(e.source===P&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)})})(parent,String);<\/script>',Xh=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},n2=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of ke.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,Xh(t),b.requestFrame())};window.addEventListener("message",n2);const gd=e=>`${b.siteName||"mbui"}-preview-${e}`,NT=e=>e.startsWith(gd("")),Wh=(e,t)=>{e.said.push(JSON.stringify(t)),b.requestFrame()},_d=(e,t)=>{e.bridged!==!1&&Wh(e,{said:JSON.stringify(t)})},IT=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},BT=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),OT=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),Wh(e,{gone:t.id})):t.type==="socket"?_d(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?_d(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?_d(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&_d(e,{p:"sendBinary",sid:t.sid,b64:IT(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),Wh(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},Yl=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},xd=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:gd("nav"),action:t,path:r},e.origin)},i2=e=>{if(!(typeof e.data?.type!="string"||!NT(e.data.type)))for(const t of ke.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(gd("").length);if(r==="ready"&&!t.port){const{port1:i,port2:o}=new MessageChannel;t.port=i,i.onmessage=a=>OT(t,a.data),e.source.postMessage({type:gd("port"),streams:!0},t.origin,[o])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},b.requestFrame())}};window.addEventListener("message",i2);let Ho=null,bi=[];const GT=e=>e.kind===3&&e.seen&&e.touch!=="through",qh=()=>{if(!J||!Kf)return;const e=[...ke.values()].filter(r=>(r.wid||0)===Q&&GT(r));J.style.pointerEvents=e.length?"none":"",e.length&&!Ho&&(Ho=Be.createElement("div"),Ho.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",Be.body.insertBefore(Ho,zh()),Kf(Ho));const t=e.flatMap(r=>r.covers);for(;bi.length>t.length;)bi.pop().remove();t.forEach(([r,i,o,a],l)=>{bi[l]||(bi[l]=Be.createElement("div"),bi[l].style.cssText="position:fixed;z-index:2;touch-action:none",Be.body.appendChild(bi[l]),Kf(bi[l])),Object.assign(bi[l].style,{left:r+"px",top:i+"px",width:o-r+"px",height:a-i+"px"})})},bd=e=>{(e===0||lo(e))&&he(e,qh)};b.viewSiteNext=e=>{const t=ke.get(e);return t&&t.said&&t.said.length?t.said.shift():""},b.viewSiteBody=(e,t)=>{const r=ke.get(e),i=r&&r.bodies&&r.bodies.get(t);return i&&r.bodies.delete(t),i||new Uint8Array(0)},b.viewSiteHead=(e,t,r,i)=>{const o=ke.get(e);!o||o.kind!==3||Yl(o,{id:t,head:{status:r,headers:JSON.parse(i)}})},b.viewSiteChunk=(e,t,r)=>{const i=ke.get(e);if(!i||i.kind!==3)return;const o=new Uint8Array(r);Yl(i,{id:t,chunk:o},[o.buffer])},b.viewSiteEnd=(e,t,r)=>{const i=ke.get(e);!i||i.kind!==3||Yl(i,r?{id:t,error:r}:{id:t,end:!0})},b.viewSiteState=e=>{const t=ke.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},b.viewSiteLoad=(e,t)=>{const r=ke.get(e);r&&r.kind===3&&xd(r,"go",t)},b.viewTell=(e,t,r)=>{const i=ke.get(e);if(i&&t===5){i.clip.style.zIndex=String(++r2);return}if(i&&i.kind===3){if(t===2)i.touch=r.split(" ")[0],i.el.style.pointerEvents=i.touch==="through"?"none":"auto",bd(i.wid||0);else if(t===4){const o=r?r.split(" ").map(Number):[];i.covers=[];for(let a=0;a+3<o.length;a+=4)i.covers.push(o.slice(a,a+4));bd(i.wid||0)}else if(t===7){const[o,a,l,s,f]=JSON.parse(r);if(a==="open")Yl(i,{type:"socket-open",sid:o,protocol:l});else if(a==="text")Yl(i,{type:"socket-message",sid:o,text:l});else if(a==="binary"){const u=BT(l);Yl(i,{type:"socket-message",sid:o,binary:u},[u.buffer])}else a==="close"&&Yl(i,{type:"socket-close",sid:o,code:l,reason:s,failed:f})}return}!i||i.kind!==2||t===1&&(i.scripts.push(r),Xh(i))};const Vo=(e,t,r)=>{t.ready||!ke.has(e)||(t.ready=!0,tt(K_,e,r))};b.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==4&&e!==6&&e!==7&&!(e===3&&b.siteFrame))return 0;if(e===7){const f=t.indexOf(`
`),u=f<0?"":t.slice(0,f);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(u)?null:JSON.parse(u)}catch{d=null}if(d===null||typeof d!="object"||Array.isArray(d)||!Object.keys(d).every(p=>p==="media_needs_tap")||"media_needs_tap"in d&&typeof d.media_needs_tap!="boolean")return 0;t=t.slice(f+1),e=2}if(e===6&&t!=="front"&&t!=="back")return 0;let r=null;if(e===4){const f=Number(t);if(!Number.isInteger(f)||f<=0||(r=He.get(f),!r||r.closed||r.videoBinding||r.layerView))return 0}let i=!0;if(e===3&&t.indexOf(`
`)>=0){const f=t.indexOf(`
`),u=t.slice(f+1);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(u)?null:JSON.parse(u)}catch{d=null}const p=d!==null&&typeof d=="object"&&!Array.isArray(d)&&Object.keys(d).every(h=>h==="media_ask"||h==="bridged")&&(!("media_ask"in d)||typeof d.media_ask=="boolean")&&(!("bridged"in d)||typeof d.bridged=="boolean");if(p&&d.bridged===!1&&(i=!1),t=t.slice(0,f),!p||/[\r\u0000]/.test(t))return 0}const o=++PT,a=f=>(Be||document).createElement(f),l=a("div");l.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===4||e===6?"#000":"#fff");const s={kind:e,clip:l,wid:Q,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(CT(s),e===1){const f=a("video");f.playsInline=!0;for(const u of["loadeddata","seeked","emptied","error","resize"])f.addEventListener(u,()=>cu(s));f.style.cssText="position:absolute;object-fit:fill",f.addEventListener("loadedmetadata",()=>{s.state=1,s.info[0]=f.duration*1e3,s.info[3]=f.videoWidth,s.info[4]=f.videoHeight,fr(o)}),f.addEventListener("loadeddata",()=>{s.info[6]=1,Vo(o,s,1),fr(o)}),f.addEventListener("error",()=>{s.state<0||(s.state=f.error?.code===4||f.error?.code===3?-4:-1,Vo(o,s,-1),fr(o))});for(const u of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])f.addEventListener(u,()=>fr(o));f.addEventListener("seeked",()=>{if(s.pendingSeek!==null){const u=s.pendingSeek;s.pendingSeek=null;const d=Math.max(0,u.ms/1e3);u.near&&typeof f.fastSeek=="function"?f.fastSeek(d):f.currentTime=d}fr(o)}),Qb(o,s,f),s.el=f,s.type=t,s.scrubbing=!1,s.pendingSeek=null,s.ask=u=>{const d={id:++s.nextRead,offset:u,length:4194304};s.reads.push(d),s.waiting.set(d.id,d),s.ready||tt(K_,o,0),b.requestFrame()},s.ask(0)}else if(e===4){const f=a("canvas");f.style.cssText="position:absolute;pointer-events:none",s.el=f,s.streamId=r.id,s.state=1,s.info[6]=1,s.ctx2d=null,s.gl2=null,s.gl2Res=null,s.wgpuCtx=null,s.wgpuDeviceGen=0,s.wgpuColorSpace=null,s.drawnGen=-1,s.pointerEl=null,s.pointerUrl=null,s.closed=!1,v2(s,f),r.layerView=s,r.shown&&Mf(r,s)}else if(e===6){const f=a("video");f.muted=!0,f.playsInline=!0,f.autoplay=!0,f.setAttribute("muted",""),f.setAttribute("playsinline",""),f.style.cssText="position:absolute;object-fit:cover";for(const p of["loadeddata","emptied","resize"])f.addEventListener(p,()=>cu(s));s.id=o,f.addEventListener("error",()=>{s.stream&&ke.get(o)===s&&du(o,s,uu)});const u=()=>{!s.stream||!f.videoWidth||!f.videoHeight||(s.info[3]=f.videoWidth,s.info[4]=f.videoHeight,fr(o))};f.addEventListener("loadedmetadata",u),f.addEventListener("resize",u);const d=()=>{!s.stream||f.error||s.state===1||!(f.readyState>=2)||!(f.videoWidth>0)||!(f.videoHeight>0)||(s.state=1,s.info[3]=f.videoWidth,s.info[4]=f.videoHeight,s.info[6]=1,Vo(o,s,1),fr(o))};f.addEventListener("loadeddata",d),f.addEventListener("playing",d),Qb(o,s,f),s.el=f,s.front=t==="front",s.mirrored=s.front,s.camGen=0,s.stream=null}else if(e===3){const f=a("iframe");f.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const u=new URL(b.siteFrame,location.href);s.origin=u.origin,s.bridged=i,s.nonce=crypto.randomUUID(),s.said=[],s.bodies=new Map,s.covers=[],s.scale=1,s.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},u.searchParams.set("n",s.nonce),u.searchParams.set("path",t),f.src=u.href,f.addEventListener("load",()=>{s.state=1,s.info[6]=1,Vo(o,s,1),fr(o)}),f.addEventListener("error",()=>{s.state=-1,Vo(o,s,-1),fr(o)}),s.el=f}else{const f=a("iframe");f.setAttribute("sandbox","allow-scripts"),f.style.cssText="position:absolute;border:0;background:#fff",f.addEventListener("load",()=>{s.state=1,s.info[6]=1,Vo(o,s,1),s.there=!0,Xh(s),fr(o)}),f.addEventListener("error",()=>{s.state=-1,Vo(o,s,-1),fr(o)}),s.said=[],s.scripts=[],s.there=!1,f.srcdoc=UT+t,s.info[5]=new TextEncoder().encode(t).length,s.el=f}return l.appendChild(s.el),l.style.zIndex=String(++r2),s.layer=zh(),s.doc=Be,s.layer.appendChild(l),ke.set(o,s),e===4&&Fd(r),e===6&&t2(o,s),o},b.viewPlace=(e,t,r,i,o,a,l,s,f,u,d=0,p=0,h=0,m=0)=>{const g=ke.get(e);if(!g)return;const _=zh();if(g.layer!==_){const R=g.wid||0;if(Vl(g)&&wf(g),g.wid=Q,g.layer=_,g.doc!==Be)if(g.doc=Be,g.kind===3){g.port&&(g.port.close(),g.port=null);try{const M=new URL(g.el.src,location.href);M.searchParams.set("path",g.at&&g.at.path||"/"),g.el.src=M.href}catch{}}else g.kind===2&&(g.there=!1);_.appendChild(g.clip),R!==Q&&bd(R)}Vl(g)&&!u&&g.inPicture&&cu(g),Object.assign(g.clip.style,{left:a+"px",top:l+"px",width:Math.max(0,s-a)+"px",height:Math.max(0,f-l)+"px",display:u?"block":"none"});const v=Math.max(0,Math.min(i,o)/2),x=1.5/(ge||1),y=R=>{const M=Math.min(Math.abs(R),v);if(!(M>0))return 0;const F=R<0?0:Math.min(Math.max((v-M)/(.25*M),0),1),S=2+.8284271247461903*F,D=Math.min(M*(1+.25*F),v),C=(Math.SQRT2*D*(1-2**(-1/S))*.995-x)/(Math.SQRT2-1);return Math.max(0,Math.min(C,M*(1-1.5*Math.sqrt(x/M))))},w=[d,p,h,m].map(y),E=w.some(R=>R>0);g.kind===6&&g.mirrored&&w.splice(0,4,w[1],w[0],w[3],w[2]);const A=g.scale||1;if(Object.assign(g.el.style,{left:t-a+"px",top:r-l+"px",width:i/A+"px",height:o/A+"px",borderRadius:E?w.map(R=>R/A+"px").join(" "):"",overflow:E?"hidden":""}),(g.kind===3||g.kind===4||g.kind===6)&&(g.placed=[t,r,i,o,a,l,s,f,u,d,p,h,m]),g.kind===4){const R=He.get(g.streamId);if(Fd(R),R&&R.shown&&u&&i>0&&o>0){const M=w2(g),F=Math.max(1,Math.round(i*M.dpr)),S=Math.max(1,Math.round(o*M.dpr));(!g.ctx2d&&(g.el.width!==F||g.el.height!==S)||g.drawnGen!==R.shownGen)&&hu(R,g)}}if(g.kind===3&&(g.el.style.transform=A===1?"":`scale(${A})`,g.seen=u&&s>a&&f>l?[a,l,s,f]:null,qh()),u&&b.log&&b.env("INVAR_DRAW_LOG")==="1"){const R=ge||1,M=g.el.getBoundingClientRect(),F=g.clip.getBoundingClientRect(),S=J||(Be||document).querySelector("canvas"),D=S?S.getBoundingClientRect():{left:0,top:0},C=N=>N.toFixed(4),K=(Vr.getComputedStyle?Vr:window).getComputedStyle(g.el),L=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(N=>parseFloat(K[N])||0);b.log(`VIEWAT ${e} ${C((M.left-D.left)*R)} ${C((M.top-D.top)*R)} ${C(M.width*R)} ${C(M.height*R)} ${C((F.left-D.left)*R)} ${C((F.top-D.top)*R)} ${C((F.right-D.left)*R)} ${C((F.bottom-D.top)*R)} ${C(Math.max(...L)*R)} ${L.map(N=>C(N*R)).join(" ")}`)}},b.viewClose=e=>{const t=P0(ke,Ia,e);if(t){if(vd(t),t.kind===1&&(Jb(t),wf(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===4){t.closed=!0;const r=He.get(t.streamId);if(r&&(Zi.delete(r),r.layerView===t&&(r.layerView=null)),t.pointerEl&&(t.pointerEl.remove(),t.pointerEl=null),t.pointerUrl=null,t.wgpuCtx){try{t.wgpuCtx.unconfigure()}catch{}t.wgpuCtx=null}Sd(t),t.ctx2d=null}t.kind===6&&(t.camGen++,hd(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),bd(t.wid||0)}},b.viewControl=(e,t,r)=>{const i=ke.get(e);if(i&&i.kind===3){t===5?xd(i,"back"):t===6?xd(i,"forward"):t===7?xd(i,"reload"):t===8&&r>0&&r!==i.scale&&(i.scale=r,i.placed&&b.viewPlace(e,...i.placed));return}if(i&&i.kind===6){if(t===30){const a=r>0;a!==i.front&&(i.front=a,t2(e,i));return}if(t===31){i.luma=null,i.lumaAsk=i.state<0?null:{max:r>0?Math.min(2147483647,Math.max(1,Math.floor(r))):0,gen:i.camGen};return}if(t!==21&&t!==22&&t!==23)return}else if(!i||i.kind!==1)return;const o=(a,l)=>{const s=Math.max(0,a/1e3);l&&typeof i.el.fastSeek=="function"?i.el.fastSeek(s):i.el.currentTime=s};if(t===1)i.pendingSeek=null,i.el.play().catch(()=>{});else if(t===2)i.pendingSeek=null,i.el.pause();else if(t===9){if(i.scrubbing=r>0,!i.scrubbing&&i.pendingSeek!==null&&!i.el.seeking){const a=i.pendingSeek;i.pendingSeek=null,o(a.ms,a.near)}}else if(t===3||t===11){const a=t===11;i.scrubbing&&i.el.seeking?i.pendingSeek={ms:r,near:a}:(i.pendingSeek=null,o(r,a))}else t===4?i.el.playbackRate=r:t===10?i.el.volume=Math.max(0,Math.min(1,r)):t===21?(vd(i),o2(e,i,l2(i))):t===22?zT(e,i,r):t===23&&vd(i)};function o2(e,t,r){t.still=r&&r.length?r:null,t.grab=t.still?"2":"-1";const i=t.grabGen,o=t.still?1:-1;queueMicrotask(()=>{!X&&Te&&ke.get(e)===t&&t.grabGen===i&&Te(Iw,e,o)})}function vd(e){e.grabGen=(e.grabGen||0)+1,e.grab=void 0,e.still=null}function zT(e,t,r){vd(t);const i=t.grabGen,o=l=>{!X&&ke.get(e)===t&&t.grabGen===i&&o2(e,t,l)},a=()=>o(null);try{const l=a2(t,r);if(!l){a();return}l.toBlob(s=>{s?s.arrayBuffer().then(f=>o(new Uint8Array(f))).catch(a):a()},"image/jpeg",.9)}catch{a()}}b.viewText=(e,t)=>{const r=ke.get(e);if(!r||t!==2||r.grab===void 0)return"";const i=r.grab;return r.grab=void 0,i},b.viewStill=e=>{const t=ke.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return l2(t)},b.viewLuma=e=>{const t=ke.get(e),r=t&&t.luma||null;return r&&(t.luma=null),r};function a2(e,t){if(!e||!e.el||typeof document>"u")return null;const r=e.el,i=(r.tagName||"").toUpperCase();if(i!=="VIDEO"&&i!=="CANVAS"||i==="VIDEO"&&typeof r.readyState=="number"&&r.readyState<2)return null;const o=i==="VIDEO"?r.videoWidth|0:r.width|0,a=i==="VIDEO"?r.videoHeight|0:r.height|0;if(o<=0||a<=0)return null;const l=t>0?Math.min(1,t/Math.max(o,a)):1,s=Math.max(1,Math.round(o*l)),f=Math.max(1,Math.round(a*l)),u=document.createElement("canvas");u.width=s,u.height=f;const d=u.getContext("2d");return d?(e.kind===6&&e.mirrored&&(d.translate(s,0),d.scale(-1,1)),d.drawImage(r,0,0,s,f),u):null}function l2(e){try{const t=a2(e,0);if(!t)return new Uint8Array(0);const r=t.toDataURL("image/png"),i=r.indexOf(",");if(i<0)return new Uint8Array(0);const o=atob(r.slice(i+1)),a=new Uint8Array(o.length);for(let l=0;l<o.length;l++)a[l]=o.charCodeAt(l);return a}catch{return new Uint8Array(0)}}b.viewInfo=(e,t)=>{const r=ke.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const i=r.el.buffered,o=r.el.currentTime;r.info[8]=0;for(let a=0;a<i.length;a++)i.start(a)<=o+.001&&(r.info[8]=Math.max(r.info[8],i.end(a)*1e3));r.info[9]=r.el.ended?1:0}for(let i=0;i<10;i++)t[i]=r.info[i]||0;return r.state};const Kh=new Float64Array(10);function fr(e){const t=ke.get(e);if(!t)return;const r=b.viewInfo(e,Kh);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((i,o)=>i===Kh[o])||(t.stoodState=r,t.stoodSaid=Array.from(Kh),tt(zw,e,0))}b.viewReadNext=(e,t)=>{const r=ke.get(e),i=r&&r.reads.shift();return i?(t[0]=i.offset,t[1]=i.length,i.id):0},b.viewReadAnswer=(e,t,r,i,o)=>{const a=ke.get(e),l=a&&a.waiting.get(t);if(!l)return;if((!o||i===-2)&&a.waiting.delete(t),i===-2){a.state=-1,Vo(e,a,-1),fr(e);return}const s=new Uint8Array(r);if(a.parts.push(s),a.have+=s.length,l.got=(l.got||0)+s.length,a.info[5]=a.have,fr(e),i>=0&&(a.total=i),!o){if(l.got>0&&(a.total<0||a.have<a.total))return a.ask(a.have);a.videoDenied=!1,a.url=URL.createObjectURL(new Blob(a.parts,{type:a.type})),a.parts.length=0,a.el.src=a.url}};const ht=new Map;let Hh=0;function XT(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),i=r.getUint32(8,!0),o=r.getUint32(12,!0);return i<=0||o<=0||i>16384||o>16384||i*o*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:i,h:o,pixels:new Uint8Array(t.buffer,t.byteOffset+16,i*o*4)}}function s2(e,t,r,i,o,a,l,s){const f=t*r,u=f*2;for(let d=l;d<s;d++){const p=d*r,h=(d+1)*r,m=Math.floor(p/a),g=Math.floor((h-1)/a),_=d*o*4;for(let v=0;v<o;v++){const x=v*t,y=(v+1)*t,w=Math.floor(x/o),E=Math.floor((y-1)/o),A=w===E?t:(w+1)*o-x,R=w===E?0:y-E*o;let M=0,F=0,S=0,D=0;for(let q=m;q<=g;q++){const z=q*a>p?q*a:p,G=((q+1)*a<h?(q+1)*a:h)-z,H=q*t*4,$=H+w*4;let fe=e[$]*A,ae=e[$+1]*A,pe=e[$+2]*A,ve=e[$+3]*A;if(w+1<E){let we=0,ee=0,O=0,j=0;for(let ce=w+1;ce<E;ce++){const me=H+ce*4;we+=e[me],ee+=e[me+1],O+=e[me+2],j+=e[me+3]}fe+=we*o,ae+=ee*o,pe+=O*o,ve+=j*o}if(E>w){const we=H+E*4;fe+=e[we]*R,ae+=e[we+1]*R,pe+=e[we+2]*R,ve+=e[we+3]*R}M+=fe*G,F+=ae*G,S+=pe*G,D+=ve*G}let C=Math.floor((D*2+f)/u);C>255&&(C=255);let K=Math.floor((M*2+f)/u),L=Math.floor((F*2+f)/u),N=Math.floor((S*2+f)/u);K>C&&(K=C),L>C&&(L=C),N>C&&(N=C);const I=_+v*4;i[I]=K,i[I+1]=L,i[I+2]=N,i[I+3]=C}}}function u3(e,t,r,i,o){const a=new Uint8Array(i*o*4);if(i<=t&&o<=r)return s2(e,t,r,a,i,o,0,o),a;const l=t/i,s=r/o;for(let f=0;f<o;f++){const u=(f+.5)*s-.5,d=u<0?0:u>=r?r-1:Math.floor(u),p=d+1<r?d+1:r-1,h=u<0||u>=r-1?0:u-d,m=1-h,g=d*t*4,_=p*t*4,v=f*i*4;for(let x=0;x<i;x++){const y=(x+.5)*l-.5,w=y<0?0:y>=t?t-1:Math.floor(y),E=w+1<t?w+1:t-1,A=y<0||y>=t-1?0:y-w,R=1-A,M=g+w*4,F=g+E*4,S=_+w*4,D=_+E*4,C=R*m,K=A*m,L=R*h,N=A*h;let I=Math.round(e[M+3]*C+e[F+3]*K+e[S+3]*L+e[D+3]*N);I<0?I=0:I>255&&(I=255);const q=v+x*4;for(let z=0;z<3;z++){let W=Math.round(e[M+z]*C+e[F+z]*K+e[S+z]*L+e[D+z]*N);W<0?W=0:W>I&&(W=I),a[q+z]=W}a[q+3]=I}}return a}async function Vh(e,t,r,i,o,a){const l=new Uint8Array(i*o*4),s=262144,f=Math.max(1,Math.ceil(r/o)),u=Math.max(1,t*f);if(u<=s){const g=Math.max(1,Math.min(o,Math.floor(s/u)));for(let _=0;_<o;_+=g){if(await new Promise(v=>setTimeout(v,0)),!a())return null;s2(e,t,r,l,i,o,_,Math.min(o,_+g))}return l}const d=t*r,p=d*2,h=Math.max(1,Math.floor(s/Math.max(1,t))),m=new Float64Array(i*4);for(let g=0;g<o;g++){const _=g*r,v=(g+1)*r,x=Math.floor(_/o),y=Math.floor((v-1)/o);m.fill(0);for(let E=x;E<=y;E+=h){if(await new Promise(R=>setTimeout(R,0)),!a())return null;const A=Math.min(y,E+h-1);for(let R=E;R<=A;R++){const M=R*o>_?R*o:_,S=((R+1)*o<v?(R+1)*o:v)-M,D=R*t*4;for(let C=0;C<i;C++){const K=C*t,L=(C+1)*t,N=Math.floor(K/i),I=Math.floor((L-1)/i),q=N===I?t:(N+1)*i-K,z=N===I?0:L-I*i,W=D+N*4;let G=e[W]*q,H=e[W+1]*q,$=e[W+2]*q,fe=e[W+3]*q;if(N+1<I){let pe=0,ve=0,we=0,ee=0;for(let O=N+1;O<I;O++){const j=D+O*4;pe+=e[j],ve+=e[j+1],we+=e[j+2],ee+=e[j+3]}G+=pe*i,H+=ve*i,$+=we*i,fe+=ee*i}if(I>N){const pe=D+I*4;G+=e[pe]*z,H+=e[pe+1]*z,$+=e[pe+2]*z,fe+=e[pe+3]*z}const ae=C*4;m[ae]+=G*S,m[ae+1]+=H*S,m[ae+2]+=$*S,m[ae+3]+=fe*S}}}const w=g*i*4;for(let E=0;E<i;E++){const A=E*4;let R=Math.floor((m[A+3]*2+d)/p);R>255&&(R=255);let M=Math.floor((m[A]*2+d)/p),F=Math.floor((m[A+1]*2+d)/p),S=Math.floor((m[A+2]*2+d)/p);M>R&&(M=R),F>R&&(F=R),S>R&&(S=R);const D=w+E*4;l[D]=M,l[D+1]=F,l[D+2]=S,l[D+3]=R}}return l}function yf(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function Mt(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;let r=!1;for(let i=0;i<8;i++){const o=e.getError();if(typeof o!="number"||o===t)break;o===1285&&(r=!0)}return r}function pu(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}function f2(e){if(!e||typeof e.getError!="function")return{any:!1,oomOnly:!1};const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=typeof e.OUT_OF_MEMORY=="number"?e.OUT_OF_MEMORY:1285;let i=!1,o=!0;for(let a=0;a<8;a++){const l=e.getError();if(typeof l!="number"||l===t)break;i=!0,l!==r&&(o=!1)}return{any:i,oomOnly:i&&o}}const WT=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function qT(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return WT.some(r=>r.test(t))}async function KT(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),i=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(i){const a=parseFloat(i[3]),l=parseFloat(i[4]);if(a>0&&l>0)return[a,l]}const o=t>0?Math.min(t,300):300;return[o,o]}async function c2(e,t){const r=await qT(e),i=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,o=URL.createObjectURL(i);try{const a=new Image;if(a.decoding="async",await new Promise((m,g)=>{a.onload=m,a.onerror=()=>g(new Error("image did not load")),a.src=o}),typeof a.decode=="function")try{await a.decode()}catch{}let l=a.naturalWidth||a.width||0,s=a.naturalHeight||a.height||0;if(!(l>0&&s>0)){if(!r)throw new Error("image has no size");[l,s]=await KT(i,t)}const f=t>0?Math.min(1,t/Math.max(l,s)):1,u=Math.max(1,Math.round(l*f)),d=Math.max(1,Math.round(s*f)),p=document.createElement("canvas");return p.width=u,p.height=d,p.getContext("2d").drawImage(a,0,0,u,d),{bmp:await createImageBitmap(p),ow:Math.round(l),oh:Math.round(s),blob:i}}finally{URL.revokeObjectURL(o)}}async function wd(e,t,r){const i=ht.get(e),o=ArrayBuffer.isView(t);if(o){const a=XT(t);if(a!==null){const l=i.gen=(i.gen||0)+1,s=()=>ht.get(e)===i&&i.gen===l;if(await Promise.resolve(),!s())return;if(!a.ok){i.state=-1,tt(ct,e,-1),b.requestFrame();return}i.bytes=t,i.blob=null,i.maxPx=r,i.lostRecoverable=!1;try{if(Z==="pending"&&(await b.ready,!s()||X))return;if(Z==="none"){i.state=-1,tt(ct,e,-1),b.requestFrame();return}if(Z==="webgpu"){if(!bt()){i.state=0,i.lostRecoverable=!0;return}const _=Re.device.limits&&Re.device.limits.maxTextureDimension2D||4096,v=r>0?Math.min(r,_):_;let x=a.w,y=a.h,w=a.pixels;if(Math.max(x,y)>v){const R=v/Math.max(x,y);if(x=Math.max(1,Math.min(v,Math.round(a.w*R))),y=Math.max(1,Math.min(v,Math.round(a.h*R))),w=await Vh(a.pixels,a.w,a.h,x,y,s),w===null||!s())return;if(!bt()){i.state=0,i.lostRecoverable=!0;return}}const E=w!==a.pixels;if(E){const R=Yg(i,w.byteLength);if(R==="fallback")return;if(R==="fail"){i.state=-1,tt(ct,e,-1),b.requestFrame();return}}const A=Gv(x,y,w);if(A?Object.assign(i,{state:1,tex:null,wgpuTex:A.tex,wgpuView:A.view,w:x,h:y,ow:a.w,oh:a.h,mips:A.mips,gamutP3:0,cpuPixels:w,cpuPixelsOwned:E,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(E&&(hr=Math.max(0,hr-w.byteLength)),i.state=-1),!s())return;tt(ct,e,i.state),b.requestFrame();return}let f=Kn();if(!f||f.isContextLost&&f.isContextLost()){i.state=-1,i.lostRecoverable=!0,tt(ct,e,-1),b.requestFrame();return}const u=yf(f),d=r>0?Math.min(r,u):u;let p=a.w,h=a.h,m=a.pixels;if(Math.max(p,h)>d){const _=d/Math.max(p,h);if(p=Math.max(1,Math.min(d,Math.round(a.w*_))),h=Math.max(1,Math.min(d,Math.round(a.h*_))),m=await Vh(a.pixels,a.w,a.h,p,h,s),m===null||!s())return;if(f=Kn(),!f||f.isContextLost&&f.isContextLost()){i.state=0,i.lostRecoverable=!0;return}}Mt(f);const g=f.createTexture();if(g){if(f.bindTexture(f.TEXTURE_2D,g),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,p,h,0,f.RGBA,f.UNSIGNED_BYTE,m),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),!!(f.isContextLost&&f.isContextLost())){f.deleteTexture(g),i.state=0,i.lostRecoverable=!0;return}pu(f)?(f.deleteTexture(g),i.state=-1):(Object.assign(i,{state:1,tex:g,w:p,h,ow:a.w,oh:a.h,mips:wl(p,h),bytes:t,blob:null,maxPx:r,lostRecoverable:!1,gamutP3:0}),tl(e))}else{if(f.isContextLost&&f.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}}catch{if(!s())return;const u=Kn();if(!u||u.isContextLost&&u.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}if(!s())return;tt(ct,e,i.state),b.requestFrame();return}}try{const a=o?new Blob([t]):t;let l,s,f,u=a;if(a.type&&/svg/i.test(a.type))({bmp:l,ow:s,oh:f,blob:u}=await c2(a,r));else{let h=null;try{h=await createImageBitmap(a)}catch{h=null}if(h){l=h,s=l.width,f=l.height;const m=Math.max(s,f),g=m<=4096&&r>0&&m<=r*2?1:r>0?Math.min(1,r/m):1;if(g<1){const _=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(s*g)),resizeHeight:Math.max(1,Math.round(f*g)),resizeQuality:"high"});l.close(),l=_}}else({bmp:l,ow:s,oh:f,blob:u}=await c2(a,r))}if(!ht.has(e)||Z==="pending"&&(await b.ready,!ht.has(e)||X))return l.close();if(Z==="none"){l.close(),i.state=-1,tt(ct,e,-1),b.requestFrame();return}if(Z==="webgpu"){if(!bt()){l.close(),i.state=0,i.lostRecoverable=!0;return}const h=l.width*l.height*4;i.blob=u,i.maxPx=r;const m=Yg(i,h);if(m==="fallback"){l.close();return}if(m==="fail"){l.close(),i.state=-1,tt(ct,e,-1),b.requestFrame();return}const g=zA(l),_=g?BA(l):null;l.close(),!g||!_?(hr=Math.max(0,hr-h),g&&g.tex&&zr(g.tex),i.state=-1):Object.assign(i,{state:1,tex:null,wgpuTex:g.tex,wgpuView:g.view,w:g.w,h:g.h,ow:s,oh:f,mips:g.mips,gamutP3:g.gamutP3?1:0,cpuPixels:_,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),tt(ct,e,i.state),b.requestFrame();return}const d=Kn(),p=d.createTexture();d.bindTexture(d.TEXTURE_2D,p),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(i,{state:1,tex:p,w:l.width,h:l.height,ow:s,oh:f,mips:wl(l.width,l.height),gamutP3:d.unpackColorSpace==="display-p3"?1:0,blob:u,maxPx:r}),tl(e),l.close()}catch{if(!ht.has(e))return;i.state=-1}tt(ct,e,i.state),b.requestFrame()}b.imageLoad=(e,t)=>{const r=++Hh;return ht.set(r,{state:0}),fetch(e).then(i=>i.ok?i.blob():Promise.reject(i.status)).then(i=>wd(r,i,t)).catch(()=>{const i=ht.get(r);!i||i.state!==0||(i.state=-1,tt(ct,r,-1),b.requestFrame())}),r},b.imageLoadBytes=(e,t)=>{const r=++Hh;return ht.set(r,{state:0}),wd(r,e,t),r},b.imageInfo=(e,t)=>{const r=ht.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},b.imagePixels=(e,t)=>{const r=ht.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const s=r.w*r.h*4;if(r.cpuPixels.length<s)return 0;for(let f=0;f<s;f++)t[f]=r.cpuPixels[f];return 1}if(!r.tex)return 0;const i=Kn();if(!i)return 0;const o=i.getParameter(i.FRAMEBUFFER_BINDING),a=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,a),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r.tex,0);let l=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;if(l){const s=new Uint8Array(r.w*r.h*4);i.readPixels(0,0,r.w,r.h,i.RGBA,i.UNSIGNED_BYTE,s);for(let f=0;f<s.length;f++)t[f]=s[f]}return i.bindFramebuffer(i.FRAMEBUFFER,o),i.deleteFramebuffer(a),l?1:0},b.imageFree=e=>{const t=P0(ht,0,e);if(t&&(t.wgpuTex&&(zr(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(hr=Math.max(0,hr-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=Kn();r&&r.deleteTexture(t.tex)}Ps.delete(ct+":"+e)};const Yh=4096,Tf=new Map;let HT=0;b.pdfProvider=null;function u2(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),s=ht.get(l.id);if(s&&s.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=Kn(),i=bt()?Re.device.limits&&Re.device.limits.maxTextureDimension2D||Yh:r?yf(r):Yh,o=t.maxPx>0?t.maxPx:1024,a=Math.max(1,Math.min(o,i,Yh));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,a)).then(async l=>{const s=ht.get(t.id);if(!s||s.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){s.state=-1,tt(ct,t.id,-1),b.requestFrame();return}if(Z==="pending"){await b.ready;const m=ht.get(t.id);if(!m||m!==s||m.gen!==t.gen||e.closed||X)return}if(Z==="none"){s.state=-1,tt(ct,t.id,-1),b.requestFrame();return}if(Z==="webgpu"){if(!bt()){s.state=0,s.lostRecoverable=!0;return}const m=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),g=Yg(s,m.byteLength);if(g==="fallback")return;if(g==="fail"){s.state=-1,tt(ct,t.id,-1),b.requestFrame();return}const _=Gv(l.w,l.h,m);if(!_){hr=Math.max(0,hr-m.byteLength),s.state=-1,tt(ct,t.id,-1),b.requestFrame();return}const v=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),x=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:null,wgpuTex:_.tex,wgpuView:_.view,w:l.w,h:l.h,ow:v,oh:x,mips:_.mips,gamutP3:0,cpuPixels:m,cpuPixelsOwned:!0,lostRecoverable:!1}),tt(ct,t.id,1),b.requestFrame();return}const f=Kn();if(!f||f.isContextLost&&f.isContextLost()){s.state=0,s.lostRecoverable=!0;return}Mt(f);const u=f.createTexture();if(!u){if(f.isContextLost&&f.isContextLost()){s.state=0,s.lostRecoverable=!0;return}s.state=-1,tt(ct,t.id,-1),b.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(f.bindTexture(f.TEXTURE_2D,u),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,l.w,l.h,0,f.RGBA,f.UNSIGNED_BYTE,d),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),f.isContextLost&&f.isContextLost()){f.deleteTexture(u),s.state=0,s.lostRecoverable=!0;return}if(pu(f)){f.deleteTexture(u),s.state=-1,tt(ct,t.id,-1),b.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),h=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:u,w:l.w,h:l.h,ow:p,oh:h,mips:wl(l.w,l.h),gamutP3:0,lostRecoverable:!1}),tl(t.id),tt(ct,t.id,1),b.requestFrame()},()=>{const l=ht.get(t.id);!l||l.gen!==t.gen||(l.state=-1,tt(ct,t.id,-1),b.requestFrame())}).finally(()=>{e.active=!1,u2(e)})}function jh(e,t){const r=Tf.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,tt(ct,e,-1),b.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),u2(r)}b.pdfOpen=e=>{const t=b.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++HT,i=typeof AbortController=="function"?new AbortController:null,o={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:i,queue:[],active:!1};return Tf.set(r,o),Promise.resolve().then(()=>t.open(e,i?{signal:i.signal}:void 0)).then(a=>{if(o.closed){if(a&&a.handle!==void 0&&typeof t.close=="function")try{t.close(a.handle)}catch{}return}if(!a||!Number.isInteger(a.pages)||a.pages<0||!a.sizes||a.sizes.length<a.pages*2){o.state=-1,o.pages=-1,tt(e0,r,-1),b.requestFrame();return}o.handle=a.handle!==void 0?a.handle:r,o.pages=a.pages,o.sizes=a.sizes,o.state=1,tt(e0,r,1),b.requestFrame()},()=>{o.closed||(o.state=-1,o.pages=-1,tt(e0,r,-1),b.requestFrame())}),r},b.pdfPages=e=>{const t=Tf.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},b.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const i=Tf.get(e);!i||i.closed||i.state!==1||t<0||t>=i.pages||(r[0]=i.sizes[t*2]||0,r[1]=i.sizes[t*2+1]||0)},b.pdfPageLoad=(e,t,r)=>{const i=++Hh,o={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return ht.set(i,o),jh(i,o),i},b.pdfClose=e=>{const t=Tf.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const i of r){const o=ht.get(i.id);o&&o.gen===i.gen&&(o.state=-1,tt(ct,i.id,-1))}if(Tf.delete(e),Ps.delete(e0+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const It=4194304,VT=5e3,YT=2e3,jT=.95,$T=60,QT=.04,JT=500,ZT=200,eR=10,tR=180,He=new Map;let rR=0,Qi=0,Ji=0;const nR=1500;let Ed=!1,yd=!1;const d2=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(Ed=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,i=null;const o=()=>{r||(r=!0,i!==null&&(typeof clearTimeout=="function"&&clearTimeout(i),i=null),t())};typeof setTimeout=="function"&&(i=setTimeout(()=>{i=null,o()},nR));try{e.then(a=>{Ed=!!(a&&a.supported),o()},()=>{o()})}catch{o()}})})();(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return;let e;try{e=VideoDecoder.isConfigSupported({codec:"hvc1.1.6.L123.90",codedWidth:1920,codedHeight:1080,hardwareAcceleration:"prefer-hardware",optimizeForLatency:!0})}catch{return}if(!e||typeof e.then!="function"){yd=!!(e&&e.supported);return}try{e.then(t=>{yd=!!(t&&t.supported)},()=>{})}catch{}})(),b.h264Here=()=>Ed?1:0,b.h265Here=()=>yd?1:0,b.streamLayers=()=>2;const Gn=e=>String(e),iR=3;let Td=!1,Rd=!1;function en(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),e.layerView&&!e.layerView.closed&&Te?(Td&&(e.streamedFromRaf=!0),e.streamedPending||(e.streamedPending=!0,queueMicrotask(()=>{e.streamedPending=!1;const r=!!e.streamedFromRaf;if(e.streamedFromRaf=!1,!X&&!e.closed&&Te){const i=Rd;r&&(Rd=!0);try{Te(Gw,e.id,0)}finally{Rd=i}}}))):b.requestFrame()}}function oR(e,t,r){const i=r-t/1e3;let o=r-e.lastArrivalMs>=ZT;const a=e.samples.length?e.samples[e.samples.length-1]:null;a&&Math.abs(i-a.offset)>JT&&(e.samples=[],e.lows=[],e.holdMs=0,o=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,s={time:r,offset:i,late:0};for(e.samples.push(s);e.lows.length&&e.lows[e.lows.length-1].offset>=i;)e.lows.pop();for(e.lows.push(s);e.samples[0].time<r-VT;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const f=e.lows[0].offset;s.late=i-f;const u=[];for(let p=e.samples.length-1;p>=0&&e.samples[p].time>=r-YT;p--)u.push(e.samples[p].late);u.sort((p,h)=>p-h);const d=Math.min($T,u[Math.floor(jT*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*QT),e.lastArrivalMs=r,{base:f,immediate:o}}function $h(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function aR(e,t){let r=0;for(;r<e.paced.length&&$h(e,e.paced[r],t);)r++;return r}function p2(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function lR(e,t,r,i,o){return e<=2?"idle":e>eR||o>tR?"overrun":e-t<=2?"idle":r<500||i<250?"backlog":"catchUp"}function m2(e,t,r=0){let i=aR(e,t);const o=lR(i,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(o==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),o!=="backlog"){do{const a=e.paced.shift();a.frame.close(),i--;const l=p2(a,t);en(e,l>0?`d ${Gn(a.ts)} ${l}`:`d ${Gn(a.ts)}`)}while(o==="overrun"&&i>2);i<=2&&(e.backlogSince=null),o==="catchUp"&&(e.lastCatchUp=t)}}function h2(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h,gpuEpoch:t.gpuEpoch}),e.drawnThisFrame=!0;const i=p2(t,r);en(e,i>0?`f ${Gn(t.ts)} ${t.w} ${t.h} ${i}`:`f ${Gn(t.ts)} ${t.w} ${t.h}`)}function g2(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>sR(e)))}function sR(e){if(e.paceRaf=0,e.closed)return;const t=Td;Td=!0;try{e.drawnThisFrame=!1;const r=performance.now();m2(e,r,1);let i=!1;e.paced.length&&$h(e,e.paced[0],r)&&(h2(e,e.paced.shift(),r),i=!0),(i||e.paced.length)&&g2(e)}finally{Td=t}}function fR(e,t){const r=performance.now(),i=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),m2(e,r),i&&e.paced.length&&$h(e,e.paced[0],r)&&h2(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&g2(e)}function cR(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function Ad(e){const t=e.decodedSinceStart>0,r=e.configCodec==="hevc",i=r?"HEVC":"H.264";if(Rf(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=iR){const o=!e.configBad;o&&console.warn("stream "+e.id+": pausing "+i+" decoder after repeated failures until config changes"),e.configBad=!0,r&&o&&en(e,"b");return}en(e,"b")}function Qh(e){Rf(e);const t=e.configCodec==="hevc"?yd:Ed;if(!e.config||e.closed||!t||e.configBad)return!1;const r=e.configCodec==="hevc"?"HEVC":"H.264",i=++e.gen,o=Ji;let a=null;try{return a=new VideoDecoder({output:l=>{if(i!==e.gen||e.closed)return l.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const s=l.timestamp;for(;e.inside.length&&e.inside[0]<=s;)e.inside.shift();const f=e.arrivals.get(s),u=f&&f.length?f.shift():null;f&&f.length===0&&e.arrivals.delete(s);for(const p of e.arrivals.keys())if(p<s)e.arrivals.delete(p);else break;const d=performance.now();fR(e,{ts:s,frame:l,w:l.displayWidth,h:l.displayHeight,arrived:u?u.arrived:d,base:u?u.base:d-s/1e3,immediate:u?u.immediate:!1,gpuEpoch:u?u.gpuEpoch:o})},error:l=>{i!==e.gen||e.closed||(console.warn("stream "+e.id+": the "+r+" decoder failed",l),Ad(e))}}),a.configure(e.config),e.decoder=a,e.needKey=!0,!0}catch(l){if(a)try{a.close()}catch{}return console.warn("stream "+e.id+": no "+r+" decoder",l),Ad(e),!1}}function Rf(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&en(e,"d "+Gn(t)),e.inside=[],cR(e),e.needKey=!0}b.streamOpen=()=>{const e=++rR;return He.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,streamedPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,configCodec:null,decoder:null,config:null,tex:null,shown:null,shownGen:0,shownEpoch:0,uploadedGen:0,layerView:null,closed:!1,pointerUrl:null,pointerW:0,pointerH:0,pointerHx:0,pointerHy:0,pointerX:0,pointerY:0,pointerShown:!1,jpegs:null}),e};const mu=Array.from({length:Ze},()=>new Set);function _2(e){if(Qi++,!(X||hc))for(let t=0;t<(Xt?Ze:1);t++)t&&!lo(t)||he(t,()=>{mu[t].add(It+e.id),un&&Io?_0(t):b.requestFrame()})}function uR(e){const t=mu[Q];if(t.size){if(ar&&!pt){const r=[],i=(o,a=0)=>{Pm(o,o,Pl,0);const[l,s,f,u]=Pl;f>l&&u>s&&$t.push([l-a,s-a,f-l+2*a,u-s+2*a])};for(let o=0;o<e;o++){const a=o*P,l=Math.round(c[a+5]);for(;r.length&&r[r.length-1].end<o;)r.pop();if(l===14)r.push({i:o,end:1/0,extra:0});else if(l===15)for(;r.length&&r.pop().end!==1/0;);else if(l===8){const s=3*Math.max(c[a+7],0)+Math.max(c[a+14],0)+4;r.push({i:o,end:o+R0(o,e),extra:s})}if(t.has(c[a+20])){i(o);for(const s of r)s.damaged||(i(s.i,s.extra),s.damaged=!0)}}}t.clear()}}let Jh=0;const zn=new Map;function x2(e){if(!zn.size)return!1;for(const t of zn.values())if(t.has(e))return!0;return!1}function Zh(e,t){e.events.length=e.eventsHead=0,e.brokenPending=!1,e.videoNotice=t,t&&en(e,t)}function b2(e){if(!e.shown&&!e.tex&&!e.wgpuTex)return;const{width:t,height:r}=e.videoBinding;e.shown=null,ra(It+e.id),y2(e);const i=!X&&!hc&&x2(e.id);Zh(e,i?"f "+ ++e.shownGen+" "+t+" "+r:null),_2(e)}function Af(e){const t=e.videoBinding;t&&(t.dispose(),Jh--,b2(e),e.videoBinding=null)}b.streamBindVideo=(e,t,r)=>{const i=He.get(e);if(X||!i||i.layerView||i.config||i.jpegs||i.decoded.length||!i.videoBinding&&(i.shown||i.events.length&&!i.videoNotice))return!1;const o=r??(i.videoGeneration??0)+1;if(!Number.isSafeInteger(o)||o<(i.videoGeneration??0))return!1;const a=typeof MediaStream<"u"&&t instanceof MediaStream,l=t?.ownerDocument?.defaultView?.HTMLVideoElement??globalThis.HTMLVideoElement;if(!a&&(!l||!(t instanceof l)))return!1;if(i.videoBinding?.source===t)return i.videoGeneration=o,!0;const s=a?document.createElement("video"):t;a&&(s.muted=s.playsInline=!0,s.srcObject=t),i.videoNotice==="b"&&b.streamNext(e),Af(i),i.videoGeneration=o,Jh++;const f=i.videoBinding={source:t,width:0,height:0,framesUploaded:0,dispose:y},u=()=>!X&&i.videoBinding===f&&!f.disposed,d=typeof s.requestVideoFrameCallback=="function";let p=null,h=null;function m(w){if(!u())return;const E=s.videoWidth,A=s.videoHeight;if(!s.readyState||!E||!A||s.error){b2(i);return}if(s.readyState<2)return;const R=!i.shown||f.width!==E||f.height!==A;!R&&!w||(h=s.currentTime,i.shown=s,i.shownGen++,i.shownEpoch=Ji,f.width=E,f.height=A,(R||x2(e))&&Zh(i,"f "+i.shownGen+" "+E+" "+A),_2(i))}function g(){!u()||p!==null||(d?p=s.requestVideoFrameCallback(_):!s.paused&&!s.ended&&(p=requestAnimationFrame(_)))}function _(){p=null,m(d||h!==s.currentTime),g()}function v(w){m(w?.type==="seeked"),g()}const x=["loadeddata","resize","playing","seeked","emptied","error"];function y(){if(!f.disposed){f.disposed=!0;for(const w of x)s.removeEventListener(w,v);p!==null&&(d?s.cancelVideoFrameCallback(p):cancelAnimationFrame(p)),a&&(s.pause(),s.srcObject=null)}}for(const w of x)s.addEventListener(w,v);return v(),a&&s.play().catch(()=>{u()&&(Af(i),Zh(i,"b"))}),!0},b.streamUnbindVideo=(e,t)=>{const r=He.get(e);if(!r)return;const i=t??r.videoGeneration??0;!Number.isSafeInteger(i)||i<(r.videoGeneration??0)||(r.videoGeneration=i,r.videoNotice==="b"&&b.streamNext(e),Af(r))},b.streamVideoStats=e=>{const t=He.get(e),r=t?.videoBinding;return{width:t?.shown&&r?r.width:0,height:t?.shown&&r?r.height:0,framesUploaded:r?.framesUploaded??0,ready:!!(r&&t.shown&&t.uploadedGen===t.shownGen)}};function dR(e){if(!e||e.length<23||e[0]!==1||(e[21]&3)+1===3)return null;const r=e[22];let i=23,o=!1,a=!1,l=!1;for(let _=0;_<r;_++){if(i+3>e.length||(e[i]&64)!==0)return null;const v=e[i]&63,x=e[i+1]<<8|e[i+2];i+=3;for(let y=0;y<x;y++){if(i+2>e.length)return null;const w=e[i]<<8|e[i+1];if(i+=2,w<3||i+w>e.length||(e[i]&128)!==0||(e[i+1]&7)===0||(e[i]>>1&63)!==v)return null;v===32?o=!0:v===33?a=!0:v===34&&(l=!0),i+=w}}if(i!==e.length||!o||!a||!l)return null;const s=["","A","B","C"][e[1]>>6&3],f=e[1]&32?"H":"L",u=e[1]&31;let d=0;for(let _=0;_<4;_++){const v=e[2+_];for(let x=0;x<8;x++)v&128>>x&&(d|=1<<_*8+x)}const p=(d>>>0).toString(16).toUpperCase(),h=e[12];let m=5;for(;m>=0&&e[6+m]===0;)m--;let g="";for(let _=0;_<=m;_++)g+="."+e[6+_].toString(16).toUpperCase().padStart(2,"0");return`hvc1.${s}${u}.${p}.${f}${h}${g}`}b.streamH264=(e,t,r,i)=>{const o=He.get(e);if(!o||o.videoBinding)return;const a=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let s="";for(let d=0;d<a.length;d++)s+=l(a[d]);const f=a.length>=4&&a[0]===1?`h264:${r}x${i}:${s}`:null,u=f!==o.configKey;o.configKey=f,o.configCodec=f?"h264":null,o.config=f?{codec:"avc1."+l(a[1])+l(a[2])+l(a[3]),description:a.slice(),codedWidth:r,codedHeight:i,optimizeForLatency:!0}:null,u&&(o.failStreak=0,o.configBad=!1),!o.config||o.configBad?Rf(o):Qh(o)},b.streamHevc=(e,t,r,i)=>{const o=He.get(e);if(!o||o.videoBinding)return;const a=new Uint8Array(t),l=r>0&&i>0?dR(a):null;let s="";if(l)for(let d=0;d<a.length;d++)s+=a[d].toString(16).padStart(2,"0");const f=l?`hevc:${r}x${i}:${s}`:null,u=f!==o.configKey;o.configKey=f,o.configCodec=f?"hevc":null,o.config=f?{codec:l,description:a.slice(),codedWidth:r,codedHeight:i,hardwareAcceleration:"prefer-hardware",optimizeForLatency:!0}:null,u&&(o.failStreak=0,o.configBad=!1),!o.config||o.configBad?(Rf(o),o.config||en(o,"b")):Qh(o)},b.streamFrame=(e,t,r,i)=>{const o=He.get(e);if(!o||o.videoBinding)return;if(o.decoder&&o.decoder.state==="closed"&&Ad(o),!o.decoder&&(!r||!o.config||o.configBad||!Qh(o))||o.needKey&&!r)return en(o,"d "+Gn(i));o.needKey=!1;const a=performance.now(),l=oR(o,i,a),s={arrived:a,base:l.base,immediate:l.immediate,gpuEpoch:Ji},f=o.arrivals.get(i);f?f.push(s):o.arrivals.set(i,[s]);try{o.inside.push(i),o.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:i,data:new Uint8Array(t)}))}catch{const d=o.inside.lastIndexOf(i);d>=0&&o.inside.splice(d,1);const p=o.arrivals.get(i);if(p){const h=p.lastIndexOf(s);h>=0&&p.splice(h,1),p.length===0&&o.arrivals.delete(i)}en(o,"d "+Gn(i)),Ad(o);return}o.inside.length>=2&&en(o,"d "+Gn(o.inside.shift()))},b.streamFlush=(e,t)=>{const r=He.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||Rf(r))},b.streamJpeg=(e,t,r)=>{const i=He.get(e);if(!i||i.videoBinding)return;const o=new Blob([new Uint8Array(t)],{type:"image/jpeg"});i.jpegs=(i.jpegs||Promise.resolve()).then(()=>{const a=Ji;return createImageBitmap(o).then(l=>{if(i.closed)return l.close();i.decoded.push({ts:r,frame:l,w:l.width,h:l.height,gpuEpoch:a}),en(i,`f ${Gn(r)} ${l.width} ${l.height}`)},()=>en(i,"d "+Gn(r)))})},b.streamNext=e=>{const t=He.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.videoNotice=null,t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};const pR=`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,mR=`#version 300 es
precision highp float;
uniform sampler2D u_img;
uniform vec2 u_inv_dst;
uniform float u_gamut;
out vec4 o;
float mb_srgb_to_lin_1(float v) { return v <= 0.04045 ? v / 12.92 : pow(max((v + 0.055) / 1.055, 0.0), 2.4); }
float mb_lin_to_srgb_1(float v) { float x = clamp(v, 0.0, 1.0); return x <= 0.0031308 ? x * 12.92 : 1.055 * pow(x, 1.0 / 2.4) - 0.055; }
vec3 mb_srgb_to_p3(vec3 c) {
  vec3 l = vec3(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  vec3 p = vec3(0.8224619687 * l.r + 0.1775380313 * l.g, 0.0331941989 * l.r + 0.9668058011 * l.g, 0.0170826307 * l.r + 0.0723974407 * l.g + 0.9105199286 * l.b);
  return vec3(mb_lin_to_srgb_1(p.r), mb_lin_to_srgb_1(p.g), mb_lin_to_srgb_1(p.b));
}
vec3 mb_p3_to_srgb(vec3 c) {
  vec3 l = vec3(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  vec3 s = vec3(1.2249401763 * l.r - 0.2249401763 * l.g, -0.0420569547 * l.r + 1.0420569547 * l.g, -0.0196375546 * l.r - 0.0786360456 * l.g + 1.0982736002 * l.b);
  return vec3(mb_lin_to_srgb_1(s.r), mb_lin_to_srgb_1(s.g), mb_lin_to_srgb_1(s.b));
}
vec4 mb_convert_ext_tex(vec4 pic, float gf_f) {
  int gf = int(gf_f + 0.5);
  if ((gf & 2) != 0) {
    if (pic.a <= 1e-5) return pic;
    vec3 unp = clamp(pic.rgb / pic.a, 0.0, 1.0);
    return vec4(mb_p3_to_srgb(unp) * pic.a, pic.a);
  }
  if ((gf & 4) != 0) {
    if (pic.a <= 1e-5) return pic;
    vec3 unp = clamp(pic.rgb / pic.a, 0.0, 1.0);
    return vec4(mb_srgb_to_p3(unp) * pic.a, pic.a);
  }
  return pic;
}
float mb_cr(float x) {
  x = abs(x);
  if (x >= 2.0) return 0.0;
  if (x < 1.0) return (1.5 * x - 2.5) * x * x + 1.0;
  return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
}
void mb_cr5(float tc, float inv_sz, float s, out float u[5], out float w[5]) {
  float c = floor(tc), f = tc - c, is = 1.0 / s;
  float k0 = mb_cr((-3.0 - f) * is), k1 = mb_cr((-2.0 - f) * is);
  float k2 = mb_cr((-1.0 - f) * is), k3 = mb_cr(( 0.0 - f) * is);
  float k4 = mb_cr(( 1.0 - f) * is), k5 = mb_cr(( 2.0 - f) * is);
  float k6 = mb_cr(( 3.0 - f) * is), k7 = mb_cr(( 4.0 - f) * is);
  float wA = k0 + k1, wC = k3 + k4, wE = k6 + k7;
  float sum = wA + k2 + wC + k5 + wE;
  float norm = sum > 1e-6 ? 1.0 / sum : 1.0;
  u[0] = (c - 2.5 + (wA < -1e-6 ? k1 / wA : 0.0)) * inv_sz;
  u[1] = (c - 0.5) * inv_sz;
  u[2] = (c + 0.5 + (wC >  1e-6 ? k4 / wC : 0.0)) * inv_sz;
  u[3] = (c + 2.5) * inv_sz;
  u[4] = (c + 3.5 + (wE < -1e-6 ? k7 / wE : 0.0)) * inv_sz;
  w[0] = wA * norm; w[1] = k2 * norm; w[2] = wC * norm; w[3] = k5 * norm; w[4] = wE * norm;
}
vec4 mb_sample_pic(vec2 uv, vec2 dudx, vec2 dudy) {
  vec2 sz = vec2(textureSize(u_img, 0));
  vec2 rate = vec2(length(dudx * sz), length(dudy * sz));
  if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005)
    return textureLod(u_img, uv, 0.0);
  if (max(rate.x, rate.y) <= 1.005) {
    vec2 pos = uv * sz - 0.5;
    vec2 tc = floor(pos), f = pos - tc;
    vec2 f2 = f * f, f3 = f2 * f;
    vec2 w0 = -0.5 * f3 + f2 - 0.5 * f;
    vec2 w1 =  1.5 * f3 - 2.5 * f2 + 1.0;
    vec2 w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
    vec2 w3 =  0.5 * f3 - 0.5 * f2;
    vec2 w12 = w1 + w2;
    vec2 t0 = (tc - 0.5) / sz;
    vec2 t12 = (tc + 0.5 + w2 / w12) / sz;
    vec2 t3 = (tc + 2.5) / sz;
    vec4 c =
      (textureLod(u_img, vec2(t0.x,  t0.y),  0.0) * w0.x  +
       textureLod(u_img, vec2(t12.x, t0.y),  0.0) * w12.x +
       textureLod(u_img, vec2(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
      (textureLod(u_img, vec2(t0.x,  t12.y), 0.0) * w0.x  +
       textureLod(u_img, vec2(t12.x, t12.y), 0.0) * w12.x +
       textureLod(u_img, vec2(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
      (textureLod(u_img, vec2(t0.x,  t3.y),  0.0) * w0.x  +
       textureLod(u_img, vec2(t12.x, t3.y),  0.0) * w12.x +
       textureLod(u_img, vec2(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
    c.a = clamp(c.a, 0.0, 1.0);
    c.rgb = clamp(c.rgb, 0.0, c.a);
    return c;
  }
  if (max(rate.x, rate.y) > 2.05) return textureGrad(u_img, uv, dudx, dudy);
  float ux[5], wx[5], uy[5], wy[5];
  mb_cr5(uv.x * sz.x - 0.5, 1.0 / sz.x, max(rate.x, 1.0), ux, wx);
  mb_cr5(uv.y * sz.y - 0.5, 1.0 / sz.y, max(rate.y, 1.0), uy, wy);
  vec4 c = vec4(0.0);
  for (int j = 0; j < 5; j++) {
    vec4 row = vec4(0.0);
    for (int i = 0; i < 5; i++)
      row += textureLod(u_img, vec2(ux[i], uy[j]), 0.0) * wx[i];
    c += row * wy[j];
  }
  c.a = clamp(c.a, 0.0, 1.0);
  c.rgb = clamp(c.rgb, 0.0, c.a);
  return c;
}
void main() {
  vec2 uv = clamp(vec2(gl_FragCoord.x * u_inv_dst.x, 1.0 - gl_FragCoord.y * u_inv_dst.y), 0.0, 1.0);
  vec2 dudx = vec2(u_inv_dst.x, 0.0);
  vec2 dudy = vec2(0.0, u_inv_dst.y);
  vec4 pic = mb_convert_ext_tex(mb_sample_pic(uv, dudx, dudy), u_gamut);
  o = vec4(pic.rgb, 1.0);
}`;function v2(e,t){t.addEventListener("contextrestored",()=>{if(e.closed)return;e.ctx2d=null;const r=He.get(e.streamId);r&&!r.closed&&r.layerView===e&&r.shown&&Mf(r,e)}),t.addEventListener("webglcontextlost",r=>{r&&typeof r.preventDefault=="function"&&r.preventDefault(),e.gl2Res=null}),t.addEventListener("webglcontextrestored",()=>{if(e.closed)return;e.gl2Res=null;const r=He.get(e.streamId);r&&!r.closed&&r.layerView===e&&r.shown&&Mf(r,e)})}const hR=4,Md=new Set;function w2(e){const t=e&&e.wid?e.wid:0;if(t===Q)return{dpr:Vr&&Vr.devicePixelRatio||ge||1,gamutP3:!!nt};const r=le[t];return r&&!r.closed?{dpr:r.hostWin&&r.hostWin.devicePixelRatio||r.dpr||1,gamutP3:!!r.surfaceGamutP3}:{dpr:ge||1,gamutP3:!!nt}}function Sd(e){if(e&&(Md.delete(e),!!e.gl2)){if(e.gl2Res){try{e.gl2Res.tex&&e.gl2.deleteTexture(e.gl2Res.tex),e.gl2Res.vao&&e.gl2.deleteVertexArray(e.gl2Res.vao),e.gl2Res.prog&&e.gl2.deleteProgram(e.gl2Res.prog)}catch{}e.gl2Res=null}try{const t=e.gl2.getExtension&&e.gl2.getExtension("WEBGL_lose_context");t&&t.loseContext()}catch{}e.gl2=null}}function eg(e){const t=e&&e.el,r=e&&e.doc||Be;if(!t||!r||typeof r.createElement!="function")return!1;const i=r.createElement("canvas");return i.style.cssText=t.style.cssText,e.clip&&typeof e.clip.insertBefore=="function"&&e.clip.insertBefore(i,t),typeof t.remove=="function"&&t.remove(),e.el=i,e.ctx2d=null,e.drawnGen=-1,v2(e,i),!0}function gR(e){if(!X)for(const t of ke.values()){if(t.kind!==4||t.closed||(t.wid||0)!==e||!t.placed||!t.placed[8])continue;const r=He.get(t.streamId);r&&!r.closed&&r.shown&&(Zi.delete(r),Mf(r,t))}}function _R(e,t,r,i,o,a,l){if(!e||!e.shown||!t||t.closed||!t.el||t.ctx2d||t.wgpuCtx||t.gl2Failed||!(r>0&&i>0))return!1;try{if(!t.gl2){if(!Md.has(t)&&Md.size>=hR||(t.gl2=t.el.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1}),!t.gl2))return!1;Md.add(t)}const s=t.gl2;if(typeof s.isContextLost=="function"&&s.isContextLost())return t.gl2Res=null,!1;if(!t.gl2Res){const _=s.createShader(s.VERTEX_SHADER);s.shaderSource(_,pR),s.compileShader(_);const v=s.createShader(s.FRAGMENT_SHADER);s.shaderSource(v,mR),s.compileShader(v);const x=s.createProgram();if(s.attachShader(x,_),s.attachShader(x,v),s.linkProgram(x),s.deleteShader(_),s.deleteShader(v),!s.getProgramParameter(x,s.LINK_STATUS))return s.deleteProgram(x),Sd(t),t.gl2Failed=!0,eg(t),!1;const y=s.createTexture();s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,y),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);const w=s.createVertexArray(),E=s.getUniformLocation(x,"u_img"),A=s.getUniformLocation(x,"u_inv_dst"),R=s.getUniformLocation(x,"u_gamut");t.gl2Res={prog:x,tex:y,vao:w,uImg:E,uInvDst:A,uGamut:R,uploadedGen:-1,gamutP3:0,cs:null}}const f=yf(s)||8192,u=Math.min(r|0,f),d=Math.min(i|0,f);t.el.width!==u&&(t.el.width=u),t.el.height!==d&&(t.el.height=d);const p=t.gl2Res,h=l?"display-p3":"srgb";if(p.cs!==h){let _=0;if(l&&"drawingBufferColorSpace"in s)try{s.drawingBufferColorSpace="display-p3",s.drawingBufferColorSpace==="display-p3"&&(_=1)}catch{}else if("drawingBufferColorSpace"in s)try{s.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in s)try{s.unpackColorSpace=_?"display-p3":"srgb"}catch{}p.cs=_?"display-p3":"srgb",p.uploadedGen=-1}s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,p.tex),p.uploadedGen!==e.shownGen&&(s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,e.shown),p.gamutP3=s.unpackColorSpace==="display-p3"?1:0,p.uploadedGen=e.shownGen);const m=p.cs==="display-p3"?1:0;let g=m;return p.gamutP3&&!m?g|=2:!p.gamutP3&&m&&(g|=4),s.viewport(0,0,u,d),s.useProgram(p.prog),s.bindVertexArray(p.vao),s.uniform1i(p.uImg,0),s.uniform2f(p.uInvDst,1/u,1/d),s.uniform1f(p.uGamut,g),s.drawArrays(s.TRIANGLES,0,3),t.info[3]=o,t.info[4]=a,t.drawnGen=e.shownGen,!0}catch(s){return b&&b.log&&b.log("invar glDrawStreamLayer error: "+(s&&s.message?s.message:String(s))),t.gl2Res||(Sd(t),t.gl2Failed=!0,eg(t)),!1}}const Zi=new Set;let eo=0;function tg(){if(eo&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(eo),eo=0,X){Zi.clear();return}if(Zi.size===0)return;const e=[...Zi];Zi.clear();for(const t of e){if(t.closed)continue;const r=t.layerView&&!t.layerView.closed?t.layerView:null;r&&Mf(t,r)}!Tn&&!eo&&typeof requestAnimationFrame=="function"&&(eo=requestAnimationFrame(tg))}function hu(e,t){if(X)return;const r=typeof document>"u"||document.visibilityState==="visible";if(ri||Rd||et>=0||!r||typeof requestAnimationFrame!="function"){Zi.delete(e),Mf(e,t);return}Zi.add(e),!Tn&&!eo&&(eo=requestAnimationFrame(tg))}function Mf(e,t){if(!e||!e.shown||!t||t.closed||!t.el)return!1;const r=e.shown,i=(r.displayWidth||r.codedWidth||r.videoWidth||r.width||0)|0,o=(r.displayHeight||r.codedHeight||r.videoHeight||r.height||0)|0;if(!(i>0&&o>0))return!1;const a=w2(t),l=t.placed&&t.placed[2]>0?Math.max(1,Math.round(t.placed[2]*a.dpr)):i,s=t.placed&&t.placed[3]>0?Math.max(1,Math.round(t.placed[3]*a.dpr)):o;if(Z==="webgpu"&&bt()&&je&&typeof je.wgpuDrawStreamLayer=="function"){if(je.wgpuDrawStreamLayer(e,t,l,s,a.gamutP3))return!0;if(t.wgpuCtx)return!1}if(!t.wgpuCtx&&!t.ctx2d&&!t.gl2Failed){if(_R(e,t,l,s,i,o,a.gamutP3))return!0;if(t.gl2)return!1}if(t.wgpuCtx||t.gl2)return!1;let f=!1;if(t.el.width!==i&&(t.el.width=i,f=!0),t.el.height!==o&&(t.el.height=o,f=!0),t.ctx2d)f&&(t.ctx2d.globalCompositeOperation="copy");else try{t.ctx2d=t.el.getContext("2d"),t.ctx2d&&(t.ctx2d.globalCompositeOperation="copy")}catch{t.ctx2d=null}if(!t.ctx2d)return!1;if(typeof t.ctx2d.isContextLost=="function"&&t.ctx2d.isContextLost())return t.ctx2d=null,!1;try{return t.ctx2d.drawImage(r,0,0,i,o),t.info[3]=i,t.info[4]=o,t.drawnGen=e.shownGen,!0}catch{return!1}}function jl(e){return!!(e.layerView&&!e.layerView.closed&&e.layerView.clip&&e.layerView.clip.style.display!=="none")}const E2=3;function $l(e,t=!1){if(!e.shown)return;const r=e.videoBinding;if(r&&(e.shown.readyState<2||!e.shown.videoWidth||!e.shown.videoHeight||e.shown.error))return;if(Z==="webgpu"){bt()&&zv(e)&&(e.shownEpoch=Ji,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,e.uploadedGen=e.shownGen,r&&r.framesUploaded++);return}if(!t&&e.recoverOomExhaustedGen&&e.recoverOomExhaustedGen===e.shownGen)return;const i=Kn();if(!i||i.isContextLost()||r&&Math.max(e.shown.videoWidth,e.shown.videoHeight)>Ui)return;const o=!!(t||e.shownEpoch!==Ji);o&&Mt(i),i.activeTexture(i.TEXTURE1);let a=!1;if(!e.tex){if(e.tex=i.createTexture(),!e.tex){o&&(i.isContextLost&&i.isContextLost()||(f2(i),e.recoverOomRetries=(e.recoverOomRetries||0)+1,e.recoverOomRetries>=E2&&(e.recoverOomExhaustedGen=e.shownGen)),e.uploadedGen=0);return}a=!0,i.bindTexture(i.TEXTURE_2D,e.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}i.bindTexture(i.TEXTURE_2D,e.tex);let l=!1;try{i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e.shown)}catch{l=!0}if(o||l){const s=!!(i.isContextLost&&i.isContextLost()),f=s?{any:!1,oomOnly:!1}:f2(i);if(s||l||f.any){if(a&&e.tex){try{i.deleteTexture(e.tex)}catch{}e.tex=null}if(e.uploadedGen=0,!s)if(!l&&f.oomOnly)e.recoverOomRetries=(e.recoverOomRetries||0)+1,e.recoverOomRetries>=E2&&(e.recoverOomExhaustedGen=e.shownGen);else{if(e.shown&&!r){if(typeof e.shown.close=="function")try{e.shown.close()}catch{}e.shown=null}e.recoverOomRetries=0,e.recoverOomExhaustedGen=0}return}}e.gamutP3=i.unpackColorSpace==="display-p3"?1:0,e.shownEpoch=Ji,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,e.uploadedGen=e.shownGen,r&&r.framesUploaded++}function rg(e){if(!(!e||!e.pointerUrl)){if(typeof URL<"u"&&typeof URL.revokeObjectURL=="function")try{URL.revokeObjectURL(e.pointerUrl)}catch{}e.pointerUrl=null}}function Fd(e){if(!e||e.closed)return;const t=e.layerView&&!e.layerView.closed?e.layerView:null;if(!t||!t.clip)return;if(!e.pointerUrl||!(e.pointerW>0&&e.pointerH>0)){t.pointerEl&&(t.pointerEl.style.display="none",t.pointerUrl&&(t.pointerEl.src="",t.pointerUrl=null));return}if(!t.pointerEl){const f=(t.doc||Be||document).createElement("img");f.alt="",f.draggable=!1,f.style.cssText="position:absolute;pointer-events:none;user-select:none;max-width:none;max-height:none;z-index:1;display:none",t.clip.appendChild(f),t.pointerEl=f}if(t.pointerUrl!==e.pointerUrl&&(t.pointerEl.src=e.pointerUrl,t.pointerUrl=e.pointerUrl),!e.pointerShown||!t.placed||!t.placed[8]){t.pointerEl.style.display="none";return}const[r,i,o,a,l,s]=t.placed;Object.assign(t.pointerEl.style,{left:r-l+e.pointerX*o-e.pointerHx+"px",top:i-s+e.pointerY*a-e.pointerHy+"px",width:e.pointerW+"px",height:e.pointerH+"px",display:"block"})}b.streamPointer=(e,t,r,i,o,a)=>{const l=He.get(e);if(!l||l.closed)return;rg(l);const s=t&&t.length?new Uint8Array(t):null;s&&Number.isFinite(r)&&Number.isFinite(i)&&r>0&&i>0&&typeof URL<"u"&&typeof URL.createObjectURL=="function"?(l.pointerUrl=URL.createObjectURL(new Blob([s],{type:"image/png"})),l.pointerW=r,l.pointerH=i,l.pointerHx=Number.isFinite(o)?o:0,l.pointerHy=Number.isFinite(a)?a:0):(l.pointerW=0,l.pointerH=0,l.pointerHx=0,l.pointerHy=0),Fd(l)},b.streamPointerAt=(e,t,r,i)=>{const o=He.get(e);if(!o||o.closed)return;const a=Number.isFinite(t)&&Number.isFinite(r);a&&(o.pointerX=t,o.pointerY=r),o.pointerShown=!!i&&a,Fd(o)},b.streamPicture=(e,t,r)=>{const i=He.get(e),o=()=>{if(r&&typeof r.close=="function")try{r.close()}catch{}};if(!i||i.closed||i.videoBinding||!r)return o(),!1;const a=(r.displayWidth??r.codedWidth??r.width??0)|0,l=(r.displayHeight??r.codedHeight??r.height??0)|0;return a>0&&l>0?(i.decoded.push({ts:t,frame:r,w:a,h:l,gpuEpoch:Ji}),en(i,`f ${Gn(t)} ${a} ${l}`),!0):(o(),!1)},b.streamShow=(e,t)=>{const r=He.get(e);if(!r)return;let i=-1;for(let l=r.decoded.length-1;l>=0;l--)if(r.decoded[l].ts===t){i=l;break}if(i<0)return;const o=r.decoded[i];r.decoded=r.decoded.filter(l=>l.ts>t?!0:(l!==o&&l.frame&&typeof l.frame.close=="function"&&l.frame.close(),!1)),r.shown&&typeof r.shown.close=="function"&&r.shown.close(),r.shown=o.frame,r.shownEpoch=o.gpuEpoch??0,r.shownGen=(r.shownGen||0)+1,r.recoverOomRetries=0,r.recoverOomExhaustedGen=0;const a=r.layerView&&!r.layerView.closed?r.layerView:null;a&&(hu(r,a),a.clip&&a.clip.style.display!=="none")||(Qi++,$l(r))},b.streamClose=e=>{const t=P0(He,It,e);if(t){for(const[r,i]of zn)i.delete(e)&&!i.size&&zn.delete(r);Af(t),Rf(t),Zi.delete(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1,t.streamedPending=!1,t.streamedFromRaf=!1,t.layerView&&(t.layerView.pointerEl&&(t.layerView.pointerEl.remove(),t.layerView.pointerEl=null),t.layerView.pointerUrl=null,t.layerView.streamId=0,t.layerView=null),rg(t),t.pointerShown=!1;for(const r of t.decoded)r.frame&&typeof r.frame.close=="function"&&r.frame.close();t.decoded=[],t.shown&&typeof t.shown.close=="function"&&t.shown.close(),t.shown=null,y2(t),Qi++}};function y2(e){if(e.uploadedGen=0,e.slBg=null,e.slBgView=null,e.slBgGen=0,e.wgpuTex&&(zr(e.wgpuTex),e.wgpuTex=null,e.wgpuView=null),e.via2d=null,e.tex){const t=Kn();t&&t.deleteTexture(e.tex),e.tex=null}}const xR=new Intl.Segmenter(void 0,{granularity:"grapheme"}),ng=e=>!e||typeof e.isContextLost=="function"&&e.isContextLost();let Sf=null,Xn=null,kd=null,Dd=null;const ig=16384,bR=512,T2=64,hn=new Map,Ba=new Map,Ff=new Map;let Nr=0,to=0;const og=new Map,R2=Array.from({length:128},(e,t)=>String.fromCharCode(t)),ro=[];let Ql=0,Ve=null;const A2=2048,ag=8*1024*1024,vR=2048,wR=32,ER=5,yR=3,M2=120,TR=.5,S2=120,RR=150,Ir=new Map;let kf=0;const Bt=new Set;let Jl=0,Zl=0,F2=0,Yo=null,es=null,Ld=null,Pd=null,Cd=null,gu=!1;const vi=()=>gu||ng(Ld);let Oa="",Ga="";function Ud(e,t,r){e&&(t&&typeof e.removeEventListener=="function"&&e.removeEventListener("contextlost",t),r&&typeof e.removeEventListener=="function"&&e.removeEventListener("contextrestored",r),e.width=0,e.height=0)}function AR(){Ud(Sf,kd,Dd),Sf=Xn=kd=Dd=null,Ud(es,Pd,Cd),es=Ld=Pd=Cd=null,gu=!1,Oa=Ga=""}function k2(){Ud(Sf,kd,Dd);const e=document.createElement("canvas"),t=e.getContext("2d"),r=()=>{e===Sf&&(Oa="")},i=()=>{e!==Sf||X||(Oa="",!(Z==="webgl2"&&(!n||n.isContextLost()))&&(Br(),b.requestFrame()))};typeof e.addEventListener=="function"&&(e.addEventListener("contextlost",r),e.addEventListener("contextrestored",i)),Sf=e,Xn=t,kd=r,Dd=i,Oa=""}function D2(){Ud(es,Pd,Cd);const e=document.createElement("canvas"),t=e.getContext("2d",{willReadFrequently:!0});e.width=e.height=0;const r=()=>{e===es&&(gu=!0,Ga="",$o(),Ve=null)},i=()=>{e!==es||X||(gu=!1,Ga="",t&&(t.fillStyle="#000",t.textBaseline="alphabetic"),!(Z==="webgl2"&&(!n||n.isContextLost()))&&(Br(),b.requestFrame()))};typeof e.addEventListener=="function"&&(e.addEventListener("contextlost",r),e.addEventListener("contextrestored",i)),es=e,Ld=t,Pd=r,Cd=i,gu=ng(t),Ga=""}function lg(){fA(),k2(),D2()}k2(),D2();const sg=e=>{e!==Oa&&(Xn.font=e,Oa=e)},no=new Set,ts=e=>{const t=e>>8&31;return t?no.has(t)?t:0:e&2?no.has(3)?3:0:e&4?0:e&16&&no.has(2)?2:no.has(1)?1:0},Df=new Map,MR=e=>{const t=Df.get(e)||0;return t>0&&t!==e&&no.has(t)?`"mbface${t}", `:""},SR=(e,t)=>{let r=t,i=1/0;for(const o of io.get(e)||[]){if(!o.reg)continue;if(!o.weight)return t;const a=Math.abs(o.weight-t);a<i&&(i=a,r=o.weight)}return r},za=(e,t,r)=>{const i=r&2?iw:r&4?nw:rw,o=ts(r),a=o?SR(o,t):t,l=o&&r&32?ug(r):null,s=l&&UR(o,l)?`"mbface${o}${l.suffix}", `:"",f=o&&r&64&&NR(o)?`"mbface${o}n", `:"",u=o?MR(o):"";return`${r&1?"italic ":""}${a} ${e}px ${o?`${s}${f}"mbface${o}", ${u}${i}`:i}`},io=new Map,wi=new Map,fg=new WeakMap,cg=e=>[e.family,e.style,e.weight,e.stretch,e.unicodeRange,e.variant,e.featureSettings,e.variationSettings,e.ascentOverride,e.descentOverride,e.lineGapOverride,e.sizeAdjust].join("|");let FR=1;const Xa=(e,t,r)=>{const i=new FontFace(e,t,r);return fg.set(i,[FR++,e,t,r,cg(i)]),i},rs=[{suffix:"t",feats:'"tnum" 1',featsCsv:"tnum=1",kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',featsCsv:"tnum=1,pwid=1",kind:3,faces:new Map,cjk:new Map}],ug=e=>rs[e&64?1:0],dg=e=>{if(!(e&32))return!1;const t=ts(e);return t!==0&&ug(e).faces.get(t)===!0},kR=(e,t,r)=>{const i=bu(e,t),o=gg(Od(e),r.featsCsv);return o?i.featureSettings=o:delete i.featureSettings,i},pg=(e,t,r)=>{try{return Xa(`mbface${e}${r.suffix}`,t.src,kR(e,t.weight,r))}catch{return null}},DR=e=>rs.filter((t,r)=>t.faces.has(e)||r===0&&e<_u),L2=(e,t,r)=>Promise.all(r.map(i=>{const o=pg(e,t,i);return o?o.load().then(()=>[i,o],()=>[i,null]):[i,null]})),P2=(e,t,r,i,o)=>{for(const[a,l]of r)l&&Uf(e,t,a.kind,l,i,o)?a.faces.set(e,!0):a.faces.get(e)===!1&&a.faces.set(e,null)},LR=(e,t,r,i,o)=>{const a=pg(e,t,r);return a?a.load().then(()=>Uf(e,t,r.kind,a,i,o),()=>!1):Promise.resolve(!1)},PR=(e,t,r,i,o)=>{(cr.get(e)||0)===r&&(i?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(i||o)&&(Cf(e),Br(),b.requestFrame()))},CR=(e,t,r)=>{const i=jo.get(e);return(i||[]).map(([o,,a])=>{const l={...a};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let s;try{s=Xa(`mbface${e}${t.suffix}`,o,l)}catch{return Promise.resolve(!1)}return s.load().then(()=>(cr.get(e)||0)!==r||jo.get(e)!==i?!1:(Nf.get(e).push(s),document.fonts.add(s),!0),()=>!1)})},Nd=(e,t,r)=>{const i=jo.get(e);if(!i)return Promise.resolve([]);const o=t.cjk.get(e);if(o&&o.gen===r&&o.files===i)return o.all;const a=Promise.all(CR(e,t,r));return t.cjk.set(e,{gen:r,files:i,all:a}),a},UR=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const i=cr.get(e)||0,o=Wa.get(e)||0,a=[...io.get(e)||[]];return Promise.all([Promise.all(a.map(l=>LR(e,l,t,i,o))),Nd(e,t,i)]).then(([l,s])=>{PR(e,t,i,l.some(Boolean),s.some(Boolean))},()=>{}),!1},NR=e=>{const t=wi.get(e);if(t!==void 0)return t;wi.set(e,!1);const r=cr.get(e)||0,i=Wa.get(e)||0,o=jo.get(e),a=[...io.get(e)||[]];let l=!1;const s=a.map(f=>{const u=bu(e,f.weight),d=gg(Od(e),"pwid=1");d?u.featureSettings=d:delete u.featureSettings;const p=Xa(`mbface${e}n`,f.src,u);return p.load().then(()=>{Uf(e,f,1,p,r,i)&&(Cf(e),l=!0)},()=>{})});for(const[f,,u]of o||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const p=Xa(`mbface${e}n`,f,d);s.push(p.load().then(()=>{(cr.get(e)||0)===r&&jo.get(e)===o&&(Nf.get(e).push(p),document.fonts.add(p),l=!0)},()=>{}))}return Promise.all(s).then(()=>{(cr.get(e)||0)===r&&(l?(wi.set(e,!0),Cf(e),Br(),b.requestFrame()):wi.get(e)===!1&&(wi.set(e,!0),Br(),b.requestFrame()))},()=>{}),!1},IR=(e,t,r)=>{io.has(e)||io.set(e,[]);const i={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return io.get(e).push(i),i};let Id=!1,Bd=!1;const _u=7,Br=()=>{$o(),Oa=Ga="",hn.clear(),Ba.clear(),Ff.clear(),Nr=0,to++,Ve=null,Ql++,Bd=!1,Id=!0},BR=e=>{let t=!1;const r=[];for(const[i,o]of Df)o!==e||i===e||(i<_u?t=!0:r.push(i));return{whole:t,tries:r}},mg=e=>{const t=e>0&&e<32?BR(e):{whole:!1,tries:[]};for(const r of t.tries)Pf(r),Ff.delete(r);if(t.whole){Br();return}if(e>=_u&&e<32){$o(),Oa=Ga="",hn.clear(),Ba.clear(),Ff.delete(e),Nr=0,to++,Ve=null;return}Br()},OR=65536;function GR(){ri||!Id&&ro.length<=OR||((!Id||Bd)&&Br(),$o(),og.clear(),ro.length=0,Id=!1)}const cr=new Map,Wa=new Map,hg=new Map,xu=new Set,ns=new Map,Lf=(e,t,r)=>{for(let i=0;i<e.length;i++)if(e[i][0]===t){e[i][1]=r;return}e.push([t,r])},C2=(e,t)=>{if(t)for(const r of String(t).split(",")){const i=r.indexOf("=");if(i!==4||i+1>=r.length)continue;const o=Number(r.slice(i+1));Number.isInteger(o)&&Lf(e,r.slice(0,4),o)}},U2=e=>e.map(([t,r])=>`"${t}" ${r}`).join(", "),gg=(e,t)=>{const r=e.map(([i,o])=>[i,o]);return C2(r,t),U2(r)},zR=e=>{const t=(cr.get(e)||0)+1;return cr.set(e,t),t},N2=e=>{const t=(Wa.get(e)||0)+1;return Wa.set(e,t),t},Pf=e=>{if(e<_u)return 0;const t=(hg.get(e)||0)+1;return hg.set(e,t),t},Cf=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of io.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of Nf.get(e)||[])t(r)},XR=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],Uf=(e,t,r,i,o,a)=>{if((cr.get(e)||0)!==o)return!1;const[l,s]=XR[r],f=t[l];return f&&t[s]>=a?!1:(f&&document.fonts.delete(f),t[l]=i,t[s]=a,document.fonts.add(i),!0)},Od=e=>{const t=[];return ns.has(e)?C2(t,ns.get(e)):(e===1||e===2)&&(Lf(t,"cv11",1),Lf(t,"ss01",1)),xu.has(e)&&(Lf(t,"calt",0),Lf(t,"liga",0),Lf(t,"clig",0)),t},bu=(e,t)=>{const r=U2(Od(e));return{weight:t?String(t):"1 1000",...r?{featureSettings:r}:{}}},_g=(e,t,r)=>{const i=cr.get(e)||0,o=Wa.get(e)||0;let a;try{a=Xa(`mbface${e}`,t,bu(e,r))}catch(p){return(cr.get(e)||0)===i&&da("invar:face",{face:e,weight:r,ok:!1,error:p}),Promise.resolve(!1)}let l;const s=new Promise(p=>{l=p}),f=IR(e,t,r);f.settle=(p,h)=>{f.settled||(f.settled=!0,(cr.get(e)||0)===i?(da("invar:face",p?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:h}),l(!!p)):l(!1))};const u=DR(e);for(const p of u)p.faces.has(e)||p.faces.set(e,!1);const d=Promise.all([L2(e,f,u),...u.map(p=>Nd(e,p,i))]);return a.load().then(()=>d).then(([p])=>{if((cr.get(e)||0)!==i){f.settle(!1);return}if((Wa.get(e)||0)===o){if(!Uf(e,f,0,a,i,o)){f.settle(!1);return}P2(e,f,p,i,o),Cf(e),no.add(e),Pf(e),Br(),b.requestFrame(),f.settle(!0)}},p=>{if((cr.get(e)||0)!==i){f.settle(!1);return}(Wa.get(e)||0)===o&&f.settle(!1,p)}),s},xg=e=>e>0&&e<32&&typeof FontFace=="function";b.faceAdd=(e,t,r)=>xg(e)?(_g(e,`url(${JSON.stringify(t)})`,r),!0):!1,b.faceAddBytes=(e,t,r)=>xg(e)?(_g(e,t,r),!0):!1,b.faceAddAsync=(e,t,r)=>xg(e)?_g(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1);const I2=e=>{const t=io.get(e);if(!t||!t.length||typeof FontFace!="function")return;const r=cr.get(e)||0,i=N2(e),o=wi.has(e),a=rs.filter(d=>d.faces.has(e)),l=[...t],s=[],f=[],u=()=>(cr.get(e)||0)===r&&(Wa.get(e)||0)===i;for(const d of l){const p=!d.settled;let h;try{h=Xa(`mbface${e}`,d.src,bu(e,d.weight))}catch(m){p&&d.settle&&u()&&d.settle(!1,m);continue}if(p){const m=Promise.all([L2(e,d,a),...a.map(g=>Nd(e,g,r))]);h.load().then(()=>m).then(([g])=>{u()&&Uf(e,d,0,h,r,i)&&(P2(e,d,g,r,i),no.add(e),Cf(e),Pf(e),Br(),b.requestFrame(),!d.settled&&d.settle&&d.settle(!0))},g=>{u()&&!d.settled&&d.settle&&d.settle(!1,g)})}else f.push(h.load().then(()=>{s.push({entry:d,kind:0,ff:h})},()=>{}))}if(o)for(const d of l){const p=bu(e,d.weight),h=gg(Od(e),"pwid=1");h?p.featureSettings=h:delete p.featureSettings;let m;try{m=Xa(`mbface${e}n`,d.src,p)}catch{continue}f.push(m.load().then(()=>{s.push({entry:d,kind:1,ff:m})},()=>{}))}for(const d of a)for(const p of l){if(!p.settled)continue;const h=pg(e,p,d);h&&f.push(h.load().then(()=>{s.push({entry:p,kind:d.kind,ff:h})},()=>{}))}f.length&&Promise.all(f).then(()=>{if(!u())return;let d=0;const p=new Set;for(const{entry:h,kind:m,ff:g}of s)Uf(e,h,m,g,r,i)&&(d++,p.add(m));if(d){no.add(e),Cf(e),o&&wi.get(e)===!1&&wi.set(e,!0);for(const h of a)p.has(h.kind)&&h.faces.get(e)!==!0&&h.faces.set(e,!0);Pf(e),Br(),b.requestFrame()}})};b.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;xu.has(e)!==r&&(r?xu.add(e):xu.delete(e),I2(e))},b.faceSetFeatures=(e,t,r)=>{if(!(e>0&&e<32))return;const i=!!t,o=i?String(r||""):"";ns.has(e)===i&&(!i||ns.get(e)===o)||(i?ns.set(e,o):ns.delete(e),I2(e))},b.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(Df.get(e)||0)!==r&&(r?Df.set(e,r):Df.delete(e),Pf(e),mg(e),b.requestFrame())},b.setHostAutospace=()=>{},b.localFontInfo=()=>"";const WR="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",qR=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],KR={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},HR=(e,t)=>{const r=[];for(const i of e){for(const o of KR[t])r.push(`local(${JSON.stringify(`${i} ${o}`)})`),r.push(`local(${JSON.stringify(`${i.replace(/ /g,"")}-${o}`)})`);t===400&&r.push(`local(${JSON.stringify(i)})`)}return r.join(", ")},jo=new Map,Nf=new Map,B2=e=>{jo.delete(e);for(const t of rs)t.cjk.delete(e);for(const t of Nf.get(e)||[])document.fonts.delete(t);Nf.delete(e)};b.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const i=Number.isFinite(t)?Math.round(t/100)*100:100,o=Array.isArray(r)&&r.length?r.map(String):qR;B2(e);const a=[];for(let d=100;d<=900;d+=100){const p=Math.min(900,Math.max(100,d+i));a.push([HR(o,p),d,{weight:String(d),unicodeRange:WR}])}jo.set(e,a);const l=[];Nf.set(e,l);const s=wi.has(e),f=rs.filter(d=>d.faces.has(e)),u=(d,[p,,h],m)=>{const g=Xa(d,p,{...h,...m});return g.load().then(()=>jo.get(e)!==a?!1:(document.fonts.add(g),l.push(g),!0),()=>!1)};return Promise.all([...a.map(d=>u(`mbface${e}`,d,{})),...s?a.map(d=>u(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...f.map(d=>Nd(e,d,cr.get(e)||0).then(p=>p.some(Boolean)))]).then(d=>{jo.get(e)!==a||!d.some(p=>p)||(no.add(e),Br(),b.requestFrame())}),!0},b.faceClear=e=>{zR(e),N2(e),Pf(e);const t=io.get(e);if(xu.delete(e),ns.delete(e),io.delete(e),t)for(const o of t)!o.settled&&o.settle&&o.settle(!1);B2(e),wi.delete(e);for(const o of rs)o.faces.delete(e);const r=Df.delete(e);if(!no.delete(e)){r&&mg(e);return}const i=[`mbface${e}`,`mbface${e}n`,...rs.map(o=>`mbface${e}${o.suffix}`)];for(const o of[...document.fonts])i.includes(o.family.replace(/"/g,""))&&document.fonts.delete(o);mg(e)},b.fontMetrics=(e,t,r,i)=>{const o=za(e,t,r);let a=Ba.get(o);if(a===void 0){sg(o);const l=Xn.measureText("H"),s=l.actualBoundingBoxAscent;a=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(s)&&s>0?s:-1],Ba.size>256&&Ba.clear(),Ba.set(o,a)}i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[0],i[4]=a[1],i[5]=0};const VR=new Float64Array(6);b.fontCapHeight=(e,t,r)=>{const i=za(e,t,r);let o=Ba.get(i);return o===void 0&&(b.fontMetrics(e,t,r,VR),o=Ba.get(i),o===void 0)?-1:o[3]};const O2=(e,t,r)=>{const i=ts(r),o=i>=_u&&hg.get(i)||0,a=o?e+""+t+""+r+""+o:e+""+t+""+r;let l=og.get(a);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},og.set(a,l)),l},If=(e,t,r,i,o)=>{let a=e.ascii[t];return a<0&&(a=ro.length,ro.push({c:R2[t],size:r,weight:i,style:o}),e.ascii[t]=a),a},is=(e,t,r,i,o)=>{let a=e.other.get(t);return a===void 0&&(a=ro.length,ro.push({c:t,size:r,weight:i,style:o}),e.other.set(t,a)),a},YR=(e,t,r,i)=>{const o=O2(t,r,i);if(e.length===1){const a=e.charCodeAt(0);if(a<128)return If(o,a,t,r,i)}return is(o,e,t,r,i)};b.textKey=YR;const G2=e=>{let t=hn.get(e);if(t!==void 0)return hn.size>64&&(hn.delete(e),hn.set(e,t)),t;if(hn.size>=bR){const r=hn.keys().next().value,i=hn.get(r);hn.delete(r),Nr-=i.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},hn.set(e,t),t},Bf=e=>{if(Nr<ig)return;for(const[r,i]of hn)if(i!==e&&(hn.delete(r),Nr-=i.count,Nr<ig))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,Nr-=t,Nr<ig)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,Nr-=e.count,e.count=0)},os=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=Xn.measureText(R2[t]).width,Bf(e),e.asciiAdv[t]=r,e.count++,Nr++),r},Of=(e,t)=>{if(t.length===1){const i=t.charCodeAt(0);if(i<128)return os(e,i)}let r=e.charAdv.get(t);return r===void 0&&(r=Xn.measureText(t).width,Bf(e),e.charAdv.set(t,r),e.count++,Nr++),r},jR=(e,t,r,i)=>{const o=i?e.pairAdvNoLig:e.pairAdv,a=t<<7|r;let l=o.get(a);return l===void 0&&(l=Xn.measureText(i?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,Bf(e),o.set(a,l),e.count++,Nr++),l},bg=(e,t,r)=>{const i=r?e.prefixAdvNoLig:e.prefixAdv;let o=i.get(t);return o===void 0&&(o=Xn.measureText(t).width,Bf(e),i.set(t,o),e.count++,Nr++),o},Gd=e=>e.length===1&&e>="0"&&e<="9",z2=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const i=os(e,r);i>t&&(t=i)}e.tabW=t}return e.tabW},X2=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},$R=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,W2=e=>e===32||e===9||e===10||e===12288,q2=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let Ei=256,zd=new Uint16Array(Ei),gn=new Float64Array(Ei),Tr=new Float64Array(Ei),Xd=new Float64Array(Ei);const vg=e=>{if(!(e<=Ei)){for(;Ei<e;)Ei<<=1;zd=new Uint16Array(Ei),gn=new Float64Array(Ei),Tr=new Float64Array(Ei),Xd=new Float64Array(Ei)}},K2=(e,t,r,i,o)=>{vg(r);for(let d=0;d<r;d++){const p=t.charCodeAt(d);zd[d]=p,gn[d]=os(e,p)}const a=i?t.split("").join("\u200C"):t,l=Xn.measureText(a).width;let s=gn[0];Tr[0]=0;for(let d=1;d<r;d++){const p=jR(e,zd[d-1],zd[d],i);s+=p-gn[d-1],Tr[d]=s-gn[d]}const f=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-s)>f){Tr[0]=0;for(let d=1;d<r-1;d++){const p=i?a.slice(0,d*2+1):t.slice(0,d+1);Tr[d]=bg(e,p,i)-gn[d]}Tr[r-1]=l-gn[r-1]}const u=o?new Float64Array(r):Xd;for(let d=0;d<r;d++){const h=(d+1<r?Tr[d+1]:l)-Tr[d];u[d]=h>0?h:0}return u},QR=(e,t,r,i,o)=>{vg(r);for(let f=0;f<r;f++){const u=t.charCodeAt(f);gn[f]=u<128?os(e,u):Of(e,t[f])}const a=i?t.split("").join("\u200C"):t;Tr[0]=0;let l=gn[0];for(let f=1;f<r;f++){const u=i?a.slice(0,f*2+1):t.slice(0,f+1);l=bg(e,u,i),Tr[f]=l-gn[f]}const s=o?new Float64Array(r):Xd;for(let f=0;f<r;f++){const d=(f+1<r?Tr[f+1]:l)-Tr[f];s[f]=d>0?d:0}return s};b.glyphInkBBox=(e,t,r,i,o)=>{if(!o||o.length<7)return-1;if(!e.length)return 0;const a=Math.floor(o.length/7),l=new Float64Array(4*Math.min(e.length,a+1)),s=b.shape(e,t,r,i,l);if(s<0||s>a)return-1;for(let f=0;f<s;f++){const u=f*4,d=f*7,p=l[u],h=l[u+1];o[d]=p,o[d+1]=h,o[d+2]=l[u+2];const m=e.slice(p,p+h);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(m)){o.fill(0,d+3,d+7);continue}const g=Xn.measureText(m);if(![g.actualBoundingBoxLeft,g.actualBoundingBoxRight,g.actualBoundingBoxAscent,g.actualBoundingBoxDescent].every(Number.isFinite))return-1;o[d+3]=-g.actualBoundingBoxLeft,o[d+4]=-g.actualBoundingBoxAscent,o[d+5]=g.actualBoundingBoxRight,o[d+6]=g.actualBoundingBoxDescent}return s},b.shape=(e,t,r,i,o)=>{const a=e.length;if(a===0)return 0;const l=za(t,r,i);sg(l);const s=G2(l),f=O2(t,r,i),u=o.length/4,d=(i&8)!==0,p=(i&32)!==0&&!dg(i),h=p?z2(s):0;let m=!0;for(let w=0;w<a;w++)if(!$R(e.charCodeAt(w))){m=!1;break}if(m){const w=d?s.wordAdvNoLig:s.wordAdv;let E=0,A=0;for(;A<a&&E<u;){const R=e.charCodeAt(A);if(W2(R)){let q=0,z=-1;R!==10&&(q=R<128?os(s,R):Of(s,e[A]),R!==32&&R!==9&&(z=is(f,e[A],t,r,i)));const W=E*4;o[W]=A,o[W+1]=1,o[W+2]=q,o[W+3]=z,E++,A++;continue}const M=A;let F=R>=33&&R<=126,S=R>=13312&&R<=40959,D=A+1;for(;D<a;){const q=e.charCodeAt(D);if(W2(q))break;const z=q>=13312&&q<=40959;if(S&&z)break;(q<33||q>126)&&(F=!1),S=z,D++}const C=D-M;if(C===1){let q=R<128?os(s,R):Of(s,e[M]);q<0&&(q=0),p&&R>=48&&R<=57&&(q=h);const z=R<128?If(f,R,t,r,i):is(f,e[M],t,r,i),W=E*4;o[W]=M,o[W+1]=1,o[W+2]=q,o[W+3]=z,E++,A=D;continue}const K=e.slice(M,D),L=C<=T2;let N=L?w.get(K):void 0;N===void 0&&(N=F?K2(s,K,C,d,L):QR(s,K,C,d,L),L&&(Bf(s),w.set(K,N),s.count++,Nr++));const I=Math.min(C,u-E);for(let q=0;q<I;q++){const z=e.charCodeAt(M+q);let W=N[q];p&&z>=48&&z<=57&&(W=h);const G=z<128?If(f,z,t,r,i):is(f,e[M+q],t,r,i),H=E*4;o[H]=M+q,o[H+1]=1,o[H+2]=W,o[H+3]=G,E++}A=D}return E}const g=[...xR.segment(e)],_=w=>/^\s+$/.test(w),v=d?s.wordAdvNoLig:s.wordAdv;let x=0,y=0;for(;y<g.length&&x<u;){const w=g[y],E=w.segment;if(_(E)){let N=0,I=-1;E!==`
`&&(N=Of(s,E),E!==" "&&E!=="	"&&(I=E.length===1&&E.charCodeAt(0)<128?If(f,E.charCodeAt(0),t,r,i):is(f,E,t,r,i)));const q=x*4;o[q]=w.index,o[q+1]=E.length,o[q+2]=N,o[q+3]=I,x++,y++;continue}const A=y;let R=E.length===1&&E.charCodeAt(0)>=33&&E.charCodeAt(0)<=126,M=X2(E),F=y+1;for(;F<g.length;){const N=g[F].segment;if(_(N))break;const I=X2(N);if(M&&I)break;(N.length!==1||N.charCodeAt(0)<33||N.charCodeAt(0)>126)&&(R=!1),M=I,F++}const S=F-A;if(S===1){let N=Of(s,E);N<0&&(N=0),p&&Gd(E)&&(N=h);const I=E.length===1&&E.charCodeAt(0)<128?If(f,E.charCodeAt(0),t,r,i):is(f,E,t,r,i),q=x*4;o[q]=w.index,o[q+1]=E.length,o[q+2]=N,o[q+3]=I,x++,y=F;continue}const D=e.slice(g[A].index,g[F-1].index+g[F-1].segment.length),C=S<=T2;let K=C?v.get(D):void 0;if(K===void 0){if(R)K=K2(s,D,S,d,C);else{vg(S);for(let z=0;z<S;z++)gn[z]=Of(s,g[A+z].segment);Tr[0]=0;let N=gn[0],I=g[A].segment;for(let z=1;z<S;z++)I=d?I+"\u200C"+g[A+z].segment:e.slice(g[A].index,g[A+z].index+g[A+z].segment.length),N=bg(s,I,d),Tr[z]=N-gn[z];const q=C?new Float64Array(S):Xd;for(let z=0;z<S;z++){const G=(z+1<S?Tr[z+1]:N)-Tr[z];q[z]=G>0?G:0}K=q}C&&(Bf(s),v.set(D,K),s.count++,Nr++)}const L=Math.min(S,u-x);for(let N=0;N<L;N++){const I=g[A+N],q=I.segment;let z=K[N];p&&Gd(q)&&(z=h);const W=q.length===1&&q.charCodeAt(0)<128?If(f,q.charCodeAt(0),t,r,i):is(f,q,t,r,i),G=x*4;o[G]=I.index,o[G+1]=q.length,o[G+2]=z,o[G+3]=W,x++}y=F}return x},b.atlasGeneration=()=>(Bd=!0,Ql),b.atlasSize=e=>e?0:(uc=!0,Se);const H2=e=>e===1?.25:e===2?-.5:e===3?-.25:0;function V2(e){if(e.bgen===to)return;const t=za(e.size,e.weight,e.style);sg(t);const r=Xn.measureText(e.c);if(e.bl=r.actualBoundingBoxLeft,e.br=r.actualBoundingBoxRight,e.ba=r.actualBoundingBoxAscent,e.bd=r.actualBoundingBoxDescent,e.style&32&&Gd(e.c)&&!dg(e.style)){const i=G2(t);e.tabShift=(z2(i)-os(i,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=to}const Wd=Object.freeze({empty:!0,bytes:0,scanned:-1});function wg(e,t,r=!1){const i=ge,o=t>>>26&7;V2(e);const a=e.tabShift*i+(o<4?H2(o):0),l=Y2(es,Ld,e.c,za(e.size*i,e.weight,e.style),i,a,e.bl,e.br,e.ba,e.bd,Ga);if(!l)return Wd;Ga=l.font;const{img:s,x0:f,y0:u}=l;let d=0,p=-1;r?p=q2(e.c)||ts(e.style)>0?Eg(s):0:d=j2(e,()=>Eg(s));const h=$2(s);if(!h||h.img.width>512||h.img.height>512)return p<0?Wd:{empty:!0,bytes:0,scanned:p};const m=h.img.width,g=h.img.height;return{empty:!1,key:t,img:h.img,pw:m,ph:g,color:d,scanned:p,w:m/i,h:g/i,ox:(f+h.dx)/i,oy:(h.dy+u)/i,bytes:m*g*4}}function Y2(e,t,r,i,o,a,l,s,f,u,d){const h=Math.floor(-l*o+a)-2,m=Math.ceil(s*o+a)+2,g=Math.ceil(f*o),_=Math.ceil(u*o),v=m-h,x=g+_+4;return v<=4||x<=4||v>514||x>514?null:((v>e.width||x>e.height)&&(e.width=Math.max(e.width,Math.ceil(v/64)*64),e.height=Math.max(e.height,Math.ceil(x/64)*64),d="",t.fillStyle="#000",t.textBaseline="alphabetic"),t.clearRect(0,0,v,x),i!==d&&(t.font=i),t.fillText(r,-h+a,2+g),{img:t.getImageData(0,0,v,x),x0:h,y0:-g-2,font:i})}const Eg=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function j2(e,t){let r=q2(e.c),i=0,o=0;if(!r&&(i=ts(e.style),i>0)){const l=Ff.get(i)||0,s=e.c.charCodeAt(0);o=s>=48&&s<=57||s>=65&&s<=90||s>=97&&s<=122?1:s>=33&&s<=126?0:2,((l&4)!==0||(l&(o||1))===0)&&(r=!0)}if(!r)return 0;const a=t();if(i>0){const l=Ff.get(i)||0;Ff.set(i,l|o|(a?4:0))}return a}function JR(e,t){if(t.empty){Ve=null,e.w=0;return}Ve={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function $2(e){const t=e.width,r=e.height,i=e.data;let o=r,a=-1,l=t,s=-1;for(let m=0;m<r;m++){const g=m*t*4+3;let _=0;for(;_<t&&i[g+_*4]===0;)_++;if(_===t)continue;let v=t-1;for(;i[g+v*4]===0;)v--;o===r&&(o=m),a=m,_<l&&(l=_),v>s&&(s=v)}if(a<0)return null;const f=s-l+1,u=a-o+1,d=f+2,p=u+2;if(d===t&&p===r&&l===1&&o===1)return{img:e,dx:0,dy:0};const h=new ImageData(d,p);if(f<=64&&u>2&&i.byteOffset%4===0){const m=new Uint32Array(i.buffer,i.byteOffset,t*r),g=new Uint32Array(h.data.buffer,h.data.byteOffset,d*p);for(let _=0;_<u;_++){let v=(_+o)*t+l,x=(_+1)*d+1;for(let y=0;y<f;y++)g[x++]=m[v++]}}else for(let m=0;m<u;m++){const g=((m+o)*t+l)*4;h.data.set(i.subarray(g,g+f*4),((m+1)*d+1)*4)}return{img:h,dx:l-1,dy:o-1}}b.glyph=(e,t)=>{const r=e>=0?ro[e&67108863]:void 0;if(!r){if(ju){Ve=null,t[0]=-1;for(let o=1;o<8;o++)t[o]=0;return}for(let o=0;o<8;o++)t[o]=0;return}let i=null;if(Ir.size!==0){const o=Ir.get(e);if(o!==void 0){if(Ir.delete(e),kf-=o.r.bytes,o.faces!==null&&(o.faces!==ls||!Tg()))r.bgen=-1;else if(o.e===r&&o.bgen===to&&o.dpr===ge&&o.gen===Ql&&(i=o.r,i.scanned>=0)){const a=j2(r,()=>i.scanned);i=i.empty?Wd:{...i,color:a,scanned:-1}}}}if(i===null){if(ju||vi()){Ve=null,t[0]=-1;for(let o=1;o<8;o++)t[o]=0;return}if(Bt.size!==0&&Bt.delete(e),_n.size!==0&&_n.delete(e),ga&&Bt.size===0&&_n.size===0&&Hl(),i=wg(r,e),i.empty&&vi()){Ve=null,t[0]=-1;for(let o=1;o<8;o++)t[o]=0;return}}JR(r,i),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},b.glyphsAheadAble=()=>!X&&typeof requestIdleCallback=="function",b.glyphsAhead=(e,t)=>{if(b.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&Bt.size<vR;r++){const i=e[r]|0;(i&-268435456)!==0||!ro[i&67108863]||Ir.has(i)||_n.has(i)||Bt.add(i)}Hd(),as(0)}};const Q2=(e,t,r,i=null)=>{if(!(r.bytes>ag)){for(;Ir.size!==0&&(Ir.size>=A2||kf+r.bytes>ag);){const o=Ir.keys().next().value;kf-=Ir.get(o).r.bytes,Ir.delete(o)}Ir.set(e,{e:t,r,bgen:to,dpr:ge,gen:Ql,faces:i}),kf+=r.bytes}};function $o(){Ir.clear(),kf=0,Bt.clear(),Kd(),Jl&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(Jl),Jl=0),Zl&&(clearTimeout(Zl),Zl=0),Yo&&(document.removeEventListener("visibilitychange",Yo),Yo=null),Hl()}function ZR(){Yo||(Yo=()=>{document.hidden||(document.removeEventListener("visibilitychange",Yo),Yo=null,as(0))},document.addEventListener("visibilitychange",Yo))}const J2=e=>{const t=ts(e.style);return t?e.style&32&&ug(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&wi.get(t)===void 0:!1};function as(e){if(!(X||vi()||Jl||Zl||Yo||Bt.size===0)&&typeof requestIdleCallback=="function"){if(e>0){Zl=setTimeout(()=>{Zl=0,as(0)},e);return}Jl=requestIdleCallback(mA)}}const eA=e=>{if(X||ri||Q!==0||e<F2||kt.size>0||e-dc<S2||Ue&&!br()||tr||Gt)return!0;if(!Xt)return!1;for(let t=0;t<Ze;t++){const r=le[t];if(!(t===Q||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<S2||r.prewarmInFlight&&!nm(r.extParallel)||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function tA(e,t,r){const i=new OffscreenCanvas(1,1),o=i.getContext("2d"),a=new OffscreenCanvas(1,1),l=a.getContext("2d",{willReadFrequently:!0}),s=()=>!o||!l||typeof o.isContextLost=="function"&&o.isContextLost()||typeof l.isContextLost=="function"&&l.isContextLost();typeof a.addEventListener=="function"&&a.addEventListener("contextlost",()=>self.postMessage({failed:!0})),l&&(l.fillStyle="#000",l.textBaseline="alphabetic");let f="",u="",d=Promise.resolve();const p=new Map,h=({faces:_,use:v,lang:x})=>{for(const[y,w,E,A]of _)p.set(y,new FontFace(w,E,A));return x&&l&&"lang"in l&&(o.lang=l.lang=x),Promise.all(v.map(y=>p.get(y).load())).then(()=>{self.fonts.clear();for(const y of v)self.fonts.add(p.get(y));for(const y of[...p.keys()])v.includes(y)||p.delete(y);f=u=""})},m=([_,v,x,y,w],E)=>{v!==f&&(o.font=v,f=v);const A=o.measureText(_),R=[A.actualBoundingBoxLeft,A.actualBoundingBoxRight,A.actualBoundingBoxAscent,A.actualBoundingBoxDescent],M=e(a,l,_,x,E,y,...R,u);if(!M)return[[0,0,0,0,-1,...R],null];u=M.font;const F=w?r(M.img):0,S=t(M.img);return!S||S.img.width>512||S.img.height>512?[[0,0,0,0,F,...R],null]:[[S.img.width,S.img.height,M.x0+S.dx,M.y0+S.dy,F,...R],S.img.data]},g=({id:_,sc:v,glyphs:x})=>{if(s()){self.postMessage({failed:!0});return}const y=[],w=[];let E=0;for(const M of x){const[F,S]=m(M,v);if(s()){self.postMessage({failed:!0});return}y.push(...F),S&&(w.push(S),E+=S.length)}const A=new Uint8ClampedArray(E);let R=0;for(const M of w)A.set(M,R),R+=M.length;self.postMessage({id:_,meta:y,px:A},[A.buffer])};self.onmessage=({data:_})=>{d=d.then(()=>_.use?h(_):g(_)).catch(()=>self.postMessage({failed:!0}))}}const rA=32,nA=1<<20,iA=e=>4*Math.min(512,Math.ceil(e.size*ge*1.25)+4)**2;let Jt=null,yg=-1,ls=[],qd=!1;const Tg=()=>{if(ri&&qd)return!0;let e=0;for(const t of document.fonts)if(ls[e++]!==t||fg.get(t)[4]!==cg(t))return!1;return e!==ls.length?!1:(qd=!0,!0)},vu=new Map,wu=new Map;let oA=1,Eu=0;const _n=new Map,qa=new Map,aA=e=>{if(e.length!==1)return!1;const t=e.charCodeAt(0);return t>32&&t<127||t>=19968&&t<=40869||t>=12353&&t<=12435||t>=12449&&t<=12534||t===12540||t>=12289&&t<=12290||t>=12298&&t<=12305||t>=65281&&t<=65374||t>=44032&&t<=55203},lA=e=>{const t=e.c.charCodeAt(0);return`${e.weight}/${e.style}/${t<127?"l":t>=44032&&t<=55203?"k":t>=19968&&t<=40869?"h":t>=12353&&t<=12543?"n":"p"}`},sA={h:"\u9AA8",n:"\u3042",p:"\uFF0C"};function Z2(e,t){const r=vu.get(e);vu.delete(e);for(const{key:i,kind:o,probe:a}of r.list)a?qa.get(o)===e&&qa.delete(o):_n.get(i)===e&&(_n.delete(i),t&&Bt.add(i))}function Kd(e=!1){for(const t of[...vu.keys()])Z2(t,e);_n.clear()}function Rg(e=!1){Jt&&Jt.terminate(),Jt=!1,Kd(e),wu.clear(),Eu=0}function fA(){Jt&&(Jt.terminate(),Jt=null),yg=-1,ls=[],qd=!1,qa.clear(),Kd(!1),wu.clear(),Eu=0}function Ag(){Jt&&(Rg(!X),as(0),Hl())}function cA(){if(Jt===!1)return!1;if(Jt===null){if(Jt=!1,typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof Blob!="function"||b.env("INVAR_GLYPH_WORKER")==="0")return!1;try{const o=`(${tA})(${Y2},${$2},${Eg})`,a=URL.createObjectURL(new Blob([o],{type:"text/javascript"}));Jt=new Worker(a),URL.revokeObjectURL(a),Jt.onerror=l=>{l.preventDefault&&l.preventDefault(),Ag()},Jt.onmessageerror=Ag,Jt.onmessage=({data:l})=>uA(l)}catch{return Jt=!1,!1}}if(yg===to&&Tg())return!0;const e=[],t=[],r=new Set(ls),i=[...document.fonts];for(const o of i){const a=fg.get(o);if(!a||a[4]!==cg(o))return Rg(!0),!1;if(e.push(a[0]),r.has(o))continue;let l=a[2];const s=typeof l=="string"&&/^url\((".*")\)$/.exec(l);s&&(l=`url(${JSON.stringify(new URL(JSON.parse(s[1]),document.baseURI).href)})`),t.push([a[0],a[1],l,a[3]])}return ls=i,yg=to,Kd(!0),qa.clear(),Jt.postMessage({use:e,faces:t,lang:document.documentElement?.lang||""}),!0}function Hd(){if(Bt.size===0||X||Q!==0||vi()||!cA())return;let e=[],t=[],r=0;const i=()=>{if(e.length===0)return;const l=oA++;vu.set(l,{gen:to,under:Ql,sc:ge,list:e}),wu.set(l,r),Eu+=r;for(const{key:s,kind:f,probe:u}of e)u?qa.set(f,l):_n.set(s,l);Jt.postMessage({id:l,sc:ge,glyphs:t}),e=[],t=[],r=0},o=(l,s,f,u)=>{const d=iA(s),p=l>>>26&7;(e.length>=rA||r>0&&r+d>nA)&&i(),r+=d,e.push({key:l,e:s,kind:f,probe:u}),t.push([s.c,za(s.size,s.weight,s.style),za(s.size*ge,s.weight,s.style),p<4?H2(p):0,ts(s.style)>0])},a=new Set;for(const l of Bt){if(Ir.size+_n.size+e.length>=A2||Eu+r>ag)break;const s=ro[l&67108863];if(!s||J2(s)){Bt.delete(l);continue}if(!aA(s.c)||s.style&32&&Gd(s.c)&&!dg(s.style))continue;const f=lA(s),u=qa.get(f);u!==!1&&(u===void 0&&!a.has(f)&&(a.add(f),o(0,{c:sA[f[f.length-1]]||s.c,size:s.size,weight:s.weight,style:s.style,bgen:-1},f,!0)),Bt.delete(l),o(l,s,f,!1))}i()}function uA({id:e,meta:t,px:r,failed:i}){if(i){Ag();return}if(!Jt)return;Eu-=wu.get(e),wu.delete(e);const o=vu.get(e);if(!o){Hd(),Hl();return}if(!vi()&&o.gen===to&&o.sc===ge&&o.under===Ql&&Tg()){let a=0;o.list.forEach(({key:l,e:s,kind:f,probe:u},d)=>{const[p,h,m,g,_,...v]=t.slice(d*9,d*9+9),x=p*h*4,y=o.sc,w=a;if(a+=x,!u&&(_n.get(l)!==e||qa.get(f)!==!0))return;V2(s);const E=p===0?_<0?Wd:{empty:!0,bytes:0,scanned:_}:{empty:!1,key:l,img:new ImageData(r.slice(w,a),p,h),pw:p,ph:h,color:0,scanned:_,w:p/y,h:h/y,ox:m/y,oy:g/y,bytes:x},A=s.bl===v[0]&&s.br===v[1]&&s.ba===v[2]&&s.bd===v[3]&&(!u||dA(wg(s,0,!0),E));if(u||!A){qa.set(f,A);return}_n.delete(l),Q2(l,s,E,ls)})}Z2(e,!0),Hd(),as(0),Hl()}const dA=(e,t)=>e.empty!==t.empty||e.scanned!==t.scanned?!1:e.empty?!0:e.pw===t.pw&&e.ph===t.ph&&e.ox===t.ox&&e.oy===t.oy&&e.img.data.every((r,i)=>r===t.img.data[i]);function ev(){if(vi())return!1;const e=Bt.values().next().value;Bt.delete(e);const t=ro[e&67108863];if(!t||Ir.has(e)||J2(t))return!1;const r=wg(t,e,!0);return r.empty&&vi()?!1:(Q2(e,t,r),!0)}function pA(e){if(Bt.size===0||X||Q!==0||Xt||tr||Gt||vi()||Ue&&!br())return;const t=e+Gu*TR;for(;Bt.size!==0&&!vi()&&performance.now()<t;)ev();Hl()}function mA(e){if(Jl=0,X||vi())return;if(typeof document<"u"&&document.hidden){ZR();return}const t=performance.now();if(Hd(),eA(t)){as(M2);return}let r=0;for(;r<wR&&Bt.size!==0&&performance.now()-t<ER&&(!e||e.timeRemaining()>=yR);)ev()&&r++;as(r===0?M2:0),Hl()}b.glyphAheadStats=()=>({entries:Ir.size,bytes:kf,queued:Bt.size,idle:Jl!==0,timer:Zl!==0});const Vd=(e,t,r,i,o,a,l,s)=>{if(!t||e.isContextLost()===!0)return!1;lr.size&&Cx(r,i,o,a);const f=Math.floor(i/Se);e.bindTexture(e.TEXTURE_2D_ARRAY,t);const u="unpackColorSpace"in e&&e.unpackColorSpace!=="srgb",d=u?e.unpackColorSpace:null;if(u)try{e.unpackColorSpace="srgb"}catch{}s&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let p=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,i-f*Se,f,o,a,1,e.RGBA,e.UNSIGNED_BYTE,l)}catch{p=!1}finally{if(s&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u)try{e.unpackColorSpace=d}catch{}}return p},Mg=[],Sg=()=>{$o(),Ql++,Bd=!1;const e=Mg[Q]||(Mg[Q]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,b.requestFrame())},tv=()=>{qd=!1;const e=Mg[Q];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},rv=500;let Fg=-1/0;const hA=()=>Lg().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:qr)),nv=()=>{Sg(),b.requestFrame()},kg=()=>{if(X||!hA())return;const e=performance.now();if(e-Fg<rv){pm();return}Fg=e;const t=()=>{let r=!1,i=!1;for(const[o,a]of Lg()){if(!o||o.isContextLost())continue;if(!a){if(qr)continue;const s=Se,f=o.getParameter(o.MAX_TEXTURE_SIZE)|0,u=o.MAX_3D_TEXTURE_SIZE?o.getParameter(o.MAX_3D_TEXTURE_SIZE)|0:0,d=E1(o,yt,f,u);if(!d)break;qr=d,r=!0,Se!==s&&(i=!0,Vt=Array.from({length:yt},()=>[0,0]));continue}if(i&&a.atlasTex&&(o.deleteTexture(a.atlasTex),a.atlasTex=null,a.cvOk=!1,a.blPyCache=null),a.atlasTex)continue;const l=Dc(o,yt,Se);l&&(a.atlasTex=l,a.cvOk=!1,a.blPyCache=null,r=!0)}r&&nv()};Q===0?t():he(0,t)};b.glyphPut=(e,t,r)=>{if(!Ve||Ve.key!==e)return!1;kg();const i=Math.floor(r/Se);if(i<0||i>=yt||t+Ve.pw>Se||r-i*Se+Ve.ph>Se)return Ve=null,!1;if(Z==="webgpu"){const u=bt()?XA(t,r,Ve.img):!1,d=Ve.pw,p=Ve.ph;if(Ve=null,!u)return Sg(),!1;const h=Vt[i];return h[0]=Math.min(Se,Math.max(h[0],t+d)),h[1]=Math.min(Se,Math.max(h[1],r-i*Se+p)),!0}const o=!!Ve.color;let a=Vd(n,qr,t,r,Ve.pw,Ve.ph,Ve.img,o);if(Xt)for(let u=0;u<Ze;u++){const d=le[u];u!==Q&&d&&!d.closed&&d.gl&&(Vd(d.gl,d.atlasTex,t,r,Ve.pw,Ve.ph,Ve.img,o)||(a=!1))}const l=Ve.pw,s=Ve.ph;if(Ve=null,!a)return Sg(),!1;const f=Vt[i];return f[0]=Math.min(Se,Math.max(f[0],t+l)),f[1]=Math.min(Se,Math.max(f[1],r-i*Se+s)),!0},b.glyphPicture=(e,t)=>{if(!Ve||Ve.key!==e)return!1;const r=Ve.pw*Ve.ph;if(t.length<r*4)return!1;const i=Ve.img.data;for(let o=0;o<r*4;o+=4){const a=i[o+3];Ve.color?(t[o]=Math.round(i[o]*a/255),t[o+1]=Math.round(i[o+1]*a/255),t[o+2]=Math.round(i[o+2]*a/255)):t[o]=t[o+1]=t[o+2]=a,t[o+3]=a}return!0};let Dg=null,iv=null,Gf=null;b.atlasPut=(e,t,r,i,o)=>{Z!=="webgpu"&&kg();const a=Math.floor(t/Se);if(r<=0||i<=0||e<0||a<0||a>=yt||e+r>Se||t-a*Se+i>Se)return!1;const l=r*i;if(o.length<l)return!1;if(!Gf||l>Gf.length){const d=Se*Se;let p=Gf?Gf.length:1024;for(;p<l;)p*=2;p>d&&(p=d),Dg=new ArrayBuffer(p*4),iv=new Uint8Array(Dg),Gf=new Uint32Array(Dg)}for(let d=0;d<l;d++)Gf[d]=(o[d]&255)*16843009>>>0;const s=iv.subarray(0,l*4);if(Z==="webgpu"){if(!bt()||!WA(e,t,r,i,s))return!1;const d=Vt[a];return d[0]=Math.min(Se,Math.max(d[0],e+r)),d[1]=Math.min(Se,Math.max(d[1],t-a*Se+i)),!0}let f=Vd(n,qr,e,t,r,i,s,!1);if(Xt)for(let d=0;d<Ze;d++){const p=le[d];d!==Q&&p&&!p.closed&&p.gl&&!Vd(p.gl,p.atlasTex,e,t,r,i,s,!1)&&(f=!1)}if(!f)return!1;const u=Vt[a];return u[0]=Math.min(Se,Math.max(u[0],e+r)),u[1]=Math.min(Se,Math.max(u[1],t-a*Se+i)),!0};const Lg=()=>{const e=[[n,null]];if(Xt)for(let t=0;t<Ze;t++){const r=le[t];t!==Q&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};b.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(Se*Se*4));return Math.min(Math.max(2,Math.min(32,t)),bp)},b.atlasPagesNow=e=>e?1:yt,b.atlasPages=(e,t)=>{if(e)return t===1;if(t===yt)return!0;if(t<1||t>b.atlasPagesMost(!1)||Z==="pending")return!1;if(Z==="webgpu"){if(!bt()||!qA(t))return!1;for(yt=t,Vt.length=Math.min(Vt.length,t);Vt.length<t;)Vt.push([0,0]);return!0}t<yt&&lr.size&&Cx(0,t*Se,Se,(yt-t)*Se);const r=Math.min(t,yt),i=[];let o=!0;for(const[l,s]of Lg()){if(!l||l.isContextLost())continue;const f=s?s.atlasTex:qr,u=Dc(l,t);if(!u){o=!1;break}if(f&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),p=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,p),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let h=0;h<r;h++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,f,0,h),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,h,0,0,Se,Se);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(p)}if(i.push([l,s,u,f]),l.getError()!==l.NO_ERROR){o=!1;break}}if(!o){for(const[l,,s]of i)l.deleteTexture(s);return!1}let a=!1;for(const[l,s,f,u]of i)s?s.atlasTex=f:qr=f,u?l.deleteTexture(u):a=!0;for(yt=t,Vt.length=Math.min(Vt.length,t);Vt.length<t;)Vt.push([0,0]);return a&&nv(),!0},window.__mbref={};let Qo=null,yi=null,Wn=null;const ov=e=>"#"+(e&16777215).toString(16).padStart(6,"0");b.refBegin=(e,t,r,i)=>{Qo=document.createElement("canvas"),Qo.width=Math.round(e*r),Qo.height=Math.round(t*r),yi=Qo.getContext("2d"),yi.fillStyle=ov(i),yi.fillRect(0,0,Qo.width,Qo.height),yi.scale(r,r)},b.refText=(e,t,r,i,o,a,l,s)=>{for(let u=0;u<5;u++)s[u]=0;if(!yi)return;yi.font=za(t,r,i),yi.fillStyle=ov(l),yi.textBaseline="alphabetic",yi.fillText(e,o,a);const f=yi.measureText(e);s[0]=f.width,s[1]=-f.actualBoundingBoxLeft,s[2]=-f.actualBoundingBoxAscent,s[3]=f.actualBoundingBoxRight,s[4]=f.actualBoundingBoxDescent},b.refEnd=e=>Qo?(window.__mbref[e]=Qo.toDataURL("image/png"),Qo=yi=null,!0):!1,b.refFrame=e=>(Wn=e,!0);let qn=!1,tn=!1,oo=!1,Jo=null,zf=null;const av=new WeakMap;let Pg=!1,Xf=0,Yd=0,jd=20,Ti=null,Wf=null;function gA(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",i=r.lastIndexOf(`
`,t-1)+1,o=r.slice(i,t);if(!o)return 0;try{const a=Vr.getComputedStyle?.(e),l=a?a.font||`${a.fontStyle||"normal"} ${a.fontWeight||"400"} ${a.fontSize||"16px"} ${a.fontFamily||"sans-serif"}`:"16px sans-serif";if(Wf||(Wf=Be.createElement("canvas")?.getContext?.("2d")||null),Wf&&typeof Wf.measureText=="function"){Wf.font=l;let s=o;if(o.includes("	")){s="";for(const f of o)s+=f==="	"?" ".repeat(8-s.length%8):f}return Math.round(Wf.measureText(s).width)}}catch{}return e.scrollLeft||0}const Ka="\u2028",Cg=(e,t)=>t.replace(e===er?/[\r\n]/g:/\r/g,Ka);let Or="",ur=[0,0],dr=null;function Ug(e,t,r,i){Or=t,ur=[r,i],t=Cg(e,t);const o=e.value!==t||e.selectionStart!==r||e.selectionEnd!==i;e.value!==t&&(e.value=t),(e.selectionStart!==r||e.selectionEnd!==i)&&e.setSelectionRange(r,i),o&&typeof e.scrollWidth=="number"&&(r===0&&i===0?(e.scrollTop=0,e.scrollLeft=0):r===t.length&&i===t.length&&(e.scrollTop=e.scrollHeight,e.scrollLeft=e.scrollWidth))}function lv(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const yu=()=>Ha===4&&er?er:st,Zo=e=>e!=null&&(e===st||er!=null&&e===er);b.setIme=(e,t,r,i,o,a,l,s)=>{qn=e,dr=null;const f=yu(),u=f===st?er:st;e&&tn&&Be.activeElement===f?Ti=[t,r,o]:(Ti=null,Xf=t,Yd=r,jd=o,f===st&&f.style.width&&(f.style.width=""),f.style.left=`${t}px`,f.style.top=`${r}px`,f.style.height=`${o}px`),u&&(u.value&&(u.value=""),Be.activeElement===u&&(Tu=!0,u.blur(),Tu=!1)),e&&!tn&&Ug(f,a,l,s),e||(tn=!1,oo=!1,Ti=null,st&&st.style&&(st.style.width=""),er&&er.value&&(er.value="",f===er&&(Or="",ur=[0,0])),Zo(Be.activeElement)&&Be.activeElement.blur()),e&&Be.activeElement!==f&&$d()};const $d=()=>{Jo||yu().focus({preventScroll:!0})},sv={},_A=8,Qd=[sv,{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"},sv];let Ha=0,Tu=!1;b.imeAction=e=>{const t=Qd[e]?e:0;if(t===Ha)return;if(Qd[t]===Qd[Ha]){Ha=t;return}const r=tn;r&&fv(!1);const i=yu();Ha=t;const o=yu(),a=Qd[t];for(const l of["inputmode","enterkeyhint","autocorrect"])a[l]?o.setAttribute(l,a[l]):o.removeAttribute(l);i!==o&&(tn=!1,oo=!1,Ti=null,i&&i.style&&(i.style.width=""),i.value="",Or="",ur=[0,0],dr=null),Be.activeElement===i&&(tn=!1,oo=!1,Ti=null,i&&i.style&&(i.style.width=""),Tu=!0,i.blur(),Tu=!1),r&&Ce.text(1,"",0,0)},b.imeLetGo=()=>{tn&&fv(!0)};function fv(e){const t=yu(),r=t.cloneNode(!1);r.value="",t===st&&(r.style.width=""),av.get(t)?.abort(),t.parentNode.insertBefore(r,t),t===st?st=r:er=r,zf&&zf(r),tn=!1,oo=!1,Ti=null,Or="",ur=[0,0],dr=null;const i=Q;let o=!1,a=!1;if(t.addEventListener("compositionend",()=>{o=!0,a&&he(i,()=>Ng(t))},{once:!0}),Pg?t.addEventListener("input",()=>t.blur(),{once:!0}):t.blur(),!o){a=!0,Jo=t;return}Ng(t),e&&$d()}function Ng(e){Jo===e&&(Jo=null,qn&&$d()),e.value="",e.remove()}function xA({words:e,from:t,to:r},i,o){if(o>=t&&i.length-o===e.length-r&&i.startsWith(e.slice(0,t))&&i.endsWith(e.slice(r)))return[t,r,i.slice(t,o)];const a=Math.min(e.length,i.length);let l=i.length-o;if(l>e.length||!e.endsWith(i.slice(o)))for(l=0;l<a&&e[e.length-1-l]===i[i.length-1-l];)l++;let s=0;for(;s<a-l&&e[s]===i[s];)s++;return s>0&&(i.charCodeAt(s-1)&64512)===55296&&s--,l>0&&(i.charCodeAt(i.length-l)&64512)===56320&&l--,[s,e.length-l,i.slice(s,i.length-l)]}function bA(e,t,r,i,o,a){const l=t.length-(e.length-o);if(o>e.length||l<i||t.slice(0,i)!==e.slice(0,i)||t.slice(l)!==e.slice(o))return null;const s=t.slice(i,l);return s===a||r===l?s:null}function Jd(e,t){const r=Math.min(e.length,t.length);let i=0,o=0;for(;i<r&&e[i]===t[i];)i++;for(;o<r&&e[e.length-1-o]===t[t.length-1-o];)o++;return[i,o]}function vA(e,t,{held:r,from:i,to:o,said:a}){const l=e===er?[a.replace(/[\r\n]+$/,"").replace(/\r\n?|\n/g," "),a.replace(/\r\n?|\n/g," "),a.replace(/[\r\n]+/g,"")]:[a.replace(/\r\n?/g,`
`)],s=r.slice(0,i),f=r.slice(o);for(const u of l)if(t===s+u+f)return[s,f];for(const u of l){let d=null,p=-1;for(let h=u?t.indexOf(u):-1;h>=0;h=t.indexOf(u,h+1)){const m=[t.slice(0,h),t.slice(h+u.length)],g=Jd(r,m[0])[0]+Jd(r,m[1])[1];g>p&&([d,p]=[m,g])}if(d)return d}return null}function Ig(e,t,r,i){if(!r.includes(Ka))return r;const o=Cg(e,t),a=[];for(let f=0;f<o.length;f++)o[f]===Ka&&a.push(t[f]);const l=r.split(Ka).length-1;let s=i?a.length-l:0;return r.replaceAll(Ka,()=>a[s++]??Ka)}function Zd(e){if(!ti){const t=J.getBoundingClientRect();gc=t.left,_c=t.top,ti=!0,!Dr&&typeof t.width=="number"&&typeof t.height=="number"&&(t.width!==gr||t.height!==Yt)&&(Di=!0,b.requestFrame())}return[e.clientX-gc,e.clientY-_c]}function Ru(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function ep(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,i=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(i)?e:e+(r-i)}let qf=-1;function rn(e,t,r,i,o){if(X)return;const[a,l]=Zd(t),s=t.timeStamp>0?t.timeStamp:i!==void 0?i:t.timeStamp;qf=s>0?ep(s,o!==void 0?o:Ru(t)):s,bc&&e>=10&&Q===0&&(qf=w_=Math.max(qf,w_)),Ku=Math.max(Ku,qf),b.fingerFollowed=!1;try{Ce.pointer(e,a,l,r)}finally{qf=-1}ha&&e>=10&&Q===0&&!b.fingerFollowed&&cn.clear()}const cv=()=>{const e=Vr.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let Kf=null;function uv(e=window,t=0){const r=(T,k,ie,U)=>T.addEventListener(k,oe=>he(t,()=>ie(oe)),U),i=()=>!!Ce&&!X&&Z!=="pending"&&Z!=="none"&&(cl||!Iu()||Ft),o=(T,k,ie,U)=>T.addEventListener(k,oe=>he(t,()=>{i()&&ie(oe)}),U),a=(T,k)=>k?typeof T=="boolean"?{capture:T,signal:k}:T?{...T,signal:k}:{signal:k}:T,l=T=>T.pointerType==="touch",s=T=>(T.shiftKey?1:0)|(T.ctrlKey?2:0)|(T.altKey?4:0)|(T.metaKey?8:0),f=(T,k=!1)=>{Zf=T,cl&&Ce&&(k||T!==hp)&&Ce.key(0,T)};let u=null,d=null;r(e,"pointerdown",()=>{u=null,d=null},!0);const p=(T,k=null)=>(b.menuKept=!0,T(),u={kept:b.menuKept,pid:k},u.kept),h=(T,k)=>{const ie=U=>U.button===2||U.button===0&&U.ctrlKey&&so()===8&&!l(U)?2:U.button===1?3:0;o(T,"pointerdown",U=>{U.preventDefault(),f(s(U)),ti=!1;const oe=T===J?J:Ho||T,xe=U.pointerId|0,Ge=ie(U);if(kt.set(xe,{isTouch:l(U),el:oe,btn:Ge,clientX:U.clientX,clientY:U.clientY,ending:Jo}),Ms(),t===0&&fn.delete(U.pointerId),u={kept:!0,pid:xe},oe&&typeof oe.setPointerCapture=="function")try{oe.setPointerCapture(U.pointerId)}catch{}l(U)?(Aw(t,xe,ep(U.timeStamp,Ru(U))),rn(10,U,U.pointerId),cv()&&U_()):Ge===2?p(()=>rn(0,U,2),xe):(U.button===0||U.button===1)&&rn(0,U,Ge),qn&&$d()},a(void 0,k)),o(T,"pointermove",U=>{if(l(U)){if(t===0&&fn.has(U.pointerId))return;if(ha&&t===0){const xe=cn.get(U.pointerId);if(xe){Ew(xe,U);return}Lp(1/0)}const oe=typeof U.getCoalescedEvents=="function"?U.getCoalescedEvents():null;if(oe&&oe.length>0)for(let xe=0;xe<oe.length;xe++)rn(xe+1<oe.length?14:11,oe[xe],U.pointerId,U.timeStamp,Ru(U));else rn(11,U,U.pointerId);ha&&t===0&&b.fingerFollowed&&ww(U,oe)}else rn(1,U,0)},a(void 0,k)),bc&&t===0&&o(T,"pointerrawupdate",U=>{!Ar||!l(U)||!kt.has(U.pointerId|0)||(fn.has(U.pointerId)||fn.set(U.pointerId,{down:kt.get(U.pointerId|0),before:null,last:null,next:[],at:null,newest:-1,said:-1,past:!1}),_w(U))},a(void 0,k)),o(T,"pointerup",U=>{const oe=U.pointerId|0,xe=kt.get(oe);if(kt.delete(oe),Ms(),yo(t,oe),Yi(!0),t===0&&fn.delete(U.pointerId),d===oe){d=null;return}l(U)?(rn(12,U,U.pointerId),cv()&&U_()):U.button===0?rn(2,U,xe&&xe.btn===2?2:0):(U.button===1||U.button===2)&&rn(2,U,ie(U)),xe&&xe.ending&&xe.ending===Jo&&Ng(Jo)},a(void 0,k)),o(T,"touchmove",U=>{U.cancelable&&U.preventDefault()},a({passive:!1},k)),o(T,"touchend",U=>{qn&&U.cancelable&&U.preventDefault()},a({passive:!1},k)),o(T,"pointercancel",U=>(kt.delete(U.pointerId|0),Ms(),yo(t,U.pointerId|0),Yi(!0),t===0&&fn.delete(U.pointerId),l(U)?rn(13,U,U.pointerId):rn(3,U,0)),a(void 0,k)),o(T,"lostpointercapture",U=>{yo(t,U.pointerId|0)},a(void 0,k)),o(T,"pointerleave",U=>{const oe=U.relatedTarget,xe=oe===J||oe!=null&&(oe===Ho||bi.includes(oe));U.pointerType==="mouse"&&!xe&&Ce.pointer(7,-1,-1,0)},a(void 0,k)),r(T,"auxclick",U=>{U.button===1&&U.preventDefault()},a(void 0,k)),o(T,"wheel",U=>{const oe=U.deltaMode===1?16:U.deltaMode===2?Yt:1,[xe,Ge]=Zd(U),wt=(U.shiftKey?1:0)|(U.ctrlKey?18:0)|(U.altKey?4:0)|(U.metaKey?8:0);let qe=U.deltaX*oe,St=U.deltaY*oe;U.shiftKey&&!U.ctrlKey&&!U.altKey&&!U.metaKey&&qe===0&&St!==0&&(qe=St,St=0),Xe&&(Xe.wheelUntil=performance.now()+ba),F2=performance.now()+RR,b.wheelKept=!0,Ce.wheel(xe,Ge,qe,St,(U.deltaMode===1?4:0)|wt<<4),(!U.ctrlKey||b.wheelKept)&&U.preventDefault()},a({passive:!1},k))};Kf=h;const m={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},g={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},_=T=>/^Key[A-Z]$/.test(T)?T.slice(3).toLowerCase():/^Digit[0-9]$/.test(T)?T.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[T]||"",v=new Set(["r","w","t","n","l","q","v"]),x=new Set(["Shift","Control","Alt","Meta","OS"]),y=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),w=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),E=new Map;r_.set(t,E);const A=new Map,R=T=>{x.has(T.key)&&f(s(T),!0)},M=new Map,F=(T,k)=>ew?.(T,k.location,k.keyCode,k.mods,k.code,k.key),S=T=>({location:T.location|0,keyCode:T.keyCode|0,code:T.code||"",key:T.key||"Unidentified",mods:s(T)|(T.getModifierState?.("CapsLock")?16:0)|(T.getModifierState?.("NumLock")?32:0)}),D=T=>T.isComposing||T.keyCode===229?4:0;let C=null;const K=()=>{if(!C)return;const{k:T,flags:k,timer:ie}=C;C=null,e.clearTimeout(ie),!(!sp||!qn)&&(M.set(T.code,T),F(k,T))},L=T=>{if(!sp||!qn||!Zo(T.target))return;const k=S(T),ie=1|(T.repeat?2:0)|D(T);if(C){if(k.code==="ControlLeft")return;k.code==="AltRight"&&(k.key==="AltGraph"||T.getModifierState?.("AltGraph"))?(e.clearTimeout(C.timer),C=null):K()}if(k.code==="ControlLeft"&&!M.has(k.code)&&/win/i.test(navigator.userAgentData?.platform||navigator.platform||"")){if(T.getModifierState?.("AltGraph"))return;C={k,flags:ie,timer:e.setTimeout(()=>he(t,K),50)};return}M.set(k.code||k.key,k),F(ie,k)},N=T=>{K();const k=S(T);if(!M.delete(k.code||k.key)){if(k.code!=="PrintScreen"||!sp||!qn||!Zo(T.target))return;F(1,k)}if(T.key==="Meta"&&so()===8)for(const[ie,U]of[...M].reverse())w.has(U.code)||y.has(U.key)||(M.delete(ie),F(16,{...U,mods:k.mods}));F(D(T),k)},I=()=>{C&&e.clearTimeout(C.timer),C=null,M.size&&(M.clear(),F(8,{location:0,keyCode:0,mods:0,code:"",key:""}))};o(e,"keydown",T=>{if(L(T),(T.key==="Meta"||T.key==="OS")&&so()===8){for(const k of E.values())k.meta=!0;for(const k of A.values())k.meta=!0}else if(!y.has(T.key)&&!w.has(T.code)){const k=T.code||T.key;k&&(E.set(k,{meta:!!T.metaKey}),t_=t_+1&2147483647)}R(T)},!0),o(e,"keyup",T=>{N(T),R(T)},!0);const q=T=>Te?.(Xw,0,T?1:0),z=(T,k,ie)=>{k&&T&&A.set(T.code||T.key,{code:k,meta:!!T.metaKey}),Ce.key(k,ie|(T?.repeat?262144:0))};let W=!0,G=null;const H=(T,k,ie)=>{W=p(()=>z(T,k,ie)),G=u,W&&T.preventDefault()},$=T=>!!T?.closest?.("#a11y"),fe=T=>!Zo(T)&&!$(T)&&(!!T?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(T?.tagName)),ae=(T,k)=>{Ce.key(T,k),Te?.(Zu,T,k)},pe=()=>{if(E.clear(),I(),q(!1),A.size){const T=[...A.values()];A.clear();for(const k of T)Te?.(Zu,k.code,0)}f(0,!0)};o(e,"keyup",T=>{if(T.key==="Meta"||T.key==="OS"){if(so()===8)for(const[U,oe]of E)oe.meta&&E.delete(U)}else{const U=T.code||T.key;U&&E.delete(U)}if(T.code==="Space"&&q(!1),T.isComposing||T.keyCode===229)return;if(T.key==="Meta"||T.key==="OS"){if(so()===8){const U=s(T),oe=[];for(const[xe,Ge]of A)Ge.meta&&(A.delete(xe),oe.push(Ge.code));for(const xe of oe)Te?.(Zu,xe,U)}return}const k=T.code||T.key;if(T.key==="ContextMenu"&&W&&!fe(T.target)&&T.preventDefault(),G&&(T.key==="ContextMenu"||T.key==="F10")){const U=G;G=null,e.setTimeout(()=>he(t,()=>{u===U&&(u=null)}),100)}const ie=A.get(k);ie&&(A.delete(k),Te?.(Zu,ie.code,s(T)))},!0),r(e,"contextmenu",T=>{if(T.defaultPrevented||fe(T.target))return;const k=u;if(u=null,kt.size>(k&&kt.has(k.pid)?1:0)||(k?k.kept:$(T.target))){T.preventDefault();return}if(!k)return;const U=k.pid===null?void 0:kt.get(k.pid);if(U){kt.delete(k.pid),Yi(!0),d=k.pid;try{U.el.releasePointerCapture(k.pid)}catch{}rn(3,T,0)}pe()}),r(e,"blur",()=>{u=null,pe()});let ve=0,we=!1,ee=NaN,O=NaN,j=null;const ce=T=>{const k=T.dataTransfer&&T.dataTransfer.types;return k?typeof k.contains=="function"&&!Array.isArray(k)?k.contains("Files"):Array.from(k).includes("Files"):!1},me=T=>{T.wid=t,b.post("invar.drop",JSON.stringify(T),null)},De=T=>{we=!0;const[k,ie]=Zd(T);if(k===ee&&ie===O)return;ee=k,O=ie;const U=JSON.stringify({type:"over",x:k,y:ie,wid:t});if(j&&Mr.length>0&&Mr[Mr.length-1]===j){j[1]=U,j[3]=Ju("invar.drop")+Ju(U);return}const oe=Mr.length;b.post("invar.drop",U,null),j=Mr.length===oe+1?Mr[oe]:null},it=T=>{const k=we;ve=0,we=!1,ee=NaN,O=NaN,j=null,k&&T&&me({type:"left"})};r(e,"dragenter",T=>{ce(T)&&(T.preventDefault(),ve++,De(T))}),r(e,"dragover",T=>{if(ce(T)){if(T.preventDefault(),T.dataTransfer)try{T.dataTransfer.dropEffect="copy"}catch{}De(T)}}),r(e,"dragleave",T=>{we&&(ve=Math.max(0,ve-1),ve===0&&it(!0))}),r(e,"drop",T=>{if(!ce(T)){it(!0);return}T.preventDefault(),it(!1);const[k,ie]=Zd(T),U=b.dropFiles(T.dataTransfer);U>0?me({type:"drop",x:k,y:ie,pick:U,paths:[]}):me({type:"left"})}),r(e,"blur",()=>it(!0)),r(e,"pagehide",()=>{E.clear(),r_.delete(t)}),r(Be,"visibilitychange",()=>{Be.hidden&&(pe(),yo(t))}),r(e,"blur",()=>yo(t)),r(e,"pagehide",()=>yo(t)),r(Be,"freeze",()=>yo(t));const Oe=T=>so()===8?T.metaKey:T.ctrlKey,ot=(T,k)=>Oe(T)&&(v.has(k)&&!(k==="l"&&T.shiftKey)||!T.altKey&&!(T.ctrlKey&&T.metaKey)&&["+","=","-","0"].includes(k)),xt=T=>{if(so()!==8||!T.ctrlKey||T.metaKey)return 0;const k=/^[a-z]$/i.test(T.key)?T.key.toLowerCase():/^Key[A-Z]$/.test(T.code)?T.code.slice(3).toLowerCase():T.key;return T.altKey?{b:20,f:21}[k]||0:T.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(k)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[k]||0},Hn=[],ne=(T,k,ie=o)=>Hn.push([T,k,ie]);ne("keydown",T=>{if(T.isComposing||T.keyCode===229)return;const k=s(T);if(rl&&g[T.key]){const oe=g[T.key];if(oe===54||oe===51&&k===1){H(T,oe,k);return}z(T,oe,k),T.preventDefault();return}if(rl&&(T.metaKey||T.ctrlKey||T.altKey)&&!m[T.key]){if(T.getModifierState?.("AltGraph")&&!T.metaKey)return;const xe=T.key.length===1&&T.key.charCodeAt(0)>=32&&T.key.charCodeAt(0)<127?T.key.toLowerCase():_(T.code);xe&&!ot(T,xe)&&(z(T,1e3+xe.charCodeAt(0),k),T.preventDefault());return}if(!rl&&so()===8&&T.ctrlKey&&!T.altKey&&!T.metaKey&&!T.shiftKey&&T.key.toLowerCase()==="o"){z(T,7,1),Ce.key(3,0),T.preventDefault();return}const ie=!rl&&xt(T);if(ie){z(T,ie,T.shiftKey?1:0),T.preventDefault();return}if((T.metaKey||T.ctrlKey)&&!m[T.key]){const oe=T.key.toLowerCase(),xe=Oe(T)?{a:12,c:13,x:14}[oe]:void 0;xe?(z(T,xe,k),T.preventDefault()):oe.length===1&&!ot(T,oe)&&(z(T,1e3+oe.charCodeAt(0),k),T.preventDefault());return}if(!rl&&T.key==="F10"&&k===1){H(T,51,k);return}const U=m[T.key];if(U===54){H(T,U,k);return}U&&(z(T,U,k),T.preventDefault())}),o(e,"keydown",T=>{const k=T===ap;if(k&&(ap=null),T.defaultPrevented&&!k||Zo(T.target)||qn||T.isComposing||T.keyCode===229||T.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(T.target?.tagName)||!rl&&T.altKey&&!T.shiftKey&&!T.ctrlKey&&!T.metaKey&&T.key==="ArrowLeft"&&Sv(T))return;const ie=s(T);if(!rl&&T.key==="F10"&&ie===1){H(T,51,ie);return}const U=m[T.key];if(U===54){H(T,U,ie);return}if(U){z(T,U,ie),T.preventDefault();return}const oe=T.key.length===1?T.key.toLowerCase():"";if(!oe||ot(T,oe))return;T.code==="Space"&&!T.repeat&&q(!0);const xe=Oe(T)?{a:12,c:13,x:14}[oe]:void 0;z(T,xe??1e3+oe.charCodeAt(0),ie),T.preventDefault()}),o(e,"mouseup",T=>{T.button===3&&Sv(T)});const te=T=>!T||T==="insertText"||T==="insertLineBreak"||T==="insertParagraph",Y=/^(\r\n?|\n)$/,re=(T,k)=>{(T!==ur[0]||k!==ur[1])&&Ce.text(3,"",T,k)},de=(T,k,ie)=>{re(T,k),(k>T||ie)&&Ce.text(0,ie,0,0)};ne("beforeinput",(T,k)=>{if(T.isComposing||tn||!T.isTrusted&&dr?.said)return;const ie=T.data??T.dataTransfer?.getData("text/plain"),U=ie&&/[\r\n]/.test(ie)&&T.isTrusted?ie:null;U&&k===er&&/^[\r\n]+$/.test(U)&&T.cancelable&&T.preventDefault();const oe=dr={e:T,field:k,text:ie,said:U},xe=()=>Object.assign(oe,{held:k.value,from:k.selectionStart,to:k.selectionEnd,on:k.ownerDocument.activeElement===k});xe();const Ge=new AbortController;for(const wt of T.composedPath())wt.addEventListener("beforeinput",qe=>{qe===T&&xe()},{signal:Ge.signal});e.setTimeout(()=>{Ge.abort(),he(t,()=>{dr===oe&&(dr=null)})},0)},(T,k,ie,U)=>o(T,k,ie,{...U,capture:!0})),ne("input",(T,k)=>{if(T.isComposing||tn)return;const ie=dr?.field===k&&dr.on&&!dr.e.defaultPrevented?dr:null,U=Or,oe=Cg(k,U),xe=k.value,Ge=k.selectionStart,wt=T.data??ie?.text,{held:qe,from:St,to:fo}=ie||{held:oe,from:ur[0],to:ur[1]};let Xr=ie?.said||(/[\r\n]/.test(T.data||"")?T.data:null),co=null;if((!ie?.said||T.isTrusted&&k===Be.activeElement&&!k.readOnly&&!k.disabled)&&(Xr&&(co=vA(k,xe,{held:qe,from:St,to:fo,said:Xr})),!co&&!ie?.said&&(Xr=bA(qe,xe,Ge,St,fo,wt),!ie&&Xr!==wt&&Xr?.includes(Ka)&&qe.slice(St,fo).includes(Ka)&&(Xr=null),Xr!==null&&(co=[qe.slice(0,St),qe.slice(fo)]))),(co||!ie?.said)&&(dr=null),co){const[Wr,tc]=co;let Rt=Jd(oe,Wr)[0];const uo=Math.min(Jd(oe,tc)[1],oe.length-Rt);let Vn=oe.length-uo,At=tc.length-uo;Rt>0&&(oe.charCodeAt(Rt-1)&64512)===55296&&Rt--,Vn<oe.length&&(oe.charCodeAt(Vn)&64512)===56320&&(Vn++,At++);const rc=U.slice(Rt,Vn),ds=Ig(k,rc,Wr.slice(Rt),!1),ps=Ig(k,rc,tc.slice(0,At),!0),ol=ds+Xr+ps,$e=Rt+ds.length+Xr.length;if(ol===Xr&&Rt===Vn&&Y.test(Xr)&&te(T.inputType)){re(Rt,Vn),ae(7,0),Ug(k,U.slice(0,Rt)+`
`+U.slice(Vn),Rt+1,Rt+1);return}de(Rt,Vn,ol),ps&&Ce.text(3,"",$e,$e),Ug(k,U.slice(0,Rt)+ol+U.slice(Vn),$e,$e);return}let[Ht,Zt,il]=xA({words:oe,from:ur[0],to:ur[1]},xe,Ge);if(il=Ig(k,U.slice(Ht,Zt),il,!1),Ht===Zt&&Y.test(il)&&te(T.inputType))re(Ht,Zt),ae(7,0),Or=U.slice(0,Ht)+`
`+U.slice(Zt),ur=[Ht+1,Ht+1];else{de(Ht,Zt,il);const Wr=Ht+il.length;Or=U.slice(0,Ht)+il+U.slice(Zt),ur=[Wr,Wr]}}),ne("blur",()=>{dr&&(dr.on=!1),!Tu&&qn&&fp()>0&&!Zo(Be.activeElement)&&(Ce.text(7,"",0,0),b.requestFrame())},r);const ye=T=>{const k=[...T.clipboardData?.files||[]],ie=Ha===_A&&qn&&Zo(T.target),U=k.length||ie?o3(T.clipboardData?.getData("text/html")):"";if(k.length||U){const oe={files:k,html:U,text:T.clipboardData.getData("text/plain")||""};Fu=oe,ae(1118,so()),!k.length&&Fu===oe&&(Fu=null)}else{const oe=T.clipboardData?.getData("text/plain")||"";if(oe&&Zo(T.target))Ce.text(8,oe,0,0);else if(oe)return}T.preventDefault()};ne("paste",ye),o(e,"paste",T=>{Zo(T.target)||ye(T)}),ne("compositionstart",(T,k)=>{if(tn=!0,oo=!1,dr=null,Ti=null,k===st){const ie=gA(k),U=Math.max(k.scrollWidth||0,ie)+1024;k.style.left=`${Xf-ie}px`,k.style.width=`${U}px`,k.scrollLeft=0}}),ne("compositionupdate",T=>{const k=T.data||"";k&&(oo=!0),Pg=!0;try{Ce.text(1,k,k.length,0)}finally{Pg=!1}}),ne("compositionend",(T,k)=>{const ie=oo;tn=!1,oo=!1;const U=Ti;if(Ti=null,k===st&&(k.style.width=""),U&&(T.data||!ie)){const[Ge,wt,qe]=U;Xf=Ge,Yd=wt,jd=qe,k.style.left=`${Ge}px`,k.style.top=`${wt}px`,k.style.height=`${qe}px`}else k===st&&(k.style.left=`${Xf}px`);const[oe,xe]=ur;if(T.data){Or=Or.slice(0,oe)+T.data+Or.slice(xe);const Ge=oe+T.data.length;ur=[Ge,Ge]}else ie&&(Or=Or.slice(0,oe)+Or.slice(xe),ur=[oe,oe]);Ce.text(1,"",0,0),T.data&&Ce.text(0,T.data,0,0)}),zf=T=>{const k=typeof AbortController=="function"?new AbortController:null;k&&av.set(T,k);for(const[ie,U,oe]of Hn)oe(T,ie,xe=>U(xe,T),k?{signal:k.signal}:void 0)};for(const T of[st,er])T&&zf(T);const Le=()=>he(t,()=>{Di=!0,ti=!1,b.requestFrame()});if(r(e,"resize",Le),r(e,"scroll",()=>{ti=!1}),t===0){const T=()=>{const k=Fp(e);(k===null||Li===null||kp(k,Li))&&!Dr&&et<0&&vo===0&&(vo=performance.now()+1500,Ts=180),Le()};r(e,"orientationchange",T),e.screen&&e.screen.orientation&&typeof e.screen.orientation.addEventListener=="function"&&r(e.screen.orientation,"change",T)}e.visualViewport&&(r(e.visualViewport,"resize",Le),r(e.visualViewport,"scroll",()=>{ti=!1,b.requestFrame()}));const _e=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),be=T=>{if(X)return;if(rr)try{rr.abort()}catch{}rr=typeof AbortController=="function"?new AbortController:null;const k=rr?rr.signal:void 0;if(ir){try{ir.disconnect()}catch{}ir=null}if(h(T,k),t===0){const ie=qu.get(T)||T;ie.addEventListener("webglcontextlost",AA,a(void 0,k)),ie.addEventListener("webglcontextrestored",()=>he(0,MA),a(void 0,k))}else T.addEventListener("webglcontextlost",ie=>{X||(ie.preventDefault(),he(t,qp))},a(void 0,k)),T.addEventListener("webglcontextrestored",()=>{X||he(t,()=>{X||(va(),Js(),sr=-1,le[t]&&le[t].texs&&le[t].texs.clear(),Zg(),b.requestFrame())})},a(void 0,k));_e&&(ir=new _e(Le),ir.observe(T))};if(ca=be,be(J),e.matchMedia){let T;const k=()=>{T&&T.removeEventListener("change",ie),T=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),T.addEventListener("change",ie)},ie=()=>{k(),b.requestFrame()};k()}}const wA=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];b.setCursor=e=>{Be.body.style.cursor=wA[e]||"default"},b.setSystemTip=e=>{const t=J||Be.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},b.clipboardSet=e=>b.clipboardSetThen(e),b.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},b.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,i=typeof t=="string"&&t.length>0;if(!r&&!i)return Promise.resolve(!1);const o=navigator.clipboard;if(!o)return Promise.resolve(!1);try{if(i&&o.write&&typeof ClipboardItem<"u"){const a={"text/html":new Blob([t],{type:"text/html"})};return r&&(a["text/plain"]=new Blob([e],{type:"text/plain"})),o.write([new ClipboardItem(a)]).then(()=>!0,()=>!1)}return r&&o.writeText?o.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function dv(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function pv(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function mv(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const i=r.width,o=r.height;if(!(i>0&&o>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const s=new OffscreenCanvas(i,o),f=s.getContext("2d");if(!f)throw new Error("no 2d context");return f.drawImage(r,0,0),s.convertToBlob({type:"image/png"})}const a=document.createElement("canvas");a.width=i,a.height=o;const l=a.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((s,f)=>a.toBlob(u=>u?s(u):f(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}b.clipboardImageThen=e=>{const t=dv(),r=pv();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const i=mv(e);return i?t.write([new r({"image/png":i})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Bg=0;const Va=new Map;function hv(){if(!Va.size)return;const e=Array.from(Va.values());Va.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}b.clipboardImageBegin=e=>{if(X)return 0;const t=dv(),r=pv();if(!t||!t.write||!r)return 0;let i,o;const a=new Promise((d,p)=>{i=d,o=p});a.catch(()=>{});const l=Bg=Bg>=1073741823?1:Bg+1,s={resolveBlob:i,rejectBlob:o,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},f=d=>{if(s.doneFired||s.cancelled||X)return;s.doneFired=!0,Va.delete(l),s.blobSettled||(s.blobSettled=!0,s.rejectBlob(new Error(d?"write settled early":"write rejected")));const p=s.onDone;s.onDone=null,p&&p(d===!0)};let u;try{u=t.write([new r({"image/png":a})])}catch(d){return s.cancelled=!0,s.blobSettled=!0,s.onDone=null,o(d),0}return Va.set(l,s),Promise.resolve(u).then(()=>f(!0),()=>f(!1)),l},b.clipboardImageFinish=(e,t)=>{const r=Va.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||X)){r.finishCalled=!0;try{const i=mv(t);if(!i){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof i.then=="function"){i.then(o=>{r.cancelled||X||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(o))},o=>{r.cancelled||X||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(o))});return}r.blobSettled=!0,r.resolveBlob(i)}catch(i){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))}}},b.clipboardImageCancel=e=>{const t=Va.get(e);t&&(Va.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let Gr=null,gv=[];b.textMenuOwn=e=>{gv=e?e.split(`
`).slice(0,8):[]},b.textMenu=(e,t,r,i,o,a)=>{if(!e){Gr&&(Gr.remove(),Gr=null);return}if(!Gr){Gr=document.createElement("div"),Gr.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])Gr.addEventListener(d,p=>p.stopPropagation());document.body.append(Gr)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),s=[[1,l?"\u526A\u5207":"Cut",()=>Ce.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>Ce.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,so())],[8,l?"\u5168\u9009":"Select all",()=>Ce.key(12,0)],...gv.map((d,p)=>[64,d,()=>Ce.key(60+p,0)])];Gr.replaceChildren();for(const[d,p,h]of s){if(!(a&d)||!p)continue;const m=document.createElement("button");m.textContent=p,m.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",m.addEventListener("click",g=>{g.stopPropagation(),Gr&&(Gr.remove(),Gr=null),h(),b.requestFrame()}),Gr.append(m)}const f=J.getBoundingClientRect(),u=r-48;Gr.style.left=f.left+t+i/2+"px",Gr.style.top=f.top+(u>=8?u:r+o+12)+"px"};const _v=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;b.wordAt=(e,t)=>{if(!_v)return-1;const r=_v.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},b.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),b.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>u_&&t.splice(0,t.length-u_)},b.benchMode=()=>Number(pp.get("bench")||0),b.exit=e=>{window.__done=e,document.title="DONE "+e},b.eventTime=()=>qf;const Og=new Map,Ya=new Map,tp=[];let ea=0,nt=0,ja=!1,$a=!1;function Gg(e){!jr||!jr.u||!jr.u.u_gamut||jr.gamutSent!==e&&(n.uniform1f(jr.u.u_gamut,e),jr.gamutSent=e)}function xv(e,t,r){let i=nt?1:0;if(e>0&&t){let o;if(r!==void 0)o=r?1:0;else if(e<=Ee)o=t.gamutP3?1:0;else if(t.gamutP3!==void 0)o=t.gamutP3?1:0;else return i;o&&!nt?i|=2:!o&&nt&&(i|=4)}return i}function EA(e){const t=e||(typeof window<"u"?window:null);try{return!!(t&&typeof t.matchMedia=="function"&&t.matchMedia("(color-gamut: p3)").matches)}catch{return!1}}function ss(){const e=nt,r=ea===1&&EA(Vr||(typeof window<"u"?window:null))?1:0;if(bt()&&Ie&&Ie.ctx&&Re&&Re.device&&!Re.lost){if((r?!$a:$a)||nt!==r){const i=a=>{const l={device:Re.device,format:Re.surfFmt,alphaMode:"premultiplied",usage:Uv};return a&&(l.colorSpace=a),l};let o=!1;if(r)try{Ie.ctx.configure(i("display-p3")),o=!0}catch{try{Ie.ctx.configure(i())}catch{}}else try{Ie.ctx.configure(i())}catch{}if($a=o,nt=o?1:0,nt!==e){x0(),Ie.blPyCache=null,Ie.cvOk=!1,Ie.swapOk=!1,Ie.solidBundle=null,pt=!0;for(const a of He.values())a&&a.shown&&jl(a)&&hu(a,a.layerView);b.requestFrame()}}return}if(n&&!(n.isContextLost&&n.isContextLost())){if((r?!ja:ja)||nt!==r){let i=!1;if(r){if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="display-p3",i=n.drawingBufferColorSpace==="display-p3"}catch{}if(i&&"unpackColorSpace"in n)try{n.unpackColorSpace="display-p3"}catch{}}else{if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in n)try{n.unpackColorSpace="srgb"}catch{}}if(ja=!!(r&&i),nt=ja?1:0,nt!==e){if(Q!==0&&le[Q]&&le[Q].texs)for(const[o,a]of le[Q].texs)o>It&&o<=Ia&&a&&(a.gen=-1);x0(),Fr=null,dt=!1,pt=!0,Et++;for(const o of He.values())o&&o.shown&&jl(o)&&hu(o,o.layerView);b.requestFrame()}}return}nt=0}function bv(){if(!le[0]){ss();return}for(let e=0;e<Ze;e++){const t=le[e];!t||e!==0&&(t.closed||t.closing)||he(e,ss)}}let Hf=null;function vv(e){if(!e||e.closed||e.closing||e.p3Unsub||ea!==1)return;const t=e.win;if(!(!t||typeof t.matchMedia!="function"))try{const r=t.matchMedia("(color-gamut: p3)");if(!r)return;const i=e.wid,o=()=>{ea===1&&!e.closed&&!e.closing&&he(i,ss)};typeof r.addEventListener=="function"?(r.addEventListener("change",o),e.p3Unsub=()=>{try{r.removeEventListener("change",o)}catch{}}):typeof r.addListener=="function"&&(r.addListener(o),e.p3Unsub=()=>{try{r.removeListener(o)}catch{}})}catch{}}function wv(e){if(!(!e||!e.p3Unsub)){try{e.p3Unsub()}catch{}e.p3Unsub=null}}function Ev(){if(Hf){try{Hf()}catch{}Hf=null}for(let e=1;e<Ze;e++)le[e]&&wv(le[e])}function yA(){if(ea!==1){Ev();return}if(!Hf&&typeof window<"u"&&typeof window.matchMedia=="function")try{const e=window.matchMedia("(color-gamut: p3)");if(e){const t=()=>{ea===1&&bv()};typeof e.addEventListener=="function"?(e.addEventListener("change",t),Hf=()=>{try{e.removeEventListener("change",t)}catch{}}):typeof e.addListener=="function"&&(e.addListener(t),Hf=()=>{try{e.removeListener(t)}catch{}})}}catch{}for(let e=1;e<Ze;e++){const t=le[e];t&&!t.closed&&!t.closing&&vv(t)}}b.setColorGamut=e=>{const t=e|0;return t!==0&&t!==1?!1:(ea=t,yA(),bv(),!0)},b.surfaceGamut=()=>nt?1:0;let Au=null,zg=null,rp=null;const Qa=[],Ja=()=>{Au=null},yv=()=>{for(const e of Qa)try{e()}catch{}Qa.length=0,Au=null,zg=null,rp=null},TA=e=>{if(rp===e)return Qa.length>0;if(yv(),rp=e,typeof window<"u"&&typeof window.addEventListener=="function"){window.addEventListener("resize",Ja,{passive:!0}),Qa.push(()=>{try{window.removeEventListener("resize",Ja)}catch{}});const t=window.visualViewport;t&&typeof t.addEventListener=="function"&&(t.addEventListener("resize",Ja,{passive:!0}),Qa.push(()=>{try{t.removeEventListener("resize",Ja)}catch{}}))}if(typeof MutationObserver=="function"&&e)try{const t=new MutationObserver(Ja);t.observe(e,{attributes:!0}),Qa.push(()=>{try{t.disconnect()}catch{}})}catch{}return typeof document<"u"&&document.fonts&&typeof document.fonts.addEventListener=="function"&&(document.fonts.addEventListener("loadingdone",Ja),Qa.push(()=>{try{document.fonts.removeEventListener("loadingdone",Ja)}catch{}})),Qa.length>0},Tv=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=Og.get(e);if(!t&&(t=matchMedia(e),Og.set(e,t),t)){const r=i=>{Ya.set(e,!!(i&&"matches"in i?i.matches:t.matches)),Ja(),b.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),Ya.set(e,!!t.matches),tp.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),Ya.set(e,!!t.matches),tp.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var Rv=()=>{for(const e of tp)e();tp.length=0,Og.clear(),Ya.clear(),yv(),Ev(),ea=0,nt=0,ja=!1,$a=!1};if(b.fontScale=()=>{if(typeof window>"u"||typeof document>"u"||!document.documentElement)return 1;const e=document.documentElement,t=window.devicePixelRatio||1;if(Au!==null&&rp===e&&zg===t)return Au;const r=TA(e);let i=1;try{const o=parseFloat(window.getComputedStyle(e).fontSize);Number.isFinite(o)&&o>4&&o<128&&(i=o/16)}catch{}return r&&(Au=i,zg=t),i},b.mediaMatches=e=>{if(Ya.has(e))return Ya.get(e);const t=Tv(e);return Ya.has(e)?Ya.get(e):!!(t&&t.matches)},b.reduceTransparency=()=>b.mediaMatches("(prefers-reduced-transparency: reduce)"),b.increaseContrast=()=>b.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])Tv(e);b.gpuMs=()=>-1,b.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let Mu=null;const Vf=[],fs=()=>window.history?.state?.invarBack??null;let Ri=fs(),ao="",Za=!1,Av=!1;const Yf=[],Xg=()=>{for(const e of Yf.splice(0))b.historyPush(e)},Mv=()=>({...typeof history.state=="object"?history.state:null,invarBack:ao}),Wg=e=>{if(Za=!0,!window.navigation){history[e]();return}const{committed:t,finished:r}=window.navigation[e]();t.catch(()=>{Za=!1,Xg()}),r.catch(()=>{})},qg=()=>{const e=fs()!==null;if(!(X||Za||Av||Vf[0]===void 0||e===Vf[0])){if(e)Wg("back");else if(window.parent===window&&window.__invarBootConfig?.history!==!1){ao=us();try{history.pushState(Mv(),""),Ri=ao}catch{}}}},RA=()=>{const e=Ri,t=Za;Ri=fs(),Za=!1;const r=e!==null&&Ri===null&&(t||us()===e),i=e===null&&Ri!==null,o=r||i&&t?ao:us(),a=o===ao;(us()!==o||i&&Ri!==ao)&&history.replaceState(i?Mv():history.state,"",o),i&&(Ri=ao),ao=o;const l=a&&(e!==null||Ri!==null);return r&&!t&&X?history.back():r&&!t&&Mu&&Vf[0]&&(Wg("forward"),Mu(2,0,1,0)),Xg(),qg(),l};b.setBack=e=>{Mu=e},b.backEnabled=e=>{Vf[Q]=e,Q===0&&qg()};const Sv=e=>!Mu||!Vf[Q]?!1:(e.preventDefault(),Mu(2,0,1,0),!0);let el=null,jf=!1;const AA=e=>{X||(e.preventDefault(),U0(!0),!X&&(mf(),Da.clear(),he(0,qp),el&&requestAnimationFrame(()=>{!X&&el&&el.restoreContext()})))},MA=()=>{if(!X){if(yt=1,Vt=[[0,0]],va(),Xt)for(let e=0;e<Ze;e++){const t=le[e];e===Q||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=Dc(t.gl,1,Se),t.cvOk=!1,t.blPyCache=null)}Js(),mf(),Dx(),Da.clear();for(const e of pi.values())e.prog=null;$c=null,mi=null,ff=null,cf=null,uf=null,df=null,Nt=null,sr=-1,lg(),Br(),Ji++;for(const e of He.values())e.tex=null,e.uploadedGen=0,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,jl(e)||$l(e,!0);for(const[e,t]of ht)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),Ps.delete(ct+":"+e),tl(e),t.pdf?jh(e,t):wd(e,t.bytes||t.blob,t.maxPx));el=null,jf=!0,!(Te&&(Te(Bp,0,0),X))&&b.requestFrame()}};b.drive=e=>mt.drive(e);const SA=4*1024*1024;let B=null,V=0,Kg=42;const nn=new Map;let Fv=1;const kv=typeof TextDecoder<"u"?new TextDecoder:null,np=e=>{if(kv)return kv.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let cs=null;function FA(){if(B)return Promise.resolve(B);if(cs)return cs;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=ku||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),cs=fetch(t).then(i=>i.ok&&!(i.headers.get("content-type")||"").includes("text/html")?i.arrayBuffer():null).then(i=>{if(!i||i.byteLength<8)return null;const o=new Uint8Array(i,0,4);return o[0]!==0||o[1]!==97||o[2]!==115||o[3]!==109?null:WebAssembly.instantiate(i,{})}).then(i=>{if(!i)return null;const o=i.instance.exports,a=o.ghostty_alloc(0,4096);if(!a)return null;B=o,V=a;try{const l=o.ghostty_type_json(),s=new Uint8Array(o.memory.buffer);let f=l;for(;s[f]!==0;)f++;const d=JSON.parse(np(s.subarray(l,f)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(Kg=d)}catch{}return B}).then(i=>(i||(cs=null),i)).catch(()=>(cs=null,null)),cs}catch{return cs=null,Promise.resolve(null)}}function Dv(e){const t=new DataView(B.memory.buffer),r=new Uint8Array(B.memory.buffer),i=V+440,o=l=>(t.setUint16(i,l,!0),r[i+2]=0,B.ghostty_terminal_get(e.term,30,i)===0&&r[i+2]!==0);let a=0;return o(1)&&(a|=1),o(2004)&&(a|=2),r[V]=0,B.ghostty_terminal_get(e.term,11,V)===0&&r[V]!==0&&(a|=4),t.setInt32(V,0,!0),B.ghostty_terminal_get(e.term,6,V)===0&&t.getInt32(V,!0)===1&&(a|=8),o(1007)&&(a|=16),o(1004)&&(a|=32),B.ghostty_terminal_get(e.term,31,V+112)===0&&(a|=64),r[V]=1,(B.ghostty_terminal_get(e.term,32,V)!==0||r[V]!==0)&&(a|=128),a}function Lv(e,t){if(!B)return null;const r=e>0?e:1,i=t>0?t:1;if(B.ghostty_terminal_new(0,V,r,i)!==0)return null;const o=new DataView(B.memory.buffer).getUint32(V,!0);if(B.ghostty_render_state_new(0,V)!==0)return B.ghostty_terminal_free(o),null;const a=new DataView(B.memory.buffer).getUint32(V,!0);if(B.ghostty_render_state_row_iterator_new(0,V)!==0)return B.ghostty_render_state_free(a),B.ghostty_terminal_free(o),null;const l=new DataView(B.memory.buffer).getUint32(V,!0);if(B.ghostty_render_state_row_cells_new(0,V)!==0)return B.ghostty_render_state_row_iterator_free(l),B.ghostty_render_state_free(a),B.ghostty_terminal_free(o),null;const s=new DataView(B.memory.buffer).getUint32(V,!0);new DataView(B.memory.buffer).setUint32(V,SA,!0),B.ghostty_terminal_set(o,28,V);let f=0,u=0;return B.ghostty_mouse_encoder_new(0,V)===0&&(f=new DataView(B.memory.buffer).getUint32(V,!0),new Uint8Array(B.memory.buffer)[V]=1,B.ghostty_mouse_encoder_set(f,5,V)),B.ghostty_mouse_event_new(0,V)===0&&(u=new DataView(B.memory.buffer).getUint32(V,!0)),{term:o,render:a,rowIt:l,cells:s,mouse:f,mouseEv:u}}function Pv(e,t){const r=t.length;if(r<=2816)new Uint8Array(B.memory.buffer).set(t,V+1280),B.ghostty_terminal_vt_write(e.term,V+1280,r);else{const i=B.ghostty_alloc(0,r);if(!i)return;new Uint8Array(B.memory.buffer).set(t,i),B.ghostty_terminal_vt_write(e.term,i,r),B.ghostty_free(0,i,r)}e.mouseSynced=!1}b.termOpen=(e,t)=>{const r=e>0?e:1,i=t>0?t:1;if(!B){const l=Fv++,s={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return nn.set(l,s),FA().then(f=>{const u=nn.get(l);if(!u||!u.pending)return;const d=f?Lv(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,b.requestFrame();return}Object.assign(u,d),u.pending=!1;const p=u.pendingOps;u.pendingOps=[];for(let h=0;h<p.length;h++){const m=p[h];m.op==="write"?Pv(u,m.data):m.op==="resize"?(B.ghostty_terminal_resize(u.term,m.cols,m.rows,m.cw,m.ch),u.mouseSynced=!1):m.op==="scroll"&&Cv(u,m.kind,m.value)}b.requestFrame()}),l}const o=Lv(r,i);if(!o)return 0;const a=Fv++;return nn.set(a,{...o,pending:!1,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),a},b.termWrite=(e,t)=>{const r=nn.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}B&&Pv(r,t)}},b.termResize=(e,t,r,i,o)=>{const a=nn.get(e);if(!a||a.closed)return;const l=t>0?t:1,s=r>0?r:1,f=i>0?i:8,u=o>0?o:16;if(a.pending){a.cols=l,a.rows=s,a.pendingOps.push({op:"resize",cols:l,rows:s,cw:f,ch:u});return}B&&(B.ghostty_terminal_resize(a.term,l,s,f,u),a.mouseSynced=!1)},b.termModes=e=>{const t=nn.get(e);return t&&t.closed?-1:t&&!t.pending&&B?Dv(t):0},b.termFrame=(e,t)=>{const r=nn.get(e);if(!r||r.pending||r.closed||!B||B.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let i=new DataView(B.memory.buffer),o=new Uint8Array(B.memory.buffer);t&1&&(i.setInt32(V,2,!0),B.ghostty_render_state_set(r.render,1,V)),B.ghostty_render_state_get(r.render,1,V);const a=i.getUint16(V,!0);B.ghostty_render_state_get(r.render,2,V);const l=i.getUint16(V,!0);B.ghostty_render_state_get(r.render,3,V);const s=i.getInt32(V,!0);o[V]=0,B.ghostty_render_state_get(r.render,11,V);const f=o[V]!==0;o[V]=0,B.ghostty_render_state_get(r.render,14,V);const u=o[V]!==0;o[V]=0,B.ghostty_render_state_get(r.render,12,V);const d=o[V]!==0;i.setInt32(V,1,!0),B.ghostty_render_state_get(r.render,10,V);const p=i.getInt32(V,!0);let h=0,m=0,g=!1;u&&(B.ghostty_render_state_get(r.render,15,V),h=i.getUint16(V,!0),B.ghostty_render_state_get(r.render,16,V),m=i.getUint16(V,!0),o[V]=0,B.ghostty_render_state_get(r.render,17,V),g=o[V]!==0);const _=B.ghostty_terminal_get(r.term,18,V)===0,v=_?o[V]:0,x=_?o[V+1]:0,y=_?o[V+2]:0,w=B.ghostty_terminal_get(r.term,19,V)===0,E=w?o[V]:0,A=w?o[V+1]:0,R=w?o[V+2]:0,M=B.ghostty_terminal_get(r.term,20,V)===0,F=M?o[V]:0,S=M?o[V+1]:0,D=M?o[V+2]:0;let C=0;f&&u&&(C|=1),d&&(C|=2),g&&(C|=4),M&&(C|=8),_&&(C|=16),w&&(C|=32);const K=Dv(r);i=new DataView(B.memory.buffer),o=new Uint8Array(B.memory.buffer);const L=V+16;i.setBigUint64(L,0n,!0),i.setBigUint64(L+8,0n,!0),i.setBigUint64(L+16,0n,!0),B.ghostty_terminal_get(r.term,9,L);const N=Number(i.getBigUint64(L,!0)&0xffffffffn)>>>0,I=Number(i.getBigUint64(L+8,!0)&0xffffffffn)>>>0,q=Number(i.getBigUint64(L+16,!0)&0xffffffffn)>>>0;let z=r.buf,W=0;const G=De=>{if(W+De<=z.length)return;let it=z.length*2;for(;it<W+De;)it*=2;const Oe=new Uint8Array(it);Oe.set(z.subarray(0,W)),z=r.buf=Oe},H=De=>{G(1),z[W++]=De&255},$=De=>{G(2),z[W++]=De&255,z[W++]=De>>>8&255},fe=De=>{G(4),z[W++]=De&255,z[W++]=De>>>8&255,z[W++]=De>>>16&255,z[W++]=De>>>24&255};H(1),H(s===2?2:s===1?1:0),$(a),$(l),$(h),$(m),H(p>=0&&p<=3?p:1),H(C),$(K),H(v),H(x),H(y),H(E),H(A),H(R),H(F),H(S),H(D),H(0),fe(N),fe(I),fe(q);const ae=W;$(0),fe(0);let pe=0,ve=!1;const we=V+512,ee=V+256,O=V+160,j=V+176,ce=V+192,me=BigInt(Kg);if(s!==0&&(i.setUint32(V,r.rowIt,!0),B.ghostty_render_state_get(r.render,4,V)===0))for(;B.ghostty_render_state_row_iterator_next_dirty(r.rowIt,V);){i=new DataView(B.memory.buffer),o=new Uint8Array(B.memory.buffer);const De=i.getUint16(V,!0);i.setUint32(ee,8,!0);let it=65535,Oe=65535;B.ghostty_render_state_row_get(r.rowIt,4,ee)===0&&(it=i.getUint16(ee+4,!0),Oe=i.getUint16(ee+6,!0)),$(De),$(it),$(Oe);const ot=W;$(0);let xt=0;if(i.setUint32(V,r.cells,!0),B.ghostty_render_state_row_get(r.rowIt,3,V)===0){let Hn=0;for(;B.ghostty_render_state_row_cells_next(r.cells);){const ne=Hn++;let te=0;if(B.ghostty_render_state_row_cells_get(r.cells,1,V)===0){const St=i.getBigUint64(V,!0);te=Number(St>>me&3n)}if(te===2||te===3)continue;i.setUint32(j,ce,!0),i.setUint32(j+4,64,!0),i.setUint32(j+8,0,!0);let Y=B.ghostty_render_state_row_cells_get(r.cells,9,j)===0?i.getUint32(j+8,!0):0;Y===1&&o[ce]===32&&(Y=0),Y>64&&(Y=64),o.fill(0,O,O+16),B.ghostty_render_state_row_cells_get(r.cells,2,O);const re=i.getUint16(O+12,!0)&2047,de=B.ghostty_render_state_row_cells_get(r.cells,6,V)===0,ye=de?o[V]:0,Le=de?o[V+1]:0,_e=de?o[V+2]:0,be=B.ghostty_render_state_row_cells_get(r.cells,5,V)===0,T=be?o[V]:0,k=be?o[V+1]:0,ie=be?o[V+2]:0;let U=!1,oe=0,xe=0,Ge=0;const wt=o[O+8];if(wt===2)oe=o[O+9],xe=o[O+10],Ge=o[O+11],U=!0;else if(wt===1&&(ve||(ve=B.ghostty_render_state_get(r.render,9,we)===0),ve)){const St=o[O+9]*3;oe=o[we+St],xe=o[we+St+1],Ge=o[we+St+2],U=!0}if(Y===0&&!be&&(re&2e3)===0)continue;let qe=re;de&&(qe|=2048),be&&(qe|=4096),U&&(qe|=8192),$(ne),H(te===1?2:1),H(Y),$(qe),de&&(H(ye),H(Le),H(_e)),be&&(H(T),H(k),H(ie)),U&&(H(oe),H(xe),H(Ge)),Y>0&&(G(Y),z.set(o.subarray(ce,ce+Y),W),W+=Y),xt++}}z[ot]=xt&255,z[ot+1]=xt>>>8&255,pe++}return B.ghostty_render_state_clean(r.render),z[ae]=pe&255,z[ae+1]=pe>>>8&255,z.slice(0,W)};function Cv(e,t,r){const i=V+88,o=new DataView(B.memory.buffer);if(new Uint8Array(B.memory.buffer).fill(0,i,i+24),t===0)o.setInt32(i,2,!0),o.setInt32(i+8,r|0,!0);else if(t===1)o.setInt32(i,0,!0);else if(t===2)o.setInt32(i,1,!0);else if(t===3)o.setInt32(i,3,!0),o.setUint32(i+8,r>0?r>>>0:0,!0);else return;B.ghostty_terminal_scroll_viewport(e.term,i)}b.termScroll=(e,t,r)=>{const i=nn.get(e);if(!(!i||i.closed)){if(i.pending){i.pendingOps.push({op:"scroll",kind:t,value:r});return}B&&Cv(i,t,r)}},b.termSelect=(e,t,r,i,o,a)=>{const l=nn.get(e);if(!l||l.pending||l.closed||!B)return 0;const s=V+112;if(t===0)return l.dragActive=!1,B.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(B.memory.buffer).fill(0,s,s+20),B.ghostty_terminal_select_all(l.term,s)===0&&B.ghostty_terminal_set(l.term,22,s)===0?1:0;const f=new DataView(B.memory.buffer),u=new Uint8Array(B.memory.buffer);B.ghostty_terminal_get(l.term,1,V);const d=Math.max(1,f.getUint16(V,!0));B.ghostty_terminal_get(l.term,2,V);const p=Math.max(1,f.getUint16(V,!0)),h=(E,A)=>E<=0?0:E>=A?A-1:E|0,m=h(r,d),g=h(i,p),_=h(o,d),v=h(a,p),x=V+40,y=V+64,w=V+136;if(u.fill(0,x,x+48),f.setInt32(x,1,!0),f.setUint16(x+8,m,!0),f.setUint32(x+12,g,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,w,w+24),B.ghostty_terminal_grid_ref(l.term,x,w+4)!==0?0:(f.setUint32(w,t===2?20:24,!0),u.fill(0,s,s+20),(t===2?B.ghostty_terminal_select_word(l.term,w,s):B.ghostty_terminal_select_line(l.term,w,s))===0&&B.ghostty_terminal_set(l.term,22,s)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==i){const E=V+16;f.setBigUint64(E+8,0n,!0),B.ghostty_terminal_get(l.term,9,E);const A=Number(f.getBigUint64(E+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=i,l.dragScreenX0=m,l.dragScreenY0=A+g,l.dragActive=!0}return u.fill(0,x,x+48),f.setInt32(x,2,!0),f.setUint16(x+8,l.dragScreenX0,!0),f.setUint32(x+12,l.dragScreenY0>>>0,!0),f.setInt32(y,1,!0),f.setUint16(y+8,_,!0),f.setUint32(y+12,v,!0),u.fill(0,s,s+20),B.ghostty_terminal_grid_ref(l.term,x,s)!==0||B.ghostty_terminal_grid_ref(l.term,y,s+8)!==0?0:B.ghostty_terminal_set(l.term,22,s)===0?1:0}return 0};function kA(e,t){if(B.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(B.memory.buffer),i=new Uint8Array(B.memory.buffer);if(r.setUint32(V,e.rowIt,!0),B.ghostty_render_state_get(e.render,4,V)!==0)return"";const o=V+256,a=V+176,l=V+192,s=BigInt(Kg),f=[];for(;B.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(B.memory.buffer),i=new Uint8Array(B.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(o,8,!0),B.ghostty_render_state_row_get(e.rowIt,4,o)!==0)continue;u=r.getUint16(o+4,!0),d=r.getUint16(o+6,!0)}if(r.setUint32(V,e.cells,!0),B.ghostty_render_state_row_get(e.rowIt,3,V)!==0)continue;let p=0,h="";for(;B.ghostty_render_state_row_cells_next(e.cells);){const m=p++;if(m<u||m>d)continue;if(B.ghostty_render_state_row_cells_get(e.cells,1,V)===0){const _=Number(r.getBigUint64(V,!0)>>s&3n);if(_===2||_===3)continue}r.setUint32(a,l,!0),r.setUint32(a+4,64,!0),r.setUint32(a+8,0,!0);const g=B.ghostty_render_state_row_cells_get(e.cells,9,a)===0?r.getUint32(a+8,!0):0;h+=g>0?np(i.subarray(l,l+Math.min(g,64))):" "}f.push(h.replace(/ +$/,""))}for(;!t&&f.length>0&&f[f.length-1]==="";)f.pop();return f.join(`
`)}b.termText=(e,t)=>{const r=nn.get(e);if(!r||r.pending||r.closed||!B)return"";const i=V+112;if(t!==0&&B.ghostty_terminal_get(r.term,31,i)!==0)return"";if(t!==0&&B.ghostty_formatter_terminal_new&&B.ghostty_formatter_terminal_new(0,V,r.term)===0){let o=new DataView(B.memory.buffer),a=new Uint8Array(B.memory.buffer);const l=o.getUint32(V,!0);a[V]=1,B.ghostty_formatter_set(l,3,V),B.ghostty_formatter_set(l,2,V),B.ghostty_formatter_set(l,4,i);let s="";if(B.ghostty_formatter_format_alloc(l,0,V,V+4)===0){o=new DataView(B.memory.buffer),a=new Uint8Array(B.memory.buffer);const f=o.getUint32(V,!0),u=o.getUint32(V+4,!0);f&&u&&(s=np(a.subarray(f,f+u))),B.ghostty_free(0,f,u)}return B.ghostty_formatter_free(l),s}return kA(r,t!==0)},b.termMouse=(e,t,r,i,o,a,l,s,f,u)=>{const d=nn.get(e);if(!d||d.pending||d.closed||!B||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(B.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const p=new DataView(B.memory.buffer),h=new Uint8Array(B.memory.buffer);h[V]=d.mouseButtons!==0?1:0,B.ghostty_mouse_encoder_set(d.mouse,4,V);const m=V+264;h.fill(0,m,m+36),p.setUint32(m,36,!0),p.setUint32(m+4,l>0?l:1,!0),p.setUint32(m+8,s>0?s:1,!0),p.setUint32(m+12,f>0?f:1,!0),p.setUint32(m+16,u>0?u:1,!0),B.ghostty_mouse_encoder_set(d.mouse,3,m),B.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?B.ghostty_mouse_event_set_button(d.mouseEv,r):B.ghostty_mouse_event_clear_button(d.mouseEv),B.ghostty_mouse_event_set_mods(d.mouseEv,i&15);const g=V+432;p.setFloat32(g,o<0?0:o,!0),p.setFloat32(g+4,a<0?0:a,!0),B.ghostty_mouse_event_set_position(d.mouseEv,g);const _=V+304;if(p.setUint32(V,0,!0),B.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,_,128,V)!==0)return new Uint8Array(0);const v=new DataView(B.memory.buffer).getUint32(V,!0);return v?new Uint8Array(B.memory.buffer).slice(_,_+v):new Uint8Array(0)},b.termClose=e=>{const t=nn.get(e);t&&(nn.delete(e),!(t.pending||t.closed||!B)&&(t.mouseEv&&B.ghostty_mouse_event_free(t.mouseEv),t.mouse&&B.ghostty_mouse_encoder_free(t.mouse),B.ghostty_render_state_row_cells_free(t.cells),B.ghostty_render_state_row_iterator_free(t.rowIt),B.ghostty_render_state_free(t.render),B.ghostty_terminal_free(t.term),nn.delete(e)))};const DA=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,LA=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,PA=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,Uv=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Hg=4;function zr(e){if(e){Re&&Re.cancelPendingMipmap&&Re.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const Nv=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let je=null,Su=null,Vg=null,ta=null;function pr(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function CA(e){if(je)return je;if(typeof e!="function")return null;let t=null;try{t=e(OA())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<Nv.length;r++)if(typeof t[Nv[r]]!="function")return null;return je=t,je}function Iv(e,t){typeof t=="function"&&(Ft||X||Z==="webgl2"||Z==="none"||an&&an.settled||(Vg=e,Su=t,an&&!an.settled&&typeof an.onCompanion=="function"&&an.onCompanion(e===Hg?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(b._registerWebGPUFactory=(e,t)=>{Iv(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&Iv(e.abi,e.factory)}function UA(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const i=new URL(e).origin;i&&i!=="null"&&(t=i)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const i=e?new URL(r,e):new URL(r);return i.protocol!=="http:"&&i.protocol!=="https:"&&i.protocol!=="file:"||t&&i.origin!==t?null:i.href}catch{return null}}if(ku&&typeof URL=="function")try{const i=e?new URL(ku,e):new URL(ku),o=new URL("./host_webgpu.js",i);return i.search&&(o.search=i.search),o.href}catch{}return"./host_webgpu.js"}function Bv(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,i=e.maxStorageBufferBindingSize||0,o=e.maxUniformBufferBindingSize||0,a=e.maxBufferSize||0;return t>=4096&&r>=2&&i>=65536&&o>=64&&a>=262144}function Yg(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(hr=Math.max(0,hr-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),hr+t<=lw?(hr+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!Ft&&!X&&Z==="webgpu"?(he(0,()=>Ai("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function $f(){if(ta){const t=ta;ta=null,t({cancelled:!0})}if(!an)return;const e=an;if(an=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,pr(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const NA=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function ip(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function IA(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let i=0;i<r.length;i++)if(typeof r[i]=="string"&&NA.test(r[i]))return!0}return!1}function Ov(){if(an||Ft||X||!Iu())return an;const e=ip();if(!e)return null;const t=Number(b.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let i=null;const o={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};o.promise=new Promise(u=>{i=u}),o.settle=u=>{if(o.settled){u&&u.device&&pr(u.device);return}if(o.settled=!0,o.onCompanion=null,o.timer&&(clearTimeout(o.timer),o.timer=0),o.script&&(o.script.onload=null,o.script.onerror=null,o.script=null),!u||!u.ok){if(o.device){const d=o.device;o.device=null,pr(d)}u&&u.device&&pr(u.device)}i(u)},o.promise.catch(()=>{}),an=o;let a=null,l=null,s=!1;const f=()=>{if(s||o.settled||o.cancelled||X||!a||!l)return;s=!0;let u=null;try{u=l.compileCoreShader(a.device)}catch{o.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(o.settled||o.cancelled||X)){if(!d||!d.ok){o.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}o.settle({ok:!0,adapter:a.adapter,device:a.device,coreMod:d.mod,surfFmt:a.surfFmt})}},()=>{o.settled||o.cancelled||X||o.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(o.onCompanion=u=>{if(o.settled||o.cancelled||X)return;if(!u||!u.ok||typeof u.factory!="function"){o.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=CA(u.factory);if(!d){o.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,f()},o.timer=setTimeout(()=>{o.timedOut=!0,o.timer=0,o.settle({ok:!1,reason:"wgpu-timeout"})},r),Su)o.onCompanion(Vg===Hg?{ok:!0,factory:Su}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")o.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=UA();if(!u)o.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");o.script=d,d.async=!0,d.src=u,d.onload=()=>{o.settled||o.cancelled||X||(Su?o.onCompanion(Vg===Hg?{ok:!0,factory:Su}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):o.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{o.settled||o.cancelled||X||o.settle({ok:!1,reason:"wgpu-module-load-error"})};const p=document.head||document.documentElement||document.body;!p||typeof p.appendChild!="function"?o.settle({ok:!1,reason:"wgpu-module-load-error"}):p.appendChild(d)}catch{o.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!o.settled&&!o.cancelled&&!X&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{o.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(o.settled||o.cancelled||X)return;if(!u)try{u=await e.requestAdapter({})}catch{o.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(o.settled||o.cancelled||X)return;if(!u){o.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=Rp();if((!d||d==="auto")&&IA(u)){o.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!Bv(u.limits)){o.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let p=null;try{const m=[];u.features&&typeof u.features.has=="function"&&u.features.has("float32-filterable")&&m.push("float32-filterable"),p=m.length>0?await u.requestDevice({requiredFeatures:m}):await u.requestDevice()}catch{o.settle({ok:!1,reason:"wgpu-device-error"});return}if(o.settled||o.cancelled||X){pr(p);return}if(!p){o.settle({ok:!1,reason:"wgpu-no-device"});return}if(o.device=p,qE(p),p.limits&&!Bv(p.limits)){o.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof p.addEventListener=="function"&&p.addEventListener("uncapturederror",m=>{const g=m&&m.error?String(m.error.message||m.error):"uncaptured WebGPU error";b.log("invar webgpu uncapturederror: "+g)});const h=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";a={adapter:u,device:p,surfFmt:h},f()}catch{o.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{o.settle({ok:!1,reason:"wgpu-probe-error"})}),o}function BA(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const i=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");i.width=t,i.height=r;const o=i.getContext("2d");if(!o)return null;o.drawImage(e,0,0);const l=o.getImageData(0,0,t,r).data,s=new Uint8Array(t*r*4);for(let f=0;f<s.length;f+=4){const u=l[f+3];u===255?(s[f]=l[f],s[f+1]=l[f+1],s[f+2]=l[f+2],s[f+3]=255):u===0?(s[f]=0,s[f+1]=0,s[f+2]=0,s[f+3]=0):(s[f]=(l[f]*u+127)/255|0,s[f+1]=(l[f+1]*u+127)/255|0,s[f+2]=(l[f+2]*u+127)/255|0,s[f+3]=u)}return s}catch{return null}}function OA(){return{AD_MAX:Ct,AD_PEAK_W:h0,ATLAS:4096,get atlasSide(){return Se},atlasSideInitial:up,atlasSideFallback:dp,setAtlasSide(e){Se=e},BLUR_LAYERS:p0,FRAME_SNAP_ID_MAX:Ax,FRAME_SNAP_ID_MIN:qm,GLASS_SLOTS:bn,H:b,INST:P,LAYER_TEX:Ee,LAYER_DEPTH_TEX:Ut,GPU3D_TEX_BASE:Ma,GPU3D_TEX_MAX_ID:D0,GPU3D_CAP_SUPPORTED:bx,GPU3D_CAP_MSAA_4X:Om,GPU3D_CAP_FLOAT_TARGETS:Gm,GPU3D_CAP_FLOAT_MSAA:zm,GPU3D_CAP_DEPTH_SAMPLE:Xm,GPU3D_CAP_DEPTH_RESOLVE_4X:vx,GPU3D_TARGET_FLOAT16:wx,GPU3D_TARGET_DEPTH:Ex,GPU3D_TARGET_MSAA_4X:yx,GPU3D_TARGET_MIPMAPS:Tx,GPU3D_PASS_WAITS:L0,GPU3D_MAX_BATCH_BYTES:Wm,parseGpu3dPipelineDesc:nh,parseGpu3dBatchFrame:Ox,parseGpu3dPass:Gx,gpu3dTexFormatInfo:ih,gpu3dValidateTexArgs:zx,gpu3dBuildMipChain:Wx,gpu3dFailed:lT,layerLost:db,MB_BLUR_2D_PX:U1,MB_BLUR_2D_SG:_m,MB_BLUR_7X7_SG:xm,MB_WINS:Ze,MB_X4_SG:Bc,STREAM_TEX:It,VEIL_MAX:Ii,VEIL_SETTLE_SEC:I1,VEIL_TAU:N1,adAdvanceCurMask:G1,adCollectAndMatch:O1,adFillUniforms:wm,adFinalizeFrame:ym,adNextDt:Em,bandOut:Oo,bareTextBox:_s,blur2dLooks:nx,blurDownsamplePlan:Us,blurParams:Uc,boxHits:Cl,captureKeys:Pr,closeGlassParts:Dm,computeDonorPlan:F0,customShaders:pi,cut:se,damageBounds:nf,damageHits:Hc,damagePinnedSlots:Ul,destroyDeviceOnce:pr,donorEligTids:Bo,fallbackToWebGL2:Ai,finishPresent:fd,frameBoxes:Kc,frameIndex:rf,freeVideoPicture:wf,gadBox:Gi,ggb:Nc,glassIdleTick:b0,gmap:jt,grabLevels:Lm,grabOf:Ll,grabSame:lx,blurLayerBounds:A0,blurBitsShiftEq:M1,grabShiftSame:sx,grad:hm,gshape:mm,guvc:Tt,images:ht,inWin:he,invalidateWgpuSurfaces:Mm,isRedundantClearRect:Bm,isSimpleRect:jc,isWgpuActive:bt,applyCurrentWinColorGamut:ss,colorGamutRequested:()=>ea===1,surfaceGamutP3:()=>nt===1,layers:Ke,liquidKindFor:o0,mbBands:xx,meshExactInt:Fa,mipCount:wl,outsideCut:Nm,plainBlurBits:A1,plainClip:Fc,progLevelPx:em,rememberCapture:Vc,resetsGlassBinding:Fm,rtH:ei,rtScale:ki,rtW:Zn,shiftStretched:T0,shotAt:et,slotGone:na,slotsForget:ra,slotsInvalidate:x0,slotsInvalidateLayer:Dn,streams:He,rideNext:Q1,rideShown:ex,takeParts:j1,texSourceOf:Sa,underSame:ux,underShiftSame:fx,underTake:Cm,veilAssign:vm,views:ke,webglBackend:E0,webglGlassLightAngle:q1,webglRenderDirty:K1,webglRenderScrollShift:H1,wins:le,withVideoPictures:$b,writeRefFrameDataUrl:Bh,get activeBackendKind(){return Z},set activeBackendKind(e){Z=e},get adCurDt(){return Ws},set adCurDt(e){Ws=e},get adCurMask(){return kn},set adCurMask(e){kn=e},get adFrameSerial(){return Fn},set adFrameSerial(e){Fn=e},get adMode(){return kr},set adMode(e){kr=e},get adSameAgain(){return Ks},set adSameAgain(e){Ks=e},get adSettling(){return No},set adSettling(e){No=e},get adSlots(){return rt},set adSlots(e){rt=e},get adStreamsSeen(){return qs},set adStreamsSeen(e){qs=e},get adToldSame(){return Hs},set adToldSame(e){Hs=e},get atlasPagesN(){return yt},set atlasPagesN(e){yt=e},get canvas(){return J},set canvas(e){J=e},get cb(){return Ce},set cb(e){Ce=e},get contextAnew(){return jf},set contextAnew(e){jf=e},get cssH(){return Yt},set cssH(e){Yt=e},get cssW(){return gr},set cssW(e){gr=e},get curH(){return sn},set curH(e){sn=e},get curScale(){return Jn},set curScale(e){Jn=e},get curW(){return ln},set curW(e){ln=e},get cutOn(){return Ye},set cutOn(e){Ye=e},get deviceGen(){return zt},set deviceGen(e){zt=e},get dirty(){return $t},set dirty(e){$t=e},get dirtyTold(){return ar},set dirtyTold(e){ar=e},get sizeDirty(){return Di},get dirtyWhole(){return pt},set dirtyWhole(e){pt=e},get donorOfBuf(){return di},set donorOfBuf(e){di=e},get donorPlanReady(){return af},set donorPlanReady(e){af=e},get dpr(){return ge},set dpr(e){e!==ge&&$o(),ge=e},get drewMissing(){return Lr},set drewMissing(e){Lr=e},get f32(){return c},set f32(e){c=e},get f32Gen(){return dn},set f32Gen(e){dn=e},get fallbackLocked(){return Ft},set fallbackLocked(e){Ft=e},get fastRectOn(){return Yc},set fastRectOn(e){Yc=e},get firstFrameSubmitted(){return l_},set firstFrameSubmitted(e){l_=e},get gadN(){return $s},set gadN(e){$s=e},get glassDrawn(){return Aa},set glassDrawn(e){Aa=e},get glassLightAngle(){return vr},set glassLightAngle(e){vr=e},get glassSlotsClock(){return Gs},set glassSlotsClock(e){Gs=e},get gn(){return Ic},set gn(e){Ic=e},get gthrough(){return Ni},set gthrough(e){Ni=e},get lastB(){return js},set lastB(e){js=e},get lastG(){return Ys},set lastG(e){Ys=e},get lastKept(){return un},set lastKept(e){un=e},get lastN(){return Io},set lastN(e){Io=e},get lastR(){return Vs},set lastR(e){Vs=e},get missing(){return ci},set missing(e){ci=e},get refFrameName(){return Wn},set refFrameName(e){Wn=e},get renderBackend(){return mt},set renderBackend(e){mt=e},get rendering(){return Dr},set rendering(e){Dr=e},get shiftCh(){return ef},set shiftCh(e){ef=e},get shiftCw(){return Zs},set shiftCw(e){Zs=e},get shiftCx(){return Ml},set shiftCx(e){Ml=e},get shiftCy(){return Sl},set shiftCy(e){Sl=e},get shiftDxPx(){return Fl},set shiftDxPx(e){Fl=e},get shiftDyPx(){return kl},set shiftDyPx(e){kl=e},get shiftHas(){return Qr},set shiftHas(e){Qr=e},get stopped(){return X},set stopped(e){X=e},get streamShows(){return Qi},set streamShows(e){Qi=e},get stripsOn(){return k0},set stripsOn(e){k0=e},get underIdx(){return Mn},set underIdx(e){Mn=e},get underNowN(){return ko},set underNowN(e){ko=e},get underPicked(){return Do},set underPicked(e){Do=e},get underRows(){return qt},set underRows(e){qt=e},get underRowsN(){return zs},set underRowsN(e){zs=e},get veil(){return ue},set veil(e){ue=e},get videoPending(){return md},set videoPending(e){md=e},get wgpuFramePipelinesPending(){return Cu},set wgpuFramePipelinesPending(e){Cu=e},get wgpuLayerGen(){return s_},set wgpuLayerGen(e){s_=e},get wgpuPipelinesPending(){return Ep},set wgpuPipelinesPending(e){Ep=e},get wgpuState(){return Re},set wgpuState(e){Re=e},get wgpuWin(){return Ie},set wgpuWin(e){Ie=e},get winActive(){return Q},set winActive(e){Q=e}}}function GA(e){je&&je.destroyWgpuWin(e)}function op(){je?je.destroyWgpuDevice():(Ep=0,Cu=0)}function Gv(e,t,r){return je?je.wgpuUploadRgbaTexture(e,t,r):null}function zA(e){return je?je.wgpuUploadBitmapTexture(e):null}function zv(e,t=null){return je?je.wgpuUploadStream(e,t,!!e.videoBinding):!1}function XA(e,t,r){return je?je.wgpuPutGlyph(e,t,r):!1}function WA(e,t,r,i,o){return je?je.wgpuAtlasPut(e,t,r,i,o):!1}function qA(e){return je?je.wgpuAtlasResizePages(e):!1}function KA(e,t,r,i,o,a){return je?je.wgpuLayerRender(e,t,r,i,o,a):0}function Xv(e){return je?je.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function HA(e){return je?je.wgpuSetupPopupWindow(e):!1}function jg(e,t){const i=(t||Be||document).createElement("canvas");if(e){if(e.id&&(i.id=e.id),e.className&&(i.className=e.className),e.style&&i.style&&(i.style.cssText=e.style.cssText||""),e.attributes)for(const o of[...e.attributes])o&&o.name&&o.name!=="style"&&o.name!=="id"&&o.name!=="class"&&i.setAttribute(o.name,o.value);i.width=e.width,i.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(i,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(i,e),typeof e.remove=="function"&&e.remove())}return i}function VA(){if(Pi&&(Dp(Pi),Pi=0),Tn=!1,Cs(),Ac(),Ra){try{cancelAnimationFrame(Ra)}catch{}Ra=0}for(let e=1;e<Ze;e++){const t=le[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,r0(t.prewarmTimer,t.prewarmIsIdle),i0(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function Wv(e,t,r=!1,i=Q){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(kt&&kt.size>0){const o=[...kt.entries()];kt.clear(),fn.clear();for(const l of cn.values())l.next=[];cn.clear(),yo(i);const a=[];for(const[l,s]of o){if(s&&s.el&&typeof s.el.releasePointerCapture=="function")try{s.el.releasePointerCapture(l)}catch{}s&&s.isTouch?a.push([13,l]):a.push([3,0])}if(a.length>0&&Ce&&typeof Ce.pointer=="function"){const l=i>0?le[i]:null,s=()=>{if(!(X||!Ce||typeof Ce.pointer!="function"))for(let f=0;f<a.length&&!(X||!Ce||typeof Ce.pointer!="function"||i>0&&(le[i]!==l||!l||l.closed||l.closing));f++){const[u,d]=a[f];try{Ce.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{X||i>0&&(le[i]!==l||!l||l.closed||l.closing)||he(i,s)}):s()}}}function YA(e,t,r,i){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!i||i.byteLength<t*r*4)return null;Mt(e);const o=e.createTexture();return o?(e.bindTexture(e.TEXTURE_2D,o),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||pu(e)?(e.deleteTexture(o),null):o):null}function Ai(e,t,r=!1){if(Ft||X)return!1;const i=Z==="webgpu",o=!!(r||ri);if(Ft=!0,zt++,$f(),VA(),U0(!0,o),X)return!1;op();const a=J;if(t&&a){if(Wv(a,Be,o,0),X)return!1;if(rr){try{rr.abort()}catch{}rr=null}if(ir){try{ir.disconnect()}catch{}ir=null}J=jg(a,Be),le[0]&&(le[0].canvas=J)}mc=!1,wp=!1,mt=E0,i&&(yt=1,Vt=[[0,0]]),uc||(Se=4096);try{va()}catch(l){return n=null,Z="none",ze=e+"+webgl2-failed",ua("none",ze),b.stop(),da("invar:fatal",{backend:"none",reason:ze,error:l}),!1}if(Z="webgl2",ze=e,ua("webgl2",e),ss(),(t||qu.get(J)!==J)&&typeof ca=="function"&&ca(J),Ji++,i){Js(),mf(),Dx(),Da.clear();for(const s of pi.values())s.prog=null,s.wgpu=null;$c=null,mi=null,ff=null,cf=null,uf=null,df=null,Nt=null,sr=-1,lg(),Br();for(const s of He.values()){s.tex=null,s.wgpuTex=null,s.wgpuView=null,s.slBg=null,s.slBgView=null,s.slBgGen=0,s.uploadedGen=0,s.recoverOomRetries=0,s.recoverOomExhaustedGen=0;const f=s.layerView&&!s.layerView.closed?s.layerView:null;if(f&&f.wgpuCtx){try{f.wgpuCtx.unconfigure()}catch{}f.wgpuCtx=null,f.wgpuDeviceGen=0,f.wgpuColorSpace=null,eg(f)}jl(s)?s.shown&&hu(s,s.layerView):$l(s,!0)}const l=yf(n);for(const[s,f]of ht)if(!(f.state!==1&&!f.lostRecoverable&&!(f.state===0&&(f.bytes||f.blob||f.pdf)))){if(f.state===1&&f.cpuPixels&&f.w>0&&f.h>0&&f.w<=l&&f.h<=l&&f.cpuPixels.byteLength>=f.w*f.h*4){const u=YA(n,f.w,f.h,f.cpuPixels);if(u){f.cpuPixelsOwned&&(hr=Math.max(0,hr-f.cpuPixels.byteLength)),Object.assign(f,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:wl(f.w,f.h),gamutP3:0,lostRecoverable:!1});continue}}f.gen=(f.gen||0)+1,f.cpuPixelsOwned&&f.cpuPixels&&(hr=Math.max(0,hr-f.cpuPixels.byteLength)),Object.assign(f,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),Ps.delete(ct+":"+s),f.pdf?jh(s,f):wd(s,f.bytes||f.blob,f.maxPx)}for(let s=1;s<Ze;s++){if(X)return!1;const f=le[s];if(!f||f.closed||f.closing)continue;let u=!1;if(he(s,()=>{try{if(Wv(J,Be,o,s),X)return;if(rr){try{rr.abort()}catch{}rr=null}if(ir){try{ir.disconnect()}catch{}ir=null}J=jg(J,Be),f.canvas=J,va(),Js(),sr=-1,f.texs.clear(),Zg(),typeof ca=="function"&&ca(J),u=!0}catch(d){b.log("invar popup fallback rebuild failed ("+s+"): "+d)}}),X)return!1;if(!u){na(f,!0);try{f.win.close()}catch{}}}if(jf=!0,Te){if(o)queueMicrotask(()=>{!X&&Te&&Te(Bp,1,0)});else if(Te(Bp,0,0),X)return!1}}else{(vi()||ng(Xn))&&lg();for(const l of He.values())l.shown&&!l.tex&&!jl(l)&&$l(l,!0)}return da("invar:backend",{backend:"webgl2",fallbackReason:e,gen:zt}),pt=!0,dt=!1,b.requestFrame(),!0}function $g(e,t){n=null,Z="none",ze=e,ua("none",ze),b.stop(),da("invar:fatal",{backend:"none",reason:ze,error:t})}let Qf=null;function qv({warmPipelines:e=!1}={}){if(X)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(Qf)return e!==!0?Qf:Qf.then(async i=>X?{backend:"none",fallbackReason:"stopped"}:Z==="webgpu"&&Re&&Re.backend?(await Re.backend.warmCorePipelines({requireKind0:!0}),X?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:ze}):i);if(Z!=="pending")return e===!0&&Z==="webgpu"&&Re&&Re.backend?Re.backend.warmCorePipelines({requireKind0:!0}).then(()=>X?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:ze}):Promise.resolve({backend:Z,fallbackReason:ze});const t=(async()=>{const i=++zt,o=Nu();if(o==="webgpu"&&!Ft){const L=Ap();L&&(Ft=!0,ze=L)}if(o!=="webgpu"||Ft){if($f(),Z==="pending"){try{va()}catch(L){const N=ze?ze+"+webgl2-failed":"webgl2-failed";throw $g(N,L),L}ua("webgl2",ze),ze&&da("invar:backend",{backend:"webgl2",fallbackReason:ze,gen:zt})}return X?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:ze}}if(!ip()){if(!Ai("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}const l=an||Ov(),s=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(X)return s&&s.device&&pr(s.device),{backend:"none",fallbackReason:"stopped"};if(Ft||zt!==i)return s&&s.device&&pr(s.device),{backend:Z,fallbackReason:ze};if(!s||!s.ok||!je){if(s&&s.device&&pr(s.device),!Ai(s&&s.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}const{device:f,surfFmt:u}=s;let d=null;try{d=A_(J).getContext("webgpu")}catch{d=null}if(!d){if(pr(f),!Ai("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}mc=!0;let p=null,h=null;const m=typeof f.pushErrorScope=="function"&&typeof f.popErrorScope=="function";let g=!1;const _=f.lost&&typeof f.lost.then=="function"?f.lost.then(L=>({lost:!0,info:L})):new Promise(()=>{});try{m&&(f.pushErrorScope("validation"),f.pushErrorScope("out-of-memory"),f.pushErrorScope("internal"),g=!0),d.configure({device:f,format:u,alphaMode:"premultiplied",usage:Uv}),wp=!0;const L=f.createCommandEncoder();if(f.queue.submit([L.finish()]),g){g=!1;let N=null;const I=new Promise($=>{N=$,ta=$}),q=Number(b.env("INVAR_WEBGPU_TIMEOUT_MS")),z=Number.isFinite(q)&&q>0?q:3e3;let W=0;const G=new Promise($=>{W=setTimeout(()=>{W=0,$({timedOut:!0})},z)}),H=Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]);H.catch(()=>{});try{const $=await Promise.race([H.then(fe=>({errs:fe})),_,I,G]);if(!($&&$.cancelled)){if($&&$.timedOut)p="wgpu-init-scope-timeout";else if($&&$.lost)h="wgpu-lost-before-frame:"+($.info&&$.info.reason||"unknown");else if($&&$.errs){const fe=$.errs.find(Boolean);fe&&(p="wgpu-init-scope-error:"+(fe.message||String(fe)))}}}finally{W&&(clearTimeout(W),W=0),ta===N&&(ta=null)}}}catch{g&&(g=!1,Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]).catch(()=>{})),p="wgpu-configure-error"}if(X)return pr(f),{backend:"none",fallbackReason:"stopped"};if(Ft||zt!==i)return pr(f),{backend:Z,fallbackReason:ze};if(p||h){if(pr(f),!Ai(p||h,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}const v=i,x=Math.max(1,yt),y=f.limits||{},E=up(uc?Se:4096,y.maxTextureDimension2D|0),A=y.maxTextureDimension3D|0,R=Number(b.env("INVAR_WEBGPU_TIMEOUT_MS")),M=Number.isFinite(R)&&R>0?R:3e3;let F=null,S=0,D=null,C=E;for(;C>0;){let L=null,N=!1,I=!1;try{if(m&&(f.pushErrorScope("validation"),f.pushErrorScope("out-of-memory"),f.pushErrorScope("internal"),I=!0),L=f.createTexture({size:[C,C,x],format:"rgba8unorm",usage:PA|LA|DA}),I){I=!1;let q=null;const z=new Promise(fe=>{q=fe,ta=fe});let W=0;const G=new Promise(fe=>{W=setTimeout(()=>{W=0,fe({timedOut:!0})},M)}),H=Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]);H.catch(()=>{});let $;try{$=await Promise.race([H.then(fe=>({errs:fe}),()=>({scopeRejected:!0})),_,z,G])}finally{W&&(clearTimeout(W),W=0),ta===q&&(ta=null)}if($&&$.cancelled){zr(L),L=null;break}else if($&&$.timedOut){zr(L),L=null,D="wgpu-init-scope-timeout";break}else if($&&$.lost){zr(L),L=null,D="wgpu-lost-before-frame:"+($.info&&$.info.reason||"unknown");break}else if($&&$.scopeRejected){zr(L),L=null,D="wgpu-scope-rejected";break}else $&&$.errs&&$.errs.find(Boolean)&&(N=!0)}}catch{I&&(I=!1,Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]).catch(()=>{})),N=!0}if(X||Ft||zt!==i){zr(L),L=null;break}if(!N&&L){F=L,S=C;break}zr(L),L=null,C=dp(C,A)}if(X)return zr(F),pr(f),{backend:"none",fallbackReason:"stopped"};if(Ft||zt!==i)return zr(F),pr(f),{backend:Z,fallbackReason:ze};if(D||!F){if(zr(F),pr(f),!Ai(D||"wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}S!==E&&b.log("invar webgpu atlas fallback side="+S+" (initial="+E+" max3d="+A+")");let K=null;try{bp=Math.min(256,y.maxTextureArrayLayers|0||256),K=je.createWebGPUBackend({...s,atlasTex:F,atlasSide:S,atlasPages:x})}catch{if(zr(F),pr(f),!Ai("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}Re=K.state,l&&l.device===f&&(l.device=null),Ie={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},le[0]&&(le[0].wgpuWin=Ie),mt=K,$a=!1,nt=0,f.lost&&typeof f.lost.then=="function"&&f.lost.then(L=>{X||f.__invarDestroyed||L&&L.reason==="destroyed"||zt!==v||Z!=="webgpu"||he(0,()=>Ai("wgpu-device-lost:"+(L&&L.reason||"unknown"),!0))}).catch(()=>{}),ua("webgpu",null),ss(),da("invar:backend",{backend:"webgpu",fallbackReason:null,gen:zt});for(const L of He.values())L.shown&&!L.wgpuTex&&!jl(L)&&$l(L);return e===!0?await K.warmCorePipelines({requireKind0:!0}):e!=="none"&&K.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),X?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:ze}})();Qf=t;const r=()=>{Qf===t&&(Qf=null)};return t.then(r,r),t}b.run=(e,t,r,i,o,a)=>{document.title=e,J=document.getElementById("c"),$i&&J&&J.style&&(J.style.zIndex="1"),st=document.getElementById("ime"),st&&st.style&&(st.style.whiteSpace="pre",st.style.overflowWrap="normal",st.style.pointerEvents="none",st.style.tabSize="8"),er=lv(document,st),bf("graphics");let s=Nu()==="webgpu"&&!Ft,f=null;if(s){const d=Ap();d?(Ft=!0,ze=d,s=!1,f=d):ip()||(Ft=!0,ze="wgpu-unsupported",s=!1,f="wgpu-unsupported")}let u=null;if(!s){$f();try{va()}catch(d){$g(f?f+"+webgl2-failed":"webgl2-failed",d);return}ua(mt.kind,ze),ze&&da("invar:backend",{backend:"webgl2",fallbackReason:ze,gen:zt});for(const d of He.values())d.shown&&!d.tex&&!jl(d)&&$l(d)}uv(),ke.size&&qh(),r3(),le[0]={wid:0,win:window,closed:!1,closing:!1,wake:Np,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:rr,rebindCanvasEl:ca,activePointers:kt},window.addEventListener("pagehide",()=>{for(let d=1;d<Ze;d++){const p=le[d];if(p&&!p.closed){na(p,!1);try{p.win.close()}catch{}}}}),hp=0,Ce={frame:t,pointer:r,wheel:i,key:(d,p)=>{hp=p,o(d,p)},text:a},window.__mb=Ce,Op(),bf("firstFrame"),s?(u=qv({warmPipelines:!1}).catch(d=>(b.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([d2,u]).then(()=>{X||Z==="none"||Z==="pending"||(cl=!0,b.requestFrame())})):d2.then(()=>{X||Z==="none"||(cl=!0,b.requestFrame())})};const jA=17,Kv=new Map;function $A(e){Object.assign(e,{canvas:J,gl:n,vs:Fi,vsAd:jn,prog:xp,progs:Ot,progFlat:la,ufVp:oc,progRect:po,urVp:ac,urScale:lc,urTop:sc,urBlur:fc,progGen:Et,progNow:_t,postProgs:mo,adProg:Bi,adPeakProg:Oi,vao:ho,quadBuf:Pu,instTex:$n,instTexRows:xs,blCompTex:bs,glBound:cc,maxTex2d:Ui,atlasTex:qr,standTex:Fe,ta:st,pw:er,U:Sp,ADU:Sn,ADPU:Lo,extParallel:vs,pvs:ws,progsAll:Es,glGen:En,prewarmQueued:sa,prewarmTimer:go,prewarmIsIdle:fa,prewarmInFlight:Ue,prewarmPlan:Xe,prewarmPolls:mr,prewarmNeedIdle:_o,prewarmTarget:Qn,shaderWaitRaf:tr,shaderWaitStart:Rr,shaderWaitReadyCount:sl,shaderWaitHidden:xo,shaderDeferred:Gt,presentedOnce:fl,lastPresentAt:dc,startNeededGen:yn,startNeededScale:bo,startNeededPending:nr,pendingFences:pa,pendingProgs:Dt,pendingFlat:vn,pendingRect:wn,pendingPostProgs:on,pendingAd:Kr,pendingAdPeak:Hr,cssW:gr,cssH:Yt,dpr:ge,curW:ln,curH:sn,curScale:Jn,rectLeft:gc,rectTop:_c,rectValid:ti,sizeDirty:Di,sizeObserver:ir,lv:Ae,lvW:Mo,lvH:So,bdTex:vt,lensLv:Lt,lensW:oi,lensH:ai,lensOx:El,lensOy:yl,lensVpW:wa,lensVpH:Ea,lensPh:ya,blTex:An,blFb:$r,blW:Lc,blH:Pc,blPy:Ne,blPyW:li,blPyH:si,blPyCache:Fr,glassSlots:Pt,glassSlotsClock:Gs,glassFrameSeq:Ta,adTex:Po,adFb:Co,adPeakTex:Uo,adPeakFb:Tl,adCur:Rl,adSlots:rt,veil:ue,adLastTime:Xs,adFrameSerial:Fn,adSettling:No,adRaf:Ra,adStreamsSeen:qs,adSameAgain:Ks,lastN:Io,lastR:Vs,lastG:Ys,lastB:js,lastKept:un,f32:c,cv:Me,cv2:ut,cvOk:dt,ufVpW:zc,ufVpH:Xc,target:lt,dirty:$t,dirtyWhole:pt,dirtyTold:ar,shiftHas:Qr,shiftCx:Ml,shiftCy:Sl,shiftCw:Zs,shiftCh:ef,shiftDxPx:Fl,shiftDyPx:kl,missing:ci,drewMissing:Lr,cutOn:Ye,glassLightAngle:vr,uploadedFor:sr,imeActive:qn,composing:tn,compHasData:oo,imeEnding:Jo,imeWire:zf,imeX:Xf,imeY:Yd,imeH:jd,imePendingPos:Ti,taText:Or,taPicked:ur,imeEdit:dr,imeKind:Ha,viewLayer:$i,under:Ho,coverBoxes:bi,takePresses:Kf,doc:Be,hostWin:Vr,glassIdle:Qs,wgpuWin:Ie,canvasAbort:rr,rebindCanvasEl:ca,activePointers:kt,surfaceGamutP3:nt,glGamutApplied:ja,wgpuGamutApplied:$a})}function QA(e){({canvas:J,gl:n,vs:Fi,vsAd:jn,prog:xp,progs:Ot,progFlat:la,ufVp:oc,progRect:po,urVp:ac,urScale:lc,urTop:sc,urBlur:fc,progGen:Et,progNow:_t,postProgs:mo,adProg:Bi,adPeakProg:Oi,vao:ho,quadBuf:Pu,instTex:$n,instTexRows:xs,blCompTex:bs,glBound:cc,maxTex2d:Ui,atlasTex:qr,standTex:Fe,ta:st,pw:er,U:Sp,ADU:Sn,ADPU:Lo,extParallel:vs,pvs:ws,progsAll:Es,glGen:En,prewarmQueued:sa,prewarmTimer:go,prewarmIsIdle:fa,prewarmInFlight:Ue,prewarmPlan:Xe,prewarmPolls:mr,prewarmNeedIdle:_o,prewarmTarget:Qn,shaderWaitRaf:tr,shaderWaitStart:Rr,shaderWaitReadyCount:sl,shaderWaitHidden:xo,shaderDeferred:Gt,presentedOnce:fl,lastPresentAt:dc,startNeededGen:yn,startNeededScale:bo,startNeededPending:nr,pendingFences:pa,pendingProgs:Dt,pendingFlat:vn,pendingRect:wn,pendingPostProgs:on,pendingAd:Kr,pendingAdPeak:Hr,cssW:gr,cssH:Yt,dpr:ge,curW:ln,curH:sn,curScale:Jn,rectLeft:gc,rectTop:_c,rectValid:ti,sizeDirty:Di,sizeObserver:ir,lv:Ae,lvW:Mo,lvH:So,bdTex:vt,lensLv:Lt,lensW:oi,lensH:ai,lensOx:El,lensOy:yl,lensVpW:wa,lensVpH:Ea,lensPh:ya,blTex:An,blFb:$r,blW:Lc,blH:Pc,blPy:Ne,blPyW:li,blPyH:si,blPyCache:Fr,glassSlots:Pt,glassSlotsClock:Gs,glassFrameSeq:Ta,adTex:Po,adFb:Co,adPeakTex:Uo,adPeakFb:Tl,adCur:Rl,adSlots:rt,veil:ue,adLastTime:Xs,adFrameSerial:Fn,adSettling:No,adRaf:Ra,adStreamsSeen:qs,adSameAgain:Ks,lastN:Io,lastR:Vs,lastG:Ys,lastB:js,lastKept:un,f32:c,cv:Me,cv2:ut,cvOk:dt,ufVpW:zc,ufVpH:Xc,target:lt,dirty:$t,dirtyWhole:pt,dirtyTold:ar,shiftHas:Qr,shiftCx:Ml,shiftCy:Sl,shiftCw:Zs,shiftCh:ef,shiftDxPx:Fl,shiftDyPx:kl,missing:ci,drewMissing:Lr,cutOn:Ye,glassLightAngle:vr,uploadedFor:sr,imeActive:qn,composing:tn,compHasData:oo,imeEnding:Jo,imeWire:zf,imeX:Xf,imeY:Yd,imeH:jd,imePendingPos:Ti,taText:Or,taPicked:ur,imeEdit:dr,imeKind:Ha,viewLayer:$i,under:Ho,coverBoxes:bi,takePresses:Kf,doc:Be,hostWin:Vr,glassIdle:Qs,wgpuWin:Ie,canvasAbort:rr,rebindCanvasEl:ca,activePointers:kt,surfaceGamutP3:nt,glGamutApplied:ja,wgpuGamutApplied:$a}=e)}function Qg(e){if(e===Q)return!0;const t=le[e],r=le[Q];return!t||!r||e!==0&&t.closed?!1:($A(r),QA(t),Q=e,!0)}function he(e,t){if(e===Q)return t();const r=Q;if(Qg(e))try{return t()}finally{Qg(r)}}const Kn=()=>Q===0||!le[0]?n:le[0].gl,lo=e=>{const t=e>0&&e<Ze?le[e]:null;return t&&!t.closed&&!t.closing?t:null},Hv=()=>et<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function Vv(e,t,r,i,o){if(!e||!t||r<=0||i<=0||e.isContextLost())return null;const a=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),o===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,o);let s=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(s=new Uint8Array(r*i*4),e.readPixels(0,0,r,i,e.RGBA,e.UNSIGNED_BYTE,s)),e.bindFramebuffer(e.FRAMEBUFFER,a),e.deleteFramebuffer(l),s}function Jg(){const e=n.createTexture();return e?(n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),e):null}function JA(e,t,r){if(!e||!n)return null;let i=e.texs.get(t);if(t>It&&t<=Ee){if(!r.shown)return null;if(r.videoBinding&&r.shown.readyState<2)return i?.tex??null;const p=r.shownGen||0;if(i&&i.gen===p)return i.tex;if(n.isContextLost&&n.isContextLost())return null;if(n.activeTexture(n.TEXTURE1),!i){const h=Jg();if(!h)return null;i={tex:h,gen:-1},e.texs.set(t,i)}return n.bindTexture(n.TEXTURE_2D,i.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r.shown),i.gen=p,i.gamutP3=n.unpackColorSpace==="display-p3"?1:0,i.tex}if(i)return i.tex||null;if(n.isContextLost&&n.isContextLost())return null;const o=t<=It?r.gamutP3?1:0:r.gamutP3,a=Vv(le[0].gl,r.tex,r.w,r.h);if(!a)return null;const l=yf(n);let s=r.w,f=r.h,u=a;if(s>l||f>l){const p=l/Math.max(s,f);s=Math.max(1,Math.min(l,Math.round(r.w*p))),f=Math.max(1,Math.min(l,Math.round(r.h*p)));const h=n,m=r.tex,g={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1,gamutP3:o};e.texs.set(t,g);const _=()=>!e.closed&&e.texs.get(t)===g&&Sa(t)===r&&r.tex===m;return Vh(a,r.w,r.h,s,f,_).then(v=>{if(!v||!_()){e.texs.get(t)===g&&e.texs.delete(t);return}const x=e.gl||h;if(!x||x.isContextLost&&x.isContextLost()){e.texs.get(t)===g&&e.texs.delete(t);return}try{x.activeTexture(x.TEXTURE1),Mt(x);const y=x.createTexture();if(!y){e.texs.get(t)===g&&e.texs.delete(t);return}if(x.bindTexture(x.TEXTURE_2D,y),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),x.pixelStorei(x.UNPACK_ALIGNMENT,4),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,s,f,0,x.RGBA,x.UNSIGNED_BYTE,v),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR_MIPMAP_LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE),x.generateMipmap(x.TEXTURE_2D),pu(x)||x.isContextLost&&x.isContextLost()){x.deleteTexture(y),e.texs.get(t)===g&&e.texs.delete(t);return}if(g.tex=y,g.pending=!1,e.cvOk=!1,e.glassSlots){const w=Math.fround(t);for(let E=0;E<bn;E++)Al(e.glassSlots[E],w)&&(e.glassSlots[E].valid=!1,e.glassSlots[E].refs=null)}b.requestFrame()}catch{e.texs.get(t)===g&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===g&&e.texs.delete(t)}),null}n.activeTexture(n.TEXTURE1),Mt(n);const d=Jg();return d?(n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,s,f,0,n.RGBA,n.UNSIGNED_BYTE,u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.generateMipmap(n.TEXTURE_2D),pu(n)||n.isContextLost&&n.isContextLost()?(n.deleteTexture(d),null):(e.texs.set(t,{tex:d,gen:0,gamutP3:o}),d)):null}function tl(e){if(!Xt)return;const t=Math.fround(e),r=[];for(let i=1;i<Ze;i++){const o=le[i];if(!o||o.closed||o.closing)continue;let a=!!(o.texs&&o.texs.has(e));if(!a){const l=i===Q?Pt:o.glassSlots;if(l){for(let s=0;s<l.length;s++)if(Al(l[s],t)){a=!0;break}}}if(!a){const l=i===Q?Ie:o.wgpuWin;if(l&&l.glassSlots){for(let s=0;s<l.glassSlots.length;s++)if(Al(l.glassSlots[s],t)){a=!0;break}}}a&&r.push(i)}ra(e),Dn(e);for(let i=0;i<r.length;i++){const o=r[i];if(o===Q)dt=!1,Fr=null,Ie&&(Ie.blPyCache=null);else{const a=le[o];a.cvOk=!1,a.blPyCache=null,a.wgpuWin&&(a.wgpuWin.blPyCache=null)}}}function ra(e){if(Xt)for(let t=1;t<Ze;t++){const r=le[t],i=r&&r.texs.get(e);if(i&&(r.texs.delete(e),i.tex))try{(t===Q?n:r.gl).deleteTexture(i.tex)}catch{}}}function Zg(){if(!(!le[0]||!le[0].atlasTex||!qr))for(let e=0;e<Vt.length&&e<yt;e++){const[t,r]=Vt[e];if(!t||!r)continue;const i=Vv(le[0].gl,le[0].atlasTex,t,r,e);i&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,qr),n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,n.RGBA,n.UNSIGNED_BYTE,i))}}function na(e,t){if(e.closed)return;Q===e.wid&&Qg(0),e.closed=!0,$v(e,!1);for(const[i,o]of vf)o.owner===e.wid&&vf.delete(i);mu[e.wid].clear(),Xt--,yo(e.wid);try{const i=e.win.innerWidth,o=e.win.innerHeight;e.role&&i>0&&o>0&&Kv.set(e.role,{w:i,h:o,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,wv(e),e.wgpuWin&&(GA(e.wgpuWin),e.wgpuWin=null);for(const i of e.texs.values())if(i.tex)try{e.gl.deleteTexture(i.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const o of[e.atlasTex,e.standTex])o&&r.deleteTexture(o);for(const o of e.lv||[])r.deleteTexture(o.t),r.deleteFramebuffer(o.fb);for(const o of e.lensLv||[])r.deleteTexture(o.t),r.deleteFramebuffer(o.fb);for(const o of e.blPy||[])r.deleteTexture(o.t),r.deleteFramebuffer(o.fb);for(const o of e.blTex||[])o&&r.deleteTexture(o);for(const o of e.blFb||[])o&&r.deleteFramebuffer(o);for(const o of e.glassSlots||[])o.bt&&(r.deleteFramebuffer(o.bfb),r.deleteTexture(o.bt));for(const o of e.adFb||[])o&&r.deleteFramebuffer(o);for(const o of e.adTex||[])o&&r.deleteTexture(o);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const o of e.progs||[])o&&o.p&&r.deleteProgram(o.p);for(const o of e.postProgs||[])o&&o.p&&r.deleteProgram(o.p);for(const o of e.pendingProgs||[])Rn(o,r);for(const o of e.pendingPostProgs||[])Rn(o,r);Mc(e.pendingFences,r);for(const o of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])Rn(o,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){Rn(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const o of e.veil.fb)o&&r.deleteFramebuffer(o);for(const o of e.veil.tex)o&&r.deleteTexture(o)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const o of e.vsAd.values())r.deleteShader(o);const i=r.getExtension("WEBGL_lose_context");i&&i.loseContext()}catch{}r0(e.prewarmTimer,e.prewarmIsIdle),i0(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Si).fill(null),postProgs:new Array(Yn+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Yn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Si).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:_p(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:bm(),veil:g0(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const i of ke.values())i.wid===e.wid&&(Vl(i)&&wf(i),i.clip.remove(),i.layer=null,i.seen=null,i.kind===3&&i.port&&(i.port.close(),i.port=null));if(Yi(),!t||X){le[e.wid]===e&&(le[e.wid]=null),!X&&b.tellState&&b.tellState();return}queueMicrotask(()=>{le[e.wid]===e&&(le[e.wid]=null),!X&&(Te&&Te(jA,e.wid,-1),b.tellState&&b.tellState(),b.requestFrame())})}function ZA(){for(let e=1;e<Ze;e++){const t=le[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){na(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(r=>Yv(t,r))}}}function Yv(e,t){if(e.pending=!1,e.raf=0,!(X||e.closed||e.closing)){if(e.win.closed){na(e,!0);return}!cl||!Ce||window.__done!==void 0||he(e.wid,()=>{Op(),ri=!0,tv();const r=L_(ep(t,e.win),e.frame);e.wake.at=-1,_a=r;try{Ce.frame(gr,Math.max(1,Yt),ge,r)}finally{_a=-1,ri=!1}})}}function e3(e){if(!Hv()||!le[0]||!Ce||Z==="pending"||Z==="none")return 0;let t=1;for(;t<Ze&&le[t];)t++;if(t>=Ze)return 0;let r={};if(e.startsWith("{"))try{const S=JSON.parse(e);S&&typeof S=="object"&&(r=S)}catch{}if(r&&r.overlay===!0)return 0;const i=S=>typeof S=="number"&&S>0&&Number.isFinite(S)?Math.round(S):0,o=typeof r.role=="string"?r.role:"",a=o?Kv.get(o):null,l=a?a.w:i(r.w)||Math.round(gr||900),s=a?a.h:i(r.h)||Math.round(Yt||700),f=i(r.minW),u=i(r.minH);let d=a?a.left:null,p=a?a.top:null;for(let S=1;S<Ze;S++){const D=lo(S);if(!(!D||!o||D.role!==o))try{d=D.win.screenX+28,p=D.win.screenY+28}catch{}}const h=d===null||p===null?"":`,left=${Math.round(d)},top=${Math.round(p)}`;let m=null;try{m=window.open("about:blank","",`popup=yes,width=${l},height=${s}${h}`)}catch{m=null}if(!m)return 0;let g=null;try{g=m.document}catch{g=null}if(!g||!g.body){try{m.close()}catch{}return 0}const _=le[0],v=document;let x="";try{x=window.getComputedStyle(v.body).backgroundColor||""}catch{x=""}g.title=String(r.title||v.title||"");const y=g.createElement("style");y.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${x||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(g.head||g.documentElement).appendChild(y);const w=g.createElement("canvas"),E=g.createElement("textarea"),A=Q===0?st:_.ta;for(const S of A&&A.attributes?[...A.attributes]:[])S.name!=="id"&&S.name!=="style"&&E.setAttribute(S.name,S.value);g.body.appendChild(w),g.body.appendChild(E);const R=lv(g,E),M={wid:t,win:m,role:o,minW:f,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},frame:{at:-1},texs:new Map,canvas:w,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Si).fill(null),postProgs:new Array(Yn+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Yn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Si).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:E,pw:R,U:{},cssW:0,cssH:0,dpr:m.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:_p(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:bm(),veil:g0(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeEnding:null,imeWire:null,imeX:0,imeY:0,imeH:20,imePendingPos:null,taText:"",taPicked:[0,0],imeEdit:null,imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:g,hostWin:m,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map,surfaceGamutP3:0,glGamutApplied:!1,wgpuGamutApplied:!1};le[t]=M,Xt++;let F=!1;if(he(t,()=>{try{if(Z==="webgpu"){if(!HA(M))throw new Error("WebGPU popup context setup failed")}else va(),Zg();uv(m,t),t3(M),F=!0}catch(S){b.log("window "+t+": "+S)}}),!F){na(M,!1);try{m.close()}catch{}return 0}return b.tellState&&b.tellState(),b.requestFrame(),t}function t3(e){const t=e.win,r=e.wid,i=l=>{Zf=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,i,{capture:!0,passive:!0});t.addEventListener("blur",()=>{Zf=0});const o=()=>{b.tellState&&b.tellState()};t.addEventListener("focus",o),t.addEventListener("blur",o);try{e.doc.addEventListener("visibilitychange",o)}catch{}ea===1&&vv(e),t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(ap=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),s=Math.max(0,e.minH-t.innerHeight);if(l||s)try{t.resizeBy(l,s)}catch{}}),t.addEventListener("message",n2),t.addEventListener("message",i2);const a=()=>{e.closed||na(e,!X)};t.addEventListener("pagehide",a),t.addEventListener("unload",a)}const Jf=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};b.windowsNow=()=>{let e=Jf(document);for(let t=1;t<Ze;t++){const r=lo(t);r&&(e|=Jf(r.doc))}return e},b.windowsSaid=()=>{let e=String(Jf(document));for(let t=1;t<Ze;t++){const r=lo(t);r&&(e+=","+t+":"+Jf(r.doc))}return e};const jv=e=>{X||(e.preventDefault(),e.returnValue=!0)},e_=new Set,$v=(e,t)=>{t?e_.add(e.wid):e_.delete(e.wid);for(const[r,i]of[[e.win,t],[window,e_.size>0]])try{i?r.addEventListener("beforeunload",jv):r.removeEventListener("beforeunload",jv)}catch{}};b.windows=(e,t,r)=>{if(e===0)return Hv()?1:0;if(e===1)return e3(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const i=lo(t);if(!i)return 0;if(i.win.closed)return na(i,!0),0;try{i.win.focus()}catch{}return 1}if(e===3){const i=lo(t);return i?(i.closing=!0,queueMicrotask(()=>{na(i,!1);try{i.win.close()}catch{}}),1):0}if(e===4)return Q;if(e===5){const i=t<0?Q:t,o=String(r||"");if(i===0)return document.title=o,1;const a=lo(i);if(!a)return 0;try{a.doc.title=o}catch{return 0}return 1}if(e===8){if(t===0)return 8|Jf(document);const i=lo(t);return i?8|Jf(i.doc):0}if(e===20){const i=t===0?{wid:t,win:window}:lo(t);return i?($v(i,!!r),1):0}return 0};let Zf=0,ap=null,t_=0;const r_=new Map;b.modsHeld=()=>Zf,b.nonModKeysHeld=()=>{let e=0;for(const t of r_.values())e+=t.size;return e},b.nonModKeyDownSeq=()=>t_;let ec=null,Qv="0,0,0,0",Jv=!1;function lp(){if(!ec&&document.body&&document.body.appendChild){ec=document.createElement("div");const s=ec.style;s.position="fixed",s.left=s.top="0",s.width=s.height="0",s.visibility="hidden",s.pointerEvents="none",s.paddingTop="env(safe-area-inset-top, 0px)",s.paddingRight="env(safe-area-inset-right, 0px)",s.paddingBottom="env(safe-area-inset-bottom, 0px)",s.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(ec)}if(!ec||!window.getComputedStyle)return;const e=window.getComputedStyle(ec),t=s=>{const f=parseFloat(s);return f>0?f:0},r=t(e.paddingTop),i=t(e.paddingRight),o=t(e.paddingLeft),a=fp()>0?0:t(e.paddingBottom),l=[r,a,o,i].join(",");l!==Qv&&(Qv=l,b.post("system",JSON.stringify({bars:{top:r,bottom:a,left:o,right:i}})))}b.barsNow=lp;const us=()=>location.pathname+location.search+location.hash,Zv=()=>Yf.reduce((e,t)=>new URL(t,e),location);b.historyLocation=()=>{const e=Zv();return e.pathname+e.search+e.hash},b.historyPush=e=>{Av=!0,Za?Yf.push(e):Ri!==null?(Ri=null,history.replaceState(null,"",e)):history.pushState(null,"",e)},b.historyReplace=e=>{if(Yf.length>0){Yf[Yf.length-1]=new URL(e,Zv()).href;return}history.replaceState(fs()===null?null:history.state,"",e),ao=us()},b.historyBack=()=>{history.go(fs()===null?-1:-2)},b.setPageTitle=e=>{document.title=e},b.loadedTitle=()=>ow,b.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function r3(){const e=i=>{Zf=(i.shiftKey?1:0)|(i.ctrlKey?2:0)|(i.altKey?4:0)|(i.metaKey?8:0)};for(const i of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(i,e,{capture:!0,passive:!0});const t=()=>{Zf=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",i=>{i.key==="Escape"&&!i.isComposing&&i.keyCode!==229&&!i.defaultPrevented&&(ap=i,i.preventDefault())},{capture:!0});const r=()=>{lp()};window.addEventListener("orientationchange",r),window.screen?.orientation?.addEventListener?.("change",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{RA()||b.post("history",JSON.stringify({location:us()}))}),window.addEventListener("pointerdown",()=>{!X&&Za&&Vf[0]&&fs()===null&&Wg("forward")},!0),window.addEventListener("pageshow",i=>{i.persisted&&(Ri=fs(),Za=!1,Xg(),qg())}),ao=us(),Jv=!0,lp()}b.renderInit=(e,t,r)=>{zt++,$f(),op(),Dr=!0,J=document.getElementById("c"),mc&&J&&(J=jg(J,Be),le[0]&&(le[0].canvas=J)),$i&&J&&J.style&&(J.style.zIndex="1"),mc=!1,wp=!1,gr=e,Yt=t,ge!==r&&$o(),ge=r,J.width=Math.round(e*r),J.height=Math.round(t*r),J.style.width=e+"px",J.style.height=t+"px",Ft=!0,yt=1,Vt=[[0,0]],Se=4096,uc=!1,Fg=-1/0,mt=E0;try{va()}catch(i){throw $g("webgl2-failed",i),i}ua(mt.kind,null)},b.renderInitAsync=async(e,t,r,i)=>{Dr=!0,J=document.getElementById("c"),$i&&J&&J.style&&(J.style.zIndex="1"),gr=e,Yt=t,ge!==r&&$o(),ge=r,J.width=Math.round(e*r),J.height=Math.round(t*r),J.style.width=e+"px",J.style.height=t+"px",Z==="webgpu"&&Ie&&(Ie.cvOk=!1,Ie.swapOk=!1,un=!1);const o=i&&i.warmPipelines!==void 0?i.warmPipelines:!0;return qv({warmPipelines:o})},b.renderPixels=()=>mt.readCanvasRgba(),b.renderPixelsAsync=async()=>mt.kind==="webgpu"&&typeof mt.readCanvasRgbaAsync=="function"?mt.readCanvasRgbaAsync():mt.readCanvasRgba(),b.renderInfo=()=>mt.info(),b.renderGrabOf=(e,t,r,i)=>{const o=i*P,a=c;c=new Float32Array(o+P),c.set(e.subarray(0,o));try{const l=Ll(t,r,i);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{c=a}};let rl=!1,sp=!1,ew=null;b.keyCatch=e=>{rl=(e&-5)!==0,sp=(e&4)!==0},b.setKeyPhysical=e=>{ew=e};function fp(){if(Q!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=document.documentElement,r=t&&t.clientWidth;if(e.width>0&&r>0&&Math.abs(e.width-r)>2)return 0;let i=Yt;if(!ti&&!Dr&&J&&typeof J.getBoundingClientRect=="function"){const a=J.getBoundingClientRect();a&&a.height>0&&(i=a.height)}const o=i-e.height-e.offsetTop;return o>=1?o:0}b.imeInset=fp;const tw=1<<30,n_=32<<20,n3=16*1024*1024,Mi=new Map;let i3=1;const o3=e=>e&&e.length<=n_?e:"";let Fu=null;const so=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function a3(e){if(e.type==="image/png")return e.size<=tw?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>n_)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>n3)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const i=await new Promise(o=>r.toBlob(o,"image/png"));return i?i.size<=tw?[1,new Uint8Array(await i.arrayBuffer())]:[2,null]:[3,null]}b.clipRead=()=>{const e=i3++,t={state:0,text:"",html:"",picture:0,png:new Uint8Array(0),files:[]};Mi.set(e,t);const r=Fu;return Fu=null,(async()=>{const i=navigator.clipboard;try{if(r){t.text=r.text,t.html=r.html;for(const o of r.files)o.size>1024*1024*1024||t.files.push([o.name||(o.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await o.arrayBuffer())])}else if(i&&i.read)for(const o of await i.read()){if(o.types.includes("text/plain")&&(t.text=await(await o.getType("text/plain")).text()),o.types.includes("text/html"))try{const l=await o.getType("text/html");l.size<=n_&&(t.html=await l.text())}catch{}const a=o.types.find(l=>l.startsWith("image/"));if(a)try{const[l,s]=await a3(await o.getType(a));t.picture=l,s&&(t.png=s)}catch{t.picture=3}break}else i&&i.readText&&(t.text=await i.readText())}catch{if(!r&&!t.text&&!t.picture&&i&&i.readText)try{t.text=await i.readText()}catch{}}t.state=1,tt(Bw,e,1),b.requestFrame()})(),e},b.clipState=e=>Mi.has(e)?Mi.get(e).state:-1,b.clipPicture=e=>(Mi.get(e)||{}).picture||0,b.clipText=e=>(Mi.get(e)||{}).text||"",b.clipHtml=e=>(Mi.get(e)||{}).html||"",b.clipPng=e=>(Mi.get(e)||{}).png||new Uint8Array(0),b.clipFiles=e=>(Mi.get(e)||{}).files?.length||0,b.clipFileName=(e,t)=>(Mi.get(e)||{}).files?.[t]?.[0]||"",b.clipFile=(e,t)=>(Mi.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),b.clipEnd=e=>{Mi.delete(e)},b.clipSet=(e,t,r)=>{const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&i.write?i.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let nl=null,i_=!1;b.keepAwake=e=>{i_=!!e,e&&!nl&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!i_){t.release();return}nl=t,t.addEventListener("release",()=>{nl===t&&(nl=null)})}).catch(()=>{}):!e&&nl&&(nl.release().catch(()=>{}),nl=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&i_&&!nl&&b.keepAwake(!0)}),b.haptic=()=>{},globalThis.__mbhost=b,Iu()&&ip()&&Ov()})();
