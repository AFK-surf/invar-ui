(()=>{const uw='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',dw='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',pw='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"';function m_(e){if(e<=0)return 0;let t=1;for(;t<=e/2;)t<<=1;return t}function _p(e,t){if(e<=0)return 0;if(t<=0||t>=e)return e;const r=m_(t);return r>=256?r:256}function xp(e,t){if(e<=256)return 0;let r=Math.floor(e/2);if(t>0&&t<e){const i=m_(t);i>0&&i<r&&(r=i)}return r>=256?r:0}const Uu=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",bp=new URLSearchParams(location.search),x={},mw=typeof document<"u"?String(document.title||"").trim():"";let h_=null,vp=null;const Nu=new Map,hw=e=>(vp?vp.get(e):null)??bp.get(e)??"";x.env=e=>{const t=typeof location<"u"?location.search:"";t!==h_&&(h_=t,vp=t?new URLSearchParams(t):null,Nu.clear());const r=String(e);if(Nu.has(r))return Nu.get(r);const i=hw(r);return Nu.set(r,i),i};let Ne=null,wp=0;const oc=13,oa=20,ac=21,En=22,Ep=En+1,aa=En+2,Iu=[0,2,7,11,oa],_s=[];Iu.forEach((e,t)=>{_s[e]=aa+1+t});const Fi=aa+1+Iu.length,jn=8,yn=32,xs=(e,t)=>{const r=-e[t+23],i=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(i,1),Math.max(r-i*4096,1)]};function yp(){return Array.from({length:yn},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,gamutP3:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let Z,n,ki,$n,Tp,Gt=new Array(Fi).fill(null),la,lc,ho,sc,fc,cc,uc,Et=0,xt=null,go=new Array(jn+1).fill(null),_o,Bu,Qn,bs=0,vs,dc=null,Hr,Le,ft,rr,yt=1,Rr=[[0,0]],Rp=256,Ge=4096,pc=!1,ws=null,Es=null,ys=!1,Tn=null,Rn=null,sn=new Array(jn+1).fill(null),Vr=null,Yr=null,An=0,sa=!1,xo=0,fa=!1,Ie=null,Ke=null,mr=0,bo=!1,Jn=null,nr=0,Ar=0,fl=0,vo=!1,zt=!1,cl=!1,mc=0,Ap=null,Ts=!1;const hc=new Set;let J="pending",qe=null,Xt=0,kt=!1,gc=!1,Mp=!1,g_=!1,Ae=null,Oe=null,Sp=0,Ou=0,fn=null,__=0,hr=0;const gw=64*1024*1024;let ir=null,ca=null,Dt=new Map,Fp=!1,Gu=null,kp=!1;x.ready=new Promise(e=>{Gu=e});function _w(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),i=String(e.userAgent||""),o=/iphone|ipad|ipod|ios|ipados|android|mobile/i,a=/\btablet\b(?!\s*pc)/i;if(o.test(t)||o.test(r)||o.test(i)||a.test(t)||a.test(r)||a.test(i))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(i))&&l>1||!/win|mac/i.test(t+" "+r+" "+i)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(i)&&l>1)}catch{return!1}}function xw(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function x_(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function Dp(){return String(x.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function Lp(){const e=Dp();return e&&e!=="auto"?null:_w()?"wgpu-mobile-fallback":xw()?"wgpu-safari-fallback":null}function zu(){const e=Dp();return!e||e==="auto"?"webgpu":e}function Xu(){return zu()==="webgpu"&&!Lp()&&!kt}function bt(){return J==="webgpu"&&!!(Ae&&!Ae.lost&&Ae.device)}function ua(e,t=null){if(J=e,qe=t,!kp&&(kp=!0,Gu)){const r=Gu;Gu=null,r({backend:J,fallbackReason:qe})}}function da(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",i=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(i)}}catch{}}let Mn=-1,wo=0,or=[],pa=[],et,_c=!1,Pp=!1,Lt=new Array(Fi).fill(null),cn=0,un=0,Zn=1;const ei=()=>cn||Z.width,ti=()=>un||Z.height,Di=()=>Zn||be;let Cp={},gr=0,jt=0,be=1,xc=0,bc=0,ri=!1,ze=typeof document<"u"?document:null,jr=window;const rt=16,se=new Array(rt).fill(null);let Q=0,Wt=0,Li=!0,ar=null,Pi=null,Eo=0,Rs=0;function Up(e){const t=e&&e.screen&&e.screen.orientation;return t&&typeof t.angle=="number"?(t.angle%360+360)%360:e&&typeof e.orientation=="number"?(e.orientation%360+360)%360:null}function Np(e,t){return e!==null&&t!==null&&((e-t)%180+180)%180===90}const P=64;function Pe(e,t){const r=e[t+20];if(r===0)return 0;const i=Math.round(e[t+5]);return i===4||i===5||i===6||i===9||i===17?r:0}const b_=1024;let u=new Float32Array(P*4096),Sn=!1,Ci=0;window.__logs=[];const v_=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,Wu=bp.get("shot_at"),nt=Wu===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(Wu)?Number(Wu):-2;let vc=0,ma=0,ni=!1,qu=-1,Ku=1e3/60;const wc=(()=>{const e=x.env("INVAR_FRAME_WORKER");if(e==="0"||nt!==-1||typeof Worker!="function"||typeof Blob!="function"||typeof HTMLCanvasElement!="function"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return!1;if(e==="1")return!0;const t=String(typeof navigator<"u"&&navigator.userAgent||"");return/android/i.test(t)&&/chrome\/\d/i.test(t)&&!/; wv\)|\b(?:micromessenger|xweb|mmwebsdk|tbs|qqbrowser|mqqbrowser)\b/i.test(t)})(),ha=!wc&&nt===-1&&x.env("INVAR_FINGERS_BY_FRAME")!=="0"&&(()=>{const e=typeof navigator<"u"&&navigator||{};return typeof PointerEvent=="function"&&typeof PointerEvent.prototype.getCoalescedEvents=="function"&&(/iphone|ipad|ipod/i.test(String(e.userAgent||""))||/mac/i.test(String(e.platform||""))&&e.maxTouchPoints>1)})();function bw(){let t=0,r=0,i=!1,o=0,a=-1;const l=(c,d)=>{t=0,a=-1,o=12,postMessage([c,performance.timeOrigin+d])},s=c=>performance.timeOrigin+c>r+1,f=c=>{if(t)s(c)&&l(t,c);else if(a=c,--o<=0){i=!1;return}requestAnimationFrame(f)};onmessage=({data:c})=>{if(r=c[1],a>=0&&performance.now()-a<16&&s(a)){if(l(c[0],a),i)return;i=!0,requestAnimationFrame(f);return}t=c[0],!i&&(i=!0,o=12,requestAnimationFrame(f))}}let Mr=null,Hu=!1,Ec=[],vw=1,yo=0,To=0,ww=0,w_=-1;const E_=150;let As=0,y_=0;function T_(e=E_){As||(As=setTimeout(()=>{if(As=0,!To||!Mr)return;const t=y_+E_-performance.now();if(t>0)return T_(t);Hu=!1,Vu()},e))}function R_(e){yo&&(cancelAnimationFrame(yo),yo=0),To=0,w_=Math.min(e,performance.now()),ha?Lw(e):Mw(e);const t=Ec;Ec=[];for(const r of t)r.f&&!X&&r.f(e)}function Vu(){yo||(yo=requestAnimationFrame(e=>{yo=0,R_(e)}))}function Ms(){if(ha){X||Vu();return}if(!(To||!Mr)){To=++ww,y_=performance.now();try{Mr.postMessage([To,performance.timeOrigin+w_])}catch{M_();return}Hu?T_():Vu()}}function A_(){dn.clear(),pn.clear(),yo&&(cancelAnimationFrame(yo),yo=0),To=0,As&&(clearTimeout(As),As=0),Mr&&Mr.terminate(),Mr=!1}function M_(){Ss(!0),A_(),Ec.length&&!X&&Vu()}function Ew(){if(Mr!==null)return!!Mr;Mr=!1;try{const e=URL.createObjectURL(new Blob([`(${bw})()`],{type:"text/javascript"}));try{Mr=new Worker(e)}finally{URL.revokeObjectURL(e)}Mr.onerror=t=>{t.preventDefault&&t.preventDefault(),M_()},Mr.onmessage=({data:t})=>{t[0]===To&&(Hu=!0,R_(t[1]-performance.timeOrigin))},document.addEventListener("visibilitychange",()=>{Hu=!1,document.visibilityState==="hidden"&&(Ss(!0),dn.clear()),To&&(To=0,Ms())})}catch{Mr=!1}return!!Mr}function S_(e){if(!ha&&(!wc||!Ew()))return requestAnimationFrame(e);const t=-vw++;return Ec.push({id:t,f:e}),Ms(),t}function Ip(e){if(e>0)cancelAnimationFrame(e);else for(const t of Ec)t.id===e&&(t.f=null)}const dn=new Map,yw=5,Tw=8,F_=24,Rw=12;let k_=-1;function Aw(e){const t=dn.get(e.pointerId);if(!t)return;const r=typeof e.getCoalescedEvents=="function"?e.getCoalescedEvents():null,i=ku(e);for(const o of r&&r.length>0?r:[e]){const a=Math.max(o.timeStamp>0?o.timeStamp:e.timeStamp,t.newest+.01);t.newest=a,t.next.push({clientX:o.clientX,clientY:o.clientY,timeStamp:a,view:i})}Ms()}function D_(e,t){return t.timeStamp>e.said?t:Op()>0?{...t,timeStamp:e.said}:null}function Mw(e){const t=e-yw,r=[];let i=!1;for(const[o,a]of dn){const l=r.length;let s=!1,f=!1;for(;a.next.length>0&&a.next[0].timeStamp<=t;){a.before=a.last,a.last=a.next.shift(),s=!0;const b=D_(a,a.last);b&&r.push({id:o,f:a,e:b}),f=b!==null&&b!==a.last}const c=a.next.length>0?a.last:a.before,d=a.next.length>0?a.next[0]:a.last,p=c&&d?d.timeStamp-c.timeStamp:0,_=a.next.length>0||s,m=!_&&a.past&&t-a.last.timeStamp<Math.max(2*p,F_),h=s&&!a.past&&a.last.timeStamp<=a.said;let v=null,g=!1;if(h&&a.next.length===0)v={...a.last,timeStamp:t};else if(p>=2&&p<=20&&(_||m)){const b=Math.min(t,d.timeStamp+Math.min(p/2,Tw)),w=(b-c.timeStamp)/p;if(v={clientX:c.clientX+(d.clientX-c.clientX)*w,clientY:c.clientY+(d.clientY-c.clientY)*w,timeStamp:b,view:d.view},g=a.next.length===0&&b>d.timeStamp,m){for(const E of["clientX","clientY"])Math.abs(d[E]-a.down[E])<Rw&&(v[E]=a.at[E]);v.clientX===a.at.clientX&&v.clientY===a.at.clientY&&(v=null)}}else r.length>l||(a.past&&(a.next.length>0||t-a.last.timeStamp<F_)?g=!0:(a.past||h)&&(v={...a.last,timeStamp:t}));f&&a.next.length===0?(v=null,g=!1):v&&v.timeStamp>a.newest&&Op()>0&&(v=null,g=!0),v&&v.timeStamp>(r.length>l?r[r.length-1].e.timeStamp:a.said)&&r.push({id:o,f:a,e:v}),a.past=g,i=i||a.next.length>0||a.past}L_(r),i&&Ms()}function L_(e){const t=new Map;e.sort((r,i)=>r.e.timeStamp-i.e.timeStamp);for(const r of e)t.set(r.id,r);for(const r of e)dn.get(r.id)===r.f&&(r.f.said=r.e.timeStamp,r.f.at=r.e,an(t.get(r.id)===r?11:14,r.e,r.id))}function Ss(e=!1){if(Q!==0)return;if(ha){Bp(1/0),pn.clear();return}const t=[];for(const[r,i]of dn){const o=t.length;for(const l of i.next){const s=D_(i,l);s&&t.push({id:r,f:i,e:s})}let a=!1;i.next.length>0&&(i.before=null,i.last=i.next[i.next.length-1],i.next=[],a=!i.past&&t.length===o),t.length>o?i.past=!1:(a||e&&i.past)&&t.push({id:r,f:i,e:{...i.last,timeStamp:i.said}})}L_(t)}const Sw=21,Fw=40,pn=new Map;let Fs=-1,Yu=-1;const P_=(e,t)=>({clientX:e.clientX,clientY:e.clientY,timeStamp:e.timeStamp>0?e.timeStamp:t.timeStamp,view:ku(t)});function kw(e,t){const r=P_(t&&t.length>0?t[t.length-1]:e,e);r.timeStamp>0&&(Fs=pn.size>0?Math.max(Fs,r.timeStamp):r.timeStamp,pn.set(e.pointerId,{last:r,next:[]}))}function Dw(e,t){const r=typeof t.getCoalescedEvents=="function"?t.getCoalescedEvents():null;for(const i of r&&r.length>0?r:[t]){const o=P_(i,t),a=e.next.length>0?e.next[e.next.length-1]:e.last;o.timeStamp=Math.max(o.timeStamp,a.timeStamp),e.next.push(o)}Ms()}function Lw(e){const t=Math.round((e-Yu)*.12),r=Yu+t/.12,i=t>0&&t<7&&Math.abs(e-r)<1.5?r+(e-r)*.1:e,o=Math.min(i-Yu,17);Yu=i;let a=-1;for(const l of pn.values())l.next.length>0&&(a=Math.max(a,l.next[l.next.length-1].timeStamp));if(!(a<0)){Bp(Math.min(Math.max(i-Sw,Fs+o*.75),a));for(const l of pn.values())if(l.next.length>0){Ms();break}}}function Bp(e){const t=[...pn],r=[];for(const[o,a]of t){let l=a.last;for(const s of a.next){const f=s.timeStamp-l.timeStamp;if(s.timeStamp<=e)r.push({id:o,f:a,e:s});else if(e>Fs&&e>l.timeStamp&&f<=Fw){const c=(e-l.timeStamp)/f;r.push({id:o,f:a,between:!0,e:{clientX:l.clientX+(s.clientX-l.clientX)*c,clientY:l.clientY+(s.clientY-l.clientY)*c,timeStamp:e,view:s.view}})}if(s.timeStamp>e)break;l=s}}if(C_(r))return;const i=[];for(const[o,a]of t)for(const l of a.next)i.push({id:o,f:a,e:l});C_(i)}function C_(e){const t=pn.size>0,r=new Map;e.sort((i,o)=>i.e.timeStamp-o.e.timeStamp);for(const i of e)r.set(i.f,i);for(const i of e){const{id:o,f:a,e:l}=i;if(a.next.length!==0&&(i.between||(a.last=a.next.shift()),Fs=Math.max(Fs,l.timeStamp),an(r.get(a)===i?11:14,l,o),t&&pn.size===0))return!1}return!0}const ju=new WeakMap;function U_(e){let t=ju.get(e);if(t)return t;t=e;const r=["width","height"];if(wc&&Q===0&&Object.isExtensible(e)&&r.every(i=>(Object.getOwnPropertyDescriptor(e,i)||{configurable:!0}).configurable)){try{t=e.transferControlToOffscreen()}catch{t=e}const i=t;if(i!==e)for(const o of r)Object.defineProperty(e,o,{configurable:!0,get:()=>i[o],set:a=>{i[o]=a}})}return ju.set(e,t),t}const Pw=50;let $u=-1;const N_=40,I_=100,Cw=250,B_=100,tt={timer:0,beatAt:0,freeAt:-1,until:-1,touches:new Map};function O_(){if(X){Qu();return}const e=performance.now();e-tt.beatAt>N_+I_&&(tt.freeAt=e),tt.beatAt=e}function Uw(e,t,r){tt.touches.has(e)||tt.touches.set(e,new Set),tt.touches.get(e).add(t);const i=performance.now();tt.beatAt=i,tt.freeAt=r>0&&i-r>I_?i:-1,tt.until=-1,Qu(),G_()}function Qu(){tt.timer&&clearTimeout(tt.timer),tt.timer=0}function Ro(e,t){const r=tt.touches.get(e);r&&(t===void 0?r.clear():r.delete(t),r.size===0&&tt.touches.delete(e),!(tt.touches.size>0)&&(Qu(),tt.freeAt=tt.until=-1))}function G_(){tt.timer=setTimeout(()=>{O_(),tt.timer&&G_()},N_)}function Op(){return nt>=0||(tt.timer&&O_(),!tt.timer)?0:tt.until>=0?Math.max(0,tt.until-tt.beatAt):tt.freeAt>=0&&tt.beatAt-tt.freeAt<Cw?B_:0}x.touchHoldWaitMs=()=>{const e=Op();return e>0&&tt.until<0&&(tt.until=tt.beatAt+B_),e};function z_(e,t){const r=performance.now(),i=Math.max(X_(e,r),Math.min($u,r));return t.at=i>t.at?i:r}function X_(e,t){return e<=t&&t-e<Pw?e:t}function Gp(e){const t=performance.now();if(Sn=!1,Ci=0,typeof e=="number"&&e>=0){if(qu>=0){const i=e-qu;i>=3&&i<=25&&(Ds=Ds*.8+i*.2,Ku+=(i-Ku)*(i<Ku?.5:.02))}qu=e}else qu=-1;Kp(),ni=!0,Fp=!1,uv();const r=nt>=0?vc:z_(e,Iw);if(Xp.at=-1,_a=r,Ne.frame(gr,Math.max(1,jt-hp()),be,r),_a=-1,ni=!1,!X){if(sg(),nt===-2){ma++;const i="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(Wu);window.__shot={frame:ma,t:r,fail:i},x.log("SHOT FAIL: "+i);return}if(nt<0){if(ma++,Ju||wA(t),$i(),Q===0&&Eo>0)if(!Lr&&performance.now()<Eo&&Rs-- >0)Li=!0,ri=!1,x.requestFrame();else{const i=Up(jr);i!==null&&(Pi=i),Eo=0,Rs=0}return}if(!Fp&&(ma++,!(t1>0))){if(r>=nt){window.__shot={frame:ma,t:r},x.log(`SHOT ${ma} ${r}`);return}vc=ma*(1e3/60),x.requestFrame()}}}let ul=!1,X=!1,Ju=!1,Ui=null,_r=0,zp=0,dl=0,yc=!1,W_=!1,Zu=!1,Ao=null;const Nw=5e3;let ga=!1,ks=0,e0=!1;x.stop=()=>{if(X=!0,tl=null,ir){try{ir.abort()}catch{}ir=null}if(ar){try{ar.disconnect()}catch{}ar=null}for(let e=0;e<rt;e++){const t=se[e];if(t){if(t.canvasAbort){try{t.canvasAbort.abort()}catch{}t.canvasAbort=null}if(t.sizeObserver){try{t.sizeObserver.disconnect()}catch{}t.sizeObserver=null}}}Qu(),Gh(),qa(),Cg(),CR(),kr=null;for(const e of se)e&&(e.blPyCache=null);wf.clear(),Nr=new Float32Array(0),ji=null,typeof Jf=="function"&&Jf(),mE(),Gs&&(clearTimeout(Gs),Gs=0),typeof X0=="function"&&X0(!1);for(const e of De.values())Yl(e)&&(_u(e),Ef(e),e.direct&&(Kh(e),e.el.pause(),a2(e)));for(const e of De.values())if(e.kind===4&&(Ud(e),e.wgpuCtx)){try{e.wgpuCtx.unconfigure()}catch{}e.wgpuCtx=null}nn.clear();for(const e of Ye.values())Mf(e),fg(e);for(const e of bu)e.clear();for(const e of De.values())e.kind===6&&(e.camGen++,yd(e));typeof up=="function"&&up(),kp||ua("none","stopped"),Ci&&Ip(Ci),ro&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(ro),ro=0),to.clear(),A_(),Sn=!1,Ci=0;for(let e=1;e<rt;e++){const t=se[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof x.micStop=="function"&&x.micStop(),Ow(),typeof Tv=="function"&&Tv(),typeof Cv=="function"&&Cv(),nt>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=_a>=0?_a:vc;window.__shot={frame:ma,t,fail:e},x.log("SHOT FAIL: "+e)}},x.stopped=()=>X,x.requestFrame=()=>{X||!Ne||!ul||window.__done!==void 0||window.__shot!==void 0||(Sn||(Sn=!0,Ci=S_(Gp)),Wt&&l3())};function q_(){if(!Sn||!Ci||nt>=0||Q!==0)return;Ip(Ci);const e=Ju;Ju=!0;try{Gp()}finally{Ju=e}}x.framesPaced=e=>{nt>=0||!(e>0)||1e3/e<=Ds*1.5?x.requestFrame():x.wakeAfter(Math.max(1,1e3/e-.5*Ds))};const Xp={at:-1},Iw={at:-1};let _a=-1,Ds=1e3/60,pl=-1;x.wakeAfter=e=>{if(X||nt>=0)return;const t=Q,r=t===0?null:se[t],i=r?r.wake:Xp,o=r?f=>{r.closed||r.win.requestAnimationFrame(f)}:S_,a=(_a>=0?_a:performance.now())+e;if(i.at>=0&&i.at<=a)return;i.at=a;const l=f=>{if(X){i.at=-1,pl=-1;return}if(pl>=0&&f-pl>0&&f-pl<100&&(Ds=f-pl),pl=f,i.at===a){if(X_(r?ap(f,r.win):f,performance.now())<a-.5){o(l);return}i.at=-1,pl=-1,!(X||!Ne||!ul||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&nw(r,f):Sn||(Sn=!0,Gp(f)))}},s=Math.max(0,a-performance.now()-2*Ds);setTimeout(()=>{X||o(l)},s)},x.now=()=>{if(nt>=0)return vc;const e=performance.now();return ni||($u=e),e},x.ownClock=()=>nt>=0,x.wallMs=()=>nt>=0?179e10+vc:Date.now(),x.utcOffsetMin=e=>nt>=0?0:-new Date(e).getTimezoneOffset();const Bw=3,t0=16*1024*1024,$r=new Map,Mo=new Map;let K_=1,H_=1;x.pickStart=e=>{const t=e&15,r=(e&16)!==0,i=(e&64)!==0,o=(e&128)!==0;if(t<1||t>4)return 0;const a=K_++,l=document.createElement("input");l.type="file",l.multiple=!i&&t!==3,t===1&&(l.accept=o?"image/*":"image/*,video/*"),t===2&&o&&(l.accept="image/*"),t===3&&(l.accept="image/*",l.capture="environment"),t===4&&(l.webkitdirectory=!0,l.directory=!0);const s={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};$r.set(a,s);const f=(c,d=[])=>{if(s.cancelled||$r.get(a)!==s){for(const p of d)Mo.delete(p);return}s.state===0&&(s.files=c,s.heldIds=d,s.state=1,V_(a,s),x.requestFrame())};return l.addEventListener("cancel",()=>f([])),l.addEventListener("change",async()=>{const c=[],d=[];for(const p of l.files||[]){if(s.cancelled)break;const _=t===4&&p.webkitRelativePath?p.webkitRelativePath:p.name;if(r&&p.size>t0){const m=H_++;Mo.set(m,p),d.push(m),c.push({name:_,bytes:new Uint8Array(0),info:`${m}	${p.size}	`})}else try{c.push({name:_,bytes:new Uint8Array(await p.arrayBuffer()),info:`0	${p.size}	`})}catch{}}f(c,d)}),l.click(),a},x.pickState=e=>{const t=$r.get(e);return t?(t.drop&&Xw(e,t),t.state):-1},x.pickCount=e=>$r.get(e)?.files.length||0,x.pickName=(e,t)=>$r.get(e)?.files[t]?.name||"",x.pickBytes=(e,t)=>$r.get(e)?.files[t]?.bytes||new Uint8Array(0),x.pickInfo=(e,t)=>{const r=$r.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},x.pickEnd=e=>{const t=$r.get(e);if(t){if(t.cancelled=!0,t.drop=null,Ls.delete(e),!t.taken)for(const r of t.heldIds)Mo.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}$r.delete(e)};function V_(e,t){Re&&queueMicrotask(()=>{X||!Re||t.cancelled||$r.get(e)!==t||Re(Bw,e,1)})}function Ow(){for(const e of $r.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);$r.clear(),Mo.clear(),Ls.clear(),Tc=t0}x.heldFile=e=>{const t=Mo.get(e);return Mo.delete(e),t||null},x.pickRelease=e=>{Mo.delete(e)};const Y_=50,j_=256*1024*1024,Gw=32;let Tc=t0;x.setDropInlineLimit=e=>{const t=Number(e);Tc=!Number.isFinite(t)||t<0?t0:Math.min(Math.floor(t),j_)},x.dropInlineLimit=()=>Tc;const Ls=new Set,zw=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],i=a=>typeof a.webkitGetAsEntry=="function"?a.webkitGetAsEntry():typeof a.getAsEntry=="function"?a.getAsEntry():void 0;if(r.length>0&&r.every(a=>a.kind!=="file"||typeof a.webkitGetAsEntry=="function"||typeof a.getAsEntry=="function")){for(const a of r){if(t.length>=Y_)break;if(a.kind!=="file")continue;let l=null;try{l=i(a)}catch{l=null}if(l&&l.isDirectory===!0)continue;let s=null;try{s=typeof a.getAsFile=="function"?a.getAsFile():null}catch{s=null}s&&t.push(s)}return t}for(const a of Array.from(e.files||[])){if(t.length>=Y_)break;a&&t.push(a)}return t};x.dropFiles=e=>{if(X)return 0;const t=zw(e);if(t.length===0)return 0;for(;Ls.size>=Gw;)x.pickEnd(Ls.values().next().value);const r=K_++;return $r.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),Ls.add(r),r};const Xw=async(e,t)=>{const r=t.list=t.drop;t.drop=null,Ls.delete(e);const i=t.reading=[],o=t.heldIds;let a=0;const l=(s,f)=>{const c=H_++;Mo.set(c,s),o.push(c),i.push({name:f,bytes:new Uint8Array(0),info:`${c}	${s.size}	`})};for(let s=0;s<r.length&&!(t.cancelled||X);s++){const f=r[s];r[s]=null;const c=String(f.name||""),d=Number(f.size)||0;if(Tc===0||d>Tc||a+d>j_){l(f,c);continue}try{const p=new Uint8Array(await f.arrayBuffer());if(t.cancelled||X)break;a+=p.length,i.push({name:c,bytes:p,info:`0	${p.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||X||$r.get(e)!==t){for(const s of o)Mo.delete(s);return}t.files=i,t.state=1,V_(e,t),x.requestFrame()},Ps=new Map,Rc=[],Ww=6e4;let qw=1;const $_=e=>{for(let t=Rc.length-1;t>=0;t--)if(!(!e&&performance.now()-Rc[t].at<Ww)){try{URL.revokeObjectURL(Rc[t].url)}catch{}Rc.splice(t,1)}};window.addEventListener("pagehide",()=>$_(!0));const Kw=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";x.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const i=qw++;return Ps.set(i,{name:Kw(e),mime:String(t||""),way:r,parts:[],state:0}),i},x.keepAppend=(e,t)=>{const r=Ps.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],x.requestFrame(),0}},x.keepFinish=e=>{const t=Ps.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,$_(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));Rc.push({url:r,at:performance.now()});const i=document.createElement("a");i.href=r,i.download=t.name,i.rel="noopener",i.style.display="none",document.body.appendChild(i),i.click(),i.remove(),t.state=1}catch(r){x.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],x.requestFrame()}},x.keepState=e=>{const t=Ps.get(e);return t?t.state:3},x.keepWhere=e=>{const t=Ps.get(e);return t&&t.state===1?t.name:""},x.keepEnd=e=>{Ps.delete(e)},x.setAppState=e=>{let t=-1,r="";const i=()=>{if(X)return;const o=x.windowsNow?x.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),a=x.windowsSaid?x.windowsSaid():"";o===t&&a===r||(t=o,r=a,ha&&Ss(),e(o),x.requestFrame())};x.tellState=i,document.addEventListener("visibilitychange",i),window.addEventListener("focus",i),window.addEventListener("blur",i),window.addEventListener("pageshow",i),queueMicrotask(i)};const r0=new Map;let Wp="",Ac=-1;x.pushToken="",x.pushService="",x.noticeTapped=e=>{Wp=String(e),x.requestFrame()};const Q_=()=>typeof Notification<"u",J_=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;x.noticeShow=(e,t,r,i,o,a)=>{if(!Q_()||Notification.permission!=="granted"){x.log(J_(t,r,i));return}try{const l=new Notification(r,a?{body:i,tag:t||void 0,silent:!0}:{body:i,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),x.noticeTapped(o)},t&&(r0.get(t)?.close(),r0.set(t,l))}catch{x.log(J_(t,r,i))}},x.noticeCancel=e=>{r0.get(e)?.close(),r0.delete(e)},x.noticeState=e=>{if(!Q_())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(Ac=-1,Notification.requestPermission().then(t=>{Ac=t==="granted"?1:0,x.requestFrame()},()=>{Ac=0,x.requestFrame()}),1);if(e===2){const t=Ac;return t!==-1&&(Ac=-1),t}return 0},x.noticeText=e=>{if(e===1)return x.pushToken;if(e===2)return x.pushToken?x.pushService:"";if(e!==0)return"";const t=Wp;return Wp="",t};const Sr=[];let xa=[],ml=null;const Z_=typeof TextEncoder=="function"?new TextEncoder:null,n0=e=>{if(!e)return 0;if(Z_)return Z_.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const i=e.charCodeAt(r);i<128?t+=1:i<2048?t+=2:i>=55296&&i<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};x.post=(e,t,r)=>{if(X||!e)return;const i=Sr.length===0,o=String(e),a=String(t),l=r?new Uint8Array(r):new Uint8Array(0);Sr.push([o,a,l,n0(o)+n0(a)+l.length]),i&&(Re?queueMicrotask(()=>{X||Re(Yw,0,0)}):x.requestFrame())},x.postTake=()=>(Sr.length>0&&(xa=xa.concat(Sr.splice(0))),xa.length),x.postPeekBytes=()=>xa.length===0?-1:xa[0][3],x.postNext=()=>(ml=xa.shift()||null,ml?ml[0]:""),x.postJson=()=>ml?ml[1]:"",x.postBytes=()=>ml?ml[2]:new Uint8Array(0),x.postDrop=e=>{const t=String(e||"");let r=0;for(let i=0;i<Sr.length;i++)Sr[i][0]!==t&&(Sr[r++]=Sr[i]);Sr.length=r,xa=xa.filter(i=>i[0]!==t)},x.autoLaunch=()=>!1,x.setAutoLaunch=()=>!1,x.hotkeySet=()=>!1,x.hotkeyClear=()=>{};const ut=1,e1=2,Hw=6,Vw=9,Yw=11,jw=12,$w=13,Qw=18,i0=19,Jw=20,Zw=21,qp=22,o0=23,Mc=26,eE=27,tE=31,rE=30,nE=25;let Re=null,t1=0,iE="";const Cs=new Set;x.setOutside=e=>(Re=e,!0),x.frameAwaiting=(e,t)=>{t1=e,iE=t};function it(e,t,r,i){if(!(X||!Re)){if(r!==0){const o=e+":"+t;if(Cs.has(o))return;Cs.add(o)}queueMicrotask(()=>{!X&&Re&&(!i||i())&&Re(e,t,r)})}}function Kp(){oE(),YR()}function oE(){const e=jr.devicePixelRatio||1;let t=!1;if(e!==be&&(be=e,t=!0,Or(),TR(Q),Li=!0),!Li&&ar)return;Li=!1;const r=Z.getBoundingClientRect();xc=r.left,bc=r.top,ri=!0;const i=gr!==r.width,o=i||jt!==r.height;gr=r.width,jt=r.height;const a=Math.round(gr*be),l=Math.round(jt*be),s=Z.width!==a||Z.height!==l;if(s&&(Z.width=a,Z.height=l),J==="webgpu"&&Oe&&(t||o||s)?(Oe.cvOk=!1,Oe.swapOk=!1,mn=!1):(t||o||s)&&(pt=!1),lw&&Q===0&&pp(),Q===0){const f=Up(jr);Lr||nt>=0||r.width===r.height?(f!==null&&(Pi=f),Eo=0,Rs=0):Pi===null?f!==null&&(Pi=f):Eo>0?(i||f!==null&&!Np(f,Pi))&&(f!==null&&(Pi=f),Eo=0,Rs=0):Np(f,Pi)&&!i?(Eo=performance.now()+1500,Rs=180):f!==null&&(Pi=f)}}const r1=`#version 300 es
${n1("","")}`;function n1(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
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
  }`}const i1=`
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
  `,aE=`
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
  `,o1=`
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
`,lE=`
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
  ${o1}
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
  }`,a1=`#version 300 es
${n1(lE,`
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
    }`)}`;function sE(e){return e===oc||e===oa?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function fE(e){if(e===null)return r1;if(e===-1)return a1;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+a1.slice(t.length)}function l1(e){return e===0||e===7||e===11}function cE(e,t,r=!1){const i=`#version 300 es
`,o=t?l1(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",a=r?`#define MB_COMPACT 1
`:"";return i+"#define ONE_KIND "+e+`
`+o+a+uE.slice(i.length)}const uE=`#version 300 es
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
  ${i1}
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
  }`,Hp=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,Vp=`#version 300 es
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
  }`,dE=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,pE=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${i1}
  ${aE}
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
  }`,Yp=`#version 300 es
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
  }`,jp=`#version 300 es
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
  }`,s1=`#version 300 es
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
  ${o1}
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
  }`;function a0(e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}function xr(e,t,r){const i=a0(n.FRAGMENT_SHADER,t),o=n.createProgram();return n.attachShader(o,e),n.attachShader(o,i),n.linkProgram(o),{p:o,vs:e,fs:i,label:r}}function hl(e){const{p:t,vs:r,fs:i,label:o}=e;try{if(n.getProgramParameter(t,n.LINK_STATUS))return t;if(n.isContextLost&&n.isContextLost())return n.deleteProgram(t),null;const a=n.getProgramInfoLog(t)||"",l=r&&!n.getShaderParameter(r,n.COMPILE_STATUS)?"VS: "+n.getShaderInfoLog(r)+`
`:"";if(l&&$n){for(const[f,c]of $n)if(c===r){$n.delete(f),n.deleteShader(c);break}}const s=i&&!n.getShaderParameter(i,n.COMPILE_STATUS)?"FS: "+n.getShaderInfoLog(i)+`
`:"";throw n.deleteProgram(t),new Error(`${o}: ${l}${s}${a||"link failed"}`)}finally{e.done=!0,i&&n.deleteShader(i)}}function Fn(e,t=n){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function mE(){if(Us(),Sc(),n&&!(n.isContextLost&&n.isContextLost())){for(const e of Lt)Fn(e,n);for(const e of sn)Fn(e,n);for(const e of[Tn,Rn,Vr,Yr])Fn(e,n);ue&&ue.pending&&(Fn(ue.pending,n),ue.pending=null),Fc(pa,n)}Lt=new Array(Fi).fill(null),sn=new Array(jn+1).fill(null),Tn=null,Rn=null,Vr=null,Yr=null,or=[];for(let e=0;e<se.length;e++){const t=se[e];if(!(!t||t.closed||t.wid===Q)){if(l0(t.prewarmTimer,t.prewarmIsIdle),f0(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])Fn(r,t.gl);for(const r of t.pendingPostProgs||[])Fn(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])Fn(r,t.gl);t.veil&&t.veil.pending&&(Fn(t.veil.pending,t.gl),t.veil.pending=null),Fc(t.pendingFences,t.gl),s0(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(Fi).fill(null),t.pendingPostProgs=new Array(jn+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function l0(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function s0(e=Jn,t=n){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===Jn&&(Jn=null)}}function Us(){l0(xo,fa),xo=0,fa=!1,Ie&&Ie.drawFence&&ii(Ie.drawFence,!0),Ie=null,Ke=null,mr=0,bo=!1,sa=!1,s0(Jn,n)}function f0(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function Sc(){f0(nr,Q===0?null:se[Q]?.win),nr=0}function Fc(e,t=n){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const i=e[r];if(i){if(i.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(i.sync)}catch{}i.sync=null,i.signaled=!0}}e.length=0}}function $p(){kr=null,An++,Q===0&&(Fr(et),et=void 0,bd()),$n=null,Us(),Sc(),Fc(pa,n),Ar=0,fl=0,vo=!1,zt=!1,Mn=-1,wo=0,or=[],Lt=new Array(Fi).fill(null),sn=new Array(jn+1).fill(null),Tn=null,Rn=null,Vr=null,Yr=null}const gl=e=>e>=0&&e<=11||e===16,Qp=e=>e===oc||e===oa||e===ac;function c0(e){const t=u[e+23];if(t>0)return 6;if(t<-.5)return oc;const r=u[e+11];return r>.106?oa:r<=.104?ac:oc}const f1=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:oa},{type:"kind",idx:ac},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],c1=[11,8,6,ac,oa,"post5","post6","ad","peak",5],u1=e=>{const t=c1.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?c1.length:t},Jp=f1.slice().sort((e,t)=>u1(e)-u1(t)),d1=3,hE=4,gE=8,_E=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,ba=80,Zp=12,em=8,xE=48,_l=12,p1=200,m1=20,h1=100,tm=2e4,kc=5e3,g1=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,bE=400,vE="invar-cold-first-draw",wE=[0,1,2,3,4,5,6,7,8,9,10,11,16,oc,oa,ac,En],EE=pE.slice(16);function So(){return Es||(Es=a0(n.VERTEX_SHADER,dE)),Es}function yE(e){const t=sE(e);return t===null?ki:($n||($n=new Map),$n.has(t)||$n.set(t,a0(n.VERTEX_SHADER,fE(t))),$n.get(t))}function rm(e){const t=e>aa?Iu[e-aa-1]:e===Ep?1:e===aa?16:e===En?-1:e,r=e>En,i=cE(t,r,Q===0&&!!et),o=xr(yE(t),i,"kind "+t+(r?" short clip":""));return o.idx=e,o.kind=t,o}function nm(e){const t=xr(So(),`#version 300 es
#define POST_MODE ${e}
`+EE,"post "+e);return t.postMode=e,t}function TE(e){const t=hl(e);if(!t)return null;const r={};for(const i of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_gamut","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[i]=n.getUniformLocation(t,i);return qt(t),xt=t,r.u_atlas&&n.uniform1i(r.u_atlas,0),r.u_img&&n.uniform1i(r.u_img,1),r.u_img_mips&&n.uniform1i(r.u_img_mips,1),r.u_bd&&n.uniform1i(r.u_bd,2),r.u_ad&&n.uniform1i(r.u_ad,4),r.u_veil&&n.uniform1i(r.u_veil,5),{p:t,u:r,gen:Et-1,adCurSent:-1}}function RE(e){const t=hl(e);if(!t)return null;const r={};for(const i of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[i]=n.getUniformLocation(t,i);return qt(t),xt=t,r.u_src&&n.uniform1i(r.u_src,0),r.u_lv1&&n.uniform1i(r.u_lv1,1),r.u_lv2&&n.uniform1i(r.u_lv2,2),r.u_lv3&&n.uniform1i(r.u_lv3,3),{p:t,u:r}}const im=e=>e>=0&&(gl(e)||Qp(e))?e:En;function u0(e,t=!1){let r=Gt[e];if(r)return r;const i=Lt[e]||rm(e);return Lt[e]=null,i.prepared?(r=i.prepared,i.done=!0):r=TE(i),r&&t?(i.prepared=r,i.fs=null,i.done=!1,Lt[e]=i):r&&(Gt[e]=r),r}function om(e){let t=go[e];if(t)return t;const r=sn[e]||nm(e);return sn[e]=null,t=RE(r),t&&(go[e]=t),t}function _1(){if(la)return!0;const e=Tn||xr(ki,Hp,"flat");Tn=null;const t=hl(e);return t?(la=t,lc=n.getUniformLocation(t,"u_vp"),!0):!1}function x1(){if(ho)return!0;const e=Rn||xr(ki,Vp,"rect");Rn=null;const t=hl(e);return t?(ho=t,sc=n.getUniformLocation(t,"u_vp"),fc=n.getUniformLocation(t,"u_scale"),cc=n.getUniformLocation(t,"u_top"),uc=n.getUniformLocation(t,"u_blur_layer"),!0):!1}function b1(){if(Oi)return!0;const e=Vr||xr(So(),jp,"adaptive");Vr=null;const t=hl(e);if(!t)return!1;Oi=t,Ln={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])Ln[r]=n.getUniformLocation(t,r);return!0}function v1(){if(Gi)return!0;const e=Yr||xr(So(),Yp,"ad_peak");Yr=null;const t=hl(e);if(!t)return!1;Gi=t,Co={};for(const r of["u_bd","u_map","u_uvc","u_box"])Co[r]=n.getUniformLocation(t,r);return!0}function AE(e,t,r,i){if(t!==6||i)return 0;const o=Math.max(u[e+8],u[e+9],u[e+10])-Math.min(u[e+8],u[e+9],u[e+10]);let a=Math.min(Math.max((u[e+11]-.02)/.085,0),1);a=a*a*(3-2*a);let l=Math.min(Math.max((u[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let s=Math.min(Math.max((o-.08)/.08,0),1);s=s*s*(3-2*s);let f=Math.min(Math.max((u[e+11]-.72)/.08,0),1);f=1-f*f*(3-2*f);let c=Math.min(Math.max((r-.2)/.7,0),1);c=c*c*(3-2*c);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const p=Math.min(u[e+2],u[e+3]);let _=Math.min(Math.max((p-16)/12,0),1);_=_*_*(3-2*_);let m=Math.min(Math.max((p-44)/18,0),1);return m=m*m*(3-2*m),(.68+.18*m)*c*d*_*a*Math.max(l,s*f)}function Ns(e,t,r){let i=0;for(r&&e>=2.4&&(i=1);i<t&&e/(1<<i+1)>=2;)i++;const o=e/(1<<i),a=i>0?.75*(1-Math.pow(.25,i))/3+1/6:0;return{k:i,sg:Math.sqrt(Math.max(o*o-a,0))}}function am(e,t,r){const i=Math.max(e,1);if(r===3&&t===2){const o=Math.pow(i,.3333333333333333);return Math.min(Math.pow(i,2/3),Math.max(o*1.35,i*.1015625))}return Math.pow(i,t/r)}function d0(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function ME(e,t,r){if(t<=0)return r;if(u[e+53]!==0){const i=d0(t,u[e+53]);i>0&&(r[1]=Math.min(r[1],Math.max(r[1]-i,u[e+17])))}if(u[e+55]!==0){const i=d0(t,u[e+55]);i>0&&(r[3]=Math.max(r[3],Math.min(r[3]+i,u[e+19])))}if(u[e+57]!==0){const i=d0(t,u[e+57]);i>0&&(r[0]=Math.min(r[0],Math.max(r[0]-i,u[e+16])))}if(u[e+59]!==0){const i=d0(t,u[e+59]);i>0&&(r[2]=Math.max(r[2],Math.min(r[2]+i,u[e+18])))}return r}function w1(e,t,r){const i=t===5&&u[e+7]<0,o=t===5&&u[e+22]<-.5,a=t===6&&u[e+7]<0?0:Math.abs(u[e+7]),l=t===6&&u[e+7]>=-.001&&u[e+7]<=.1&&u[e+11]<.12,s=l&&u[e+11]>.01&&a<.1?1.2:a;let f=AE(e,t,s,l),c=f>.005,d=c?14:0,p=Math.min(Math.max((s-1.5)/1.5,0),1);p=p*p*(3-2*p);const _=Math.min(f/.1,1),m=s*(1-_*(1-p))*r;let h=0;for(m>=2.4&&(h=1);h<3&&m/(1<<h+1)>=2;)h++;c&&h===0&&r>=2&&(h=1),o&&(m>=2.5&&h<2?h=2:h===0&&m>.5&&(h=1)),h>=3&&(c=!1,f=0,d=0);const v=m/(1<<h),g=h>0?.75*(1-Math.pow(.25,h))/3+1/6:0,b=Math.sqrt(Math.max(v*v-g,0));return{isContained:i,isProgressive:o,isClearLiq:l,blur:s,dualW:f,isDual:c,dualWsp:d,sp:m,k:h,sg:b}}function lm(e,t){return e===11&&u[t+23]===0?1:e===0&&u[t+23]===0&&u[t+22]===0?16:im(e)}function Dc(e,t){if(u[e+44]!==0||u[e+45]!==0||u[e+46]!==0||u[e+47]!==0)return!1;if(u[e+24]===0&&u[e+25]===0&&u[e+26]===0&&u[e+27]===0)return!0;const r=u[e+5],i=r===0||r===16;if(!i&&r!==1&&r!==11||u[e+20]!==0||u[e+23]!==0||r===0&&u[e+22]!==0||u[e+32]!==0||u[e+35]!==0||!(t>=.25&&t<=16))return!1;const o=u[e],a=u[e+1],l=u[e+2],s=u[e+3],f=u[e+60],c=u[e+61],d=u[e+62],p=u[e+63];if(!(l>0&&s>0&&f<d&&c<p&&o>=-32768&&a>=-32768&&o+l<=32768&&a+s<=32768&&f>=-32768&&c>=-32768&&d<=32768&&p<=32768))return!1;const _=(i?1:0)+.5/t+.125,m=o-f-_,h=a-c-_,v=d-(o+l)-_,g=p-(a+s)-_,b=1+2/t;for(let w=0;w<4;w++){const E=u[e+24+w];if(E===0)continue;const y=1.25*E;if(!(y>0&&y<=32768&&u[e+28+w]===1))return!1;const A=w===0||w===3?m:v,R=w<2?h:g;if(A>y||R>y)continue;const M=Math.max(y-A,0),F=Math.max(y-R,0);if(!(y>b&&M*M+F*F<(y-b)*(y-b)))return!1}return!0}function SE(e,t){if(_s[e]===void 0||u[t+44]!==0||u[t+45]!==0||u[t+46]!==0||u[t+47]!==0)return!1;const r=t+(l1(e)?28:24);return u[r]===0&&u[r+1]===0&&u[r+2]===0&&u[r+3]===0}function xl(e,t,r){if(t===void 0)return e;const i=Lt[e];return Gt[e]||i&&(!Gt[t]||r.includes(i))?e:t}function E1(e,t){const r=t<0,i=r?-t:t;if(r?go[i]:Gt[i])return!1;const o=r?sn:Lt,a=o[i]||(o[i]=r?nm(i):rm(i));return e.push(a),!0}function y1(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==En)}function p0(e,t){if(t&&e.some(y1))return;const r=e.links;for(;r.length&&!(E1(e,r.shift())&&t););r.length||(e.links=null)}function sm(e,t,r=!1){if(e<=0)return[];if(ys&&ho&&la&&(!ue.pending||ue.prog))return Mn=hn,wo=t,or=[],or;if(Mn===hn&&wo===t){if(or.length){let y=0;for(let A=0;A<or.length;A++){const R=or[A];R&&!R.done&&(or[y++]=R)}or.length=y}return!ue.prog&&ue.pending&&!ue.pending.done&&!or.includes(ue.pending)&&or.push(ue.pending),or.links&&p0(or,r),or}const i=[];!ue.prog&&ue.pending&&!ue.pending.done&&i.push(ue.pending);let o=!1,a=!1,l=0,s=0,f=!1,c=!1,d=!1,p=!1;const _=y=>{y&&!y.done&&i.push(y)},m=[];let h=0;const v=(y,A=-1)=>{if(Gt[y])return;const R=1<<y;l&R||(l|=R,m.push(y)),!(h&R)&&(A<0||!SE(y,A))&&(h|=R)},g=y=>{y>=0&&Gt[y]||(r?(i.links||=[]).push(y):E1(i,y))},b=y=>{if(go[y])return;const A=1<<y;s&A||(s|=A,g(-y))},w=y=>{Oi||(Vr||(Vr=xr(So(),jp,"adaptive")),d||(d=!0,_(Vr))),y&&!Gi&&(Yr||(Yr=xr(So(),Yp,"ad_peak")),p||(p=!0,_(Yr)))},E=x.env("INVAR_BLUR_FUSED")!=="0"&&!(et&&Q===0);for(let y=0;y<e;y++){const A=y*P,R=Math.round(u[A+5]);if(R===12)continue;if(R===14){const F=Math.abs(u[A+7]);if(F>0){const{k:S,sg:L}=Ns(F*t,3,!1);S>=1&&b(1),L>.3&&b(2)}continue}const M=Pe(u,A)|0;if(R===8){v(8);const F=u[A+7]*t;if(F>.25){const{k:L,sg:C}=Ns(F,2,!0);L>=1&&b(1),C>.3&&b(2)}const S=D0(y,e);for(let L=y+1;L<=y+S;L++){const C=Math.round(u[L*P+5]);C===5||C===6||C===8||C===9||C===12||C===14||C===15||(Pe(u,L*P)|0)<0||v(gl(C)?C:En)}y+=S}else if(R===15)v(4);else if(M<0){if(R===6?v(c0(A),A):v(im(R)),R===5||R===6){const F=w1(A,R,t);if(F.isDual){b(1);const S=(F.dualWsp>0?F.dualWsp:14)*t/8,L=.75*(1-1/64)/3+1/6,C=Math.sqrt(Math.max(S*S-L,0));F.k===1&&C>=Gc&&E&&b(8),C>.3&&b(6),F.sg>(F.k>0?.55:.3)&&b(2),b(5)}else if(F.isProgressive){(u[A+4]!==0||u[A+24]>0||u[A+25]>0||u[A+26]>0||u[A+27]>0||u[A+44]>0||u[A+45]>0||u[A+46]>0||u[A+47]>0)&&b(3);let S=0;for(let L=1;L<=F.k;L++){b(1);const C=am(F.sp,L,F.k),H=S+.75*(1<<2*L-2),D=Math.max(C*C-H,0),W=Math.sqrt(D)/(1<<L);W>.3&&(E&&W<=Em&&b(7),(!E||W>ym)&&b(2)),S=Math.max(H,C*C)}b(4)}else{const S=F.isContained&&(u[A+4]!==0||u[A+24]>0||u[A+25]>0||u[A+26]>0||u[A+27]>0||u[A+44]>0||u[A+45]>0||u[A+46]>0||u[A+47]>0);S&&b(3),F.k>=2&&!S&&F.sg>.3&&(F.k>=3||F.sg>=Gc)&&E?(b(8),F.k>=3&&b(1)):F.k>=1&&b(1),F.sg>.3&&b(2)}if(Dr>0&&R===6&&u[A+14]<-.5&&!(u[A+7]<=.1&&u[A+11]<.12)){const S=.2126*u[A+8]+.7152*u[A+9]+.0722*u[A+10];w(u[A+11]>=.05&&S<.35)}}}else if(R===6)v(En);else if(M===0&&R===0&&Qc(y))!ho&&!f&&(f=!0,Rn||(Rn=xr(ki,Vp,"rect")),_(Rn));else{const F=M===0?lm(R,A):im(R);M===0&&F===16&&Dc(A,t)?o=!0:M===0&&F===1&&Dc(A,t)?a=!0:v(F,M===0&&F!==oa?A:-1),M===0&&R===0&&!la&&!c&&(c=!0,Tn||(Tn=xr(ki,Hp,"flat")),_(Tn))}}for(const y of m)g(h&1<<y?y:xl(y,_s[y],i));if(o&&!(l&65536)&&g(xl(16,aa,i)),a&&!(l&2)&&g(xl(1,Ep,i)),i.links&&p0(i,!0),!ys){let y=!Oi||!Gi;if(!y){for(const A of wE)if(!Gt[A]){y=!0;break}}if(!y){for(let A=1;A<=jn;A++)if(!go[A]){y=!0;break}}y||(ys=!0)}return Mn=hn,wo=t,or=i,i}const fm=e=>!!(e&&typeof e.COMPLETION_STATUS_KHR=="number"),br=()=>fm(ws),Is=()=>!!(n&&typeof n.fenceSync=="function"&&typeof n.getSyncParameter=="function"&&n.SYNC_GPU_COMMANDS_COMPLETE===37143&&n.SYNC_STATUS===37140&&n.UNSIGNALED===37144&&n.SIGNALED===37145);function bl(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return n.flush(),pa.push(e),e}catch{}return ii(e,!0),e}function ii(e,t){if(e.sync){try{n.deleteSync(e.sync)}catch{}e.sync=null;const r=pa.indexOf(e);r>=0&&pa.splice(r,1)}e.signaled=!0,e.failed=t}function vl(e){if(!e||e.signaled)return!0;let t;try{t=n.getSyncParameter(e.sync,n.SYNC_STATUS)}catch{}return t===n.UNSIGNALED?!1:(ii(e,t!==n.SIGNALED),!0)}function m0(e){if(br()||!Is()||!e||!e.length)return;let t=null;for(let i=0;i<e.length;i++){const o=e[i];o&&!o.done&&!o.fence&&(t||(t=[]),t.push(o))}if(!t)return;const r=bl();for(let i=0;i<t.length;i++)t[i].fence=r}function cm(e){return!e||e.done?!0:(e.ready=br()?!!n.getProgramParameter(e.p,ws.COMPLETION_STATUS_KHR):vl(e.fence),e.ready)}let um=!1,h0=null;function T1(){!um||Q!==0||(um=!1,h0&&ii(h0,!1),h0=br()&&Is()&&Lc()?bl():null)}function dm(e){return cm(e)?!e||e.done||Q!==0||vl(h0):!1}function pm(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(Q===0&&(um=!0),r.idx!==void 0?u0(r.idx):r.postMode!==void 0?om(r.postMode):r.label==="rect"?x1():r.label==="flat"?_1():r.label==="adaptive"?b1():r.label==="ad_peak"?v1():r.label==="veil"&&V1())}}function mm(){return!!((br()||Is()&&typeof requestIdleCallback=="function")&&nt<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function R1(e){return e===0&&Ke.nonKhrEligible&&Ke.items===Jp&&!et}function Lc(){return!!((br()||Is())&&nt<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!Lr&&Hn===null)}function A1(){return!br()&&Is()&&Lc()&&typeof n.flush=="function"&&typeof n.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!n.isContextLost()}function M1(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function FE(){if(!A1())return null;try{const e=x.renderInfo();if(typeof e=="string"&&g1.test(e))return M1();Q===0&&Ke&&typeof e=="string"&&_E.test(e)&&(Ke.nonKhrEligible=!0)}catch{}return null}function Bs(){return document.hidden||_c||Pp||window.closed}function Fr(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function kE(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},i=()=>{e.turn===r&&(e.unlocked=!0,Fr(e))};try{const o=globalThis.navigator?.locks;return o?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||i()},kc),o.request(vE,r.controller?{signal:r.controller.signal}:{},a=>{if(e.turn!==r)return;if(!a)return i();if(Bs()||t.done||wn()?.isContextLost()){Fr(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(i,kc)}catch{return i()}return new Promise(s=>{r.release=s})}).catch(i),!1):(i(),!0)}catch{return i(),!0}}function DE(e,t){const r=e.find(y1);if(!r)return!1;if(!kE(t,r))return!0;const i=r.postMode!==void 0,o=!i&&!r.prepared&&(Qp(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const a=i?om(r.postMode):u0(r.idx,o);if(n.isContextLost())return!1;try{if(a&&_o&&vs&&Le&&S1(r,a,i,o)&&!n.isContextLost()){const l=bl();if(!l.failed)return l.draw=!0,l.vertexOnly=o,t.fence=l,t.started=performance.now(),!0}}catch{}return et=null,!1}finally{t.fence||Fr(t)}}function S1(e,t,r,i,o=!1){let a,l=!0;try{if(n.activeTexture(n.TEXTURE0),o&&!r){if(Jn||(Jn=F0(n.RGBA8,1,1,!0)),a=Jn,!a)return!1;l=!1,n.bindFramebuffer(n.FRAMEBUFFER,a.fb)}else if(a=F0(r?n.RGB10_A2:n.RGBA8,1,1,!0),!a)return!1;n.bindTexture(n.TEXTURE_2D,Le),n.bindTexture(n.TEXTURE_2D_ARRAY,Hr);for(let c=1;c<=5;c++)n.activeTexture(n.TEXTURE0+c),n.bindTexture(n.TEXTURE_2D,Le);if(n.bindVertexArray(_o),n.disable(n.SCISSOR_TEST),r){n.disable(n.BLEND);const c=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?c.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(c[1]=1,c[16]=1),lt({t:Le,w:1,h:1},1,1,a,1,1,e.postMode,1,1,0,!1,c)}n.enable(n.BLEND),n.viewport(0,0,1,1);const s=new Float32Array(P);s.set([0,0,1,1,0,Qp(e.kind)?6:e.kind,0,1,1,1,1,1]),s.set([0,0,1,1],16),xt!==t.p&&(qt(t.p),xt=t.p),G1(s);const f=t.u;n.uniform2f(f.u_vp,1,1),n.uniform1f(f.u_scale,1),n.uniform1f(f.u_top,1);try{i&&n.enable(n.RASTERIZER_DISCARD),n.drawArraysInstanced(n.TRIANGLES,0,6,1)}finally{i&&n.disable(n.RASTERIZER_DISCARD),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Qn||Le)}return!0}finally{a&&l&&(n.deleteFramebuffer(a.fb),n.deleteTexture(a.t)),Xc(),n.bindTexture(n.TEXTURE_2D,null),Xi()}}function wl(){return zt=!0,mt=!0,F1(Q,An),!1}function F1(e,t){if(X||nr)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:o=>se[e]&&!se[e].closed&&typeof se[e].win.requestAnimationFrame=="function"?se[e].win.requestAnimationFrame(o):0;if(!r)return;const i=r(()=>{let o=!1;xe(e,()=>{if(!(X||An!==t||nr!==i)){if(nr=0,!n||!mn||n.isContextLost&&n.isContextLost()){e===0&&Fr(et),Ar=0,fl=0,vo=!1,zt=!1,o=!0;return}zh(!0)&&_m(),!nr&&!zt&&(o=!0)}}),o&&$i()});nr=i}function lr(e,t,r){if(xo)return;const i=o=>{xe(e,()=>{An===t&&(xo=0,fa=!1,LE(e,t,o))})};r>0?typeof setTimeout=="function"&&(fa=!1,xo=setTimeout(i,r)):typeof requestIdleCallback=="function"?(fa=!0,xo=requestIdleCallback(i,{timeout:xE})):typeof setTimeout=="function"&&(fa=!1,xo=setTimeout(i,_l))}function oi(){Ke&&(Ke.nonKhrEligible=!1),Ie&&Ie.drawFence&&ii(Ie.drawFence,!0),Ie=null,mr=0,s0(Jn,n),$i(!0)}function hm(){for(const e of Iu)if(Gt[_s[e]]&&!Gt[e]&&!Lt[e])return e;return-1}function gm(e,t){return Ke.cursor<t||e&&hm()>=0}function g0(){s0(Jn,n),sa=!1}function LE(e,t,r){if(X||!n||!Ke||An!==t||!mm()||n.isContextLost&&n.isContextLost()){Us();return}const i=!br();if(i){if(!R1(e)){oi();return}if(nr||zt){sa=!1;return}}else if(nr){lr(e,t,em);return}const o=i?Math.min(Ke.items.length,d1):Ke.items.length;if(Ie&&Ie.phase!=="draw"){if(Ie.phase==="drawWait"){const d=Ie.drawFence;let p=!1;try{p=vl(d)}catch{oi(),Us();return}if(!d||d.failed){oi();return}if(!p){if(++mr>=h1){oi();return}lr(e,t,mr>=m1?p1:_l);return}Ie=null,mr=0,gm(i,o)?(bo=typeof requestIdleCallback=="function",lr(e,t,Zp)):g0(),$i(!0);return}const c=Ie.type==="kind"?Lt[Ie.idx]:Ie.type==="post"?sn[Ie.mode]:Ie.peak?Yr:Vr;if(c&&c===Ie.pend&&!c.done){let d=!1;try{d=cm(c)}catch{oi(),Us();return}if(i&&(!c.fence||c.fence.failed)){oi();return}if(!d){if(++mr>=h1){i&&oi();return}lr(e,t,mr>=m1?p1:_l);return}if(i&&Ie.type==="kind"&&!Gt[Ie.idx]){Ie.phase="draw",mr=0,bo=typeof requestIdleCallback=="function",lr(e,t,0);return}}else if(i&&Ie.pend?.fence?.failed){oi();return}Ie=null,mr=0,gm(i,o)?(bo=typeof requestIdleCallback=="function",lr(e,t,Zp)):i&&g0(),$i(!0);return}if(bo&&(bo=!1,typeof requestIdleCallback=="function")){lr(e,t,0);return}const a=c=>{if((Ke.retries=(Ke.retries||0)+1)>=gE){sa=!1,Ke.retries=0;return}lr(e,t,c)};if(i){if(!r||typeof r.timeRemaining!="function"){lr(e,t,0);return}if(Bs()||r.didTimeout||r.timeRemaining()<hE){a(ba);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!i&&!Ke.checked){try{if(g1.test(x.renderInfo()))return}catch{return}Ke.checked=!0}if(Dt.size||l<Ke.wheelUntil){i?a(ba):lr(e,t,ba);return}const s=l-mc;if(i&&s<ba){a(Math.ceil(ba-Math.max(0,s)));return}if(!i&&s>0&&s<em){lr(e,t,Math.ceil(em-s));return}if(i&&Ie&&Ie.phase==="draw"){if(Lr){a(ba);return}const{idx:c,pend:d}=Ie;if(Gt[c]||!Lt[c]||Lt[c]!==d){Ie=null,mr=0,gm(i,o)?(bo=typeof requestIdleCallback=="function",lr(e,t,Zp)):g0(),$i(!0);return}try{const p=u0(c);if(!n||n.isContextLost()){oi();return}if(p&&_o&&vs&&Le&&S1(d,p,!1,!1,!0)&&!n.isContextLost()){const _=bl();if(!_.failed&&_.sync){Ie.phase="drawWait",Ie.drawFence=_,mr=0,Ke.retries=0,lr(e,t,_l);return}}}catch{}oi();return}const f=()=>{if(!i&&typeof n.flush=="function")try{n.flush()}catch{}};for(;;){const c=Ke.cursor<o?-1:i?hm():-1;if(Ke.cursor>=o&&c<0)break;const d=c>=0?{type:"kind",idx:c}:Ke.items[Ke.cursor++];if(d.type==="kind"){let p=d.idx;if(c<0&&p===16&&(!Gt[aa]||Gt[0]||Lt[0]||Gt[16]||Lt[16])&&(p=0),Gt[p]||Lt[p])continue;const _=rm(p);if(Lt[p]=_,i){if(m0([_]),!_.fence||_.fence.failed||!_.fence.sync){oi();return}Ke.retries=0}else f();Ie={type:"kind",idx:p,pend:_},mr=0,lr(e,t,_l);return}else if(d.type==="post"){if(go[d.mode]||sn[d.mode])continue;const p=nm(d.mode);sn[d.mode]=p,f(),Ie={type:"post",mode:d.mode,pend:p},mr=0,lr(e,t,_l);return}else{if(d.peak?Gi||Yr:Oi||Vr)continue;const p=d.peak?Yr=xr(So(),Yp,"ad_peak"):Vr=xr(So(),jp,"adaptive");f(),Ie={type:"ad",peak:d.peak,pend:p},mr=0,lr(e,t,_l);return}}i&&g0()}function _m(){X||!cl||!Ke||sa||!mm()||!br()&&(!R1(Q)||nr||zt||Ke.cursor>=d1&&!Ie&&hm()<0)||(sa=!0,lr(Q,An,ba))}let Qr=null;function xm(e){Qr&&Qr.u.u_img_mips&&n.uniform1i(Qr.u.u_img_mips,e>0?e:1)}function El(e,t){let r=Math.max(e,t)|0,i=1;for(;r>1&&i<16;)r>>=1,i++;return i}function _0(){return $e&&st&&Be&&st===Be[0].fb?ce[1]:0}function k1(){return st!=null&&(Jr.includes(st)||Be&&st===Be[0].fb)?1:0}function Os(e){const t=u0(e);if(!t)return;Qr=t;const r=t.gen!==Et,i=!!t.u.u_ad_cur&&t.adCurSent!==Cn;if(xt===t.p&&!r&&!i)return;if(xt!==t.p&&(xt=t.p,qt(t.p)),!r){i&&(t.adCurSent=Cn,n.uniform1i(t.u.u_ad_cur,Cn));return}t.gen=Et;const o=t.u,a=ei(),l=ti(),s=Di();if(o.u_vp&&n.uniform2f(o.u_vp,wa>0?wa:a/s,Ea>0?Ea:l/s),o.u_origin&&n.uniform2f(o.u_origin,yl,Tl),o.u_scale&&n.uniform1f(o.u_scale,s),o.u_blur_layer&&n.uniform1i(o.u_blur_layer,k1()),o.u_gamut){const f=at?1:0;n.uniform1f(o.u_gamut,f),t.gamutSent=f}o.u_top&&n.uniform1f(o.u_top,ya>0?ya:l-_0()),o.u_map&&n.uniform4fv(o.u_map,$t),o.u_uvc&&n.uniform4fv(o.u_uvc,Tt),o.u_gb&&n.uniform4fv(o.u_gb,Bc),o.u_shape&&n.uniform4fv(o.u_shape,bm),o.u_rad&&n.uniform4fv(o.u_rad,vm),o.u_n&&n.uniform1i(o.u_n,Oc),o.u_through&&n.uniform1f(o.u_through,Ii),o.u_glight&&n.uniform2f(o.u_glight,Math.cos(vr),Math.sin(vr)),o.u_ad_box&&n.uniform4fv(o.u_ad_box,zi),o.u_ad_n&&n.uniform1i(o.u_ad_n,Qs),o.u_ad_cur&&(t.adCurSent=Cn,n.uniform1i(o.u_ad_cur,Cn))}let Gs=0;function x0(){X||Gs||typeof setTimeout!="function"||(Gs=setTimeout(()=>{Gs=0,!X&&Og()},dv))}function Pc(e,t,r=Ge,i=!0){St(e);const o=e.createTexture();if(!o)return i&&x0(),null;e.bindTexture(e.TEXTURE_2D_ARRAY,o),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,r,r,Math.max(1,t));let a=e.isContextLost()===!0;for(let l=0;l<8&&!a;l++){const s=e.getError();if(typeof s!="number"||s===e.NO_ERROR)break;a=!0}return a?(e.deleteTexture(o),St(e),i&&x0(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o)}function D1(e,t,r,i){const o=pc?Ge:4096,a=_p(o,r);let l=a;for(;l>0;){const s=Pc(e,t,l,!1);if(s)return l!==Ge&&(Ge=l,x.log("invar webgl2 atlas side="+l+" (desired="+o+" initial="+a+" max2d="+r+" max3d="+i+")")),s;if(e.isContextLost()===!0)break;l=xp(l,i)}return x0(),null}function va(){if(n=U_(Z).getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!n)throw new Error("WebGL2 is required to run this application.");JE(n),$p(),ws=n.getExtension("KHR_parallel_shader_compile"),Ke={items:f1,cursor:0,checked:!1,wheelUntil:0},Rp=n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)|0||256;const e=n.getParameter(n.MAX_TEXTURE_SIZE)|0,t=n.MAX_3D_TEXTURE_SIZE?n.getParameter(n.MAX_3D_TEXTURE_SIZE)|0:0;Ni=e||2048,Pm.delete(n);try{const r=nx();r&&Pm.set(n,r)}catch{}n.activeTexture(n.TEXTURE0),Hr=Q===0&&yt===1?D1(n,yt,e,t):Pc(n,yt,Ge),Fe=null,dt=null,pt=!1,Zr=!1,Gt=new Array(Fi).fill(null),go=new Array(jn+1).fill(null),ys=!1,la=null,lc=null,Wc=-1,qc=-1,ho=null,sc=fc=cc=uc=null,Oi=null,Gi=null,Es=null,Tp=null,Qr=null,Cp={},Ln={},Co={},ki=a0(n.VERTEX_SHADER,r1),Rn=xr(ki,Vp,"rect"),Tn=xr(ki,Hp,"flat"),ue=E0(),Et++,xt=null,Zs(),dc=null,_o=n.createVertexArray(),n.bindVertexArray(_o),Bu=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,Bu),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,3,n.FLOAT,!1,12,0),n.vertexAttribDivisor(0,0),Qn=null,bs=0,vs=I1(16,1),Le=n.createTexture(),n.bindTexture(n.TEXTURE_2D,Le),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,1,1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),Qa=!1,$a=!1,at=0,fs()}let Se=null,Fo=0,ko=0,vt=null,Pt=null,ai=0,li=0,yl=0,Tl=0,wa=0,Ea=0,ya=0;const b0=4,L1=8,PE=64;function CE(e,t){const r=Math.min(t-1,e+L1+1);for(let i=e+1;i<=r;i++){const o=Math.round(u[i*P+5]);if(o===15)return i>e+1;if(o!==0||u[i*P+20]!==0)return!1}return!1}function P1(e){if(!(u[e+18]<u[e+16]||u[e+19]<u[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(u[e+t]))return!1;for(let t=40;t<P;t++)if(u[e+t]!==0)return!1;return!0}function C1(e,t,r=!1){const i=Math.min(t-1,e+(r?PE:L1)+1);for(let o=e+1;o<=i;o++){const a=o*P,l=Math.round(u[a+5]);if(l===15){if(r){for(let f=40;f<60;f++)if(u[a+f]!==0)return-1}return o}if(!(l===0||l===2||r&&(l===1||l===3||l===11||l===16))||u[a+20]!==0)return-1}return-1}let kn=[null,null,null,null],Jr=[null,null,null,null],Cc=0,Uc=0,Be=null,si=0,fi=0,kr=null;function U1(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const i=r*P;if(u[i+5]!==0&&u[i+5]!==2||u[i+23]!==0||u[i+32]!==0||u[i+35]!==0)return null}return new Uint32Array(u.buffer,u.byteOffset+(e+1)*P*4,(t-e-1)*P)}function N1(e,t,r,i,o){const a=r/o,l=i/o,s=Math.fround(o);if(e.length!==t.length||t.length%P!==0)return!1;const f=new Float32Array(e.buffer,e.byteOffset,e.length),c=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let p=0;p<t.length;p+=P){const _=c[p+60]!==0||c[p+61]!==0||c[p+62]!==0||c[p+63]!==0,m=f[p+60]!==0||f[p+61]!==0||f[p+62]!==0||f[p+63]!==0,h=c[p+44]!==0||c[p+45]!==0||c[p+46]!==0||c[p+47]!==0,v=f[p+44]!==0||f[p+45]!==0||f[p+46]!==0||f[p+47]!==0;if(_!==m||h!==v)return!1;for(let g=0;g<P;g++){const b=f[p+g],w=c[p+g];if(Number.isNaN(b)||Number.isNaN(w))return!1;if(g===0){if(!(Math.abs(w-(b+a))<=d))return!1}else if(g===1){if(!(Math.abs(w-(b+l))<=d))return!1}else if(g>=16&&g<=19){const E=g&1?l:a;if(Math.abs(b)>=1e8){if(t[p+g]!==e[p+g])return!1}else{if(!(Math.abs(w-(b+E))<=d))return!1;const y=g&1?i:r,A=b*o,R=w*o,M=g<18,F=M?Math.ceil:Math.floor;if(F(R-.5)-F(A-.5)!==y)return!1;const S=Math.round(A-.5);if(Math.abs(A-(S+.5))<.001||Math.abs(R-(Math.floor(R)+.5))<.001)for(let L=-1;L<=1;L++){const C=Math.fround((S+L+.5)/s),H=Math.fround((S+y+L+.5)/s);if((M?C>=b:C<=b)!=(M?H>=w:H<=w))return!1}}}else if(g>=40&&g<=43){const E=g&1?l:a;if(h){if(Math.abs(b)>=1e8){if(t[p+g]!==e[p+g])return!1}else if(!(Math.abs(w-(b+E))<=d))return!1}else if(t[p+g]!==e[p+g]&&!(Math.abs(w-(b+E))<=d))return!1}else if(g>=60&&g<=63){if(_){const E=g&1?l:a;if(Math.abs(b)>=1e8){if(t[p+g]!==e[p+g])return!1}else if(!(Math.abs(w-(b+E))<=d))return!1}}else if(g===33||g===34){const E=g===33?a:l;if(t[p+g]!==e[p+g]&&!(Math.abs(w-(b+E))<=d))return!1}else if(g===52||g===54||g===56||g===58){const E=g===56||g===58?a:l;if(c[p+g+1]!==0||f[p+g+1]!==0){if(!(Math.abs(w-(b+E))<=d))return!1}else if(t[p+g]!==e[p+g])return!1}else if(t[p+g]!==e[p+g])return!1}}return!0}function UE(e,t,r,i){const o=kr;if(!o||o.gamutP3!==(at?1:0)||o.tw!==t||o.th!==r||o.sc!==i||o.sigma!==e.sigma||o.w!==e.w||o.h!==e.h||o.blPyW!==si||o.blPyH!==fi||!Be?.[o.k]?.t||o.k!==Ns(e.sigma*i,3,!1).k||o.bits.length!==e.bits.length)return!1;if(o.px0===e.px0&&o.py0===e.py0&&o.pb0===e.pb0){for(let f=0;f<o.bits.length;f++)if(o.bits[f]!==e.bits[f])return!1;return!Kc()}if(x.env("INVAR_BLUR_SHIFT")==="0"||!(i>0))return!1;const a=e.px0-o.px0,l=e.py0-o.py0;return e.pb0-o.pb0!==-l?!1:N1(o.bits,e.bits,a,l,i)&&!Kc()}let Ni=2048;function I1(e,t){const r=n.createTexture();return n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA32F,e,t),r}const B1=new WeakMap;function qt(e){n.useProgram(e),dc=e}function O1(e){const t=dc;if(!t)return;let r=B1.get(t);if(!r){const i=n.getUniformLocation(t,"u_inst");i&&n.uniform1i(i,6),r={loc:n.getUniformLocation(t,"u_base_inst"),sent:-1},B1.set(t,r)}r.loc&&r.sent!==e&&(n.uniform1i(r.loc,e),r.sent=e)}function G1(e){n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,vs),n.texSubImage2D(n.TEXTURE_2D,0,0,0,16,1,n.RGBA,n.FLOAT,e,0),O1(0)}const ct=new Float32Array(P);function Nc(e,t){if(!(Be&&si>=e&&fi>=t)){if(kr=null,Be&&n)for(const r of Be)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);si=Math.min(Math.max(ei(),e),Math.ceil(Math.max(e,si)/256)*256),fi=Math.min(Math.max(ti(),t),Math.ceil(Math.max(t,fi)/256)*256),Be=[];for(let r=0;r<4;r++)Be.push(ci(n.RGBA8,si+(1<<r)-1>>r,fi+(1<<r)-1>>r));Be.push(ci(n.RGBA8,si,fi));for(let r=1;r<4;r++)Be.push(ci(n.RGBA8,Be[r].w,Be[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function z1(e){return e>0?Be[4+e]:Be[4]}function NE(e,t,r){if(Cc!==t||Uc!==r){if(n)for(let i=0;i<b0;i++)kn[i]&&(n.deleteTexture(kn[i]),kn[i]=null),Jr[i]&&(n.deleteFramebuffer(Jr[i]),Jr[i]=null);else kn=[null,null,null,null],Jr=[null,null,null,null];Cc=t,Uc=r}if(!kn[e]){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const o=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),kn[e]=i,Jr[e]=o}}let Ct=yp(),zs=0,Dn=new Int32Array(256),Kt=new Int32Array(64);const Do=[0,0,0,0];let Lo=0,Po=0,Xs=0;const X1=new Float32Array(32),W1=new Float32Array(32),IE=new Float32Array(36),Ic=new Float32Array(36);let Ta=0;const $t=new Float32Array(4),Tt=new Float32Array(4),Bc=new Float32Array(4),bm=new Float32Array(32),vm=new Float32Array(32);let Oc=0,Ii=0,v0=!1;function ci(e,t,r){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const o=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),{t:i,fb:o,w:Math.max(1,t),h:Math.max(1,r),format:e}}const wm=180,Gc=1.5,Em=3.5,q1=32768,ym=1.45,Ut=16,w0=32,BE=.42,OE=64,Bi=32,K1=.09,H1=.5;function Tm(){const e=[];for(let t=0;t<Ut;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let Oi=null,Ln={},Gi=null,Co={},Uo=[null,null],No=[null,null],Io=null,Rl=null,Al=0,ot=Tm(),Ws=0,Pn=0,Bo=!1,Ra=0,qs=0,Dr=1,Ks=0,Hs=!1,Vs=!1;function E0(){const e=[];for(let t=0;t<Bi;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ue=E0();function GE(){for(const e of ue.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function zE(){if(!ue.tex[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Bi,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),ue.tex[e]=t,ue.fb[e]=r}ue.cur=0}}function V1(){if(ue.prog)return;const e=ue.pending;ue.pending=null;const t=hl(e||xr(So(),s1,"veil"));if(t){ue.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ue.U[r]=n.getUniformLocation(t,r)}}function Rm(e,t){if(Dr<0)return;if(Dr===0){for(let i=0;i<e;i++){const o=i*P;if(u[o+23]>=0)continue;const a=Math.round(u[o+5]);if(a!==2&&a!==7||!(u[o+6]>0))continue;const l=ue.slots.findIndex(s=>s.who===u[o+6]);l>=0&&(u[o+6]=-(l+1),fr=-1)}return}let r=!1;for(let i=0;i<e;i++){const o=i*P;if(u[o+23]>=0)continue;const a=Math.round(u[o+5]);if(a!==2&&a!==7||u[o+6]===0)continue;if(u[o+6]<0){const f=Math.round(-u[o+6])-1;f>=0&&f<Bi&&(ue.slots[f].seen=t);continue}r=!0;const l=u[o+6];let s=ue.slots.findIndex(f=>f.who===l);if(s<0){let f=1/0;for(let c=0;c<Bi;c++){const d=ue.slots[c];if(d.who===0){s=c;break}d.seen!==t&&d.seen<f&&(f=d.seen,s=c)}if(s<0)continue;Object.assign(ue.slots[s],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ue.slots[s].seen=t,u[o+6]=-(s+1),fr=-1}r&&!bt()&&(!ue.prog&&!ue.pending&&(ue.pending=xr(So(),s1,"veil")),zE())}function XE(e,t,r,i,o,a,l=null){if(Dr<=0||!vt||!ue.tex[0])return;const s=Pe(u,e*P);let f=!1,c=!1;for(let d=t;d<r;d++){const p=d*P,_=Math.round(u[p+5]),m=Pe(u,p);if((_===5||_===6)&&m<0&&m!==s){if(!l)break;c=!0;continue}if(_!==7||u[p+23]>=0||u[p+6]>=0)continue;const h=l?l[d]:0;if(c?h!==(s|0):h<0)continue;const v=Math.round(-u[p+6])-1;if(v<0||v>=Bi)continue;const g=ue.slots[v];if(g.updated===a)continue;if(!f){if(!ue.prog&&(V1(),!ue.prog))return;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,ue.fb[ue.cur]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.fb[1-ue.cur]),n.blitFramebuffer(0,0,Bi,1,0,0,Bi,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,ue.fb[1-ue.cur]),n.viewport(0,0,Bi,1),n.enable(n.SCISSOR_TEST),qt(ue.prog),xt=ue.prog,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,vt),n.uniform1i(ue.U.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,ue.tex[ue.cur]),n.uniform1i(ue.U.u_prev,1),n.uniform4fv(ue.U.u_map,$t),n.uniform4fv(ue.U.u_uvc,Tt),f=!0}const[b,w,E,y]=xs(u,p);n.scissor(v,0,1,1),n.uniform4f(ue.U.u_box,b,w,E,y),n.uniform4f(ue.U.u_ink,u[p+8],u[p+9],u[p+10],1),n.uniform4f(ue.U.u_param,g.isNew?1:0,o,v,K1),n.drawArrays(n.TRIANGLES,0,3),g.isNew?g.settleLeft=0:i?g.settleLeft=H1:g.settleLeft=Math.max(g.settleLeft-o,0),g.isNew=!1,g.updated=a,g.cx=b,g.cy=w,g.hx=E,g.hy=y}return f&&(ue.cur=1-ue.cur),f}function WE(e,t){let r=!1;for(let i=0;i<Bi;i++){const o=ue.slots[i];if(o.who!==0){if(e&&o.seen!==t){Object.assign(o,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}o.settleLeft>0&&(r=!0)}}return r}let Oo=0,Ys=0,js=0,$s=0,mn=!1;const zi=new Float32Array(Ut*4);let Qs=0,Cn=0,Js=0,Aa=!1;function qE(){for(let e=0;e<Ut;e++){const t=ot[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}Ws=0,Bo=!1,Qs=0,Cn=0}function KE(){if(!Uo[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Ut,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),Uo[e]=t,No[e]=r}Al=0}}function HE(){if(Io)return;const e=n.createTexture();n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,w0,Ut),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const t=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,t),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e,0),Io=e,Rl=t}function Am(){if(Dr<0){Qs=0;return}let e=0;for(let t=0;t<Ut;t++){const r=ot[t];r.active?(zi[t*4]=r.cx,zi[t*4+1]=r.cy,zi[t*4+2]=r.hx,zi[t*4+3]=r.hy,e=t+1):(zi[t*4]=-1e9,zi[t*4+1]=-1e9,zi[t*4+2]=-1e9,zi[t*4+3]=-1e9)}Qs=e}function Y1(e,t,r,i,o,a,l,s=!1,f=null){if(Dr<=0||a<0)return[];const c=e*P;if(Math.round(u[c+5])!==6)return[];const p=u[c+23]>0,_=[];if(p){const v=u[c+7]<=.1&&u[c+11]<.12;if(u[c+14]<-.5&&!v){const b=.2126*u[c+8]+.7152*u[c+9]+.0722*u[c+10];_.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:u[c+11]>=.05&&b<.35?u[c+11]>.42?2:1:0,isInverting:u[c+6]<0?1:0,tintA:Math.min(Math.max(u[c+11],0),1)})}}else{const v=Pe(u,c);for(let g=e;g<t&&_.length<Ut;g++){const b=g*P;if(Pe(u,b)!==v||Math.round(u[b+5])!==6||u[b+23]>0)continue;const w=u[b+7]<=.1&&u[b+11]<.12;if(!(u[b+14]<-.5)||w)continue;const y=.2126*u[b+8]+.7152*u[b+9]+.0722*u[b+10];_.push({cx:u[b]+u[b+2]*.5,cy:u[b+1]+u[b+3]*.5,hx:Math.max(u[b+2]*.5,1),hy:Math.max(u[b+3]*.5,1),isDark:u[b+11]>=.05&&y<.35?u[b+11]>.42?2:1:0,isInverting:u[b+6]<0?1:0,tintA:Math.min(Math.max(u[b+11],0),1)})}}const m=r&&r.through?1:0,h=[];for(const v of _){let g=-1,b=0,w=!1;for(let R=0;R<Ut;R++){const M=ot[R];if(M.active&&M.seenSerial===l&&M.isDark>0==v.isDark>0&&Math.hypot(v.cx-M.cx,v.cy-M.cy)<=2){g=R,(M.isDark!==v.isDark||M.isInverting!==v.isInverting||Math.abs(M.tintA-v.tintA)>.002||M.through!==m)&&(M.isDark=v.isDark,M.isInverting=v.isInverting,M.tintA=v.tintA,M.through=m,w=!0);break}}if(g<0){let R=OE+.001;for(let F=0;F<Ut;F++){const S=ot[F];if(!S.active||S.seenSerial===l||S.isDark>0!=v.isDark>0)continue;const L=Math.hypot(v.cx-S.cx,v.cy-S.cy);L<=R&&(R=L,g=F)}if(g<0){for(let S=0;S<Ut;S++)if(!ot[S].active){g=S;break}if(g<0){let S=1/0;for(let L=0;L<Ut;L++)ot[L].seenSerial!==l&&ot[L].seenSerial<S&&(S=ot[L].seenSerial,g=L);g<0&&(g=0)}b=1;const F=ot[g];F.active=!0,F.isDark=v.isDark,F.isInverting=v.isInverting,F.through=m,F.tintA=v.tintA,F.lastBd=null,F.settleLeft=0,F.updatedSerial=0}else(ot[g].isDark!==v.isDark||ot[g].isInverting!==v.isInverting||Math.abs(ot[g].tintA-v.tintA)>.002||ot[g].through!==m)&&(ot[g].isDark=v.isDark,ot[g].isInverting=v.isInverting,ot[g].through=m,ot[g].tintA=v.tintA,w=!0);const M=ot[g];M.cx=v.cx,M.cy=v.cy,M.hx=v.hx,M.hy=v.hy,M.seenSerial=l}const E=ot[g];if(!b&&!w&&E.updatedSerial===l)continue;const y=f&&E.lastKey?f!==E.lastKey:E.lastBd!==o,A=i||w||!s&&y;E.lastKey=f,(b||A||E.settleLeft>0)&&(b||E.tintA>=.88?E.settleLeft=0:A?E.settleLeft=BE:E.settleLeft=Math.max(0,E.settleLeft-a),E.lastBd=o,E.updatedSerial=l,h.push({sid:g,isNew:b,isDark:E.isDark,isInverting:E.isInverting,through:E.through,tintA:E.tintA,cx:E.cx,cy:E.cy,hx:E.hx,hy:E.hy}))}return h}function j1(e,t,r,i,o){let a=o?0:Cn;if(Dr>=0&&e<t){const l=e*P;if(Math.round(u[l+5])===6){const s=u[l+23]>0,f=s?e+1:t;for(let c=e;c<f;c++){const d=c*P;if(Math.round(u[d+5])!==6||!s&&u[d+23]>0)continue;const p=u[d+7]<=.1&&u[d+11]<.12;if(u[d+14]>=-.5||p)continue;const _=.2126*u[d+8]+.7152*u[d+9]+.0722*u[d+10],m=u[d+11]>=.05&&_<.35?u[d+11]>.42?2:1:0,h=s?(r[0]+r[2])*.5:u[d]+u[d+2]*.5,v=s?(r[1]+r[3])*.5:u[d+1]+u[d+3]*.5;let g=-1;for(let b=0;b<Ut;b++){const w=ot[b];if(w.active&&(Dr===0||w.seenSerial===i)&&w.isDark>0==m>0&&Math.hypot(h-w.cx,v-w.cy)<=2){g=b;break}}if(g>=0){for(let b=0;b<Ut;b++)a&1<<b&&ot[b].active&&Math.hypot(h-ot[b].cx,v-ot[b].cy)<=2&&(a&=~(1<<b));a|=1<<g}}}}return a!==Cn?(Cn=a,!0):!1}function VE(e,t){if(!e.length||!vt||!b1())return;KE();const r=Al,i=1-r,o=e.some(l=>l.isDark>0);n.disable(n.BLEND),n.disable(n.SCISSOR_TEST);let a=!1;if(o&&v1()){HE(),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Le),n.bindFramebuffer(n.FRAMEBUFFER,Rl),n.viewport(0,0,w0,Ut),n.enable(n.SCISSOR_TEST),qt(Gi),xt=Gi,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,vt),n.uniform1i(Co.u_bd,0),n.uniform4fv(Co.u_map,$t),n.uniform4fv(Co.u_uvc,Tt);for(const l of e)l.isDark<=0||(n.scissor(0,l.sid,w0,1),n.uniform4f(Co.u_box,l.cx,l.cy,l.hx,l.hy),n.drawArrays(n.TRIANGLES,0,3));n.disable(n.SCISSOR_TEST),a=!0}n.bindFramebuffer(n.READ_FRAMEBUFFER,No[r]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,No[i]),n.blitFramebuffer(0,0,Ut,1,0,0,Ut,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,No[i]),n.viewport(0,0,Ut,1),n.enable(n.SCISSOR_TEST),qt(Oi),xt=Oi,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,vt),n.uniform1i(Ln.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Uo[r]),n.uniform1i(Ln.u_prev,1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,a&&Io?Io:Le),n.uniform1i(Ln.u_peak,2),n.uniform4fv(Ln.u_map,$t),n.uniform4fv(Ln.u_uvc,Tt);for(const l of e)n.scissor(l.sid,0,1,1),n.uniform4f(Ln.u_box,l.cx,l.cy,l.hx,l.hy),n.uniform4f(Ln.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),n.drawArrays(n.TRIANGLES,0,3);n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Le),n.activeTexture(n.TEXTURE0),Al=i}function Mm(){if(nt>=0)return 1/60;const e=performance.now()/1e3,t=Ws>0?Math.min(Math.max(e-Ws,0),.1):1/60;return Ws=e,t}function y0(e){if(Ra||nt>=0||Lr)return;Ra=(e===0?requestAnimationFrame:r=>se[e]&&!se[e].closed?se[e].win.requestAnimationFrame(r):0)(()=>{xe(e,()=>{if(Ra=0,!(X||!Bo&&!Ed()||Oo<=0)&&!(nr||zt)){if(e===0?Sn:se[e]?.pending){y0(e);return}sr=!0,mt=!1,Qt=[],bt()?Ae.backend.presentFromCache():zh(!0)}})})}function Sm(e,t){let r=!1;for(let i=0;i<Ut;i++){const o=ot[i];if(o.active){if(e&&o.seenSerial!==t){o.active=!1,o.settleLeft=0,o.lastBd=null;continue}o.settleLeft>0&&(r=!0)}}WE(e,t)&&(r=!0),Bo=r,r&&y0(Q)}function T0(){for(const e of Ct)e.valid=!1,e.refs=null;if(Oe&&Oe.glassSlots)for(let e=0;e<Oe.glassSlots.length;e++)Oe.glassSlots[e].valid=!1,Oe.glassSlots[e].refs=null}function Ml(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let i=0;i<e.picked;i++)if(Pe(r,i*P)===t)return!0;return!1}function Un(e){const t=Math.fround(e);for(let r=0;r<yn;r++)Ml(Ct[r],t)&&(Ct[r].valid=!1,Ct[r].refs=null);if(Oe&&Oe.glassSlots)for(let r=0;r<Oe.glassSlots.length;r++)Ml(Oe.glassSlots[r],t)&&(Oe.glassSlots[r].valid=!1,Oe.glassSlots[r].refs=null);if(Wt)for(let r=0;r<rt;r++){const i=se[r];if(!(!i||r===Q)){if(i.glassSlots)for(let o=0;o<yn;o++)Ml(i.glassSlots[o],t)&&(i.glassSlots[o].valid=!1,i.glassSlots[o].refs=null);if(i.wgpuWin&&i.wgpuWin.glassSlots)for(let o=0;o<i.wgpuWin.glassSlots.length;o++)Ml(i.wgpuWin.glassSlots[o],t)&&(i.wgpuWin.glassSlots[o].valid=!1,i.wgpuWin.glassSlots[o].refs=null)}}}function Zs(e=!1){Se=null,Fo=0,ko=0,vt=null,Pt=null,ai=0,li=0,yl=0,Tl=0,wa=0,Ea=0,ya=0,kn=[null,null,null,null],Jr=[null,null,null,null],Cc=0,Uc=0,Be=null,si=0,fi=0,kr=null;for(let t=0;t<yn;t++){const r=Ct[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}Uo=[null,null],No=[null,null],Io=null,Rl=null,Al=0,T0(),qE(),e||(ue.tex=[null,null],ue.fb=[null,null],ue.cur=0,GE(),mn=!1)}function $1(e=!1){if(Se&&n)for(const t of Se)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(Pt&&n)for(const t of Pt)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(kr=null,Be&&n)for(const t of Be)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(n){for(let t=0;t<b0;t++)kn[t]&&n.deleteTexture(kn[t]),Jr[t]&&n.deleteFramebuffer(Jr[t]);for(let t=0;t<yn;t++){const r=Ct[t];r.bt&&(n.deleteFramebuffer(r.bfb),n.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)No[t]&&n.deleteFramebuffer(No[t]),Uo[t]&&n.deleteTexture(Uo[t]),!e&&ue.fb[t]&&n.deleteFramebuffer(ue.fb[t]),!e&&ue.tex[t]&&n.deleteTexture(ue.tex[t]);Rl&&n.deleteFramebuffer(Rl),Io&&n.deleteTexture(Io)}Zs(e)}function R0(){if(Ta++,Aa){if(Ke&&Ke.items!==Jp&&(Ke.items=Jp,Ke.cursor=0),Js=0,n)for(let e=0;e<yn;e++){const t=Ct[e];t.bt&&Ta-t.lastFrame>=wm&&(n.deleteFramebuffer(t.bfb),n.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else Js<wm&&++Js===wm&&(Se||Ct.some(e=>e.bt))&&$1();if(Aa=!1,Q===0&&Da.size>0&&n&&!(n.isContextLost&&n.isContextLost()))for(const e of Da)(!e.flip||Ta-e.flip.lastFrame>=zy)&&Yi(e)}function YE(){for(let e=0;e<rt;e++){const t=se[e];!t||e!==0&&t.closed||xe(e,()=>{$1(e===0&&et&&zt&&mn),Js=0,Fe&&n&&(n.deleteTexture(Fe.t),n.deleteFramebuffer(Fe.fb)),dt&&n&&(n.deleteTexture(dt.t),n.deleteFramebuffer(dt.fb)),Fe=null,dt=null,pt=!1,Zr=!1})}Nr.length>P*8192&&(Nr=new Float32Array(0)),Dn.length>4096&&(Dn=new Int32Array(256)),He.kind.length>16384&&fy(),u.length>P*8192&&!(Q===0&&et&&zt)&&(u=new Float32Array(P*4096))}function Fm(){et&&(Fr(et),xe(0,()=>{Sc(),Ar=0,vo=!1}))}function km(){xe(0,()=>{Ar>0&&(vo=!0)})}function Dm(){!et||Bs()||xe(0,()=>{!zt||!mn||!n||n.isContextLost()||(et.fence&&(et.started=performance.now()),F1(0,An))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)km(),Fm(),YE();else{Dm();for(const e of De.values())Yl(e)&&e.doc===document&&e.videoDirty&&pu(e)}}),document.addEventListener("freeze",()=>{Pp=!0,km(),Fm()}),document.addEventListener("resume",()=>{Pp=!1,Dm()}),window.addEventListener("pagehide",e=>{if(_c=!0,!e.persisted)for(const t of Ye.values())Mf(t);km(),Fm(),et&&!e.persisted&&xe(0,()=>Fc(pa))}),window.addEventListener("pageshow",()=>{_c=!1,Dm()});function Q1(e,t){if(!(Se&&Fo>=e&&ko>=t)){if(Se)for(const r of Se)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);Fo=Math.min(Math.max(ei(),e),Math.max(512,Math.ceil(Math.max(e,Fo)/256)*256)),ko=Math.min(Math.max(ti(),t),Math.max(512,Math.ceil(Math.max(t,ko)/256)*256)),Se=[];for(let r=0;r<4;r++)Se.push(ci(r===0?n.RGBA8:n.RGB10_A2,Fo+(1<<r)-1>>r,ko+(1<<r)-1>>r));Se.push(ci(n.RGB10_A2,Fo,ko));for(let r=1;r<4;r++)Se.push(ci(n.RGB10_A2,Se[r].w,Se[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function zc(e){return e>0?Se[4+e]:Se[4]}function jE(e,t){return!e||e.fb==null||!n||typeof n.invalidateFramebuffer!="function"||x_()?!1:t?!!(Be&&Be.includes(e)):!!(Se&&e!==Se[0]&&Se.includes(e))}function J1(e,t){if(Pt&&ai>=e&&li>=t)return;if(Pt)for(const l of Pt)n.deleteTexture(l.t),n.deleteFramebuffer(l.fb);const r=Math.max(ei(),2048),i=Math.max(ti(),2048),o=Math.max(e,Math.min(r,e+255&-256)),a=Math.max(t,Math.min(i,t+255&-256));ai=Math.max(o,ai),li=Math.max(a,li),Pt=[ci(n.RGBA8,ai,li),ci(n.RGBA8,ai+1>>1,li+1>>1),ci(n.RGBA8,ai+3>>2,li+3>>2),ci(n.RGBA8,ai,li)],n.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(e,t,r,i,o,a,l,s,f,c,d=!1,p=null,_=0,m=0){const h=om(l);if(!h)return!1;xt!==h.p&&(xt=h.p,qt(h.p));const v=h.u;return n.bindFramebuffer(n.FRAMEBUFFER,i.fb),jE(i,d)&&n.invalidateFramebuffer(n.FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),d&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),n.viewport(0,0,o,a),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,e.t),v.u_a&&n.uniform4f(v.u_a,1/e.w,1/e.h,l,s),v.u_b&&(l===1||l===8?n.uniform4f(v.u_b,(_+t-.5)/e.w,(m+r-.5)/e.h,_/e.w,m/e.h):n.uniform4f(v.u_b,(t-.5)/e.w,(r-.5)/e.h,f,c)),p&&v.u_c&&n.uniform4fv(v.u_c,p),n.drawArrays(n.TRIANGLES,0,3),!0}function Xc(){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0)}let Fe=null,dt=null,pt=!1,st=null,Wc=-1,qc=-1,Lr=!1,Qt=[],mt=!1,sr=!1,ui=!1,Pr=!1,$e=!1,Zr=!1,Sl=0,Fl=0,ef=0,tf=0,kl=0,Dl=0;const ce=[0,0,0,0];let vr=0;function Lm(e=!1){if(Oe&&(Oe.cvOk=!1,Oe.swapOk=!1),e)for(const t of Object.values(se))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function Z1(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==vr&&(vr=t,Et++,pt=!1,Lm(!1))}function ex(e,t,r,i){sr=!0,r<0||i<0?mt=!0:r>0&&i>0&&Qt.push([e,t,r,i])}function tx(e,t,r,i,o,a){const l=o|0,s=a|0;if(!(l===0&&s===0)){if(sr=!0,Zr){mt=!0,Zr=!1;return}Zr=!0,Sl=e,Fl=t,ef=r,tf=i,kl=l,Dl=s}}function $E(){const e=Z.width,t=Z.height,r=e*4,i=new Uint8Array(r*t),o=new Uint8Array(r*t);n.readPixels(0,0,e,t,n.RGBA,n.UNSIGNED_BYTE,i);for(let a=0;a<t;a++)o.set(i.subarray((t-1-a)*r,(t-a)*r),a*r);return{w:e,h:t,px:o}}const QE=["getError","checkFramebufferStatus","getProgramParameter","getShaderParameter","getProgramInfoLog","getShaderInfoLog","getUniformLocation","getAttribLocation","getActiveUniform","getUniformBlockIndex","getParameter","getExtension","readPixels","getBufferSubData","clientWaitSync","finish"],di={calls:0,ms:0,open:0,started:0},rf=new Float64Array(5),A0=new WeakSet;function M0(e,t,r){const i=e[t];if(typeof i=="function")try{e[t]=r(i)}catch{}}const rx=e=>function(...t){const r=performance.now();try{return e.apply(this,t)}finally{di.calls++,di.ms+=performance.now()-r}};function JE(e){if(!A0.has(e)){A0.add(e);for(const t of QE)M0(e,t,r=>{const i=rx(r);return t==="getProgramParameter"?function(o,a){return a===37297?r.call(this,o,a):i.call(this,o,a)}:t==="readPixels"?function(...o){return(typeof o[6]=="number"?r:i).apply(this,o)}:i});M0(e,"linkProgram",t=>function(r){return di.started++,t.call(this,r)})}}function ZE(e){if(!(!e||A0.has(e))){A0.add(e),M0(e,"createRenderPipeline",t=>{const r=rx(t);return function(i){return di.started++,r.call(this,i)}});for(const t of["createRenderPipelineAsync","createComputePipelineAsync"])M0(e,t,r=>function(i){const o=r.call(this,i);di.started++,di.open++;const a=()=>{di.open--};return Promise.resolve(o).then(a,a),o})}}const Ll=e=>{if(!e||e.done||e.prepared||e.ready)return 0;try{return cm(e)?0:1}catch{return 0}};x.gpuWaits=()=>{const e=J==="webgl2"?1:J==="webgpu"?2:0;if(!e)return null;let t=di.open;if(e===1){t=Ll(Tn)+Ll(Rn)+Ll(Vr)+Ll(Yr)+Ll(ue&&ue.pending);for(let r=0;r<Lt.length;r++)t+=Ll(Lt[r]);for(let r=0;r<sn.length;r++)t+=Ll(sn[r])}return rf[0]=e,rf[1]=di.calls,rf[2]=di.ms,rf[3]=t,rf[4]=di.started,rf};const Pm=new WeakMap;function nx(){const e=n.getExtension("WEBGL_debug_renderer_info");return e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)}function ey(){return!Kc()&&Pm.get(n)||nx()}function ty(e){return e===11?Qf:e!==10||(tl=n.getExtension("WEBGL_lose_context"),!tl)?!1:(Qf=!1,tl.loseContext(),!0)}function Kc(){return!n||typeof n.isContextLost=="function"&&n.isContextLost()}const S0={kind:"webgl2",info:ey,readCanvasRgba:$E,drive:ty,present:FT,canPresentQuiet:i2,renderDirty:ex,renderScrollShift:tx,glassLightAngle:Z1,isLost:Kc};let ht=S0;x.backendKind=()=>J,x.backendInfo=()=>{let e="";if(J==="webgpu"||J==="webgl2"&&n)try{e=String(ht.info()??"")}catch{e=""}return{backend:J,requested:zu(),fallbackReason:qe,renderer:e}},x.glassLightAngle=e=>ht.glassLightAngle(e),x.renderDirty=(e,t,r,i)=>ht.renderDirty(e,t,r,i),x.renderScrollShift=(e,t,r,i,o,a)=>ht.renderScrollShift(e,t,r,i,o,a);function ix(e,t,r){const i=sr,o=mt,a=Qt;if(sr=!1,mt=!1,Qt=[],!i||o||!e||ui)return null;const l=Z.width,s=Z.height,f=[];for(let c=0;c<a.length;c++){const[d,p,_,m]=a[c];if(d*be>=l||p*be>=s||(d+_)*be<=0||(p+m)*be<=0)continue;const h=Math.max(0,Math.floor(d*be)-1),v=Math.max(0,Math.floor(p*be)-1),g=Math.min(l,Math.ceil((d+_)*be)+1),b=Math.min(s,Math.ceil((p+m)*be)+1);g>h&&b>v&&(f.push([h,s-b,g-h,b-v]),t&&c>=r&&t.push([h,s-b,g,s-v]))}return f}function F0(e,t,r,i){let o,a;try{if(o=n.createTexture(),!o)return null;if(n.bindTexture(n.TEXTURE_2D,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,e,t,r),a=n.createFramebuffer(),a&&(n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,o,0),!i||n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE))return{t:o,fb:a,w:t,h:r}}catch(l){if(!i)throw l}return a&&n.deleteFramebuffer(a),o&&n.deleteTexture(o),null}function ry(e=!1){const t=Z.width,r=Z.height;if(Fe&&Fe.w===t&&Fe.h===r||(Fe&&(n.deleteTexture(Fe.t),n.deleteFramebuffer(Fe.fb)),dt&&(n.deleteTexture(dt.t),n.deleteFramebuffer(dt.fb),dt=null),Fe=null,pt=!1,!(t>0&&r>0)))return;const i=Q===0&&et;if(i&&i.failedCanvas){if(i.failedCanvas.w===t&&i.failedCanvas.h===r)return;i.failedCanvas=null}Fe=F0(n.RGBA8,t,r,e),e&&!Fe&&(i.failedCanvas={w:t,h:r})}function ox(){const e=Z.width,t=Z.height;dt&&dt.w===e&&dt.h===t||(dt&&(n.deleteTexture(dt.t),n.deleteFramebuffer(dt.fb)),dt=null,e>0&&t>0&&(dt=F0(n.RGBA8,e,t,!0)))}function k0(){return!(gr>0)||!(jt>0)||!(be>0)||Math.abs(gr*be-Z.width)>=.5||Math.abs(jt*be-Z.height)>=.5}function Hc(e,t,r,i,o,a,l){let s=!0;for(;s&&r>e&&i>t;){s=!1;for(let f=0;f<l.length&&r>e&&i>t;f++){const c=l[f];c[0]<=e&&c[2]>=r&&(c[1]<=t&&c[3]>t&&(t=c[3],s=!0),c[3]>=i&&c[1]<i&&(i=c[1],s=!0)),i>t&&c[1]<=t&&c[3]>=i&&(c[0]<=e&&c[2]>e&&(e=c[2],s=!0),c[2]>=r&&c[0]<r&&(r=c[0],s=!0))}}r>e&&i>t&&n.blitFramebuffer(e+o,t+a,r+o,i+a,e,t,r,i,n.COLOR_BUFFER_BIT,n.NEAREST)}const ny=3,iy=8,oy=32;function ax(e,t,r){if(!t)return e&&{...e,parts:lx(e.parts.concat(r))};const i=Z.width,o=Z.height,a=Math.max(0,Math.ceil(Sl*be-1e-6)),l=Math.min(i,Math.floor((Sl+ef)*be+1e-6)),s=o-Math.max(0,Math.ceil(Fl*be-1e-6)),f=o-Math.min(o,Math.floor((Fl+tf)*be+1e-6)),c=kl,d=-Dl;if(!e)return{bx0:a,by0Gl:f,bx1:l,by1Gl:s,dx:c,dy:d,parts:r,spent:0};const p=sx(r);if(e.bx0!==a||e.bx1!==l||e.by0Gl!==f||e.by1Gl!==s)return null;const _=[],m=(v,g,b,w)=>{b>v&&w>g&&_.push([v,g,b-v,w-g])};for(const[v,g,b,w]of e.parts){const E=v+b,y=g+w,A=Math.max(v,a),R=Math.max(g,f),M=Math.min(E,l),F=Math.min(y,s);if(M<=A||F<=R){m(v,g,E,y);continue}m(Math.max(a,A+c),Math.max(f,R+d),Math.min(l,M+c),Math.min(s,F+d)),m(v,g,E,R),m(v,F,E,y),m(v,R,A,F),m(M,R,E,F)}const h=lx(_.concat(r));return{bx0:a,by0Gl:f,bx1:l,by1Gl:s,dx:e.dx+c,dy:e.dy+d,parts:h,spent:e.spent+ny*Math.max(0,sx(h)-p)}}function lx(e){if(e.length>oy)return e;for(let t=0;t<e.length;t++)for(let r=t+1;r<e.length;r++){const i=e[t],o=e[r],a=Math.min(i[0],o[0]),l=Math.min(i[1],o[1]),s=Math.max(i[0]+i[2],o[0]+o[2])-a,f=Math.max(i[1]+i[3],o[1]+o[3])-l;if(!(s*f>i[2]*i[3]+o[2]*o[3]+4096)){e[t]=[a,l,s,f],e.splice(r,1),t=-1;break}}return e}const sx=e=>e.reduce((t,r)=>t+r[2]*r[3],0);function fx(e,t){return t.length<=iy&&e.spent<=Z.width*Z.height&&Hn===null&&!Lr&&nt<0}function ay(e,t,r,i){const o=Z.width,a=Z.height;if(!(o>0&&a>0)||k0())return!1;const{bx0:l,by0Gl:s,bx1:f,by1Gl:c,dx:d,dy:p}=i,_=f-l,m=c-s;if(_<=0||m<=0||Math.abs(d)>=_||Math.abs(p)>=m)return!1;const h=[];for(let E=0;E<r.length;E++){const y=r[E],A=Math.max(0,y[0]),R=Math.max(0,y[1]),M=Math.min(o,y[0]+y[2]),F=Math.min(a,y[1]+y[3]);M>A&&F>R&&h.push([A,R,M,F])}n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,e),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t),s>0&&Hc(0,0,o,s,0,0,h),c<a&&Hc(0,c,o,a,0,0,h),l>0&&Hc(0,s,l,c,0,0,h),f<o&&Hc(f,s,o,c,0,0,h);const v=Math.max(l,l+d),g=Math.min(f,f+d),b=Math.max(s,s+p),w=Math.min(c,c+p);return g>v&&w>b&&Hc(v,b,g,w,-d,-p,h),n.bindFramebuffer(n.FRAMEBUFFER,t),!0}function Pl(e,t,r,i=null,o=!1,a=v0){const l=e*P,s=Math.round(u[l+5]),f=Di(),c=w1(l,s,f),{isContained:d,isProgressive:p,blur:_,dualW:m,isDual:h,dualWsp:v,sp:g,k:b,sg:w}=c,E=s===6&&u[l+23]>0,y=s===6&&!E,A=s===6&&Math.abs(u[l+7])<.01&&u[l+11]>.005&&u[l+11]<.31?2.2:1;let R=d||p?0:3*_+(s===6?u[l+21]*A*(1+Math.abs(u[l+22]))+Math.max(u[l+23],0):0)+2,M=1e9,F=1e9,S=-1e9,L=-1e9,C=0;o||(X1.fill(0),W1.fill(0));const H=X1,D=W1;for(let j=e;j<t;j++){const V=j*P;let oe=Math.max(u[V],u[V+16]),_e=Math.max(u[V+1],u[V+17]),Me=Math.min(u[V]+u[V+2],u[V+18]),ke=Math.min(u[V+1]+u[V+3],u[V+19]);if(s===6){const ge=Math.max(y?u[V+23]:u[l+23],0)+(y&&u[V+23]<=-2.5?13:y&&u[V+23]<-.5?8:0);if(oe=u[V]-ge,_e=u[V+1]-ge,Me=u[V]+u[V+2]+ge,ke=u[V+1]+u[V+3]+ge,!o&&E&&C<8){for(let T=0;T<4;T++)H[C*4+T]=u[V+T];if(Math.max(Math.abs(u[V+36]),Math.abs(u[V+37]),Math.abs(u[V+38]),Math.abs(u[V+39]))>0)for(let T=0;T<4;T++)D[C*4+T]=u[V+36+T];else for(let T=0;T<4;T++)D[C*4+T]=u[V+4];C++}if(y){const T=3*_+u[V+21]*A*(1+Math.abs(u[V+22]))+Math.max(u[V+23],0)+2;T>R&&(R=T)}}else if(s===5&&u[V+21]===0&&u[V+22]===0&&u[V+23]<-.5){const ge=u[V+23]<=-2.5?13:8;oe=Math.max(u[V]-ge,u[V+16]),_e=Math.max(u[V+1]-ge,u[V+17]),Me=Math.min(u[V]+u[V+2]+ge,u[V+18]),ke=Math.min(u[V+1]+u[V+3]+ge,u[V+19])}M=Math.min(M,oe),F=Math.min(F,_e),S=Math.max(S,Me),L=Math.max(L,ke)}const W=nf(r),O=Pe(u,l),I=(s===5||y)&&O<0?W.tidAt.get(O):null;for(let j=0;I&&j<I.length;j++){const V=I[j];if(V<t)continue;const oe=V*P;if(y){const _e=Math.max(u[oe+23],0)+(u[oe+23]<=-2.5?13:u[oe+23]<-.5?8:0);M=Math.min(M,u[oe]-_e),F=Math.min(F,u[oe+1]-_e),S=Math.max(S,u[oe]+u[oe+2]+_e),L=Math.max(L,u[oe+1]+u[oe+3]+_e);{const Me=3*_+u[oe+21]*A*(1+Math.abs(u[oe+22]))+Math.max(u[oe+23],0)+2;Me>R&&(R=Me)}}else{const _e=u[oe+21]===0&&u[oe+22]===0&&u[oe+23]<-.5?u[oe+23]<=-2.5?13:8:0;M=Math.min(M,Math.max(u[oe]-_e,u[oe+16])),F=Math.min(F,Math.max(u[oe+1]-_e,u[oe+17])),S=Math.max(S,Math.min(u[oe]+u[oe+2]+_e,u[oe+18])),L=Math.max(L,Math.min(u[oe+1]+u[oe+3]+_e,u[oe+19]))}}let N=M,B=F,z=S,q=L;p&&([N,B,z,q]=ME(l,_,[N,B,z,q]));for(let j=t;j<r;){const V=j*P,oe=Math.round(u[V+5]);if(oe===8){let Me=Math.round(u[V+12]);Me<0&&(Me=0),j+1+Me>r&&(Me=r-j-1),j+=1+Me;continue}const _e=Pe(u,V);if((oe===5||oe===6)&&_e<0&&_e!==O)break;if((oe===2||oe===7||oe===10||oe===11||oe===18)&&u[V+23]<0&&(!i||i[j]>=0)){let Me,ke,ge,T;oe===2||oe===7?[Me,ke,ge,T]=xs(u,V):oe===10?(Me=u[V]+u[V+2]*.5,ke=u[V+1]+u[V+3]*.5,ge=T=Math.max(-u[V+23]*.5,1)):(Me=u[V]+u[V+2]*.5+u[V+6],ke=u[V+1]+u[V+3]*.5+u[V+7],ge=T=Math.max(-u[V+23]*.5,1)),N=Math.min(N,Me-ge),B=Math.min(B,ke-T),z=Math.max(z,Me+ge),q=Math.max(q,ke+T)}j++}const Y=ei(),fe=ti(),de=Math.max(0,Math.floor((N-R)*f)),he=Math.min(Y,Math.ceil((z+R)*f)),ve=Math.max(0,fe-Math.ceil((q+R)*f)),Ee=Math.min(fe,fe-Math.floor((B-R)*f));if(he<=de||Ee<=ve||S<=M||L<=F)return null;if(o)return{px0:de,pb0:ve,w:he-de,h:Ee-ve,top:fe};if($e&&(he<=ce[0]||ce[0]+ce[2]<=de||Ee<=ce[1]||ce[1]+ce[3]<=ve))return null;const ie=he-de,ae=Ee-ve,le=(d||p)&&(u[l+4]!==0||[24,25,26,27,44,45,46,47].some(j=>u[l+j]>0));let pe=null;if(le){pe=IE,pe.set([de/f,(fe-ve)/f,1/f,-1/f],0),pe.set([u[l],u[l+1],u[l]+u[l+2],u[l+1]+u[l+3]],4),p&&(pe[4]=Math.min(pe[4],N),pe[5]=Math.min(pe[5],B),pe[6]=Math.max(pe[6],z),pe[7]=Math.max(pe[7],q));for(let j=0;j<4;j++)pe[8+j]=u[l+36+j],pe[12+j]=u[l+(u[l+24]>0||u[l+25]>0||u[l+26]>0||u[l+27]>0?60:16)+j],pe[16+j]=u[l+24+j],pe[20+j]=u[l+28+j],pe[24+j]=u[l+40+j],pe[28+j]=u[l+44+j],pe[32+j]=u[l+48+j]}const ne=p?[u[l+52],u[l+53],u[l+54],u[l+55]]:null,ee=p?[u[l+56],u[l+57],u[l+58],u[l+59]]:null;let ye=!1,Ce=null;if(p&&u[l+22]<-1.5){const j=Math.floor(u[l+21]+.5),V=Math.floor(j/2048),oe=Math.floor(u[l+23]+.5),_e=Math.floor(oe/2048);ye=!0,Ce=[V/2047,(j-V*2048)/2047,_e/2047,(oe-_e*2048)/2047]}let je=0,Vt=0,Wr=ie,$=ae;if(p){let j=Math.floor(M*f)-de-2,V=fe-Math.ceil(L*f)-ve-2,oe=Math.ceil(S*f)-de+2,_e=fe-Math.floor(F*f)-ve+2;j<0&&(j=0),V<0&&(V=0),oe>ie&&(oe=ie),_e>ae&&(_e=ae),oe<=j&&(j=0,oe=ie),_e<=V&&(V=0,_e=ae),je=j,Vt=V,Wr=oe-j,$=_e-V}let me=(s===6||p)&&a;if(s===6||p){const j=N-R,V=B-R,oe=z+R,_e=q+R;for(let Me=0;Me<W.holesN;Me++){const ke=W.holes[Me];if(ke>=e)break;if(W.kind[ke]!==9)continue;const ge=ke*P,T=Math.max(u[ge],u[ge+16]),k=Math.max(u[ge+1],u[ge+17]),te=Math.min(u[ge]+u[ge+2],u[ge+18]),U=Math.min(u[ge+1]+u[ge+3],u[ge+19]);if(T<te&&k<U&&T<oe&&j<te&&k<_e&&V<U){me=!0;break}}}return{px0:de,pb0:ve,w:ie,h:ae,top:fe,k:b,contained:le,progressive:p,progEaseOn:ye,progEase:Ce,dualScale:h,dualW:m,dualWsp:v,n:C,through:me,sg:w,sp:g,fade:ne,fadex:ee,visX:je,visY:Vt,visW:Wr,visH:$,gb:[M-2,F-2,S+2,L+2],shape:H,rad:D,edge:pe}}function D0(e,t){let r=Math.round(u[e*P+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function Cm(e){return e===8||e===14||e===15}function Um(e,t){if(e[0]>=t[2]||t[0]>=e[2]||e[1]>=t[3]||t[1]>=e[3])return!1;const r=Math.max(e[2],t[2])-Math.min(e[0],t[0]),i=Math.max(e[3],t[3])-Math.min(e[1],t[1]);return r*i<=1.5*((e[2]-e[0])*(e[3]-e[1])+(t[2]-t[0])*(t[3]-t[1]))}function cx(e){for(const t of e)for(const r of e)if(!((t[2]-t[0])*(t[3]-t[1])>=(r[2]-r[0])*(r[3]-r[1])||Um(t,r)))for(let i=0;i<2;i++){const o=1-i;r[o]>t[o]||r[o+2]<t[o+2]||(r[i]<=t[i]&&t[i]<r[i+2]&&r[i+2]<t[i+2]&&(t[i]=r[i+2]),t[i]<r[i]&&r[i]<t[i+2]&&t[i+2]<=r[i+2]&&(t[i+2]=r[i]))}}function Nm(e,t,r,i,o=null,a=null,l=null){if(!e||!e.length||t<=0)return;const s=ei(),f=ti(),c=[],d=$e;$e=!1,Cr.clear();const p=new Set;let _=t,m=0,h=0;for(;_>0&&Math.round(u[(_-1)*P+5])===12;)_--;for(let g=0;g<_;){const b=Math.round(u[g*P+5]),w=Pe(u,g*P),E=w|0;if(b===12){g++;continue}if(Cm(b)&&(h=0),b===8){g+=1+D0(g,_);continue}if(b===14||b===15){b===14?m++:m&&m--,g++;continue}if(E>=0||E===h){g++;continue}p.has(w)?Cr.set(w,null):p.add(w);let y=g+1;for(;y<_&&(Pe(u,y*P)|0)===E&&Math.round(u[y*P+5])===b;)y++;h=E;const A=Pl(g,y,t,r,!0);if(A){o&&!m&&(b===5||b===6)&&o.set(g,{end:y,m:A});const R=[Math.max(0,A.px0-1),Math.max(0,A.pb0-1),Math.min(s,A.px0+A.w+1),Math.min(f,A.pb0+A.h+1)],M=i&&!m&&(b===5||b===6)&&!a?.some(F=>R[0]<F[2]&&R[2]>F[0]&&R[1]<F[3]&&R[3]>F[1]);c.push({start:g,end:y,box:R,probe:M,hit:!1})}g=y}for(const g of e)g[2]+=g[0],g[3]+=g[1];let v;do{v=!1;for(let g=0;g<2;g++){g===1&&cx(e);for(const b of e)for(const w of c){const E=w.box;if(!(b[0]>=E[2]||b[2]<=E[0]||b[1]>=E[3]||b[3]<=E[1])){if(w.probe){w.probe=!1;const y=Pl(w.start,w.end,t,r),A=Om(w.start,t,_,y,r)&&(l?l(y,i,w.start):bx(y,i,w.start));A&&(l?A.tex:A.bt)&&(Nl.has(A)||Nl.size<yn-wx-1)?(Nl.add(A),Yc.set(w.start,A),jc(w.start,A),w.hit=!0):jc(w.start,null)}w.hit||b[0]<=E[0]&&b[1]<=E[1]&&b[2]>=E[2]&&b[3]>=E[3]||g===0&&!Um(b,E)||(b[0]=Math.min(b[0],E[0]),b[1]=Math.min(b[1],E[1]),b[2]=Math.max(b[2],E[2]),b[3]=Math.max(b[3],E[3]),v=!0)}}if(g===0&&v)break}for(let g=0;g<e.length;g++){const b=e[g];for(let w=g+1;w<e.length;){const E=e[w];Um(b,E)?(b[0]=Math.min(b[0],E[0]),b[1]=Math.min(b[1],E[1]),b[2]=Math.max(b[2],E[2]),b[3]=Math.max(b[3],E[3]),e.splice(w,1),v=!0):w++}}}while(v);for(const g of e)g[2]-=g[0],g[3]-=g[1];$e=d}function Im(e){const t=[e.w],r=[e.h];for(let i=1;i<=3;i++)t[i]=t[i-1]+1>>1,r[i]=r[i-1]+1>>1;return[t,r]}function ux(e){const t=e.k>0?.55:.3;return e.useRgba8Py?Be[4]:e.progressive||e.contained&&e.k===0?Se[4]:e.dualScale&&e.sg<=t?zc(e.k):Se[e.k]}function ly(e,t,r,i){const[o,a]=Im(e),l=e.progressive?0:e.k,s=1<<l,f=Di();for(let c=0;c<4;c++)Bc[c]=e.gb[c];bm.set(e.shape),vm.set(e.rad),Oc=e.n,Ii=e.through?1:0,vt=t,$t[0]=f/s/r,$t[1]=-f/s/i,$t[2]=-e.px0/s/r,$t[3]=(e.top-e.pb0)/s/i,e.progressive?(Tt[0]=(e.visX+.5)/r,Tt[1]=(e.visY+.5)/i,Tt[2]=(e.visX+e.visW-.5)/r,Tt[3]=(e.visY+e.visH-.5)/i):(Tt[0]=.5/r,Tt[1]=.5/i,Tt[2]=(o[l]-.5)/r,Tt[3]=(a[l]-.5)/i)}function dx(e,t,r){r.fill(0);const i=-.5/(e*e);if(t){const o=Math.exp(i),a=Math.exp(4*i),l=Math.exp(9*i),s=.5+o,f=a+l,c=o/s,d=(2*a+3*l)/Math.max(f,1e-6),p=.5/(s+f);r[0]=-d,r[1]=-c,r[2]=c,r[3]=d,r[4]=f*p,r[5]=s*p,r[6]=s*p,r[7]=f*p,r[17]=1}else{const o=Math.ceil(e*3);let a=1;r[0]=0,r[1]=1;for(let l=1;l<=o&&a<7;l+=2,a++){const s=Math.exp(l*l*i),f=Math.exp((l+1)*(l+1)*i);r[a*2]=(l*s+(l+1)*f)/(s+f),r[a*2+1]=s+f}r[16]=a}}function sy(e){const t=e.w,r=e.h,i=e.k,o=e.contained,a=x.env("INVAR_BLUR_FUSED")!=="0"&&!(et&&Q===0),l=!!(st&&Fe&&st===Fe.fb&&Fe.t&&i>=1&&!e.progressive&&!o),s=!!(e.progressive&&e.through&&!(Be&&st===Be[0].fb));e.useRgba8Py=s,s?(Nc(t,r),kr=null):Q1(t,r);const f=s?Be:Se,c=s?z1:zc;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),l||(n.bindFramebuffer(n.READ_FRAMEBUFFER,st),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,f[0].fb),!x_()&&typeof n.invalidateFramebuffer=="function"&&n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),n.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)),Xc();const[d,p]=Im(e);if(e.dualScale){if(!lt(l?Fe:Se[0],d[0],p[0],Se[1],d[1],p[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const m=(e.dualWsp>0?e.dualWsp:14)*Di()/8,h=.75*(1-1/64)/3+1/6,v=Math.sqrt(Math.max(m*m-h,0));if(i===1&&v>=Gc&&a){if(!lt(Se[1],d[1],p[1],Se[3],d[3],p[3],8,0,0,0))return}else for(let R=2;R<=3;R++)if(!lt(Se[R-1],d[R-1],p[R-1],Se[R],d[R],p[R],1,0,0,0))return;if(v>.3){const R=zc(3);if(!lt(Se[3],d[3],p[3],R,d[3],p[3],6,v,1,0)||!lt(R,d[3],p[3],Se[3],d[3],p[3],6,v,0,1))return}const g=Ic;g.fill(0);const b=1<<3-i,w=Se[3].w,E=Se[3].h;g[16]=(d[3]-.5)/w,g[17]=(p[3]-.5)/E,g[18]=1-e.dualW,g[19]=i>0?.277:0,g[20]=1/(b*w),g[21]=1/(b*E),g[22]=1/w,g[23]=1/E;const y=i>0?.55:.3,A=zc(i);if(e.sg>y){if(!lt(Se[i],d[i],p[i],A,d[i],p[i],2,e.sg,1,0))return;n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Se[3].t),lt(A,d[i],p[i],Se[i],d[i],p[i],5,e.sg,0,1,!1,g)}else n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Se[3].t),lt(Se[i],d[i],p[i],A,d[i],p[i],5,0,0,0,!1,g);Xc();return}if(e.progressive){if(o){if(!lt(f[0],t,r,f[4],t,r,3,0,0,0,!1,e.edge))return;n.bindFramebuffer(n.READ_FRAMEBUFFER,f[4].fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,f[0].fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)}let _=0;for(let v=1;v<=i;v++){const g=am(e.sp,v,i),b=_+.75*(1<<2*v-2),w=Math.max(g*g-b,0),E=Math.sqrt(w)/(1<<v),y=d[v]*p[v]<=q1,A=a&&E>.3&&(y?E<=Em:E<=ym),R=c(v);if(A){if(!lt(f[v-1],d[v-1],p[v-1],R,d[v],p[v],1,0,0,0)||(dx(E,!y,Ic),!lt(R,d[v],p[v],f[v],d[v],p[v],7,E,0,0,!1,Ic)))return}else if(!lt(f[v-1],d[v-1],p[v-1],f[v],d[v],p[v],1,0,0,0)||E>.3&&(!lt(f[v],d[v],p[v],R,d[v],p[v],2,E,1,0)||!lt(R,d[v],p[v],f[v],d[v],p[v],2,E,0,1)))return;_=Math.max(b,g*g)}const m=Di(),h=Ic;h.fill(0),h[0]=e.px0/m,h[1]=(e.top-e.pb0)/m,h[2]=1/m,h[3]=-1/m;for(let v=0;v<4;v++)h[4+v]=e.fade[v],h[8+v]=e.fadex[v];h[12]=e.sp,h[13]=i,h[15]=e.progEaseOn?1:0,e.progEaseOn&&(h[32]=e.progEase[0],h[33]=e.progEase[1],h[34]=e.progEase[2],h[35]=e.progEase[3]);for(let v=0;v<4;v++){const g=1<<v,b=f[v].w,w=f[v].h;h[16+v*4+0]=1/(g*b),h[16+v*4+1]=1/(g*w),h[16+v*4+2]=(d[v]-.5)/b,h[16+v*4+3]=(p[v]-.5)/w}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,f[1].t),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,f[2].t),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,f[3].t),n.enable(n.SCISSOR_TEST),n.scissor(e.visX,e.visY,e.visW,e.visH),lt(f[0],t,r,f[4],t,r,4,0,0,0,!1,h),n.disable(n.SCISSOR_TEST),Xc();return}if(!(o&&!lt(Se[0],t,r,Se[4],t,r,3,0,0,0,!1,e.edge))){if(i>=2&&!o&&e.sg>.3&&(i>=3||e.sg>=Gc)&&a){if(!lt(l?Fe:Se[0],d[0],p[0],Se[2],d[2],p[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let _=3;_<=i;_++)if(!lt(Se[_-1],d[_-1],p[_-1],Se[_],d[_],p[_],1,0,0,0))return}else for(let _=1;_<=i;_++){const m=_===1&&l;if(!lt(m?Fe:_===1&&o?Se[4]:Se[_-1],d[_-1],p[_-1],Se[_],d[_],p[_],1,0,0,0,!1,null,m?e.px0:0,m?e.pb0:0))return}if(e.sg>.3){const _=ux(e),m=o&&i===0?Se[0]:zc(i);if(!lt(_,d[i],p[i],m,d[i],p[i],2,e.sg,1,0))return;lt(m,d[i],p[i],_,d[i],p[i],2,e.sg,0,1)}}}function Bm(e,t,r,i){const o=e*P,a=Math.round(u[o+5]),l=a===17?0:u[o+32];if(l!==0&&a===6&&(u[o+23]>0||u[t*P+23]>0)){r[i]=-1/0,r[i+1]=-1/0,r[i+2]=1/0,r[i+3]=1/0;return}let s=a===2||a===14||a===15?Math.abs(u[o+7])*3+(a===2&&u[o+20]<=-2.5?14:2):1;const f=(a===0||a===5)&&u[o+21]===0&&u[o+22]===0&&u[o+23]<-.5;a===6?s=Math.max(u[o+23],u[t*P+23],0)+(u[o+23]<=-2.5?14:u[o+23]<-.5?9:2):f&&(s=u[o+23]<=-2.5?14:9),s+=1;const c=Math.min(u[o],u[o]+u[o+2])-s,d=Math.max(u[o],u[o]+u[o+2])+s,p=Math.min(u[o+1],u[o+1]+u[o+3])-s,_=Math.max(u[o+1],u[o+1]+u[o+3])+s;let m=c,h=d,v=p,g=_;if(l!==0){const b=Math.cos(l),w=Math.sin(l),E=u[o+33],y=u[o+34],A=c-E,R=d-E,M=p-y,F=_-y,S=E+b*A-w*M,L=y+w*A+b*M,C=E+b*R-w*M,H=y+w*R+b*M,D=E+b*A-w*F,W=y+w*A+b*F,O=E+b*R-w*F,I=y+w*R+b*F;m=Math.min(S,C,D,O)-1,h=Math.max(S,C,D,O)+1,v=Math.min(L,H,W,I)-1,g=Math.max(L,H,W,I)+1}if(a!==14&&a!==15&&(l===0||u[o+35]>.5)){const b=a===6&&(u[o+23]>0||u[t*P+23]>0)?t*P:o;if(u[b+16]>m&&(m=u[b+16]),u[b+17]>v&&(v=u[b+17]),u[b+18]<h&&(h=u[b+18]),u[b+19]<g&&(g=u[b+19]),(u[b+24]>0||u[b+25]>0||u[b+26]>0||u[b+27]>0)&&(u[b+60]-1>m&&(m=u[b+60]-1),u[b+61]-1>v&&(v=u[b+61]-1),u[b+62]+1<h&&(h=u[b+62]+1),u[b+63]+1<g&&(g=u[b+63]+1)),(u[b+44]>0||u[b+45]>0||u[b+46]>0||u[b+47]>0)&&(u[b+40]-1>m&&(m=u[b+40]-1),u[b+41]-1>v&&(v=u[b+41]-1),u[b+42]+1<h&&(h=u[b+42]+1),u[b+43]+1<g&&(g=u[b+43]+1)),h<=m||g<=v){r[i]=1e9,r[i+1]=1e9,r[i+2]=-1e9,r[i+3]=-1e9;return}}r[i]=m,r[i+1]=v,r[i+2]=h,r[i+3]=g}const Cl=new Float64Array(4);function px(e,t,r){return Bm(e,t,Cl,0),Cl[2]>r[0]&&Cl[0]<r[2]&&Cl[3]>r[1]&&Cl[1]<r[3]}let hn=0;const He={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function fy(){He.f32=null,He.gen=-1,He.n=-1,He.sc=-1,He.kind=new Int32Array(0),He.box=new Float64Array(0),He.wide=new Int32Array(0),He.holes=new Int32Array(0),He.tidAt.clear(),He.ext.clear()}function nf(e){if(He.f32===u&&He.gen===hn&&He.n===e)return He;if(He.kind.length<e){const s=Math.max(e,He.kind.length+(He.kind.length>>1),256);He.kind=new Int32Array(s),He.box=new Float64Array(s*4),He.wide=new Int32Array(s),He.holes=new Int32Array(s)}const t=He.kind,r=He.wide,i=He.holes,o=He.tidAt;o.clear(),He.ext.clear(),He.boxed=!1;let a=0,l=0;for(let s=0;s<e;s++){const f=s*P,c=Pe(u,f),d=Math.round(u[f+5]);if(t[s]=d,c<0){const p=o.get(c);p?p.push(s):o.set(c,[s])}(c<0||d===8||d===7||(d===10||d===11||d===18)&&u[f+23]>0)&&(r[a++]=s),d===9&&(i[l++]=s)}return He.wideN=a,He.holesN=l,He.f32=u,He.gen=hn,He.n=e,He}function Vc(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let i=0;i<e.n;i++)i>0&&Pe(u,i*P)!==Pe(u,(i-1)*P)&&(r=i),Bm(i,r,t,i*4);return e.boxed=!0,t}function Ul(e,t,r){const i=t*4;return e[i+2]>r[0]&&e[i]<r[2]&&e[i+3]>r[1]&&e[i+1]<r[3]}function mx(e,t,r,i,o){(e.sc!==i||e.donorOf!==o)&&(e.ext.clear(),e.sc=i,e.donorOf=o);const a=e.ext.get(t);if(a!==void 0)return a;const s=e.tidAt.get(t)[0];let f=s+1;for(;f<r&&Pe(u,f*P)===t;){const p=e.kind[f];if(p===8||p===14||p===15)break;f++}const c=Pl(s,f,r,o,!0),d=c?[c.px0/i,(c.top-(c.pb0+c.h))/i,(c.px0+c.w)/i,(c.top-c.pb0)/i]:null;return e.ext.set(t,d),d}function hx(e){const t=Pe(u,e*P)|0,r=bt();if(t>=Nt)return!0;if(t>Te){const i=Xe.get(t-Te);if(!i||!(r?i.wgpuView&&!(Ae&&Ae.pendingMipTex&&Ae.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&Q!==0){const o=se[Q],a=o&&o.texs.get(t);if(!a||!a.tex||a.pending)return!0}return!1}if(t>Bt)return!0;if(t>0&&Math.round(u[e*P+5])!==9){const i=gt.get(t);if(!i||!(r?i.wgpuView&&!(Ae&&Ae.pendingMipTex&&Ae.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&Q!==0){const o=se[Q],a=o&&o.texs.get(t);if(!a||!a.tex||a.pending)return!0}}return!1}function Om(e,t,r,i,o=null){const a=Di(),l=Do;l[0]=i.px0/a,l[1]=(i.top-(i.pb0+i.h))/a,l[2]=(i.px0+i.w)/a,l[3]=(i.top-i.pb0)/a;const s=nf(t),f=Vc(s),c=s.kind,d=s.wide,p=[];let _=!1;for(let E=0;E<32;E++){let y=!1;const A=(E&1)===1;for(let R=A?0:s.wideN-1;A?R<s.wideN:R>=0;R+=A?1:-1){const M=d[R];if(M>=e||!Ul(f,M,l))continue;const F=M*P,S=Pe(u,F);if(S<0){if(p.indexOf(S)>=0)continue;if(p.length>=32)return!1;p.push(S);const L=mx(s,S,t,a,o);L&&(L[0]<l[0]&&(l[0]=L[0],y=!0),L[1]<l[1]&&(l[1]=L[1],y=!0),L[2]>l[2]&&(l[2]=L[2],y=!0),L[3]>l[3]&&(l[3]=L[3],y=!0))}else if(c[M]===8){let L=Math.round(u[F+12]);L<0&&(L=0),M+1+L>e&&(L=e-M-1);for(let C=M+1;C<=M+L;C++){const H=c[C],D=C*P;if(H===7&&u[D+23]<0){const[W,O,I,N]=xs(u,D);W-I<l[0]&&(l[0]=W-I,y=!0),O-N<l[1]&&(l[1]=O-N,y=!0),W+I>l[2]&&(l[2]=W+I,y=!0),O+N>l[3]&&(l[3]=O+N,y=!0)}else if(H===7||(H===10||H===11||H===18)&&u[D+23]>0){const W=u[D+23]+4;u[D+21]-W<l[0]&&(l[0]=u[D+21]-W,y=!0),u[D+22]-W<l[1]&&(l[1]=u[D+22]-W,y=!0),u[D+21]+W>l[2]&&(l[2]=u[D+21]+W,y=!0),u[D+22]+W>l[3]&&(l[3]=u[D+22]+W,y=!0)}}}else if(c[M]===7&&u[F+23]<0){const[L,C,H,D]=xs(u,F);L-H<l[0]&&(l[0]=L-H,y=!0),C-D<l[1]&&(l[1]=C-D,y=!0),L+H>l[2]&&(l[2]=L+H,y=!0),C+D>l[3]&&(l[3]=C+D,y=!0)}else{const L=u[F+23]+4,C=u[F+21]-L,H=u[F+22]-L,D=u[F+21]+L,W=u[F+22]+L;C<l[0]&&(l[0]=C,y=!0),H<l[1]&&(l[1]=H,y=!0),D>l[2]&&(l[2]=D,y=!0),W>l[3]&&(l[3]=W,y=!0)}}if(!y){_=!0;break}}if(!_)return!1;Dn.length<e&&(Dn=new Int32Array(Math.max(e,Dn.length*2)));const m=t-r;let h=0,v=!1,g=0,b=0,w=0;for(let E=0;E<e;E++){const y=c[E];if(y===8){let R=Math.round(u[E*P+12]);if(R<0&&(R=0),E+1+R>e&&(R=e-E-1),v||Ul(f,E,l))for(let M=E;M<=E+R;M++){if(hx(M))return!1;Dn[g++]=M,w+=P}E+=R;continue}y===14&&(h===0&&(v=Ul(f,E,l)),h++);const A=v||Ul(f,E,l);if(y===15&&h>0&&--h===0&&(v=!1),!!A){if(hx(E))return!1;Dn[g++]=E,w+=P}}b=cy(b);for(let E=0;E<b;E+=2)w+=(Kt[E+1]-Kt[E])*P;return Lo=w,Po=g,Xs=b,!0}function gx(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){if(!!e.progEaseOn!=!!t.progEaseOn)return!1;if(e.progEaseOn){for(let r=0;r<4;r++)if(e.progEase[r]!==t.progEase[r])return!1}for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function cy(e){if(e<=2)return e;let t=!0;for(let o=2;o<e;o+=2)if(Kt[o]<=Kt[o-1]){t=!1;break}if(t)return e;const r=[];for(let o=0;o<e;o+=2)r.push([Kt[o],Kt[o+1]]);r.sort((o,a)=>o[0]-a[0]||o[1]-a[1]);let i=0;for(const[o,a]of r)i>0&&o<=Kt[i-1]?a>Kt[i-1]&&(Kt[i-1]=a):(Kt[i++]=o,Kt[i++]=a);return i}function _x(e,t,r,i){if(x.env("INVAR_GLASS_SHIFT")==="0")return null;const o=e.grab;if(!o||o.contained||t.contained||o.progressive||t.progressive||o.w!==t.w||o.h!==t.h||o.top!==t.top||o.visX!==t.visX||o.visY!==t.visY||o.visW!==t.visW||o.visH!==t.visH||o.k!==t.k||o.dualScale!==t.dualScale||o.dualW!==t.dualW||o.dualWsp!==t.dualWsp||o.n!==t.n||o.through!==t.through||o.sg!==t.sg||o.sp!==t.sp)return null;const a=r*P;if(e.gkind!==u[a+5]||e.gw!==u[a+2]||e.gh!==u[a+3])return null;const l=u[a]-e.gx,s=u[a+1]-e.gy;if(l===0&&s===0||!(i>0))return null;const f=l*i,c=-s*i,d=Math.round(f),p=Math.round(c);if(Math.abs(f-d)>1/256||Math.abs(c-p)>1/256||t.px0-o.px0!==d||t.pb0-o.pb0!==p)return null;const _=1e-4;if(Math.abs(t.gb[0]-(o.gb[0]+l))>_||Math.abs(t.gb[2]-(o.gb[2]+l))>_||Math.abs(t.gb[1]-(o.gb[1]+s))>_||Math.abs(t.gb[3]-(o.gb[3]+s))>_)return null;for(let m=0;m<t.n;m++){const h=m*4;if(Math.abs(t.shape[h]-(o.shape[h]+l))>_||Math.abs(t.shape[h+1]-(o.shape[h+1]+s))>_||t.shape[h+2]!==o.shape[h+2]||t.shape[h+3]!==o.shape[h+3])return null;for(let v=0;v<4;v++)if(t.rad[h+v]!==o.rad[h+v])return null}return[l,s]}function uy(e){const t=Math.round(u[e+5]);if(t===7)return!0;const r=u[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(u[e+21]===0&&u[e+22]===0&&r<-.5&&r>-2.5):!1}function dy(e,t,r,i,o){if(Math.round(u[e+5])!==0||!(u[e+2]>=0&&u[e+3]>=0&&u[e+6]<=0&&u[e+11]>=1)||u[e+4]!==0||u[e+20]!==0||u[e+21]!==0||u[e+22]!==0||u[e+23]!==0||u[e+32]!==0||u[e+36]!==0||u[e+37]!==0||u[e+38]!==0||u[e+39]!==0||u[e+53]!==0||u[e+55]!==0||u[e+57]!==0||u[e+59]!==0||u[e+24]<0||u[e+25]<0||u[e+26]<0||u[e+27]<0||u[e+44]<0||u[e+45]<0||u[e+46]<0||u[e+47]<0||u[e]>t||u[e+1]>r||u[e]+u[e+2]<i||u[e+1]+u[e+3]<o||u[e+16]>t||u[e+17]>r||u[e+18]<i||u[e+19]<o)return!1;if(u[e+60]!==0||u[e+61]!==0||u[e+62]!==0||u[e+63]!==0||u[e+24]>0||u[e+25]>0||u[e+26]>0||u[e+27]>0){const s=Math.max(u[e+24],u[e+25],u[e+26],u[e+27]),f=s>0?1.75*s+1:0;if(u[e+60]>t-f||u[e+61]>r-f||u[e+62]<i+f||u[e+63]<o+f)return!1}const l=Math.max(u[e+44],u[e+45],u[e+46],u[e+47]);if(l>0){const s=1.75*l+1;if(u[e+40]>t-s||u[e+41]>r-s||u[e+42]<i+s||u[e+43]<o+s)return!1}return!0}function Gm(e,t,r,i,o,a,l,s,f,c,d,p){let m=0;if(o>=0)for(let v=0;v<4;v++){const g=u[e+o+v],b=t[r+o+v];if(g!==b)return!1;g<0&&(p=!0),g>m&&(m=g)}const h=m>0?1.75*m+1:0;for(let v=0;v<4;v++){const g=u[e+i+v],b=t[r+i+v],w=v&1?l:a;if(Math.abs(b)>=1e8){if(g!==b)return!1;continue}if(Math.abs(g-(b+w))<=1e-4)continue;if(p||g!==b)return!1;const E=v===0?s:v===1?f:v===2?c:d;if(v<2?!(g<=E-h):!(g>=E+h))return!1}return!0}function L0(e,t,r,i,o,a){const l=Math.fround(i),s=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,f=Math.fround(s*l),c=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),p=Math.fround(Math.fround(e[t+2]+s)*l),_=Math.fround(Math.fround(e[t+3]+s)*l),m=Math.max(0,Math.floor(c-f)),h=Math.max(0,Math.floor(d-f)),v=Math.min(o,Math.ceil(c+p)),g=Math.min(a,Math.ceil(d+_));return[m,h,v,g]}function xx(e,t,r,i,o,a,l,s,f,c){const p=Math.min(a.px0/s,l.px0/s,Do[0],Do[0]-i),_=Math.min((a.top-a.pb0-a.h)/s,(l.top-l.pb0-l.h)/s,Do[1],Do[1]-o),m=Math.max((a.px0+a.w)/s,(l.px0+l.w)/s,Do[2],Do[2]-i),h=Math.max((a.top-a.pb0)/s,(l.top-l.pb0)/s,Do[3],Do[3]-o),v=a.px0-l.px0,g=l.pb0-a.pb0;let b=0,w=0;for(let E=0;E<Po;E++){const y=Dn[E]*P,A=Pe(u,y);if(t&&t[E]&&(!(A<0)||A===Pe(u,r*P)||Cr.get(A)!==t[E]))return!1;let R=!0;for(let O=0;O<P;O++)if(!(O===20&&t&&t[E])&&e[w+O]!==u[y+O]){R=!1;break}const M=Math.round(u[y+5]);if(M===15&&b>0&&b--,R){if(b>0||!dy(y,p,_,m,h))return!1;w+=P;continue}if(M===17)return!1;if(M===14){const O=L0(u,y,Math.abs(u[y+7]),s,f,c),I=L0(e,w,Math.abs(e[w+7]),s,f,c);if(O[0]-I[0]!==v||O[2]-I[2]!==v||O[1]-I[1]!==g||O[3]-I[3]!==g)return!1}const S=u[y+32]!==0&&u[y+35]<=.5||b>0||M===14,L=uy(y),C=u[y+60]!==0||u[y+61]!==0||u[y+62]!==0||u[y+63]!==0,H=e[w+60]!==0||e[w+61]!==0||e[w+62]!==0||e[w+63]!==0,D=u[y+44]!==0||u[y+45]!==0||u[y+46]!==0||u[y+47]!==0,W=e[w+44]!==0||e[w+45]!==0||e[w+46]!==0||e[w+47]!==0;if(C!==H||D!==W)return!1;for(let O=0;O<P;O++){if(O===20&&t&&t[E])continue;const I=e[w+O],N=u[y+O];if(O===0){if(Math.abs(N-(I+i))>1e-4)return!1}else if(O===1){if(Math.abs(N-(I+o))>1e-4)return!1}else if(O===16){if(!Gm(y,e,w,16,-1,i,o,p,_,m,h,S))return!1}else{if(O===17||O===18||O===19)continue;if(O===40)if(D){if(!Gm(y,e,w,40,44,i,o,p,_,m,h,S))return!1}else for(let B=0;B<4;B++){const z=B&1?o:i;if(u[y+40+B]!==e[w+40+B]&&Math.abs(u[y+40+B]-(e[w+40+B]+z))>1e-4)return!1}else{if(O===41||O===42||O===43)continue;if(O===60){if(C&&!Gm(y,e,w,60,24,i,o,p,_,m,h,S))return!1}else{if(O===61||O===62||O===63)continue;if(O===33||O===34){const B=O===33?i:o;if(u[y+32]!==0){if(Math.abs(N-(I+B))>1e-4)return!1}else if(N!==I&&Math.abs(N-(I+B))>1e-4)return!1}else if(O===52||O===54||O===56||O===58){const B=O===56||O===58?i:o;if(u[y+O+1]!==0||e[w+O+1]!==0){if(Math.abs(N-(I+B))>1e-4)return!1}else if(N!==I)return!1}else if(L&&O===21){if(Math.abs(N-(I+i))>1e-4)return!1}else if(L&&O===22){if(Math.abs(N-(I+o))>1e-4)return!1}else if(N!==I)return!1}}}}M===14&&b++,w+=P}for(let E=0;E<Xs;E+=2){const y=Kt[E]*P,A=Kt[E+1]*P;for(let R=y;R<A;R++)if(e[w++]!==u[R])return!1}return!0}function bx(e,t,r){const i=at?1:0;for(let o=0;o<yn;o++){const a=Ct[o];if(!a.valid||a.gamutP3!==i||a.underN!==Lo||a.picked!==Po)continue;let l=!0;for(let s=0;s<6;s++)if(a.key[s]!==t[s]){l=!1;break}if(!(!l||!gx(a.grab,e))&&vx(a.under,a.refs,r))return a}for(let o=0;o<yn;o++){const a=Ct[o];if(!a.valid||a.gamutP3!==i||a.underN!==Lo||a.picked!==Po)continue;let l=!0;for(let f=0;f<6;f++)if(a.key[f]!==t[f]){l=!1;break}if(!l)continue;const s=_x(a,e,r,t[2]);if(s&&xx(a.under,a.refs,r,s[0],s[1],e,a.grab,t[2],t[0],t[1]))return a}return null}function vx(e,t,r){let i=0;for(let o=0;o<Po;o++){const a=Dn[o]*P,l=Pe(u,a);if(t&&t[o]){if(!(l<0)||l===Pe(u,r*P)||Cr.get(l)!==t[o])return!1;for(let s=0;s<P;s++)if(s!==20&&e[i+s]!==u[a+s])return!1}else for(let s=0;s<P;s++)if(e[i+s]!==u[a+s])return!1;i+=P}for(let o=0;o<Xs;o+=2){const a=Kt[o]*P,l=Kt[o+1]*P;for(let s=a;s<l;s++)if(e[i++]!==u[s])return!1}return!0}const wx=16;let pi=new Int32Array(0);const Go=new Set,P0=new Set,Nl=new Set,Yc=new Map,of=new Map;function zm(e,t){return e.px0+e.w+t<=ce[0]||e.px0>=ce[0]+ce[2]+t||e.pb0+e.h+t<=ce[1]||e.pb0>=ce[1]+ce[3]+t}let af=0,lf=!1,C0=-1;function U0(e,t,r,i){if(Go.clear(),af=0,e<=0)return 0;pi.length<e&&(pi=new Int32Array(e)),pi.fill(0,0,e);const o=new Map;let a=!1;for(let _=0;_<e;){const m=_*P,h=Math.round(u[m+5]);if(h===8){let g=Math.round(u[m+12]);g<0&&(g=0),_+1+g>e&&(g=e-_-1),_+=1+g;continue}const v=Pe(u,m)|0;v<0&&(o.set(v,(o.get(v)||0)+1),h===5&&u[m+22]<-.5&&(a=!0)),_++}if(!a)return 0;const l=[];let s=-1,f=0,c=0,d=0;const p=1/(i>0?i:1);for(let _=0;_<e;){const m=_*P,h=Math.round(u[m+5]);if(h===8){let g=Math.round(u[m+12]);g<0&&(g=0),_+1+g>e&&(g=e-_-1),_+=1+g;continue}const v=Pe(u,m)|0;if(v<0&&h===5&&u[m+22]<-.5&&l.length<wx&&u[m+11]<=.001&&u[m+15]>=.999&&Math.abs(u[m+6]-1)<=.001&&u[m+12]===0&&u[m+13]===0&&u[m+14]===0&&u[m+32]===0&&u[m+24]===0&&u[m+25]===0&&u[m+26]===0&&u[m+27]===0&&u[m+44]===0&&u[m+45]===0&&u[m+46]===0&&u[m+47]===0&&u[m+4]===0&&u[m+36]===0&&u[m+37]===0&&u[m+38]===0&&u[m+39]===0){const g=Math.max(u[m],u[m+16]),b=Math.max(u[m+1],u[m+17]),w=Math.min(u[m]+u[m+2],u[m+18]),E=Math.min(u[m+1]+u[m+3],u[m+19]);w>g&&E>b&&o.get(v)===1&&(l.push({idx:_,tid:v,vx0:g,vy0:b,vx1:w,vy1:E}),Go.add(v))}if((h===5||h===6)&&v<0){let g=0;if(h===6){const b=u[m+7]<0?0:Math.abs(u[m+7]),E=u[m+7]>=-.001&&u[m+7]<=.1&&u[m+11]<.12&&u[m+11]>.01&&b<.1?1.2:b,y=Math.abs(u[m+7])<.01&&u[m+11]>.005&&u[m+11]<.31?2.2:1;g=3*E+u[m+21]*y*(1+Math.abs(u[m+22]))+Math.max(u[m+23],0)+2}v!==c?(s=_,f=h,c=v,d=g):h===6&&g>d&&(d=g)}else if((h===2||h===7||h===10||h===11||h===18)&&u[m+23]<0&&u[m+32]===0&&f===6&&l.length>0){const g=Math.max(u[m],0),b=Math.max(u[m+1],0),w=Math.min(u[m]+u[m+2],t),E=Math.min(u[m+1]+u[m+3],r);if(w>g&&E>b){let y,A,R,M;h===2||h===7?[y,A,R,M]=xs(u,m):h===10?(y=u[m]+u[m+2]*.5,A=u[m+1]+u[m+3]*.5,R=M=Math.max(-u[m+23]*.5,1)):(y=u[m]+u[m+2]*.5+u[m+6],A=u[m+1]+u[m+3]*.5+u[m+7],R=M=Math.max(-u[m+23]*.5,1));const F=[Math.max(y-.76*R-p,0),Math.max(A-.6*M-p,0),Math.min(y+.76*R+p,t),Math.min(A+.6*M+p,r)];if(F[2]>F[0]&&F[3]>F[1]){const S=Math.min(g,F[0]),L=Math.min(b,F[1]),C=Math.max(w,F[2]),H=Math.max(E,F[3]),D=[F[0]-d,F[1]-d,F[2]+d,F[3]+d];for(let W=l.length-1;W>=0;W--){const O=l[W];if(!(O.idx>=s)&&O.vx0<=S&&O.vy0<=L&&O.vx1>=C&&O.vy1>=H){let I=!1,N=O.idx+1,B=0,z=!1;for(let q=O.idx+1;q<s;){const Y=q*P,fe=Math.round(u[Y+5]);if(fe===12){z=!1,q++;continue}if(fe===8){let he=Math.round(u[Y+12]);if(he<0&&(he=0),q+1+he>e&&(he=e-q-1),u[Y+32]!==0){I=!0;break}const ve=Math.max(u[Y+7],0)*3+Math.max(u[Y+14],0)+4;let Ee=u[Y],ie=u[Y+1],ae=u[Y]+u[Y+2],le=u[Y+1]+u[Y+3];for(let pe=q+1;pe<q+1+he;pe++){const ne=pe*P;Math.round(u[ne+5])===12||u[ne+2]<=0||u[ne+3]<=0||(u[ne]<Ee&&(Ee=u[ne]),u[ne+1]<ie&&(ie=u[ne+1]),u[ne]+u[ne+2]>ae&&(ae=u[ne]+u[ne+2]),u[ne+1]+u[ne+3]>le&&(le=u[ne+1]+u[ne+3]))}if(ae+ve>D[0]&&Ee-ve<D[2]&&le+ve>D[1]&&ie-ve<D[3]){I=!0;break}z=!1,q+=1+he;continue}if(fe===9){if(px(q,q,D)){I=!0;break}z=!1,q++;continue}const de=Pe(u,Y);if(de<0?(!z||de!==B)&&(N=q,B=de,z=!0):(N=q,z=!1),px(q,N,D)){I=!0;break}q++}I||(pi[_]=O.tid,af++);break}}}}}_++}return af}function py(e,t){const r=ux(e);let i=-1,o=-1,a=-1,l=-1,s=-1,f=-1;for(let p=0;p<yn;p++){if(P0.has(p)||Nl.has(Ct[p]))continue;const _=Ct[p];if((f<0||_.used<Ct[f].used)&&(f=p),_.used>t)continue;const m=_.bt!==null,h=m&&_.bw===r.w&&_.bh===r.h&&_.bf===r.format;_.valid?h&&(a<0||_.used<Ct[a].used)&&(a=p):h?i<0&&(i=p):m?l<0&&(l=p):o<0&&(o=p),(s<0||_.used<Ct[s].used)&&(s=p)}const c=i>=0?i:o>=0?o:a>=0?a:l>=0?l:s>=0?s:f,d=Ct[c];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const p=d.bt,_=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=p,r.fb=_}else{d.bt&&(n.deleteFramebuffer(d.bfb),n.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const p=ci(d.bf,d.bw,d.bh);r.t=p.t,r.fb=p.fb}return d}function my(e,t){t.used=++zs,t.lastFrame=Ta+1,ly(e,t.bt,t.bw,t.bh)}const Cr=new Map;function jc(e,t){const r=Pe(u,e*P),i=t&&t.valid?t.key:null;Cr.has(r)?Cr.get(r)!==i&&Cr.set(r,null):Cr.set(r,i)}function hy(e,t,r,i){(!e.under||e.under.length<Lo||e.under.length>Math.max(Lo*4,P*64))&&(e.under=new Float32Array(Math.max(Lo,P)));const o=e.under;let a=null,l=0;for(let f=0;f<Po;f++){const c=Dn[f]*P,d=Pe(u,c);if(d<0){const p=Cr.get(d);if(!p||d===Pe(u,i*P))return;(a??=[])[f]=p}for(let p=0;p<P;p++)o[l+p]=u[c+p];l+=P}for(let f=0;f<Xs;f+=2){const c=Kt[f]*P,d=Kt[f+1]*P;o.set(u.subarray(c,d),l),l+=d-c}e.underN=Lo,e.picked=Po,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const s=i*P;e.gx=u[s],e.gy=u[s+1],e.gw=u[s+2],e.gh=u[s+3],e.gkind=u[s+5],e.key=r,e.refs=a,e.gamutP3=at?1:0,e.valid=!0}function gy(e,t,r,i,o,a,l,s,f=null){C0=-1;const c=Pl(e,t,r,f);if(!c)return jc(e,null),!1;const d=[ei(),ti(),Di(),o,a,l];let p=st===Fe?.fb?Yc.get(e):null,_=p||Om(e,r,i,c,f);!p&&_&&(p=bx(c,d,e));let m=!1;if(!p){m=!0,sy(c),p=py(c,s);const w=!$e||c.px0>=ce[0]&&c.px0+c.w<=ce[0]+ce[2]&&c.pb0>=ce[1]&&c.pb0+c.h<=ce[1]+ce[3];_&&!Pr&&w&&(hy(p,c,d,e),p.valid||(_=!1))}jc(e,p),C0=Ct.indexOf(p),my(c,p);const h=m&&(_||!Hs),v=Y1(e,r,c,h,vt,qs,Pn,m&&!h,p.valid?p.key:null),g=v.length>0;g&&VE(v,qs);const b=XE(e,t,r,h,qs,Pn,f);return Am(),m||g||b?Xi():(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Le),Et++),!0}function Xi(){n.bindFramebuffer(n.FRAMEBUFFER,st);const e=_0();n.viewport(0,0-e,ei(),ti()),$e?(n.enable(n.SCISSOR_TEST),n.scissor(ce[0],ce[1]-e,ce[2],ce[3])):n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),n.bindVertexArray(_o),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Qn||Le),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,Hr),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Le),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,Uo[Al]||Le),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,ue.tex[ue.cur]||Le),Et++,xt=null}const sf=4096,Ex=16384,yx=2,_y=8,Tx=140,zo=new Int32Array(Tx*5),wr=new Int32Array(Tx*5),Nn={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},In={x0:0,y0:0,x1:0,y1:0},Jt=new Float32Array(4),Wi=[0,0],Bn=new Int32Array(11),On=new Int32Array(11),Gn=new Int32Array(11),zn=new Int32Array(11);function Rx(e,t,r,i){const o=e.x0+r,a=e.y0+r,l=e.x1-r,s=e.y1-r;if(t<a||t>s||l<=o)return!1;const f=t<(e.y0+e.y1)*.5,c=f?e.r0:e.r3,d=f?e.r1:e.r2,p=f?t-a:s-t;let _=0,m=0;const h=c-r;if(h>0&&p<h){const w=h-p;_=h-Math.sqrt(Math.max(h*h-w*w,0))}const v=d-r;if(v>0&&p<v){const w=v-p;m=v-Math.sqrt(Math.max(v*v-w*w,0))}const g=o+_,b=l-m;return Wi[i]=g,Wi[i+1]=b,g<b}function xy(e,t,r,i){const o=Rx(e,t,i,0),a=Wi[0],l=Wi[1],s=Rx(e,r,i,0),f=Wi[0],c=Wi[1],d=Math.max(a,f),p=Math.min(l,c);return Wi[0]=d,Wi[1]=p,o&&s&&d<p}function Xm(e,t,r,i,o){const a=u[e+2]*.5,l=u[e+3]*.5,s=Math.min(a,l);if(s<=r)return!1;for(let c=0;c<4;c++){const d=u[e+36+c];if(d<0){Jt[c]=Math.min(-d,s)*i;continue}const p=Math.min(d,s);if(p<=0){Jt[c]=0;continue}if(s-p<.25*p)return!1;Jt[c]=Math.min(p*1.25,s)*i}const f=r*i;return o.x0=u[e]*i+f,o.y0=(u[e+1]-t)*i+f,o.x1=(u[e]+u[e+2])*i-f,o.y1=(u[e+1]-t+u[e+3])*i-f,o.r0=Math.max(Jt[0]-f,0),o.r1=Math.max(Jt[1]-f,0),o.r2=Math.max(Jt[2]-f,0),o.r3=Math.max(Jt[3]-f,0),o.x0<o.x1&&o.y0<o.y1}function by(e,t){for(let r=16;r<P;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&u[e+r]!==u[t+r])return!1;return!0}function Ax(e,t,r,i,o,a,l){const s=t===2?u[e+7]*3+2:1;let f=Math.floor((u[e]-s)*r),c=Math.floor((u[e+1]-s)*r),d=Math.ceil((u[e]+u[e+2]+s)*r),p=Math.ceil((u[e+1]+u[e+3]+s)*r);u[e+35]<.5&&(f=Math.max(f,Math.floor(Math.max(u[e+16]*r,-1e8))),c=Math.max(c,Math.floor(Math.max(u[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(u[e+18]*r,1e8))),p=Math.min(p,Math.ceil(Math.min(u[e+19]*r,1e8))),(u[e+24]>0||u[e+25]>0||u[e+26]>0||u[e+27]>0)&&(f=Math.max(f,Math.floor(Math.max(u[e+60]*r,-1e8))-1),c=Math.max(c,Math.floor(Math.max(u[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(u[e+62]*r,1e8))+1),p=Math.min(p,Math.ceil(Math.min(u[e+63]*r,1e8))+1))),In.x0=Math.max(f,i),In.y0=Math.max(c,o),In.x1=Math.min(d,a),In.y1=Math.min(p,l)}function vy(e,t,r,i,o,a,l,s){for(let B=0;B<4;B++)if(u[e+24+B]>0||u[e+44+B]!==0)return-1;if(u[e+53]!==0||u[e+55]!==0||u[e+57]!==0||u[e+59]!==0||u[e+35]>.5)return-1;Ax(e,0,t,r,i,o,a);const f=u[e+2]*.5,c=u[e+3]*.5,d=Math.min(f,c);for(let B=0;B<4;B++){const z=u[e+36+B];if(z<0){Jt[B]=Math.min(-z,d)*t;continue}const q=Math.min(z,d);if(q<=0){Jt[B]=0;continue}if(d-q<.25*q)return-1;Jt[B]=Math.min(q*1.25,d)*t}const p=yx,_=u[e]*t,m=u[e+1]*t,h=(u[e]+u[e+2])*t,v=(u[e+1]+u[e+3])*t,g=Math.max(Math.ceil(u[e+16]*t)+1,r),b=Math.max(Math.ceil(u[e+17]*t)+1,i),w=Math.min(Math.floor(u[e+18]*t)-1,o),E=Math.min(Math.floor(u[e+19]*t)-1,a),y=In.x0,A=In.x1,R=In.y0,M=In.y1;let F=Math.ceil(_+p),S=Math.floor(h-p),L=Math.ceil(m+p),C=Math.floor(v-p);if(F<g&&(F=g),S>w&&(S=w),L<b&&(L=b),C>E&&(C=E),F<y||L<R||S>A||C>M||F>=S||L>=C)return-1;let H=Math.ceil(_+Math.max(Jt[0],Jt[3])),D=Math.floor(h-Math.max(Jt[1],Jt[2])),W=Math.ceil(m+Math.max(Jt[0],Jt[1])),O=Math.floor(v-Math.max(Jt[3],Jt[2]));if(H<F&&(H=F),D>S&&(D=S),W<L&&(W=L),O>C&&(O=C),H>D){const B=(H+D)/2|0;H=D=B<F?F:B>S?S:B}if(W>O){const B=(W+O)/2|0;W=O=B<L?L:B>C?C:B}Bn[0]=H,On[0]=L,Gn[0]=D,zn[0]=W,Bn[1]=F,On[1]=W,Gn[1]=S,zn[1]=O,Bn[2]=H,On[2]=O,Gn[2]=D,zn[2]=C,Bn[3]=y,On[3]=R,Gn[3]=A,zn[3]=L,Bn[4]=y,On[4]=L,Gn[4]=H,zn[4]=W,Bn[5]=D,On[5]=L,Gn[5]=A,zn[5]=W,Bn[6]=y,On[6]=W,Gn[6]=F,zn[6]=O,Bn[7]=S,On[7]=W,Gn[7]=A,zn[7]=O,Bn[8]=y,On[8]=O,Gn[8]=H,zn[8]=C,Bn[9]=D,On[9]=O,Gn[9]=A,zn[9]=C,Bn[10]=y,On[10]=C,Gn[10]=A,zn[10]=M;let I=0,N=0;for(let B=0;B<11;B++){const z=Bn[B],q=On[B],Y=Gn[B],fe=zn[B];if(Y<=z||fe<=q)continue;const de=N*5;l[de]=z,l[de+1]=q,l[de+2]=Y,l[de+3]=fe,l[de+4]=B<3?1:0,B<3&&(I+=(Y-z)*(fe-q)),N++}return I<s||I<N*Ex?-1:N}function wy(e){const t=Math.round(u[e*P+5]);return t===0||t===2}let N0=!0,$c=!0;function Mx(e,t,r,i,o,a,l,s,f){if(!N0)return-1;const c=e*P,d=Math.round(u[c+5]);if(u[c+32]!==0||u[c+20]!==0||u[c+23]<0)return-1;if(d===2){if(u[c+12]<-.5)return-1;if(u[c+12]>.5){if(!Xm(c,u[c+13],0,r,Nn))return-1}else{if(e+1>=t)return-1;const z=c+P;if(Math.round(u[z+5])!==0||u[z+20]!==0||u[z+11]!==1||u[z+22]>0||u[z+6]>0&&u[z+15]!==1||!by(c,z))return-1;for(let q=0;q<4;q++)if(u[z+24+q]>0||u[z+44+q]>0)return-1;if(u[z+53]!==0||u[z+55]!==0||u[z+57]!==0||u[z+59]!==0||!Xm(z,0,0,r,Nn))return-1}}else if(d===0){if(u[c+22]>0)return-1;if(u[c+11]>0&&u[c+6]<=0)return Math.abs(u[c+2])*Math.abs(u[c+3])*r*r<Ex?-1:vy(c,r,i,o,a,l,s,f);if(u[c+11]!==0||u[c+6]<=0||!Xm(c,0,u[c+6],r,Nn))return-1}else return-1;Ax(c,d,r,i,o,a,l);const p=In.x0,_=In.y0,m=In.x1,h=In.y1,v=m>p&&h>_?(m-p)*(h-_):0;if(v<=sf)return-1;const g=yx,b=_,w=h;let E=Math.ceil(Nn.y0+g),y=Math.floor(Nn.y1-g);const A=Math.max(Nn.r0,Nn.r1),R=Math.max(Nn.r2,Nn.r3),M=Math.max(p,Math.ceil(Nn.x0+g)),F=Math.max(_,E),S=Math.min(m,Math.floor(Nn.x1-g)),L=Math.min(h,y);if((S>M&&L>F?(S-M)*(L-F):0)<=2*sf)return-1;let H=E+Math.ceil(A),D=y-Math.ceil(R);H>D&&(H=D=(H+D)/2|0);const W=z=>z<b?b:z>w?w:z;E=W(E),y=W(y),H=W(H),D=W(D);let O=v+sf,I=-1,N=-1;const B=Math.max(H-E,y-D);for(let z=1;z<=32&&(z===1||(B/z|0)>=_y);z*=2){let q=0,Y=0;for(let fe=0;fe<2*z+3;fe++){let de,he;if(E>=y){if(fe>0)break;de=b,he=w}else if(fe===0)de=b,he=E;else if(fe<=z)de=E+((H-E)*(fe-1)/z|0),he=E+((H-E)*fe/z|0);else if(fe===z+1)de=H,he=D;else if(fe<=2*z+1){const ie=fe-z-2;de=D+((y-D)*ie/z|0),he=D+((y-D)*(ie+1)/z|0)}else de=y,he=w;if(de>=he)continue;let ve=0,Ee=0;if(de>=E&&he<=y&&xy(Nn,de,he,g)&&(ve=Math.max(p,Math.ceil(Wi[0])),Ee=Math.min(m,Math.floor(Wi[1]))),ve>=Ee){if(m>p){const ie=q*5;wr[ie]=p,wr[ie+1]=de,wr[ie+2]=m,wr[ie+3]=he,wr[ie+4]=0,q++,Y+=(m-p)*(he-de)+sf}}else{if(ve>p){const ie=q*5;wr[ie]=p,wr[ie+1]=de,wr[ie+2]=ve,wr[ie+3]=he,wr[ie+4]=0,q++,Y+=(ve-p)*(he-de)+sf}if(m>Ee){const ie=q*5;wr[ie]=Ee,wr[ie+1]=de,wr[ie+2]=m,wr[ie+3]=he,wr[ie+4]=0,q++,Y+=(m-Ee)*(he-de)+sf}}}if(Y<O&&(O=Y,N=q,s.set(wr.subarray(0,q*5),0)),I>=0&&Y>=I)break;I=Y}return N}function qi(e,t){O1(e),n.drawArraysInstanced(n.TRIANGLES,0,6,t)}function Qc(e){if(!$c)return!1;const t=e*P;return Math.round(u[t+5])===0&&u[t+6]<=0&&u[t+20]===0&&u[t+21]===0&&u[t+22]===0&&u[t+23]===0&&u[t+24]<=0&&u[t+25]<=0&&u[t+26]<=0&&u[t+27]<=0&&u[t+32]===0&&u[t+4]>=0&&u[t+36]===0&&u[t+37]===0&&u[t+38]===0&&u[t+39]===0&&u[t+44]===0&&u[t+45]===0&&u[t+46]===0&&u[t+47]===0&&u[t+53]===0&&u[t+55]===0&&u[t+57]===0&&u[t+59]===0}function Wm(e,t,r,i,o,a){if(!(t>0&&r>0))return!1;const l=e*P;return Math.round(u[l+5])===0&&u[l+2]>0&&u[l+3]>0&&u[l+4]===0&&u[l+6]<=0&&u[l+20]===0&&u[l+21]===0&&u[l+22]===0&&u[l+23]===0&&u[l+24]<=0&&u[l+25]<=0&&u[l+26]<=0&&u[l+27]<=0&&u[l+32]===0&&u[l+36]===0&&u[l+37]===0&&u[l+38]===0&&u[l+39]===0&&u[l+44]===0&&u[l+45]===0&&u[l+46]===0&&u[l+47]===0&&u[l+53]===0&&u[l+55]===0&&u[l+57]===0&&u[l+59]===0&&u[l]<=0&&u[l+1]<=0&&u[l]+u[l+2]>=t&&u[l+1]+u[l+3]>=r&&u[l+16]<=0&&u[l+17]<=0&&u[l+18]>=t&&u[l+19]>=r&&Math.abs(u[l+11]-1)<=1e-6&&Math.abs(u[l+8]-i)<=1e-6&&Math.abs(u[l+9]-o)<=1e-6&&Math.abs(u[l+10]-a)<=1e-6}function Ey(e,t,r){const i=ei(),o=ti(),a=Di(),l=_0(),s=$e?ce[0]:0,f=$e?o-(ce[1]+ce[3]):0,c=$e?ce[0]+ce[2]:i,d=$e?o-ce[1]:o,p=et&&Q===0||x.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let _=e;for(let m=e;m<t;m++){if(!wy(m))continue;if(p){const w=m*P;if(Math.round(u[w+5])===0&&u[w+11]>0&&u[w+6]<=0&&(u[w+2]*u[w+3]*a*a<p||u[w+36]===0&&u[w+37]===0&&u[w+38]===0&&u[w+39]===0||u[w+22]!==0||u[w+23]!==0))continue}const h=Mx(m,r,a,s,f,c,d,zo,p);if(h<0)continue;m>_&&qi(_,m-_),n.enable(n.SCISSOR_TEST);let v=!1;const g=i/a,b=o/a;for(let w=0;w<h;w++){const E=w*5,y=!!(zo[E+4]&&_1());(w===0||y!==v)&&(qt(y?la:xt),y&&(Wc!==g||qc!==b)&&(n.uniform2f(lc,g,b),Wc=g,qc=b),v=y),n.scissor(zo[E],o-zo[E+3]-l,zo[E+2]-zo[E],zo[E+3]-zo[E+1]),qi(m,1)}v&&qt(xt),$e?n.scissor(ce[0],ce[1]-l,ce[2],ce[3]):n.disable(n.SCISSOR_TEST),_=m+1}t>_&&qi(_,t-_)}const Te=12582912,Nt=16777216,Ma=20971520,I0=4194303,Sx=1,qm=2,Km=4,Hm=8,Vm=16,Fx=32,x3=64,Jc=-1,kx=1,Ym=2,Dx=4,Lx=8,B0=16,yy=65536,Px=8,Ty=16777216,Xn=16,Ry=256,jm=268435456,$m=1048576,Cx=1572863,Ay=2097151,Xe=new Map;let Il=new Float32Array(P*256);const mi=new Map;let Zc=null,hi=null;const Qm=new Float32Array(64),Jm=new Float32Array(4);function Sa(e){if(e>=Nt)return null;if(e>Te)return Xe.get(e-Te);if(e>Ia)return De.get(e-Ia);if(e>Bt){const t=Ye.get(e-Bt);return t&&t.shown&&t.uploadedGen!==t.shownGen&&Ql(t),t?.videoBinding&&(!t.shown||!t.uploadedGen)?null:t}return e?gt.get(e):null}function Ux(e,t){for(let r=0;r<t;r++){const i=r*P,o=Math.round(e[i+5]),a=Pe(e,i)|0;if(a>Te&&a<Nt&&(o===4||o===17)){const l=Xe.get(a-Te);(!l||!l.topDown)&&(e[i+13]=1-e[i+13],e[i+15]=-e[i+15])}}}const My=4,Sy=1e4,Fy=100,Nx=1e3,Zt=new Set,ff=new Set;let Ki=[],Zm=0,eu=1/0,Ix=0,Bx=0,eh=-1/0;function ky(){let e=0;for(const t of Xe.values())e+=t.w*t.h*(t.isF16?8:4);return e}function Ox(){Xe.clear(),nn.clear(),Zt.clear(),ff.clear(),Ki=[],eu=1/0,eh=-1/0}function Gx(e){Mt(e),Yi(e),e.fb&&n.deleteFramebuffer(e.fb),e.tex&&n.deleteTexture(e.tex),e.tex=e.fb=null}function Dy(e,t,r){performance.now()-Ix>=Sy&&(eu=1/0);const i=ky()+t*r*4;if(i>=eu||n.isContextLost&&n.isContextLost())return null;const o=n.createTexture(),a=n.createFramebuffer();if(!o||!a)return o&&n.deleteTexture(o),a&&n.deleteFramebuffer(a),null;n.bindTexture(n.TEXTURE_2D,o),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,o,0);const l={tex:o,fb:a,w:t,h:r,isF16:!1,topDown:!1,job:null,unsure:!0,made:performance.now(),asked:!1};return Ki.push({id:e,L:l,bytes:i,fence:null}),l}function th(){if(Zm||!Ki.length)return;const e=Ki[Ki.length-1];e.fence||(e.fence=bl()),Zm=setTimeout(()=>{Zm=0,xe(0,rh)},My)}function zx(e,t,r){Gx(t),Xe.delete(e),nn.delete(e);for(const i of Zt){const o=Xe.get(i);o?.job?.tids.has(Te+e)&&zx(i,o,!0)}r&&(Bx=performance.now(),ff.add(e),Eb(e))}function rh(e=!0,t=0){if(X||!n||!Ki.length)return;if(n.isContextLost&&n.isContextLost()){Ki=[];return}if(e&&!Ki.some(l=>l.fence&&vl(l.fence))){th();return}const r=Ki;Ki=[];const i=St(n),o=performance.now(),a=o-eh<Nx;for(const l of r){if(l.fence&&ii(l.fence,!1),Xe.get(l.id)!==l.L||!l.L.fb)continue;n.bindFramebuffer(n.FRAMEBUFFER,l.L.fb);const s=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(s&&!i){l.L.unsure=!1;continue}!s||a?(eu=Math.min(eu,l.bytes),Ix=o):eh=o,zx(l.id,l.L,l.id!==t)}n.bindFramebuffer(n.FRAMEBUFFER,null)}function O0(e){for(const t of Zt){const r=Xe.get(t)?.job;r&&e(r,t)&&Xo(t)}}function G0(e,t,r){const i=e.get(r);return i?(Zt.size&&O0(o=>o.tids.has(t+r)),e.delete(r),ra(t+r),i):null}function Xx(e,t,r,i){O0(({cells:o})=>{for(let a=0;a<o.length;a+=4)if(o[a]<e+r&&e<o[a]+o[a+2]&&o[a+1]<t+i&&t<o[a+1]+o[a+3])return!0;return!1})}function tu(e,t,r){const i=Xe.get(e);if(!i||!Zt.size)return i;const o=i.w!==t||i.h!==r;return O0((a,l)=>l!==e&&a.tids.has(Te+e)&&(o||l>=$m&&l<=Ay)),Xe.get(e)}function Ly(e,t,r,i,o,a){const l=performance.now(),s=tu(e,t,r),f=s&&s.job?s.job.at:l;let c=s;ff.delete(e);const d=()=>(n.bindFramebuffer(n.FRAMEBUFFER,null),0),p=()=>(c.unsure&&rh(!1,e),Xe.get(e)===c);if((!c||c.w!==t||c.h!==r||c.isF16||c.mipmaps||c.depthOnly||!c.tex||!c.fb)&&(c&&Gx(c),Xe.delete(e),nn.delete(e),c=Dy(e,t,r),!c||(Xe.set(e,c),s&&l-s.made<Fy&&!p())))return d();const _=Dr>=0&&e>=$m&&e<=Cx&&Math.abs(i-Zn)<.001&&t===cn&&r===un,m={f64:o,count:a,scale:i,whole:_,angle:vr,at:f,pends:null,tids:new Set,cells:[],going:!1},h=()=>{for(let g=0;g<a*P;g+=P){const b=Pe(o,g)|0,w=Math.round(o[g+5]);(b>Bt||b>0&&(w===4||w===17))&&m.tids.add(b),(w===1||w===3||w===7||w===11)&&m.cells.push(o[g+12],o[g+13],o[g+14],o[g+15])}},v=Zt.size>0;return v&&h(),nh(c,m)?(m.f64=Float32Array.from(typeof o.subarray=="function"?o.subarray(0,a*P):o),v||h(),c.job=m,Zt.delete(e),Zt.add(e),ra(Te+e),Un(Te+e),pt=!1,th(),1):p()?(th(),z0(e,c,m),1):d()}function nh(e,t,r=new Set){if(r.add(t),Q!==0||Wt||et||!Lc()||typeof requestAnimationFrame!="function"||typeof setTimeout!="function"||typeof document<"u"&&document.hidden||performance.now()-t.at>=(br()?tm:kc))return!1;if(!t.pends){const o=u;try{u=t.f64,hn++,t.pends=sm(t.count,t.scale).slice(),m0(t.pends)}finally{u=o,hn++,Mn=-1,wo=0}}let i=!!e.unsure;for(const o of t.pends)dm(o)||(i=!0);if(Zt.size)for(const o of t.tids){const a=o>Te?Xe.get(o-Te):null;a&&a.job&&!r.has(a.job)&&nh(a,a.job,r)&&(i=!0)}return i}function Py(){let e=!1;for(const t of Zt){const r=Xe.get(t)?.job?.pends;r&&!r.links&&r.every(dm)&&pm(r)}for(const t of Zt){const r=Xe.get(t);!r||!r.job?Zt.delete(t):nh(r,r.job)?e=!0:z0(t,r,r.job)}return e}function Wx(e,t){for(let r=0;r<e;r++){const i=Pe(u,r*P)|0;if(i>Te&&i<Nt&&t(i-Te))return!0}return!1}function Xo(e){const t=Xe.get(e);return!t||!t.job||xe(0,()=>z0(e,t,t.job)),t}const ih=e=>e>Te&&e<Nt?Xo(e-Te):Sa(e);function z0(e,t,r){const{f64:i,count:o,scale:a}=r,l=t.w,s=t.h;r.going=!0;for(const R of r.tids){const M=R>Te?Xe.get(R-Te):null;M&&M.job&&!M.job.going&&z0(R-Te,M,M.job)}if(Xe.get(e)!==t||(t.job=null,Zt.delete(e),t.unsure&&(rh(!1),Xe.get(e)!==t)))return;r.pends&&r.pends.links&&p0(r.pends,!1),pm(r.pends);const f=o*P;if(Il.length<f+P&&(Il=new Float32Array(f*2+P)),f>0){if(typeof i.subarray=="function")Il.set(i.subarray(0,f),0);else for(let R=0;R<f;R++)Il[R]=i[R];Ux(Il,o)}Il.fill(0,f,f+P),hn++;const c=u,d=st,p=cn,_=un,m=Zn,h=$e,v=ce[0],g=ce[1],b=ce[2],w=ce[3],E=Pr,y=Dr,A=vr;try{u=Il,st=t.fb,r.angle!==A&&(vr=r.angle,Et++),Dr=r.whole?0:-1,r.whole&&Rm(o,Pn),fr=-1,vd(o),wd(o,0,0,0,!1,0,l,s,a,!1)}finally{et?.turn?.pend.done&&!et.fence&&Fr(et),vr=A,u=c,hn++,Mn=-1,wo=0,st=d,Dr=y,fr=-1,cn=p,un=_,Zn=m,$e=h,ce[0]=v,ce[1]=g,ce[2]=b,ce[3]=w,Pr=E,Et++,n.bindFramebuffer(n.FRAMEBUFFER,null)}T1(),t.gamutP3=at?1:0,t.topDown=!1,Mt(t),ra(Te+e),Un(Te+e),pt=!1,t.asked&&(t.asked=!1,queueMicrotask(()=>{!X&&Re&&Re(tE,e,0)}))}x.layerSupported=()=>J==="webgpu"?bt()?1:0:wn()?1:0,x.layerRender=(e,t,r,i,o,a)=>{qh(o,a)&&(o=Nr,a=yr);const l=vr,s=xe(0,()=>{const f=vr,c=l!==f;c&&(vr=l,bt()||Et++);try{if(bt())return ZA(e,t,r,i,o,a);if(!n||e<=0||e>=Nt-Te||t<=0||r<=0||!(i>0)||a<0)return 0;for(let d=0;d<a;d++)if((Pe(o,d*P)|0)>=Nt)return 0;return Ly(e,t,r,i,o,a)}finally{c&&(vr=f,bt()||Et++)}})||0;if(s&&(og||nn.size)){let f;for(let c=0;c<a;c++){const d=Pe(o,c*P);d>Bt&&d<Ia&&Ye.get(d-Bt)?.videoBinding&&(f??=new Set).add(d-Bt)}f?nn.set(e,f):nn.delete(e)}return s},x.layerReady=e=>{if(bt())return 1;const t=Xe.get(e);return t&&t.job&&(t.asked=!0),t&&!t.job?1:0},x.layerDestroy=e=>{nn.delete(e),xe(0,()=>{const t=G0(Xe,Te,e);t&&(t.gpu3dWgpu&&Ae&&Ae.backend&&Ae.backend.gpu3dDestroyLayer&&Ae.backend.gpu3dDestroyLayer(t),Mt(t),Yi(t),t.wgpuTex&&Xr(t.wgpuTex),n&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex)),Un(Te+e),pt=!1,Lm(!0))})},x.layerReadRgba=(e,t)=>xe(0,()=>{if(J==="webgpu"||!n||(e|0)<=0||!t||!t.byteLength)return 0;const r=Xo(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const i=r.w|0,o=r.h|0,a=i*4,l=a*o;if(l<=0||t.byteLength<l)return 0;const s=n.getParameter(n.READ_FRAMEBUFFER_BINDING),f=n.getParameter(n.PACK_ALIGNMENT);try{if(St(n),n.bindFramebuffer(n.READ_FRAMEBUFFER,r.fb),n.getError()!==n.NO_ERROR)return 0;if(n.pixelStorei(n.PACK_ALIGNMENT,1),r.isF16){const c=new Float32Array(l);if(n.readPixels(0,0,i,o,n.RGBA,n.FLOAT,c),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)for(let d=0;d<l;d++){const p=c[d];t[d]=p>0?p>=1?255:Math.round(p*255):0}else for(let d=0;d<o;d++){const p=(o-1-d)*a,_=d*a;for(let m=0;m<a;m++){const h=c[p+m];t[_+m]=h>0?h>=1?255:Math.round(h*255):0}}}else{const c=new Uint8Array(l);if(n.readPixels(0,0,i,o,n.RGBA,n.UNSIGNED_BYTE,c),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)t.set(c);else for(let d=0;d<o;d++){const p=(o-1-d)*a;t.set(c.subarray(p,p+a),d*a)}}return l}finally{n.pixelStorei(n.PACK_ALIGNMENT,f||4),n.bindFramebuffer(n.READ_FRAMEBUFFER,s)}})||0,x.layerUploadRgba=(e,t,r,i)=>xe(0,()=>{if(J==="webgpu")return Ae&&Ae.backend&&Ae.backend.layerUploadRgba&&Ae.backend.layerUploadRgba(e|0,t|0,r|0,i)?1:0;const o=t|0,a=r|0;if(!n||(e|0)<=0||o<=0||a<=0||o>16384||a>16384||!i)return 0;const l=o*4,s=l*a;if(i.byteLength<s)return 0;Xo(e|0);let f=tu(e|0,o,a);if(f&&f.isF16)return 0;const c=!!(f&&f.tex&&f.fb&&f.w===o&&f.h===a);if(!c){const S=n.getParameter(n.MAX_TEXTURE_SIZE)|0;if(S<=0||o>S||a>S)return 0}const d=new Uint8Array(s);for(let S=0;S<a;S++){const L=(a-1-S)*l;d.set(i.subarray(L,L+l),S*l)}const p=n.getParameter(n.ACTIVE_TEXTURE),_=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),m=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING),h=n.getParameter(n.UNPACK_ALIGNMENT),v=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),g=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),b=n.getParameter(n.UNPACK_ROW_LENGTH),w=n.getParameter(n.UNPACK_SKIP_ROWS),E=n.getParameter(n.UNPACK_SKIP_PIXELS);n.activeTexture(n.TEXTURE0);const y=n.getParameter(n.TEXTURE_BINDING_2D);let A=!0,R=null,M=null;try{if(!c)for(;n.getError()!==n.NO_ERROR;);if(n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),c?(n.bindTexture(n.TEXTURE_2D,f.tex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,o,a,n.RGBA,n.UNSIGNED_BYTE,d),f.mipmaps&&n.generateMipmap(n.TEXTURE_2D)):(R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,o,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texSubImage2D(n.TEXTURE_2D,0,0,0,o,a,n.RGBA,n.UNSIGNED_BYTE,d),M=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,M),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0),A=!!R&&!!M&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE),!c&&n.getError()!==n.NO_ERROR)for(A=!1;n.getError()!==n.NO_ERROR;);}catch{A=!1}finally{n.pixelStorei(n.UNPACK_ALIGNMENT,h||4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!v),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!g),n.pixelStorei(n.UNPACK_ROW_LENGTH,b|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,w|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,E|0),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,m),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,_)}let F=y;return c||(A?(f&&(Mt(f),Yi(f),F===f.tex&&(F=null),f.fb&&n.deleteFramebuffer(f.fb),f.tex&&n.deleteTexture(f.tex)),f={tex:R,fb:M,w:o,h:a,isF16:!1,f16Oom:!1,topDown:!1},Xe.set(e|0,f)):(M&&n.deleteFramebuffer(M),R&&n.deleteTexture(R))),n.bindTexture(n.TEXTURE_2D,F),n.activeTexture(p),A?(f.gamutP3=at?1:0,f.topDown=!1,Mt(f),ra(Te+(e|0)),Un(Te+(e|0)),pt=!1,1):0})||0;const en=new Map;let qx=1;function X0(e,t=!1){if(!en.size)return;const r=[...en.entries()];en.clear();const i=[];for(const[a,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,i.push(a)));if(!i.length||X||!Re)return;const o=()=>{for(let a=0;a<i.length&&!(X||!Re);a++)Re(Mc,i[a],-1);X||x.requestFrame()};t?queueMicrotask(o):o()}x.layerReadStart=e=>{const t=e|0;if(t<=0||X)return 0;const r=Xe.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const i=r.w|0,o=r.h|0;if(bt()){if(!r.wgpuTex)return 0;const c=qx++,d={layerId:t,layerGen:r.layerGen,deviceGen:Xt,cancelled:!1,notified:!1,data:null,w:i,h:o};return en.set(c,d),Qv(t).then(p=>{if(!(d.cancelled||d.notified||X||en.get(c)!==d)){if(d.deviceGen!==Xt||!p||!p.px){en.delete(c),d.notified=!0,Re&&Re(Mc,c,-1),x.requestFrame();return}d.data=p.px,d.notified=!0,Re&&Re(Mc,c,p.px.byteLength),x.requestFrame()}},()=>{d.cancelled||d.notified||X||en.get(c)!==d||(en.delete(c),d.notified=!0,Re&&Re(Mc,c,-1),x.requestFrame())}),c}if(!r.fb)return 0;const a=qx++,l=new Uint8Array(i*o*4);if(x.layerReadRgba(t,l)!==l.byteLength)return 0;const f={layerId:t,layerGen:0,deviceGen:Xt,cancelled:!1,notified:!1,data:l,w:i,h:o};return en.set(a,f),queueMicrotask(()=>{f.cancelled||f.notified||X||en.get(a)!==f||(f.notified=!0,Re&&Re(Mc,a,l.byteLength),x.requestFrame())}),a},x.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const i=en.get(r);if(!i||i.cancelled||!i.data)return 0;const o=i.data.byteLength;return t.byteLength<o?0:(t.set(i.data),i.data=null,en.delete(r),o)},x.layerReadCancel=e=>{const t=e|0,r=en.get(t);r&&(r.cancelled=!0,r.data=null,en.delete(t))},x.layerReadRgbaAsync=async e=>{if(bt())return Qv(e|0);const t=Xe.get(e|0);if(!t||!t.fb||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return x.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const Cy=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,Uy=`#version 300 es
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
`,Ny=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function Kx(e){if(!n||!e||!e.src)return!1;const t=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(t,Cy),n.compileShader(t),!n.getShaderParameter(t,n.COMPILE_STATUS))return n.deleteShader(t),!1;const r=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(r,Uy+e.src+Ny),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return console.error("invar custom shader compile failed:",n.getShaderInfoLog(r)),n.deleteShader(t),n.deleteShader(r),!1;const i=n.createProgram();return n.attachShader(i,t),n.attachShader(i,r),n.linkProgram(i),n.deleteShader(t),n.deleteShader(r),n.getProgramParameter(i,n.LINK_STATUS)?(e.prog&&n.deleteProgram(e.prog),e.prog=i,e.uRes=n.getUniformLocation(i,"invar_res"),e.uData=n.getUniformLocation(i,"u_data"),e.uFlip=n.getUniformLocation(i,"u_flip"),e.uTex=[n.getUniformLocation(i,"u_tex0"),n.getUniformLocation(i,"u_tex1"),n.getUniformLocation(i,"u_tex2"),n.getUniformLocation(i,"u_tex3")],!0):(console.error("invar custom shader link failed:",n.getProgramInfoLog(i)),n.deleteProgram(i),!1)}function oh(){const e=Ae&&!Ae.lost?Ae.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function ah(e){if(!e)return;n&&e.prog&&n.deleteProgram(e.prog),e.prog=null;const t=oh();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}x.shaderCreate=(e,t,r="")=>xe(0,()=>{if(X||!Z||e<=0||typeof t!="string"||!t)return 0;const i={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(J==="webgpu"||J==="pending"){const o=J==="webgpu"?oh():null;if(i.wgsl&&(J==="pending"||o&&o.shaderCreate(i)))return ah(mi.get(e)),mi.set(e,i),1;if(i.wgpu=null,!Mi("wgpu-custom-shader",J==="webgpu"||gc,!0))return 0}return!n||!Kx(i)?0:(ah(mi.get(e)),mi.set(e,i),1)})||0,x.shaderDestroy=e=>{xe(0,()=>{const t=mi.get(e);t&&(mi.delete(e),ah(t))})},x.shaderRun=(e,t,r,i,o,a,l,s,f)=>xe(0,()=>{if(J==="webgpu"){const E=mi.get(e);if(!E||e<=0||t<=0||r<=0||i<=0)return 0;const y=oh(),A=y&&E.wgsl?y.shaderRun(E,t,r,i,o,a,l,s,f):-1;if(A!==-1)return A?1:0;if(J==="webgpu"&&!Mi("wgpu-custom-shader",!0,!0))return 0}if(J==="pending"||!n||e<=0||t<=0||r<=0||i<=0)return 0;const c=Math.min(4,Math.max(0,s|0)),d=Te+t;for(let E=0;E<c;E++){const y=l[E]|0;if(y===d||y>=Nt)return 0;if(y>=Te){const A=Xo(y-Te);if(!A||!A.tex)return 0}}const p=mi.get(e);if(!p||!p.prog&&!Kx(p))return 0;hi===null&&(hi=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),Xo(t);let _=tu(t,r,i);const m=!_||_.w!==r||_.h!==i||!_.tex||!_.fb,h=!m&&!!_.f16Oom,v=(f&1)!==0&&hi&&!h,g=(f&2)!==0;if(!m&&_.topDown&&_.isF16===v&&!!_.mipmaps===g&&!$0(_,t,!1))return 0;if(m||_.isF16!==v||!!_.mipmaps!==g){const E=g?32-Math.clz32(Math.max(r,i)):1;_&&(Mt(_),Yi(_),_.fb&&n.deleteFramebuffer(_.fb),_.tex&&n.deleteTexture(_.tex));let y=v,A=!1,R=null,M=null;if(y){St(n),R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,E,n.RGBA16F,r,i);let F=!1,S=!1,L;for(;(L=n.getError())!==n.NO_ERROR;)L===n.OUT_OF_MEMORY?F=!0:S=!0;let C=n.FRAMEBUFFER_UNSUPPORTED;if(!F&&!S){for(n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,g?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0);(L=n.getError())!==n.NO_ERROR;)L===n.OUT_OF_MEMORY?F=!0:S=!0;!F&&!S&&(C=n.checkFramebufferStatus(n.FRAMEBUFFER))}if(F||S||C!==n.FRAMEBUFFER_COMPLETE)for(M&&n.deleteFramebuffer(M),R&&n.deleteTexture(R),R=null,M=null,y=!1,F&&!S?A=!0:hi=!1;n.getError()!==n.NO_ERROR;);}if(!R&&(R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,E,n.RGBA8,r,i),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,g?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE))return n.deleteFramebuffer(M),n.deleteTexture(R),n.bindFramebuffer(n.FRAMEBUFFER,null),0;_={tex:R,fb:M,w:r,h:i,isF16:y,mipmaps:g,mips:E,f16Oom:A,topDown:!1},Xe.set(t,_)}Zc||(Zc=n.createVertexArray()),Qm.fill(0);const b=Math.min(64,Math.max(0,a|0));for(let E=0;E<b;E++)Qm[E]=o[E];Jm.fill(0);const w=[Le,Le,Le,Le];for(let E=0;E<c;E++){const y=l[E]|0;if(y<=0)continue;const A=Sa(y);A&&A.tex&&(w[E]=A.tex,y>Te&&!A.topDown&&(Jm[E]=1))}n.bindFramebuffer(n.FRAMEBUFFER,_.fb),n.viewport(0,0,r,i),n.disable(n.SCISSOR_TEST),n.disable(n.BLEND),qt(p.prog),p.uRes&&n.uniform2f(p.uRes,r,i),p.uData&&n.uniform4fv(p.uData,Qm),p.uFlip&&n.uniform4fv(p.uFlip,Jm);for(let E=0;E<4;E++)n.activeTexture(n.TEXTURE0+E),n.bindTexture(n.TEXTURE_2D,w[E]),p.uTex[E]&&n.uniform1i(p.uTex[E],E);n.bindVertexArray(Zc),n.drawArrays(n.TRIANGLES,0,3),g&&(n.bindTexture(n.TEXTURE_2D,_.tex),n.generateMipmap(n.TEXTURE_2D));for(let E=0;E<4;E++)n.activeTexture(n.TEXTURE0+E),n.bindTexture(n.TEXTURE_2D,Le);return n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),qt(null),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),xt=null,Et++,_.gamutP3=void 0,_.topDown=!1,Mt(_),ra(Te+t),Un(Te+t),pt=!1,1})||0;let lh=null,cf=null,uf=null,df=null,pf=null,It=null;function Iy(){if(lh===n&&cf&&uf&&df&&pf)return!0;lh=null,cf=null,uf=null,df=null,pf=null,It=null;const e=`#version 300 es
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
}`,r=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(r,e),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return n.deleteShader(r),!1;const i=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))return n.deleteShader(r),n.deleteShader(i),!1;const o=n.createProgram();return n.attachShader(o,r),n.attachShader(o,i),n.linkProgram(o),n.deleteShader(r),n.deleteShader(i),n.getProgramParameter(o,n.LINK_STATUS)?(cf=o,It={view:n.getUniformLocation(o,"u_view"),sel1:n.getUniformLocation(o,"u_sel1"),sel2:n.getUniformLocation(o,"u_sel2"),tint:n.getUniformLocation(o,"u_tint"),params:n.getUniformLocation(o,"u_params"),flip:n.getUniformLocation(o,"u_flip"),t0:n.getUniformLocation(o,"u_t0"),t1:n.getUniformLocation(o,"u_t1")},uf=n.createVertexArray(),df=n.createBuffer(),pf=n.createBuffer(),lh=n,!0):(n.deleteProgram(o),!1)}function Fa(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}x.meshDrawBatch=(e,t,r,i,o,a,l,s,f,c)=>xe(0,()=>{if(J==="webgpu")return Ae&&Ae.backend&&Ae.backend.meshDrawBatch(e,t,r,i,o,a,l,s,f,c)?1:0;if(!n||e<=0||t<=0||r<=0||a<0||s<0||c<0||a>0&&(!o||o.length<a*4)||s>0&&(!l||l.length<s)||c>0&&(!f||f.length<c*24))return 0;const d=Te+e;for(let m=0;m<c;m++){const h=m*24,v=Fa(f[h]),g=Fa(f[h+1]),b=Fa(f[h+2]),w=Fa(f[h+3]),E=Fa(f[h+4]),y=Fa(f[h+5]),A=Fa(f[h+6]);if(v===null||g===null||b===null||w===null||E===null||y===null||A===null||w===d||E===d||w>=Nt||E>=Nt||y<0||y>6||A<0||A>2||g<3||v<0||g>s-v||b<0||b>=a)return 0;const R=a-b;for(let M=0;M<g;M++){const F=l[v+M];if(F<0||F>=R)return 0}}if(Zt.size)for(let m=0;m<c;m++)ih(f[m*24+3]),ih(f[m*24+4]);if(!Iy())return 0;Xo(e);let p=tu(e,t,r);if(p&&p.isF16)return 0;let _=!1;if(!p||p.w!==t||p.h!==r||!p.tex||!p.fb){_=!0,p&&(Mt(p),Yi(p),p.fb&&n.deleteFramebuffer(p.fb),p.tex&&n.deleteTexture(p.tex));const m=n.createTexture();n.bindTexture(n.TEXTURE_2D,m),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const h=n.createFramebuffer();if(n.bindFramebuffer(n.FRAMEBUFFER,h),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,m,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return n.deleteFramebuffer(h),n.deleteTexture(m),n.bindFramebuffer(n.FRAMEBUFFER,null),0;p={tex:m,fb:h,w:t,h:r,isF16:!1,f16Oom:!1,topDown:!1},Xe.set(e,p)}if(!i&&!_&&p.topDown&&!$0(p,e,!1))return 0;if(n.bindFramebuffer(n.FRAMEBUFFER,p.fb),n.viewport(0,0,t,r),n.disable(n.SCISSOR_TEST),n.disable(n.CULL_FACE),n.colorMask(!0,!0,!0,!0),(i||_)&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),c>0&&a>0&&s>0&&o&&l){n.enable(n.BLEND),qt(cf),n.bindVertexArray(uf),n.bindBuffer(n.ARRAY_BUFFER,df),n.bufferData(n.ARRAY_BUFFER,o.subarray(0,a*4),n.STREAM_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,pf),n.bufferData(n.ELEMENT_ARRAY_BUFFER,l.subarray(0,s),n.STREAM_DRAW),n.enableVertexAttribArray(0),n.enableVertexAttribArray(1),It.t0&&n.uniform1i(It.t0,0),It.t1&&n.uniform1i(It.t1,1);let m=-1,h=-1;for(let v=0;v<c;v++){const g=v*24,b=f[g]|0,w=f[g+1]|0,E=f[g+2]|0;if(w<3||b<0||b+w>s||E<0||E>=a)continue;const y=f[g+3]|0,A=f[g+4]|0;let R=f[g+5]|0;if((R<0||R>6)&&(R=0),R!==m&&(R===0?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA)):R===1?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.DST_COLOR,n.ZERO,n.ZERO,n.ONE)):R===2?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)):(n.colorMask(R===3,R===4,R===5,R===6),n.blendEquationSeparate(n.MAX,n.MAX),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)),m=R),E!==h){const S=E*16;n.vertexAttribPointer(0,2,n.FLOAT,!1,16,S),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,S+8),h=E}It.view&&n.uniform4f(It.view,f[g+8],f[g+9],f[g+10],f[g+11]),It.sel1&&n.uniform4f(It.sel1,f[g+12],f[g+13],f[g+14],f[g+15]),It.sel2&&n.uniform4f(It.sel2,f[g+16],f[g+17],f[g+18],f[g+19]),It.tint&&n.uniform4f(It.tint,f[g+20],f[g+21],f[g+22],f[g+7]),It.params&&n.uniform4f(It.params,f[g+6],y>0?1:0,0,0);const M=y>0?Sa(y):null,F=A>0?Sa(A):null;It.flip&&n.uniform2f(It.flip,y>Te&&y<Nt&&!(M&&M.topDown)?1:0,A>Te&&A<Nt&&!(F&&F.topDown)?1:0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,M&&M.tex?M.tex:Le),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,F&&F.tex?F.tex:Le),n.drawElements(n.TRIANGLES,w,n.UNSIGNED_INT,b*4)}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Le),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,Le),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),qt(null)}return n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),p.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Le)),xt=null,Et++,p.gamutP3=void 0,p.topDown=!1,Mt(p),ra(Te+e),Un(Te+e),pt=!1,1})||0;const Hx=[4,8,12,16,4];function Vx(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength),r=e.byteLength;let i=0;return{get pos(){return i},len:r,i32(){if(i+4>r)return null;const o=t.getInt32(i,!0);return i+=4,o},f32(){if(i+4>r)return null;const o=t.getFloat32(i,!0);return i+=4,o},bool(){const o=this.i32();return o===0||o===1?o===1:null},str(){const o=this.i32();if(o===null||o<0||o>r-i)return null;const a=o===0?"":fp(e.subarray(i,i+o));return i+=o,a}}}function sh(e){if(!e||!(e.byteLength>0))return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),r=Vx(t),i=r.str(),o=r.str(),a=r.str(),l=r.str(),s=r.str();if(i===null||o===null||a===null||l===null||s===null)return null;const f=r.i32();if(f===null||f<0||f>Xn)return null;const c=[];let d=0;for(let ae=0;ae<f;ae++){const le=r.i32(),pe=r.str();if(le===null||le<0||le>=Xn||d&1<<le||pe===null)return null;d|=1<<le,c.push({slot:le,name:pe})}const p=r.i32();if(p===null||p<0||p>Xn)return null;const _=[];let m=0;for(let ae=0;ae<p;ae++){const le=r.i32(),pe=r.i32(),ne=r.str();if(le===null||le<0||le>=Xn||pe===null||pe<0||pe>=Xn||m&1<<le||ne===null)return null;m|=1<<le,_.push({texSlot:le,sampSlot:pe,name:ne})}const h=r.i32(),v=r.i32();if(h===null||h<0||v===null||v<0||v>Xn)return null;const g=[];let b=0;for(let ae=0;ae<v;ae++){const le=r.i32(),pe=r.i32(),ne=r.i32();if(le===null||le<0||le>=Xn||b&1<<le||pe===null||pe<0||pe>4||ne===null||ne<0)return null;b|=1<<le,g.push({location:le,format:pe,offset:ne})}const w=r.i32(),E=r.bool(),y=r.i32(),A=r.i32(),R=r.i32(),M=r.i32(),F=r.bool(),S=r.bool(),L=r.i32(),C=r.bool(),H=r.i32(),D=r.i32(),W=r.i32(),O=r.i32(),I=r.i32(),N=r.i32();if(w===null||w!==0&&w!==3&&w!==5&&w!==7||E===null||y!==1&&y!==4||w===5&&(!E||y!==1)||A===null||A<0||A>2||R===null||R<0||R>2||M===null||M<0||M>1||F===null||S===null||L===null||L<0||L>8||C===null||H===null||D===null||W===null||O===null||I===null||N===null||H<0||H>9||D<0||D>9||W<0||W>4||O<0||O>9||I<0||I>9||N<0||N>4)return null;let B=!1,z=0,q=0,Y=[{stride:h,stepMode:0,attrs:g.slice()}],fe="",de="",he="",ve="",Ee="",ie="";if(r.pos<r.len){const ae=r.bool(),le=r.f32(),pe=r.f32(),ne=r.i32();if(ae===null||le===null||!Number.isFinite(le)||pe===null||!Number.isFinite(pe)||ne===null||ne<1||ne>Px)return null;B=ae,z=le,q=pe,Y=[];for(let ee=0;ee<ne;ee++){const ye=r.i32(),Ce=r.i32();if(ye===null||ye<0||Ce!==0&&Ce!==1)return null;Y.push({stride:ye,stepMode:Ce,attrs:[]})}for(let ee=0;ee<v;ee++){const ye=r.i32();if(ye===null||ye<0||ye>=ne)return null;Y[ye].attrs.push(g[ee])}}for(let ae=0;ae<Y.length;ae++){const le=Y[ae];for(let pe=0;pe<le.attrs.length;pe++){const ne=le.attrs[pe],ee=Hx[ne.format];if(ne.offset+ee>le.stride)return null}}return r.pos<r.len&&(fe=r.str(),de=r.str(),he=r.str(),fe===null||de===null||he===null)||r.pos<r.len&&(ve=r.str(),Ee=r.str(),ie=r.str(),ve===null||Ee===null||ie===null)||r.pos!==r.len?null:{glslVs:i,glslFs:o,mslSrc:a,mslVs:l,mslFs:s,hlslSrc:fe,hlslVs:de,hlslFs:he,wgslSrc:ve,wgslVs:Ee,wgslFs:ie,uniformBlocks:c,textureBindings:_,streams:Y,attrs:g,colorFormat:w,hasDepth:E,sampleCount:y,topology:A,cullMode:R,frontFace:M,depthTest:F,depthWrite:S,depthCompare:L,blendEnabled:C,srcRgb:H,dstRgb:D,opRgb:W,srcAlpha:O,dstAlpha:I,opAlpha:N,polygonOffsetEnabled:B,polygonOffsetFactor:z,polygonOffsetUnits:q}}function Yx(e,t){if(!t||t.byteLength<4||t.byteLength>jm)return null;const r=e?e.length|0:0;if(r<0||r>Ry)return null;const i=t instanceof Uint8Array?t:new Uint8Array(t.buffer||t,t.byteOffset||0,t.byteLength),o=new DataView(i.buffer,i.byteOffset,i.byteLength),a=i.byteLength;if(o.getInt32(0,!0)!==r)return null;if(r===0)return a===4?[]:null;const s=new Set;for(let d=0;d<r;d++){const p=e[d]|0;if(p<=0||s.has(p))return null;s.add(p)}let f=4;const c=[];for(let d=0;d<r;d++){if(f+4>a)return null;const p=o.getInt32(f,!0);if(f+=4,p<=0||p>a-f)return null;const _=sh(i.subarray(f,f+p));if(!_)return null;c.push(_),f+=p}return f===a?c:null}function jx(e,t,r,i,o,a,l,s){if(!e||!(e.byteLength>0)||t<=0||r<=0||i<=0||a!==1&&a!==4||s&&(a!==1||!o))return null;const f=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),c=Vx(f),d=c.i32();if(d!==0&&d!==1)return null;const p=[c.f32(),c.f32(),c.f32(),c.f32()];for(let M=0;M<4;M++)if(p[M]===null||!Number.isFinite(p[M]))return null;const _=c.i32(),m=c.f32();if(_!==0&&_!==1||m===null||!Number.isFinite(m)||m<0||m>1||s&&d!==0||a===4&&d!==1||o&&_!==1)return null;const h=c.i32(),v=c.i32(),g=c.i32(),b=c.i32();if(h===null||v===null||g===null||b===null||h<0||v<0||g<=0||b<=0||h>t-g||v>r-b)return null;const w=c.i32();if(w===null||w<0||w>yy||w*60>c.len-c.pos)return null;const E=Te+i,y=Nt+i,A=(l&Vm)!==0,R=[];for(let M=0;M<w;M++){const F=c.i32(),S=c.i32();if(F===null||F<=0||S===null||S<1||S>Px)return null;const L=[];for(let ae=0;ae<S;ae++){const le=c.i32();if(le===null||le<=0)return null;L.push(le)}const C=c.i32(),H=c.i32(),D=c.i32(),W=c.i32(),O=c.i32();if(C===null||C<0||H!==0&&H!==1||D===null||D<0||W===null||W<0||O===null||O<0||O>Ty)return null;const I=c.i32();if(I===null||I<0||I>Xn)return null;const N=[];let B=0;for(let ae=0;ae<I;ae++){const le=c.i32(),pe=c.i32();if(le===null||le<0||le>=Xn||B&1<<le||pe===null||pe<=0)return null;B|=1<<le,N.push({slot:le,bufId:pe})}const z=c.i32();if(z===null||z<0||z>Xn)return null;const q=[];let Y=0;const fe=new Map;for(let ae=0;ae<z;ae++){const le=c.i32(),pe=c.i32(),ne=c.i32(),ee=c.i32();if(le===null||le<0||le>=Xn||pe===null||pe<0||pe>=Xn||Y&1<<le||ne===null||ne<=0||ee===null||ee<=0||fe.has(pe)&&fe.get(pe)!==ee||ne===E||ne===y||ne===Nt||ne===Ma||ne>=Ma+I0+1||ne>Nt&&ne<Ma&&!A)return null;Y|=1<<le,fe.set(pe,ee),q.push({tslot:le,sslot:pe,tid:ne,sid:ee})}const de=c.i32(),he=c.i32(),ve=c.i32(),Ee=c.i32(),ie=c.i32();if(de!==0&&de!==1||he===null||ve===null||Ee===null||ie===null||de===1&&(Ee<0||ie<0))return null;R.push({pipeId:F,vbIds:L,ibId:C,ibU32:H===1,count:D,first:W,instCount:O,uniforms:N,textures:q,hasSc:de===1,sx:he,sy:ve,sw:Ee,sh:ie})}return c.pos!==c.len?null:{hasCc:d===1,cc:p,hasCd:_===1,cd:m,vx:h,vy:v,vw:g,vh:b,draws:R}}function fh(e){switch(e|0){case 0:return{bpp:4,wgpu:"rgba8unorm",kind:"u8"};case 1:return{bpp:4,wgpu:"rgba8unorm-srgb",kind:"srgb"};case 2:return{bpp:4,wgpu:"rg16float",kind:"f16x2"};case 3:return{bpp:8,wgpu:"rgba16float",kind:"f16x4"};case 6:return{bpp:16,wgpu:"rgba32float",kind:"f32x4"};default:return null}}function $x(e,t,r,i,o,a,l){if(!Number.isInteger(e)||e<=0||e>I0||!Number.isInteger(t)||!Number.isInteger(r)||t<=0||r<=0||l>0&&(t>l||r>l))return null;const s=fh(i);if(!s)return null;const f=!!o;if(i===6&&f||!a||!(a.byteLength>0))return null;const c=t*r*s.bpp;if(!Number.isSafeInteger(c)||c!==a.byteLength)return null;const d=a instanceof Uint8Array?a:new Uint8Array(a.buffer||a,a.byteOffset||0,a.byteLength);return{info:s,wantMips:f,u8:d}}const ch=new Float32Array(1),Qx=new Uint32Array(ch.buffer);function W0(e){return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function By(e){return e<=0?0:e>=1?1:e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055}function uh(e){const t=e*255+.5;return t<=0?0:t>=255?255:t|0}function q0(e){const t=(e&32768)<<16;let r=e>>10&31,i=e&1023,o;if(r===0)if(i===0)o=t;else{for(r=113;(i&1024)===0;)i<<=1,r--;i&=1023,o=t|r<<23|i<<13}else r===31?o=t|2139095040|i<<13:o=t|r+112<<23|i<<13;return Qx[0]=o>>>0,ch[0]}function Oy(e){ch[0]=e;const t=Qx[0],r=t>>>16&32768,i=(t>>>23&255)-127+15,o=t&8388607;if(i<=0){if(i<-10)return r;const s=o|8388608,f=14-i;let c=s>>>f;const d=s&(1<<f)-1,p=1<<f-1;return(d>p||d===p&&c&1)&&c++,r|c}if(i>=31)return i===143&&o!==0?r|32256:r|31744;let a=r|i<<10|o>>>13;const l=o&8191;return(l>4096||l===4096&&a&1)&&a++,a}function Gy(e,t,r,i,o,a){const l=fh(e);if(!l||e===6)return null;const s=l.bpp,f=new Uint8Array(o*a*s),c=e===2||e===3?new DataView(t.buffer,t.byteOffset,t.byteLength):null,d=e===2||e===3?new DataView(f.buffer,f.byteOffset,f.byteLength):null;for(let p=0;p<a;p++){const _=Math.min(p*2,i-1),m=Math.min(_+1,i-1);for(let h=0;h<o;h++){const v=Math.min(h*2,r-1),g=Math.min(v+1,r-1),b=(_*r+v)*s,w=(_*r+g)*s,E=(m*r+v)*s,y=(m*r+g)*s,A=(p*o+h)*s;if(e===0)for(let R=0;R<4;R++)f[A+R]=uh((t[b+R]+t[w+R]+t[E+R]+t[y+R])*(.25/255));else if(e===1){for(let R=0;R<3;R++){const M=(W0(t[b+R]/255)+W0(t[w+R]/255)+W0(t[E+R]/255)+W0(t[y+R]/255))*.25;f[A+R]=uh(By(M))}f[A+3]=uh((t[b+3]+t[w+3]+t[E+3]+t[y+3])*(.25/255))}else{const R=e===2?2:4;for(let M=0;M<R;M++){const F=(q0(c.getUint16(b+M*2,!0))+q0(c.getUint16(w+M*2,!0))+q0(c.getUint16(E+M*2,!0))+q0(c.getUint16(y+M*2,!0)))*.25;d.setUint16(A+M*2,Oy(F),!0)}}}}return f}function Jx(e,t,r,i,o){const a=[{w:t,h:r,data:i}];if(!o||t<=1&&r<=1)return a;let l=t,s=r,f=i;for(;l>1||s>1;){const c=l>1?l>>1:1,d=s>1?s>>1:1,p=Gy(e,f,l,s,c,d);if(!p)return null;a.push({w:c,h:d,data:p}),f=p,l=c,s=d}return a}let Wo=null,mf=0,dh=0,K0=0,ru=0,Zx=0,nu=null,Bl=null,Ol=null,Hi=null;const Vi=new Map,Gl=new Map,gi=new Map,ka=[],zl=new Map;function eb(){return x.env("INVAR_GPU3D_DEBUG")==="1"}const zy=60,Da=new Set;function hf(){ka.length=0,Vi.clear(),Gl.clear(),gi.clear(),zl.clear(),Wo=null,mf=0,dh=0,K0=0,ru=0,Zx=0,nu=null,Bl=null,Ol=null,Hi=null}function Mt(e){if(!e||!e.gpu3dGl)return;const t=e.gpu3dGl;e.gpu3dGl=null,n&&n===Wo&&!(n.isContextLost&&n.isContextLost())&&(t.passFb&&n.deleteFramebuffer(t.passFb),t.depthFb&&n.deleteFramebuffer(t.depthFb),t.resolvedDepthFb&&n.deleteFramebuffer(t.resolvedDepthFb),t.msaaColorRb&&n.deleteRenderbuffer(t.msaaColorRb),t.msaaDepthRb&&n.deleteRenderbuffer(t.msaaDepthRb),t.depthTex&&n.deleteTexture(t.depthTex),t.resolvedDepthTex&&n.deleteTexture(t.resolvedDepthTex))}function Yi(e){if(Da.delete(e),!e||!e.flip)return;const t=e.flip;e.flip=null,n&&!(n.isContextLost&&n.isContextLost())&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex))}function Xy(){const e=n&&n===Wo&&!(n.isContextLost&&n.isContextLost());for(const t of Xe.values())Mt(t),Yi(t);if(e){for(const t of Vi.values())t.buf&&n.deleteBuffer(t.buf);for(const t of Gl.values())t.samp&&n.deleteSampler(t.samp);for(const t of gi.values())La(t),t.was&&La(t.was);for(const t of zl.values())t.tex&&n.deleteTexture(t.tex);Hi&&n.deleteVertexArray(Hi)}hf()}function _i(){return!n||n.isContextLost&&n.isContextLost()?(hf(),!1):(Wo!==n&&(hf(),Wo=n,mf=n.getParameter(n.MAX_SAMPLES)|0,dh=n.getParameter(n.MAX_TEXTURE_SIZE)|0,K0=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS)|0,ru=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS)|0,Zx=n.getParameter(n.MAX_VERTEX_ATTRIBS)|0,hi===null&&(hi=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),Ol=n.DEPTH_COMPONENT32F),!0)}function tb(){if(!_i())return!1;if(nu!==null)return nu;if(!hi||mf<4)return nu=!1,!1;let e=!1;const t=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),r=n.getParameter(n.RENDERBUFFER_BINDING);let i=null,o=null;try{St(n);const a=n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES);for(a&&a.length>0&&a[0]>=4&&(i=n.createRenderbuffer(),o=n.createFramebuffer(),n.bindRenderbuffer(n.RENDERBUFFER,i),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,n.RGBA16F,2,2),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,o),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,i),e=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{o&&n.deleteFramebuffer(o),i&&n.deleteRenderbuffer(i),n.bindRenderbuffer(n.RENDERBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t)}return nu=e,e}function rb(){if(!_i())return!1;if(Bl!==null)return Bl;if(mf<4)return Bl=!1,!1;let e=!1;const t=n.getParameter(n.READ_FRAMEBUFFER_BINDING),r=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),i=n.getParameter(n.RENDERBUFFER_BINDING),o=n.getParameter(n.ACTIVE_TEXTURE);n.activeTexture(n.TEXTURE0);const a=n.getParameter(n.TEXTURE_BINDING_2D);let l=null,s=null,f=null,c=null;try{for(St(n),l=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,l),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,Ol,2,2),s=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,s),n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,l),f=n.createTexture(),n.bindTexture(n.TEXTURE_2D,f),n.texStorage2D(n.TEXTURE_2D,1,Ol,2,2),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),c=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,f,0),n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.blitFramebuffer(0,0,2,2,0,0,2,2,n.DEPTH_BUFFER_BIT,n.NEAREST),e=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{s&&n.deleteFramebuffer(s),c&&n.deleteFramebuffer(c),l&&n.deleteRenderbuffer(l),f&&n.deleteTexture(f),n.bindTexture(n.TEXTURE_2D,a),n.activeTexture(o),n.bindRenderbuffer(n.RENDERBUFFER,i),n.bindFramebuffer(n.READ_FRAMEBUFFER,t),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,r)}return Bl=e,e}function ph(){if(!_i())return 0;let e=Sx|Vm;return mf>=4&&(e|=qm),hi&&(e|=Km),tb()&&(e|=Hm),rb()&&(e|=Fx),e}function Wy(e){return e===1||e===2?n.ELEMENT_ARRAY_BUFFER:e===3?n.UNIFORM_BUFFER:n.ARRAY_BUFFER}function nb(e){return e===1?2:e===2?4:0}function ib(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function Xl(e,t,r,i){let o=-1;const a=r+i;if(t===2)for(let l=r;l<a;l++){const s=l*2,f=e[s]|e[s+1]<<8;f!==65535&&f>o&&(o=f)}else for(let l=r;l<a;l++){const s=l*4,f=(e[s]|e[s+1]<<8|e[s+2]<<16|e[s+3]<<24)>>>0;f!==4294967295&&f>o&&(o=f)}return o}function qy(e,t,r,i){const o=e.sliceMaxCache;if(!o)return Xl(e.shadow,t,r,i);const a=r+":"+i,l=o.get(a);if(l!==void 0)return l.max;const s=Xl(e.shadow,t,r,i);return o.size>=256&&o.clear(),o.set(a,{first:r,end:r+i,max:s}),s}function Ky(e,t,r){if(!_i()||e<=0||t<0||t>3||!r||r.byteLength<=0||r.byteLength>jm)return 0;const i=nb(t),o=Wy(t),a=i?ib(r).slice():null,l=a||r,s=n.getParameter(o===n.ARRAY_BUFFER?n.ARRAY_BUFFER_BINDING:o===n.ELEMENT_ARRAY_BUFFER?n.ELEMENT_ARRAY_BUFFER_BINDING:n.UNIFORM_BUFFER_BINDING),f=n.createBuffer();if(!f)return 0;let c=!0;try{St(n),n.bindBuffer(o,f),n.bufferData(o,l,n.DYNAMIC_DRAW),n.getError()!==n.NO_ERROR&&(c=!1)}catch{c=!1}finally{n.bindBuffer(o,s)}if(!c)return n.deleteBuffer(f),0;const d=Vi.get(e);return d&&d.buf&&n.deleteBuffer(d.buf),Vi.set(e,{buf:f,usage:t,target:o,byteLen:l.byteLength,shadow:a,maxIndex:i?Xl(a,i,0,Math.floor(a.byteLength/i)):0,sliceMaxCache:i?new Map:null}),1}function Hy(e,t,r){if(!_i()||e<=0||t<0||!r||r.byteLength<=0)return 0;const i=Vi.get(e);if(!i||!i.buf||t>i.byteLen||r.byteLength>i.byteLen-t)return 0;const o=nb(i.usage),a=o?ib(r).slice():null,l=a||r,s=eb();try{if(s&&St(n),i.target===n.ELEMENT_ARRAY_BUFFER&&n.bindVertexArray(null),n.bindBuffer(i.target,i.buf),n.bufferSubData(i.target,t,l),s){const f=n.getError();if(f!==n.NO_ERROR){for(x.log("invar webgl2 gpu3d GL error at bufferUpdate: 0x"+f.toString(16));n.getError()!==n.NO_ERROR;);return 0}}if(o){const f=Math.floor(i.byteLen/o);if(t===0&&a.byteLength===i.byteLen)i.shadow.set(a,0),i.maxIndex=Xl(i.shadow,o,0,f),i.sliceMaxCache&&i.sliceMaxCache.clear();else{const c=Math.floor(t/o),d=Math.min(f,Math.ceil((t+a.byteLength)/o));if(d>c){const p=i.maxIndex,_=Xl(i.shadow,o,c,d-c);i.shadow.set(a,t);const m=Xl(i.shadow,o,c,d-c);if(m>=p?i.maxIndex=m:_===p&&(i.maxIndex=Xl(i.shadow,o,0,f)),i.sliceMaxCache&&i.sliceMaxCache.size>0)for(const[h,v]of i.sliceMaxCache)v.first<d&&c<v.end&&i.sliceMaxCache.delete(h)}else i.shadow.set(a,t)}}return 1}catch{return 0}finally{n.bindBuffer(i.target,null)}}function Vy(e){const t=Vi.get(e);t&&(Vi.delete(e),n&&n===Wo&&!(n.isContextLost&&n.isContextLost())&&t.buf&&n.deleteBuffer(t.buf))}function ob(e){return e===1?n.REPEAT:e===2?n.MIRRORED_REPEAT:n.CLAMP_TO_EDGE}function ab(e,t){return t?e===0||e===3||e===5?n.NEAREST:n.LINEAR:e===0?n.NEAREST:e===1?n.LINEAR:e===2?n.LINEAR_MIPMAP_LINEAR:e===3?n.NEAREST_MIPMAP_NEAREST:e===4?n.LINEAR_MIPMAP_NEAREST:n.NEAREST_MIPMAP_LINEAR}function lb(e){return e===1?n.NEVER:e===2?n.LESS:e===3?n.EQUAL:e===4?n.LEQUAL:e===5?n.GREATER:e===6?n.NOTEQUAL:e===7?n.GEQUAL:n.ALWAYS}function H0(e){return e===0?n.ZERO:e===1?n.ONE:e===2?n.SRC_COLOR:e===3?n.ONE_MINUS_SRC_COLOR:e===4?n.SRC_ALPHA:e===5?n.ONE_MINUS_SRC_ALPHA:e===6?n.DST_COLOR:e===7?n.ONE_MINUS_DST_COLOR:e===8?n.DST_ALPHA:n.ONE_MINUS_DST_ALPHA}function sb(e){return e===1?n.FUNC_SUBTRACT:e===2?n.FUNC_REVERSE_SUBTRACT:e===3?n.MIN:e===4?n.MAX:n.FUNC_ADD}function Yy(e,t,r,i,o,a){if(!_i()||e<=0||t<0||t>2||r<0||r>2||i<0||i>5||o<0||o>5||a<0||a>8)return 0;const l=n.createSampler();if(!l)return 0;n.samplerParameteri(l,n.TEXTURE_WRAP_S,ob(t)),n.samplerParameteri(l,n.TEXTURE_WRAP_T,ob(r)),n.samplerParameteri(l,n.TEXTURE_MAG_FILTER,ab(i,!0)),n.samplerParameteri(l,n.TEXTURE_MIN_FILTER,ab(o,!1)),a!==0?(n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.samplerParameteri(l,n.TEXTURE_COMPARE_FUNC,lb(a))):n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.NONE);const s=Gl.get(e);s&&s.samp&&n.deleteSampler(s.samp);const f=(i===0||i===3||i===5)&&(o===0||o===3);return Gl.set(e,{samp:l,compare:a!==0,minFilter:o,nearest:f}),1}function jy(e){const t=Gl.get(e);t&&(Gl.delete(e),n&&n===Wo&&!(n.isContextLost&&n.isContextLost())&&t.samp&&n.deleteSampler(t.samp))}function $y(){return ph()!==0?"webgl2":""}function Qy(e,t){if(e===2||e===3){if((t.byteOffset&1)===0)return new Uint16Array(t.buffer,t.byteOffset,t.byteLength>>1);const r=t.slice();return new Uint16Array(r.buffer,0,r.byteLength>>1)}if(e===6){if((t.byteOffset&3)===0)return new Float32Array(t.buffer,t.byteOffset,t.byteLength>>2);const r=t.slice();return new Float32Array(r.buffer,0,r.byteLength>>2)}return t}function Jy(e,t,r,i,o,a){if(!_i())return 0;const l=$x(e,t,r,i,o,a,Tf(n));if(!l)return 0;const s=Jx(i,t,r,l.u8,l.wantMips);if(!s)return 0;const f=i===0?n.RGBA8:i===1?n.SRGB8_ALPHA8:i===2?n.RG16F:i===3?n.RGBA16F:n.RGBA32F,c=i===2?n.RG:n.RGBA,d=i===2||i===3?n.HALF_FLOAT:i===6?n.FLOAT:n.UNSIGNED_BYTE,p=n.getParameter(n.ACTIVE_TEXTURE),_=n.getParameter(n.TEXTURE_BINDING_2D),m=n.getParameter(n.UNPACK_ALIGNMENT),h=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),v=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),g=n.getParameter(n.UNPACK_COLORSPACE_CONVERSION_WEBGL),b=n.getParameter(n.UNPACK_ROW_LENGTH),w=n.getParameter(n.UNPACK_SKIP_ROWS),E=n.getParameter(n.UNPACK_SKIP_PIXELS),y=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING);let A=null;try{if(St(n),A=n.createTexture(),!A)return 0;n.bindTexture(n.TEXTURE_2D,A),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.texStorage2D(n.TEXTURE_2D,s.length,f,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_BASE_LEVEL,0),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAX_LEVEL,s.length-1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,i===6?n.NEAREST:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,i===6?n.NEAREST:s.length>1?n.LINEAR_MIPMAP_LINEAR:n.LINEAR);for(let M=0;M<s.length;M++){const F=s[M];n.texSubImage2D(n.TEXTURE_2D,M,0,0,F.w,F.h,c,d,Qy(i,F.data))}if(n.getError()!==n.NO_ERROR){for(;n.getError()!==n.NO_ERROR;);return n.deleteTexture(A),0}}catch{for(A&&n.deleteTexture(A);n.getError()!==n.NO_ERROR;);return 0}finally{n.bindBuffer(n.PIXEL_UNPACK_BUFFER,y),n.pixelStorei(n.UNPACK_ALIGNMENT,m),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!h),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!v),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,g),n.pixelStorei(n.UNPACK_ROW_LENGTH,b|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,w|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,E|0),n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,_)}const R=zl.get(e);return R&&R.tex&&n.deleteTexture(R.tex),zl.set(e,{tex:A,w:t,h:r,fmt:i,levels:s.length}),1}function Zy(e){const t=zl.get(e);t&&(zl.delete(e),n&&n===Wo&&!(n.isContextLost&&n.isContextLost())&&t.tex&&n.deleteTexture(t.tex))}function eT(e,t){let r=0;const i=e.length;for(;r<i;){const f=e.charCodeAt(r);if(f===32||f===9||f===13||f===10)r++;else break}if(!e.startsWith("#version",r))return console.error("invar gpu3d "+t+": GLSL source must start with `#version 300 es`"),null;let o=r+8,a=-1,l=!1;for(;o<i;)if(e.charCodeAt(o)===47&&o+1<i&&e.charCodeAt(o+1)===42){const f=e.indexOf("*/",o+2);if(f===-1)return console.error("invar gpu3d "+t+": unterminated block comment after #version"),null;const c=e.indexOf(`
`,o);c!==-1&&c<f&&(l=!0),o=f+2}else if(e.charCodeAt(o)===47&&o+1<i&&e.charCodeAt(o+1)===47)for(;o<i&&e.charCodeAt(o)!==10;)o++;else if(e.charCodeAt(o)===10){a=o+1;break}else if(l){const f=e.charCodeAt(o);if(f!==32&&f!==9&&f!==13){a=o;break}o++}else o++;if(a===-1)return console.error("invar gpu3d "+t+": no code after the #version line"),null;let s=1;for(let f=0;f<a;f++)e.charCodeAt(f)===10&&s++;return{at:a,line:s}}function fb(e,t,r,i){const o=eT(e,t);if(!o)return null;const a=o.at>0&&e.charCodeAt(o.at-1)===10?"":`
`;return e.slice(0,o.at)+a+r+"#line "+o.line+`
`+e.slice(o.at)+i}function tT(e){return fb(e,"vertex shader",`#define main pion_gpu_user_main
`,`
#undef main
void main() {
  pion_gpu_user_main();
  gl_Position.y = -gl_Position.y;
}
`)}function rT(e){return e.includes("gl_PointCoord")?fb(e,"fragment shader",`#define gl_PointCoord vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y)
`,""):e}function nT(e){const t=e.colorFormat===5;if(!e.glslVs||!e.glslFs&&!t||t&&(!e.hasDepth||e.sampleCount!==1)||e.colorFormat===3&&!hi||e.sampleCount===4&&mf<4||e.colorFormat===3&&e.sampleCount===4&&!tb())return null;const r=tT(e.glslVs);if(!r)return null;const i=e.glslFs||`#version 300 es
precision highp float;
void main() {}
`,o=rT(i);return o?{prog:null,desc:e,job:null,was:null,src:[r,o],shaders:null,fence:null,since:0,step:V0}:null}function cb(e){e.shaders=[n.VERTEX_SHADER,n.FRAGMENT_SHADER].map((t,r)=>{const i=n.createShader(t);return n.shaderSource(i,e.src[r]),n.compileShader(i),i}),e.src=null,e.prog=n.createProgram();for(const t of e.shaders)n.attachShader(e.prog,t);n.linkProgram(e.prog)}function La(e){if(e.shaders)for(const t of e.shaders)n.deleteShader(t);e.prog&&n.deleteProgram(e.prog),e.fence&&ii(e.fence,!0),e.shaders=e.prog=e.fence=null,e.step=gh}function ub(e){const{prog:t,desc:r,shaders:i}=e;if(!n.getProgramParameter(t,n.LINK_STATUS)){const o=i.findIndex(a=>!n.getShaderParameter(a,n.COMPILE_STATUS));return o>=0?console.error("invar gpu3d GLSL "+(o?"FS":"VS")+" compile failed:",n.getShaderInfoLog(i[o])):console.error("invar gpu3d GLSL link failed:",n.getProgramInfoLog(t)),La(e),!1}for(const o of i)n.deleteShader(o);e.shaders=null;for(let o=0;o<r.uniformBlocks.length;o++){const a=r.uniformBlocks[o];if(!a.name)continue;const l=n.getUniformBlockIndex(t,a.name);l!==n.INVALID_INDEX&&n.uniformBlockBinding(t,l,a.slot)}qt(t);for(let o=0;o<r.textureBindings.length;o++){const a=r.textureBindings[o];if(!a.name)continue;const l=n.getUniformLocation(t,a.name);l&&n.uniform1i(l,a.texSlot)}return xt=null,Et++,oT(e),!0}function iT(e){switch(e){case n.FLOAT_MAT2:case n.FLOAT_MAT2x3:case n.FLOAT_MAT2x4:return 2;case n.FLOAT_MAT3:case n.FLOAT_MAT3x2:case n.FLOAT_MAT3x4:return 3;case n.FLOAT_MAT4:case n.FLOAT_MAT4x2:case n.FLOAT_MAT4x3:return 4;default:return 1}}function oT(e){const t=e.desc,r=new Map,i=n.getProgramParameter(e.prog,n.ACTIVE_UNIFORM_BLOCKS)|0;for(let f=0;f<i;f++){const c=n.getActiveUniformBlockParameter(e.prog,f,n.UNIFORM_BLOCK_BINDING)|0,d=n.getActiveUniformBlockParameter(e.prog,f,n.UNIFORM_BLOCK_DATA_SIZE)|0,p=r.get(c);(p===void 0||d>p)&&r.set(c,d>0?d:0)}const o=new Set,a=n.getProgramParameter(e.prog,n.ACTIVE_ATTRIBUTES)|0;for(let f=0;f<a;f++){const c=n.getActiveAttrib(e.prog,f);if(!c||!c.name||c.name.startsWith("gl_"))continue;const d=n.getAttribLocation(e.prog,c.name);if(d<0)continue;const p=(c.size>0?c.size:1)*iT(c.type);for(let _=0;_<p;_++)o.add(d+_)}const l=[];for(let f=0;f<t.streams.length;f++){const c=t.streams[f];let d=0;for(let p=0;p<c.attrs.length;p++){const _=c.attrs[p];if(!o.has(_.location))continue;const m=_.offset+Hx[_.format];m>d&&(d=m)}l.push({stride:c.stride,stepMode:c.stepMode,activeMaxEnd:d})}e.samplers=[],e.warms=!/\b([iu]sampler|sampler(?!2D\b|2DShadow\b))/.test(t.glslVs+t.glslFs);const s=t.textureBindings.length?n.getProgramParameter(e.prog,n.ACTIVE_UNIFORMS)|0:0;for(let f=0;f<s;f++){const{name:c,type:d}=n.getActiveUniform(e.prog,f),p=t.textureBindings.find(_=>_.name===c);p&&e.samplers.push({texSlot:p.texSlot,shadow:d===n.SAMPLER_2D_SHADOW})}e.uboMinSizes=r,e.streamChecks=l,e.drawSigs=new Set,e.loggedSigFails=new Set}const V0=0,mh=1,hh=2,gh=3,aT=4,lT=100;let Y0=null;const sT=()=>nt<0&&!globalThis.__mbrender&&Is();function db(e,t){for(const a of e)if(_h(a|0)===0)return 0;const r=[];for(const a of t){const l=nT(a);if(!l)return 0;r.push(l)}const i=sT();if(!i){for(let a=0;a<r.length;a++)if(cb(r[a]),!ub(r[a])){for(let l=0;l<a;l++)La(r[l]);return 0}}const o={ids:Array.from(e,a=>a|0),pipes:r};for(let a=0;a<r.length;a++)r[a].job=o,r[a].was=gi.get(o.ids[a])||null,gi.set(o.ids[a],r[a]);return i?(ka.push(o),Y0||mb()):pb(o,!1),1}function pb(e,t){e.pipes.forEach((r,i)=>{const{was:o}=r;if(r.job=r.was=null,!t){o&&La(o);return}La(r),gi.get(e.ids[i])===r&&(o?gi.set(e.ids[i],o):gi.delete(e.ids[i]))})}function mb(){if(!ka.length||!_i())return;const e=performance.now(),t=br();let r=!1,i=!1,o=!1;const a=()=>!r||performance.now()-e<aT,l=t?ka.slice():ka.slice(0,1),s=d=>e-d.since>tm,f=d=>l.some(p=>p.pipes.some(_=>_.step===d&&(d===V0||!vl(_.fence)&&!s(_))));let c=f(hh)||!t&&(f(V0)||f(mh));for(const d of l){let p=0,_=!1;for(const m of d.pipes){if(m.step===V0&&a()&&(t||!i))cb(m),t||(m.fence=bl()),m.since=e,m.step=mh,r=i=!0;else if(m.step===mh&&!c&&a()&&(!t||n.getProgramParameter(m.prog,ws.COMPLETION_STATUS_KHR)||s(m))){if(m.fence&&ii(m.fence,!0),m.fence=null,r=!0,!ub(m)){_=!0;break}c=!0,m.warms&&fT(m),m.fence=bl(),m.since=e,m.step=hh}else m.step===hh&&(vl(m.fence)||s(m))&&(ii(m.fence,!0),m.fence=null,m.step=gh);m.step!==gh&&p++}p&&!_||(ka.splice(ka.indexOf(d),1),pb(d,_),o=!0)}if(o&&x.requestFrame(),ka.length&&!Y0){const d=()=>{cancelAnimationFrame(p.raf),clearTimeout(p.timer),Y0=null,xe(0,mb)},p=Y0={raf:requestAnimationFrame(d),timer:setTimeout(d,lT)}}}function fT(e){const t=e.desc,r=new Set(e.uboMinSizes.keys()),i=new Set([0]),o={fb:null,rbs:[],bufs:[],texs:[],samps:[]},a=(c,d)=>{const p=n.createBuffer();return o.bufs.push(p),n.bindBuffer(c,p),n.bufferData(c,d,n.STATIC_DRAW),p},l=(c,d)=>{const p=n.createRenderbuffer();o.rbs.push(p),n.bindRenderbuffer(n.RENDERBUFFER,p),t.sampleCount===4?n.renderbufferStorageMultisample(n.RENDERBUFFER,4,d,1,1):n.renderbufferStorage(n.RENDERBUFFER,d,1,1),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,c,n.RENDERBUFFER,p)},s=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),f=n.getParameter(n.READ_FRAMEBUFFER_BINDING);try{if(Hi||(Hi=n.createVertexArray()),n.bindVertexArray(null),o.fb=n.createFramebuffer(),!o.fb)return;if(n.bindFramebuffer(n.FRAMEBUFFER,o.fb),t.colorFormat===5?(n.drawBuffers([n.NONE]),n.readBuffer(n.NONE)):l(n.COLOR_ATTACHMENT0,t.colorFormat===3?n.RGBA16F:n.RGBA8),t.hasDepth&&l(n.DEPTH_ATTACHMENT,Ol),n.viewport(0,0,1,1),n.disable(n.SCISSOR_TEST),qt(e.prog),n.bindVertexArray(Hi),_b(t,t.hasDepth),xb(t,t.streams.map(c=>({buf:a(n.ARRAY_BUFFER,Math.max(4,c.stride*3))}))),r.size){const c=a(n.UNIFORM_BUFFER,Math.max(16,...e.uboMinSizes.values()));for(const d of r)n.bindBufferBase(n.UNIFORM_BUFFER,d,c)}for(const{texSlot:c,shadow:d}of e.samplers){if(i.add(c),n.activeTexture(n.TEXTURE0+c),n.bindSampler(c,null),!d){n.bindTexture(n.TEXTURE_2D,Le);continue}const p=j0(1,1);o.texs.push(p),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE)}n.drawArraysInstanced(gb(t),0,3,1)}catch(c){x.log("invar webgl2 gpu3d first draw ahead: "+c)}finally{n.bindFramebuffer(n.READ_FRAMEBUFFER,f),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s),bb(r,i),xt=null,Et++,n.deleteFramebuffer(o.fb);for(const c of o.rbs)n.deleteRenderbuffer(c);for(const c of o.bufs)n.deleteBuffer(c);for(const c of o.texs)n.deleteTexture(c)}}function cT(e,t){if(!_i()||e<=0)return 0;const r=sh(t);return r?db([e],[r]):0}function uT(e,t){if(!_i())return 0;const r=Yx(e,t);return r?r.length===0?1:db(e,r):0}function _h(e){const t=gi.get(e);return t?t.job?0:t.prog?1:-1:-1}function dT(e){const t=gi.get(e);t&&(gi.delete(e),n&&n===Wo&&!(n.isContextLost&&n.isContextLost())&&(La(t),t.was&&La(t.was)),t.was=null)}function j0(e,t){const r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,Ol,e,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}function hb(e,t,r,i,o,a,l,s){if(!s&&!a&&l===1)return Mt(e),!0;const f=e.gpu3dGl;if(f&&f.w===t&&f.h===r&&f.isF16===i&&f.mips===o&&f.hasDepth===a&&f.sampleCount===l&&!!f.depthOnly==!!s&&f.colorTex===(s?null:e.tex))return!0;Mt(e);const c={w:t,h:r,isF16:i,mips:o,hasDepth:a,sampleCount:l,depthOnly:!!s,colorTex:s?null:e.tex,passFb:null,depthTex:null,depthFb:null,msaaColorRb:null,msaaDepthRb:null,resolvedDepthTex:null,resolvedDepthFb:null},d=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),p=n.getParameter(n.READ_FRAMEBUFFER_BINDING);let _=!1;try{if(St(n),c.passFb=n.createFramebuffer(),!c.passFb)return!1;if(n.bindFramebuffer(n.FRAMEBUFFER,c.passFb),s)n.drawBuffers([n.NONE]),n.readBuffer(n.NONE),c.depthTex=j0(t,r),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,c.depthTex,0);else if(l===4){if(c.msaaColorRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,c.msaaColorRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,i?n.RGBA16F:n.RGBA8,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,c.msaaColorRb),a&&(c.msaaDepthRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,c.msaaDepthRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,Ol,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,c.msaaDepthRb),rb())){if(c.resolvedDepthTex=j0(t,r),c.resolvedDepthFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c.resolvedDepthFb),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,c.resolvedDepthTex,0),n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return e.gpu3dGl=c,Mt(e),!1;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c.passFb)}}else n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e.tex,0),a&&(c.depthTex=j0(t,r),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,c.depthTex,0));for(_=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR;n.getError()!==n.NO_ERROR;);}catch{_=!1}finally{n.bindFramebuffer(n.READ_FRAMEBUFFER,p),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,d)}return _?(e.gpu3dGl=c,!0):(e.gpu3dGl=c,Mt(e),!1)}function $0(e,t,r){if(!e||!e.tex||!e.fb||!!e.topDown===r)return!0;const i=e.w|0,o=e.h|0;if(i<=0||o<=0)return!1;const a=e.mipmaps?El(i,o):1,l=!!e.isF16,s=e.tex,f=e.fb,c=e.flip;if(c&&c.tex&&c.fb&&c.w===i&&c.h===o&&!!c.isF16===l&&!!c.mipmaps==!!e.mipmaps&&(c.mips||1)===a){n.bindFramebuffer(n.READ_FRAMEBUFFER,f),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c.fb),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,o,0,o,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,c.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Le)),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt(e),e.tex=c.tex,e.fb=c.fb,e.mips=a,e.topDown=r,e.flip={tex:s,fb:f,w:i,h:o,isF16:l,mipmaps:!!e.mipmaps,mips:a,lastFrame:Ta},Da.add(e);const y=Te+t;return Wt?rl(y):Un(y),pt=!1,!0}Yi(e);const d=n.getParameter(n.READ_FRAMEBUFFER_BINDING),p=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),_=n.getParameter(n.ACTIVE_TEXTURE),m=n.isEnabled(n.SCISSOR_TEST),h=n.getParameter(n.COLOR_WRITEMASK);n.activeTexture(n.TEXTURE0);const v=n.getParameter(n.TEXTURE_BINDING_2D);let g=null,b=null,w=!1;try{for(St(n),g=n.createTexture(),n.bindTexture(n.TEXTURE_2D,g),n.texStorage2D(n.TEXTURE_2D,a,l?n.RGBA16F:n.RGBA8,i,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,e.mipmaps?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),b=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,f),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,b),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,g,0),g&&b&&n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,o,0,o,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.bindTexture(n.TEXTURE_2D,g),n.generateMipmap(n.TEXTURE_2D)),w=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{for(w=!1;n.getError()!==n.NO_ERROR;);}finally{n.colorMask(h[0],h[1],h[2],h[3]),m?n.enable(n.SCISSOR_TEST):n.disable(n.SCISSOR_TEST),n.bindTexture(n.TEXTURE_2D,w&&v===s?null:v),n.activeTexture(_),n.bindFramebuffer(n.READ_FRAMEBUFFER,d),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,p)}if(!w)return b&&n.deleteFramebuffer(b),g&&n.deleteTexture(g),!1;Mt(e),e.tex=g,e.fb=b,e.mips=a,e.topDown=r,e.flip={tex:s,fb:f,w:i,h:o,isF16:l,mipmaps:!!e.mipmaps,mips:a,lastFrame:Ta},Da.add(e);const E=Te+t;return Wt?rl(E):Un(E),pt=!1,!0}const gb=e=>e.topology===1?n.LINES:e.topology===2?n.POINTS:n.TRIANGLES;function _b(e,t){e.cullMode===0?n.disable(n.CULL_FACE):(n.enable(n.CULL_FACE),n.cullFace(e.cullMode===1?n.FRONT:n.BACK)),n.frontFace(e.frontFace===1?n.CCW:n.CW),t&&(e.depthTest||e.depthWrite)?(n.enable(n.DEPTH_TEST),n.depthFunc(!e.depthTest||e.depthCompare===0?n.ALWAYS:lb(e.depthCompare))):n.disable(n.DEPTH_TEST),n.depthMask(t&&e.depthWrite),e.polygonOffsetEnabled?(n.enable(n.POLYGON_OFFSET_FILL),n.polygonOffset(e.polygonOffsetFactor,e.polygonOffsetUnits)):n.disable(n.POLYGON_OFFSET_FILL),e.blendEnabled?(n.enable(n.BLEND),n.blendEquationSeparate(sb(e.opRgb),sb(e.opAlpha)),n.blendFuncSeparate(H0(e.srcRgb),H0(e.dstRgb),H0(e.srcAlpha),H0(e.dstAlpha))):n.disable(n.BLEND)}function xb(e,t){for(let r=0;r<16;r++)n.disableVertexAttribArray(r);for(let r=0;r<e.streams.length;r++){const i=e.streams[r];n.bindBuffer(n.ARRAY_BUFFER,t[r].buf);const o=i.stepMode===1?1:0;for(let a=0;a<i.attrs.length;a++){const l=i.attrs[a];n.enableVertexAttribArray(l.location),l.format===4?n.vertexAttribIPointer(l.location,1,n.UNSIGNED_INT,i.stride,l.offset):n.vertexAttribPointer(l.location,l.format+1,n.FLOAT,!1,i.stride,l.offset),n.vertexAttribDivisor(l.location,o)}}}function bb(e,t){n.disable(n.SCISSOR_TEST),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.depthFunc(n.LESS),n.disable(n.POLYGON_OFFSET_FILL),n.polygonOffset(0,0),n.disable(n.CULL_FACE),n.cullFace(n.BACK),n.frontFace(n.CCW),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.clearDepth(1),n.enable(n.BLEND),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);for(const r of e)n.bindBufferBase(n.UNIFORM_BUFFER,r,null);n.bindBuffer(n.UNIFORM_BUFFER,null);for(const r of t)n.activeTexture(n.TEXTURE0+r),n.bindSampler(r,null),n.bindTexture(n.TEXTURE_2D,Le);n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null),qt(null)}function pT(e,t,r,i,o){if(e<=0||e>=Nt-Te)return 0;const a=(i&B0)!==0,l=()=>{const H=Xe.get(e);H&&!!H.depthOnly===a&&Mt(H)},s=()=>(l(),0);if(!_i())return s();const f=dh;if(f<=0||t<=0||r<=0||t>f||r>f)return s();const c=(i&kx)!==0,d=(i&Ym)!==0,p=(i&Dx)!==0?4:1,_=(i&Lx)!==0;if(a&&i!==(B0|Ym))return s();const m=ph();if(p===4&&!(m&qm)||c&&!(m&Km)||c&&p===4&&!(m&Hm))return s();const h=jx(o,t,r,e,d,p,m,a);if(!h)return s();const v=_?El(t,r):1;Xo(e);let g=a?Xe.get(e):tu(e,t,r);const b=a?!g||!g.depthOnly||g.w!==t||g.h!==r:!g||g.depthOnly||!g.tex||!g.fb||g.w!==t||g.h!==r||!!g.isF16!==c||!!g.mipmaps!==_||(g.mips||1)!==v,w=[];let E=!1;for(let H=0;H<h.draws.length;H++){const D=h.draws[H],W=gi.get(D.pipeId),O=_h(D.pipeId);if(O<0)return s();O===0&&(E=!0);const I=W.desc;if(I.colorFormat===5!==a||!a&&I.colorFormat===3!==c||I.hasDepth!==d||I.sampleCount!==p||D.vbIds.length<I.streams.length)return s();const N=[];for(let ne=0;ne<D.vbIds.length;ne++){const ee=Vi.get(D.vbIds[ne]);if(!ee||!ee.buf||ee.usage!==0)return s();N.push(ee)}let B=null;if(D.ibId>0){if(B=Vi.get(D.ibId),!B||!B.buf||B.usage!==(D.ibU32?2:1))return s();if(D.count>0&&D.instCount>0){const ne=D.ibU32?4:2,ee=D.first*ne,ye=D.count*ne;if(ee<0||ye<0||ee>B.byteLen||ye>B.byteLen-ee)return s()}}const z=new Map;for(let ne=0;ne<D.uniforms.length;ne++){const ee=Vi.get(D.uniforms[ne].bufId);if(!ee||!ee.buf||ee.usage!==3)return s();z.set(D.uniforms[ne].slot,ee)}const q=[],Y=new Map;for(let ne=0;ne<I.uniformBlocks.length;ne++){const ee=I.uniformBlocks[ne].slot;if(K0>0&&ee>=K0)return s();const ye=z.get(ee);if(!ye)return s();Y.set(ee,ye.byteLen),q.push({slot:ee,buf:ye.buf})}if(D.count>0&&D.instCount>0&&W.uboMinSizes)for(const[ne,ee]of W.uboMinSizes){const ye=Y.get(ne);if(ye===void 0)return x.log("invar webgl2 gpu3d missing active UBO binding at slot "+ne),s();if(ye<ee)return x.log("invar webgl2 gpu3d UBO size too small at slot "+ne+": "+ye+" < "+ee),s()}if(D.count>0&&D.instCount>0&&W.streamChecks){let ne=1/0;for(let ee=0;ee<W.streamChecks.length;ee++){const ye=W.streamChecks[ee];if(ye.activeMaxEnd===0)continue;const Ce=N[ee].byteLen;if(ye.stepMode===1){const je=(D.instCount-1)*ye.stride+ye.activeMaxEnd;if(Ce<je)return x.log("invar webgl2 gpu3d instance stream too small at stream "+ee+": "+Ce+" < "+je),s()}else if(B){const je=Ce<ye.activeMaxEnd?0:1+Math.floor((Ce-ye.activeMaxEnd)/ye.stride);je<ne&&(ne=je)}else{const je=(D.first+D.count-1)*ye.stride+ye.activeMaxEnd;if(Ce<je)return x.log("invar webgl2 gpu3d vertex stream too small at stream "+ee+": "+Ce+" < "+je),s()}}if(B&&B.maxIndex>=ne){const ee=D.ibU32?4:2,ye=qy(B,ee,D.first,D.count);if(ye>=ne)return x.log("invar webgl2 gpu3d index out of bounds: "+ye+" >= "+ne),s()}}const fe=new Map,de=new Map,he=new Map,ve=new Map,Ee=new Map,ie=new Map;for(let ne=0;ne<D.textures.length;ne++){const ee=D.textures[ne],ye=Gl.get(ee.sid);if(!ye||!ye.samp||ie.has(ee.sslot)&&ie.get(ee.sslot)!==ee.sid)return s();let Ce=null,je=-1,Vt=0,Wr=null;if(ee.tid>=Ma){if(ee.tid===Ma||ee.tid>=Ma+I0+1)return s();const $=zl.get(ee.tid-Ma);if(!$||!$.tex)return s();Ce=$.tex,je=$.fmt,Vt=$.fmt===0?0:$.fmt===1?1:$.fmt===2?2:$.fmt===3?3:4}else if(ee.tid>=Nt){const $=ee.tid-Nt,me=Xo($),j=me&&me.gpu3dGl,V=j&&j.depthOnly?me.depthOnly&&j.colorTex===null&&me.tex===null&&j.w===me.w&&j.h===me.h:j&&j.colorTex===me.tex&&j.w===me.w&&j.h===me.h&&j.isF16===!!me.isF16&&j.mips===(me.mips||1);if(!me||!j||!j.hasDepth||!V)return me&&Mt(me),s();if(j.sampleCount===4){if(!Bl||!j.resolvedDepthTex)return s();Ce=j.resolvedDepthTex}else{if(!j.depthTex)return s();Ce=j.depthTex}Vt=5}else{const $=ih(ee.tid);if(!$||!$.tex)return s();Ce=$.tex,ee.tid>Te&&ee.tid<Nt&&(Wr={id:ee.tid-Te,layer:$},Vt=$.isF16?3:0)}if(g&&(g.tex&&Ce===g.tex||g.gpu3dGl&&(Ce===g.gpu3dGl.depthTex||Ce===g.gpu3dGl.resolvedDepthTex)))return s();fe.set(ee.tslot,Ce),de.set(ee.tslot,je),he.set(ee.tslot,Vt),ve.set(ee.tslot,Wr),ie.set(ee.sslot,ee.sid),Ee.set(ee.sslot,ye)}const ae=[];let le=(c?1:0)+(d?2:0)+(p===4?4:0)+(B?D.ibU32?16:8:0);const pe=I.textureBindings.length<=11;pe||(le=""+le);for(let ne=0;ne<I.textureBindings.length;ne++){const ee=I.textureBindings[ne];if(ru>0&&(ee.texSlot>=ru||ee.sampSlot>=ru))return s();const ye=fe.get(ee.texSlot),Ce=Ee.get(ee.sampSlot);if(!ye||!Ce||!Ce.samp||de.get(ee.texSlot)===6&&(Ce.compare||!Ce.nearest))return s();const je=ve.get(ee.texSlot),Vt=he.get(ee.texSlot)*2+(Ce.compare?1:0);pe?le=le*16+Vt:le+=":"+Vt,ae.push({tslot:ee.texSlot,tex:ye,samp:Ce.samp,srcLayerInfo:je})}w.push({dr:D,pipe:W,vbs:N,ib:B,ubs:q,texs:ae,sigKey:le})}if(E)return Jc;a&&b&&g&&!g.depthOnly&&Zt.size&&(O0((H,D)=>D!==e&&H.tids.has(Te+e)),g=Xe.get(e));const y=eb(),A=new Set,R=new Set,M=H=>{if(!y)return!0;const D=n.getError();if(D===n.NO_ERROR)return!0;for(x.log("invar webgl2 gpu3d GL error at "+H+": 0x"+D.toString(16));n.getError()!==n.NO_ERROR;);return!1};let F=!1,S=null,L=null;const C=()=>(S?(Mt(S),S=null):l(),0);try{y&&St(n);const H=new Set;for(let I=0;I<w.length;I++){const N=w[I].texs;for(let B=0;B<N.length;B++){const z=N[B];if(!z.srcLayerInfo)continue;const{id:q,layer:Y}=z.srcLayerInfo;if(!Y.topDown&&!H.has(q)&&(H.add(q),A.add(0),!$0(Y,q,!0)))return l(),0;z.tex=Y.tex}}if(a){if(b){if(A.add(0),S={tex:null,fb:null,w:t,h:r,isF16:!1,depthOnly:!0,mipmaps:!1,mips:1,f16Oom:!1,topDown:!0},!hb(S,t,r,c,v,d,p,!0))return S=null,l(),0;L=g||null,g=S}}else if(b){A.add(0),n.activeTexture(n.TEXTURE0),St(n);let I=null,N=null;try{if(I=n.createTexture(),n.bindTexture(n.TEXTURE_2D,I),n.texStorage2D(n.TEXTURE_2D,v,c?n.RGBA16F:n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,_?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),N=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,N),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0),!I||!N||n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE||n.getError()!==n.NO_ERROR){for(N&&n.deleteFramebuffer(N),I&&n.deleteTexture(I);n.getError()!==n.NO_ERROR;);return l(),0}}catch{for(N&&n.deleteFramebuffer(N),I&&n.deleteTexture(I);n.getError()!==n.NO_ERROR;);return l(),0}g&&(Mt(g),Yi(g),g.fb&&n.deleteFramebuffer(g.fb),g.tex&&n.deleteTexture(g.tex),Wt?rl(Te+e):Un(Te+e)),g={tex:I,fb:N,w:t,h:r,isF16:c,depthOnly:!1,mipmaps:_,mips:v,f16Oom:!1,topDown:!1},Xe.set(e,g)}else if(!h.hasCc&&!g.topDown&&(A.add(0),!$0(g,e,!0)))return l(),0;if((d||p===4)&&A.add(0),!hb(g,t,r,c,v,d,p,a)||(Hi||(Hi=n.createVertexArray()),!Hi))return C();const D=g.gpu3dGl?g.gpu3dGl.passFb:g.fb;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,D),n.viewport(h.vx,h.vy,h.vw,h.vh),n.disable(n.SCISSOR_TEST),n.colorMask(!a,!a,!a,!a),n.depthMask(!0);let W=0;if(a||(h.hasCc?(n.clearColor(h.cc[0],h.cc[1],h.cc[2],h.cc[3]),W|=n.COLOR_BUFFER_BIT):b&&(n.clearColor(0,0,0,0),W|=n.COLOR_BUFFER_BIT)),d&&h.hasCd&&(n.clearDepth(h.cd),W|=n.DEPTH_BUFFER_BIT),W&&n.clear(W),!M("clear"))return C();A.has(0)&&(n.activeTexture(n.TEXTURE0),n.bindSampler(0,null),n.bindTexture(n.TEXTURE_2D,Le)),n.bindVertexArray(Hi);let O=!0;for(let I=0;I<w.length;I++){const{dr:N,pipe:B,vbs:z,ib:q,ubs:Y,texs:fe,sigKey:de}=w[I];if(N.count===0||N.instCount===0)continue;const he=!B.drawSigs||!B.drawSigs.has(de),ve=B.desc;qt(B.prog),_b(ve,d),N.hasSc?(n.enable(n.SCISSOR_TEST),n.scissor(N.sx,N.sy,N.sw,N.sh)):n.disable(n.SCISSOR_TEST),he&&St(n),xb(ve,z);for(let ie=0;ie<Y.length;ie++)R.add(Y[ie].slot),n.bindBufferBase(n.UNIFORM_BUFFER,Y[ie].slot,Y[ie].buf);for(let ie=0;ie<fe.length;ie++)A.add(fe[ie].tslot),n.activeTexture(n.TEXTURE0+fe[ie].tslot),n.bindTexture(n.TEXTURE_2D,fe[ie].tex),n.bindSampler(fe[ie].tslot,fe[ie].samp);const Ee=gb(ve);if(q){n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,q.buf);const ie=N.ibU32?n.UNSIGNED_INT:n.UNSIGNED_SHORT,ae=N.ibU32?4:2;n.drawElementsInstanced(Ee,N.count,ie,N.first*ae,N.instCount)}else n.drawArraysInstanced(Ee,N.first,N.count,N.instCount);if(he){const ie=n.getError();if(ie===n.NO_ERROR)B.drawSigs&&B.drawSigs.add(de);else{for(;n.getError()!==n.NO_ERROR;);ie!==n.OUT_OF_MEMORY&&ie!==n.CONTEXT_LOST_WEBGL&&B.loggedSigFails&&!B.loggedSigFails.has(de)&&(B.loggedSigFails.size>=64&&B.loggedSigFails.clear(),B.loggedSigFails.add(de),x.log("invar webgl2 gpu3d GL error at first draw (sig "+de+"): 0x"+ie.toString(16))),O=!1;break}}else if(!M("draw")){O=!1;break}for(let ie=0;ie<Y.length;ie++)n.bindBufferBase(n.UNIFORM_BUFFER,Y[ie].slot,null);for(let ie=0;ie<fe.length;ie++)n.activeTexture(n.TEXTURE0+fe[ie].tslot),n.bindSampler(fe[ie].tslot,null),n.bindTexture(n.TEXTURE_2D,Le)}if(!O)return C();if(p===4&&g.gpu3dGl&&(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,D),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,g.fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST),!M("blit-color")||d&&Bl&&g.gpu3dGl.resolvedDepthFb&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,g.gpu3dGl.resolvedDepthFb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.DEPTH_BUFFER_BIT,n.NEAREST),!M("blit-depth")))||_&&(A.add(0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,g.tex),n.generateMipmap(n.TEXTURE_2D),!M("mipmap")))return l(),0;F=!0}catch(H){x.log("invar webgl2 gpu3d pass error: "+H),C(),F=!1}finally{n.isContextLost&&n.isContextLost()||bb(R,A),xt=null,Et++}return F?(S&&(L&&(Mt(L),Yi(L),L.fb&&n.deleteFramebuffer(L.fb),L.tex&&n.deleteTexture(L.tex),nn.delete(e)),Xe.set(e,S)),g.topDown=!0,g.gamutP3=void 0,Wt?rl(Te+e):Un(Te+e),pt=!1,1):0}function Er(){const e=Ae&&!Ae.lost?Ae.backend:null;return e&&typeof e.gpu3dCaps=="function"?e:null}x.gpu3dCaps=()=>xe(0,()=>{if(J==="webgpu"){const e=Er();return e?e.gpu3dCaps()|0:0}return J==="pending"?0:ph()|0})||0,x.gpu3dBackendName=()=>xe(0,()=>{if(J==="webgpu"){const e=Er();return e&&e.gpu3dBackendName?e.gpu3dBackendName():""}return J==="pending"?"":$y()})||"",x.gpu3dTextureCreate=(e,t,r,i,o,a)=>xe(0,()=>{if(J==="webgpu"){const l=Er();return l&&l.gpu3dTextureCreate&&l.gpu3dTextureCreate(e|0,t|0,r|0,i|0,!!o,a)?1:0}return J==="pending"?0:Jy(e|0,t|0,r|0,i|0,!!o,a)?1:0})||0,x.gpu3dTextureDestroy=e=>{xe(0,()=>{const t=Er();t&&t.gpu3dTextureDestroy&&t.gpu3dTextureDestroy(e|0),wb(3,e|0),Zy(e|0)})},x.gpu3dBufferCreate=(e,t,r)=>xe(0,()=>{if(J==="webgpu"){const i=Er();return i&&i.gpu3dBufferCreate(e|0,t|0,r)?1:0}return J==="pending"?0:Ky(e|0,t|0,r)?1:0})||0,x.gpu3dBufferUpdate=(e,t,r)=>xe(0,()=>{if(J==="webgpu"){const i=Er();return i&&i.gpu3dBufferUpdate(e|0,t|0,r)?1:0}return J==="pending"?0:Hy(e|0,t|0,r)?1:0})||0,x.gpu3dBufferDestroy=e=>{xe(0,()=>{const t=Er();t&&t.gpu3dBufferDestroy(e|0),wb(0,e|0),Vy(e|0)})},x.gpu3dSamplerCreate=(e,t,r,i,o,a)=>xe(0,()=>{if(J==="webgpu"){const l=Er();return l&&l.gpu3dSamplerCreate(e|0,t|0,r|0,i|0,o|0,a|0)?1:0}return J==="pending"?0:Yy(e|0,t|0,r|0,i|0,o|0,a|0)?1:0})||0,x.gpu3dSamplerDestroy=e=>{xe(0,()=>{const t=Er();t&&t.gpu3dSamplerDestroy(e|0),jy(e|0)})},x.gpu3dPipelineCreate=(e,t)=>xe(0,()=>{if(J==="webgpu"){const r=Er();return r&&r.gpu3dPipelineCreate(e|0,t)?1:0}return J==="pending"?0:cT(e|0,t)?1:0})||0,x.gpu3dPipelinesCreate=(e,t)=>xe(0,()=>{if(J==="webgpu"){const r=Er();return r&&r.gpu3dPipelinesCreate(e,t)?1:0}return J==="pending"?0:uT(e,t)?1:0})||0,x.gpu3dBatchGroupSet=e=>{xe(0,()=>{const t=e|0,r=Er();J==="webgpu"?r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(t):t<=0&&r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(0)})},x.gpu3dPipelineDestroy=e=>{xe(0,()=>{const t=Er();t&&t.gpu3dPipelineDestroy(e|0),dT(e|0)})},x.gpu3dPipelineStatus=e=>xe(0,()=>{if(J==="webgpu"){const t=Er();return t?t.gpu3dPipelineStatus(e|0):-1}return J==="pending"?-1:_h(e|0)})??-1;let vb=0;x.gpu3dLastError=()=>vb,x.gpu3dPassRun=(e,t,r,i,o)=>{const a=xe(0,()=>{if(J==="webgpu"){const l=Er(),s=l?l.gpu3dPassRun(e|0,t|0,r|0,i|0,o):0;return s&&s!==Jc&&i&B0&&nn.delete(e|0),s}return J==="pending"?0:pT(e|0,t|0,r|0,i|0,o)});return vb=a===Jc?4:a?0:2,a&&a!==Jc?1:0};let iu=[];function mT(e,t){iu.push([e,t]),queueMicrotask(()=>{!X&&Re&&Re(rE,0,0)})}function wb(e,t){iu=iu.filter(r=>r[0]!==e||r[1]!==t)}function Eb(e){queueMicrotask(()=>{!X&&Re&&Re(eE,e,0)})}x.gpu3dTakeFailures=(e,t)=>{const r=iu.splice(0,t);for(let i=0;i<r.length;i++)e.set(r[i],i*2);return r.length},x.gpu3dReset=()=>{iu=[],xe(0,()=>{const e=Er();e&&e.gpu3dReset(),Xy()})};const gn=512,Q0=16,yb=new Float64Array(gn);let Tb=0;for(let e=0;e<gn;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(gn-1)));yb[e]=t,Tb+=t*t}const hT=.5*Math.sqrt(gn*Tb),J0=new Float64Array(gn),Z0=new Float64Array(gn),Rb=new Float32Array(gn),xh=new Float64Array(Q0),Ab=new Int32Array(Q0),Mb=new Int32Array(Q0);let xi=0,gf=0,ed=8,bh=0,vh=0,Ur=0,td=null,bi=null,rd=null,ou=0,wh=0,Eh=0,Wl=null;const Sb=16e3,_f=16e3,Fb=new Int16Array(_f);let xf=0,nd=0,ql=0,bf=0,au=0,yh=!1,Th=0,Rh=0,kb=0,Db=1,Lb=0,Pb=0,Cb=0,Ub=0,Nb=1,Ib=0,Bb=0,Ob=0,Gb=0,id=0,Ah=0,od=0,Mh=0,ad=0,Sh=0,ld=0,Fh=0,lu=null,su=null,sd=null,fu=null;function gT(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let i=85,o=Math.min(6400,r*.45);i>o*.5&&(i=o*.5);const a=(gn>>1)-1,l=o/i,s=r/gn;let f=0;for(let c=0;c<t;c++){const d=t-1-c;let p=c===0?1:f+1;p>a-d&&(p=a-d),p<1&&(p=1);const _=i*Math.pow(l,(c+1)/t);let m=Math.floor(_/s+.5);m<p&&(m=p),m>a-d&&(m=a-d),Ab[c]=p,Mb[c]=m,f=m}}function _T(e,t){const r=gn;for(let i=1,o=0;i<r;i++){let a=r>>1;for(;o&a;a>>=1)o^=a;if(o^=a,i<o){const l=e[i];e[i]=e[o],e[o]=l;const s=t[i];t[i]=t[o],t[o]=s}}for(let i=2;i<=r;i<<=1){const o=-2*Math.PI/i,a=Math.cos(o),l=Math.sin(o),s=i>>1;for(let f=0;f<r;f+=i){let c=1,d=0;for(let p=0;p<s;p++){const _=f+p,m=_+s,h=e[m]*c-t[m]*d,v=e[m]*d+t[m]*c;e[m]=e[_]-h,t[m]=t[_]-v,e[_]+=h,t[_]+=v;const g=c*a-d*l;d=c*l+d*a,c=g}}}}function kh(){bh=0,vh=0,xh.fill(0),wh=0,Eh=0,xf=0,nd=0,ql=0,bf=0,au=0,yh=!1,Th=0,Rh=0,id=0,Ah=0,od=0,Mh=0,ad=0,Sh=0,ld=0,Fh=0}function zb(e,t,r){const i=2*Math.PI*t/e,o=Math.cos(i),l=Math.sin(i)/(2*r),s=1+l;return[(1-o)*.5/s,(1-o)/s,(1-o)*.5/s,-2*o/s,(1-l)/s]}function Xb(e,t){const r=t>=8e3&&t<=192e3?t:48e3,i=r>Sb;if(i&&kb!==r){const a=Math.min(6500,r*.45);[Db,Lb,Pb,Cb,Ub]=zb(r,a,.541196100146197),[Nb,Ib,Bb,Ob,Gb]=zb(r,a,1.3065629648763766),kb=r}const o=Sb/r;for(let a=0;a<e.length;a++){let l=e[a];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const s=l-Th+.995*Rh;Th=l,Rh=s;let f=s;if(i){const c=Db*f+Lb*id+Pb*Ah-Cb*od-Ub*Mh;Ah=id,id=f,Mh=od,od=c;const d=Nb*c+Ib*ad+Bb*Sh-Ob*ld-Gb*Fh;Sh=ad,ad=c,Fh=ld,ld=d,f=d}for(yh||(au=f,yh=!0,bf=0),bf+=o;bf>=1;){bf-=1;let c=o>0?1-bf/o:1;c<0?c=0:c>1&&(c=1);let d=au+(f-au)*c;d>1?d=1:d<-1&&(d=-1);let p=Math.floor(d*32767+.5);p>32767?p=32767:p<-32768&&(p=-32768),ql>=_f&&(xf=(xf+1)%_f,ql=_f-1),Fb[nd]=p,nd=(nd+1)%_f,ql++}au=f}}function Dh(){if(su){try{su.port.onmessage=null,su.disconnect()}catch{}su=null}if(sd){try{URL.revokeObjectURL(sd)}catch{}sd=null}if(lu){try{lu.onaudioprocess=null,lu.disconnect()}catch{}lu=null}if(fu){try{fu.disconnect()}catch{}fu=null}if(Wl&&(Wl(),Wl=null),ou&&(cancelAnimationFrame(ou),ou=0),td){for(const e of td.getTracks())try{e.stop()}catch{}td=null}if(rd=null,bi){const e=bi;bi=null;try{e.close().catch(()=>{})}catch{}}}function Wb(){Re&&Re(Jw,xi,gf),x.requestFrame()}function Kl(e){xi=e,e!==2&&kh(),gf++,Wb()}function qb(e){if(X||e!==Ur||xi!==2||!rd)return;rd.getFloatTimeDomainData(Rb);let t=0,r=0;for(let i=0;i<gn;i++){let o=Rb[i];Number.isFinite(o)?o>4?o=4:o<-4&&(o=-4):o=0;const a=o-wh+.995*Eh;wh=o,Eh=a,t+=a*a;const l=Math.abs(a);l>r&&(r=l),J0[i]=a*yb[i],Z0[i]=0}bh=Math.min(1,Math.max(0,Math.sqrt(t/gn))),vh=Math.min(1,Math.max(0,r)),_T(J0,Z0);for(let i=0;i<ed;i++){const o=Ab[i],a=Mb[i];let l=0;for(let s=o;s<=a;s++)l+=J0[s]*J0[s]+Z0[s]*Z0[s];xh[i]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/hT:0))}gf++,Wb(),ou=requestAnimationFrame(()=>qb(e))}x.micStart=e=>{if(X)return 0;const t=Math.max(1,Math.min(Q0,e|0));Ur++;const r=Ur;Dh(),ed=t,kh(),xi=1,gf++;const i=typeof navigator<"u"?navigator.mediaDevices:null;return!i||typeof i.getUserMedia!="function"?(queueMicrotask(()=>{!X&&r===Ur&&Kl(4)}),0):(i.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(a=>{if(X||r!==Ur)throw a;if(a&&a.name==="OverconstrainedError")return i.getUserMedia({audio:!0});throw a}).then(a=>{if(X||r!==Ur){for(const m of a.getTracks())try{m.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const m of a.getTracks())try{m.stop()}catch{}Kl(4);return}const s=new l,f=s.createMediaStreamSource(a),c=s.createAnalyser();c.fftSize=gn,c.smoothingTimeConstant=0,f.connect(c);const d=()=>{if(typeof s.createScriptProcessor!="function")return!1;try{const m=s.createScriptProcessor(2048,1,1),h=s.createGain();return h.gain.value=0,m.onaudioprocess=v=>{if(r!==Ur||xi!==2)return;const g=v.inputBuffer;g&&g.numberOfChannels>0&&Xb(g.getChannelData(0),s.sampleRate||48e3)},f.connect(m),m.connect(h),h.connect(s.destination),lu=m,fu=h,!0}catch(m){return console.warn("invar: mic ScriptProcessor PCM capture failed",m),!1}};if(!!(s.audioWorklet&&typeof s.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const m='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',h=URL.createObjectURL(new Blob([m],{type:"application/javascript"}));sd=h,s.audioWorklet.addModule(h).then(()=>{if(r!==Ur||!bi)return;const v=new AudioWorkletNode(s,"invar-mic-pcm"),g=s.createGain();g.gain.value=0,v.port.onmessage=b=>{r!==Ur||xi!==2||b.data&&b.data.length&&Xb(b.data,s.sampleRate||48e3)},f.connect(v),v.connect(g),g.connect(s.destination),su=v,fu=g}).catch(()=>{r!==Ur||!bi||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");td=a,bi=s,rd=c,gT(s.sampleRate||48e3,ed);for(const m of a.getAudioTracks())m.addEventListener("ended",()=>{r===Ur&&(xi===1||xi===2)&&(Dh(),Kl(5))},{once:!0});const _=()=>{X||r!==Ur||xi===2||!bi||bi.state!=="running"||(Wl&&(Wl(),Wl=null),Kl(2),ou=requestAnimationFrame(()=>qb(r)))};if(s.state==="running")_();else{const m=()=>{r!==Ur||!bi||typeof bi.resume=="function"&&bi.resume().then(()=>_()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const h=()=>m();window.addEventListener("pointerdown",h,{passive:!0}),window.addEventListener("keydown",h,{passive:!0}),Wl=()=>{window.removeEventListener("pointerdown",h),window.removeEventListener("keydown",h)}}m()}}).catch(a=>{if(X||r!==Ur)return;const l=a&&a.name?a.name:"";Kl(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},x.micStop=()=>{Ur++,Dh(),xi=0,kh(),gf++},x.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(ed,Math.max(0,(t|0)-4));e[0]=xi,e[1]=gf,e[2]=bh,e[3]=vh;for(let i=0;i<r;i++)e[4+i]=xh[i];return 4+r},x.micReadPcm=(e,t)=>{if(!e||t<2||ql<=0)return 0;const r=(t|0)>>1,i=Math.min(ql,r);for(let o=0;o<i;o++){const a=Fb[xf]&65535;xf=(xf+1)%_f,e[o*2]=a&255,e[o*2+1]=a>>8&255}return ql-=i,i*2};const Lh=Math.PI/180;let Hl=0,qo=0,Pa=0,Ph=0,Ch=0,Uh=0,fd=null,cd=-1,cu=0;function Nh(){Ph=0,Ch=0,Uh=0}function Kb(){if(cu){try{clearTimeout(cu)}catch{}cu=0}}function ud(){if(Kb(),fd&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",fd)}catch{}fd=null,cd=-1}function Hb(){Re&&Re(Zw,qo,Pa),x.requestFrame()}function dd(e){qo=e,e!==2&&Nh(),Pa++,Hb()}function Vb(e){const t=r=>{if(e!==Hl)return;Kb();const i=r&&r.beta!=null?Number(r.beta):Number.NaN,o=r&&r.gamma!=null?Number(r.gamma):Number.NaN,a=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(i)&&!Number.isFinite(o)&&!Number.isFinite(a)){ud(),dd(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(cd>=0&&l-cd<15)return;cd=l,Ph=Number.isFinite(i)?i*Lh:0,Ch=Number.isFinite(o)?o*Lh:0;let s=Number.isFinite(a)?a:0;s=(s%360+360)%360,s>180&&(s-=360),Uh=s*Lh,qo=2,Pa++,Hb()};fd=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(cu=setTimeout(()=>{cu=0,!(e!==Hl||qo!==1)&&(ud(),dd(4))},1e3))}x.tiltStart=()=>{Hl++;const e=Hl;ud(),Nh();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return qo=4,Pa++,0;if(qo=1,Pa++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(i=>{e===Hl&&(i==="granted"?Vb(e):dd(3))}).catch(()=>{e===Hl&&dd(3)})}catch{return qo=3,Pa++,0}return 1}return Vb(e),1},x.tiltStop=()=>{Hl++,ud(),qo=0,Nh(),Pa++},x.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=qo,e[1]=Pa,e[2]=Ph,e[3]=Ch,e[4]=Uh,5);const xT=512;let Ca=0,Wn=0,Ko=0,pd=0,Ua=null,md="[]",hd=0;const Na=new Map;let _n=[],Ih=!1;function bT(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function uu(){Ih||(Ih=!0,Promise.resolve().then(()=>{Ih=!1,Re&&Re(nE,Wn,Ko),x.requestFrame()}))}function Yb(){const e=[],t=Ua&&Ua.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function Bh(){return JSON.stringify(Yb().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function jb(){Na.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(Na.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),Na.clear(),Ua)try{Ua.onstatechange=null}catch{}Ua=null,md="[]",_n=[],pd=0}function vT(e,t,r){if(t!==Ca||Wn!==1||!Na.has(e))return;const i=r&&r.data;if(!i||i.length<1||i.length>3)return;const o=bT(i[0]);if(o===0||o!==i.length)return;for(let s=1;s<o;s++)if(i[s]>=128)return;if(_n.length>=xT*3){pd++,uu();return}const a=o*16777216+i[0]*65536+(o>1?i[1]:0)*256+(o>2?i[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:x.now();_n.push(e,a,l),uu()}x.midiStart=()=>{if(Wn===1)return 1;Ca++;const e=Ca;jb();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return Wn=2,Ko++,0;let i;try{i=t.requestMIDIAccess({sysex:!1})}catch{return Wn=3,Ko++,0}return Wn=1,Ko++,Promise.resolve(i).then(o=>{if(e===Ca){Ua=o;try{o.onstatechange=()=>{if(e!==Ca||Wn!==1)return;const a=Bh();a!==md&&(md=a,Ko++,uu())}}catch{}md=Bh(),Ko++,uu()}},o=>{e===Ca&&(Wn=o&&o.name==="NotSupportedError"?2:3,Ko++,uu())}),1},x.midiStop=()=>{Ca++,jb(),Wn=0,Ko++},x.midiInputs=()=>Wn===1&&Ua?Bh():"[]",x.midiOpen=e=>{if(Wn!==1||!Ua)return 0;const t=Yb().find(a=>String(a.id)===String(e));if(!t)return 0;hd=hd>=2147483646?1:hd+1;const r=hd,i=Ca,o=a=>vT(r,i,a);try{t.addEventListener("midimessage",o);const a=t.open&&t.open();a&&a.catch&&a.catch(()=>{})}catch{return 0}return Na.set(r,{port:t,listener:o}),r},x.midiClose=e=>{const t=Na.get(e);if(!t)return;Na.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(Na.forEach(o=>{o.port===t.port&&(r=!0)}),!r)try{const o=t.port.close&&t.port.close();o&&o.catch&&o.catch(()=>{})}catch{}const i=[];for(let o=0;o<_n.length;o+=3)_n[o]!==e&&i.push(_n[o],_n[o+1],_n[o+2]);_n=i},x.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),i=Math.min(r,_n.length/3);e[0]=Wn,e[1]=Ko,e[2]=pd,e[3]=i,pd=0;for(let o=0;o<i*3;o++)e[4+o]=_n[o];return _n=_n.slice(i*3),4+i*3};function gd(e){try{e()}catch(t){try{console.error(t)}catch{}}}function wT(){const e=Ap;if(Ap=null,e&&gd(e),hc.size>0){const t=Array.from(hc);hc.clear();for(const r of t)gd(r.fn)}Ho()}function _d(){return ht.isLost()?!1:(T1(),mc=typeof performance<"u"&&performance.now?performance.now():0,cl||(cl=!0,Q===0&&(Ts=!0,ji=null,wT())),!0)}let ji=null;function vf(e,t=-1,r=0){if(!(!ji||Q!==0||cl))try{ji(e,t,r)}catch{}}const ET={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},du={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},yT={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};x.setBootStage=e=>{ji=typeof e=="function"?e:null},x.bootTracker=({bp:e,bs:t,bt:r,cfg:i}={})=>{const o=typeof i?.loading=="string"?i.loading.trim():"",a=typeof i?.starting=="string"?i.starting.trim():"",l=o!==""&&o!==du.runtime,s=a!==""&&a!==du.start;let f=!1,c=!1,d=-1,p=-1,_=-1,m=0,h=t&&t.textContent||(l?o:du.runtime),v,g;r&&h&&r.setAttribute("aria-valuetext",h);const b=(E,y=-1,A=0)=>{if(f||c&&E!=="ready")return;const R=ET[E];if(R===void 0||R<d)return;let M=yT[E],F="";if(E==="shaders"&&y>=0&&A>0){if(A!==m)m=A,_=-1;else if(R===d&&y<_)return;const C=Math.min(y,A);_=Math.max(_,C),M=.65+C/A*.29,F=s?a:`Compiling shaders \xB7 ${C}/${A}`}else E!=="ready"&&(F=R<=3?l?o:du[E]:s?a:du[E]);const S=E!=="ready"&&M!=null;let L=M==null?null:Math.max(0,Math.min(100,Math.round(M*100)));L!==null&&(E!=="ready"&&L>=100&&(L=99),L<p&&(L=p),p=L),d=R,e&&(L===null?v!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),v=null,g=null):(L!==v||S!==g)&&(e.className=S?"run":"",e.style.width=L+"%",r?.setAttribute("aria-valuenow",""+L),v=L,g=S)),F&&F!==h&&(t&&(t.textContent=F),r?.setAttribute("aria-valuetext",F),h=F),E==="ready"&&(f=!0,ji===b&&(ji=null))},w=()=>{c=!0,ji===b&&(ji=null)};return x.setBootStage(b),{step:b,stop:w}},x.isShaderWaiting=()=>!X&&(nr!==0||J==="pending"&&Xu()||J==="webgpu"&&(!Ts||Ou>0||Ae?.glassAwaited?.())),x.setOnFirstPresented=e=>{Ts?typeof e=="function"&&gd(e):Ap=typeof e=="function"?e:null},x.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(Ts)return gd(e),()=>{};const t={fn:e};return hc.add(t),()=>{hc.delete(t)}};function xd(){return W_||X||nt>=0||typeof window<"u"&&(window.__done!==void 0||window.__shot!==void 0)}function bd(){if(Zu=!1,dl){const e=dl,t=yc;dl=0,yc=!1;try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}if(Ao){try{document.removeEventListener("visibilitychange",Ao)}catch{}Ao=null}}function Oh(){if(ks){const e=ks;ks=0;try{typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}}function TT(){ks||typeof setTimeout!="function"||(ks=setTimeout(()=>{ks=0,ga&&(ga=!1,_r=3,Ui=null,bd())},Nw))}function Gh(){W_=!0,_r=3,Ui=null,ga=!1,Oh(),bd()}function Vl(){ga&&Ot.size===0&&vn.size===0&&(ga=!1,Oh(),Ho())}function RT(){Ao||typeof document>"u"||typeof document.addEventListener!="function"||(Ao=()=>{if(!document.hidden){try{document.removeEventListener("visibilitychange",Ao)}catch{}Ao=null,Ho()}},document.addEventListener("visibilitychange",Ao))}function $b(e=!1){if(ni||Sn||!e&&Q!==0||Dt.size>0||nr||zt||Ie&&!br())return!0;if(!Wt)return!1;for(let t=0;t<rt;t++){const r=se[t];if(!(t===Q||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||r.shaderWaitRaf||r.shaderDeferred||r.prewarmInFlight&&!fm(r.extParallel)))return!0}return!1}function $i(e=!1){Zu&&!$b(e)&&(Zu=!1,Ho())}function AT(e){return!!($b(!1)||e&&typeof e.timeRemaining=="function"&&e.timeRemaining()<4)}function MT(){const e=new Float32Array(P*2);e[2]=8,e[3]=8,e[11]=1,e[16]=0,e[17]=0,e[18]=16,e[19]=16;const t=P;e[t+5]=13,e[t+12]=-1,e[t+14]=1;const r=u,i=$e,o=Nr,a=yr,l=Qi,s=Cr.size>0?Array.from(Cr.entries()):null,f=pi,c=af,d=Go.size>0?Array.from(Go):null;try{u=e,Nr=new Float32Array(P*2),pi=new Int32Array(2),qh(e,2),cx([[0,0,10,100],[0,20,100,80]]),Nm([[0,0,8,8],[20,0,8,8]],1,null,null),Vc({n:1,box:new Float64Array(4),boxed:!1}),U0(1,16,16,1)}finally{if(u=r,$e=i,Nr=o,yr=a,Qi=l,Cr.clear(),s)for(let p=0;p<s.length;p++)Cr.set(s[p][0],s[p][1]);if(pi=f,af=c,Go.clear(),d)for(let p=0;p<d.length;p++)Go.add(d[p])}}function Ho(){if(!(!Ts||dl||Ao||_r>=3)){if(xd()){Gh();return}typeof requestIdleCallback=="function"?(yc=!0,dl=requestIdleCallback(Qb)):typeof setTimeout=="function"&&(yc=!1,dl=setTimeout(Qb,16))}}function Qb(e){if(dl=0,yc=!1,xd()){Gh();return}if(typeof document<"u"&&document.hidden){RT();return}if(AT(e)){typeof requestIdleCallback=="function"?Ho():Zu=!0;return}if(_r===0){if(_r=1,J==="webgl2"&&n&&!n.isContextLost()&&Fe&&!dt&&Z&&Z.width>0&&Z.height>0&&mm())try{ox()}finally{n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}Ho();return}if(_r===1){_r=2,MT(),Ui?Ho():_r=3;return}if(_r===2){const t=Ui;if(!t){_r=3;return}const r=zp>=7;if(r){if(Ot.size>0||vn.size>0){ga=!0,TT();return}if(Br.size===0){_r=3,Ui=null;return}}let i=0;r&&(e0=!0);try{i=t(zp++)}catch{i=0}finally{r&&(e0=!1,J==="webgl2"&&n&&!n.isContextLost()&&n.bindTexture(n.TEXTURE_2D,null))}i&&!xd()?Ho():(_r=3,Ui=null)}}x.setIdlePrewarm=e=>{ga=!1,Oh(),bd(),zp=0,Ui=typeof e=="function"?e:null,Ui&&!xd()&&_r>=3?_r=2:!Ui&&_r===2&&(_r=3),Ui&&Ts&&Ho()};function zh(e=!1){return e&&!mn?!1:l2(Oo,()=>ST(e))}function ST(e){const t=Oo,r=Ys,i=js,o=$s;Q===0&&et===void 0&&t>0&&Hn===null&&(et=FE());let a=Q===0&&et,l=!1;if(a){if(n.isContextLost())return Fr(a),!1;if(!Lc()||typeof requestAnimationFrame!="function")Fr(a),a.fence?.draw&&(ii(a.fence,!0),a.fence=null),a.baseline=!1,a=null;else{if(Bs())return Fr(a),zt=mt=!0,!1;if(a.fence){const S=a.fence.sync;if(vl(a.fence))S&&!a.fence.failed&&(a.overdue=!1);else{if(!e||!a.overdue&&performance.now()-a.started<kc)return wl();a.overdue=!0,ii(a.fence,!1)}a.fence.draw&&Fr(a),a.fence.failed?(l=!0,a=et=null):(a.fence.draw&&!a.fence.vertexOnly&&(a.baseline=!0),a.fence=null)}}}if(ff.size&&Q===0){if(e&&performance.now()-Bx<Nx&&Wx(t,S=>ff.has(S)))return wl();e||ff.clear()}const s=Zt.size>0&&xe(0,Py)&&Wx(t,S=>!!Xe.get(S)?.job);Dr=1,qs=Mm(),Hs=(e||Vs)&&Ks===Zi,Vs=!1,Ks=Zi,(!a||!zt||Mn!==hn||wo!==be)&&(Pn++,Rm(t,Pn));const f=sm(t,be,!!a);if(a&&n.isContextLost())return Fr(a),!1;if(a?.turn&&!f.includes(a.turn.pend)&&Fr(a),s)return m0(f),wl();const c=Q===0&&!cl&&ji!==null;if(t>0&&f.length>0&&!l&&Lc()&&!(n.isContextLost&&n.isContextLost())&&(Q===0?typeof requestAnimationFrame=="function":!!(se[Q]&&!se[Q].closed&&typeof se[Q].win.requestAnimationFrame=="function"))){m0(f);const L=typeof performance<"u"&&performance.now?performance.now():0;let C=0,H;for(let D=0;D<f.length;D++){const W=f[D],O=a&&a.overdue&&!W.done&&W.fence?.sync;dm(W)?(C++,O&&!W.fence.failed&&(a.overdue=!1)):H=W}if(a){if(f.some(D=>D.fence?.failed))Fr(a),a=et=null;else{if(H)return Fr(a),a.fence=H.fence,a.started=L,c&&vf("shaders",-1,f.length),wl();if(DE(f,a))return wl()}if(n.isContextLost())return!1;if(a=et,a&&f.links)return wl()}else if(C<f.length){c&&vf("shaders",br()?C:-1,f.length),(!Ar||C>fl)&&(Ar=L||Number.MIN_VALUE,fl=C),Q===0&&Bs()&&(vo=!0);const D=br()?tm:kc;if(!(Ar>0&&L>Ar&&L-Ar>=D))return wl()}else c&&br()&&vf("shaders",C,f.length);!a&&Q===0&&et===null&&!l&&Ar>0&&!vo&&!Bs()&&C===f.length&&A1()&&!f.some(D=>D.fence?.failed)&&L>Ar&&L-Ar>=bE&&(et=M1())}Sc(),Ar=0,fl=0,vo=!1,f.links&&p0(f,!1),pm(f),c&&vf("draw"),U0(t,Z.width/be,Z.height/be,be),lf=!0;let d=Zr;Zr=!1;const p=!sr||mt||ui||zt;zt=!1,p&&(d=!1);const _=d&&!pt&&!k0();d&&!_&&(!pt||!Fe||Fe.w!==Z.width||Fe.h!==Z.height||k0())&&(d=!1,mt=!0);const m=!p&&!mt&&Bo,h=Qt.length,v=m?[]:null;if(m){for(let S=0;S<Ut;S++){const L=ot[S];L.active&&L.settleLeft>0&&Qt.push([L.cx-L.hx-4,L.cy-L.hy-4,L.hx*2+8,L.hy*2+8])}for(const S of ue.slots)S.who!==0&&S.settleLeft>0&&Qt.push([S.cx-S.hx-2,S.cy-S.hy-2,S.hx*2+4,S.hy*2+4])}a&&a.baseline&&(a.baseline=!1,a.used=!0,mt=!0);const g=p||mt,b=!!(Fe&&Fe.w===Z.width&&Fe.h===Z.height&&!n.isContextLost()&&Hn===null&&!Lr&&nt<0),w=!!(g&&a&&a.used&&!n.isContextLost()),E=w||g&&b||_;if((!g||E)&&ry(w),!Fe||g&&!E)return sr=!1,mt=!1,Qt=[],pt=!1,st=null,vd(t),Aa=!1,wd(t,r,i,o,!1,1,Z.width,Z.height,be,!0),lf=!1,ui=Pr,Sm(!0,Pn),R0(),_d();let y=ix(!g&&pt,v,h),A=null,R=!1;y&&(d||Fe.ride)&&(A=ax(Fe.ride,d,y),y=A&&A.parts),Fe.ride=null,Nl.clear(),Yc.clear(),of.clear(),cn=Z.width,un=Z.height,Zn=be,y&&Nm(y,t,t>0?pi:null,[cn,un,be,r,i,o],of,v);let M=!1;A&&(R=d&&!(a&&a.used)&&fx(A,y),R?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)):ox(),M=(R||!!dt)&&ay(Fe.fb,R?null:dt.fb,y,A),R=R&&M),st=R?null:M?dt.fb:Fe.fb;const F=M||!A;if(vd(t),Aa=!1,!y||!F)wd(t,r,i,o,!1,1,Z.width,Z.height,be,!0),ui=Pr;else if(y.length){let S=!1;for(const L of y){for(let C=0;C<4;C++)ce[C]=L[C];wd(t,r,i,o,!0,1,Z.width,Z.height,be,!0),S=S||Pr}ui=S}if(R)Fe.ride=A;else if(M){const S=Fe;Fe=dt,dt=S}return lf=!1,Nl.clear(),Yc.clear(),of.clear(),Sm(!y||!F,Pn),R0(),pt=!ui,st=null,R?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),_d()):(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.blitFramebuffer(0,0,Fe.w,Fe.h,0,0,Fe.w,Fe.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,null),_d())}function FT(e,t,r,i,o){if(Vs=n2(),UT())return Vs=!1,Mm(),R0(),_m(),"quiet";const a=t*P;if(u.length<a+P&&(u=new Float32Array(a*2+P)),typeof e.subarray=="function")u.set(e.subarray(0,a),0);else for(let l=0;l<a;l++)u[l]=e[l];return Ux(u,t),u.fill(0,a,a+P),u[a]=-16,u[a+1]=-16,u[a+2]=gr+32,u[a+3]=jt+32,u[a+8]=r,u[a+9]=i,u[a+10]=o,u[a+11]=1,u[a+16]=-1e9,u[a+17]=-1e9,u[a+18]=1e9,u[a+19]=1e9,hn++,fr=-1,Oo=t,Ys=r,js=i,$s=o,mn=!0,zh(!1)?(_m(),"presented"):"deferred"}function Xh(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const i=r.getContext("2d");if(!i)return;const o=i.createImageData(t.w,t.h);o.data.set(t.px),i.putImageData(o,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function kT(e){if(e){if(ht.kind==="webgpu"&&typeof ht.readCanvasRgbaAsync=="function"){const t=Xt,r=Q;ht.readCanvasRgbaAsync().then(i=>{!i||Xt!==t||X||r!==0&&(!se[r]||se[r].closed)||Xh(e,i)}).catch(()=>{});return}Xh(e,ht.readCanvasRgba())}}function DT(){if(Hn===null)return;const e=Hn;Hn=null,kT(e)}const wf=new Map;let Nr=new Float32Array(0),yr=0,Qi=0;const Jb=8,tn=new Float32Array(20*Jb);function Wh(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function Zb(e,t,r){const i=e[t+16],o=e[t+17],a=e[t+18],l=e[t+19];if(a<i||l<o)return!0;const s=e[t],f=e[t+1],c=e[t+2],d=e[t+3],p=s+c,_=f+d;let m=Math.max(Math.min(s,p)-r,i-2),h=Math.max(Math.min(f,_)-r,o-2),v=Math.min(Math.max(s,p)+r,Math.max(i,a)+2),g=Math.min(Math.max(f,_)+r,Math.max(o,l)+2);if(v<m||g<h)return!0;if(e[t+24]>0||e[t+25]>0||e[t+26]>0||e[t+27]>0){const b=e[t+60],w=e[t+61],E=e[t+62],y=e[t+63];if(m=Math.max(m,b-2),h=Math.max(h,w-2),v=Math.min(v,Math.max(b,E)+2),g=Math.min(g,Math.max(w,y)+2),v<m||g<h)return!0}if(e[t+44]>0||e[t+45]>0||e[t+46]>0||e[t+47]>0){const b=e[t+40],w=e[t+41],E=e[t+42],y=e[t+43];if(m=Math.max(m,b-2),h=Math.max(h,w-2),v=Math.min(v,Math.max(b,E)+2),g=Math.min(g,Math.max(w,y)+2),v<m||g<h)return!0}return!1}function LT(e){if(e.heads){e.allCullable=0,e.allUnclipped=0;return}const t=e.a,r=e.masks,i=e.n;let o=1/0,a=1/0,l=-1/0,s=-1/0,f=1;for(let c=0;c<i;c++){const d=c*P,p=Wh(t,d);if(p<0||!Number.isFinite(p)){e.allCullable=0,e.allUnclipped=0;return}const _=t[d],m=t[d+1],h=t[d+2],v=t[d+3],g=t[d+16],b=t[d+17],w=t[d+18],E=t[d+19];if(!Number.isFinite(_)||!Number.isFinite(m)||!Number.isFinite(h)||!Number.isFinite(v)||!Number.isFinite(g)||!Number.isFinite(b)||!Number.isFinite(w)||!Number.isFinite(E)){e.allCullable=0,e.allUnclipped=0;return}const y=_+h,A=m+v,R=Math.min(_,y)-p,M=Math.max(_,y)+p,F=Math.min(m,A)-p,S=Math.max(m,A)+p;if(R<o&&(o=R),M>l&&(l=M),F<a&&(a=F),S>s&&(s=S),f){const L=!(t[d+24]>0||t[d+25]>0||t[d+26]>0||t[d+27]>0)&&!(t[d+44]>0||t[d+45]>0||t[d+46]>0||t[d+47]>0),C=r[c]&15,H=C===15?g<=R&&w>=M&&b<=F&&E>=S:C===0&&g<=-1e5&&w>=1e5&&b<=-1e5&&E>=1e5;(!L||!H)&&(f=0)}}e.minX=o,e.minY=a,e.maxX=l,e.maxY=s,e.allCullable=1,e.allUnclipped=f&&o>=-1e5&&l<=1e5&&a>=-1e5&&s<=1e5?1:0}function PT(e){const t=e.a,r=e.n,i=new Uint32Array(t.buffer,t.byteOffset,r*P);for(let o=0;o<r;o++){const a=o*P;if(Math.round(t[a+5])===8)return 0;const l=Wh(t,a);if(l>=0&&Zb(t,a,l))return 0;for(let s=a,f=a+P;s<f;s++){const c=i[s];if(c===2147483648||(c&2147483647)>2139095040)return 0}}return 1}x.groupSet=(e,t,r,i)=>{if(e<=0)return;if(!(i>0)||t.length<i*P||r.length<i){wf.delete(e);return}const o=new Float32Array(i*P),a=new Int32Array(i);o.set(t.length===o.length?t:t.subarray(0,o.length));for(let s=0;s<i;s++)a[s]=r[s];let l=!1;for(let s=0;s<i;s++)if(o[s*P+5]===13){l=!0;break}wf.set(e,{owner:Q,a:o,masks:a,n:i,heads:l,allCullable:-1,allUnclipped:0,minX:0,minY:0,maxX:0,maxY:0,copy:-1})};function e2(e,t,r,i,o,a){e[t+16]<r&&(e[t+16]=r),e[t+17]<i&&(e[t+17]=i),e[t+18]>o&&(e[t+18]=o),e[t+19]>a&&(e[t+19]=a)}function t2(e,t,r,i,o,a,l,s,f,c,d){const p=Qi?-1:Wh(e,t);if(p>=0&&d){const h=e[t],v=e[t+1],g=e[t+2],b=e[t+3];if(s<a||f<l||Math.max(h,h+g)+i+p<a-2||Math.min(h,h+g)+i-p>s+2||Math.max(v,v+b)+o+p<l-2||Math.min(v,v+b)+o-p>f+2)return}const _=yr*P,m=Nr;m.set(e.subarray(t,t+P),_),c&&(m[_]+=i,m[_+1]+=o,r!==0&&(r&15&&(r&1&&(m[_+16]+=i),r&2&&(m[_+17]+=o),r&4&&(m[_+18]+=i),r&8&&(m[_+19]+=o)),r&240&&(r&16&&(m[_+40]+=i),r&32&&(m[_+41]+=o),r&64&&(m[_+42]+=i),r&128&&(m[_+43]+=o)),r&245760&&(r&16384&&(m[_+60]+=i),r&32768&&(m[_+61]+=o),r&65536&&(m[_+62]+=i),r&131072&&(m[_+63]+=o))),p<0&&m[_+5]===17?(m[_+32]+=i,m[_+33]+=o,m[_+34]+=i,m[_+35]+=o,m[_+36]+=i,m[_+37]+=o,m[_+38]+=i,m[_+39]+=o):r&7936&&(r&256&&(m[_+33]+=i,m[_+34]+=o),r&512&&(m[_+52]+=o),r&1024&&(m[_+54]+=o),r&2048&&(m[_+56]+=i),r&4096&&(m[_+58]+=i)),d&&e2(m,_,a,l,s,f)),!(p>=0&&Zb(m,_,p))&&(yr++,Qi?Qi--:Math.round(m[_+5])===8&&(Qi=Math.max(0,Math.trunc(Math.fround(m[_+12]+.5)))))}function r2(e,t,r,i){const o=Math.min(r,Math.max(1,e[t+14]|0)),a=i<Jb&&wf.get(e[t+12]|0),l=e[t+13]|0;let s=0;if(a&&a.owner===Q&&(a.heads||l>=0&&l<=a.n-o)){const c=e[t],d=e[t+1],p=e[t+16],_=e[t+17],m=e[t+18],h=e[t+19],v=!!(p||_||m||h);if(!a.heads&&!Qi){if((!i&&e[t+11]>=1||v)&&(a.allCullable<0&&LT(a),a.allCullable)){if(!i&&e[t+11]>=1)return o;if(v){if(m<p||h<_||a.maxX<=1e8&&a.minX>=-1e8&&a.maxY<=1e8&&a.minY>=-1e8&&c>=-1e8&&c<=1e8&&d>=-1e8&&d<=1e8&&(a.maxX+c<p-2.0001||a.minX+c>m+2.0001||a.maxY+d<_-2.0001||a.minY+d>h+2.0001))return o;if(a.allUnclipped&&a.minX+c>=p&&a.maxX+c<=m&&a.minY+d>=_&&a.maxY+d<=h&&a.minX+c>=-1e5&&a.maxX+c<=1e5&&a.minY+d>=-1e5&&a.maxY+d<=1e5){const w=yr*P,E=Nr,y=a.masks;E.set(l===0&&o===a.n?a.a:a.a.subarray(l*P,(l+o)*P),w);for(let A=0;A<o;A++){const R=w+A*P,M=y[l+A];E[R]+=c,E[R+1]+=d,M!==0&&(M&15&&(E[R+16]+=c,E[R+17]+=d,E[R+18]+=c,E[R+19]+=d),M&240&&(M&16&&(E[R+40]+=c),M&32&&(E[R+41]+=d),M&64&&(E[R+42]+=c),M&128&&(E[R+43]+=d)),M&245760&&(M&16384&&(E[R+60]+=c),M&32768&&(E[R+61]+=d),M&65536&&(E[R+62]+=c),M&131072&&(E[R+63]+=d)),M&7936&&(M&256&&(E[R+33]+=c,E[R+34]+=d),M&512&&(E[R+52]+=d),M&1024&&(E[R+54]+=d),M&2048&&(E[R+56]+=c),M&4096&&(E[R+58]+=c))),E[R+16]<p&&(E[R+16]=p),E[R+17]<_&&(E[R+17]=_),E[R+18]>m&&(E[R+18]=m),E[R+19]>h&&(E[R+19]=h)}return yr+=o,o}}}if(!v&&c===0&&d===0&&(a.copy<0&&(a.copy=PT(a)),a.copy))return Nr.set(l===0&&o===a.n?a.a:a.a.subarray(l*P,(l+o)*P),yr*P),yr+=o,o}const g=a.a,b=a.masks;for(let w=a.heads?0:l;w<a.n&&s<o;w++){const E=w*P;if(g[E+5]!==13){t2(g,E,b[w],c,d,p,_,m,h,!0,v),s++;continue}const y=i*20;tn.set(g.subarray(E,E+20),y),tn[y]+=c,tn[y+1]+=d,tn[y+15]+=e[t+15],v&&(tn[y+16]||tn[y+17]||tn[y+18]||tn[y+19]?e2(tn,y,p,_,m,h):(tn[y+16]=p,tn[y+17]=_,tn[y+18]=m,tn[y+19]=h)),s+=r2(tn,y,o-s,i+1)}}const f=Math.min(o-s,Qi);return f&&(Nr.fill(0,yr*P,(yr+f)*P),yr+=f,Qi-=f),o}function CT(e,t){const r=Nr,i=1-t;let o=0;for(let a=e;a<yr;a++){const l=a*P,s=r[l+5];if(s===14){o++;continue}s===15&&(o=Math.max(0,o-1)),!o&&(r[l+11]*=i,s===0||s===16?r[l+15]*=i:(s===1&&r[l+4]>.5||s===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=i))}}function qh(e,t){let r=0;for(;r<t&&e[r*P+5]!==13;)r++;if(r>=t)return!1;Nr.length<t*P&&(Nr=new Float32Array(2*t*P)),yr=Qi=0;for(let i=0;i<t;){const o=i*P;if(e[o+5]!==13)t2(e,o,0,0,0,0,0,0,0,!1,!1),i++;else{const a=yr;i+=r2(e,o,t-i,0),e[o+11]&&CT(a,e[o+11])}}return!0}x.present=(e,t,r,i,o)=>{!(sr&&ht.canPresentQuiet?.())&&qh(e,t)&&(e=Nr,t=yr);const a=ht.present(e,t,r,i,o);return a==="deferred"&&Q===0&&(Fp=!0),Hn!==null&&a==="presented"&&DT(),a};function n2(){return sr&&!Li&&!mt&&!Zr&&Qt.length===0&&!ui&&!!Fe&&pt&&Fe.w===Z.width&&Fe.h===Z.height}function i2(){return n2()&&!Bo&&!Ed()&&nt<0&&!Lr&&Hn===null}function UT(){return i2()?(sr=!1,!0):!1}let fr=-1;function vd(e){if(fr===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>Ni&&(console.warn("invar: instances past "+Ni*64+" not drawn: "+t),r=Ni),!Qn||r>bs){let l=bs||16;for(;l<r;)l*=2;l>Ni&&(l=r),Qn&&n.deleteTexture(Qn),Qn=I1(b_,l),bs=l}n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Qn);const i=Math.min(t,r*64),o=i>>6,a=i&63;o>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,b_,o,n.RGBA,n.FLOAT,u,0),a>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,o,a*16,1,n.RGBA,n.FLOAT,u,o*64*P),n.activeTexture(n.TEXTURE0),fr=e}function o2(e,t){let r=0,i=0,o=0;for(let a=e;a<t;){if(Math.round(u[a*P+5])===8){a+=1+D0(a,t);continue}const l=Pe(u,a*P)|0;let s=a+1;if(l<0){for(;s<t&&(Pe(u,s*P)|0)===l;)s++;if(l!==o){o=l;const f=$e&&!af&&of.get(a),c=f&&f.end===s?f.m:Pl(a,s,t);c&&(!$e||!zm(c,0))&&(c.w>r&&(r=c.w),c.h>i&&(i=c.h))}}a=s}(r>Fo||i>ko)&&(Q1(r,i),Xi())}function wd(e,t,r,i,o,a=1,l=Z.width,s=Z.height,f=be,c=!1){const d=v0;v0=!!c&&a<.999;try{Cr.clear();const p=e*P;N0=x.env("INVAR_STRIPS")!=="0",$c=x.env("INVAR_FAST_RECT")!=="0",Pr=!1,$e=o;const _=st,m=$e,h=ce[0],v=ce[1],g=ce[2],b=ce[3];cn=l,un=s,Zn=f,n.bindFramebuffer(n.FRAMEBUFFER,st),n.viewport(0,0,l,s),o?(n.enable(n.SCISSOR_TEST),n.scissor(ce[0],ce[1],ce[2],ce[3])):n.disable(n.SCISSOR_TEST);let w=0;if(e&&a===1&&$c&&l<=4096&&s<=4096&&Number.isInteger(f)&&f>=1&&f<=4&&u[0]===0&&u[1]===0&&u[2]*f===l&&u[3]*f===s&&u[11]===1&&(u[8]===0||u[8]===1)&&(u[9]===0||u[9]===1)&&(u[10]===0||u[10]===1)&&Wm(0,l/f,s/f,u[8],u[9],u[10]))for(n.clearColor(u[8],u[9],u[10],1),w=1;w<e&&Qc(w);){const z=w*P;if(u[z+8]!==u[8]||u[z+9]!==u[9]||u[z+10]!==u[10]||u[z+11]!==1)break;w++}else n.clearColor(t,r,i,a);if(n.clear(n.COLOR_BUFFER_BIT),e===0){o&&(n.disable(n.SCISSOR_TEST),$e=!1);return}const E=sm(e,f),y=xl(16,aa,E),A=xl(1,Ep,E);vt=null,$t.fill(0),Tt.fill(0),Bc.fill(0),Oc=0,Ii=0,Cn=0,Am(),n.bindVertexArray(_o),fr!==e&&vd(e),Xi();let R=e;for(;R>0&&Math.round(u[(R-1)*P+5])===12;)R--;lf||U0(e,l/f,s/f,f);const M=e>0?pi:null,F=new Map;P0.clear();let S=0,L=!1,C=!1,H=-1;if(!w&&a>=1&&f>0){const z=l/f,q=s/f;for(;w<R&&Wm(w,z,q,t,r,i);)w++}const D=[];let W=0;const O=zs,I=2/(f>0?f:1),N=o?[ce[0]/f-I,(s-(ce[1]+ce[3]))/f-I,(ce[0]+ce[2])/f+I,(s-ce[1])/f+I]:null;let B=null;for(;w<e;){const z=Pe(u,w*P)|0,q=Math.round(u[w*P+5]);if(q===12){w++;continue}if(Cm(q)&&(S=0),q===14){if(D.length>=b0){W++,w++;continue}const $=w*P,me=Math.abs(u[$+7]),j=me<=0&&u[$+6]>.5;if(j&&w+1<e&&Math.round(u[$+P+5])===15){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Le),w+=2;continue}const[V,oe,_e,Me]=L0(u,$,me,f,l,s),ke=_e-V,ge=Me-oe,T=s-(oe+ge);if(ke<=0||ge<=0||!j&&me<=0){D.push({px0:V,py0:oe,pb0:T,w:ke,h:ge,sigma:j?-1:me,active:!1}),w++;continue}if(o&&D.length===0&&(_e+2<=ce[0]||V>=ce[0]+ce[2]+2||T+ge+2<=ce[1]||T>=ce[1]+ce[3]+2)){const We=C1(w,e,!0);if(We>=0){!j&&(!Be||ke>si||ge>fi)&&(n.activeTexture(n.TEXTURE2),Nc(ke,ge),Xi()),w=We+1;continue}}const k=D.length,te={px0:V,py0:oe,pb0:T,w:ke,h:ge,sigma:j?-1:me,active:!0};if(!k&&!j&&me>0&&Number.isFinite(me)&&ke>0&&ge>0){const We=C1(w,e);if(te.bits=U1(w,We),te.bits&&UE(te,l,s,f)){te.cachedLevel=kr.k,D.push(te),w=We;continue}}const U=k===0&&!j&&V===0&&T===0&&CE(w,e);let re=k===0&&!j&&V===0&&T>0&&!!te.bits&&!ya&&!wa&&!Ea&&!yl&&!Tl&&u[$+5]===14;if(re){const We=w+1+te.bits.length/P;re=u[We*P+5]===15;for(let wt=w+1;re&&wt<We;wt++){const Ve=wt*P;re=u[Ve+5]===0&&u[Ve+6]===0&&u[Ve+21]===0&&u[Ve+22]===0&&!(M&&M[wt])&&u[Ve+53]===0&&u[Ve+55]===0&&u[Ve+57]===0&&u[Ve+59]===0}}const we=U||re;if(we?Nc(ke,ge):NE(k,l,s),k===0&&w+1<e&&u[$+5]===14&&u[$+P+5]===15&&u[$+7]>0&&Number.isFinite(me)&&P1($)&&P1($+P)){Nc(ke,ge),Xi(),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Le),w+=2;continue}!C&&H>=0&&(o2(H,e),C=!0),te.direct=we,D.push(te),we&&(kr=null),st=we?Be[0].fb:Jr[k],$e=!0,ce[0]=V,ce[1]=T,ce[2]=ke,ce[3]=ge,n.bindFramebuffer(n.FRAMEBUFFER,st),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),Xi(),w++;continue}if(q===15){if(W>0){W--,w++;continue}if(D.length===0){w++;continue}const $=D.pop();if(!$.active){w++;continue}const me=D.length,j=$.sigma<0;let V=$.cachedLevel??0;if(!j&&$.cachedLevel===void 0){kr=null,$.direct||Nc($.w,$.h);const _e=Ns($.sigma*f,3,!1);V=_e.k;const Me=_e.sg,ke=[$.w,0,0,0],ge=[$.h,0,0,0];for(let k=1;k<=3;k++)ke[k]=ke[k-1]+1>>1,ge[k]=ge[k-1]+1>>1;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),$.direct||(n.bindFramebuffer(n.FRAMEBUFFER,Be[0].fb),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.READ_FRAMEBUFFER,Jr[me]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be[0].fb),n.blitFramebuffer($.px0,$.pb0,$.px0+$.w,$.pb0+$.h,0,0,$.w,$.h,n.COLOR_BUFFER_BIT,n.NEAREST));let T=!0;for(let k=1;k<=V&&T;k++)T=lt(Be[k-1],ke[k-1],ge[k-1],Be[k],ke[k],ge[k],1,0,0,0,!0);if(T&&Me>.3){const k=z1(V);T=lt(Be[V],ke[V],ge[V],k,ke[V],ge[V],2,Me,1,0,!0)&&lt(k,ke[V],ge[V],Be[V],ke[V],ge[V],2,Me,0,1,!0)}T?$.bits&&Be[V]?.t&&!Kc()&&(kr={...$,tw:l,th:s,sc:f,blPyW:si,blPyH:fi,k:V,gamutP3:at?1:0,bits:$.bits.slice()}):V=0}let oe=D.length-1;for(;oe>=0&&!D[oe].active;)oe--;if(oe>=0){const _e=D[oe];st=Jr[oe],$e=!0,ce[0]=_e.px0,ce[1]=_e.pb0,ce[2]=_e.w,ce[3]=_e.h}else st=_,$e=m,ce[0]=h,ce[1]=v,ce[2]=g,ce[3]=b;if(Xi(),ct.set(u.subarray(w*P,(w+1)*P)),ct[0]=$.px0/f,ct[1]=$.py0/f,ct[2]=$.w/f,ct[3]=$.h/f,ct[4]=0,ct[5]=4,ct[6]=0,ct[7]=0,ct[8]=1,ct[9]=1,ct[10]=1,j)ct[12]=$.px0/l,ct[13]=($.pb0+$.h)/s,ct[14]=$.w/l,ct[15]=-$.h/s;else{const _e=1<<V,Me=Be[V].w,ke=Be[V].h;ct[12]=0,ct[13]=$.h/(_e*ke),ct[14]=$.w/(_e*Me),ct[15]=-$.h/(_e*ke)}ct[20]=ct[21]=ct[22]=ct[23]=0,ct.fill(0,32,40),Os(4),jg(at?1:0),xm(1),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,j?kn[me]:Be[V].t),G1(ct),n.drawArraysInstanced(n.TRIANGLES,0,6,1),n.bindTexture(n.TEXTURE_2D,Qn||Le),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Le),w++;continue}if(q===8){let $=Math.round(u[w*P+12]);$<0&&($=0),w+1+$>e&&($=e-w-1);const me=w*P;if($<=0||u[me+11]<=.001||u[me+2]<=0||u[me+3]<=0){w+=1+$;continue}Aa=!0;const j=Di(),V=Math.max(u[me+7],0),oe=Math.max(u[me+14],0),_e=V*3+oe+4;let Me=u[me],ke=u[me+1],ge=u[me]+u[me+2],T=u[me+1]+u[me+3],k=1e9,te=1e9,U=-1e9,re=-1e9,we=!1,We=!1;for(let Ze=w+1;Ze<w+1+$;Ze++){const Ue=Ze*P,hs=Math.round(u[Ue+5]);if(hs===12||u[Ue+2]<=0||u[Ue+3]<=0)continue;hs!==17&&u[Ue+32]!==0&&(we=!0);const ia=hs===0&&u[Ue+23]<-.5&&u[Ue+21]===0&&u[Ue+22]===0,ll=hs===2?Math.abs(u[Ue+7])*3+(u[Ue+20]<=-2.5?14:2):ia?u[Ue+23]<=-2.5?14:9:1,gs=u[Ue]-ll,sl=u[Ue+1]-ll,_t=u[Ue]+u[Ue+2]+ll,gp=u[Ue+1]+u[Ue+3]+ll;gs<Me&&(Me=gs),sl<ke&&(ke=sl),_t>ge&&(ge=_t),gp>T&&(T=gp),gs<k&&(k=gs),sl<te&&(te=sl),_t>U&&(U=_t),gp>re&&(re=gp),We=!0}if(!We){w+=1+$;continue}let wt=u[me]-_e,Ve=u[me+1]-_e,Ft=u[me]+u[me+2]+_e,uo=u[me+1]+u[me+3]+_e;if(!we&&u[me+32]===0){const Ze=V*3+2;if(wt=Math.max(wt,k-Ze),Ve=Math.max(Ve,te-Ze),Ft=Math.min(Ft,U+Ze),uo=Math.min(uo,re+Ze),Ft<=wt||uo<=Ve){w+=1+$;continue}}else wt=Me-_e,Ve=ke-_e,Ft=ge+_e,uo=T+_e;const qr=Math.floor(wt*j)/j,po=Math.floor(Ve*j)/j,Yt=Math.min(Math.max(1,Math.ceil((Ft-qr)*j)),Math.max(ei(),2048)),tr=Math.min(Math.max(1,Math.ceil((uo-po)*j)),Math.max(ti(),2048));if(N&&!D.length&&!Ul(B||(B=Vc(nf(e))),w,N)){for(let Ze=w+1;Ze<=w+$;Ze++){const Ue=Pe(u,Ze*P)|0;Ue>0&&Ue<=Bt&&!gt.get(Ue)?.tex&&(Pr=!0)}(!Pt||Yt>ai||tr>li)&&(n.activeTexture(n.TEXTURE2),J1(Yt,tr),Xi()),w+=1+$;continue}J1(Yt,tr);const ol=vt;n.bindFramebuffer(n.FRAMEBUFFER,Pt[0].fb),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Le),n.viewport(0,0,Yt,tr),n.enable(n.SCISSOR_TEST),n.scissor(0,0,Yt,tr),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),yl=qr,Tl=po,wa=Yt/j,Ea=tr/j,ya=tr,Et++;let Kr=w+1,nc=w+1+$;for(;Kr<nc;){const Ze=Pe(u,Kr*P)|0,Ue=Math.round(u[Kr*P+5]);if(Ue===5||Ue===6||Ue===8||Ue===9||Ue===12||Ue===14||Ue===15||Ze<0){Kr++;continue}const hs=gl(Ue);let ia=Kr+1;for(;ia<nc&&(Pe(u,ia*P)|0)===Ze;){const _t=Math.round(u[ia*P+5]);if(_t===5||_t===6||_t===8||_t===9||_t===12||_t===14||_t===15||(hs?_t!==Ue:gl(_t)))break;ia++}let ll=Le,gs=1,sl=null;if(Ze>Bt){const _t=Sa(Ze);if(!_t||!_t.tex){Kr=ia;continue}ll=_t.tex,sl=_t}else if(Ze>0){const _t=gt.get(Ze);_t&&_t.tex?(ll=_t.tex,gs=_t.mips||1,sl=_t):Pr=!0}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,ll),Os(hs?Ue:En),jg(Mv(Ze,sl)),xm(gs),qi(Kr,ia-Kr),Kr=ia}const Rt=[Yt,Yt+1>>1,(Yt+1>>1)+1>>1],mo=[tr,tr+1>>1,(tr+1>>1)+1>>1],Yn=V*j;let{k:At,sg:ic}=Ns(Yn,2,!0);if(Yn>.25){n.disable(n.BLEND),Xc();let Ze=!0;for(let Ue=1;Ue<=At&&Ze;Ue++)Ze=lt(Pt[Ue-1],Rt[Ue-1],mo[Ue-1],Pt[Ue],Rt[Ue],mo[Ue],1,0,0,0);Ze&&ic>.3&&(Ze=lt(Pt[At],Rt[At],mo[At],Pt[3],Rt[At],mo[At],2,ic,1,0)&&lt(Pt[3],Rt[At],mo[At],Pt[At],Rt[At],mo[At],2,ic,0,1)),Ze||(At=0)}else At=0;yl=0,Tl=0,wa=0,Ea=0,ya=0,vt=Pt[At].t;const ps=Pt[At].w,ms=Pt[At].h,al=1<<At;$t[0]=j/al/ps,$t[1]=-j/al/ms,$t[2]=-(qr*j)/al/ps,$t[3]=(tr+po*j)/al/ms,Tt[0]=.5/ps,Tt[1]=.5/ms,Tt[2]=(Rt[At]-.5)/ps,Tt[3]=(mo[At]-.5)/ms,Xi(),Os(8),qi(w,1),vt=ol,n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Le),w+=1+$;continue}const Y=q===9,fe=z>=0&&q!==6&&gl(q),de=z===0&&q===0&&Qc(w)&&x1(),he=z===0&&!de,ve=he?lm(q,w*P):q;let Ee=ve;he&&(ve===16||ve===1)&&Dc(w*P,f)&&(Ee=ve===16?y:A);const ie=M&&z>=0?M[w]:0;let ae=w+1;for(;ae<e&&(Pe(u,ae*P)|0)===z;){const $=Math.round(u[ae*P+5]);if($===8||$===14||$===15||$===9!==Y||(z<0||fe?$!==q:!Y&&gl($))||z===0&&q===0&&Qc(ae)!==de||he&&(q===0||q===11)&&lm(q,ae*P)!==ve||z>=0&&(M?M[ae]:0)!==ie)break;Ee!==ve&&!Dc(ae*P,f)&&(Ee=ve),ae++}if(z<0){const $=z!==S;Aa=!0,H<0&&(H=w);const me=$&&o&&!D.length&&of.get(w);if(me&&me.end===ae&&!Go.has(z)&&zm(me.m,2)){S=z,L=!1,w=ae;continue}if(C||(C=!0,o2(H,e)),z!==S&&(L=gy(w,ae,e,R,t,r,i,O,M),S=z,L&&D.length===0&&C0>=0&&Go.has(z)&&(P0.add(C0),F.set(z,{bt:vt,map:Float32Array.from($t),uvc:Float32Array.from(Tt)}))),L){D.length===0&&j1(w,ae,Bc,Pn,$);const j=q===6&&u[w*P+23]>0,V=(oe,_e,Me)=>{if(Me&&Qr&&Qr.u.u_through){const ke=Ii,ge=Qr.u.u_through;for(let T=0;T<_e;T++){const k=oe+T;Ii=2,n.uniform1f(ge,2),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),qi(k,1),Ii=ke,n.uniform1f(ge,ke),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),qi(k,1)}return}qi(oe,_e)};if(q===6&&!j){let oe=w;for(;oe<ae;){const _e=c0(oe*P);let Me=oe+1;for(;Me<ae&&c0(Me*P)===_e;)Me++;Os(xl(_e,_s[_e],E)),V(oe,Me-oe,Ii>.5),oe=Me}}else{const oe=q===6?6:gl(q)?q:En;Os(oe),V(w,j?1:ae-w,(q===6||q===5&&u[w*P+22]<-.5)&&Ii>.5)}}w=ae;continue}const le=ae;if(de){for(;w<ae&&u[w*P+11]===0;)w++;if(w===ae)continue;for(;u[(ae-1)*P+11]===0;)ae--}if($e&&N&&D.length===0&&!Y&&q!==17&&(z===0||z>Bt||gt.get(z)?.tex)){const $=B||(B=Vc(nf(e)));let me=!1;for(let j=w;j<ae;j++)if(Ul($,j,N)){me=!0;break}if(!me){w=le;continue}}let pe=!1,ne=null,ee=null,ye=null;if(ie<0){const $=F.get(ie);$&&(ne=vt,ee=Float32Array.from($t),ye=Float32Array.from(Tt),vt=$.bt,$t.set($.map),Tt.set($.uvc),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Le),Et++,pe=!0)}const Ce=()=>{pe&&(vt=ne,$t.set(ee),Tt.set(ye),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Le),Et++)};de?(xt=ho,qt(ho),n.uniform2f(sc,l/f,s/f),n.uniform1f(fc,f),n.uniform1f(cc,s-_0()),n.uniform1i(uc,k1())):(he&&fe&&(Ee=xl(Ee,_s[Ee],E)),Os(fe?Ee:En));const je=Y?null:Sa(z),Vt=Q===0||z>Ia&&z<=Te,Wr=!je||!je.tex?null:Vt?je.tex:a3(se[Q],z,je);if(!Y&&z>Bt&&!Wr){z>Te&&(Pr=!0),Ce(),w=le;continue}if(!Y&&z>0&&z<=Bt&&!Wr&&(Pr=!0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Wr||Le),!de){let $;if(!Y&&!Vt&&z>0&&z<=Ia){const me=se[Q]&&se[Q].texs?se[Q].texs.get(z):null;me&&me.gamutP3!==void 0&&($=me.gamutP3)}jg(Y?at?1:0:Mv(z,je,$)),xm(Wr&&z>0&&z<=Bt&&je&&je.mips?je.mips:1)}Y?(n.enable(n.BLEND),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),qi(w,ae-w),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA)):z===0?Ey(w,ae,e):qi(w,ae-w),Ce(),w=le}P0.clear(),D.length>0&&(st=_,$e=m,ce[0]=h,ce[1]=v,ce[2]=g,ce[3]=b,n.bindFramebuffer(n.FRAMEBUFFER,st)),(o||D.length>0)&&n.disable(n.SCISSOR_TEST),$e=!1}finally{v0=d}}const De=new Map,Ia=8388608,Yl=e=>e.kind===1||e.kind===6;function a2(e){e.direct&&(e.direct=!1,e.el.removeAttribute("src"),e.el.load())}function Ef(e){e.inPicture&&!X&&xe(e.wid,()=>{fr=Mn=-1,mt=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&Xr(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=e.via2d=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function pu(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!X&&!e.doc.hidden&&xe(e.wid,()=>y0(e.wid)))}function Ed(){if(bu[Q].size)return!0;for(const e of De.values())if(e.wid===Q&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function NT(e){const t=e.el,r=t.videoWidth,i=t.videoHeight;if(t.readyState<2||!r||!i||t.error||e.doc.hidden||e.videoDenied)return!1;const o=bt();if((o?e.wgpuView:e.tex&&e.context===n&&e.glGen===An)&&!e.videoDirty)return e.videoValid;try{if(o){if(!$v(e,t))return!1}else{if(!n||n.isContextLost()||r>Ni||i>Ni||(n.activeTexture(n.TEXTURE1),(!e.tex||e.context!==n||e.glGen!==An)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=n,e.glGen=An,e.tex=l_(),!e.tex)))return!1;n.bindTexture(n.TEXTURE_2D,e.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.gamutP3=n.unpackColorSpace==="display-p3"?1:0}}catch(a){return a?.name==="SecurityError"&&(e.videoDenied=!0),!1}return Zi++,!0}function l2(e,t){if(bR(e),!De.size)return t();cn=Z.width,un=Z.height,Zn=be;const r=nf(e),i=[],o=u;for(const a of De.values())Yl(a)&&a.wid===Q&&(a.sampled=!1);for(let a=0;a<r.holesN;a++){const l=r.holes[a],s=l*P,f=De.get(Pe(o,s)-Ia);if(!f||!Yl(f)||f.wid!==Q||f.clip.style.display==="none")continue;const c=Math.max(0,o[s],o[s+16]),d=Math.max(0,o[s+1],o[s+17]),p=Math.min(cn/be,o[s]+o[s+2],o[s+18]),_=Math.min(un/be,o[s+1]+o[s+3],o[s+19]);if(!(p<=c||_<=d))for(const[m,h]of r.tidAt){if(h[0]<=l||r.kind[h[0]]!==5&&r.kind[h[0]]!==6)continue;const v=mx(r,m,e,be,null);if(!v||p<=v[0]||c>=v[2]||_<=v[1]||d>=v[3])continue;const g=f.videoRect,b=!!f.inPicture;f.sampled=!0,f.videoRect=[c,d,p-c,_-d],f.inPicture=f.videoValid=NT(f),b!==f.inPicture&&(fr=Mn=-1,f.inPicture||Zi++),sr&&!mt&&(b!==f.inPicture||f.inPicture&&f.videoDirty)&&(Qt.push(f.videoRect),g&&Zr&&Qt.push(g)),f.videoDirty=f.doc.hidden,f.inPicture&&i.push(l);break}}for(const a of De.values())if(!(a.wid!==Q||!a.videoRect||a.sampled)){if(a.inPicture&&(fr=Mn=-1,Zi++),a.inPicture&&sr&&!mt){const[l,s,f,c]=a.videoRect;Qt.push(a.videoRect),Zr&&Qt.push([l+kl/be,s+Dl/be,f,c])}a.videoRect=null,a.inPicture=!1}if(!i.length)return t();for(const a of i)r.kind[a]=o[a*P+5]=4;try{return t()}finally{for(const a of i)o[a*P+5]=9,r.f32===o&&(r.kind[a]=9)}}function s2(e,t,r){t.frameGen=0,t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null,t.frameStamp=null;const i=(a,l)=>{if(a!==t.frameGen)return;if(t.frameRequest=null,t.frameRaf=null,X||!De.has(e)){t.frameGoing=!1;return}const s=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;s!==t.frameStamp&&(t.frameStamp=s,pu(t),OT(e,t)),Ht(e),!X&&!r.paused&&!r.ended&&De.has(e)?o():t.frameGoing=!1},o=()=>{if(X){t.frameGoing=!1;return}const a=t.frameGen;r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback((l,s)=>i(a,s)):t.frameRaf=requestAnimationFrame(()=>i(a))};r.addEventListener("playing",()=>{!X&&!t.frameGoing&&(t.frameGoing=!0,o())})}function Kh(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=e.frameStamp=null,e.frameGoing=!1,e.frameGen++}const IT=-5,mu=-6;function f2(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function BT(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?IT:mu}const yf=(e,t,r)=>!X&&De.get(e)===t&&t.camGen===r;function yd(e){const t=e.stream;e.stream=null,e.lumaAsk=e.luma=null,f2(t),Kh(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,Ef(e)}function c2(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&xe(e.wid||0,()=>x.viewPlace(e.id,...e.placed))}function hu(e,t,r){yd(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,Yo(e,t,-1),Ht(e)}function OT(e,t){const r=t.lumaAsk,i=t.el;if(!r||!t.stream||!yf(e,t,r.gen)||!(i.readyState>=2))return;const o=i.videoWidth|0,a=i.videoHeight|0;if(o<=0||a<=0)return;const l=r.max>0?Math.min(1,r.max/Math.max(o,a)):1,s=Math.max(1,Math.round(o*l)),f=Math.max(1,Math.round(a*l));try{const c=t.lumaCanvas||(t.lumaCanvas=document.createElement("canvas"));c.width!==s&&(c.width=s),c.height!==f&&(c.height=f);const d=c.getContext("2d",{willReadFrequently:!0});if(!d)return;d.drawImage(i,0,0,s,f);const p=d.getImageData(0,0,s,f).data,_=new Uint8Array(s*f);for(let m=0,h=0;m<_.length;m++,h+=4)_[m]=77*p[h]+150*p[h+1]+29*p[h+2]>>8;t.luma={data:_,w:s,h:f}}catch{return}t.lumaAsk=null,x.requestFrame()}function u2(e,t){const r=++t.camGen;yd(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,c2(t),Ht(e);const i=jr.navigator||(typeof navigator<"u"?navigator:null),o=i?i.mediaDevices:null;if(jr.isSecureContext===!1||!o||typeof o.getUserMedia!="function"){hu(e,t,mu);return}const a=l=>{try{return Promise.resolve(o.getUserMedia(l))}catch(s){return Promise.reject(s)}};a({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if(yf(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return a({video:!0,audio:!1});throw l}).then(l=>{if(!yf(e,t,r)){f2(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{yf(e,t,r)&&t.stream===l&&hu(e,t,mu)})}catch{}let s;try{s=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{s=void 0}t.mirrored=s==="user"?!0:s==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,c2(t),t.el.srcObject=l;const f=()=>{yf(e,t,r)&&t.stream===l&&hu(e,t,mu)};let c;try{c=t.el.play?.()}catch{f();return}c&&typeof c.catch=="function"&&c.catch(f),Ht(e)},l=>{yf(e,t,r)&&hu(e,t,BT(l))})}let d2=0,GT=0,Ji=null;function Hh(){if(!Ji){Ji=ze.createElement("div"),Ji.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",ze.body.insertBefore(Ji,ze.body.firstChild);const e=Z||ze.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return Ji}const zT=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),XT='<script>(function(P,S){"use strict";var s=P.postMessage.bind(P);window.invarHost={post:function(t){s({invarSaid:typeof t==="string"?t:S(t)},"*")}};addEventListener("message",function(e){if(e.source===P&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)})})(parent,String);<\/script>',Vh=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},p2=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of De.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,Vh(t),x.requestFrame())};window.addEventListener("message",p2);const Td=e=>`${x.siteName||"mbui"}-preview-${e}`,WT=e=>e.startsWith(Td("")),Yh=(e,t)=>{e.said.push(JSON.stringify(t)),x.requestFrame()},Rd=(e,t)=>{e.bridged!==!1&&Yh(e,{said:JSON.stringify(t)})},qT=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},KT=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),HT=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),Yh(e,{gone:t.id})):t.type==="socket"?Rd(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?Rd(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?Rd(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&Rd(e,{p:"sendBinary",sid:t.sid,b64:qT(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),Yh(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},jl=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},Ad=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:Td("nav"),action:t,path:r},e.origin)},m2=e=>{if(!(typeof e.data?.type!="string"||!WT(e.data.type)))for(const t of De.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(Td("").length);if(r==="ready"&&!t.port){const{port1:i,port2:o}=new MessageChannel;t.port=i,i.onmessage=a=>HT(t,a.data),e.source.postMessage({type:Td("port"),streams:!0},t.origin,[o])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},x.requestFrame())}};window.addEventListener("message",m2);let Vo=null,vi=[];const VT=e=>e.kind===3&&e.seen&&e.touch!=="through",jh=()=>{if(!Z||!Vf)return;const e=[...De.values()].filter(r=>(r.wid||0)===Q&&VT(r));Z.style.pointerEvents=e.length?"none":"",e.length&&!Vo&&(Vo=ze.createElement("div"),Vo.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",ze.body.insertBefore(Vo,Hh()),Vf(Vo));const t=e.flatMap(r=>r.covers);for(;vi.length>t.length;)vi.pop().remove();t.forEach(([r,i,o,a],l)=>{vi[l]||(vi[l]=ze.createElement("div"),vi[l].style.cssText="position:fixed;z-index:2;touch-action:none",ze.body.appendChild(vi[l]),Vf(vi[l])),Object.assign(vi[l].style,{left:r+"px",top:i+"px",width:o-r+"px",height:a-i+"px"})})},Md=e=>{(e===0||fo(e))&&xe(e,jh)};x.viewSiteNext=e=>{const t=De.get(e);return t&&t.said&&t.said.length?t.said.shift():""},x.viewSiteBody=(e,t)=>{const r=De.get(e),i=r&&r.bodies&&r.bodies.get(t);return i&&r.bodies.delete(t),i||new Uint8Array(0)},x.viewSiteHead=(e,t,r,i)=>{const o=De.get(e);!o||o.kind!==3||jl(o,{id:t,head:{status:r,headers:JSON.parse(i)}})},x.viewSiteChunk=(e,t,r)=>{const i=De.get(e);if(!i||i.kind!==3)return;const o=new Uint8Array(r);jl(i,{id:t,chunk:o},[o.buffer])},x.viewSiteEnd=(e,t,r)=>{const i=De.get(e);!i||i.kind!==3||jl(i,r?{id:t,error:r}:{id:t,end:!0})},x.viewSiteState=e=>{const t=De.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},x.viewSiteLoad=(e,t)=>{const r=De.get(e);r&&r.kind===3&&Ad(r,"go",t)},x.viewTell=(e,t,r)=>{const i=De.get(e);if(i&&t===5){i.clip.style.zIndex=String(++d2);return}if(i&&i.kind===1&&t===6){if(X||i.direct||i.ready||i.url||typeof r!="string"||!r.trim()||/[\u0000-\u001f\u007f"<>{}]/.test(r))return;const o=i.el.ownerDocument;let a;try{a=new URL(r,o.baseURI)}catch{return}if(a.protocol!=="https:"&&a.protocol!=="http:"||a.origin!==o.defaultView?.origin||a.username||a.password)return;i.direct=!0,i.reads.length=0,i.waiting.clear(),i.parts.length=0,i.have=0,i.info[5]=0,i.el.src=a.href;return}if(i&&i.kind===3){if(t===2)i.touch=r.split(" ")[0],i.el.style.pointerEvents=i.touch==="through"?"none":"auto",Md(i.wid||0);else if(t===4){const o=r?r.split(" ").map(Number):[];i.covers=[];for(let a=0;a+3<o.length;a+=4)i.covers.push(o.slice(a,a+4));Md(i.wid||0)}else if(t===7){const[o,a,l,s,f]=JSON.parse(r);if(a==="open")jl(i,{type:"socket-open",sid:o,protocol:l});else if(a==="text")jl(i,{type:"socket-message",sid:o,text:l});else if(a==="binary"){const c=KT(l);jl(i,{type:"socket-message",sid:o,binary:c},[c.buffer])}else a==="close"&&jl(i,{type:"socket-close",sid:o,code:l,reason:s,failed:f})}return}!i||i.kind!==2||t===1&&(i.scripts.push(r),Vh(i))};const Yo=(e,t,r)=>{t.ready||!De.has(e)||(t.ready=!0,it(e1,e,r))};x.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==4&&e!==6&&e!==7&&!(e===3&&x.siteFrame))return 0;if(e===7){const f=t.indexOf(`
`),c=f<0?"":t.slice(0,f);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(c)?null:JSON.parse(c)}catch{d=null}if(d===null||typeof d!="object"||Array.isArray(d)||!Object.keys(d).every(p=>p==="media_needs_tap")||"media_needs_tap"in d&&typeof d.media_needs_tap!="boolean")return 0;t=t.slice(f+1),e=2}if(e===6&&t!=="front"&&t!=="back")return 0;let r=null;if(e===4){const f=Number(t);if(!Number.isInteger(f)||f<=0||(r=Ye.get(f),!r||r.closed||r.videoBinding||r.layerView))return 0}let i=!0;if(e===3&&t.indexOf(`
`)>=0){const f=t.indexOf(`
`),c=t.slice(f+1);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(c)?null:JSON.parse(c)}catch{d=null}const p=d!==null&&typeof d=="object"&&!Array.isArray(d)&&Object.keys(d).every(_=>_==="media_ask"||_==="bridged")&&(!("media_ask"in d)||typeof d.media_ask=="boolean")&&(!("bridged"in d)||typeof d.bridged=="boolean");if(p&&d.bridged===!1&&(i=!1),t=t.slice(0,f),!p||/[\r\u0000]/.test(t))return 0}const o=++GT,a=f=>(ze||document).createElement(f),l=a("div");l.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===4||e===6?"#000":"#fff");const s={kind:e,clip:l,wid:Q,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(zT(s),e===1){const f=a("video");f.playsInline=!0;for(const c of["loadeddata","seeked","emptied","error","resize"])f.addEventListener(c,()=>pu(s));f.style.cssText="position:absolute;object-fit:fill",f.addEventListener("loadedmetadata",()=>{s.state>=0&&(s.direct||!s.url||f.readyState>=2)&&(s.state=1),s.info[0]=f.duration*1e3,s.info[3]=f.videoWidth,s.info[4]=f.videoHeight,Ht(o)}),f.addEventListener("loadeddata",()=>{s.state>=0&&(s.state=1),s.info[6]=1,Yo(o,s,1),Ht(o),$h(o,s)}),f.addEventListener("error",()=>{s.state<0||(s.state=f.error?.code===4||f.error?.code===3?-4:-1,Yo(o,s,-1),Ht(o),h2(o,s))});for(const c of["play","playing","waiting","pause","stalled","ended","seeking","progress","durationchange","ratechange"])f.addEventListener(c,()=>Ht(o));f.addEventListener("canplay",()=>{Ht(o),$h(o,s)}),f.addEventListener("seeked",()=>{if(s.pendingSeek!==null){const c=s.pendingSeek;s.pendingSeek=null;const d=Math.max(0,c.ms/1e3);c.near&&typeof f.fastSeek=="function"?f.fastSeek(d):f.currentTime=d}Ht(o),$h(o,s)}),s2(o,s,f),s.el=f,s.type=t,s.scrubbing=!1,s.pendingSeek=null,s.ask=c=>{const d={id:++s.nextRead,offset:c,length:4194304};s.reads.push(d),s.waiting.set(d.id,d),s.ready||it(e1,o,0,()=>De.get(o)===s&&!s.ready&&s.waiting.has(d.id)),x.requestFrame()},s.ask(0)}else if(e===4){const f=a("canvas");f.style.cssText="position:absolute;pointer-events:none",s.el=f,s.streamId=r.id,s.state=1,s.info[6]=1,s.ctx2d=null,s.gl2=null,s.gl2Res=null,s.wgpuCtx=null,s.wgpuDeviceGen=0,s.wgpuColorSpace=null,s.drawnGen=-1,s.pointerEl=null,s.pointerUrl=null,s.closed=!1,F2(s,f),r.layerView=s,r.shown&&Sf(r,s)}else if(e===6){const f=a("video");f.muted=!0,f.playsInline=!0,f.autoplay=!0,f.setAttribute("muted",""),f.setAttribute("playsinline",""),f.style.cssText="position:absolute;object-fit:cover";for(const p of["loadeddata","emptied","resize"])f.addEventListener(p,()=>pu(s));s.id=o,f.addEventListener("error",()=>{s.stream&&De.get(o)===s&&hu(o,s,mu)});const c=()=>{!s.stream||!f.videoWidth||!f.videoHeight||(s.info[3]=f.videoWidth,s.info[4]=f.videoHeight,Ht(o))};f.addEventListener("loadedmetadata",c),f.addEventListener("resize",c);const d=()=>{!s.stream||f.error||s.state===1||!(f.readyState>=2)||!(f.videoWidth>0)||!(f.videoHeight>0)||(s.state=1,s.info[3]=f.videoWidth,s.info[4]=f.videoHeight,s.info[6]=1,Yo(o,s,1),Ht(o))};f.addEventListener("loadeddata",d),f.addEventListener("playing",d),s2(o,s,f),s.el=f,s.front=t==="front",s.mirrored=s.front,s.camGen=0,s.stream=null}else if(e===3){const f=a("iframe");f.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const c=new URL(x.siteFrame,location.href);s.origin=c.origin,s.bridged=i,s.nonce=crypto.randomUUID(),s.said=[],s.bodies=new Map,s.covers=[],s.scale=1,s.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},c.searchParams.set("n",s.nonce),c.searchParams.set("path",t),f.src=c.href,f.addEventListener("load",()=>{s.state=1,s.info[6]=1,Yo(o,s,1),Ht(o)}),f.addEventListener("error",()=>{s.state=-1,Yo(o,s,-1),Ht(o)}),s.el=f}else{const f=a("iframe");f.setAttribute("sandbox","allow-scripts"),f.style.cssText="position:absolute;border:0;background:#fff",f.addEventListener("load",()=>{s.state=1,s.info[6]=1,Yo(o,s,1),s.there=!0,Vh(s),Ht(o)}),f.addEventListener("error",()=>{s.state=-1,Yo(o,s,-1),Ht(o)}),s.said=[],s.scripts=[],s.there=!1,f.srcdoc=XT+t,s.info[5]=new TextEncoder().encode(t).length,s.el=f}return l.appendChild(s.el),l.style.zIndex=String(++d2),s.layer=Hh(),s.doc=ze,s.layer.appendChild(l),De.set(o,s),e===4&&Nd(r),e===6&&u2(o,s),o},x.viewPlace=(e,t,r,i,o,a,l,s,f,c,d=0,p=0,_=0,m=0)=>{const h=De.get(e);if(!h)return;const v=Hh();if(h.layer!==v){const R=h.wid||0;if(Yl(h)&&Ef(h),h.wid=Q,h.layer=v,h.doc!==ze)if(h.doc=ze,h.kind===3){h.port&&(h.port.close(),h.port=null);try{const M=new URL(h.el.src,location.href);M.searchParams.set("path",h.at&&h.at.path||"/"),h.el.src=M.href}catch{}}else h.kind===2&&(h.there=!1);v.appendChild(h.clip),R!==Q&&Md(R)}Yl(h)&&!c&&h.inPicture&&pu(h),Object.assign(h.clip.style,{left:a+"px",top:l+"px",width:Math.max(0,s-a)+"px",height:Math.max(0,f-l)+"px",display:c?"block":"none"});const g=Math.max(0,Math.min(i,o)/2),b=1.5/(be||1),w=R=>{const M=Math.min(Math.abs(R),g);if(!(M>0))return 0;const F=R<0?0:Math.min(Math.max((g-M)/(.25*M),0),1),S=2+.8284271247461903*F,L=Math.min(M*(1+.25*F),g),C=(Math.SQRT2*L*(1-2**(-1/S))*.995-b)/(Math.SQRT2-1);return Math.max(0,Math.min(C,M*(1-1.5*Math.sqrt(b/M))))},E=[d,p,_,m].map(w),y=E.some(R=>R>0);h.kind===6&&h.mirrored&&E.splice(0,4,E[1],E[0],E[3],E[2]);const A=h.scale||1;if(Object.assign(h.el.style,{left:t-a+"px",top:r-l+"px",width:i/A+"px",height:o/A+"px",borderRadius:y?E.map(R=>R/A+"px").join(" "):"",overflow:y?"hidden":""}),(h.kind===3||h.kind===4||h.kind===6)&&(h.placed=[t,r,i,o,a,l,s,f,c,d,p,_,m]),h.kind===4){const R=Ye.get(h.streamId);if(Nd(R),R&&R.shown&&c&&i>0&&o>0){const M=k2(h),F=Math.max(1,Math.round(i*M.dpr)),S=Math.max(1,Math.round(o*M.dpr));(!h.ctx2d&&(h.el.width!==F||h.el.height!==S)||h.drawnGen!==R.shownGen)&&vu(R,h)}}if(h.kind===3&&(h.el.style.transform=A===1?"":`scale(${A})`,h.seen=c&&s>a&&f>l?[a,l,s,f]:null,jh()),c&&x.log&&x.env("INVAR_DRAW_LOG")==="1"){const R=be||1,M=h.el.getBoundingClientRect(),F=h.clip.getBoundingClientRect(),S=Z||(ze||document).querySelector("canvas"),L=S?S.getBoundingClientRect():{left:0,top:0},C=W=>W.toFixed(4),H=(jr.getComputedStyle?jr:window).getComputedStyle(h.el),D=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(W=>parseFloat(H[W])||0);x.log(`VIEWAT ${e} ${C((M.left-L.left)*R)} ${C((M.top-L.top)*R)} ${C(M.width*R)} ${C(M.height*R)} ${C((F.left-L.left)*R)} ${C((F.top-L.top)*R)} ${C((F.right-L.left)*R)} ${C((F.bottom-L.top)*R)} ${C(Math.max(...D)*R)} ${D.map(W=>C(W*R)).join(" ")}`)}},x.viewClose=e=>{const t=G0(De,Ia,e);if(t){if(_u(t),t.kind===1&&(Kh(t),Ef(t),t.el.pause(),a2(t),t.url&&URL.revokeObjectURL(t.url)),t.kind===4){t.closed=!0;const r=Ye.get(t.streamId);if(r&&(to.delete(r),r.layerView===t&&(r.layerView=null)),t.pointerEl&&(t.pointerEl.remove(),t.pointerEl=null),t.pointerUrl=null,t.wgpuCtx){try{t.wgpuCtx.unconfigure()}catch{}t.wgpuCtx=null}Ud(t),t.ctx2d=null}t.kind===6&&(t.camGen++,yd(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),Md(t.wid||0)}},x.viewControl=(e,t,r)=>{const i=De.get(e);if(i&&i.kind===3){t===5?Ad(i,"back"):t===6?Ad(i,"forward"):t===7?Ad(i,"reload"):t===8&&r>0&&r!==i.scale&&(i.scale=r,i.placed&&x.viewPlace(e,...i.placed));return}if(i&&i.kind===6){if(t===30){const a=r>0;a!==i.front&&(i.front=a,u2(e,i));return}if(t===31){i.luma=null,i.lumaAsk=i.state<0?null:{max:r>0?Math.min(2147483647,Math.max(1,Math.floor(r))):0,gen:i.camGen};return}if(t!==21&&t!==22&&t!==23)return}else if(!i||i.kind!==1)return;const o=(a,l)=>{const s=Math.max(0,a/1e3);l&&typeof i.el.fastSeek=="function"?i.el.fastSeek(s):i.el.currentTime=s};if(t===1)i.pendingSeek=null,i.el.play().catch(()=>{});else if(t===2)i.pendingSeek=null,i.el.pause();else if(t===9){if(i.scrubbing=r>0,!i.scrubbing&&i.pendingSeek!==null&&!i.el.seeking){const a=i.pendingSeek;i.pendingSeek=null,o(a.ms,a.near)}}else if(t===3||t===11){const a=t===11;i.scrubbing&&i.el.seeking?i.pendingSeek={ms:r,near:a}:(i.pendingSeek=null,o(r,a))}else t===4?i.el.playbackRate=r:t===10?i.el.volume=Math.max(0,Math.min(1,r)):t===21?YT(e,i):t===22?jT(e,i,r):t===23&&_u(i)};function $h(e,t){X||De.get(e)!==t||!t.grabWait||t.grabWait.gen!==t.grabGen||t.el&&t.el.readyState<2||(t.grabWait=null,gu(e,t,Qh(t)))}function h2(e,t){X||De.get(e)!==t||!t.grabWait||t.grabWait.gen!==t.grabGen||(t.grabWait=null,gu(e,t,null))}function YT(e,t){if(_u(t),t.kind===1){if(t.state<0){gu(e,t,null);return}if(t.el&&t.el.readyState<2){t.grabWait={gen:t.grabGen};return}}gu(e,t,Qh(t))}function gu(e,t,r){t.still=r&&r.length?r:null,t.grab=t.still?"2":"-1";const i=t.grabGen,o=t.still?1:-1;queueMicrotask(()=>{!X&&Re&&De.get(e)===t&&t.grabGen===i&&Re(Hw,e,o)})}function _u(e){e.grabGen=(e.grabGen||0)+1,e.grab=void 0,e.still=null,e.grabWait=null}function jT(e,t,r){_u(t);const i=t.grabGen,o=l=>{!X&&De.get(e)===t&&t.grabGen===i&&gu(e,t,l)},a=()=>o(null);try{const l=g2(t,r);if(!l){a();return}l.toBlob(s=>{s?s.arrayBuffer().then(f=>o(new Uint8Array(f))).catch(a):a()},"image/jpeg",.9)}catch{a()}}x.viewText=(e,t)=>{const r=De.get(e);if(!r||t!==2||r.grab===void 0)return"";const i=r.grab;return r.grab=void 0,i},x.viewStill=e=>{const t=De.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return Qh(t)},x.viewLuma=e=>{const t=De.get(e),r=t&&t.luma||null;return r&&(t.luma=null),r};function g2(e,t){if(!e||!e.el||typeof document>"u")return null;const r=e.el,i=(r.tagName||"").toUpperCase();if(i!=="VIDEO"&&i!=="CANVAS"||i==="VIDEO"&&typeof r.readyState=="number"&&r.readyState<2)return null;const o=i==="VIDEO"?r.videoWidth|0:r.width|0,a=i==="VIDEO"?r.videoHeight|0:r.height|0;if(o<=0||a<=0)return null;const l=t>0?Math.min(1,t/Math.max(o,a)):1,s=Math.max(1,Math.round(o*l)),f=Math.max(1,Math.round(a*l)),c=document.createElement("canvas");c.width=s,c.height=f;const d=c.getContext("2d");return d?(e.kind===6&&e.mirrored&&(d.translate(s,0),d.scale(-1,1)),d.drawImage(r,0,0,s,f),c):null}function Qh(e){try{const t=g2(e,0);if(!t)return new Uint8Array(0);const r=t.toDataURL("image/png"),i=r.indexOf(",");if(i<0)return new Uint8Array(0);const o=atob(r.slice(i+1)),a=new Uint8Array(o.length);for(let l=0;l<o.length;l++)a[l]=o.charCodeAt(l);return a}catch{return new Uint8Array(0)}}x.viewInfo=(e,t)=>{const r=De.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const i=r.el.buffered,o=r.el.currentTime;r.info[8]=0;for(let a=0;a<i.length;a++)i.start(a)<=o+.001&&(r.info[8]=Math.max(r.info[8],i.end(a)*1e3));r.info[9]=r.el.ended?1:0}for(let i=0;i<10;i++)t[i]=r.info[i]||0;return r.state};const Jh=new Float64Array(10);function Ht(e){const t=De.get(e);if(!t)return;const r=x.viewInfo(e,Jh);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((i,o)=>i===Jh[o])||(t.stoodState=r,t.stoodSaid=Array.from(Jh),it($w,e,0))}x.viewReadNext=(e,t)=>{const r=De.get(e),i=r&&r.reads.shift();return i?(t[0]=i.offset,t[1]=i.length,i.id):0},x.viewReadAnswer=(e,t,r,i,o)=>{const a=De.get(e),l=a&&a.waiting.get(t);if(!l)return;if((!o||i===-2)&&a.waiting.delete(t),i===-2){a.state=-1,Yo(e,a,-1),Ht(e),h2(e,a);return}const s=new Uint8Array(r);if(a.parts.push(s),a.have+=s.length,l.got=(l.got||0)+s.length,a.info[5]=a.have,Ht(e),i>=0&&(a.total=i),!o){if(l.got>0&&(a.total<0||a.have<a.total))return a.ask(a.have);a.videoDenied=!1,a.url=URL.createObjectURL(new Blob(a.parts,{type:a.type})),a.parts.length=0,a.state===0&&(a.state=2),a.el.src=a.url,Ht(e)}};const gt=new Map;let Zh=0;function $T(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),i=r.getUint32(8,!0),o=r.getUint32(12,!0);return i<=0||o<=0||i>16384||o>16384||i*o*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:i,h:o,pixels:new Uint8Array(t.buffer,t.byteOffset+16,i*o*4)}}function _2(e,t,r,i,o,a,l,s){const f=t*r,c=f*2;for(let d=l;d<s;d++){const p=d*r,_=(d+1)*r,m=Math.floor(p/a),h=Math.floor((_-1)/a),v=d*o*4;for(let g=0;g<o;g++){const b=g*t,w=(g+1)*t,E=Math.floor(b/o),y=Math.floor((w-1)/o),A=E===y?t:(E+1)*o-b,R=E===y?0:w-y*o;let M=0,F=0,S=0,L=0;for(let I=m;I<=h;I++){const N=I*a>p?I*a:p,z=((I+1)*a<_?(I+1)*a:_)-N,q=I*t*4,Y=q+E*4;let fe=e[Y]*A,de=e[Y+1]*A,he=e[Y+2]*A,ve=e[Y+3]*A;if(E+1<y){let Ee=0,ie=0,ae=0,le=0;for(let pe=E+1;pe<y;pe++){const ne=q+pe*4;Ee+=e[ne],ie+=e[ne+1],ae+=e[ne+2],le+=e[ne+3]}fe+=Ee*o,de+=ie*o,he+=ae*o,ve+=le*o}if(y>E){const Ee=q+y*4;fe+=e[Ee]*R,de+=e[Ee+1]*R,he+=e[Ee+2]*R,ve+=e[Ee+3]*R}M+=fe*z,F+=de*z,S+=he*z,L+=ve*z}let C=Math.floor((L*2+f)/c);C>255&&(C=255);let H=Math.floor((M*2+f)/c),D=Math.floor((F*2+f)/c),W=Math.floor((S*2+f)/c);H>C&&(H=C),D>C&&(D=C),W>C&&(W=C);const O=v+g*4;i[O]=H,i[O+1]=D,i[O+2]=W,i[O+3]=C}}}function b3(e,t,r,i,o){const a=new Uint8Array(i*o*4);if(i<=t&&o<=r)return _2(e,t,r,a,i,o,0,o),a;const l=t/i,s=r/o;for(let f=0;f<o;f++){const c=(f+.5)*s-.5,d=c<0?0:c>=r?r-1:Math.floor(c),p=d+1<r?d+1:r-1,_=c<0||c>=r-1?0:c-d,m=1-_,h=d*t*4,v=p*t*4,g=f*i*4;for(let b=0;b<i;b++){const w=(b+.5)*l-.5,E=w<0?0:w>=t?t-1:Math.floor(w),y=E+1<t?E+1:t-1,A=w<0||w>=t-1?0:w-E,R=1-A,M=h+E*4,F=h+y*4,S=v+E*4,L=v+y*4,C=R*m,H=A*m,D=R*_,W=A*_;let O=Math.round(e[M+3]*C+e[F+3]*H+e[S+3]*D+e[L+3]*W);O<0?O=0:O>255&&(O=255);const I=g+b*4;for(let N=0;N<3;N++){let B=Math.round(e[M+N]*C+e[F+N]*H+e[S+N]*D+e[L+N]*W);B<0?B=0:B>O&&(B=O),a[I+N]=B}a[I+3]=O}}return a}async function eg(e,t,r,i,o,a){const l=new Uint8Array(i*o*4),s=262144,f=Math.max(1,Math.ceil(r/o)),c=Math.max(1,t*f);if(c<=s){const h=Math.max(1,Math.min(o,Math.floor(s/c)));for(let v=0;v<o;v+=h){if(await new Promise(g=>setTimeout(g,0)),!a())return null;_2(e,t,r,l,i,o,v,Math.min(o,v+h))}return l}const d=t*r,p=d*2,_=Math.max(1,Math.floor(s/Math.max(1,t))),m=new Float64Array(i*4);for(let h=0;h<o;h++){const v=h*r,g=(h+1)*r,b=Math.floor(v/o),w=Math.floor((g-1)/o);m.fill(0);for(let y=b;y<=w;y+=_){if(await new Promise(R=>setTimeout(R,0)),!a())return null;const A=Math.min(w,y+_-1);for(let R=y;R<=A;R++){const M=R*o>v?R*o:v,S=((R+1)*o<g?(R+1)*o:g)-M,L=R*t*4;for(let C=0;C<i;C++){const H=C*t,D=(C+1)*t,W=Math.floor(H/i),O=Math.floor((D-1)/i),I=W===O?t:(W+1)*i-H,N=W===O?0:D-O*i,B=L+W*4;let z=e[B]*I,q=e[B+1]*I,Y=e[B+2]*I,fe=e[B+3]*I;if(W+1<O){let he=0,ve=0,Ee=0,ie=0;for(let ae=W+1;ae<O;ae++){const le=L+ae*4;he+=e[le],ve+=e[le+1],Ee+=e[le+2],ie+=e[le+3]}z+=he*i,q+=ve*i,Y+=Ee*i,fe+=ie*i}if(O>W){const he=L+O*4;z+=e[he]*N,q+=e[he+1]*N,Y+=e[he+2]*N,fe+=e[he+3]*N}const de=C*4;m[de]+=z*S,m[de+1]+=q*S,m[de+2]+=Y*S,m[de+3]+=fe*S}}}const E=h*i*4;for(let y=0;y<i;y++){const A=y*4;let R=Math.floor((m[A+3]*2+d)/p);R>255&&(R=255);let M=Math.floor((m[A]*2+d)/p),F=Math.floor((m[A+1]*2+d)/p),S=Math.floor((m[A+2]*2+d)/p);M>R&&(M=R),F>R&&(F=R),S>R&&(S=R);const L=E+y*4;l[L]=M,l[L+1]=F,l[L+2]=S,l[L+3]=R}}return l}function Tf(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function St(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;let r=!1;for(let i=0;i<8;i++){const o=e.getError();if(typeof o!="number"||o===t)break;o===1285&&(r=!0)}return r}function xu(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}function x2(e){if(!e||typeof e.getError!="function")return{any:!1,oomOnly:!1};const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=typeof e.OUT_OF_MEMORY=="number"?e.OUT_OF_MEMORY:1285;let i=!1,o=!0;for(let a=0;a<8;a++){const l=e.getError();if(typeof l!="number"||l===t)break;i=!0,l!==r&&(o=!1)}return{any:i,oomOnly:i&&o}}const QT=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function JT(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return QT.some(r=>r.test(t))}async function ZT(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),i=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(i){const a=parseFloat(i[3]),l=parseFloat(i[4]);if(a>0&&l>0)return[a,l]}const o=t>0?Math.min(t,300):300;return[o,o]}async function b2(e,t){const r=await JT(e),i=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,o=URL.createObjectURL(i);try{const a=new Image;if(a.decoding="async",await new Promise((m,h)=>{a.onload=m,a.onerror=()=>h(new Error("image did not load")),a.src=o}),typeof a.decode=="function")try{await a.decode()}catch{}let l=a.naturalWidth||a.width||0,s=a.naturalHeight||a.height||0;if(!(l>0&&s>0)){if(!r)throw new Error("image has no size");[l,s]=await ZT(i,t)}const f=t>0?Math.min(1,t/Math.max(l,s)):1,c=Math.max(1,Math.round(l*f)),d=Math.max(1,Math.round(s*f)),p=document.createElement("canvas");return p.width=c,p.height=d,p.getContext("2d").drawImage(a,0,0,c,d),{bmp:await createImageBitmap(p),ow:Math.round(l),oh:Math.round(s),blob:i}}finally{URL.revokeObjectURL(o)}}async function Sd(e,t,r){const i=gt.get(e),o=ArrayBuffer.isView(t);if(o){const a=$T(t);if(a!==null){const l=i.gen=(i.gen||0)+1,s=()=>gt.get(e)===i&&i.gen===l;if(await Promise.resolve(),!s())return;if(!a.ok){i.state=-1,it(ut,e,-1),x.requestFrame();return}i.bytes=t,i.blob=null,i.maxPx=r,i.lostRecoverable=!1;try{if(J==="pending"&&(await x.ready,!s()||X))return;if(J==="none"){i.state=-1,it(ut,e,-1),x.requestFrame();return}if(J==="webgpu"){if(!bt()){i.state=0,i.lostRecoverable=!0;return}const v=Ae.device.limits&&Ae.device.limits.maxTextureDimension2D||4096,g=r>0?Math.min(r,v):v;let b=a.w,w=a.h,E=a.pixels;if(Math.max(b,w)>g){const R=g/Math.max(b,w);if(b=Math.max(1,Math.min(g,Math.round(a.w*R))),w=Math.max(1,Math.min(g,Math.round(a.h*R))),E=await eg(a.pixels,a.w,a.h,b,w,s),E===null||!s())return;if(!bt()){i.state=0,i.lostRecoverable=!0;return}}const y=E!==a.pixels;if(y){const R=n_(i,E.byteLength);if(R==="fallback")return;if(R==="fail"){i.state=-1,it(ut,e,-1),x.requestFrame();return}}const A=jv(b,w,E);if(A?Object.assign(i,{state:1,tex:null,wgpuTex:A.tex,wgpuView:A.view,w:b,h:w,ow:a.w,oh:a.h,mips:A.mips,gamutP3:0,cpuPixels:E,cpuPixelsOwned:y,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(y&&(hr=Math.max(0,hr-E.byteLength)),i.state=-1),!s())return;it(ut,e,i.state),x.requestFrame();return}let f=wn();if(!f||f.isContextLost&&f.isContextLost()){i.state=-1,i.lostRecoverable=!0,it(ut,e,-1),x.requestFrame();return}const c=Tf(f),d=r>0?Math.min(r,c):c;let p=a.w,_=a.h,m=a.pixels;if(Math.max(p,_)>d){const v=d/Math.max(p,_);if(p=Math.max(1,Math.min(d,Math.round(a.w*v))),_=Math.max(1,Math.min(d,Math.round(a.h*v))),m=await eg(a.pixels,a.w,a.h,p,_,s),m===null||!s())return;if(f=wn(),!f||f.isContextLost&&f.isContextLost()){i.state=0,i.lostRecoverable=!0;return}}St(f);const h=f.createTexture();if(h){if(f.bindTexture(f.TEXTURE_2D,h),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,p,_,0,f.RGBA,f.UNSIGNED_BYTE,m),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),!!(f.isContextLost&&f.isContextLost())){f.deleteTexture(h),i.state=0,i.lostRecoverable=!0;return}xu(f)?(f.deleteTexture(h),i.state=-1):(Object.assign(i,{state:1,tex:h,w:p,h:_,ow:a.w,oh:a.h,mips:El(p,_),bytes:t,blob:null,maxPx:r,lostRecoverable:!1,gamutP3:0}),rl(e))}else{if(f.isContextLost&&f.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}}catch{if(!s())return;const c=wn();if(!c||c.isContextLost&&c.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}if(!s())return;it(ut,e,i.state),x.requestFrame();return}}try{const a=o?new Blob([t]):t;let l,s,f,c=a;if(a.type&&/svg/i.test(a.type))({bmp:l,ow:s,oh:f,blob:c}=await b2(a,r));else{let _=null;try{_=await createImageBitmap(a)}catch{_=null}if(_){l=_,s=l.width,f=l.height;const m=Math.max(s,f),h=m<=4096&&r>0&&m<=r*2?1:r>0?Math.min(1,r/m):1;if(h<1){const v=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(s*h)),resizeHeight:Math.max(1,Math.round(f*h)),resizeQuality:"high"});l.close(),l=v}}else({bmp:l,ow:s,oh:f,blob:c}=await b2(a,r))}if(!gt.has(e)||J==="pending"&&(await x.ready,!gt.has(e)||X))return l.close();if(J==="none"){l.close(),i.state=-1,it(ut,e,-1),x.requestFrame();return}if(J==="webgpu"){if(!bt()){l.close(),i.state=0,i.lostRecoverable=!0;return}const _=l.width*l.height*4;i.blob=c,i.maxPx=r;const m=n_(i,_);if(m==="fallback"){l.close();return}if(m==="fail"){l.close(),i.state=-1,it(ut,e,-1),x.requestFrame();return}const h=jA(l),v=h?HA(l):null;l.close(),!h||!v?(hr=Math.max(0,hr-_),h&&h.tex&&Xr(h.tex),i.state=-1):Object.assign(i,{state:1,tex:null,wgpuTex:h.tex,wgpuView:h.view,w:h.w,h:h.h,ow:s,oh:f,mips:h.mips,gamutP3:h.gamutP3?1:0,cpuPixels:v,cpuPixelsOwned:!0,blob:c,maxPx:r,lostRecoverable:!1}),it(ut,e,i.state),x.requestFrame();return}const d=wn(),p=d.createTexture();d.bindTexture(d.TEXTURE_2D,p),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(i,{state:1,tex:p,w:l.width,h:l.height,ow:s,oh:f,mips:El(l.width,l.height),gamutP3:d.unpackColorSpace==="display-p3"?1:0,blob:c,maxPx:r}),rl(e),l.close()}catch{if(!gt.has(e))return;i.state=-1}it(ut,e,i.state),x.requestFrame()}x.imageLoad=(e,t)=>{const r=++Zh;return gt.set(r,{state:0}),fetch(e).then(i=>i.ok?i.blob():Promise.reject(i.status)).then(i=>Sd(r,i,t)).catch(()=>{const i=gt.get(r);!i||i.state!==0||(i.state=-1,it(ut,r,-1),x.requestFrame())}),r},x.imageLoadBytes=(e,t)=>{const r=++Zh;return gt.set(r,{state:0}),Sd(r,e,t),r},x.imageInfo=(e,t)=>{const r=gt.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},x.imagePixels=(e,t)=>{const r=gt.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const s=r.w*r.h*4;if(r.cpuPixels.length<s)return 0;for(let f=0;f<s;f++)t[f]=r.cpuPixels[f];return 1}if(!r.tex)return 0;const i=wn();if(!i)return 0;const o=i.getParameter(i.FRAMEBUFFER_BINDING),a=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,a),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r.tex,0);let l=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;if(l){const s=new Uint8Array(r.w*r.h*4);i.readPixels(0,0,r.w,r.h,i.RGBA,i.UNSIGNED_BYTE,s);for(let f=0;f<s.length;f++)t[f]=s[f]}return i.bindFramebuffer(i.FRAMEBUFFER,o),i.deleteFramebuffer(a),l?1:0},x.imageFree=e=>{const t=G0(gt,0,e);if(t&&(t.wgpuTex&&(Xr(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(hr=Math.max(0,hr-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=wn();r&&r.deleteTexture(t.tex)}Cs.delete(ut+":"+e)};const tg=4096,Rf=new Map;let eR=0;x.pdfProvider=null;function v2(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),s=gt.get(l.id);if(s&&s.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=wn(),i=bt()?Ae.device.limits&&Ae.device.limits.maxTextureDimension2D||tg:r?Tf(r):tg,o=t.maxPx>0?t.maxPx:1024,a=Math.max(1,Math.min(o,i,tg));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,a)).then(async l=>{const s=gt.get(t.id);if(!s||s.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){s.state=-1,it(ut,t.id,-1),x.requestFrame();return}if(J==="pending"){await x.ready;const m=gt.get(t.id);if(!m||m!==s||m.gen!==t.gen||e.closed||X)return}if(J==="none"){s.state=-1,it(ut,t.id,-1),x.requestFrame();return}if(J==="webgpu"){if(!bt()){s.state=0,s.lostRecoverable=!0;return}const m=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),h=n_(s,m.byteLength);if(h==="fallback")return;if(h==="fail"){s.state=-1,it(ut,t.id,-1),x.requestFrame();return}const v=jv(l.w,l.h,m);if(!v){hr=Math.max(0,hr-m.byteLength),s.state=-1,it(ut,t.id,-1),x.requestFrame();return}const g=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),b=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:null,wgpuTex:v.tex,wgpuView:v.view,w:l.w,h:l.h,ow:g,oh:b,mips:v.mips,gamutP3:0,cpuPixels:m,cpuPixelsOwned:!0,lostRecoverable:!1}),it(ut,t.id,1),x.requestFrame();return}const f=wn();if(!f||f.isContextLost&&f.isContextLost()){s.state=0,s.lostRecoverable=!0;return}St(f);const c=f.createTexture();if(!c){if(f.isContextLost&&f.isContextLost()){s.state=0,s.lostRecoverable=!0;return}s.state=-1,it(ut,t.id,-1),x.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(f.bindTexture(f.TEXTURE_2D,c),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,l.w,l.h,0,f.RGBA,f.UNSIGNED_BYTE,d),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),f.isContextLost&&f.isContextLost()){f.deleteTexture(c),s.state=0,s.lostRecoverable=!0;return}if(xu(f)){f.deleteTexture(c),s.state=-1,it(ut,t.id,-1),x.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),_=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:c,w:l.w,h:l.h,ow:p,oh:_,mips:El(l.w,l.h),gamutP3:0,lostRecoverable:!1}),rl(t.id),it(ut,t.id,1),x.requestFrame()},()=>{const l=gt.get(t.id);!l||l.gen!==t.gen||(l.state=-1,it(ut,t.id,-1),x.requestFrame())}).finally(()=>{e.active=!1,v2(e)})}function rg(e,t){const r=Rf.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,it(ut,e,-1),x.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),v2(r)}x.pdfOpen=e=>{const t=x.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++eR,i=typeof AbortController=="function"?new AbortController:null,o={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:i,queue:[],active:!1};return Rf.set(r,o),Promise.resolve().then(()=>t.open(e,i?{signal:i.signal}:void 0)).then(a=>{if(o.closed){if(a&&a.handle!==void 0&&typeof t.close=="function")try{t.close(a.handle)}catch{}return}if(!a||!Number.isInteger(a.pages)||a.pages<0||!a.sizes||a.sizes.length<a.pages*2){o.state=-1,o.pages=-1,it(o0,r,-1),x.requestFrame();return}o.handle=a.handle!==void 0?a.handle:r,o.pages=a.pages,o.sizes=a.sizes,o.state=1,it(o0,r,1),x.requestFrame()},()=>{o.closed||(o.state=-1,o.pages=-1,it(o0,r,-1),x.requestFrame())}),r},x.pdfPages=e=>{const t=Rf.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},x.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const i=Rf.get(e);!i||i.closed||i.state!==1||t<0||t>=i.pages||(r[0]=i.sizes[t*2]||0,r[1]=i.sizes[t*2+1]||0)},x.pdfPageLoad=(e,t,r)=>{const i=++Zh,o={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return gt.set(i,o),rg(i,o),i},x.pdfClose=e=>{const t=Rf.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const i of r){const o=gt.get(i.id);o&&o.gen===i.gen&&(o.state=-1,it(ut,i.id,-1))}if(Rf.delete(e),Cs.delete(o0+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const Bt=4194304,tR=5e3,rR=2e3,nR=.95,iR=60,oR=.04,aR=500,lR=200,sR=10,fR=180,Ye=new Map;let cR=0,Zi=0,eo=0;const uR=1500;let Fd=!1,kd=!1;const w2=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(Fd=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,i=null;const o=()=>{r||(r=!0,i!==null&&(typeof clearTimeout=="function"&&clearTimeout(i),i=null),t())};typeof setTimeout=="function"&&(i=setTimeout(()=>{i=null,o()},uR));try{e.then(a=>{Fd=!!(a&&a.supported),o()},()=>{o()})}catch{o()}})})();(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return;let e;try{e=VideoDecoder.isConfigSupported({codec:"hvc1.1.6.L123.90",codedWidth:1920,codedHeight:1080,hardwareAcceleration:"prefer-hardware",optimizeForLatency:!0})}catch{return}if(!e||typeof e.then!="function"){kd=!!(e&&e.supported);return}try{e.then(t=>{kd=!!(t&&t.supported)},()=>{})}catch{}})(),x.h264Here=()=>Fd?1:0,x.h265Here=()=>kd?1:0,x.streamLayers=()=>2;const qn=e=>String(e),dR=3;let Dd=!1,Ld=!1;function rn(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),e.layerView&&!e.layerView.closed&&Re?(Dd&&(e.streamedFromRaf=!0),e.streamedPending||(e.streamedPending=!0,queueMicrotask(()=>{e.streamedPending=!1;const r=!!e.streamedFromRaf;if(e.streamedFromRaf=!1,!X&&!e.closed&&Re){const i=Ld;r&&(Ld=!0);try{Re(jw,e.id,0)}finally{Ld=i}}}))):x.requestFrame()}}function pR(e,t,r){const i=r-t/1e3;let o=r-e.lastArrivalMs>=lR;const a=e.samples.length?e.samples[e.samples.length-1]:null;a&&Math.abs(i-a.offset)>aR&&(e.samples=[],e.lows=[],e.holdMs=0,o=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,s={time:r,offset:i,late:0};for(e.samples.push(s);e.lows.length&&e.lows[e.lows.length-1].offset>=i;)e.lows.pop();for(e.lows.push(s);e.samples[0].time<r-tR;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const f=e.lows[0].offset;s.late=i-f;const c=[];for(let p=e.samples.length-1;p>=0&&e.samples[p].time>=r-rR;p--)c.push(e.samples[p].late);c.sort((p,_)=>p-_);const d=Math.min(iR,c[Math.floor(nR*(c.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*oR),e.lastArrivalMs=r,{base:f,immediate:o}}function ng(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function mR(e,t){let r=0;for(;r<e.paced.length&&ng(e,e.paced[r],t);)r++;return r}function E2(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function hR(e,t,r,i,o){return e<=2?"idle":e>sR||o>fR?"overrun":e-t<=2?"idle":r<500||i<250?"backlog":"catchUp"}function y2(e,t,r=0){let i=mR(e,t);const o=hR(i,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(o==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),o!=="backlog"){do{const a=e.paced.shift();a.frame.close(),i--;const l=E2(a,t);rn(e,l>0?`d ${qn(a.ts)} ${l}`:`d ${qn(a.ts)}`)}while(o==="overrun"&&i>2);i<=2&&(e.backlogSince=null),o==="catchUp"&&(e.lastCatchUp=t)}}function T2(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h,gpuEpoch:t.gpuEpoch}),e.drawnThisFrame=!0;const i=E2(t,r);rn(e,i>0?`f ${qn(t.ts)} ${t.w} ${t.h} ${i}`:`f ${qn(t.ts)} ${t.w} ${t.h}`)}function R2(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>gR(e)))}function gR(e){if(e.paceRaf=0,e.closed)return;const t=Dd;Dd=!0;try{e.drawnThisFrame=!1;const r=performance.now();y2(e,r,1);let i=!1;e.paced.length&&ng(e,e.paced[0],r)&&(T2(e,e.paced.shift(),r),i=!0),(i||e.paced.length)&&R2(e)}finally{Dd=t}}function _R(e,t){const r=performance.now(),i=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),y2(e,r),i&&e.paced.length&&ng(e,e.paced[0],r)&&T2(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&R2(e)}function xR(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function Pd(e){const t=e.decodedSinceStart>0,r=e.configCodec==="hevc",i=r?"HEVC":"H.264";if(Af(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=dR){const o=!e.configBad;o&&console.warn("stream "+e.id+": pausing "+i+" decoder after repeated failures until config changes"),e.configBad=!0,r&&o&&rn(e,"b");return}rn(e,"b")}function ig(e){Af(e);const t=e.configCodec==="hevc"?kd:Fd;if(!e.config||e.closed||!t||e.configBad)return!1;const r=e.configCodec==="hevc"?"HEVC":"H.264",i=++e.gen,o=eo;let a=null;try{return a=new VideoDecoder({output:l=>{if(i!==e.gen||e.closed)return l.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const s=l.timestamp;for(;e.inside.length&&e.inside[0]<=s;)e.inside.shift();const f=e.arrivals.get(s),c=f&&f.length?f.shift():null;f&&f.length===0&&e.arrivals.delete(s);for(const p of e.arrivals.keys())if(p<s)e.arrivals.delete(p);else break;const d=performance.now();_R(e,{ts:s,frame:l,w:l.displayWidth,h:l.displayHeight,arrived:c?c.arrived:d,base:c?c.base:d-s/1e3,immediate:c?c.immediate:!1,gpuEpoch:c?c.gpuEpoch:o})},error:l=>{i!==e.gen||e.closed||(console.warn("stream "+e.id+": the "+r+" decoder failed",l),Pd(e))}}),a.configure(e.config),e.decoder=a,e.needKey=!0,!0}catch(l){if(a)try{a.close()}catch{}return console.warn("stream "+e.id+": no "+r+" decoder",l),Pd(e),!1}}function Af(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&rn(e,"d "+qn(t)),e.inside=[],xR(e),e.needKey=!0}x.streamOpen=()=>{const e=++cR;return Ye.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,streamedPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,configCodec:null,decoder:null,config:null,tex:null,shown:null,shownGen:0,shownEpoch:0,uploadedGen:0,layerView:null,closed:!1,pointerUrl:null,pointerW:0,pointerH:0,pointerHx:0,pointerHy:0,pointerX:0,pointerY:0,pointerShown:!1,jpegs:null}),e};const bu=Array.from({length:rt},()=>new Set);function A2(e){if(Zi++,!(X||_c))for(let t=0;t<(Wt?rt:1);t++)t&&!fo(t)||xe(t,()=>{bu[t].add(Bt+e.id),mn&&Oo?y0(t):x.requestFrame()})}function bR(e){const t=bu[Q];if(t.size){if(sr&&!mt){const r=[],i=(o,a=0)=>{Bm(o,o,Cl,0);const[l,s,f,c]=Cl;f>l&&c>s&&Qt.push([l-a,s-a,f-l+2*a,c-s+2*a])};for(let o=0;o<e;o++){const a=o*P,l=Math.round(u[a+5]);for(;r.length&&r[r.length-1].end<o;)r.pop();if(l===14)r.push({i:o,end:1/0,extra:0});else if(l===15)for(;r.length&&r.pop().end!==1/0;);else if(l===8){const s=3*Math.max(u[a+7],0)+Math.max(u[a+14],0)+4;r.push({i:o,end:o+D0(o,e),extra:s})}if(t.has(Pe(u,a))){i(o);for(const s of r)s.damaged||(i(s.i,s.extra),s.damaged=!0)}}}t.clear()}}let og=0;const nn=new Map;function M2(e){if(!nn.size)return!1;for(const t of nn.values())if(t.has(e))return!0;return!1}function ag(e,t){e.events.length=e.eventsHead=0,e.brokenPending=!1,e.videoNotice=t,t&&rn(e,t)}function S2(e){if(!e.shown&&!e.tex&&!e.wgpuTex)return;const{width:t,height:r}=e.videoBinding;e.shown=null,ra(Bt+e.id),L2(e);const i=!X&&!_c&&M2(e.id);ag(e,i?"f "+ ++e.shownGen+" "+t+" "+r:null),A2(e)}function Mf(e){const t=e.videoBinding;t&&(t.dispose(),og--,S2(e),e.videoBinding=null)}x.streamBindVideo=(e,t,r)=>{const i=Ye.get(e);if(X||!i||i.layerView||i.config||i.jpegs||i.decoded.length||!i.videoBinding&&(i.shown||i.events.length&&!i.videoNotice))return!1;const o=r??(i.videoGeneration??0)+1;if(!Number.isSafeInteger(o)||o<(i.videoGeneration??0))return!1;const a=typeof MediaStream<"u"&&t instanceof MediaStream,l=t?.ownerDocument?.defaultView?.HTMLVideoElement??globalThis.HTMLVideoElement;if(!a&&(!l||!(t instanceof l)))return!1;if(i.videoBinding?.source===t)return i.videoGeneration=o,!0;const s=a?document.createElement("video"):t;a&&(s.muted=s.playsInline=!0,s.srcObject=t),i.videoNotice==="b"&&x.streamNext(e),Mf(i),i.videoGeneration=o,og++;const f=i.videoBinding={source:t,width:0,height:0,framesUploaded:0,dispose:w},c=()=>!X&&i.videoBinding===f&&!f.disposed,d=typeof s.requestVideoFrameCallback=="function";let p=null,_=null;function m(E){if(!c())return;const y=s.videoWidth,A=s.videoHeight;if(!s.readyState||!y||!A||s.error){S2(i);return}if(s.readyState<2)return;const R=!i.shown||f.width!==y||f.height!==A;!R&&!E||(_=s.currentTime,i.shown=s,i.shownGen++,i.shownEpoch=eo,f.width=y,f.height=A,(R||M2(e))&&ag(i,"f "+i.shownGen+" "+y+" "+A),A2(i))}function h(){!c()||p!==null||(d?p=s.requestVideoFrameCallback(v):!s.paused&&!s.ended&&(p=requestAnimationFrame(v)))}function v(){p=null,m(d||_!==s.currentTime),h()}function g(E){m(E?.type==="seeked"),h()}const b=["loadeddata","resize","playing","seeked","emptied","error"];function w(){if(!f.disposed){f.disposed=!0;for(const E of b)s.removeEventListener(E,g);p!==null&&(d?s.cancelVideoFrameCallback(p):cancelAnimationFrame(p)),a&&(s.pause(),s.srcObject=null)}}for(const E of b)s.addEventListener(E,g);return g(),a&&s.play().catch(()=>{c()&&(Mf(i),ag(i,"b"))}),!0},x.streamUnbindVideo=(e,t)=>{const r=Ye.get(e);if(!r)return;const i=t??r.videoGeneration??0;!Number.isSafeInteger(i)||i<(r.videoGeneration??0)||(r.videoGeneration=i,r.videoNotice==="b"&&x.streamNext(e),Mf(r))},x.streamVideoStats=e=>{const t=Ye.get(e),r=t?.videoBinding;return{width:t?.shown&&r?r.width:0,height:t?.shown&&r?r.height:0,framesUploaded:r?.framesUploaded??0,ready:!!(r&&t.shown&&t.uploadedGen===t.shownGen)}};function vR(e){if(!e||e.length<23||e[0]!==1||(e[21]&3)+1===3)return null;const r=e[22];let i=23,o=!1,a=!1,l=!1;for(let v=0;v<r;v++){if(i+3>e.length||(e[i]&64)!==0)return null;const g=e[i]&63,b=e[i+1]<<8|e[i+2];i+=3;for(let w=0;w<b;w++){if(i+2>e.length)return null;const E=e[i]<<8|e[i+1];if(i+=2,E<3||i+E>e.length||(e[i]&128)!==0||(e[i+1]&7)===0||(e[i]>>1&63)!==g)return null;g===32?o=!0:g===33?a=!0:g===34&&(l=!0),i+=E}}if(i!==e.length||!o||!a||!l)return null;const s=["","A","B","C"][e[1]>>6&3],f=e[1]&32?"H":"L",c=e[1]&31;let d=0;for(let v=0;v<4;v++){const g=e[2+v];for(let b=0;b<8;b++)g&128>>b&&(d|=1<<v*8+b)}const p=(d>>>0).toString(16).toUpperCase(),_=e[12];let m=5;for(;m>=0&&e[6+m]===0;)m--;let h="";for(let v=0;v<=m;v++)h+="."+e[6+v].toString(16).toUpperCase().padStart(2,"0");return`hvc1.${s}${c}.${p}.${f}${_}${h}`}x.streamH264=(e,t,r,i)=>{const o=Ye.get(e);if(!o||o.videoBinding)return;const a=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let s="";for(let d=0;d<a.length;d++)s+=l(a[d]);const f=a.length>=4&&a[0]===1?`h264:${r}x${i}:${s}`:null,c=f!==o.configKey;o.configKey=f,o.configCodec=f?"h264":null,o.config=f?{codec:"avc1."+l(a[1])+l(a[2])+l(a[3]),description:a.slice(),codedWidth:r,codedHeight:i,optimizeForLatency:!0}:null,c&&(o.failStreak=0,o.configBad=!1),!o.config||o.configBad?Af(o):ig(o)},x.streamHevc=(e,t,r,i)=>{const o=Ye.get(e);if(!o||o.videoBinding)return;const a=new Uint8Array(t),l=r>0&&i>0?vR(a):null;let s="";if(l)for(let d=0;d<a.length;d++)s+=a[d].toString(16).padStart(2,"0");const f=l?`hevc:${r}x${i}:${s}`:null,c=f!==o.configKey;o.configKey=f,o.configCodec=f?"hevc":null,o.config=f?{codec:l,description:a.slice(),codedWidth:r,codedHeight:i,hardwareAcceleration:"prefer-hardware",optimizeForLatency:!0}:null,c&&(o.failStreak=0,o.configBad=!1),!o.config||o.configBad?(Af(o),o.config||rn(o,"b")):ig(o)},x.streamFrame=(e,t,r,i)=>{const o=Ye.get(e);if(!o||o.videoBinding)return;if(o.decoder&&o.decoder.state==="closed"&&Pd(o),!o.decoder&&(!r||!o.config||o.configBad||!ig(o))||o.needKey&&!r)return rn(o,"d "+qn(i));o.needKey=!1;const a=performance.now(),l=pR(o,i,a),s={arrived:a,base:l.base,immediate:l.immediate,gpuEpoch:eo},f=o.arrivals.get(i);f?f.push(s):o.arrivals.set(i,[s]);try{o.inside.push(i),o.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:i,data:new Uint8Array(t)}))}catch{const d=o.inside.lastIndexOf(i);d>=0&&o.inside.splice(d,1);const p=o.arrivals.get(i);if(p){const _=p.lastIndexOf(s);_>=0&&p.splice(_,1),p.length===0&&o.arrivals.delete(i)}rn(o,"d "+qn(i)),Pd(o);return}o.inside.length>=2&&rn(o,"d "+qn(o.inside.shift()))},x.streamFlush=(e,t)=>{const r=Ye.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||Af(r))},x.streamJpeg=(e,t,r)=>{const i=Ye.get(e);if(!i||i.videoBinding)return;const o=new Blob([new Uint8Array(t)],{type:"image/jpeg"});i.jpegs=(i.jpegs||Promise.resolve()).then(()=>{const a=eo;return createImageBitmap(o).then(l=>{if(i.closed)return l.close();i.decoded.push({ts:r,frame:l,w:l.width,h:l.height,gpuEpoch:a}),rn(i,`f ${qn(r)} ${l.width} ${l.height}`)},()=>rn(i,"d "+qn(r)))})},x.streamNext=e=>{const t=Ye.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.videoNotice=null,t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};const wR=`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,ER=`#version 300 es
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
}`;function F2(e,t){t.addEventListener("contextrestored",()=>{if(e.closed)return;e.ctx2d=null;const r=Ye.get(e.streamId);r&&!r.closed&&r.layerView===e&&r.shown&&Sf(r,e)}),t.addEventListener("webglcontextlost",r=>{r&&typeof r.preventDefault=="function"&&r.preventDefault(),e.gl2Res=null}),t.addEventListener("webglcontextrestored",()=>{if(e.closed)return;e.gl2Res=null;const r=Ye.get(e.streamId);r&&!r.closed&&r.layerView===e&&r.shown&&Sf(r,e)})}const yR=4,Cd=new Set;function k2(e){const t=e&&e.wid?e.wid:0;if(t===Q)return{dpr:jr&&jr.devicePixelRatio||be||1,gamutP3:!!at};const r=se[t];return r&&!r.closed?{dpr:r.hostWin&&r.hostWin.devicePixelRatio||r.dpr||1,gamutP3:!!r.surfaceGamutP3}:{dpr:be||1,gamutP3:!!at}}function Ud(e){if(e&&(Cd.delete(e),!!e.gl2)){if(e.gl2Res){try{e.gl2Res.tex&&e.gl2.deleteTexture(e.gl2Res.tex),e.gl2Res.vao&&e.gl2.deleteVertexArray(e.gl2Res.vao),e.gl2Res.prog&&e.gl2.deleteProgram(e.gl2Res.prog)}catch{}e.gl2Res=null}try{const t=e.gl2.getExtension&&e.gl2.getExtension("WEBGL_lose_context");t&&t.loseContext()}catch{}e.gl2=null}}function lg(e){const t=e&&e.el,r=e&&e.doc||ze;if(!t||!r||typeof r.createElement!="function")return!1;const i=r.createElement("canvas");return i.style.cssText=t.style.cssText,e.clip&&typeof e.clip.insertBefore=="function"&&e.clip.insertBefore(i,t),typeof t.remove=="function"&&t.remove(),e.el=i,e.ctx2d=null,e.drawnGen=-1,F2(e,i),!0}function TR(e){if(!X)for(const t of De.values()){if(t.kind!==4||t.closed||(t.wid||0)!==e||!t.placed||!t.placed[8])continue;const r=Ye.get(t.streamId);r&&!r.closed&&r.shown&&(to.delete(r),Sf(r,t))}}function RR(e,t,r,i,o,a,l){if(!e||!e.shown||!t||t.closed||!t.el||t.ctx2d||t.wgpuCtx||t.gl2Failed||!(r>0&&i>0))return!1;try{if(!t.gl2){if(!Cd.has(t)&&Cd.size>=yR||(t.gl2=t.el.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1}),!t.gl2))return!1;Cd.add(t)}const s=t.gl2;if(typeof s.isContextLost=="function"&&s.isContextLost())return t.gl2Res=null,!1;if(!t.gl2Res){const v=s.createShader(s.VERTEX_SHADER);s.shaderSource(v,wR),s.compileShader(v);const g=s.createShader(s.FRAGMENT_SHADER);s.shaderSource(g,ER),s.compileShader(g);const b=s.createProgram();if(s.attachShader(b,v),s.attachShader(b,g),s.linkProgram(b),s.deleteShader(v),s.deleteShader(g),!s.getProgramParameter(b,s.LINK_STATUS))return s.deleteProgram(b),Ud(t),t.gl2Failed=!0,lg(t),!1;const w=s.createTexture();s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,w),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);const E=s.createVertexArray(),y=s.getUniformLocation(b,"u_img"),A=s.getUniformLocation(b,"u_inv_dst"),R=s.getUniformLocation(b,"u_gamut");t.gl2Res={prog:b,tex:w,vao:E,uImg:y,uInvDst:A,uGamut:R,uploadedGen:-1,gamutP3:0,cs:null}}const f=Tf(s)||8192,c=Math.min(r|0,f),d=Math.min(i|0,f);t.el.width!==c&&(t.el.width=c),t.el.height!==d&&(t.el.height=d);const p=t.gl2Res,_=l?"display-p3":"srgb";if(p.cs!==_){let v=0;if(l&&"drawingBufferColorSpace"in s)try{s.drawingBufferColorSpace="display-p3",s.drawingBufferColorSpace==="display-p3"&&(v=1)}catch{}else if("drawingBufferColorSpace"in s)try{s.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in s)try{s.unpackColorSpace=v?"display-p3":"srgb"}catch{}p.cs=v?"display-p3":"srgb",p.uploadedGen=-1}s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,p.tex),p.uploadedGen!==e.shownGen&&(s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,e.shown),p.gamutP3=s.unpackColorSpace==="display-p3"?1:0,p.uploadedGen=e.shownGen);const m=p.cs==="display-p3"?1:0;let h=m;return p.gamutP3&&!m?h|=2:!p.gamutP3&&m&&(h|=4),s.viewport(0,0,c,d),s.useProgram(p.prog),s.bindVertexArray(p.vao),s.uniform1i(p.uImg,0),s.uniform2f(p.uInvDst,1/c,1/d),s.uniform1f(p.uGamut,h),s.drawArrays(s.TRIANGLES,0,3),t.info[3]=o,t.info[4]=a,t.drawnGen=e.shownGen,!0}catch(s){return x&&x.log&&x.log("invar glDrawStreamLayer error: "+(s&&s.message?s.message:String(s))),t.gl2Res||(Ud(t),t.gl2Failed=!0,lg(t)),!1}}const to=new Set;let ro=0;function sg(){if(ro&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(ro),ro=0,X){to.clear();return}if(to.size===0)return;const e=[...to];to.clear();for(const t of e){if(t.closed)continue;const r=t.layerView&&!t.layerView.closed?t.layerView:null;r&&Sf(t,r)}!Sn&&!ro&&typeof requestAnimationFrame=="function"&&(ro=requestAnimationFrame(sg))}function vu(e,t){if(X)return;const r=typeof document>"u"||document.visibilityState==="visible";if(ni||Ld||nt>=0||!r||typeof requestAnimationFrame!="function"){to.delete(e),Sf(e,t);return}to.add(e),!Sn&&!ro&&(ro=requestAnimationFrame(sg))}function Sf(e,t){if(!e||!e.shown||!t||t.closed||!t.el)return!1;const r=e.shown,i=(r.displayWidth||r.codedWidth||r.videoWidth||r.width||0)|0,o=(r.displayHeight||r.codedHeight||r.videoHeight||r.height||0)|0;if(!(i>0&&o>0))return!1;const a=k2(t),l=t.placed&&t.placed[2]>0?Math.max(1,Math.round(t.placed[2]*a.dpr)):i,s=t.placed&&t.placed[3]>0?Math.max(1,Math.round(t.placed[3]*a.dpr)):o;if(J==="webgpu"&&bt()&&Je&&typeof Je.wgpuDrawStreamLayer=="function"){if(Je.wgpuDrawStreamLayer(e,t,l,s,a.gamutP3))return!0;if(t.wgpuCtx)return!1}if(!t.wgpuCtx&&!t.ctx2d&&!t.gl2Failed){if(RR(e,t,l,s,i,o,a.gamutP3))return!0;if(t.gl2)return!1}if(t.wgpuCtx||t.gl2)return!1;let f=!1;if(t.el.width!==i&&(t.el.width=i,f=!0),t.el.height!==o&&(t.el.height=o,f=!0),t.ctx2d)f&&(t.ctx2d.globalCompositeOperation="copy");else try{t.ctx2d=t.el.getContext("2d"),t.ctx2d&&(t.ctx2d.globalCompositeOperation="copy")}catch{t.ctx2d=null}if(!t.ctx2d)return!1;if(typeof t.ctx2d.isContextLost=="function"&&t.ctx2d.isContextLost())return t.ctx2d=null,!1;try{return t.ctx2d.drawImage(r,0,0,i,o),t.info[3]=i,t.info[4]=o,t.drawnGen=e.shownGen,!0}catch{return!1}}function $l(e){return!!(e.layerView&&!e.layerView.closed&&e.layerView.clip&&e.layerView.clip.style.display!=="none")}const D2=3;function Ql(e,t=!1){if(!e.shown)return;const r=e.videoBinding;if(r&&(e.shown.readyState<2||!e.shown.videoWidth||!e.shown.videoHeight||e.shown.error))return;if(J==="webgpu"){bt()&&$v(e)&&(e.shownEpoch=eo,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,e.uploadedGen=e.shownGen,r&&r.framesUploaded++);return}if(!t&&e.recoverOomExhaustedGen&&e.recoverOomExhaustedGen===e.shownGen)return;const i=wn();if(!i||i.isContextLost()||r&&Math.max(e.shown.videoWidth,e.shown.videoHeight)>Ni)return;const o=!!(t||e.shownEpoch!==eo);o&&St(i),i.activeTexture(i.TEXTURE1);let a=!1;if(!e.tex){if(e.tex=i.createTexture(),!e.tex){o&&(i.isContextLost&&i.isContextLost()||(x2(i),e.recoverOomRetries=(e.recoverOomRetries||0)+1,e.recoverOomRetries>=D2&&(e.recoverOomExhaustedGen=e.shownGen)),e.uploadedGen=0);return}a=!0,i.bindTexture(i.TEXTURE_2D,e.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}i.bindTexture(i.TEXTURE_2D,e.tex);let l=!1;try{i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e.shown)}catch{l=!0}if(o||l){const s=!!(i.isContextLost&&i.isContextLost()),f=s?{any:!1,oomOnly:!1}:x2(i);if(s||l||f.any){if(a&&e.tex){try{i.deleteTexture(e.tex)}catch{}e.tex=null}if(e.uploadedGen=0,!s)if(!l&&f.oomOnly)e.recoverOomRetries=(e.recoverOomRetries||0)+1,e.recoverOomRetries>=D2&&(e.recoverOomExhaustedGen=e.shownGen);else{if(e.shown&&!r){if(typeof e.shown.close=="function")try{e.shown.close()}catch{}e.shown=null}e.recoverOomRetries=0,e.recoverOomExhaustedGen=0}return}}e.gamutP3=i.unpackColorSpace==="display-p3"?1:0,e.shownEpoch=eo,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,e.uploadedGen=e.shownGen,r&&r.framesUploaded++}function fg(e){if(!(!e||!e.pointerUrl)){if(typeof URL<"u"&&typeof URL.revokeObjectURL=="function")try{URL.revokeObjectURL(e.pointerUrl)}catch{}e.pointerUrl=null}}function Nd(e){if(!e||e.closed)return;const t=e.layerView&&!e.layerView.closed?e.layerView:null;if(!t||!t.clip)return;if(!e.pointerUrl||!(e.pointerW>0&&e.pointerH>0)){t.pointerEl&&(t.pointerEl.style.display="none",t.pointerUrl&&(t.pointerEl.src="",t.pointerUrl=null));return}if(!t.pointerEl){const f=(t.doc||ze||document).createElement("img");f.alt="",f.draggable=!1,f.style.cssText="position:absolute;pointer-events:none;user-select:none;max-width:none;max-height:none;z-index:1;display:none",t.clip.appendChild(f),t.pointerEl=f}if(t.pointerUrl!==e.pointerUrl&&(t.pointerEl.src=e.pointerUrl,t.pointerUrl=e.pointerUrl),!e.pointerShown||!t.placed||!t.placed[8]){t.pointerEl.style.display="none";return}const[r,i,o,a,l,s]=t.placed;Object.assign(t.pointerEl.style,{left:r-l+e.pointerX*o-e.pointerHx+"px",top:i-s+e.pointerY*a-e.pointerHy+"px",width:e.pointerW+"px",height:e.pointerH+"px",display:"block"})}x.streamPointer=(e,t,r,i,o,a)=>{const l=Ye.get(e);if(!l||l.closed)return;fg(l);const s=t&&t.length?new Uint8Array(t):null;s&&Number.isFinite(r)&&Number.isFinite(i)&&r>0&&i>0&&typeof URL<"u"&&typeof URL.createObjectURL=="function"?(l.pointerUrl=URL.createObjectURL(new Blob([s],{type:"image/png"})),l.pointerW=r,l.pointerH=i,l.pointerHx=Number.isFinite(o)?o:0,l.pointerHy=Number.isFinite(a)?a:0):(l.pointerW=0,l.pointerH=0,l.pointerHx=0,l.pointerHy=0),Nd(l)},x.streamPointerAt=(e,t,r,i)=>{const o=Ye.get(e);if(!o||o.closed)return;const a=Number.isFinite(t)&&Number.isFinite(r);a&&(o.pointerX=t,o.pointerY=r),o.pointerShown=!!i&&a,Nd(o)},x.streamPicture=(e,t,r)=>{const i=Ye.get(e),o=()=>{if(r&&typeof r.close=="function")try{r.close()}catch{}};if(!i||i.closed||i.videoBinding||!r)return o(),!1;const a=(r.displayWidth??r.codedWidth??r.width??0)|0,l=(r.displayHeight??r.codedHeight??r.height??0)|0;return a>0&&l>0?(i.decoded.push({ts:t,frame:r,w:a,h:l,gpuEpoch:eo}),rn(i,`f ${qn(t)} ${a} ${l}`),!0):(o(),!1)},x.streamShow=(e,t)=>{const r=Ye.get(e);if(!r)return;let i=-1;for(let l=r.decoded.length-1;l>=0;l--)if(r.decoded[l].ts===t){i=l;break}if(i<0)return;const o=r.decoded[i];r.decoded=r.decoded.filter(l=>l.ts>t?!0:(l!==o&&l.frame&&typeof l.frame.close=="function"&&l.frame.close(),!1)),r.shown&&typeof r.shown.close=="function"&&r.shown.close(),r.shown=o.frame,r.shownEpoch=o.gpuEpoch??0,r.shownGen=(r.shownGen||0)+1,r.recoverOomRetries=0,r.recoverOomExhaustedGen=0;const a=r.layerView&&!r.layerView.closed?r.layerView:null;a&&(vu(r,a),a.clip&&a.clip.style.display!=="none")||(Zi++,Ql(r))},x.streamClose=e=>{const t=G0(Ye,Bt,e);if(t){for(const[r,i]of nn)i.delete(e)&&!i.size&&nn.delete(r);Mf(t),Af(t),to.delete(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1,t.streamedPending=!1,t.streamedFromRaf=!1,t.layerView&&(t.layerView.pointerEl&&(t.layerView.pointerEl.remove(),t.layerView.pointerEl=null),t.layerView.pointerUrl=null,t.layerView.streamId=0,t.layerView=null),fg(t),t.pointerShown=!1;for(const r of t.decoded)r.frame&&typeof r.frame.close=="function"&&r.frame.close();t.decoded=[],t.shown&&typeof t.shown.close=="function"&&t.shown.close(),t.shown=null,L2(t),Zi++}};function L2(e){if(e.uploadedGen=0,e.slBg=null,e.slBgView=null,e.slBgGen=0,e.wgpuTex&&(Xr(e.wgpuTex),e.wgpuTex=null,e.wgpuView=null),e.via2d=null,e.tex){const t=wn();t&&t.deleteTexture(e.tex),e.tex=null}}const AR=new Intl.Segmenter(void 0,{granularity:"grapheme"}),cg=e=>!e||typeof e.isContextLost=="function"&&e.isContextLost();let Ff=null,Kn=null,Id=null,Bd=null;const ug=16384,MR=512,P2=64,xn=new Map,Ba=new Map,kf=new Map;let Ir=0,no=0;const dg=new Map,C2=Array.from({length:128},(e,t)=>String.fromCharCode(t)),io=[];let Df=0,Qe=null;const U2=2048,pg=8*1024*1024,SR=2048,FR=32,kR=5,DR=3,N2=120,LR=.5,I2=120,PR=150,Br=new Map;let Lf=0;const Ot=new Set;let Jl=0,Zl=0,B2=0,jo=null,es=null,Od=null,Gd=null,zd=null,wu=!1;const wi=()=>wu||cg(Od);let Oa="",Ga="";function Xd(e,t,r){e&&(t&&typeof e.removeEventListener=="function"&&e.removeEventListener("contextlost",t),r&&typeof e.removeEventListener=="function"&&e.removeEventListener("contextrestored",r),e.width=0,e.height=0)}function CR(){Xd(Ff,Id,Bd),Ff=Kn=Id=Bd=null,Xd(es,Gd,zd),es=Od=Gd=zd=null,wu=!1,Oa=Ga=""}function O2(){Xd(Ff,Id,Bd);const e=document.createElement("canvas"),t=e.getContext("2d"),r=()=>{e===Ff&&(Oa="")},i=()=>{e!==Ff||X||(Oa="",!(J==="webgl2"&&(!n||n.isContextLost()))&&(Or(),x.requestFrame()))};typeof e.addEventListener=="function"&&(e.addEventListener("contextlost",r),e.addEventListener("contextrestored",i)),Ff=e,Kn=t,Id=r,Bd=i,Oa=""}function G2(){Xd(es,Gd,zd);const e=document.createElement("canvas"),t=e.getContext("2d",{willReadFrequently:!0});e.width=e.height=0;const r=()=>{e===es&&(wu=!0,Ga="",qa(),Qe=null)},i=()=>{e!==es||X||(wu=!1,Ga="",t&&(t.fillStyle="#000",t.textBaseline="alphabetic"),!(J==="webgl2"&&(!n||n.isContextLost()))&&(Or(),x.requestFrame()))};typeof e.addEventListener=="function"&&(e.addEventListener("contextlost",r),e.addEventListener("contextrestored",i)),es=e,Od=t,Gd=r,zd=i,wu=cg(t),Ga=""}function mg(){_A(),O2(),G2()}O2(),G2();const hg=e=>{e!==Oa&&(Kn.font=e,Oa=e)},oo=new Set,ts=e=>{const t=e>>8&31;return t?oo.has(t)?t:0:e&2?oo.has(3)?3:0:e&4?0:e&16&&oo.has(2)?2:oo.has(1)?1:0},Pf=new Map,UR=e=>{const t=Pf.get(e)||0;return t>0&&t!==e&&oo.has(t)?`"mbface${t}", `:""},NR=(e,t)=>{let r=t,i=1/0;for(const o of ao.get(e)||[]){if(!o.reg)continue;if(!o.weight)return t;const a=Math.abs(o.weight-t);a<i&&(i=a,r=o.weight)}return r},za=(e,t,r)=>{const i=r&2?pw:r&4?dw:uw,o=ts(r),a=o?NR(o,t):t,l=o&&r&32?xg(r):null,s=l&&WR(o,l)?`"mbface${o}${l.suffix}", `:"",f=o&&r&64&&qR(o)?`"mbface${o}n", `:"",c=o?UR(o):"";return`${r&1?"italic ":""}${a} ${e}px ${o?`${s}${f}"mbface${o}", ${c}${i}`:i}`},ao=new Map,Ei=new Map,gg=new WeakMap,_g=e=>[e.family,e.style,e.weight,e.stretch,e.unicodeRange,e.variant,e.featureSettings,e.variationSettings,e.ascentOverride,e.descentOverride,e.lineGapOverride,e.sizeAdjust].join("|");let IR=1;const Xa=(e,t,r)=>{const i=new FontFace(e,t,r);return gg.set(i,[IR++,e,t,r,_g(i)]),i},rs=[{suffix:"t",feats:'"tnum" 1',featsCsv:"tnum=1",kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',featsCsv:"tnum=1,pwid=1",kind:3,faces:new Map,cjk:new Map}],xg=e=>rs[e&64?1:0],bg=e=>{if(!(e&32))return!1;const t=ts(e);return t!==0&&xg(e).faces.get(t)===!0},BR=(e,t,r)=>{const i=Tu(e,t),o=Rg(Kd(e),r.featsCsv);return o?i.featureSettings=o:delete i.featureSettings,i},vg=(e,t,r)=>{try{return Xa(`mbface${e}${r.suffix}`,t.src,BR(e,t.weight,r))}catch{return null}},OR=e=>rs.filter((t,r)=>t.faces.has(e)||r===0&&e<Eu),z2=(e,t,r)=>Promise.all(r.map(i=>{const o=vg(e,t,i);return o?o.load().then(()=>[i,o],()=>[i,null]):[i,null]})),X2=(e,t,r,i,o)=>{for(const[a,l]of r)l&&If(e,t,a.kind,l,i,o)?a.faces.set(e,!0):a.faces.get(e)===!1&&a.faces.set(e,null)},GR=(e,t,r,i,o)=>{const a=vg(e,t,r);return a?a.load().then(()=>If(e,t,r.kind,a,i,o),()=>!1):Promise.resolve(!1)},zR=(e,t,r,i,o)=>{(cr.get(e)||0)===r&&(i?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(i||o)&&(Nf(e),Or(),x.requestFrame()))},XR=(e,t,r)=>{const i=$o.get(e);return(i||[]).map(([o,,a])=>{const l={...a};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let s;try{s=Xa(`mbface${e}${t.suffix}`,o,l)}catch{return Promise.resolve(!1)}return s.load().then(()=>(cr.get(e)||0)!==r||$o.get(e)!==i?!1:(Bf.get(e).push(s),document.fonts.add(s),!0),()=>!1)})},Wd=(e,t,r)=>{const i=$o.get(e);if(!i)return Promise.resolve([]);const o=t.cjk.get(e);if(o&&o.gen===r&&o.files===i)return o.all;const a=Promise.all(XR(e,t,r));return t.cjk.set(e,{gen:r,files:i,all:a}),a},WR=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const i=cr.get(e)||0,o=Wa.get(e)||0,a=[...ao.get(e)||[]];return Promise.all([Promise.all(a.map(l=>GR(e,l,t,i,o))),Wd(e,t,i)]).then(([l,s])=>{zR(e,t,i,l.some(Boolean),s.some(Boolean))},()=>{}),!1},qR=e=>{const t=Ei.get(e);if(t!==void 0)return t;Ei.set(e,!1);const r=cr.get(e)||0,i=Wa.get(e)||0,o=$o.get(e),a=[...ao.get(e)||[]];let l=!1;const s=a.map(f=>{const c=Tu(e,f.weight),d=Rg(Kd(e),"pwid=1");d?c.featureSettings=d:delete c.featureSettings;const p=Xa(`mbface${e}n`,f.src,c);return p.load().then(()=>{If(e,f,1,p,r,i)&&(Nf(e),l=!0)},()=>{})});for(const[f,,c]of o||[]){const d={...c};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const p=Xa(`mbface${e}n`,f,d);s.push(p.load().then(()=>{(cr.get(e)||0)===r&&$o.get(e)===o&&(Bf.get(e).push(p),document.fonts.add(p),l=!0)},()=>{}))}return Promise.all(s).then(()=>{(cr.get(e)||0)===r&&(l?(Ei.set(e,!0),Nf(e),Or(),x.requestFrame()):Ei.get(e)===!1&&(Ei.set(e,!0),Or(),x.requestFrame()))},()=>{}),!1},KR=(e,t,r)=>{ao.has(e)||ao.set(e,[]);const i={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return ao.get(e).push(i),i};let qd=!1,wg=!1;const Eg=()=>{qa(),Df++,wg=!1},Eu=7,Or=()=>{Eg(),Oa=Ga="",xn.clear(),Ba.clear(),kf.clear(),Ir=0,no++,Qe=null,qd=!0},HR=e=>{let t=!1;const r=[];for(const[i,o]of Pf)o!==e||i===e||(i<Eu?t=!0:r.push(i));return{whole:t,tries:r}},yg=e=>{const t=e>0&&e<32?HR(e):{whole:!1,tries:[]};for(const r of t.tries)Uf(r),kf.delete(r);if(t.whole){Or();return}if(e>=Eu&&e<32){qa(),Oa=Ga="",xn.clear(),Ba.clear(),kf.delete(e),Ir=0,no++,Qe=null;return}Or()},VR=65536;function YR(){ni||!qd&&io.length<=VR||((!qd||wg)&&Or(),qa(),dg.clear(),io.length=0,qd=!1)}const cr=new Map,Wa=new Map,Tg=new Map,yu=new Set,ns=new Map,Cf=(e,t,r)=>{for(let i=0;i<e.length;i++)if(e[i][0]===t){e[i][1]=r;return}e.push([t,r])},W2=(e,t)=>{if(t)for(const r of String(t).split(",")){const i=r.indexOf("=");if(i!==4||i+1>=r.length)continue;const o=Number(r.slice(i+1));Number.isInteger(o)&&Cf(e,r.slice(0,4),o)}},q2=e=>e.map(([t,r])=>`"${t}" ${r}`).join(", "),Rg=(e,t)=>{const r=e.map(([i,o])=>[i,o]);return W2(r,t),q2(r)},jR=e=>{const t=(cr.get(e)||0)+1;return cr.set(e,t),t},K2=e=>{const t=(Wa.get(e)||0)+1;return Wa.set(e,t),t},Uf=e=>{if(e<Eu)return 0;const t=(Tg.get(e)||0)+1;return Tg.set(e,t),t},Nf=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of ao.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of Bf.get(e)||[])t(r)},$R=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],If=(e,t,r,i,o,a)=>{if((cr.get(e)||0)!==o)return!1;const[l,s]=$R[r],f=t[l];return f&&t[s]>=a?!1:(f&&document.fonts.delete(f),t[l]=i,t[s]=a,document.fonts.add(i),!0)},Kd=e=>{const t=[];return ns.has(e)?W2(t,ns.get(e)):(e===1||e===2)&&(Cf(t,"cv11",1),Cf(t,"ss01",1)),yu.has(e)&&(Cf(t,"calt",0),Cf(t,"liga",0),Cf(t,"clig",0)),t},Tu=(e,t)=>{const r=q2(Kd(e));return{weight:t?String(t):"1 1000",...r?{featureSettings:r}:{}}},Ag=(e,t,r)=>{const i=cr.get(e)||0,o=Wa.get(e)||0;let a;try{a=Xa(`mbface${e}`,t,Tu(e,r))}catch(p){return(cr.get(e)||0)===i&&da("invar:face",{face:e,weight:r,ok:!1,error:p}),Promise.resolve(!1)}let l;const s=new Promise(p=>{l=p}),f=KR(e,t,r);f.settle=(p,_)=>{f.settled||(f.settled=!0,(cr.get(e)||0)===i?(da("invar:face",p?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:_}),l(!!p)):l(!1))};const c=OR(e);for(const p of c)p.faces.has(e)||p.faces.set(e,!1);const d=Promise.all([z2(e,f,c),...c.map(p=>Wd(e,p,i))]);return a.load().then(()=>d).then(([p])=>{if((cr.get(e)||0)!==i){f.settle(!1);return}if((Wa.get(e)||0)===o){if(!If(e,f,0,a,i,o)){f.settle(!1);return}X2(e,f,p,i,o),Nf(e),oo.add(e),Uf(e),Or(),x.requestFrame(),f.settle(!0)}},p=>{if((cr.get(e)||0)!==i){f.settle(!1);return}(Wa.get(e)||0)===o&&f.settle(!1,p)}),s},Mg=e=>e>0&&e<32&&typeof FontFace=="function";x.faceAdd=(e,t,r)=>Mg(e)?(Ag(e,`url(${JSON.stringify(t)})`,r),!0):!1,x.faceAddBytes=(e,t,r)=>Mg(e)?(Ag(e,t,r),!0):!1,x.faceAddAsync=(e,t,r)=>Mg(e)?Ag(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1);const H2=e=>{const t=ao.get(e);if(!t||!t.length||typeof FontFace!="function")return;const r=cr.get(e)||0,i=K2(e),o=Ei.has(e),a=rs.filter(d=>d.faces.has(e)),l=[...t],s=[],f=[],c=()=>(cr.get(e)||0)===r&&(Wa.get(e)||0)===i;for(const d of l){const p=!d.settled;let _;try{_=Xa(`mbface${e}`,d.src,Tu(e,d.weight))}catch(m){p&&d.settle&&c()&&d.settle(!1,m);continue}if(p){const m=Promise.all([z2(e,d,a),...a.map(h=>Wd(e,h,r))]);_.load().then(()=>m).then(([h])=>{c()&&If(e,d,0,_,r,i)&&(X2(e,d,h,r,i),oo.add(e),Nf(e),Uf(e),Or(),x.requestFrame(),!d.settled&&d.settle&&d.settle(!0))},h=>{c()&&!d.settled&&d.settle&&d.settle(!1,h)})}else f.push(_.load().then(()=>{s.push({entry:d,kind:0,ff:_})},()=>{}))}if(o)for(const d of l){const p=Tu(e,d.weight),_=Rg(Kd(e),"pwid=1");_?p.featureSettings=_:delete p.featureSettings;let m;try{m=Xa(`mbface${e}n`,d.src,p)}catch{continue}f.push(m.load().then(()=>{s.push({entry:d,kind:1,ff:m})},()=>{}))}for(const d of a)for(const p of l){if(!p.settled)continue;const _=vg(e,p,d);_&&f.push(_.load().then(()=>{s.push({entry:p,kind:d.kind,ff:_})},()=>{}))}f.length&&Promise.all(f).then(()=>{if(!c())return;let d=0;const p=new Set;for(const{entry:_,kind:m,ff:h}of s)If(e,_,m,h,r,i)&&(d++,p.add(m));if(d){oo.add(e),Nf(e),o&&Ei.get(e)===!1&&Ei.set(e,!0);for(const _ of a)p.has(_.kind)&&_.faces.get(e)!==!0&&_.faces.set(e,!0);Uf(e),Or(),x.requestFrame()}})};x.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;yu.has(e)!==r&&(r?yu.add(e):yu.delete(e),H2(e))},x.faceSetFeatures=(e,t,r)=>{if(!(e>0&&e<32))return;const i=!!t,o=i?String(r||""):"";ns.has(e)===i&&(!i||ns.get(e)===o)||(i?ns.set(e,o):ns.delete(e),H2(e))},x.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(Pf.get(e)||0)!==r&&(r?Pf.set(e,r):Pf.delete(e),Uf(e),yg(e),x.requestFrame())},x.setHostAutospace=()=>{},x.localFontInfo=()=>"";const QR="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",JR=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],ZR={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},eA=(e,t)=>{const r=[];for(const i of e){for(const o of ZR[t])r.push(`local(${JSON.stringify(`${i} ${o}`)})`),r.push(`local(${JSON.stringify(`${i.replace(/ /g,"")}-${o}`)})`);t===400&&r.push(`local(${JSON.stringify(i)})`)}return r.join(", ")},$o=new Map,Bf=new Map,V2=e=>{$o.delete(e);for(const t of rs)t.cjk.delete(e);for(const t of Bf.get(e)||[])document.fonts.delete(t);Bf.delete(e)};x.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const i=Number.isFinite(t)?Math.round(t/100)*100:100,o=Array.isArray(r)&&r.length?r.map(String):JR;V2(e);const a=[];for(let d=100;d<=900;d+=100){const p=Math.min(900,Math.max(100,d+i));a.push([eA(o,p),d,{weight:String(d),unicodeRange:QR}])}$o.set(e,a);const l=[];Bf.set(e,l);const s=Ei.has(e),f=rs.filter(d=>d.faces.has(e)),c=(d,[p,,_],m)=>{const h=Xa(d,p,{..._,...m});return h.load().then(()=>$o.get(e)!==a?!1:(document.fonts.add(h),l.push(h),!0),()=>!1)};return Promise.all([...a.map(d=>c(`mbface${e}`,d,{})),...s?a.map(d=>c(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...f.map(d=>Wd(e,d,cr.get(e)||0).then(p=>p.some(Boolean)))]).then(d=>{$o.get(e)!==a||!d.some(p=>p)||(oo.add(e),Or(),x.requestFrame())}),!0},x.faceClear=e=>{jR(e),K2(e),Uf(e);const t=ao.get(e);if(yu.delete(e),ns.delete(e),ao.delete(e),t)for(const o of t)!o.settled&&o.settle&&o.settle(!1);V2(e),Ei.delete(e);for(const o of rs)o.faces.delete(e);const r=Pf.delete(e);if(!oo.delete(e)){r&&yg(e);return}const i=[`mbface${e}`,`mbface${e}n`,...rs.map(o=>`mbface${e}${o.suffix}`)];for(const o of[...document.fonts])i.includes(o.family.replace(/"/g,""))&&document.fonts.delete(o);yg(e)},x.fontMetrics=(e,t,r,i)=>{const o=za(e,t,r);let a=Ba.get(o);if(a===void 0){hg(o);const l=Kn.measureText("H"),s=l.actualBoundingBoxAscent;a=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(s)&&s>0?s:-1],Ba.size>256&&Ba.clear(),Ba.set(o,a)}i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[0],i[4]=a[1],i[5]=0};const tA=new Float64Array(6);x.fontCapHeight=(e,t,r)=>{const i=za(e,t,r);let o=Ba.get(i);return o===void 0&&(x.fontMetrics(e,t,r,tA),o=Ba.get(i),o===void 0)?-1:o[3]};const Y2=(e,t,r)=>{const i=ts(r),o=i>=Eu&&Tg.get(i)||0,a=o?e+""+t+""+r+""+o:e+""+t+""+r;let l=dg.get(a);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},dg.set(a,l)),l},Of=(e,t,r,i,o)=>{let a=e.ascii[t];return a<0&&(a=io.length,io.push({c:C2[t],size:r,weight:i,style:o}),e.ascii[t]=a),a},is=(e,t,r,i,o)=>{let a=e.other.get(t);return a===void 0&&(a=io.length,io.push({c:t,size:r,weight:i,style:o}),e.other.set(t,a)),a},rA=(e,t,r,i)=>{const o=Y2(t,r,i);if(e.length===1){const a=e.charCodeAt(0);if(a<128)return Of(o,a,t,r,i)}return is(o,e,t,r,i)};x.textKey=rA;const j2=e=>{let t=xn.get(e);if(t!==void 0)return xn.size>64&&(xn.delete(e),xn.set(e,t)),t;if(xn.size>=MR){const r=xn.keys().next().value,i=xn.get(r);xn.delete(r),Ir-=i.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},xn.set(e,t),t},Gf=e=>{if(Ir<ug)return;for(const[r,i]of xn)if(i!==e&&(xn.delete(r),Ir-=i.count,Ir<ug))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,Ir-=t,Ir<ug)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,Ir-=e.count,e.count=0)},os=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=Kn.measureText(C2[t]).width,Gf(e),e.asciiAdv[t]=r,e.count++,Ir++),r},zf=(e,t)=>{if(t.length===1){const i=t.charCodeAt(0);if(i<128)return os(e,i)}let r=e.charAdv.get(t);return r===void 0&&(r=Kn.measureText(t).width,Gf(e),e.charAdv.set(t,r),e.count++,Ir++),r},nA=(e,t,r,i)=>{const o=i?e.pairAdvNoLig:e.pairAdv,a=t<<7|r;let l=o.get(a);return l===void 0&&(l=Kn.measureText(i?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,Gf(e),o.set(a,l),e.count++,Ir++),l},Sg=(e,t,r)=>{const i=r?e.prefixAdvNoLig:e.prefixAdv;let o=i.get(t);return o===void 0&&(o=Kn.measureText(t).width,Gf(e),i.set(t,o),e.count++,Ir++),o},Hd=e=>e.length===1&&e>="0"&&e<="9",$2=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const i=os(e,r);i>t&&(t=i)}e.tabW=t}return e.tabW},Q2=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},iA=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,J2=e=>e===32||e===9||e===10||e===12288,Z2=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let yi=256,Vd=new Uint16Array(yi),bn=new Float64Array(yi),Tr=new Float64Array(yi),Yd=new Float64Array(yi);const Fg=e=>{if(!(e<=yi)){for(;yi<e;)yi<<=1;Vd=new Uint16Array(yi),bn=new Float64Array(yi),Tr=new Float64Array(yi),Yd=new Float64Array(yi)}},ev=(e,t,r,i,o)=>{Fg(r);for(let d=0;d<r;d++){const p=t.charCodeAt(d);Vd[d]=p,bn[d]=os(e,p)}const a=i?t.split("").join("\u200C"):t,l=Kn.measureText(a).width;let s=bn[0];Tr[0]=0;for(let d=1;d<r;d++){const p=nA(e,Vd[d-1],Vd[d],i);s+=p-bn[d-1],Tr[d]=s-bn[d]}const f=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-s)>f){Tr[0]=0;for(let d=1;d<r-1;d++){const p=i?a.slice(0,d*2+1):t.slice(0,d+1);Tr[d]=Sg(e,p,i)-bn[d]}Tr[r-1]=l-bn[r-1]}const c=o?new Float64Array(r):Yd;for(let d=0;d<r;d++){const _=(d+1<r?Tr[d+1]:l)-Tr[d];c[d]=_>0?_:0}return c},oA=(e,t,r,i,o)=>{Fg(r);for(let f=0;f<r;f++){const c=t.charCodeAt(f);bn[f]=c<128?os(e,c):zf(e,t[f])}const a=i?t.split("").join("\u200C"):t;Tr[0]=0;let l=bn[0];for(let f=1;f<r;f++){const c=i?a.slice(0,f*2+1):t.slice(0,f+1);l=Sg(e,c,i),Tr[f]=l-bn[f]}const s=o?new Float64Array(r):Yd;for(let f=0;f<r;f++){const d=(f+1<r?Tr[f+1]:l)-Tr[f];s[f]=d>0?d:0}return s};x.glyphInkBBox=(e,t,r,i,o)=>{if(!o||o.length<7)return-1;if(!e.length)return 0;const a=Math.floor(o.length/7),l=new Float64Array(4*Math.min(e.length,a+1)),s=x.shape(e,t,r,i,l);if(s<0||s>a)return-1;for(let f=0;f<s;f++){const c=f*4,d=f*7,p=l[c],_=l[c+1];o[d]=p,o[d+1]=_,o[d+2]=l[c+2];const m=e.slice(p,p+_);if(l[c+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(m)){o.fill(0,d+3,d+7);continue}const h=Kn.measureText(m);if(![h.actualBoundingBoxLeft,h.actualBoundingBoxRight,h.actualBoundingBoxAscent,h.actualBoundingBoxDescent].every(Number.isFinite))return-1;o[d+3]=-h.actualBoundingBoxLeft,o[d+4]=-h.actualBoundingBoxAscent,o[d+5]=h.actualBoundingBoxRight,o[d+6]=h.actualBoundingBoxDescent}return s},x.shape=(e,t,r,i,o)=>{const a=e.length;if(a===0)return 0;const l=za(t,r,i);hg(l);const s=j2(l),f=Y2(t,r,i),c=o.length/4,d=(i&8)!==0,p=(i&32)!==0&&!bg(i),_=p?$2(s):0;let m=!0;for(let E=0;E<a;E++)if(!iA(e.charCodeAt(E))){m=!1;break}if(m){const E=d?s.wordAdvNoLig:s.wordAdv;let y=0,A=0;for(;A<a&&y<c;){const R=e.charCodeAt(A);if(J2(R)){let I=0,N=-1;R!==10&&(I=R<128?os(s,R):zf(s,e[A]),R!==32&&R!==9&&(N=is(f,e[A],t,r,i)));const B=y*4;o[B]=A,o[B+1]=1,o[B+2]=I,o[B+3]=N,y++,A++;continue}const M=A;let F=R>=33&&R<=126,S=R>=13312&&R<=40959,L=A+1;for(;L<a;){const I=e.charCodeAt(L);if(J2(I))break;const N=I>=13312&&I<=40959;if(S&&N)break;(I<33||I>126)&&(F=!1),S=N,L++}const C=L-M;if(C===1){let I=R<128?os(s,R):zf(s,e[M]);I<0&&(I=0),p&&R>=48&&R<=57&&(I=_);const N=R<128?Of(f,R,t,r,i):is(f,e[M],t,r,i),B=y*4;o[B]=M,o[B+1]=1,o[B+2]=I,o[B+3]=N,y++,A=L;continue}const H=e.slice(M,L),D=C<=P2;let W=D?E.get(H):void 0;W===void 0&&(W=F?ev(s,H,C,d,D):oA(s,H,C,d,D),D&&(Gf(s),E.set(H,W),s.count++,Ir++));const O=Math.min(C,c-y);for(let I=0;I<O;I++){const N=e.charCodeAt(M+I);let B=W[I];p&&N>=48&&N<=57&&(B=_);const z=N<128?Of(f,N,t,r,i):is(f,e[M+I],t,r,i),q=y*4;o[q]=M+I,o[q+1]=1,o[q+2]=B,o[q+3]=z,y++}A=L}return y}const h=[...AR.segment(e)],v=E=>/^\s+$/.test(E),g=d?s.wordAdvNoLig:s.wordAdv;let b=0,w=0;for(;w<h.length&&b<c;){const E=h[w],y=E.segment;if(v(y)){let W=0,O=-1;y!==`
`&&(W=zf(s,y),y!==" "&&y!=="	"&&(O=y.length===1&&y.charCodeAt(0)<128?Of(f,y.charCodeAt(0),t,r,i):is(f,y,t,r,i)));const I=b*4;o[I]=E.index,o[I+1]=y.length,o[I+2]=W,o[I+3]=O,b++,w++;continue}const A=w;let R=y.length===1&&y.charCodeAt(0)>=33&&y.charCodeAt(0)<=126,M=Q2(y),F=w+1;for(;F<h.length;){const W=h[F].segment;if(v(W))break;const O=Q2(W);if(M&&O)break;(W.length!==1||W.charCodeAt(0)<33||W.charCodeAt(0)>126)&&(R=!1),M=O,F++}const S=F-A;if(S===1){let W=zf(s,y);W<0&&(W=0),p&&Hd(y)&&(W=_);const O=y.length===1&&y.charCodeAt(0)<128?Of(f,y.charCodeAt(0),t,r,i):is(f,y,t,r,i),I=b*4;o[I]=E.index,o[I+1]=y.length,o[I+2]=W,o[I+3]=O,b++,w=F;continue}const L=e.slice(h[A].index,h[F-1].index+h[F-1].segment.length),C=S<=P2;let H=C?g.get(L):void 0;if(H===void 0){if(R)H=ev(s,L,S,d,C);else{Fg(S);for(let N=0;N<S;N++)bn[N]=zf(s,h[A+N].segment);Tr[0]=0;let W=bn[0],O=h[A].segment;for(let N=1;N<S;N++)O=d?O+"\u200C"+h[A+N].segment:e.slice(h[A].index,h[A+N].index+h[A+N].segment.length),W=Sg(s,O,d),Tr[N]=W-bn[N];const I=C?new Float64Array(S):Yd;for(let N=0;N<S;N++){const z=(N+1<S?Tr[N+1]:W)-Tr[N];I[N]=z>0?z:0}H=I}C&&(Gf(s),g.set(L,H),s.count++,Ir++)}const D=Math.min(S,c-b);for(let W=0;W<D;W++){const O=h[A+W],I=O.segment;let N=H[W];p&&Hd(I)&&(N=_);const B=I.length===1&&I.charCodeAt(0)<128?Of(f,I.charCodeAt(0),t,r,i):is(f,I,t,r,i),z=b*4;o[z]=O.index,o[z+1]=I.length,o[z+2]=N,o[z+3]=B,b++}w=F}return b},x.atlasGeneration=()=>(wg=!0,Df),x.atlasSize=e=>e?0:(pc=!0,Ge);const tv=e=>e===1?.25:e===2?-.5:e===3?-.25:0;function rv(e){if(e.bgen===no)return;const t=za(e.size,e.weight,e.style);hg(t);const r=Kn.measureText(e.c);if(e.bl=r.actualBoundingBoxLeft,e.br=r.actualBoundingBoxRight,e.ba=r.actualBoundingBoxAscent,e.bd=r.actualBoundingBoxDescent,e.style&32&&Hd(e.c)&&!bg(e.style)){const i=j2(t);e.tabShift=($2(i)-os(i,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=no}const jd=Object.freeze({empty:!0,bytes:0,scanned:-1});function kg(e,t,r=!1){const i=be,o=t>>>26&7;rv(e);const a=e.tabShift*i+(o<4?tv(o):0),l=nv(es,Od,e.c,za(e.size*i,e.weight,e.style),i,a,e.bl,e.br,e.ba,e.bd,Ga);if(!l)return jd;Ga=l.font;const{img:s,x0:f,y0:c}=l;let d=0,p=-1;r?p=Z2(e.c)||ts(e.style)>0?Dg(s):0:d=iv(e,()=>Dg(s));const _=ov(s);if(!_||_.img.width>512||_.img.height>512)return p<0?jd:{empty:!0,bytes:0,scanned:p};const m=_.img.width,h=_.img.height;return{empty:!1,key:t,img:_.img,pw:m,ph:h,color:d,scanned:p,w:m/i,h:h/i,ox:(f+_.dx)/i,oy:(_.dy+c)/i,bytes:m*h*4}}function nv(e,t,r,i,o,a,l,s,f,c,d){const _=Math.floor(-l*o+a)-2,m=Math.ceil(s*o+a)+2,h=Math.ceil(f*o),v=Math.ceil(c*o),g=m-_,b=h+v+4;return g<=4||b<=4||g>514||b>514?null:((g>e.width||b>e.height)&&(e.width=Math.max(e.width,Math.ceil(g/64)*64),e.height=Math.max(e.height,Math.ceil(b/64)*64),d="",t.fillStyle="#000",t.textBaseline="alphabetic"),t.clearRect(0,0,g,b),i!==d&&(t.font=i),t.fillText(r,-_+a,2+h),{img:t.getImageData(0,0,g,b),x0:_,y0:-h-2,font:i})}const Dg=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function iv(e,t){let r=Z2(e.c),i=0,o=0;if(!r&&(i=ts(e.style),i>0)){const l=kf.get(i)||0,s=e.c.charCodeAt(0);o=s>=48&&s<=57||s>=65&&s<=90||s>=97&&s<=122?1:s>=33&&s<=126?0:2,((l&4)!==0||(l&(o||1))===0)&&(r=!0)}if(!r)return 0;const a=t();if(i>0){const l=kf.get(i)||0;kf.set(i,l|o|(a?4:0))}return a}function aA(e,t){if(t.empty){Qe=null,e.w=0;return}Qe={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function ov(e){const t=e.width,r=e.height,i=e.data;let o=r,a=-1,l=t,s=-1;for(let m=0;m<r;m++){const h=m*t*4+3;let v=0;for(;v<t&&i[h+v*4]===0;)v++;if(v===t)continue;let g=t-1;for(;i[h+g*4]===0;)g--;o===r&&(o=m),a=m,v<l&&(l=v),g>s&&(s=g)}if(a<0)return null;const f=s-l+1,c=a-o+1,d=f+2,p=c+2;if(d===t&&p===r&&l===1&&o===1)return{img:e,dx:0,dy:0};const _=new ImageData(d,p);if(f<=64&&c>2&&i.byteOffset%4===0){const m=new Uint32Array(i.buffer,i.byteOffset,t*r),h=new Uint32Array(_.data.buffer,_.data.byteOffset,d*p);for(let v=0;v<c;v++){let g=(v+o)*t+l,b=(v+1)*d+1;for(let w=0;w<f;w++)h[b++]=m[g++]}}else for(let m=0;m<c;m++){const h=((m+o)*t+l)*4;_.data.set(i.subarray(h,h+f*4),((m+1)*d+1)*4)}return{img:_,dx:l-1,dy:o-1}}x.glyph=(e,t)=>{const r=e>=0?io[e&67108863]:void 0;if(!r){if(e0){Qe=null,t[0]=-1;for(let o=1;o<8;o++)t[o]=0;return}for(let o=0;o<8;o++)t[o]=0;return}let i=null;if(Br.size!==0){const o=Br.get(e);if(o!==void 0){if(Br.delete(e),Lf-=o.r.bytes,o.faces!==null&&(o.faces!==ls||!Pg()))r.bgen=-1;else if(o.e===r&&o.bgen===no&&o.dpr===be&&o.gen===Df&&(i=o.r,i.scanned>=0)){const a=iv(r,()=>i.scanned);i=i.empty?jd:{...i,color:a,scanned:-1}}}}if(i===null){if(e0||wi()){Qe=null,t[0]=-1;for(let o=1;o<8;o++)t[o]=0;return}if(Ot.size!==0&&Ot.delete(e),vn.size!==0&&vn.delete(e),ga&&Ot.size===0&&vn.size===0&&Vl(),i=kg(r,e),i.empty&&wi()){Qe=null,t[0]=-1;for(let o=1;o<8;o++)t[o]=0;return}}aA(r,i),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},x.glyphsAheadAble=()=>!X&&typeof requestIdleCallback=="function",x.glyphsAhead=(e,t)=>{if(x.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&Ot.size<SR;r++){const i=e[r]|0;(i&-268435456)!==0||!io[i&67108863]||Br.has(i)||vn.has(i)||Ot.add(i)}Jd(),as(0)}};const av=(e,t,r,i=null)=>{if(!(r.bytes>pg)){for(;Br.size!==0&&(Br.size>=U2||Lf+r.bytes>pg);){const o=Br.keys().next().value;Lf-=Br.get(o).r.bytes,Br.delete(o)}Br.set(e,{e:t,r,bgen:no,dpr:be,gen:Df,faces:i}),Lf+=r.bytes}};function qa(){Br.clear(),Lf=0,Ot.clear(),Qd(),Jl&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(Jl),Jl=0),Zl&&(clearTimeout(Zl),Zl=0),jo&&(document.removeEventListener("visibilitychange",jo),jo=null),Vl()}function lA(){jo||(jo=()=>{document.hidden||(document.removeEventListener("visibilitychange",jo),jo=null,as(0))},document.addEventListener("visibilitychange",jo))}const lv=e=>{const t=ts(e.style);return t?e.style&32&&xg(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&Ei.get(t)===void 0:!1};function as(e){if(!(X||wi()||Jl||Zl||jo||Ot.size===0)&&typeof requestIdleCallback=="function"){if(e>0){Zl=setTimeout(()=>{Zl=0,as(0)},e);return}Jl=requestIdleCallback(EA)}}const sA=e=>{if(X||ni||Q!==0||e<B2||Dt.size>0||e-mc<I2||Ie&&!br()||nr||zt)return!0;if(!Wt)return!1;for(let t=0;t<rt;t++){const r=se[t];if(!(t===Q||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<I2||r.prewarmInFlight&&!fm(r.extParallel)||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function fA(e,t,r){const i=new OffscreenCanvas(1,1),o=i.getContext("2d"),a=new OffscreenCanvas(1,1),l=a.getContext("2d",{willReadFrequently:!0}),s=()=>!o||!l||typeof o.isContextLost=="function"&&o.isContextLost()||typeof l.isContextLost=="function"&&l.isContextLost();typeof a.addEventListener=="function"&&a.addEventListener("contextlost",()=>self.postMessage({failed:!0})),l&&(l.fillStyle="#000",l.textBaseline="alphabetic");let f="",c="",d=Promise.resolve();const p=new Map,_=({faces:v,use:g,lang:b})=>{for(const[w,E,y,A]of v)p.set(w,new FontFace(E,y,A));return b&&l&&"lang"in l&&(o.lang=l.lang=b),Promise.all(g.map(w=>p.get(w).load())).then(()=>{self.fonts.clear();for(const w of g)self.fonts.add(p.get(w));for(const w of[...p.keys()])g.includes(w)||p.delete(w);f=c=""})},m=([v,g,b,w,E],y)=>{g!==f&&(o.font=g,f=g);const A=o.measureText(v),R=[A.actualBoundingBoxLeft,A.actualBoundingBoxRight,A.actualBoundingBoxAscent,A.actualBoundingBoxDescent],M=e(a,l,v,b,y,w,...R,c);if(!M)return[[0,0,0,0,-1,...R],null];c=M.font;const F=E?r(M.img):0,S=t(M.img);return!S||S.img.width>512||S.img.height>512?[[0,0,0,0,F,...R],null]:[[S.img.width,S.img.height,M.x0+S.dx,M.y0+S.dy,F,...R],S.img.data]},h=({id:v,sc:g,glyphs:b})=>{if(s()){self.postMessage({failed:!0});return}const w=[],E=[];let y=0;for(const M of b){const[F,S]=m(M,g);if(s()){self.postMessage({failed:!0});return}w.push(...F),S&&(E.push(S),y+=S.length)}const A=new Uint8ClampedArray(y);let R=0;for(const M of E)A.set(M,R),R+=M.length;self.postMessage({id:v,meta:w,px:A},[A.buffer])};self.onmessage=({data:v})=>{d=d.then(()=>v.use?_(v):h(v)).catch(()=>self.postMessage({failed:!0}))}}const cA=32,uA=1<<20,dA=e=>4*Math.min(512,Math.ceil(e.size*be*1.25)+4)**2;let er=null,Lg=-1,ls=[],$d=!1;const Pg=()=>{if(ni&&$d)return!0;let e=0;for(const t of document.fonts)if(ls[e++]!==t||gg.get(t)[4]!==_g(t))return!1;return e!==ls.length?!1:($d=!0,!0)},Ru=new Map,Au=new Map;let pA=1,Mu=0;const vn=new Map,Ka=new Map,mA=e=>{if(e.length!==1)return!1;const t=e.charCodeAt(0);return t>32&&t<127||t>=19968&&t<=40869||t>=12353&&t<=12435||t>=12449&&t<=12534||t===12540||t>=12289&&t<=12290||t>=12298&&t<=12305||t>=65281&&t<=65374||t>=44032&&t<=55203},hA=e=>{const t=e.c.charCodeAt(0);return`${e.weight}/${e.style}/${t<127?"l":t>=44032&&t<=55203?"k":t>=19968&&t<=40869?"h":t>=12353&&t<=12543?"n":"p"}`},gA={h:"\u9AA8",n:"\u3042",p:"\uFF0C"};function sv(e,t){const r=Ru.get(e);Ru.delete(e);for(const{key:i,kind:o,probe:a}of r.list)a?Ka.get(o)===e&&Ka.delete(o):vn.get(i)===e&&(vn.delete(i),t&&Ot.add(i))}function Qd(e=!1){for(const t of[...Ru.keys()])sv(t,e);vn.clear()}function Cg(e=!1){er&&er.terminate(),er=!1,Qd(e),Au.clear(),Mu=0}function _A(){er&&(er.terminate(),er=null),Lg=-1,ls=[],$d=!1,Ka.clear(),Qd(!1),Au.clear(),Mu=0}function Ug(){er&&(Cg(!X),as(0),Vl())}function xA(){if(er===!1)return!1;if(er===null){if(er=!1,typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof Blob!="function"||x.env("INVAR_GLYPH_WORKER")==="0")return!1;try{const o=`(${fA})(${nv},${ov},${Dg})`,a=URL.createObjectURL(new Blob([o],{type:"text/javascript"}));er=new Worker(a),URL.revokeObjectURL(a),er.onerror=l=>{l.preventDefault&&l.preventDefault(),Ug()},er.onmessageerror=Ug,er.onmessage=({data:l})=>bA(l)}catch{return er=!1,!1}}if(Lg===no&&Pg())return!0;const e=[],t=[],r=new Set(ls),i=[...document.fonts];for(const o of i){const a=gg.get(o);if(!a||a[4]!==_g(o))return Cg(!0),!1;if(e.push(a[0]),r.has(o))continue;let l=a[2];const s=typeof l=="string"&&/^url\((".*")\)$/.exec(l);s&&(l=`url(${JSON.stringify(new URL(JSON.parse(s[1]),document.baseURI).href)})`),t.push([a[0],a[1],l,a[3]])}return ls=i,Lg=no,Qd(!0),Ka.clear(),er.postMessage({use:e,faces:t,lang:document.documentElement?.lang||""}),!0}function Jd(){if(Ot.size===0||X||Q!==0||wi()||!xA())return;let e=[],t=[],r=0;const i=()=>{if(e.length===0)return;const l=pA++;Ru.set(l,{gen:no,under:Df,sc:be,list:e}),Au.set(l,r),Mu+=r;for(const{key:s,kind:f,probe:c}of e)c?Ka.set(f,l):vn.set(s,l);er.postMessage({id:l,sc:be,glyphs:t}),e=[],t=[],r=0},o=(l,s,f,c)=>{const d=dA(s),p=l>>>26&7;(e.length>=cA||r>0&&r+d>uA)&&i(),r+=d,e.push({key:l,e:s,kind:f,probe:c}),t.push([s.c,za(s.size,s.weight,s.style),za(s.size*be,s.weight,s.style),p<4?tv(p):0,ts(s.style)>0])},a=new Set;for(const l of Ot){if(Br.size+vn.size+e.length>=U2||Mu+r>pg)break;const s=io[l&67108863];if(!s||lv(s)){Ot.delete(l);continue}if(!mA(s.c)||s.style&32&&Hd(s.c)&&!bg(s.style))continue;const f=hA(s),c=Ka.get(f);c!==!1&&(c===void 0&&!a.has(f)&&(a.add(f),o(0,{c:gA[f[f.length-1]]||s.c,size:s.size,weight:s.weight,style:s.style,bgen:-1},f,!0)),Ot.delete(l),o(l,s,f,!1))}i()}function bA({id:e,meta:t,px:r,failed:i}){if(i){Ug();return}if(!er)return;Mu-=Au.get(e),Au.delete(e);const o=Ru.get(e);if(!o){Jd(),Vl();return}if(!wi()&&o.gen===no&&o.sc===be&&o.under===Df&&Pg()){let a=0;o.list.forEach(({key:l,e:s,kind:f,probe:c},d)=>{const[p,_,m,h,v,...g]=t.slice(d*9,d*9+9),b=p*_*4,w=o.sc,E=a;if(a+=b,!c&&(vn.get(l)!==e||Ka.get(f)!==!0))return;rv(s);const y=p===0?v<0?jd:{empty:!0,bytes:0,scanned:v}:{empty:!1,key:l,img:new ImageData(r.slice(E,a),p,_),pw:p,ph:_,color:0,scanned:v,w:p/w,h:_/w,ox:m/w,oy:h/w,bytes:b},A=s.bl===g[0]&&s.br===g[1]&&s.ba===g[2]&&s.bd===g[3]&&(!c||vA(kg(s,0,!0),y));if(c||!A){Ka.set(f,A);return}vn.delete(l),av(l,s,y,ls)})}sv(e,!0),Jd(),as(0),Vl()}const vA=(e,t)=>e.empty!==t.empty||e.scanned!==t.scanned?!1:e.empty?!0:e.pw===t.pw&&e.ph===t.ph&&e.ox===t.ox&&e.oy===t.oy&&e.img.data.every((r,i)=>r===t.img.data[i]);function fv(){if(wi())return!1;const e=Ot.values().next().value;Ot.delete(e);const t=io[e&67108863];if(!t||Br.has(e)||lv(t))return!1;const r=kg(t,e,!0);return r.empty&&wi()?!1:(av(e,t,r),!0)}function wA(e){if(Ot.size===0||X||Q!==0||Wt||nr||zt||wi()||Ie&&!br())return;const t=e+Ku*LR;for(;Ot.size!==0&&!wi()&&performance.now()<t;)fv();Vl()}function EA(e){if(Jl=0,X||wi())return;if(typeof document<"u"&&document.hidden){lA();return}const t=performance.now();if(Jd(),sA(t)){as(N2);return}let r=0;for(;r<FR&&Ot.size!==0&&performance.now()-t<kR&&(!e||e.timeRemaining()>=DR);)fv()&&r++;as(r===0?N2:0),Vl()}x.glyphAheadStats=()=>({entries:Br.size,bytes:Lf,queued:Ot.size,idle:Jl!==0,timer:Zl!==0});const Ng=(e,t,r,i,o)=>{const a=Rr[e];a[0]=Math.min(Ge,Math.max(a[0],t+i)),a[1]=Math.min(Ge,Math.max(a[1],r-e*Ge+o))},Zd=(e,t,r,i,o,a,l,s)=>{if(!t||e.isContextLost()===!0)return!1;Zt.size&&Xx(r,i,o,a);const f=Math.floor(i/Ge);e.bindTexture(e.TEXTURE_2D_ARRAY,t);const c="unpackColorSpace"in e&&e.unpackColorSpace!=="srgb",d=c?e.unpackColorSpace:null;if(c)try{e.unpackColorSpace="srgb"}catch{}s&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let p=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,i-f*Ge,f,o,a,1,e.RGBA,e.UNSIGNED_BYTE,l)}catch{p=!1}finally{if(s&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c)try{e.unpackColorSpace=d}catch{}}return p&&e===wn()&&Ng(f,r,i,o,a),p},ss=[],cv=()=>{const e=ss[Q]||(ss[Q]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,Eg(),x.requestFrame())},uv=()=>{$d=!1;const e=ss[Q];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},dv=500;let Ig=-1/0;const yA=()=>zg().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:Hr)),Bg=()=>{ss.length=0,Eg(),x.requestFrame()},Og=()=>{if(X||!yA())return;const e=performance.now();if(e-Ig<dv){x0();return}Ig=e;const t=()=>{let r=!1,i=!1;for(const[o,a]of zg()){if(!o||o.isContextLost())continue;if(!a){if(Hr)continue;const s=Ge,f=o.getParameter(o.MAX_TEXTURE_SIZE)|0,c=o.MAX_3D_TEXTURE_SIZE?o.getParameter(o.MAX_3D_TEXTURE_SIZE)|0:0,d=D1(o,yt,f,c);if(!d)break;Hr=d,r=!0,Ge!==s&&(i=!0,Rr=Array.from({length:yt},()=>[0,0]));continue}if(i&&a.atlasTex&&(o.deleteTexture(a.atlasTex),a.atlasTex=null,a.cvOk=!1,a.blPyCache=null),a.atlasTex)continue;const l=Pc(o,yt,Ge);l&&(a.atlasTex=l,a.cvOk=!1,a.blPyCache=null,r=!0)}r&&Bg()};Q===0?t():xe(0,t)};x.glyphPut=(e,t,r)=>{if(!Qe||Qe.key!==e)return!1;J!=="webgpu"&&Og();const i=Math.floor(r/Ge);if(t<0||i<0||i>=yt||t+Qe.pw>Ge||r-i*Ge+Qe.ph>Ge)return Qe=null,!1;if(J==="webgpu"){const l=bt()?$A(t,r,Qe.img):!1,s=Qe.pw,f=Qe.ph;return Qe=null,l?(Ng(i,t,r,s,f),!0):(cv(),!1)}const o=!!Qe.color;let a=Zd(n,Hr,t,r,Qe.pw,Qe.ph,Qe.img,o);if(Wt)for(let l=0;l<rt;l++){const s=se[l];l!==Q&&s&&!s.closed&&s.gl&&(Zd(s.gl,s.atlasTex,t,r,Qe.pw,Qe.ph,Qe.img,o)||(a=!1))}return Qe=null,a||cv(),a},x.glyphPicture=(e,t)=>{if(!Qe||Qe.key!==e)return!1;const r=Qe.pw*Qe.ph;if(t.length<r*4)return!1;const i=Qe.img.data;for(let o=0;o<r*4;o+=4){const a=i[o+3];Qe.color?(t[o]=Math.round(i[o]*a/255),t[o+1]=Math.round(i[o+1]*a/255),t[o+2]=Math.round(i[o+2]*a/255)):t[o]=t[o+1]=t[o+2]=a,t[o+3]=a}return!0};let Gg=null,pv=null,Xf=null;x.atlasPut=(e,t,r,i,o)=>{J!=="webgpu"&&Og();const a=Math.floor(t/Ge);if(r<=0||i<=0||e<0||a<0||a>=yt||e+r>Ge||t-a*Ge+i>Ge)return!1;const l=r*i;if(o.length<l)return!1;if(!Xf||l>Xf.length){const c=Ge*Ge;let d=Xf?Xf.length:1024;for(;d<l;)d*=2;d>c&&(d=c),Gg=new ArrayBuffer(d*4),pv=new Uint8Array(Gg),Xf=new Uint32Array(Gg)}for(let c=0;c<l;c++)Xf[c]=(o[c]&255)*16843009>>>0;const s=pv.subarray(0,l*4);if(J==="webgpu")return!bt()||!QA(e,t,r,i,s)?!1:(Ng(a,e,t,r,i),!0);let f=Zd(n,Hr,e,t,r,i,s,!1);if(Wt)for(let c=0;c<rt;c++){const d=se[c];c!==Q&&d&&!d.closed&&d.gl&&!Zd(d.gl,d.atlasTex,e,t,r,i,s,!1)&&(f=!1)}return f};const zg=()=>{const e=[[n,null]];if(Wt)for(let t=0;t<rt;t++){const r=se[t];t!==Q&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};x.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(Ge*Ge*4));return Math.min(Math.max(2,Math.min(32,t)),Rp)},x.atlasPagesNow=e=>e?1:yt,x.atlasPages=(e,t)=>{if(e)return t===1;if(t===yt)return!0;if(t<1||t>x.atlasPagesMost(!1)||J==="pending")return!1;if(J==="webgpu"){if(!bt()||!JA(t))return!1;for(yt=t,Rr.length=Math.min(Rr.length,t);Rr.length<t;)Rr.push([0,0]);return!0}t<yt&&Zt.size&&Xx(0,t*Ge,Ge,(yt-t)*Ge);const r=Math.min(t,yt),i=[];let o=!0;for(const[l,s]of zg()){if(!l||l.isContextLost())continue;const f=s?s.atlasTex:Hr,c=Pc(l,t);if(!c){o=!1;break}if(f&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),p=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,p),l.bindTexture(l.TEXTURE_2D_ARRAY,c);for(let _=0;_<r;_++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,f,0,_),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,_,0,0,Ge,Ge);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(p)}if(i.push([l,s,c,f]),l.getError()!==l.NO_ERROR){o=!1;break}}if(!o){for(const[l,,s]of i)l.deleteTexture(s);return!1}let a=!1;for(const[l,s,f,c]of i)s?s.atlasTex=f:Hr=f,c?l.deleteTexture(c):a=!0;for(yt=t,Rr.length=Math.min(Rr.length,t);Rr.length<t;)Rr.push([0,0]);return a&&Bg(),!0},window.__mbref={};let Qo=null,Ti=null,Hn=null;const mv=e=>"#"+(e&16777215).toString(16).padStart(6,"0");x.refBegin=(e,t,r,i)=>{Qo=document.createElement("canvas"),Qo.width=Math.round(e*r),Qo.height=Math.round(t*r),Ti=Qo.getContext("2d"),Ti.fillStyle=mv(i),Ti.fillRect(0,0,Qo.width,Qo.height),Ti.scale(r,r)},x.refText=(e,t,r,i,o,a,l,s)=>{for(let c=0;c<5;c++)s[c]=0;if(!Ti)return;Ti.font=za(t,r,i),Ti.fillStyle=mv(l),Ti.textBaseline="alphabetic",Ti.fillText(e,o,a);const f=Ti.measureText(e);s[0]=f.width,s[1]=-f.actualBoundingBoxLeft,s[2]=-f.actualBoundingBoxAscent,s[3]=f.actualBoundingBoxRight,s[4]=f.actualBoundingBoxDescent},x.refEnd=e=>Qo?(window.__mbref[e]=Qo.toDataURL("image/png"),Qo=Ti=null,!0):!1,x.refFrame=e=>(Hn=e,!0);let Vn=!1,on=!1,lo=!1,Jo=null,Wf=null;const hv=new WeakMap;let Xg=!1,qf=0,ep=0,tp=20,Ri=null,Kf=null;function TA(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",i=r.lastIndexOf(`
`,t-1)+1,o=r.slice(i,t);if(!o)return 0;try{const a=jr.getComputedStyle?.(e),l=a?a.font||`${a.fontStyle||"normal"} ${a.fontWeight||"400"} ${a.fontSize||"16px"} ${a.fontFamily||"sans-serif"}`:"16px sans-serif";if(Kf||(Kf=ze.createElement("canvas")?.getContext?.("2d")||null),Kf&&typeof Kf.measureText=="function"){Kf.font=l;let s=o;if(o.includes("	")){s="";for(const f of o)s+=f==="	"?" ".repeat(8-s.length%8):f}return Math.round(Kf.measureText(s).width)}}catch{}return e.scrollLeft||0}const Ha="\u2028",Wg=(e,t)=>t.replace(e===rr?/[\r\n]/g:/\r/g,Ha);let Gr="",ur=[0,0],dr=null;function qg(e,t,r,i){Gr=t,ur=[r,i],t=Wg(e,t);const o=e.value!==t||e.selectionStart!==r||e.selectionEnd!==i;e.value!==t&&(e.value=t),(e.selectionStart!==r||e.selectionEnd!==i)&&e.setSelectionRange(r,i),o&&typeof e.scrollWidth=="number"&&(r===0&&i===0?(e.scrollTop=0,e.scrollLeft=0):r===t.length&&i===t.length&&(e.scrollTop=e.scrollHeight,e.scrollLeft=e.scrollWidth))}function gv(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const Su=()=>Va===4&&rr?rr:ft,Zo=e=>e!=null&&(e===ft||rr!=null&&e===rr);x.setIme=(e,t,r,i,o,a,l,s)=>{Vn=e,dr=null;const f=Su(),c=f===ft?rr:ft;e&&on&&ze.activeElement===f?Ri=[t,r,o]:(Ri=null,qf=t,ep=r,tp=o,f===ft&&f.style.width&&(f.style.width=""),f.style.left=`${t}px`,f.style.top=`${r}px`,f.style.height=`${o}px`),c&&(c.value&&(c.value=""),ze.activeElement===c&&(Fu=!0,c.blur(),Fu=!1)),e&&!on&&qg(f,a,l,s),e||(on=!1,lo=!1,Ri=null,ft&&ft.style&&(ft.style.width=""),rr&&rr.value&&(rr.value="",f===rr&&(Gr="",ur=[0,0])),Zo(ze.activeElement)&&ze.activeElement.blur()),e&&ze.activeElement!==f&&rp()};const rp=()=>{Jo||Su().focus({preventScroll:!0})},_v={},RA=8,np=[_v,{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"},_v];let Va=0,Fu=!1;x.imeAction=e=>{const t=np[e]?e:0;if(t===Va)return;if(np[t]===np[Va]){Va=t;return}const r=on;r&&xv(!1);const i=Su();Va=t;const o=Su(),a=np[t];for(const l of["inputmode","enterkeyhint","autocorrect"])a[l]?o.setAttribute(l,a[l]):o.removeAttribute(l);i!==o&&(on=!1,lo=!1,Ri=null,i&&i.style&&(i.style.width=""),i.value="",Gr="",ur=[0,0],dr=null),ze.activeElement===i&&(on=!1,lo=!1,Ri=null,i&&i.style&&(i.style.width=""),Fu=!0,i.blur(),Fu=!1),r&&Ne.text(1,"",0,0)},x.imeLetGo=()=>{on&&xv(!0)};function xv(e){const t=Su(),r=t.cloneNode(!1);r.value="",t===ft&&(r.style.width=""),hv.get(t)?.abort(),t.parentNode.insertBefore(r,t),t===ft?ft=r:rr=r,Wf&&Wf(r),on=!1,lo=!1,Ri=null,Gr="",ur=[0,0],dr=null;const i=Q;let o=!1,a=!1;if(t.addEventListener("compositionend",()=>{o=!0,a&&xe(i,()=>Kg(t))},{once:!0}),Xg?t.addEventListener("input",()=>t.blur(),{once:!0}):t.blur(),!o){a=!0,Jo=t;return}Kg(t),e&&rp()}function Kg(e){Jo===e&&(Jo=null,Vn&&rp()),e.value="",e.remove()}function AA({words:e,from:t,to:r},i,o){if(o>=t&&i.length-o===e.length-r&&i.startsWith(e.slice(0,t))&&i.endsWith(e.slice(r)))return[t,r,i.slice(t,o)];const a=Math.min(e.length,i.length);let l=i.length-o;if(l>e.length||!e.endsWith(i.slice(o)))for(l=0;l<a&&e[e.length-1-l]===i[i.length-1-l];)l++;let s=0;for(;s<a-l&&e[s]===i[s];)s++;return s>0&&(i.charCodeAt(s-1)&64512)===55296&&s--,l>0&&(i.charCodeAt(i.length-l)&64512)===56320&&l--,[s,e.length-l,i.slice(s,i.length-l)]}function MA(e,t,r,i,o,a){const l=t.length-(e.length-o);if(o>e.length||l<i||t.slice(0,i)!==e.slice(0,i)||t.slice(l)!==e.slice(o))return null;const s=t.slice(i,l);return s===a||r===l?s:null}function ip(e,t){const r=Math.min(e.length,t.length);let i=0,o=0;for(;i<r&&e[i]===t[i];)i++;for(;o<r&&e[e.length-1-o]===t[t.length-1-o];)o++;return[i,o]}function SA(e,t,{held:r,from:i,to:o,said:a}){const l=e===rr?[a.replace(/[\r\n]+$/,"").replace(/\r\n?|\n/g," "),a.replace(/\r\n?|\n/g," "),a.replace(/[\r\n]+/g,"")]:[a.replace(/\r\n?/g,`
`)],s=r.slice(0,i),f=r.slice(o);for(const c of l)if(t===s+c+f)return[s,f];for(const c of l){let d=null,p=-1;for(let _=c?t.indexOf(c):-1;_>=0;_=t.indexOf(c,_+1)){const m=[t.slice(0,_),t.slice(_+c.length)],h=ip(r,m[0])[0]+ip(r,m[1])[1];h>p&&([d,p]=[m,h])}if(d)return d}return null}function Hg(e,t,r,i){if(!r.includes(Ha))return r;const o=Wg(e,t),a=[];for(let f=0;f<o.length;f++)o[f]===Ha&&a.push(t[f]);const l=r.split(Ha).length-1;let s=i?a.length-l:0;return r.replaceAll(Ha,()=>a[s++]??Ha)}function op(e){if(!ri){const t=Z.getBoundingClientRect();xc=t.left,bc=t.top,ri=!0,!Lr&&typeof t.width=="number"&&typeof t.height=="number"&&(t.width!==gr||t.height!==jt)&&(Li=!0,x.requestFrame())}return[e.clientX-xc,e.clientY-bc]}function ku(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function ap(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,i=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(i)?e:e+(r-i)}let Hf=-1;function an(e,t,r,i,o){if(X)return;const[a,l]=op(t),s=t.timeStamp>0?t.timeStamp:i!==void 0?i:t.timeStamp;Hf=s>0?ap(s,o!==void 0?o:ku(t)):s,wc&&e>=10&&Q===0&&(Hf=k_=Math.max(Hf,k_)),$u=Math.max($u,Hf),x.fingerFollowed=!1;try{Ne.pointer(e,a,l,r)}finally{Hf=-1}ha&&e>=10&&Q===0&&!x.fingerFollowed&&pn.clear()}const bv=()=>{const e=jr.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let Vf=null;function vv(e=window,t=0){const r=(T,k,te,U)=>T.addEventListener(k,re=>xe(t,()=>te(re)),U),i=()=>!!Ne&&!X&&J!=="pending"&&J!=="none"&&(ul||!Xu()||kt),o=(T,k,te,U)=>T.addEventListener(k,re=>xe(t,()=>{i()&&te(re)}),U),a=(T,k)=>k?typeof T=="boolean"?{capture:T,signal:k}:T?{...T,signal:k}:{signal:k}:T,l=T=>T.pointerType==="touch",s=T=>(T.shiftKey?1:0)|(T.ctrlKey?2:0)|(T.altKey?4:0)|(T.metaKey?8:0),f=(T,k=!1)=>{tc=T,ul&&Ne&&(k||T!==wp)&&Ne.key(0,T)};let c=null,d=null;r(e,"pointerdown",()=>{c=null,d=null},!0);const p=(T,k=null)=>(x.menuKept=!0,T(),c={kept:x.menuKept,pid:k},c.kept),_=(T,k)=>{const te=U=>U.button===2||U.button===0&&U.ctrlKey&&co()===8&&!l(U)?2:U.button===1?3:0;o(T,"pointerdown",U=>{U.preventDefault(),f(s(U)),ri=!1;const re=T===Z?Z:Vo||T,we=U.pointerId|0,We=te(U);if(Dt.set(we,{isTouch:l(U),el:re,btn:We,clientX:U.clientX,clientY:U.clientY,ending:Jo}),Ss(),t===0&&dn.delete(U.pointerId),c={kept:!0,pid:we},re&&typeof re.setPointerCapture=="function")try{re.setPointerCapture(U.pointerId)}catch{}l(U)?(Uw(t,we,ap(U.timeStamp,ku(U))),an(10,U,U.pointerId),bv()&&q_()):We===2?p(()=>an(0,U,2),we):(U.button===0||U.button===1)&&an(0,U,We),Vn&&rp()},a(void 0,k)),o(T,"pointermove",U=>{if(l(U)){if(t===0&&dn.has(U.pointerId))return;if(ha&&t===0){const we=pn.get(U.pointerId);if(we){Dw(we,U);return}Bp(1/0)}const re=typeof U.getCoalescedEvents=="function"?U.getCoalescedEvents():null;if(re&&re.length>0)for(let we=0;we<re.length;we++)an(we+1<re.length?14:11,re[we],U.pointerId,U.timeStamp,ku(U));else an(11,U,U.pointerId);ha&&t===0&&x.fingerFollowed&&kw(U,re)}else an(1,U,0)},a(void 0,k)),wc&&t===0&&o(T,"pointerrawupdate",U=>{!Mr||!l(U)||!Dt.has(U.pointerId|0)||(dn.has(U.pointerId)||dn.set(U.pointerId,{down:Dt.get(U.pointerId|0),before:null,last:null,next:[],at:null,newest:-1,said:-1,past:!1}),Aw(U))},a(void 0,k)),o(T,"pointerup",U=>{const re=U.pointerId|0,we=Dt.get(re);if(Dt.delete(re),Ss(),Ro(t,re),$i(!0),t===0&&dn.delete(U.pointerId),d===re){d=null;return}l(U)?(an(12,U,U.pointerId),bv()&&q_()):U.button===0?an(2,U,we&&we.btn===2?2:0):(U.button===1||U.button===2)&&an(2,U,te(U)),we&&we.ending&&we.ending===Jo&&Kg(Jo)},a(void 0,k)),o(T,"touchmove",U=>{U.cancelable&&U.preventDefault()},a({passive:!1},k)),o(T,"touchend",U=>{Vn&&U.cancelable&&U.preventDefault()},a({passive:!1},k)),o(T,"pointercancel",U=>(Dt.delete(U.pointerId|0),Ss(),Ro(t,U.pointerId|0),$i(!0),t===0&&dn.delete(U.pointerId),l(U)?an(13,U,U.pointerId):an(3,U,0)),a(void 0,k)),o(T,"lostpointercapture",U=>{Ro(t,U.pointerId|0)},a(void 0,k)),o(T,"pointerleave",U=>{const re=U.relatedTarget,we=re===Z||re!=null&&(re===Vo||vi.includes(re));U.pointerType==="mouse"&&!we&&Ne.pointer(7,-1,-1,0)},a(void 0,k)),r(T,"auxclick",U=>{U.button===1&&U.preventDefault()},a(void 0,k)),o(T,"wheel",U=>{const re=U.deltaMode===1?16:U.deltaMode===2?jt:1,[we,We]=op(U),wt=(U.shiftKey?1:0)|(U.ctrlKey?18:0)|(U.altKey?4:0)|(U.metaKey?8:0);let Ve=U.deltaX*re,Ft=U.deltaY*re;U.shiftKey&&!U.ctrlKey&&!U.altKey&&!U.metaKey&&Ve===0&&Ft!==0&&(Ve=Ft,Ft=0),Ke&&(Ke.wheelUntil=performance.now()+ba),B2=performance.now()+PR,x.wheelKept=!0,Ne.wheel(we,We,Ve,Ft,(U.deltaMode===1?4:0)|wt<<4),(!U.ctrlKey||x.wheelKept)&&U.preventDefault()},a({passive:!1},k))};Vf=_;const m={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},h={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},v=T=>/^Key[A-Z]$/.test(T)?T.slice(3).toLowerCase():/^Digit[0-9]$/.test(T)?T.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[T]||"",g=new Set(["r","w","t","n","l","q","v"]),b=new Set(["Shift","Control","Alt","Meta","OS"]),w=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),E=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),y=new Map;u_.set(t,y);const A=new Map,R=T=>{b.has(T.key)&&f(s(T),!0)},M=new Map,F=(T,k)=>fw?.(T,k.location,k.keyCode,k.mods,k.code,k.key),S=T=>({location:T.location|0,keyCode:T.keyCode|0,code:T.code||"",key:T.key||"Unidentified",mods:s(T)|(T.getModifierState?.("CapsLock")?16:0)|(T.getModifierState?.("NumLock")?32:0)}),L=T=>T.isComposing||T.keyCode===229?4:0;let C=null;const H=()=>{if(!C)return;const{k:T,flags:k,timer:te}=C;C=null,e.clearTimeout(te),!(!mp||!Vn)&&(M.set(T.code,T),F(k,T))},D=T=>{if(!mp||!Vn||!Zo(T.target))return;const k=S(T),te=1|(T.repeat?2:0)|L(T);if(C){if(k.code==="ControlLeft")return;k.code==="AltRight"&&(k.key==="AltGraph"||T.getModifierState?.("AltGraph"))?(e.clearTimeout(C.timer),C=null):H()}if(k.code==="ControlLeft"&&!M.has(k.code)&&/win/i.test(navigator.userAgentData?.platform||navigator.platform||"")){if(T.getModifierState?.("AltGraph"))return;C={k,flags:te,timer:e.setTimeout(()=>xe(t,H),50)};return}M.set(k.code||k.key,k),F(te,k)},W=T=>{H();const k=S(T);if(!M.delete(k.code||k.key)){if(k.code!=="PrintScreen"||!mp||!Vn||!Zo(T.target))return;F(1,k)}if(T.key==="Meta"&&co()===8)for(const[te,U]of[...M].reverse())E.has(U.code)||w.has(U.key)||(M.delete(te),F(16,{...U,mods:k.mods}));F(L(T),k)},O=()=>{C&&e.clearTimeout(C.timer),C=null,M.size&&(M.clear(),F(8,{location:0,keyCode:0,mods:0,code:"",key:""}))};o(e,"keydown",T=>{if(D(T),(T.key==="Meta"||T.key==="OS")&&co()===8){for(const k of y.values())k.meta=!0;for(const k of A.values())k.meta=!0}else if(!w.has(T.key)&&!E.has(T.code)){const k=T.code||T.key;k&&(y.set(k,{meta:!!T.metaKey}),c_=c_+1&2147483647)}R(T)},!0),o(e,"keyup",T=>{W(T),R(T)},!0);const I=T=>Re?.(Qw,0,T?1:0),N=(T,k,te)=>{k&&T&&A.set(T.code||T.key,{code:k,meta:!!T.metaKey}),Ne.key(k,te|(T?.repeat?262144:0))};let B=!0,z=null;const q=(T,k,te)=>{B=p(()=>N(T,k,te)),z=c,B&&T.preventDefault()},Y=T=>!!T?.closest?.("#a11y"),fe=T=>!Zo(T)&&!Y(T)&&(!!T?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(T?.tagName)),de=(T,k)=>{Ne.key(T,k),Re?.(i0,T,k)},he=()=>{if(y.clear(),O(),I(!1),A.size){const T=[...A.values()];A.clear();for(const k of T)Re?.(i0,k.code,0)}f(0,!0)};o(e,"keyup",T=>{if(T.key==="Meta"||T.key==="OS"){if(co()===8)for(const[U,re]of y)re.meta&&y.delete(U)}else{const U=T.code||T.key;U&&y.delete(U)}if(T.code==="Space"&&I(!1),T.isComposing||T.keyCode===229)return;if(T.key==="Meta"||T.key==="OS"){if(co()===8){const U=s(T),re=[];for(const[we,We]of A)We.meta&&(A.delete(we),re.push(We.code));for(const we of re)Re?.(i0,we,U)}return}const k=T.code||T.key;if(T.key==="ContextMenu"&&B&&!fe(T.target)&&T.preventDefault(),z&&(T.key==="ContextMenu"||T.key==="F10")){const U=z;z=null,e.setTimeout(()=>xe(t,()=>{c===U&&(c=null)}),100)}const te=A.get(k);te&&(A.delete(k),Re?.(i0,te.code,s(T)))},!0),r(e,"contextmenu",T=>{if(T.defaultPrevented||fe(T.target))return;const k=c;if(c=null,Dt.size>(k&&Dt.has(k.pid)?1:0)||(k?k.kept:Y(T.target))){T.preventDefault();return}if(!k)return;const U=k.pid===null?void 0:Dt.get(k.pid);if(U){Dt.delete(k.pid),$i(!0),d=k.pid;try{U.el.releasePointerCapture(k.pid)}catch{}an(3,T,0)}he()}),r(e,"blur",()=>{c=null,he()});let ve=0,Ee=!1,ie=NaN,ae=NaN,le=null;const pe=T=>{const k=T.dataTransfer&&T.dataTransfer.types;return k?typeof k.contains=="function"&&!Array.isArray(k)?k.contains("Files"):Array.from(k).includes("Files"):!1},ne=T=>{T.wid=t,x.post("invar.drop",JSON.stringify(T),null)},ee=T=>{Ee=!0;const[k,te]=op(T);if(k===ie&&te===ae)return;ie=k,ae=te;const U=JSON.stringify({type:"over",x:k,y:te,wid:t});if(le&&Sr.length>0&&Sr[Sr.length-1]===le){le[1]=U,le[3]=n0("invar.drop")+n0(U);return}const re=Sr.length;x.post("invar.drop",U,null),le=Sr.length===re+1?Sr[re]:null},ye=T=>{const k=Ee;ve=0,Ee=!1,ie=NaN,ae=NaN,le=null,k&&T&&ne({type:"left"})};r(e,"dragenter",T=>{pe(T)&&(T.preventDefault(),ve++,ee(T))}),r(e,"dragover",T=>{if(pe(T)){if(T.preventDefault(),T.dataTransfer)try{T.dataTransfer.dropEffect="copy"}catch{}ee(T)}}),r(e,"dragleave",T=>{Ee&&(ve=Math.max(0,ve-1),ve===0&&ye(!0))}),r(e,"drop",T=>{if(!pe(T)){ye(!0);return}T.preventDefault(),ye(!1);const[k,te]=op(T),U=x.dropFiles(T.dataTransfer);U>0?ne({type:"drop",x:k,y:te,pick:U,paths:[]}):ne({type:"left"})}),r(e,"blur",()=>ye(!0)),r(e,"pagehide",()=>{y.clear(),u_.delete(t)}),r(ze,"visibilitychange",()=>{ze.hidden&&(he(),Ro(t))}),r(e,"blur",()=>Ro(t)),r(e,"pagehide",()=>Ro(t)),r(ze,"freeze",()=>Ro(t));const Ce=T=>co()===8?T.metaKey:T.ctrlKey,je=(T,k)=>Ce(T)&&(g.has(k)&&!(k==="l"&&T.shiftKey)||!T.altKey&&!(T.ctrlKey&&T.metaKey)&&["+","=","-","0"].includes(k)),Vt=T=>{if(co()!==8||!T.ctrlKey||T.metaKey)return 0;const k=/^[a-z]$/i.test(T.key)?T.key.toLowerCase():/^Key[A-Z]$/.test(T.code)?T.code.slice(3).toLowerCase():T.key;return T.altKey?{b:20,f:21}[k]||0:T.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(k)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[k]||0},Wr=[],$=(T,k,te=o)=>Wr.push([T,k,te]);$("keydown",T=>{if(T.isComposing||T.keyCode===229)return;const k=s(T);if(nl&&h[T.key]){const re=h[T.key];if(re===54||re===51&&k===1){q(T,re,k);return}N(T,re,k),T.preventDefault();return}if(nl&&(T.metaKey||T.ctrlKey||T.altKey)&&!m[T.key]){if(T.getModifierState?.("AltGraph")&&!T.metaKey)return;const we=T.key.length===1&&T.key.charCodeAt(0)>=32&&T.key.charCodeAt(0)<127?T.key.toLowerCase():v(T.code);we&&!je(T,we)&&(N(T,1e3+we.charCodeAt(0),k),T.preventDefault());return}if(!nl&&co()===8&&T.ctrlKey&&!T.altKey&&!T.metaKey&&!T.shiftKey&&T.key.toLowerCase()==="o"){N(T,7,1),Ne.key(3,0),T.preventDefault();return}const te=!nl&&Vt(T);if(te){N(T,te,T.shiftKey?1:0),T.preventDefault();return}if((T.metaKey||T.ctrlKey)&&!m[T.key]){const re=T.key.toLowerCase(),we=Ce(T)?{a:12,c:13,x:14}[re]:void 0;we?(N(T,we,k),T.preventDefault()):re.length===1&&!je(T,re)&&(N(T,1e3+re.charCodeAt(0),k),T.preventDefault());return}if(!nl&&T.key==="F10"&&k===1){q(T,51,k);return}const U=m[T.key];if(U===54){q(T,U,k);return}U&&(N(T,U,k),T.preventDefault())}),o(e,"keydown",T=>{const k=T===dp;if(k&&(dp=null),T.defaultPrevented&&!k||Zo(T.target)||Vn||T.isComposing||T.keyCode===229||T.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(T.target?.tagName)||!nl&&T.altKey&&!T.shiftKey&&!T.ctrlKey&&!T.metaKey&&T.key==="ArrowLeft"&&Iv(T))return;const te=s(T);if(!nl&&T.key==="F10"&&te===1){q(T,51,te);return}const U=m[T.key];if(U===54){q(T,U,te);return}if(U){N(T,U,te),T.preventDefault();return}const re=T.key.length===1?T.key.toLowerCase():"";if(!re||je(T,re))return;T.code==="Space"&&!T.repeat&&I(!0);const we=Ce(T)?{a:12,c:13,x:14}[re]:void 0;N(T,we??1e3+re.charCodeAt(0),te),T.preventDefault()}),o(e,"mouseup",T=>{T.button===3&&Iv(T)});const me=T=>!T||T==="insertText"||T==="insertLineBreak"||T==="insertParagraph",j=/^(\r\n?|\n)$/,V=(T,k)=>{(T!==ur[0]||k!==ur[1])&&Ne.text(3,"",T,k)},oe=(T,k,te)=>{V(T,k),(k>T||te)&&Ne.text(0,te,0,0)};$("beforeinput",(T,k)=>{if(T.isComposing||on||!T.isTrusted&&dr?.said)return;const te=T.data??T.dataTransfer?.getData("text/plain"),U=te&&/[\r\n]/.test(te)&&T.isTrusted?te:null;U&&k===rr&&/^[\r\n]+$/.test(U)&&T.cancelable&&T.preventDefault();const re=dr={e:T,field:k,text:te,said:U},we=()=>Object.assign(re,{held:k.value,from:k.selectionStart,to:k.selectionEnd,on:k.ownerDocument.activeElement===k});we();const We=new AbortController;for(const wt of T.composedPath())wt.addEventListener("beforeinput",Ve=>{Ve===T&&we()},{signal:We.signal});e.setTimeout(()=>{We.abort(),xe(t,()=>{dr===re&&(dr=null)})},0)},(T,k,te,U)=>o(T,k,te,{...U,capture:!0})),$("input",(T,k)=>{if(T.isComposing||on)return;const te=dr?.field===k&&dr.on&&!dr.e.defaultPrevented?dr:null,U=Gr,re=Wg(k,U),we=k.value,We=k.selectionStart,wt=T.data??te?.text,{held:Ve,from:Ft,to:uo}=te||{held:re,from:ur[0],to:ur[1]};let qr=te?.said||(/[\r\n]/.test(T.data||"")?T.data:null),po=null;if((!te?.said||T.isTrusted&&k===ze.activeElement&&!k.readOnly&&!k.disabled)&&(qr&&(po=SA(k,we,{held:Ve,from:Ft,to:uo,said:qr})),!po&&!te?.said&&(qr=MA(Ve,we,We,Ft,uo,wt),!te&&qr!==wt&&qr?.includes(Ha)&&Ve.slice(Ft,uo).includes(Ha)&&(qr=null),qr!==null&&(po=[Ve.slice(0,Ft),Ve.slice(uo)]))),(po||!te?.said)&&(dr=null),po){const[Kr,nc]=po;let Rt=ip(re,Kr)[0];const mo=Math.min(ip(re,nc)[1],re.length-Rt);let Yn=re.length-mo,At=nc.length-mo;Rt>0&&(re.charCodeAt(Rt-1)&64512)===55296&&Rt--,Yn<re.length&&(re.charCodeAt(Yn)&64512)===56320&&(Yn++,At++);const ic=U.slice(Rt,Yn),ps=Hg(k,ic,Kr.slice(Rt),!1),ms=Hg(k,ic,nc.slice(0,At),!0),al=ps+qr+ms,Ze=Rt+ps.length+qr.length;if(al===qr&&Rt===Yn&&j.test(qr)&&me(T.inputType)){V(Rt,Yn),de(7,0),qg(k,U.slice(0,Rt)+`
`+U.slice(Yn),Rt+1,Rt+1);return}oe(Rt,Yn,al),ms&&Ne.text(3,"",Ze,Ze),qg(k,U.slice(0,Rt)+al+U.slice(Yn),Ze,Ze);return}let[Yt,tr,ol]=AA({words:re,from:ur[0],to:ur[1]},we,We);if(ol=Hg(k,U.slice(Yt,tr),ol,!1),Yt===tr&&j.test(ol)&&me(T.inputType))V(Yt,tr),de(7,0),Gr=U.slice(0,Yt)+`
`+U.slice(tr),ur=[Yt+1,Yt+1];else{oe(Yt,tr,ol);const Kr=Yt+ol.length;Gr=U.slice(0,Yt)+ol+U.slice(tr),ur=[Kr,Kr]}}),$("blur",()=>{dr&&(dr.on=!1),!Fu&&Vn&&hp()>0&&!Zo(ze.activeElement)&&(Ne.text(7,"",0,0),x.requestFrame())},r);const _e=T=>{const k=[...T.clipboardData?.files||[]],te=Va===RA&&Vn&&Zo(T.target),U=k.length||te?p3(T.clipboardData?.getData("text/html")):"";if(k.length||U){const re={files:k,html:U,text:T.clipboardData.getData("text/plain")||""};Cu=re,de(1118,co()),!k.length&&Cu===re&&(Cu=null)}else{const re=T.clipboardData?.getData("text/plain")||"";if(re&&Zo(T.target))Ne.text(8,re,0,0);else if(re)return}T.preventDefault()};$("paste",_e),o(e,"paste",T=>{Zo(T.target)||_e(T)}),$("compositionstart",(T,k)=>{if(on=!0,lo=!1,dr=null,Ri=null,k===ft){const te=TA(k),U=Math.max(k.scrollWidth||0,te)+1024;k.style.left=`${qf-te}px`,k.style.width=`${U}px`,k.scrollLeft=0}}),$("compositionupdate",T=>{const k=T.data||"";k&&(lo=!0),Xg=!0;try{Ne.text(1,k,k.length,0)}finally{Xg=!1}}),$("compositionend",(T,k)=>{const te=lo;on=!1,lo=!1;const U=Ri;if(Ri=null,k===ft&&(k.style.width=""),U&&(T.data||!te)){const[We,wt,Ve]=U;qf=We,ep=wt,tp=Ve,k.style.left=`${We}px`,k.style.top=`${wt}px`,k.style.height=`${Ve}px`}else k===ft&&(k.style.left=`${qf}px`);const[re,we]=ur;if(T.data){Gr=Gr.slice(0,re)+T.data+Gr.slice(we);const We=re+T.data.length;ur=[We,We]}else te&&(Gr=Gr.slice(0,re)+Gr.slice(we),ur=[re,re]);Ne.text(1,"",0,0),T.data&&Ne.text(0,T.data,0,0)}),Wf=T=>{const k=typeof AbortController=="function"?new AbortController:null;k&&hv.set(T,k);for(const[te,U,re]of Wr)re(T,te,we=>U(we,T),k?{signal:k.signal}:void 0)};for(const T of[ft,rr])T&&Wf(T);const Me=()=>xe(t,()=>{Li=!0,ri=!1,x.requestFrame()});if(r(e,"resize",Me),r(e,"scroll",()=>{ri=!1}),t===0){const T=()=>{const k=Up(e);(k===null||Pi===null||Np(k,Pi))&&!Lr&&nt<0&&Eo===0&&(Eo=performance.now()+1500,Rs=180),Me()};r(e,"orientationchange",T),e.screen&&e.screen.orientation&&typeof e.screen.orientation.addEventListener=="function"&&r(e.screen.orientation,"change",T)}e.visualViewport&&(r(e.visualViewport,"resize",Me),r(e.visualViewport,"scroll",()=>{ri=!1,x.requestFrame()}));const ke=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),ge=T=>{if(X)return;if(ir)try{ir.abort()}catch{}ir=typeof AbortController=="function"?new AbortController:null;const k=ir?ir.signal:void 0;if(ar){try{ar.disconnect()}catch{}ar=null}if(_(T,k),t===0){const te=ju.get(T)||T;te.addEventListener("webglcontextlost",CA,a(void 0,k)),te.addEventListener("webglcontextrestored",()=>xe(0,UA),a(void 0,k))}else T.addEventListener("webglcontextlost",te=>{X||(te.preventDefault(),xe(t,$p))},a(void 0,k)),T.addEventListener("webglcontextrestored",()=>{X||xe(t,()=>{if(!X){va(),Zs(),fr=-1,se[t]&&se[t].texs&&se[t].texs.clear();try{s_()}catch(te){x.log("invar popup atlas copy failed: "+te)}Bg()}})},a(void 0,k));ke&&(ar=new ke(Me),ar.observe(T))};if(ca=ge,ge(Z),e.matchMedia){let T;const k=()=>{T&&T.removeEventListener("change",te),T=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),T.addEventListener("change",te)},te=()=>{k(),x.requestFrame()};k()}}const FA=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];x.setCursor=e=>{ze.body.style.cursor=FA[e]||"default"},x.setSystemTip=e=>{const t=Z||ze.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},x.clipboardSet=e=>x.clipboardSetThen(e),x.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},x.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,i=typeof t=="string"&&t.length>0;if(!r&&!i)return Promise.resolve(!1);const o=navigator.clipboard;if(!o)return Promise.resolve(!1);try{if(i&&o.write&&typeof ClipboardItem<"u"){const a={"text/html":new Blob([t],{type:"text/html"})};return r&&(a["text/plain"]=new Blob([e],{type:"text/plain"})),o.write([new ClipboardItem(a)]).then(()=>!0,()=>!1)}return r&&o.writeText?o.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function wv(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function Ev(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function yv(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const i=r.width,o=r.height;if(!(i>0&&o>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const s=new OffscreenCanvas(i,o),f=s.getContext("2d");if(!f)throw new Error("no 2d context");return f.drawImage(r,0,0),s.convertToBlob({type:"image/png"})}const a=document.createElement("canvas");a.width=i,a.height=o;const l=a.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((s,f)=>a.toBlob(c=>c?s(c):f(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}x.clipboardImageThen=e=>{const t=wv(),r=Ev();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const i=yv(e);return i?t.write([new r({"image/png":i})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Vg=0;const Ya=new Map;function Tv(){if(!Ya.size)return;const e=Array.from(Ya.values());Ya.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}x.clipboardImageBegin=e=>{if(X)return 0;const t=wv(),r=Ev();if(!t||!t.write||!r)return 0;let i,o;const a=new Promise((d,p)=>{i=d,o=p});a.catch(()=>{});const l=Vg=Vg>=1073741823?1:Vg+1,s={resolveBlob:i,rejectBlob:o,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},f=d=>{if(s.doneFired||s.cancelled||X)return;s.doneFired=!0,Ya.delete(l),s.blobSettled||(s.blobSettled=!0,s.rejectBlob(new Error(d?"write settled early":"write rejected")));const p=s.onDone;s.onDone=null,p&&p(d===!0)};let c;try{c=t.write([new r({"image/png":a})])}catch(d){return s.cancelled=!0,s.blobSettled=!0,s.onDone=null,o(d),0}return Ya.set(l,s),Promise.resolve(c).then(()=>f(!0),()=>f(!1)),l},x.clipboardImageFinish=(e,t)=>{const r=Ya.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||X)){r.finishCalled=!0;try{const i=yv(t);if(!i){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof i.then=="function"){i.then(o=>{r.cancelled||X||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(o))},o=>{r.cancelled||X||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(o))});return}r.blobSettled=!0,r.resolveBlob(i)}catch(i){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))}}},x.clipboardImageCancel=e=>{const t=Ya.get(e);t&&(Ya.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let zr=null,Rv=[];x.textMenuOwn=e=>{Rv=e?e.split(`
`).slice(0,8):[]},x.textMenu=(e,t,r,i,o,a)=>{if(!e){zr&&(zr.remove(),zr=null);return}if(!zr){zr=document.createElement("div"),zr.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])zr.addEventListener(d,p=>p.stopPropagation());document.body.append(zr)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),s=[[1,l?"\u526A\u5207":"Cut",()=>Ne.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>Ne.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,co())],[8,l?"\u5168\u9009":"Select all",()=>Ne.key(12,0)],...Rv.map((d,p)=>[64,d,()=>Ne.key(60+p,0)])];zr.replaceChildren();for(const[d,p,_]of s){if(!(a&d)||!p)continue;const m=document.createElement("button");m.textContent=p,m.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",m.addEventListener("click",h=>{h.stopPropagation(),zr&&(zr.remove(),zr=null),_(),x.requestFrame()}),zr.append(m)}const f=Z.getBoundingClientRect(),c=r-48;zr.style.left=f.left+t+i/2+"px",zr.style.top=f.top+(c>=8?c:r+o+12)+"px"};const Av=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;x.wordAt=(e,t)=>{if(!Av)return-1;const r=Av.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},x.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),x.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>v_&&t.splice(0,t.length-v_)},x.benchMode=()=>Number(bp.get("bench")||0),x.exit=e=>{window.__done=e,document.title="DONE "+e},x.eventTime=()=>Hf;const Yg=new Map,ja=new Map,lp=[];let ea=0,at=0,$a=!1,Qa=!1;function jg(e){!Qr||!Qr.u||!Qr.u.u_gamut||Qr.gamutSent!==e&&(n.uniform1f(Qr.u.u_gamut,e),Qr.gamutSent=e)}function Mv(e,t,r){let i=at?1:0;if(e>0&&t){let o;if(r!==void 0)o=r?1:0;else if(e<=Te)o=t.gamutP3?1:0;else if(t.gamutP3!==void 0)o=t.gamutP3?1:0;else return i;o&&!at?i|=2:!o&&at&&(i|=4)}return i}function kA(e){const t=e||(typeof window<"u"?window:null);try{return!!(t&&typeof t.matchMedia=="function"&&t.matchMedia("(color-gamut: p3)").matches)}catch{return!1}}function fs(){const e=at,r=ea===1&&kA(jr||(typeof window<"u"?window:null))?1:0;if(bt()&&Oe&&Oe.ctx&&Ae&&Ae.device&&!Ae.lost){if((r?!Qa:Qa)||at!==r){const i=a=>{const l={device:Ae.device,format:Ae.surfFmt,alphaMode:"premultiplied",usage:qv};return a&&(l.colorSpace=a),l};let o=!1;if(r)try{Oe.ctx.configure(i("display-p3")),o=!0}catch{try{Oe.ctx.configure(i())}catch{}}else try{Oe.ctx.configure(i())}catch{}if(Qa=o,at=o?1:0,at!==e){T0(),Oe.blPyCache=null,Oe.cvOk=!1,Oe.swapOk=!1,Oe.solidBundle=null,mt=!0;for(const a of Ye.values())a&&a.shown&&$l(a)&&vu(a,a.layerView);x.requestFrame()}}return}if(n&&!(n.isContextLost&&n.isContextLost())){if((r?!$a:$a)||at!==r){let i=!1;if(r){if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="display-p3",i=n.drawingBufferColorSpace==="display-p3"}catch{}if(i&&"unpackColorSpace"in n)try{n.unpackColorSpace="display-p3"}catch{}}else{if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in n)try{n.unpackColorSpace="srgb"}catch{}}if($a=!!(r&&i),at=$a?1:0,at!==e){if(Q!==0&&se[Q]&&se[Q].texs)for(const[o,a]of se[Q].texs)o>Bt&&o<=Ia&&a&&(a.gen=-1);T0(),kr=null,pt=!1,mt=!0,Et++;for(const o of Ye.values())o&&o.shown&&$l(o)&&vu(o,o.layerView);x.requestFrame()}}return}at=0}function Sv(){if(!se[0]){fs();return}for(let e=0;e<rt;e++){const t=se[e];!t||e!==0&&(t.closed||t.closing)||xe(e,fs)}}let Yf=null;function Fv(e){if(!e||e.closed||e.closing||e.p3Unsub||ea!==1)return;const t=e.win;if(!(!t||typeof t.matchMedia!="function"))try{const r=t.matchMedia("(color-gamut: p3)");if(!r)return;const i=e.wid,o=()=>{ea===1&&!e.closed&&!e.closing&&xe(i,fs)};typeof r.addEventListener=="function"?(r.addEventListener("change",o),e.p3Unsub=()=>{try{r.removeEventListener("change",o)}catch{}}):typeof r.addListener=="function"&&(r.addListener(o),e.p3Unsub=()=>{try{r.removeListener(o)}catch{}})}catch{}}function kv(e){if(!(!e||!e.p3Unsub)){try{e.p3Unsub()}catch{}e.p3Unsub=null}}function Dv(){if(Yf){try{Yf()}catch{}Yf=null}for(let e=1;e<rt;e++)se[e]&&kv(se[e])}function DA(){if(ea!==1){Dv();return}if(!Yf&&typeof window<"u"&&typeof window.matchMedia=="function")try{const e=window.matchMedia("(color-gamut: p3)");if(e){const t=()=>{ea===1&&Sv()};typeof e.addEventListener=="function"?(e.addEventListener("change",t),Yf=()=>{try{e.removeEventListener("change",t)}catch{}}):typeof e.addListener=="function"&&(e.addListener(t),Yf=()=>{try{e.removeListener(t)}catch{}})}}catch{}for(let e=1;e<rt;e++){const t=se[e];t&&!t.closed&&!t.closing&&Fv(t)}}x.setColorGamut=e=>{const t=e|0;return t!==0&&t!==1?!1:(ea=t,DA(),Sv(),!0)},x.surfaceGamut=()=>at?1:0;let Du=null,$g=null,sp=null;const Ja=[],Za=()=>{Du=null},Lv=()=>{for(const e of Ja)try{e()}catch{}Ja.length=0,Du=null,$g=null,sp=null},LA=e=>{if(sp===e)return Ja.length>0;if(Lv(),sp=e,typeof window<"u"&&typeof window.addEventListener=="function"){window.addEventListener("resize",Za,{passive:!0}),Ja.push(()=>{try{window.removeEventListener("resize",Za)}catch{}});const t=window.visualViewport;t&&typeof t.addEventListener=="function"&&(t.addEventListener("resize",Za,{passive:!0}),Ja.push(()=>{try{t.removeEventListener("resize",Za)}catch{}}))}if(typeof MutationObserver=="function"&&e)try{const t=new MutationObserver(Za);t.observe(e,{attributes:!0}),Ja.push(()=>{try{t.disconnect()}catch{}})}catch{}return typeof document<"u"&&document.fonts&&typeof document.fonts.addEventListener=="function"&&(document.fonts.addEventListener("loadingdone",Za),Ja.push(()=>{try{document.fonts.removeEventListener("loadingdone",Za)}catch{}})),Ja.length>0},Pv=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=Yg.get(e);if(!t&&(t=matchMedia(e),Yg.set(e,t),t)){const r=i=>{ja.set(e,!!(i&&"matches"in i?i.matches:t.matches)),Za(),x.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),ja.set(e,!!t.matches),lp.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),ja.set(e,!!t.matches),lp.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var Cv=()=>{for(const e of lp)e();lp.length=0,Yg.clear(),ja.clear(),Lv(),Dv(),ea=0,at=0,$a=!1,Qa=!1};if(x.fontScale=()=>{if(typeof window>"u"||typeof document>"u"||!document.documentElement)return 1;const e=document.documentElement,t=window.devicePixelRatio||1;if(Du!==null&&sp===e&&$g===t)return Du;const r=LA(e);let i=1;try{const o=parseFloat(window.getComputedStyle(e).fontSize);Number.isFinite(o)&&o>4&&o<128&&(i=o/16)}catch{}return r&&(Du=i,$g=t),i},x.mediaMatches=e=>{if(ja.has(e))return ja.get(e);const t=Pv(e);return ja.has(e)?ja.get(e):!!(t&&t.matches)},x.reduceTransparency=()=>x.mediaMatches("(prefers-reduced-transparency: reduce)"),x.increaseContrast=()=>x.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])Pv(e);x.gpuMs=()=>-1,x.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let Lu=null;const jf=[],cs=()=>window.history?.state?.invarBack??null;let Ai=cs(),so="",el=!1,Uv=!1;const $f=[],Qg=()=>{for(const e of $f.splice(0))x.historyPush(e)},Nv=()=>({...typeof history.state=="object"?history.state:null,invarBack:so}),Jg=e=>{if(el=!0,!window.navigation){history[e]();return}const{committed:t,finished:r}=window.navigation[e]();t.catch(()=>{el=!1,Qg()}),r.catch(()=>{})},Zg=()=>{const e=cs()!==null;if(!(X||el||Uv||jf[0]===void 0||e===jf[0])){if(e)Jg("back");else if(window.parent===window&&window.__invarBootConfig?.history!==!1){so=ds();try{history.pushState(Nv(),""),Ai=so}catch{}}}},PA=()=>{const e=Ai,t=el;Ai=cs(),el=!1;const r=e!==null&&Ai===null&&(t||ds()===e),i=e===null&&Ai!==null,o=r||i&&t?so:ds(),a=o===so;(ds()!==o||i&&Ai!==so)&&history.replaceState(i?Nv():history.state,"",o),i&&(Ai=so),so=o;const l=a&&(e!==null||Ai!==null);return r&&!t&&X?history.back():r&&!t&&Lu&&jf[0]&&(Jg("forward"),Lu(2,0,1,0)),Qg(),Zg(),l};x.setBack=e=>{Lu=e},x.backEnabled=e=>{jf[Q]=e,Q===0&&Zg()};const Iv=e=>!Lu||!jf[Q]?!1:(e.preventDefault(),Lu(2,0,1,0),!0);let tl=null,Qf=!1;const CA=e=>{X||(e.preventDefault(),X0(!0),!X&&(hf(),Da.clear(),xe(0,$p),tl&&requestAnimationFrame(()=>{!X&&tl&&tl.restoreContext()})))},UA=()=>{if(!X){if(yt=1,Rr=[[0,0]],va(),Wt)for(let e=0;e<rt;e++){const t=se[e];e===Q||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=Pc(t.gl,1,Ge),t.cvOk=!1,t.blPyCache=null)}Zs(),hf(),Ox(),Da.clear();for(const e of mi.values())e.prog=null;Zc=null,hi=null,cf=null,uf=null,df=null,pf=null,It=null,fr=-1,mg(),ss.length=0,Or(),eo++;for(const e of Ye.values())e.tex=null,e.uploadedGen=0,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,$l(e)||Ql(e,!0);for(const[e,t]of gt)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),Cs.delete(ut+":"+e),rl(e),t.pdf?rg(e,t):Sd(e,t.bytes||t.blob,t.maxPx));tl=null,Qf=!0,!(Re&&(Re(qp,0,0),X))&&x.requestFrame()}};x.drive=e=>ht.drive(e);const NA=4*1024*1024;let G=null,K=0,e_=42;const ln=new Map;let Bv=1;const Ov=typeof TextDecoder<"u"?new TextDecoder:null,fp=e=>{if(Ov)return Ov.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let us=null;function IA(){if(G)return Promise.resolve(G);if(us)return us;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=Uu||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),us=fetch(t).then(i=>i.ok&&!(i.headers.get("content-type")||"").includes("text/html")?i.arrayBuffer():null).then(i=>{if(!i||i.byteLength<8)return null;const o=new Uint8Array(i,0,4);return o[0]!==0||o[1]!==97||o[2]!==115||o[3]!==109?null:WebAssembly.instantiate(i,{})}).then(i=>{if(!i)return null;const o=i.instance.exports,a=o.ghostty_alloc(0,4096);if(!a)return null;G=o,K=a;try{const l=o.ghostty_type_json(),s=new Uint8Array(o.memory.buffer);let f=l;for(;s[f]!==0;)f++;const d=JSON.parse(fp(s.subarray(l,f)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(e_=d)}catch{}return G}).then(i=>(i||(us=null),i)).catch(()=>(us=null,null)),us}catch{return us=null,Promise.resolve(null)}}function Gv(e){const t=new DataView(G.memory.buffer),r=new Uint8Array(G.memory.buffer),i=K+440,o=l=>(t.setUint16(i,l,!0),r[i+2]=0,G.ghostty_terminal_get(e.term,30,i)===0&&r[i+2]!==0);let a=0;return o(1)&&(a|=1),o(2004)&&(a|=2),r[K]=0,G.ghostty_terminal_get(e.term,11,K)===0&&r[K]!==0&&(a|=4),t.setInt32(K,0,!0),G.ghostty_terminal_get(e.term,6,K)===0&&t.getInt32(K,!0)===1&&(a|=8),o(1007)&&(a|=16),o(1004)&&(a|=32),G.ghostty_terminal_get(e.term,31,K+112)===0&&(a|=64),r[K]=1,(G.ghostty_terminal_get(e.term,32,K)!==0||r[K]!==0)&&(a|=128),a}function zv(e,t){if(!G)return null;const r=e>0?e:1,i=t>0?t:1;if(G.ghostty_terminal_new(0,K,r,i)!==0)return null;const o=new DataView(G.memory.buffer).getUint32(K,!0);if(G.ghostty_render_state_new(0,K)!==0)return G.ghostty_terminal_free(o),null;const a=new DataView(G.memory.buffer).getUint32(K,!0);if(G.ghostty_render_state_row_iterator_new(0,K)!==0)return G.ghostty_render_state_free(a),G.ghostty_terminal_free(o),null;const l=new DataView(G.memory.buffer).getUint32(K,!0);if(G.ghostty_render_state_row_cells_new(0,K)!==0)return G.ghostty_render_state_row_iterator_free(l),G.ghostty_render_state_free(a),G.ghostty_terminal_free(o),null;const s=new DataView(G.memory.buffer).getUint32(K,!0);new DataView(G.memory.buffer).setUint32(K,NA,!0),G.ghostty_terminal_set(o,28,K);let f=0,c=0;return G.ghostty_mouse_encoder_new(0,K)===0&&(f=new DataView(G.memory.buffer).getUint32(K,!0),new Uint8Array(G.memory.buffer)[K]=1,G.ghostty_mouse_encoder_set(f,5,K)),G.ghostty_mouse_event_new(0,K)===0&&(c=new DataView(G.memory.buffer).getUint32(K,!0)),{term:o,render:a,rowIt:l,cells:s,mouse:f,mouseEv:c}}function Xv(e,t){const r=t.length;if(r<=2816)new Uint8Array(G.memory.buffer).set(t,K+1280),G.ghostty_terminal_vt_write(e.term,K+1280,r);else{const i=G.ghostty_alloc(0,r);if(!i)return;new Uint8Array(G.memory.buffer).set(t,i),G.ghostty_terminal_vt_write(e.term,i,r),G.ghostty_free(0,i,r)}e.mouseSynced=!1}x.termOpen=(e,t)=>{const r=e>0?e:1,i=t>0?t:1;if(!G){const l=Bv++,s={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return ln.set(l,s),IA().then(f=>{const c=ln.get(l);if(!c||!c.pending)return;const d=f?zv(c.initCols,c.initRows):null;if(!d){c.pending=!1,c.closed=!0,c.pendingOps.length=0,x.requestFrame();return}Object.assign(c,d),c.pending=!1;const p=c.pendingOps;c.pendingOps=[];for(let _=0;_<p.length;_++){const m=p[_];m.op==="write"?Xv(c,m.data):m.op==="resize"?(G.ghostty_terminal_resize(c.term,m.cols,m.rows,m.cw,m.ch),c.mouseSynced=!1):m.op==="scroll"&&Wv(c,m.kind,m.value)}x.requestFrame()}),l}const o=zv(r,i);if(!o)return 0;const a=Bv++;return ln.set(a,{...o,pending:!1,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),a},x.termWrite=(e,t)=>{const r=ln.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}G&&Xv(r,t)}},x.termResize=(e,t,r,i,o)=>{const a=ln.get(e);if(!a||a.closed)return;const l=t>0?t:1,s=r>0?r:1,f=i>0?i:8,c=o>0?o:16;if(a.pending){a.cols=l,a.rows=s,a.pendingOps.push({op:"resize",cols:l,rows:s,cw:f,ch:c});return}G&&(G.ghostty_terminal_resize(a.term,l,s,f,c),a.mouseSynced=!1)},x.termModes=e=>{const t=ln.get(e);return t&&t.closed?-1:t&&!t.pending&&G?Gv(t):0},x.termFrame=(e,t)=>{const r=ln.get(e);if(!r||r.pending||r.closed||!G||G.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let i=new DataView(G.memory.buffer),o=new Uint8Array(G.memory.buffer);t&1&&(i.setInt32(K,2,!0),G.ghostty_render_state_set(r.render,1,K)),G.ghostty_render_state_get(r.render,1,K);const a=i.getUint16(K,!0);G.ghostty_render_state_get(r.render,2,K);const l=i.getUint16(K,!0);G.ghostty_render_state_get(r.render,3,K);const s=i.getInt32(K,!0);o[K]=0,G.ghostty_render_state_get(r.render,11,K);const f=o[K]!==0;o[K]=0,G.ghostty_render_state_get(r.render,14,K);const c=o[K]!==0;o[K]=0,G.ghostty_render_state_get(r.render,12,K);const d=o[K]!==0;i.setInt32(K,1,!0),G.ghostty_render_state_get(r.render,10,K);const p=i.getInt32(K,!0);let _=0,m=0,h=!1;c&&(G.ghostty_render_state_get(r.render,15,K),_=i.getUint16(K,!0),G.ghostty_render_state_get(r.render,16,K),m=i.getUint16(K,!0),o[K]=0,G.ghostty_render_state_get(r.render,17,K),h=o[K]!==0);const v=G.ghostty_terminal_get(r.term,18,K)===0,g=v?o[K]:0,b=v?o[K+1]:0,w=v?o[K+2]:0,E=G.ghostty_terminal_get(r.term,19,K)===0,y=E?o[K]:0,A=E?o[K+1]:0,R=E?o[K+2]:0,M=G.ghostty_terminal_get(r.term,20,K)===0,F=M?o[K]:0,S=M?o[K+1]:0,L=M?o[K+2]:0;let C=0;f&&c&&(C|=1),d&&(C|=2),h&&(C|=4),M&&(C|=8),v&&(C|=16),E&&(C|=32);const H=Gv(r);i=new DataView(G.memory.buffer),o=new Uint8Array(G.memory.buffer);const D=K+16;i.setBigUint64(D,0n,!0),i.setBigUint64(D+8,0n,!0),i.setBigUint64(D+16,0n,!0),G.ghostty_terminal_get(r.term,9,D);const W=Number(i.getBigUint64(D,!0)&0xffffffffn)>>>0,O=Number(i.getBigUint64(D+8,!0)&0xffffffffn)>>>0,I=Number(i.getBigUint64(D+16,!0)&0xffffffffn)>>>0;let N=r.buf,B=0;const z=ee=>{if(B+ee<=N.length)return;let ye=N.length*2;for(;ye<B+ee;)ye*=2;const Ce=new Uint8Array(ye);Ce.set(N.subarray(0,B)),N=r.buf=Ce},q=ee=>{z(1),N[B++]=ee&255},Y=ee=>{z(2),N[B++]=ee&255,N[B++]=ee>>>8&255},fe=ee=>{z(4),N[B++]=ee&255,N[B++]=ee>>>8&255,N[B++]=ee>>>16&255,N[B++]=ee>>>24&255};q(1),q(s===2?2:s===1?1:0),Y(a),Y(l),Y(_),Y(m),q(p>=0&&p<=3?p:1),q(C),Y(H),q(g),q(b),q(w),q(y),q(A),q(R),q(F),q(S),q(L),q(0),fe(W),fe(O),fe(I);const de=B;Y(0),fe(0);let he=0,ve=!1;const Ee=K+512,ie=K+256,ae=K+160,le=K+176,pe=K+192,ne=BigInt(e_);if(s!==0&&(i.setUint32(K,r.rowIt,!0),G.ghostty_render_state_get(r.render,4,K)===0))for(;G.ghostty_render_state_row_iterator_next_dirty(r.rowIt,K);){i=new DataView(G.memory.buffer),o=new Uint8Array(G.memory.buffer);const ee=i.getUint16(K,!0);i.setUint32(ie,8,!0);let ye=65535,Ce=65535;G.ghostty_render_state_row_get(r.rowIt,4,ie)===0&&(ye=i.getUint16(ie+4,!0),Ce=i.getUint16(ie+6,!0)),Y(ee),Y(ye),Y(Ce);const je=B;Y(0);let Vt=0;if(i.setUint32(K,r.cells,!0),G.ghostty_render_state_row_get(r.rowIt,3,K)===0){let Wr=0;for(;G.ghostty_render_state_row_cells_next(r.cells);){const $=Wr++;let me=0;if(G.ghostty_render_state_row_cells_get(r.cells,1,K)===0){const Ft=i.getBigUint64(K,!0);me=Number(Ft>>ne&3n)}if(me===2||me===3)continue;i.setUint32(le,pe,!0),i.setUint32(le+4,64,!0),i.setUint32(le+8,0,!0);let j=G.ghostty_render_state_row_cells_get(r.cells,9,le)===0?i.getUint32(le+8,!0):0;j===1&&o[pe]===32&&(j=0),j>64&&(j=64),o.fill(0,ae,ae+16),G.ghostty_render_state_row_cells_get(r.cells,2,ae);const V=i.getUint16(ae+12,!0)&2047,oe=G.ghostty_render_state_row_cells_get(r.cells,6,K)===0,_e=oe?o[K]:0,Me=oe?o[K+1]:0,ke=oe?o[K+2]:0,ge=G.ghostty_render_state_row_cells_get(r.cells,5,K)===0,T=ge?o[K]:0,k=ge?o[K+1]:0,te=ge?o[K+2]:0;let U=!1,re=0,we=0,We=0;const wt=o[ae+8];if(wt===2)re=o[ae+9],we=o[ae+10],We=o[ae+11],U=!0;else if(wt===1&&(ve||(ve=G.ghostty_render_state_get(r.render,9,Ee)===0),ve)){const Ft=o[ae+9]*3;re=o[Ee+Ft],we=o[Ee+Ft+1],We=o[Ee+Ft+2],U=!0}if(j===0&&!ge&&(V&2e3)===0)continue;let Ve=V;oe&&(Ve|=2048),ge&&(Ve|=4096),U&&(Ve|=8192),Y($),q(me===1?2:1),q(j),Y(Ve),oe&&(q(_e),q(Me),q(ke)),ge&&(q(T),q(k),q(te)),U&&(q(re),q(we),q(We)),j>0&&(z(j),N.set(o.subarray(pe,pe+j),B),B+=j),Vt++}}N[je]=Vt&255,N[je+1]=Vt>>>8&255,he++}return G.ghostty_render_state_clean(r.render),N[de]=he&255,N[de+1]=he>>>8&255,N.slice(0,B)};function Wv(e,t,r){const i=K+88,o=new DataView(G.memory.buffer);if(new Uint8Array(G.memory.buffer).fill(0,i,i+24),t===0)o.setInt32(i,2,!0),o.setInt32(i+8,r|0,!0);else if(t===1)o.setInt32(i,0,!0);else if(t===2)o.setInt32(i,1,!0);else if(t===3)o.setInt32(i,3,!0),o.setUint32(i+8,r>0?r>>>0:0,!0);else return;G.ghostty_terminal_scroll_viewport(e.term,i)}x.termScroll=(e,t,r)=>{const i=ln.get(e);if(!(!i||i.closed)){if(i.pending){i.pendingOps.push({op:"scroll",kind:t,value:r});return}G&&Wv(i,t,r)}},x.termSelect=(e,t,r,i,o,a)=>{const l=ln.get(e);if(!l||l.pending||l.closed||!G)return 0;const s=K+112;if(t===0)return l.dragActive=!1,G.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(G.memory.buffer).fill(0,s,s+20),G.ghostty_terminal_select_all(l.term,s)===0&&G.ghostty_terminal_set(l.term,22,s)===0?1:0;const f=new DataView(G.memory.buffer),c=new Uint8Array(G.memory.buffer);G.ghostty_terminal_get(l.term,1,K);const d=Math.max(1,f.getUint16(K,!0));G.ghostty_terminal_get(l.term,2,K);const p=Math.max(1,f.getUint16(K,!0)),_=(y,A)=>y<=0?0:y>=A?A-1:y|0,m=_(r,d),h=_(i,p),v=_(o,d),g=_(a,p),b=K+40,w=K+64,E=K+136;if(c.fill(0,b,b+48),f.setInt32(b,1,!0),f.setUint16(b+8,m,!0),f.setUint32(b+12,h,!0),t===2||t===3)return l.dragActive=!1,c.fill(0,E,E+24),G.ghostty_terminal_grid_ref(l.term,b,E+4)!==0?0:(f.setUint32(E,t===2?20:24,!0),c.fill(0,s,s+20),(t===2?G.ghostty_terminal_select_word(l.term,E,s):G.ghostty_terminal_select_line(l.term,E,s))===0&&G.ghostty_terminal_set(l.term,22,s)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==i){const y=K+16;f.setBigUint64(y+8,0n,!0),G.ghostty_terminal_get(l.term,9,y);const A=Number(f.getBigUint64(y+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=i,l.dragScreenX0=m,l.dragScreenY0=A+h,l.dragActive=!0}return c.fill(0,b,b+48),f.setInt32(b,2,!0),f.setUint16(b+8,l.dragScreenX0,!0),f.setUint32(b+12,l.dragScreenY0>>>0,!0),f.setInt32(w,1,!0),f.setUint16(w+8,v,!0),f.setUint32(w+12,g,!0),c.fill(0,s,s+20),G.ghostty_terminal_grid_ref(l.term,b,s)!==0||G.ghostty_terminal_grid_ref(l.term,w,s+8)!==0?0:G.ghostty_terminal_set(l.term,22,s)===0?1:0}return 0};function BA(e,t){if(G.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(G.memory.buffer),i=new Uint8Array(G.memory.buffer);if(r.setUint32(K,e.rowIt,!0),G.ghostty_render_state_get(e.render,4,K)!==0)return"";const o=K+256,a=K+176,l=K+192,s=BigInt(e_),f=[];for(;G.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(G.memory.buffer),i=new Uint8Array(G.memory.buffer);let c=0,d=65534;if(t){if(r.setUint32(o,8,!0),G.ghostty_render_state_row_get(e.rowIt,4,o)!==0)continue;c=r.getUint16(o+4,!0),d=r.getUint16(o+6,!0)}if(r.setUint32(K,e.cells,!0),G.ghostty_render_state_row_get(e.rowIt,3,K)!==0)continue;let p=0,_="";for(;G.ghostty_render_state_row_cells_next(e.cells);){const m=p++;if(m<c||m>d)continue;if(G.ghostty_render_state_row_cells_get(e.cells,1,K)===0){const v=Number(r.getBigUint64(K,!0)>>s&3n);if(v===2||v===3)continue}r.setUint32(a,l,!0),r.setUint32(a+4,64,!0),r.setUint32(a+8,0,!0);const h=G.ghostty_render_state_row_cells_get(e.cells,9,a)===0?r.getUint32(a+8,!0):0;_+=h>0?fp(i.subarray(l,l+Math.min(h,64))):" "}f.push(_.replace(/ +$/,""))}for(;!t&&f.length>0&&f[f.length-1]==="";)f.pop();return f.join(`
`)}x.termText=(e,t)=>{const r=ln.get(e);if(!r||r.pending||r.closed||!G)return"";const i=K+112;if(t!==0&&G.ghostty_terminal_get(r.term,31,i)!==0)return"";if(t!==0&&G.ghostty_formatter_terminal_new&&G.ghostty_formatter_terminal_new(0,K,r.term)===0){let o=new DataView(G.memory.buffer),a=new Uint8Array(G.memory.buffer);const l=o.getUint32(K,!0);a[K]=1,G.ghostty_formatter_set(l,3,K),G.ghostty_formatter_set(l,2,K),G.ghostty_formatter_set(l,4,i);let s="";if(G.ghostty_formatter_format_alloc(l,0,K,K+4)===0){o=new DataView(G.memory.buffer),a=new Uint8Array(G.memory.buffer);const f=o.getUint32(K,!0),c=o.getUint32(K+4,!0);f&&c&&(s=fp(a.subarray(f,f+c))),G.ghostty_free(0,f,c)}return G.ghostty_formatter_free(l),s}return BA(r,t!==0)},x.termMouse=(e,t,r,i,o,a,l,s,f,c)=>{const d=ln.get(e);if(!d||d.pending||d.closed||!G||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(G.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const p=new DataView(G.memory.buffer),_=new Uint8Array(G.memory.buffer);_[K]=d.mouseButtons!==0?1:0,G.ghostty_mouse_encoder_set(d.mouse,4,K);const m=K+264;_.fill(0,m,m+36),p.setUint32(m,36,!0),p.setUint32(m+4,l>0?l:1,!0),p.setUint32(m+8,s>0?s:1,!0),p.setUint32(m+12,f>0?f:1,!0),p.setUint32(m+16,c>0?c:1,!0),G.ghostty_mouse_encoder_set(d.mouse,3,m),G.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?G.ghostty_mouse_event_set_button(d.mouseEv,r):G.ghostty_mouse_event_clear_button(d.mouseEv),G.ghostty_mouse_event_set_mods(d.mouseEv,i&15);const h=K+432;p.setFloat32(h,o<0?0:o,!0),p.setFloat32(h+4,a<0?0:a,!0),G.ghostty_mouse_event_set_position(d.mouseEv,h);const v=K+304;if(p.setUint32(K,0,!0),G.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,v,128,K)!==0)return new Uint8Array(0);const g=new DataView(G.memory.buffer).getUint32(K,!0);return g?new Uint8Array(G.memory.buffer).slice(v,v+g):new Uint8Array(0)},x.termClose=e=>{const t=ln.get(e);t&&(ln.delete(e),!(t.pending||t.closed||!G)&&(t.mouseEv&&G.ghostty_mouse_event_free(t.mouseEv),t.mouse&&G.ghostty_mouse_encoder_free(t.mouse),G.ghostty_render_state_row_cells_free(t.cells),G.ghostty_render_state_row_iterator_free(t.rowIt),G.ghostty_render_state_free(t.render),G.ghostty_terminal_free(t.term),ln.delete(e)))};const OA=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,GA=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,zA=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,qv=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,t_=5;function Xr(e){if(e){Ae&&Ae.cancelPendingMipmap&&Ae.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const Kv=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let Je=null,Pu=null,r_=null,ta=null;function pr(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function XA(e){if(Je)return Je;if(typeof e!="function")return null;let t=null;try{t=e(VA())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<Kv.length;r++)if(typeof t[Kv[r]]!="function")return null;return Je=t,Je}function Hv(e,t){typeof t=="function"&&(kt||X||J==="webgl2"||J==="none"||fn&&fn.settled||(r_=e,Pu=t,fn&&!fn.settled&&typeof fn.onCompanion=="function"&&fn.onCompanion(e===t_?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(x._registerWebGPUFactory=(e,t)=>{Hv(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&Hv(e.abi,e.factory)}function WA(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const i=new URL(e).origin;i&&i!=="null"&&(t=i)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const i=e?new URL(r,e):new URL(r);return i.protocol!=="http:"&&i.protocol!=="https:"&&i.protocol!=="file:"||t&&i.origin!==t?null:i.href}catch{return null}}if(Uu&&typeof URL=="function")try{const i=e?new URL(Uu,e):new URL(Uu),o=new URL("./host_webgpu.js",i);return i.search&&(o.search=i.search),o.href}catch{}return"./host_webgpu.js"}function Vv(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,i=e.maxStorageBufferBindingSize||0,o=e.maxUniformBufferBindingSize||0,a=e.maxBufferSize||0;return t>=4096&&r>=2&&i>=65536&&o>=64&&a>=262144}function n_(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(hr=Math.max(0,hr-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),hr+t<=gw?(hr+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!kt&&!X&&J==="webgpu"?(xe(0,()=>Mi("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function Jf(){if(ta){const t=ta;ta=null,t({cancelled:!0})}if(!fn)return;const e=fn;if(fn=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,pr(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const qA=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function cp(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function KA(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let i=0;i<r.length;i++)if(typeof r[i]=="string"&&qA.test(r[i]))return!0}return!1}function Yv(){if(fn||kt||X||!Xu())return fn;const e=cp();if(!e)return null;const t=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let i=null;const o={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};o.promise=new Promise(c=>{i=c}),o.settle=c=>{if(o.settled){c&&c.device&&pr(c.device);return}if(o.settled=!0,o.onCompanion=null,o.timer&&(clearTimeout(o.timer),o.timer=0),o.script&&(o.script.onload=null,o.script.onerror=null,o.script=null),!c||!c.ok){if(o.device){const d=o.device;o.device=null,pr(d)}c&&c.device&&pr(c.device)}i(c)},o.promise.catch(()=>{}),fn=o;let a=null,l=null,s=!1;const f=()=>{if(s||o.settled||o.cancelled||X||!a||!l)return;s=!0;let c=null;try{c=l.compileCoreShader(a.device)}catch{o.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(c).then(d=>{if(!(o.settled||o.cancelled||X)){if(!d||!d.ok){o.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}o.settle({ok:!0,adapter:a.adapter,device:a.device,coreMod:d.mod,surfFmt:a.surfFmt})}},()=>{o.settled||o.cancelled||X||o.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(o.onCompanion=c=>{if(o.settled||o.cancelled||X)return;if(!c||!c.ok||typeof c.factory!="function"){o.settle({ok:!1,reason:c&&c.reason||"wgpu-module-load-error"});return}const d=XA(c.factory);if(!d){o.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,f()},o.timer=setTimeout(()=>{o.timedOut=!0,o.timer=0,o.settle({ok:!1,reason:"wgpu-timeout"})},r),Pu)o.onCompanion(r_===t_?{ok:!0,factory:Pu}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")o.settle({ok:!1,reason:"wgpu-module-load-error"});else{const c=WA();if(!c)o.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");o.script=d,d.async=!0,d.src=c,d.onload=()=>{o.settled||o.cancelled||X||(Pu?o.onCompanion(r_===t_?{ok:!0,factory:Pu}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):o.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{o.settled||o.cancelled||X||o.settle({ok:!1,reason:"wgpu-module-load-error"})};const p=document.head||document.documentElement||document.body;!p||typeof p.appendChild!="function"?o.settle({ok:!1,reason:"wgpu-module-load-error"}):p.appendChild(d)}catch{o.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!o.settled&&!o.cancelled&&!X&&(async()=>{try{let c=null;try{c=await e.requestAdapter({powerPreference:"high-performance"})}catch{o.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(o.settled||o.cancelled||X)return;if(!c)try{c=await e.requestAdapter({})}catch{o.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(o.settled||o.cancelled||X)return;if(!c){o.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=Dp();if((!d||d==="auto")&&KA(c)){o.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(c.limits&&!Vv(c.limits)){o.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let p=null;try{const m=[];c.features&&typeof c.features.has=="function"&&c.features.has("float32-filterable")&&m.push("float32-filterable"),p=m.length>0?await c.requestDevice({requiredFeatures:m}):await c.requestDevice()}catch{o.settle({ok:!1,reason:"wgpu-device-error"});return}if(o.settled||o.cancelled||X){pr(p);return}if(!p){o.settle({ok:!1,reason:"wgpu-no-device"});return}if(o.device=p,ZE(p),p.limits&&!Vv(p.limits)){o.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof p.addEventListener=="function"&&p.addEventListener("uncapturederror",m=>{const h=m&&m.error?String(m.error.message||m.error):"uncaptured WebGPU error";x.log("invar webgpu uncapturederror: "+h)});const _=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";a={adapter:c,device:p,surfFmt:_},f()}catch{o.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{o.settle({ok:!1,reason:"wgpu-probe-error"})}),o}function HA(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const i=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");i.width=t,i.height=r;const o=i.getContext("2d");if(!o)return null;o.drawImage(e,0,0);const l=o.getImageData(0,0,t,r).data,s=new Uint8Array(t*r*4);for(let f=0;f<s.length;f+=4){const c=l[f+3];c===255?(s[f]=l[f],s[f+1]=l[f+1],s[f+2]=l[f+2],s[f+3]=255):c===0?(s[f]=0,s[f+1]=0,s[f+2]=0,s[f+3]=0):(s[f]=(l[f]*c+127)/255|0,s[f+1]=(l[f+1]*c+127)/255|0,s[f+2]=(l[f+2]*c+127)/255|0,s[f+3]=c)}return s}catch{return null}}function VA(){return{AD_MAX:Ut,AD_PEAK_W:w0,ATLAS:4096,get atlasSide(){return Ge},atlasSideInitial:_p,atlasSideFallback:xp,setAtlasSide(e){Ge=e},BLUR_LAYERS:b0,FRAME_SNAP_ID_MAX:Cx,FRAME_SNAP_ID_MIN:$m,GLASS_SLOTS:yn,H:x,INST:P,LAYER_TEX:Te,LAYER_DEPTH_TEX:Nt,GPU3D_TEX_BASE:Ma,GPU3D_TEX_MAX_ID:I0,GPU3D_CAP_SUPPORTED:Sx,GPU3D_CAP_MSAA_4X:qm,GPU3D_CAP_FLOAT_TARGETS:Km,GPU3D_CAP_FLOAT_MSAA:Hm,GPU3D_CAP_DEPTH_SAMPLE:Vm,GPU3D_CAP_DEPTH_RESOLVE_4X:Fx,GPU3D_TARGET_FLOAT16:kx,GPU3D_TARGET_DEPTH:Ym,GPU3D_TARGET_MSAA_4X:Dx,GPU3D_TARGET_MIPMAPS:Lx,GPU3D_TARGET_DEPTH_ONLY:B0,GPU3D_PASS_WAITS:Jc,GPU3D_MAX_BATCH_BYTES:jm,parseGpu3dPipelineDesc:sh,parseGpu3dBatchFrame:Yx,parseGpu3dPass:jx,gpu3dTexFormatInfo:fh,gpu3dValidateTexArgs:$x,gpu3dBuildMipChain:Jx,gpu3dFailed:mT,layerLost:Eb,MB_BLUR_2D_PX:q1,MB_BLUR_2D_SG:Em,MB_BLUR_7X7_SG:ym,MB_WINS:rt,MB_X4_SG:Gc,STREAM_TEX:Bt,VEIL_MAX:Bi,VEIL_SETTLE_SEC:H1,VEIL_TAU:K1,adAdvanceCurMask:j1,adCollectAndMatch:Y1,adFillUniforms:Am,adFinalizeFrame:Sm,adNextDt:Mm,bandOut:zo,bareTextBox:xs,blur2dLooks:dx,blurDownsamplePlan:Ns,blurParams:Ic,boxHits:Ul,captureKeys:Cr,closeGlassParts:Nm,computeDonorPlan:U0,customShaders:mi,cut:ce,damageBounds:of,damageHits:Yc,damagePinnedSlots:Nl,destroyDeviceOnce:pr,donorEligTids:Go,fallbackToWebGL2:Mi,finishPresent:_d,frameBoxes:Vc,frameIndex:nf,instTid:Pe,freeVideoPicture:Ef,gadBox:zi,ggb:Bc,glassIdleTick:R0,gmap:$t,grabLevels:Im,grabOf:Pl,grabSame:gx,blurLayerBounds:L0,blurBitsShiftEq:N1,grabShiftSame:_x,grad:vm,gshape:bm,guvc:Tt,images:gt,inWin:xe,invalidateWgpuSurfaces:Lm,isRedundantClearRect:Wm,isSimpleRect:Qc,isWgpuActive:bt,applyCurrentWinColorGamut:fs,colorGamutRequested:()=>ea===1,surfaceGamutP3:()=>at===1,layers:Xe,liquidKindFor:c0,mbBands:Mx,meshExactInt:Fa,mipCount:El,outsideCut:zm,plainBlurBits:U1,plainClip:Dc,progLevelPx:am,rememberCapture:jc,resetsGlassBinding:Cm,rtH:ti,rtScale:Di,rtW:ei,shiftStretched:k0,shotAt:nt,slotGone:na,slotsForget:ra,slotsInvalidate:T0,slotsInvalidateLayer:Un,streams:Ye,rideNext:ax,rideShown:fx,takeParts:ix,texSourceOf:Sa,underSame:vx,underShiftSame:xx,underTake:Om,veilAssign:Rm,views:De,webglBackend:S0,webglGlassLightAngle:Z1,webglRenderDirty:ex,webglRenderScrollShift:tx,wins:se,withVideoPictures:l2,writeRefFrameDataUrl:Xh,get activeBackendKind(){return J},set activeBackendKind(e){J=e},get adCurDt(){return qs},set adCurDt(e){qs=e},get adCurMask(){return Cn},set adCurMask(e){Cn=e},get adFrameSerial(){return Pn},set adFrameSerial(e){Pn=e},get adMode(){return Dr},set adMode(e){Dr=e},get adSameAgain(){return Hs},set adSameAgain(e){Hs=e},get adSettling(){return Bo},set adSettling(e){Bo=e},get adSlots(){return ot},set adSlots(e){ot=e},get adStreamsSeen(){return Ks},set adStreamsSeen(e){Ks=e},get adToldSame(){return Vs},set adToldSame(e){Vs=e},get atlasPagesN(){return yt},set atlasPagesN(e){yt=e},get canvas(){return Z},set canvas(e){Z=e},get cb(){return Ne},set cb(e){Ne=e},get contextAnew(){return Qf},set contextAnew(e){Qf=e},get cssH(){return jt},set cssH(e){jt=e},get cssW(){return gr},set cssW(e){gr=e},get curH(){return un},set curH(e){un=e},get curScale(){return Zn},set curScale(e){Zn=e},get curW(){return cn},set curW(e){cn=e},get cutOn(){return $e},set cutOn(e){$e=e},get deviceGen(){return Xt},set deviceGen(e){Xt=e},get dirty(){return Qt},set dirty(e){Qt=e},get dirtyTold(){return sr},set dirtyTold(e){sr=e},get sizeDirty(){return Li},get dirtyWhole(){return mt},set dirtyWhole(e){mt=e},get donorOfBuf(){return pi},set donorOfBuf(e){pi=e},get donorPlanReady(){return lf},set donorPlanReady(e){lf=e},get dpr(){return be},set dpr(e){e!==be&&qa(),be=e},get drewMissing(){return Pr},set drewMissing(e){Pr=e},get f32(){return u},set f32(e){u=e},get f32Gen(){return hn},set f32Gen(e){hn=e},get fallbackLocked(){return kt},set fallbackLocked(e){kt=e},get fastRectOn(){return $c},set fastRectOn(e){$c=e},get firstFrameSubmitted(){return g_},set firstFrameSubmitted(e){g_=e},get gadN(){return Qs},set gadN(e){Qs=e},get glassDrawn(){return Aa},set glassDrawn(e){Aa=e},get glassLightAngle(){return vr},set glassLightAngle(e){vr=e},get glassSlotsClock(){return zs},set glassSlotsClock(e){zs=e},get gn(){return Oc},set gn(e){Oc=e},get gthrough(){return Ii},set gthrough(e){Ii=e},get lastB(){return $s},set lastB(e){$s=e},get lastG(){return js},set lastG(e){js=e},get lastKept(){return mn},set lastKept(e){mn=e},get lastN(){return Oo},set lastN(e){Oo=e},get lastR(){return Ys},set lastR(e){Ys=e},get missing(){return ui},set missing(e){ui=e},get refFrameName(){return Hn},set refFrameName(e){Hn=e},get renderBackend(){return ht},set renderBackend(e){ht=e},get rendering(){return Lr},set rendering(e){Lr=e},get shiftCh(){return tf},set shiftCh(e){tf=e},get shiftCw(){return ef},set shiftCw(e){ef=e},get shiftCx(){return Sl},set shiftCx(e){Sl=e},get shiftCy(){return Fl},set shiftCy(e){Fl=e},get shiftDxPx(){return kl},set shiftDxPx(e){kl=e},get shiftDyPx(){return Dl},set shiftDyPx(e){Dl=e},get shiftHas(){return Zr},set shiftHas(e){Zr=e},get stopped(){return X},set stopped(e){X=e},get streamShows(){return Zi},set streamShows(e){Zi=e},get stripsOn(){return N0},set stripsOn(e){N0=e},get underIdx(){return Dn},set underIdx(e){Dn=e},get underNowN(){return Lo},set underNowN(e){Lo=e},get underPicked(){return Po},set underPicked(e){Po=e},get underRows(){return Kt},set underRows(e){Kt=e},get underRowsN(){return Xs},set underRowsN(e){Xs=e},get veil(){return ue},set veil(e){ue=e},get videoPending(){return Ed},set videoPending(e){Ed=e},get wgpuFramePipelinesPending(){return Ou},set wgpuFramePipelinesPending(e){Ou=e},get wgpuLayerGen(){return __},set wgpuLayerGen(e){__=e},get wgpuPipelinesPending(){return Sp},set wgpuPipelinesPending(e){Sp=e},get wgpuState(){return Ae},set wgpuState(e){Ae=e},get wgpuWin(){return Oe},set wgpuWin(e){Oe=e},get winActive(){return Q},set winActive(e){Q=e}}}function YA(e){Je&&Je.destroyWgpuWin(e)}function up(){Je?Je.destroyWgpuDevice():(Sp=0,Ou=0)}function jv(e,t,r){return Je?Je.wgpuUploadRgbaTexture(e,t,r):null}function jA(e){return Je?Je.wgpuUploadBitmapTexture(e):null}function $v(e,t=null){return Je?Je.wgpuUploadStream(e,t,!!e.videoBinding):!1}function $A(e,t,r){return Je?Je.wgpuPutGlyph(e,t,r):!1}function QA(e,t,r,i,o){return Je?Je.wgpuAtlasPut(e,t,r,i,o):!1}function JA(e){return Je?Je.wgpuAtlasResizePages(e):!1}function ZA(e,t,r,i,o,a){return Je?Je.wgpuLayerRender(e,t,r,i,o,a):0}function Qv(e){return Je?Je.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function e3(e){return Je?Je.wgpuSetupPopupWindow(e):!1}function i_(e,t){const i=(t||ze||document).createElement("canvas");if(e){if(e.id&&(i.id=e.id),e.className&&(i.className=e.className),e.style&&i.style&&(i.style.cssText=e.style.cssText||""),e.attributes)for(const o of[...e.attributes])o&&o.name&&o.name!=="style"&&o.name!=="id"&&o.name!=="class"&&i.setAttribute(o.name,o.value);i.width=e.width,i.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(i,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(i,e),typeof e.remove=="function"&&e.remove())}return i}function t3(){if(Ci&&(Ip(Ci),Ci=0),Sn=!1,Us(),Sc(),Ra){try{cancelAnimationFrame(Ra)}catch{}Ra=0}for(let e=1;e<rt;e++){const t=se[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,l0(t.prewarmTimer,t.prewarmIsIdle),f0(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function Jv(e,t,r=!1,i=Q){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(Dt&&Dt.size>0){const o=[...Dt.entries()];Dt.clear(),dn.clear();for(const l of pn.values())l.next=[];pn.clear(),Ro(i);const a=[];for(const[l,s]of o){if(s&&s.el&&typeof s.el.releasePointerCapture=="function")try{s.el.releasePointerCapture(l)}catch{}s&&s.isTouch?a.push([13,l]):a.push([3,0])}if(a.length>0&&Ne&&typeof Ne.pointer=="function"){const l=i>0?se[i]:null,s=()=>{if(!(X||!Ne||typeof Ne.pointer!="function"))for(let f=0;f<a.length&&!(X||!Ne||typeof Ne.pointer!="function"||i>0&&(se[i]!==l||!l||l.closed||l.closing));f++){const[c,d]=a[f];try{Ne.pointer(c,0,0,d)}catch{}}};r?queueMicrotask(()=>{X||i>0&&(se[i]!==l||!l||l.closed||l.closing)||xe(i,s)}):s()}}}function r3(e,t,r,i){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!i||i.byteLength<t*r*4)return null;St(e);const o=e.createTexture();return o?(e.bindTexture(e.TEXTURE_2D,o),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||xu(e)?(e.deleteTexture(o),null):o):null}function Mi(e,t,r=!1){if(kt||X)return!1;const i=J==="webgpu",o=!!(r||ni);if(kt=!0,Xt++,Jf(),t3(),X0(!0,o),X)return!1;up();const a=Z;if(t&&a){if(Jv(a,ze,o,0),X)return!1;if(ir){try{ir.abort()}catch{}ir=null}if(ar){try{ar.disconnect()}catch{}ar=null}Z=i_(a,ze),se[0]&&(se[0].canvas=Z)}gc=!1,Mp=!1,ht=S0,i&&(yt=1,Rr=[[0,0]]),pc||(Ge=4096);try{va()}catch(l){return n=null,J="none",qe=e+"+webgl2-failed",ua("none",qe),x.stop(),da("invar:fatal",{backend:"none",reason:qe,error:l}),!1}if(J="webgl2",qe=e,ua("webgl2",e),fs(),(t||ju.get(Z)!==Z)&&typeof ca=="function"&&ca(Z),eo++,i){Zs(),hf(),Ox(),Da.clear();for(const s of mi.values())s.prog=null,s.wgpu=null;Zc=null,hi=null,cf=null,uf=null,df=null,pf=null,It=null,fr=-1,mg(),ss.length=0,Or();for(const s of Ye.values()){s.tex=null,s.wgpuTex=null,s.wgpuView=null,s.slBg=null,s.slBgView=null,s.slBgGen=0,s.uploadedGen=0,s.recoverOomRetries=0,s.recoverOomExhaustedGen=0;const f=s.layerView&&!s.layerView.closed?s.layerView:null;if(f&&f.wgpuCtx){try{f.wgpuCtx.unconfigure()}catch{}f.wgpuCtx=null,f.wgpuDeviceGen=0,f.wgpuColorSpace=null,lg(f)}$l(s)?s.shown&&vu(s,s.layerView):Ql(s,!0)}const l=Tf(n);for(const[s,f]of gt)if(!(f.state!==1&&!f.lostRecoverable&&!(f.state===0&&(f.bytes||f.blob||f.pdf)))){if(f.state===1&&f.cpuPixels&&f.w>0&&f.h>0&&f.w<=l&&f.h<=l&&f.cpuPixels.byteLength>=f.w*f.h*4){const c=r3(n,f.w,f.h,f.cpuPixels);if(c){f.cpuPixelsOwned&&(hr=Math.max(0,hr-f.cpuPixels.byteLength)),Object.assign(f,{state:1,tex:c,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:El(f.w,f.h),gamutP3:0,lostRecoverable:!1});continue}}f.gen=(f.gen||0)+1,f.cpuPixelsOwned&&f.cpuPixels&&(hr=Math.max(0,hr-f.cpuPixels.byteLength)),Object.assign(f,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),Cs.delete(ut+":"+s),f.pdf?rg(s,f):Sd(s,f.bytes||f.blob,f.maxPx)}for(let s=1;s<rt;s++){if(X)return!1;const f=se[s];if(!f||f.closed||f.closing)continue;let c=!1;if(xe(s,()=>{try{if(Jv(Z,ze,o,s),X)return;if(ir){try{ir.abort()}catch{}ir=null}if(ar){try{ar.disconnect()}catch{}ar=null}Z=i_(Z,ze),f.canvas=Z,va(),Zs(),fr=-1,f.texs.clear(),s_(),typeof ca=="function"&&ca(Z),c=!0}catch(d){x.log("invar popup fallback rebuild failed ("+s+"): "+d)}}),X)return!1;if(!c){na(f,!0);try{f.win.close()}catch{}}}if(Qf=!0,Re){if(o)queueMicrotask(()=>{!X&&Re&&Re(qp,1,0)});else if(Re(qp,0,0),X)return!1}}else{(wi()||cg(Kn))&&mg();for(const l of Ye.values())l.shown&&!l.tex&&!$l(l)&&Ql(l,!0)}return da("invar:backend",{backend:"webgl2",fallbackReason:e,gen:Xt}),mt=!0,pt=!1,x.requestFrame(),!0}function o_(e,t){n=null,J="none",qe=e,ua("none",qe),x.stop(),da("invar:fatal",{backend:"none",reason:qe,error:t})}let Zf=null;function Zv({warmPipelines:e=!1}={}){if(X)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(Zf)return e!==!0?Zf:Zf.then(async i=>X?{backend:"none",fallbackReason:"stopped"}:J==="webgpu"&&Ae&&Ae.backend?(await Ae.backend.warmCorePipelines({requireKind0:!0}),X?{backend:"none",fallbackReason:"stopped"}:{backend:J,fallbackReason:qe}):i);if(J!=="pending")return e===!0&&J==="webgpu"&&Ae&&Ae.backend?Ae.backend.warmCorePipelines({requireKind0:!0}).then(()=>X?{backend:"none",fallbackReason:"stopped"}:{backend:J,fallbackReason:qe}):Promise.resolve({backend:J,fallbackReason:qe});const t=(async()=>{const i=++Xt,o=zu();if(o==="webgpu"&&!kt){const D=Lp();D&&(kt=!0,qe=D)}if(o!=="webgpu"||kt){if(Jf(),J==="pending"){try{va()}catch(D){const W=qe?qe+"+webgl2-failed":"webgl2-failed";throw o_(W,D),D}ua("webgl2",qe),qe&&da("invar:backend",{backend:"webgl2",fallbackReason:qe,gen:Xt})}return X?{backend:"none",fallbackReason:"stopped"}:{backend:J,fallbackReason:qe}}if(!cp()){if(!Mi("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:qe}}const l=fn||Yv(),s=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(X)return s&&s.device&&pr(s.device),{backend:"none",fallbackReason:"stopped"};if(kt||Xt!==i)return s&&s.device&&pr(s.device),{backend:J,fallbackReason:qe};if(!s||!s.ok||!Je){if(s&&s.device&&pr(s.device),!Mi(s&&s.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:qe}}const{device:f,surfFmt:c}=s;let d=null;try{d=U_(Z).getContext("webgpu")}catch{d=null}if(!d){if(pr(f),!Mi("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:qe}}gc=!0;let p=null,_=null;const m=typeof f.pushErrorScope=="function"&&typeof f.popErrorScope=="function";let h=!1;const v=f.lost&&typeof f.lost.then=="function"?f.lost.then(D=>({lost:!0,info:D})):new Promise(()=>{});try{m&&(f.pushErrorScope("validation"),f.pushErrorScope("out-of-memory"),f.pushErrorScope("internal"),h=!0),d.configure({device:f,format:c,alphaMode:"premultiplied",usage:qv}),Mp=!0;const D=f.createCommandEncoder();if(f.queue.submit([D.finish()]),h){h=!1;let W=null;const O=new Promise(Y=>{W=Y,ta=Y}),I=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),N=Number.isFinite(I)&&I>0?I:3e3;let B=0;const z=new Promise(Y=>{B=setTimeout(()=>{B=0,Y({timedOut:!0})},N)}),q=Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]);q.catch(()=>{});try{const Y=await Promise.race([q.then(fe=>({errs:fe})),v,O,z]);if(!(Y&&Y.cancelled)){if(Y&&Y.timedOut)p="wgpu-init-scope-timeout";else if(Y&&Y.lost)_="wgpu-lost-before-frame:"+(Y.info&&Y.info.reason||"unknown");else if(Y&&Y.errs){const fe=Y.errs.find(Boolean);fe&&(p="wgpu-init-scope-error:"+(fe.message||String(fe)))}}}finally{B&&(clearTimeout(B),B=0),ta===W&&(ta=null)}}}catch{h&&(h=!1,Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]).catch(()=>{})),p="wgpu-configure-error"}if(X)return pr(f),{backend:"none",fallbackReason:"stopped"};if(kt||Xt!==i)return pr(f),{backend:J,fallbackReason:qe};if(p||_){if(pr(f),!Mi(p||_,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:qe}}const g=i,b=Math.max(1,yt),w=f.limits||{},y=_p(pc?Ge:4096,w.maxTextureDimension2D|0),A=w.maxTextureDimension3D|0,R=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),M=Number.isFinite(R)&&R>0?R:3e3;let F=null,S=0,L=null,C=y;for(;C>0;){let D=null,W=!1,O=!1;try{if(m&&(f.pushErrorScope("validation"),f.pushErrorScope("out-of-memory"),f.pushErrorScope("internal"),O=!0),D=f.createTexture({size:[C,C,b],format:"rgba8unorm",usage:zA|GA|OA}),O){O=!1;let I=null;const N=new Promise(fe=>{I=fe,ta=fe});let B=0;const z=new Promise(fe=>{B=setTimeout(()=>{B=0,fe({timedOut:!0})},M)}),q=Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]);q.catch(()=>{});let Y;try{Y=await Promise.race([q.then(fe=>({errs:fe}),()=>({scopeRejected:!0})),v,N,z])}finally{B&&(clearTimeout(B),B=0),ta===I&&(ta=null)}if(Y&&Y.cancelled){Xr(D),D=null;break}else if(Y&&Y.timedOut){Xr(D),D=null,L="wgpu-init-scope-timeout";break}else if(Y&&Y.lost){Xr(D),D=null,L="wgpu-lost-before-frame:"+(Y.info&&Y.info.reason||"unknown");break}else if(Y&&Y.scopeRejected){Xr(D),D=null,L="wgpu-scope-rejected";break}else Y&&Y.errs&&Y.errs.find(Boolean)&&(W=!0)}}catch{O&&(O=!1,Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]).catch(()=>{})),W=!0}if(X||kt||Xt!==i){Xr(D),D=null;break}if(!W&&D){F=D,S=C;break}Xr(D),D=null,C=xp(C,A)}if(X)return Xr(F),pr(f),{backend:"none",fallbackReason:"stopped"};if(kt||Xt!==i)return Xr(F),pr(f),{backend:J,fallbackReason:qe};if(L||!F){if(Xr(F),pr(f),!Mi(L||"wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:qe}}S!==y&&x.log("invar webgpu atlas fallback side="+S+" (initial="+y+" max3d="+A+")");let H=null;try{Rp=Math.min(256,w.maxTextureArrayLayers|0||256),H=Je.createWebGPUBackend({...s,atlasTex:F,atlasSide:S,atlasPages:b})}catch{if(Xr(F),pr(f),!Mi("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:qe}}Ae=H.state,l&&l.device===f&&(l.device=null),Oe={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},se[0]&&(se[0].wgpuWin=Oe),ht=H,Qa=!1,at=0,f.lost&&typeof f.lost.then=="function"&&f.lost.then(D=>{X||f.__invarDestroyed||D&&D.reason==="destroyed"||Xt!==g||J!=="webgpu"||xe(0,()=>Mi("wgpu-device-lost:"+(D&&D.reason||"unknown"),!0))}).catch(()=>{}),ua("webgpu",null),fs(),da("invar:backend",{backend:"webgpu",fallbackReason:null,gen:Xt});for(const D of Ye.values())D.shown&&!D.wgpuTex&&!$l(D)&&Ql(D);return e===!0?await H.warmCorePipelines({requireKind0:!0}):e!=="none"&&H.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),X?{backend:"none",fallbackReason:"stopped"}:{backend:J,fallbackReason:qe}})();Zf=t;const r=()=>{Zf===t&&(Zf=null)};return t.then(r,r),t}x.run=(e,t,r,i,o,a)=>{document.title=e,Z=document.getElementById("c"),Ji&&Z&&Z.style&&(Z.style.zIndex="1"),ft=document.getElementById("ime"),ft&&ft.style&&(ft.style.whiteSpace="pre",ft.style.overflowWrap="normal",ft.style.pointerEvents="none",ft.style.tabSize="8"),rr=gv(document,ft),vf("graphics");let s=zu()==="webgpu"&&!kt,f=null;if(s){const d=Lp();d?(kt=!0,qe=d,s=!1,f=d):cp()||(kt=!0,qe="wgpu-unsupported",s=!1,f="wgpu-unsupported")}let c=null;if(!s){Jf();try{va()}catch(d){o_(f?f+"+webgl2-failed":"webgl2-failed",d);return}ua(ht.kind,qe),qe&&da("invar:backend",{backend:"webgl2",fallbackReason:qe,gen:Xt});for(const d of Ye.values())d.shown&&!d.tex&&!$l(d)&&Ql(d)}vv(),De.size&&jh(),c3(),se[0]={wid:0,win:window,closed:!1,closing:!1,wake:Xp,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:ir,rebindCanvasEl:ca,activePointers:Dt},window.addEventListener("pagehide",()=>{for(let d=1;d<rt;d++){const p=se[d];if(p&&!p.closed){na(p,!1);try{p.win.close()}catch{}}}}),wp=0,Ne={frame:t,pointer:r,wheel:i,key:(d,p)=>{wp=p,o(d,p)},text:a},window.__mb=Ne,Kp(),vf("firstFrame"),s?(c=Zv({warmPipelines:!1}).catch(d=>(x.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([w2,c]).then(()=>{X||J==="none"||J==="pending"||(ul=!0,x.requestFrame())})):w2.then(()=>{X||J==="none"||(ul=!0,x.requestFrame())})};const n3=17,ew=new Map;function i3(e){Object.assign(e,{canvas:Z,gl:n,vs:ki,vsAd:$n,prog:Tp,progs:Gt,progFlat:la,ufVp:lc,progRect:ho,urVp:sc,urScale:fc,urTop:cc,urBlur:uc,progGen:Et,progNow:xt,postProgs:go,adProg:Oi,adPeakProg:Gi,vao:_o,quadBuf:Bu,instTex:Qn,instTexRows:bs,blCompTex:vs,glBound:dc,maxTex2d:Ni,atlasTex:Hr,standTex:Le,ta:ft,pw:rr,U:Cp,ADU:Ln,ADPU:Co,extParallel:ws,pvs:Es,progsAll:ys,glGen:An,prewarmQueued:sa,prewarmTimer:xo,prewarmIsIdle:fa,prewarmInFlight:Ie,prewarmPlan:Ke,prewarmPolls:mr,prewarmNeedIdle:bo,prewarmTarget:Jn,shaderWaitRaf:nr,shaderWaitStart:Ar,shaderWaitReadyCount:fl,shaderWaitHidden:vo,shaderDeferred:zt,presentedOnce:cl,lastPresentAt:mc,startNeededGen:Mn,startNeededScale:wo,startNeededPending:or,pendingFences:pa,pendingProgs:Lt,pendingFlat:Tn,pendingRect:Rn,pendingPostProgs:sn,pendingAd:Vr,pendingAdPeak:Yr,cssW:gr,cssH:jt,dpr:be,curW:cn,curH:un,curScale:Zn,rectLeft:xc,rectTop:bc,rectValid:ri,sizeDirty:Li,sizeObserver:ar,lv:Se,lvW:Fo,lvH:ko,bdTex:vt,lensLv:Pt,lensW:ai,lensH:li,lensOx:yl,lensOy:Tl,lensVpW:wa,lensVpH:Ea,lensPh:ya,blTex:kn,blFb:Jr,blW:Cc,blH:Uc,blPy:Be,blPyW:si,blPyH:fi,blPyCache:kr,glassSlots:Ct,glassSlotsClock:zs,glassFrameSeq:Ta,adTex:Uo,adFb:No,adPeakTex:Io,adPeakFb:Rl,adCur:Al,adSlots:ot,veil:ue,adLastTime:Ws,adFrameSerial:Pn,adSettling:Bo,adRaf:Ra,adStreamsSeen:Ks,adSameAgain:Hs,lastN:Oo,lastR:Ys,lastG:js,lastB:$s,lastKept:mn,f32:u,cv:Fe,cv2:dt,cvOk:pt,ufVpW:Wc,ufVpH:qc,target:st,dirty:Qt,dirtyWhole:mt,dirtyTold:sr,shiftHas:Zr,shiftCx:Sl,shiftCy:Fl,shiftCw:ef,shiftCh:tf,shiftDxPx:kl,shiftDyPx:Dl,missing:ui,drewMissing:Pr,cutOn:$e,glassLightAngle:vr,uploadedFor:fr,imeActive:Vn,composing:on,compHasData:lo,imeEnding:Jo,imeWire:Wf,imeX:qf,imeY:ep,imeH:tp,imePendingPos:Ri,taText:Gr,taPicked:ur,imeEdit:dr,imeKind:Va,viewLayer:Ji,under:Vo,coverBoxes:vi,takePresses:Vf,doc:ze,hostWin:jr,glassIdle:Js,wgpuWin:Oe,canvasAbort:ir,rebindCanvasEl:ca,activePointers:Dt,surfaceGamutP3:at,glGamutApplied:$a,wgpuGamutApplied:Qa})}function o3(e){({canvas:Z,gl:n,vs:ki,vsAd:$n,prog:Tp,progs:Gt,progFlat:la,ufVp:lc,progRect:ho,urVp:sc,urScale:fc,urTop:cc,urBlur:uc,progGen:Et,progNow:xt,postProgs:go,adProg:Oi,adPeakProg:Gi,vao:_o,quadBuf:Bu,instTex:Qn,instTexRows:bs,blCompTex:vs,glBound:dc,maxTex2d:Ni,atlasTex:Hr,standTex:Le,ta:ft,pw:rr,U:Cp,ADU:Ln,ADPU:Co,extParallel:ws,pvs:Es,progsAll:ys,glGen:An,prewarmQueued:sa,prewarmTimer:xo,prewarmIsIdle:fa,prewarmInFlight:Ie,prewarmPlan:Ke,prewarmPolls:mr,prewarmNeedIdle:bo,prewarmTarget:Jn,shaderWaitRaf:nr,shaderWaitStart:Ar,shaderWaitReadyCount:fl,shaderWaitHidden:vo,shaderDeferred:zt,presentedOnce:cl,lastPresentAt:mc,startNeededGen:Mn,startNeededScale:wo,startNeededPending:or,pendingFences:pa,pendingProgs:Lt,pendingFlat:Tn,pendingRect:Rn,pendingPostProgs:sn,pendingAd:Vr,pendingAdPeak:Yr,cssW:gr,cssH:jt,dpr:be,curW:cn,curH:un,curScale:Zn,rectLeft:xc,rectTop:bc,rectValid:ri,sizeDirty:Li,sizeObserver:ar,lv:Se,lvW:Fo,lvH:ko,bdTex:vt,lensLv:Pt,lensW:ai,lensH:li,lensOx:yl,lensOy:Tl,lensVpW:wa,lensVpH:Ea,lensPh:ya,blTex:kn,blFb:Jr,blW:Cc,blH:Uc,blPy:Be,blPyW:si,blPyH:fi,blPyCache:kr,glassSlots:Ct,glassSlotsClock:zs,glassFrameSeq:Ta,adTex:Uo,adFb:No,adPeakTex:Io,adPeakFb:Rl,adCur:Al,adSlots:ot,veil:ue,adLastTime:Ws,adFrameSerial:Pn,adSettling:Bo,adRaf:Ra,adStreamsSeen:Ks,adSameAgain:Hs,lastN:Oo,lastR:Ys,lastG:js,lastB:$s,lastKept:mn,f32:u,cv:Fe,cv2:dt,cvOk:pt,ufVpW:Wc,ufVpH:qc,target:st,dirty:Qt,dirtyWhole:mt,dirtyTold:sr,shiftHas:Zr,shiftCx:Sl,shiftCy:Fl,shiftCw:ef,shiftCh:tf,shiftDxPx:kl,shiftDyPx:Dl,missing:ui,drewMissing:Pr,cutOn:$e,glassLightAngle:vr,uploadedFor:fr,imeActive:Vn,composing:on,compHasData:lo,imeEnding:Jo,imeWire:Wf,imeX:qf,imeY:ep,imeH:tp,imePendingPos:Ri,taText:Gr,taPicked:ur,imeEdit:dr,imeKind:Va,viewLayer:Ji,under:Vo,coverBoxes:vi,takePresses:Vf,doc:ze,hostWin:jr,glassIdle:Js,wgpuWin:Oe,canvasAbort:ir,rebindCanvasEl:ca,activePointers:Dt,surfaceGamutP3:at,glGamutApplied:$a,wgpuGamutApplied:Qa}=e)}function a_(e){if(e===Q)return!0;const t=se[e],r=se[Q];return!t||!r||e!==0&&t.closed?!1:(i3(r),o3(t),Q=e,!0)}function xe(e,t){if(e===Q)return t();const r=Q;if(a_(e))try{return t()}finally{a_(r)}}const wn=()=>Q===0||!se[0]?n:se[0].gl,fo=e=>{const t=e>0&&e<rt?se[e]:null;return t&&!t.closed&&!t.closing?t:null},tw=()=>nt<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function rw(e,t,r,i,o){if(!e||!t||r<=0||i<=0||e.isContextLost())return null;const a=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),o===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,o);let s=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(s=new Uint8Array(r*i*4),e.readPixels(0,0,r,i,e.RGBA,e.UNSIGNED_BYTE,s)),e.bindFramebuffer(e.FRAMEBUFFER,a),e.deleteFramebuffer(l),s}function l_(){const e=n.createTexture();return e?(n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),e):null}function a3(e,t,r){if(!e||!n)return null;let i=e.texs.get(t);if(t>Bt&&t<=Te){if(!r.shown)return null;if(r.videoBinding&&r.shown.readyState<2)return i?.tex??null;const p=r.shownGen||0;if(i&&i.gen===p)return i.tex;if(n.isContextLost&&n.isContextLost())return null;if(n.activeTexture(n.TEXTURE1),!i){const _=l_();if(!_)return null;i={tex:_,gen:-1},e.texs.set(t,i)}return n.bindTexture(n.TEXTURE_2D,i.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r.shown),i.gen=p,i.gamutP3=n.unpackColorSpace==="display-p3"?1:0,i.tex}if(i)return i.tex||null;if(n.isContextLost&&n.isContextLost())return null;const o=t<=Bt?r.gamutP3?1:0:r.gamutP3,a=rw(se[0].gl,r.tex,r.w,r.h);if(!a)return null;const l=Tf(n);let s=r.w,f=r.h,c=a;if(s>l||f>l){const p=l/Math.max(s,f);s=Math.max(1,Math.min(l,Math.round(r.w*p))),f=Math.max(1,Math.min(l,Math.round(r.h*p)));const _=n,m=r.tex,h={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1,gamutP3:o};e.texs.set(t,h);const v=()=>!e.closed&&e.texs.get(t)===h&&Sa(t)===r&&r.tex===m;return eg(a,r.w,r.h,s,f,v).then(g=>{if(!g||!v()){e.texs.get(t)===h&&e.texs.delete(t);return}const b=e.gl||_;if(!b||b.isContextLost&&b.isContextLost()){e.texs.get(t)===h&&e.texs.delete(t);return}try{b.activeTexture(b.TEXTURE1),St(b);const w=b.createTexture();if(!w){e.texs.get(t)===h&&e.texs.delete(t);return}if(b.bindTexture(b.TEXTURE_2D,w),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),b.pixelStorei(b.UNPACK_ALIGNMENT,4),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,s,f,0,b.RGBA,b.UNSIGNED_BYTE,g),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR_MIPMAP_LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.generateMipmap(b.TEXTURE_2D),xu(b)||b.isContextLost&&b.isContextLost()){b.deleteTexture(w),e.texs.get(t)===h&&e.texs.delete(t);return}if(h.tex=w,h.pending=!1,e.cvOk=!1,e.glassSlots){const E=Math.fround(t);for(let y=0;y<yn;y++)Ml(e.glassSlots[y],E)&&(e.glassSlots[y].valid=!1,e.glassSlots[y].refs=null)}x.requestFrame()}catch{e.texs.get(t)===h&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===h&&e.texs.delete(t)}),null}n.activeTexture(n.TEXTURE1),St(n);const d=l_();return d?(n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,s,f,0,n.RGBA,n.UNSIGNED_BYTE,c),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.generateMipmap(n.TEXTURE_2D),xu(n)||n.isContextLost&&n.isContextLost()?(n.deleteTexture(d),null):(e.texs.set(t,{tex:d,gen:0,gamutP3:o}),d)):null}function rl(e){if(!Wt)return;const t=Math.fround(e),r=[];for(let i=1;i<rt;i++){const o=se[i];if(!o||o.closed||o.closing)continue;let a=!!(o.texs&&o.texs.has(e));if(!a){const l=i===Q?Ct:o.glassSlots;if(l){for(let s=0;s<l.length;s++)if(Ml(l[s],t)){a=!0;break}}}if(!a){const l=i===Q?Oe:o.wgpuWin;if(l&&l.glassSlots){for(let s=0;s<l.glassSlots.length;s++)if(Ml(l.glassSlots[s],t)){a=!0;break}}}a&&r.push(i)}ra(e),Un(e);for(let i=0;i<r.length;i++){const o=r[i];if(o===Q)pt=!1,kr=null,Oe&&(Oe.blPyCache=null);else{const a=se[o];a.cvOk=!1,a.blPyCache=null,a.wgpuWin&&(a.wgpuWin.blPyCache=null)}}}function ra(e){if(Wt)for(let t=1;t<rt;t++){const r=se[t],i=r&&r.texs.get(e);if(i&&(r.texs.delete(e),i.tex))try{(t===Q?n:r.gl).deleteTexture(i.tex)}catch{}}}function s_(){if(!(!se[0]||!se[0].atlasTex||!Hr))for(let e=0;e<Rr.length&&e<yt;e++){const[t,r]=Rr[e];if(!t||!r)continue;const i=rw(se[0].gl,se[0].atlasTex,t,r,e);i&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,Hr),n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,n.RGBA,n.UNSIGNED_BYTE,i))}}function na(e,t){if(e.closed)return;Q===e.wid&&a_(0),e.closed=!0,ss[e.wid]=null,ow(e,!1);for(const[i,o]of wf)o.owner===e.wid&&wf.delete(i);bu[e.wid].clear(),Wt--,Ro(e.wid);try{const i=e.win.innerWidth,o=e.win.innerHeight;e.role&&i>0&&o>0&&ew.set(e.role,{w:i,h:o,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,kv(e),e.wgpuWin&&(YA(e.wgpuWin),e.wgpuWin=null);for(const i of e.texs.values())if(i.tex)try{e.gl.deleteTexture(i.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const o of[e.atlasTex,e.standTex])o&&r.deleteTexture(o);for(const o of e.lv||[])r.deleteTexture(o.t),r.deleteFramebuffer(o.fb);for(const o of e.lensLv||[])r.deleteTexture(o.t),r.deleteFramebuffer(o.fb);for(const o of e.blPy||[])r.deleteTexture(o.t),r.deleteFramebuffer(o.fb);for(const o of e.blTex||[])o&&r.deleteTexture(o);for(const o of e.blFb||[])o&&r.deleteFramebuffer(o);for(const o of e.glassSlots||[])o.bt&&(r.deleteFramebuffer(o.bfb),r.deleteTexture(o.bt));for(const o of e.adFb||[])o&&r.deleteFramebuffer(o);for(const o of e.adTex||[])o&&r.deleteTexture(o);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const o of e.progs||[])o&&o.p&&r.deleteProgram(o.p);for(const o of e.postProgs||[])o&&o.p&&r.deleteProgram(o.p);for(const o of e.pendingProgs||[])Fn(o,r);for(const o of e.pendingPostProgs||[])Fn(o,r);Fc(e.pendingFences,r);for(const o of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])Fn(o,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){Fn(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const o of e.veil.fb)o&&r.deleteFramebuffer(o);for(const o of e.veil.tex)o&&r.deleteTexture(o)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const o of e.vsAd.values())r.deleteShader(o);const i=r.getExtension("WEBGL_lose_context");i&&i.loseContext()}catch{}l0(e.prewarmTimer,e.prewarmIsIdle),f0(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Fi).fill(null),postProgs:new Array(jn+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(jn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Fi).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:yp(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:Tm(),veil:E0(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const i of De.values())i.wid===e.wid&&(Yl(i)&&Ef(i),i.clip.remove(),i.layer=null,i.seen=null,i.kind===3&&i.port&&(i.port.close(),i.port=null));if($i(),!t||X){se[e.wid]===e&&(se[e.wid]=null),!X&&x.tellState&&x.tellState();return}queueMicrotask(()=>{se[e.wid]===e&&(se[e.wid]=null),!X&&(Re&&Re(n3,e.wid,-1),x.tellState&&x.tellState(),x.requestFrame())})}function l3(){for(let e=1;e<rt;e++){const t=se[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){na(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(r=>nw(t,r))}}}function nw(e,t){if(e.pending=!1,e.raf=0,!(X||e.closed||e.closing)){if(e.win.closed){na(e,!0);return}!ul||!Ne||window.__done!==void 0||xe(e.wid,()=>{Kp(),ni=!0,uv();const r=z_(ap(t,e.win),e.frame);e.wake.at=-1,_a=r;try{Ne.frame(gr,Math.max(1,jt),be,r)}finally{_a=-1,ni=!1}})}}function s3(e){if(!tw()||!se[0]||!Ne||J==="pending"||J==="none")return 0;let t=1;for(;t<rt&&se[t];)t++;if(t>=rt)return 0;let r={};if(e.startsWith("{"))try{const S=JSON.parse(e);S&&typeof S=="object"&&(r=S)}catch{}if(r&&r.overlay===!0)return 0;const i=S=>typeof S=="number"&&S>0&&Number.isFinite(S)?Math.round(S):0,o=typeof r.role=="string"?r.role:"",a=o?ew.get(o):null,l=a?a.w:i(r.w)||Math.round(gr||900),s=a?a.h:i(r.h)||Math.round(jt||700),f=i(r.minW),c=i(r.minH);let d=a?a.left:null,p=a?a.top:null;for(let S=1;S<rt;S++){const L=fo(S);if(!(!L||!o||L.role!==o))try{d=L.win.screenX+28,p=L.win.screenY+28}catch{}}const _=d===null||p===null?"":`,left=${Math.round(d)},top=${Math.round(p)}`;let m=null;try{m=window.open("about:blank","",`popup=yes,width=${l},height=${s}${_}`)}catch{m=null}if(!m)return 0;let h=null;try{h=m.document}catch{h=null}if(!h||!h.body){try{m.close()}catch{}return 0}const v=se[0],g=document;let b="";try{b=window.getComputedStyle(g.body).backgroundColor||""}catch{b=""}h.title=String(r.title||g.title||"");const w=h.createElement("style");w.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${b||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(h.head||h.documentElement).appendChild(w);const E=h.createElement("canvas"),y=h.createElement("textarea"),A=Q===0?ft:v.ta;for(const S of A&&A.attributes?[...A.attributes]:[])S.name!=="id"&&S.name!=="style"&&y.setAttribute(S.name,S.value);h.body.appendChild(E),h.body.appendChild(y);const R=gv(h,y),M={wid:t,win:m,role:o,minW:f,minH:c,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},frame:{at:-1},texs:new Map,canvas:E,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Fi).fill(null),postProgs:new Array(jn+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(jn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Fi).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:y,pw:R,U:{},cssW:0,cssH:0,dpr:m.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:yp(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:Tm(),veil:E0(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeEnding:null,imeWire:null,imeX:0,imeY:0,imeH:20,imePendingPos:null,taText:"",taPicked:[0,0],imeEdit:null,imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:h,hostWin:m,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map,surfaceGamutP3:0,glGamutApplied:!1,wgpuGamutApplied:!1};se[t]=M,Wt++;let F=!1;if(xe(t,()=>{try{if(J==="webgpu"){if(!e3(M))throw new Error("WebGPU popup context setup failed")}else va(),s_();vv(m,t),f3(M),F=!0}catch(S){x.log("window "+t+": "+S)}}),!F){na(M,!1);try{m.close()}catch{}return 0}return x.tellState&&x.tellState(),x.requestFrame(),t}function f3(e){const t=e.win,r=e.wid,i=l=>{tc=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,i,{capture:!0,passive:!0});t.addEventListener("blur",()=>{tc=0});const o=()=>{x.tellState&&x.tellState()};t.addEventListener("focus",o),t.addEventListener("blur",o);try{e.doc.addEventListener("visibilitychange",o)}catch{}ea===1&&Fv(e),t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(dp=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),s=Math.max(0,e.minH-t.innerHeight);if(l||s)try{t.resizeBy(l,s)}catch{}}),t.addEventListener("message",p2),t.addEventListener("message",m2);const a=()=>{e.closed||na(e,!X)};t.addEventListener("pagehide",a),t.addEventListener("unload",a)}const ec=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};x.windowsNow=()=>{let e=ec(document);for(let t=1;t<rt;t++){const r=fo(t);r&&(e|=ec(r.doc))}return e},x.windowsSaid=()=>{let e=String(ec(document));for(let t=1;t<rt;t++){const r=fo(t);r&&(e+=","+t+":"+ec(r.doc))}return e};const iw=e=>{X||(e.preventDefault(),e.returnValue=!0)},f_=new Set,ow=(e,t)=>{t?f_.add(e.wid):f_.delete(e.wid);for(const[r,i]of[[e.win,t],[window,f_.size>0]])try{i?r.addEventListener("beforeunload",iw):r.removeEventListener("beforeunload",iw)}catch{}};x.windows=(e,t,r)=>{if(e===0)return tw()?1:0;if(e===1)return s3(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const i=fo(t);if(!i)return 0;if(i.win.closed)return na(i,!0),0;try{i.win.focus()}catch{}return 1}if(e===3){const i=fo(t);return i?(i.closing=!0,queueMicrotask(()=>{na(i,!1);try{i.win.close()}catch{}}),1):0}if(e===4)return Q;if(e===5){const i=t<0?Q:t,o=String(r||"");if(i===0)return document.title=o,1;const a=fo(i);if(!a)return 0;try{a.doc.title=o}catch{return 0}return 1}if(e===8){if(t===0)return 8|ec(document);const i=fo(t);return i?8|ec(i.doc):0}if(e===20){const i=t===0?{wid:t,win:window}:fo(t);return i?(ow(i,!!r),1):0}return 0};let tc=0,dp=null,c_=0;const u_=new Map;x.modsHeld=()=>tc,x.nonModKeysHeld=()=>{let e=0;for(const t of u_.values())e+=t.size;return e},x.nonModKeyDownSeq=()=>c_;let rc=null,aw="0,0,0,0",lw=!1;function pp(){if(!rc&&document.body&&document.body.appendChild){rc=document.createElement("div");const s=rc.style;s.position="fixed",s.left=s.top="0",s.width=s.height="0",s.visibility="hidden",s.pointerEvents="none",s.paddingTop="env(safe-area-inset-top, 0px)",s.paddingRight="env(safe-area-inset-right, 0px)",s.paddingBottom="env(safe-area-inset-bottom, 0px)",s.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(rc)}if(!rc||!window.getComputedStyle)return;const e=window.getComputedStyle(rc),t=s=>{const f=parseFloat(s);return f>0?f:0},r=t(e.paddingTop),i=t(e.paddingRight),o=t(e.paddingLeft),a=hp()>0?0:t(e.paddingBottom),l=[r,a,o,i].join(",");l!==aw&&(aw=l,x.post("system",JSON.stringify({bars:{top:r,bottom:a,left:o,right:i}})))}x.barsNow=pp;const ds=()=>location.pathname+location.search+location.hash,sw=()=>$f.reduce((e,t)=>new URL(t,e),location);x.historyLocation=()=>{const e=sw();return e.pathname+e.search+e.hash},x.historyPush=e=>{Uv=!0,el?$f.push(e):Ai!==null?(Ai=null,history.replaceState(null,"",e)):history.pushState(null,"",e)},x.historyReplace=e=>{if($f.length>0){$f[$f.length-1]=new URL(e,sw()).href;return}history.replaceState(cs()===null?null:history.state,"",e),so=ds()},x.historyBack=()=>{history.go(cs()===null?-1:-2)},x.setPageTitle=e=>{document.title=e},x.loadedTitle=()=>mw,x.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function c3(){const e=i=>{tc=(i.shiftKey?1:0)|(i.ctrlKey?2:0)|(i.altKey?4:0)|(i.metaKey?8:0)};for(const i of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(i,e,{capture:!0,passive:!0});const t=()=>{tc=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",i=>{i.key==="Escape"&&!i.isComposing&&i.keyCode!==229&&!i.defaultPrevented&&(dp=i,i.preventDefault())},{capture:!0});const r=()=>{pp()};window.addEventListener("orientationchange",r),window.screen?.orientation?.addEventListener?.("change",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{PA()||x.post("history",JSON.stringify({location:ds()}))}),window.addEventListener("pointerdown",()=>{!X&&el&&jf[0]&&cs()===null&&Jg("forward")},!0),window.addEventListener("pageshow",i=>{i.persisted&&(Ai=cs(),el=!1,Qg(),Zg())}),so=ds(),lw=!0,pp()}x.renderInit=(e,t,r)=>{Xt++,Jf(),up(),Lr=!0,Z=document.getElementById("c"),gc&&Z&&(Z=i_(Z,ze),se[0]&&(se[0].canvas=Z)),Ji&&Z&&Z.style&&(Z.style.zIndex="1"),gc=!1,Mp=!1,gr=e,jt=t,be!==r&&qa(),be=r,Z.width=Math.round(e*r),Z.height=Math.round(t*r),Z.style.width=e+"px",Z.style.height=t+"px",kt=!0,yt=1,Rr=[[0,0]],Ge=4096,pc=!1,Ig=-1/0,ht=S0;try{va()}catch(i){throw o_("webgl2-failed",i),i}ua(ht.kind,null)},x.renderInitAsync=async(e,t,r,i)=>{Lr=!0,Z=document.getElementById("c"),Ji&&Z&&Z.style&&(Z.style.zIndex="1"),gr=e,jt=t,be!==r&&qa(),be=r,Z.width=Math.round(e*r),Z.height=Math.round(t*r),Z.style.width=e+"px",Z.style.height=t+"px",J==="webgpu"&&Oe&&(Oe.cvOk=!1,Oe.swapOk=!1,mn=!1);const o=i&&i.warmPipelines!==void 0?i.warmPipelines:!0;return Zv({warmPipelines:o})},x.renderPixels=()=>ht.readCanvasRgba(),x.renderPixelsAsync=async()=>ht.kind==="webgpu"&&typeof ht.readCanvasRgbaAsync=="function"?ht.readCanvasRgbaAsync():ht.readCanvasRgba(),x.renderInfo=()=>ht.info(),x.renderGrabOf=(e,t,r,i)=>{const o=i*P,a=u;u=new Float32Array(o+P),u.set(e.subarray(0,o));try{const l=Pl(t,r,i);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{u=a}};let nl=!1,mp=!1,fw=null;x.keyCatch=e=>{nl=(e&-5)!==0,mp=(e&4)!==0},x.setKeyPhysical=e=>{fw=e};function hp(){if(Q!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=document.documentElement,r=t&&t.clientWidth;if(e.width>0&&r>0&&Math.abs(e.width-r)>2)return 0;let i=jt;if(!ri&&!Lr&&Z&&typeof Z.getBoundingClientRect=="function"){const a=Z.getBoundingClientRect();a&&a.height>0&&(i=a.height)}const o=i-e.height-e.offsetTop;return o>=1?o:0}x.imeInset=hp;const cw=1<<30,d_=32<<20,u3=16*1024*1024,Si=new Map;let d3=1;const p3=e=>e&&e.length<=d_?e:"";let Cu=null;const co=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function m3(e){if(e.type==="image/png")return e.size<=cw?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>d_)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>u3)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const i=await new Promise(o=>r.toBlob(o,"image/png"));return i?i.size<=cw?[1,new Uint8Array(await i.arrayBuffer())]:[2,null]:[3,null]}x.clipRead=()=>{const e=d3++,t={state:0,text:"",html:"",picture:0,png:new Uint8Array(0),files:[]};Si.set(e,t);const r=Cu;return Cu=null,(async()=>{const i=navigator.clipboard;try{if(r){t.text=r.text,t.html=r.html;for(const o of r.files)o.size>1024*1024*1024||t.files.push([o.name||(o.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await o.arrayBuffer())])}else if(i&&i.read)for(const o of await i.read()){if(o.types.includes("text/plain")&&(t.text=await(await o.getType("text/plain")).text()),o.types.includes("text/html"))try{const l=await o.getType("text/html");l.size<=d_&&(t.html=await l.text())}catch{}const a=o.types.find(l=>l.startsWith("image/"));if(a)try{const[l,s]=await m3(await o.getType(a));t.picture=l,s&&(t.png=s)}catch{t.picture=3}break}else i&&i.readText&&(t.text=await i.readText())}catch{if(!r&&!t.text&&!t.picture&&i&&i.readText)try{t.text=await i.readText()}catch{}}t.state=1,it(Vw,e,1),x.requestFrame()})(),e},x.clipState=e=>Si.has(e)?Si.get(e).state:-1,x.clipPicture=e=>(Si.get(e)||{}).picture||0,x.clipText=e=>(Si.get(e)||{}).text||"",x.clipHtml=e=>(Si.get(e)||{}).html||"",x.clipPng=e=>(Si.get(e)||{}).png||new Uint8Array(0),x.clipFiles=e=>(Si.get(e)||{}).files?.length||0,x.clipFileName=(e,t)=>(Si.get(e)||{}).files?.[t]?.[0]||"",x.clipFile=(e,t)=>(Si.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),x.clipEnd=e=>{Si.delete(e)},x.clipSet=(e,t,r)=>{const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&i.write?i.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let il=null,p_=!1;x.keepAwake=e=>{p_=!!e,e&&!il&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!p_){t.release();return}il=t,t.addEventListener("release",()=>{il===t&&(il=null)})}).catch(()=>{}):!e&&il&&(il.release().catch(()=>{}),il=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&p_&&!il&&x.keepAwake(!0)}),x.haptic=()=>{},globalThis.__mbhost=x,Xu()&&cp()&&Yv()})();
