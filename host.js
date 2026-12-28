(()=>{const Ov='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',Gv='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',Xv='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"';function $g(e){if(e<=0)return 0;let t=1;for(;t<=e/2;)t<<=1;return t}function tp(e,t){if(e<=0)return 0;if(t<=0||t>=e)return e;const r=$g(t);return r>=256?r:256}function rp(e,t){if(e<=256)return 0;let r=Math.floor(e/2);if(t>0&&t<e){const i=$g(t);i>0&&i<r&&(r=i)}return r>=256?r:0}const yu=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",np=new URLSearchParams(location.search),b={},zv=typeof document<"u"?String(document.title||"").trim():"";let Qg=null,ip=null;const Eu=new Map,Wv=e=>(ip?ip.get(e):null)??np.get(e)??"";b.env=e=>{const t=typeof location<"u"?location.search:"";t!==Qg&&(Qg=t,ip=t?new URLSearchParams(t):null,Eu.clear());const r=String(e);if(Eu.has(r))return Eu.get(r);const i=Wv(r);return Eu.set(r,i),i};let Ce=null,ap=0;const jc=13,eo=20,$c=21,_n=22,op=_n+1,to=_n+2,Tu=[0,2,7,11,eo],us=[];Tu.forEach((e,t)=>{us[e]=to+1+t});const Ai=to+1+Tu.length,Hn=8,xn=32,ds=(e,t)=>{const r=-e[t+23],i=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(i,1),Math.max(r-i*4096,1)]};function lp(){return Array.from({length:xn},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,gamutP3:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let J,n,Mi,Vn,sp,Ot=new Array(Ai).fill(null),ro,Qc,fa,Jc,Zc,ef,tf,yt=0,_t=null,ua=new Array(Hn+1).fill(null),da,Ru,Yn,ps=0,ms,rf=null,qr,Fe,st,er,Et=1,Vt=[[0,0]],cp=256,Me=4096,nf=!1,hs=null,gs=null,_s=!1,bn=null,vn=null,nn=new Array(Hn+1).fill(null),Kr=null,Hr=null,wn=0,no=!1,pa=0,io=!1,Ue=null,We=null,mr=0,ma=!1,jn=null,tr=0,Rr=0,nl=0,ha=!1,Gt=!1,il=!1,af=0,fp=null,xs=!1;const of=new Set;let Z="pending",ze=null,Xt=0,Ft=!1,lf=!1,up=!1,Jg=!1,Ee=null,Ie=null,dp=0,Au=0,an=null,Zg=0,hr=0;const qv=64*1024*1024;let rr=null,ao=null,kt=new Map,pp=!1,Mu=null,mp=!1;b.ready=new Promise(e=>{Mu=e});function Kv(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),i=String(e.userAgent||""),a=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(a.test(t)||a.test(r)||a.test(i)||o.test(t)||o.test(r)||o.test(i))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(i))&&l>1||!/win|mac/i.test(t+" "+r+" "+i)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(i)&&l>1)}catch{return!1}}function Hv(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function e_(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function hp(){return String(b.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function gp(){const e=hp();return e&&e!=="auto"?null:Kv()?"wgpu-mobile-fallback":Hv()?"wgpu-safari-fallback":null}function Su(){const e=hp();return!e||e==="auto"?"webgpu":e}function Fu(){return Su()==="webgpu"&&!gp()&&!Ft}function bt(){return Z==="webgpu"&&!!(Ee&&!Ee.lost&&Ee.device)}function oo(e,t=null){if(Z=e,ze=t,!mp&&(mp=!0,Mu)){const r=Mu;Mu=null,r({backend:Z,fallbackReason:ze})}}function lo(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",i=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(i)}}catch{}}let yn=-1,ga=0,nr=[],so=[],Je,sf=!1,_p=!1,Dt=new Array(Ai).fill(null),on=0,ln=0,$n=1;const Qn=()=>on||J.width,Jn=()=>ln||J.height,Si=()=>$n||he;let xp={},gr=0,Yt=0,he=1,cf=0,ff=0,Zn=!1,Be=typeof document<"u"?document:null,Vr=window;const Ze=16,ae=new Array(Ze).fill(null);let Q=0,zt=0,Fi=!0,ir=null,ki=null,_a=0,bs=0;function bp(e){const t=e&&e.screen&&e.screen.orientation;return t&&typeof t.angle=="number"?(t.angle%360+360)%360:e&&typeof e.orientation=="number"?(e.orientation%360+360)%360:null}function vp(e,t){return e!==null&&t!==null&&((e-t)%180+180)%180===90}const P=64,t_=1024;let f=new Float32Array(P*4096),En=!1,Di=0;window.__logs=[];const r_=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,ku=np.get("shot_at"),ot=ku===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(ku)?Number(ku):-2;let uf=0,co=0,ei=!1,Du=-1,Lu=1e3/60;const Pu=(()=>{const e=b.env("INVAR_FRAME_WORKER");if(e==="0"||ot!==-1||typeof Worker!="function"||typeof Blob!="function"||typeof HTMLCanvasElement!="function"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return!1;if(e==="1")return!0;const t=String(typeof navigator<"u"&&navigator.userAgent||"");return/android/i.test(t)&&/chrome\/\d/i.test(t)&&!/; wv\)|\b(?:micromessenger|xweb|mmwebsdk|tbs|qqbrowser|mqqbrowser)\b/i.test(t)})();function Vv(){let t=0,r=0,i=!1,a=0,o=-1;const l=(u,d)=>{t=0,o=-1,a=12,postMessage([u,performance.timeOrigin+d])},s=u=>performance.timeOrigin+u>r+1,c=u=>{if(t)s(u)&&l(t,u);else if(o=u,--a<=0){i=!1;return}requestAnimationFrame(c)};onmessage=({data:u})=>{if(r=u[1],o>=0&&performance.now()-o<16&&s(o)){if(l(u[0],o),i)return;i=!0,requestAnimationFrame(c);return}t=u[0],!i&&(i=!0,a=12,requestAnimationFrame(c))}}let Ar=null,Cu=!1,df=[],Yv=1,vs=0,xa=0,jv=0,n_=-1;const i_=150;let ws=0,a_=0;function o_(e=i_){ws||(ws=setTimeout(()=>{if(ws=0,!xa||!Ar)return;const t=a_+i_-performance.now();if(t>0)return o_(t);Cu=!1,wp()},e))}function l_(e){vs&&(cancelAnimationFrame(vs),vs=0),xa=0,n_=Math.min(e,performance.now()),tw(e);const t=df;df=[];for(const r of t)r.f&&!W&&r.f(e)}function wp(){vs||(vs=requestAnimationFrame(e=>{vs=0,l_(e)}))}function Uu(){if(!(xa||!Ar)){xa=++jv,a_=performance.now();try{Ar.postMessage([xa,performance.timeOrigin+n_])}catch{c_();return}Cu?o_():wp()}}function s_(){sn.clear(),xa=0,ws&&(clearTimeout(ws),ws=0),Ar&&Ar.terminate(),Ar=!1}function c_(){pf(!0),s_(),df.length&&!W&&wp()}function $v(){if(Ar!==null)return!!Ar;Ar=!1;try{const e=URL.createObjectURL(new Blob([`(${Vv})()`],{type:"text/javascript"}));try{Ar=new Worker(e)}finally{URL.revokeObjectURL(e)}Ar.onerror=t=>{t.preventDefault&&t.preventDefault(),c_()},Ar.onmessage=({data:t})=>{t[0]===xa&&(Cu=!0,l_(t[1]-performance.timeOrigin))},document.addEventListener("visibilitychange",()=>{Cu=!1,document.visibilityState==="hidden"&&(pf(!0),sn.clear()),xa&&(xa=0,Uu())})}catch{Ar=!1}return!!Ar}function f_(e){if(!Pu||!$v())return requestAnimationFrame(e);const t=-Yv++;return df.push({id:t,f:e}),Uu(),t}function yp(e){if(e>0)cancelAnimationFrame(e);else for(const t of df)t.id===e&&(t.f=null)}const sn=new Map,Qv=5,Jv=8,u_=24,Zv=12;let d_=-1;function ew(e){const t=sn.get(e.pointerId);if(!t)return;const r=typeof e.getCoalescedEvents=="function"?e.getCoalescedEvents():null,i=Mg(e);for(const a of r&&r.length>0?r:[e]){const o=Math.max(a.timeStamp>0?a.timeStamp:e.timeStamp,t.newest+.01);t.newest=o,t.next.push({clientX:a.clientX,clientY:a.clientY,timeStamp:o,view:i})}Uu()}function tw(e){const t=e-Qv,r=[];let i=!1;for(const[a,o]of sn){const l=r.length;let s=!1;for(;o.next.length>0&&o.next[0].timeStamp<=t;)o.before=o.last,o.last=o.next.shift(),s=!0,o.last.timeStamp>o.said&&r.push({id:a,f:o,e:o.last});const c=o.next.length>0?o.last:o.before,u=o.next.length>0?o.next[0]:o.last,d=c&&u?u.timeStamp-c.timeStamp:0,p=o.next.length>0||s,g=!p&&o.past&&t-o.last.timeStamp<Math.max(2*d,u_),m=s&&!o.past&&o.last.timeStamp<=o.said;let h=null,_=!1;if(m&&o.next.length===0)h={...o.last,timeStamp:t};else if(d>=2&&d<=20&&(p||g)){const v=Math.min(t,u.timeStamp+Math.min(d/2,Jv)),x=(v-c.timeStamp)/d;if(h={clientX:c.clientX+(u.clientX-c.clientX)*x,clientY:c.clientY+(u.clientY-c.clientY)*x,timeStamp:v,view:u.view},_=o.next.length===0&&v>u.timeStamp,g){for(const w of["clientX","clientY"])Math.abs(u[w]-o.down[w])<Zv&&(h[w]=o.at[w]);h.clientX===o.at.clientX&&h.clientY===o.at.clientY&&(h=null)}}else r.length>l||(o.past&&(o.next.length>0||t-o.last.timeStamp<u_)?_=!0:(o.past||m)&&(h={...o.last,timeStamp:t}));h&&h.timeStamp>(r.length>l?o.last.timeStamp:o.said)&&r.push({id:a,f:o,e:h}),o.past=_,i=i||o.next.length>0||o.past}p_(r),i&&Uu()}function p_(e){const t=new Map;for(const r of e)t.set(r.id,r);e.sort((r,i)=>r.e.timeStamp-i.e.timeStamp);for(const r of e)sn.get(r.id)===r.f&&(r.f.said=r.e.timeStamp,r.f.at=r.e,gn(t.get(r.id)===r?11:14,r.e,r.id))}function pf(e=!1){if(Q!==0)return;const t=[];for(const[r,i]of sn){const a=t.length;for(const l of i.next)l.timeStamp>i.said&&t.push({id:r,f:i,e:l});let o=!1;i.next.length>0&&(i.before=null,i.last=i.next[i.next.length-1],i.next=[],o=!i.past&&t.length===a),t.length>a?i.past=!1:(o||e&&i.past)&&t.push({id:r,f:i,e:{...i.last,timeStamp:i.said}})}p_(t)}const Nu=new WeakMap;function m_(e){let t=Nu.get(e);if(t)return t;t=e;const r=["width","height"];if(Pu&&Q===0&&Object.isExtensible(e)&&r.every(i=>(Object.getOwnPropertyDescriptor(e,i)||{configurable:!0}).configurable)){try{t=e.transferControlToOffscreen()}catch{t=e}const i=t;if(i!==e)for(const a of r)Object.defineProperty(e,a,{configurable:!0,get:()=>i[a],set:o=>{i[a]=o}})}return Nu.set(e,t),t}const rw=50;let Iu=-1;function h_(e,t){const r=performance.now(),i=Math.max(g_(e,r),Math.min(Iu,r));return t.at=i>t.at?i:r}function g_(e,t){return e<=t&&t-e<rw?e:t}function Ep(e){const t=performance.now();if(En=!1,Di=0,typeof e=="number"&&e>=0){if(Du>=0){const i=e-Du;i>=3&&i<=25&&(Es=Es*.8+i*.2,Lu+=(i-Lu)*(i<Lu?.5:.02))}Du=e}else Du=-1;Sp(),ei=!0,pp=!1,B2();const r=ot>=0?uf:h_(e,iw);if(Rp.at=-1,uo=r,Ce.frame(gr,Math.max(1,Yt-Zd()),he,r),uo=-1,ei=!1,!W){if(qh(),ot===-2){co++;const i="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(ku);window.__shot={frame:co,t:r,fail:i},b.log("SHOT FAIL: "+i);return}if(ot<0){if(co++,Bu||WR(t),Hi(),Q===0&&_a>0)if(!Dr&&performance.now()<_a&&bs-- >0)Fi=!0,Zn=!1,b.requestFrame();else{const i=bp(Vr);i!==null&&(ki=i),_a=0,bs=0}return}if(!pp&&(co++,!(F_>0))){if(r>=ot){window.__shot={frame:co,t:r},b.log(`SHOT ${co} ${r}`);return}uf=co*(1e3/60),b.requestFrame()}}}let al=!1,W=!1,Bu=!1,Li=null,_r=0,Tp=0,ol=0,mf=!1,__=!1,Ou=!1,ba=null;const nw=5e3;let fo=!1,ys=0,Gu=!1;b.stop=()=>{if(W=!0,jo=null,rr){try{rr.abort()}catch{}rr=null}if(ir){try{ir.disconnect()}catch{}ir=null}for(let e=0;e<Ze;e++){const t=ae[e];if(t){if(t.canvasAbort){try{t.canvasAbort.abort()}catch{}t.canvasAbort=null}if(t.sizeObserver){try{t.sizeObserver.disconnect()}catch{}t.sizeObserver=null}}}Rh(),Ka(),mg(),rR(),Fr=null;for(const e of ae)e&&(e.blPyCache=null);dc.clear(),Ur=new Float32Array(0),Ki=null,typeof zc=="function"&&zc(),Uw(),Ls&&(clearTimeout(Ls),Ls=0),typeof A0=="function"&&A0(!1);for(const e of ke.values())zl(e)&&pc(e);for(const e of ke.values())if(e.kind===4&&(bd(e),e.wgpuCtx)){try{e.wgpuCtx.unconfigure()}catch{}e.wgpuCtx=null}Gn.clear();for(const e of Ve.values())xc(e),Kh(e);for(const e of lu)e.clear();for(const e of ke.values())e.kind===6&&(e.camGen++,od(e));typeof jd=="function"&&jd(),mp||oo("none","stopped"),Di&&yp(Di),Ji&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(Ji),Ji=0),Qi.clear(),s_(),En=!1,Di=0;for(let e=1;e<Ze;e++){const t=ae[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof b.micStop=="function"&&b.micStop(),ow(),typeof J2=="function"&&J2(),typeof sv=="function"&&sv(),ot>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=uo>=0?uo:uf;window.__shot={frame:co,t,fail:e},b.log("SHOT FAIL: "+e)}},b.stopped=()=>W,b.requestFrame=()=>{W||!Ce||!al||window.__done!==void 0||window.__shot!==void 0||(En||(En=!0,Di=f_(Ep)),zt&&FA())};function x_(){if(!En||!Di||ot>=0||Q!==0)return;yp(Di);const e=Bu;Bu=!0;try{Ep()}finally{Bu=e}}b.framesPaced=e=>{ot>=0||!(e>0)||1e3/e<=Es*1.5?b.requestFrame():b.wakeAfter(Math.max(1,1e3/e-.5*Es))};const Rp={at:-1},iw={at:-1};let uo=-1,Es=1e3/60,ll=-1;b.wakeAfter=e=>{if(W||ot>=0)return;const t=Q,r=t===0?null:ae[t],i=r?r.wake:Rp,a=r?c=>{r.closed||r.win.requestAnimationFrame(c)}:f_,o=(uo>=0?uo:performance.now())+e;if(i.at>=0&&i.at<=o)return;i.at=o;const l=c=>{if(W){i.at=-1,ll=-1;return}if(ll>=0&&c-ll>0&&c-ll<100&&(Es=c-ll),ll=c,i.at===o){if(g_(r?Sg(c,r.win):c,performance.now())<o-.5){a(l);return}i.at=-1,ll=-1,!(W||!Ce||!al||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&Dv(r,c):En||(En=!0,Ep(c)))}},s=Math.max(0,o-performance.now()-2*Es);setTimeout(()=>{W||a(l)},s)},b.now=()=>{if(ot>=0)return uf;const e=performance.now();return ei||(Iu=e),e},b.ownClock=()=>ot>=0,b.wallMs=()=>ot>=0?179e10+uf:Date.now(),b.utcOffsetMin=e=>ot>=0?0:-new Date(e).getTimezoneOffset();const aw=3,Xu=16*1024*1024,Yr=new Map,va=new Map;let b_=1,v_=1;b.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const i=b_++,a=document.createElement("input");a.type="file",a.multiple=t!==3,t===1&&(a.accept="image/*,video/*"),t===3&&(a.accept="image/*",a.capture="environment"),t===4&&(a.webkitdirectory=!0,a.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};Yr.set(i,o);const l=(s,c=[])=>{if(o.cancelled||Yr.get(i)!==o){for(const u of c)va.delete(u);return}o.state===0&&(o.files=s,o.heldIds=c,o.state=1,w_(i,o),b.requestFrame())};return a.addEventListener("cancel",()=>l([])),a.addEventListener("change",async()=>{const s=[],c=[];for(const u of a.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>Xu){const p=v_++;va.set(p,u),c.push(p),s.push({name:d,bytes:new Uint8Array(0),info:`${p}	${u.size}	`})}else try{s.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(s,c)}),a.click(),i},b.pickState=e=>{const t=Yr.get(e);return t?(t.drop&&cw(e,t),t.state):-1},b.pickCount=e=>Yr.get(e)?.files.length||0,b.pickName=(e,t)=>Yr.get(e)?.files[t]?.name||"",b.pickBytes=(e,t)=>Yr.get(e)?.files[t]?.bytes||new Uint8Array(0),b.pickInfo=(e,t)=>{const r=Yr.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},b.pickEnd=e=>{const t=Yr.get(e);if(t){if(t.cancelled=!0,t.drop=null,Ts.delete(e),!t.taken)for(const r of t.heldIds)va.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}Yr.delete(e)};function w_(e,t){ye&&queueMicrotask(()=>{W||!ye||t.cancelled||Yr.get(e)!==t||ye(aw,e,1)})}function ow(){for(const e of Yr.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);Yr.clear(),va.clear(),Ts.clear(),hf=Xu}b.heldFile=e=>{const t=va.get(e);return va.delete(e),t||null},b.pickRelease=e=>{va.delete(e)};const y_=50,E_=256*1024*1024,lw=32;let hf=Xu;b.setDropInlineLimit=e=>{const t=Number(e);hf=!Number.isFinite(t)||t<0?Xu:Math.min(Math.floor(t),E_)},b.dropInlineLimit=()=>hf;const Ts=new Set,sw=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],i=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=y_)break;if(o.kind!=="file")continue;let l=null;try{l=i(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let s=null;try{s=typeof o.getAsFile=="function"?o.getAsFile():null}catch{s=null}s&&t.push(s)}return t}for(const o of Array.from(e.files||[])){if(t.length>=y_)break;o&&t.push(o)}return t};b.dropFiles=e=>{if(W)return 0;const t=sw(e);if(t.length===0)return 0;for(;Ts.size>=lw;)b.pickEnd(Ts.values().next().value);const r=b_++;return Yr.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),Ts.add(r),r};const cw=async(e,t)=>{const r=t.list=t.drop;t.drop=null,Ts.delete(e);const i=t.reading=[],a=t.heldIds;let o=0;const l=(s,c)=>{const u=v_++;va.set(u,s),a.push(u),i.push({name:c,bytes:new Uint8Array(0),info:`${u}	${s.size}	`})};for(let s=0;s<r.length&&!(t.cancelled||W);s++){const c=r[s];r[s]=null;const u=String(c.name||""),d=Number(c.size)||0;if(hf===0||d>hf||o+d>E_){l(c,u);continue}try{const p=new Uint8Array(await c.arrayBuffer());if(t.cancelled||W)break;o+=p.length,i.push({name:u,bytes:p,info:`0	${p.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||W||Yr.get(e)!==t){for(const s of a)va.delete(s);return}t.files=i,t.state=1,w_(e,t),b.requestFrame()},Rs=new Map,gf=[],fw=6e4;let uw=1;const T_=e=>{for(let t=gf.length-1;t>=0;t--)if(!(!e&&performance.now()-gf[t].at<fw)){try{URL.revokeObjectURL(gf[t].url)}catch{}gf.splice(t,1)}};window.addEventListener("pagehide",()=>T_(!0));const dw=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";b.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const i=uw++;return Rs.set(i,{name:dw(e),mime:String(t||""),way:r,parts:[],state:0}),i},b.keepAppend=(e,t)=>{const r=Rs.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],b.requestFrame(),0}},b.keepFinish=e=>{const t=Rs.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,T_(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));gf.push({url:r,at:performance.now()});const i=document.createElement("a");i.href=r,i.download=t.name,i.rel="noopener",i.style.display="none",document.body.appendChild(i),i.click(),i.remove(),t.state=1}catch(r){b.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],b.requestFrame()}},b.keepState=e=>{const t=Rs.get(e);return t?t.state:3},b.keepWhere=e=>{const t=Rs.get(e);return t&&t.state===1?t.name:""},b.keepEnd=e=>{Rs.delete(e)},b.setAppState=e=>{let t=-1,r="";const i=()=>{if(W)return;const a=b.windowsNow?b.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=b.windowsSaid?b.windowsSaid():"";a===t&&o===r||(t=a,r=o,e(a),b.requestFrame())};b.tellState=i,document.addEventListener("visibilitychange",i),window.addEventListener("focus",i),window.addEventListener("blur",i),window.addEventListener("pageshow",i),queueMicrotask(i)};const zu=new Map;let Ap="",_f=-1;b.pushToken="",b.pushService="",b.noticeTapped=e=>{Ap=String(e),b.requestFrame()};const R_=()=>typeof Notification<"u",A_=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;b.noticeShow=(e,t,r,i,a,o)=>{if(!R_()||Notification.permission!=="granted"){b.log(A_(t,r,i));return}try{const l=new Notification(r,o?{body:i,tag:t||void 0,silent:!0}:{body:i,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),b.noticeTapped(a)},t&&(zu.get(t)?.close(),zu.set(t,l))}catch{b.log(A_(t,r,i))}},b.noticeCancel=e=>{zu.get(e)?.close(),zu.delete(e)},b.noticeState=e=>{if(!R_())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(_f=-1,Notification.requestPermission().then(t=>{_f=t==="granted"?1:0,b.requestFrame()},()=>{_f=0,b.requestFrame()}),1);if(e===2){const t=_f;return t!==-1&&(_f=-1),t}return 0},b.noticeText=e=>{if(e===1)return b.pushToken;if(e===2)return b.pushToken?b.pushService:"";if(e!==0)return"";const t=Ap;return Ap="",t};const Mr=[];let po=[],sl=null;const M_=typeof TextEncoder=="function"?new TextEncoder:null,Wu=e=>{if(!e)return 0;if(M_)return M_.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const i=e.charCodeAt(r);i<128?t+=1:i<2048?t+=2:i>=55296&&i<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};b.post=(e,t,r)=>{if(W||!e)return;const i=Mr.length===0,a=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);Mr.push([a,o,l,Wu(a)+Wu(o)+l.length]),i&&(ye?queueMicrotask(()=>{W||ye(hw,0,0)}):b.requestFrame())},b.postTake=()=>(Mr.length>0&&(po=po.concat(Mr.splice(0))),po.length),b.postPeekBytes=()=>po.length===0?-1:po[0][3],b.postNext=()=>(sl=po.shift()||null,sl?sl[0]:""),b.postJson=()=>sl?sl[1]:"",b.postBytes=()=>sl?sl[2]:new Uint8Array(0),b.postDrop=e=>{const t=String(e||"");let r=0;for(let i=0;i<Mr.length;i++)Mr[i][0]!==t&&(Mr[r++]=Mr[i]);Mr.length=r,po=po.filter(i=>i[0]!==t)},b.autoLaunch=()=>!1,b.setAutoLaunch=()=>!1,b.hotkeySet=()=>!1,b.hotkeyClear=()=>{};const ft=1,S_=2,pw=6,mw=9,hw=11,gw=12,_w=13,xw=18,qu=19,bw=20,vw=21,Mp=22,Ku=23,xf=26,ww=27,yw=31,Ew=30,Tw=25;let ye=null,F_=0,Rw="";const As=new Set;b.setOutside=e=>(ye=e,!0),b.frameAwaiting=(e,t)=>{F_=e,Rw=t};function et(e,t,r){if(!(W||!ye)){if(r!==0){const i=e+":"+t;if(As.has(i))return;As.add(i)}queueMicrotask(()=>{!W&&ye&&ye(e,t,r)})}}function Sp(){Aw(),gR()}function Aw(){const e=Vr.devicePixelRatio||1;let t=!1;if(e!==he&&(he=e,t=!0,Br(),HT(Q),Fi=!0),!Fi&&ir)return;Fi=!1;const r=J.getBoundingClientRect();cf=r.left,ff=r.top,Zn=!0;const i=gr!==r.width,a=i||Yt!==r.height;gr=r.width,Yt=r.height;const o=Math.round(gr*he),l=Math.round(Yt*he),s=J.width!==o||J.height!==l;if(s&&(J.width=o,J.height=l),Z==="webgpu"&&Ie&&(t||a||s)?(Ie.cvOk=!1,Ie.swapOk=!1,cn=!1):(t||a||s)&&(dt=!1),Uv&&Q===0&&Qd(),Q===0){const c=bp(Vr);Dr||ot>=0||r.width===r.height?(c!==null&&(ki=c),_a=0,bs=0):ki===null?c!==null&&(ki=c):_a>0?(i||c!==null&&!vp(c,ki))&&(c!==null&&(ki=c),_a=0,bs=0):vp(c,ki)&&!i?(_a=performance.now()+1500,bs=180):c!==null&&(ki=c)}}const k_=`#version 300 es
${D_("","")}`;function D_(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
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
  }`}const L_=`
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
  `,Mw=`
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
  `,P_=`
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
`,Sw=`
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
  ${P_}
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
  }`,C_=`#version 300 es
${D_(Sw,`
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
    }`)}`;function Fw(e){return e===jc||e===eo?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function kw(e){if(e===null)return k_;if(e===-1)return C_;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+C_.slice(t.length)}function U_(e){return e===0||e===7||e===11}function Dw(e,t,r=!1){const i=`#version 300 es
`,a=t?U_(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return i+"#define ONE_KIND "+e+`
`+a+o+Lw.slice(i.length)}const Lw=`#version 300 es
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
  ${L_}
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
        float s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
        float s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
        float m_soft = 0.52 * s3 + 0.48 * s5;
        float soft_w = pow(max(m_soft, 0.0), 0.92);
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
      float s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
      float s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
      float m_soft = 0.52 * s3 + 0.48 * s5;
      float soft_w = pow(max(m_soft, 0.0), 0.92);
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
  }`,Fp=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,kp=`#version 300 es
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
  }`,Pw=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,Cw=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${L_}
  ${Mw}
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
      float s3 = r * r * (3.0 - 2.0 * r);
      float s5 = r * r * r * (r * (r * 6.0 - 15.0) + 10.0);
      float m = 0.52 * s3 + 0.48 * s5;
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
  }`,Dp=`#version 300 es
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
  }`,Lp=`#version 300 es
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
  }`,N_=`#version 300 es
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
  ${P_}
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
  }`;function Hu(e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}function xr(e,t,r){const i=Hu(n.FRAGMENT_SHADER,t),a=n.createProgram();return n.attachShader(a,e),n.attachShader(a,i),n.linkProgram(a),{p:a,vs:e,fs:i,label:r}}function cl(e){const{p:t,vs:r,fs:i,label:a}=e;try{if(n.getProgramParameter(t,n.LINK_STATUS))return t;if(n.isContextLost&&n.isContextLost())return n.deleteProgram(t),null;const o=n.getProgramInfoLog(t)||"",l=r&&!n.getShaderParameter(r,n.COMPILE_STATUS)?"VS: "+n.getShaderInfoLog(r)+`
`:"";if(l&&Vn){for(const[c,u]of Vn)if(u===r){Vn.delete(c),n.deleteShader(u);break}}const s=i&&!n.getShaderParameter(i,n.COMPILE_STATUS)?"FS: "+n.getShaderInfoLog(i)+`
`:"";throw n.deleteProgram(t),new Error(`${a}: ${l}${s}${o||"link failed"}`)}finally{e.done=!0,i&&n.deleteShader(i)}}function Tn(e,t=n){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function Uw(){if(Ms(),bf(),n&&!(n.isContextLost&&n.isContextLost())){for(const e of Dt)Tn(e,n);for(const e of nn)Tn(e,n);for(const e of[bn,vn,Kr,Hr])Tn(e,n);fe&&fe.pending&&(Tn(fe.pending,n),fe.pending=null),vf(so,n)}Dt=new Array(Ai).fill(null),nn=new Array(Hn+1).fill(null),bn=null,vn=null,Kr=null,Hr=null,nr=[];for(let e=0;e<ae.length;e++){const t=ae[e];if(!(!t||t.closed||t.wid===Q)){if(Vu(t.prewarmTimer,t.prewarmIsIdle),ju(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])Tn(r,t.gl);for(const r of t.pendingPostProgs||[])Tn(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])Tn(r,t.gl);t.veil&&t.veil.pending&&(Tn(t.veil.pending,t.gl),t.veil.pending=null),vf(t.pendingFences,t.gl),Yu(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(Ai).fill(null),t.pendingPostProgs=new Array(Hn+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function Vu(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function Yu(e=jn,t=n){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===jn&&(jn=null)}}function Ms(){Vu(pa,io),pa=0,io=!1,Ue&&Ue.drawFence&&ti(Ue.drawFence,!0),Ue=null,We=null,mr=0,ma=!1,no=!1,Yu(jn,n)}function ju(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function bf(){ju(tr,Q===0?null:ae[Q]?.win),tr=0}function vf(e,t=n){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const i=e[r];if(i){if(i.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(i.sync)}catch{}i.sync=null,i.signaled=!0}}e.length=0}}function Pp(){Fr=null,wn++,Q===0&&(Sr(Je),Je=void 0,rd()),Vn=null,Ms(),bf(),vf(so,n),Rr=0,nl=0,ha=!1,Gt=!1,yn=-1,ga=0,nr=[],Dt=new Array(Ai).fill(null),nn=new Array(Hn+1).fill(null),bn=null,vn=null,Kr=null,Hr=null}const fl=e=>e>=0&&e<=11||e===16,Cp=e=>e===jc||e===eo||e===$c;function $u(e){const t=f[e+23];if(t>0)return 6;if(t<-.5)return jc;const r=f[e+11];return r>.106?eo:r<=.104?$c:jc}const I_=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:eo},{type:"kind",idx:$c},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],B_=[11,8,6,$c,eo,"post5","post6","ad","peak",5],O_=e=>{const t=B_.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?B_.length:t},Up=I_.slice().sort((e,t)=>O_(e)-O_(t)),G_=3,Nw=4,Iw=8,Bw=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,mo=80,Np=12,Ip=8,Ow=48,ul=12,X_=200,z_=20,W_=100,Bp=2e4,wf=5e3,q_=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,Gw=400,Xw="invar-cold-first-draw",zw=[0,1,2,3,4,5,6,7,8,9,10,11,16,jc,eo,$c,_n],Ww=Cw.slice(16);function wa(){return gs||(gs=Hu(n.VERTEX_SHADER,Pw)),gs}function qw(e){const t=Fw(e);return t===null?Mi:(Vn||(Vn=new Map),Vn.has(t)||Vn.set(t,Hu(n.VERTEX_SHADER,kw(t))),Vn.get(t))}function Op(e){const t=e>to?Tu[e-to-1]:e===op?1:e===to?16:e===_n?-1:e,r=e>_n,i=Dw(t,r,Q===0&&!!Je),a=xr(qw(t),i,"kind "+t+(r?" short clip":""));return a.idx=e,a.kind=t,a}function Gp(e){const t=xr(wa(),`#version 300 es
#define POST_MODE ${e}
`+Ww,"post "+e);return t.postMode=e,t}function Kw(e){const t=cl(e);if(!t)return null;const r={};for(const i of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_gamut","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[i]=n.getUniformLocation(t,i);return Wt(t),_t=t,r.u_atlas&&n.uniform1i(r.u_atlas,0),r.u_img&&n.uniform1i(r.u_img,1),r.u_img_mips&&n.uniform1i(r.u_img_mips,1),r.u_bd&&n.uniform1i(r.u_bd,2),r.u_ad&&n.uniform1i(r.u_ad,4),r.u_veil&&n.uniform1i(r.u_veil,5),{p:t,u:r,gen:yt-1,adCurSent:-1}}function Hw(e){const t=cl(e);if(!t)return null;const r={};for(const i of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[i]=n.getUniformLocation(t,i);return Wt(t),_t=t,r.u_src&&n.uniform1i(r.u_src,0),r.u_lv1&&n.uniform1i(r.u_lv1,1),r.u_lv2&&n.uniform1i(r.u_lv2,2),r.u_lv3&&n.uniform1i(r.u_lv3,3),{p:t,u:r}}const Xp=e=>e>=0&&(fl(e)||Cp(e))?e:_n;function Qu(e,t=!1){let r=Ot[e];if(r)return r;const i=Dt[e]||Op(e);return Dt[e]=null,i.prepared?(r=i.prepared,i.done=!0):r=Kw(i),r&&t?(i.prepared=r,i.fs=null,i.done=!1,Dt[e]=i):r&&(Ot[e]=r),r}function zp(e){let t=ua[e];if(t)return t;const r=nn[e]||Gp(e);return nn[e]=null,t=Hw(r),t&&(ua[e]=t),t}function K_(){if(ro)return!0;const e=bn||xr(Mi,Fp,"flat");bn=null;const t=cl(e);return t?(ro=t,Qc=n.getUniformLocation(t,"u_vp"),!0):!1}function H_(){if(fa)return!0;const e=vn||xr(Mi,kp,"rect");vn=null;const t=cl(e);return t?(fa=t,Jc=n.getUniformLocation(t,"u_vp"),Zc=n.getUniformLocation(t,"u_scale"),ef=n.getUniformLocation(t,"u_top"),tf=n.getUniformLocation(t,"u_blur_layer"),!0):!1}function V_(){if(Ni)return!0;const e=Kr||xr(wa(),Lp,"adaptive");Kr=null;const t=cl(e);if(!t)return!1;Ni=t,Mn={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])Mn[r]=n.getUniformLocation(t,r);return!0}function Y_(){if(Ii)return!0;const e=Hr||xr(wa(),Dp,"ad_peak");Hr=null;const t=cl(e);if(!t)return!1;Ii=t,Ma={};for(const r of["u_bd","u_map","u_uvc","u_box"])Ma[r]=n.getUniformLocation(t,r);return!0}function Vw(e,t,r,i){if(t!==6||i)return 0;const a=Math.max(f[e+8],f[e+9],f[e+10])-Math.min(f[e+8],f[e+9],f[e+10]);let o=Math.min(Math.max((f[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((f[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let s=Math.min(Math.max((a-.08)/.08,0),1);s=s*s*(3-2*s);let c=Math.min(Math.max((f[e+11]-.72)/.08,0),1);c=1-c*c*(3-2*c);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const p=Math.min(f[e+2],f[e+3]);let g=Math.min(Math.max((p-16)/12,0),1);g=g*g*(3-2*g);let m=Math.min(Math.max((p-44)/18,0),1);return m=m*m*(3-2*m),(.68+.18*m)*u*d*g*o*Math.max(l,s*c)}function Ss(e,t,r){let i=0;for(r&&e>=2.4&&(i=1);i<t&&e/(1<<i+1)>=2;)i++;const a=e/(1<<i),o=i>0?.75*(1-Math.pow(.25,i))/3+1/6:0;return{k:i,sg:Math.sqrt(Math.max(a*a-o,0))}}function Wp(e,t,r){const i=Math.max(e,1);if(r===3&&t===2){const a=Math.pow(i,.3333333333333333);return Math.min(Math.pow(i,2/3),Math.max(a*1.35,i*.1015625))}return Math.pow(i,t/r)}function Ju(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function Yw(e,t,r){if(t<=0)return r;if(f[e+53]!==0){const i=Ju(t,f[e+53]);i>0&&(r[1]=Math.min(r[1],Math.max(r[1]-i,f[e+17])))}if(f[e+55]!==0){const i=Ju(t,f[e+55]);i>0&&(r[3]=Math.max(r[3],Math.min(r[3]+i,f[e+19])))}if(f[e+57]!==0){const i=Ju(t,f[e+57]);i>0&&(r[0]=Math.min(r[0],Math.max(r[0]-i,f[e+16])))}if(f[e+59]!==0){const i=Ju(t,f[e+59]);i>0&&(r[2]=Math.max(r[2],Math.min(r[2]+i,f[e+18])))}return r}function j_(e,t,r){const i=t===5&&f[e+7]<0,a=t===5&&f[e+22]<-.5,o=t===6&&f[e+7]<0?0:Math.abs(f[e+7]),l=t===6&&f[e+7]>=-.001&&f[e+7]<=.1&&f[e+11]<.12,s=l&&f[e+11]>.01&&o<.1?1.2:o;let c=Vw(e,t,s,l),u=c>.005,d=u?14:0,p=Math.min(Math.max((s-1.5)/1.5,0),1);p=p*p*(3-2*p);const g=Math.min(c/.1,1),m=s*(1-g*(1-p))*r;let h=0;for(m>=2.4&&(h=1);h<3&&m/(1<<h+1)>=2;)h++;u&&h===0&&r>=2&&(h=1),a&&(m>=2.5&&h<2?h=2:h===0&&m>.5&&(h=1)),h>=3&&(u=!1,c=0,d=0);const _=m/(1<<h),v=h>0?.75*(1-Math.pow(.25,h))/3+1/6:0,x=Math.sqrt(Math.max(_*_-v,0));return{isContained:i,isProgressive:a,isClearLiq:l,blur:s,dualW:c,isDual:u,dualWsp:d,sp:m,k:h,sg:x}}function qp(e,t){return e===11&&f[t+23]===0?1:e===0&&f[t+23]===0&&f[t+22]===0?16:Xp(e)}function yf(e,t){if(f[e+44]!==0||f[e+45]!==0||f[e+46]!==0||f[e+47]!==0)return!1;if(f[e+24]===0&&f[e+25]===0&&f[e+26]===0&&f[e+27]===0)return!0;const r=f[e+5],i=r===0||r===16;if(!i&&r!==1&&r!==11||f[e+20]!==0||f[e+23]!==0||r===0&&f[e+22]!==0||f[e+32]!==0||f[e+35]!==0||!(t>=.25&&t<=16))return!1;const a=f[e],o=f[e+1],l=f[e+2],s=f[e+3],c=f[e+60],u=f[e+61],d=f[e+62],p=f[e+63];if(!(l>0&&s>0&&c<d&&u<p&&a>=-32768&&o>=-32768&&a+l<=32768&&o+s<=32768&&c>=-32768&&u>=-32768&&d<=32768&&p<=32768))return!1;const g=(i?1:0)+.5/t+.125,m=a-c-g,h=o-u-g,_=d-(a+l)-g,v=p-(o+s)-g,x=1+2/t;for(let w=0;w<4;w++){const E=f[e+24+w];if(E===0)continue;const y=1.25*E;if(!(y>0&&y<=32768&&f[e+28+w]===1))return!1;const A=w===0||w===3?m:_,T=w<2?h:v;if(A>y||T>y)continue;const M=Math.max(y-A,0),F=Math.max(y-T,0);if(!(y>x&&M*M+F*F<(y-x)*(y-x)))return!1}return!0}function jw(e,t){if(us[e]===void 0||f[t+44]!==0||f[t+45]!==0||f[t+46]!==0||f[t+47]!==0)return!1;const r=t+(U_(e)?28:24);return f[r]===0&&f[r+1]===0&&f[r+2]===0&&f[r+3]===0}function dl(e,t,r){if(t===void 0)return e;const i=Dt[e];return Ot[e]||i&&(!Ot[t]||r.includes(i))?e:t}function $_(e,t){const r=t<0,i=r?-t:t;if(r?ua[i]:Ot[i])return!1;const a=r?nn:Dt,o=a[i]||(a[i]=r?Gp(i):Op(i));return e.push(o),!0}function Q_(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==_n)}function Zu(e,t){if(t&&e.some(Q_))return;const r=e.links;for(;r.length&&!($_(e,r.shift())&&t););r.length||(e.links=null)}function Kp(e,t,r=!1){if(e<=0)return[];if(_s&&fa&&ro&&(!fe.pending||fe.prog))return yn=fn,ga=t,nr=[],nr;if(yn===fn&&ga===t){if(nr.length){let y=0;for(let A=0;A<nr.length;A++){const T=nr[A];T&&!T.done&&(nr[y++]=T)}nr.length=y}return!fe.prog&&fe.pending&&!fe.pending.done&&!nr.includes(fe.pending)&&nr.push(fe.pending),nr.links&&Zu(nr,r),nr}const i=[];!fe.prog&&fe.pending&&!fe.pending.done&&i.push(fe.pending);let a=!1,o=!1,l=0,s=0,c=!1,u=!1,d=!1,p=!1;const g=y=>{y&&!y.done&&i.push(y)},m=[];let h=0;const _=(y,A=-1)=>{if(Ot[y])return;const T=1<<y;l&T||(l|=T,m.push(y)),!(h&T)&&(A<0||!jw(y,A))&&(h|=T)},v=y=>{y>=0&&Ot[y]||(r?(i.links||=[]).push(y):$_(i,y))},x=y=>{if(ua[y])return;const A=1<<y;s&A||(s|=A,v(-y))},w=y=>{Ni||(Kr||(Kr=xr(wa(),Lp,"adaptive")),d||(d=!0,g(Kr))),y&&!Ii&&(Hr||(Hr=xr(wa(),Dp,"ad_peak")),p||(p=!0,g(Hr)))},E=b.env("INVAR_BLUR_FUSED")!=="0"&&!(Je&&Q===0);for(let y=0;y<e;y++){const A=y*P,T=Math.round(f[A+5]);if(T===12)continue;if(T===14){const F=Math.abs(f[A+7]);if(F>0){const{k:S,sg:D}=Ss(F*t,3,!1);S>=1&&x(1),D>.3&&x(2)}continue}const M=f[A+20]|0;if(T===8){_(8);const F=f[A+7]*t;if(F>.25){const{k:D,sg:C}=Ss(F,2,!0);D>=1&&x(1),C>.3&&x(2)}const S=g0(y,e);for(let D=y+1;D<=y+S;D++){const C=Math.round(f[D*P+5]);C===5||C===6||C===8||C===9||C===12||C===14||C===15||(f[D*P+20]|0)<0||_(fl(C)?C:_n)}y+=S}else if(T===15)_(4);else if(M<0){if(T===6?_($u(A),A):_(Xp(T)),T===5||T===6){const F=j_(A,T,t);if(F.isDual){x(1);const S=(F.dualWsp>0?F.dualWsp:14)*t/8,D=.75*(1-1/64)/3+1/6,C=Math.sqrt(Math.max(S*S-D,0));F.k===1&&C>=Df&&E&&x(8),C>.3&&x(6),F.sg>(F.k>0?.55:.3)&&x(2),x(5)}else if(F.isProgressive){(f[A+4]!==0||f[A+24]>0||f[A+25]>0||f[A+26]>0||f[A+27]>0||f[A+44]>0||f[A+45]>0||f[A+46]>0||f[A+47]>0)&&x(3);let S=0;for(let D=1;D<=F.k;D++){x(1);const C=Wp(F.sp,D,F.k),H=S+.75*(1<<2*D-2),L=Math.max(C*C-H,0),N=Math.sqrt(L)/(1<<D);N>.3&&(E&&N<=om&&x(7),(!E||N>lm)&&x(2)),S=Math.max(H,C*C)}x(4)}else{const S=F.isContained&&(f[A+4]!==0||f[A+24]>0||f[A+25]>0||f[A+26]>0||f[A+27]>0||f[A+44]>0||f[A+45]>0||f[A+46]>0||f[A+47]>0);S&&x(3),F.k>=2&&!S&&F.sg>.3&&(F.k>=3||F.sg>=Df)&&E?(x(8),F.k>=3&&x(1)):F.k>=1&&x(1),F.sg>.3&&x(2)}if(kr>0&&T===6&&f[A+14]<-.5&&!(f[A+7]<=.1&&f[A+11]<.12)){const S=.2126*f[A+8]+.7152*f[A+9]+.0722*f[A+10];w(f[A+11]>=.05&&S<.35)}}}else if(T===6)_(_n);else if(M===0&&T===0&&zf(y))!fa&&!c&&(c=!0,vn||(vn=xr(Mi,kp,"rect")),g(vn));else{const F=M===0?qp(T,A):Xp(T);M===0&&F===16&&yf(A,t)?a=!0:M===0&&F===1&&yf(A,t)?o=!0:_(F,M===0&&F!==eo?A:-1),M===0&&T===0&&!ro&&!u&&(u=!0,bn||(bn=xr(Mi,Fp,"flat")),g(bn))}}for(const y of m)v(h&1<<y?y:dl(y,us[y],i));if(a&&!(l&65536)&&v(dl(16,to,i)),o&&!(l&2)&&v(dl(1,op,i)),i.links&&Zu(i,!0),!_s){let y=!Ni||!Ii;if(!y){for(const A of zw)if(!Ot[A]){y=!0;break}}if(!y){for(let A=1;A<=Hn;A++)if(!ua[A]){y=!0;break}}y||(_s=!0)}return yn=fn,ga=t,nr=i,i}const Hp=e=>!!(e&&typeof e.COMPLETION_STATUS_KHR=="number"),br=()=>Hp(hs),Fs=()=>!!(n&&typeof n.fenceSync=="function"&&typeof n.getSyncParameter=="function"&&n.SYNC_GPU_COMMANDS_COMPLETE===37143&&n.SYNC_STATUS===37140&&n.UNSIGNALED===37144&&n.SIGNALED===37145);function pl(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return n.flush(),so.push(e),e}catch{}return ti(e,!0),e}function ti(e,t){if(e.sync){try{n.deleteSync(e.sync)}catch{}e.sync=null;const r=so.indexOf(e);r>=0&&so.splice(r,1)}e.signaled=!0,e.failed=t}function ml(e){if(!e||e.signaled)return!0;let t;try{t=n.getSyncParameter(e.sync,n.SYNC_STATUS)}catch{}return t===n.UNSIGNALED?!1:(ti(e,t!==n.SIGNALED),!0)}function e0(e){if(br()||!Fs()||!e||!e.length)return;let t=null;for(let i=0;i<e.length;i++){const a=e[i];a&&!a.done&&!a.fence&&(t||(t=[]),t.push(a))}if(!t)return;const r=pl();for(let i=0;i<t.length;i++)t[i].fence=r}function Vp(e){return!e||e.done?!0:(e.ready=br()?!!n.getProgramParameter(e.p,hs.COMPLETION_STATUS_KHR):ml(e.fence),e.ready)}let Yp=!1,t0=null;function J_(){!Yp||Q!==0||(Yp=!1,t0&&ti(t0,!1),t0=br()&&Fs()&&Ef()?pl():null)}function jp(e){return Vp(e)?!e||e.done||Q!==0||ml(t0):!1}function $p(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(Q===0&&(Yp=!0),r.idx!==void 0?Qu(r.idx):r.postMode!==void 0?zp(r.postMode):r.label==="rect"?H_():r.label==="flat"?K_():r.label==="adaptive"?V_():r.label==="ad_peak"?Y_():r.label==="veil"&&w1())}}function Qp(){return!!((br()||Fs()&&typeof requestIdleCallback=="function")&&ot<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function Z_(e){return e===0&&We.nonKhrEligible&&We.items===Up&&!Je}function Ef(){return!!((br()||Fs())&&ot<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!Dr&&zn===null)}function e1(){return!br()&&Fs()&&Ef()&&typeof n.flush=="function"&&typeof n.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!n.isContextLost()}function t1(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function $w(){if(!e1())return null;try{const e=b.renderInfo();if(typeof e=="string"&&q_.test(e))return t1();Q===0&&We&&typeof e=="string"&&Bw.test(e)&&(We.nonKhrEligible=!0)}catch{}return null}function ks(){return document.hidden||sf||_p||window.closed}function Sr(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function Qw(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},i=()=>{e.turn===r&&(e.unlocked=!0,Sr(e))};try{const a=globalThis.navigator?.locks;return a?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||i()},wf),a.request(Xw,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return i();if(ks()||t.done||qn()?.isContextLost()){Sr(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(i,wf)}catch{return i()}return new Promise(s=>{r.release=s})}).catch(i),!1):(i(),!0)}catch{return i(),!0}}function Jw(e,t){const r=e.find(Q_);if(!r)return!1;if(!Qw(t,r))return!0;const i=r.postMode!==void 0,a=!i&&!r.prepared&&(Cp(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=i?zp(r.postMode):Qu(r.idx,a);if(n.isContextLost())return!1;try{if(o&&da&&ms&&Fe&&r1(r,o,i,a)&&!n.isContextLost()){const l=pl();if(!l.failed)return l.draw=!0,l.vertexOnly=a,t.fence=l,t.started=performance.now(),!0}}catch{}return Je=null,!1}finally{t.fence||Sr(t)}}function r1(e,t,r,i,a=!1){let o,l=!0;try{if(n.activeTexture(n.TEXTURE0),a&&!r){if(jn||(jn=m0(n.RGBA8,1,1,!0)),o=jn,!o)return!1;l=!1,n.bindFramebuffer(n.FRAMEBUFFER,o.fb)}else if(o=m0(r?n.RGB10_A2:n.RGBA8,1,1,!0),!o)return!1;n.bindTexture(n.TEXTURE_2D,Fe),n.bindTexture(n.TEXTURE_2D_ARRAY,qr);for(let u=1;u<=5;u++)n.activeTexture(n.TEXTURE0+u),n.bindTexture(n.TEXTURE_2D,Fe);if(n.bindVertexArray(da),n.disable(n.SCISSOR_TEST),r){n.disable(n.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),at({t:Fe,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}n.enable(n.BLEND),n.viewport(0,0,1,1);const s=new Float32Array(P);s.set([0,0,1,1,0,Cp(e.kind)?6:e.kind,0,1,1,1,1,1]),s.set([0,0,1,1],16),_t!==t.p&&(Wt(t.p),_t=t.p),m1(s);const c=t.u;n.uniform2f(c.u_vp,1,1),n.uniform1f(c.u_scale,1),n.uniform1f(c.u_top,1);try{i&&n.enable(n.RASTERIZER_DISCARD),n.drawArraysInstanced(n.TRIANGLES,0,6,1)}finally{i&&n.disable(n.RASTERIZER_DISCARD),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Yn||Fe)}return!0}finally{o&&l&&(n.deleteFramebuffer(o.fb),n.deleteTexture(o.t)),Pf(),n.bindTexture(n.TEXTURE_2D,null),Oi()}}function hl(){return Gt=!0,pt=!0,n1(Q,wn),!1}function n1(e,t){if(W||tr)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:a=>ae[e]&&!ae[e].closed&&typeof ae[e].win.requestAnimationFrame=="function"?ae[e].win.requestAnimationFrame(a):0;if(!r)return;const i=r(()=>{let a=!1;pe(e,()=>{if(!(W||wn!==t||tr!==i)){if(tr=0,!n||!cn||n.isContextLost&&n.isContextLost()){e===0&&Sr(Je),Rr=0,nl=0,ha=!1,Gt=!1,a=!0;return}Ah(!0)&&em(),!tr&&!Gt&&(a=!0)}}),a&&Hi()});tr=i}function ar(e,t,r){if(pa)return;const i=a=>{pe(e,()=>{wn===t&&(pa=0,io=!1,Zw(e,t,a))})};r>0?typeof setTimeout=="function"&&(io=!1,pa=setTimeout(i,r)):typeof requestIdleCallback=="function"?(io=!0,pa=requestIdleCallback(i,{timeout:Ow})):typeof setTimeout=="function"&&(io=!1,pa=setTimeout(i,ul))}function ri(){We&&(We.nonKhrEligible=!1),Ue&&Ue.drawFence&&ti(Ue.drawFence,!0),Ue=null,mr=0,Yu(jn,n),Hi(!0)}function Jp(){for(const e of Tu)if(Ot[us[e]]&&!Ot[e]&&!Dt[e])return e;return-1}function Zp(e,t){return We.cursor<t||e&&Jp()>=0}function r0(){Yu(jn,n),no=!1}function Zw(e,t,r){if(W||!n||!We||wn!==t||!Qp()||n.isContextLost&&n.isContextLost()){Ms();return}const i=!br();if(i){if(!Z_(e)){ri();return}if(tr||Gt){no=!1;return}}else if(tr){ar(e,t,Ip);return}const a=i?Math.min(We.items.length,G_):We.items.length;if(Ue&&Ue.phase!=="draw"){if(Ue.phase==="drawWait"){const d=Ue.drawFence;let p=!1;try{p=ml(d)}catch{ri(),Ms();return}if(!d||d.failed){ri();return}if(!p){if(++mr>=W_){ri();return}ar(e,t,mr>=z_?X_:ul);return}Ue=null,mr=0,Zp(i,a)?(ma=typeof requestIdleCallback=="function",ar(e,t,Np)):r0(),Hi(!0);return}const u=Ue.type==="kind"?Dt[Ue.idx]:Ue.type==="post"?nn[Ue.mode]:Ue.peak?Hr:Kr;if(u&&u===Ue.pend&&!u.done){let d=!1;try{d=Vp(u)}catch{ri(),Ms();return}if(i&&(!u.fence||u.fence.failed)){ri();return}if(!d){if(++mr>=W_){i&&ri();return}ar(e,t,mr>=z_?X_:ul);return}if(i&&Ue.type==="kind"&&!Ot[Ue.idx]){Ue.phase="draw",mr=0,ma=typeof requestIdleCallback=="function",ar(e,t,0);return}}else if(i&&Ue.pend?.fence?.failed){ri();return}Ue=null,mr=0,Zp(i,a)?(ma=typeof requestIdleCallback=="function",ar(e,t,Np)):i&&r0(),Hi(!0);return}if(ma&&(ma=!1,typeof requestIdleCallback=="function")){ar(e,t,0);return}const o=u=>{if((We.retries=(We.retries||0)+1)>=Iw){no=!1,We.retries=0;return}ar(e,t,u)};if(i){if(!r||typeof r.timeRemaining!="function"){ar(e,t,0);return}if(ks()||r.didTimeout||r.timeRemaining()<Nw){o(mo);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!i&&!We.checked){try{if(q_.test(b.renderInfo()))return}catch{return}We.checked=!0}if(kt.size||l<We.wheelUntil){i?o(mo):ar(e,t,mo);return}const s=l-af;if(i&&s<mo){o(Math.ceil(mo-Math.max(0,s)));return}if(!i&&s>0&&s<Ip){ar(e,t,Math.ceil(Ip-s));return}if(i&&Ue&&Ue.phase==="draw"){if(Dr){o(mo);return}const{idx:u,pend:d}=Ue;if(Ot[u]||!Dt[u]||Dt[u]!==d){Ue=null,mr=0,Zp(i,a)?(ma=typeof requestIdleCallback=="function",ar(e,t,Np)):r0(),Hi(!0);return}try{const p=Qu(u);if(!n||n.isContextLost()){ri();return}if(p&&da&&ms&&Fe&&r1(d,p,!1,!1,!0)&&!n.isContextLost()){const g=pl();if(!g.failed&&g.sync){Ue.phase="drawWait",Ue.drawFence=g,mr=0,We.retries=0,ar(e,t,ul);return}}}catch{}ri();return}const c=()=>{if(!i&&typeof n.flush=="function")try{n.flush()}catch{}};for(;;){const u=We.cursor<a?-1:i?Jp():-1;if(We.cursor>=a&&u<0)break;const d=u>=0?{type:"kind",idx:u}:We.items[We.cursor++];if(d.type==="kind"){let p=d.idx;if(u<0&&p===16&&(!Ot[to]||Ot[0]||Dt[0]||Ot[16]||Dt[16])&&(p=0),Ot[p]||Dt[p])continue;const g=Op(p);if(Dt[p]=g,i){if(e0([g]),!g.fence||g.fence.failed||!g.fence.sync){ri();return}We.retries=0}else c();Ue={type:"kind",idx:p,pend:g},mr=0,ar(e,t,ul);return}else if(d.type==="post"){if(ua[d.mode]||nn[d.mode])continue;const p=Gp(d.mode);nn[d.mode]=p,c(),Ue={type:"post",mode:d.mode,pend:p},mr=0,ar(e,t,ul);return}else{if(d.peak?Ii||Hr:Ni||Kr)continue;const p=d.peak?Hr=xr(wa(),Dp,"ad_peak"):Kr=xr(wa(),Lp,"adaptive");c(),Ue={type:"ad",peak:d.peak,pend:p},mr=0,ar(e,t,ul);return}}i&&r0()}function em(){W||!il||!We||no||!Qp()||!br()&&(!Z_(Q)||tr||Gt||We.cursor>=G_&&!Ue&&Jp()<0)||(no=!0,ar(Q,wn,mo))}let jr=null;function tm(e){jr&&jr.u.u_img_mips&&n.uniform1i(jr.u.u_img_mips,e>0?e:1)}function gl(e,t){let r=Math.max(e,t)|0,i=1;for(;r>1&&i<16;)r>>=1,i++;return i}function n0(){return je&&lt&&Ne&&lt===Ne[0].fb?le[1]:0}function i1(){return lt!=null&&($r.includes(lt)||Ne&&lt===Ne[0].fb)?1:0}function Ds(e){const t=Qu(e);if(!t)return;jr=t;const r=t.gen!==yt,i=!!t.u.u_ad_cur&&t.adCurSent!==Fn;if(_t===t.p&&!r&&!i)return;if(_t!==t.p&&(_t=t.p,Wt(t.p)),!r){i&&(t.adCurSent=Fn,n.uniform1i(t.u.u_ad_cur,Fn));return}t.gen=yt;const a=t.u,o=Qn(),l=Jn(),s=Si();if(a.u_vp&&n.uniform2f(a.u_vp,go>0?go:o/s,_o>0?_o:l/s),a.u_origin&&n.uniform2f(a.u_origin,_l,xl),a.u_scale&&n.uniform1f(a.u_scale,s),a.u_blur_layer&&n.uniform1i(a.u_blur_layer,i1()),a.u_gamut){const c=rt?1:0;n.uniform1f(a.u_gamut,c),t.gamutSent=c}a.u_top&&n.uniform1f(a.u_top,xo>0?xo:l-n0()),a.u_map&&n.uniform4fv(a.u_map,jt),a.u_uvc&&n.uniform4fv(a.u_uvc,Tt),a.u_gb&&n.uniform4fv(a.u_gb,Ff),a.u_shape&&n.uniform4fv(a.u_shape,nm),a.u_rad&&n.uniform4fv(a.u_rad,im),a.u_n&&n.uniform1i(a.u_n,kf),a.u_through&&n.uniform1f(a.u_through,Ci),a.u_glight&&n.uniform2f(a.u_glight,Math.cos(vr),Math.sin(vr)),a.u_ad_box&&n.uniform4fv(a.u_ad_box,Bi),a.u_ad_n&&n.uniform1i(a.u_ad_n,Ws),a.u_ad_cur&&(t.adCurSent=Fn,n.uniform1i(a.u_ad_cur,Fn))}let Ls=0;function rm(){W||Ls||typeof setTimeout!="function"||(Ls=setTimeout(()=>{Ls=0,!W&&bg()},O2))}function Tf(e,t,r=Me,i=!0){Mt(e);const a=e.createTexture();if(!a)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,a),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,r,r,Math.max(1,t));let o=e.isContextLost()===!0;for(let l=0;l<8&&!o;l++){const s=e.getError();if(typeof s!="number"||s===e.NO_ERROR)break;o=!0}return o?(e.deleteTexture(a),Mt(e),i&&rm(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),a)}function a1(e,t,r,i){const a=nf?Me:4096,o=tp(a,r);let l=o;for(;l>0;){const s=Tf(e,t,l,!1);if(s)return l!==Me&&(Me=l,b.log("invar webgl2 atlas side="+l+" (desired="+a+" initial="+o+" max2d="+r+" max3d="+i+")")),s;if(e.isContextLost()===!0)break;l=rp(l,i)}return rm(),null}function ho(){if(n=m_(J).getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!n)throw new Error("WebGL2 is required to run this application.");by(n),Pp(),hs=n.getExtension("KHR_parallel_shader_compile"),We={items:I_,cursor:0,checked:!1,wheelUntil:0},cp=n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)|0||256;const e=n.getParameter(n.MAX_TEXTURE_SIZE)|0,t=n.MAX_3D_TEXTURE_SIZE?n.getParameter(n.MAX_3D_TEXTURE_SIZE)|0:0;Pi=e||2048,_m.delete(n);try{const r=D1();r&&_m.set(n,r)}catch{}n.activeTexture(n.TEXTURE0),qr=Q===0&&Et===1?a1(n,Et,e,t):Tf(n,Et,Me),Ae=null,ut=null,dt=!1,Qr=!1,Ot=new Array(Ai).fill(null),ua=new Array(Hn+1).fill(null),_s=!1,ro=null,Qc=null,Cf=-1,Uf=-1,fa=null,Jc=Zc=ef=tf=null,Ni=null,Ii=null,gs=null,sp=null,jr=null,xp={},Mn={},Ma={},Mi=Hu(n.VERTEX_SHADER,k_),vn=xr(Mi,kp,"rect"),bn=xr(Mi,Fp,"flat"),fe=l0(),yt++,_t=null,Ks(),rf=null,da=n.createVertexArray(),n.bindVertexArray(da),Ru=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,Ru),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,3,n.FLOAT,!1,12,0),n.vertexAttribDivisor(0,0),Yn=null,ps=0,ms=u1(16,1),Fe=n.createTexture(),n.bindTexture(n.TEXTURE_2D,Fe),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,1,1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),Ko=!1,qo=!1,rt=0,ns()}let Te=null,ya=0,Ea=0,vt=null,Lt=null,ni=0,ii=0,_l=0,xl=0,go=0,_o=0,xo=0;const i0=4,o1=8,ey=64;function ty(e,t){const r=Math.min(t-1,e+o1+1);for(let i=e+1;i<=r;i++){const a=Math.round(f[i*P+5]);if(a===15)return i>e+1;if(a!==0||f[i*P+20]!==0)return!1}return!1}function l1(e){if(!(f[e+18]<f[e+16]||f[e+19]<f[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(f[e+t]))return!1;for(let t=40;t<P;t++)if(f[e+t]!==0)return!1;return!0}function s1(e,t,r=!1){const i=Math.min(t-1,e+(r?ey:o1)+1);for(let a=e+1;a<=i;a++){const o=a*P,l=Math.round(f[o+5]);if(l===15){if(r){for(let c=40;c<60;c++)if(f[o+c]!==0)return-1}return a}if(!(l===0||l===2||r&&(l===1||l===3||l===11||l===16))||f[o+20]!==0)return-1}return-1}let Rn=[null,null,null,null],$r=[null,null,null,null],Rf=0,Af=0,Ne=null,ai=0,oi=0,Fr=null;function c1(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const i=r*P;if(f[i+5]!==0&&f[i+5]!==2||f[i+23]!==0||f[i+32]!==0||f[i+35]!==0)return null}return new Uint32Array(f.buffer,f.byteOffset+(e+1)*P*4,(t-e-1)*P)}function f1(e,t,r,i,a){const o=r/a,l=i/a,s=Math.fround(a);if(e.length!==t.length||t.length%P!==0)return!1;const c=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let p=0;p<t.length;p+=P){const g=u[p+60]!==0||u[p+61]!==0||u[p+62]!==0||u[p+63]!==0,m=c[p+60]!==0||c[p+61]!==0||c[p+62]!==0||c[p+63]!==0,h=u[p+44]!==0||u[p+45]!==0||u[p+46]!==0||u[p+47]!==0,_=c[p+44]!==0||c[p+45]!==0||c[p+46]!==0||c[p+47]!==0;if(g!==m||h!==_)return!1;for(let v=0;v<P;v++){const x=c[p+v],w=u[p+v];if(Number.isNaN(x)||Number.isNaN(w))return!1;if(v===0){if(!(Math.abs(w-(x+o))<=d))return!1}else if(v===1){if(!(Math.abs(w-(x+l))<=d))return!1}else if(v>=16&&v<=19){const E=v&1?l:o;if(Math.abs(x)>=1e8){if(t[p+v]!==e[p+v])return!1}else{if(!(Math.abs(w-(x+E))<=d))return!1;const y=v&1?i:r,A=x*a,T=w*a,M=v<18,F=M?Math.ceil:Math.floor;if(F(T-.5)-F(A-.5)!==y)return!1;const S=Math.round(A-.5);if(Math.abs(A-(S+.5))<.001||Math.abs(T-(Math.floor(T)+.5))<.001)for(let D=-1;D<=1;D++){const C=Math.fround((S+D+.5)/s),H=Math.fround((S+y+D+.5)/s);if((M?C>=x:C<=x)!=(M?H>=w:H<=w))return!1}}}else if(v>=40&&v<=43){const E=v&1?l:o;if(h){if(Math.abs(x)>=1e8){if(t[p+v]!==e[p+v])return!1}else if(!(Math.abs(w-(x+E))<=d))return!1}else if(t[p+v]!==e[p+v]&&!(Math.abs(w-(x+E))<=d))return!1}else if(v>=60&&v<=63){if(g){const E=v&1?l:o;if(Math.abs(x)>=1e8){if(t[p+v]!==e[p+v])return!1}else if(!(Math.abs(w-(x+E))<=d))return!1}}else if(v===33||v===34){const E=v===33?o:l;if(t[p+v]!==e[p+v]&&!(Math.abs(w-(x+E))<=d))return!1}else if(v===52||v===54||v===56||v===58){const E=v===56||v===58?o:l;if(u[p+v+1]!==0||c[p+v+1]!==0){if(!(Math.abs(w-(x+E))<=d))return!1}else if(t[p+v]!==e[p+v])return!1}else if(t[p+v]!==e[p+v])return!1}}return!0}function ry(e,t,r,i){const a=Fr;if(!a||a.gamutP3!==(rt?1:0)||a.tw!==t||a.th!==r||a.sc!==i||a.sigma!==e.sigma||a.w!==e.w||a.h!==e.h||a.blPyW!==ai||a.blPyH!==oi||!Ne?.[a.k]?.t||a.k!==Ss(e.sigma*i,3,!1).k||a.bits.length!==e.bits.length)return!1;if(a.px0===e.px0&&a.py0===e.py0&&a.pb0===e.pb0){for(let c=0;c<a.bits.length;c++)if(a.bits[c]!==e.bits[c])return!1;return!Nf()}if(b.env("INVAR_BLUR_SHIFT")==="0"||!(i>0))return!1;const o=e.px0-a.px0,l=e.py0-a.py0;return e.pb0-a.pb0!==-l?!1:f1(a.bits,e.bits,o,l,i)&&!Nf()}let Pi=2048;function u1(e,t){const r=n.createTexture();return n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA32F,e,t),r}const d1=new WeakMap;function Wt(e){n.useProgram(e),rf=e}function p1(e){const t=rf;if(!t)return;let r=d1.get(t);if(!r){const i=n.getUniformLocation(t,"u_inst");i&&n.uniform1i(i,6),r={loc:n.getUniformLocation(t,"u_base_inst"),sent:-1},d1.set(t,r)}r.loc&&r.sent!==e&&(n.uniform1i(r.loc,e),r.sent=e)}function m1(e){n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,ms),n.texSubImage2D(n.TEXTURE_2D,0,0,0,16,1,n.RGBA,n.FLOAT,e,0),p1(0)}const ct=new Float32Array(P);function Mf(e,t){if(!(Ne&&ai>=e&&oi>=t)){if(Fr=null,Ne&&n)for(const r of Ne)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);ai=Math.min(Math.max(Qn(),e),Math.ceil(Math.max(e,ai)/256)*256),oi=Math.min(Math.max(Jn(),t),Math.ceil(Math.max(t,oi)/256)*256),Ne=[];for(let r=0;r<4;r++)Ne.push(li(n.RGBA8,ai+(1<<r)-1>>r,oi+(1<<r)-1>>r));Ne.push(li(n.RGBA8,ai,oi));for(let r=1;r<4;r++)Ne.push(li(n.RGBA8,Ne[r].w,Ne[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function h1(e){return e>0?Ne[4+e]:Ne[4]}function ny(e,t,r){if(Rf!==t||Af!==r){if(n)for(let i=0;i<i0;i++)Rn[i]&&(n.deleteTexture(Rn[i]),Rn[i]=null),$r[i]&&(n.deleteFramebuffer($r[i]),$r[i]=null);else Rn=[null,null,null,null],$r=[null,null,null,null];Rf=t,Af=r}if(!Rn[e]){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const a=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),Rn[e]=i,$r[e]=a}}let Pt=lp(),Ps=0,An=new Int32Array(256),qt=new Int32Array(64);const Ta=[0,0,0,0];let Ra=0,Aa=0,Cs=0;const g1=new Float32Array(32),_1=new Float32Array(32),iy=new Float32Array(36),Sf=new Float32Array(36);let bo=0;const jt=new Float32Array(4),Tt=new Float32Array(4),Ff=new Float32Array(4),nm=new Float32Array(32),im=new Float32Array(32);let kf=0,Ci=0,a0=!1;function li(e,t,r){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const a=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),{t:i,fb:a,w:Math.max(1,t),h:Math.max(1,r),format:e}}const am=180,Df=1.5,om=3.5,x1=32768,lm=1.45,Ct=16,o0=32,ay=.42,oy=64,Ui=32,b1=.09,v1=.5;function sm(){const e=[];for(let t=0;t<Ct;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let Ni=null,Mn={},Ii=null,Ma={},Sa=[null,null],Fa=[null,null],ka=null,bl=null,vl=0,tt=sm(),Us=0,Sn=0,Da=!1,vo=0,Ns=0,kr=1,Is=0,Bs=!1,Os=!1;function l0(){const e=[];for(let t=0;t<Ui;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let fe=l0();function ly(){for(const e of fe.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function sy(){if(!fe.tex[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Ui,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),fe.tex[e]=t,fe.fb[e]=r}fe.cur=0}}function w1(){if(fe.prog)return;const e=fe.pending;fe.pending=null;const t=cl(e||xr(wa(),N_,"veil"));if(t){fe.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])fe.U[r]=n.getUniformLocation(t,r)}}function cm(e,t){if(kr<0)return;if(kr===0){for(let i=0;i<e;i++){const a=i*P;if(f[a+23]>=0)continue;const o=Math.round(f[a+5]);if(o!==2&&o!==7||!(f[a+6]>0))continue;const l=fe.slots.findIndex(s=>s.who===f[a+6]);l>=0&&(f[a+6]=-(l+1),sr=-1)}return}let r=!1;for(let i=0;i<e;i++){const a=i*P;if(f[a+23]>=0)continue;const o=Math.round(f[a+5]);if(o!==2&&o!==7||f[a+6]===0)continue;if(f[a+6]<0){const c=Math.round(-f[a+6])-1;c>=0&&c<Ui&&(fe.slots[c].seen=t);continue}r=!0;const l=f[a+6];let s=fe.slots.findIndex(c=>c.who===l);if(s<0){let c=1/0;for(let u=0;u<Ui;u++){const d=fe.slots[u];if(d.who===0){s=u;break}d.seen!==t&&d.seen<c&&(c=d.seen,s=u)}if(s<0)continue;Object.assign(fe.slots[s],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}fe.slots[s].seen=t,f[a+6]=-(s+1),sr=-1}r&&!bt()&&(!fe.prog&&!fe.pending&&(fe.pending=xr(wa(),N_,"veil")),sy())}function cy(e,t,r,i,a,o,l=null){if(kr<=0||!vt||!fe.tex[0])return;const s=f[e*P+20];let c=!1,u=!1;for(let d=t;d<r;d++){const p=d*P,g=Math.round(f[p+5]);if((g===5||g===6)&&f[p+20]<0&&f[p+20]!==s){if(!l)break;u=!0;continue}if(g!==7||f[p+23]>=0||f[p+6]>=0)continue;const m=l?l[d]:0;if(u?m!==(s|0):m<0)continue;const h=Math.round(-f[p+6])-1;if(h<0||h>=Ui)continue;const _=fe.slots[h];if(_.updated===o)continue;if(!c){if(!fe.prog&&(w1(),!fe.prog))return;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,fe.fb[fe.cur]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.fb[1-fe.cur]),n.blitFramebuffer(0,0,Ui,1,0,0,Ui,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,fe.fb[1-fe.cur]),n.viewport(0,0,Ui,1),n.enable(n.SCISSOR_TEST),Wt(fe.prog),_t=fe.prog,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,vt),n.uniform1i(fe.U.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,fe.tex[fe.cur]),n.uniform1i(fe.U.u_prev,1),n.uniform4fv(fe.U.u_map,jt),n.uniform4fv(fe.U.u_uvc,Tt),c=!0}const[v,x,w,E]=ds(f,p);n.scissor(h,0,1,1),n.uniform4f(fe.U.u_box,v,x,w,E),n.uniform4f(fe.U.u_ink,f[p+8],f[p+9],f[p+10],1),n.uniform4f(fe.U.u_param,_.isNew?1:0,a,h,b1),n.drawArrays(n.TRIANGLES,0,3),_.isNew?_.settleLeft=0:i?_.settleLeft=v1:_.settleLeft=Math.max(_.settleLeft-a,0),_.isNew=!1,_.updated=o,_.cx=v,_.cy=x,_.hx=w,_.hy=E}return c&&(fe.cur=1-fe.cur),c}function fy(e,t){let r=!1;for(let i=0;i<Ui;i++){const a=fe.slots[i];if(a.who!==0){if(e&&a.seen!==t){Object.assign(a,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}a.settleLeft>0&&(r=!0)}}return r}let La=0,Gs=0,Xs=0,zs=0,cn=!1;const Bi=new Float32Array(Ct*4);let Ws=0,Fn=0,qs=0,wo=!1;function uy(){for(let e=0;e<Ct;e++){const t=tt[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}Us=0,Da=!1,Ws=0,Fn=0}function dy(){if(!Sa[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Ct,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),Sa[e]=t,Fa[e]=r}vl=0}}function py(){if(ka)return;const e=n.createTexture();n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,o0,Ct),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const t=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,t),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e,0),ka=e,bl=t}function fm(){if(kr<0){Ws=0;return}let e=0;for(let t=0;t<Ct;t++){const r=tt[t];r.active?(Bi[t*4]=r.cx,Bi[t*4+1]=r.cy,Bi[t*4+2]=r.hx,Bi[t*4+3]=r.hy,e=t+1):(Bi[t*4]=-1e9,Bi[t*4+1]=-1e9,Bi[t*4+2]=-1e9,Bi[t*4+3]=-1e9)}Ws=e}function y1(e,t,r,i,a,o,l,s=!1,c=null){if(kr<=0||o<0)return[];const u=e*P;if(Math.round(f[u+5])!==6)return[];const p=f[u+23]>0,g=[];if(p){const _=f[u+7]<=.1&&f[u+11]<.12;if(f[u+14]<-.5&&!_){const x=.2126*f[u+8]+.7152*f[u+9]+.0722*f[u+10];g.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:f[u+11]>=.05&&x<.35?f[u+11]>.42?2:1:0,isInverting:f[u+6]<0?1:0,tintA:Math.min(Math.max(f[u+11],0),1)})}}else{const _=f[u+20];for(let v=e;v<t&&g.length<Ct;v++){const x=v*P;if(f[x+20]!==_||Math.round(f[x+5])!==6||f[x+23]>0)continue;const w=f[x+7]<=.1&&f[x+11]<.12;if(!(f[x+14]<-.5)||w)continue;const y=.2126*f[x+8]+.7152*f[x+9]+.0722*f[x+10];g.push({cx:f[x]+f[x+2]*.5,cy:f[x+1]+f[x+3]*.5,hx:Math.max(f[x+2]*.5,1),hy:Math.max(f[x+3]*.5,1),isDark:f[x+11]>=.05&&y<.35?f[x+11]>.42?2:1:0,isInverting:f[x+6]<0?1:0,tintA:Math.min(Math.max(f[x+11],0),1)})}}const m=r&&r.through?1:0,h=[];for(const _ of g){let v=-1,x=0,w=!1;for(let T=0;T<Ct;T++){const M=tt[T];if(M.active&&M.seenSerial===l&&M.isDark>0==_.isDark>0&&Math.hypot(_.cx-M.cx,_.cy-M.cy)<=2){v=T,(M.isDark!==_.isDark||M.isInverting!==_.isInverting||Math.abs(M.tintA-_.tintA)>.002||M.through!==m)&&(M.isDark=_.isDark,M.isInverting=_.isInverting,M.tintA=_.tintA,M.through=m,w=!0);break}}if(v<0){let T=oy+.001;for(let F=0;F<Ct;F++){const S=tt[F];if(!S.active||S.seenSerial===l||S.isDark>0!=_.isDark>0)continue;const D=Math.hypot(_.cx-S.cx,_.cy-S.cy);D<=T&&(T=D,v=F)}if(v<0){for(let S=0;S<Ct;S++)if(!tt[S].active){v=S;break}if(v<0){let S=1/0;for(let D=0;D<Ct;D++)tt[D].seenSerial!==l&&tt[D].seenSerial<S&&(S=tt[D].seenSerial,v=D);v<0&&(v=0)}x=1;const F=tt[v];F.active=!0,F.isDark=_.isDark,F.isInverting=_.isInverting,F.through=m,F.tintA=_.tintA,F.lastBd=null,F.settleLeft=0,F.updatedSerial=0}else(tt[v].isDark!==_.isDark||tt[v].isInverting!==_.isInverting||Math.abs(tt[v].tintA-_.tintA)>.002||tt[v].through!==m)&&(tt[v].isDark=_.isDark,tt[v].isInverting=_.isInverting,tt[v].through=m,tt[v].tintA=_.tintA,w=!0);const M=tt[v];M.cx=_.cx,M.cy=_.cy,M.hx=_.hx,M.hy=_.hy,M.seenSerial=l}const E=tt[v];if(!x&&!w&&E.updatedSerial===l)continue;const y=c&&E.lastKey?c!==E.lastKey:E.lastBd!==a,A=i||w||!s&&y;E.lastKey=c,(x||A||E.settleLeft>0)&&(x||E.tintA>=.88?E.settleLeft=0:A?E.settleLeft=ay:E.settleLeft=Math.max(0,E.settleLeft-o),E.lastBd=a,E.updatedSerial=l,h.push({sid:v,isNew:x,isDark:E.isDark,isInverting:E.isInverting,through:E.through,tintA:E.tintA,cx:E.cx,cy:E.cy,hx:E.hx,hy:E.hy}))}return h}function E1(e,t,r,i,a){let o=a?0:Fn;if(kr>=0&&e<t){const l=e*P;if(Math.round(f[l+5])===6){const s=f[l+23]>0,c=s?e+1:t;for(let u=e;u<c;u++){const d=u*P;if(Math.round(f[d+5])!==6||!s&&f[d+23]>0)continue;const p=f[d+7]<=.1&&f[d+11]<.12;if(f[d+14]>=-.5||p)continue;const g=.2126*f[d+8]+.7152*f[d+9]+.0722*f[d+10],m=f[d+11]>=.05&&g<.35?f[d+11]>.42?2:1:0,h=s?(r[0]+r[2])*.5:f[d]+f[d+2]*.5,_=s?(r[1]+r[3])*.5:f[d+1]+f[d+3]*.5;let v=-1;for(let x=0;x<Ct;x++){const w=tt[x];if(w.active&&(kr===0||w.seenSerial===i)&&w.isDark>0==m>0&&Math.hypot(h-w.cx,_-w.cy)<=2){v=x;break}}if(v>=0){for(let x=0;x<Ct;x++)o&1<<x&&tt[x].active&&Math.hypot(h-tt[x].cx,_-tt[x].cy)<=2&&(o&=~(1<<x));o|=1<<v}}}}return o!==Fn?(Fn=o,!0):!1}function my(e,t){if(!e.length||!vt||!V_())return;dy();const r=vl,i=1-r,a=e.some(l=>l.isDark>0);n.disable(n.BLEND),n.disable(n.SCISSOR_TEST);let o=!1;if(a&&Y_()){py(),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Fe),n.bindFramebuffer(n.FRAMEBUFFER,bl),n.viewport(0,0,o0,Ct),n.enable(n.SCISSOR_TEST),Wt(Ii),_t=Ii,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,vt),n.uniform1i(Ma.u_bd,0),n.uniform4fv(Ma.u_map,jt),n.uniform4fv(Ma.u_uvc,Tt);for(const l of e)l.isDark<=0||(n.scissor(0,l.sid,o0,1),n.uniform4f(Ma.u_box,l.cx,l.cy,l.hx,l.hy),n.drawArrays(n.TRIANGLES,0,3));n.disable(n.SCISSOR_TEST),o=!0}n.bindFramebuffer(n.READ_FRAMEBUFFER,Fa[r]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fa[i]),n.blitFramebuffer(0,0,Ct,1,0,0,Ct,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,Fa[i]),n.viewport(0,0,Ct,1),n.enable(n.SCISSOR_TEST),Wt(Ni),_t=Ni,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,vt),n.uniform1i(Mn.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Sa[r]),n.uniform1i(Mn.u_prev,1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,o&&ka?ka:Fe),n.uniform1i(Mn.u_peak,2),n.uniform4fv(Mn.u_map,jt),n.uniform4fv(Mn.u_uvc,Tt);for(const l of e)n.scissor(l.sid,0,1,1),n.uniform4f(Mn.u_box,l.cx,l.cy,l.hx,l.hy),n.uniform4f(Mn.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),n.drawArrays(n.TRIANGLES,0,3);n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Fe),n.activeTexture(n.TEXTURE0),vl=i}function um(){if(ot>=0)return 1/60;const e=performance.now()/1e3,t=Us>0?Math.min(Math.max(e-Us,0),.1):1/60;return Us=e,t}function s0(e){if(vo||ot>=0||Dr)return;vo=(e===0?requestAnimationFrame:r=>ae[e]&&!ae[e].closed?ae[e].win.requestAnimationFrame(r):0)(()=>{pe(e,()=>{if(vo=0,!(W||!Da&&!ad()||La<=0)&&!(tr||Gt)){if(e===0?En:ae[e]?.pending){s0(e);return}or=!0,pt=!1,$t=[],bt()?Ee.backend.presentFromCache():Ah(!0)}})})}function dm(e,t){let r=!1;for(let i=0;i<Ct;i++){const a=tt[i];if(a.active){if(e&&a.seenSerial!==t){a.active=!1,a.settleLeft=0,a.lastBd=null;continue}a.settleLeft>0&&(r=!0)}}fy(e,t)&&(r=!0),Da=r,r&&s0(Q)}function c0(){for(const e of Pt)e.valid=!1,e.refs=null;if(Ie&&Ie.glassSlots)for(let e=0;e<Ie.glassSlots.length;e++)Ie.glassSlots[e].valid=!1,Ie.glassSlots[e].refs=null}function wl(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let i=0;i<e.picked;i++)if(r[i*P+20]===t)return!0;return!1}function kn(e){const t=Math.fround(e);for(let r=0;r<xn;r++)wl(Pt[r],t)&&(Pt[r].valid=!1,Pt[r].refs=null);if(Ie&&Ie.glassSlots)for(let r=0;r<Ie.glassSlots.length;r++)wl(Ie.glassSlots[r],t)&&(Ie.glassSlots[r].valid=!1,Ie.glassSlots[r].refs=null);if(zt)for(let r=0;r<Ze;r++){const i=ae[r];if(!(!i||r===Q)){if(i.glassSlots)for(let a=0;a<xn;a++)wl(i.glassSlots[a],t)&&(i.glassSlots[a].valid=!1,i.glassSlots[a].refs=null);if(i.wgpuWin&&i.wgpuWin.glassSlots)for(let a=0;a<i.wgpuWin.glassSlots.length;a++)wl(i.wgpuWin.glassSlots[a],t)&&(i.wgpuWin.glassSlots[a].valid=!1,i.wgpuWin.glassSlots[a].refs=null)}}}function Ks(e=!1){Te=null,ya=0,Ea=0,vt=null,Lt=null,ni=0,ii=0,_l=0,xl=0,go=0,_o=0,xo=0,Rn=[null,null,null,null],$r=[null,null,null,null],Rf=0,Af=0,Ne=null,ai=0,oi=0,Fr=null;for(let t=0;t<xn;t++){const r=Pt[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}Sa=[null,null],Fa=[null,null],ka=null,bl=null,vl=0,c0(),uy(),e||(fe.tex=[null,null],fe.fb=[null,null],fe.cur=0,ly(),cn=!1)}function T1(e=!1){if(Te&&n)for(const t of Te)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(Lt&&n)for(const t of Lt)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(Fr=null,Ne&&n)for(const t of Ne)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(n){for(let t=0;t<i0;t++)Rn[t]&&n.deleteTexture(Rn[t]),$r[t]&&n.deleteFramebuffer($r[t]);for(let t=0;t<xn;t++){const r=Pt[t];r.bt&&(n.deleteFramebuffer(r.bfb),n.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)Fa[t]&&n.deleteFramebuffer(Fa[t]),Sa[t]&&n.deleteTexture(Sa[t]),!e&&fe.fb[t]&&n.deleteFramebuffer(fe.fb[t]),!e&&fe.tex[t]&&n.deleteTexture(fe.tex[t]);bl&&n.deleteFramebuffer(bl),ka&&n.deleteTexture(ka)}Ks(e)}function f0(){if(bo++,wo){if(We&&We.items!==Up&&(We.items=Up,We.cursor=0),qs=0,n)for(let e=0;e<xn;e++){const t=Pt[e];t.bt&&bo-t.lastFrame>=am&&(n.deleteFramebuffer(t.bfb),n.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else qs<am&&++qs===am&&(Te||Pt.some(e=>e.bt))&&T1();if(wo=!1,Q===0&&Ao.size>0&&n&&!(n.isContextLost&&n.isContextLost()))for(const e of Ao)(!e.flip||bo-e.flip.lastFrame>=cE)&&Ia(e)}function hy(){for(let e=0;e<Ze;e++){const t=ae[e];!t||e!==0&&t.closed||pe(e,()=>{T1(e===0&&Je&&Gt&&cn),qs=0,Ae&&n&&(n.deleteTexture(Ae.t),n.deleteFramebuffer(Ae.fb)),ut&&n&&(n.deleteTexture(ut.t),n.deleteFramebuffer(ut.fb)),Ae=null,ut=null,dt=!1,Qr=!1})}Ur.length>P*8192&&(Ur=new Float32Array(0)),An.length>4096&&(An=new Int32Array(256)),qe.kind.length>16384&&ky(),f.length>P*8192&&!(Q===0&&Je&&Gt)&&(f=new Float32Array(P*4096))}function pm(){Je&&(Sr(Je),pe(0,()=>{bf(),Rr=0,ha=!1}))}function mm(){pe(0,()=>{Rr>0&&(ha=!0)})}function hm(){!Je||ks()||pe(0,()=>{!Gt||!cn||!n||n.isContextLost()||(Je.fence&&(Je.started=performance.now()),n1(0,wn))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)mm(),pm(),hy();else{hm();for(const e of ke.values())zl(e)&&e.doc===document&&e.videoDirty&&nu(e)}}),document.addEventListener("freeze",()=>{_p=!0,mm(),pm()}),document.addEventListener("resume",()=>{_p=!1,hm()}),window.addEventListener("pagehide",e=>{if(sf=!0,!e.persisted)for(const t of Ve.values())xc(t);mm(),pm(),Je&&!e.persisted&&pe(0,()=>vf(so))}),window.addEventListener("pageshow",()=>{sf=!1,hm()});function R1(e,t){if(!(Te&&ya>=e&&Ea>=t)){if(Te)for(const r of Te)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);ya=Math.min(Math.max(Qn(),e),Math.max(512,Math.ceil(Math.max(e,ya)/256)*256)),Ea=Math.min(Math.max(Jn(),t),Math.max(512,Math.ceil(Math.max(t,Ea)/256)*256)),Te=[];for(let r=0;r<4;r++)Te.push(li(r===0?n.RGBA8:n.RGB10_A2,ya+(1<<r)-1>>r,Ea+(1<<r)-1>>r));Te.push(li(n.RGB10_A2,ya,Ea));for(let r=1;r<4;r++)Te.push(li(n.RGB10_A2,Te[r].w,Te[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function Lf(e){return e>0?Te[4+e]:Te[4]}function gy(e,t){return!e||e.fb==null||!n||typeof n.invalidateFramebuffer!="function"||e_()?!1:t?!!(Ne&&Ne.includes(e)):!!(Te&&e!==Te[0]&&Te.includes(e))}function A1(e,t){if(Lt&&ni>=e&&ii>=t)return;if(Lt)for(const l of Lt)n.deleteTexture(l.t),n.deleteFramebuffer(l.fb);const r=Math.max(Qn(),2048),i=Math.max(Jn(),2048),a=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(i,t+255&-256));ni=Math.max(a,ni),ii=Math.max(o,ii),Lt=[li(n.RGBA8,ni,ii),li(n.RGBA8,ni+1>>1,ii+1>>1),li(n.RGBA8,ni+3>>2,ii+3>>2),li(n.RGBA8,ni,ii)],n.bindFramebuffer(n.FRAMEBUFFER,null)}function at(e,t,r,i,a,o,l,s,c,u,d=!1,p=null,g=0,m=0){const h=zp(l);if(!h)return!1;_t!==h.p&&(_t=h.p,Wt(h.p));const _=h.u;return n.bindFramebuffer(n.FRAMEBUFFER,i.fb),gy(i,d)&&n.invalidateFramebuffer(n.FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),d&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),n.viewport(0,0,a,o),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,e.t),_.u_a&&n.uniform4f(_.u_a,1/e.w,1/e.h,l,s),_.u_b&&(l===1||l===8?n.uniform4f(_.u_b,(g+t-.5)/e.w,(m+r-.5)/e.h,g/e.w,m/e.h):n.uniform4f(_.u_b,(t-.5)/e.w,(r-.5)/e.h,c,u)),p&&_.u_c&&n.uniform4fv(_.u_c,p),n.drawArrays(n.TRIANGLES,0,3),!0}function Pf(){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0)}let Ae=null,ut=null,dt=!1,lt=null,Cf=-1,Uf=-1,Dr=!1,$t=[],pt=!1,or=!1,si=!1,Lr=!1,je=!1,Qr=!1,yl=0,El=0,Hs=0,Vs=0,Tl=0,Rl=0;const le=[0,0,0,0];let vr=0;function gm(e=!1){if(Ie&&(Ie.cvOk=!1,Ie.swapOk=!1),e)for(const t of Object.values(ae))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function M1(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==vr&&(vr=t,yt++,dt=!1,gm(!1))}function S1(e,t,r,i){or=!0,r<0||i<0?pt=!0:r>0&&i>0&&$t.push([e,t,r,i])}function F1(e,t,r,i,a,o){const l=a|0,s=o|0;if(!(l===0&&s===0)){if(or=!0,Qr){pt=!0,Qr=!1;return}Qr=!0,yl=e,El=t,Hs=r,Vs=i,Tl=l,Rl=s}}function _y(){const e=J.width,t=J.height,r=e*4,i=new Uint8Array(r*t),a=new Uint8Array(r*t);n.readPixels(0,0,e,t,n.RGBA,n.UNSIGNED_BYTE,i);for(let o=0;o<t;o++)a.set(i.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:a}}const xy=["getError","checkFramebufferStatus","getProgramParameter","getShaderParameter","getProgramInfoLog","getShaderInfoLog","getUniformLocation","getAttribLocation","getActiveUniform","getUniformBlockIndex","getParameter","getExtension","readPixels","getBufferSubData","clientWaitSync","finish"],ci={calls:0,ms:0,open:0,started:0},Ys=new Float64Array(5),u0=new WeakSet;function d0(e,t,r){const i=e[t];if(typeof i=="function")try{e[t]=r(i)}catch{}}const k1=e=>function(...t){const r=performance.now();try{return e.apply(this,t)}finally{ci.calls++,ci.ms+=performance.now()-r}};function by(e){if(!u0.has(e)){u0.add(e);for(const t of xy)d0(e,t,r=>{const i=k1(r);return t==="getProgramParameter"?function(a,o){return o===37297?r.call(this,a,o):i.call(this,a,o)}:t==="readPixels"?function(...a){return(typeof a[6]=="number"?r:i).apply(this,a)}:i});d0(e,"linkProgram",t=>function(r){return ci.started++,t.call(this,r)})}}function vy(e){if(!(!e||u0.has(e))){u0.add(e),d0(e,"createRenderPipeline",t=>{const r=k1(t);return function(i){return ci.started++,r.call(this,i)}});for(const t of["createRenderPipelineAsync","createComputePipelineAsync"])d0(e,t,r=>function(i){const a=r.call(this,i);ci.started++,ci.open++;const o=()=>{ci.open--};return Promise.resolve(a).then(o,o),a})}}const Al=e=>{if(!e||e.done||e.prepared||e.ready)return 0;try{return Vp(e)?0:1}catch{return 0}};b.gpuWaits=()=>{const e=Z==="webgl2"?1:Z==="webgpu"?2:0;if(!e)return null;let t=ci.open;if(e===1){t=Al(bn)+Al(vn)+Al(Kr)+Al(Hr)+Al(fe&&fe.pending);for(let r=0;r<Dt.length;r++)t+=Al(Dt[r]);for(let r=0;r<nn.length;r++)t+=Al(nn[r])}return Ys[0]=e,Ys[1]=ci.calls,Ys[2]=ci.ms,Ys[3]=t,Ys[4]=ci.started,Ys};const _m=new WeakMap;function D1(){const e=n.getExtension("WEBGL_debug_renderer_info");return e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)}function wy(){return!Nf()&&_m.get(n)||D1()}function yy(e){return e===11?Xc:e!==10||(jo=n.getExtension("WEBGL_lose_context"),!jo)?!1:(Xc=!1,jo.loseContext(),!0)}function Nf(){return!n||typeof n.isContextLost=="function"&&n.isContextLost()}const p0={kind:"webgl2",info:wy,readCanvasRgba:_y,drive:yy,present:JE,canPresentQuiet:Db,renderDirty:S1,renderScrollShift:F1,glassLightAngle:M1,isLost:Nf};let mt=p0;b.backendKind=()=>Z,b.backendInfo=()=>{let e="";if(Z==="webgpu"||Z==="webgl2"&&n)try{e=String(mt.info()??"")}catch{e=""}return{backend:Z,requested:Su(),fallbackReason:ze,renderer:e}},b.glassLightAngle=e=>mt.glassLightAngle(e),b.renderDirty=(e,t,r,i)=>mt.renderDirty(e,t,r,i),b.renderScrollShift=(e,t,r,i,a,o)=>mt.renderScrollShift(e,t,r,i,a,o);function L1(e,t,r){const i=or,a=pt,o=$t;if(or=!1,pt=!1,$t=[],!i||a||!e||si)return null;const l=J.width,s=J.height,c=[];for(let u=0;u<o.length;u++){const[d,p,g,m]=o[u];if(d*he>=l||p*he>=s||(d+g)*he<=0||(p+m)*he<=0)continue;const h=Math.max(0,Math.floor(d*he)-1),_=Math.max(0,Math.floor(p*he)-1),v=Math.min(l,Math.ceil((d+g)*he)+1),x=Math.min(s,Math.ceil((p+m)*he)+1);v>h&&x>_&&(c.push([h,s-x,v-h,x-_]),t&&u>=r&&t.push([h,s-x,v,s-_]))}return c}function m0(e,t,r,i){let a,o;try{if(a=n.createTexture(),!a)return null;if(n.bindTexture(n.TEXTURE_2D,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,e,t,r),o=n.createFramebuffer(),o&&(n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0),!i||n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE))return{t:a,fb:o,w:t,h:r}}catch(l){if(!i)throw l}return o&&n.deleteFramebuffer(o),a&&n.deleteTexture(a),null}function Ey(e=!1){const t=J.width,r=J.height;if(Ae&&Ae.w===t&&Ae.h===r||(Ae&&(n.deleteTexture(Ae.t),n.deleteFramebuffer(Ae.fb)),ut&&(n.deleteTexture(ut.t),n.deleteFramebuffer(ut.fb),ut=null),Ae=null,dt=!1,!(t>0&&r>0)))return;const i=Q===0&&Je;if(i&&i.failedCanvas){if(i.failedCanvas.w===t&&i.failedCanvas.h===r)return;i.failedCanvas=null}Ae=m0(n.RGBA8,t,r,e),e&&!Ae&&(i.failedCanvas={w:t,h:r})}function P1(){const e=J.width,t=J.height;ut&&ut.w===e&&ut.h===t||(ut&&(n.deleteTexture(ut.t),n.deleteFramebuffer(ut.fb)),ut=null,e>0&&t>0&&(ut=m0(n.RGBA8,e,t,!0)))}function h0(){return!(gr>0)||!(Yt>0)||!(he>0)||Math.abs(gr*he-J.width)>=.5||Math.abs(Yt*he-J.height)>=.5}function If(e,t,r,i,a,o,l){let s=!0;for(;s&&r>e&&i>t;){s=!1;for(let c=0;c<l.length&&r>e&&i>t;c++){const u=l[c];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],s=!0),u[3]>=i&&u[1]<i&&(i=u[1],s=!0)),i>t&&u[1]<=t&&u[3]>=i&&(u[0]<=e&&u[2]>e&&(e=u[2],s=!0),u[2]>=r&&u[0]<r&&(r=u[0],s=!0))}}r>e&&i>t&&n.blitFramebuffer(e+a,t+o,r+a,i+o,e,t,r,i,n.COLOR_BUFFER_BIT,n.NEAREST)}const Ty=3,Ry=8,Ay=32;function C1(e,t,r){if(!t)return e&&{...e,parts:U1(e.parts.concat(r))};const i=J.width,a=J.height,o=Math.max(0,Math.ceil(yl*he-1e-6)),l=Math.min(i,Math.floor((yl+Hs)*he+1e-6)),s=a-Math.max(0,Math.ceil(El*he-1e-6)),c=a-Math.min(a,Math.floor((El+Vs)*he+1e-6)),u=Tl,d=-Rl;if(!e)return{bx0:o,by0Gl:c,bx1:l,by1Gl:s,dx:u,dy:d,parts:r,spent:0};const p=N1(r);if(e.bx0!==o||e.bx1!==l||e.by0Gl!==c||e.by1Gl!==s)return null;const g=[],m=(_,v,x,w)=>{x>_&&w>v&&g.push([_,v,x-_,w-v])};for(const[_,v,x,w]of e.parts){const E=_+x,y=v+w,A=Math.max(_,o),T=Math.max(v,c),M=Math.min(E,l),F=Math.min(y,s);if(M<=A||F<=T){m(_,v,E,y);continue}m(Math.max(o,A+u),Math.max(c,T+d),Math.min(l,M+u),Math.min(s,F+d)),m(_,v,E,T),m(_,F,E,y),m(_,T,A,F),m(M,T,E,F)}const h=U1(g.concat(r));return{bx0:o,by0Gl:c,bx1:l,by1Gl:s,dx:e.dx+u,dy:e.dy+d,parts:h,spent:e.spent+Ty*Math.max(0,N1(h)-p)}}function U1(e){if(e.length>Ay)return e;for(let t=0;t<e.length;t++)for(let r=t+1;r<e.length;r++){const i=e[t],a=e[r],o=Math.min(i[0],a[0]),l=Math.min(i[1],a[1]),s=Math.max(i[0]+i[2],a[0]+a[2])-o,c=Math.max(i[1]+i[3],a[1]+a[3])-l;if(!(s*c>i[2]*i[3]+a[2]*a[3]+4096)){e[t]=[o,l,s,c],e.splice(r,1),t=-1;break}}return e}const N1=e=>e.reduce((t,r)=>t+r[2]*r[3],0);function I1(e,t){return t.length<=Ry&&e.spent<=J.width*J.height&&zn===null&&!Dr&&ot<0}function My(e,t,r,i){const a=J.width,o=J.height;if(!(a>0&&o>0)||h0())return!1;const{bx0:l,by0Gl:s,bx1:c,by1Gl:u,dx:d,dy:p}=i,g=c-l,m=u-s;if(g<=0||m<=0||Math.abs(d)>=g||Math.abs(p)>=m)return!1;const h=[];for(let E=0;E<r.length;E++){const y=r[E],A=Math.max(0,y[0]),T=Math.max(0,y[1]),M=Math.min(a,y[0]+y[2]),F=Math.min(o,y[1]+y[3]);M>A&&F>T&&h.push([A,T,M,F])}n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,e),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t),s>0&&If(0,0,a,s,0,0,h),u<o&&If(0,u,a,o,0,0,h),l>0&&If(0,s,l,u,0,0,h),c<a&&If(c,s,a,u,0,0,h);const _=Math.max(l,l+d),v=Math.min(c,c+d),x=Math.max(s,s+p),w=Math.min(u,u+p);return v>_&&w>x&&If(_,x,v,w,-d,-p,h),n.bindFramebuffer(n.FRAMEBUFFER,t),!0}function Ml(e,t,r,i=null,a=!1,o=a0){const l=e*P,s=Math.round(f[l+5]),c=Si(),u=j_(l,s,c),{isContained:d,isProgressive:p,blur:g,dualW:m,isDual:h,dualWsp:_,sp:v,k:x,sg:w}=u,E=s===6&&f[l+23]>0,y=s===6&&!E,A=s===6&&Math.abs(f[l+7])<.01&&f[l+11]>.005&&f[l+11]<.31?2.2:1;let T=d||p?0:3*g+(s===6?f[l+21]*A*(1+Math.abs(f[l+22]))+Math.max(f[l+23],0):0)+2,M=1e9,F=1e9,S=-1e9,D=-1e9,C=0;a||(g1.fill(0),_1.fill(0));const H=g1,L=_1;for(let ve=e;ve<t;ve++){const U=ve*P;let ee=Math.max(f[U],f[U+16]),oe=Math.max(f[U+1],f[U+17]),ge=Math.min(f[U]+f[U+2],f[U+18]),Re=Math.min(f[U+1]+f[U+3],f[U+19]);if(s===6){const me=Math.max(y?f[U+23]:f[l+23],0)+(y&&f[U+23]<=-2.5?13:y&&f[U+23]<-.5?8:0);if(ee=f[U]-me,oe=f[U+1]-me,ge=f[U]+f[U+2]+me,Re=f[U+1]+f[U+3]+me,!a&&E&&C<8){for(let Se=0;Se<4;Se++)H[C*4+Se]=f[U+Se];if(Math.max(Math.abs(f[U+36]),Math.abs(f[U+37]),Math.abs(f[U+38]),Math.abs(f[U+39]))>0)for(let Se=0;Se<4;Se++)L[C*4+Se]=f[U+36+Se];else for(let Se=0;Se<4;Se++)L[C*4+Se]=f[U+4];C++}if(y){const Se=3*g+f[U+21]*A*(1+Math.abs(f[U+22]))+Math.max(f[U+23],0)+2;Se>T&&(T=Se)}}else if(s===5&&f[U+21]===0&&f[U+22]===0&&f[U+23]<-.5){const me=f[U+23]<=-2.5?13:8;ee=Math.max(f[U]-me,f[U+16]),oe=Math.max(f[U+1]-me,f[U+17]),ge=Math.min(f[U]+f[U+2]+me,f[U+18]),Re=Math.min(f[U+1]+f[U+3]+me,f[U+19])}M=Math.min(M,ee),F=Math.min(F,oe),S=Math.max(S,ge),D=Math.max(D,Re)}const N=js(r),B=(s===5||y)&&f[l+20]<0?N.tidAt.get(f[l+20]):null;for(let ve=0;B&&ve<B.length;ve++){const U=B[ve];if(U<t)continue;const ee=U*P;if(y){const oe=Math.max(f[ee+23],0)+(f[ee+23]<=-2.5?13:f[ee+23]<-.5?8:0);M=Math.min(M,f[ee]-oe),F=Math.min(F,f[ee+1]-oe),S=Math.max(S,f[ee]+f[ee+2]+oe),D=Math.max(D,f[ee+1]+f[ee+3]+oe);{const ge=3*g+f[ee+21]*A*(1+Math.abs(f[ee+22]))+Math.max(f[ee+23],0)+2;ge>T&&(T=ge)}}else{const oe=f[ee+21]===0&&f[ee+22]===0&&f[ee+23]<-.5?f[ee+23]<=-2.5?13:8:0;M=Math.min(M,Math.max(f[ee]-oe,f[ee+16])),F=Math.min(F,Math.max(f[ee+1]-oe,f[ee+17])),S=Math.max(S,Math.min(f[ee]+f[ee+2]+oe,f[ee+18])),D=Math.max(D,Math.min(f[ee+1]+f[ee+3]+oe,f[ee+19]))}}let K=M,z=F,q=S,X=D;p&&([K,z,q,X]=Yw(l,g,[K,z,q,X]));for(let ve=t;ve<r;){const U=ve*P,ee=Math.round(f[U+5]);if(ee===8){let oe=Math.round(f[U+12]);oe<0&&(oe=0),ve+1+oe>r&&(oe=r-ve-1),ve+=1+oe;continue}if((ee===5||ee===6)&&f[U+20]<0&&f[U+20]!==f[l+20])break;if((ee===2||ee===7||ee===10||ee===11||ee===18)&&f[U+23]<0&&(!i||i[ve]>=0)){let oe,ge,Re,me;ee===2||ee===7?[oe,ge,Re,me]=ds(f,U):ee===10?(oe=f[U]+f[U+2]*.5,ge=f[U+1]+f[U+3]*.5,Re=me=Math.max(-f[U+23]*.5,1)):(oe=f[U]+f[U+2]*.5+f[U+6],ge=f[U+1]+f[U+3]*.5+f[U+7],Re=me=Math.max(-f[U+23]*.5,1)),K=Math.min(K,oe-Re),z=Math.min(z,ge-me),q=Math.max(q,oe+Re),X=Math.max(X,ge+me)}ve++}const V=Qn(),$=Jn(),se=Math.max(0,Math.floor((K-T)*c)),re=Math.min(V,Math.ceil((q+T)*c)),ue=Math.max(0,$-Math.ceil((X+T)*c)),_e=Math.min($,$-Math.floor((z-T)*c));if(re<=se||_e<=ue||S<=M||D<=F)return null;if(a)return{px0:se,pb0:ue,w:re-se,h:_e-ue,top:$};if(je&&(re<=le[0]||le[0]+le[2]<=se||_e<=le[1]||le[1]+le[3]<=ue))return null;const xe=re-se,te=_e-ue,G=(d||p)&&(f[l+4]!==0||[24,25,26,27,44,45,46,47].some(ve=>f[l+ve]>0));let j=null;if(G){j=iy,j.set([se/c,($-ue)/c,1/c,-1/c],0),j.set([f[l],f[l+1],f[l]+f[l+2],f[l+1]+f[l+3]],4),p&&(j[4]=Math.min(j[4],K),j[5]=Math.min(j[5],z),j[6]=Math.max(j[6],q),j[7]=Math.max(j[7],X));for(let ve=0;ve<4;ve++)j[8+ve]=f[l+36+ve],j[12+ve]=f[l+(f[l+24]>0||f[l+25]>0||f[l+26]>0||f[l+27]>0?60:16)+ve],j[16+ve]=f[l+24+ve],j[20+ve]=f[l+28+ve],j[24+ve]=f[l+40+ve],j[28+ve]=f[l+44+ve],j[32+ve]=f[l+48+ve]}const ce=p?[f[l+52],f[l+53],f[l+54],f[l+55]]:null,de=p?[f[l+56],f[l+57],f[l+58],f[l+59]]:null;let De=0,nt=0,Oe=xe,it=te;if(p){let ve=Math.floor(M*c)-se-2,U=$-Math.ceil(D*c)-ue-2,ee=Math.ceil(S*c)-se+2,oe=$-Math.floor(F*c)-ue+2;ve<0&&(ve=0),U<0&&(U=0),ee>xe&&(ee=xe),oe>te&&(oe=te),ee<=ve&&(ve=0,ee=xe),oe<=U&&(U=0,oe=te),De=ve,nt=U,Oe=ee-ve,it=oe-U}let xt=(s===6||p)&&o;if(s===6||p){const ve=K-T,U=z-T,ee=q+T,oe=X+T;for(let ge=0;ge<N.holesN;ge++){const Re=N.holes[ge];if(Re>=e)break;if(N.kind[Re]!==9)continue;const me=Re*P,Se=Math.max(f[me],f[me+16]),Ge=Math.max(f[me+1],f[me+17]),Le=Math.min(f[me]+f[me+2],f[me+18]),R=Math.min(f[me+1]+f[me+3],f[me+19]);if(Se<Le&&Ge<R&&Se<ee&&ve<Le&&Ge<oe&&U<R){xt=!0;break}}}return{px0:se,pb0:ue,w:xe,h:te,top:$,k:x,contained:G,progressive:p,dualScale:h,dualW:m,dualWsp:_,n:C,through:xt,sg:w,sp:v,fade:ce,fadex:de,visX:De,visY:nt,visW:Oe,visH:it,gb:[M-2,F-2,S+2,D+2],shape:H,rad:L,edge:j}}function g0(e,t){let r=Math.round(f[e*P+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function xm(e){return e===8||e===14||e===15}function bm(e,t){if(e[0]>=t[2]||t[0]>=e[2]||e[1]>=t[3]||t[1]>=e[3])return!1;const r=Math.max(e[2],t[2])-Math.min(e[0],t[0]),i=Math.max(e[3],t[3])-Math.min(e[1],t[1]);return r*i<=1.5*((e[2]-e[0])*(e[3]-e[1])+(t[2]-t[0])*(t[3]-t[1]))}function B1(e){for(const t of e)for(const r of e)if(!((t[2]-t[0])*(t[3]-t[1])>=(r[2]-r[0])*(r[3]-r[1])||bm(t,r)))for(let i=0;i<2;i++){const a=1-i;r[a]>t[a]||r[a+2]<t[a+2]||(r[i]<=t[i]&&t[i]<r[i+2]&&r[i+2]<t[i+2]&&(t[i]=r[i+2]),t[i]<r[i]&&r[i]<t[i+2]&&t[i+2]<=r[i+2]&&(t[i+2]=r[i]))}}function vm(e,t,r,i,a=null,o=null,l=null){if(!e||!e.length||t<=0)return;const s=Qn(),c=Jn(),u=[],d=je;je=!1,Pr.clear();const p=new Set;let g=t,m=0,h=0;for(;g>0&&Math.round(f[(g-1)*P+5])===12;)g--;for(let v=0;v<g;){const x=Math.round(f[v*P+5]),w=f[v*P+20]|0;if(x===12){v++;continue}if(xm(x)&&(h=0),x===8){v+=1+g0(v,g);continue}if(x===14||x===15){x===14?m++:m&&m--,v++;continue}if(w>=0||w===h){v++;continue}const E=f[v*P+20];p.has(E)?Pr.set(E,null):p.add(E);let y=v+1;for(;y<g&&(f[y*P+20]|0)===w&&Math.round(f[y*P+5])===x;)y++;h=w;const A=Ml(v,y,t,r,!0);if(A){a&&!m&&(x===5||x===6)&&a.set(v,{end:y,m:A});const T=[Math.max(0,A.px0-1),Math.max(0,A.pb0-1),Math.min(s,A.px0+A.w+1),Math.min(c,A.pb0+A.h+1)],M=i&&!m&&(x===5||x===6)&&!o?.some(F=>T[0]<F[2]&&T[2]>F[0]&&T[1]<F[3]&&T[3]>F[1]);u.push({start:v,end:y,box:T,probe:M,hit:!1})}v=y}for(const v of e)v[2]+=v[0],v[3]+=v[1];let _;do{_=!1;for(let v=0;v<2;v++){v===1&&B1(e);for(const x of e)for(const w of u){const E=w.box;if(!(x[0]>=E[2]||x[2]<=E[0]||x[1]>=E[3]||x[3]<=E[1])){if(w.probe){w.probe=!1;const y=Ml(w.start,w.end,t,r),A=Em(w.start,t,g,y,r)&&(l?l(y,i,w.start):V1(y,i,w.start));A&&(l?A.tex:A.bt)&&(kl.has(A)||kl.size<xn-j1-1)?(kl.add(A),Of.set(w.start,A),Gf(w.start,A),w.hit=!0):Gf(w.start,null)}w.hit||x[0]<=E[0]&&x[1]<=E[1]&&x[2]>=E[2]&&x[3]>=E[3]||v===0&&!bm(x,E)||(x[0]=Math.min(x[0],E[0]),x[1]=Math.min(x[1],E[1]),x[2]=Math.max(x[2],E[2]),x[3]=Math.max(x[3],E[3]),_=!0)}}if(v===0&&_)break}for(let v=0;v<e.length;v++){const x=e[v];for(let w=v+1;w<e.length;){const E=e[w];bm(x,E)?(x[0]=Math.min(x[0],E[0]),x[1]=Math.min(x[1],E[1]),x[2]=Math.max(x[2],E[2]),x[3]=Math.max(x[3],E[3]),e.splice(w,1),_=!0):w++}}}while(_);for(const v of e)v[2]-=v[0],v[3]-=v[1];je=d}function wm(e){const t=[e.w],r=[e.h];for(let i=1;i<=3;i++)t[i]=t[i-1]+1>>1,r[i]=r[i-1]+1>>1;return[t,r]}function O1(e){const t=e.k>0?.55:.3;return e.useRgba8Py?Ne[4]:e.progressive||e.contained&&e.k===0?Te[4]:e.dualScale&&e.sg<=t?Lf(e.k):Te[e.k]}function Sy(e,t,r,i){const[a,o]=wm(e),l=e.progressive?0:e.k,s=1<<l,c=Si();for(let u=0;u<4;u++)Ff[u]=e.gb[u];nm.set(e.shape),im.set(e.rad),kf=e.n,Ci=e.through?1:0,vt=t,jt[0]=c/s/r,jt[1]=-c/s/i,jt[2]=-e.px0/s/r,jt[3]=(e.top-e.pb0)/s/i,e.progressive?(Tt[0]=(e.visX+.5)/r,Tt[1]=(e.visY+.5)/i,Tt[2]=(e.visX+e.visW-.5)/r,Tt[3]=(e.visY+e.visH-.5)/i):(Tt[0]=.5/r,Tt[1]=.5/i,Tt[2]=(a[l]-.5)/r,Tt[3]=(o[l]-.5)/i)}function G1(e,t,r){r.fill(0);const i=-.5/(e*e);if(t){const a=Math.exp(i),o=Math.exp(4*i),l=Math.exp(9*i),s=.5+a,c=o+l,u=a/s,d=(2*o+3*l)/Math.max(c,1e-6),p=.5/(s+c);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=c*p,r[5]=s*p,r[6]=s*p,r[7]=c*p,r[17]=1}else{const a=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=a&&o<7;l+=2,o++){const s=Math.exp(l*l*i),c=Math.exp((l+1)*(l+1)*i);r[o*2]=(l*s+(l+1)*c)/(s+c),r[o*2+1]=s+c}r[16]=o}}function Fy(e){const t=e.w,r=e.h,i=e.k,a=e.contained,o=b.env("INVAR_BLUR_FUSED")!=="0"&&!(Je&&Q===0),l=!!(lt&&Ae&&lt===Ae.fb&&Ae.t&&i>=1&&!e.progressive&&!a),s=!!(e.progressive&&e.through&&!(Ne&&lt===Ne[0].fb));e.useRgba8Py=s,s?(Mf(t,r),Fr=null):R1(t,r);const c=s?Ne:Te,u=s?h1:Lf;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),l||(n.bindFramebuffer(n.READ_FRAMEBUFFER,lt),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c[0].fb),!e_()&&typeof n.invalidateFramebuffer=="function"&&n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),n.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)),Pf();const[d,p]=wm(e);if(e.dualScale){if(!at(l?Ae:Te[0],d[0],p[0],Te[1],d[1],p[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const m=(e.dualWsp>0?e.dualWsp:14)*Si()/8,h=.75*(1-1/64)/3+1/6,_=Math.sqrt(Math.max(m*m-h,0));if(i===1&&_>=Df&&o){if(!at(Te[1],d[1],p[1],Te[3],d[3],p[3],8,0,0,0))return}else for(let T=2;T<=3;T++)if(!at(Te[T-1],d[T-1],p[T-1],Te[T],d[T],p[T],1,0,0,0))return;if(_>.3){const T=Lf(3);if(!at(Te[3],d[3],p[3],T,d[3],p[3],6,_,1,0)||!at(T,d[3],p[3],Te[3],d[3],p[3],6,_,0,1))return}const v=Sf;v.fill(0);const x=1<<3-i,w=Te[3].w,E=Te[3].h;v[16]=(d[3]-.5)/w,v[17]=(p[3]-.5)/E,v[18]=1-e.dualW,v[19]=i>0?.277:0,v[20]=1/(x*w),v[21]=1/(x*E),v[22]=1/w,v[23]=1/E;const y=i>0?.55:.3,A=Lf(i);if(e.sg>y){if(!at(Te[i],d[i],p[i],A,d[i],p[i],2,e.sg,1,0))return;n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Te[3].t),at(A,d[i],p[i],Te[i],d[i],p[i],5,e.sg,0,1,!1,v)}else n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Te[3].t),at(Te[i],d[i],p[i],A,d[i],p[i],5,0,0,0,!1,v);Pf();return}if(e.progressive){if(a){if(!at(c[0],t,r,c[4],t,r,3,0,0,0,!1,e.edge))return;n.bindFramebuffer(n.READ_FRAMEBUFFER,c[4].fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c[0].fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)}let g=0;for(let _=1;_<=i;_++){const v=Wp(e.sp,_,i),x=g+.75*(1<<2*_-2),w=Math.max(v*v-x,0),E=Math.sqrt(w)/(1<<_),y=d[_]*p[_]<=x1,A=o&&E>.3&&(y?E<=om:E<=lm),T=u(_);if(A){if(!at(c[_-1],d[_-1],p[_-1],T,d[_],p[_],1,0,0,0)||(G1(E,!y,Sf),!at(T,d[_],p[_],c[_],d[_],p[_],7,E,0,0,!1,Sf)))return}else if(!at(c[_-1],d[_-1],p[_-1],c[_],d[_],p[_],1,0,0,0)||E>.3&&(!at(c[_],d[_],p[_],T,d[_],p[_],2,E,1,0)||!at(T,d[_],p[_],c[_],d[_],p[_],2,E,0,1)))return;g=Math.max(x,v*v)}const m=Si(),h=Sf;h.fill(0),h[0]=e.px0/m,h[1]=(e.top-e.pb0)/m,h[2]=1/m,h[3]=-1/m;for(let _=0;_<4;_++)h[4+_]=e.fade[_],h[8+_]=e.fadex[_];h[12]=e.sp,h[13]=i;for(let _=0;_<4;_++){const v=1<<_,x=c[_].w,w=c[_].h;h[16+_*4+0]=1/(v*x),h[16+_*4+1]=1/(v*w),h[16+_*4+2]=(d[_]-.5)/x,h[16+_*4+3]=(p[_]-.5)/w}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,c[1].t),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,c[2].t),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,c[3].t),n.enable(n.SCISSOR_TEST),n.scissor(e.visX,e.visY,e.visW,e.visH),at(c[0],t,r,c[4],t,r,4,0,0,0,!1,h),n.disable(n.SCISSOR_TEST),Pf();return}if(!(a&&!at(Te[0],t,r,Te[4],t,r,3,0,0,0,!1,e.edge))){if(i>=2&&!a&&e.sg>.3&&(i>=3||e.sg>=Df)&&o){if(!at(l?Ae:Te[0],d[0],p[0],Te[2],d[2],p[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let g=3;g<=i;g++)if(!at(Te[g-1],d[g-1],p[g-1],Te[g],d[g],p[g],1,0,0,0))return}else for(let g=1;g<=i;g++){const m=g===1&&l;if(!at(m?Ae:g===1&&a?Te[4]:Te[g-1],d[g-1],p[g-1],Te[g],d[g],p[g],1,0,0,0,!1,null,m?e.px0:0,m?e.pb0:0))return}if(e.sg>.3){const g=O1(e),m=a&&i===0?Te[0]:Lf(i);if(!at(g,d[i],p[i],m,d[i],p[i],2,e.sg,1,0))return;at(m,d[i],p[i],g,d[i],p[i],2,e.sg,0,1)}}}function ym(e,t,r,i){const a=e*P,o=Math.round(f[a+5]),l=o===17?0:f[a+32];if(l!==0&&o===6&&(f[a+23]>0||f[t*P+23]>0)){r[i]=-1/0,r[i+1]=-1/0,r[i+2]=1/0,r[i+3]=1/0;return}let s=o===2||o===14||o===15?Math.abs(f[a+7])*3+(o===2&&f[a+20]<=-2.5?14:2):1;const c=(o===0||o===5)&&f[a+21]===0&&f[a+22]===0&&f[a+23]<-.5;o===6?s=Math.max(f[a+23],f[t*P+23],0)+(f[a+23]<=-2.5?14:f[a+23]<-.5?9:2):c&&(s=f[a+23]<=-2.5?14:9),s+=1;const u=Math.min(f[a],f[a]+f[a+2])-s,d=Math.max(f[a],f[a]+f[a+2])+s,p=Math.min(f[a+1],f[a+1]+f[a+3])-s,g=Math.max(f[a+1],f[a+1]+f[a+3])+s;let m=u,h=d,_=p,v=g;if(l!==0){const x=Math.cos(l),w=Math.sin(l),E=f[a+33],y=f[a+34],A=u-E,T=d-E,M=p-y,F=g-y,S=E+x*A-w*M,D=y+w*A+x*M,C=E+x*T-w*M,H=y+w*T+x*M,L=E+x*A-w*F,N=y+w*A+x*F,B=E+x*T-w*F,K=y+w*T+x*F;m=Math.min(S,C,L,B)-1,h=Math.max(S,C,L,B)+1,_=Math.min(D,H,N,K)-1,v=Math.max(D,H,N,K)+1}if(o!==14&&o!==15&&(l===0||f[a+35]>.5)){const x=o===6&&(f[a+23]>0||f[t*P+23]>0)?t*P:a;if(f[x+16]>m&&(m=f[x+16]),f[x+17]>_&&(_=f[x+17]),f[x+18]<h&&(h=f[x+18]),f[x+19]<v&&(v=f[x+19]),(f[x+24]>0||f[x+25]>0||f[x+26]>0||f[x+27]>0)&&(f[x+60]-1>m&&(m=f[x+60]-1),f[x+61]-1>_&&(_=f[x+61]-1),f[x+62]+1<h&&(h=f[x+62]+1),f[x+63]+1<v&&(v=f[x+63]+1)),(f[x+44]>0||f[x+45]>0||f[x+46]>0||f[x+47]>0)&&(f[x+40]-1>m&&(m=f[x+40]-1),f[x+41]-1>_&&(_=f[x+41]-1),f[x+42]+1<h&&(h=f[x+42]+1),f[x+43]+1<v&&(v=f[x+43]+1)),h<=m||v<=_){r[i]=1e9,r[i+1]=1e9,r[i+2]=-1e9,r[i+3]=-1e9;return}}r[i]=m,r[i+1]=_,r[i+2]=h,r[i+3]=v}const Sl=new Float64Array(4);function X1(e,t,r){return ym(e,t,Sl,0),Sl[2]>r[0]&&Sl[0]<r[2]&&Sl[3]>r[1]&&Sl[1]<r[3]}let fn=0;const qe={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function ky(){qe.f32=null,qe.gen=-1,qe.n=-1,qe.sc=-1,qe.kind=new Int32Array(0),qe.box=new Float64Array(0),qe.wide=new Int32Array(0),qe.holes=new Int32Array(0),qe.tidAt.clear(),qe.ext.clear()}function js(e){if(qe.f32===f&&qe.gen===fn&&qe.n===e)return qe;if(qe.kind.length<e){const s=Math.max(e,qe.kind.length+(qe.kind.length>>1),256);qe.kind=new Int32Array(s),qe.box=new Float64Array(s*4),qe.wide=new Int32Array(s),qe.holes=new Int32Array(s)}const t=qe.kind,r=qe.wide,i=qe.holes,a=qe.tidAt;a.clear(),qe.ext.clear(),qe.boxed=!1;let o=0,l=0;for(let s=0;s<e;s++){const c=s*P,u=f[c+20],d=Math.round(f[c+5]);if(t[s]=d,u<0){const p=a.get(u);p?p.push(s):a.set(u,[s])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&f[c+23]>0)&&(r[o++]=s),d===9&&(i[l++]=s)}return qe.wideN=o,qe.holesN=l,qe.f32=f,qe.gen=fn,qe.n=e,qe}function Bf(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let i=0;i<e.n;i++)i>0&&f[i*P+20]!==f[(i-1)*P+20]&&(r=i),ym(i,r,t,i*4);return e.boxed=!0,t}function Fl(e,t,r){const i=t*4;return e[i+2]>r[0]&&e[i]<r[2]&&e[i+3]>r[1]&&e[i+1]<r[3]}function z1(e,t,r,i,a){(e.sc!==i||e.donorOf!==a)&&(e.ext.clear(),e.sc=i,e.donorOf=a);const o=e.ext.get(t);if(o!==void 0)return o;const s=e.tidAt.get(t)[0];let c=s+1;for(;c<r&&f[c*P+20]===t;){const p=e.kind[c];if(p===8||p===14||p===15)break;c++}const u=Ml(s,c,r,a,!0),d=u?[u.px0/i,(u.top-(u.pb0+u.h))/i,(u.px0+u.w)/i,(u.top-u.pb0)/i]:null;return e.ext.set(t,d),d}function W1(e){const t=f[e*P+20]|0,r=bt();if(t>=Ut)return!0;if(t>we){const i=He.get(t-we);if(!i||!(r?i.wgpuView&&!(Ee&&Ee.pendingMipTex&&Ee.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&Q!==0){const a=ae[Q],o=a&&a.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>It)return!0;if(t>0&&Math.round(f[e*P+5])!==9){const i=ht.get(t);if(!i||!(r?i.wgpuView&&!(Ee&&Ee.pendingMipTex&&Ee.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&Q!==0){const a=ae[Q],o=a&&a.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function Em(e,t,r,i,a=null){const o=Si(),l=Ta;l[0]=i.px0/o,l[1]=(i.top-(i.pb0+i.h))/o,l[2]=(i.px0+i.w)/o,l[3]=(i.top-i.pb0)/o;const s=js(t),c=Bf(s),u=s.kind,d=s.wide,p=[];let g=!1;for(let E=0;E<32;E++){let y=!1;const A=(E&1)===1;for(let T=A?0:s.wideN-1;A?T<s.wideN:T>=0;T+=A?1:-1){const M=d[T];if(M>=e||!Fl(c,M,l))continue;const F=M*P,S=f[F+20];if(S<0){if(p.indexOf(S)>=0)continue;if(p.length>=32)return!1;p.push(S);const D=z1(s,S,t,o,a);D&&(D[0]<l[0]&&(l[0]=D[0],y=!0),D[1]<l[1]&&(l[1]=D[1],y=!0),D[2]>l[2]&&(l[2]=D[2],y=!0),D[3]>l[3]&&(l[3]=D[3],y=!0))}else if(u[M]===8){let D=Math.round(f[F+12]);D<0&&(D=0),M+1+D>e&&(D=e-M-1);for(let C=M+1;C<=M+D;C++){const H=u[C],L=C*P;if(H===7&&f[L+23]<0){const[N,B,K,z]=ds(f,L);N-K<l[0]&&(l[0]=N-K,y=!0),B-z<l[1]&&(l[1]=B-z,y=!0),N+K>l[2]&&(l[2]=N+K,y=!0),B+z>l[3]&&(l[3]=B+z,y=!0)}else if(H===7||(H===10||H===11||H===18)&&f[L+23]>0){const N=f[L+23]+4;f[L+21]-N<l[0]&&(l[0]=f[L+21]-N,y=!0),f[L+22]-N<l[1]&&(l[1]=f[L+22]-N,y=!0),f[L+21]+N>l[2]&&(l[2]=f[L+21]+N,y=!0),f[L+22]+N>l[3]&&(l[3]=f[L+22]+N,y=!0)}}}else if(u[M]===7&&f[F+23]<0){const[D,C,H,L]=ds(f,F);D-H<l[0]&&(l[0]=D-H,y=!0),C-L<l[1]&&(l[1]=C-L,y=!0),D+H>l[2]&&(l[2]=D+H,y=!0),C+L>l[3]&&(l[3]=C+L,y=!0)}else{const D=f[F+23]+4,C=f[F+21]-D,H=f[F+22]-D,L=f[F+21]+D,N=f[F+22]+D;C<l[0]&&(l[0]=C,y=!0),H<l[1]&&(l[1]=H,y=!0),L>l[2]&&(l[2]=L,y=!0),N>l[3]&&(l[3]=N,y=!0)}}if(!y){g=!0;break}}if(!g)return!1;An.length<e&&(An=new Int32Array(Math.max(e,An.length*2)));const m=t-r;let h=0,_=!1,v=0,x=0,w=0;for(let E=0;E<e;E++){const y=u[E];if(y===8){let T=Math.round(f[E*P+12]);if(T<0&&(T=0),E+1+T>e&&(T=e-E-1),_||Fl(c,E,l))for(let M=E;M<=E+T;M++){if(W1(M))return!1;An[v++]=M,w+=P}E+=T;continue}y===14&&(h===0&&(_=Fl(c,E,l)),h++);const A=_||Fl(c,E,l);if(y===15&&h>0&&--h===0&&(_=!1),!!A){if(W1(E))return!1;An[v++]=E,w+=P}}x=Dy(x);for(let E=0;E<x;E+=2)w+=(qt[E+1]-qt[E])*P;return Ra=w,Aa=v,Cs=x,!0}function q1(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function Dy(e){if(e<=2)return e;let t=!0;for(let a=2;a<e;a+=2)if(qt[a]<=qt[a-1]){t=!1;break}if(t)return e;const r=[];for(let a=0;a<e;a+=2)r.push([qt[a],qt[a+1]]);r.sort((a,o)=>a[0]-o[0]||a[1]-o[1]);let i=0;for(const[a,o]of r)i>0&&a<=qt[i-1]?o>qt[i-1]&&(qt[i-1]=o):(qt[i++]=a,qt[i++]=o);return i}function K1(e,t,r,i){if(b.env("INVAR_GLASS_SHIFT")==="0")return null;const a=e.grab;if(!a||a.contained||t.contained||a.progressive||t.progressive||a.w!==t.w||a.h!==t.h||a.top!==t.top||a.visX!==t.visX||a.visY!==t.visY||a.visW!==t.visW||a.visH!==t.visH||a.k!==t.k||a.dualScale!==t.dualScale||a.dualW!==t.dualW||a.dualWsp!==t.dualWsp||a.n!==t.n||a.through!==t.through||a.sg!==t.sg||a.sp!==t.sp)return null;const o=r*P;if(e.gkind!==f[o+5]||e.gw!==f[o+2]||e.gh!==f[o+3])return null;const l=f[o]-e.gx,s=f[o+1]-e.gy;if(l===0&&s===0||!(i>0))return null;const c=l*i,u=-s*i,d=Math.round(c),p=Math.round(u);if(Math.abs(c-d)>1/256||Math.abs(u-p)>1/256||t.px0-a.px0!==d||t.pb0-a.pb0!==p)return null;const g=1e-4;if(Math.abs(t.gb[0]-(a.gb[0]+l))>g||Math.abs(t.gb[2]-(a.gb[2]+l))>g||Math.abs(t.gb[1]-(a.gb[1]+s))>g||Math.abs(t.gb[3]-(a.gb[3]+s))>g)return null;for(let m=0;m<t.n;m++){const h=m*4;if(Math.abs(t.shape[h]-(a.shape[h]+l))>g||Math.abs(t.shape[h+1]-(a.shape[h+1]+s))>g||t.shape[h+2]!==a.shape[h+2]||t.shape[h+3]!==a.shape[h+3])return null;for(let _=0;_<4;_++)if(t.rad[h+_]!==a.rad[h+_])return null}return[l,s]}function Ly(e){const t=Math.round(f[e+5]);if(t===7)return!0;const r=f[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(f[e+21]===0&&f[e+22]===0&&r<-.5&&r>-2.5):!1}function Py(e,t,r,i,a){if(Math.round(f[e+5])!==0||!(f[e+2]>=0&&f[e+3]>=0&&f[e+6]<=0&&f[e+11]>=1)||f[e+4]!==0||f[e+20]!==0||f[e+21]!==0||f[e+22]!==0||f[e+23]!==0||f[e+32]!==0||f[e+36]!==0||f[e+37]!==0||f[e+38]!==0||f[e+39]!==0||f[e+53]!==0||f[e+55]!==0||f[e+57]!==0||f[e+59]!==0||f[e+24]<0||f[e+25]<0||f[e+26]<0||f[e+27]<0||f[e+44]<0||f[e+45]<0||f[e+46]<0||f[e+47]<0||f[e]>t||f[e+1]>r||f[e]+f[e+2]<i||f[e+1]+f[e+3]<a||f[e+16]>t||f[e+17]>r||f[e+18]<i||f[e+19]<a)return!1;if(f[e+60]!==0||f[e+61]!==0||f[e+62]!==0||f[e+63]!==0||f[e+24]>0||f[e+25]>0||f[e+26]>0||f[e+27]>0){const s=Math.max(f[e+24],f[e+25],f[e+26],f[e+27]),c=s>0?1.75*s+1:0;if(f[e+60]>t-c||f[e+61]>r-c||f[e+62]<i+c||f[e+63]<a+c)return!1}const l=Math.max(f[e+44],f[e+45],f[e+46],f[e+47]);if(l>0){const s=1.75*l+1;if(f[e+40]>t-s||f[e+41]>r-s||f[e+42]<i+s||f[e+43]<a+s)return!1}return!0}function Tm(e,t,r,i,a,o,l,s,c,u,d,p){let m=0;if(a>=0)for(let _=0;_<4;_++){const v=f[e+a+_],x=t[r+a+_];if(v!==x)return!1;v<0&&(p=!0),v>m&&(m=v)}const h=m>0?1.75*m+1:0;for(let _=0;_<4;_++){const v=f[e+i+_],x=t[r+i+_],w=_&1?l:o;if(Math.abs(x)>=1e8){if(v!==x)return!1;continue}if(Math.abs(v-(x+w))<=1e-4)continue;if(p||v!==x)return!1;const E=_===0?s:_===1?c:_===2?u:d;if(_<2?!(v<=E-h):!(v>=E+h))return!1}return!0}function _0(e,t,r,i,a,o){const l=Math.fround(i),s=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,c=Math.fround(s*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),p=Math.fround(Math.fround(e[t+2]+s)*l),g=Math.fround(Math.fround(e[t+3]+s)*l),m=Math.max(0,Math.floor(u-c)),h=Math.max(0,Math.floor(d-c)),_=Math.min(a,Math.ceil(u+p)),v=Math.min(o,Math.ceil(d+g));return[m,h,_,v]}function H1(e,t,r,i,a,o,l,s,c,u){const p=Math.min(o.px0/s,l.px0/s,Ta[0],Ta[0]-i),g=Math.min((o.top-o.pb0-o.h)/s,(l.top-l.pb0-l.h)/s,Ta[1],Ta[1]-a),m=Math.max((o.px0+o.w)/s,(l.px0+l.w)/s,Ta[2],Ta[2]-i),h=Math.max((o.top-o.pb0)/s,(l.top-l.pb0)/s,Ta[3],Ta[3]-a),_=o.px0-l.px0,v=l.pb0-o.pb0;let x=0,w=0;for(let E=0;E<Aa;E++){const y=An[E]*P,A=f[y+20];if(t&&t[E]&&(!(A<0)||A===f[r*P+20]||Pr.get(A)!==t[E]))return!1;let T=!0;for(let B=0;B<P;B++)if(!(B===20&&t&&t[E])&&e[w+B]!==f[y+B]){T=!1;break}const M=Math.round(f[y+5]);if(M===15&&x>0&&x--,T){if(x>0||!Py(y,p,g,m,h))return!1;w+=P;continue}if(M===17)return!1;if(M===14){const B=_0(f,y,Math.abs(f[y+7]),s,c,u),K=_0(e,w,Math.abs(e[w+7]),s,c,u);if(B[0]-K[0]!==_||B[2]-K[2]!==_||B[1]-K[1]!==v||B[3]-K[3]!==v)return!1}const S=f[y+32]!==0&&f[y+35]<=.5||x>0||M===14,D=Ly(y),C=f[y+60]!==0||f[y+61]!==0||f[y+62]!==0||f[y+63]!==0,H=e[w+60]!==0||e[w+61]!==0||e[w+62]!==0||e[w+63]!==0,L=f[y+44]!==0||f[y+45]!==0||f[y+46]!==0||f[y+47]!==0,N=e[w+44]!==0||e[w+45]!==0||e[w+46]!==0||e[w+47]!==0;if(C!==H||L!==N)return!1;for(let B=0;B<P;B++){if(B===20&&t&&t[E])continue;const K=e[w+B],z=f[y+B];if(B===0){if(Math.abs(z-(K+i))>1e-4)return!1}else if(B===1){if(Math.abs(z-(K+a))>1e-4)return!1}else if(B===16){if(!Tm(y,e,w,16,-1,i,a,p,g,m,h,S))return!1}else{if(B===17||B===18||B===19)continue;if(B===40)if(L){if(!Tm(y,e,w,40,44,i,a,p,g,m,h,S))return!1}else for(let q=0;q<4;q++){const X=q&1?a:i;if(f[y+40+q]!==e[w+40+q]&&Math.abs(f[y+40+q]-(e[w+40+q]+X))>1e-4)return!1}else{if(B===41||B===42||B===43)continue;if(B===60){if(C&&!Tm(y,e,w,60,24,i,a,p,g,m,h,S))return!1}else{if(B===61||B===62||B===63)continue;if(B===33||B===34){const q=B===33?i:a;if(f[y+32]!==0){if(Math.abs(z-(K+q))>1e-4)return!1}else if(z!==K&&Math.abs(z-(K+q))>1e-4)return!1}else if(B===52||B===54||B===56||B===58){const q=B===56||B===58?i:a;if(f[y+B+1]!==0||e[w+B+1]!==0){if(Math.abs(z-(K+q))>1e-4)return!1}else if(z!==K)return!1}else if(D&&B===21){if(Math.abs(z-(K+i))>1e-4)return!1}else if(D&&B===22){if(Math.abs(z-(K+a))>1e-4)return!1}else if(z!==K)return!1}}}}M===14&&x++,w+=P}for(let E=0;E<Cs;E+=2){const y=qt[E]*P,A=qt[E+1]*P;for(let T=y;T<A;T++)if(e[w++]!==f[T])return!1}return!0}function V1(e,t,r){const i=rt?1:0;for(let a=0;a<xn;a++){const o=Pt[a];if(!o.valid||o.gamutP3!==i||o.underN!==Ra||o.picked!==Aa)continue;let l=!0;for(let s=0;s<6;s++)if(o.key[s]!==t[s]){l=!1;break}if(!(!l||!q1(o.grab,e))&&Y1(o.under,o.refs,r))return o}for(let a=0;a<xn;a++){const o=Pt[a];if(!o.valid||o.gamutP3!==i||o.underN!==Ra||o.picked!==Aa)continue;let l=!0;for(let c=0;c<6;c++)if(o.key[c]!==t[c]){l=!1;break}if(!l)continue;const s=K1(o,e,r,t[2]);if(s&&H1(o.under,o.refs,r,s[0],s[1],e,o.grab,t[2],t[0],t[1]))return o}return null}function Y1(e,t,r){let i=0;for(let a=0;a<Aa;a++){const o=An[a]*P,l=f[o+20];if(t&&t[a]){if(!(l<0)||l===f[r*P+20]||Pr.get(l)!==t[a])return!1;for(let s=0;s<P;s++)if(s!==20&&e[i+s]!==f[o+s])return!1}else for(let s=0;s<P;s++)if(e[i+s]!==f[o+s])return!1;i+=P}for(let a=0;a<Cs;a+=2){const o=qt[a]*P,l=qt[a+1]*P;for(let s=o;s<l;s++)if(e[i++]!==f[s])return!1}return!0}const j1=16;let fi=new Int32Array(0);const Pa=new Set,x0=new Set,kl=new Set,Of=new Map,$s=new Map;function Rm(e,t){return e.px0+e.w+t<=le[0]||e.px0>=le[0]+le[2]+t||e.pb0+e.h+t<=le[1]||e.pb0>=le[1]+le[3]+t}let Qs=0,Js=!1,b0=-1;function v0(e,t,r,i){if(Pa.clear(),Qs=0,e<=0)return 0;fi.length<e&&(fi=new Int32Array(e)),fi.fill(0,0,e);const a=new Map;let o=!1;for(let g=0;g<e;){const m=g*P,h=Math.round(f[m+5]);if(h===8){let v=Math.round(f[m+12]);v<0&&(v=0),g+1+v>e&&(v=e-g-1),g+=1+v;continue}const _=f[m+20]|0;_<0&&(a.set(_,(a.get(_)||0)+1),h===5&&f[m+22]<-.5&&(o=!0)),g++}if(!o)return 0;const l=[];let s=-1,c=0,u=0,d=0;const p=1/(i>0?i:1);for(let g=0;g<e;){const m=g*P,h=Math.round(f[m+5]);if(h===8){let v=Math.round(f[m+12]);v<0&&(v=0),g+1+v>e&&(v=e-g-1),g+=1+v;continue}const _=f[m+20]|0;if(_<0&&h===5&&f[m+22]<-.5&&l.length<j1&&f[m+11]<=.001&&f[m+15]>=.999&&Math.abs(f[m+6]-1)<=.001&&f[m+12]===0&&f[m+13]===0&&f[m+14]===0&&f[m+32]===0&&f[m+24]===0&&f[m+25]===0&&f[m+26]===0&&f[m+27]===0&&f[m+44]===0&&f[m+45]===0&&f[m+46]===0&&f[m+47]===0&&f[m+4]===0&&f[m+36]===0&&f[m+37]===0&&f[m+38]===0&&f[m+39]===0){const v=Math.max(f[m],f[m+16]),x=Math.max(f[m+1],f[m+17]),w=Math.min(f[m]+f[m+2],f[m+18]),E=Math.min(f[m+1]+f[m+3],f[m+19]);w>v&&E>x&&a.get(_)===1&&(l.push({idx:g,tid:_,vx0:v,vy0:x,vx1:w,vy1:E}),Pa.add(_))}if((h===5||h===6)&&_<0){let v=0;if(h===6){const x=f[m+7]<0?0:Math.abs(f[m+7]),E=f[m+7]>=-.001&&f[m+7]<=.1&&f[m+11]<.12&&f[m+11]>.01&&x<.1?1.2:x,y=Math.abs(f[m+7])<.01&&f[m+11]>.005&&f[m+11]<.31?2.2:1;v=3*E+f[m+21]*y*(1+Math.abs(f[m+22]))+Math.max(f[m+23],0)+2}_!==u?(s=g,c=h,u=_,d=v):h===6&&v>d&&(d=v)}else if((h===2||h===7||h===10||h===11||h===18)&&f[m+23]<0&&f[m+32]===0&&c===6&&l.length>0){const v=Math.max(f[m],0),x=Math.max(f[m+1],0),w=Math.min(f[m]+f[m+2],t),E=Math.min(f[m+1]+f[m+3],r);if(w>v&&E>x){let y,A,T,M;h===2||h===7?[y,A,T,M]=ds(f,m):h===10?(y=f[m]+f[m+2]*.5,A=f[m+1]+f[m+3]*.5,T=M=Math.max(-f[m+23]*.5,1)):(y=f[m]+f[m+2]*.5+f[m+6],A=f[m+1]+f[m+3]*.5+f[m+7],T=M=Math.max(-f[m+23]*.5,1));const F=[Math.max(y-.76*T-p,0),Math.max(A-.6*M-p,0),Math.min(y+.76*T+p,t),Math.min(A+.6*M+p,r)];if(F[2]>F[0]&&F[3]>F[1]){const S=Math.min(v,F[0]),D=Math.min(x,F[1]),C=Math.max(w,F[2]),H=Math.max(E,F[3]),L=[F[0]-d,F[1]-d,F[2]+d,F[3]+d];for(let N=l.length-1;N>=0;N--){const B=l[N];if(!(B.idx>=s)&&B.vx0<=S&&B.vy0<=D&&B.vx1>=C&&B.vy1>=H){let K=!1,z=B.idx+1,q=0,X=!1;for(let V=B.idx+1;V<s;){const $=V*P,se=Math.round(f[$+5]);if(se===12){X=!1,V++;continue}if(se===8){let ue=Math.round(f[$+12]);if(ue<0&&(ue=0),V+1+ue>e&&(ue=e-V-1),f[$+32]!==0){K=!0;break}const _e=Math.max(f[$+7],0)*3+Math.max(f[$+14],0)+4;let xe=f[$],te=f[$+1],G=f[$]+f[$+2],j=f[$+1]+f[$+3];for(let ce=V+1;ce<V+1+ue;ce++){const de=ce*P;Math.round(f[de+5])===12||f[de+2]<=0||f[de+3]<=0||(f[de]<xe&&(xe=f[de]),f[de+1]<te&&(te=f[de+1]),f[de]+f[de+2]>G&&(G=f[de]+f[de+2]),f[de+1]+f[de+3]>j&&(j=f[de+1]+f[de+3]))}if(G+_e>L[0]&&xe-_e<L[2]&&j+_e>L[1]&&te-_e<L[3]){K=!0;break}X=!1,V+=1+ue;continue}if(se===9){if(X1(V,V,L)){K=!0;break}X=!1,V++;continue}const re=f[$+20];if(re<0?(!X||re!==q)&&(z=V,q=re,X=!0):(z=V,X=!1),X1(V,z,L)){K=!0;break}V++}K||(fi[g]=B.tid,Qs++);break}}}}}g++}return Qs}function Cy(e,t){const r=O1(e);let i=-1,a=-1,o=-1,l=-1,s=-1,c=-1;for(let p=0;p<xn;p++){if(x0.has(p)||kl.has(Pt[p]))continue;const g=Pt[p];if((c<0||g.used<Pt[c].used)&&(c=p),g.used>t)continue;const m=g.bt!==null,h=m&&g.bw===r.w&&g.bh===r.h&&g.bf===r.format;g.valid?h&&(o<0||g.used<Pt[o].used)&&(o=p):h?i<0&&(i=p):m?l<0&&(l=p):a<0&&(a=p),(s<0||g.used<Pt[s].used)&&(s=p)}const u=i>=0?i:a>=0?a:o>=0?o:l>=0?l:s>=0?s:c,d=Pt[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const p=d.bt,g=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=p,r.fb=g}else{d.bt&&(n.deleteFramebuffer(d.bfb),n.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const p=li(d.bf,d.bw,d.bh);r.t=p.t,r.fb=p.fb}return d}function Uy(e,t){t.used=++Ps,t.lastFrame=bo+1,Sy(e,t.bt,t.bw,t.bh)}const Pr=new Map;function Gf(e,t){const r=f[e*P+20],i=t&&t.valid?t.key:null;Pr.has(r)?Pr.get(r)!==i&&Pr.set(r,null):Pr.set(r,i)}function Ny(e,t,r,i){(!e.under||e.under.length<Ra||e.under.length>Math.max(Ra*4,P*64))&&(e.under=new Float32Array(Math.max(Ra,P)));const a=e.under;let o=null,l=0;for(let c=0;c<Aa;c++){const u=An[c]*P,d=f[u+20];if(d<0){const p=Pr.get(d);if(!p||d===f[i*P+20])return;(o??=[])[c]=p}for(let p=0;p<P;p++)a[l+p]=f[u+p];l+=P}for(let c=0;c<Cs;c+=2){const u=qt[c]*P,d=qt[c+1]*P;a.set(f.subarray(u,d),l),l+=d-u}e.underN=Ra,e.picked=Aa,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const s=i*P;e.gx=f[s],e.gy=f[s+1],e.gw=f[s+2],e.gh=f[s+3],e.gkind=f[s+5],e.key=r,e.refs=o,e.gamutP3=rt?1:0,e.valid=!0}function Iy(e,t,r,i,a,o,l,s,c=null){b0=-1;const u=Ml(e,t,r,c);if(!u)return Gf(e,null),!1;const d=[Qn(),Jn(),Si(),a,o,l];let p=lt===Ae?.fb?Of.get(e):null,g=p||Em(e,r,i,u,c);!p&&g&&(p=V1(u,d,e));let m=!1;if(!p){m=!0,Fy(u),p=Cy(u,s);const w=!je||u.px0>=le[0]&&u.px0+u.w<=le[0]+le[2]&&u.pb0>=le[1]&&u.pb0+u.h<=le[1]+le[3];g&&!Lr&&w&&(Ny(p,u,d,e),p.valid||(g=!1))}Gf(e,p),b0=Pt.indexOf(p),Uy(u,p);const h=m&&(g||!Bs),_=y1(e,r,u,h,vt,Ns,Sn,m&&!h,p.valid?p.key:null),v=_.length>0;v&&my(_,Ns);const x=cy(e,t,r,h,Ns,Sn,c);return fm(),m||v||x?Oi():(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Fe),yt++),!0}function Oi(){n.bindFramebuffer(n.FRAMEBUFFER,lt);const e=n0();n.viewport(0,0-e,Qn(),Jn()),je?(n.enable(n.SCISSOR_TEST),n.scissor(le[0],le[1]-e,le[2],le[3])):n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),n.bindVertexArray(da),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Yn||Fe),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,qr),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Fe),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,Sa[vl]||Fe),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,fe.tex[fe.cur]||Fe),yt++,_t=null}const Zs=4096,$1=16384,Q1=2,By=8,J1=140,Ca=new Int32Array(J1*5),wr=new Int32Array(J1*5),Dn={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},Ln={x0:0,y0:0,x1:0,y1:0},Qt=new Float32Array(4),Gi=[0,0],Pn=new Int32Array(11),Cn=new Int32Array(11),Un=new Int32Array(11),Nn=new Int32Array(11);function Z1(e,t,r,i){const a=e.x0+r,o=e.y0+r,l=e.x1-r,s=e.y1-r;if(t<o||t>s||l<=a)return!1;const c=t<(e.y0+e.y1)*.5,u=c?e.r0:e.r3,d=c?e.r1:e.r2,p=c?t-o:s-t;let g=0,m=0;const h=u-r;if(h>0&&p<h){const w=h-p;g=h-Math.sqrt(Math.max(h*h-w*w,0))}const _=d-r;if(_>0&&p<_){const w=_-p;m=_-Math.sqrt(Math.max(_*_-w*w,0))}const v=a+g,x=l-m;return Gi[i]=v,Gi[i+1]=x,v<x}function Oy(e,t,r,i){const a=Z1(e,t,i,0),o=Gi[0],l=Gi[1],s=Z1(e,r,i,0),c=Gi[0],u=Gi[1],d=Math.max(o,c),p=Math.min(l,u);return Gi[0]=d,Gi[1]=p,a&&s&&d<p}function Am(e,t,r,i,a){const o=f[e+2]*.5,l=f[e+3]*.5,s=Math.min(o,l);if(s<=r)return!1;for(let u=0;u<4;u++){const d=f[e+36+u];if(d<0){Qt[u]=Math.min(-d,s)*i;continue}const p=Math.min(d,s);if(p<=0){Qt[u]=0;continue}if(s-p<.25*p)return!1;Qt[u]=Math.min(p*1.25,s)*i}const c=r*i;return a.x0=f[e]*i+c,a.y0=(f[e+1]-t)*i+c,a.x1=(f[e]+f[e+2])*i-c,a.y1=(f[e+1]-t+f[e+3])*i-c,a.r0=Math.max(Qt[0]-c,0),a.r1=Math.max(Qt[1]-c,0),a.r2=Math.max(Qt[2]-c,0),a.r3=Math.max(Qt[3]-c,0),a.x0<a.x1&&a.y0<a.y1}function Gy(e,t){for(let r=16;r<P;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&f[e+r]!==f[t+r])return!1;return!0}function ex(e,t,r,i,a,o,l){const s=t===2?f[e+7]*3+2:1;let c=Math.floor((f[e]-s)*r),u=Math.floor((f[e+1]-s)*r),d=Math.ceil((f[e]+f[e+2]+s)*r),p=Math.ceil((f[e+1]+f[e+3]+s)*r);f[e+35]<.5&&(c=Math.max(c,Math.floor(Math.max(f[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(f[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(f[e+18]*r,1e8))),p=Math.min(p,Math.ceil(Math.min(f[e+19]*r,1e8))),(f[e+24]>0||f[e+25]>0||f[e+26]>0||f[e+27]>0)&&(c=Math.max(c,Math.floor(Math.max(f[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(f[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(f[e+62]*r,1e8))+1),p=Math.min(p,Math.ceil(Math.min(f[e+63]*r,1e8))+1))),Ln.x0=Math.max(c,i),Ln.y0=Math.max(u,a),Ln.x1=Math.min(d,o),Ln.y1=Math.min(p,l)}function Xy(e,t,r,i,a,o,l,s){for(let q=0;q<4;q++)if(f[e+24+q]>0||f[e+44+q]!==0)return-1;if(f[e+53]!==0||f[e+55]!==0||f[e+57]!==0||f[e+59]!==0||f[e+35]>.5)return-1;ex(e,0,t,r,i,a,o);const c=f[e+2]*.5,u=f[e+3]*.5,d=Math.min(c,u);for(let q=0;q<4;q++){const X=f[e+36+q];if(X<0){Qt[q]=Math.min(-X,d)*t;continue}const V=Math.min(X,d);if(V<=0){Qt[q]=0;continue}if(d-V<.25*V)return-1;Qt[q]=Math.min(V*1.25,d)*t}const p=Q1,g=f[e]*t,m=f[e+1]*t,h=(f[e]+f[e+2])*t,_=(f[e+1]+f[e+3])*t,v=Math.max(Math.ceil(f[e+16]*t)+1,r),x=Math.max(Math.ceil(f[e+17]*t)+1,i),w=Math.min(Math.floor(f[e+18]*t)-1,a),E=Math.min(Math.floor(f[e+19]*t)-1,o),y=Ln.x0,A=Ln.x1,T=Ln.y0,M=Ln.y1;let F=Math.ceil(g+p),S=Math.floor(h-p),D=Math.ceil(m+p),C=Math.floor(_-p);if(F<v&&(F=v),S>w&&(S=w),D<x&&(D=x),C>E&&(C=E),F<y||D<T||S>A||C>M||F>=S||D>=C)return-1;let H=Math.ceil(g+Math.max(Qt[0],Qt[3])),L=Math.floor(h-Math.max(Qt[1],Qt[2])),N=Math.ceil(m+Math.max(Qt[0],Qt[1])),B=Math.floor(_-Math.max(Qt[3],Qt[2]));if(H<F&&(H=F),L>S&&(L=S),N<D&&(N=D),B>C&&(B=C),H>L){const q=(H+L)/2|0;H=L=q<F?F:q>S?S:q}if(N>B){const q=(N+B)/2|0;N=B=q<D?D:q>C?C:q}Pn[0]=H,Cn[0]=D,Un[0]=L,Nn[0]=N,Pn[1]=F,Cn[1]=N,Un[1]=S,Nn[1]=B,Pn[2]=H,Cn[2]=B,Un[2]=L,Nn[2]=C,Pn[3]=y,Cn[3]=T,Un[3]=A,Nn[3]=D,Pn[4]=y,Cn[4]=D,Un[4]=H,Nn[4]=N,Pn[5]=L,Cn[5]=D,Un[5]=A,Nn[5]=N,Pn[6]=y,Cn[6]=N,Un[6]=F,Nn[6]=B,Pn[7]=S,Cn[7]=N,Un[7]=A,Nn[7]=B,Pn[8]=y,Cn[8]=B,Un[8]=H,Nn[8]=C,Pn[9]=L,Cn[9]=B,Un[9]=A,Nn[9]=C,Pn[10]=y,Cn[10]=C,Un[10]=A,Nn[10]=M;let K=0,z=0;for(let q=0;q<11;q++){const X=Pn[q],V=Cn[q],$=Un[q],se=Nn[q];if($<=X||se<=V)continue;const re=z*5;l[re]=X,l[re+1]=V,l[re+2]=$,l[re+3]=se,l[re+4]=q<3?1:0,q<3&&(K+=($-X)*(se-V)),z++}return K<s||K<z*$1?-1:z}function zy(e){const t=Math.round(f[e*P+5]);return t===0||t===2}let w0=!0,Xf=!0;function tx(e,t,r,i,a,o,l,s,c){if(!w0)return-1;const u=e*P,d=Math.round(f[u+5]);if(f[u+32]!==0||f[u+20]!==0||f[u+23]<0)return-1;if(d===2){if(f[u+12]<-.5)return-1;if(f[u+12]>.5){if(!Am(u,f[u+13],0,r,Dn))return-1}else{if(e+1>=t)return-1;const X=u+P;if(Math.round(f[X+5])!==0||f[X+20]!==0||f[X+11]!==1||f[X+22]>0||f[X+6]>0&&f[X+15]!==1||!Gy(u,X))return-1;for(let V=0;V<4;V++)if(f[X+24+V]>0||f[X+44+V]>0)return-1;if(f[X+53]!==0||f[X+55]!==0||f[X+57]!==0||f[X+59]!==0||!Am(X,0,0,r,Dn))return-1}}else if(d===0){if(f[u+22]>0)return-1;if(f[u+11]>0&&f[u+6]<=0)return Math.abs(f[u+2])*Math.abs(f[u+3])*r*r<$1?-1:Xy(u,r,i,a,o,l,s,c);if(f[u+11]!==0||f[u+6]<=0||!Am(u,0,f[u+6],r,Dn))return-1}else return-1;ex(u,d,r,i,a,o,l);const p=Ln.x0,g=Ln.y0,m=Ln.x1,h=Ln.y1,_=m>p&&h>g?(m-p)*(h-g):0;if(_<=Zs)return-1;const v=Q1,x=g,w=h;let E=Math.ceil(Dn.y0+v),y=Math.floor(Dn.y1-v);const A=Math.max(Dn.r0,Dn.r1),T=Math.max(Dn.r2,Dn.r3),M=Math.max(p,Math.ceil(Dn.x0+v)),F=Math.max(g,E),S=Math.min(m,Math.floor(Dn.x1-v)),D=Math.min(h,y);if((S>M&&D>F?(S-M)*(D-F):0)<=2*Zs)return-1;let H=E+Math.ceil(A),L=y-Math.ceil(T);H>L&&(H=L=(H+L)/2|0);const N=X=>X<x?x:X>w?w:X;E=N(E),y=N(y),H=N(H),L=N(L);let B=_+Zs,K=-1,z=-1;const q=Math.max(H-E,y-L);for(let X=1;X<=32&&(X===1||(q/X|0)>=By);X*=2){let V=0,$=0;for(let se=0;se<2*X+3;se++){let re,ue;if(E>=y){if(se>0)break;re=x,ue=w}else if(se===0)re=x,ue=E;else if(se<=X)re=E+((H-E)*(se-1)/X|0),ue=E+((H-E)*se/X|0);else if(se===X+1)re=H,ue=L;else if(se<=2*X+1){const te=se-X-2;re=L+((y-L)*te/X|0),ue=L+((y-L)*(te+1)/X|0)}else re=y,ue=w;if(re>=ue)continue;let _e=0,xe=0;if(re>=E&&ue<=y&&Oy(Dn,re,ue,v)&&(_e=Math.max(p,Math.ceil(Gi[0])),xe=Math.min(m,Math.floor(Gi[1]))),_e>=xe){if(m>p){const te=V*5;wr[te]=p,wr[te+1]=re,wr[te+2]=m,wr[te+3]=ue,wr[te+4]=0,V++,$+=(m-p)*(ue-re)+Zs}}else{if(_e>p){const te=V*5;wr[te]=p,wr[te+1]=re,wr[te+2]=_e,wr[te+3]=ue,wr[te+4]=0,V++,$+=(_e-p)*(ue-re)+Zs}if(m>xe){const te=V*5;wr[te]=xe,wr[te+1]=re,wr[te+2]=m,wr[te+3]=ue,wr[te+4]=0,V++,$+=(m-xe)*(ue-re)+Zs}}}if($<B&&(B=$,z=V,s.set(wr.subarray(0,V*5),0)),K>=0&&$>=K)break;K=$}return z}function Xi(e,t){p1(e),n.drawArraysInstanced(n.TRIANGLES,0,6,t)}function zf(e){if(!Xf)return!1;const t=e*P;return Math.round(f[t+5])===0&&f[t+6]<=0&&f[t+20]===0&&f[t+21]===0&&f[t+22]===0&&f[t+23]===0&&f[t+24]<=0&&f[t+25]<=0&&f[t+26]<=0&&f[t+27]<=0&&f[t+32]===0&&f[t+4]>=0&&f[t+36]===0&&f[t+37]===0&&f[t+38]===0&&f[t+39]===0&&f[t+44]===0&&f[t+45]===0&&f[t+46]===0&&f[t+47]===0&&f[t+53]===0&&f[t+55]===0&&f[t+57]===0&&f[t+59]===0}function Mm(e,t,r,i,a,o){if(!(t>0&&r>0))return!1;const l=e*P;return Math.round(f[l+5])===0&&f[l+2]>0&&f[l+3]>0&&f[l+4]===0&&f[l+6]<=0&&f[l+20]===0&&f[l+21]===0&&f[l+22]===0&&f[l+23]===0&&f[l+24]<=0&&f[l+25]<=0&&f[l+26]<=0&&f[l+27]<=0&&f[l+32]===0&&f[l+36]===0&&f[l+37]===0&&f[l+38]===0&&f[l+39]===0&&f[l+44]===0&&f[l+45]===0&&f[l+46]===0&&f[l+47]===0&&f[l+53]===0&&f[l+55]===0&&f[l+57]===0&&f[l+59]===0&&f[l]<=0&&f[l+1]<=0&&f[l]+f[l+2]>=t&&f[l+1]+f[l+3]>=r&&f[l+16]<=0&&f[l+17]<=0&&f[l+18]>=t&&f[l+19]>=r&&Math.abs(f[l+11]-1)<=1e-6&&Math.abs(f[l+8]-i)<=1e-6&&Math.abs(f[l+9]-a)<=1e-6&&Math.abs(f[l+10]-o)<=1e-6}function Wy(e,t,r){const i=Qn(),a=Jn(),o=Si(),l=n0(),s=je?le[0]:0,c=je?a-(le[1]+le[3]):0,u=je?le[0]+le[2]:i,d=je?a-le[1]:a,p=Je&&Q===0||b.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let g=e;for(let m=e;m<t;m++){if(!zy(m))continue;if(p){const w=m*P;if(Math.round(f[w+5])===0&&f[w+11]>0&&f[w+6]<=0&&(f[w+2]*f[w+3]*o*o<p||f[w+36]===0&&f[w+37]===0&&f[w+38]===0&&f[w+39]===0||f[w+22]!==0||f[w+23]!==0))continue}const h=tx(m,r,o,s,c,u,d,Ca,p);if(h<0)continue;m>g&&Xi(g,m-g),n.enable(n.SCISSOR_TEST);let _=!1;const v=i/o,x=a/o;for(let w=0;w<h;w++){const E=w*5,y=!!(Ca[E+4]&&K_());(w===0||y!==_)&&(Wt(y?ro:_t),y&&(Cf!==v||Uf!==x)&&(n.uniform2f(Qc,v,x),Cf=v,Uf=x),_=y),n.scissor(Ca[E],a-Ca[E+3]-l,Ca[E+2]-Ca[E],Ca[E+3]-Ca[E+1]),Xi(m,1)}_&&Wt(_t),je?n.scissor(le[0],le[1]-l,le[2],le[3]):n.disable(n.SCISSOR_TEST),g=m+1}t>g&&Xi(g,t-g)}const we=12582912,Ut=16777216,yo=20971520,y0=4194303,rx=1,Sm=2,Fm=4,km=8,Dm=16,nx=32,GA=64,E0=-1,ix=1,ax=2,ox=4,lx=8,qy=65536,sx=8,Ky=16777216,In=16,Hy=256,Lm=268435456,Pm=1048576,cx=1572863,Vy=2097151,He=new Map;let Dl=new Float32Array(P*256);const ui=new Map;let Wf=null,di=null;const Cm=new Float32Array(64),Um=new Float32Array(4);function Eo(e){if(e>=Ut)return null;if(e>we)return He.get(e-we);if(e>Lo)return ke.get(e-Lo);if(e>It){const t=Ve.get(e-It);return t&&t.shown&&t.uploadedGen!==t.shownGen&&Kl(t),t?.videoBinding&&(!t.shown||!t.uploadedGen)?null:t}return e?ht.get(e):null}function fx(e,t){for(let r=0;r<t;r++){const i=r*P,a=Math.round(e[i+5]),o=e[i+20]|0;if(o>we&&o<Ut&&(a===4||a===17)){const l=He.get(o-we);(!l||!l.topDown)&&(e[i+13]=1-e[i+13],e[i+15]=-e[i+15])}}}const Yy=4,jy=1e4,$y=100,ux=1e3,lr=new Set,ec=new Set;let zi=[],Nm=0,qf=1/0,dx=0,px=0,Im=-1/0;function Qy(){let e=0;for(const t of He.values())e+=t.w*t.h*(t.isF16?8:4);return e}function mx(){He.clear(),Gn.clear(),lr.clear(),ec.clear(),zi=[],qf=1/0,Im=-1/0}function hx(e){Kt(e),Ia(e),e.fb&&n.deleteFramebuffer(e.fb),e.tex&&n.deleteTexture(e.tex),e.tex=e.fb=null}function Jy(e,t,r){performance.now()-dx>=jy&&(qf=1/0);const i=Qy()+t*r*4;if(i>=qf||n.isContextLost&&n.isContextLost())return null;const a=n.createTexture(),o=n.createFramebuffer();if(!a||!o)return a&&n.deleteTexture(a),o&&n.deleteFramebuffer(o),null;n.bindTexture(n.TEXTURE_2D,a),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0);const l={tex:a,fb:o,w:t,h:r,isF16:!1,topDown:!1,job:null,unsure:!0,made:performance.now(),asked:!1};return zi.push({id:e,L:l,bytes:i,fence:null}),l}function Bm(){if(Nm||!zi.length)return;const e=zi[zi.length-1];e.fence||(e.fence=pl()),Nm=setTimeout(()=>{Nm=0,pe(0,Om)},Yy)}function gx(e,t,r){hx(t),He.delete(e),Gn.delete(e);for(const i of lr){const a=He.get(i);a?.job?.tids.has(we+e)&&gx(i,a,!0)}r&&(px=performance.now(),ec.add(e),jx(e))}function Om(e=!0,t=0){if(W||!n||!zi.length)return;if(n.isContextLost&&n.isContextLost()){zi=[];return}if(e&&!zi.some(l=>l.fence&&ml(l.fence))){Bm();return}const r=zi;zi=[];const i=Mt(n),a=performance.now(),o=a-Im<ux;for(const l of r){if(l.fence&&ti(l.fence,!1),He.get(l.id)!==l.L||!l.L.fb)continue;n.bindFramebuffer(n.FRAMEBUFFER,l.L.fb);const s=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(s&&!i){l.L.unsure=!1;continue}!s||o?(qf=Math.min(qf,l.bytes),dx=a):Im=a,gx(l.id,l.L,l.id!==t)}n.bindFramebuffer(n.FRAMEBUFFER,null)}function Gm(e){for(const t of lr){const r=He.get(t)?.job;r&&e(r,t)&&Ua(t)}}function T0(e,t,r){const i=e.get(r);return i?(lr.size&&Gm(a=>a.tids.has(t+r)),e.delete(r),Qa(t+r),i):null}function _x(e,t,r,i){Gm(({cells:a})=>{for(let o=0;o<a.length;o+=4)if(a[o]<e+r&&e<a[o]+a[o+2]&&a[o+1]<t+i&&t<a[o+1]+a[o+3])return!0;return!1})}function Kf(e,t,r){const i=He.get(e);if(!i||!lr.size)return i;const a=i.w!==t||i.h!==r;return Gm((o,l)=>l!==e&&o.tids.has(we+e)&&(a||l>=Pm&&l<=Vy)),He.get(e)}function Zy(e,t,r,i,a,o){const l=performance.now(),s=Kf(e,t,r),c=s&&s.job?s.job.at:l;let u=s;ec.delete(e);const d=()=>(n.bindFramebuffer(n.FRAMEBUFFER,null),0),p=()=>(u.unsure&&Om(!1,e),He.get(e)===u);if((!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps)&&(u&&hx(u),He.delete(e),Gn.delete(e),u=Jy(e,t,r),!u||(He.set(e,u),s&&l-s.made<$y&&!p())))return d();const g=kr>=0&&e>=Pm&&e<=cx&&Math.abs(i-$n)<.001&&t===on&&r===ln,m={f64:a,count:o,scale:i,whole:g,angle:vr,at:c,pends:null,tids:new Set,cells:[],going:!1},h=()=>{for(let v=0;v<o*P;v+=P){const x=a[v+20]|0,w=Math.round(a[v+5]);(x>It||x>0&&(w===4||w===17))&&m.tids.add(x),(w===1||w===3||w===7||w===11)&&m.cells.push(a[v+12],a[v+13],a[v+14],a[v+15])}},_=lr.size>0;return _&&h(),Xm(u,m)?(m.f64=Float32Array.from(typeof a.subarray=="function"?a.subarray(0,o*P):a),_||h(),u.job=m,lr.delete(e),lr.add(e),Qa(we+e),kn(we+e),dt=!1,Bm(),1):p()?(Bm(),R0(e,u,m),1):d()}function Xm(e,t,r=new Set){if(r.add(t),Q!==0||zt||Je||!Ef()||typeof requestAnimationFrame!="function"||typeof setTimeout!="function"||typeof document<"u"&&document.hidden||performance.now()-t.at>=(br()?Bp:wf))return!1;if(!t.pends){const a=f;try{f=t.f64,fn++,t.pends=Kp(t.count,t.scale).slice(),e0(t.pends)}finally{f=a,fn++,yn=-1,ga=0}}let i=!!e.unsure;for(const a of t.pends)jp(a)||(i=!0);if(lr.size)for(const a of t.tids){const o=a>we?He.get(a-we):null;o&&o.job&&!r.has(o.job)&&Xm(o,o.job,r)&&(i=!0)}return i}function eE(){let e=!1;for(const t of lr){const r=He.get(t)?.job?.pends;r&&!r.links&&r.every(jp)&&$p(r)}for(const t of lr){const r=He.get(t);!r||!r.job?lr.delete(t):Xm(r,r.job)?e=!0:R0(t,r,r.job)}return e}function xx(e,t){for(let r=0;r<e;r++){const i=f[r*P+20]|0;if(i>we&&i<Ut&&t(i-we))return!0}return!1}function Ua(e){const t=He.get(e);return!t||!t.job||pe(0,()=>R0(e,t,t.job)),t}const zm=e=>e>we&&e<Ut?Ua(e-we):Eo(e);function R0(e,t,r){const{f64:i,count:a,scale:o}=r,l=t.w,s=t.h;r.going=!0;for(const T of r.tids){const M=T>we?He.get(T-we):null;M&&M.job&&!M.job.going&&R0(T-we,M,M.job)}if(He.get(e)!==t||(t.job=null,lr.delete(e),t.unsure&&(Om(!1),He.get(e)!==t)))return;r.pends&&r.pends.links&&Zu(r.pends,!1),$p(r.pends);const c=a*P;if(Dl.length<c+P&&(Dl=new Float32Array(c*2+P)),c>0){if(typeof i.subarray=="function")Dl.set(i.subarray(0,c),0);else for(let T=0;T<c;T++)Dl[T]=i[T];fx(Dl,a)}Dl.fill(0,c,c+P),fn++;const u=f,d=lt,p=on,g=ln,m=$n,h=je,_=le[0],v=le[1],x=le[2],w=le[3],E=Lr,y=kr,A=vr;try{f=Dl,lt=t.fb,r.angle!==A&&(vr=r.angle,yt++),kr=r.whole?0:-1,r.whole&&cm(a,Sn),sr=-1,nd(a),id(a,0,0,0,!1,0,l,s,o,!1)}finally{Je?.turn?.pend.done&&!Je.fence&&Sr(Je),vr=A,f=u,fn++,yn=-1,ga=0,lt=d,kr=y,sr=-1,on=p,ln=g,$n=m,je=h,le[0]=_,le[1]=v,le[2]=x,le[3]=w,Lr=E,yt++,n.bindFramebuffer(n.FRAMEBUFFER,null)}J_(),t.gamutP3=rt?1:0,t.topDown=!1,Kt(t),Qa(we+e),kn(we+e),dt=!1,t.asked&&(t.asked=!1,queueMicrotask(()=>{!W&&ye&&ye(yw,e,0)}))}b.layerSupported=()=>Z==="webgpu"?bt()?1:0:qn()?1:0,b.layerRender=(e,t,r,i,a,o)=>{Fh(a,o)&&(a=Ur,o=Er);const l=vr,s=pe(0,()=>{const c=vr,u=l!==c;u&&(vr=l,bt()||yt++);try{if(bt())return wA(e,t,r,i,a,o);if(!n||e<=0||e>=Ut-we||t<=0||r<=0||!(i>0)||o<0)return 0;for(let d=0;d<o;d++)if((a[d*P+20]|0)>=Ut)return 0;return Zy(e,t,r,i,a,o)}finally{u&&(vr=c,bt()||yt++)}})||0;if(s&&(Xh||Gn.size)){let c;for(let u=0;u<o;u++){const d=a[u*P+20];d>It&&d<Lo&&Ve.get(d-It)?.videoBinding&&(c??=new Set).add(d-It)}c?Gn.set(e,c):Gn.delete(e)}return s},b.layerReady=e=>{if(bt())return 1;const t=He.get(e);return t&&t.job&&(t.asked=!0),t&&!t.job?1:0},b.layerDestroy=e=>{Gn.delete(e),pe(0,()=>{const t=T0(He,we,e);t&&(t.gpu3dWgpu&&Ee&&Ee.backend&&Ee.backend.gpu3dDestroyLayer&&Ee.backend.gpu3dDestroyLayer(t),Kt(t),Ia(t),t.wgpuTex&&Xr(t.wgpuTex),n&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex)),kn(we+e),dt=!1,gm(!0))})},b.layerReadRgba=(e,t)=>pe(0,()=>{if(Z==="webgpu"||!n||(e|0)<=0||!t||!t.byteLength)return 0;const r=Ua(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const i=r.w|0,a=r.h|0,o=i*4,l=o*a;if(l<=0||t.byteLength<l)return 0;const s=n.getParameter(n.READ_FRAMEBUFFER_BINDING),c=n.getParameter(n.PACK_ALIGNMENT);try{if(Mt(n),n.bindFramebuffer(n.READ_FRAMEBUFFER,r.fb),n.getError()!==n.NO_ERROR)return 0;if(n.pixelStorei(n.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(n.readPixels(0,0,i,a,n.RGBA,n.FLOAT,u),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)for(let d=0;d<l;d++){const p=u[d];t[d]=p>0?p>=1?255:Math.round(p*255):0}else for(let d=0;d<a;d++){const p=(a-1-d)*o,g=d*o;for(let m=0;m<o;m++){const h=u[p+m];t[g+m]=h>0?h>=1?255:Math.round(h*255):0}}}else{const u=new Uint8Array(l);if(n.readPixels(0,0,i,a,n.RGBA,n.UNSIGNED_BYTE,u),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)t.set(u);else for(let d=0;d<a;d++){const p=(a-1-d)*o;t.set(u.subarray(p,p+o),d*o)}}return l}finally{n.pixelStorei(n.PACK_ALIGNMENT,c||4),n.bindFramebuffer(n.READ_FRAMEBUFFER,s)}})||0,b.layerUploadRgba=(e,t,r,i)=>pe(0,()=>{if(Z==="webgpu")return Ee&&Ee.backend&&Ee.backend.layerUploadRgba&&Ee.backend.layerUploadRgba(e|0,t|0,r|0,i)?1:0;const a=t|0,o=r|0;if(!n||(e|0)<=0||a<=0||o<=0||a>16384||o>16384||!i)return 0;const l=a*4,s=l*o;if(i.byteLength<s)return 0;Ua(e|0);let c=Kf(e|0,a,o);if(c&&c.isF16)return 0;const u=!!(c&&c.tex&&c.fb&&c.w===a&&c.h===o);if(!u){const S=n.getParameter(n.MAX_TEXTURE_SIZE)|0;if(S<=0||a>S||o>S)return 0}const d=new Uint8Array(s);for(let S=0;S<o;S++){const D=(o-1-S)*l;d.set(i.subarray(D,D+l),S*l)}const p=n.getParameter(n.ACTIVE_TEXTURE),g=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),m=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING),h=n.getParameter(n.UNPACK_ALIGNMENT),_=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),v=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),x=n.getParameter(n.UNPACK_ROW_LENGTH),w=n.getParameter(n.UNPACK_SKIP_ROWS),E=n.getParameter(n.UNPACK_SKIP_PIXELS);n.activeTexture(n.TEXTURE0);const y=n.getParameter(n.TEXTURE_BINDING_2D);let A=!0,T=null,M=null;try{if(!u)for(;n.getError()!==n.NO_ERROR;);if(n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),u?(n.bindTexture(n.TEXTURE_2D,c.tex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,a,o,n.RGBA,n.UNSIGNED_BYTE,d),c.mipmaps&&n.generateMipmap(n.TEXTURE_2D)):(T=n.createTexture(),n.bindTexture(n.TEXTURE_2D,T),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,a,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texSubImage2D(n.TEXTURE_2D,0,0,0,a,o,n.RGBA,n.UNSIGNED_BYTE,d),M=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,M),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,T,0),A=!!T&&!!M&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE),!u&&n.getError()!==n.NO_ERROR)for(A=!1;n.getError()!==n.NO_ERROR;);}catch{A=!1}finally{n.pixelStorei(n.UNPACK_ALIGNMENT,h||4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!_),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!v),n.pixelStorei(n.UNPACK_ROW_LENGTH,x|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,w|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,E|0),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,m),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,g)}let F=y;return u||(A?(c&&(Kt(c),Ia(c),F===c.tex&&(F=null),c.fb&&n.deleteFramebuffer(c.fb),c.tex&&n.deleteTexture(c.tex)),c={tex:T,fb:M,w:a,h:o,isF16:!1,f16Oom:!1,topDown:!1},He.set(e|0,c)):(M&&n.deleteFramebuffer(M),T&&n.deleteTexture(T))),n.bindTexture(n.TEXTURE_2D,F),n.activeTexture(p),A?(c.gamutP3=rt?1:0,c.topDown=!1,Kt(c),Qa(we+(e|0)),kn(we+(e|0)),dt=!1,1):0})||0;const Jr=new Map;let tE=1;function A0(e,t=!1){if(!Jr.size)return;const r=[...Jr.entries()];Jr.clear();const i=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,i.push(o)));if(!i.length||W||!ye)return;const a=()=>{for(let o=0;o<i.length&&!(W||!ye);o++)ye(xf,i[o],-1);W||b.requestFrame()};t?queueMicrotask(a):a()}b.layerReadStart=e=>{const t=e|0;if(t<=0||W)return 0;const r=He.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const i=r.w|0,a=r.h|0,o=tE++;if(bt()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:Xt,cancelled:!1,notified:!1,data:null,w:i,h:a};return Jr.set(o,u),Rv(t).then(d=>{if(!(u.cancelled||u.notified||W||Jr.get(o)!==u)){if(u.deviceGen!==Xt||!d||!d.px){Jr.delete(o),u.notified=!0,ye&&ye(xf,o,-1),b.requestFrame();return}u.data=d.px,u.notified=!0,ye&&ye(xf,o,d.px.byteLength),b.requestFrame()}},()=>{u.cancelled||u.notified||W||Jr.get(o)!==u||(Jr.delete(o),u.notified=!0,ye&&ye(xf,o,-1),b.requestFrame())}),o}const l=new Uint8Array(i*a*4);if(b.layerReadRgba(t,l)!==l.byteLength)return 0;const c={layerId:t,layerGen:0,deviceGen:Xt,cancelled:!1,notified:!1,data:l,w:i,h:a};return Jr.set(o,c),queueMicrotask(()=>{c.cancelled||c.notified||W||Jr.get(o)!==c||(c.notified=!0,ye&&ye(xf,o,l.byteLength),b.requestFrame())}),o},b.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const i=Jr.get(r);if(!i||i.cancelled||!i.data)return 0;const a=i.data.byteLength;return t.byteLength<a?0:(t.set(i.data),i.data=null,Jr.delete(r),a)},b.layerReadCancel=e=>{const t=e|0,r=Jr.get(t);r&&(r.cancelled=!0,r.data=null,Jr.delete(t))},b.layerReadRgbaAsync=async e=>{if(bt())return Rv(e|0);const t=He.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return b.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const rE=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,nE=`#version 300 es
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
`,iE=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function bx(e){if(!n||!e||!e.src)return!1;const t=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(t,rE),n.compileShader(t),!n.getShaderParameter(t,n.COMPILE_STATUS))return n.deleteShader(t),!1;const r=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(r,nE+e.src+iE),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return console.error("invar custom shader compile failed:",n.getShaderInfoLog(r)),n.deleteShader(t),n.deleteShader(r),!1;const i=n.createProgram();return n.attachShader(i,t),n.attachShader(i,r),n.linkProgram(i),n.deleteShader(t),n.deleteShader(r),n.getProgramParameter(i,n.LINK_STATUS)?(e.prog&&n.deleteProgram(e.prog),e.prog=i,e.uRes=n.getUniformLocation(i,"invar_res"),e.uData=n.getUniformLocation(i,"u_data"),e.uFlip=n.getUniformLocation(i,"u_flip"),e.uTex=[n.getUniformLocation(i,"u_tex0"),n.getUniformLocation(i,"u_tex1"),n.getUniformLocation(i,"u_tex2"),n.getUniformLocation(i,"u_tex3")],!0):(console.error("invar custom shader link failed:",n.getProgramInfoLog(i)),n.deleteProgram(i),!1)}function Wm(){const e=Ee&&!Ee.lost?Ee.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function qm(e){if(!e)return;n&&e.prog&&n.deleteProgram(e.prog),e.prog=null;const t=Wm();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}b.shaderCreate=(e,t,r="")=>pe(0,()=>{if(W||!J||e<=0||typeof t!="string"||!t)return 0;const i={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(Z==="webgpu"||Z==="pending"){const a=Z==="webgpu"?Wm():null;if(i.wgsl&&(Z==="pending"||a&&a.shaderCreate(i)))return qm(ui.get(e)),ui.set(e,i),1;if(i.wgpu=null,!Ti("wgpu-custom-shader",Z==="webgpu"||lf,!0))return 0}return!n||!bx(i)?0:(qm(ui.get(e)),ui.set(e,i),1)})||0,b.shaderDestroy=e=>{pe(0,()=>{const t=ui.get(e);t&&(ui.delete(e),qm(t))})},b.shaderRun=(e,t,r,i,a,o,l,s,c)=>pe(0,()=>{if(Z==="webgpu"){const E=ui.get(e);if(!E||e<=0||t<=0||r<=0||i<=0)return 0;const y=Wm(),A=y&&E.wgsl?y.shaderRun(E,t,r,i,a,o,l,s,c):-1;if(A!==-1)return A?1:0;if(Z==="webgpu"&&!Ti("wgpu-custom-shader",!0,!0))return 0}if(Z==="pending"||!n||e<=0||t<=0||r<=0||i<=0)return 0;const u=Math.min(4,Math.max(0,s|0)),d=we+t;for(let E=0;E<u;E++){const y=l[E]|0;if(y===d||y>=Ut)return 0;if(y>=we){const A=Ua(y-we);if(!A||!A.tex)return 0}}const p=ui.get(e);if(!p||!p.prog&&!bx(p))return 0;di===null&&(di=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),Ua(t);let g=Kf(t,r,i);const m=!g||g.w!==r||g.h!==i,h=!m&&!!g.f16Oom,_=(c&1)!==0&&di&&!h,v=(c&2)!==0;if(!m&&g.topDown&&g.isF16===_&&!!g.mipmaps===v&&!P0(g,t,!1))return 0;if(m||g.isF16!==_||!!g.mipmaps!==v){const E=v?32-Math.clz32(Math.max(r,i)):1;g&&(Kt(g),Ia(g),g.fb&&n.deleteFramebuffer(g.fb),g.tex&&n.deleteTexture(g.tex));let y=_,A=!1,T=null,M=null;if(y){Mt(n),T=n.createTexture(),n.bindTexture(n.TEXTURE_2D,T),n.texStorage2D(n.TEXTURE_2D,E,n.RGBA16F,r,i);let F=!1,S=!1,D;for(;(D=n.getError())!==n.NO_ERROR;)D===n.OUT_OF_MEMORY?F=!0:S=!0;let C=n.FRAMEBUFFER_UNSUPPORTED;if(!F&&!S){for(n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,v?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,T,0);(D=n.getError())!==n.NO_ERROR;)D===n.OUT_OF_MEMORY?F=!0:S=!0;!F&&!S&&(C=n.checkFramebufferStatus(n.FRAMEBUFFER))}if(F||S||C!==n.FRAMEBUFFER_COMPLETE)for(M&&n.deleteFramebuffer(M),T&&n.deleteTexture(T),T=null,M=null,y=!1,F&&!S?A=!0:di=!1;n.getError()!==n.NO_ERROR;);}if(!T&&(T=n.createTexture(),n.bindTexture(n.TEXTURE_2D,T),n.texStorage2D(n.TEXTURE_2D,E,n.RGBA8,r,i),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,v?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,T,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE))return n.deleteFramebuffer(M),n.deleteTexture(T),n.bindFramebuffer(n.FRAMEBUFFER,null),0;g={tex:T,fb:M,w:r,h:i,isF16:y,mipmaps:v,mips:E,f16Oom:A,topDown:!1},He.set(t,g)}Wf||(Wf=n.createVertexArray()),Cm.fill(0);const x=Math.min(64,Math.max(0,o|0));for(let E=0;E<x;E++)Cm[E]=a[E];Um.fill(0);const w=[Fe,Fe,Fe,Fe];for(let E=0;E<u;E++){const y=l[E]|0;if(y<=0)continue;const A=Eo(y);A&&A.tex&&(w[E]=A.tex,y>we&&!A.topDown&&(Um[E]=1))}n.bindFramebuffer(n.FRAMEBUFFER,g.fb),n.viewport(0,0,r,i),n.disable(n.SCISSOR_TEST),n.disable(n.BLEND),Wt(p.prog),p.uRes&&n.uniform2f(p.uRes,r,i),p.uData&&n.uniform4fv(p.uData,Cm),p.uFlip&&n.uniform4fv(p.uFlip,Um);for(let E=0;E<4;E++)n.activeTexture(n.TEXTURE0+E),n.bindTexture(n.TEXTURE_2D,w[E]),p.uTex[E]&&n.uniform1i(p.uTex[E],E);n.bindVertexArray(Wf),n.drawArrays(n.TRIANGLES,0,3),v&&(n.bindTexture(n.TEXTURE_2D,g.tex),n.generateMipmap(n.TEXTURE_2D));for(let E=0;E<4;E++)n.activeTexture(n.TEXTURE0+E),n.bindTexture(n.TEXTURE_2D,Fe);return n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),Wt(null),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),_t=null,yt++,g.gamutP3=void 0,g.topDown=!1,Kt(g),Qa(we+t),kn(we+t),dt=!1,1})||0;let Km=null,tc=null,rc=null,nc=null,ic=null,Nt=null;function aE(){if(Km===n&&tc&&rc&&nc&&ic)return!0;Km=null,tc=null,rc=null,nc=null,ic=null,Nt=null;const e=`#version 300 es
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
}`,r=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(r,e),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return n.deleteShader(r),!1;const i=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))return n.deleteShader(r),n.deleteShader(i),!1;const a=n.createProgram();return n.attachShader(a,r),n.attachShader(a,i),n.linkProgram(a),n.deleteShader(r),n.deleteShader(i),n.getProgramParameter(a,n.LINK_STATUS)?(tc=a,Nt={view:n.getUniformLocation(a,"u_view"),sel1:n.getUniformLocation(a,"u_sel1"),sel2:n.getUniformLocation(a,"u_sel2"),tint:n.getUniformLocation(a,"u_tint"),params:n.getUniformLocation(a,"u_params"),flip:n.getUniformLocation(a,"u_flip"),t0:n.getUniformLocation(a,"u_t0"),t1:n.getUniformLocation(a,"u_t1")},rc=n.createVertexArray(),nc=n.createBuffer(),ic=n.createBuffer(),Km=n,!0):(n.deleteProgram(a),!1)}function To(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}b.meshDrawBatch=(e,t,r,i,a,o,l,s,c,u)=>pe(0,()=>{if(Z==="webgpu")return Ee&&Ee.backend&&Ee.backend.meshDrawBatch(e,t,r,i,a,o,l,s,c,u)?1:0;if(!n||e<=0||t<=0||r<=0||o<0||s<0||u<0||o>0&&(!a||a.length<o*4)||s>0&&(!l||l.length<s)||u>0&&(!c||c.length<u*24))return 0;const d=we+e;for(let m=0;m<u;m++){const h=m*24,_=To(c[h]),v=To(c[h+1]),x=To(c[h+2]),w=To(c[h+3]),E=To(c[h+4]),y=To(c[h+5]),A=To(c[h+6]);if(_===null||v===null||x===null||w===null||E===null||y===null||A===null||w===d||E===d||w>=Ut||E>=Ut||y<0||y>6||A<0||A>2||v<3||_<0||v>s-_||x<0||x>=o)return 0;const T=o-x;for(let M=0;M<v;M++){const F=l[_+M];if(F<0||F>=T)return 0}}if(lr.size)for(let m=0;m<u;m++)zm(c[m*24+3]),zm(c[m*24+4]);if(!aE())return 0;Ua(e);let p=Kf(e,t,r);if(p&&p.isF16)return 0;let g=!1;if(!p||p.w!==t||p.h!==r){g=!0,p&&(Kt(p),Ia(p),p.fb&&n.deleteFramebuffer(p.fb),p.tex&&n.deleteTexture(p.tex));const m=n.createTexture();n.bindTexture(n.TEXTURE_2D,m),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const h=n.createFramebuffer();if(n.bindFramebuffer(n.FRAMEBUFFER,h),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,m,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return n.deleteFramebuffer(h),n.deleteTexture(m),n.bindFramebuffer(n.FRAMEBUFFER,null),0;p={tex:m,fb:h,w:t,h:r,isF16:!1,f16Oom:!1,topDown:!1},He.set(e,p)}if(!i&&!g&&p.topDown&&!P0(p,e,!1))return 0;if(n.bindFramebuffer(n.FRAMEBUFFER,p.fb),n.viewport(0,0,t,r),n.disable(n.SCISSOR_TEST),n.disable(n.CULL_FACE),n.colorMask(!0,!0,!0,!0),(i||g)&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),u>0&&o>0&&s>0&&a&&l){n.enable(n.BLEND),Wt(tc),n.bindVertexArray(rc),n.bindBuffer(n.ARRAY_BUFFER,nc),n.bufferData(n.ARRAY_BUFFER,a.subarray(0,o*4),n.STREAM_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,ic),n.bufferData(n.ELEMENT_ARRAY_BUFFER,l.subarray(0,s),n.STREAM_DRAW),n.enableVertexAttribArray(0),n.enableVertexAttribArray(1),Nt.t0&&n.uniform1i(Nt.t0,0),Nt.t1&&n.uniform1i(Nt.t1,1);let m=-1,h=-1;for(let _=0;_<u;_++){const v=_*24,x=c[v]|0,w=c[v+1]|0,E=c[v+2]|0;if(w<3||x<0||x+w>s||E<0||E>=o)continue;const y=c[v+3]|0,A=c[v+4]|0;let T=c[v+5]|0;if((T<0||T>6)&&(T=0),T!==m&&(T===0?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA)):T===1?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.DST_COLOR,n.ZERO,n.ZERO,n.ONE)):T===2?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)):(n.colorMask(T===3,T===4,T===5,T===6),n.blendEquationSeparate(n.MAX,n.MAX),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)),m=T),E!==h){const S=E*16;n.vertexAttribPointer(0,2,n.FLOAT,!1,16,S),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,S+8),h=E}Nt.view&&n.uniform4f(Nt.view,c[v+8],c[v+9],c[v+10],c[v+11]),Nt.sel1&&n.uniform4f(Nt.sel1,c[v+12],c[v+13],c[v+14],c[v+15]),Nt.sel2&&n.uniform4f(Nt.sel2,c[v+16],c[v+17],c[v+18],c[v+19]),Nt.tint&&n.uniform4f(Nt.tint,c[v+20],c[v+21],c[v+22],c[v+7]),Nt.params&&n.uniform4f(Nt.params,c[v+6],y>0?1:0,0,0);const M=y>0?Eo(y):null,F=A>0?Eo(A):null;Nt.flip&&n.uniform2f(Nt.flip,y>we&&y<Ut&&!(M&&M.topDown)?1:0,A>we&&A<Ut&&!(F&&F.topDown)?1:0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,M&&M.tex?M.tex:Fe),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,F&&F.tex?F.tex:Fe),n.drawElements(n.TRIANGLES,w,n.UNSIGNED_INT,x*4)}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Fe),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,Fe),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),Wt(null)}return n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),p.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Fe)),_t=null,yt++,p.gamutP3=void 0,p.topDown=!1,Kt(p),Qa(we+e),kn(we+e),dt=!1,1})||0;const vx=[4,8,12,16,4];function wx(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength),r=e.byteLength;let i=0;return{get pos(){return i},len:r,i32(){if(i+4>r)return null;const a=t.getInt32(i,!0);return i+=4,a},f32(){if(i+4>r)return null;const a=t.getFloat32(i,!0);return i+=4,a},bool(){const a=this.i32();return a===0||a===1?a===1:null},str(){const a=this.i32();if(a===null||a<0||a>r-i)return null;const o=a===0?"":Vd(e.subarray(i,i+a));return i+=a,o}}}function Hm(e){if(!e||!(e.byteLength>0))return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),r=wx(t),i=r.str(),a=r.str(),o=r.str(),l=r.str(),s=r.str();if(i===null||a===null||o===null||l===null||s===null)return null;const c=r.i32();if(c===null||c<0||c>In)return null;const u=[];let d=0;for(let G=0;G<c;G++){const j=r.i32(),ce=r.str();if(j===null||j<0||j>=In||d&1<<j||ce===null)return null;d|=1<<j,u.push({slot:j,name:ce})}const p=r.i32();if(p===null||p<0||p>In)return null;const g=[];let m=0;for(let G=0;G<p;G++){const j=r.i32(),ce=r.i32(),de=r.str();if(j===null||j<0||j>=In||ce===null||ce<0||ce>=In||m&1<<j||de===null)return null;m|=1<<j,g.push({texSlot:j,sampSlot:ce,name:de})}const h=r.i32(),_=r.i32();if(h===null||h<0||_===null||_<0||_>In)return null;const v=[];let x=0;for(let G=0;G<_;G++){const j=r.i32(),ce=r.i32(),de=r.i32();if(j===null||j<0||j>=In||x&1<<j||ce===null||ce<0||ce>4||de===null||de<0)return null;x|=1<<j,v.push({location:j,format:ce,offset:de})}const w=r.i32(),E=r.bool(),y=r.i32(),A=r.i32(),T=r.i32(),M=r.i32(),F=r.bool(),S=r.bool(),D=r.i32(),C=r.bool(),H=r.i32(),L=r.i32(),N=r.i32(),B=r.i32(),K=r.i32(),z=r.i32();if(w===null||w!==0&&w!==3&&w!==7||E===null||y!==1&&y!==4||A===null||A<0||A>2||T===null||T<0||T>2||M===null||M<0||M>1||F===null||S===null||D===null||D<0||D>8||C===null||H===null||L===null||N===null||B===null||K===null||z===null||H<0||H>9||L<0||L>9||N<0||N>4||B<0||B>9||K<0||K>9||z<0||z>4)return null;let q=!1,X=0,V=0,$=[{stride:h,stepMode:0,attrs:v.slice()}],se="",re="",ue="",_e="",xe="",te="";if(r.pos<r.len){const G=r.bool(),j=r.f32(),ce=r.f32(),de=r.i32();if(G===null||j===null||!Number.isFinite(j)||ce===null||!Number.isFinite(ce)||de===null||de<1||de>sx)return null;q=G,X=j,V=ce,$=[];for(let De=0;De<de;De++){const nt=r.i32(),Oe=r.i32();if(nt===null||nt<0||Oe!==0&&Oe!==1)return null;$.push({stride:nt,stepMode:Oe,attrs:[]})}for(let De=0;De<_;De++){const nt=r.i32();if(nt===null||nt<0||nt>=de)return null;$[nt].attrs.push(v[De])}}for(let G=0;G<$.length;G++){const j=$[G];for(let ce=0;ce<j.attrs.length;ce++){const de=j.attrs[ce],De=vx[de.format];if(de.offset+De>j.stride)return null}}return r.pos<r.len&&(se=r.str(),re=r.str(),ue=r.str(),se===null||re===null||ue===null)||r.pos<r.len&&(_e=r.str(),xe=r.str(),te=r.str(),_e===null||xe===null||te===null)||r.pos!==r.len?null:{glslVs:i,glslFs:a,mslSrc:o,mslVs:l,mslFs:s,hlslSrc:se,hlslVs:re,hlslFs:ue,wgslSrc:_e,wgslVs:xe,wgslFs:te,uniformBlocks:u,textureBindings:g,streams:$,attrs:v,colorFormat:w,hasDepth:E,sampleCount:y,topology:A,cullMode:T,frontFace:M,depthTest:F,depthWrite:S,depthCompare:D,blendEnabled:C,srcRgb:H,dstRgb:L,opRgb:N,srcAlpha:B,dstAlpha:K,opAlpha:z,polygonOffsetEnabled:q,polygonOffsetFactor:X,polygonOffsetUnits:V}}function yx(e,t){if(!t||t.byteLength<4||t.byteLength>Lm)return null;const r=e?e.length|0:0;if(r<0||r>Hy)return null;const i=t instanceof Uint8Array?t:new Uint8Array(t.buffer||t,t.byteOffset||0,t.byteLength),a=new DataView(i.buffer,i.byteOffset,i.byteLength),o=i.byteLength;if(a.getInt32(0,!0)!==r)return null;if(r===0)return o===4?[]:null;const s=new Set;for(let d=0;d<r;d++){const p=e[d]|0;if(p<=0||s.has(p))return null;s.add(p)}let c=4;const u=[];for(let d=0;d<r;d++){if(c+4>o)return null;const p=a.getInt32(c,!0);if(c+=4,p<=0||p>o-c)return null;const g=Hm(i.subarray(c,c+p));if(!g)return null;u.push(g),c+=p}return c===o?u:null}function Ex(e,t,r,i,a,o,l){if(!e||!(e.byteLength>0)||t<=0||r<=0||i<=0||o!==1&&o!==4)return null;const s=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),c=wx(s),u=c.i32();if(u!==0&&u!==1)return null;const d=[c.f32(),c.f32(),c.f32(),c.f32()];for(let T=0;T<4;T++)if(d[T]===null||!Number.isFinite(d[T]))return null;const p=c.i32(),g=c.f32();if(p!==0&&p!==1||g===null||!Number.isFinite(g)||g<0||g>1||o===4&&u!==1||a&&p!==1)return null;const m=c.i32(),h=c.i32(),_=c.i32(),v=c.i32();if(m===null||h===null||_===null||v===null||m<0||h<0||_<=0||v<=0||m>t-_||h>r-v)return null;const x=c.i32();if(x===null||x<0||x>qy||x*60>c.len-c.pos)return null;const w=we+i,E=Ut+i,y=(l&Dm)!==0,A=[];for(let T=0;T<x;T++){const M=c.i32(),F=c.i32();if(M===null||M<=0||F===null||F<1||F>sx)return null;const S=[];for(let te=0;te<F;te++){const G=c.i32();if(G===null||G<=0)return null;S.push(G)}const D=c.i32(),C=c.i32(),H=c.i32(),L=c.i32(),N=c.i32();if(D===null||D<0||C!==0&&C!==1||H===null||H<0||L===null||L<0||N===null||N<0||N>Ky)return null;const B=c.i32();if(B===null||B<0||B>In)return null;const K=[];let z=0;for(let te=0;te<B;te++){const G=c.i32(),j=c.i32();if(G===null||G<0||G>=In||z&1<<G||j===null||j<=0)return null;z|=1<<G,K.push({slot:G,bufId:j})}const q=c.i32();if(q===null||q<0||q>In)return null;const X=[];let V=0;const $=new Map;for(let te=0;te<q;te++){const G=c.i32(),j=c.i32(),ce=c.i32(),de=c.i32();if(G===null||G<0||G>=In||j===null||j<0||j>=In||V&1<<G||ce===null||ce<=0||de===null||de<=0||$.has(j)&&$.get(j)!==de||ce===w||ce===E||ce===Ut||ce===yo||ce>=yo+y0+1||ce>Ut&&ce<yo&&!y)return null;V|=1<<G,$.set(j,de),X.push({tslot:G,sslot:j,tid:ce,sid:de})}const se=c.i32(),re=c.i32(),ue=c.i32(),_e=c.i32(),xe=c.i32();if(se!==0&&se!==1||re===null||ue===null||_e===null||xe===null||se===1&&(_e<0||xe<0))return null;A.push({pipeId:M,vbIds:S,ibId:D,ibU32:C===1,count:H,first:L,instCount:N,uniforms:K,textures:X,hasSc:se===1,sx:re,sy:ue,sw:_e,sh:xe})}return c.pos!==c.len?null:{hasCc:u===1,cc:d,hasCd:p===1,cd:g,vx:m,vy:h,vw:_,vh:v,draws:A}}function Vm(e){switch(e|0){case 0:return{bpp:4,wgpu:"rgba8unorm",kind:"u8"};case 1:return{bpp:4,wgpu:"rgba8unorm-srgb",kind:"srgb"};case 2:return{bpp:4,wgpu:"rg16float",kind:"f16x2"};case 3:return{bpp:8,wgpu:"rgba16float",kind:"f16x4"};case 6:return{bpp:16,wgpu:"rgba32float",kind:"f32x4"};default:return null}}function Tx(e,t,r,i,a,o,l){if(!Number.isInteger(e)||e<=0||e>y0||!Number.isInteger(t)||!Number.isInteger(r)||t<=0||r<=0||l>0&&(t>l||r>l))return null;const s=Vm(i);if(!s)return null;const c=!!a;if(i===6&&c||!o||!(o.byteLength>0))return null;const u=t*r*s.bpp;if(!Number.isSafeInteger(u)||u!==o.byteLength)return null;const d=o instanceof Uint8Array?o:new Uint8Array(o.buffer||o,o.byteOffset||0,o.byteLength);return{info:s,wantMips:c,u8:d}}const Ym=new Float32Array(1),Rx=new Uint32Array(Ym.buffer);function M0(e){return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function oE(e){return e<=0?0:e>=1?1:e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055}function jm(e){const t=e*255+.5;return t<=0?0:t>=255?255:t|0}function S0(e){const t=(e&32768)<<16;let r=e>>10&31,i=e&1023,a;if(r===0)if(i===0)a=t;else{for(r=113;(i&1024)===0;)i<<=1,r--;i&=1023,a=t|r<<23|i<<13}else r===31?a=t|2139095040|i<<13:a=t|r+112<<23|i<<13;return Rx[0]=a>>>0,Ym[0]}function lE(e){Ym[0]=e;const t=Rx[0],r=t>>>16&32768,i=(t>>>23&255)-127+15,a=t&8388607;if(i<=0){if(i<-10)return r;const s=a|8388608,c=14-i;let u=s>>>c;const d=s&(1<<c)-1,p=1<<c-1;return(d>p||d===p&&u&1)&&u++,r|u}if(i>=31)return i===143&&a!==0?r|32256:r|31744;let o=r|i<<10|a>>>13;const l=a&8191;return(l>4096||l===4096&&o&1)&&o++,o}function sE(e,t,r,i,a,o){const l=Vm(e);if(!l||e===6)return null;const s=l.bpp,c=new Uint8Array(a*o*s),u=e===2||e===3?new DataView(t.buffer,t.byteOffset,t.byteLength):null,d=e===2||e===3?new DataView(c.buffer,c.byteOffset,c.byteLength):null;for(let p=0;p<o;p++){const g=Math.min(p*2,i-1),m=Math.min(g+1,i-1);for(let h=0;h<a;h++){const _=Math.min(h*2,r-1),v=Math.min(_+1,r-1),x=(g*r+_)*s,w=(g*r+v)*s,E=(m*r+_)*s,y=(m*r+v)*s,A=(p*a+h)*s;if(e===0)for(let T=0;T<4;T++)c[A+T]=jm((t[x+T]+t[w+T]+t[E+T]+t[y+T])*(.25/255));else if(e===1){for(let T=0;T<3;T++){const M=(M0(t[x+T]/255)+M0(t[w+T]/255)+M0(t[E+T]/255)+M0(t[y+T]/255))*.25;c[A+T]=jm(oE(M))}c[A+3]=jm((t[x+3]+t[w+3]+t[E+3]+t[y+3])*(.25/255))}else{const T=e===2?2:4;for(let M=0;M<T;M++){const F=(S0(u.getUint16(x+M*2,!0))+S0(u.getUint16(w+M*2,!0))+S0(u.getUint16(E+M*2,!0))+S0(u.getUint16(y+M*2,!0)))*.25;d.setUint16(A+M*2,lE(F),!0)}}}}return c}function Ax(e,t,r,i,a){const o=[{w:t,h:r,data:i}];if(!a||t<=1&&r<=1)return o;let l=t,s=r,c=i;for(;l>1||s>1;){const u=l>1?l>>1:1,d=s>1?s>>1:1,p=sE(e,c,l,s,u,d);if(!p)return null;o.push({w:u,h:d,data:p}),c=p,l=u,s=d}return o}let Na=null,ac=0,$m=0,F0=0,Hf=0,Mx=0,Vf=null,Ll=null,Pl=null,Wi=null;const qi=new Map,Cl=new Map,pi=new Map,Ro=[],Ul=new Map;function Sx(){return b.env("INVAR_GPU3D_DEBUG")==="1"}const cE=60,Ao=new Set;function oc(){Ro.length=0,qi.clear(),Cl.clear(),pi.clear(),Ul.clear(),Na=null,ac=0,$m=0,F0=0,Hf=0,Mx=0,Vf=null,Ll=null,Pl=null,Wi=null}function Kt(e){if(!e||!e.gpu3dGl)return;const t=e.gpu3dGl;e.gpu3dGl=null,n&&n===Na&&!(n.isContextLost&&n.isContextLost())&&(t.passFb&&n.deleteFramebuffer(t.passFb),t.depthFb&&n.deleteFramebuffer(t.depthFb),t.resolvedDepthFb&&n.deleteFramebuffer(t.resolvedDepthFb),t.msaaColorRb&&n.deleteRenderbuffer(t.msaaColorRb),t.msaaDepthRb&&n.deleteRenderbuffer(t.msaaDepthRb),t.depthTex&&n.deleteTexture(t.depthTex),t.resolvedDepthTex&&n.deleteTexture(t.resolvedDepthTex))}function Ia(e){if(Ao.delete(e),!e||!e.flip)return;const t=e.flip;e.flip=null,n&&!(n.isContextLost&&n.isContextLost())&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex))}function fE(){const e=n&&n===Na&&!(n.isContextLost&&n.isContextLost());for(const t of He.values())Kt(t),Ia(t);if(e){for(const t of qi.values())t.buf&&n.deleteBuffer(t.buf);for(const t of Cl.values())t.samp&&n.deleteSampler(t.samp);for(const t of pi.values())Mo(t),t.was&&Mo(t.was);for(const t of Ul.values())t.tex&&n.deleteTexture(t.tex);Wi&&n.deleteVertexArray(Wi)}oc()}function mi(){return!n||n.isContextLost&&n.isContextLost()?(oc(),!1):(Na!==n&&(oc(),Na=n,ac=n.getParameter(n.MAX_SAMPLES)|0,$m=n.getParameter(n.MAX_TEXTURE_SIZE)|0,F0=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS)|0,Hf=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS)|0,Mx=n.getParameter(n.MAX_VERTEX_ATTRIBS)|0,di===null&&(di=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),Pl=n.DEPTH_COMPONENT32F),!0)}function Fx(){if(!mi())return!1;if(Vf!==null)return Vf;if(!di||ac<4)return Vf=!1,!1;let e=!1;const t=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),r=n.getParameter(n.RENDERBUFFER_BINDING);let i=null,a=null;try{Mt(n);const o=n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES);for(o&&o.length>0&&o[0]>=4&&(i=n.createRenderbuffer(),a=n.createFramebuffer(),n.bindRenderbuffer(n.RENDERBUFFER,i),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,n.RGBA16F,2,2),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,i),e=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{a&&n.deleteFramebuffer(a),i&&n.deleteRenderbuffer(i),n.bindRenderbuffer(n.RENDERBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t)}return Vf=e,e}function kx(){if(!mi())return!1;if(Ll!==null)return Ll;if(ac<4)return Ll=!1,!1;let e=!1;const t=n.getParameter(n.READ_FRAMEBUFFER_BINDING),r=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),i=n.getParameter(n.RENDERBUFFER_BINDING),a=n.getParameter(n.ACTIVE_TEXTURE);n.activeTexture(n.TEXTURE0);const o=n.getParameter(n.TEXTURE_BINDING_2D);let l=null,s=null,c=null,u=null;try{for(Mt(n),l=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,l),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,Pl,2,2),s=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,s),n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,l),c=n.createTexture(),n.bindTexture(n.TEXTURE_2D,c),n.texStorage2D(n.TEXTURE_2D,1,Pl,2,2),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),u=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,u),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,c,0),n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.blitFramebuffer(0,0,2,2,0,0,2,2,n.DEPTH_BUFFER_BIT,n.NEAREST),e=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{s&&n.deleteFramebuffer(s),u&&n.deleteFramebuffer(u),l&&n.deleteRenderbuffer(l),c&&n.deleteTexture(c),n.bindTexture(n.TEXTURE_2D,o),n.activeTexture(a),n.bindRenderbuffer(n.RENDERBUFFER,i),n.bindFramebuffer(n.READ_FRAMEBUFFER,t),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,r)}return Ll=e,e}function Qm(){if(!mi())return 0;let e=rx|Dm;return ac>=4&&(e|=Sm),di&&(e|=Fm),Fx()&&(e|=km),kx()&&(e|=nx),e}function uE(e){return e===1||e===2?n.ELEMENT_ARRAY_BUFFER:e===3?n.UNIFORM_BUFFER:n.ARRAY_BUFFER}function Dx(e){return e===1?2:e===2?4:0}function Lx(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function Nl(e,t,r,i){let a=-1;const o=r+i;if(t===2)for(let l=r;l<o;l++){const s=l*2,c=e[s]|e[s+1]<<8;c!==65535&&c>a&&(a=c)}else for(let l=r;l<o;l++){const s=l*4,c=(e[s]|e[s+1]<<8|e[s+2]<<16|e[s+3]<<24)>>>0;c!==4294967295&&c>a&&(a=c)}return a}function dE(e,t,r,i){const a=e.sliceMaxCache;if(!a)return Nl(e.shadow,t,r,i);const o=r+":"+i,l=a.get(o);if(l!==void 0)return l.max;const s=Nl(e.shadow,t,r,i);return a.size>=256&&a.clear(),a.set(o,{first:r,end:r+i,max:s}),s}function pE(e,t,r){if(!mi()||e<=0||t<0||t>3||!r||r.byteLength<=0||r.byteLength>Lm)return 0;const i=Dx(t),a=uE(t),o=i?Lx(r).slice():null,l=o||r,s=n.getParameter(a===n.ARRAY_BUFFER?n.ARRAY_BUFFER_BINDING:a===n.ELEMENT_ARRAY_BUFFER?n.ELEMENT_ARRAY_BUFFER_BINDING:n.UNIFORM_BUFFER_BINDING),c=n.createBuffer();if(!c)return 0;let u=!0;try{Mt(n),n.bindBuffer(a,c),n.bufferData(a,l,n.DYNAMIC_DRAW),n.getError()!==n.NO_ERROR&&(u=!1)}catch{u=!1}finally{n.bindBuffer(a,s)}if(!u)return n.deleteBuffer(c),0;const d=qi.get(e);return d&&d.buf&&n.deleteBuffer(d.buf),qi.set(e,{buf:c,usage:t,target:a,byteLen:l.byteLength,shadow:o,maxIndex:i?Nl(o,i,0,Math.floor(o.byteLength/i)):0,sliceMaxCache:i?new Map:null}),1}function mE(e,t,r){if(!mi()||e<=0||t<0||!r||r.byteLength<=0)return 0;const i=qi.get(e);if(!i||!i.buf||t>i.byteLen||r.byteLength>i.byteLen-t)return 0;const a=Dx(i.usage),o=a?Lx(r).slice():null,l=o||r,s=Sx();try{if(s&&Mt(n),i.target===n.ELEMENT_ARRAY_BUFFER&&n.bindVertexArray(null),n.bindBuffer(i.target,i.buf),n.bufferSubData(i.target,t,l),s){const c=n.getError();if(c!==n.NO_ERROR){for(b.log("invar webgl2 gpu3d GL error at bufferUpdate: 0x"+c.toString(16));n.getError()!==n.NO_ERROR;);return 0}}if(a){const c=Math.floor(i.byteLen/a);if(t===0&&o.byteLength===i.byteLen)i.shadow.set(o,0),i.maxIndex=Nl(i.shadow,a,0,c),i.sliceMaxCache&&i.sliceMaxCache.clear();else{const u=Math.floor(t/a),d=Math.min(c,Math.ceil((t+o.byteLength)/a));if(d>u){const p=i.maxIndex,g=Nl(i.shadow,a,u,d-u);i.shadow.set(o,t);const m=Nl(i.shadow,a,u,d-u);if(m>=p?i.maxIndex=m:g===p&&(i.maxIndex=Nl(i.shadow,a,0,c)),i.sliceMaxCache&&i.sliceMaxCache.size>0)for(const[h,_]of i.sliceMaxCache)_.first<d&&u<_.end&&i.sliceMaxCache.delete(h)}else i.shadow.set(o,t)}}return 1}catch{return 0}finally{n.bindBuffer(i.target,null)}}function hE(e){const t=qi.get(e);t&&(qi.delete(e),n&&n===Na&&!(n.isContextLost&&n.isContextLost())&&t.buf&&n.deleteBuffer(t.buf))}function Px(e){return e===1?n.REPEAT:e===2?n.MIRRORED_REPEAT:n.CLAMP_TO_EDGE}function Cx(e,t){return t?e===0||e===3||e===5?n.NEAREST:n.LINEAR:e===0?n.NEAREST:e===1?n.LINEAR:e===2?n.LINEAR_MIPMAP_LINEAR:e===3?n.NEAREST_MIPMAP_NEAREST:e===4?n.LINEAR_MIPMAP_NEAREST:n.NEAREST_MIPMAP_LINEAR}function Ux(e){return e===1?n.NEVER:e===2?n.LESS:e===3?n.EQUAL:e===4?n.LEQUAL:e===5?n.GREATER:e===6?n.NOTEQUAL:e===7?n.GEQUAL:n.ALWAYS}function k0(e){return e===0?n.ZERO:e===1?n.ONE:e===2?n.SRC_COLOR:e===3?n.ONE_MINUS_SRC_COLOR:e===4?n.SRC_ALPHA:e===5?n.ONE_MINUS_SRC_ALPHA:e===6?n.DST_COLOR:e===7?n.ONE_MINUS_DST_COLOR:e===8?n.DST_ALPHA:n.ONE_MINUS_DST_ALPHA}function Nx(e){return e===1?n.FUNC_SUBTRACT:e===2?n.FUNC_REVERSE_SUBTRACT:e===3?n.MIN:e===4?n.MAX:n.FUNC_ADD}function gE(e,t,r,i,a,o){if(!mi()||e<=0||t<0||t>2||r<0||r>2||i<0||i>5||a<0||a>5||o<0||o>8)return 0;const l=n.createSampler();if(!l)return 0;n.samplerParameteri(l,n.TEXTURE_WRAP_S,Px(t)),n.samplerParameteri(l,n.TEXTURE_WRAP_T,Px(r)),n.samplerParameteri(l,n.TEXTURE_MAG_FILTER,Cx(i,!0)),n.samplerParameteri(l,n.TEXTURE_MIN_FILTER,Cx(a,!1)),o!==0?(n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.samplerParameteri(l,n.TEXTURE_COMPARE_FUNC,Ux(o))):n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.NONE);const s=Cl.get(e);s&&s.samp&&n.deleteSampler(s.samp);const c=(i===0||i===3||i===5)&&(a===0||a===3);return Cl.set(e,{samp:l,compare:o!==0,minFilter:a,nearest:c}),1}function _E(e){const t=Cl.get(e);t&&(Cl.delete(e),n&&n===Na&&!(n.isContextLost&&n.isContextLost())&&t.samp&&n.deleteSampler(t.samp))}function xE(){return Qm()!==0?"webgl2":""}function bE(e,t){if(e===2||e===3){if((t.byteOffset&1)===0)return new Uint16Array(t.buffer,t.byteOffset,t.byteLength>>1);const r=t.slice();return new Uint16Array(r.buffer,0,r.byteLength>>1)}if(e===6){if((t.byteOffset&3)===0)return new Float32Array(t.buffer,t.byteOffset,t.byteLength>>2);const r=t.slice();return new Float32Array(r.buffer,0,r.byteLength>>2)}return t}function vE(e,t,r,i,a,o){if(!mi())return 0;const l=Tx(e,t,r,i,a,o,hc(n));if(!l)return 0;const s=Ax(i,t,r,l.u8,l.wantMips);if(!s)return 0;const c=i===0?n.RGBA8:i===1?n.SRGB8_ALPHA8:i===2?n.RG16F:i===3?n.RGBA16F:n.RGBA32F,u=i===2?n.RG:n.RGBA,d=i===2||i===3?n.HALF_FLOAT:i===6?n.FLOAT:n.UNSIGNED_BYTE,p=n.getParameter(n.ACTIVE_TEXTURE),g=n.getParameter(n.TEXTURE_BINDING_2D),m=n.getParameter(n.UNPACK_ALIGNMENT),h=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),_=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),v=n.getParameter(n.UNPACK_COLORSPACE_CONVERSION_WEBGL),x=n.getParameter(n.UNPACK_ROW_LENGTH),w=n.getParameter(n.UNPACK_SKIP_ROWS),E=n.getParameter(n.UNPACK_SKIP_PIXELS),y=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING);let A=null;try{if(Mt(n),A=n.createTexture(),!A)return 0;n.bindTexture(n.TEXTURE_2D,A),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.texStorage2D(n.TEXTURE_2D,s.length,c,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_BASE_LEVEL,0),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAX_LEVEL,s.length-1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,i===6?n.NEAREST:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,i===6?n.NEAREST:s.length>1?n.LINEAR_MIPMAP_LINEAR:n.LINEAR);for(let M=0;M<s.length;M++){const F=s[M];n.texSubImage2D(n.TEXTURE_2D,M,0,0,F.w,F.h,u,d,bE(i,F.data))}if(n.getError()!==n.NO_ERROR){for(;n.getError()!==n.NO_ERROR;);return n.deleteTexture(A),0}}catch{for(A&&n.deleteTexture(A);n.getError()!==n.NO_ERROR;);return 0}finally{n.bindBuffer(n.PIXEL_UNPACK_BUFFER,y),n.pixelStorei(n.UNPACK_ALIGNMENT,m),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!h),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!_),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,v),n.pixelStorei(n.UNPACK_ROW_LENGTH,x|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,w|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,E|0),n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,g)}const T=Ul.get(e);return T&&T.tex&&n.deleteTexture(T.tex),Ul.set(e,{tex:A,w:t,h:r,fmt:i,levels:s.length}),1}function wE(e){const t=Ul.get(e);t&&(Ul.delete(e),n&&n===Na&&!(n.isContextLost&&n.isContextLost())&&t.tex&&n.deleteTexture(t.tex))}function yE(e,t){let r=0;const i=e.length;for(;r<i;){const c=e.charCodeAt(r);if(c===32||c===9||c===13||c===10)r++;else break}if(!e.startsWith("#version",r))return console.error("invar gpu3d "+t+": GLSL source must start with `#version 300 es`"),null;let a=r+8,o=-1,l=!1;for(;a<i;)if(e.charCodeAt(a)===47&&a+1<i&&e.charCodeAt(a+1)===42){const c=e.indexOf("*/",a+2);if(c===-1)return console.error("invar gpu3d "+t+": unterminated block comment after #version"),null;const u=e.indexOf(`
`,a);u!==-1&&u<c&&(l=!0),a=c+2}else if(e.charCodeAt(a)===47&&a+1<i&&e.charCodeAt(a+1)===47)for(;a<i&&e.charCodeAt(a)!==10;)a++;else if(e.charCodeAt(a)===10){o=a+1;break}else if(l){const c=e.charCodeAt(a);if(c!==32&&c!==9&&c!==13){o=a;break}a++}else a++;if(o===-1)return console.error("invar gpu3d "+t+": no code after the #version line"),null;let s=1;for(let c=0;c<o;c++)e.charCodeAt(c)===10&&s++;return{at:o,line:s}}function Ix(e,t,r,i){const a=yE(e,t);if(!a)return null;const o=a.at>0&&e.charCodeAt(a.at-1)===10?"":`
`;return e.slice(0,a.at)+o+r+"#line "+a.line+`
`+e.slice(a.at)+i}function EE(e){return Ix(e,"vertex shader",`#define main pion_gpu_user_main
`,`
#undef main
void main() {
  pion_gpu_user_main();
  gl_Position.y = -gl_Position.y;
}
`)}function TE(e){return e.includes("gl_PointCoord")?Ix(e,"fragment shader",`#define gl_PointCoord vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y)
`,""):e}function RE(e){if(!e.glslVs||!e.glslFs||e.colorFormat===3&&!di||e.sampleCount===4&&ac<4||e.colorFormat===3&&e.sampleCount===4&&!Fx())return null;const t=EE(e.glslVs);if(!t)return null;const r=TE(e.glslFs);return r?{prog:null,desc:e,job:null,was:null,src:[t,r],shaders:null,fence:null,since:0,step:D0}:null}function Bx(e){e.shaders=[n.VERTEX_SHADER,n.FRAGMENT_SHADER].map((t,r)=>{const i=n.createShader(t);return n.shaderSource(i,e.src[r]),n.compileShader(i),i}),e.src=null,e.prog=n.createProgram();for(const t of e.shaders)n.attachShader(e.prog,t);n.linkProgram(e.prog)}function Mo(e){if(e.shaders)for(const t of e.shaders)n.deleteShader(t);e.prog&&n.deleteProgram(e.prog),e.fence&&ti(e.fence,!0),e.shaders=e.prog=e.fence=null,e.step=eh}function Ox(e){const{prog:t,desc:r,shaders:i}=e;if(!n.getProgramParameter(t,n.LINK_STATUS)){const a=i.findIndex(o=>!n.getShaderParameter(o,n.COMPILE_STATUS));return a>=0?console.error("invar gpu3d GLSL "+(a?"FS":"VS")+" compile failed:",n.getShaderInfoLog(i[a])):console.error("invar gpu3d GLSL link failed:",n.getProgramInfoLog(t)),Mo(e),!1}for(const a of i)n.deleteShader(a);e.shaders=null;for(let a=0;a<r.uniformBlocks.length;a++){const o=r.uniformBlocks[a];if(!o.name)continue;const l=n.getUniformBlockIndex(t,o.name);l!==n.INVALID_INDEX&&n.uniformBlockBinding(t,l,o.slot)}Wt(t);for(let a=0;a<r.textureBindings.length;a++){const o=r.textureBindings[a];if(!o.name)continue;const l=n.getUniformLocation(t,o.name);l&&n.uniform1i(l,o.texSlot)}return _t=null,yt++,ME(e),!0}function AE(e){switch(e){case n.FLOAT_MAT2:case n.FLOAT_MAT2x3:case n.FLOAT_MAT2x4:return 2;case n.FLOAT_MAT3:case n.FLOAT_MAT3x2:case n.FLOAT_MAT3x4:return 3;case n.FLOAT_MAT4:case n.FLOAT_MAT4x2:case n.FLOAT_MAT4x3:return 4;default:return 1}}function ME(e){const t=e.desc,r=new Map,i=n.getProgramParameter(e.prog,n.ACTIVE_UNIFORM_BLOCKS)|0;for(let c=0;c<i;c++){const u=n.getActiveUniformBlockParameter(e.prog,c,n.UNIFORM_BLOCK_BINDING)|0,d=n.getActiveUniformBlockParameter(e.prog,c,n.UNIFORM_BLOCK_DATA_SIZE)|0,p=r.get(u);(p===void 0||d>p)&&r.set(u,d>0?d:0)}const a=new Set,o=n.getProgramParameter(e.prog,n.ACTIVE_ATTRIBUTES)|0;for(let c=0;c<o;c++){const u=n.getActiveAttrib(e.prog,c);if(!u||!u.name||u.name.startsWith("gl_"))continue;const d=n.getAttribLocation(e.prog,u.name);if(d<0)continue;const p=(u.size>0?u.size:1)*AE(u.type);for(let g=0;g<p;g++)a.add(d+g)}const l=[];for(let c=0;c<t.streams.length;c++){const u=t.streams[c];let d=0;for(let p=0;p<u.attrs.length;p++){const g=u.attrs[p];if(!a.has(g.location))continue;const m=g.offset+vx[g.format];m>d&&(d=m)}l.push({stride:u.stride,stepMode:u.stepMode,activeMaxEnd:d})}e.samplers=[],e.warms=!/\b([iu]sampler|sampler(?!2D\b|2DShadow\b))/.test(t.glslVs+t.glslFs);const s=t.textureBindings.length?n.getProgramParameter(e.prog,n.ACTIVE_UNIFORMS)|0:0;for(let c=0;c<s;c++){const{name:u,type:d}=n.getActiveUniform(e.prog,c),p=t.textureBindings.find(g=>g.name===u);p&&e.samplers.push({texSlot:p.texSlot,shadow:d===n.SAMPLER_2D_SHADOW})}e.uboMinSizes=r,e.streamChecks=l,e.drawSigs=new Set,e.loggedSigFails=new Set}const D0=0,Jm=1,Zm=2,eh=3,SE=4,FE=100;let L0=null;const kE=()=>ot<0&&!globalThis.__mbrender&&Fs();function Gx(e,t){for(const o of e)if(th(o|0)===0)return 0;const r=[];for(const o of t){const l=RE(o);if(!l)return 0;r.push(l)}const i=kE();if(!i){for(let o=0;o<r.length;o++)if(Bx(r[o]),!Ox(r[o])){for(let l=0;l<o;l++)Mo(r[l]);return 0}}const a={ids:Array.from(e,o=>o|0),pipes:r};for(let o=0;o<r.length;o++)r[o].job=a,r[o].was=pi.get(a.ids[o])||null,pi.set(a.ids[o],r[o]);return i?(Ro.push(a),L0||zx()):Xx(a,!1),1}function Xx(e,t){e.pipes.forEach((r,i)=>{const{was:a}=r;if(r.job=r.was=null,!t){a&&Mo(a);return}Mo(r),pi.get(e.ids[i])===r&&(a?pi.set(e.ids[i],a):pi.delete(e.ids[i]))})}function zx(){if(!Ro.length||!mi())return;const e=performance.now(),t=br();let r=!1,i=!1,a=!1;const o=()=>!r||performance.now()-e<SE,l=t?Ro.slice():Ro.slice(0,1),s=d=>e-d.since>Bp,c=d=>l.some(p=>p.pipes.some(g=>g.step===d&&(d===D0||!ml(g.fence)&&!s(g))));let u=c(Zm)||!t&&(c(D0)||c(Jm));for(const d of l){let p=0,g=!1;for(const m of d.pipes){if(m.step===D0&&o()&&(t||!i))Bx(m),t||(m.fence=pl()),m.since=e,m.step=Jm,r=i=!0;else if(m.step===Jm&&!u&&o()&&(!t||n.getProgramParameter(m.prog,hs.COMPLETION_STATUS_KHR)||s(m))){if(m.fence&&ti(m.fence,!0),m.fence=null,r=!0,!Ox(m)){g=!0;break}u=!0,m.warms&&DE(m),m.fence=pl(),m.since=e,m.step=Zm}else m.step===Zm&&(ml(m.fence)||s(m))&&(ti(m.fence,!0),m.fence=null,m.step=eh);m.step!==eh&&p++}p&&!g||(Ro.splice(Ro.indexOf(d),1),Xx(d,g),a=!0)}if(a&&b.requestFrame(),Ro.length&&!L0){const d=()=>{cancelAnimationFrame(p.raf),clearTimeout(p.timer),L0=null,pe(0,zx)},p=L0={raf:requestAnimationFrame(d),timer:setTimeout(d,FE)}}}function DE(e){const t=e.desc,r=new Set(e.uboMinSizes.keys()),i=new Set([0]),a={fb:null,rbs:[],bufs:[],texs:[],samps:[]},o=(s,c)=>{const u=n.createBuffer();return a.bufs.push(u),n.bindBuffer(s,u),n.bufferData(s,c,n.STATIC_DRAW),u},l=(s,c)=>{const u=n.createRenderbuffer();a.rbs.push(u),n.bindRenderbuffer(n.RENDERBUFFER,u),t.sampleCount===4?n.renderbufferStorageMultisample(n.RENDERBUFFER,4,c,1,1):n.renderbufferStorage(n.RENDERBUFFER,c,1,1),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,s,n.RENDERBUFFER,u)};try{if(Wi||(Wi=n.createVertexArray()),n.bindVertexArray(null),a.fb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a.fb),l(n.COLOR_ATTACHMENT0,t.colorFormat===3?n.RGBA16F:n.RGBA8),t.hasDepth&&l(n.DEPTH_ATTACHMENT,Pl),n.viewport(0,0,1,1),n.disable(n.SCISSOR_TEST),Wt(e.prog),n.bindVertexArray(Wi),qx(t,t.hasDepth),Kx(t,t.streams.map(s=>({buf:o(n.ARRAY_BUFFER,Math.max(4,s.stride*3))}))),r.size){const s=o(n.UNIFORM_BUFFER,Math.max(16,...e.uboMinSizes.values()));for(const c of r)n.bindBufferBase(n.UNIFORM_BUFFER,c,s)}for(const{texSlot:s,shadow:c}of e.samplers){if(i.add(s),n.activeTexture(n.TEXTURE0+s),n.bindSampler(s,null),!c){n.bindTexture(n.TEXTURE_2D,Fe);continue}const u=rh(1,1);a.texs.push(u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE)}n.drawArraysInstanced(Wx(t),0,3,1)}catch(s){b.log("invar webgl2 gpu3d first draw ahead: "+s)}finally{Hx(r,i),_t=null,yt++,n.deleteFramebuffer(a.fb);for(const s of a.rbs)n.deleteRenderbuffer(s);for(const s of a.bufs)n.deleteBuffer(s);for(const s of a.texs)n.deleteTexture(s)}}function LE(e,t){if(!mi()||e<=0)return 0;const r=Hm(t);return r?Gx([e],[r]):0}function PE(e,t){if(!mi())return 0;const r=yx(e,t);return r?r.length===0?1:Gx(e,r):0}function th(e){const t=pi.get(e);return t?t.job?0:t.prog?1:-1:-1}function CE(e){const t=pi.get(e);t&&(pi.delete(e),n&&n===Na&&!(n.isContextLost&&n.isContextLost())&&(Mo(t),t.was&&Mo(t.was)),t.was=null)}function rh(e,t){const r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,Pl,e,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}function UE(e,t,r,i,a,o,l){if(!o&&l===1)return Kt(e),!0;const s=e.gpu3dGl;if(s&&s.w===t&&s.h===r&&s.isF16===i&&s.mips===a&&s.hasDepth===o&&s.sampleCount===l&&s.colorTex===e.tex)return!0;Kt(e);const c={w:t,h:r,isF16:i,mips:a,hasDepth:o,sampleCount:l,colorTex:e.tex,passFb:null,depthTex:null,depthFb:null,msaaColorRb:null,msaaDepthRb:null,resolvedDepthTex:null,resolvedDepthFb:null};let u=!1;try{if(Mt(n),c.passFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c.passFb),l===4){if(c.msaaColorRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,c.msaaColorRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,i?n.RGBA16F:n.RGBA8,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,c.msaaColorRb),o&&(c.msaaDepthRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,c.msaaDepthRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,Pl,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,c.msaaDepthRb),kx())){if(c.resolvedDepthTex=rh(t,r),c.resolvedDepthFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c.resolvedDepthFb),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,c.resolvedDepthTex,0),n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return e.gpu3dGl=c,Kt(e),!1;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c.passFb)}}else n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e.tex,0),o&&(c.depthTex=rh(t,r),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,c.depthTex,0));for(u=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR;n.getError()!==n.NO_ERROR;);}catch{u=!1}return u?(e.gpu3dGl=c,!0):(e.gpu3dGl=c,Kt(e),!1)}function P0(e,t,r){if(!e||!e.tex||!e.fb||!!e.topDown===r)return!0;const i=e.w|0,a=e.h|0;if(i<=0||a<=0)return!1;const o=e.mipmaps?gl(i,a):1,l=!!e.isF16,s=e.tex,c=e.fb,u=e.flip;if(u&&u.tex&&u.fb&&u.w===i&&u.h===a&&!!u.isF16===l&&!!u.mipmaps==!!e.mipmaps&&(u.mips||1)===o){n.bindFramebuffer(n.READ_FRAMEBUFFER,c),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,u.fb),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,a,0,a,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,u.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Fe)),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Kt(e),e.tex=u.tex,e.fb=u.fb,e.mips=o,e.topDown=r,e.flip={tex:s,fb:c,w:i,h:a,isF16:l,mipmaps:!!e.mipmaps,mips:o,lastFrame:bo},Ao.add(e);const y=we+t;return zt?$o(y):kn(y),dt=!1,!0}Ia(e);const d=n.getParameter(n.READ_FRAMEBUFFER_BINDING),p=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),g=n.getParameter(n.ACTIVE_TEXTURE),m=n.isEnabled(n.SCISSOR_TEST),h=n.getParameter(n.COLOR_WRITEMASK);n.activeTexture(n.TEXTURE0);const _=n.getParameter(n.TEXTURE_BINDING_2D);let v=null,x=null,w=!1;try{for(Mt(n),v=n.createTexture(),n.bindTexture(n.TEXTURE_2D,v),n.texStorage2D(n.TEXTURE_2D,o,l?n.RGBA16F:n.RGBA8,i,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,e.mipmaps?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),x=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,c),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,x),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,v,0),v&&x&&n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,a,0,a,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.bindTexture(n.TEXTURE_2D,v),n.generateMipmap(n.TEXTURE_2D)),w=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{for(w=!1;n.getError()!==n.NO_ERROR;);}finally{n.colorMask(h[0],h[1],h[2],h[3]),m?n.enable(n.SCISSOR_TEST):n.disable(n.SCISSOR_TEST),n.bindTexture(n.TEXTURE_2D,w&&_===s?null:_),n.activeTexture(g),n.bindFramebuffer(n.READ_FRAMEBUFFER,d),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,p)}if(!w)return x&&n.deleteFramebuffer(x),v&&n.deleteTexture(v),!1;Kt(e),e.tex=v,e.fb=x,e.mips=o,e.topDown=r,e.flip={tex:s,fb:c,w:i,h:a,isF16:l,mipmaps:!!e.mipmaps,mips:o,lastFrame:bo},Ao.add(e);const E=we+t;return zt?$o(E):kn(E),dt=!1,!0}const Wx=e=>e.topology===1?n.LINES:e.topology===2?n.POINTS:n.TRIANGLES;function qx(e,t){e.cullMode===0?n.disable(n.CULL_FACE):(n.enable(n.CULL_FACE),n.cullFace(e.cullMode===1?n.FRONT:n.BACK)),n.frontFace(e.frontFace===1?n.CCW:n.CW),t&&(e.depthTest||e.depthWrite)?(n.enable(n.DEPTH_TEST),n.depthFunc(!e.depthTest||e.depthCompare===0?n.ALWAYS:Ux(e.depthCompare))):n.disable(n.DEPTH_TEST),n.depthMask(t&&e.depthWrite),e.polygonOffsetEnabled?(n.enable(n.POLYGON_OFFSET_FILL),n.polygonOffset(e.polygonOffsetFactor,e.polygonOffsetUnits)):n.disable(n.POLYGON_OFFSET_FILL),e.blendEnabled?(n.enable(n.BLEND),n.blendEquationSeparate(Nx(e.opRgb),Nx(e.opAlpha)),n.blendFuncSeparate(k0(e.srcRgb),k0(e.dstRgb),k0(e.srcAlpha),k0(e.dstAlpha))):n.disable(n.BLEND)}function Kx(e,t){for(let r=0;r<16;r++)n.disableVertexAttribArray(r);for(let r=0;r<e.streams.length;r++){const i=e.streams[r];n.bindBuffer(n.ARRAY_BUFFER,t[r].buf);const a=i.stepMode===1?1:0;for(let o=0;o<i.attrs.length;o++){const l=i.attrs[o];n.enableVertexAttribArray(l.location),l.format===4?n.vertexAttribIPointer(l.location,1,n.UNSIGNED_INT,i.stride,l.offset):n.vertexAttribPointer(l.location,l.format+1,n.FLOAT,!1,i.stride,l.offset),n.vertexAttribDivisor(l.location,a)}}}function Hx(e,t){n.disable(n.SCISSOR_TEST),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.depthFunc(n.LESS),n.disable(n.POLYGON_OFFSET_FILL),n.polygonOffset(0,0),n.disable(n.CULL_FACE),n.cullFace(n.BACK),n.frontFace(n.CCW),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.clearDepth(1),n.enable(n.BLEND),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);for(const r of e)n.bindBufferBase(n.UNIFORM_BUFFER,r,null);n.bindBuffer(n.UNIFORM_BUFFER,null);for(const r of t)n.activeTexture(n.TEXTURE0+r),n.bindSampler(r,null),n.bindTexture(n.TEXTURE_2D,Fe);n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null),Wt(null)}function NE(e,t,r,i,a){if(e<=0||e>=Ut-we)return 0;const o=()=>{const F=He.get(e);F&&Kt(F)},l=()=>(o(),0);if(!mi())return l();const s=$m;if(s<=0||t<=0||r<=0||t>s||r>s)return l();const c=(i&ix)!==0,u=(i&ax)!==0,d=(i&ox)!==0?4:1,p=(i&lx)!==0,g=Qm();if(d===4&&!(g&Sm)||c&&!(g&Fm)||c&&d===4&&!(g&km))return l();const m=Ex(a,t,r,e,u,d,g);if(!m)return l();const h=p?gl(t,r):1;Ua(e);let _=Kf(e,t,r);const v=!_||!_.tex||!_.fb||_.w!==t||_.h!==r||!!_.isF16!==c||!!_.mipmaps!==p||(_.mips||1)!==h,x=[];let w=!1;for(let F=0;F<m.draws.length;F++){const S=m.draws[F],D=pi.get(S.pipeId),C=th(S.pipeId);if(C<0)return l();C===0&&(w=!0);const H=D.desc;if(H.colorFormat===3!==c||H.hasDepth!==u||H.sampleCount!==d||S.vbIds.length<H.streams.length)return l();const L=[];for(let te=0;te<S.vbIds.length;te++){const G=qi.get(S.vbIds[te]);if(!G||!G.buf||G.usage!==0)return l();L.push(G)}let N=null;if(S.ibId>0){if(N=qi.get(S.ibId),!N||!N.buf||N.usage!==(S.ibU32?2:1))return l();if(S.count>0&&S.instCount>0){const te=S.ibU32?4:2,G=S.first*te,j=S.count*te;if(G<0||j<0||G>N.byteLen||j>N.byteLen-G)return l()}}const B=new Map;for(let te=0;te<S.uniforms.length;te++){const G=qi.get(S.uniforms[te].bufId);if(!G||!G.buf||G.usage!==3)return l();B.set(S.uniforms[te].slot,G)}const K=[],z=new Map;for(let te=0;te<H.uniformBlocks.length;te++){const G=H.uniformBlocks[te].slot;if(F0>0&&G>=F0)return l();const j=B.get(G);if(!j)return l();z.set(G,j.byteLen),K.push({slot:G,buf:j.buf})}if(S.count>0&&S.instCount>0&&D.uboMinSizes)for(const[te,G]of D.uboMinSizes){const j=z.get(te);if(j===void 0)return b.log("invar webgl2 gpu3d missing active UBO binding at slot "+te),l();if(j<G)return b.log("invar webgl2 gpu3d UBO size too small at slot "+te+": "+j+" < "+G),l()}if(S.count>0&&S.instCount>0&&D.streamChecks){let te=1/0;for(let G=0;G<D.streamChecks.length;G++){const j=D.streamChecks[G];if(j.activeMaxEnd===0)continue;const ce=L[G].byteLen;if(j.stepMode===1){const de=(S.instCount-1)*j.stride+j.activeMaxEnd;if(ce<de)return b.log("invar webgl2 gpu3d instance stream too small at stream "+G+": "+ce+" < "+de),l()}else if(N){const de=ce<j.activeMaxEnd?0:1+Math.floor((ce-j.activeMaxEnd)/j.stride);de<te&&(te=de)}else{const de=(S.first+S.count-1)*j.stride+j.activeMaxEnd;if(ce<de)return b.log("invar webgl2 gpu3d vertex stream too small at stream "+G+": "+ce+" < "+de),l()}}if(N&&N.maxIndex>=te){const G=S.ibU32?4:2,j=dE(N,G,S.first,S.count);if(j>=te)return b.log("invar webgl2 gpu3d index out of bounds: "+j+" >= "+te),l()}}const q=new Map,X=new Map,V=new Map,$=new Map,se=new Map,re=new Map;for(let te=0;te<S.textures.length;te++){const G=S.textures[te],j=Cl.get(G.sid);if(!j||!j.samp||re.has(G.sslot)&&re.get(G.sslot)!==G.sid)return l();let ce=null,de=-1,De=0,nt=null;if(G.tid>=yo){if(G.tid===yo||G.tid>=yo+y0+1)return l();const Oe=Ul.get(G.tid-yo);if(!Oe||!Oe.tex)return l();ce=Oe.tex,de=Oe.fmt,De=Oe.fmt===0?0:Oe.fmt===1?1:Oe.fmt===2?2:Oe.fmt===3?3:4}else if(G.tid>=Ut){const Oe=G.tid-Ut,it=Ua(Oe),xt=it&&it.gpu3dGl;if(!it||!xt||!xt.hasDepth||xt.colorTex!==it.tex||xt.w!==it.w||xt.h!==it.h||xt.isF16!==!!it.isF16||xt.mips!==(it.mips||1))return it&&Kt(it),l();if(xt.sampleCount===4){if(!Ll||!xt.resolvedDepthTex)return l();ce=xt.resolvedDepthTex}else{if(!xt.depthTex)return l();ce=xt.depthTex}De=5}else{const Oe=zm(G.tid);if(!Oe||!Oe.tex)return l();ce=Oe.tex,G.tid>we&&G.tid<Ut&&(nt={id:G.tid-we,layer:Oe},De=Oe.isF16?3:0)}if(_&&(ce===_.tex||_.gpu3dGl&&(ce===_.gpu3dGl.depthTex||ce===_.gpu3dGl.resolvedDepthTex)))return l();q.set(G.tslot,ce),X.set(G.tslot,de),V.set(G.tslot,De),$.set(G.tslot,nt),re.set(G.sslot,G.sid),se.set(G.sslot,j)}const ue=[];let _e=(c?1:0)+(u?2:0)+(d===4?4:0)+(N?S.ibU32?16:8:0);const xe=H.textureBindings.length<=11;xe||(_e=""+_e);for(let te=0;te<H.textureBindings.length;te++){const G=H.textureBindings[te];if(Hf>0&&(G.texSlot>=Hf||G.sampSlot>=Hf))return l();const j=q.get(G.texSlot),ce=se.get(G.sampSlot);if(!j||!ce||!ce.samp||X.get(G.texSlot)===6&&(ce.compare||!ce.nearest))return l();const de=$.get(G.texSlot),De=V.get(G.texSlot)*2+(ce.compare?1:0);xe?_e=_e*16+De:_e+=":"+De,ue.push({tslot:G.texSlot,tex:j,samp:ce.samp,srcLayerInfo:de})}x.push({dr:S,pipe:D,vbs:L,ib:N,ubs:K,texs:ue,sigKey:_e})}if(w)return E0;const E=Sx(),y=new Set,A=new Set,T=F=>{if(!E)return!0;const S=n.getError();if(S===n.NO_ERROR)return!0;for(b.log("invar webgl2 gpu3d GL error at "+F+": 0x"+S.toString(16));n.getError()!==n.NO_ERROR;);return!1};let M=!1;try{E&&Mt(n);const F=new Set;for(let H=0;H<x.length;H++){const L=x[H].texs;for(let N=0;N<L.length;N++){const B=L[N];if(!B.srcLayerInfo)continue;const{id:K,layer:z}=B.srcLayerInfo;if(!z.topDown&&!F.has(K)&&(F.add(K),y.add(0),!P0(z,K,!0)))return o(),0;B.tex=z.tex}}if(v){y.add(0),n.activeTexture(n.TEXTURE0),Mt(n);let H=null,L=null;try{if(H=n.createTexture(),n.bindTexture(n.TEXTURE_2D,H),n.texStorage2D(n.TEXTURE_2D,h,c?n.RGBA16F:n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,p?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),L=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,L),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0),!H||!L||n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE||n.getError()!==n.NO_ERROR){for(L&&n.deleteFramebuffer(L),H&&n.deleteTexture(H);n.getError()!==n.NO_ERROR;);return o(),0}}catch{for(L&&n.deleteFramebuffer(L),H&&n.deleteTexture(H);n.getError()!==n.NO_ERROR;);return o(),0}_&&(Kt(_),Ia(_),_.fb&&n.deleteFramebuffer(_.fb),_.tex&&n.deleteTexture(_.tex),zt?$o(we+e):kn(we+e)),_={tex:H,fb:L,w:t,h:r,isF16:c,mipmaps:p,mips:h,f16Oom:!1,topDown:!1},He.set(e,_)}else if(!m.hasCc&&!_.topDown&&(y.add(0),!P0(_,e,!0)))return o(),0;if((u||d===4)&&y.add(0),!UE(_,t,r,c,h,u,d)||(Wi||(Wi=n.createVertexArray()),!Wi))return o(),0;const S=_.gpu3dGl?_.gpu3dGl.passFb:_.fb;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,S),n.viewport(m.vx,m.vy,m.vw,m.vh),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.depthMask(!0);let D=0;if(m.hasCc?(n.clearColor(m.cc[0],m.cc[1],m.cc[2],m.cc[3]),D|=n.COLOR_BUFFER_BIT):v&&(n.clearColor(0,0,0,0),D|=n.COLOR_BUFFER_BIT),u&&m.hasCd&&(n.clearDepth(m.cd),D|=n.DEPTH_BUFFER_BIT),D&&n.clear(D),!T("clear"))return o(),0;y.has(0)&&(n.activeTexture(n.TEXTURE0),n.bindSampler(0,null),n.bindTexture(n.TEXTURE_2D,Fe)),n.bindVertexArray(Wi);let C=!0;for(let H=0;H<x.length;H++){const{dr:L,pipe:N,vbs:B,ib:K,ubs:z,texs:q,sigKey:X}=x[H];if(L.count===0||L.instCount===0)continue;const V=!N.drawSigs||!N.drawSigs.has(X),$=N.desc;Wt(N.prog),qx($,u),L.hasSc?(n.enable(n.SCISSOR_TEST),n.scissor(L.sx,L.sy,L.sw,L.sh)):n.disable(n.SCISSOR_TEST),V&&Mt(n),Kx($,B);for(let re=0;re<z.length;re++)A.add(z[re].slot),n.bindBufferBase(n.UNIFORM_BUFFER,z[re].slot,z[re].buf);for(let re=0;re<q.length;re++)y.add(q[re].tslot),n.activeTexture(n.TEXTURE0+q[re].tslot),n.bindTexture(n.TEXTURE_2D,q[re].tex),n.bindSampler(q[re].tslot,q[re].samp);const se=Wx($);if(K){n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,K.buf);const re=L.ibU32?n.UNSIGNED_INT:n.UNSIGNED_SHORT,ue=L.ibU32?4:2;n.drawElementsInstanced(se,L.count,re,L.first*ue,L.instCount)}else n.drawArraysInstanced(se,L.first,L.count,L.instCount);if(V){const re=n.getError();if(re===n.NO_ERROR)N.drawSigs&&N.drawSigs.add(X);else{for(;n.getError()!==n.NO_ERROR;);re!==n.OUT_OF_MEMORY&&re!==n.CONTEXT_LOST_WEBGL&&N.loggedSigFails&&!N.loggedSigFails.has(X)&&(N.loggedSigFails.size>=64&&N.loggedSigFails.clear(),N.loggedSigFails.add(X),b.log("invar webgl2 gpu3d GL error at first draw (sig "+X+"): 0x"+re.toString(16))),C=!1;break}}else if(!T("draw")){C=!1;break}for(let re=0;re<z.length;re++)n.bindBufferBase(n.UNIFORM_BUFFER,z[re].slot,null);for(let re=0;re<q.length;re++)n.activeTexture(n.TEXTURE0+q[re].tslot),n.bindSampler(q[re].tslot,null),n.bindTexture(n.TEXTURE_2D,Fe)}if(!C||d===4&&_.gpu3dGl&&(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,S),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,_.fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST),!T("blit-color")||u&&Ll&&_.gpu3dGl.resolvedDepthFb&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,_.gpu3dGl.resolvedDepthFb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.DEPTH_BUFFER_BIT,n.NEAREST),!T("blit-depth")))||p&&(y.add(0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,_.tex),n.generateMipmap(n.TEXTURE_2D),!T("mipmap")))return o(),0;M=!0}catch(F){b.log("invar webgl2 gpu3d pass error: "+F),o(),M=!1}finally{n.isContextLost&&n.isContextLost()||Hx(A,y),_t=null,yt++}return M?(_.topDown=!0,_.gamutP3=void 0,zt?$o(we+e):kn(we+e),dt=!1,1):0}function yr(){const e=Ee&&!Ee.lost?Ee.backend:null;return e&&typeof e.gpu3dCaps=="function"?e:null}b.gpu3dCaps=()=>pe(0,()=>{if(Z==="webgpu"){const e=yr();return e?e.gpu3dCaps()|0:0}return Z==="pending"?0:Qm()|0})||0,b.gpu3dBackendName=()=>pe(0,()=>{if(Z==="webgpu"){const e=yr();return e&&e.gpu3dBackendName?e.gpu3dBackendName():""}return Z==="pending"?"":xE()})||"",b.gpu3dTextureCreate=(e,t,r,i,a,o)=>pe(0,()=>{if(Z==="webgpu"){const l=yr();return l&&l.gpu3dTextureCreate&&l.gpu3dTextureCreate(e|0,t|0,r|0,i|0,!!a,o)?1:0}return Z==="pending"?0:vE(e|0,t|0,r|0,i|0,!!a,o)?1:0})||0,b.gpu3dTextureDestroy=e=>{pe(0,()=>{const t=yr();t&&t.gpu3dTextureDestroy&&t.gpu3dTextureDestroy(e|0),Yx(3,e|0),wE(e|0)})},b.gpu3dBufferCreate=(e,t,r)=>pe(0,()=>{if(Z==="webgpu"){const i=yr();return i&&i.gpu3dBufferCreate(e|0,t|0,r)?1:0}return Z==="pending"?0:pE(e|0,t|0,r)?1:0})||0,b.gpu3dBufferUpdate=(e,t,r)=>pe(0,()=>{if(Z==="webgpu"){const i=yr();return i&&i.gpu3dBufferUpdate(e|0,t|0,r)?1:0}return Z==="pending"?0:mE(e|0,t|0,r)?1:0})||0,b.gpu3dBufferDestroy=e=>{pe(0,()=>{const t=yr();t&&t.gpu3dBufferDestroy(e|0),Yx(0,e|0),hE(e|0)})},b.gpu3dSamplerCreate=(e,t,r,i,a,o)=>pe(0,()=>{if(Z==="webgpu"){const l=yr();return l&&l.gpu3dSamplerCreate(e|0,t|0,r|0,i|0,a|0,o|0)?1:0}return Z==="pending"?0:gE(e|0,t|0,r|0,i|0,a|0,o|0)?1:0})||0,b.gpu3dSamplerDestroy=e=>{pe(0,()=>{const t=yr();t&&t.gpu3dSamplerDestroy(e|0),_E(e|0)})},b.gpu3dPipelineCreate=(e,t)=>pe(0,()=>{if(Z==="webgpu"){const r=yr();return r&&r.gpu3dPipelineCreate(e|0,t)?1:0}return Z==="pending"?0:LE(e|0,t)?1:0})||0,b.gpu3dPipelinesCreate=(e,t)=>pe(0,()=>{if(Z==="webgpu"){const r=yr();return r&&r.gpu3dPipelinesCreate(e,t)?1:0}return Z==="pending"?0:PE(e,t)?1:0})||0,b.gpu3dBatchGroupSet=e=>{pe(0,()=>{const t=e|0,r=yr();Z==="webgpu"?r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(t):t<=0&&r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(0)})},b.gpu3dPipelineDestroy=e=>{pe(0,()=>{const t=yr();t&&t.gpu3dPipelineDestroy(e|0),CE(e|0)})},b.gpu3dPipelineStatus=e=>pe(0,()=>{if(Z==="webgpu"){const t=yr();return t?t.gpu3dPipelineStatus(e|0):-1}return Z==="pending"?-1:th(e|0)})??-1;let Vx=0;b.gpu3dLastError=()=>Vx,b.gpu3dPassRun=(e,t,r,i,a)=>{const o=pe(0,()=>{if(Z==="webgpu"){const l=yr();return l?l.gpu3dPassRun(e|0,t|0,r|0,i|0,a):0}return Z==="pending"?0:NE(e|0,t|0,r|0,i|0,a)});return Vx=o===E0?4:o?0:2,o&&o!==E0?1:0};let Yf=[];function IE(e,t){Yf.push([e,t]),queueMicrotask(()=>{!W&&ye&&ye(Ew,0,0)})}function Yx(e,t){Yf=Yf.filter(r=>r[0]!==e||r[1]!==t)}function jx(e){queueMicrotask(()=>{!W&&ye&&ye(ww,e,0)})}b.gpu3dTakeFailures=(e,t)=>{const r=Yf.splice(0,t);for(let i=0;i<r.length;i++)e.set(r[i],i*2);return r.length},b.gpu3dReset=()=>{Yf=[],pe(0,()=>{const e=yr();e&&e.gpu3dReset(),fE()})};const un=512,C0=16,$x=new Float64Array(un);let Qx=0;for(let e=0;e<un;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(un-1)));$x[e]=t,Qx+=t*t}const BE=.5*Math.sqrt(un*Qx),U0=new Float64Array(un),N0=new Float64Array(un),Jx=new Float32Array(un),nh=new Float64Array(C0),Zx=new Int32Array(C0),eb=new Int32Array(C0);let hi=0,lc=0,I0=8,ih=0,ah=0,Cr=0,B0=null,gi=null,O0=null,jf=0,oh=0,lh=0,Il=null;const tb=16e3,sc=16e3,rb=new Int16Array(sc);let cc=0,G0=0,Bl=0,fc=0,$f=0,sh=!1,ch=0,fh=0,nb=0,ib=1,ab=0,ob=0,lb=0,sb=0,cb=1,fb=0,ub=0,db=0,pb=0,X0=0,uh=0,z0=0,dh=0,W0=0,ph=0,q0=0,mh=0,Qf=null,Jf=null,K0=null,Zf=null;function OE(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let i=85,a=Math.min(6400,r*.45);i>a*.5&&(i=a*.5);const o=(un>>1)-1,l=a/i,s=r/un;let c=0;for(let u=0;u<t;u++){const d=t-1-u;let p=u===0?1:c+1;p>o-d&&(p=o-d),p<1&&(p=1);const g=i*Math.pow(l,(u+1)/t);let m=Math.floor(g/s+.5);m<p&&(m=p),m>o-d&&(m=o-d),Zx[u]=p,eb[u]=m,c=m}}function GE(e,t){const r=un;for(let i=1,a=0;i<r;i++){let o=r>>1;for(;a&o;o>>=1)a^=o;if(a^=o,i<a){const l=e[i];e[i]=e[a],e[a]=l;const s=t[i];t[i]=t[a],t[a]=s}}for(let i=2;i<=r;i<<=1){const a=-2*Math.PI/i,o=Math.cos(a),l=Math.sin(a),s=i>>1;for(let c=0;c<r;c+=i){let u=1,d=0;for(let p=0;p<s;p++){const g=c+p,m=g+s,h=e[m]*u-t[m]*d,_=e[m]*d+t[m]*u;e[m]=e[g]-h,t[m]=t[g]-_,e[g]+=h,t[g]+=_;const v=u*o-d*l;d=u*l+d*o,u=v}}}}function hh(){ih=0,ah=0,nh.fill(0),oh=0,lh=0,cc=0,G0=0,Bl=0,fc=0,$f=0,sh=!1,ch=0,fh=0,X0=0,uh=0,z0=0,dh=0,W0=0,ph=0,q0=0,mh=0}function mb(e,t,r){const i=2*Math.PI*t/e,a=Math.cos(i),l=Math.sin(i)/(2*r),s=1+l;return[(1-a)*.5/s,(1-a)/s,(1-a)*.5/s,-2*a/s,(1-l)/s]}function hb(e,t){const r=t>=8e3&&t<=192e3?t:48e3,i=r>tb;if(i&&nb!==r){const o=Math.min(6500,r*.45);[ib,ab,ob,lb,sb]=mb(r,o,.541196100146197),[cb,fb,ub,db,pb]=mb(r,o,1.3065629648763766),nb=r}const a=tb/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const s=l-ch+.995*fh;ch=l,fh=s;let c=s;if(i){const u=ib*c+ab*X0+ob*uh-lb*z0-sb*dh;uh=X0,X0=c,dh=z0,z0=u;const d=cb*u+fb*W0+ub*ph-db*q0-pb*mh;ph=W0,W0=u,mh=q0,q0=d,c=d}for(sh||($f=c,sh=!0,fc=0),fc+=a;fc>=1;){fc-=1;let u=a>0?1-fc/a:1;u<0?u=0:u>1&&(u=1);let d=$f+(c-$f)*u;d>1?d=1:d<-1&&(d=-1);let p=Math.floor(d*32767+.5);p>32767?p=32767:p<-32768&&(p=-32768),Bl>=sc&&(cc=(cc+1)%sc,Bl=sc-1),rb[G0]=p,G0=(G0+1)%sc,Bl++}$f=c}}function gh(){if(Jf){try{Jf.port.onmessage=null,Jf.disconnect()}catch{}Jf=null}if(K0){try{URL.revokeObjectURL(K0)}catch{}K0=null}if(Qf){try{Qf.onaudioprocess=null,Qf.disconnect()}catch{}Qf=null}if(Zf){try{Zf.disconnect()}catch{}Zf=null}if(Il&&(Il(),Il=null),jf&&(cancelAnimationFrame(jf),jf=0),B0){for(const e of B0.getTracks())try{e.stop()}catch{}B0=null}if(O0=null,gi){const e=gi;gi=null;try{e.close().catch(()=>{})}catch{}}}function gb(){ye&&ye(bw,hi,lc),b.requestFrame()}function Ol(e){hi=e,e!==2&&hh(),lc++,gb()}function _b(e){if(W||e!==Cr||hi!==2||!O0)return;O0.getFloatTimeDomainData(Jx);let t=0,r=0;for(let i=0;i<un;i++){let a=Jx[i];Number.isFinite(a)?a>4?a=4:a<-4&&(a=-4):a=0;const o=a-oh+.995*lh;oh=a,lh=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),U0[i]=o*$x[i],N0[i]=0}ih=Math.min(1,Math.max(0,Math.sqrt(t/un))),ah=Math.min(1,Math.max(0,r)),GE(U0,N0);for(let i=0;i<I0;i++){const a=Zx[i],o=eb[i];let l=0;for(let s=a;s<=o;s++)l+=U0[s]*U0[s]+N0[s]*N0[s];nh[i]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/BE:0))}lc++,gb(),jf=requestAnimationFrame(()=>_b(e))}b.micStart=e=>{if(W)return 0;const t=Math.max(1,Math.min(C0,e|0));Cr++;const r=Cr;gh(),I0=t,hh(),hi=1,lc++;const i=typeof navigator<"u"?navigator.mediaDevices:null;return!i||typeof i.getUserMedia!="function"?(queueMicrotask(()=>{!W&&r===Cr&&Ol(4)}),0):(i.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if(W||r!==Cr)throw o;if(o&&o.name==="OverconstrainedError")return i.getUserMedia({audio:!0});throw o}).then(o=>{if(W||r!==Cr){for(const m of o.getTracks())try{m.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const m of o.getTracks())try{m.stop()}catch{}Ol(4);return}const s=new l,c=s.createMediaStreamSource(o),u=s.createAnalyser();u.fftSize=un,u.smoothingTimeConstant=0,c.connect(u);const d=()=>{if(typeof s.createScriptProcessor!="function")return!1;try{const m=s.createScriptProcessor(2048,1,1),h=s.createGain();return h.gain.value=0,m.onaudioprocess=_=>{if(r!==Cr||hi!==2)return;const v=_.inputBuffer;v&&v.numberOfChannels>0&&hb(v.getChannelData(0),s.sampleRate||48e3)},c.connect(m),m.connect(h),h.connect(s.destination),Qf=m,Zf=h,!0}catch(m){return console.warn("invar: mic ScriptProcessor PCM capture failed",m),!1}};if(!!(s.audioWorklet&&typeof s.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const m='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',h=URL.createObjectURL(new Blob([m],{type:"application/javascript"}));K0=h,s.audioWorklet.addModule(h).then(()=>{if(r!==Cr||!gi)return;const _=new AudioWorkletNode(s,"invar-mic-pcm"),v=s.createGain();v.gain.value=0,_.port.onmessage=x=>{r!==Cr||hi!==2||x.data&&x.data.length&&hb(x.data,s.sampleRate||48e3)},c.connect(_),_.connect(v),v.connect(s.destination),Jf=_,Zf=v}).catch(()=>{r!==Cr||!gi||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");B0=o,gi=s,O0=u,OE(s.sampleRate||48e3,I0);for(const m of o.getAudioTracks())m.addEventListener("ended",()=>{r===Cr&&(hi===1||hi===2)&&(gh(),Ol(5))},{once:!0});const g=()=>{W||r!==Cr||hi===2||!gi||gi.state!=="running"||(Il&&(Il(),Il=null),Ol(2),jf=requestAnimationFrame(()=>_b(r)))};if(s.state==="running")g();else{const m=()=>{r!==Cr||!gi||typeof gi.resume=="function"&&gi.resume().then(()=>g()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const h=()=>m();window.addEventListener("pointerdown",h,{passive:!0}),window.addEventListener("keydown",h,{passive:!0}),Il=()=>{window.removeEventListener("pointerdown",h),window.removeEventListener("keydown",h)}}m()}}).catch(o=>{if(W||r!==Cr)return;const l=o&&o.name?o.name:"";Ol(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},b.micStop=()=>{Cr++,gh(),hi=0,hh(),lc++},b.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(I0,Math.max(0,(t|0)-4));e[0]=hi,e[1]=lc,e[2]=ih,e[3]=ah;for(let i=0;i<r;i++)e[4+i]=nh[i];return 4+r},b.micReadPcm=(e,t)=>{if(!e||t<2||Bl<=0)return 0;const r=(t|0)>>1,i=Math.min(Bl,r);for(let a=0;a<i;a++){const o=rb[cc]&65535;cc=(cc+1)%sc,e[a*2]=o&255,e[a*2+1]=o>>8&255}return Bl-=i,i*2};const _h=Math.PI/180;let Gl=0,Ba=0,So=0,xh=0,bh=0,vh=0,H0=null,V0=-1,eu=0;function wh(){xh=0,bh=0,vh=0}function xb(){if(eu){try{clearTimeout(eu)}catch{}eu=0}}function Y0(){if(xb(),H0&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",H0)}catch{}H0=null,V0=-1}function bb(){ye&&ye(vw,Ba,So),b.requestFrame()}function j0(e){Ba=e,e!==2&&wh(),So++,bb()}function vb(e){const t=r=>{if(e!==Gl)return;xb();const i=r&&r.beta!=null?Number(r.beta):Number.NaN,a=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(i)&&!Number.isFinite(a)&&!Number.isFinite(o)){Y0(),j0(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(V0>=0&&l-V0<15)return;V0=l,xh=Number.isFinite(i)?i*_h:0,bh=Number.isFinite(a)?a*_h:0;let s=Number.isFinite(o)?o:0;s=(s%360+360)%360,s>180&&(s-=360),vh=s*_h,Ba=2,So++,bb()};H0=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(eu=setTimeout(()=>{eu=0,!(e!==Gl||Ba!==1)&&(Y0(),j0(4))},1e3))}b.tiltStart=()=>{Gl++;const e=Gl;Y0(),wh();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return Ba=4,So++,0;if(Ba=1,So++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(i=>{e===Gl&&(i==="granted"?vb(e):j0(3))}).catch(()=>{e===Gl&&j0(3)})}catch{return Ba=3,So++,0}return 1}return vb(e),1},b.tiltStop=()=>{Gl++,Y0(),Ba=0,wh(),So++},b.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=Ba,e[1]=So,e[2]=xh,e[3]=bh,e[4]=vh,5);const XE=512;let Fo=0,Bn=0,Oa=0,$0=0,ko=null,Q0="[]",J0=0;const Do=new Map;let dn=[],yh=!1;function zE(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function tu(){yh||(yh=!0,Promise.resolve().then(()=>{yh=!1,ye&&ye(Tw,Bn,Oa),b.requestFrame()}))}function wb(){const e=[],t=ko&&ko.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function Eh(){return JSON.stringify(wb().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function yb(){Do.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(Do.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),Do.clear(),ko)try{ko.onstatechange=null}catch{}ko=null,Q0="[]",dn=[],$0=0}function WE(e,t,r){if(t!==Fo||Bn!==1||!Do.has(e))return;const i=r&&r.data;if(!i||i.length<1||i.length>3)return;const a=zE(i[0]);if(a===0||a!==i.length)return;for(let s=1;s<a;s++)if(i[s]>=128)return;if(dn.length>=XE*3){$0++,tu();return}const o=a*16777216+i[0]*65536+(a>1?i[1]:0)*256+(a>2?i[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:b.now();dn.push(e,o,l),tu()}b.midiStart=()=>{if(Bn===1)return 1;Fo++;const e=Fo;yb();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return Bn=2,Oa++,0;let i;try{i=t.requestMIDIAccess({sysex:!1})}catch{return Bn=3,Oa++,0}return Bn=1,Oa++,Promise.resolve(i).then(a=>{if(e===Fo){ko=a;try{a.onstatechange=()=>{if(e!==Fo||Bn!==1)return;const o=Eh();o!==Q0&&(Q0=o,Oa++,tu())}}catch{}Q0=Eh(),Oa++,tu()}},a=>{e===Fo&&(Bn=a&&a.name==="NotSupportedError"?2:3,Oa++,tu())}),1},b.midiStop=()=>{Fo++,yb(),Bn=0,Oa++},b.midiInputs=()=>Bn===1&&ko?Eh():"[]",b.midiOpen=e=>{if(Bn!==1||!ko)return 0;const t=wb().find(o=>String(o.id)===String(e));if(!t)return 0;J0=J0>=2147483646?1:J0+1;const r=J0,i=Fo,a=o=>WE(r,i,o);try{t.addEventListener("midimessage",a);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return Do.set(r,{port:t,listener:a}),r},b.midiClose=e=>{const t=Do.get(e);if(!t)return;Do.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(Do.forEach(a=>{a.port===t.port&&(r=!0)}),!r)try{const a=t.port.close&&t.port.close();a&&a.catch&&a.catch(()=>{})}catch{}const i=[];for(let a=0;a<dn.length;a+=3)dn[a]!==e&&i.push(dn[a],dn[a+1],dn[a+2]);dn=i},b.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),i=Math.min(r,dn.length/3);e[0]=Bn,e[1]=Oa,e[2]=$0,e[3]=i,$0=0;for(let a=0;a<i*3;a++)e[4+a]=dn[a];return dn=dn.slice(i*3),4+i*3};function Z0(e){try{e()}catch(t){try{console.error(t)}catch{}}}function qE(){const e=fp;if(fp=null,e&&Z0(e),of.size>0){const t=Array.from(of);of.clear();for(const r of t)Z0(r.fn)}Ga()}function ed(){return mt.isLost()?!1:(J_(),af=typeof performance<"u"&&performance.now?performance.now():0,il||(il=!0,Q===0&&(xs=!0,Ki=null,qE())),!0)}let Ki=null;function uc(e,t=-1,r=0){if(!(!Ki||Q!==0||il))try{Ki(e,t,r)}catch{}}const KE={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},ru={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},HE={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};b.setBootStage=e=>{Ki=typeof e=="function"?e:null},b.bootTracker=({bp:e,bs:t,bt:r,cfg:i}={})=>{const a=typeof i?.loading=="string"?i.loading.trim():"",o=typeof i?.starting=="string"?i.starting.trim():"",l=a!==""&&a!==ru.runtime,s=o!==""&&o!==ru.start;let c=!1,u=!1,d=-1,p=-1,g=-1,m=0,h=t&&t.textContent||(l?a:ru.runtime),_,v;r&&h&&r.setAttribute("aria-valuetext",h);const x=(E,y=-1,A=0)=>{if(c||u&&E!=="ready")return;const T=KE[E];if(T===void 0||T<d)return;let M=HE[E],F="";if(E==="shaders"&&y>=0&&A>0){if(A!==m)m=A,g=-1;else if(T===d&&y<g)return;const C=Math.min(y,A);g=Math.max(g,C),M=.65+C/A*.29,F=s?o:`Compiling shaders \xB7 ${C}/${A}`}else E!=="ready"&&(F=T<=3?l?a:ru[E]:s?o:ru[E]);const S=E!=="ready"&&M!=null;let D=M==null?null:Math.max(0,Math.min(100,Math.round(M*100)));D!==null&&(E!=="ready"&&D>=100&&(D=99),D<p&&(D=p),p=D),d=T,e&&(D===null?_!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),_=null,v=null):(D!==_||S!==v)&&(e.className=S?"run":"",e.style.width=D+"%",r?.setAttribute("aria-valuenow",""+D),_=D,v=S)),F&&F!==h&&(t&&(t.textContent=F),r?.setAttribute("aria-valuetext",F),h=F),E==="ready"&&(c=!0,Ki===x&&(Ki=null))},w=()=>{u=!0,Ki===x&&(Ki=null)};return b.setBootStage(x),{step:x,stop:w}},b.isShaderWaiting=()=>!W&&(tr!==0||Z==="pending"&&Fu()||Z==="webgpu"&&(!xs||Au>0||Ee?.glassAwaited?.())),b.setOnFirstPresented=e=>{xs?typeof e=="function"&&Z0(e):fp=typeof e=="function"?e:null},b.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(xs)return Z0(e),()=>{};const t={fn:e};return of.add(t),()=>{of.delete(t)}};function td(){return __||W||ot>=0||typeof window<"u"&&(window.__done!==void 0||window.__shot!==void 0)}function rd(){if(Ou=!1,ol){const e=ol,t=mf;ol=0,mf=!1;try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}if(ba){try{document.removeEventListener("visibilitychange",ba)}catch{}ba=null}}function Th(){if(ys){const e=ys;ys=0;try{typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}}function VE(){ys||typeof setTimeout!="function"||(ys=setTimeout(()=>{ys=0,fo&&(fo=!1,_r=3,Li=null,rd())},nw))}function Rh(){__=!0,_r=3,Li=null,fo=!1,Th(),rd()}function Xl(){fo&&Bt.size===0&&hn.size===0&&(fo=!1,Th(),Ga())}function YE(){ba||typeof document>"u"||typeof document.addEventListener!="function"||(ba=()=>{if(!document.hidden){try{document.removeEventListener("visibilitychange",ba)}catch{}ba=null,Ga()}},document.addEventListener("visibilitychange",ba))}function Eb(e=!1){if(ei||En||!e&&Q!==0||kt.size>0||tr||Gt||Ue&&!br())return!0;if(!zt)return!1;for(let t=0;t<Ze;t++){const r=ae[t];if(!(t===Q||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||r.shaderWaitRaf||r.shaderDeferred||r.prewarmInFlight&&!Hp(r.extParallel)))return!0}return!1}function Hi(e=!1){Ou&&!Eb(e)&&(Ou=!1,Ga())}function jE(e){return!!(Eb(!1)||e&&typeof e.timeRemaining=="function"&&e.timeRemaining()<4)}function $E(){const e=new Float32Array(P*2);e[2]=8,e[3]=8,e[11]=1,e[16]=0,e[17]=0,e[18]=16,e[19]=16;const t=P;e[t+5]=13,e[t+12]=-1,e[t+14]=1;const r=f,i=je,a=Ur,o=Er,l=Vi,s=Pr.size>0?Array.from(Pr.entries()):null,c=fi,u=Qs,d=Pa.size>0?Array.from(Pa):null;try{f=e,Ur=new Float32Array(P*2),fi=new Int32Array(2),Fh(e,2),B1([[0,0,10,100],[0,20,100,80]]),vm([[0,0,8,8],[20,0,8,8]],1,null,null),Bf({n:1,box:new Float64Array(4),boxed:!1}),v0(1,16,16,1)}finally{if(f=r,je=i,Ur=a,Er=o,Vi=l,Pr.clear(),s)for(let p=0;p<s.length;p++)Pr.set(s[p][0],s[p][1]);if(fi=c,Qs=u,Pa.clear(),d)for(let p=0;p<d.length;p++)Pa.add(d[p])}}function Ga(){if(!(!xs||ol||ba||_r>=3)){if(td()){Rh();return}typeof requestIdleCallback=="function"?(mf=!0,ol=requestIdleCallback(Tb)):typeof setTimeout=="function"&&(mf=!1,ol=setTimeout(Tb,16))}}function Tb(e){if(ol=0,mf=!1,td()){Rh();return}if(typeof document<"u"&&document.hidden){YE();return}if(jE(e)){typeof requestIdleCallback=="function"?Ga():Ou=!0;return}if(_r===0){if(_r=1,Z==="webgl2"&&n&&!n.isContextLost()&&Ae&&!ut&&J&&J.width>0&&J.height>0&&Qp())try{P1()}finally{n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}Ga();return}if(_r===1){_r=2,$E(),Li?Ga():_r=3;return}if(_r===2){const t=Li;if(!t){_r=3;return}const r=Tp>=7;if(r){if(Bt.size>0||hn.size>0){fo=!0,VE();return}if(Ir.size===0){_r=3,Li=null;return}}let i=0;r&&(Gu=!0);try{i=t(Tp++)}catch{i=0}finally{r&&(Gu=!1,Z==="webgl2"&&n&&!n.isContextLost()&&n.bindTexture(n.TEXTURE_2D,null))}i&&!td()?Ga():(_r=3,Li=null)}}b.setIdlePrewarm=e=>{fo=!1,Th(),rd(),Tp=0,Li=typeof e=="function"?e:null,Li&&!td()&&_r>=3?_r=2:!Li&&_r===2&&(_r=3),Li&&xs&&Ga()};function Ah(e=!1){return e&&!cn?!1:Pb(La,()=>QE(e))}function QE(e){const t=La,r=Gs,i=Xs,a=zs;Q===0&&Je===void 0&&t>0&&zn===null&&(Je=$w());let o=Q===0&&Je,l=!1;if(o){if(n.isContextLost())return Sr(o),!1;if(!Ef()||typeof requestAnimationFrame!="function")Sr(o),o.fence?.draw&&(ti(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if(ks())return Sr(o),Gt=pt=!0,!1;if(o.fence){const S=o.fence.sync;if(ml(o.fence))S&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<wf)return hl();o.overdue=!0,ti(o.fence,!1)}o.fence.draw&&Sr(o),o.fence.failed?(l=!0,o=Je=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}if(ec.size&&Q===0){if(e&&performance.now()-px<ux&&xx(t,S=>ec.has(S)))return hl();e||ec.clear()}const s=lr.size>0&&pe(0,eE)&&xx(t,S=>!!He.get(S)?.job);kr=1,Ns=um(),Bs=(e||Os)&&Is===ji,Os=!1,Is=ji,(!o||!Gt||yn!==fn||ga!==he)&&(Sn++,cm(t,Sn));const c=Kp(t,he,!!o);if(o&&n.isContextLost())return Sr(o),!1;if(o?.turn&&!c.includes(o.turn.pend)&&Sr(o),s)return e0(c),hl();const u=Q===0&&!il&&Ki!==null;if(t>0&&c.length>0&&!l&&Ef()&&!(n.isContextLost&&n.isContextLost())&&(Q===0?typeof requestAnimationFrame=="function":!!(ae[Q]&&!ae[Q].closed&&typeof ae[Q].win.requestAnimationFrame=="function"))){e0(c);const D=typeof performance<"u"&&performance.now?performance.now():0;let C=0,H;for(let L=0;L<c.length;L++){const N=c[L],B=o&&o.overdue&&!N.done&&N.fence?.sync;jp(N)?(C++,B&&!N.fence.failed&&(o.overdue=!1)):H=N}if(o){if(c.some(L=>L.fence?.failed))Sr(o),o=Je=null;else{if(H)return Sr(o),o.fence=H.fence,o.started=D,u&&uc("shaders",-1,c.length),hl();if(Jw(c,o))return hl()}if(n.isContextLost())return!1;if(o=Je,o&&c.links)return hl()}else if(C<c.length){u&&uc("shaders",br()?C:-1,c.length),(!Rr||C>nl)&&(Rr=D||Number.MIN_VALUE,nl=C),Q===0&&ks()&&(ha=!0);const L=br()?Bp:wf;if(!(Rr>0&&D>Rr&&D-Rr>=L))return hl()}else u&&br()&&uc("shaders",C,c.length);!o&&Q===0&&Je===null&&!l&&Rr>0&&!ha&&!ks()&&C===c.length&&e1()&&!c.some(L=>L.fence?.failed)&&D>Rr&&D-Rr>=Gw&&(Je=t1())}bf(),Rr=0,nl=0,ha=!1,c.links&&Zu(c,!1),$p(c),u&&uc("draw"),v0(t,J.width/he,J.height/he,he),Js=!0;let d=Qr;Qr=!1;const p=!or||pt||si||Gt;Gt=!1,p&&(d=!1);const g=d&&!dt&&!h0();d&&!g&&(!dt||!Ae||Ae.w!==J.width||Ae.h!==J.height||h0())&&(d=!1,pt=!0);const m=!p&&!pt&&Da,h=$t.length,_=m?[]:null;if(m){for(let S=0;S<Ct;S++){const D=tt[S];D.active&&D.settleLeft>0&&$t.push([D.cx-D.hx-4,D.cy-D.hy-4,D.hx*2+8,D.hy*2+8])}for(const S of fe.slots)S.who!==0&&S.settleLeft>0&&$t.push([S.cx-S.hx-2,S.cy-S.hy-2,S.hx*2+4,S.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,pt=!0);const v=p||pt,x=!!(Ae&&Ae.w===J.width&&Ae.h===J.height&&!n.isContextLost()&&zn===null&&!Dr&&ot<0),w=!!(v&&o&&o.used&&!n.isContextLost()),E=w||v&&x||g;if((!v||E)&&Ey(w),!Ae||v&&!E)return or=!1,pt=!1,$t=[],dt=!1,lt=null,nd(t),wo=!1,id(t,r,i,a,!1,1,J.width,J.height,he,!0),Js=!1,si=Lr,dm(!0,Sn),f0(),ed();let y=L1(!v&&dt,_,h),A=null,T=!1;y&&(d||Ae.ride)&&(A=C1(Ae.ride,d,y),y=A&&A.parts),Ae.ride=null,kl.clear(),Of.clear(),$s.clear(),on=J.width,ln=J.height,$n=he,y&&vm(y,t,t>0?fi:null,[on,ln,he,r,i,a],$s,_);let M=!1;A&&(T=d&&!(o&&o.used)&&I1(A,y),T?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)):P1(),M=(T||!!ut)&&My(Ae.fb,T?null:ut.fb,y,A),T=T&&M),lt=T?null:M?ut.fb:Ae.fb;const F=M||!A;if(nd(t),wo=!1,!y||!F)id(t,r,i,a,!1,1,J.width,J.height,he,!0),si=Lr;else if(y.length){let S=!1;for(const D of y){for(let C=0;C<4;C++)le[C]=D[C];id(t,r,i,a,!0,1,J.width,J.height,he,!0),S=S||Lr}si=S}if(T)Ae.ride=A;else if(M){const S=Ae;Ae=ut,ut=S}return Js=!1,kl.clear(),Of.clear(),$s.clear(),dm(!y||!F,Sn),f0(),dt=!si,lt=null,T?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),ed()):(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.blitFramebuffer(0,0,Ae.w,Ae.h,0,0,Ae.w,Ae.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,null),ed())}function JE(e,t,r,i,a){if(Os=kb(),iT())return Os=!1,um(),f0(),em(),"quiet";const o=t*P;if(f.length<o+P&&(f=new Float32Array(o*2+P)),typeof e.subarray=="function")f.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)f[l]=e[l];return fx(f,t),f.fill(0,o,o+P),f[o]=-16,f[o+1]=-16,f[o+2]=gr+32,f[o+3]=Yt+32,f[o+8]=r,f[o+9]=i,f[o+10]=a,f[o+11]=1,f[o+16]=-1e9,f[o+17]=-1e9,f[o+18]=1e9,f[o+19]=1e9,fn++,sr=-1,La=t,Gs=r,Xs=i,zs=a,cn=!0,Ah(!1)?(em(),"presented"):"deferred"}function Mh(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const i=r.getContext("2d");if(!i)return;const a=i.createImageData(t.w,t.h);a.data.set(t.px),i.putImageData(a,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function ZE(e){if(e){if(mt.kind==="webgpu"&&typeof mt.readCanvasRgbaAsync=="function"){const t=Xt,r=Q;mt.readCanvasRgbaAsync().then(i=>{!i||Xt!==t||W||r!==0&&(!ae[r]||ae[r].closed)||Mh(e,i)}).catch(()=>{});return}Mh(e,mt.readCanvasRgba())}}function eT(){if(zn===null)return;const e=zn;zn=null,ZE(e)}const dc=new Map;let Ur=new Float32Array(0),Er=0,Vi=0;const Rb=8,Zr=new Float32Array(20*Rb);function Sh(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function Ab(e,t,r){const i=e[t+16],a=e[t+17],o=e[t+18],l=e[t+19];if(o<i||l<a)return!0;const s=e[t],c=e[t+1],u=e[t+2],d=e[t+3],p=s+u,g=c+d;let m=Math.max(Math.min(s,p)-r,i-2),h=Math.max(Math.min(c,g)-r,a-2),_=Math.min(Math.max(s,p)+r,Math.max(i,o)+2),v=Math.min(Math.max(c,g)+r,Math.max(a,l)+2);if(_<m||v<h)return!0;if(e[t+24]>0||e[t+25]>0||e[t+26]>0||e[t+27]>0){const x=e[t+60],w=e[t+61],E=e[t+62],y=e[t+63];if(m=Math.max(m,x-2),h=Math.max(h,w-2),_=Math.min(_,Math.max(x,E)+2),v=Math.min(v,Math.max(w,y)+2),_<m||v<h)return!0}if(e[t+44]>0||e[t+45]>0||e[t+46]>0||e[t+47]>0){const x=e[t+40],w=e[t+41],E=e[t+42],y=e[t+43];if(m=Math.max(m,x-2),h=Math.max(h,w-2),_=Math.min(_,Math.max(x,E)+2),v=Math.min(v,Math.max(w,y)+2),_<m||v<h)return!0}return!1}function tT(e){if(e.heads){e.allCullable=0,e.allUnclipped=0;return}const t=e.a,r=e.masks,i=e.n;let a=1/0,o=1/0,l=-1/0,s=-1/0,c=1;for(let u=0;u<i;u++){const d=u*P,p=Sh(t,d);if(p<0||!Number.isFinite(p)){e.allCullable=0,e.allUnclipped=0;return}const g=t[d],m=t[d+1],h=t[d+2],_=t[d+3],v=t[d+16],x=t[d+17],w=t[d+18],E=t[d+19];if(!Number.isFinite(g)||!Number.isFinite(m)||!Number.isFinite(h)||!Number.isFinite(_)||!Number.isFinite(v)||!Number.isFinite(x)||!Number.isFinite(w)||!Number.isFinite(E)){e.allCullable=0,e.allUnclipped=0;return}const y=g+h,A=m+_,T=Math.min(g,y)-p,M=Math.max(g,y)+p,F=Math.min(m,A)-p,S=Math.max(m,A)+p;if(T<a&&(a=T),M>l&&(l=M),F<o&&(o=F),S>s&&(s=S),c){const D=!(t[d+24]>0||t[d+25]>0||t[d+26]>0||t[d+27]>0)&&!(t[d+44]>0||t[d+45]>0||t[d+46]>0||t[d+47]>0),C=r[u]&15,H=C===15?v<=T&&w>=M&&x<=F&&E>=S:C===0&&v<=-1e5&&w>=1e5&&x<=-1e5&&E>=1e5;(!D||!H)&&(c=0)}}e.minX=a,e.minY=o,e.maxX=l,e.maxY=s,e.allCullable=1,e.allUnclipped=c&&a>=-1e5&&l<=1e5&&o>=-1e5&&s<=1e5?1:0}function rT(e){const t=e.a,r=e.n,i=new Uint32Array(t.buffer,t.byteOffset,r*P);for(let a=0;a<r;a++){const o=a*P;if(Math.round(t[o+5])===8)return 0;const l=Sh(t,o);if(l>=0&&Ab(t,o,l))return 0;for(let s=o,c=o+P;s<c;s++){const u=i[s];if(u===2147483648||(u&2147483647)>2139095040)return 0}}return 1}b.groupSet=(e,t,r,i)=>{if(e<=0)return;if(!(i>0)||t.length<i*P||r.length<i){dc.delete(e);return}const a=new Float32Array(i*P),o=new Int32Array(i);a.set(t.length===a.length?t:t.subarray(0,a.length));for(let s=0;s<i;s++)o[s]=r[s];let l=!1;for(let s=0;s<i;s++)if(a[s*P+5]===13){l=!0;break}dc.set(e,{owner:Q,a,masks:o,n:i,heads:l,allCullable:-1,allUnclipped:0,minX:0,minY:0,maxX:0,maxY:0,copy:-1})};function Mb(e,t,r,i,a,o){e[t+16]<r&&(e[t+16]=r),e[t+17]<i&&(e[t+17]=i),e[t+18]>a&&(e[t+18]=a),e[t+19]>o&&(e[t+19]=o)}function Sb(e,t,r,i,a,o,l,s,c,u,d){const p=Vi?-1:Sh(e,t);if(p>=0&&d){const h=e[t],_=e[t+1],v=e[t+2],x=e[t+3];if(s<o||c<l||Math.max(h,h+v)+i+p<o-2||Math.min(h,h+v)+i-p>s+2||Math.max(_,_+x)+a+p<l-2||Math.min(_,_+x)+a-p>c+2)return}const g=Er*P,m=Ur;m.set(e.subarray(t,t+P),g),u&&(m[g]+=i,m[g+1]+=a,r!==0&&(r&15&&(r&1&&(m[g+16]+=i),r&2&&(m[g+17]+=a),r&4&&(m[g+18]+=i),r&8&&(m[g+19]+=a)),r&240&&(r&16&&(m[g+40]+=i),r&32&&(m[g+41]+=a),r&64&&(m[g+42]+=i),r&128&&(m[g+43]+=a)),r&245760&&(r&16384&&(m[g+60]+=i),r&32768&&(m[g+61]+=a),r&65536&&(m[g+62]+=i),r&131072&&(m[g+63]+=a))),p<0&&m[g+5]===17?(m[g+32]+=i,m[g+33]+=a,m[g+34]+=i,m[g+35]+=a,m[g+36]+=i,m[g+37]+=a,m[g+38]+=i,m[g+39]+=a):r&7936&&(r&256&&(m[g+33]+=i,m[g+34]+=a),r&512&&(m[g+52]+=a),r&1024&&(m[g+54]+=a),r&2048&&(m[g+56]+=i),r&4096&&(m[g+58]+=i)),d&&Mb(m,g,o,l,s,c)),!(p>=0&&Ab(m,g,p))&&(Er++,Vi?Vi--:Math.round(m[g+5])===8&&(Vi=Math.max(0,Math.trunc(Math.fround(m[g+12]+.5)))))}function Fb(e,t,r,i){const a=Math.min(r,Math.max(1,e[t+14]|0)),o=i<Rb&&dc.get(e[t+12]|0),l=e[t+13]|0;let s=0;if(o&&o.owner===Q&&(o.heads||l>=0&&l<=o.n-a)){const u=e[t],d=e[t+1],p=e[t+16],g=e[t+17],m=e[t+18],h=e[t+19],_=!!(p||g||m||h);if(!o.heads&&!Vi){if((!i&&e[t+11]>=1||_)&&(o.allCullable<0&&tT(o),o.allCullable)){if(!i&&e[t+11]>=1)return a;if(_){if(m<p||h<g||o.maxX<=1e8&&o.minX>=-1e8&&o.maxY<=1e8&&o.minY>=-1e8&&u>=-1e8&&u<=1e8&&d>=-1e8&&d<=1e8&&(o.maxX+u<p-2.0001||o.minX+u>m+2.0001||o.maxY+d<g-2.0001||o.minY+d>h+2.0001))return a;if(o.allUnclipped&&o.minX+u>=p&&o.maxX+u<=m&&o.minY+d>=g&&o.maxY+d<=h&&o.minX+u>=-1e5&&o.maxX+u<=1e5&&o.minY+d>=-1e5&&o.maxY+d<=1e5){const w=Er*P,E=Ur,y=o.masks;E.set(l===0&&a===o.n?o.a:o.a.subarray(l*P,(l+a)*P),w);for(let A=0;A<a;A++){const T=w+A*P,M=y[l+A];E[T]+=u,E[T+1]+=d,M!==0&&(M&15&&(E[T+16]+=u,E[T+17]+=d,E[T+18]+=u,E[T+19]+=d),M&240&&(M&16&&(E[T+40]+=u),M&32&&(E[T+41]+=d),M&64&&(E[T+42]+=u),M&128&&(E[T+43]+=d)),M&245760&&(M&16384&&(E[T+60]+=u),M&32768&&(E[T+61]+=d),M&65536&&(E[T+62]+=u),M&131072&&(E[T+63]+=d)),M&7936&&(M&256&&(E[T+33]+=u,E[T+34]+=d),M&512&&(E[T+52]+=d),M&1024&&(E[T+54]+=d),M&2048&&(E[T+56]+=u),M&4096&&(E[T+58]+=u))),E[T+16]<p&&(E[T+16]=p),E[T+17]<g&&(E[T+17]=g),E[T+18]>m&&(E[T+18]=m),E[T+19]>h&&(E[T+19]=h)}return Er+=a,a}}}if(!_&&u===0&&d===0&&(o.copy<0&&(o.copy=rT(o)),o.copy))return Ur.set(l===0&&a===o.n?o.a:o.a.subarray(l*P,(l+a)*P),Er*P),Er+=a,a}const v=o.a,x=o.masks;for(let w=o.heads?0:l;w<o.n&&s<a;w++){const E=w*P;if(v[E+5]!==13){Sb(v,E,x[w],u,d,p,g,m,h,!0,_),s++;continue}const y=i*20;Zr.set(v.subarray(E,E+20),y),Zr[y]+=u,Zr[y+1]+=d,Zr[y+15]+=e[t+15],_&&(Zr[y+16]||Zr[y+17]||Zr[y+18]||Zr[y+19]?Mb(Zr,y,p,g,m,h):(Zr[y+16]=p,Zr[y+17]=g,Zr[y+18]=m,Zr[y+19]=h)),s+=Fb(Zr,y,a-s,i+1)}}const c=Math.min(a-s,Vi);return c&&(Ur.fill(0,Er*P,(Er+c)*P),Er+=c,Vi-=c),a}function nT(e,t){const r=Ur,i=1-t;let a=0;for(let o=e;o<Er;o++){const l=o*P,s=r[l+5];if(s===14){a++;continue}s===15&&(a=Math.max(0,a-1)),!a&&(r[l+11]*=i,s===0||s===16?r[l+15]*=i:(s===1&&r[l+4]>.5||s===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=i))}}function Fh(e,t){let r=0;for(;r<t&&e[r*P+5]!==13;)r++;if(r>=t)return!1;Ur.length<t*P&&(Ur=new Float32Array(2*t*P)),Er=Vi=0;for(let i=0;i<t;){const a=i*P;if(e[a+5]!==13)Sb(e,a,0,0,0,0,0,0,0,!1,!1),i++;else{const o=Er;i+=Fb(e,a,t-i,0),e[a+11]&&nT(o,e[a+11])}}return!0}b.present=(e,t,r,i,a)=>{!(or&&mt.canPresentQuiet?.())&&Fh(e,t)&&(e=Ur,t=Er);const o=mt.present(e,t,r,i,a);return o==="deferred"&&Q===0&&(pp=!0),zn!==null&&o==="presented"&&eT(),o};function kb(){return or&&!Fi&&!pt&&!Qr&&$t.length===0&&!si&&!!Ae&&dt&&Ae.w===J.width&&Ae.h===J.height}function Db(){return kb()&&!Da&&!ad()&&ot<0&&!Dr&&zn===null}function iT(){return Db()?(or=!1,!0):!1}let sr=-1;function nd(e){if(sr===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>Pi&&(console.warn("invar: instances past "+Pi*64+" not drawn: "+t),r=Pi),!Yn||r>ps){let l=ps||16;for(;l<r;)l*=2;l>Pi&&(l=r),Yn&&n.deleteTexture(Yn),Yn=u1(t_,l),ps=l}n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Yn);const i=Math.min(t,r*64),a=i>>6,o=i&63;a>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,t_,a,n.RGBA,n.FLOAT,f,0),o>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,a,o*16,1,n.RGBA,n.FLOAT,f,a*64*P),n.activeTexture(n.TEXTURE0),sr=e}function Lb(e,t){let r=0,i=0,a=0;for(let o=e;o<t;){if(Math.round(f[o*P+5])===8){o+=1+g0(o,t);continue}const l=f[o*P+20]|0;let s=o+1;if(l<0){for(;s<t&&(f[s*P+20]|0)===l;)s++;if(l!==a){a=l;const c=je&&!Qs&&$s.get(o),u=c&&c.end===s?c.m:Ml(o,s,t);u&&(!je||!Rm(u,0))&&(u.w>r&&(r=u.w),u.h>i&&(i=u.h))}}o=s}(r>ya||i>Ea)&&(R1(r,i),Oi())}function id(e,t,r,i,a,o=1,l=J.width,s=J.height,c=he,u=!1){const d=a0;a0=!!u&&o<.999;try{Pr.clear();const p=e*P;w0=b.env("INVAR_STRIPS")!=="0",Xf=b.env("INVAR_FAST_RECT")!=="0",Lr=!1,je=a;const g=lt,m=je,h=le[0],_=le[1],v=le[2],x=le[3];on=l,ln=s,$n=c,n.bindFramebuffer(n.FRAMEBUFFER,lt),n.viewport(0,0,l,s),a?(n.enable(n.SCISSOR_TEST),n.scissor(le[0],le[1],le[2],le[3])):n.disable(n.SCISSOR_TEST);let w=0;if(e&&o===1&&Xf&&l<=4096&&s<=4096&&Number.isInteger(c)&&c>=1&&c<=4&&f[0]===0&&f[1]===0&&f[2]*c===l&&f[3]*c===s&&f[11]===1&&(f[8]===0||f[8]===1)&&(f[9]===0||f[9]===1)&&(f[10]===0||f[10]===1)&&Mm(0,l/c,s/c,f[8],f[9],f[10]))for(n.clearColor(f[8],f[9],f[10],1),w=1;w<e&&zf(w);){const X=w*P;if(f[X+8]!==f[8]||f[X+9]!==f[9]||f[X+10]!==f[10]||f[X+11]!==1)break;w++}else n.clearColor(t,r,i,o);if(n.clear(n.COLOR_BUFFER_BIT),e===0){a&&(n.disable(n.SCISSOR_TEST),je=!1);return}const E=Kp(e,c),y=dl(16,to,E),A=dl(1,op,E);vt=null,jt.fill(0),Tt.fill(0),Ff.fill(0),kf=0,Ci=0,Fn=0,fm(),n.bindVertexArray(da),sr!==e&&nd(e),Oi();let T=e;for(;T>0&&Math.round(f[(T-1)*P+5])===12;)T--;Js||v0(e,l/c,s/c,c);const M=e>0?fi:null,F=new Map;x0.clear();let S=0,D=!1,C=!1,H=-1;if(!w&&o>=1&&c>0){const X=l/c,V=s/c;for(;w<T&&Mm(w,X,V,t,r,i);)w++}const L=[];let N=0;const B=Ps,K=2/(c>0?c:1),z=a?[le[0]/c-K,(s-(le[1]+le[3]))/c-K,(le[0]+le[2])/c+K,(s-le[1])/c+K]:null;let q=null;for(;w<e;){const X=f[w*P+20]|0,V=Math.round(f[w*P+5]);if(V===12){w++;continue}if(xm(V)&&(S=0),V===14){if(L.length>=i0){N++,w++;continue}const U=w*P,ee=Math.abs(f[U+7]),oe=ee<=0&&f[U+6]>.5;if(oe&&w+1<e&&Math.round(f[U+P+5])===15){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Fe),w+=2;continue}const[ge,Re,me,Se]=_0(f,U,ee,c,l,s),Ge=me-ge,Le=Se-Re,R=s-(Re+Le);if(Ge<=0||Le<=0||!oe&&ee<=0){L.push({px0:ge,py0:Re,pb0:R,w:Ge,h:Le,sigma:oe?-1:ee,active:!1}),w++;continue}if(a&&L.length===0&&(me+2<=le[0]||ge>=le[0]+le[2]+2||R+Le+2<=le[1]||R>=le[1]+le[3]+2)){const Xe=s1(w,e,!0);if(Xe>=0){!oe&&(!Ne||Ge>ai||Le>oi)&&(n.activeTexture(n.TEXTURE2),Mf(Ge,Le),Oi()),w=Xe+1;continue}}const k=L.length,ie={px0:ge,py0:Re,pb0:R,w:Ge,h:Le,sigma:oe?-1:ee,active:!0};if(!k&&!oe&&ee>0&&Number.isFinite(ee)&&Ge>0&&Le>0){const Xe=s1(w,e);if(ie.bits=c1(w,Xe),ie.bits&&ry(ie,l,s,c)){ie.cachedLevel=Fr.k,L.push(ie),w=Xe;continue}}const I=k===0&&!oe&&ge===0&&R===0&&ty(w,e);let ne=k===0&&!oe&&ge===0&&R>0&&!!ie.bits&&!xo&&!go&&!_o&&!_l&&!xl&&f[U+5]===14;if(ne){const Xe=w+1+ie.bits.length/P;ne=f[Xe*P+5]===15;for(let wt=w+1;ne&&wt<Xe;wt++){const Ke=wt*P;ne=f[Ke+5]===0&&f[Ke+6]===0&&f[Ke+21]===0&&f[Ke+22]===0&&!(M&&M[wt])&&f[Ke+53]===0&&f[Ke+55]===0&&f[Ke+57]===0&&f[Ke+59]===0}}const be=I||ne;if(be?Mf(Ge,Le):ny(k,l,s),k===0&&w+1<e&&f[U+5]===14&&f[U+P+5]===15&&f[U+7]>0&&Number.isFinite(ee)&&l1(U)&&l1(U+P)){Mf(Ge,Le),Oi(),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Fe),w+=2;continue}!C&&H>=0&&(Lb(H,e),C=!0),ie.direct=be,L.push(ie),be&&(Fr=null),lt=be?Ne[0].fb:$r[k],je=!0,le[0]=ge,le[1]=R,le[2]=Ge,le[3]=Le,n.bindFramebuffer(n.FRAMEBUFFER,lt),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),Oi(),w++;continue}if(V===15){if(N>0){N--,w++;continue}if(L.length===0){w++;continue}const U=L.pop();if(!U.active){w++;continue}const ee=L.length,oe=U.sigma<0;let ge=U.cachedLevel??0;if(!oe&&U.cachedLevel===void 0){Fr=null,U.direct||Mf(U.w,U.h);const me=Ss(U.sigma*c,3,!1);ge=me.k;const Se=me.sg,Ge=[U.w,0,0,0],Le=[U.h,0,0,0];for(let k=1;k<=3;k++)Ge[k]=Ge[k-1]+1>>1,Le[k]=Le[k-1]+1>>1;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),U.direct||(n.bindFramebuffer(n.FRAMEBUFFER,Ne[0].fb),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.READ_FRAMEBUFFER,$r[ee]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne[0].fb),n.blitFramebuffer(U.px0,U.pb0,U.px0+U.w,U.pb0+U.h,0,0,U.w,U.h,n.COLOR_BUFFER_BIT,n.NEAREST));let R=!0;for(let k=1;k<=ge&&R;k++)R=at(Ne[k-1],Ge[k-1],Le[k-1],Ne[k],Ge[k],Le[k],1,0,0,0,!0);if(R&&Se>.3){const k=h1(ge);R=at(Ne[ge],Ge[ge],Le[ge],k,Ge[ge],Le[ge],2,Se,1,0,!0)&&at(k,Ge[ge],Le[ge],Ne[ge],Ge[ge],Le[ge],2,Se,0,1,!0)}R?U.bits&&Ne[ge]?.t&&!Nf()&&(Fr={...U,tw:l,th:s,sc:c,blPyW:ai,blPyH:oi,k:ge,gamutP3:rt?1:0,bits:U.bits.slice()}):ge=0}let Re=L.length-1;for(;Re>=0&&!L[Re].active;)Re--;if(Re>=0){const me=L[Re];lt=$r[Re],je=!0,le[0]=me.px0,le[1]=me.pb0,le[2]=me.w,le[3]=me.h}else lt=g,je=m,le[0]=h,le[1]=_,le[2]=v,le[3]=x;if(Oi(),ct.set(f.subarray(w*P,(w+1)*P)),ct[0]=U.px0/c,ct[1]=U.py0/c,ct[2]=U.w/c,ct[3]=U.h/c,ct[4]=0,ct[5]=4,ct[6]=0,ct[7]=0,ct[8]=1,ct[9]=1,ct[10]=1,oe)ct[12]=U.px0/l,ct[13]=(U.pb0+U.h)/s,ct[14]=U.w/l,ct[15]=-U.h/s;else{const me=1<<ge,Se=Ne[ge].w,Ge=Ne[ge].h;ct[12]=0,ct[13]=U.h/(me*Ge),ct[14]=U.w/(me*Se),ct[15]=-U.h/(me*Ge)}ct[20]=ct[21]=ct[22]=ct[23]=0,ct.fill(0,32,40),Ds(4),Dg(rt?1:0),tm(1),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,oe?Rn[ee]:Ne[ge].t),m1(ct),n.drawArraysInstanced(n.TRIANGLES,0,6,1),n.bindTexture(n.TEXTURE_2D,Yn||Fe),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Fe),w++;continue}if(V===8){let U=Math.round(f[w*P+12]);U<0&&(U=0),w+1+U>e&&(U=e-w-1);const ee=w*P;if(U<=0||f[ee+11]<=.001||f[ee+2]<=0||f[ee+3]<=0){w+=1+U;continue}wo=!0;const oe=Si(),ge=Math.max(f[ee+7],0),Re=Math.max(f[ee+14],0),me=ge*3+Re+4;let Se=f[ee],Ge=f[ee+1],Le=f[ee]+f[ee+2],R=f[ee+1]+f[ee+3],k=1e9,ie=1e9,I=-1e9,ne=-1e9,be=!1,Xe=!1;for(let Qe=w+1;Qe<w+1+U;Qe++){const Pe=Qe*P,cs=Math.round(f[Pe+5]);if(cs===12||f[Pe+2]<=0||f[Pe+3]<=0)continue;cs!==17&&f[Pe+32]!==0&&(be=!0);const Za=cs===0&&f[Pe+23]<-.5&&f[Pe+21]===0&&f[Pe+22]===0,tl=cs===2?Math.abs(f[Pe+7])*3+(f[Pe+20]<=-2.5?14:2):Za?f[Pe+23]<=-2.5?14:9:1,fs=f[Pe]-tl,rl=f[Pe+1]-tl,gt=f[Pe]+f[Pe+2]+tl,ep=f[Pe+1]+f[Pe+3]+tl;fs<Se&&(Se=fs),rl<Ge&&(Ge=rl),gt>Le&&(Le=gt),ep>R&&(R=ep),fs<k&&(k=fs),rl<ie&&(ie=rl),gt>I&&(I=gt),ep>ne&&(ne=ep),Xe=!0}if(!Xe){w+=1+U;continue}let wt=f[ee]-me,Ke=f[ee+1]-me,St=f[ee]+f[ee+2]+me,la=f[ee+1]+f[ee+3]+me;if(!be&&f[ee+32]===0){const Qe=ge*3+2;if(wt=Math.max(wt,k-Qe),Ke=Math.max(Ke,ie-Qe),St=Math.min(St,I+Qe),la=Math.min(la,ne+Qe),St<=wt||la<=Ke){w+=1+U;continue}}else wt=Se-me,Ke=Ge-me,St=Le+me,la=R+me;const zr=Math.floor(wt*oe)/oe,sa=Math.floor(Ke*oe)/oe,Ht=Math.min(Math.max(1,Math.ceil((St-zr)*oe)),Math.max(Qn(),2048)),Zt=Math.min(Math.max(1,Math.ceil((la-sa)*oe)),Math.max(Jn(),2048));if(z&&!L.length&&!Fl(q||(q=Bf(js(e))),w,z)){for(let Qe=w+1;Qe<=w+U;Qe++){const Pe=f[Qe*P+20]|0;Pe>0&&Pe<=It&&!ht.get(Pe)?.tex&&(Lr=!0)}(!Lt||Ht>ni||Zt>ii)&&(n.activeTexture(n.TEXTURE2),A1(Ht,Zt),Oi()),w+=1+U;continue}A1(Ht,Zt);const Zo=vt;n.bindFramebuffer(n.FRAMEBUFFER,Lt[0].fb),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Fe),n.viewport(0,0,Ht,Zt),n.enable(n.SCISSOR_TEST),n.scissor(0,0,Ht,Zt),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),_l=zr,xl=sa,go=Ht/oe,_o=Zt/oe,xo=Zt,yt++;let Wr=w+1,Vc=w+1+U;for(;Wr<Vc;){const Qe=f[Wr*P+20]|0,Pe=Math.round(f[Wr*P+5]);if(Pe===5||Pe===6||Pe===8||Pe===9||Pe===12||Pe===14||Pe===15||Qe<0){Wr++;continue}const cs=fl(Pe);let Za=Wr+1;for(;Za<Vc&&(f[Za*P+20]|0)===Qe;){const gt=Math.round(f[Za*P+5]);if(gt===5||gt===6||gt===8||gt===9||gt===12||gt===14||gt===15||(cs?gt!==Pe:fl(gt)))break;Za++}let tl=Fe,fs=1,rl=null;if(Qe>It){const gt=Eo(Qe);if(!gt||!gt.tex){Wr=Za;continue}tl=gt.tex,rl=gt}else if(Qe>0){const gt=ht.get(Qe);gt&&gt.tex?(tl=gt.tex,fs=gt.mips||1,rl=gt):Lr=!0}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,tl),Ds(cs?Pe:_n),Dg(tv(Qe,rl)),tm(fs),Xi(Wr,Za-Wr),Wr=Za}const Rt=[Ht,Ht+1>>1,(Ht+1>>1)+1>>1],ca=[Zt,Zt+1>>1,(Zt+1>>1)+1>>1],Kn=ge*oe;let{k:At,sg:Yc}=Ss(Kn,2,!0);if(Kn>.25){n.disable(n.BLEND),Pf();let Qe=!0;for(let Pe=1;Pe<=At&&Qe;Pe++)Qe=at(Lt[Pe-1],Rt[Pe-1],ca[Pe-1],Lt[Pe],Rt[Pe],ca[Pe],1,0,0,0);Qe&&Yc>.3&&(Qe=at(Lt[At],Rt[At],ca[At],Lt[3],Rt[At],ca[At],2,Yc,1,0)&&at(Lt[3],Rt[At],ca[At],Lt[At],Rt[At],ca[At],2,Yc,0,1)),Qe||(At=0)}else At=0;_l=0,xl=0,go=0,_o=0,xo=0,vt=Lt[At].t;const ls=Lt[At].w,ss=Lt[At].h,el=1<<At;jt[0]=oe/el/ls,jt[1]=-oe/el/ss,jt[2]=-(zr*oe)/el/ls,jt[3]=(Zt+sa*oe)/el/ss,Tt[0]=.5/ls,Tt[1]=.5/ss,Tt[2]=(Rt[At]-.5)/ls,Tt[3]=(ca[At]-.5)/ss,Oi(),Ds(8),Xi(w,1),vt=Zo,n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Fe),w+=1+U;continue}const $=V===9,se=X>=0&&V!==6&&fl(V),re=X===0&&V===0&&zf(w)&&H_(),ue=X===0&&!re,_e=ue?qp(V,w*P):V;let xe=_e;ue&&(_e===16||_e===1)&&yf(w*P,c)&&(xe=_e===16?y:A);const te=M&&X>=0?M[w]:0;let G=w+1;for(;G<e&&(f[G*P+20]|0)===X;){const U=Math.round(f[G*P+5]);if(U===8||U===14||U===15||U===9!==$||(X<0||se?U!==V:!$&&fl(U))||X===0&&V===0&&zf(G)!==re||ue&&(V===0||V===11)&&qp(V,G*P)!==_e||X>=0&&(M?M[G]:0)!==te)break;xe!==_e&&!yf(G*P,c)&&(xe=_e),G++}if(X<0){const U=X!==S;wo=!0,H<0&&(H=w);const ee=U&&a&&!L.length&&$s.get(w);if(ee&&ee.end===G&&!Pa.has(X)&&Rm(ee.m,2)){S=X,D=!1,w=G;continue}if(C||(C=!0,Lb(H,e)),X!==S&&(D=Iy(w,G,e,T,t,r,i,B,M),S=X,D&&L.length===0&&b0>=0&&Pa.has(X)&&(x0.add(b0),F.set(X,{bt:vt,map:Float32Array.from(jt),uvc:Float32Array.from(Tt)}))),D){L.length===0&&E1(w,G,Ff,Sn,U);const oe=V===6&&f[w*P+23]>0,ge=(Re,me,Se)=>{if(Se&&jr&&jr.u.u_through){const Ge=Ci,Le=jr.u.u_through;for(let R=0;R<me;R++){const k=Re+R;Ci=2,n.uniform1f(Le,2),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),Xi(k,1),Ci=Ge,n.uniform1f(Le,Ge),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),Xi(k,1)}return}Xi(Re,me)};if(V===6&&!oe){let Re=w;for(;Re<G;){const me=$u(Re*P);let Se=Re+1;for(;Se<G&&$u(Se*P)===me;)Se++;Ds(dl(me,us[me],E)),ge(Re,Se-Re,Ci>.5),Re=Se}}else{const Re=V===6?6:fl(V)?V:_n;Ds(Re),ge(w,oe?1:G-w,(V===6||V===5&&f[w*P+22]<-.5)&&Ci>.5)}}w=G;continue}const j=G;if(re){for(;w<G&&f[w*P+11]===0;)w++;if(w===G)continue;for(;f[(G-1)*P+11]===0;)G--}if(je&&z&&L.length===0&&!$&&V!==17&&(X===0||X>It||ht.get(X)?.tex)){const U=q||(q=Bf(js(e)));let ee=!1;for(let oe=w;oe<G;oe++)if(Fl(U,oe,z)){ee=!0;break}if(!ee){w=j;continue}}let ce=!1,de=null,De=null,nt=null;if(te<0){const U=F.get(te);U&&(de=vt,De=Float32Array.from(jt),nt=Float32Array.from(Tt),vt=U.bt,jt.set(U.map),Tt.set(U.uvc),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Fe),yt++,ce=!0)}const Oe=()=>{ce&&(vt=de,jt.set(De),Tt.set(nt),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,vt||Fe),yt++)};re?(_t=fa,Wt(fa),n.uniform2f(Jc,l/c,s/c),n.uniform1f(Zc,c),n.uniform1f(ef,s-n0()),n.uniform1i(tf,i1())):(ue&&se&&(xe=dl(xe,us[xe],E)),Ds(se?xe:_n));const it=$?null:Eo(X),xt=Q===0||X>Lo&&X<=we,ve=!it||!it.tex?null:xt?it.tex:SA(ae[Q],X,it);if(!$&&X>It&&!ve){X>we&&(Lr=!0),Oe(),w=j;continue}if(!$&&X>0&&X<=It&&!ve&&(Lr=!0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,ve||Fe),!re){let U;if(!$&&!xt&&X>0&&X<=Lo){const ee=ae[Q]&&ae[Q].texs?ae[Q].texs.get(X):null;ee&&ee.gamutP3!==void 0&&(U=ee.gamutP3)}Dg($?rt?1:0:tv(X,it,U)),tm(ve&&X>0&&X<=It&&it&&it.mips?it.mips:1)}$?(n.enable(n.BLEND),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),Xi(w,G-w),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA)):X===0?Wy(w,G,e):Xi(w,G-w),Oe(),w=j}x0.clear(),L.length>0&&(lt=g,je=m,le[0]=h,le[1]=_,le[2]=v,le[3]=x,n.bindFramebuffer(n.FRAMEBUFFER,lt)),(a||L.length>0)&&n.disable(n.SCISSOR_TEST),je=!1}finally{a0=d}}const ke=new Map,Lo=8388608,zl=e=>e.kind===1||e.kind===6;function pc(e){e.inPicture&&!W&&pe(e.wid,()=>{sr=yn=-1,pt=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&Xr(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function nu(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!W&&!e.doc.hidden&&pe(e.wid,()=>s0(e.wid)))}function ad(){if(lu[Q].size)return!0;for(const e of ke.values())if(e.wid===Q&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function aT(e){const t=e.el,r=t.videoWidth,i=t.videoHeight;if(t.readyState<2||!r||!i||t.error||e.doc.hidden||e.videoDenied)return!1;const a=bt();if((a?e.wgpuView:e.tex&&e.context===n&&e.glGen===wn)&&!e.videoDirty)return e.videoValid;try{if(a){if(!Tv(e,t))return!1}else{if(!n||n.isContextLost()||r>Pi||i>Pi||(n.activeTexture(n.TEXTURE1),(!e.tex||e.context!==n||e.glGen!==wn)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=n,e.glGen=wn,e.tex=Wg(),!e.tex)))return!1;n.bindTexture(n.TEXTURE_2D,e.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.gamutP3=n.unpackColorSpace==="display-p3"?1:0}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return ji++,!0}function Pb(e,t){if(XT(e),!ke.size)return t();on=J.width,ln=J.height,$n=he;const r=js(e),i=[],a=f;for(const o of ke.values())zl(o)&&o.wid===Q&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],s=l*P,c=ke.get(a[s+20]-Lo);if(!c||!zl(c)||c.wid!==Q||c.clip.style.display==="none")continue;const u=Math.max(0,a[s],a[s+16]),d=Math.max(0,a[s+1],a[s+17]),p=Math.min(on/he,a[s]+a[s+2],a[s+18]),g=Math.min(ln/he,a[s+1]+a[s+3],a[s+19]);if(!(p<=u||g<=d))for(const[m,h]of r.tidAt){if(h[0]<=l||r.kind[h[0]]!==5&&r.kind[h[0]]!==6)continue;const _=z1(r,m,e,he,null);if(!_||p<=_[0]||u>=_[2]||g<=_[1]||d>=_[3])continue;const v=c.videoRect,x=!!c.inPicture;c.sampled=!0,c.videoRect=[u,d,p-u,g-d],c.inPicture=c.videoValid=aT(c),x!==c.inPicture&&(sr=yn=-1,c.inPicture||ji++),or&&!pt&&(x!==c.inPicture||c.inPicture&&c.videoDirty)&&($t.push(c.videoRect),v&&Qr&&$t.push(v)),c.videoDirty=c.doc.hidden,c.inPicture&&i.push(l);break}}for(const o of ke.values())if(!(o.wid!==Q||!o.videoRect||o.sampled)){if(o.inPicture&&(sr=yn=-1,ji++),o.inPicture&&or&&!pt){const[l,s,c,u]=o.videoRect;$t.push(o.videoRect),Qr&&$t.push([l+Tl/he,s+Rl/he,c,u])}o.videoRect=null,o.inPicture=!1}if(!i.length)return t();for(const o of i)r.kind[o]=a[o*P+5]=4;try{return t()}finally{for(const o of i)a[o*P+5]=9,r.f32===a&&(r.kind[o]=9)}}function Cb(e,t,r){t.frameGen=0,t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null,t.frameStamp=null;const i=(o,l)=>{if(o!==t.frameGen)return;if(t.frameRequest=null,t.frameRaf=null,W||!ke.has(e)){t.frameGoing=!1;return}const s=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;s!==t.frameStamp&&(t.frameStamp=s,nu(t),sT(e,t)),cr(e),!W&&!r.paused&&!r.ended&&ke.has(e)?a():t.frameGoing=!1},a=()=>{if(W){t.frameGoing=!1;return}const o=t.frameGen;r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback((l,s)=>i(o,s)):t.frameRaf=requestAnimationFrame(()=>i(o))};r.addEventListener("playing",()=>{!W&&!t.frameGoing&&(t.frameGoing=!0,a())})}function Ub(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=e.frameStamp=null,e.frameGoing=!1,e.frameGen++}const oT=-5,iu=-6;function Nb(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function lT(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?oT:iu}const mc=(e,t,r)=>!W&&ke.get(e)===t&&t.camGen===r;function od(e){const t=e.stream;e.stream=null,e.lumaAsk=e.luma=null,Nb(t),Ub(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,pc(e)}function Ib(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&pe(e.wid||0,()=>b.viewPlace(e.id,...e.placed))}function au(e,t,r){od(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,za(e,t,-1),cr(e)}function sT(e,t){const r=t.lumaAsk,i=t.el;if(!r||!t.stream||!mc(e,t,r.gen)||!(i.readyState>=2))return;const a=i.videoWidth|0,o=i.videoHeight|0;if(a<=0||o<=0)return;const l=r.max>0?Math.min(1,r.max/Math.max(a,o)):1,s=Math.max(1,Math.round(a*l)),c=Math.max(1,Math.round(o*l));try{const u=t.lumaCanvas||(t.lumaCanvas=document.createElement("canvas"));u.width!==s&&(u.width=s),u.height!==c&&(u.height=c);const d=u.getContext("2d",{willReadFrequently:!0});if(!d)return;d.drawImage(i,0,0,s,c);const p=d.getImageData(0,0,s,c).data,g=new Uint8Array(s*c);for(let m=0,h=0;m<g.length;m++,h+=4)g[m]=77*p[h]+150*p[h+1]+29*p[h+2]>>8;t.luma={data:g,w:s,h:c}}catch{return}t.lumaAsk=null,b.requestFrame()}function Bb(e,t){const r=++t.camGen;od(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,Ib(t),cr(e);const i=Vr.navigator||(typeof navigator<"u"?navigator:null),a=i?i.mediaDevices:null;if(Vr.isSecureContext===!1||!a||typeof a.getUserMedia!="function"){au(e,t,iu);return}const o=l=>{try{return Promise.resolve(a.getUserMedia(l))}catch(s){return Promise.reject(s)}};o({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if(mc(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return o({video:!0,audio:!1});throw l}).then(l=>{if(!mc(e,t,r)){Nb(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{mc(e,t,r)&&t.stream===l&&au(e,t,iu)})}catch{}let s;try{s=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{s=void 0}t.mirrored=s==="user"?!0:s==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,Ib(t),t.el.srcObject=l;const c=()=>{mc(e,t,r)&&t.stream===l&&au(e,t,iu)};let u;try{u=t.el.play?.()}catch{c();return}u&&typeof u.catch=="function"&&u.catch(c),cr(e)},l=>{mc(e,t,r)&&au(e,t,lT(l))})}let Ob=0,cT=0,Yi=null;function kh(){if(!Yi){Yi=Be.createElement("div"),Yi.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",Be.body.insertBefore(Yi,Be.body.firstChild);const e=J||Be.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return Yi}const fT=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),uT='<script>(function(P,S){"use strict";var s=P.postMessage.bind(P);window.invarHost={post:function(t){s({invarSaid:typeof t==="string"?t:S(t)},"*")}};addEventListener("message",function(e){if(e.source===P&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)})})(parent,String);<\/script>',Dh=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},Gb=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of ke.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,Dh(t),b.requestFrame())};window.addEventListener("message",Gb);const ld=e=>`${b.siteName||"mbui"}-preview-${e}`,dT=e=>e.startsWith(ld("")),Lh=(e,t)=>{e.said.push(JSON.stringify(t)),b.requestFrame()},sd=(e,t)=>{e.bridged!==!1&&Lh(e,{said:JSON.stringify(t)})},pT=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},mT=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),hT=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),Lh(e,{gone:t.id})):t.type==="socket"?sd(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?sd(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?sd(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&sd(e,{p:"sendBinary",sid:t.sid,b64:pT(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),Lh(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},Wl=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},cd=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:ld("nav"),action:t,path:r},e.origin)},Xb=e=>{if(!(typeof e.data?.type!="string"||!dT(e.data.type)))for(const t of ke.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(ld("").length);if(r==="ready"&&!t.port){const{port1:i,port2:a}=new MessageChannel;t.port=i,i.onmessage=o=>hT(t,o.data),e.source.postMessage({type:ld("port"),streams:!0},t.origin,[a])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},b.requestFrame())}};window.addEventListener("message",Xb);let Xa=null,_i=[];const gT=e=>e.kind===3&&e.seen&&e.touch!=="through",Ph=()=>{if(!J||!Ic)return;const e=[...ke.values()].filter(r=>(r.wid||0)===Q&&gT(r));J.style.pointerEvents=e.length?"none":"",e.length&&!Xa&&(Xa=Be.createElement("div"),Xa.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",Be.body.insertBefore(Xa,kh()),Ic(Xa));const t=e.flatMap(r=>r.covers);for(;_i.length>t.length;)_i.pop().remove();t.forEach(([r,i,a,o],l)=>{_i[l]||(_i[l]=Be.createElement("div"),_i[l].style.cssText="position:fixed;z-index:2;touch-action:none",Be.body.appendChild(_i[l]),Ic(_i[l])),Object.assign(_i[l].style,{left:r+"px",top:i+"px",width:a-r+"px",height:o-i+"px"})})},fd=e=>{(e===0||aa(e))&&pe(e,Ph)};b.viewSiteNext=e=>{const t=ke.get(e);return t&&t.said&&t.said.length?t.said.shift():""},b.viewSiteBody=(e,t)=>{const r=ke.get(e),i=r&&r.bodies&&r.bodies.get(t);return i&&r.bodies.delete(t),i||new Uint8Array(0)},b.viewSiteHead=(e,t,r,i)=>{const a=ke.get(e);!a||a.kind!==3||Wl(a,{id:t,head:{status:r,headers:JSON.parse(i)}})},b.viewSiteChunk=(e,t,r)=>{const i=ke.get(e);if(!i||i.kind!==3)return;const a=new Uint8Array(r);Wl(i,{id:t,chunk:a},[a.buffer])},b.viewSiteEnd=(e,t,r)=>{const i=ke.get(e);!i||i.kind!==3||Wl(i,r?{id:t,error:r}:{id:t,end:!0})},b.viewSiteState=e=>{const t=ke.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},b.viewSiteLoad=(e,t)=>{const r=ke.get(e);r&&r.kind===3&&cd(r,"go",t)},b.viewTell=(e,t,r)=>{const i=ke.get(e);if(i&&t===5){i.clip.style.zIndex=String(++Ob);return}if(i&&i.kind===3){if(t===2)i.touch=r.split(" ")[0],i.el.style.pointerEvents=i.touch==="through"?"none":"auto",fd(i.wid||0);else if(t===4){const a=r?r.split(" ").map(Number):[];i.covers=[];for(let o=0;o+3<a.length;o+=4)i.covers.push(a.slice(o,o+4));fd(i.wid||0)}else if(t===7){const[a,o,l,s,c]=JSON.parse(r);if(o==="open")Wl(i,{type:"socket-open",sid:a,protocol:l});else if(o==="text")Wl(i,{type:"socket-message",sid:a,text:l});else if(o==="binary"){const u=mT(l);Wl(i,{type:"socket-message",sid:a,binary:u},[u.buffer])}else o==="close"&&Wl(i,{type:"socket-close",sid:a,code:l,reason:s,failed:c})}return}!i||i.kind!==2||t===1&&(i.scripts.push(r),Dh(i))};const za=(e,t,r)=>{t.ready||!ke.has(e)||(t.ready=!0,et(S_,e,r))};b.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==4&&e!==6&&e!==7&&!(e===3&&b.siteFrame))return 0;if(e===7){const c=t.indexOf(`
`),u=c<0?"":t.slice(0,c);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(u)?null:JSON.parse(u)}catch{d=null}if(d===null||typeof d!="object"||Array.isArray(d)||!Object.keys(d).every(p=>p==="media_needs_tap")||"media_needs_tap"in d&&typeof d.media_needs_tap!="boolean")return 0;t=t.slice(c+1),e=2}if(e===6&&t!=="front"&&t!=="back")return 0;let r=null;if(e===4){const c=Number(t);if(!Number.isInteger(c)||c<=0||(r=Ve.get(c),!r||r.closed||r.videoBinding||r.layerView))return 0}let i=!0;if(e===3&&t.indexOf(`
`)>=0){const c=t.indexOf(`
`),u=t.slice(c+1);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(u)?null:JSON.parse(u)}catch{d=null}const p=d!==null&&typeof d=="object"&&!Array.isArray(d)&&Object.keys(d).every(g=>g==="media_ask"||g==="bridged")&&(!("media_ask"in d)||typeof d.media_ask=="boolean")&&(!("bridged"in d)||typeof d.bridged=="boolean");if(p&&d.bridged===!1&&(i=!1),t=t.slice(0,c),!p||/[\r\u0000]/.test(t))return 0}const a=++cT,o=c=>(Be||document).createElement(c),l=o("div");l.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===4||e===6?"#000":"#fff");const s={kind:e,clip:l,wid:Q,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(fT(s),e===1){const c=o("video");c.playsInline=!0;for(const u of["loadeddata","seeked","emptied","error","resize"])c.addEventListener(u,()=>nu(s));c.style.cssText="position:absolute;object-fit:fill",c.addEventListener("loadedmetadata",()=>{s.state=1,s.info[0]=c.duration*1e3,s.info[3]=c.videoWidth,s.info[4]=c.videoHeight,cr(a)}),c.addEventListener("loadeddata",()=>{s.info[6]=1,za(a,s,1),cr(a)}),c.addEventListener("error",()=>{s.state<0||(s.state=c.error?.code===4||c.error?.code===3?-4:-1,za(a,s,-1),cr(a))});for(const u of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])c.addEventListener(u,()=>cr(a));c.addEventListener("seeked",()=>{if(s.pendingSeek!==null){const u=s.pendingSeek;s.pendingSeek=null;const d=Math.max(0,u.ms/1e3);u.near&&typeof c.fastSeek=="function"?c.fastSeek(d):c.currentTime=d}cr(a)}),Cb(a,s,c),s.el=c,s.type=t,s.scrubbing=!1,s.pendingSeek=null,s.ask=u=>{const d={id:++s.nextRead,offset:u,length:4194304};s.reads.push(d),s.waiting.set(d.id,d),s.ready||et(S_,a,0),b.requestFrame()},s.ask(0)}else if(e===4){const c=o("canvas");c.style.cssText="position:absolute;pointer-events:none",s.el=c,s.streamId=r.id,s.state=1,s.info[6]=1,s.ctx2d=null,s.gl2=null,s.gl2Res=null,s.wgpuCtx=null,s.wgpuDeviceGen=0,s.wgpuColorSpace=null,s.drawnGen=-1,s.pointerEl=null,s.pointerUrl=null,s.closed=!1,n2(s,c),r.layerView=s,r.shown&&bc(r,s)}else if(e===6){const c=o("video");c.muted=!0,c.playsInline=!0,c.autoplay=!0,c.setAttribute("muted",""),c.setAttribute("playsinline",""),c.style.cssText="position:absolute;object-fit:cover";for(const p of["loadeddata","emptied","resize"])c.addEventListener(p,()=>nu(s));s.id=a,c.addEventListener("error",()=>{s.stream&&ke.get(a)===s&&au(a,s,iu)});const u=()=>{!s.stream||!c.videoWidth||!c.videoHeight||(s.info[3]=c.videoWidth,s.info[4]=c.videoHeight,cr(a))};c.addEventListener("loadedmetadata",u),c.addEventListener("resize",u);const d=()=>{!s.stream||c.error||s.state===1||!(c.readyState>=2)||!(c.videoWidth>0)||!(c.videoHeight>0)||(s.state=1,s.info[3]=c.videoWidth,s.info[4]=c.videoHeight,s.info[6]=1,za(a,s,1),cr(a))};c.addEventListener("loadeddata",d),c.addEventListener("playing",d),Cb(a,s,c),s.el=c,s.front=t==="front",s.mirrored=s.front,s.camGen=0,s.stream=null}else if(e===3){const c=o("iframe");c.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const u=new URL(b.siteFrame,location.href);s.origin=u.origin,s.bridged=i,s.nonce=crypto.randomUUID(),s.said=[],s.bodies=new Map,s.covers=[],s.scale=1,s.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},u.searchParams.set("n",s.nonce),u.searchParams.set("path",t),c.src=u.href,c.addEventListener("load",()=>{s.state=1,s.info[6]=1,za(a,s,1),cr(a)}),c.addEventListener("error",()=>{s.state=-1,za(a,s,-1),cr(a)}),s.el=c}else{const c=o("iframe");c.setAttribute("sandbox","allow-scripts"),c.style.cssText="position:absolute;border:0;background:#fff",c.addEventListener("load",()=>{s.state=1,s.info[6]=1,za(a,s,1),s.there=!0,Dh(s),cr(a)}),c.addEventListener("error",()=>{s.state=-1,za(a,s,-1),cr(a)}),s.said=[],s.scripts=[],s.there=!1,c.srcdoc=uT+t,s.info[5]=new TextEncoder().encode(t).length,s.el=c}return l.appendChild(s.el),l.style.zIndex=String(++Ob),s.layer=kh(),s.doc=Be,s.layer.appendChild(l),ke.set(a,s),e===4&&vd(r),e===6&&Bb(a,s),a},b.viewPlace=(e,t,r,i,a,o,l,s,c,u,d=0,p=0,g=0,m=0)=>{const h=ke.get(e);if(!h)return;const _=kh();if(h.layer!==_){const T=h.wid||0;if(zl(h)&&pc(h),h.wid=Q,h.layer=_,h.doc!==Be)if(h.doc=Be,h.kind===3){h.port&&(h.port.close(),h.port=null);try{const M=new URL(h.el.src,location.href);M.searchParams.set("path",h.at&&h.at.path||"/"),h.el.src=M.href}catch{}}else h.kind===2&&(h.there=!1);_.appendChild(h.clip),T!==Q&&fd(T)}zl(h)&&!u&&h.inPicture&&nu(h),Object.assign(h.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,s-o)+"px",height:Math.max(0,c-l)+"px",display:u?"block":"none"});const v=Math.max(0,Math.min(i,a)/2),x=1.5/(he||1),w=T=>{const M=Math.min(Math.abs(T),v);if(!(M>0))return 0;const F=T<0?0:Math.min(Math.max((v-M)/(.25*M),0),1),S=2+.8284271247461903*F,D=Math.min(M*(1+.25*F),v),C=(Math.SQRT2*D*(1-2**(-1/S))*.995-x)/(Math.SQRT2-1);return Math.max(0,Math.min(C,M*(1-1.5*Math.sqrt(x/M))))},E=[d,p,g,m].map(w),y=E.some(T=>T>0);h.kind===6&&h.mirrored&&E.splice(0,4,E[1],E[0],E[3],E[2]);const A=h.scale||1;if(Object.assign(h.el.style,{left:t-o+"px",top:r-l+"px",width:i/A+"px",height:a/A+"px",borderRadius:y?E.map(T=>T/A+"px").join(" "):"",overflow:y?"hidden":""}),(h.kind===3||h.kind===4||h.kind===6)&&(h.placed=[t,r,i,a,o,l,s,c,u,d,p,g,m]),h.kind===4){const T=Ve.get(h.streamId);if(vd(T),T&&T.shown&&u&&i>0&&a>0){const M=i2(h),F=Math.max(1,Math.round(i*M.dpr)),S=Math.max(1,Math.round(a*M.dpr));(!h.ctx2d&&(h.el.width!==F||h.el.height!==S)||h.drawnGen!==T.shownGen)&&su(T,h)}}if(h.kind===3&&(h.el.style.transform=A===1?"":`scale(${A})`,h.seen=u&&s>o&&c>l?[o,l,s,c]:null,Ph()),u&&b.log&&b.env("INVAR_DRAW_LOG")==="1"){const T=he||1,M=h.el.getBoundingClientRect(),F=h.clip.getBoundingClientRect(),S=J||(Be||document).querySelector("canvas"),D=S?S.getBoundingClientRect():{left:0,top:0},C=N=>N.toFixed(4),H=(Vr.getComputedStyle?Vr:window).getComputedStyle(h.el),L=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(N=>parseFloat(H[N])||0);b.log(`VIEWAT ${e} ${C((M.left-D.left)*T)} ${C((M.top-D.top)*T)} ${C(M.width*T)} ${C(M.height*T)} ${C((F.left-D.left)*T)} ${C((F.top-D.top)*T)} ${C((F.right-D.left)*T)} ${C((F.bottom-D.top)*T)} ${C(Math.max(...L)*T)} ${L.map(N=>C(N*T)).join(" ")}`)}},b.viewClose=e=>{const t=T0(ke,Lo,e);if(t){if(ud(t),t.kind===1&&(Ub(t),pc(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===4){t.closed=!0;const r=Ve.get(t.streamId);if(r&&(Qi.delete(r),r.layerView===t&&(r.layerView=null)),t.pointerEl&&(t.pointerEl.remove(),t.pointerEl=null),t.pointerUrl=null,t.wgpuCtx){try{t.wgpuCtx.unconfigure()}catch{}t.wgpuCtx=null}bd(t),t.ctx2d=null}t.kind===6&&(t.camGen++,od(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),fd(t.wid||0)}},b.viewControl=(e,t,r)=>{const i=ke.get(e);if(i&&i.kind===3){t===5?cd(i,"back"):t===6?cd(i,"forward"):t===7?cd(i,"reload"):t===8&&r>0&&r!==i.scale&&(i.scale=r,i.placed&&b.viewPlace(e,...i.placed));return}if(i&&i.kind===6){if(t===30){const o=r>0;o!==i.front&&(i.front=o,Bb(e,i));return}if(t===31){i.luma=null,i.lumaAsk=i.state<0?null:{max:r>0?Math.min(2147483647,Math.max(1,Math.floor(r))):0,gen:i.camGen};return}if(t!==21&&t!==22&&t!==23)return}else if(!i||i.kind!==1)return;const a=(o,l)=>{const s=Math.max(0,o/1e3);l&&typeof i.el.fastSeek=="function"?i.el.fastSeek(s):i.el.currentTime=s};if(t===1)i.pendingSeek=null,i.el.play().catch(()=>{});else if(t===2)i.pendingSeek=null,i.el.pause();else if(t===9){if(i.scrubbing=r>0,!i.scrubbing&&i.pendingSeek!==null&&!i.el.seeking){const o=i.pendingSeek;i.pendingSeek=null,a(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;i.scrubbing&&i.el.seeking?i.pendingSeek={ms:r,near:o}:(i.pendingSeek=null,a(r,o))}else t===4?i.el.playbackRate=r:t===10?i.el.volume=Math.max(0,Math.min(1,r)):t===21?(ud(i),zb(e,i,qb(i))):t===22?_T(e,i,r):t===23&&ud(i)};function zb(e,t,r){t.still=r&&r.length?r:null,t.grab=t.still?"2":"-1";const i=t.grabGen,a=t.still?1:-1;queueMicrotask(()=>{!W&&ye&&ke.get(e)===t&&t.grabGen===i&&ye(pw,e,a)})}function ud(e){e.grabGen=(e.grabGen||0)+1,e.grab=void 0,e.still=null}function _T(e,t,r){ud(t);const i=t.grabGen,a=l=>{!W&&ke.get(e)===t&&t.grabGen===i&&zb(e,t,l)},o=()=>a(null);try{const l=Wb(t,r);if(!l){o();return}l.toBlob(s=>{s?s.arrayBuffer().then(c=>a(new Uint8Array(c))).catch(o):o()},"image/jpeg",.9)}catch{o()}}b.viewText=(e,t)=>{const r=ke.get(e);if(!r||t!==2||r.grab===void 0)return"";const i=r.grab;return r.grab=void 0,i},b.viewStill=e=>{const t=ke.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return qb(t)},b.viewLuma=e=>{const t=ke.get(e),r=t&&t.luma||null;return r&&(t.luma=null),r};function Wb(e,t){if(!e||!e.el||typeof document>"u")return null;const r=e.el,i=(r.tagName||"").toUpperCase();if(i!=="VIDEO"&&i!=="CANVAS"||i==="VIDEO"&&typeof r.readyState=="number"&&r.readyState<2)return null;const a=i==="VIDEO"?r.videoWidth|0:r.width|0,o=i==="VIDEO"?r.videoHeight|0:r.height|0;if(a<=0||o<=0)return null;const l=t>0?Math.min(1,t/Math.max(a,o)):1,s=Math.max(1,Math.round(a*l)),c=Math.max(1,Math.round(o*l)),u=document.createElement("canvas");u.width=s,u.height=c;const d=u.getContext("2d");return d?(e.kind===6&&e.mirrored&&(d.translate(s,0),d.scale(-1,1)),d.drawImage(r,0,0,s,c),u):null}function qb(e){try{const t=Wb(e,0);if(!t)return new Uint8Array(0);const r=t.toDataURL("image/png"),i=r.indexOf(",");if(i<0)return new Uint8Array(0);const a=atob(r.slice(i+1)),o=new Uint8Array(a.length);for(let l=0;l<a.length;l++)o[l]=a.charCodeAt(l);return o}catch{return new Uint8Array(0)}}b.viewInfo=(e,t)=>{const r=ke.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const i=r.el.buffered,a=r.el.currentTime;r.info[8]=0;for(let o=0;o<i.length;o++)i.start(o)<=a+.001&&(r.info[8]=Math.max(r.info[8],i.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let i=0;i<10;i++)t[i]=r.info[i]||0;return r.state};const Ch=new Float64Array(10);function cr(e){const t=ke.get(e);if(!t)return;const r=b.viewInfo(e,Ch);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((i,a)=>i===Ch[a])||(t.stoodState=r,t.stoodSaid=Array.from(Ch),et(_w,e,0))}b.viewReadNext=(e,t)=>{const r=ke.get(e),i=r&&r.reads.shift();return i?(t[0]=i.offset,t[1]=i.length,i.id):0},b.viewReadAnswer=(e,t,r,i,a)=>{const o=ke.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!a||i===-2)&&o.waiting.delete(t),i===-2){o.state=-1,za(e,o,-1),cr(e);return}const s=new Uint8Array(r);if(o.parts.push(s),o.have+=s.length,l.got=(l.got||0)+s.length,o.info[5]=o.have,cr(e),i>=0&&(o.total=i),!a){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const ht=new Map;let Uh=0;function xT(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),i=r.getUint32(8,!0),a=r.getUint32(12,!0);return i<=0||a<=0||i>16384||a>16384||i*a*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:i,h:a,pixels:new Uint8Array(t.buffer,t.byteOffset+16,i*a*4)}}function Kb(e,t,r,i,a,o,l,s){const c=t*r,u=c*2;for(let d=l;d<s;d++){const p=d*r,g=(d+1)*r,m=Math.floor(p/o),h=Math.floor((g-1)/o),_=d*a*4;for(let v=0;v<a;v++){const x=v*t,w=(v+1)*t,E=Math.floor(x/a),y=Math.floor((w-1)/a),A=E===y?t:(E+1)*a-x,T=E===y?0:w-y*a;let M=0,F=0,S=0,D=0;for(let K=m;K<=h;K++){const z=K*o>p?K*o:p,X=((K+1)*o<g?(K+1)*o:g)-z,V=K*t*4,$=V+E*4;let se=e[$]*A,re=e[$+1]*A,ue=e[$+2]*A,_e=e[$+3]*A;if(E+1<y){let xe=0,te=0,G=0,j=0;for(let ce=E+1;ce<y;ce++){const de=V+ce*4;xe+=e[de],te+=e[de+1],G+=e[de+2],j+=e[de+3]}se+=xe*a,re+=te*a,ue+=G*a,_e+=j*a}if(y>E){const xe=V+y*4;se+=e[xe]*T,re+=e[xe+1]*T,ue+=e[xe+2]*T,_e+=e[xe+3]*T}M+=se*X,F+=re*X,S+=ue*X,D+=_e*X}let C=Math.floor((D*2+c)/u);C>255&&(C=255);let H=Math.floor((M*2+c)/u),L=Math.floor((F*2+c)/u),N=Math.floor((S*2+c)/u);H>C&&(H=C),L>C&&(L=C),N>C&&(N=C);const B=_+v*4;i[B]=H,i[B+1]=L,i[B+2]=N,i[B+3]=C}}}function XA(e,t,r,i,a){const o=new Uint8Array(i*a*4);if(i<=t&&a<=r)return Kb(e,t,r,o,i,a,0,a),o;const l=t/i,s=r/a;for(let c=0;c<a;c++){const u=(c+.5)*s-.5,d=u<0?0:u>=r?r-1:Math.floor(u),p=d+1<r?d+1:r-1,g=u<0||u>=r-1?0:u-d,m=1-g,h=d*t*4,_=p*t*4,v=c*i*4;for(let x=0;x<i;x++){const w=(x+.5)*l-.5,E=w<0?0:w>=t?t-1:Math.floor(w),y=E+1<t?E+1:t-1,A=w<0||w>=t-1?0:w-E,T=1-A,M=h+E*4,F=h+y*4,S=_+E*4,D=_+y*4,C=T*m,H=A*m,L=T*g,N=A*g;let B=Math.round(e[M+3]*C+e[F+3]*H+e[S+3]*L+e[D+3]*N);B<0?B=0:B>255&&(B=255);const K=v+x*4;for(let z=0;z<3;z++){let q=Math.round(e[M+z]*C+e[F+z]*H+e[S+z]*L+e[D+z]*N);q<0?q=0:q>B&&(q=B),o[K+z]=q}o[K+3]=B}}return o}async function Nh(e,t,r,i,a,o){const l=new Uint8Array(i*a*4),s=262144,c=Math.max(1,Math.ceil(r/a)),u=Math.max(1,t*c);if(u<=s){const h=Math.max(1,Math.min(a,Math.floor(s/u)));for(let _=0;_<a;_+=h){if(await new Promise(v=>setTimeout(v,0)),!o())return null;Kb(e,t,r,l,i,a,_,Math.min(a,_+h))}return l}const d=t*r,p=d*2,g=Math.max(1,Math.floor(s/Math.max(1,t))),m=new Float64Array(i*4);for(let h=0;h<a;h++){const _=h*r,v=(h+1)*r,x=Math.floor(_/a),w=Math.floor((v-1)/a);m.fill(0);for(let y=x;y<=w;y+=g){if(await new Promise(T=>setTimeout(T,0)),!o())return null;const A=Math.min(w,y+g-1);for(let T=y;T<=A;T++){const M=T*a>_?T*a:_,S=((T+1)*a<v?(T+1)*a:v)-M,D=T*t*4;for(let C=0;C<i;C++){const H=C*t,L=(C+1)*t,N=Math.floor(H/i),B=Math.floor((L-1)/i),K=N===B?t:(N+1)*i-H,z=N===B?0:L-B*i,q=D+N*4;let X=e[q]*K,V=e[q+1]*K,$=e[q+2]*K,se=e[q+3]*K;if(N+1<B){let ue=0,_e=0,xe=0,te=0;for(let G=N+1;G<B;G++){const j=D+G*4;ue+=e[j],_e+=e[j+1],xe+=e[j+2],te+=e[j+3]}X+=ue*i,V+=_e*i,$+=xe*i,se+=te*i}if(B>N){const ue=D+B*4;X+=e[ue]*z,V+=e[ue+1]*z,$+=e[ue+2]*z,se+=e[ue+3]*z}const re=C*4;m[re]+=X*S,m[re+1]+=V*S,m[re+2]+=$*S,m[re+3]+=se*S}}}const E=h*i*4;for(let y=0;y<i;y++){const A=y*4;let T=Math.floor((m[A+3]*2+d)/p);T>255&&(T=255);let M=Math.floor((m[A]*2+d)/p),F=Math.floor((m[A+1]*2+d)/p),S=Math.floor((m[A+2]*2+d)/p);M>T&&(M=T),F>T&&(F=T),S>T&&(S=T);const D=E+y*4;l[D]=M,l[D+1]=F,l[D+2]=S,l[D+3]=T}}return l}function hc(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function Mt(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;let r=!1;for(let i=0;i<8;i++){const a=e.getError();if(typeof a!="number"||a===t)break;a===1285&&(r=!0)}return r}function ou(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}function Hb(e){if(!e||typeof e.getError!="function")return{any:!1,oomOnly:!1};const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=typeof e.OUT_OF_MEMORY=="number"?e.OUT_OF_MEMORY:1285;let i=!1,a=!0;for(let o=0;o<8;o++){const l=e.getError();if(typeof l!="number"||l===t)break;i=!0,l!==r&&(a=!1)}return{any:i,oomOnly:i&&a}}const bT=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function vT(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return bT.some(r=>r.test(t))}async function wT(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),i=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(i){const o=parseFloat(i[3]),l=parseFloat(i[4]);if(o>0&&l>0)return[o,l]}const a=t>0?Math.min(t,300):300;return[a,a]}async function Vb(e,t){const r=await vT(e),i=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,a=URL.createObjectURL(i);try{const o=new Image;if(o.decoding="async",await new Promise((m,h)=>{o.onload=m,o.onerror=()=>h(new Error("image did not load")),o.src=a}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,s=o.naturalHeight||o.height||0;if(!(l>0&&s>0)){if(!r)throw new Error("image has no size");[l,s]=await wT(i,t)}const c=t>0?Math.min(1,t/Math.max(l,s)):1,u=Math.max(1,Math.round(l*c)),d=Math.max(1,Math.round(s*c)),p=document.createElement("canvas");return p.width=u,p.height=d,p.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(p),ow:Math.round(l),oh:Math.round(s),blob:i}}finally{URL.revokeObjectURL(a)}}async function dd(e,t,r){const i=ht.get(e),a=ArrayBuffer.isView(t);if(a){const o=xT(t);if(o!==null){const l=i.gen=(i.gen||0)+1,s=()=>ht.get(e)===i&&i.gen===l;if(await Promise.resolve(),!s())return;if(!o.ok){i.state=-1,et(ft,e,-1),b.requestFrame();return}i.bytes=t,i.blob=null,i.maxPx=r,i.lostRecoverable=!1;try{if(Z==="pending"&&(await b.ready,!s()||W))return;if(Z==="none"){i.state=-1,et(ft,e,-1),b.requestFrame();return}if(Z==="webgpu"){if(!bt()){i.state=0,i.lostRecoverable=!0;return}const _=Ee.device.limits&&Ee.device.limits.maxTextureDimension2D||4096,v=r>0?Math.min(r,_):_;let x=o.w,w=o.h,E=o.pixels;if(Math.max(x,w)>v){const T=v/Math.max(x,w);if(x=Math.max(1,Math.min(v,Math.round(o.w*T))),w=Math.max(1,Math.min(v,Math.round(o.h*T))),E=await Nh(o.pixels,o.w,o.h,x,w,s),E===null||!s())return;if(!bt()){i.state=0,i.lostRecoverable=!0;return}}const y=E!==o.pixels;if(y){const T=Og(i,E.byteLength);if(T==="fallback")return;if(T==="fail"){i.state=-1,et(ft,e,-1),b.requestFrame();return}}const A=Ev(x,w,E);if(A?Object.assign(i,{state:1,tex:null,wgpuTex:A.tex,wgpuView:A.view,w:x,h:w,ow:o.w,oh:o.h,mips:A.mips,gamutP3:0,cpuPixels:E,cpuPixelsOwned:y,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(y&&(hr=Math.max(0,hr-E.byteLength)),i.state=-1),!s())return;et(ft,e,i.state),b.requestFrame();return}let c=qn();if(!c||c.isContextLost&&c.isContextLost()){i.state=-1,i.lostRecoverable=!0,et(ft,e,-1),b.requestFrame();return}const u=hc(c),d=r>0?Math.min(r,u):u;let p=o.w,g=o.h,m=o.pixels;if(Math.max(p,g)>d){const _=d/Math.max(p,g);if(p=Math.max(1,Math.min(d,Math.round(o.w*_))),g=Math.max(1,Math.min(d,Math.round(o.h*_))),m=await Nh(o.pixels,o.w,o.h,p,g,s),m===null||!s())return;if(c=qn(),!c||c.isContextLost&&c.isContextLost()){i.state=0,i.lostRecoverable=!0;return}}Mt(c);const h=c.createTexture();if(h){if(c.bindTexture(c.TEXTURE_2D,h),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,p,g,0,c.RGBA,c.UNSIGNED_BYTE,m),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.generateMipmap(c.TEXTURE_2D),!!(c.isContextLost&&c.isContextLost())){c.deleteTexture(h),i.state=0,i.lostRecoverable=!0;return}ou(c)?(c.deleteTexture(h),i.state=-1):(Object.assign(i,{state:1,tex:h,w:p,h:g,ow:o.w,oh:o.h,mips:gl(p,g),bytes:t,blob:null,maxPx:r,lostRecoverable:!1,gamutP3:0}),$o(e))}else{if(c.isContextLost&&c.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}}catch{if(!s())return;const u=qn();if(!u||u.isContextLost&&u.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}if(!s())return;et(ft,e,i.state),b.requestFrame();return}}try{const o=a?new Blob([t]):t;let l,s,c,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:s,oh:c,blob:u}=await Vb(o,r));else{let g=null;try{g=await createImageBitmap(o)}catch{g=null}if(g){l=g,s=l.width,c=l.height;const m=Math.max(s,c),h=m<=4096&&r>0&&m<=r*2?1:r>0?Math.min(1,r/m):1;if(h<1){const _=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(s*h)),resizeHeight:Math.max(1,Math.round(c*h)),resizeQuality:"high"});l.close(),l=_}}else({bmp:l,ow:s,oh:c,blob:u}=await Vb(o,r))}if(!ht.has(e)||Z==="pending"&&(await b.ready,!ht.has(e)||W))return l.close();if(Z==="none"){l.close(),i.state=-1,et(ft,e,-1),b.requestFrame();return}if(Z==="webgpu"){if(!bt()){l.close(),i.state=0,i.lostRecoverable=!0;return}const g=l.width*l.height*4;i.blob=u,i.maxPx=r;const m=Og(i,g);if(m==="fallback"){l.close();return}if(m==="fail"){l.close(),i.state=-1,et(ft,e,-1),b.requestFrame();return}const h=_A(l),_=h?mA(l):null;l.close(),!h||!_?(hr=Math.max(0,hr-g),h&&h.tex&&Xr(h.tex),i.state=-1):Object.assign(i,{state:1,tex:null,wgpuTex:h.tex,wgpuView:h.view,w:h.w,h:h.h,ow:s,oh:c,mips:h.mips,gamutP3:h.gamutP3?1:0,cpuPixels:_,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),et(ft,e,i.state),b.requestFrame();return}const d=qn(),p=d.createTexture();d.bindTexture(d.TEXTURE_2D,p),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(i,{state:1,tex:p,w:l.width,h:l.height,ow:s,oh:c,mips:gl(l.width,l.height),gamutP3:d.unpackColorSpace==="display-p3"?1:0,blob:u,maxPx:r}),$o(e),l.close()}catch{if(!ht.has(e))return;i.state=-1}et(ft,e,i.state),b.requestFrame()}b.imageLoad=(e,t)=>{const r=++Uh;return ht.set(r,{state:0}),fetch(e).then(i=>i.ok?i.blob():Promise.reject(i.status)).then(i=>dd(r,i,t)).catch(()=>{const i=ht.get(r);!i||i.state!==0||(i.state=-1,et(ft,r,-1),b.requestFrame())}),r},b.imageLoadBytes=(e,t)=>{const r=++Uh;return ht.set(r,{state:0}),dd(r,e,t),r},b.imageInfo=(e,t)=>{const r=ht.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},b.imagePixels=(e,t)=>{const r=ht.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const s=r.w*r.h*4;if(r.cpuPixels.length<s)return 0;for(let c=0;c<s;c++)t[c]=r.cpuPixels[c];return 1}if(!r.tex)return 0;const i=qn();if(!i)return 0;const a=i.getParameter(i.FRAMEBUFFER_BINDING),o=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,o),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r.tex,0);let l=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;if(l){const s=new Uint8Array(r.w*r.h*4);i.readPixels(0,0,r.w,r.h,i.RGBA,i.UNSIGNED_BYTE,s);for(let c=0;c<s.length;c++)t[c]=s[c]}return i.bindFramebuffer(i.FRAMEBUFFER,a),i.deleteFramebuffer(o),l?1:0},b.imageFree=e=>{const t=T0(ht,0,e);if(t&&(t.wgpuTex&&(Xr(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(hr=Math.max(0,hr-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=qn();r&&r.deleteTexture(t.tex)}As.delete(ft+":"+e)};const Ih=4096,gc=new Map;let yT=0;b.pdfProvider=null;function Yb(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),s=ht.get(l.id);if(s&&s.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=qn(),i=bt()?Ee.device.limits&&Ee.device.limits.maxTextureDimension2D||Ih:r?hc(r):Ih,a=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(a,i,Ih));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const s=ht.get(t.id);if(!s||s.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){s.state=-1,et(ft,t.id,-1),b.requestFrame();return}if(Z==="pending"){await b.ready;const m=ht.get(t.id);if(!m||m!==s||m.gen!==t.gen||e.closed||W)return}if(Z==="none"){s.state=-1,et(ft,t.id,-1),b.requestFrame();return}if(Z==="webgpu"){if(!bt()){s.state=0,s.lostRecoverable=!0;return}const m=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),h=Og(s,m.byteLength);if(h==="fallback")return;if(h==="fail"){s.state=-1,et(ft,t.id,-1),b.requestFrame();return}const _=Ev(l.w,l.h,m);if(!_){hr=Math.max(0,hr-m.byteLength),s.state=-1,et(ft,t.id,-1),b.requestFrame();return}const v=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),x=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:null,wgpuTex:_.tex,wgpuView:_.view,w:l.w,h:l.h,ow:v,oh:x,mips:_.mips,gamutP3:0,cpuPixels:m,cpuPixelsOwned:!0,lostRecoverable:!1}),et(ft,t.id,1),b.requestFrame();return}const c=qn();if(!c||c.isContextLost&&c.isContextLost()){s.state=0,s.lostRecoverable=!0;return}Mt(c);const u=c.createTexture();if(!u){if(c.isContextLost&&c.isContextLost()){s.state=0,s.lostRecoverable=!0;return}s.state=-1,et(ft,t.id,-1),b.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(c.bindTexture(c.TEXTURE_2D,u),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,l.w,l.h,0,c.RGBA,c.UNSIGNED_BYTE,d),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.generateMipmap(c.TEXTURE_2D),c.isContextLost&&c.isContextLost()){c.deleteTexture(u),s.state=0,s.lostRecoverable=!0;return}if(ou(c)){c.deleteTexture(u),s.state=-1,et(ft,t.id,-1),b.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),g=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:u,w:l.w,h:l.h,ow:p,oh:g,mips:gl(l.w,l.h),gamutP3:0,lostRecoverable:!1}),$o(t.id),et(ft,t.id,1),b.requestFrame()},()=>{const l=ht.get(t.id);!l||l.gen!==t.gen||(l.state=-1,et(ft,t.id,-1),b.requestFrame())}).finally(()=>{e.active=!1,Yb(e)})}function Bh(e,t){const r=gc.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,et(ft,e,-1),b.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),Yb(r)}b.pdfOpen=e=>{const t=b.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++yT,i=typeof AbortController=="function"?new AbortController:null,a={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:i,queue:[],active:!1};return gc.set(r,a),Promise.resolve().then(()=>t.open(e,i?{signal:i.signal}:void 0)).then(o=>{if(a.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){a.state=-1,a.pages=-1,et(Ku,r,-1),b.requestFrame();return}a.handle=o.handle!==void 0?o.handle:r,a.pages=o.pages,a.sizes=o.sizes,a.state=1,et(Ku,r,1),b.requestFrame()},()=>{a.closed||(a.state=-1,a.pages=-1,et(Ku,r,-1),b.requestFrame())}),r},b.pdfPages=e=>{const t=gc.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},b.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const i=gc.get(e);!i||i.closed||i.state!==1||t<0||t>=i.pages||(r[0]=i.sizes[t*2]||0,r[1]=i.sizes[t*2+1]||0)},b.pdfPageLoad=(e,t,r)=>{const i=++Uh,a={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return ht.set(i,a),Bh(i,a),i},b.pdfClose=e=>{const t=gc.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const i of r){const a=ht.get(i.id);a&&a.gen===i.gen&&(a.state=-1,et(ft,i.id,-1))}if(gc.delete(e),As.delete(Ku+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const It=4194304,ET=5e3,TT=2e3,RT=.95,AT=60,MT=.04,ST=500,FT=200,kT=10,DT=180,Ve=new Map;let LT=0,ji=0,$i=0;const PT=1500;let pd=!1,md=!1;const jb=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(pd=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,i=null;const a=()=>{r||(r=!0,i!==null&&(typeof clearTimeout=="function"&&clearTimeout(i),i=null),t())};typeof setTimeout=="function"&&(i=setTimeout(()=>{i=null,a()},PT));try{e.then(o=>{pd=!!(o&&o.supported),a()},()=>{a()})}catch{a()}})})();(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return;let e;try{e=VideoDecoder.isConfigSupported({codec:"hvc1.1.6.L123.90",codedWidth:1920,codedHeight:1080,hardwareAcceleration:"prefer-hardware",optimizeForLatency:!0})}catch{return}if(!e||typeof e.then!="function"){md=!!(e&&e.supported);return}try{e.then(t=>{md=!!(t&&t.supported)},()=>{})}catch{}})(),b.h264Here=()=>pd?1:0,b.h265Here=()=>md?1:0,b.streamLayers=()=>2;const On=e=>String(e),CT=3;let hd=!1,gd=!1;function en(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),e.layerView&&!e.layerView.closed&&ye?(hd&&(e.streamedFromRaf=!0),e.streamedPending||(e.streamedPending=!0,queueMicrotask(()=>{e.streamedPending=!1;const r=!!e.streamedFromRaf;if(e.streamedFromRaf=!1,!W&&!e.closed&&ye){const i=gd;r&&(gd=!0);try{ye(gw,e.id,0)}finally{gd=i}}}))):b.requestFrame()}}function UT(e,t,r){const i=r-t/1e3;let a=r-e.lastArrivalMs>=FT;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(i-o.offset)>ST&&(e.samples=[],e.lows=[],e.holdMs=0,a=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,s={time:r,offset:i,late:0};for(e.samples.push(s);e.lows.length&&e.lows[e.lows.length-1].offset>=i;)e.lows.pop();for(e.lows.push(s);e.samples[0].time<r-ET;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const c=e.lows[0].offset;s.late=i-c;const u=[];for(let p=e.samples.length-1;p>=0&&e.samples[p].time>=r-TT;p--)u.push(e.samples[p].late);u.sort((p,g)=>p-g);const d=Math.min(AT,u[Math.floor(RT*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*MT),e.lastArrivalMs=r,{base:c,immediate:a}}function Oh(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function NT(e,t){let r=0;for(;r<e.paced.length&&Oh(e,e.paced[r],t);)r++;return r}function $b(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function IT(e,t,r,i,a){return e<=2?"idle":e>kT||a>DT?"overrun":e-t<=2?"idle":r<500||i<250?"backlog":"catchUp"}function Qb(e,t,r=0){let i=NT(e,t);const a=IT(i,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(a==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),a!=="backlog"){do{const o=e.paced.shift();o.frame.close(),i--;const l=$b(o,t);en(e,l>0?`d ${On(o.ts)} ${l}`:`d ${On(o.ts)}`)}while(a==="overrun"&&i>2);i<=2&&(e.backlogSince=null),a==="catchUp"&&(e.lastCatchUp=t)}}function Jb(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h,gpuEpoch:t.gpuEpoch}),e.drawnThisFrame=!0;const i=$b(t,r);en(e,i>0?`f ${On(t.ts)} ${t.w} ${t.h} ${i}`:`f ${On(t.ts)} ${t.w} ${t.h}`)}function Zb(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>BT(e)))}function BT(e){if(e.paceRaf=0,e.closed)return;const t=hd;hd=!0;try{e.drawnThisFrame=!1;const r=performance.now();Qb(e,r,1);let i=!1;e.paced.length&&Oh(e,e.paced[0],r)&&(Jb(e,e.paced.shift(),r),i=!0),(i||e.paced.length)&&Zb(e)}finally{hd=t}}function OT(e,t){const r=performance.now(),i=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),Qb(e,r),i&&e.paced.length&&Oh(e,e.paced[0],r)&&Jb(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&Zb(e)}function GT(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function _d(e){const t=e.decodedSinceStart>0,r=e.configCodec==="hevc",i=r?"HEVC":"H.264";if(_c(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=CT){const a=!e.configBad;a&&console.warn("stream "+e.id+": pausing "+i+" decoder after repeated failures until config changes"),e.configBad=!0,r&&a&&en(e,"b");return}en(e,"b")}function Gh(e){_c(e);const t=e.configCodec==="hevc"?md:pd;if(!e.config||e.closed||!t||e.configBad)return!1;const r=e.configCodec==="hevc"?"HEVC":"H.264",i=++e.gen,a=$i;let o=null;try{return o=new VideoDecoder({output:l=>{if(i!==e.gen||e.closed)return l.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const s=l.timestamp;for(;e.inside.length&&e.inside[0]<=s;)e.inside.shift();const c=e.arrivals.get(s),u=c&&c.length?c.shift():null;c&&c.length===0&&e.arrivals.delete(s);for(const p of e.arrivals.keys())if(p<s)e.arrivals.delete(p);else break;const d=performance.now();OT(e,{ts:s,frame:l,w:l.displayWidth,h:l.displayHeight,arrived:u?u.arrived:d,base:u?u.base:d-s/1e3,immediate:u?u.immediate:!1,gpuEpoch:u?u.gpuEpoch:a})},error:l=>{i!==e.gen||e.closed||(console.warn("stream "+e.id+": the "+r+" decoder failed",l),_d(e))}}),o.configure(e.config),e.decoder=o,e.needKey=!0,!0}catch(l){if(o)try{o.close()}catch{}return console.warn("stream "+e.id+": no "+r+" decoder",l),_d(e),!1}}function _c(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&en(e,"d "+On(t)),e.inside=[],GT(e),e.needKey=!0}b.streamOpen=()=>{const e=++LT;return Ve.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,streamedPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,configCodec:null,decoder:null,config:null,tex:null,shown:null,shownGen:0,shownEpoch:0,uploadedGen:0,layerView:null,closed:!1,pointerUrl:null,pointerW:0,pointerH:0,pointerHx:0,pointerHy:0,pointerX:0,pointerY:0,pointerShown:!1,jpegs:null}),e};const lu=Array.from({length:Ze},()=>new Set);function e2(e){if(ji++,!(W||sf))for(let t=0;t<(zt?Ze:1);t++)t&&!aa(t)||pe(t,()=>{lu[t].add(It+e.id),cn&&La?s0(t):b.requestFrame()})}function XT(e){const t=lu[Q];if(t.size){if(or&&!pt){const r=[],i=(a,o=0)=>{ym(a,a,Sl,0);const[l,s,c,u]=Sl;c>l&&u>s&&$t.push([l-o,s-o,c-l+2*o,u-s+2*o])};for(let a=0;a<e;a++){const o=a*P,l=Math.round(f[o+5]);for(;r.length&&r[r.length-1].end<a;)r.pop();if(l===14)r.push({i:a,end:1/0,extra:0});else if(l===15)for(;r.length&&r.pop().end!==1/0;);else if(l===8){const s=3*Math.max(f[o+7],0)+Math.max(f[o+14],0)+4;r.push({i:a,end:a+g0(a,e),extra:s})}if(t.has(f[o+20])){i(a);for(const s of r)s.damaged||(i(s.i,s.extra),s.damaged=!0)}}}t.clear()}}let Xh=0;const Gn=new Map;function t2(e){if(!Gn.size)return!1;for(const t of Gn.values())if(t.has(e))return!0;return!1}function zh(e,t){e.events.length=e.eventsHead=0,e.brokenPending=!1,e.videoNotice=t,t&&en(e,t)}function r2(e){if(!e.shown&&!e.tex&&!e.wgpuTex)return;const{width:t,height:r}=e.videoBinding;e.shown=null,Qa(It+e.id),o2(e);const i=!W&&!sf&&t2(e.id);zh(e,i?"f "+ ++e.shownGen+" "+t+" "+r:null),e2(e)}function xc(e){const t=e.videoBinding;t&&(t.dispose(),Xh--,r2(e),e.videoBinding=null)}b.streamBindVideo=(e,t,r)=>{const i=Ve.get(e);if(W||!i||i.layerView||i.config||i.jpegs||i.decoded.length||!i.videoBinding&&(i.shown||i.events.length&&!i.videoNotice))return!1;const a=r??(i.videoGeneration??0)+1;if(!Number.isSafeInteger(a)||a<(i.videoGeneration??0))return!1;const o=typeof MediaStream<"u"&&t instanceof MediaStream,l=t?.ownerDocument?.defaultView?.HTMLVideoElement??globalThis.HTMLVideoElement;if(!o&&(!l||!(t instanceof l)))return!1;if(i.videoBinding?.source===t)return i.videoGeneration=a,!0;const s=o?document.createElement("video"):t;o&&(s.muted=s.playsInline=!0,s.srcObject=t),i.videoNotice==="b"&&b.streamNext(e),xc(i),i.videoGeneration=a,Xh++;const c=i.videoBinding={source:t,width:0,height:0,framesUploaded:0,dispose:w},u=()=>!W&&i.videoBinding===c&&!c.disposed,d=typeof s.requestVideoFrameCallback=="function";let p=null,g=null;function m(E){if(!u())return;const y=s.videoWidth,A=s.videoHeight;if(!s.readyState||!y||!A||s.error){r2(i);return}if(s.readyState<2)return;const T=!i.shown||c.width!==y||c.height!==A;!T&&!E||(g=s.currentTime,i.shown=s,i.shownGen++,i.shownEpoch=$i,c.width=y,c.height=A,(T||t2(e))&&zh(i,"f "+i.shownGen+" "+y+" "+A),e2(i))}function h(){!u()||p!==null||(d?p=s.requestVideoFrameCallback(_):!s.paused&&!s.ended&&(p=requestAnimationFrame(_)))}function _(){p=null,m(d||g!==s.currentTime),h()}function v(E){m(E?.type==="seeked"),h()}const x=["loadeddata","resize","playing","seeked","emptied","error"];function w(){if(!c.disposed){c.disposed=!0;for(const E of x)s.removeEventListener(E,v);p!==null&&(d?s.cancelVideoFrameCallback(p):cancelAnimationFrame(p)),o&&(s.pause(),s.srcObject=null)}}for(const E of x)s.addEventListener(E,v);return v(),o&&s.play().catch(()=>{u()&&(xc(i),zh(i,"b"))}),!0},b.streamUnbindVideo=(e,t)=>{const r=Ve.get(e);if(!r)return;const i=t??r.videoGeneration??0;!Number.isSafeInteger(i)||i<(r.videoGeneration??0)||(r.videoGeneration=i,r.videoNotice==="b"&&b.streamNext(e),xc(r))},b.streamVideoStats=e=>{const t=Ve.get(e),r=t?.videoBinding;return{width:t?.shown&&r?r.width:0,height:t?.shown&&r?r.height:0,framesUploaded:r?.framesUploaded??0,ready:!!(r&&t.shown&&t.uploadedGen===t.shownGen)}};function zT(e){if(!e||e.length<23||e[0]!==1||(e[21]&3)+1===3)return null;const r=e[22];let i=23,a=!1,o=!1,l=!1;for(let _=0;_<r;_++){if(i+3>e.length||(e[i]&64)!==0)return null;const v=e[i]&63,x=e[i+1]<<8|e[i+2];i+=3;for(let w=0;w<x;w++){if(i+2>e.length)return null;const E=e[i]<<8|e[i+1];if(i+=2,E<3||i+E>e.length||(e[i]&128)!==0||(e[i+1]&7)===0||(e[i]>>1&63)!==v)return null;v===32?a=!0:v===33?o=!0:v===34&&(l=!0),i+=E}}if(i!==e.length||!a||!o||!l)return null;const s=["","A","B","C"][e[1]>>6&3],c=e[1]&32?"H":"L",u=e[1]&31;let d=0;for(let _=0;_<4;_++){const v=e[2+_];for(let x=0;x<8;x++)v&128>>x&&(d|=1<<_*8+x)}const p=(d>>>0).toString(16).toUpperCase(),g=e[12];let m=5;for(;m>=0&&e[6+m]===0;)m--;let h="";for(let _=0;_<=m;_++)h+="."+e[6+_].toString(16).toUpperCase().padStart(2,"0");return`hvc1.${s}${u}.${p}.${c}${g}${h}`}b.streamH264=(e,t,r,i)=>{const a=Ve.get(e);if(!a||a.videoBinding)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let s="";for(let d=0;d<o.length;d++)s+=l(o[d]);const c=o.length>=4&&o[0]===1?`h264:${r}x${i}:${s}`:null,u=c!==a.configKey;a.configKey=c,a.configCodec=c?"h264":null,a.config=c?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:i,optimizeForLatency:!0}:null,u&&(a.failStreak=0,a.configBad=!1),!a.config||a.configBad?_c(a):Gh(a)},b.streamHevc=(e,t,r,i)=>{const a=Ve.get(e);if(!a||a.videoBinding)return;const o=new Uint8Array(t),l=r>0&&i>0?zT(o):null;let s="";if(l)for(let d=0;d<o.length;d++)s+=o[d].toString(16).padStart(2,"0");const c=l?`hevc:${r}x${i}:${s}`:null,u=c!==a.configKey;a.configKey=c,a.configCodec=c?"hevc":null,a.config=c?{codec:l,description:o.slice(),codedWidth:r,codedHeight:i,hardwareAcceleration:"prefer-hardware",optimizeForLatency:!0}:null,u&&(a.failStreak=0,a.configBad=!1),!a.config||a.configBad?(_c(a),a.config||en(a,"b")):Gh(a)},b.streamFrame=(e,t,r,i)=>{const a=Ve.get(e);if(!a||a.videoBinding)return;if(a.decoder&&a.decoder.state==="closed"&&_d(a),!a.decoder&&(!r||!a.config||a.configBad||!Gh(a))||a.needKey&&!r)return en(a,"d "+On(i));a.needKey=!1;const o=performance.now(),l=UT(a,i,o),s={arrived:o,base:l.base,immediate:l.immediate,gpuEpoch:$i},c=a.arrivals.get(i);c?c.push(s):a.arrivals.set(i,[s]);try{a.inside.push(i),a.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:i,data:new Uint8Array(t)}))}catch{const d=a.inside.lastIndexOf(i);d>=0&&a.inside.splice(d,1);const p=a.arrivals.get(i);if(p){const g=p.lastIndexOf(s);g>=0&&p.splice(g,1),p.length===0&&a.arrivals.delete(i)}en(a,"d "+On(i)),_d(a);return}a.inside.length>=2&&en(a,"d "+On(a.inside.shift()))},b.streamFlush=(e,t)=>{const r=Ve.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||_c(r))},b.streamJpeg=(e,t,r)=>{const i=Ve.get(e);if(!i||i.videoBinding)return;const a=new Blob([new Uint8Array(t)],{type:"image/jpeg"});i.jpegs=(i.jpegs||Promise.resolve()).then(()=>{const o=$i;return createImageBitmap(a).then(l=>{if(i.closed)return l.close();i.decoded.push({ts:r,frame:l,w:l.width,h:l.height,gpuEpoch:o}),en(i,`f ${On(r)} ${l.width} ${l.height}`)},()=>en(i,"d "+On(r)))})},b.streamNext=e=>{const t=Ve.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.videoNotice=null,t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};const WT=`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,qT=`#version 300 es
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
}`;function n2(e,t){t.addEventListener("contextrestored",()=>{if(e.closed)return;e.ctx2d=null;const r=Ve.get(e.streamId);r&&!r.closed&&r.layerView===e&&r.shown&&bc(r,e)}),t.addEventListener("webglcontextlost",r=>{r&&typeof r.preventDefault=="function"&&r.preventDefault(),e.gl2Res=null}),t.addEventListener("webglcontextrestored",()=>{if(e.closed)return;e.gl2Res=null;const r=Ve.get(e.streamId);r&&!r.closed&&r.layerView===e&&r.shown&&bc(r,e)})}const KT=4,xd=new Set;function i2(e){const t=e&&e.wid?e.wid:0;if(t===Q)return{dpr:Vr&&Vr.devicePixelRatio||he||1,gamutP3:!!rt};const r=ae[t];return r&&!r.closed?{dpr:r.hostWin&&r.hostWin.devicePixelRatio||r.dpr||1,gamutP3:!!r.surfaceGamutP3}:{dpr:he||1,gamutP3:!!rt}}function bd(e){if(e&&(xd.delete(e),!!e.gl2)){if(e.gl2Res){try{e.gl2Res.tex&&e.gl2.deleteTexture(e.gl2Res.tex),e.gl2Res.vao&&e.gl2.deleteVertexArray(e.gl2Res.vao),e.gl2Res.prog&&e.gl2.deleteProgram(e.gl2Res.prog)}catch{}e.gl2Res=null}try{const t=e.gl2.getExtension&&e.gl2.getExtension("WEBGL_lose_context");t&&t.loseContext()}catch{}e.gl2=null}}function Wh(e){const t=e&&e.el,r=e&&e.doc||Be;if(!t||!r||typeof r.createElement!="function")return!1;const i=r.createElement("canvas");return i.style.cssText=t.style.cssText,e.clip&&typeof e.clip.insertBefore=="function"&&e.clip.insertBefore(i,t),typeof t.remove=="function"&&t.remove(),e.el=i,e.ctx2d=null,e.drawnGen=-1,n2(e,i),!0}function HT(e){if(!W)for(const t of ke.values()){if(t.kind!==4||t.closed||(t.wid||0)!==e||!t.placed||!t.placed[8])continue;const r=Ve.get(t.streamId);r&&!r.closed&&r.shown&&(Qi.delete(r),bc(r,t))}}function VT(e,t,r,i,a,o,l){if(!e||!e.shown||!t||t.closed||!t.el||t.ctx2d||t.wgpuCtx||t.gl2Failed||!(r>0&&i>0))return!1;try{if(!t.gl2){if(!xd.has(t)&&xd.size>=KT||(t.gl2=t.el.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1}),!t.gl2))return!1;xd.add(t)}const s=t.gl2;if(typeof s.isContextLost=="function"&&s.isContextLost())return t.gl2Res=null,!1;if(!t.gl2Res){const _=s.createShader(s.VERTEX_SHADER);s.shaderSource(_,WT),s.compileShader(_);const v=s.createShader(s.FRAGMENT_SHADER);s.shaderSource(v,qT),s.compileShader(v);const x=s.createProgram();if(s.attachShader(x,_),s.attachShader(x,v),s.linkProgram(x),s.deleteShader(_),s.deleteShader(v),!s.getProgramParameter(x,s.LINK_STATUS))return s.deleteProgram(x),bd(t),t.gl2Failed=!0,Wh(t),!1;const w=s.createTexture();s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,w),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);const E=s.createVertexArray(),y=s.getUniformLocation(x,"u_img"),A=s.getUniformLocation(x,"u_inv_dst"),T=s.getUniformLocation(x,"u_gamut");t.gl2Res={prog:x,tex:w,vao:E,uImg:y,uInvDst:A,uGamut:T,uploadedGen:-1,gamutP3:0,cs:null}}const c=hc(s)||8192,u=Math.min(r|0,c),d=Math.min(i|0,c);t.el.width!==u&&(t.el.width=u),t.el.height!==d&&(t.el.height=d);const p=t.gl2Res,g=l?"display-p3":"srgb";if(p.cs!==g){let _=0;if(l&&"drawingBufferColorSpace"in s)try{s.drawingBufferColorSpace="display-p3",s.drawingBufferColorSpace==="display-p3"&&(_=1)}catch{}else if("drawingBufferColorSpace"in s)try{s.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in s)try{s.unpackColorSpace=_?"display-p3":"srgb"}catch{}p.cs=_?"display-p3":"srgb",p.uploadedGen=-1}s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,p.tex),p.uploadedGen!==e.shownGen&&(s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,e.shown),p.gamutP3=s.unpackColorSpace==="display-p3"?1:0,p.uploadedGen=e.shownGen);const m=p.cs==="display-p3"?1:0;let h=m;return p.gamutP3&&!m?h|=2:!p.gamutP3&&m&&(h|=4),s.viewport(0,0,u,d),s.useProgram(p.prog),s.bindVertexArray(p.vao),s.uniform1i(p.uImg,0),s.uniform2f(p.uInvDst,1/u,1/d),s.uniform1f(p.uGamut,h),s.drawArrays(s.TRIANGLES,0,3),t.info[3]=a,t.info[4]=o,t.drawnGen=e.shownGen,!0}catch(s){return b&&b.log&&b.log("invar glDrawStreamLayer error: "+(s&&s.message?s.message:String(s))),t.gl2Res||(bd(t),t.gl2Failed=!0,Wh(t)),!1}}const Qi=new Set;let Ji=0;function qh(){if(Ji&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(Ji),Ji=0,W){Qi.clear();return}if(Qi.size===0)return;const e=[...Qi];Qi.clear();for(const t of e){if(t.closed)continue;const r=t.layerView&&!t.layerView.closed?t.layerView:null;r&&bc(t,r)}!En&&!Ji&&typeof requestAnimationFrame=="function"&&(Ji=requestAnimationFrame(qh))}function su(e,t){if(W)return;const r=typeof document>"u"||document.visibilityState==="visible";if(ei||gd||ot>=0||!r||typeof requestAnimationFrame!="function"){Qi.delete(e),bc(e,t);return}Qi.add(e),!En&&!Ji&&(Ji=requestAnimationFrame(qh))}function bc(e,t){if(!e||!e.shown||!t||t.closed||!t.el)return!1;const r=e.shown,i=(r.displayWidth||r.codedWidth||r.videoWidth||r.width||0)|0,a=(r.displayHeight||r.codedHeight||r.videoHeight||r.height||0)|0;if(!(i>0&&a>0))return!1;const o=i2(t),l=t.placed&&t.placed[2]>0?Math.max(1,Math.round(t.placed[2]*o.dpr)):i,s=t.placed&&t.placed[3]>0?Math.max(1,Math.round(t.placed[3]*o.dpr)):a;if(Z==="webgpu"&&bt()&&$e&&typeof $e.wgpuDrawStreamLayer=="function"){if($e.wgpuDrawStreamLayer(e,t,l,s,o.gamutP3))return!0;if(t.wgpuCtx)return!1}if(!t.wgpuCtx&&!t.ctx2d&&!t.gl2Failed){if(VT(e,t,l,s,i,a,o.gamutP3))return!0;if(t.gl2)return!1}if(t.wgpuCtx||t.gl2)return!1;let c=!1;if(t.el.width!==i&&(t.el.width=i,c=!0),t.el.height!==a&&(t.el.height=a,c=!0),t.ctx2d)c&&(t.ctx2d.globalCompositeOperation="copy");else try{t.ctx2d=t.el.getContext("2d"),t.ctx2d&&(t.ctx2d.globalCompositeOperation="copy")}catch{t.ctx2d=null}if(!t.ctx2d)return!1;if(typeof t.ctx2d.isContextLost=="function"&&t.ctx2d.isContextLost())return t.ctx2d=null,!1;try{return t.ctx2d.drawImage(r,0,0,i,a),t.info[3]=i,t.info[4]=a,t.drawnGen=e.shownGen,!0}catch{return!1}}function ql(e){return!!(e.layerView&&!e.layerView.closed&&e.layerView.clip&&e.layerView.clip.style.display!=="none")}const a2=3;function Kl(e,t=!1){if(!e.shown)return;const r=e.videoBinding;if(r&&(e.shown.readyState<2||!e.shown.videoWidth||!e.shown.videoHeight||e.shown.error))return;if(Z==="webgpu"){bt()&&Tv(e)&&(e.shownEpoch=$i,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,e.uploadedGen=e.shownGen,r&&r.framesUploaded++);return}if(!t&&e.recoverOomExhaustedGen&&e.recoverOomExhaustedGen===e.shownGen)return;const i=qn();if(!i||i.isContextLost()||r&&Math.max(e.shown.videoWidth,e.shown.videoHeight)>Pi)return;const a=!!(t||e.shownEpoch!==$i);a&&Mt(i),i.activeTexture(i.TEXTURE1);let o=!1;if(!e.tex){if(e.tex=i.createTexture(),!e.tex){a&&(i.isContextLost&&i.isContextLost()||(Hb(i),e.recoverOomRetries=(e.recoverOomRetries||0)+1,e.recoverOomRetries>=a2&&(e.recoverOomExhaustedGen=e.shownGen)),e.uploadedGen=0);return}o=!0,i.bindTexture(i.TEXTURE_2D,e.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}i.bindTexture(i.TEXTURE_2D,e.tex);let l=!1;try{i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e.shown)}catch{l=!0}if(a||l){const s=!!(i.isContextLost&&i.isContextLost()),c=s?{any:!1,oomOnly:!1}:Hb(i);if(s||l||c.any){if(o&&e.tex){try{i.deleteTexture(e.tex)}catch{}e.tex=null}if(e.uploadedGen=0,!s)if(!l&&c.oomOnly)e.recoverOomRetries=(e.recoverOomRetries||0)+1,e.recoverOomRetries>=a2&&(e.recoverOomExhaustedGen=e.shownGen);else{if(e.shown&&!r){if(typeof e.shown.close=="function")try{e.shown.close()}catch{}e.shown=null}e.recoverOomRetries=0,e.recoverOomExhaustedGen=0}return}}e.gamutP3=i.unpackColorSpace==="display-p3"?1:0,e.shownEpoch=$i,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,e.uploadedGen=e.shownGen,r&&r.framesUploaded++}function Kh(e){if(!(!e||!e.pointerUrl)){if(typeof URL<"u"&&typeof URL.revokeObjectURL=="function")try{URL.revokeObjectURL(e.pointerUrl)}catch{}e.pointerUrl=null}}function vd(e){if(!e||e.closed)return;const t=e.layerView&&!e.layerView.closed?e.layerView:null;if(!t||!t.clip)return;if(!e.pointerUrl||!(e.pointerW>0&&e.pointerH>0)){t.pointerEl&&(t.pointerEl.style.display="none",t.pointerUrl&&(t.pointerEl.src="",t.pointerUrl=null));return}if(!t.pointerEl){const c=(t.doc||Be||document).createElement("img");c.alt="",c.draggable=!1,c.style.cssText="position:absolute;pointer-events:none;user-select:none;max-width:none;max-height:none;z-index:1;display:none",t.clip.appendChild(c),t.pointerEl=c}if(t.pointerUrl!==e.pointerUrl&&(t.pointerEl.src=e.pointerUrl,t.pointerUrl=e.pointerUrl),!e.pointerShown||!t.placed||!t.placed[8]){t.pointerEl.style.display="none";return}const[r,i,a,o,l,s]=t.placed;Object.assign(t.pointerEl.style,{left:r-l+e.pointerX*a-e.pointerHx+"px",top:i-s+e.pointerY*o-e.pointerHy+"px",width:e.pointerW+"px",height:e.pointerH+"px",display:"block"})}b.streamPointer=(e,t,r,i,a,o)=>{const l=Ve.get(e);if(!l||l.closed)return;Kh(l);const s=t&&t.length?new Uint8Array(t):null;s&&Number.isFinite(r)&&Number.isFinite(i)&&r>0&&i>0&&typeof URL<"u"&&typeof URL.createObjectURL=="function"?(l.pointerUrl=URL.createObjectURL(new Blob([s],{type:"image/png"})),l.pointerW=r,l.pointerH=i,l.pointerHx=Number.isFinite(a)?a:0,l.pointerHy=Number.isFinite(o)?o:0):(l.pointerW=0,l.pointerH=0,l.pointerHx=0,l.pointerHy=0),vd(l)},b.streamPointerAt=(e,t,r,i)=>{const a=Ve.get(e);if(!a||a.closed)return;const o=Number.isFinite(t)&&Number.isFinite(r);o&&(a.pointerX=t,a.pointerY=r),a.pointerShown=!!i&&o,vd(a)},b.streamPicture=(e,t,r)=>{const i=Ve.get(e),a=()=>{if(r&&typeof r.close=="function")try{r.close()}catch{}};if(!i||i.closed||i.videoBinding||!r)return a(),!1;const o=(r.displayWidth??r.codedWidth??r.width??0)|0,l=(r.displayHeight??r.codedHeight??r.height??0)|0;return o>0&&l>0?(i.decoded.push({ts:t,frame:r,w:o,h:l,gpuEpoch:$i}),en(i,`f ${On(t)} ${o} ${l}`),!0):(a(),!1)},b.streamShow=(e,t)=>{const r=Ve.get(e);if(!r)return;let i=-1;for(let l=r.decoded.length-1;l>=0;l--)if(r.decoded[l].ts===t){i=l;break}if(i<0)return;const a=r.decoded[i];r.decoded=r.decoded.filter(l=>l.ts>t?!0:(l!==a&&l.frame&&typeof l.frame.close=="function"&&l.frame.close(),!1)),r.shown&&typeof r.shown.close=="function"&&r.shown.close(),r.shown=a.frame,r.shownEpoch=a.gpuEpoch??0,r.shownGen=(r.shownGen||0)+1,r.recoverOomRetries=0,r.recoverOomExhaustedGen=0;const o=r.layerView&&!r.layerView.closed?r.layerView:null;o&&(su(r,o),o.clip&&o.clip.style.display!=="none")||(ji++,Kl(r))},b.streamClose=e=>{const t=T0(Ve,It,e);if(t){for(const[r,i]of Gn)i.delete(e)&&!i.size&&Gn.delete(r);xc(t),_c(t),Qi.delete(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1,t.streamedPending=!1,t.streamedFromRaf=!1,t.layerView&&(t.layerView.pointerEl&&(t.layerView.pointerEl.remove(),t.layerView.pointerEl=null),t.layerView.pointerUrl=null,t.layerView.streamId=0,t.layerView=null),Kh(t),t.pointerShown=!1;for(const r of t.decoded)r.frame&&typeof r.frame.close=="function"&&r.frame.close();t.decoded=[],t.shown&&typeof t.shown.close=="function"&&t.shown.close(),t.shown=null,o2(t),ji++}};function o2(e){if(e.uploadedGen=0,e.slBg=null,e.slBgView=null,e.slBgGen=0,e.wgpuTex&&(Xr(e.wgpuTex),e.wgpuTex=null,e.wgpuView=null),e.tex){const t=qn();t&&t.deleteTexture(e.tex),e.tex=null}}const YT=new Intl.Segmenter(void 0,{granularity:"grapheme"}),Hh=e=>!e||typeof e.isContextLost=="function"&&e.isContextLost();let vc=null,Xn=null,wd=null,yd=null;const Vh=16384,jT=512,l2=64,pn=new Map,Po=new Map,wc=new Map;let Nr=0,Zi=0;const Yh=new Map,s2=Array.from({length:128},(e,t)=>String.fromCharCode(t)),ea=[];let Hl=0,Ye=null;const c2=2048,jh=8*1024*1024,$T=2048,QT=32,JT=5,ZT=3,f2=120,eR=.5,u2=120,tR=150,Ir=new Map;let yc=0;const Bt=new Set;let Vl=0,Yl=0,d2=0,Wa=null,jl=null,Ed=null,Td=null,Rd=null,cu=!1;const xi=()=>cu||Hh(Ed);let Co="",Uo="";function Ad(e,t,r){e&&(t&&typeof e.removeEventListener=="function"&&e.removeEventListener("contextlost",t),r&&typeof e.removeEventListener=="function"&&e.removeEventListener("contextrestored",r),e.width=0,e.height=0)}function rR(){Ad(vc,wd,yd),vc=Xn=wd=yd=null,Ad(jl,Td,Rd),jl=Ed=Td=Rd=null,cu=!1,Co=Uo=""}function p2(){Ad(vc,wd,yd);const e=document.createElement("canvas"),t=e.getContext("2d"),r=()=>{e===vc&&(Co="")},i=()=>{e!==vc||W||(Co="",!(Z==="webgl2"&&(!n||n.isContextLost()))&&(Br(),b.requestFrame()))};typeof e.addEventListener=="function"&&(e.addEventListener("contextlost",r),e.addEventListener("contextrestored",i)),vc=e,Xn=t,wd=r,yd=i,Co=""}function m2(){Ad(jl,Td,Rd);const e=document.createElement("canvas"),t=e.getContext("2d",{willReadFrequently:!0});e.width=e.height=0;const r=()=>{e===jl&&(cu=!0,Uo="",Ka(),Ye=null)},i=()=>{e!==jl||W||(cu=!1,Uo="",t&&(t.fillStyle="#000",t.textBaseline="alphabetic"),!(Z==="webgl2"&&(!n||n.isContextLost()))&&(Br(),b.requestFrame()))};typeof e.addEventListener=="function"&&(e.addEventListener("contextlost",r),e.addEventListener("contextrestored",i)),jl=e,Ed=t,Td=r,Rd=i,cu=Hh(t),Uo=""}function $h(){OR(),p2(),m2()}p2(),m2();const Qh=e=>{e!==Co&&(Xn.font=e,Co=e)},ta=new Set,$l=e=>{const t=e>>8&31;return t?ta.has(t)?t:0:e&2?ta.has(3)?3:0:e&4?0:e&16&&ta.has(2)?2:ta.has(1)?1:0},Ec=new Map,nR=e=>{const t=Ec.get(e)||0;return t>0&&t!==e&&ta.has(t)?`"mbface${t}", `:""},iR=(e,t)=>{let r=t,i=1/0;for(const a of ra.get(e)||[]){if(!a.reg)continue;if(!a.weight)return t;const o=Math.abs(a.weight-t);o<i&&(i=o,r=a.weight)}return r},No=(e,t,r)=>{const i=r&2?Xv:r&4?Gv:Ov,a=$l(r),o=a?iR(a,t):t,l=a&&r&32?eg(r):null,s=l&&uR(a,l)?`"mbface${a}${l.suffix}", `:"",c=a&&r&64&&dR(a)?`"mbface${a}n", `:"",u=a?nR(a):"";return`${r&1?"italic ":""}${o} ${e}px ${a?`${s}${c}"mbface${a}", ${u}${i}`:i}`},ra=new Map,bi=new Map,Jh=new WeakMap,Zh=e=>[e.family,e.style,e.weight,e.stretch,e.unicodeRange,e.variant,e.featureSettings,e.variationSettings,e.ascentOverride,e.descentOverride,e.lineGapOverride,e.sizeAdjust].join("|");let aR=1;const Io=(e,t,r)=>{const i=new FontFace(e,t,r);return Jh.set(i,[aR++,e,t,r,Zh(i)]),i},Ql=[{suffix:"t",feats:'"tnum" 1',featsCsv:"tnum=1",kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',featsCsv:"tnum=1,pwid=1",kind:3,faces:new Map,cjk:new Map}],eg=e=>Ql[e&64?1:0],tg=e=>{if(!(e&32))return!1;const t=$l(e);return t!==0&&eg(e).faces.get(t)===!0},oR=(e,t,r)=>{const i=du(e,t),a=ag(kd(e),r.featsCsv);return a?i.featureSettings=a:delete i.featureSettings,i},rg=(e,t,r)=>{try{return Io(`mbface${e}${r.suffix}`,t.src,oR(e,t.weight,r))}catch{return null}},lR=e=>Ql.filter((t,r)=>t.faces.has(e)||r===0&&e<fu),h2=(e,t,r)=>Promise.all(r.map(i=>{const a=rg(e,t,i);return a?a.load().then(()=>[i,a],()=>[i,null]):[i,null]})),g2=(e,t,r,i,a)=>{for(const[o,l]of r)l&&Mc(e,t,o.kind,l,i,a)?o.faces.set(e,!0):o.faces.get(e)===!1&&o.faces.set(e,null)},sR=(e,t,r,i,a)=>{const o=rg(e,t,r);return o?o.load().then(()=>Mc(e,t,r.kind,o,i,a),()=>!1):Promise.resolve(!1)},cR=(e,t,r,i,a)=>{(fr.get(e)||0)===r&&(i?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(i||a)&&(Ac(e),Br(),b.requestFrame()))},fR=(e,t,r)=>{const i=qa.get(e);return(i||[]).map(([a,,o])=>{const l={...o};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let s;try{s=Io(`mbface${e}${t.suffix}`,a,l)}catch{return Promise.resolve(!1)}return s.load().then(()=>(fr.get(e)||0)!==r||qa.get(e)!==i?!1:(Sc.get(e).push(s),document.fonts.add(s),!0),()=>!1)})},Md=(e,t,r)=>{const i=qa.get(e);if(!i)return Promise.resolve([]);const a=t.cjk.get(e);if(a&&a.gen===r&&a.files===i)return a.all;const o=Promise.all(fR(e,t,r));return t.cjk.set(e,{gen:r,files:i,all:o}),o},uR=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const i=fr.get(e)||0,a=Bo.get(e)||0,o=[...ra.get(e)||[]];return Promise.all([Promise.all(o.map(l=>sR(e,l,t,i,a))),Md(e,t,i)]).then(([l,s])=>{cR(e,t,i,l.some(Boolean),s.some(Boolean))},()=>{}),!1},dR=e=>{const t=bi.get(e);if(t!==void 0)return t;bi.set(e,!1);const r=fr.get(e)||0,i=Bo.get(e)||0,a=qa.get(e),o=[...ra.get(e)||[]];let l=!1;const s=o.map(c=>{const u=du(e,c.weight),d=ag(kd(e),"pwid=1");d?u.featureSettings=d:delete u.featureSettings;const p=Io(`mbface${e}n`,c.src,u);return p.load().then(()=>{Mc(e,c,1,p,r,i)&&(Ac(e),l=!0)},()=>{})});for(const[c,,u]of a||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const p=Io(`mbface${e}n`,c,d);s.push(p.load().then(()=>{(fr.get(e)||0)===r&&qa.get(e)===a&&(Sc.get(e).push(p),document.fonts.add(p),l=!0)},()=>{}))}return Promise.all(s).then(()=>{(fr.get(e)||0)===r&&(l?(bi.set(e,!0),Ac(e),Br(),b.requestFrame()):bi.get(e)===!1&&(bi.set(e,!0),Br(),b.requestFrame()))},()=>{}),!1},pR=(e,t,r)=>{ra.has(e)||ra.set(e,[]);const i={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return ra.get(e).push(i),i};let Sd=!1,Fd=!1;const fu=7,Br=()=>{Ka(),Co=Uo="",pn.clear(),Po.clear(),wc.clear(),Nr=0,Zi++,Ye=null,Hl++,Fd=!1,Sd=!0},mR=e=>{let t=!1;const r=[];for(const[i,a]of Ec)a!==e||i===e||(i<fu?t=!0:r.push(i));return{whole:t,tries:r}},ng=e=>{const t=e>0&&e<32?mR(e):{whole:!1,tries:[]};for(const r of t.tries)Rc(r),wc.delete(r);if(t.whole){Br();return}if(e>=fu&&e<32){Ka(),Co=Uo="",pn.clear(),Po.clear(),wc.delete(e),Nr=0,Zi++,Ye=null;return}Br()},hR=65536;function gR(){ei||!Sd&&ea.length<=hR||((!Sd||Fd)&&Br(),Ka(),Yh.clear(),ea.length=0,Sd=!1)}const fr=new Map,Bo=new Map,ig=new Map,uu=new Set,Jl=new Map,Tc=(e,t,r)=>{for(let i=0;i<e.length;i++)if(e[i][0]===t){e[i][1]=r;return}e.push([t,r])},_2=(e,t)=>{if(t)for(const r of String(t).split(",")){const i=r.indexOf("=");if(i!==4||i+1>=r.length)continue;const a=Number(r.slice(i+1));Number.isInteger(a)&&Tc(e,r.slice(0,4),a)}},x2=e=>e.map(([t,r])=>`"${t}" ${r}`).join(", "),ag=(e,t)=>{const r=e.map(([i,a])=>[i,a]);return _2(r,t),x2(r)},_R=e=>{const t=(fr.get(e)||0)+1;return fr.set(e,t),t},b2=e=>{const t=(Bo.get(e)||0)+1;return Bo.set(e,t),t},Rc=e=>{if(e<fu)return 0;const t=(ig.get(e)||0)+1;return ig.set(e,t),t},Ac=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of ra.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of Sc.get(e)||[])t(r)},xR=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],Mc=(e,t,r,i,a,o)=>{if((fr.get(e)||0)!==a)return!1;const[l,s]=xR[r],c=t[l];return c&&t[s]>=o?!1:(c&&document.fonts.delete(c),t[l]=i,t[s]=o,document.fonts.add(i),!0)},kd=e=>{const t=[];return Jl.has(e)?_2(t,Jl.get(e)):(e===1||e===2)&&(Tc(t,"cv11",1),Tc(t,"ss01",1)),uu.has(e)&&(Tc(t,"calt",0),Tc(t,"liga",0),Tc(t,"clig",0)),t},du=(e,t)=>{const r=x2(kd(e));return{weight:t?String(t):"1 1000",...r?{featureSettings:r}:{}}},og=(e,t,r)=>{const i=fr.get(e)||0,a=Bo.get(e)||0;let o;try{o=Io(`mbface${e}`,t,du(e,r))}catch(p){return(fr.get(e)||0)===i&&lo("invar:face",{face:e,weight:r,ok:!1,error:p}),Promise.resolve(!1)}let l;const s=new Promise(p=>{l=p}),c=pR(e,t,r);c.settle=(p,g)=>{c.settled||(c.settled=!0,(fr.get(e)||0)===i?(lo("invar:face",p?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:g}),l(!!p)):l(!1))};const u=lR(e);for(const p of u)p.faces.has(e)||p.faces.set(e,!1);const d=Promise.all([h2(e,c,u),...u.map(p=>Md(e,p,i))]);return o.load().then(()=>d).then(([p])=>{if((fr.get(e)||0)!==i){c.settle(!1);return}if((Bo.get(e)||0)===a){if(!Mc(e,c,0,o,i,a)){c.settle(!1);return}g2(e,c,p,i,a),Ac(e),ta.add(e),Rc(e),Br(),b.requestFrame(),c.settle(!0)}},p=>{if((fr.get(e)||0)!==i){c.settle(!1);return}(Bo.get(e)||0)===a&&c.settle(!1,p)}),s},lg=e=>e>0&&e<32&&typeof FontFace=="function";b.faceAdd=(e,t,r)=>lg(e)?(og(e,`url(${JSON.stringify(t)})`,r),!0):!1,b.faceAddBytes=(e,t,r)=>lg(e)?(og(e,t,r),!0):!1,b.faceAddAsync=(e,t,r)=>lg(e)?og(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1);const v2=e=>{const t=ra.get(e);if(!t||!t.length||typeof FontFace!="function")return;const r=fr.get(e)||0,i=b2(e),a=bi.has(e),o=Ql.filter(d=>d.faces.has(e)),l=[...t],s=[],c=[],u=()=>(fr.get(e)||0)===r&&(Bo.get(e)||0)===i;for(const d of l){const p=!d.settled;let g;try{g=Io(`mbface${e}`,d.src,du(e,d.weight))}catch(m){p&&d.settle&&u()&&d.settle(!1,m);continue}if(p){const m=Promise.all([h2(e,d,o),...o.map(h=>Md(e,h,r))]);g.load().then(()=>m).then(([h])=>{u()&&Mc(e,d,0,g,r,i)&&(g2(e,d,h,r,i),ta.add(e),Ac(e),Rc(e),Br(),b.requestFrame(),!d.settled&&d.settle&&d.settle(!0))},h=>{u()&&!d.settled&&d.settle&&d.settle(!1,h)})}else c.push(g.load().then(()=>{s.push({entry:d,kind:0,ff:g})},()=>{}))}if(a)for(const d of l){const p=du(e,d.weight),g=ag(kd(e),"pwid=1");g?p.featureSettings=g:delete p.featureSettings;let m;try{m=Io(`mbface${e}n`,d.src,p)}catch{continue}c.push(m.load().then(()=>{s.push({entry:d,kind:1,ff:m})},()=>{}))}for(const d of o)for(const p of l){if(!p.settled)continue;const g=rg(e,p,d);g&&c.push(g.load().then(()=>{s.push({entry:p,kind:d.kind,ff:g})},()=>{}))}c.length&&Promise.all(c).then(()=>{if(!u())return;let d=0;const p=new Set;for(const{entry:g,kind:m,ff:h}of s)Mc(e,g,m,h,r,i)&&(d++,p.add(m));if(d){ta.add(e),Ac(e),a&&bi.get(e)===!1&&bi.set(e,!0);for(const g of o)p.has(g.kind)&&g.faces.get(e)!==!0&&g.faces.set(e,!0);Rc(e),Br(),b.requestFrame()}})};b.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;uu.has(e)!==r&&(r?uu.add(e):uu.delete(e),v2(e))},b.faceSetFeatures=(e,t,r)=>{if(!(e>0&&e<32))return;const i=!!t,a=i?String(r||""):"";Jl.has(e)===i&&(!i||Jl.get(e)===a)||(i?Jl.set(e,a):Jl.delete(e),v2(e))},b.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(Ec.get(e)||0)!==r&&(r?Ec.set(e,r):Ec.delete(e),Rc(e),ng(e),b.requestFrame())},b.setHostAutospace=()=>{},b.localFontInfo=()=>"";const bR="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",vR=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],wR={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},yR=(e,t)=>{const r=[];for(const i of e){for(const a of wR[t])r.push(`local(${JSON.stringify(`${i} ${a}`)})`),r.push(`local(${JSON.stringify(`${i.replace(/ /g,"")}-${a}`)})`);t===400&&r.push(`local(${JSON.stringify(i)})`)}return r.join(", ")},qa=new Map,Sc=new Map,w2=e=>{qa.delete(e);for(const t of Ql)t.cjk.delete(e);for(const t of Sc.get(e)||[])document.fonts.delete(t);Sc.delete(e)};b.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const i=Number.isFinite(t)?Math.round(t/100)*100:100,a=Array.isArray(r)&&r.length?r.map(String):vR;w2(e);const o=[];for(let d=100;d<=900;d+=100){const p=Math.min(900,Math.max(100,d+i));o.push([yR(a,p),d,{weight:String(d),unicodeRange:bR}])}qa.set(e,o);const l=[];Sc.set(e,l);const s=bi.has(e),c=Ql.filter(d=>d.faces.has(e)),u=(d,[p,,g],m)=>{const h=Io(d,p,{...g,...m});return h.load().then(()=>qa.get(e)!==o?!1:(document.fonts.add(h),l.push(h),!0),()=>!1)};return Promise.all([...o.map(d=>u(`mbface${e}`,d,{})),...s?o.map(d=>u(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...c.map(d=>Md(e,d,fr.get(e)||0).then(p=>p.some(Boolean)))]).then(d=>{qa.get(e)!==o||!d.some(p=>p)||(ta.add(e),Br(),b.requestFrame())}),!0},b.faceClear=e=>{_R(e),b2(e),Rc(e);const t=ra.get(e);if(uu.delete(e),Jl.delete(e),ra.delete(e),t)for(const a of t)!a.settled&&a.settle&&a.settle(!1);w2(e),bi.delete(e);for(const a of Ql)a.faces.delete(e);const r=Ec.delete(e);if(!ta.delete(e)){r&&ng(e);return}const i=[`mbface${e}`,`mbface${e}n`,...Ql.map(a=>`mbface${e}${a.suffix}`)];for(const a of[...document.fonts])i.includes(a.family.replace(/"/g,""))&&document.fonts.delete(a);ng(e)},b.fontMetrics=(e,t,r,i)=>{const a=No(e,t,r);let o=Po.get(a);if(o===void 0){Qh(a);const l=Xn.measureText("H"),s=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(s)&&s>0?s:-1],Po.size>256&&Po.clear(),Po.set(a,o)}i[0]=o[0],i[1]=o[1],i[2]=o[2],i[3]=o[0],i[4]=o[1],i[5]=0};const ER=new Float64Array(6);b.fontCapHeight=(e,t,r)=>{const i=No(e,t,r);let a=Po.get(i);return a===void 0&&(b.fontMetrics(e,t,r,ER),a=Po.get(i),a===void 0)?-1:a[3]};const y2=(e,t,r)=>{const i=$l(r),a=i>=fu&&ig.get(i)||0,o=a?e+""+t+""+r+""+a:e+""+t+""+r;let l=Yh.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},Yh.set(o,l)),l},Fc=(e,t,r,i,a)=>{let o=e.ascii[t];return o<0&&(o=ea.length,ea.push({c:s2[t],size:r,weight:i,style:a}),e.ascii[t]=o),o},Zl=(e,t,r,i,a)=>{let o=e.other.get(t);return o===void 0&&(o=ea.length,ea.push({c:t,size:r,weight:i,style:a}),e.other.set(t,o)),o},TR=(e,t,r,i)=>{const a=y2(t,r,i);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return Fc(a,o,t,r,i)}return Zl(a,e,t,r,i)};b.textKey=TR;const E2=e=>{let t=pn.get(e);if(t!==void 0)return pn.size>64&&(pn.delete(e),pn.set(e,t)),t;if(pn.size>=jT){const r=pn.keys().next().value,i=pn.get(r);pn.delete(r),Nr-=i.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},pn.set(e,t),t},kc=e=>{if(Nr<Vh)return;for(const[r,i]of pn)if(i!==e&&(pn.delete(r),Nr-=i.count,Nr<Vh))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,Nr-=t,Nr<Vh)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,Nr-=e.count,e.count=0)},es=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=Xn.measureText(s2[t]).width,kc(e),e.asciiAdv[t]=r,e.count++,Nr++),r},Dc=(e,t)=>{if(t.length===1){const i=t.charCodeAt(0);if(i<128)return es(e,i)}let r=e.charAdv.get(t);return r===void 0&&(r=Xn.measureText(t).width,kc(e),e.charAdv.set(t,r),e.count++,Nr++),r},RR=(e,t,r,i)=>{const a=i?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=a.get(o);return l===void 0&&(l=Xn.measureText(i?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,kc(e),a.set(o,l),e.count++,Nr++),l},sg=(e,t,r)=>{const i=r?e.prefixAdvNoLig:e.prefixAdv;let a=i.get(t);return a===void 0&&(a=Xn.measureText(t).width,kc(e),i.set(t,a),e.count++,Nr++),a},Dd=e=>e.length===1&&e>="0"&&e<="9",T2=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const i=es(e,r);i>t&&(t=i)}e.tabW=t}return e.tabW},R2=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},AR=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,A2=e=>e===32||e===9||e===10||e===12288,M2=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let vi=256,Ld=new Uint16Array(vi),mn=new Float64Array(vi),Tr=new Float64Array(vi),Pd=new Float64Array(vi);const cg=e=>{if(!(e<=vi)){for(;vi<e;)vi<<=1;Ld=new Uint16Array(vi),mn=new Float64Array(vi),Tr=new Float64Array(vi),Pd=new Float64Array(vi)}},S2=(e,t,r,i,a)=>{cg(r);for(let d=0;d<r;d++){const p=t.charCodeAt(d);Ld[d]=p,mn[d]=es(e,p)}const o=i?t.split("").join("\u200C"):t,l=Xn.measureText(o).width;let s=mn[0];Tr[0]=0;for(let d=1;d<r;d++){const p=RR(e,Ld[d-1],Ld[d],i);s+=p-mn[d-1],Tr[d]=s-mn[d]}const c=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-s)>c){Tr[0]=0;for(let d=1;d<r-1;d++){const p=i?o.slice(0,d*2+1):t.slice(0,d+1);Tr[d]=sg(e,p,i)-mn[d]}Tr[r-1]=l-mn[r-1]}const u=a?new Float64Array(r):Pd;for(let d=0;d<r;d++){const g=(d+1<r?Tr[d+1]:l)-Tr[d];u[d]=g>0?g:0}return u},MR=(e,t,r,i,a)=>{cg(r);for(let c=0;c<r;c++){const u=t.charCodeAt(c);mn[c]=u<128?es(e,u):Dc(e,t[c])}const o=i?t.split("").join("\u200C"):t;Tr[0]=0;let l=mn[0];for(let c=1;c<r;c++){const u=i?o.slice(0,c*2+1):t.slice(0,c+1);l=sg(e,u,i),Tr[c]=l-mn[c]}const s=a?new Float64Array(r):Pd;for(let c=0;c<r;c++){const d=(c+1<r?Tr[c+1]:l)-Tr[c];s[c]=d>0?d:0}return s};b.glyphInkBBox=(e,t,r,i,a)=>{if(!a||a.length<7)return-1;if(!e.length)return 0;const o=Math.floor(a.length/7),l=new Float64Array(4*Math.min(e.length,o+1)),s=b.shape(e,t,r,i,l);if(s<0||s>o)return-1;for(let c=0;c<s;c++){const u=c*4,d=c*7,p=l[u],g=l[u+1];a[d]=p,a[d+1]=g,a[d+2]=l[u+2];const m=e.slice(p,p+g);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(m)){a.fill(0,d+3,d+7);continue}const h=Xn.measureText(m);if(![h.actualBoundingBoxLeft,h.actualBoundingBoxRight,h.actualBoundingBoxAscent,h.actualBoundingBoxDescent].every(Number.isFinite))return-1;a[d+3]=-h.actualBoundingBoxLeft,a[d+4]=-h.actualBoundingBoxAscent,a[d+5]=h.actualBoundingBoxRight,a[d+6]=h.actualBoundingBoxDescent}return s},b.shape=(e,t,r,i,a)=>{const o=e.length;if(o===0)return 0;const l=No(t,r,i);Qh(l);const s=E2(l),c=y2(t,r,i),u=a.length/4,d=(i&8)!==0,p=(i&32)!==0&&!tg(i),g=p?T2(s):0;let m=!0;for(let E=0;E<o;E++)if(!AR(e.charCodeAt(E))){m=!1;break}if(m){const E=d?s.wordAdvNoLig:s.wordAdv;let y=0,A=0;for(;A<o&&y<u;){const T=e.charCodeAt(A);if(A2(T)){let K=0,z=-1;T!==10&&(K=T<128?es(s,T):Dc(s,e[A]),T!==32&&T!==9&&(z=Zl(c,e[A],t,r,i)));const q=y*4;a[q]=A,a[q+1]=1,a[q+2]=K,a[q+3]=z,y++,A++;continue}const M=A;let F=T>=33&&T<=126,S=T>=13312&&T<=40959,D=A+1;for(;D<o;){const K=e.charCodeAt(D);if(A2(K))break;const z=K>=13312&&K<=40959;if(S&&z)break;(K<33||K>126)&&(F=!1),S=z,D++}const C=D-M;if(C===1){let K=T<128?es(s,T):Dc(s,e[M]);K<0&&(K=0),p&&T>=48&&T<=57&&(K=g);const z=T<128?Fc(c,T,t,r,i):Zl(c,e[M],t,r,i),q=y*4;a[q]=M,a[q+1]=1,a[q+2]=K,a[q+3]=z,y++,A=D;continue}const H=e.slice(M,D),L=C<=l2;let N=L?E.get(H):void 0;N===void 0&&(N=F?S2(s,H,C,d,L):MR(s,H,C,d,L),L&&(kc(s),E.set(H,N),s.count++,Nr++));const B=Math.min(C,u-y);for(let K=0;K<B;K++){const z=e.charCodeAt(M+K);let q=N[K];p&&z>=48&&z<=57&&(q=g);const X=z<128?Fc(c,z,t,r,i):Zl(c,e[M+K],t,r,i),V=y*4;a[V]=M+K,a[V+1]=1,a[V+2]=q,a[V+3]=X,y++}A=D}return y}const h=[...YT.segment(e)],_=E=>/^\s+$/.test(E),v=d?s.wordAdvNoLig:s.wordAdv;let x=0,w=0;for(;w<h.length&&x<u;){const E=h[w],y=E.segment;if(_(y)){let N=0,B=-1;y!==`
`&&(N=Dc(s,y),y!==" "&&y!=="	"&&(B=y.length===1&&y.charCodeAt(0)<128?Fc(c,y.charCodeAt(0),t,r,i):Zl(c,y,t,r,i)));const K=x*4;a[K]=E.index,a[K+1]=y.length,a[K+2]=N,a[K+3]=B,x++,w++;continue}const A=w;let T=y.length===1&&y.charCodeAt(0)>=33&&y.charCodeAt(0)<=126,M=R2(y),F=w+1;for(;F<h.length;){const N=h[F].segment;if(_(N))break;const B=R2(N);if(M&&B)break;(N.length!==1||N.charCodeAt(0)<33||N.charCodeAt(0)>126)&&(T=!1),M=B,F++}const S=F-A;if(S===1){let N=Dc(s,y);N<0&&(N=0),p&&Dd(y)&&(N=g);const B=y.length===1&&y.charCodeAt(0)<128?Fc(c,y.charCodeAt(0),t,r,i):Zl(c,y,t,r,i),K=x*4;a[K]=E.index,a[K+1]=y.length,a[K+2]=N,a[K+3]=B,x++,w=F;continue}const D=e.slice(h[A].index,h[F-1].index+h[F-1].segment.length),C=S<=l2;let H=C?v.get(D):void 0;if(H===void 0){if(T)H=S2(s,D,S,d,C);else{cg(S);for(let z=0;z<S;z++)mn[z]=Dc(s,h[A+z].segment);Tr[0]=0;let N=mn[0],B=h[A].segment;for(let z=1;z<S;z++)B=d?B+"\u200C"+h[A+z].segment:e.slice(h[A].index,h[A+z].index+h[A+z].segment.length),N=sg(s,B,d),Tr[z]=N-mn[z];const K=C?new Float64Array(S):Pd;for(let z=0;z<S;z++){const X=(z+1<S?Tr[z+1]:N)-Tr[z];K[z]=X>0?X:0}H=K}C&&(kc(s),v.set(D,H),s.count++,Nr++)}const L=Math.min(S,u-x);for(let N=0;N<L;N++){const B=h[A+N],K=B.segment;let z=H[N];p&&Dd(K)&&(z=g);const q=K.length===1&&K.charCodeAt(0)<128?Fc(c,K.charCodeAt(0),t,r,i):Zl(c,K,t,r,i),X=x*4;a[X]=B.index,a[X+1]=K.length,a[X+2]=z,a[X+3]=q,x++}w=F}return x},b.atlasGeneration=()=>(Fd=!0,Hl),b.atlasSize=e=>e?0:(nf=!0,Me);const F2=e=>e===1?.25:e===2?-.5:e===3?-.25:0;function k2(e){if(e.bgen===Zi)return;const t=No(e.size,e.weight,e.style);Qh(t);const r=Xn.measureText(e.c);if(e.bl=r.actualBoundingBoxLeft,e.br=r.actualBoundingBoxRight,e.ba=r.actualBoundingBoxAscent,e.bd=r.actualBoundingBoxDescent,e.style&32&&Dd(e.c)&&!tg(e.style)){const i=E2(t);e.tabShift=(T2(i)-es(i,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=Zi}const Cd=Object.freeze({empty:!0,bytes:0,scanned:-1});function fg(e,t,r=!1){const i=he,a=t>>>26&7;k2(e);const o=e.tabShift*i+(a<4?F2(a):0),l=D2(jl,Ed,e.c,No(e.size*i,e.weight,e.style),i,o,e.bl,e.br,e.ba,e.bd,Uo);if(!l)return Cd;Uo=l.font;const{img:s,x0:c,y0:u}=l;let d=0,p=-1;r?p=M2(e.c)||$l(e.style)>0?ug(s):0:d=L2(e,()=>ug(s));const g=P2(s);if(!g||g.img.width>512||g.img.height>512)return p<0?Cd:{empty:!0,bytes:0,scanned:p};const m=g.img.width,h=g.img.height;return{empty:!1,key:t,img:g.img,pw:m,ph:h,color:d,scanned:p,w:m/i,h:h/i,ox:(c+g.dx)/i,oy:(g.dy+u)/i,bytes:m*h*4}}function D2(e,t,r,i,a,o,l,s,c,u,d){const g=Math.floor(-l*a+o)-2,m=Math.ceil(s*a+o)+2,h=Math.ceil(c*a),_=Math.ceil(u*a),v=m-g,x=h+_+4;return v<=4||x<=4||v>514||x>514?null:((v>e.width||x>e.height)&&(e.width=Math.max(e.width,Math.ceil(v/64)*64),e.height=Math.max(e.height,Math.ceil(x/64)*64),d="",t.fillStyle="#000",t.textBaseline="alphabetic"),t.clearRect(0,0,v,x),i!==d&&(t.font=i),t.fillText(r,-g+o,2+h),{img:t.getImageData(0,0,v,x),x0:g,y0:-h-2,font:i})}const ug=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function L2(e,t){let r=M2(e.c),i=0,a=0;if(!r&&(i=$l(e.style),i>0)){const l=wc.get(i)||0,s=e.c.charCodeAt(0);a=s>=48&&s<=57||s>=65&&s<=90||s>=97&&s<=122?1:s>=33&&s<=126?0:2,((l&4)!==0||(l&(a||1))===0)&&(r=!0)}if(!r)return 0;const o=t();if(i>0){const l=wc.get(i)||0;wc.set(i,l|a|(o?4:0))}return o}function SR(e,t){if(t.empty){Ye=null,e.w=0;return}Ye={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function P2(e){const t=e.width,r=e.height,i=e.data;let a=r,o=-1,l=t,s=-1;for(let m=0;m<r;m++){const h=m*t*4+3;let _=0;for(;_<t&&i[h+_*4]===0;)_++;if(_===t)continue;let v=t-1;for(;i[h+v*4]===0;)v--;a===r&&(a=m),o=m,_<l&&(l=_),v>s&&(s=v)}if(o<0)return null;const c=s-l+1,u=o-a+1,d=c+2,p=u+2;if(d===t&&p===r&&l===1&&a===1)return{img:e,dx:0,dy:0};const g=new ImageData(d,p);if(c<=64&&u>2&&i.byteOffset%4===0){const m=new Uint32Array(i.buffer,i.byteOffset,t*r),h=new Uint32Array(g.data.buffer,g.data.byteOffset,d*p);for(let _=0;_<u;_++){let v=(_+a)*t+l,x=(_+1)*d+1;for(let w=0;w<c;w++)h[x++]=m[v++]}}else for(let m=0;m<u;m++){const h=((m+a)*t+l)*4;g.data.set(i.subarray(h,h+c*4),((m+1)*d+1)*4)}return{img:g,dx:l-1,dy:a-1}}b.glyph=(e,t)=>{const r=e>=0?ea[e&67108863]:void 0;if(!r){if(Gu){Ye=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}for(let a=0;a<8;a++)t[a]=0;return}let i=null;if(Ir.size!==0){const a=Ir.get(e);if(a!==void 0){if(Ir.delete(e),yc-=a.r.bytes,a.faces!==null&&(a.faces!==rs||!pg()))r.bgen=-1;else if(a.e===r&&a.bgen===Zi&&a.dpr===he&&a.gen===Hl&&(i=a.r,i.scanned>=0)){const o=L2(r,()=>i.scanned);i=i.empty?Cd:{...i,color:o,scanned:-1}}}}if(i===null){if(Gu||xi()){Ye=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}if(Bt.size!==0&&Bt.delete(e),hn.size!==0&&hn.delete(e),fo&&Bt.size===0&&hn.size===0&&Xl(),i=fg(r,e),i.empty&&xi()){Ye=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}}SR(r,i),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},b.glyphsAheadAble=()=>!W&&typeof requestIdleCallback=="function",b.glyphsAhead=(e,t)=>{if(b.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&Bt.size<$T;r++){const i=e[r]|0;(i&-268435456)!==0||!ea[i&67108863]||Ir.has(i)||hn.has(i)||Bt.add(i)}Id(),ts(0)}};const C2=(e,t,r,i=null)=>{if(!(r.bytes>jh)){for(;Ir.size!==0&&(Ir.size>=c2||yc+r.bytes>jh);){const a=Ir.keys().next().value;yc-=Ir.get(a).r.bytes,Ir.delete(a)}Ir.set(e,{e:t,r,bgen:Zi,dpr:he,gen:Hl,faces:i}),yc+=r.bytes}};function Ka(){Ir.clear(),yc=0,Bt.clear(),Nd(),Vl&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(Vl),Vl=0),Yl&&(clearTimeout(Yl),Yl=0),Wa&&(document.removeEventListener("visibilitychange",Wa),Wa=null),Xl()}function FR(){Wa||(Wa=()=>{document.hidden||(document.removeEventListener("visibilitychange",Wa),Wa=null,ts(0))},document.addEventListener("visibilitychange",Wa))}const U2=e=>{const t=$l(e.style);return t?e.style&32&&eg(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&bi.get(t)===void 0:!1};function ts(e){if(!(W||xi()||Vl||Yl||Wa||Bt.size===0)&&typeof requestIdleCallback=="function"){if(e>0){Yl=setTimeout(()=>{Yl=0,ts(0)},e);return}Vl=requestIdleCallback(qR)}}const kR=e=>{if(W||ei||Q!==0||e<d2||kt.size>0||e-af<u2||Ue&&!br()||tr||Gt)return!0;if(!zt)return!1;for(let t=0;t<Ze;t++){const r=ae[t];if(!(t===Q||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<u2||r.prewarmInFlight&&!Hp(r.extParallel)||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function DR(e,t,r){const i=new OffscreenCanvas(1,1),a=i.getContext("2d"),o=new OffscreenCanvas(1,1),l=o.getContext("2d",{willReadFrequently:!0}),s=()=>!a||!l||typeof a.isContextLost=="function"&&a.isContextLost()||typeof l.isContextLost=="function"&&l.isContextLost();typeof o.addEventListener=="function"&&o.addEventListener("contextlost",()=>self.postMessage({failed:!0})),l&&(l.fillStyle="#000",l.textBaseline="alphabetic");let c="",u="",d=Promise.resolve();const p=new Map,g=({faces:_,use:v,lang:x})=>{for(const[w,E,y,A]of _)p.set(w,new FontFace(E,y,A));return x&&l&&"lang"in l&&(a.lang=l.lang=x),Promise.all(v.map(w=>p.get(w).load())).then(()=>{self.fonts.clear();for(const w of v)self.fonts.add(p.get(w));for(const w of[...p.keys()])v.includes(w)||p.delete(w);c=u=""})},m=([_,v,x,w,E],y)=>{v!==c&&(a.font=v,c=v);const A=a.measureText(_),T=[A.actualBoundingBoxLeft,A.actualBoundingBoxRight,A.actualBoundingBoxAscent,A.actualBoundingBoxDescent],M=e(o,l,_,x,y,w,...T,u);if(!M)return[[0,0,0,0,-1,...T],null];u=M.font;const F=E?r(M.img):0,S=t(M.img);return!S||S.img.width>512||S.img.height>512?[[0,0,0,0,F,...T],null]:[[S.img.width,S.img.height,M.x0+S.dx,M.y0+S.dy,F,...T],S.img.data]},h=({id:_,sc:v,glyphs:x})=>{if(s()){self.postMessage({failed:!0});return}const w=[],E=[];let y=0;for(const M of x){const[F,S]=m(M,v);if(s()){self.postMessage({failed:!0});return}w.push(...F),S&&(E.push(S),y+=S.length)}const A=new Uint8ClampedArray(y);let T=0;for(const M of E)A.set(M,T),T+=M.length;self.postMessage({id:_,meta:w,px:A},[A.buffer])};self.onmessage=({data:_})=>{d=d.then(()=>_.use?g(_):h(_)).catch(()=>self.postMessage({failed:!0}))}}const LR=32,PR=1<<20,CR=e=>4*Math.min(512,Math.ceil(e.size*he*1.25)+4)**2;let Jt=null,dg=-1,rs=[],Ud=!1;const pg=()=>{if(ei&&Ud)return!0;let e=0;for(const t of document.fonts)if(rs[e++]!==t||Jh.get(t)[4]!==Zh(t))return!1;return e!==rs.length?!1:(Ud=!0,!0)},pu=new Map,mu=new Map;let UR=1,hu=0;const hn=new Map,Oo=new Map,NR=e=>{if(e.length!==1)return!1;const t=e.charCodeAt(0);return t>32&&t<127||t>=19968&&t<=40869||t>=12353&&t<=12435||t>=12449&&t<=12534||t===12540||t>=12289&&t<=12290||t>=12298&&t<=12305||t>=65281&&t<=65374||t>=44032&&t<=55203},IR=e=>{const t=e.c.charCodeAt(0);return`${e.weight}/${e.style}/${t<127?"l":t>=44032&&t<=55203?"k":t>=19968&&t<=40869?"h":t>=12353&&t<=12543?"n":"p"}`},BR={h:"\u9AA8",n:"\u3042",p:"\uFF0C"};function N2(e,t){const r=pu.get(e);pu.delete(e);for(const{key:i,kind:a,probe:o}of r.list)o?Oo.get(a)===e&&Oo.delete(a):hn.get(i)===e&&(hn.delete(i),t&&Bt.add(i))}function Nd(e=!1){for(const t of[...pu.keys()])N2(t,e);hn.clear()}function mg(e=!1){Jt&&Jt.terminate(),Jt=!1,Nd(e),mu.clear(),hu=0}function OR(){Jt&&(Jt.terminate(),Jt=null),dg=-1,rs=[],Ud=!1,Oo.clear(),Nd(!1),mu.clear(),hu=0}function hg(){Jt&&(mg(!W),ts(0),Xl())}function GR(){if(Jt===!1)return!1;if(Jt===null){if(Jt=!1,typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof Blob!="function"||b.env("INVAR_GLYPH_WORKER")==="0")return!1;try{const a=`(${DR})(${D2},${P2},${ug})`,o=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));Jt=new Worker(o),URL.revokeObjectURL(o),Jt.onerror=l=>{l.preventDefault&&l.preventDefault(),hg()},Jt.onmessageerror=hg,Jt.onmessage=({data:l})=>XR(l)}catch{return Jt=!1,!1}}if(dg===Zi&&pg())return!0;const e=[],t=[],r=new Set(rs),i=[...document.fonts];for(const a of i){const o=Jh.get(a);if(!o||o[4]!==Zh(a))return mg(!0),!1;if(e.push(o[0]),r.has(a))continue;let l=o[2];const s=typeof l=="string"&&/^url\((".*")\)$/.exec(l);s&&(l=`url(${JSON.stringify(new URL(JSON.parse(s[1]),document.baseURI).href)})`),t.push([o[0],o[1],l,o[3]])}return rs=i,dg=Zi,Nd(!0),Oo.clear(),Jt.postMessage({use:e,faces:t,lang:document.documentElement?.lang||""}),!0}function Id(){if(Bt.size===0||W||Q!==0||xi()||!GR())return;let e=[],t=[],r=0;const i=()=>{if(e.length===0)return;const l=UR++;pu.set(l,{gen:Zi,under:Hl,sc:he,list:e}),mu.set(l,r),hu+=r;for(const{key:s,kind:c,probe:u}of e)u?Oo.set(c,l):hn.set(s,l);Jt.postMessage({id:l,sc:he,glyphs:t}),e=[],t=[],r=0},a=(l,s,c,u)=>{const d=CR(s),p=l>>>26&7;(e.length>=LR||r>0&&r+d>PR)&&i(),r+=d,e.push({key:l,e:s,kind:c,probe:u}),t.push([s.c,No(s.size,s.weight,s.style),No(s.size*he,s.weight,s.style),p<4?F2(p):0,$l(s.style)>0])},o=new Set;for(const l of Bt){if(Ir.size+hn.size+e.length>=c2||hu+r>jh)break;const s=ea[l&67108863];if(!s||U2(s)){Bt.delete(l);continue}if(!NR(s.c)||s.style&32&&Dd(s.c)&&!tg(s.style))continue;const c=IR(s),u=Oo.get(c);u!==!1&&(u===void 0&&!o.has(c)&&(o.add(c),a(0,{c:BR[c[c.length-1]]||s.c,size:s.size,weight:s.weight,style:s.style,bgen:-1},c,!0)),Bt.delete(l),a(l,s,c,!1))}i()}function XR({id:e,meta:t,px:r,failed:i}){if(i){hg();return}if(!Jt)return;hu-=mu.get(e),mu.delete(e);const a=pu.get(e);if(!a){Id(),Xl();return}if(!xi()&&a.gen===Zi&&a.sc===he&&a.under===Hl&&pg()){let o=0;a.list.forEach(({key:l,e:s,kind:c,probe:u},d)=>{const[p,g,m,h,_,...v]=t.slice(d*9,d*9+9),x=p*g*4,w=a.sc,E=o;if(o+=x,!u&&(hn.get(l)!==e||Oo.get(c)!==!0))return;k2(s);const y=p===0?_<0?Cd:{empty:!0,bytes:0,scanned:_}:{empty:!1,key:l,img:new ImageData(r.slice(E,o),p,g),pw:p,ph:g,color:0,scanned:_,w:p/w,h:g/w,ox:m/w,oy:h/w,bytes:x},A=s.bl===v[0]&&s.br===v[1]&&s.ba===v[2]&&s.bd===v[3]&&(!u||zR(fg(s,0,!0),y));if(u||!A){Oo.set(c,A);return}hn.delete(l),C2(l,s,y,rs)})}N2(e,!0),Id(),ts(0),Xl()}const zR=(e,t)=>e.empty!==t.empty||e.scanned!==t.scanned?!1:e.empty?!0:e.pw===t.pw&&e.ph===t.ph&&e.ox===t.ox&&e.oy===t.oy&&e.img.data.every((r,i)=>r===t.img.data[i]);function I2(){if(xi())return!1;const e=Bt.values().next().value;Bt.delete(e);const t=ea[e&67108863];if(!t||Ir.has(e)||U2(t))return!1;const r=fg(t,e,!0);return r.empty&&xi()?!1:(C2(e,t,r),!0)}function WR(e){if(Bt.size===0||W||Q!==0||zt||tr||Gt||xi()||Ue&&!br())return;const t=e+Lu*eR;for(;Bt.size!==0&&!xi()&&performance.now()<t;)I2();Xl()}function qR(e){if(Vl=0,W||xi())return;if(typeof document<"u"&&document.hidden){FR();return}const t=performance.now();if(Id(),kR(t)){ts(f2);return}let r=0;for(;r<QT&&Bt.size!==0&&performance.now()-t<JT&&(!e||e.timeRemaining()>=ZT);)I2()&&r++;ts(r===0?f2:0),Xl()}b.glyphAheadStats=()=>({entries:Ir.size,bytes:yc,queued:Bt.size,idle:Vl!==0,timer:Yl!==0});const Bd=(e,t,r,i,a,o,l,s)=>{if(!t||e.isContextLost()===!0)return!1;lr.size&&_x(r,i,a,o);const c=Math.floor(i/Me);e.bindTexture(e.TEXTURE_2D_ARRAY,t);const u="unpackColorSpace"in e&&e.unpackColorSpace!=="srgb",d=u?e.unpackColorSpace:null;if(u)try{e.unpackColorSpace="srgb"}catch{}s&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let p=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,i-c*Me,c,a,o,1,e.RGBA,e.UNSIGNED_BYTE,l)}catch{p=!1}finally{if(s&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u)try{e.unpackColorSpace=d}catch{}}return p},gg=[],_g=()=>{Ka(),Hl++,Fd=!1;const e=gg[Q]||(gg[Q]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,b.requestFrame())},B2=()=>{Ud=!1;const e=gg[Q];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},O2=500;let xg=-1/0;const KR=()=>wg().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:qr)),G2=()=>{_g(),b.requestFrame()},bg=()=>{if(W||!KR())return;const e=performance.now();if(e-xg<O2){rm();return}xg=e;const t=()=>{let r=!1,i=!1;for(const[a,o]of wg()){if(!a||a.isContextLost())continue;if(!o){if(qr)continue;const s=Me,c=a.getParameter(a.MAX_TEXTURE_SIZE)|0,u=a.MAX_3D_TEXTURE_SIZE?a.getParameter(a.MAX_3D_TEXTURE_SIZE)|0:0,d=a1(a,Et,c,u);if(!d)break;qr=d,r=!0,Me!==s&&(i=!0,Vt=Array.from({length:Et},()=>[0,0]));continue}if(i&&o.atlasTex&&(a.deleteTexture(o.atlasTex),o.atlasTex=null,o.cvOk=!1,o.blPyCache=null),o.atlasTex)continue;const l=Tf(a,Et,Me);l&&(o.atlasTex=l,o.cvOk=!1,o.blPyCache=null,r=!0)}r&&G2()};Q===0?t():pe(0,t)};b.glyphPut=(e,t,r)=>{if(!Ye||Ye.key!==e)return!1;bg();const i=Math.floor(r/Me);if(i<0||i>=Et||t+Ye.pw>Me||r-i*Me+Ye.ph>Me)return Ye=null,!1;if(Z==="webgpu"){const u=bt()?xA(t,r,Ye.img):!1,d=Ye.pw,p=Ye.ph;if(Ye=null,!u)return _g(),!1;const g=Vt[i];return g[0]=Math.min(Me,Math.max(g[0],t+d)),g[1]=Math.min(Me,Math.max(g[1],r-i*Me+p)),!0}const a=!!Ye.color;let o=Bd(n,qr,t,r,Ye.pw,Ye.ph,Ye.img,a);if(zt)for(let u=0;u<Ze;u++){const d=ae[u];u!==Q&&d&&!d.closed&&d.gl&&(Bd(d.gl,d.atlasTex,t,r,Ye.pw,Ye.ph,Ye.img,a)||(o=!1))}const l=Ye.pw,s=Ye.ph;if(Ye=null,!o)return _g(),!1;const c=Vt[i];return c[0]=Math.min(Me,Math.max(c[0],t+l)),c[1]=Math.min(Me,Math.max(c[1],r-i*Me+s)),!0},b.glyphPicture=(e,t)=>{if(!Ye||Ye.key!==e)return!1;const r=Ye.pw*Ye.ph;if(t.length<r*4)return!1;const i=Ye.img.data;for(let a=0;a<r*4;a+=4){const o=i[a+3];Ye.color?(t[a]=Math.round(i[a]*o/255),t[a+1]=Math.round(i[a+1]*o/255),t[a+2]=Math.round(i[a+2]*o/255)):t[a]=t[a+1]=t[a+2]=o,t[a+3]=o}return!0};let vg=null,X2=null,Lc=null;b.atlasPut=(e,t,r,i,a)=>{Z!=="webgpu"&&bg();const o=Math.floor(t/Me);if(r<=0||i<=0||e<0||o<0||o>=Et||e+r>Me||t-o*Me+i>Me)return!1;const l=r*i;if(a.length<l)return!1;if(!Lc||l>Lc.length){const d=Me*Me;let p=Lc?Lc.length:1024;for(;p<l;)p*=2;p>d&&(p=d),vg=new ArrayBuffer(p*4),X2=new Uint8Array(vg),Lc=new Uint32Array(vg)}for(let d=0;d<l;d++)Lc[d]=(a[d]&255)*16843009>>>0;const s=X2.subarray(0,l*4);if(Z==="webgpu"){if(!bt()||!bA(e,t,r,i,s))return!1;const d=Vt[o];return d[0]=Math.min(Me,Math.max(d[0],e+r)),d[1]=Math.min(Me,Math.max(d[1],t-o*Me+i)),!0}let c=Bd(n,qr,e,t,r,i,s,!1);if(zt)for(let d=0;d<Ze;d++){const p=ae[d];d!==Q&&p&&!p.closed&&p.gl&&!Bd(p.gl,p.atlasTex,e,t,r,i,s,!1)&&(c=!1)}if(!c)return!1;const u=Vt[o];return u[0]=Math.min(Me,Math.max(u[0],e+r)),u[1]=Math.min(Me,Math.max(u[1],t-o*Me+i)),!0};const wg=()=>{const e=[[n,null]];if(zt)for(let t=0;t<Ze;t++){const r=ae[t];t!==Q&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};b.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(Me*Me*4));return Math.min(Math.max(2,Math.min(32,t)),cp)},b.atlasPagesNow=e=>e?1:Et,b.atlasPages=(e,t)=>{if(e)return t===1;if(t===Et)return!0;if(t<1||t>b.atlasPagesMost(!1)||Z==="pending")return!1;if(Z==="webgpu"){if(!bt()||!vA(t))return!1;for(Et=t,Vt.length=Math.min(Vt.length,t);Vt.length<t;)Vt.push([0,0]);return!0}t<Et&&lr.size&&_x(0,t*Me,Me,(Et-t)*Me);const r=Math.min(t,Et),i=[];let a=!0;for(const[l,s]of wg()){if(!l||l.isContextLost())continue;const c=s?s.atlasTex:qr,u=Tf(l,t);if(!u){a=!1;break}if(c&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),p=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,p),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let g=0;g<r;g++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,c,0,g),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,g,0,0,Me,Me);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(p)}if(i.push([l,s,u,c]),l.getError()!==l.NO_ERROR){a=!1;break}}if(!a){for(const[l,,s]of i)l.deleteTexture(s);return!1}let o=!1;for(const[l,s,c,u]of i)s?s.atlasTex=c:qr=c,u?l.deleteTexture(u):o=!0;for(Et=t,Vt.length=Math.min(Vt.length,t);Vt.length<t;)Vt.push([0,0]);return o&&G2(),!0},window.__mbref={};let Ha=null,wi=null,zn=null;const z2=e=>"#"+(e&16777215).toString(16).padStart(6,"0");b.refBegin=(e,t,r,i)=>{Ha=document.createElement("canvas"),Ha.width=Math.round(e*r),Ha.height=Math.round(t*r),wi=Ha.getContext("2d"),wi.fillStyle=z2(i),wi.fillRect(0,0,Ha.width,Ha.height),wi.scale(r,r)},b.refText=(e,t,r,i,a,o,l,s)=>{for(let u=0;u<5;u++)s[u]=0;if(!wi)return;wi.font=No(t,r,i),wi.fillStyle=z2(l),wi.textBaseline="alphabetic",wi.fillText(e,a,o);const c=wi.measureText(e);s[0]=c.width,s[1]=-c.actualBoundingBoxLeft,s[2]=-c.actualBoundingBoxAscent,s[3]=c.actualBoundingBoxRight,s[4]=c.actualBoundingBoxDescent},b.refEnd=e=>Ha?(window.__mbref[e]=Ha.toDataURL("image/png"),Ha=wi=null,!0):!1,b.refFrame=e=>(zn=e,!0);let Wn=!1,tn=!1,na=!1,Va=null,Pc=null;const W2=new WeakMap;let yg=!1,Cc=0,Od=0,Gd=20,yi=null,Uc=null;function HR(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",i=r.lastIndexOf(`
`,t-1)+1,a=r.slice(i,t);if(!a)return 0;try{const o=Vr.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if(Uc||(Uc=Be.createElement("canvas")?.getContext?.("2d")||null),Uc&&typeof Uc.measureText=="function"){Uc.font=l;let s=a;if(a.includes("	")){s="";for(const c of a)s+=c==="	"?" ".repeat(8-s.length%8):c}return Math.round(Uc.measureText(s).width)}}catch{}return e.scrollLeft||0}const Go="\u2028",Eg=(e,t)=>t.replace(e===er?/[\r\n]/g:/\r/g,Go);let Or="",ur=[0,0],dr=null;function Tg(e,t,r,i){Or=t,ur=[r,i],t=Eg(e,t);const a=e.value!==t||e.selectionStart!==r||e.selectionEnd!==i;e.value!==t&&(e.value=t),(e.selectionStart!==r||e.selectionEnd!==i)&&e.setSelectionRange(r,i),a&&typeof e.scrollWidth=="number"&&(r===0&&i===0?(e.scrollTop=0,e.scrollLeft=0):r===t.length&&i===t.length&&(e.scrollTop=e.scrollHeight,e.scrollLeft=e.scrollWidth))}function q2(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const gu=()=>Xo===4&&er?er:st,Ya=e=>e!=null&&(e===st||er!=null&&e===er);b.setIme=(e,t,r,i,a,o,l,s)=>{Wn=e,dr=null;const c=gu(),u=c===st?er:st;e&&tn&&Be.activeElement===c?yi=[t,r,a]:(yi=null,Cc=t,Od=r,Gd=a,c===st&&c.style.width&&(c.style.width=""),c.style.left=`${t}px`,c.style.top=`${r}px`,c.style.height=`${a}px`),u&&(u.value&&(u.value=""),Be.activeElement===u&&(_u=!0,u.blur(),_u=!1)),e&&!tn&&Tg(c,o,l,s),e||(tn=!1,na=!1,yi=null,st&&st.style&&(st.style.width=""),er&&er.value&&(er.value="",c===er&&(Or="",ur=[0,0])),Ya(Be.activeElement)&&Be.activeElement.blur()),e&&Be.activeElement!==c&&Xd()};const Xd=()=>{Va||gu().focus({preventScroll:!0})},K2={},VR=8,zd=[K2,{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"},K2];let Xo=0,_u=!1;b.imeAction=e=>{const t=zd[e]?e:0;if(t===Xo)return;if(zd[t]===zd[Xo]){Xo=t;return}const r=tn;r&&H2(!1);const i=gu();Xo=t;const a=gu(),o=zd[t];for(const l of["inputmode","enterkeyhint","autocorrect"])o[l]?a.setAttribute(l,o[l]):a.removeAttribute(l);i!==a&&(tn=!1,na=!1,yi=null,i&&i.style&&(i.style.width=""),i.value="",Or="",ur=[0,0],dr=null),Be.activeElement===i&&(tn=!1,na=!1,yi=null,i&&i.style&&(i.style.width=""),_u=!0,i.blur(),_u=!1),r&&Ce.text(1,"",0,0)},b.imeLetGo=()=>{tn&&H2(!0)};function H2(e){const t=gu(),r=t.cloneNode(!1);r.value="",t===st&&(r.style.width=""),W2.get(t)?.abort(),t.parentNode.insertBefore(r,t),t===st?st=r:er=r,Pc&&Pc(r),tn=!1,na=!1,yi=null,Or="",ur=[0,0],dr=null;const i=Q;let a=!1,o=!1;if(t.addEventListener("compositionend",()=>{a=!0,o&&pe(i,()=>Rg(t))},{once:!0}),yg?t.addEventListener("input",()=>t.blur(),{once:!0}):t.blur(),!a){o=!0,Va=t;return}Rg(t),e&&Xd()}function Rg(e){Va===e&&(Va=null,Wn&&Xd()),e.value="",e.remove()}function YR({words:e,from:t,to:r},i,a){if(a>=t&&i.length-a===e.length-r&&i.startsWith(e.slice(0,t))&&i.endsWith(e.slice(r)))return[t,r,i.slice(t,a)];const o=Math.min(e.length,i.length);let l=i.length-a;if(l>e.length||!e.endsWith(i.slice(a)))for(l=0;l<o&&e[e.length-1-l]===i[i.length-1-l];)l++;let s=0;for(;s<o-l&&e[s]===i[s];)s++;return s>0&&(i.charCodeAt(s-1)&64512)===55296&&s--,l>0&&(i.charCodeAt(i.length-l)&64512)===56320&&l--,[s,e.length-l,i.slice(s,i.length-l)]}function jR(e,t,r,i,a,o){const l=t.length-(e.length-a);if(a>e.length||l<i||t.slice(0,i)!==e.slice(0,i)||t.slice(l)!==e.slice(a))return null;const s=t.slice(i,l);return s===o||r===l?s:null}function Wd(e,t){const r=Math.min(e.length,t.length);let i=0,a=0;for(;i<r&&e[i]===t[i];)i++;for(;a<r&&e[e.length-1-a]===t[t.length-1-a];)a++;return[i,a]}function $R(e,t,{held:r,from:i,to:a,said:o}){const l=e===er?[o.replace(/[\r\n]+$/,"").replace(/\r\n?|\n/g," "),o.replace(/\r\n?|\n/g," "),o.replace(/[\r\n]+/g,"")]:[o.replace(/\r\n?/g,`
`)],s=r.slice(0,i),c=r.slice(a);for(const u of l)if(t===s+u+c)return[s,c];for(const u of l){let d=null,p=-1;for(let g=u?t.indexOf(u):-1;g>=0;g=t.indexOf(u,g+1)){const m=[t.slice(0,g),t.slice(g+u.length)],h=Wd(r,m[0])[0]+Wd(r,m[1])[1];h>p&&([d,p]=[m,h])}if(d)return d}return null}function Ag(e,t,r,i){if(!r.includes(Go))return r;const a=Eg(e,t),o=[];for(let c=0;c<a.length;c++)a[c]===Go&&o.push(t[c]);const l=r.split(Go).length-1;let s=i?o.length-l:0;return r.replaceAll(Go,()=>o[s++]??Go)}function qd(e){if(!Zn){const t=J.getBoundingClientRect();cf=t.left,ff=t.top,Zn=!0,!Dr&&typeof t.width=="number"&&typeof t.height=="number"&&(t.width!==gr||t.height!==Yt)&&(Fi=!0,b.requestFrame())}return[e.clientX-cf,e.clientY-ff]}function Mg(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function Sg(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,i=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(i)?e:e+(r-i)}let Nc=-1;function gn(e,t,r,i,a){if(W)return;const[o,l]=qd(t),s=t.timeStamp>0?t.timeStamp:i!==void 0?i:t.timeStamp;Nc=s>0?Sg(s,a!==void 0?a:Mg(t)):s,Pu&&e>=10&&Q===0&&(Nc=d_=Math.max(Nc,d_)),Iu=Math.max(Iu,Nc);try{Ce.pointer(e,o,l,r)}finally{Nc=-1}}const V2=()=>{const e=Vr.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let Ic=null;function Y2(e=window,t=0){const r=(R,k,ie,I)=>R.addEventListener(k,ne=>pe(t,()=>ie(ne)),I),i=()=>!!Ce&&!W&&Z!=="pending"&&Z!=="none"&&(al||!Fu()||Ft),a=(R,k,ie,I)=>R.addEventListener(k,ne=>pe(t,()=>{i()&&ie(ne)}),I),o=(R,k)=>k?typeof R=="boolean"?{capture:R,signal:k}:R?{...R,signal:k}:{signal:k}:R,l=R=>R.pointerType==="touch",s=R=>(R.shiftKey?1:0)|(R.ctrlKey?2:0)|(R.altKey?4:0)|(R.metaKey?8:0),c=(R,k=!1)=>{Kc=R,al&&Ce&&(k||R!==ap)&&Ce.key(0,R)};let u=null,d=null;r(e,"pointerdown",()=>{u=null,d=null},!0);const p=(R,k=null)=>(b.menuKept=!0,R(),u={kept:b.menuKept,pid:k},u.kept),g=(R,k)=>{const ie=I=>I.button===2||I.button===0&&I.ctrlKey&&oa()===8&&!l(I)?2:I.button===1?3:0;a(R,"pointerdown",I=>{I.preventDefault(),c(s(I)),Zn=!1;const ne=R===J?J:Xa||R,be=I.pointerId|0,Xe=ie(I);if(kt.set(be,{isTouch:l(I),el:ne,btn:Xe,clientX:I.clientX,clientY:I.clientY,ending:Va}),pf(),t===0&&sn.delete(I.pointerId),u={kept:!0,pid:be},ne&&typeof ne.setPointerCapture=="function")try{ne.setPointerCapture(I.pointerId)}catch{}l(I)?(gn(10,I,I.pointerId),V2()&&x_()):Xe===2?p(()=>gn(0,I,2),be):(I.button===0||I.button===1)&&gn(0,I,Xe),Wn&&Xd()},o(void 0,k)),a(R,"pointermove",I=>{if(l(I)){if(t===0&&sn.has(I.pointerId))return;const ne=typeof I.getCoalescedEvents=="function"?I.getCoalescedEvents():null;if(ne&&ne.length>0)for(let be=0;be<ne.length;be++)gn(be+1<ne.length?14:11,ne[be],I.pointerId,I.timeStamp,Mg(I));else gn(11,I,I.pointerId)}else gn(1,I,0)},o(void 0,k)),Pu&&t===0&&a(R,"pointerrawupdate",I=>{!Ar||!l(I)||!kt.has(I.pointerId|0)||(sn.has(I.pointerId)||sn.set(I.pointerId,{down:kt.get(I.pointerId|0),before:null,last:null,next:[],at:null,newest:-1,said:-1,past:!1}),ew(I))},o(void 0,k)),a(R,"pointerup",I=>{const ne=I.pointerId|0,be=kt.get(ne);if(kt.delete(ne),pf(),Hi(!0),t===0&&sn.delete(I.pointerId),d===ne){d=null;return}l(I)?(gn(12,I,I.pointerId),V2()&&x_()):I.button===0?gn(2,I,be&&be.btn===2?2:0):(I.button===1||I.button===2)&&gn(2,I,ie(I)),be&&be.ending&&be.ending===Va&&Rg(Va)},o(void 0,k)),a(R,"touchmove",I=>{I.cancelable&&I.preventDefault()},o({passive:!1},k)),a(R,"touchend",I=>{Wn&&I.cancelable&&I.preventDefault()},o({passive:!1},k)),a(R,"pointercancel",I=>(kt.delete(I.pointerId|0),pf(),Hi(!0),t===0&&sn.delete(I.pointerId),l(I)?gn(13,I,I.pointerId):gn(3,I,0)),o(void 0,k)),a(R,"pointerleave",I=>{const ne=I.relatedTarget,be=ne===J||ne!=null&&(ne===Xa||_i.includes(ne));I.pointerType==="mouse"&&!be&&Ce.pointer(7,-1,-1,0)},o(void 0,k)),r(R,"auxclick",I=>{I.button===1&&I.preventDefault()},o(void 0,k)),a(R,"wheel",I=>{const ne=I.deltaMode===1?16:I.deltaMode===2?Yt:1,[be,Xe]=qd(I),wt=(I.shiftKey?1:0)|(I.ctrlKey?18:0)|(I.altKey?4:0)|(I.metaKey?8:0);let Ke=I.deltaX*ne,St=I.deltaY*ne;I.shiftKey&&!I.ctrlKey&&!I.altKey&&!I.metaKey&&Ke===0&&St!==0&&(Ke=St,St=0),We&&(We.wheelUntil=performance.now()+mo),d2=performance.now()+tR,b.wheelKept=!0,Ce.wheel(be,Xe,Ke,St,(I.deltaMode===1?4:0)|wt<<4),(!I.ctrlKey||b.wheelKept)&&I.preventDefault()},o({passive:!1},k))};Ic=g;const m={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},h={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},_=R=>/^Key[A-Z]$/.test(R)?R.slice(3).toLowerCase():/^Digit[0-9]$/.test(R)?R.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[R]||"",v=new Set(["r","w","t","n","l","q","v"]),x=new Set(["Shift","Control","Alt","Meta","OS"]),w=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),E=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),y=new Map;Vg.set(t,y);const A=new Map,T=R=>{x.has(R.key)&&c(s(R),!0)},M=new Map,F=(R,k)=>Iv?.(R,k.location,k.keyCode,k.mods,k.code,k.key),S=R=>({location:R.location|0,keyCode:R.keyCode|0,code:R.code||"",key:R.key||"Unidentified",mods:s(R)|(R.getModifierState?.("CapsLock")?16:0)|(R.getModifierState?.("NumLock")?32:0)}),D=R=>R.isComposing||R.keyCode===229?4:0;let C=null;const H=()=>{if(!C)return;const{k:R,flags:k,timer:ie}=C;C=null,e.clearTimeout(ie),!(!Jd||!Wn)&&(M.set(R.code,R),F(k,R))},L=R=>{if(!Jd||!Wn||!Ya(R.target))return;const k=S(R),ie=1|(R.repeat?2:0)|D(R);if(C){if(k.code==="ControlLeft")return;k.code==="AltRight"&&(k.key==="AltGraph"||R.getModifierState?.("AltGraph"))?(e.clearTimeout(C.timer),C=null):H()}if(k.code==="ControlLeft"&&!M.has(k.code)&&/win/i.test(navigator.userAgentData?.platform||navigator.platform||"")){if(R.getModifierState?.("AltGraph"))return;C={k,flags:ie,timer:e.setTimeout(()=>pe(t,H),50)};return}M.set(k.code||k.key,k),F(ie,k)},N=R=>{H();const k=S(R);if(!M.delete(k.code||k.key)){if(k.code!=="PrintScreen"||!Jd||!Wn||!Ya(R.target))return;F(1,k)}if(R.key==="Meta"&&oa()===8)for(const[ie,I]of[...M].reverse())E.has(I.code)||w.has(I.key)||(M.delete(ie),F(16,{...I,mods:k.mods}));F(D(R),k)},B=()=>{C&&e.clearTimeout(C.timer),C=null,M.size&&(M.clear(),F(8,{location:0,keyCode:0,mods:0,code:"",key:""}))};a(e,"keydown",R=>{if(L(R),(R.key==="Meta"||R.key==="OS")&&oa()===8){for(const k of y.values())k.meta=!0;for(const k of A.values())k.meta=!0}else if(!w.has(R.key)&&!E.has(R.code)){const k=R.code||R.key;k&&(y.set(k,{meta:!!R.metaKey}),Hg=Hg+1&2147483647)}T(R)},!0),a(e,"keyup",R=>{N(R),T(R)},!0);const K=R=>ye?.(xw,0,R?1:0),z=(R,k,ie)=>{k&&R&&A.set(R.code||R.key,{code:k,meta:!!R.metaKey}),Ce.key(k,ie|(R?.repeat?262144:0))};let q=!0,X=null;const V=(R,k,ie)=>{q=p(()=>z(R,k,ie)),X=u,q&&R.preventDefault()},$=R=>!!R?.closest?.("#a11y"),se=R=>!Ya(R)&&!$(R)&&(!!R?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(R?.tagName)),re=(R,k)=>{Ce.key(R,k),ye?.(qu,R,k)},ue=()=>{if(y.clear(),B(),K(!1),A.size){const R=[...A.values()];A.clear();for(const k of R)ye?.(qu,k.code,0)}c(0,!0)};a(e,"keyup",R=>{if(R.key==="Meta"||R.key==="OS"){if(oa()===8)for(const[I,ne]of y)ne.meta&&y.delete(I)}else{const I=R.code||R.key;I&&y.delete(I)}if(R.code==="Space"&&K(!1),R.isComposing||R.keyCode===229)return;if(R.key==="Meta"||R.key==="OS"){if(oa()===8){const I=s(R),ne=[];for(const[be,Xe]of A)Xe.meta&&(A.delete(be),ne.push(Xe.code));for(const be of ne)ye?.(qu,be,I)}return}const k=R.code||R.key;if(R.key==="ContextMenu"&&q&&!se(R.target)&&R.preventDefault(),X&&(R.key==="ContextMenu"||R.key==="F10")){const I=X;X=null,e.setTimeout(()=>pe(t,()=>{u===I&&(u=null)}),100)}const ie=A.get(k);ie&&(A.delete(k),ye?.(qu,ie.code,s(R)))},!0),r(e,"contextmenu",R=>{if(R.defaultPrevented||se(R.target))return;const k=u;if(u=null,kt.size>(k&&kt.has(k.pid)?1:0)||(k?k.kept:$(R.target))){R.preventDefault();return}if(!k)return;const I=k.pid===null?void 0:kt.get(k.pid);if(I){kt.delete(k.pid),Hi(!0),d=k.pid;try{I.el.releasePointerCapture(k.pid)}catch{}gn(3,R,0)}ue()}),r(e,"blur",()=>{u=null,ue()});let _e=0,xe=!1,te=NaN,G=NaN,j=null;const ce=R=>{const k=R.dataTransfer&&R.dataTransfer.types;return k?typeof k.contains=="function"&&!Array.isArray(k)?k.contains("Files"):Array.from(k).includes("Files"):!1},de=R=>{R.wid=t,b.post("invar.drop",JSON.stringify(R),null)},De=R=>{xe=!0;const[k,ie]=qd(R);if(k===te&&ie===G)return;te=k,G=ie;const I=JSON.stringify({type:"over",x:k,y:ie,wid:t});if(j&&Mr.length>0&&Mr[Mr.length-1]===j){j[1]=I,j[3]=Wu("invar.drop")+Wu(I);return}const ne=Mr.length;b.post("invar.drop",I,null),j=Mr.length===ne+1?Mr[ne]:null},nt=R=>{const k=xe;_e=0,xe=!1,te=NaN,G=NaN,j=null,k&&R&&de({type:"left"})};r(e,"dragenter",R=>{ce(R)&&(R.preventDefault(),_e++,De(R))}),r(e,"dragover",R=>{if(ce(R)){if(R.preventDefault(),R.dataTransfer)try{R.dataTransfer.dropEffect="copy"}catch{}De(R)}}),r(e,"dragleave",R=>{xe&&(_e=Math.max(0,_e-1),_e===0&&nt(!0))}),r(e,"drop",R=>{if(!ce(R)){nt(!0);return}R.preventDefault(),nt(!1);const[k,ie]=qd(R),I=b.dropFiles(R.dataTransfer);I>0?de({type:"drop",x:k,y:ie,pick:I,paths:[]}):de({type:"left"})}),r(e,"blur",()=>nt(!0)),r(e,"pagehide",()=>{y.clear(),Vg.delete(t)}),r(Be,"visibilitychange",()=>{Be.hidden&&ue()});const Oe=R=>oa()===8?R.metaKey:R.ctrlKey,it=(R,k)=>Oe(R)&&(v.has(k)&&!(k==="l"&&R.shiftKey)||!R.altKey&&!(R.ctrlKey&&R.metaKey)&&["+","=","-","0"].includes(k)),xt=R=>{if(oa()!==8||!R.ctrlKey||R.metaKey)return 0;const k=/^[a-z]$/i.test(R.key)?R.key.toLowerCase():/^Key[A-Z]$/.test(R.code)?R.code.slice(3).toLowerCase():R.key;return R.altKey?{b:20,f:21}[k]||0:R.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(k)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[k]||0},ve=[],U=(R,k,ie=a)=>ve.push([R,k,ie]);U("keydown",R=>{if(R.isComposing||R.keyCode===229)return;const k=s(R);if(Qo&&h[R.key]){const ne=h[R.key];if(ne===54||ne===51&&k===1){V(R,ne,k);return}z(R,ne,k),R.preventDefault();return}if(Qo&&(R.metaKey||R.ctrlKey||R.altKey)&&!m[R.key]){if(R.getModifierState?.("AltGraph")&&!R.metaKey)return;const be=R.key.length===1&&R.key.charCodeAt(0)>=32&&R.key.charCodeAt(0)<127?R.key.toLowerCase():_(R.code);be&&!it(R,be)&&(z(R,1e3+be.charCodeAt(0),k),R.preventDefault());return}if(!Qo&&oa()===8&&R.ctrlKey&&!R.altKey&&!R.metaKey&&!R.shiftKey&&R.key.toLowerCase()==="o"){z(R,7,1),Ce.key(3,0),R.preventDefault();return}const ie=!Qo&&xt(R);if(ie){z(R,ie,R.shiftKey?1:0),R.preventDefault();return}if((R.metaKey||R.ctrlKey)&&!m[R.key]){const ne=R.key.toLowerCase(),be=Oe(R)?{a:12,c:13,x:14}[ne]:void 0;be?(z(R,be,k),R.preventDefault()):ne.length===1&&!it(R,ne)&&(z(R,1e3+ne.charCodeAt(0),k),R.preventDefault());return}if(!Qo&&R.key==="F10"&&k===1){V(R,51,k);return}const I=m[R.key];if(I===54){V(R,I,k);return}I&&(z(R,I,k),R.preventDefault())}),a(e,"keydown",R=>{const k=R===$d;if(k&&($d=null),R.defaultPrevented&&!k||Ya(R.target)||Wn||R.isComposing||R.keyCode===229||R.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(R.target?.tagName)||!Qo&&R.altKey&&!R.shiftKey&&!R.ctrlKey&&!R.metaKey&&R.key==="ArrowLeft"&&uv(R))return;const ie=s(R);if(!Qo&&R.key==="F10"&&ie===1){V(R,51,ie);return}const I=m[R.key];if(I===54){V(R,I,ie);return}if(I){z(R,I,ie),R.preventDefault();return}const ne=R.key.length===1?R.key.toLowerCase():"";if(!ne||it(R,ne))return;R.code==="Space"&&!R.repeat&&K(!0);const be=Oe(R)?{a:12,c:13,x:14}[ne]:void 0;z(R,be??1e3+ne.charCodeAt(0),ie),R.preventDefault()}),a(e,"mouseup",R=>{R.button===3&&uv(R)});const ee=R=>!R||R==="insertText"||R==="insertLineBreak"||R==="insertParagraph",oe=/^(\r\n?|\n)$/,ge=(R,k)=>{(R!==ur[0]||k!==ur[1])&&Ce.text(3,"",R,k)},Re=(R,k,ie)=>{ge(R,k),(k>R||ie)&&Ce.text(0,ie,0,0)};U("beforeinput",(R,k)=>{if(R.isComposing||tn||!R.isTrusted&&dr?.said)return;const ie=R.data??R.dataTransfer?.getData("text/plain"),I=ie&&/[\r\n]/.test(ie)&&R.isTrusted?ie:null;I&&k===er&&/^[\r\n]+$/.test(I)&&R.cancelable&&R.preventDefault();const ne=dr={e:R,field:k,text:ie,said:I},be=()=>Object.assign(ne,{held:k.value,from:k.selectionStart,to:k.selectionEnd,on:k.ownerDocument.activeElement===k});be();const Xe=new AbortController;for(const wt of R.composedPath())wt.addEventListener("beforeinput",Ke=>{Ke===R&&be()},{signal:Xe.signal});e.setTimeout(()=>{Xe.abort(),pe(t,()=>{dr===ne&&(dr=null)})},0)},(R,k,ie,I)=>a(R,k,ie,{...I,capture:!0})),U("input",(R,k)=>{if(R.isComposing||tn)return;const ie=dr?.field===k&&dr.on&&!dr.e.defaultPrevented?dr:null,I=Or,ne=Eg(k,I),be=k.value,Xe=k.selectionStart,wt=R.data??ie?.text,{held:Ke,from:St,to:la}=ie||{held:ne,from:ur[0],to:ur[1]};let zr=ie?.said||(/[\r\n]/.test(R.data||"")?R.data:null),sa=null;if((!ie?.said||R.isTrusted&&k===Be.activeElement&&!k.readOnly&&!k.disabled)&&(zr&&(sa=$R(k,be,{held:Ke,from:St,to:la,said:zr})),!sa&&!ie?.said&&(zr=jR(Ke,be,Xe,St,la,wt),!ie&&zr!==wt&&zr?.includes(Go)&&Ke.slice(St,la).includes(Go)&&(zr=null),zr!==null&&(sa=[Ke.slice(0,St),Ke.slice(la)]))),(sa||!ie?.said)&&(dr=null),sa){const[Wr,Vc]=sa;let Rt=Wd(ne,Wr)[0];const ca=Math.min(Wd(ne,Vc)[1],ne.length-Rt);let Kn=ne.length-ca,At=Vc.length-ca;Rt>0&&(ne.charCodeAt(Rt-1)&64512)===55296&&Rt--,Kn<ne.length&&(ne.charCodeAt(Kn)&64512)===56320&&(Kn++,At++);const Yc=I.slice(Rt,Kn),ls=Ag(k,Yc,Wr.slice(Rt),!1),ss=Ag(k,Yc,Vc.slice(0,At),!0),el=ls+zr+ss,Qe=Rt+ls.length+zr.length;if(el===zr&&Rt===Kn&&oe.test(zr)&&ee(R.inputType)){ge(Rt,Kn),re(7,0),Tg(k,I.slice(0,Rt)+`
`+I.slice(Kn),Rt+1,Rt+1);return}Re(Rt,Kn,el),ss&&Ce.text(3,"",Qe,Qe),Tg(k,I.slice(0,Rt)+el+I.slice(Kn),Qe,Qe);return}let[Ht,Zt,Zo]=YR({words:ne,from:ur[0],to:ur[1]},be,Xe);if(Zo=Ag(k,I.slice(Ht,Zt),Zo,!1),Ht===Zt&&oe.test(Zo)&&ee(R.inputType))ge(Ht,Zt),re(7,0),Or=I.slice(0,Ht)+`
`+I.slice(Zt),ur=[Ht+1,Ht+1];else{Re(Ht,Zt,Zo);const Wr=Ht+Zo.length;Or=I.slice(0,Ht)+Zo+I.slice(Zt),ur=[Wr,Wr]}}),U("blur",()=>{dr&&(dr.on=!1),!_u&&Wn&&Zd()>0&&!Ya(Be.activeElement)&&(Ce.text(7,"",0,0),b.requestFrame())},r);const me=R=>{const k=[...R.clipboardData?.files||[]],ie=Xo===VR&&Wn&&Ya(R.target),I=k.length||ie?UA(R.clipboardData?.getData("text/html")):"";if(k.length||I){const ne={files:k,html:I,text:R.clipboardData.getData("text/plain")||""};wu=ne,re(1118,oa()),!k.length&&wu===ne&&(wu=null)}else{const ne=R.clipboardData?.getData("text/plain")||"";if(ne&&Ya(R.target))Ce.text(8,ne,0,0);else if(ne)return}R.preventDefault()};U("paste",me),a(e,"paste",R=>{Ya(R.target)||me(R)}),U("compositionstart",(R,k)=>{if(tn=!0,na=!1,dr=null,yi=null,k===st){const ie=HR(k),I=Math.max(k.scrollWidth||0,ie)+1024;k.style.left=`${Cc-ie}px`,k.style.width=`${I}px`,k.scrollLeft=0}}),U("compositionupdate",R=>{const k=R.data||"";k&&(na=!0),yg=!0;try{Ce.text(1,k,k.length,0)}finally{yg=!1}}),U("compositionend",(R,k)=>{const ie=na;tn=!1,na=!1;const I=yi;if(yi=null,k===st&&(k.style.width=""),I&&(R.data||!ie)){const[Xe,wt,Ke]=I;Cc=Xe,Od=wt,Gd=Ke,k.style.left=`${Xe}px`,k.style.top=`${wt}px`,k.style.height=`${Ke}px`}else k===st&&(k.style.left=`${Cc}px`);const[ne,be]=ur;if(R.data){Or=Or.slice(0,ne)+R.data+Or.slice(be);const Xe=ne+R.data.length;ur=[Xe,Xe]}else ie&&(Or=Or.slice(0,ne)+Or.slice(be),ur=[ne,ne]);Ce.text(1,"",0,0),R.data&&Ce.text(0,R.data,0,0)}),Pc=R=>{const k=typeof AbortController=="function"?new AbortController:null;k&&W2.set(R,k);for(const[ie,I,ne]of ve)ne(R,ie,be=>I(be,R),k?{signal:k.signal}:void 0)};for(const R of[st,er])R&&Pc(R);const Se=()=>pe(t,()=>{Fi=!0,Zn=!1,b.requestFrame()});if(r(e,"resize",Se),r(e,"scroll",()=>{Zn=!1}),t===0){const R=()=>{const k=bp(e);(k===null||ki===null||vp(k,ki))&&!Dr&&ot<0&&_a===0&&(_a=performance.now()+1500,bs=180),Se()};r(e,"orientationchange",R),e.screen&&e.screen.orientation&&typeof e.screen.orientation.addEventListener=="function"&&r(e.screen.orientation,"change",R)}e.visualViewport&&(r(e.visualViewport,"resize",Se),r(e.visualViewport,"scroll",()=>{Zn=!1,b.requestFrame()}));const Ge=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),Le=R=>{if(W)return;if(rr)try{rr.abort()}catch{}rr=typeof AbortController=="function"?new AbortController:null;const k=rr?rr.signal:void 0;if(ir){try{ir.disconnect()}catch{}ir=null}if(g(R,k),t===0){const ie=Nu.get(R)||R;ie.addEventListener("webglcontextlost",rA,o(void 0,k)),ie.addEventListener("webglcontextrestored",()=>pe(0,nA),o(void 0,k))}else R.addEventListener("webglcontextlost",ie=>{W||(ie.preventDefault(),pe(t,Pp))},o(void 0,k)),R.addEventListener("webglcontextrestored",()=>{W||pe(t,()=>{W||(ho(),Ks(),sr=-1,ae[t]&&ae[t].texs&&ae[t].texs.clear(),qg(),b.requestFrame())})},o(void 0,k));Ge&&(ir=new Ge(Se),ir.observe(R))};if(ao=Le,Le(J),e.matchMedia){let R;const k=()=>{R&&R.removeEventListener("change",ie),R=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),R.addEventListener("change",ie)},ie=()=>{k(),b.requestFrame()};k()}}const QR=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];b.setCursor=e=>{Be.body.style.cursor=QR[e]||"default"},b.setSystemTip=e=>{const t=J||Be.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},b.clipboardSet=e=>b.clipboardSetThen(e),b.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},b.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,i=typeof t=="string"&&t.length>0;if(!r&&!i)return Promise.resolve(!1);const a=navigator.clipboard;if(!a)return Promise.resolve(!1);try{if(i&&a.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),a.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&a.writeText?a.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function j2(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function $2(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function Q2(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const i=r.width,a=r.height;if(!(i>0&&a>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const s=new OffscreenCanvas(i,a),c=s.getContext("2d");if(!c)throw new Error("no 2d context");return c.drawImage(r,0,0),s.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=i,o.height=a;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((s,c)=>o.toBlob(u=>u?s(u):c(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}b.clipboardImageThen=e=>{const t=j2(),r=$2();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const i=Q2(e);return i?t.write([new r({"image/png":i})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Fg=0;const zo=new Map;function J2(){if(!zo.size)return;const e=Array.from(zo.values());zo.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}b.clipboardImageBegin=e=>{if(W)return 0;const t=j2(),r=$2();if(!t||!t.write||!r)return 0;let i,a;const o=new Promise((d,p)=>{i=d,a=p});o.catch(()=>{});const l=Fg=Fg>=1073741823?1:Fg+1,s={resolveBlob:i,rejectBlob:a,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},c=d=>{if(s.doneFired||s.cancelled||W)return;s.doneFired=!0,zo.delete(l),s.blobSettled||(s.blobSettled=!0,s.rejectBlob(new Error(d?"write settled early":"write rejected")));const p=s.onDone;s.onDone=null,p&&p(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return s.cancelled=!0,s.blobSettled=!0,s.onDone=null,a(d),0}return zo.set(l,s),Promise.resolve(u).then(()=>c(!0),()=>c(!1)),l},b.clipboardImageFinish=(e,t)=>{const r=zo.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||W)){r.finishCalled=!0;try{const i=Q2(t);if(!i){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof i.then=="function"){i.then(a=>{r.cancelled||W||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(a))},a=>{r.cancelled||W||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(a))});return}r.blobSettled=!0,r.resolveBlob(i)}catch(i){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))}}},b.clipboardImageCancel=e=>{const t=zo.get(e);t&&(zo.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let Gr=null,Z2=[];b.textMenuOwn=e=>{Z2=e?e.split(`
`).slice(0,8):[]},b.textMenu=(e,t,r,i,a,o)=>{if(!e){Gr&&(Gr.remove(),Gr=null);return}if(!Gr){Gr=document.createElement("div"),Gr.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])Gr.addEventListener(d,p=>p.stopPropagation());document.body.append(Gr)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),s=[[1,l?"\u526A\u5207":"Cut",()=>Ce.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>Ce.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,oa())],[8,l?"\u5168\u9009":"Select all",()=>Ce.key(12,0)],...Z2.map((d,p)=>[64,d,()=>Ce.key(60+p,0)])];Gr.replaceChildren();for(const[d,p,g]of s){if(!(o&d)||!p)continue;const m=document.createElement("button");m.textContent=p,m.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",m.addEventListener("click",h=>{h.stopPropagation(),Gr&&(Gr.remove(),Gr=null),g(),b.requestFrame()}),Gr.append(m)}const c=J.getBoundingClientRect(),u=r-48;Gr.style.left=c.left+t+i/2+"px",Gr.style.top=c.top+(u>=8?u:r+a+12)+"px"};const ev=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;b.wordAt=(e,t)=>{if(!ev)return-1;const r=ev.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},b.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),b.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>r_&&t.splice(0,t.length-r_)},b.benchMode=()=>Number(np.get("bench")||0),b.exit=e=>{window.__done=e,document.title="DONE "+e},b.eventTime=()=>Nc;const kg=new Map,Wo=new Map,Kd=[];let ja=0,rt=0,qo=!1,Ko=!1;function Dg(e){!jr||!jr.u||!jr.u.u_gamut||jr.gamutSent!==e&&(n.uniform1f(jr.u.u_gamut,e),jr.gamutSent=e)}function tv(e,t,r){let i=rt?1:0;if(e>0&&t){let a;if(r!==void 0)a=r?1:0;else if(e<=we)a=t.gamutP3?1:0;else if(t.gamutP3!==void 0)a=t.gamutP3?1:0;else return i;a&&!rt?i|=2:!a&&rt&&(i|=4)}return i}function JR(e){const t=e||(typeof window<"u"?window:null);try{return!!(t&&typeof t.matchMedia=="function"&&t.matchMedia("(color-gamut: p3)").matches)}catch{return!1}}function ns(){const e=rt,r=ja===1&&JR(Vr||(typeof window<"u"?window:null))?1:0;if(bt()&&Ie&&Ie.ctx&&Ee&&Ee.device&&!Ee.lost){if((r?!Ko:Ko)||rt!==r){const i=o=>{const l={device:Ee.device,format:Ee.surfFmt,alphaMode:"premultiplied",usage:xv};return o&&(l.colorSpace=o),l};let a=!1;if(r)try{Ie.ctx.configure(i("display-p3")),a=!0}catch{try{Ie.ctx.configure(i())}catch{}}else try{Ie.ctx.configure(i())}catch{}if(Ko=a,rt=a?1:0,rt!==e){c0(),Ie.blPyCache=null,Ie.cvOk=!1,Ie.swapOk=!1,Ie.solidBundle=null,pt=!0;for(const o of Ve.values())o&&o.shown&&ql(o)&&su(o,o.layerView);b.requestFrame()}}return}if(n&&!(n.isContextLost&&n.isContextLost())){if((r?!qo:qo)||rt!==r){let i=!1;if(r){if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="display-p3",i=n.drawingBufferColorSpace==="display-p3"}catch{}if(i&&"unpackColorSpace"in n)try{n.unpackColorSpace="display-p3"}catch{}}else{if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in n)try{n.unpackColorSpace="srgb"}catch{}}if(qo=!!(r&&i),rt=qo?1:0,rt!==e){if(Q!==0&&ae[Q]&&ae[Q].texs)for(const[a,o]of ae[Q].texs)a>It&&a<=Lo&&o&&(o.gen=-1);c0(),Fr=null,dt=!1,pt=!0,yt++;for(const a of Ve.values())a&&a.shown&&ql(a)&&su(a,a.layerView);b.requestFrame()}}return}rt=0}function rv(){if(!ae[0]){ns();return}for(let e=0;e<Ze;e++){const t=ae[e];!t||e!==0&&(t.closed||t.closing)||pe(e,ns)}}let Bc=null;function nv(e){if(!e||e.closed||e.closing||e.p3Unsub||ja!==1)return;const t=e.win;if(!(!t||typeof t.matchMedia!="function"))try{const r=t.matchMedia("(color-gamut: p3)");if(!r)return;const i=e.wid,a=()=>{ja===1&&!e.closed&&!e.closing&&pe(i,ns)};typeof r.addEventListener=="function"?(r.addEventListener("change",a),e.p3Unsub=()=>{try{r.removeEventListener("change",a)}catch{}}):typeof r.addListener=="function"&&(r.addListener(a),e.p3Unsub=()=>{try{r.removeListener(a)}catch{}})}catch{}}function iv(e){if(!(!e||!e.p3Unsub)){try{e.p3Unsub()}catch{}e.p3Unsub=null}}function av(){if(Bc){try{Bc()}catch{}Bc=null}for(let e=1;e<Ze;e++)ae[e]&&iv(ae[e])}function ZR(){if(ja!==1){av();return}if(!Bc&&typeof window<"u"&&typeof window.matchMedia=="function")try{const e=window.matchMedia("(color-gamut: p3)");if(e){const t=()=>{ja===1&&rv()};typeof e.addEventListener=="function"?(e.addEventListener("change",t),Bc=()=>{try{e.removeEventListener("change",t)}catch{}}):typeof e.addListener=="function"&&(e.addListener(t),Bc=()=>{try{e.removeListener(t)}catch{}})}}catch{}for(let e=1;e<Ze;e++){const t=ae[e];t&&!t.closed&&!t.closing&&nv(t)}}b.setColorGamut=e=>{const t=e|0;return t!==0&&t!==1?!1:(ja=t,ZR(),rv(),!0)},b.surfaceGamut=()=>rt?1:0;let xu=null,Lg=null,Hd=null;const Ho=[],Vo=()=>{xu=null},ov=()=>{for(const e of Ho)try{e()}catch{}Ho.length=0,xu=null,Lg=null,Hd=null},eA=e=>{if(Hd===e)return Ho.length>0;if(ov(),Hd=e,typeof window<"u"&&typeof window.addEventListener=="function"){window.addEventListener("resize",Vo,{passive:!0}),Ho.push(()=>{try{window.removeEventListener("resize",Vo)}catch{}});const t=window.visualViewport;t&&typeof t.addEventListener=="function"&&(t.addEventListener("resize",Vo,{passive:!0}),Ho.push(()=>{try{t.removeEventListener("resize",Vo)}catch{}}))}if(typeof MutationObserver=="function"&&e)try{const t=new MutationObserver(Vo);t.observe(e,{attributes:!0}),Ho.push(()=>{try{t.disconnect()}catch{}})}catch{}return typeof document<"u"&&document.fonts&&typeof document.fonts.addEventListener=="function"&&(document.fonts.addEventListener("loadingdone",Vo),Ho.push(()=>{try{document.fonts.removeEventListener("loadingdone",Vo)}catch{}})),Ho.length>0},lv=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=kg.get(e);if(!t&&(t=matchMedia(e),kg.set(e,t),t)){const r=i=>{Wo.set(e,!!(i&&"matches"in i?i.matches:t.matches)),Vo(),b.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),Wo.set(e,!!t.matches),Kd.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),Wo.set(e,!!t.matches),Kd.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var sv=()=>{for(const e of Kd)e();Kd.length=0,kg.clear(),Wo.clear(),ov(),av(),ja=0,rt=0,qo=!1,Ko=!1};if(b.fontScale=()=>{if(typeof window>"u"||typeof document>"u"||!document.documentElement)return 1;const e=document.documentElement,t=window.devicePixelRatio||1;if(xu!==null&&Hd===e&&Lg===t)return xu;const r=eA(e);let i=1;try{const a=parseFloat(window.getComputedStyle(e).fontSize);Number.isFinite(a)&&a>4&&a<128&&(i=a/16)}catch{}return r&&(xu=i,Lg=t),i},b.mediaMatches=e=>{if(Wo.has(e))return Wo.get(e);const t=lv(e);return Wo.has(e)?Wo.get(e):!!(t&&t.matches)},b.reduceTransparency=()=>b.mediaMatches("(prefers-reduced-transparency: reduce)"),b.increaseContrast=()=>b.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])lv(e);b.gpuMs=()=>-1,b.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let bu=null;const Oc=[],is=()=>window.history?.state?.invarBack??null;let Ei=is(),ia="",Yo=!1,cv=!1;const Gc=[],Pg=()=>{for(const e of Gc.splice(0))b.historyPush(e)},fv=()=>({...typeof history.state=="object"?history.state:null,invarBack:ia}),Cg=e=>{if(Yo=!0,!window.navigation){history[e]();return}const{committed:t,finished:r}=window.navigation[e]();t.catch(()=>{Yo=!1,Pg()}),r.catch(()=>{})},Ug=()=>{const e=is()!==null;if(!(W||Yo||cv||Oc[0]===void 0||e===Oc[0])){if(e)Cg("back");else if(window.parent===window&&window.__invarBootConfig?.history!==!1){ia=os();try{history.pushState(fv(),""),Ei=ia}catch{}}}},tA=()=>{const e=Ei,t=Yo;Ei=is(),Yo=!1;const r=e!==null&&Ei===null&&(t||os()===e),i=e===null&&Ei!==null,a=r||i&&t?ia:os(),o=a===ia;(os()!==a||i&&Ei!==ia)&&history.replaceState(i?fv():history.state,"",a),i&&(Ei=ia),ia=a;const l=o&&(e!==null||Ei!==null);return r&&!t&&W?history.back():r&&!t&&bu&&Oc[0]&&(Cg("forward"),bu(2,0,1,0)),Pg(),Ug(),l};b.setBack=e=>{bu=e},b.backEnabled=e=>{Oc[Q]=e,Q===0&&Ug()};const uv=e=>!bu||!Oc[Q]?!1:(e.preventDefault(),bu(2,0,1,0),!0);let jo=null,Xc=!1;const rA=e=>{W||(e.preventDefault(),A0(!0),!W&&(oc(),Ao.clear(),pe(0,Pp),jo&&requestAnimationFrame(()=>{!W&&jo&&jo.restoreContext()})))},nA=()=>{if(!W){if(Et=1,Vt=[[0,0]],ho(),zt)for(let e=0;e<Ze;e++){const t=ae[e];e===Q||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=Tf(t.gl,1,Me),t.cvOk=!1,t.blPyCache=null)}Ks(),oc(),mx(),Ao.clear();for(const e of ui.values())e.prog=null;Wf=null,di=null,tc=null,rc=null,nc=null,ic=null,Nt=null,sr=-1,$h(),Br(),$i++;for(const e of Ve.values())e.tex=null,e.uploadedGen=0,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,ql(e)||Kl(e,!0);for(const[e,t]of ht)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),As.delete(ft+":"+e),$o(e),t.pdf?Bh(e,t):dd(e,t.bytes||t.blob,t.maxPx));jo=null,Xc=!0,!(ye&&(ye(Mp,0,0),W))&&b.requestFrame()}};b.drive=e=>mt.drive(e);const iA=4*1024*1024;let O=null,Y=0,Ng=42;const rn=new Map;let dv=1;const pv=typeof TextDecoder<"u"?new TextDecoder:null,Vd=e=>{if(pv)return pv.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let as=null;function aA(){if(O)return Promise.resolve(O);if(as)return as;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=yu||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),as=fetch(t).then(i=>i.ok&&!(i.headers.get("content-type")||"").includes("text/html")?i.arrayBuffer():null).then(i=>{if(!i||i.byteLength<8)return null;const a=new Uint8Array(i,0,4);return a[0]!==0||a[1]!==97||a[2]!==115||a[3]!==109?null:WebAssembly.instantiate(i,{})}).then(i=>{if(!i)return null;const a=i.instance.exports,o=a.ghostty_alloc(0,4096);if(!o)return null;O=a,Y=o;try{const l=a.ghostty_type_json(),s=new Uint8Array(a.memory.buffer);let c=l;for(;s[c]!==0;)c++;const d=JSON.parse(Vd(s.subarray(l,c)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(Ng=d)}catch{}return O}).then(i=>(i||(as=null),i)).catch(()=>(as=null,null)),as}catch{return as=null,Promise.resolve(null)}}function mv(e){const t=new DataView(O.memory.buffer),r=new Uint8Array(O.memory.buffer),i=Y+440,a=l=>(t.setUint16(i,l,!0),r[i+2]=0,O.ghostty_terminal_get(e.term,30,i)===0&&r[i+2]!==0);let o=0;return a(1)&&(o|=1),a(2004)&&(o|=2),r[Y]=0,O.ghostty_terminal_get(e.term,11,Y)===0&&r[Y]!==0&&(o|=4),t.setInt32(Y,0,!0),O.ghostty_terminal_get(e.term,6,Y)===0&&t.getInt32(Y,!0)===1&&(o|=8),a(1007)&&(o|=16),a(1004)&&(o|=32),O.ghostty_terminal_get(e.term,31,Y+112)===0&&(o|=64),r[Y]=1,(O.ghostty_terminal_get(e.term,32,Y)!==0||r[Y]!==0)&&(o|=128),o}function hv(e,t){if(!O)return null;const r=e>0?e:1,i=t>0?t:1;if(O.ghostty_terminal_new(0,Y,r,i)!==0)return null;const a=new DataView(O.memory.buffer).getUint32(Y,!0);if(O.ghostty_render_state_new(0,Y)!==0)return O.ghostty_terminal_free(a),null;const o=new DataView(O.memory.buffer).getUint32(Y,!0);if(O.ghostty_render_state_row_iterator_new(0,Y)!==0)return O.ghostty_render_state_free(o),O.ghostty_terminal_free(a),null;const l=new DataView(O.memory.buffer).getUint32(Y,!0);if(O.ghostty_render_state_row_cells_new(0,Y)!==0)return O.ghostty_render_state_row_iterator_free(l),O.ghostty_render_state_free(o),O.ghostty_terminal_free(a),null;const s=new DataView(O.memory.buffer).getUint32(Y,!0);new DataView(O.memory.buffer).setUint32(Y,iA,!0),O.ghostty_terminal_set(a,28,Y);let c=0,u=0;return O.ghostty_mouse_encoder_new(0,Y)===0&&(c=new DataView(O.memory.buffer).getUint32(Y,!0),new Uint8Array(O.memory.buffer)[Y]=1,O.ghostty_mouse_encoder_set(c,5,Y)),O.ghostty_mouse_event_new(0,Y)===0&&(u=new DataView(O.memory.buffer).getUint32(Y,!0)),{term:a,render:o,rowIt:l,cells:s,mouse:c,mouseEv:u}}function gv(e,t){const r=t.length;if(r<=2816)new Uint8Array(O.memory.buffer).set(t,Y+1280),O.ghostty_terminal_vt_write(e.term,Y+1280,r);else{const i=O.ghostty_alloc(0,r);if(!i)return;new Uint8Array(O.memory.buffer).set(t,i),O.ghostty_terminal_vt_write(e.term,i,r),O.ghostty_free(0,i,r)}e.mouseSynced=!1}b.termOpen=(e,t)=>{const r=e>0?e:1,i=t>0?t:1;if(!O){const l=dv++,s={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return rn.set(l,s),aA().then(c=>{const u=rn.get(l);if(!u||!u.pending)return;const d=c?hv(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,b.requestFrame();return}Object.assign(u,d),u.pending=!1;const p=u.pendingOps;u.pendingOps=[];for(let g=0;g<p.length;g++){const m=p[g];m.op==="write"?gv(u,m.data):m.op==="resize"?(O.ghostty_terminal_resize(u.term,m.cols,m.rows,m.cw,m.ch),u.mouseSynced=!1):m.op==="scroll"&&_v(u,m.kind,m.value)}b.requestFrame()}),l}const a=hv(r,i);if(!a)return 0;const o=dv++;return rn.set(o,{...a,pending:!1,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},b.termWrite=(e,t)=>{const r=rn.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}O&&gv(r,t)}},b.termResize=(e,t,r,i,a)=>{const o=rn.get(e);if(!o||o.closed)return;const l=t>0?t:1,s=r>0?r:1,c=i>0?i:8,u=a>0?a:16;if(o.pending){o.cols=l,o.rows=s,o.pendingOps.push({op:"resize",cols:l,rows:s,cw:c,ch:u});return}O&&(O.ghostty_terminal_resize(o.term,l,s,c,u),o.mouseSynced=!1)},b.termModes=e=>{const t=rn.get(e);return t&&t.closed?-1:t&&!t.pending&&O?mv(t):0},b.termFrame=(e,t)=>{const r=rn.get(e);if(!r||r.pending||r.closed||!O||O.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let i=new DataView(O.memory.buffer),a=new Uint8Array(O.memory.buffer);t&1&&(i.setInt32(Y,2,!0),O.ghostty_render_state_set(r.render,1,Y)),O.ghostty_render_state_get(r.render,1,Y);const o=i.getUint16(Y,!0);O.ghostty_render_state_get(r.render,2,Y);const l=i.getUint16(Y,!0);O.ghostty_render_state_get(r.render,3,Y);const s=i.getInt32(Y,!0);a[Y]=0,O.ghostty_render_state_get(r.render,11,Y);const c=a[Y]!==0;a[Y]=0,O.ghostty_render_state_get(r.render,14,Y);const u=a[Y]!==0;a[Y]=0,O.ghostty_render_state_get(r.render,12,Y);const d=a[Y]!==0;i.setInt32(Y,1,!0),O.ghostty_render_state_get(r.render,10,Y);const p=i.getInt32(Y,!0);let g=0,m=0,h=!1;u&&(O.ghostty_render_state_get(r.render,15,Y),g=i.getUint16(Y,!0),O.ghostty_render_state_get(r.render,16,Y),m=i.getUint16(Y,!0),a[Y]=0,O.ghostty_render_state_get(r.render,17,Y),h=a[Y]!==0);const _=O.ghostty_terminal_get(r.term,18,Y)===0,v=_?a[Y]:0,x=_?a[Y+1]:0,w=_?a[Y+2]:0,E=O.ghostty_terminal_get(r.term,19,Y)===0,y=E?a[Y]:0,A=E?a[Y+1]:0,T=E?a[Y+2]:0,M=O.ghostty_terminal_get(r.term,20,Y)===0,F=M?a[Y]:0,S=M?a[Y+1]:0,D=M?a[Y+2]:0;let C=0;c&&u&&(C|=1),d&&(C|=2),h&&(C|=4),M&&(C|=8),_&&(C|=16),E&&(C|=32);const H=mv(r);i=new DataView(O.memory.buffer),a=new Uint8Array(O.memory.buffer);const L=Y+16;i.setBigUint64(L,0n,!0),i.setBigUint64(L+8,0n,!0),i.setBigUint64(L+16,0n,!0),O.ghostty_terminal_get(r.term,9,L);const N=Number(i.getBigUint64(L,!0)&0xffffffffn)>>>0,B=Number(i.getBigUint64(L+8,!0)&0xffffffffn)>>>0,K=Number(i.getBigUint64(L+16,!0)&0xffffffffn)>>>0;let z=r.buf,q=0;const X=De=>{if(q+De<=z.length)return;let nt=z.length*2;for(;nt<q+De;)nt*=2;const Oe=new Uint8Array(nt);Oe.set(z.subarray(0,q)),z=r.buf=Oe},V=De=>{X(1),z[q++]=De&255},$=De=>{X(2),z[q++]=De&255,z[q++]=De>>>8&255},se=De=>{X(4),z[q++]=De&255,z[q++]=De>>>8&255,z[q++]=De>>>16&255,z[q++]=De>>>24&255};V(1),V(s===2?2:s===1?1:0),$(o),$(l),$(g),$(m),V(p>=0&&p<=3?p:1),V(C),$(H),V(v),V(x),V(w),V(y),V(A),V(T),V(F),V(S),V(D),V(0),se(N),se(B),se(K);const re=q;$(0),se(0);let ue=0,_e=!1;const xe=Y+512,te=Y+256,G=Y+160,j=Y+176,ce=Y+192,de=BigInt(Ng);if(s!==0&&(i.setUint32(Y,r.rowIt,!0),O.ghostty_render_state_get(r.render,4,Y)===0))for(;O.ghostty_render_state_row_iterator_next_dirty(r.rowIt,Y);){i=new DataView(O.memory.buffer),a=new Uint8Array(O.memory.buffer);const De=i.getUint16(Y,!0);i.setUint32(te,8,!0);let nt=65535,Oe=65535;O.ghostty_render_state_row_get(r.rowIt,4,te)===0&&(nt=i.getUint16(te+4,!0),Oe=i.getUint16(te+6,!0)),$(De),$(nt),$(Oe);const it=q;$(0);let xt=0;if(i.setUint32(Y,r.cells,!0),O.ghostty_render_state_row_get(r.rowIt,3,Y)===0){let ve=0;for(;O.ghostty_render_state_row_cells_next(r.cells);){const U=ve++;let ee=0;if(O.ghostty_render_state_row_cells_get(r.cells,1,Y)===0){const St=i.getBigUint64(Y,!0);ee=Number(St>>de&3n)}if(ee===2||ee===3)continue;i.setUint32(j,ce,!0),i.setUint32(j+4,64,!0),i.setUint32(j+8,0,!0);let oe=O.ghostty_render_state_row_cells_get(r.cells,9,j)===0?i.getUint32(j+8,!0):0;oe===1&&a[ce]===32&&(oe=0),oe>64&&(oe=64),a.fill(0,G,G+16),O.ghostty_render_state_row_cells_get(r.cells,2,G);const ge=i.getUint16(G+12,!0)&2047,Re=O.ghostty_render_state_row_cells_get(r.cells,6,Y)===0,me=Re?a[Y]:0,Se=Re?a[Y+1]:0,Ge=Re?a[Y+2]:0,Le=O.ghostty_render_state_row_cells_get(r.cells,5,Y)===0,R=Le?a[Y]:0,k=Le?a[Y+1]:0,ie=Le?a[Y+2]:0;let I=!1,ne=0,be=0,Xe=0;const wt=a[G+8];if(wt===2)ne=a[G+9],be=a[G+10],Xe=a[G+11],I=!0;else if(wt===1&&(_e||(_e=O.ghostty_render_state_get(r.render,9,xe)===0),_e)){const St=a[G+9]*3;ne=a[xe+St],be=a[xe+St+1],Xe=a[xe+St+2],I=!0}if(oe===0&&!Le&&(ge&2e3)===0)continue;let Ke=ge;Re&&(Ke|=2048),Le&&(Ke|=4096),I&&(Ke|=8192),$(U),V(ee===1?2:1),V(oe),$(Ke),Re&&(V(me),V(Se),V(Ge)),Le&&(V(R),V(k),V(ie)),I&&(V(ne),V(be),V(Xe)),oe>0&&(X(oe),z.set(a.subarray(ce,ce+oe),q),q+=oe),xt++}}z[it]=xt&255,z[it+1]=xt>>>8&255,ue++}return O.ghostty_render_state_clean(r.render),z[re]=ue&255,z[re+1]=ue>>>8&255,z.slice(0,q)};function _v(e,t,r){const i=Y+88,a=new DataView(O.memory.buffer);if(new Uint8Array(O.memory.buffer).fill(0,i,i+24),t===0)a.setInt32(i,2,!0),a.setInt32(i+8,r|0,!0);else if(t===1)a.setInt32(i,0,!0);else if(t===2)a.setInt32(i,1,!0);else if(t===3)a.setInt32(i,3,!0),a.setUint32(i+8,r>0?r>>>0:0,!0);else return;O.ghostty_terminal_scroll_viewport(e.term,i)}b.termScroll=(e,t,r)=>{const i=rn.get(e);if(!(!i||i.closed)){if(i.pending){i.pendingOps.push({op:"scroll",kind:t,value:r});return}O&&_v(i,t,r)}},b.termSelect=(e,t,r,i,a,o)=>{const l=rn.get(e);if(!l||l.pending||l.closed||!O)return 0;const s=Y+112;if(t===0)return l.dragActive=!1,O.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(O.memory.buffer).fill(0,s,s+20),O.ghostty_terminal_select_all(l.term,s)===0&&O.ghostty_terminal_set(l.term,22,s)===0?1:0;const c=new DataView(O.memory.buffer),u=new Uint8Array(O.memory.buffer);O.ghostty_terminal_get(l.term,1,Y);const d=Math.max(1,c.getUint16(Y,!0));O.ghostty_terminal_get(l.term,2,Y);const p=Math.max(1,c.getUint16(Y,!0)),g=(y,A)=>y<=0?0:y>=A?A-1:y|0,m=g(r,d),h=g(i,p),_=g(a,d),v=g(o,p),x=Y+40,w=Y+64,E=Y+136;if(u.fill(0,x,x+48),c.setInt32(x,1,!0),c.setUint16(x+8,m,!0),c.setUint32(x+12,h,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,E,E+24),O.ghostty_terminal_grid_ref(l.term,x,E+4)!==0?0:(c.setUint32(E,t===2?20:24,!0),u.fill(0,s,s+20),(t===2?O.ghostty_terminal_select_word(l.term,E,s):O.ghostty_terminal_select_line(l.term,E,s))===0&&O.ghostty_terminal_set(l.term,22,s)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==i){const y=Y+16;c.setBigUint64(y+8,0n,!0),O.ghostty_terminal_get(l.term,9,y);const A=Number(c.getBigUint64(y+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=i,l.dragScreenX0=m,l.dragScreenY0=A+h,l.dragActive=!0}return u.fill(0,x,x+48),c.setInt32(x,2,!0),c.setUint16(x+8,l.dragScreenX0,!0),c.setUint32(x+12,l.dragScreenY0>>>0,!0),c.setInt32(w,1,!0),c.setUint16(w+8,_,!0),c.setUint32(w+12,v,!0),u.fill(0,s,s+20),O.ghostty_terminal_grid_ref(l.term,x,s)!==0||O.ghostty_terminal_grid_ref(l.term,w,s+8)!==0?0:O.ghostty_terminal_set(l.term,22,s)===0?1:0}return 0};function oA(e,t){if(O.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(O.memory.buffer),i=new Uint8Array(O.memory.buffer);if(r.setUint32(Y,e.rowIt,!0),O.ghostty_render_state_get(e.render,4,Y)!==0)return"";const a=Y+256,o=Y+176,l=Y+192,s=BigInt(Ng),c=[];for(;O.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(O.memory.buffer),i=new Uint8Array(O.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(a,8,!0),O.ghostty_render_state_row_get(e.rowIt,4,a)!==0)continue;u=r.getUint16(a+4,!0),d=r.getUint16(a+6,!0)}if(r.setUint32(Y,e.cells,!0),O.ghostty_render_state_row_get(e.rowIt,3,Y)!==0)continue;let p=0,g="";for(;O.ghostty_render_state_row_cells_next(e.cells);){const m=p++;if(m<u||m>d)continue;if(O.ghostty_render_state_row_cells_get(e.cells,1,Y)===0){const _=Number(r.getBigUint64(Y,!0)>>s&3n);if(_===2||_===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const h=O.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;g+=h>0?Vd(i.subarray(l,l+Math.min(h,64))):" "}c.push(g.replace(/ +$/,""))}for(;!t&&c.length>0&&c[c.length-1]==="";)c.pop();return c.join(`
`)}b.termText=(e,t)=>{const r=rn.get(e);if(!r||r.pending||r.closed||!O)return"";const i=Y+112;if(t!==0&&O.ghostty_terminal_get(r.term,31,i)!==0)return"";if(t!==0&&O.ghostty_formatter_terminal_new&&O.ghostty_formatter_terminal_new(0,Y,r.term)===0){let a=new DataView(O.memory.buffer),o=new Uint8Array(O.memory.buffer);const l=a.getUint32(Y,!0);o[Y]=1,O.ghostty_formatter_set(l,3,Y),O.ghostty_formatter_set(l,2,Y),O.ghostty_formatter_set(l,4,i);let s="";if(O.ghostty_formatter_format_alloc(l,0,Y,Y+4)===0){a=new DataView(O.memory.buffer),o=new Uint8Array(O.memory.buffer);const c=a.getUint32(Y,!0),u=a.getUint32(Y+4,!0);c&&u&&(s=Vd(o.subarray(c,c+u))),O.ghostty_free(0,c,u)}return O.ghostty_formatter_free(l),s}return oA(r,t!==0)},b.termMouse=(e,t,r,i,a,o,l,s,c,u)=>{const d=rn.get(e);if(!d||d.pending||d.closed||!O||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(O.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const p=new DataView(O.memory.buffer),g=new Uint8Array(O.memory.buffer);g[Y]=d.mouseButtons!==0?1:0,O.ghostty_mouse_encoder_set(d.mouse,4,Y);const m=Y+264;g.fill(0,m,m+36),p.setUint32(m,36,!0),p.setUint32(m+4,l>0?l:1,!0),p.setUint32(m+8,s>0?s:1,!0),p.setUint32(m+12,c>0?c:1,!0),p.setUint32(m+16,u>0?u:1,!0),O.ghostty_mouse_encoder_set(d.mouse,3,m),O.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?O.ghostty_mouse_event_set_button(d.mouseEv,r):O.ghostty_mouse_event_clear_button(d.mouseEv),O.ghostty_mouse_event_set_mods(d.mouseEv,i&15);const h=Y+432;p.setFloat32(h,a<0?0:a,!0),p.setFloat32(h+4,o<0?0:o,!0),O.ghostty_mouse_event_set_position(d.mouseEv,h);const _=Y+304;if(p.setUint32(Y,0,!0),O.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,_,128,Y)!==0)return new Uint8Array(0);const v=new DataView(O.memory.buffer).getUint32(Y,!0);return v?new Uint8Array(O.memory.buffer).slice(_,_+v):new Uint8Array(0)},b.termClose=e=>{const t=rn.get(e);t&&(rn.delete(e),!(t.pending||t.closed||!O)&&(t.mouseEv&&O.ghostty_mouse_event_free(t.mouseEv),t.mouse&&O.ghostty_mouse_encoder_free(t.mouse),O.ghostty_render_state_row_cells_free(t.cells),O.ghostty_render_state_row_iterator_free(t.rowIt),O.ghostty_render_state_free(t.render),O.ghostty_terminal_free(t.term),rn.delete(e)))};const lA=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,sA=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,cA=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,xv=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Ig=4;function Xr(e){if(e){Ee&&Ee.cancelPendingMipmap&&Ee.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const bv=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let $e=null,vu=null,Bg=null,$a=null;function pr(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function fA(e){if($e)return $e;if(typeof e!="function")return null;let t=null;try{t=e(hA())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<bv.length;r++)if(typeof t[bv[r]]!="function")return null;return $e=t,$e}function vv(e,t){typeof t=="function"&&(Ft||W||Z==="webgl2"||Z==="none"||an&&an.settled||(Bg=e,vu=t,an&&!an.settled&&typeof an.onCompanion=="function"&&an.onCompanion(e===Ig?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(b._registerWebGPUFactory=(e,t)=>{vv(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&vv(e.abi,e.factory)}function uA(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const i=new URL(e).origin;i&&i!=="null"&&(t=i)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const i=e?new URL(r,e):new URL(r);return i.protocol!=="http:"&&i.protocol!=="https:"&&i.protocol!=="file:"||t&&i.origin!==t?null:i.href}catch{return null}}if(yu&&typeof URL=="function")try{const i=e?new URL(yu,e):new URL(yu),a=new URL("./host_webgpu.js",i);return i.search&&(a.search=i.search),a.href}catch{}return"./host_webgpu.js"}function wv(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,i=e.maxStorageBufferBindingSize||0,a=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&i>=65536&&a>=64&&o>=262144}function Og(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(hr=Math.max(0,hr-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),hr+t<=qv?(hr+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!Ft&&!W&&Z==="webgpu"?(pe(0,()=>Ti("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function zc(){if($a){const t=$a;$a=null,t({cancelled:!0})}if(!an)return;const e=an;if(an=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,pr(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const dA=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function Yd(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function pA(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let i=0;i<r.length;i++)if(typeof r[i]=="string"&&dA.test(r[i]))return!0}return!1}function yv(){if(an||Ft||W||!Fu())return an;const e=Yd();if(!e)return null;const t=Number(b.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let i=null;const a={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};a.promise=new Promise(u=>{i=u}),a.settle=u=>{if(a.settled){u&&u.device&&pr(u.device);return}if(a.settled=!0,a.onCompanion=null,a.timer&&(clearTimeout(a.timer),a.timer=0),a.script&&(a.script.onload=null,a.script.onerror=null,a.script=null),!u||!u.ok){if(a.device){const d=a.device;a.device=null,pr(d)}u&&u.device&&pr(u.device)}i(u)},a.promise.catch(()=>{}),an=a;let o=null,l=null,s=!1;const c=()=>{if(s||a.settled||a.cancelled||W||!o||!l)return;s=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{a.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(a.settled||a.cancelled||W)){if(!d||!d.ok){a.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}a.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{a.settled||a.cancelled||W||a.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(a.onCompanion=u=>{if(a.settled||a.cancelled||W)return;if(!u||!u.ok||typeof u.factory!="function"){a.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=fA(u.factory);if(!d){a.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,c()},a.timer=setTimeout(()=>{a.timedOut=!0,a.timer=0,a.settle({ok:!1,reason:"wgpu-timeout"})},r),vu)a.onCompanion(Bg===Ig?{ok:!0,factory:vu}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")a.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=uA();if(!u)a.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");a.script=d,d.async=!0,d.src=u,d.onload=()=>{a.settled||a.cancelled||W||(vu?a.onCompanion(Bg===Ig?{ok:!0,factory:vu}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):a.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{a.settled||a.cancelled||W||a.settle({ok:!1,reason:"wgpu-module-load-error"})};const p=document.head||document.documentElement||document.body;!p||typeof p.appendChild!="function"?a.settle({ok:!1,reason:"wgpu-module-load-error"}):p.appendChild(d)}catch{a.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!a.settled&&!a.cancelled&&!W&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{a.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(a.settled||a.cancelled||W)return;if(!u)try{u=await e.requestAdapter({})}catch{a.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(a.settled||a.cancelled||W)return;if(!u){a.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=hp();if((!d||d==="auto")&&pA(u)){a.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!wv(u.limits)){a.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let p=null;try{const m=[];u.features&&typeof u.features.has=="function"&&u.features.has("float32-filterable")&&m.push("float32-filterable"),p=m.length>0?await u.requestDevice({requiredFeatures:m}):await u.requestDevice()}catch{a.settle({ok:!1,reason:"wgpu-device-error"});return}if(a.settled||a.cancelled||W){pr(p);return}if(!p){a.settle({ok:!1,reason:"wgpu-no-device"});return}if(a.device=p,vy(p),p.limits&&!wv(p.limits)){a.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof p.addEventListener=="function"&&p.addEventListener("uncapturederror",m=>{const h=m&&m.error?String(m.error.message||m.error):"uncaptured WebGPU error";b.log("invar webgpu uncapturederror: "+h)});const g=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:p,surfFmt:g},c()}catch{a.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{a.settle({ok:!1,reason:"wgpu-probe-error"})}),a}function mA(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const i=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");i.width=t,i.height=r;const a=i.getContext("2d");if(!a)return null;a.drawImage(e,0,0);const l=a.getImageData(0,0,t,r).data,s=new Uint8Array(t*r*4);for(let c=0;c<s.length;c+=4){const u=l[c+3];u===255?(s[c]=l[c],s[c+1]=l[c+1],s[c+2]=l[c+2],s[c+3]=255):u===0?(s[c]=0,s[c+1]=0,s[c+2]=0,s[c+3]=0):(s[c]=(l[c]*u+127)/255|0,s[c+1]=(l[c+1]*u+127)/255|0,s[c+2]=(l[c+2]*u+127)/255|0,s[c+3]=u)}return s}catch{return null}}function hA(){return{AD_MAX:Ct,AD_PEAK_W:o0,ATLAS:4096,get atlasSide(){return Me},atlasSideInitial:tp,atlasSideFallback:rp,setAtlasSide(e){Me=e},BLUR_LAYERS:i0,FRAME_SNAP_ID_MAX:cx,FRAME_SNAP_ID_MIN:Pm,GLASS_SLOTS:xn,H:b,INST:P,LAYER_TEX:we,LAYER_DEPTH_TEX:Ut,GPU3D_TEX_BASE:yo,GPU3D_TEX_MAX_ID:y0,GPU3D_CAP_SUPPORTED:rx,GPU3D_CAP_MSAA_4X:Sm,GPU3D_CAP_FLOAT_TARGETS:Fm,GPU3D_CAP_FLOAT_MSAA:km,GPU3D_CAP_DEPTH_SAMPLE:Dm,GPU3D_CAP_DEPTH_RESOLVE_4X:nx,GPU3D_TARGET_FLOAT16:ix,GPU3D_TARGET_DEPTH:ax,GPU3D_TARGET_MSAA_4X:ox,GPU3D_TARGET_MIPMAPS:lx,GPU3D_PASS_WAITS:E0,GPU3D_MAX_BATCH_BYTES:Lm,parseGpu3dPipelineDesc:Hm,parseGpu3dBatchFrame:yx,parseGpu3dPass:Ex,gpu3dTexFormatInfo:Vm,gpu3dValidateTexArgs:Tx,gpu3dBuildMipChain:Ax,gpu3dFailed:IE,layerLost:jx,MB_BLUR_2D_PX:x1,MB_BLUR_2D_SG:om,MB_BLUR_7X7_SG:lm,MB_WINS:Ze,MB_X4_SG:Df,STREAM_TEX:It,VEIL_MAX:Ui,VEIL_SETTLE_SEC:v1,VEIL_TAU:b1,adAdvanceCurMask:E1,adCollectAndMatch:y1,adFillUniforms:fm,adFinalizeFrame:dm,adNextDt:um,bandOut:Ca,bareTextBox:ds,blur2dLooks:G1,blurDownsamplePlan:Ss,blurParams:Sf,boxHits:Fl,captureKeys:Pr,closeGlassParts:vm,computeDonorPlan:v0,customShaders:ui,cut:le,damageBounds:$s,damageHits:Of,damagePinnedSlots:kl,destroyDeviceOnce:pr,donorEligTids:Pa,fallbackToWebGL2:Ti,finishPresent:ed,frameBoxes:Bf,frameIndex:js,freeVideoPicture:pc,gadBox:Bi,ggb:Ff,glassIdleTick:f0,gmap:jt,grabLevels:wm,grabOf:Ml,grabSame:q1,blurLayerBounds:_0,blurBitsShiftEq:f1,grabShiftSame:K1,grad:im,gshape:nm,guvc:Tt,images:ht,inWin:pe,invalidateWgpuSurfaces:gm,isRedundantClearRect:Mm,isSimpleRect:zf,isWgpuActive:bt,applyCurrentWinColorGamut:ns,colorGamutRequested:()=>ja===1,surfaceGamutP3:()=>rt===1,layers:He,liquidKindFor:$u,mbBands:tx,meshExactInt:To,mipCount:gl,outsideCut:Rm,plainBlurBits:c1,plainClip:yf,progLevelPx:Wp,rememberCapture:Gf,resetsGlassBinding:xm,rtH:Jn,rtScale:Si,rtW:Qn,shiftStretched:h0,shotAt:ot,slotGone:Ja,slotsForget:Qa,slotsInvalidate:c0,slotsInvalidateLayer:kn,streams:Ve,rideNext:C1,rideShown:I1,takeParts:L1,texSourceOf:Eo,underSame:Y1,underShiftSame:H1,underTake:Em,veilAssign:cm,views:ke,webglBackend:p0,webglGlassLightAngle:M1,webglRenderDirty:S1,webglRenderScrollShift:F1,wins:ae,withVideoPictures:Pb,writeRefFrameDataUrl:Mh,get activeBackendKind(){return Z},set activeBackendKind(e){Z=e},get adCurDt(){return Ns},set adCurDt(e){Ns=e},get adCurMask(){return Fn},set adCurMask(e){Fn=e},get adFrameSerial(){return Sn},set adFrameSerial(e){Sn=e},get adMode(){return kr},set adMode(e){kr=e},get adSameAgain(){return Bs},set adSameAgain(e){Bs=e},get adSettling(){return Da},set adSettling(e){Da=e},get adSlots(){return tt},set adSlots(e){tt=e},get adStreamsSeen(){return Is},set adStreamsSeen(e){Is=e},get adToldSame(){return Os},set adToldSame(e){Os=e},get atlasPagesN(){return Et},set atlasPagesN(e){Et=e},get canvas(){return J},set canvas(e){J=e},get cb(){return Ce},set cb(e){Ce=e},get contextAnew(){return Xc},set contextAnew(e){Xc=e},get cssH(){return Yt},set cssH(e){Yt=e},get cssW(){return gr},set cssW(e){gr=e},get curH(){return ln},set curH(e){ln=e},get curScale(){return $n},set curScale(e){$n=e},get curW(){return on},set curW(e){on=e},get cutOn(){return je},set cutOn(e){je=e},get deviceGen(){return Xt},set deviceGen(e){Xt=e},get dirty(){return $t},set dirty(e){$t=e},get dirtyTold(){return or},set dirtyTold(e){or=e},get sizeDirty(){return Fi},get dirtyWhole(){return pt},set dirtyWhole(e){pt=e},get donorOfBuf(){return fi},set donorOfBuf(e){fi=e},get donorPlanReady(){return Js},set donorPlanReady(e){Js=e},get dpr(){return he},set dpr(e){e!==he&&Ka(),he=e},get drewMissing(){return Lr},set drewMissing(e){Lr=e},get f32(){return f},set f32(e){f=e},get f32Gen(){return fn},set f32Gen(e){fn=e},get fallbackLocked(){return Ft},set fallbackLocked(e){Ft=e},get fastRectOn(){return Xf},set fastRectOn(e){Xf=e},get firstFrameSubmitted(){return Jg},set firstFrameSubmitted(e){Jg=e},get gadN(){return Ws},set gadN(e){Ws=e},get glassDrawn(){return wo},set glassDrawn(e){wo=e},get glassLightAngle(){return vr},set glassLightAngle(e){vr=e},get glassSlotsClock(){return Ps},set glassSlotsClock(e){Ps=e},get gn(){return kf},set gn(e){kf=e},get gthrough(){return Ci},set gthrough(e){Ci=e},get lastB(){return zs},set lastB(e){zs=e},get lastG(){return Xs},set lastG(e){Xs=e},get lastKept(){return cn},set lastKept(e){cn=e},get lastN(){return La},set lastN(e){La=e},get lastR(){return Gs},set lastR(e){Gs=e},get missing(){return si},set missing(e){si=e},get refFrameName(){return zn},set refFrameName(e){zn=e},get renderBackend(){return mt},set renderBackend(e){mt=e},get rendering(){return Dr},set rendering(e){Dr=e},get shiftCh(){return Vs},set shiftCh(e){Vs=e},get shiftCw(){return Hs},set shiftCw(e){Hs=e},get shiftCx(){return yl},set shiftCx(e){yl=e},get shiftCy(){return El},set shiftCy(e){El=e},get shiftDxPx(){return Tl},set shiftDxPx(e){Tl=e},get shiftDyPx(){return Rl},set shiftDyPx(e){Rl=e},get shiftHas(){return Qr},set shiftHas(e){Qr=e},get stopped(){return W},set stopped(e){W=e},get streamShows(){return ji},set streamShows(e){ji=e},get stripsOn(){return w0},set stripsOn(e){w0=e},get underIdx(){return An},set underIdx(e){An=e},get underNowN(){return Ra},set underNowN(e){Ra=e},get underPicked(){return Aa},set underPicked(e){Aa=e},get underRows(){return qt},set underRows(e){qt=e},get underRowsN(){return Cs},set underRowsN(e){Cs=e},get veil(){return fe},set veil(e){fe=e},get videoPending(){return ad},set videoPending(e){ad=e},get wgpuFramePipelinesPending(){return Au},set wgpuFramePipelinesPending(e){Au=e},get wgpuLayerGen(){return Zg},set wgpuLayerGen(e){Zg=e},get wgpuPipelinesPending(){return dp},set wgpuPipelinesPending(e){dp=e},get wgpuState(){return Ee},set wgpuState(e){Ee=e},get wgpuWin(){return Ie},set wgpuWin(e){Ie=e},get winActive(){return Q},set winActive(e){Q=e}}}function gA(e){$e&&$e.destroyWgpuWin(e)}function jd(){$e?$e.destroyWgpuDevice():(dp=0,Au=0)}function Ev(e,t,r){return $e?$e.wgpuUploadRgbaTexture(e,t,r):null}function _A(e){return $e?$e.wgpuUploadBitmapTexture(e):null}function Tv(e,t=null){return $e?$e.wgpuUploadStream(e,t,!!e.videoBinding):!1}function xA(e,t,r){return $e?$e.wgpuPutGlyph(e,t,r):!1}function bA(e,t,r,i,a){return $e?$e.wgpuAtlasPut(e,t,r,i,a):!1}function vA(e){return $e?$e.wgpuAtlasResizePages(e):!1}function wA(e,t,r,i,a,o){return $e?$e.wgpuLayerRender(e,t,r,i,a,o):0}function Rv(e){return $e?$e.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function yA(e){return $e?$e.wgpuSetupPopupWindow(e):!1}function Gg(e,t){const i=(t||Be||document).createElement("canvas");if(e){if(e.id&&(i.id=e.id),e.className&&(i.className=e.className),e.style&&i.style&&(i.style.cssText=e.style.cssText||""),e.attributes)for(const a of[...e.attributes])a&&a.name&&a.name!=="style"&&a.name!=="id"&&a.name!=="class"&&i.setAttribute(a.name,a.value);i.width=e.width,i.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(i,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(i,e),typeof e.remove=="function"&&e.remove())}return i}function EA(){if(Di&&(yp(Di),Di=0),En=!1,Ms(),bf(),vo){try{cancelAnimationFrame(vo)}catch{}vo=0}for(let e=1;e<Ze;e++){const t=ae[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,Vu(t.prewarmTimer,t.prewarmIsIdle),ju(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function Av(e,t,r=!1,i=Q){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(kt&&kt.size>0){const a=[...kt.entries()];kt.clear(),sn.clear();const o=[];for(const[l,s]of a){if(s&&s.el&&typeof s.el.releasePointerCapture=="function")try{s.el.releasePointerCapture(l)}catch{}s&&s.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&Ce&&typeof Ce.pointer=="function"){const l=i>0?ae[i]:null,s=()=>{if(!(W||!Ce||typeof Ce.pointer!="function"))for(let c=0;c<o.length&&!(W||!Ce||typeof Ce.pointer!="function"||i>0&&(ae[i]!==l||!l||l.closed||l.closing));c++){const[u,d]=o[c];try{Ce.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{W||i>0&&(ae[i]!==l||!l||l.closed||l.closing)||pe(i,s)}):s()}}}function TA(e,t,r,i){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!i||i.byteLength<t*r*4)return null;Mt(e);const a=e.createTexture();return a?(e.bindTexture(e.TEXTURE_2D,a),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||ou(e)?(e.deleteTexture(a),null):a):null}function Ti(e,t,r=!1){if(Ft||W)return!1;const i=Z==="webgpu",a=!!(r||ei);if(Ft=!0,Xt++,zc(),EA(),A0(!0,a),W)return!1;jd();const o=J;if(t&&o){if(Av(o,Be,a,0),W)return!1;if(rr){try{rr.abort()}catch{}rr=null}if(ir){try{ir.disconnect()}catch{}ir=null}J=Gg(o,Be),ae[0]&&(ae[0].canvas=J)}lf=!1,up=!1,mt=p0,i&&(Et=1,Vt=[[0,0]]),nf||(Me=4096);try{ho()}catch(l){return n=null,Z="none",ze=e+"+webgl2-failed",oo("none",ze),b.stop(),lo("invar:fatal",{backend:"none",reason:ze,error:l}),!1}if(Z="webgl2",ze=e,oo("webgl2",e),ns(),(t||Nu.get(J)!==J)&&typeof ao=="function"&&ao(J),$i++,i){Ks(),oc(),mx(),Ao.clear();for(const s of ui.values())s.prog=null,s.wgpu=null;Wf=null,di=null,tc=null,rc=null,nc=null,ic=null,Nt=null,sr=-1,$h(),Br();for(const s of Ve.values()){s.tex=null,s.wgpuTex=null,s.wgpuView=null,s.slBg=null,s.slBgView=null,s.slBgGen=0,s.uploadedGen=0,s.recoverOomRetries=0,s.recoverOomExhaustedGen=0;const c=s.layerView&&!s.layerView.closed?s.layerView:null;if(c&&c.wgpuCtx){try{c.wgpuCtx.unconfigure()}catch{}c.wgpuCtx=null,c.wgpuDeviceGen=0,c.wgpuColorSpace=null,Wh(c)}ql(s)?s.shown&&su(s,s.layerView):Kl(s,!0)}const l=hc(n);for(const[s,c]of ht)if(!(c.state!==1&&!c.lostRecoverable&&!(c.state===0&&(c.bytes||c.blob||c.pdf)))){if(c.state===1&&c.cpuPixels&&c.w>0&&c.h>0&&c.w<=l&&c.h<=l&&c.cpuPixels.byteLength>=c.w*c.h*4){const u=TA(n,c.w,c.h,c.cpuPixels);if(u){c.cpuPixelsOwned&&(hr=Math.max(0,hr-c.cpuPixels.byteLength)),Object.assign(c,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:gl(c.w,c.h),gamutP3:0,lostRecoverable:!1});continue}}c.gen=(c.gen||0)+1,c.cpuPixelsOwned&&c.cpuPixels&&(hr=Math.max(0,hr-c.cpuPixels.byteLength)),Object.assign(c,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),As.delete(ft+":"+s),c.pdf?Bh(s,c):dd(s,c.bytes||c.blob,c.maxPx)}for(let s=1;s<Ze;s++){if(W)return!1;const c=ae[s];if(!c||c.closed||c.closing)continue;let u=!1;if(pe(s,()=>{try{if(Av(J,Be,a,s),W)return;if(rr){try{rr.abort()}catch{}rr=null}if(ir){try{ir.disconnect()}catch{}ir=null}J=Gg(J,Be),c.canvas=J,ho(),Ks(),sr=-1,c.texs.clear(),qg(),typeof ao=="function"&&ao(J),u=!0}catch(d){b.log("invar popup fallback rebuild failed ("+s+"): "+d)}}),W)return!1;if(!u){Ja(c,!0);try{c.win.close()}catch{}}}if(Xc=!0,ye){if(a)queueMicrotask(()=>{!W&&ye&&ye(Mp,1,0)});else if(ye(Mp,0,0),W)return!1}}else{(xi()||Hh(Xn))&&$h();for(const l of Ve.values())l.shown&&!l.tex&&!ql(l)&&Kl(l,!0)}return lo("invar:backend",{backend:"webgl2",fallbackReason:e,gen:Xt}),pt=!0,dt=!1,b.requestFrame(),!0}function Xg(e,t){n=null,Z="none",ze=e,oo("none",ze),b.stop(),lo("invar:fatal",{backend:"none",reason:ze,error:t})}let Wc=null;function Mv({warmPipelines:e=!1}={}){if(W)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(Wc)return e!==!0?Wc:Wc.then(async i=>W?{backend:"none",fallbackReason:"stopped"}:Z==="webgpu"&&Ee&&Ee.backend?(await Ee.backend.warmCorePipelines({requireKind0:!0}),W?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:ze}):i);if(Z!=="pending")return e===!0&&Z==="webgpu"&&Ee&&Ee.backend?Ee.backend.warmCorePipelines({requireKind0:!0}).then(()=>W?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:ze}):Promise.resolve({backend:Z,fallbackReason:ze});const t=(async()=>{const i=++Xt,a=Su();if(a==="webgpu"&&!Ft){const L=gp();L&&(Ft=!0,ze=L)}if(a!=="webgpu"||Ft){if(zc(),Z==="pending"){try{ho()}catch(L){const N=ze?ze+"+webgl2-failed":"webgl2-failed";throw Xg(N,L),L}oo("webgl2",ze),ze&&lo("invar:backend",{backend:"webgl2",fallbackReason:ze,gen:Xt})}return W?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:ze}}if(!Yd()){if(!Ti("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}const l=an||yv(),s=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(W)return s&&s.device&&pr(s.device),{backend:"none",fallbackReason:"stopped"};if(Ft||Xt!==i)return s&&s.device&&pr(s.device),{backend:Z,fallbackReason:ze};if(!s||!s.ok||!$e){if(s&&s.device&&pr(s.device),!Ti(s&&s.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}const{device:c,surfFmt:u}=s;let d=null;try{d=m_(J).getContext("webgpu")}catch{d=null}if(!d){if(pr(c),!Ti("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}lf=!0;let p=null,g=null;const m=typeof c.pushErrorScope=="function"&&typeof c.popErrorScope=="function";let h=!1;const _=c.lost&&typeof c.lost.then=="function"?c.lost.then(L=>({lost:!0,info:L})):new Promise(()=>{});try{m&&(c.pushErrorScope("validation"),c.pushErrorScope("out-of-memory"),c.pushErrorScope("internal"),h=!0),d.configure({device:c,format:u,alphaMode:"premultiplied",usage:xv}),up=!0;const L=c.createCommandEncoder();if(c.queue.submit([L.finish()]),h){h=!1;let N=null;const B=new Promise($=>{N=$,$a=$}),K=Number(b.env("INVAR_WEBGPU_TIMEOUT_MS")),z=Number.isFinite(K)&&K>0?K:3e3;let q=0;const X=new Promise($=>{q=setTimeout(()=>{q=0,$({timedOut:!0})},z)}),V=Promise.all([c.popErrorScope(),c.popErrorScope(),c.popErrorScope()]);V.catch(()=>{});try{const $=await Promise.race([V.then(se=>({errs:se})),_,B,X]);if(!($&&$.cancelled)){if($&&$.timedOut)p="wgpu-init-scope-timeout";else if($&&$.lost)g="wgpu-lost-before-frame:"+($.info&&$.info.reason||"unknown");else if($&&$.errs){const se=$.errs.find(Boolean);se&&(p="wgpu-init-scope-error:"+(se.message||String(se)))}}}finally{q&&(clearTimeout(q),q=0),$a===N&&($a=null)}}}catch{h&&(h=!1,Promise.all([c.popErrorScope(),c.popErrorScope(),c.popErrorScope()]).catch(()=>{})),p="wgpu-configure-error"}if(W)return pr(c),{backend:"none",fallbackReason:"stopped"};if(Ft||Xt!==i)return pr(c),{backend:Z,fallbackReason:ze};if(p||g){if(pr(c),!Ti(p||g,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}const v=i,x=Math.max(1,Et),w=c.limits||{},y=tp(nf?Me:4096,w.maxTextureDimension2D|0),A=w.maxTextureDimension3D|0,T=Number(b.env("INVAR_WEBGPU_TIMEOUT_MS")),M=Number.isFinite(T)&&T>0?T:3e3;let F=null,S=0,D=null,C=y;for(;C>0;){let L=null,N=!1,B=!1;try{if(m&&(c.pushErrorScope("validation"),c.pushErrorScope("out-of-memory"),c.pushErrorScope("internal"),B=!0),L=c.createTexture({size:[C,C,x],format:"rgba8unorm",usage:cA|sA|lA}),B){B=!1;let K=null;const z=new Promise(se=>{K=se,$a=se});let q=0;const X=new Promise(se=>{q=setTimeout(()=>{q=0,se({timedOut:!0})},M)}),V=Promise.all([c.popErrorScope(),c.popErrorScope(),c.popErrorScope()]);V.catch(()=>{});let $;try{$=await Promise.race([V.then(se=>({errs:se}),()=>({scopeRejected:!0})),_,z,X])}finally{q&&(clearTimeout(q),q=0),$a===K&&($a=null)}if($&&$.cancelled){Xr(L),L=null;break}else if($&&$.timedOut){Xr(L),L=null,D="wgpu-init-scope-timeout";break}else if($&&$.lost){Xr(L),L=null,D="wgpu-lost-before-frame:"+($.info&&$.info.reason||"unknown");break}else if($&&$.scopeRejected){Xr(L),L=null,D="wgpu-scope-rejected";break}else $&&$.errs&&$.errs.find(Boolean)&&(N=!0)}}catch{B&&(B=!1,Promise.all([c.popErrorScope(),c.popErrorScope(),c.popErrorScope()]).catch(()=>{})),N=!0}if(W||Ft||Xt!==i){Xr(L),L=null;break}if(!N&&L){F=L,S=C;break}Xr(L),L=null,C=rp(C,A)}if(W)return Xr(F),pr(c),{backend:"none",fallbackReason:"stopped"};if(Ft||Xt!==i)return Xr(F),pr(c),{backend:Z,fallbackReason:ze};if(D||!F){if(Xr(F),pr(c),!Ti(D||"wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}S!==y&&b.log("invar webgpu atlas fallback side="+S+" (initial="+y+" max3d="+A+")");let H=null;try{cp=Math.min(256,w.maxTextureArrayLayers|0||256),H=$e.createWebGPUBackend({...s,atlasTex:F,atlasSide:S,atlasPages:x})}catch{if(Xr(F),pr(c),!Ti("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:ze}}Ee=H.state,l&&l.device===c&&(l.device=null),Ie={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},ae[0]&&(ae[0].wgpuWin=Ie),mt=H,Ko=!1,rt=0,c.lost&&typeof c.lost.then=="function"&&c.lost.then(L=>{W||c.__invarDestroyed||L&&L.reason==="destroyed"||Xt!==v||Z!=="webgpu"||pe(0,()=>Ti("wgpu-device-lost:"+(L&&L.reason||"unknown"),!0))}).catch(()=>{}),oo("webgpu",null),ns(),lo("invar:backend",{backend:"webgpu",fallbackReason:null,gen:Xt});for(const L of Ve.values())L.shown&&!L.wgpuTex&&!ql(L)&&Kl(L);return e===!0?await H.warmCorePipelines({requireKind0:!0}):e!=="none"&&H.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),W?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:ze}})();Wc=t;const r=()=>{Wc===t&&(Wc=null)};return t.then(r,r),t}b.run=(e,t,r,i,a,o)=>{document.title=e,J=document.getElementById("c"),Yi&&J&&J.style&&(J.style.zIndex="1"),st=document.getElementById("ime"),st&&st.style&&(st.style.whiteSpace="pre",st.style.overflowWrap="normal",st.style.pointerEvents="none",st.style.tabSize="8"),er=q2(document,st),uc("graphics");let s=Su()==="webgpu"&&!Ft,c=null;if(s){const d=gp();d?(Ft=!0,ze=d,s=!1,c=d):Yd()||(Ft=!0,ze="wgpu-unsupported",s=!1,c="wgpu-unsupported")}let u=null;if(!s){zc();try{ho()}catch(d){Xg(c?c+"+webgl2-failed":"webgl2-failed",d);return}oo(mt.kind,ze),ze&&lo("invar:backend",{backend:"webgl2",fallbackReason:ze,gen:Xt});for(const d of Ve.values())d.shown&&!d.tex&&!ql(d)&&Kl(d)}Y2(),ke.size&&Ph(),LA(),ae[0]={wid:0,win:window,closed:!1,closing:!1,wake:Rp,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:rr,rebindCanvasEl:ao,activePointers:kt},window.addEventListener("pagehide",()=>{for(let d=1;d<Ze;d++){const p=ae[d];if(p&&!p.closed){Ja(p,!1);try{p.win.close()}catch{}}}}),ap=0,Ce={frame:t,pointer:r,wheel:i,key:(d,p)=>{ap=p,a(d,p)},text:o},window.__mb=Ce,Sp(),uc("firstFrame"),s?(u=Mv({warmPipelines:!1}).catch(d=>(b.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([jb,u]).then(()=>{W||Z==="none"||Z==="pending"||(al=!0,b.requestFrame())})):jb.then(()=>{W||Z==="none"||(al=!0,b.requestFrame())})};const RA=17,Sv=new Map;function AA(e){Object.assign(e,{canvas:J,gl:n,vs:Mi,vsAd:Vn,prog:sp,progs:Ot,progFlat:ro,ufVp:Qc,progRect:fa,urVp:Jc,urScale:Zc,urTop:ef,urBlur:tf,progGen:yt,progNow:_t,postProgs:ua,adProg:Ni,adPeakProg:Ii,vao:da,quadBuf:Ru,instTex:Yn,instTexRows:ps,blCompTex:ms,glBound:rf,maxTex2d:Pi,atlasTex:qr,standTex:Fe,ta:st,pw:er,U:xp,ADU:Mn,ADPU:Ma,extParallel:hs,pvs:gs,progsAll:_s,glGen:wn,prewarmQueued:no,prewarmTimer:pa,prewarmIsIdle:io,prewarmInFlight:Ue,prewarmPlan:We,prewarmPolls:mr,prewarmNeedIdle:ma,prewarmTarget:jn,shaderWaitRaf:tr,shaderWaitStart:Rr,shaderWaitReadyCount:nl,shaderWaitHidden:ha,shaderDeferred:Gt,presentedOnce:il,lastPresentAt:af,startNeededGen:yn,startNeededScale:ga,startNeededPending:nr,pendingFences:so,pendingProgs:Dt,pendingFlat:bn,pendingRect:vn,pendingPostProgs:nn,pendingAd:Kr,pendingAdPeak:Hr,cssW:gr,cssH:Yt,dpr:he,curW:on,curH:ln,curScale:$n,rectLeft:cf,rectTop:ff,rectValid:Zn,sizeDirty:Fi,sizeObserver:ir,lv:Te,lvW:ya,lvH:Ea,bdTex:vt,lensLv:Lt,lensW:ni,lensH:ii,lensOx:_l,lensOy:xl,lensVpW:go,lensVpH:_o,lensPh:xo,blTex:Rn,blFb:$r,blW:Rf,blH:Af,blPy:Ne,blPyW:ai,blPyH:oi,blPyCache:Fr,glassSlots:Pt,glassSlotsClock:Ps,glassFrameSeq:bo,adTex:Sa,adFb:Fa,adPeakTex:ka,adPeakFb:bl,adCur:vl,adSlots:tt,veil:fe,adLastTime:Us,adFrameSerial:Sn,adSettling:Da,adRaf:vo,adStreamsSeen:Is,adSameAgain:Bs,lastN:La,lastR:Gs,lastG:Xs,lastB:zs,lastKept:cn,f32:f,cv:Ae,cv2:ut,cvOk:dt,ufVpW:Cf,ufVpH:Uf,target:lt,dirty:$t,dirtyWhole:pt,dirtyTold:or,shiftHas:Qr,shiftCx:yl,shiftCy:El,shiftCw:Hs,shiftCh:Vs,shiftDxPx:Tl,shiftDyPx:Rl,missing:si,drewMissing:Lr,cutOn:je,glassLightAngle:vr,uploadedFor:sr,imeActive:Wn,composing:tn,compHasData:na,imeEnding:Va,imeWire:Pc,imeX:Cc,imeY:Od,imeH:Gd,imePendingPos:yi,taText:Or,taPicked:ur,imeEdit:dr,imeKind:Xo,viewLayer:Yi,under:Xa,coverBoxes:_i,takePresses:Ic,doc:Be,hostWin:Vr,glassIdle:qs,wgpuWin:Ie,canvasAbort:rr,rebindCanvasEl:ao,activePointers:kt,surfaceGamutP3:rt,glGamutApplied:qo,wgpuGamutApplied:Ko})}function MA(e){({canvas:J,gl:n,vs:Mi,vsAd:Vn,prog:sp,progs:Ot,progFlat:ro,ufVp:Qc,progRect:fa,urVp:Jc,urScale:Zc,urTop:ef,urBlur:tf,progGen:yt,progNow:_t,postProgs:ua,adProg:Ni,adPeakProg:Ii,vao:da,quadBuf:Ru,instTex:Yn,instTexRows:ps,blCompTex:ms,glBound:rf,maxTex2d:Pi,atlasTex:qr,standTex:Fe,ta:st,pw:er,U:xp,ADU:Mn,ADPU:Ma,extParallel:hs,pvs:gs,progsAll:_s,glGen:wn,prewarmQueued:no,prewarmTimer:pa,prewarmIsIdle:io,prewarmInFlight:Ue,prewarmPlan:We,prewarmPolls:mr,prewarmNeedIdle:ma,prewarmTarget:jn,shaderWaitRaf:tr,shaderWaitStart:Rr,shaderWaitReadyCount:nl,shaderWaitHidden:ha,shaderDeferred:Gt,presentedOnce:il,lastPresentAt:af,startNeededGen:yn,startNeededScale:ga,startNeededPending:nr,pendingFences:so,pendingProgs:Dt,pendingFlat:bn,pendingRect:vn,pendingPostProgs:nn,pendingAd:Kr,pendingAdPeak:Hr,cssW:gr,cssH:Yt,dpr:he,curW:on,curH:ln,curScale:$n,rectLeft:cf,rectTop:ff,rectValid:Zn,sizeDirty:Fi,sizeObserver:ir,lv:Te,lvW:ya,lvH:Ea,bdTex:vt,lensLv:Lt,lensW:ni,lensH:ii,lensOx:_l,lensOy:xl,lensVpW:go,lensVpH:_o,lensPh:xo,blTex:Rn,blFb:$r,blW:Rf,blH:Af,blPy:Ne,blPyW:ai,blPyH:oi,blPyCache:Fr,glassSlots:Pt,glassSlotsClock:Ps,glassFrameSeq:bo,adTex:Sa,adFb:Fa,adPeakTex:ka,adPeakFb:bl,adCur:vl,adSlots:tt,veil:fe,adLastTime:Us,adFrameSerial:Sn,adSettling:Da,adRaf:vo,adStreamsSeen:Is,adSameAgain:Bs,lastN:La,lastR:Gs,lastG:Xs,lastB:zs,lastKept:cn,f32:f,cv:Ae,cv2:ut,cvOk:dt,ufVpW:Cf,ufVpH:Uf,target:lt,dirty:$t,dirtyWhole:pt,dirtyTold:or,shiftHas:Qr,shiftCx:yl,shiftCy:El,shiftCw:Hs,shiftCh:Vs,shiftDxPx:Tl,shiftDyPx:Rl,missing:si,drewMissing:Lr,cutOn:je,glassLightAngle:vr,uploadedFor:sr,imeActive:Wn,composing:tn,compHasData:na,imeEnding:Va,imeWire:Pc,imeX:Cc,imeY:Od,imeH:Gd,imePendingPos:yi,taText:Or,taPicked:ur,imeEdit:dr,imeKind:Xo,viewLayer:Yi,under:Xa,coverBoxes:_i,takePresses:Ic,doc:Be,hostWin:Vr,glassIdle:qs,wgpuWin:Ie,canvasAbort:rr,rebindCanvasEl:ao,activePointers:kt,surfaceGamutP3:rt,glGamutApplied:qo,wgpuGamutApplied:Ko}=e)}function zg(e){if(e===Q)return!0;const t=ae[e],r=ae[Q];return!t||!r||e!==0&&t.closed?!1:(AA(r),MA(t),Q=e,!0)}function pe(e,t){if(e===Q)return t();const r=Q;if(zg(e))try{return t()}finally{zg(r)}}const qn=()=>Q===0||!ae[0]?n:ae[0].gl,aa=e=>{const t=e>0&&e<Ze?ae[e]:null;return t&&!t.closed&&!t.closing?t:null},Fv=()=>ot<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function kv(e,t,r,i,a){if(!e||!t||r<=0||i<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),a===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,a);let s=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(s=new Uint8Array(r*i*4),e.readPixels(0,0,r,i,e.RGBA,e.UNSIGNED_BYTE,s)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),s}function Wg(){const e=n.createTexture();return e?(n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),e):null}function SA(e,t,r){if(!e||!n)return null;let i=e.texs.get(t);if(t>It&&t<=we){if(!r.shown)return null;if(r.videoBinding&&r.shown.readyState<2)return i?.tex??null;const p=r.shownGen||0;if(i&&i.gen===p)return i.tex;if(n.isContextLost&&n.isContextLost())return null;if(n.activeTexture(n.TEXTURE1),!i){const g=Wg();if(!g)return null;i={tex:g,gen:-1},e.texs.set(t,i)}return n.bindTexture(n.TEXTURE_2D,i.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r.shown),i.gen=p,i.gamutP3=n.unpackColorSpace==="display-p3"?1:0,i.tex}if(i)return i.tex||null;if(n.isContextLost&&n.isContextLost())return null;const a=t<=It?r.gamutP3?1:0:r.gamutP3,o=kv(ae[0].gl,r.tex,r.w,r.h);if(!o)return null;const l=hc(n);let s=r.w,c=r.h,u=o;if(s>l||c>l){const p=l/Math.max(s,c);s=Math.max(1,Math.min(l,Math.round(r.w*p))),c=Math.max(1,Math.min(l,Math.round(r.h*p)));const g=n,m=r.tex,h={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1,gamutP3:a};e.texs.set(t,h);const _=()=>!e.closed&&e.texs.get(t)===h&&Eo(t)===r&&r.tex===m;return Nh(o,r.w,r.h,s,c,_).then(v=>{if(!v||!_()){e.texs.get(t)===h&&e.texs.delete(t);return}const x=e.gl||g;if(!x||x.isContextLost&&x.isContextLost()){e.texs.get(t)===h&&e.texs.delete(t);return}try{x.activeTexture(x.TEXTURE1),Mt(x);const w=x.createTexture();if(!w){e.texs.get(t)===h&&e.texs.delete(t);return}if(x.bindTexture(x.TEXTURE_2D,w),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),x.pixelStorei(x.UNPACK_ALIGNMENT,4),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,s,c,0,x.RGBA,x.UNSIGNED_BYTE,v),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR_MIPMAP_LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE),x.generateMipmap(x.TEXTURE_2D),ou(x)||x.isContextLost&&x.isContextLost()){x.deleteTexture(w),e.texs.get(t)===h&&e.texs.delete(t);return}if(h.tex=w,h.pending=!1,e.cvOk=!1,e.glassSlots){const E=Math.fround(t);for(let y=0;y<xn;y++)wl(e.glassSlots[y],E)&&(e.glassSlots[y].valid=!1,e.glassSlots[y].refs=null)}b.requestFrame()}catch{e.texs.get(t)===h&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===h&&e.texs.delete(t)}),null}n.activeTexture(n.TEXTURE1),Mt(n);const d=Wg();return d?(n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,s,c,0,n.RGBA,n.UNSIGNED_BYTE,u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.generateMipmap(n.TEXTURE_2D),ou(n)||n.isContextLost&&n.isContextLost()?(n.deleteTexture(d),null):(e.texs.set(t,{tex:d,gen:0,gamutP3:a}),d)):null}function $o(e){if(!zt)return;const t=Math.fround(e),r=[];for(let i=1;i<Ze;i++){const a=ae[i];if(!a||a.closed||a.closing)continue;let o=!!(a.texs&&a.texs.has(e));if(!o){const l=i===Q?Pt:a.glassSlots;if(l){for(let s=0;s<l.length;s++)if(wl(l[s],t)){o=!0;break}}}if(!o){const l=i===Q?Ie:a.wgpuWin;if(l&&l.glassSlots){for(let s=0;s<l.glassSlots.length;s++)if(wl(l.glassSlots[s],t)){o=!0;break}}}o&&r.push(i)}Qa(e),kn(e);for(let i=0;i<r.length;i++){const a=r[i];if(a===Q)dt=!1,Fr=null,Ie&&(Ie.blPyCache=null);else{const o=ae[a];o.cvOk=!1,o.blPyCache=null,o.wgpuWin&&(o.wgpuWin.blPyCache=null)}}}function Qa(e){if(zt)for(let t=1;t<Ze;t++){const r=ae[t],i=r&&r.texs.get(e);if(i&&(r.texs.delete(e),i.tex))try{(t===Q?n:r.gl).deleteTexture(i.tex)}catch{}}}function qg(){if(!(!ae[0]||!ae[0].atlasTex||!qr))for(let e=0;e<Vt.length&&e<Et;e++){const[t,r]=Vt[e];if(!t||!r)continue;const i=kv(ae[0].gl,ae[0].atlasTex,t,r,e);i&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,qr),n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,n.RGBA,n.UNSIGNED_BYTE,i))}}function Ja(e,t){if(e.closed)return;Q===e.wid&&zg(0),e.closed=!0,Pv(e,!1);for(const[i,a]of dc)a.owner===e.wid&&dc.delete(i);lu[e.wid].clear(),zt--;try{const i=e.win.innerWidth,a=e.win.innerHeight;e.role&&i>0&&a>0&&Sv.set(e.role,{w:i,h:a,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,iv(e),e.wgpuWin&&(gA(e.wgpuWin),e.wgpuWin=null);for(const i of e.texs.values())if(i.tex)try{e.gl.deleteTexture(i.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const a of[e.atlasTex,e.standTex])a&&r.deleteTexture(a);for(const a of e.lv||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.lensLv||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.blPy||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.blTex||[])a&&r.deleteTexture(a);for(const a of e.blFb||[])a&&r.deleteFramebuffer(a);for(const a of e.glassSlots||[])a.bt&&(r.deleteFramebuffer(a.bfb),r.deleteTexture(a.bt));for(const a of e.adFb||[])a&&r.deleteFramebuffer(a);for(const a of e.adTex||[])a&&r.deleteTexture(a);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const a of e.progs||[])a&&a.p&&r.deleteProgram(a.p);for(const a of e.postProgs||[])a&&a.p&&r.deleteProgram(a.p);for(const a of e.pendingProgs||[])Tn(a,r);for(const a of e.pendingPostProgs||[])Tn(a,r);vf(e.pendingFences,r);for(const a of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])Tn(a,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){Tn(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const a of e.veil.fb)a&&r.deleteFramebuffer(a);for(const a of e.veil.tex)a&&r.deleteTexture(a)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const a of e.vsAd.values())r.deleteShader(a);const i=r.getExtension("WEBGL_lose_context");i&&i.loseContext()}catch{}Vu(e.prewarmTimer,e.prewarmIsIdle),ju(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Ai).fill(null),postProgs:new Array(Hn+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Hn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Ai).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:lp(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:sm(),veil:l0(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const i of ke.values())i.wid===e.wid&&(zl(i)&&pc(i),i.clip.remove(),i.layer=null,i.seen=null,i.kind===3&&i.port&&(i.port.close(),i.port=null));if(Hi(),!t||W){ae[e.wid]===e&&(ae[e.wid]=null),!W&&b.tellState&&b.tellState();return}queueMicrotask(()=>{ae[e.wid]===e&&(ae[e.wid]=null),!W&&(ye&&ye(RA,e.wid,-1),b.tellState&&b.tellState(),b.requestFrame())})}function FA(){for(let e=1;e<Ze;e++){const t=ae[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){Ja(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(r=>Dv(t,r))}}}function Dv(e,t){if(e.pending=!1,e.raf=0,!(W||e.closed||e.closing)){if(e.win.closed){Ja(e,!0);return}!al||!Ce||window.__done!==void 0||pe(e.wid,()=>{Sp(),ei=!0,B2();const r=h_(Sg(t,e.win),e.frame);e.wake.at=-1,uo=r;try{Ce.frame(gr,Math.max(1,Yt),he,r)}finally{uo=-1,ei=!1}})}}function kA(e){if(!Fv()||!ae[0]||!Ce||Z==="pending"||Z==="none")return 0;let t=1;for(;t<Ze&&ae[t];)t++;if(t>=Ze)return 0;let r={};if(e.startsWith("{"))try{const S=JSON.parse(e);S&&typeof S=="object"&&(r=S)}catch{}if(r&&r.overlay===!0)return 0;const i=S=>typeof S=="number"&&S>0&&Number.isFinite(S)?Math.round(S):0,a=typeof r.role=="string"?r.role:"",o=a?Sv.get(a):null,l=o?o.w:i(r.w)||Math.round(gr||900),s=o?o.h:i(r.h)||Math.round(Yt||700),c=i(r.minW),u=i(r.minH);let d=o?o.left:null,p=o?o.top:null;for(let S=1;S<Ze;S++){const D=aa(S);if(!(!D||!a||D.role!==a))try{d=D.win.screenX+28,p=D.win.screenY+28}catch{}}const g=d===null||p===null?"":`,left=${Math.round(d)},top=${Math.round(p)}`;let m=null;try{m=window.open("about:blank","",`popup=yes,width=${l},height=${s}${g}`)}catch{m=null}if(!m)return 0;let h=null;try{h=m.document}catch{h=null}if(!h||!h.body){try{m.close()}catch{}return 0}const _=ae[0],v=document;let x="";try{x=window.getComputedStyle(v.body).backgroundColor||""}catch{x=""}h.title=String(r.title||v.title||"");const w=h.createElement("style");w.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${x||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(h.head||h.documentElement).appendChild(w);const E=h.createElement("canvas"),y=h.createElement("textarea"),A=Q===0?st:_.ta;for(const S of A&&A.attributes?[...A.attributes]:[])S.name!=="id"&&S.name!=="style"&&y.setAttribute(S.name,S.value);h.body.appendChild(E),h.body.appendChild(y);const T=q2(h,y),M={wid:t,win:m,role:a,minW:c,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},frame:{at:-1},texs:new Map,canvas:E,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Ai).fill(null),postProgs:new Array(Hn+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Hn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Ai).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:y,pw:T,U:{},cssW:0,cssH:0,dpr:m.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:lp(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:sm(),veil:l0(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeEnding:null,imeWire:null,imeX:0,imeY:0,imeH:20,imePendingPos:null,taText:"",taPicked:[0,0],imeEdit:null,imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:h,hostWin:m,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map,surfaceGamutP3:0,glGamutApplied:!1,wgpuGamutApplied:!1};ae[t]=M,zt++;let F=!1;if(pe(t,()=>{try{if(Z==="webgpu"){if(!yA(M))throw new Error("WebGPU popup context setup failed")}else ho(),qg();Y2(m,t),DA(M),F=!0}catch(S){b.log("window "+t+": "+S)}}),!F){Ja(M,!1);try{m.close()}catch{}return 0}return b.tellState&&b.tellState(),b.requestFrame(),t}function DA(e){const t=e.win,r=e.wid,i=l=>{Kc=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,i,{capture:!0,passive:!0});t.addEventListener("blur",()=>{Kc=0});const a=()=>{b.tellState&&b.tellState()};t.addEventListener("focus",a),t.addEventListener("blur",a);try{e.doc.addEventListener("visibilitychange",a)}catch{}ja===1&&nv(e),t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&($d=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),s=Math.max(0,e.minH-t.innerHeight);if(l||s)try{t.resizeBy(l,s)}catch{}}),t.addEventListener("message",Gb),t.addEventListener("message",Xb);const o=()=>{e.closed||Ja(e,!W)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const qc=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};b.windowsNow=()=>{let e=qc(document);for(let t=1;t<Ze;t++){const r=aa(t);r&&(e|=qc(r.doc))}return e},b.windowsSaid=()=>{let e=String(qc(document));for(let t=1;t<Ze;t++){const r=aa(t);r&&(e+=","+t+":"+qc(r.doc))}return e};const Lv=e=>{W||(e.preventDefault(),e.returnValue=!0)},Kg=new Set,Pv=(e,t)=>{t?Kg.add(e.wid):Kg.delete(e.wid);for(const[r,i]of[[e.win,t],[window,Kg.size>0]])try{i?r.addEventListener("beforeunload",Lv):r.removeEventListener("beforeunload",Lv)}catch{}};b.windows=(e,t,r)=>{if(e===0)return Fv()?1:0;if(e===1)return kA(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const i=aa(t);if(!i)return 0;if(i.win.closed)return Ja(i,!0),0;try{i.win.focus()}catch{}return 1}if(e===3){const i=aa(t);return i?(i.closing=!0,queueMicrotask(()=>{Ja(i,!1);try{i.win.close()}catch{}}),1):0}if(e===4)return Q;if(e===5){const i=t<0?Q:t,a=String(r||"");if(i===0)return document.title=a,1;const o=aa(i);if(!o)return 0;try{o.doc.title=a}catch{return 0}return 1}if(e===8){if(t===0)return 8|qc(document);const i=aa(t);return i?8|qc(i.doc):0}if(e===20){const i=t===0?{wid:t,win:window}:aa(t);return i?(Pv(i,!!r),1):0}return 0};let Kc=0,$d=null,Hg=0;const Vg=new Map;b.modsHeld=()=>Kc,b.nonModKeysHeld=()=>{let e=0;for(const t of Vg.values())e+=t.size;return e},b.nonModKeyDownSeq=()=>Hg;let Hc=null,Cv="0,0,0,0",Uv=!1;function Qd(){if(!Hc&&document.body&&document.body.appendChild){Hc=document.createElement("div");const s=Hc.style;s.position="fixed",s.left=s.top="0",s.width=s.height="0",s.visibility="hidden",s.pointerEvents="none",s.paddingTop="env(safe-area-inset-top, 0px)",s.paddingRight="env(safe-area-inset-right, 0px)",s.paddingBottom="env(safe-area-inset-bottom, 0px)",s.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(Hc)}if(!Hc||!window.getComputedStyle)return;const e=window.getComputedStyle(Hc),t=s=>{const c=parseFloat(s);return c>0?c:0},r=t(e.paddingTop),i=t(e.paddingRight),a=t(e.paddingLeft),o=Zd()>0?0:t(e.paddingBottom),l=[r,o,a,i].join(",");l!==Cv&&(Cv=l,b.post("system",JSON.stringify({bars:{top:r,bottom:o,left:a,right:i}})))}b.barsNow=Qd;const os=()=>location.pathname+location.search+location.hash,Nv=()=>Gc.reduce((e,t)=>new URL(t,e),location);b.historyLocation=()=>{const e=Nv();return e.pathname+e.search+e.hash},b.historyPush=e=>{cv=!0,Yo?Gc.push(e):Ei!==null?(Ei=null,history.replaceState(null,"",e)):history.pushState(null,"",e)},b.historyReplace=e=>{if(Gc.length>0){Gc[Gc.length-1]=new URL(e,Nv()).href;return}history.replaceState(is()===null?null:history.state,"",e),ia=os()},b.historyBack=()=>{history.go(is()===null?-1:-2)},b.setPageTitle=e=>{document.title=e},b.loadedTitle=()=>zv,b.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function LA(){const e=i=>{Kc=(i.shiftKey?1:0)|(i.ctrlKey?2:0)|(i.altKey?4:0)|(i.metaKey?8:0)};for(const i of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(i,e,{capture:!0,passive:!0});const t=()=>{Kc=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",i=>{i.key==="Escape"&&!i.isComposing&&i.keyCode!==229&&!i.defaultPrevented&&($d=i,i.preventDefault())},{capture:!0});const r=()=>{Qd()};window.addEventListener("orientationchange",r),window.screen?.orientation?.addEventListener?.("change",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{tA()||b.post("history",JSON.stringify({location:os()}))}),window.addEventListener("pointerdown",()=>{!W&&Yo&&Oc[0]&&is()===null&&Cg("forward")},!0),window.addEventListener("pageshow",i=>{i.persisted&&(Ei=is(),Yo=!1,Pg(),Ug())}),ia=os(),Uv=!0,Qd()}b.renderInit=(e,t,r)=>{Xt++,zc(),jd(),Dr=!0,J=document.getElementById("c"),lf&&J&&(J=Gg(J,Be),ae[0]&&(ae[0].canvas=J)),Yi&&J&&J.style&&(J.style.zIndex="1"),lf=!1,up=!1,gr=e,Yt=t,he!==r&&Ka(),he=r,J.width=Math.round(e*r),J.height=Math.round(t*r),J.style.width=e+"px",J.style.height=t+"px",Ft=!0,Et=1,Vt=[[0,0]],Me=4096,nf=!1,xg=-1/0,mt=p0;try{ho()}catch(i){throw Xg("webgl2-failed",i),i}oo(mt.kind,null)},b.renderInitAsync=async(e,t,r,i)=>{Dr=!0,J=document.getElementById("c"),Yi&&J&&J.style&&(J.style.zIndex="1"),gr=e,Yt=t,he!==r&&Ka(),he=r,J.width=Math.round(e*r),J.height=Math.round(t*r),J.style.width=e+"px",J.style.height=t+"px",Z==="webgpu"&&Ie&&(Ie.cvOk=!1,Ie.swapOk=!1,cn=!1);const a=i&&i.warmPipelines!==void 0?i.warmPipelines:!0;return Mv({warmPipelines:a})},b.renderPixels=()=>mt.readCanvasRgba(),b.renderPixelsAsync=async()=>mt.kind==="webgpu"&&typeof mt.readCanvasRgbaAsync=="function"?mt.readCanvasRgbaAsync():mt.readCanvasRgba(),b.renderInfo=()=>mt.info(),b.renderGrabOf=(e,t,r,i)=>{const a=i*P,o=f;f=new Float32Array(a+P),f.set(e.subarray(0,a));try{const l=Ml(t,r,i);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{f=o}};let Qo=!1,Jd=!1,Iv=null;b.keyCatch=e=>{Qo=(e&-5)!==0,Jd=(e&4)!==0},b.setKeyPhysical=e=>{Iv=e};function Zd(){if(Q!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=document.documentElement,r=t&&t.clientWidth;if(e.width>0&&r>0&&Math.abs(e.width-r)>2)return 0;let i=Yt;if(!Zn&&!Dr&&J&&typeof J.getBoundingClientRect=="function"){const o=J.getBoundingClientRect();o&&o.height>0&&(i=o.height)}const a=i-e.height-e.offsetTop;return a>=1?a:0}b.imeInset=Zd;const Bv=1<<30,Yg=32<<20,PA=16*1024*1024,Ri=new Map;let CA=1;const UA=e=>e&&e.length<=Yg?e:"";let wu=null;const oa=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function NA(e){if(e.type==="image/png")return e.size<=Bv?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>Yg)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>PA)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const i=await new Promise(a=>r.toBlob(a,"image/png"));return i?i.size<=Bv?[1,new Uint8Array(await i.arrayBuffer())]:[2,null]:[3,null]}b.clipRead=()=>{const e=CA++,t={state:0,text:"",html:"",picture:0,png:new Uint8Array(0),files:[]};Ri.set(e,t);const r=wu;return wu=null,(async()=>{const i=navigator.clipboard;try{if(r){t.text=r.text,t.html=r.html;for(const a of r.files)a.size>1024*1024*1024||t.files.push([a.name||(a.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await a.arrayBuffer())])}else if(i&&i.read)for(const a of await i.read()){if(a.types.includes("text/plain")&&(t.text=await(await a.getType("text/plain")).text()),a.types.includes("text/html"))try{const l=await a.getType("text/html");l.size<=Yg&&(t.html=await l.text())}catch{}const o=a.types.find(l=>l.startsWith("image/"));if(o)try{const[l,s]=await NA(await a.getType(o));t.picture=l,s&&(t.png=s)}catch{t.picture=3}break}else i&&i.readText&&(t.text=await i.readText())}catch{if(!r&&!t.text&&!t.picture&&i&&i.readText)try{t.text=await i.readText()}catch{}}t.state=1,et(mw,e,1),b.requestFrame()})(),e},b.clipState=e=>Ri.has(e)?Ri.get(e).state:-1,b.clipPicture=e=>(Ri.get(e)||{}).picture||0,b.clipText=e=>(Ri.get(e)||{}).text||"",b.clipHtml=e=>(Ri.get(e)||{}).html||"",b.clipPng=e=>(Ri.get(e)||{}).png||new Uint8Array(0),b.clipFiles=e=>(Ri.get(e)||{}).files?.length||0,b.clipFileName=(e,t)=>(Ri.get(e)||{}).files?.[t]?.[0]||"",b.clipFile=(e,t)=>(Ri.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),b.clipEnd=e=>{Ri.delete(e)},b.clipSet=(e,t,r)=>{const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&i.write?i.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Jo=null,jg=!1;b.keepAwake=e=>{jg=!!e,e&&!Jo&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!jg){t.release();return}Jo=t,t.addEventListener("release",()=>{Jo===t&&(Jo=null)})}).catch(()=>{}):!e&&Jo&&(Jo.release().catch(()=>{}),Jo=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&jg&&!Jo&&b.keepAwake(!0)}),b.haptic=()=>{},globalThis.__mbhost=b,Fu()&&Yd()&&yv()})();
