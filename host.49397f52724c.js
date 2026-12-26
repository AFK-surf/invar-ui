(()=>{const lv='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',sv='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',fv='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"';function vg(e){if(e<=0)return 0;let t=1;for(;t<=e/2;)t<<=1;return t}function Fd(e,t){if(e<=0)return 0;if(t<=0||t>=e)return e;const r=vg(t);return r>=256?r:256}function kd(e,t){if(e<=256)return 0;let r=Math.floor(e/2);if(t>0&&t<e){const i=vg(t);i>0&&i<r&&(r=i)}return r>=256?r:0}const Jc=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",Dd=new URLSearchParams(location.search),x={},cv=typeof document<"u"?String(document.title||"").trim():"";let wg=null,Ld=null;const Zc=new Map,uv=e=>(Ld?Ld.get(e):null)??Dd.get(e)??"";x.env=e=>{const t=typeof location<"u"?location.search:"";t!==wg&&(wg=t,Ld=t?new URLSearchParams(t):null,Zc.clear());const r=String(e);if(Zc.has(r))return Zc.get(r);const i=uv(r);return Zc.set(r,i),i};let Pe=null,Pd=0;const Af=13,Ga=20,Mf=21,nn=22,Cd=nn+1,Xa=nn+2,eu=[0,2,7,11,Ga],Vl=[];eu.forEach((e,t)=>{Vl[e]=Xa+1+t});const gi=Xa+1+eu.length,Pn=8,an=32,Yl=(e,t)=>{const r=-e[t+23],i=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(i,1),Math.max(r-i*4096,1)]};function Ud(){return Array.from({length:an},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,gamutP3:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let Q,n,_i,Cn,Nd,Ft=new Array(gi).fill(null),za,Sf,Ki,Ff,kf,Df,Lf,gt=0,ut=null,Hi=new Array(Pn+1).fill(null),Vi,tu,Un,jl=0,$l,Pf=null,kr,Me,rt,Dr,_t=1,It=[[0,0]],Id=256,Ae=4096,Cf=!1,Ql=null,Jl=null,Zl=!1,on=null,ln=null,zr=new Array(Pn+1).fill(null),Lr=null,Pr=null,sn=0,Wa=!1,Yi=0,qa=!1,De=null,Be=null,er=0,ji=!1,Nn=null,Wt=0,dr=0,Xo=0,$i=!1,kt=!1,zo=!1,Uf=0,Bd=null,es=!1;const Nf=new Set;let J="pending",Ne=null,Dt=0,vt=!1,If=!1,Od=!1,Eg=!1,Ee=null,Ce=null,Gd=0,ru=0,Wr=null,yg=0,tr=0;const dv=64*1024*1024;let qt=null,Ka=null,wt=new Map,Xd=!1,nu=null,zd=!1;x.ready=new Promise(e=>{nu=e});function pv(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),i=String(e.userAgent||""),a=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(a.test(t)||a.test(r)||a.test(i)||o.test(t)||o.test(r)||o.test(i))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(i))&&l>1||!/win|mac/i.test(t+" "+r+" "+i)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(i)&&l>1)}catch{return!1}}function mv(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function Tg(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function Wd(){return String(x.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function qd(){const e=Wd();return e&&e!=="auto"?null:pv()?"wgpu-mobile-fallback":mv()?"wgpu-safari-fallback":null}function iu(){const e=Wd();return!e||e==="auto"?"webgpu":e}function au(){return iu()==="webgpu"&&!qd()&&!vt}function mt(){return J==="webgpu"&&!!(Ee&&!Ee.lost&&Ee.device)}function Ha(e,t=null){if(J=e,Ne=t,!zd&&(zd=!0,nu)){const r=nu;nu=null,r({backend:J,fallbackReason:Ne})}}function Va(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",i=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(i)}}catch{}}let fn=-1,Qi=0,Kt=[],Ya=[],Ke,Kd=!1,Hd=!1,Et=new Array(gi).fill(null),qr=0,Kr=0,In=1;const Bn=()=>qr||Q.width,On=()=>Kr||Q.height,xi=()=>In||me;let Vd={},rr=0,Bt=0,me=1,Bf=0,Of=0,Gn=!1,Ie=typeof document<"u"?document:null,Cr=window;const Je=16,ae=new Array(Je).fill(null);let Z=0,Ot=0,bi=!0,Ht=null,vi=null,Ji=0,ts=0;function Yd(e){const t=e&&e.screen&&e.screen.orientation;return t&&typeof t.angle=="number"?(t.angle%360+360)%360:e&&typeof e.orientation=="number"?(e.orientation%360+360)%360:null}function jd(e,t){return e!==null&&t!==null&&((e-t)%180+180)%180===90}const P=64,Rg=1024;let c=new Float32Array(P*4096),cn=!1,wi=0;window.__logs=[];const Ag=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,ou=Dd.get("shot_at"),Ze=ou===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(ou)?Number(ou):-2;let Gf=0,ja=0,Xn=!1,lu=-1,su=1e3/60;const fu=(()=>{const e=x.env("INVAR_FRAME_WORKER");if(e==="0"||Ze!==-1||typeof Worker!="function"||typeof Blob!="function"||typeof HTMLCanvasElement!="function"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return!1;if(e==="1")return!0;const t=String(typeof navigator<"u"&&navigator.userAgent||"");return/android/i.test(t)&&/chrome\/\d/i.test(t)&&!/; wv\)/.test(t)})();function hv(){let t=0,r=0,i=!1,a=0,o=-1;const l=(u,d)=>{t=0,o=-1,a=12,postMessage([u,performance.timeOrigin+d])},f=u=>performance.timeOrigin+u>r+1,s=u=>{if(t)f(u)&&l(t,u);else if(o=u,--a<=0){i=!1;return}requestAnimationFrame(s)};onmessage=({data:u})=>{if(r=u[1],o>=0&&performance.now()-o<16&&f(o)){if(l(u[0],o),i)return;i=!0,requestAnimationFrame(s);return}t=u[0],!i&&(i=!0,a=12,requestAnimationFrame(s))}}let pr=null,cu=!1,Xf=[],gv=1,rs=0,Zi=0,_v=0,Mg=-1;const Sg=150;let ns=0,Fg=0;function kg(e=Sg){ns||(ns=setTimeout(()=>{if(ns=0,!Zi||!pr)return;const t=Fg+Sg-performance.now();if(t>0)return kg(t);cu=!1,$d()},e))}function Dg(e){rs&&(cancelAnimationFrame(rs),rs=0),Zi=0,Mg=Math.min(e,performance.now()),yv(e);const t=Xf;Xf=[];for(const r of t)r.f&&!K&&r.f(e)}function $d(){rs||(rs=requestAnimationFrame(e=>{rs=0,Dg(e)}))}function uu(){if(!(Zi||!pr)){Zi=++_v,Fg=performance.now();try{pr.postMessage([Zi,performance.timeOrigin+Mg])}catch{Pg();return}cu?kg():$d()}}function Lg(){Hr.clear(),Zi=0,ns&&(clearTimeout(ns),ns=0),pr&&pr.terminate(),pr=!1}function Pg(){zf(!0),Lg(),Xf.length&&!K&&$d()}function xv(){if(pr!==null)return!!pr;pr=!1;try{const e=URL.createObjectURL(new Blob([`(${hv})()`],{type:"text/javascript"}));try{pr=new Worker(e)}finally{URL.revokeObjectURL(e)}pr.onerror=t=>{t.preventDefault&&t.preventDefault(),Pg()},pr.onmessage=({data:t})=>{t[0]===Zi&&(cu=!0,Dg(t[1]-performance.timeOrigin))},document.addEventListener("visibilitychange",()=>{cu=!1,document.visibilityState==="hidden"&&(zf(!0),Hr.clear()),Zi&&(Zi=0,uu())})}catch{pr=!1}return!!pr}function Cg(e){if(!fu||!xv())return requestAnimationFrame(e);const t=-gv++;return Xf.push({id:t,f:e}),uu(),t}function Qd(e){if(e>0)cancelAnimationFrame(e);else for(const t of Xf)t.id===e&&(t.f=null)}const Hr=new Map,bv=5,vv=8,Ug=24,wv=12;let Ng=-1;function Ev(e){const t=Hr.get(e.pointerId);if(!t)return;const r=typeof e.getCoalescedEvents=="function"?e.getCoalescedEvents():null,i=Qh(e);for(const a of r&&r.length>0?r:[e]){const o=Math.max(a.timeStamp>0?a.timeStamp:e.timeStamp,t.newest+.01);t.newest=o,t.next.push({clientX:a.clientX,clientY:a.clientY,timeStamp:o,view:i})}uu()}function yv(e){const t=e-bv,r=[];let i=!1;for(const[a,o]of Hr){const l=r.length;let f=!1;for(;o.next.length>0&&o.next[0].timeStamp<=t;)o.before=o.last,o.last=o.next.shift(),f=!0,o.last.timeStamp>o.said&&r.push({id:a,f:o,e:o.last});const s=o.next.length>0?o.last:o.before,u=o.next.length>0?o.next[0]:o.last,d=s&&u?u.timeStamp-s.timeStamp:0,p=o.next.length>0||f,g=!p&&o.past&&t-o.last.timeStamp<Math.max(2*d,Ug),m=f&&!o.past&&o.last.timeStamp<=o.said;let h=null,_=!1;if(m&&o.next.length===0)h={...o.last,timeStamp:t};else if(d>=2&&d<=20&&(p||g)){const v=Math.min(t,u.timeStamp+Math.min(d/2,vv)),b=(v-s.timeStamp)/d;if(h={clientX:s.clientX+(u.clientX-s.clientX)*b,clientY:s.clientY+(u.clientY-s.clientY)*b,timeStamp:v,view:u.view},_=o.next.length===0&&v>u.timeStamp,g){for(const w of["clientX","clientY"])Math.abs(u[w]-o.down[w])<wv&&(h[w]=o.at[w]);h.clientX===o.at.clientX&&h.clientY===o.at.clientY&&(h=null)}}else r.length>l||(o.past&&(o.next.length>0||t-o.last.timeStamp<Ug)?_=!0:(o.past||m)&&(h={...o.last,timeStamp:t}));h&&h.timeStamp>(r.length>l?o.last.timeStamp:o.said)&&r.push({id:a,f:o,e:h}),o.past=_,i=i||o.next.length>0||o.past}Ig(r),i&&uu()}function Ig(e){const t=new Map;for(const r of e)t.set(r.id,r);e.sort((r,i)=>r.e.timeStamp-i.e.timeStamp);for(const r of e)Hr.get(r.id)===r.f&&(r.f.said=r.e.timeStamp,r.f.at=r.e,en(t.get(r.id)===r?11:14,r.e,r.id))}function zf(e=!1){if(Z!==0)return;const t=[];for(const[r,i]of Hr){const a=t.length;for(const l of i.next)l.timeStamp>i.said&&t.push({id:r,f:i,e:l});let o=!1;i.next.length>0&&(i.before=null,i.last=i.next[i.next.length-1],i.next=[],o=!i.past&&t.length===a),t.length>a?i.past=!1:(o||e&&i.past)&&t.push({id:r,f:i,e:{...i.last,timeStamp:i.said}})}Ig(t)}const du=new WeakMap;function Bg(e){let t=du.get(e);if(t)return t;t=e;const r=["width","height"];if(fu&&Z===0&&Object.isExtensible(e)&&r.every(i=>(Object.getOwnPropertyDescriptor(e,i)||{configurable:!0}).configurable)){try{t=e.transferControlToOffscreen()}catch{t=e}const i=t;if(i!==e)for(const a of r)Object.defineProperty(e,a,{configurable:!0,get:()=>i[a],set:o=>{i[a]=o}})}return du.set(e,t),t}const Tv=50;let pu=-1;function Og(e,t){const r=performance.now(),i=Math.max(Gg(e,r),Math.min(pu,r));return t.at=i>t.at?i:r}function Gg(e,t){return e<=t&&t-e<Tv?e:t}function Jd(e){const t=performance.now();if(cn=!1,wi=0,typeof e=="number"&&e>=0){if(lu>=0){const i=e-lu;i>=3&&i<=25&&(as=as*.8+i*.2,su+=(i-su)*(i<su?.5:.02))}lu=e}else lu=-1;np(),Xn=!0,Xd=!1,l2();const r=Ze>=0?Gf:Og(e,Av);if(ep.at=-1,Qa=r,Pe.frame(rr,Math.max(1,Bt-Td()),me,r),Qa=-1,Xn=!1,!K){if(xh(),Ze===-2){ja++;const i="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(ou);window.__shot={frame:ja,t:r,fail:i},x.log("SHOT FAIL: "+i);return}if(Ze<0){if(ja++,mu||lR(t),Ui(),Z===0&&Ji>0)if(!xr&&performance.now()<Ji&&ts-- >0)bi=!0,Gn=!1,x.requestFrame();else{const i=Yd(Cr);i!==null&&(vi=i),Ji=0,ts=0}return}if(!Xd&&(ja++,!(Zg>0))){if(r>=Ze){window.__shot={frame:ja,t:r},x.log(`SHOT ${ja} ${r}`);return}Gf=ja*(1e3/60),x.requestFrame()}}}let Wo=!1,K=!1,mu=!1,Ei=null,nr=0,Zd=0,qo=0,Wf=!1,Xg=!1,hu=!1,ea=null;const Rv=5e3;let $a=!1,is=0,gu=!1;x.stop=()=>{if(K=!0,Po=null,qt){try{qt.abort()}catch{}qt=null}if(Ht){try{Ht.disconnect()}catch{}Ht=null}for(let e=0;e<Je;e++){const t=ae[e];if(t){if(t.canvasAbort){try{t.canvasAbort.abort()}catch{}t.canvasAbort=null}if(t.sizeObserver){try{t.sizeObserver.disconnect()}catch{}t.sizeObserver=null}}}th(),Fa(),zh(),wT(),gr=null;for(const e of ae)e&&(e.blPyCache=null);Ys.clear(),Er=new Float32Array(0),Ci=null,typeof wf=="function"&&wf(),nw(),ms&&(clearTimeout(ms),ms=0),typeof e0=="function"&&e0(!1);for(const e of Se.values())Al(e)&&js(e);for(const e of Se.values())if(e.kind===4&&(K0(e),e.wgpuCtx)){try{e.wgpuCtx.unconfigure()}catch{}e.wgpuCtx=null}for(const e of tt.values())bh(e);for(const e of Se.values())e.kind===6&&(e.camGen++,C0(e));typeof vd=="function"&&vd(),zd||Ha("none","stopped"),wi&&Qd(wi),Oi&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(Oi),Oi=0),Bi.clear(),Lg(),cn=!1,wi=0;for(let e=1;e<Je;e++){const t=ae[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof x.micStop=="function"&&x.micStop(),Sv(),typeof w2=="function"&&w2(),typeof D2=="function"&&D2(),Ze>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=Qa>=0?Qa:Gf;window.__shot={frame:ja,t,fail:e},x.log("SHOT FAIL: "+e)}},x.stopped=()=>K,x.requestFrame=()=>{K||!Pe||!Wo||window.__done!==void 0||window.__shot!==void 0||(cn||(cn=!0,wi=Cg(Jd)),Ot&&qR())};function zg(){if(!cn||!wi||Ze>=0||Z!==0)return;Qd(wi);const e=mu;mu=!0;try{Jd()}finally{mu=e}}x.framesPaced=e=>{Ze>=0||!(e>0)||1e3/e<=as*1.5?x.requestFrame():x.wakeAfter(Math.max(1,1e3/e-.5*as))};const ep={at:-1},Av={at:-1};let Qa=-1,as=1e3/60,Ko=-1;x.wakeAfter=e=>{if(K||Ze>=0)return;const t=Z,r=t===0?null:ae[t],i=r?r.wake:ep,a=r?s=>{r.closed||r.win.requestAnimationFrame(s)}:Cg,o=(Qa>=0?Qa:performance.now())+e;if(i.at>=0&&i.at<=o)return;i.at=o;const l=s=>{if(K){i.at=-1,Ko=-1;return}if(Ko>=0&&s-Ko>0&&s-Ko<100&&(as=s-Ko),Ko=s,i.at===o){if(Gg(r?Jh(s,r.win):s,performance.now())<o-.5){a(l);return}i.at=-1,Ko=-1,!(K||!Pe||!Wo||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&Z2(r,s):cn||(cn=!0,Jd(s)))}},f=Math.max(0,o-performance.now()-2*as);setTimeout(()=>{K||a(l)},f)},x.now=()=>{if(Ze>=0)return Gf;const e=performance.now();return Xn||(pu=e),e},x.ownClock=()=>Ze>=0,x.wallMs=()=>Ze>=0?179e10+Gf:Date.now(),x.utcOffsetMin=e=>Ze>=0?0:-new Date(e).getTimezoneOffset();const Mv=3,_u=16*1024*1024,Ur=new Map,ta=new Map;let Wg=1,qg=1;x.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const i=Wg++,a=document.createElement("input");a.type="file",a.multiple=t!==3,t===1&&(a.accept="image/*,video/*"),t===3&&(a.accept="image/*",a.capture="environment"),t===4&&(a.webkitdirectory=!0,a.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};Ur.set(i,o);const l=(f,s=[])=>{if(o.cancelled||Ur.get(i)!==o){for(const u of s)ta.delete(u);return}o.state===0&&(o.files=f,o.heldIds=s,o.state=1,Kg(i,o),x.requestFrame())};return a.addEventListener("cancel",()=>l([])),a.addEventListener("change",async()=>{const f=[],s=[];for(const u of a.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>_u){const p=qg++;ta.set(p,u),s.push(p),f.push({name:d,bytes:new Uint8Array(0),info:`${p}	${u.size}	`})}else try{f.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(f,s)}),a.click(),i},x.pickState=e=>{const t=Ur.get(e);return t?(t.drop&&Dv(e,t),t.state):-1},x.pickCount=e=>Ur.get(e)?.files.length||0,x.pickName=(e,t)=>Ur.get(e)?.files[t]?.name||"",x.pickBytes=(e,t)=>Ur.get(e)?.files[t]?.bytes||new Uint8Array(0),x.pickInfo=(e,t)=>{const r=Ur.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},x.pickEnd=e=>{const t=Ur.get(e);if(t){if(t.cancelled=!0,t.drop=null,os.delete(e),!t.taken)for(const r of t.heldIds)ta.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}Ur.delete(e)};function Kg(e,t){we&&queueMicrotask(()=>{K||!we||t.cancelled||Ur.get(e)!==t||we(Mv,e,1)})}function Sv(){for(const e of Ur.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);Ur.clear(),ta.clear(),os.clear(),qf=_u}x.heldFile=e=>{const t=ta.get(e);return ta.delete(e),t||null},x.pickRelease=e=>{ta.delete(e)};const Hg=50,Vg=256*1024*1024,Fv=32;let qf=_u;x.setDropInlineLimit=e=>{const t=Number(e);qf=!Number.isFinite(t)||t<0?_u:Math.min(Math.floor(t),Vg)},x.dropInlineLimit=()=>qf;const os=new Set,kv=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],i=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=Hg)break;if(o.kind!=="file")continue;let l=null;try{l=i(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let f=null;try{f=typeof o.getAsFile=="function"?o.getAsFile():null}catch{f=null}f&&t.push(f)}return t}for(const o of Array.from(e.files||[])){if(t.length>=Hg)break;o&&t.push(o)}return t};x.dropFiles=e=>{if(K)return 0;const t=kv(e);if(t.length===0)return 0;for(;os.size>=Fv;)x.pickEnd(os.values().next().value);const r=Wg++;return Ur.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),os.add(r),r};const Dv=async(e,t)=>{const r=t.list=t.drop;t.drop=null,os.delete(e);const i=t.reading=[],a=t.heldIds;let o=0;const l=(f,s)=>{const u=qg++;ta.set(u,f),a.push(u),i.push({name:s,bytes:new Uint8Array(0),info:`${u}	${f.size}	`})};for(let f=0;f<r.length&&!(t.cancelled||K);f++){const s=r[f];r[f]=null;const u=String(s.name||""),d=Number(s.size)||0;if(qf===0||d>qf||o+d>Vg){l(s,u);continue}try{const p=new Uint8Array(await s.arrayBuffer());if(t.cancelled||K)break;o+=p.length,i.push({name:u,bytes:p,info:`0	${p.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||K||Ur.get(e)!==t){for(const f of a)ta.delete(f);return}t.files=i,t.state=1,Kg(e,t),x.requestFrame()},ls=new Map,Kf=[],Lv=6e4;let Pv=1;const Yg=e=>{for(let t=Kf.length-1;t>=0;t--)if(!(!e&&performance.now()-Kf[t].at<Lv)){try{URL.revokeObjectURL(Kf[t].url)}catch{}Kf.splice(t,1)}};window.addEventListener("pagehide",()=>Yg(!0));const Cv=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";x.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const i=Pv++;return ls.set(i,{name:Cv(e),mime:String(t||""),way:r,parts:[],state:0}),i},x.keepAppend=(e,t)=>{const r=ls.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],x.requestFrame(),0}},x.keepFinish=e=>{const t=ls.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,Yg(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));Kf.push({url:r,at:performance.now()});const i=document.createElement("a");i.href=r,i.download=t.name,i.rel="noopener",i.style.display="none",document.body.appendChild(i),i.click(),i.remove(),t.state=1}catch(r){x.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],x.requestFrame()}},x.keepState=e=>{const t=ls.get(e);return t?t.state:3},x.keepWhere=e=>{const t=ls.get(e);return t&&t.state===1?t.name:""},x.keepEnd=e=>{ls.delete(e)},x.setAppState=e=>{let t=-1,r="";const i=()=>{if(K)return;const a=x.windowsNow?x.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=x.windowsSaid?x.windowsSaid():"";a===t&&o===r||(t=a,r=o,e(a),x.requestFrame())};x.tellState=i,document.addEventListener("visibilitychange",i),window.addEventListener("focus",i),window.addEventListener("blur",i),window.addEventListener("pageshow",i),queueMicrotask(i)};const xu=new Map;let tp="",Hf=-1;x.pushToken="",x.pushService="",x.noticeTapped=e=>{tp=String(e),x.requestFrame()};const jg=()=>typeof Notification<"u",$g=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;x.noticeShow=(e,t,r,i,a,o)=>{if(!jg()||Notification.permission!=="granted"){x.log($g(t,r,i));return}try{const l=new Notification(r,o?{body:i,tag:t||void 0,silent:!0}:{body:i,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),x.noticeTapped(a)},t&&(xu.get(t)?.close(),xu.set(t,l))}catch{x.log($g(t,r,i))}},x.noticeCancel=e=>{xu.get(e)?.close(),xu.delete(e)},x.noticeState=e=>{if(!jg())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(Hf=-1,Notification.requestPermission().then(t=>{Hf=t==="granted"?1:0,x.requestFrame()},()=>{Hf=0,x.requestFrame()}),1);if(e===2){const t=Hf;return t!==-1&&(Hf=-1),t}return 0},x.noticeText=e=>{if(e===1)return x.pushToken;if(e===2)return x.pushToken?x.pushService:"";if(e!==0)return"";const t=tp;return tp="",t};const mr=[];let Ja=[],Ho=null;const Qg=typeof TextEncoder=="function"?new TextEncoder:null,bu=e=>{if(!e)return 0;if(Qg)return Qg.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const i=e.charCodeAt(r);i<128?t+=1:i<2048?t+=2:i>=55296&&i<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};x.post=(e,t,r)=>{if(K||!e)return;const i=mr.length===0,a=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);mr.push([a,o,l,bu(a)+bu(o)+l.length]),i&&(we?queueMicrotask(()=>{K||we(Iv,0,0)}):x.requestFrame())},x.postTake=()=>(mr.length>0&&(Ja=Ja.concat(mr.splice(0))),Ja.length),x.postPeekBytes=()=>Ja.length===0?-1:Ja[0][3],x.postNext=()=>(Ho=Ja.shift()||null,Ho?Ho[0]:""),x.postJson=()=>Ho?Ho[1]:"",x.postBytes=()=>Ho?Ho[2]:new Uint8Array(0),x.postDrop=e=>{const t=String(e||"");let r=0;for(let i=0;i<mr.length;i++)mr[i][0]!==t&&(mr[r++]=mr[i]);mr.length=r,Ja=Ja.filter(i=>i[0]!==t)},x.autoLaunch=()=>!1,x.setAutoLaunch=()=>!1,x.hotkeySet=()=>!1,x.hotkeyClear=()=>{};const at=1,Jg=2,Uv=6,Nv=9,Iv=11,Bv=12,Ov=13,Gv=18,vu=19,Xv=20,zv=21,rp=22,wu=23,Vf=26,Wv=27,qv=31,Kv=30,Hv=25;let we=null,Zg=0,Vv="";const ss=new Set;x.setOutside=e=>(we=e,!0),x.frameAwaiting=(e,t)=>{Zg=e,Vv=t};function He(e,t,r){if(!(K||!we)){if(r!==0){const i=e+":"+t;if(ss.has(i))return;ss.add(i)}queueMicrotask(()=>{!K&&we&&we(e,t,r)})}}function np(){Yv(),CT()}function Yv(){const e=Cr.devicePixelRatio||1;let t=!1;if(e!==me&&(me=e,t=!0,Ar(),uT(Z),bi=!0),!bi&&Ht)return;bi=!1;const r=Q.getBoundingClientRect();Bf=r.left,Of=r.top,Gn=!0;const i=rr!==r.width,a=i||Bt!==r.height;rr=r.width,Bt=r.height;const o=Math.round(rr*me),l=Math.round(Bt*me),f=Q.width!==o||Q.height!==l;if(f&&(Q.width=o,Q.height=l),J==="webgpu"&&Ce&&(t||a||f)?(Ce.cvOk=!1,Ce.swapOk=!1,gn=!1):(t||a||f)&&(lt=!1),tv&&Z===0&&Ed(),Z===0){const s=Yd(Cr);xr||Ze>=0||r.width===r.height?(s!==null&&(vi=s),Ji=0,ts=0):vi===null?s!==null&&(vi=s):Ji>0?(i||s!==null&&!jd(s,vi))&&(s!==null&&(vi=s),Ji=0,ts=0):jd(s,vi)&&!i?(Ji=performance.now()+1500,ts=180):s!==null&&(vi=s)}}const e_=`#version 300 es
${t_("","")}`;function t_(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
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
  }`}const r_=`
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
  `,jv=`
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
  `,n_=`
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
`,$v=`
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
  ${n_}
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
  }`,i_=`#version 300 es
${t_($v,`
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
    }`)}`;function Qv(e){return e===Af||e===Ga?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function Jv(e){if(e===null)return e_;if(e===-1)return i_;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+i_.slice(t.length)}function a_(e){return e===0||e===7||e===11}function Zv(e,t,r=!1){const i=`#version 300 es
`,a=t?a_(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return i+"#define ONE_KIND "+e+`
`+a+o+ew.slice(i.length)}const ew=`#version 300 es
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
  ${r_}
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
  }`,ip=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,ap=`#version 300 es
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
  }`,tw=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,rw=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${r_}
  ${jv}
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
  }`,op=`#version 300 es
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
  }`,lp=`#version 300 es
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
  }`,o_=`#version 300 es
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
  ${n_}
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
  }`;function Eu(e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}function ir(e,t,r){const i=Eu(n.FRAGMENT_SHADER,t),a=n.createProgram();return n.attachShader(a,e),n.attachShader(a,i),n.linkProgram(a),{p:a,vs:e,fs:i,label:r}}function Vo(e){const{p:t,vs:r,fs:i,label:a}=e;try{if(n.getProgramParameter(t,n.LINK_STATUS))return t;if(n.isContextLost&&n.isContextLost())return n.deleteProgram(t),null;const o=n.getProgramInfoLog(t)||"",l=r&&!n.getShaderParameter(r,n.COMPILE_STATUS)?"VS: "+n.getShaderInfoLog(r)+`
`:"";if(l&&Cn){for(const[s,u]of Cn)if(u===r){Cn.delete(s),n.deleteShader(u);break}}const f=i&&!n.getShaderParameter(i,n.COMPILE_STATUS)?"FS: "+n.getShaderInfoLog(i)+`
`:"";throw n.deleteProgram(t),new Error(`${a}: ${l}${f}${o||"link failed"}`)}finally{e.done=!0,i&&n.deleteShader(i)}}function un(e,t=n){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function nw(){if(fs(),Yf(),n&&!(n.isContextLost&&n.isContextLost())){for(const e of Et)un(e,n);for(const e of zr)un(e,n);for(const e of[on,ln,Lr,Pr])un(e,n);ue&&ue.pending&&(un(ue.pending,n),ue.pending=null),jf(Ya,n)}Et=new Array(gi).fill(null),zr=new Array(Pn+1).fill(null),on=null,ln=null,Lr=null,Pr=null,Kt=[];for(let e=0;e<ae.length;e++){const t=ae[e];if(!(!t||t.closed||t.wid===Z)){if(yu(t.prewarmTimer,t.prewarmIsIdle),Ru(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])un(r,t.gl);for(const r of t.pendingPostProgs||[])un(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])un(r,t.gl);t.veil&&t.veil.pending&&(un(t.veil.pending,t.gl),t.veil.pending=null),jf(t.pendingFences,t.gl),Tu(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(gi).fill(null),t.pendingPostProgs=new Array(Pn+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function yu(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function Tu(e=Nn,t=n){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===Nn&&(Nn=null)}}function fs(){yu(Yi,qa),Yi=0,qa=!1,De&&De.drawFence&&zn(De.drawFence,!0),De=null,Be=null,er=0,ji=!1,Wa=!1,Tu(Nn,n)}function Ru(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function Yf(){Ru(Wt,Z===0?null:ae[Z]?.win),Wt=0}function jf(e,t=n){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const i=e[r];if(i){if(i.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(i.sync)}catch{}i.sync=null,i.signaled=!0}}e.length=0}}function sp(){gr=null,sn++,Z===0&&(hr(Ke),Ke=void 0,k0()),Cn=null,fs(),Yf(),jf(Ya,n),dr=0,Xo=0,$i=!1,kt=!1,fn=-1,Qi=0,Kt=[],Et=new Array(gi).fill(null),zr=new Array(Pn+1).fill(null),on=null,ln=null,Lr=null,Pr=null}const Yo=e=>e>=0&&e<=11||e===16,fp=e=>e===Af||e===Ga||e===Mf;function Au(e){const t=c[e+23];if(t>0)return 6;if(t<-.5)return Af;const r=c[e+11];return r>.106?Ga:r<=.104?Mf:Af}const l_=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:Ga},{type:"kind",idx:Mf},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],s_=[11,8,6,Mf,Ga,"post5","post6","ad","peak",5],f_=e=>{const t=s_.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?s_.length:t},cp=l_.slice().sort((e,t)=>f_(e)-f_(t)),c_=3,iw=4,aw=8,ow=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,Za=80,up=12,dp=8,lw=48,jo=12,u_=200,d_=20,p_=100,pp=2e4,$f=5e3,m_=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,sw=400,fw="invar-cold-first-draw",cw=[0,1,2,3,4,5,6,7,8,9,10,11,16,Af,Ga,Mf,nn],uw=rw.slice(16);function ra(){return Jl||(Jl=Eu(n.VERTEX_SHADER,tw)),Jl}function dw(e){const t=Qv(e);return t===null?_i:(Cn||(Cn=new Map),Cn.has(t)||Cn.set(t,Eu(n.VERTEX_SHADER,Jv(t))),Cn.get(t))}function mp(e){const t=e>Xa?eu[e-Xa-1]:e===Cd?1:e===Xa?16:e===nn?-1:e,r=e>nn,i=Zv(t,r,Z===0&&!!Ke),a=ir(dw(t),i,"kind "+t+(r?" short clip":""));return a.idx=e,a.kind=t,a}function hp(e){const t=ir(ra(),`#version 300 es
#define POST_MODE ${e}
`+uw,"post "+e);return t.postMode=e,t}function pw(e){const t=Vo(e);if(!t)return null;const r={};for(const i of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_gamut","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[i]=n.getUniformLocation(t,i);return Lt(t),ut=t,r.u_atlas&&n.uniform1i(r.u_atlas,0),r.u_img&&n.uniform1i(r.u_img,1),r.u_img_mips&&n.uniform1i(r.u_img_mips,1),r.u_bd&&n.uniform1i(r.u_bd,2),r.u_ad&&n.uniform1i(r.u_ad,4),r.u_veil&&n.uniform1i(r.u_veil,5),{p:t,u:r,gen:gt-1,adCurSent:-1}}function mw(e){const t=Vo(e);if(!t)return null;const r={};for(const i of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[i]=n.getUniformLocation(t,i);return Lt(t),ut=t,r.u_src&&n.uniform1i(r.u_src,0),r.u_lv1&&n.uniform1i(r.u_lv1,1),r.u_lv2&&n.uniform1i(r.u_lv2,2),r.u_lv3&&n.uniform1i(r.u_lv3,3),{p:t,u:r}}const gp=e=>e>=0&&(Yo(e)||fp(e))?e:nn;function Mu(e,t=!1){let r=Ft[e];if(r)return r;const i=Et[e]||mp(e);return Et[e]=null,i.prepared?(r=i.prepared,i.done=!0):r=pw(i),r&&t?(i.prepared=r,i.fs=null,i.done=!1,Et[e]=i):r&&(Ft[e]=r),r}function _p(e){let t=Hi[e];if(t)return t;const r=zr[e]||hp(e);return zr[e]=null,t=mw(r),t&&(Hi[e]=t),t}function h_(){if(za)return!0;const e=on||ir(_i,ip,"flat");on=null;const t=Vo(e);return t?(za=t,Sf=n.getUniformLocation(t,"u_vp"),!0):!1}function g_(){if(Ki)return!0;const e=ln||ir(_i,ap,"rect");ln=null;const t=Vo(e);return t?(Ki=t,Ff=n.getUniformLocation(t,"u_vp"),kf=n.getUniformLocation(t,"u_scale"),Df=n.getUniformLocation(t,"u_top"),Lf=n.getUniformLocation(t,"u_blur_layer"),!0):!1}function __(){if(Ri)return!0;const e=Lr||ir(ra(),lp,"adaptive");Lr=null;const t=Vo(e);if(!t)return!1;Ri=t,mn={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])mn[r]=n.getUniformLocation(t,r);return!0}function x_(){if(Ai)return!0;const e=Pr||ir(ra(),op,"ad_peak");Pr=null;const t=Vo(e);if(!t)return!1;Ai=t,fa={};for(const r of["u_bd","u_map","u_uvc","u_box"])fa[r]=n.getUniformLocation(t,r);return!0}function hw(e,t,r,i){if(t!==6||i)return 0;const a=Math.max(c[e+8],c[e+9],c[e+10])-Math.min(c[e+8],c[e+9],c[e+10]);let o=Math.min(Math.max((c[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((c[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let f=Math.min(Math.max((a-.08)/.08,0),1);f=f*f*(3-2*f);let s=Math.min(Math.max((c[e+11]-.72)/.08,0),1);s=1-s*s*(3-2*s);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const p=Math.min(c[e+2],c[e+3]);let g=Math.min(Math.max((p-16)/12,0),1);g=g*g*(3-2*g);let m=Math.min(Math.max((p-44)/18,0),1);return m=m*m*(3-2*m),(.68+.18*m)*u*d*g*o*Math.max(l,f*s)}function cs(e,t,r){let i=0;for(r&&e>=2.4&&(i=1);i<t&&e/(1<<i+1)>=2;)i++;const a=e/(1<<i),o=i>0?.75*(1-Math.pow(.25,i))/3+1/6:0;return{k:i,sg:Math.sqrt(Math.max(a*a-o,0))}}function xp(e,t,r){const i=Math.max(e,1);if(r===3&&t===2){const a=Math.pow(i,.3333333333333333);return Math.min(Math.pow(i,2/3),Math.max(a*1.35,i*.1015625))}return Math.pow(i,t/r)}function Su(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function gw(e,t,r){if(t<=0)return r;if(c[e+53]!==0){const i=Su(t,c[e+53]);i>0&&(r[1]=Math.min(r[1],Math.max(r[1]-i,c[e+17])))}if(c[e+55]!==0){const i=Su(t,c[e+55]);i>0&&(r[3]=Math.max(r[3],Math.min(r[3]+i,c[e+19])))}if(c[e+57]!==0){const i=Su(t,c[e+57]);i>0&&(r[0]=Math.min(r[0],Math.max(r[0]-i,c[e+16])))}if(c[e+59]!==0){const i=Su(t,c[e+59]);i>0&&(r[2]=Math.max(r[2],Math.min(r[2]+i,c[e+18])))}return r}function b_(e,t,r){const i=t===5&&c[e+7]<0,a=t===5&&c[e+22]<-.5,o=t===6&&c[e+7]<0?0:Math.abs(c[e+7]),l=t===6&&c[e+7]>=-.001&&c[e+7]<=.1&&c[e+11]<.12,f=l&&c[e+11]>.01&&o<.1?1.2:o;let s=hw(e,t,f,l),u=s>.005,d=u?14:0,p=Math.min(Math.max((f-1.5)/1.5,0),1);p=p*p*(3-2*p);const g=Math.min(s/.1,1),m=f*(1-g*(1-p))*r;let h=0;for(m>=2.4&&(h=1);h<3&&m/(1<<h+1)>=2;)h++;u&&h===0&&r>=2&&(h=1),a&&(m>=2.5&&h<2?h=2:h===0&&m>.5&&(h=1)),h>=3&&(u=!1,s=0,d=0);const _=m/(1<<h),v=h>0?.75*(1-Math.pow(.25,h))/3+1/6:0,b=Math.sqrt(Math.max(_*_-v,0));return{isContained:i,isProgressive:a,isClearLiq:l,blur:f,dualW:s,isDual:u,dualWsp:d,sp:m,k:h,sg:b}}function bp(e,t){return e===11&&c[t+23]===0?1:e===0&&c[t+23]===0&&c[t+22]===0?16:gp(e)}function Qf(e,t){if(c[e+44]!==0||c[e+45]!==0||c[e+46]!==0||c[e+47]!==0)return!1;if(c[e+24]===0&&c[e+25]===0&&c[e+26]===0&&c[e+27]===0)return!0;const r=c[e+5],i=r===0||r===16;if(!i&&r!==1&&r!==11||c[e+20]!==0||c[e+23]!==0||r===0&&c[e+22]!==0||c[e+32]!==0||c[e+35]!==0||!(t>=.25&&t<=16))return!1;const a=c[e],o=c[e+1],l=c[e+2],f=c[e+3],s=c[e+60],u=c[e+61],d=c[e+62],p=c[e+63];if(!(l>0&&f>0&&s<d&&u<p&&a>=-32768&&o>=-32768&&a+l<=32768&&o+f<=32768&&s>=-32768&&u>=-32768&&d<=32768&&p<=32768))return!1;const g=(i?1:0)+.5/t+.125,m=a-s-g,h=o-u-g,_=d-(a+l)-g,v=p-(o+f)-g,b=1+2/t;for(let w=0;w<4;w++){const y=c[e+24+w];if(y===0)continue;const E=1.25*y;if(!(E>0&&E<=32768&&c[e+28+w]===1))return!1;const A=w===0||w===3?m:_,R=w<2?h:v;if(A>E||R>E)continue;const M=Math.max(E-A,0),F=Math.max(E-R,0);if(!(E>b&&M*M+F*F<(E-b)*(E-b)))return!1}return!0}function _w(e,t){if(Vl[e]===void 0||c[t+44]!==0||c[t+45]!==0||c[t+46]!==0||c[t+47]!==0)return!1;const r=t+(a_(e)?28:24);return c[r]===0&&c[r+1]===0&&c[r+2]===0&&c[r+3]===0}function $o(e,t,r){if(t===void 0)return e;const i=Et[e];return Ft[e]||i&&(!Ft[t]||r.includes(i))?e:t}function v_(e,t){const r=t<0,i=r?-t:t;if(r?Hi[i]:Ft[i])return!1;const a=r?zr:Et,o=a[i]||(a[i]=r?hp(i):mp(i));return e.push(o),!0}function w_(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==nn)}function Fu(e,t){if(t&&e.some(w_))return;const r=e.links;for(;r.length&&!(v_(e,r.shift())&&t););r.length||(e.links=null)}function vp(e,t,r=!1){if(e<=0)return[];if(Zl&&Ki&&za&&(!ue.pending||ue.prog))return fn=Vr,Qi=t,Kt=[],Kt;if(fn===Vr&&Qi===t){if(Kt.length){let E=0;for(let A=0;A<Kt.length;A++){const R=Kt[A];R&&!R.done&&(Kt[E++]=R)}Kt.length=E}return!ue.prog&&ue.pending&&!ue.pending.done&&!Kt.includes(ue.pending)&&Kt.push(ue.pending),Kt.links&&Fu(Kt,r),Kt}const i=[];!ue.prog&&ue.pending&&!ue.pending.done&&i.push(ue.pending);let a=!1,o=!1,l=0,f=0,s=!1,u=!1,d=!1,p=!1;const g=E=>{E&&!E.done&&i.push(E)},m=[];let h=0;const _=(E,A=-1)=>{if(Ft[E])return;const R=1<<E;l&R||(l|=R,m.push(E)),!(h&R)&&(A<0||!_w(E,A))&&(h|=R)},v=E=>{E>=0&&Ft[E]||(r?(i.links||=[]).push(E):v_(i,E))},b=E=>{if(Hi[E])return;const A=1<<E;f&A||(f|=A,v(-E))},w=E=>{Ri||(Lr||(Lr=ir(ra(),lp,"adaptive")),d||(d=!0,g(Lr))),E&&!Ai&&(Pr||(Pr=ir(ra(),op,"ad_peak")),p||(p=!0,g(Pr)))},y=x.env("INVAR_BLUR_FUSED")!=="0"&&!(Ke&&Z===0);for(let E=0;E<e;E++){const A=E*P,R=Math.round(c[A+5]);if(R===12)continue;if(R===14){const F=Math.abs(c[A+7]);if(F>0){const{k:S,sg:k}=cs(F*t,3,!1);S>=1&&b(1),k>.3&&b(2)}continue}const M=c[A+20]|0;if(R===8){_(8);const F=c[A+7]*t;if(F>.25){const{k,sg:C}=cs(F,2,!0);k>=1&&b(1),C>.3&&b(2)}const S=Yp(E,e);for(let k=E+1;k<=E+S;k++){const C=Math.round(c[k*P+5]);C===5||C===6||C===8||C===9||C===12||C===14||C===15||(c[k*P+20]|0)<0||_(Yo(C)?C:nn)}E+=S}else if(R===15)_(4);else if(M<0){if(R===6?_(Au(A),A):_(gp(R)),R===5||R===6){const F=b_(A,R,t);if(F.isDual){b(1);const S=(F.dualWsp>0?F.dualWsp:14)*t/8,k=.75*(1-1/64)/3+1/6,C=Math.sqrt(Math.max(S*S-k,0));F.k===1&&C>=oc&&y&&b(8),C>.3&&b(6),F.sg>(F.k>0?.55:.3)&&b(2),b(5)}else if(F.isProgressive){(c[A+4]!==0||c[A+24]>0||c[A+25]>0||c[A+26]>0||c[A+27]>0||c[A+44]>0||c[A+45]>0||c[A+46]>0||c[A+47]>0)&&b(3);let S=0;for(let k=1;k<=F.k;k++){b(1);const C=xp(F.sp,k,F.k),H=S+.75*(1<<2*k-2),L=Math.max(C*C-H,0),I=Math.sqrt(L)/(1<<k);I>.3&&(y&&I<=Up&&b(7),(!y||I>Np)&&b(2)),S=Math.max(H,C*C)}b(4)}else{const S=F.isContained&&(c[A+4]!==0||c[A+24]>0||c[A+25]>0||c[A+26]>0||c[A+27]>0||c[A+44]>0||c[A+45]>0||c[A+46]>0||c[A+47]>0);S&&b(3),F.k>=2&&!S&&F.sg>.3&&(F.k>=3||F.sg>=oc)&&y?(b(8),F.k>=3&&b(1)):F.k>=1&&b(1),F.sg>.3&&b(2)}if(_r>0&&R===6&&c[A+14]<-.5&&!(c[A+7]<=.1&&c[A+11]<.12)){const S=.2126*c[A+8]+.7152*c[A+9]+.0722*c[A+10];w(c[A+11]>=.05&&S<.35)}}}else if(R===6)_(nn);else if(M===0&&R===0&&xc(E))!Ki&&!s&&(s=!0,ln||(ln=ir(_i,ap,"rect")),g(ln));else{const F=M===0?bp(R,A):gp(R);M===0&&F===16&&Qf(A,t)?a=!0:M===0&&F===1&&Qf(A,t)?o=!0:_(F,M===0&&F!==Ga?A:-1),M===0&&R===0&&!za&&!u&&(u=!0,on||(on=ir(_i,ip,"flat")),g(on))}}for(const E of m)v(h&1<<E?E:$o(E,Vl[E],i));if(a&&!(l&65536)&&v($o(16,Xa,i)),o&&!(l&2)&&v($o(1,Cd,i)),i.links&&Fu(i,!0),!Zl){let E=!Ri||!Ai;if(!E){for(const A of cw)if(!Ft[A]){E=!0;break}}if(!E){for(let A=1;A<=Pn;A++)if(!Hi[A]){E=!0;break}}E||(Zl=!0)}return fn=Vr,Qi=t,Kt=i,i}const wp=e=>!!(e&&typeof e.COMPLETION_STATUS_KHR=="number"),ar=()=>wp(Ql),us=()=>!!(n&&typeof n.fenceSync=="function"&&typeof n.getSyncParameter=="function"&&n.SYNC_GPU_COMMANDS_COMPLETE===37143&&n.SYNC_STATUS===37140&&n.UNSIGNALED===37144&&n.SIGNALED===37145);function Qo(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return n.flush(),Ya.push(e),e}catch{}return zn(e,!0),e}function zn(e,t){if(e.sync){try{n.deleteSync(e.sync)}catch{}e.sync=null;const r=Ya.indexOf(e);r>=0&&Ya.splice(r,1)}e.signaled=!0,e.failed=t}function Jo(e){if(!e||e.signaled)return!0;let t;try{t=n.getSyncParameter(e.sync,n.SYNC_STATUS)}catch{}return t===n.UNSIGNALED?!1:(zn(e,t!==n.SIGNALED),!0)}function ku(e){if(ar()||!us()||!e||!e.length)return;let t=null;for(let i=0;i<e.length;i++){const a=e[i];a&&!a.done&&!a.fence&&(t||(t=[]),t.push(a))}if(!t)return;const r=Qo();for(let i=0;i<t.length;i++)t[i].fence=r}function Ep(e){return!e||e.done?!0:(e.ready=ar()?!!n.getProgramParameter(e.p,Ql.COMPLETION_STATUS_KHR):Jo(e.fence),e.ready)}let yp=!1,Du=null;function E_(){!yp||Z!==0||(yp=!1,Du&&zn(Du,!1),Du=ar()&&us()&&Jf()?Qo():null)}function Tp(e){return Ep(e)?!e||e.done||Z!==0||Jo(Du):!1}function Rp(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(Z===0&&(yp=!0),r.idx!==void 0?Mu(r.idx):r.postMode!==void 0?_p(r.postMode):r.label==="rect"?g_():r.label==="flat"?h_():r.label==="adaptive"?__():r.label==="ad_peak"?x_():r.label==="veil"&&K_())}}function Ap(){return!!((ar()||us()&&typeof requestIdleCallback=="function")&&Ze<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function y_(e){return e===0&&Be.nonKhrEligible&&Be.items===cp&&!Ke}function Jf(){return!!((ar()||us())&&Ze<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!xr&&Fn===null)}function T_(){return!ar()&&us()&&Jf()&&typeof n.flush=="function"&&typeof n.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!n.isContextLost()}function R_(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function xw(){if(!T_())return null;try{const e=x.renderInfo();if(typeof e=="string"&&m_.test(e))return R_();Z===0&&Be&&typeof e=="string"&&ow.test(e)&&(Be.nonKhrEligible=!0)}catch{}return null}function ds(){return document.hidden||Kd||Hd||window.closed}function hr(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function bw(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},i=()=>{e.turn===r&&(e.unlocked=!0,hr(e))};try{const a=globalThis.navigator?.locks;return a?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||i()},$f),a.request(fw,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return i();if(ds()||t.done||Dn()?.isContextLost()){hr(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(i,$f)}catch{return i()}return new Promise(f=>{r.release=f})}).catch(i),!1):(i(),!0)}catch{return i(),!0}}function vw(e,t){const r=e.find(w_);if(!r)return!1;if(!bw(t,r))return!0;const i=r.postMode!==void 0,a=!i&&!r.prepared&&(fp(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=i?_p(r.postMode):Mu(r.idx,a);if(n.isContextLost())return!1;try{if(o&&Vi&&$l&&Me&&A_(r,o,i,a)&&!n.isContextLost()){const l=Qo();if(!l.failed)return l.draw=!0,l.vertexOnly=a,t.fence=l,t.started=performance.now(),!0}}catch{}return Ke=null,!1}finally{t.fence||hr(t)}}function A_(e,t,r,i,a=!1){let o,l=!0;try{if(n.activeTexture(n.TEXTURE0),a&&!r){if(Nn||(Nn=Wu(n.RGBA8,1,1,!0)),o=Nn,!o)return!1;l=!1,n.bindFramebuffer(n.FRAMEBUFFER,o.fb)}else if(o=Wu(r?n.RGB10_A2:n.RGBA8,1,1,!0),!o)return!1;n.bindTexture(n.TEXTURE_2D,Me),n.bindTexture(n.TEXTURE_2D_ARRAY,kr);for(let u=1;u<=5;u++)n.activeTexture(n.TEXTURE0+u),n.bindTexture(n.TEXTURE_2D,Me);if(n.bindVertexArray(Vi),n.disable(n.SCISSOR_TEST),r){n.disable(n.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),Qe({t:Me,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}n.enable(n.BLEND),n.viewport(0,0,1,1);const f=new Float32Array(P);f.set([0,0,1,1,0,fp(e.kind)?6:e.kind,0,1,1,1,1,1]),f.set([0,0,1,1],16),ut!==t.p&&(Lt(t.p),ut=t.p),B_(f);const s=t.u;n.uniform2f(s.u_vp,1,1),n.uniform1f(s.u_scale,1),n.uniform1f(s.u_top,1);try{i&&n.enable(n.RASTERIZER_DISCARD),n.drawArraysInstanced(n.TRIANGLES,0,6,1)}finally{i&&n.disable(n.RASTERIZER_DISCARD),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Un||Me)}return!0}finally{o&&l&&(n.deleteFramebuffer(o.fb),n.deleteTexture(o.t)),sc(),n.bindTexture(n.TEXTURE_2D,null),Si()}}function Zo(){return kt=!0,dt=!0,M_(Z,sn),!1}function M_(e,t){if(K||Wt)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:a=>ae[e]&&!ae[e].closed&&typeof ae[e].win.requestAnimationFrame=="function"?ae[e].win.requestAnimationFrame(a):0;if(!r)return;const i=r(()=>{let a=!1;he(e,()=>{if(!(K||sn!==t||Wt!==i)){if(Wt=0,!n||!gn||n.isContextLost&&n.isContextLost()){e===0&&hr(Ke),dr=0,Xo=0,$i=!1,kt=!1,a=!0;return}rh(!0)&&Fp(),!Wt&&!kt&&(a=!0)}}),a&&Ui()});Wt=i}function Vt(e,t,r){if(Yi)return;const i=a=>{he(e,()=>{sn===t&&(Yi=0,qa=!1,ww(e,t,a))})};r>0?typeof setTimeout=="function"&&(qa=!1,Yi=setTimeout(i,r)):typeof requestIdleCallback=="function"?(qa=!0,Yi=requestIdleCallback(i,{timeout:lw})):typeof setTimeout=="function"&&(qa=!1,Yi=setTimeout(i,jo))}function Wn(){Be&&(Be.nonKhrEligible=!1),De&&De.drawFence&&zn(De.drawFence,!0),De=null,er=0,Tu(Nn,n),Ui(!0)}function Mp(){for(const e of eu)if(Ft[Vl[e]]&&!Ft[e]&&!Et[e])return e;return-1}function Sp(e,t){return Be.cursor<t||e&&Mp()>=0}function Lu(){Tu(Nn,n),Wa=!1}function ww(e,t,r){if(K||!n||!Be||sn!==t||!Ap()||n.isContextLost&&n.isContextLost()){fs();return}const i=!ar();if(i){if(!y_(e)){Wn();return}if(Wt||kt){Wa=!1;return}}else if(Wt){Vt(e,t,dp);return}const a=i?Math.min(Be.items.length,c_):Be.items.length;if(De&&De.phase!=="draw"){if(De.phase==="drawWait"){const d=De.drawFence;let p=!1;try{p=Jo(d)}catch{Wn(),fs();return}if(!d||d.failed){Wn();return}if(!p){if(++er>=p_){Wn();return}Vt(e,t,er>=d_?u_:jo);return}De=null,er=0,Sp(i,a)?(ji=typeof requestIdleCallback=="function",Vt(e,t,up)):Lu(),Ui(!0);return}const u=De.type==="kind"?Et[De.idx]:De.type==="post"?zr[De.mode]:De.peak?Pr:Lr;if(u&&u===De.pend&&!u.done){let d=!1;try{d=Ep(u)}catch{Wn(),fs();return}if(i&&(!u.fence||u.fence.failed)){Wn();return}if(!d){if(++er>=p_){i&&Wn();return}Vt(e,t,er>=d_?u_:jo);return}if(i&&De.type==="kind"&&!Ft[De.idx]){De.phase="draw",er=0,ji=typeof requestIdleCallback=="function",Vt(e,t,0);return}}else if(i&&De.pend?.fence?.failed){Wn();return}De=null,er=0,Sp(i,a)?(ji=typeof requestIdleCallback=="function",Vt(e,t,up)):i&&Lu(),Ui(!0);return}if(ji&&(ji=!1,typeof requestIdleCallback=="function")){Vt(e,t,0);return}const o=u=>{if((Be.retries=(Be.retries||0)+1)>=aw){Wa=!1,Be.retries=0;return}Vt(e,t,u)};if(i){if(!r||typeof r.timeRemaining!="function"){Vt(e,t,0);return}if(ds()||r.didTimeout||r.timeRemaining()<iw){o(Za);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!i&&!Be.checked){try{if(m_.test(x.renderInfo()))return}catch{return}Be.checked=!0}if(wt.size||l<Be.wheelUntil){i?o(Za):Vt(e,t,Za);return}const f=l-Uf;if(i&&f<Za){o(Math.ceil(Za-Math.max(0,f)));return}if(!i&&f>0&&f<dp){Vt(e,t,Math.ceil(dp-f));return}if(i&&De&&De.phase==="draw"){if(xr){o(Za);return}const{idx:u,pend:d}=De;if(Ft[u]||!Et[u]||Et[u]!==d){De=null,er=0,Sp(i,a)?(ji=typeof requestIdleCallback=="function",Vt(e,t,up)):Lu(),Ui(!0);return}try{const p=Mu(u);if(!n||n.isContextLost()){Wn();return}if(p&&Vi&&$l&&Me&&A_(d,p,!1,!1,!0)&&!n.isContextLost()){const g=Qo();if(!g.failed&&g.sync){De.phase="drawWait",De.drawFence=g,er=0,Be.retries=0,Vt(e,t,jo);return}}}catch{}Wn();return}const s=()=>{if(!i&&typeof n.flush=="function")try{n.flush()}catch{}};for(;;){const u=Be.cursor<a?-1:i?Mp():-1;if(Be.cursor>=a&&u<0)break;const d=u>=0?{type:"kind",idx:u}:Be.items[Be.cursor++];if(d.type==="kind"){let p=d.idx;if(u<0&&p===16&&(!Ft[Xa]||Ft[0]||Et[0]||Ft[16]||Et[16])&&(p=0),Ft[p]||Et[p])continue;const g=mp(p);if(Et[p]=g,i){if(ku([g]),!g.fence||g.fence.failed||!g.fence.sync){Wn();return}Be.retries=0}else s();De={type:"kind",idx:p,pend:g},er=0,Vt(e,t,jo);return}else if(d.type==="post"){if(Hi[d.mode]||zr[d.mode])continue;const p=hp(d.mode);zr[d.mode]=p,s(),De={type:"post",mode:d.mode,pend:p},er=0,Vt(e,t,jo);return}else{if(d.peak?Ai||Pr:Ri||Lr)continue;const p=d.peak?Pr=ir(ra(),op,"ad_peak"):Lr=ir(ra(),lp,"adaptive");s(),De={type:"ad",peak:d.peak,pend:p},er=0,Vt(e,t,jo);return}}i&&Lu()}function Fp(){K||!zo||!Be||Wa||!Ap()||!ar()&&(!y_(Z)||Wt||kt||Be.cursor>=c_&&!De&&Mp()<0)||(Wa=!0,Vt(Z,sn,Za))}let Nr=null;function kp(e){Nr&&Nr.u.u_img_mips&&n.uniform1i(Nr.u.u_img_mips,e>0?e:1)}function el(e,t){let r=Math.max(e,t)|0,i=1;for(;r>1&&i<16;)r>>=1,i++;return i}function Pu(){return ze&&et&&Le&&et===Le[0].fb?le[1]:0}function S_(){return et!=null&&(Ir.includes(et)||Le&&et===Le[0].fb)?1:0}function ps(e){const t=Mu(e);if(!t)return;Nr=t;const r=t.gen!==gt,i=!!t.u.u_ad_cur&&t.adCurSent!==_n;if(ut===t.p&&!r&&!i)return;if(ut!==t.p&&(ut=t.p,Lt(t.p)),!r){i&&(t.adCurSent=_n,n.uniform1i(t.u.u_ad_cur,_n));return}t.gen=gt;const a=t.u,o=Bn(),l=On(),f=xi();if(a.u_vp&&n.uniform2f(a.u_vp,to>0?to:o/f,ro>0?ro:l/f),a.u_origin&&n.uniform2f(a.u_origin,tl,rl),a.u_scale&&n.uniform1f(a.u_scale,f),a.u_blur_layer&&n.uniform1i(a.u_blur_layer,S_()),a.u_gamut){const s=Ye?1:0;n.uniform1f(a.u_gamut,s),t.gamutSent=s}a.u_top&&n.uniform1f(a.u_top,no>0?no:l-Pu()),a.u_map&&n.uniform4fv(a.u_map,Gt),a.u_uvc&&n.uniform4fv(a.u_uvc,xt),a.u_gb&&n.uniform4fv(a.u_gb,ic),a.u_shape&&n.uniform4fv(a.u_shape,Lp),a.u_rad&&n.uniform4fv(a.u_rad,Pp),a.u_n&&n.uniform1i(a.u_n,ac),a.u_through&&n.uniform1f(a.u_through,yi),a.u_glight&&n.uniform2f(a.u_glight,Math.cos(lr),Math.sin(lr)),a.u_ad_box&&n.uniform4fv(a.u_ad_box,Mi),a.u_ad_n&&n.uniform1i(a.u_ad_n,Rs),a.u_ad_cur&&(t.adCurSent=_n,n.uniform1i(a.u_ad_cur,_n))}let ms=0;function Dp(){K||ms||typeof setTimeout!="function"||(ms=setTimeout(()=>{ms=0,!K&&Vh()},s2))}function Zf(e,t,r=Ae,i=!0){bt(e);const a=e.createTexture();if(!a)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,a),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,r,r,Math.max(1,t));let o=e.isContextLost()===!0;for(let l=0;l<8&&!o;l++){const f=e.getError();if(typeof f!="number"||f===e.NO_ERROR)break;o=!0}return o?(e.deleteTexture(a),bt(e),i&&Dp(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),a)}function F_(e,t,r,i){const a=Cf?Ae:4096,o=Fd(a,r);let l=o;for(;l>0;){const f=Zf(e,t,l,!1);if(f)return l!==Ae&&(Ae=l,x.log("invar webgl2 atlas side="+l+" (desired="+a+" initial="+o+" max2d="+r+" max3d="+i+")")),f;if(e.isContextLost()===!0)break;l=kd(l,i)}return Dp(),null}function eo(){if(n=Bg(Q).getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!n)throw new Error("WebGL2 is required to run this application.");Xw(n),sp(),Ql=n.getExtension("KHR_parallel_shader_compile"),Be={items:l_,cursor:0,checked:!1,wheelUntil:0},Id=n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)|0||256;const e=n.getParameter(n.MAX_TEXTURE_SIZE)|0,t=n.MAX_3D_TEXTURE_SIZE?n.getParameter(n.MAX_3D_TEXTURE_SIZE)|0:0;aa=e||2048,Vp.delete(n);try{const r=t1();r&&Vp.set(n,r)}catch{}n.activeTexture(n.TEXTURE0),kr=Z===0&&_t===1?F_(n,_t,e,t):Zf(n,_t,Ae),Re=null,ot=null,lt=!1,Br=!1,Ft=new Array(gi).fill(null),Hi=new Array(Pn+1).fill(null),Zl=!1,za=null,Sf=null,fc=-1,cc=-1,Ki=null,Ff=kf=Df=Lf=null,Ri=null,Ai=null,Jl=null,Nd=null,Nr=null,Vd={},mn={},fa={},_i=Eu(n.VERTEX_SHADER,e_),ln=ir(_i,ap,"rect"),on=ir(_i,ip,"flat"),ue=Iu(),gt++,ut=null,Ms(),Pf=null,Vi=n.createVertexArray(),n.bindVertexArray(Vi),tu=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,tu),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,3,n.FLOAT,!1,12,0),n.vertexAttribDivisor(0,0),Un=null,jl=0,$l=U_(16,1),Me=n.createTexture(),n.bindTexture(n.TEXTURE_2D,Me),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,1,1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),ko=!1,Fo=!1,Ye=0,Xl()}let ye=null,na=0,ia=0,ht=null,yt=null,qn=0,Kn=0,tl=0,rl=0,to=0,ro=0,no=0;const Cu=4,k_=8,Ew=64;function yw(e,t){const r=Math.min(t-1,e+k_+1);for(let i=e+1;i<=r;i++){const a=Math.round(c[i*P+5]);if(a===15)return i>e+1;if(a!==0||c[i*P+20]!==0)return!1}return!1}function D_(e){if(!(c[e+18]<c[e+16]||c[e+19]<c[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(c[e+t]))return!1;for(let t=40;t<P;t++)if(c[e+t]!==0)return!1;return!0}function L_(e,t,r=!1){const i=Math.min(t-1,e+(r?Ew:k_)+1);for(let a=e+1;a<=i;a++){const o=a*P,l=Math.round(c[o+5]);if(l===15){if(r){for(let s=40;s<60;s++)if(c[o+s]!==0)return-1}return a}if(!(l===0||l===2||r&&(l===1||l===3||l===11||l===16))||c[o+20]!==0)return-1}return-1}let dn=[null,null,null,null],Ir=[null,null,null,null],ec=0,tc=0,Le=null,Hn=0,Vn=0,gr=null;function P_(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const i=r*P;if(c[i+5]!==0&&c[i+5]!==2||c[i+23]!==0||c[i+32]!==0||c[i+35]!==0)return null}return new Uint32Array(c.buffer,c.byteOffset+(e+1)*P*4,(t-e-1)*P)}function C_(e,t,r,i,a){const o=r/a,l=i/a,f=Math.fround(a);if(e.length!==t.length||t.length%P!==0)return!1;const s=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let p=0;p<t.length;p+=P){const g=u[p+60]!==0||u[p+61]!==0||u[p+62]!==0||u[p+63]!==0,m=s[p+60]!==0||s[p+61]!==0||s[p+62]!==0||s[p+63]!==0,h=u[p+44]!==0||u[p+45]!==0||u[p+46]!==0||u[p+47]!==0,_=s[p+44]!==0||s[p+45]!==0||s[p+46]!==0||s[p+47]!==0;if(g!==m||h!==_)return!1;for(let v=0;v<P;v++){const b=s[p+v],w=u[p+v];if(Number.isNaN(b)||Number.isNaN(w))return!1;if(v===0){if(!(Math.abs(w-(b+o))<=d))return!1}else if(v===1){if(!(Math.abs(w-(b+l))<=d))return!1}else if(v>=16&&v<=19){const y=v&1?l:o;if(Math.abs(b)>=1e8){if(t[p+v]!==e[p+v])return!1}else{if(!(Math.abs(w-(b+y))<=d))return!1;const E=v&1?i:r,A=b*a,R=w*a,M=v<18,F=M?Math.ceil:Math.floor;if(F(R-.5)-F(A-.5)!==E)return!1;const S=Math.round(A-.5);if(Math.abs(A-(S+.5))<.001||Math.abs(R-(Math.floor(R)+.5))<.001)for(let k=-1;k<=1;k++){const C=Math.fround((S+k+.5)/f),H=Math.fround((S+E+k+.5)/f);if((M?C>=b:C<=b)!=(M?H>=w:H<=w))return!1}}}else if(v>=40&&v<=43){const y=v&1?l:o;if(h){if(Math.abs(b)>=1e8){if(t[p+v]!==e[p+v])return!1}else if(!(Math.abs(w-(b+y))<=d))return!1}else if(t[p+v]!==e[p+v]&&!(Math.abs(w-(b+y))<=d))return!1}else if(v>=60&&v<=63){if(g){const y=v&1?l:o;if(Math.abs(b)>=1e8){if(t[p+v]!==e[p+v])return!1}else if(!(Math.abs(w-(b+y))<=d))return!1}}else if(v===33||v===34){const y=v===33?o:l;if(t[p+v]!==e[p+v]&&!(Math.abs(w-(b+y))<=d))return!1}else if(v===52||v===54||v===56||v===58){const y=v===56||v===58?o:l;if(u[p+v+1]!==0||s[p+v+1]!==0){if(!(Math.abs(w-(b+y))<=d))return!1}else if(t[p+v]!==e[p+v])return!1}else if(t[p+v]!==e[p+v])return!1}}return!0}function Tw(e,t,r,i){const a=gr;if(!a||a.gamutP3!==(Ye?1:0)||a.tw!==t||a.th!==r||a.sc!==i||a.sigma!==e.sigma||a.w!==e.w||a.h!==e.h||a.blPyW!==Hn||a.blPyH!==Vn||!Le?.[a.k]?.t||a.k!==cs(e.sigma*i,3,!1).k||a.bits.length!==e.bits.length)return!1;if(a.px0===e.px0&&a.py0===e.py0&&a.pb0===e.pb0){for(let s=0;s<a.bits.length;s++)if(a.bits[s]!==e.bits[s])return!1;return!uc()}if(x.env("INVAR_BLUR_SHIFT")==="0"||!(i>0))return!1;const o=e.px0-a.px0,l=e.py0-a.py0;return e.pb0-a.pb0!==-l?!1:C_(a.bits,e.bits,o,l,i)&&!uc()}let aa=2048;function U_(e,t){const r=n.createTexture();return n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA32F,e,t),r}const N_=new WeakMap;function Lt(e){n.useProgram(e),Pf=e}function I_(e){const t=Pf;if(!t)return;let r=N_.get(t);if(!r){const i=n.getUniformLocation(t,"u_inst");i&&n.uniform1i(i,6),r={loc:n.getUniformLocation(t,"u_base_inst"),sent:-1},N_.set(t,r)}r.loc&&r.sent!==e&&(n.uniform1i(r.loc,e),r.sent=e)}function B_(e){n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,$l),n.texSubImage2D(n.TEXTURE_2D,0,0,0,16,1,n.RGBA,n.FLOAT,e,0),I_(0)}const nt=new Float32Array(P);function rc(e,t){if(!(Le&&Hn>=e&&Vn>=t)){if(gr=null,Le&&n)for(const r of Le)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);Hn=Math.min(Math.max(Bn(),e),Math.ceil(Math.max(e,Hn)/256)*256),Vn=Math.min(Math.max(On(),t),Math.ceil(Math.max(t,Vn)/256)*256),Le=[];for(let r=0;r<4;r++)Le.push(Yn(n.RGBA8,Hn+(1<<r)-1>>r,Vn+(1<<r)-1>>r));Le.push(Yn(n.RGBA8,Hn,Vn));for(let r=1;r<4;r++)Le.push(Yn(n.RGBA8,Le[r].w,Le[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function O_(e){return e>0?Le[4+e]:Le[4]}function Rw(e,t,r){if(ec!==t||tc!==r){if(n)for(let i=0;i<Cu;i++)dn[i]&&(n.deleteTexture(dn[i]),dn[i]=null),Ir[i]&&(n.deleteFramebuffer(Ir[i]),Ir[i]=null);else dn=[null,null,null,null],Ir=[null,null,null,null];ec=t,tc=r}if(!dn[e]){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const a=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),dn[e]=i,Ir[e]=a}}let Tt=Ud(),hs=0,pn=new Int32Array(256),Pt=new Int32Array(64);const oa=[0,0,0,0];let la=0,sa=0,gs=0;const G_=new Float32Array(32),X_=new Float32Array(32),Aw=new Float32Array(36),nc=new Float32Array(36);let io=0;const Gt=new Float32Array(4),xt=new Float32Array(4),ic=new Float32Array(4),Lp=new Float32Array(32),Pp=new Float32Array(32);let ac=0,yi=0,Uu=!1;function Yn(e,t,r){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const a=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),{t:i,fb:a,w:Math.max(1,t),h:Math.max(1,r),format:e}}const Cp=180,oc=1.5,Up=3.5,z_=32768,Np=1.45,Rt=16,Nu=32,Mw=.42,Sw=64,Ti=32,W_=.09,q_=.5;function Ip(){const e=[];for(let t=0;t<Rt;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let Ri=null,mn={},Ai=null,fa={},ca=[null,null],ua=[null,null],da=null,nl=null,il=0,Ve=Ip(),_s=0,hn=0,pa=!1,ao=0,xs=0,_r=1,bs=0,vs=!1,ws=!1;function Iu(){const e=[];for(let t=0;t<Ti;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ue=Iu();function Fw(){for(const e of ue.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function kw(){if(!ue.tex[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Ti,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),ue.tex[e]=t,ue.fb[e]=r}ue.cur=0}}function K_(){if(ue.prog)return;const e=ue.pending;ue.pending=null;const t=Vo(e||ir(ra(),o_,"veil"));if(t){ue.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ue.U[r]=n.getUniformLocation(t,r)}}function Bp(e,t){if(_r<0)return;if(_r===0){for(let i=0;i<e;i++){const a=i*P;if(c[a+23]>=0)continue;const o=Math.round(c[a+5]);if(o!==2&&o!==7||!(c[a+6]>0))continue;const l=ue.slots.findIndex(f=>f.who===c[a+6]);l>=0&&(c[a+6]=-(l+1),$t=-1)}return}let r=!1;for(let i=0;i<e;i++){const a=i*P;if(c[a+23]>=0)continue;const o=Math.round(c[a+5]);if(o!==2&&o!==7||c[a+6]===0)continue;if(c[a+6]<0){const s=Math.round(-c[a+6])-1;s>=0&&s<Ti&&(ue.slots[s].seen=t);continue}r=!0;const l=c[a+6];let f=ue.slots.findIndex(s=>s.who===l);if(f<0){let s=1/0;for(let u=0;u<Ti;u++){const d=ue.slots[u];if(d.who===0){f=u;break}d.seen!==t&&d.seen<s&&(s=d.seen,f=u)}if(f<0)continue;Object.assign(ue.slots[f],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ue.slots[f].seen=t,c[a+6]=-(f+1),$t=-1}r&&!mt()&&(!ue.prog&&!ue.pending&&(ue.pending=ir(ra(),o_,"veil")),kw())}function Dw(e,t,r,i,a,o,l=null){if(_r<=0||!ht||!ue.tex[0])return;const f=c[e*P+20];let s=!1,u=!1;for(let d=t;d<r;d++){const p=d*P,g=Math.round(c[p+5]);if((g===5||g===6)&&c[p+20]<0&&c[p+20]!==f){if(!l)break;u=!0;continue}if(g!==7||c[p+23]>=0||c[p+6]>=0)continue;const m=l?l[d]:0;if(u?m!==(f|0):m<0)continue;const h=Math.round(-c[p+6])-1;if(h<0||h>=Ti)continue;const _=ue.slots[h];if(_.updated===o)continue;if(!s){if(!ue.prog&&(K_(),!ue.prog))return;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,ue.fb[ue.cur]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.fb[1-ue.cur]),n.blitFramebuffer(0,0,Ti,1,0,0,Ti,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,ue.fb[1-ue.cur]),n.viewport(0,0,Ti,1),n.enable(n.SCISSOR_TEST),Lt(ue.prog),ut=ue.prog,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,ht),n.uniform1i(ue.U.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,ue.tex[ue.cur]),n.uniform1i(ue.U.u_prev,1),n.uniform4fv(ue.U.u_map,Gt),n.uniform4fv(ue.U.u_uvc,xt),s=!0}const[v,b,w,y]=Yl(c,p);n.scissor(h,0,1,1),n.uniform4f(ue.U.u_box,v,b,w,y),n.uniform4f(ue.U.u_ink,c[p+8],c[p+9],c[p+10],1),n.uniform4f(ue.U.u_param,_.isNew?1:0,a,h,W_),n.drawArrays(n.TRIANGLES,0,3),_.isNew?_.settleLeft=0:i?_.settleLeft=q_:_.settleLeft=Math.max(_.settleLeft-a,0),_.isNew=!1,_.updated=o,_.cx=v,_.cy=b,_.hx=w,_.hy=y}return s&&(ue.cur=1-ue.cur),s}function Lw(e,t){let r=!1;for(let i=0;i<Ti;i++){const a=ue.slots[i];if(a.who!==0){if(e&&a.seen!==t){Object.assign(a,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}a.settleLeft>0&&(r=!0)}}return r}let oo=0,Es=0,ys=0,Ts=0,gn=!1;const Mi=new Float32Array(Rt*4);let Rs=0,_n=0,As=0,lo=!1;function Pw(){for(let e=0;e<Rt;e++){const t=Ve[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}_s=0,pa=!1,Rs=0,_n=0}function Cw(){if(!ca[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Rt,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),ca[e]=t,ua[e]=r}il=0}}function Uw(){if(da)return;const e=n.createTexture();n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Nu,Rt),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const t=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,t),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e,0),da=e,nl=t}function Op(){if(_r<0){Rs=0;return}let e=0;for(let t=0;t<Rt;t++){const r=Ve[t];r.active?(Mi[t*4]=r.cx,Mi[t*4+1]=r.cy,Mi[t*4+2]=r.hx,Mi[t*4+3]=r.hy,e=t+1):(Mi[t*4]=-1e9,Mi[t*4+1]=-1e9,Mi[t*4+2]=-1e9,Mi[t*4+3]=-1e9)}Rs=e}function H_(e,t,r,i,a,o,l,f=!1,s=null){if(_r<=0||o<0)return[];const u=e*P;if(Math.round(c[u+5])!==6)return[];const p=c[u+23]>0,g=[];if(p){const _=c[u+7]<=.1&&c[u+11]<.12;if(c[u+14]<-.5&&!_){const b=.2126*c[u+8]+.7152*c[u+9]+.0722*c[u+10];g.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:c[u+11]>=.05&&b<.35?c[u+11]>.42?2:1:0,isInverting:c[u+6]<0?1:0,tintA:Math.min(Math.max(c[u+11],0),1)})}}else{const _=c[u+20];for(let v=e;v<t&&g.length<Rt;v++){const b=v*P;if(c[b+20]!==_||Math.round(c[b+5])!==6||c[b+23]>0)continue;const w=c[b+7]<=.1&&c[b+11]<.12;if(!(c[b+14]<-.5)||w)continue;const E=.2126*c[b+8]+.7152*c[b+9]+.0722*c[b+10];g.push({cx:c[b]+c[b+2]*.5,cy:c[b+1]+c[b+3]*.5,hx:Math.max(c[b+2]*.5,1),hy:Math.max(c[b+3]*.5,1),isDark:c[b+11]>=.05&&E<.35?c[b+11]>.42?2:1:0,isInverting:c[b+6]<0?1:0,tintA:Math.min(Math.max(c[b+11],0),1)})}}const m=r&&r.through?1:0,h=[];for(const _ of g){let v=-1,b=0,w=!1;for(let R=0;R<Rt;R++){const M=Ve[R];if(M.active&&M.seenSerial===l&&M.isDark>0==_.isDark>0&&Math.hypot(_.cx-M.cx,_.cy-M.cy)<=2){v=R,(M.isDark!==_.isDark||M.isInverting!==_.isInverting||Math.abs(M.tintA-_.tintA)>.002||M.through!==m)&&(M.isDark=_.isDark,M.isInverting=_.isInverting,M.tintA=_.tintA,M.through=m,w=!0);break}}if(v<0){let R=Sw+.001;for(let F=0;F<Rt;F++){const S=Ve[F];if(!S.active||S.seenSerial===l||S.isDark>0!=_.isDark>0)continue;const k=Math.hypot(_.cx-S.cx,_.cy-S.cy);k<=R&&(R=k,v=F)}if(v<0){for(let S=0;S<Rt;S++)if(!Ve[S].active){v=S;break}if(v<0){let S=1/0;for(let k=0;k<Rt;k++)Ve[k].seenSerial!==l&&Ve[k].seenSerial<S&&(S=Ve[k].seenSerial,v=k);v<0&&(v=0)}b=1;const F=Ve[v];F.active=!0,F.isDark=_.isDark,F.isInverting=_.isInverting,F.through=m,F.tintA=_.tintA,F.lastBd=null,F.settleLeft=0,F.updatedSerial=0}else(Ve[v].isDark!==_.isDark||Ve[v].isInverting!==_.isInverting||Math.abs(Ve[v].tintA-_.tintA)>.002||Ve[v].through!==m)&&(Ve[v].isDark=_.isDark,Ve[v].isInverting=_.isInverting,Ve[v].through=m,Ve[v].tintA=_.tintA,w=!0);const M=Ve[v];M.cx=_.cx,M.cy=_.cy,M.hx=_.hx,M.hy=_.hy,M.seenSerial=l}const y=Ve[v];if(!b&&!w&&y.updatedSerial===l)continue;const E=s&&y.lastKey?s!==y.lastKey:y.lastBd!==a,A=i||w||!f&&E;y.lastKey=s,(b||A||y.settleLeft>0)&&(b||y.tintA>=.88?y.settleLeft=0:A?y.settleLeft=Mw:y.settleLeft=Math.max(0,y.settleLeft-o),y.lastBd=a,y.updatedSerial=l,h.push({sid:v,isNew:b,isDark:y.isDark,isInverting:y.isInverting,through:y.through,tintA:y.tintA,cx:y.cx,cy:y.cy,hx:y.hx,hy:y.hy}))}return h}function V_(e,t,r,i,a){let o=a?0:_n;if(_r>=0&&e<t){const l=e*P;if(Math.round(c[l+5])===6){const f=c[l+23]>0,s=f?e+1:t;for(let u=e;u<s;u++){const d=u*P;if(Math.round(c[d+5])!==6||!f&&c[d+23]>0)continue;const p=c[d+7]<=.1&&c[d+11]<.12;if(c[d+14]>=-.5||p)continue;const g=.2126*c[d+8]+.7152*c[d+9]+.0722*c[d+10],m=c[d+11]>=.05&&g<.35?c[d+11]>.42?2:1:0,h=f?(r[0]+r[2])*.5:c[d]+c[d+2]*.5,_=f?(r[1]+r[3])*.5:c[d+1]+c[d+3]*.5;let v=-1;for(let b=0;b<Rt;b++){const w=Ve[b];if(w.active&&(_r===0||w.seenSerial===i)&&w.isDark>0==m>0&&Math.hypot(h-w.cx,_-w.cy)<=2){v=b;break}}if(v>=0){for(let b=0;b<Rt;b++)o&1<<b&&Ve[b].active&&Math.hypot(h-Ve[b].cx,_-Ve[b].cy)<=2&&(o&=~(1<<b));o|=1<<v}}}}return o!==_n?(_n=o,!0):!1}function Nw(e,t){if(!e.length||!ht||!__())return;Cw();const r=il,i=1-r,a=e.some(l=>l.isDark>0);n.disable(n.BLEND),n.disable(n.SCISSOR_TEST);let o=!1;if(a&&x_()){Uw(),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Me),n.bindFramebuffer(n.FRAMEBUFFER,nl),n.viewport(0,0,Nu,Rt),n.enable(n.SCISSOR_TEST),Lt(Ai),ut=Ai,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,ht),n.uniform1i(fa.u_bd,0),n.uniform4fv(fa.u_map,Gt),n.uniform4fv(fa.u_uvc,xt);for(const l of e)l.isDark<=0||(n.scissor(0,l.sid,Nu,1),n.uniform4f(fa.u_box,l.cx,l.cy,l.hx,l.hy),n.drawArrays(n.TRIANGLES,0,3));n.disable(n.SCISSOR_TEST),o=!0}n.bindFramebuffer(n.READ_FRAMEBUFFER,ua[r]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,ua[i]),n.blitFramebuffer(0,0,Rt,1,0,0,Rt,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,ua[i]),n.viewport(0,0,Rt,1),n.enable(n.SCISSOR_TEST),Lt(Ri),ut=Ri,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,ht),n.uniform1i(mn.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,ca[r]),n.uniform1i(mn.u_prev,1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,o&&da?da:Me),n.uniform1i(mn.u_peak,2),n.uniform4fv(mn.u_map,Gt),n.uniform4fv(mn.u_uvc,xt);for(const l of e)n.scissor(l.sid,0,1,1),n.uniform4f(mn.u_box,l.cx,l.cy,l.hx,l.hy),n.uniform4f(mn.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),n.drawArrays(n.TRIANGLES,0,3);n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Me),n.activeTexture(n.TEXTURE0),il=i}function Gp(){if(Ze>=0)return 1/60;const e=performance.now()/1e3,t=_s>0?Math.min(Math.max(e-_s,0),.1):1/60;return _s=e,t}function Xp(e){if(ao||Ze>=0||xr)return;ao=(e===0?requestAnimationFrame:r=>ae[e]&&!ae[e].closed?ae[e].win.requestAnimationFrame(r):0)(()=>{he(e,()=>{if(ao=0,!(K||!pa&&!P0()||oo<=0)&&!(Wt||kt)){if(e===0?cn:ae[e]?.pending){Xp(e);return}or=!0,dt=!1,Yt=[],mt()?Ee.backend.presentFromCache():rh(!0)}})})}function zp(e,t){let r=!1;for(let i=0;i<Rt;i++){const a=Ve[i];if(a.active){if(e&&a.seenSerial!==t){a.active=!1,a.settleLeft=0,a.lastBd=null;continue}a.settleLeft>0&&(r=!0)}}Lw(e,t)&&(r=!0),pa=r,r&&Xp(Z)}function Bu(){for(const e of Tt)e.valid=!1,e.refs=null;if(Ce&&Ce.glassSlots)for(let e=0;e<Ce.glassSlots.length;e++)Ce.glassSlots[e].valid=!1,Ce.glassSlots[e].refs=null}function al(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let i=0;i<e.picked;i++)if(r[i*P+20]===t)return!0;return!1}function xn(e){const t=Math.fround(e);for(let r=0;r<an;r++)al(Tt[r],t)&&(Tt[r].valid=!1,Tt[r].refs=null);if(Ce&&Ce.glassSlots)for(let r=0;r<Ce.glassSlots.length;r++)al(Ce.glassSlots[r],t)&&(Ce.glassSlots[r].valid=!1,Ce.glassSlots[r].refs=null);if(Ot)for(let r=0;r<Je;r++){const i=ae[r];if(!(!i||r===Z)){if(i.glassSlots)for(let a=0;a<an;a++)al(i.glassSlots[a],t)&&(i.glassSlots[a].valid=!1,i.glassSlots[a].refs=null);if(i.wgpuWin&&i.wgpuWin.glassSlots)for(let a=0;a<i.wgpuWin.glassSlots.length;a++)al(i.wgpuWin.glassSlots[a],t)&&(i.wgpuWin.glassSlots[a].valid=!1,i.wgpuWin.glassSlots[a].refs=null)}}}function Ms(e=!1){ye=null,na=0,ia=0,ht=null,yt=null,qn=0,Kn=0,tl=0,rl=0,to=0,ro=0,no=0,dn=[null,null,null,null],Ir=[null,null,null,null],ec=0,tc=0,Le=null,Hn=0,Vn=0,gr=null;for(let t=0;t<an;t++){const r=Tt[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}ca=[null,null],ua=[null,null],da=null,nl=null,il=0,Bu(),Pw(),e||(ue.tex=[null,null],ue.fb=[null,null],ue.cur=0,Fw(),gn=!1)}function Y_(e=!1){if(ye&&n)for(const t of ye)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(yt&&n)for(const t of yt)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(gr=null,Le&&n)for(const t of Le)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(n){for(let t=0;t<Cu;t++)dn[t]&&n.deleteTexture(dn[t]),Ir[t]&&n.deleteFramebuffer(Ir[t]);for(let t=0;t<an;t++){const r=Tt[t];r.bt&&(n.deleteFramebuffer(r.bfb),n.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)ua[t]&&n.deleteFramebuffer(ua[t]),ca[t]&&n.deleteTexture(ca[t]),!e&&ue.fb[t]&&n.deleteFramebuffer(ue.fb[t]),!e&&ue.tex[t]&&n.deleteTexture(ue.tex[t]);nl&&n.deleteFramebuffer(nl),da&&n.deleteTexture(da)}Ms(e)}function Ou(){if(io++,lo){if(Be&&Be.items!==cp&&(Be.items=cp,Be.cursor=0),As=0,n)for(let e=0;e<an;e++){const t=Tt[e];t.bt&&io-t.lastFrame>=Cp&&(n.deleteFramebuffer(t.bfb),n.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else As<Cp&&++As===Cp&&(ye||Tt.some(e=>e.bt))&&Y_();if(lo=!1,Z===0&&po.size>0&&n&&!(n.isContextLost&&n.isContextLost()))for(const e of po)(!e.flip||io-e.flip.lastFrame>=DE)&&xa(e)}function Iw(){for(let e=0;e<Je;e++){const t=ae[e];!t||e!==0&&t.closed||he(e,()=>{Y_(e===0&&Ke&&kt&&gn),As=0,Re&&n&&(n.deleteTexture(Re.t),n.deleteFramebuffer(Re.fb)),ot&&n&&(n.deleteTexture(ot.t),n.deleteFramebuffer(ot.fb)),Re=null,ot=null,lt=!1,Br=!1})}Er.length>P*8192&&(Er=new Float32Array(0)),pn.length>4096&&(pn=new Int32Array(256)),Oe.kind.length>16384&&Jw(),c.length>P*8192&&!(Z===0&&Ke&&kt)&&(c=new Float32Array(P*4096))}function Wp(){Ke&&(hr(Ke),he(0,()=>{Yf(),dr=0,$i=!1}))}function qp(){he(0,()=>{dr>0&&($i=!0)})}function Kp(){!Ke||ds()||he(0,()=>{!kt||!gn||!n||n.isContextLost()||(Ke.fence&&(Ke.started=performance.now()),M_(0,sn))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)qp(),Wp(),Iw();else{Kp();for(const e of Se.values())Al(e)&&e.doc===document&&e.videoDirty&&Pc(e)}}),document.addEventListener("freeze",()=>{Hd=!0,qp(),Wp()}),document.addEventListener("resume",()=>{Hd=!1,Kp()}),window.addEventListener("pagehide",e=>{Kd=!0,qp(),Wp(),Ke&&!e.persisted&&he(0,()=>jf(Ya))}),window.addEventListener("pageshow",()=>{Kd=!1,Kp()});function j_(e,t){if(!(ye&&na>=e&&ia>=t)){if(ye)for(const r of ye)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);na=Math.min(Math.max(Bn(),e),Math.max(512,Math.ceil(Math.max(e,na)/256)*256)),ia=Math.min(Math.max(On(),t),Math.max(512,Math.ceil(Math.max(t,ia)/256)*256)),ye=[];for(let r=0;r<4;r++)ye.push(Yn(r===0?n.RGBA8:n.RGB10_A2,na+(1<<r)-1>>r,ia+(1<<r)-1>>r));ye.push(Yn(n.RGB10_A2,na,ia));for(let r=1;r<4;r++)ye.push(Yn(n.RGB10_A2,ye[r].w,ye[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function lc(e){return e>0?ye[4+e]:ye[4]}function Bw(e,t){return!e||e.fb==null||!n||typeof n.invalidateFramebuffer!="function"||Tg()?!1:t?!!(Le&&Le.includes(e)):!!(ye&&e!==ye[0]&&ye.includes(e))}function $_(e,t){if(yt&&qn>=e&&Kn>=t)return;if(yt)for(const l of yt)n.deleteTexture(l.t),n.deleteFramebuffer(l.fb);const r=Math.max(Bn(),2048),i=Math.max(On(),2048),a=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(i,t+255&-256));qn=Math.max(a,qn),Kn=Math.max(o,Kn),yt=[Yn(n.RGBA8,qn,Kn),Yn(n.RGBA8,qn+1>>1,Kn+1>>1),Yn(n.RGBA8,qn+3>>2,Kn+3>>2),Yn(n.RGBA8,qn,Kn)],n.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(e,t,r,i,a,o,l,f,s,u,d=!1,p=null,g=0,m=0){const h=_p(l);if(!h)return!1;ut!==h.p&&(ut=h.p,Lt(h.p));const _=h.u;return n.bindFramebuffer(n.FRAMEBUFFER,i.fb),Bw(i,d)&&n.invalidateFramebuffer(n.FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),d&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),n.viewport(0,0,a,o),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,e.t),_.u_a&&n.uniform4f(_.u_a,1/e.w,1/e.h,l,f),_.u_b&&(l===1||l===8?n.uniform4f(_.u_b,(g+t-.5)/e.w,(m+r-.5)/e.h,g/e.w,m/e.h):n.uniform4f(_.u_b,(t-.5)/e.w,(r-.5)/e.h,s,u)),p&&_.u_c&&n.uniform4fv(_.u_c,p),n.drawArrays(n.TRIANGLES,0,3),!0}function sc(){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0)}let Re=null,ot=null,lt=!1,et=null,fc=-1,cc=-1,xr=!1,Yt=[],dt=!1,or=!1,jn=!1,br=!1,ze=!1,Br=!1,ol=0,ll=0,Ss=0,Fs=0,sl=0,fl=0;const le=[0,0,0,0];let lr=0;function Hp(e=!1){if(Ce&&(Ce.cvOk=!1,Ce.swapOk=!1),e)for(const t of Object.values(ae))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function Q_(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==lr&&(lr=t,gt++,lt=!1,Hp(!1))}function J_(e,t,r,i){or=!0,r<0||i<0?dt=!0:r>0&&i>0&&Yt.push([e,t,r,i])}function Z_(e,t,r,i,a,o){const l=a|0,f=o|0;if(!(l===0&&f===0)){if(or=!0,Br){dt=!0,Br=!1;return}Br=!0,ol=e,ll=t,Ss=r,Fs=i,sl=l,fl=f}}function Ow(){const e=Q.width,t=Q.height,r=e*4,i=new Uint8Array(r*t),a=new Uint8Array(r*t);n.readPixels(0,0,e,t,n.RGBA,n.UNSIGNED_BYTE,i);for(let o=0;o<t;o++)a.set(i.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:a}}const Gw=["getError","checkFramebufferStatus","getProgramParameter","getShaderParameter","getProgramInfoLog","getShaderInfoLog","getUniformLocation","getAttribLocation","getActiveUniform","getUniformBlockIndex","getParameter","getExtension","readPixels","getBufferSubData","clientWaitSync","finish"],$n={calls:0,ms:0,open:0,started:0},ks=new Float64Array(5),Gu=new WeakSet;function Xu(e,t,r){const i=e[t];if(typeof i=="function")try{e[t]=r(i)}catch{}}const e1=e=>function(...t){const r=performance.now();try{return e.apply(this,t)}finally{$n.calls++,$n.ms+=performance.now()-r}};function Xw(e){if(!Gu.has(e)){Gu.add(e);for(const t of Gw)Xu(e,t,r=>{const i=e1(r);return t==="getProgramParameter"?function(a,o){return o===37297?r.call(this,a,o):i.call(this,a,o)}:t==="readPixels"?function(...a){return(typeof a[6]=="number"?r:i).apply(this,a)}:i});Xu(e,"linkProgram",t=>function(r){return $n.started++,t.call(this,r)})}}function zw(e){if(!(!e||Gu.has(e))){Gu.add(e),Xu(e,"createRenderPipeline",t=>{const r=e1(t);return function(i){return $n.started++,r.call(this,i)}});for(const t of["createRenderPipelineAsync","createComputePipelineAsync"])Xu(e,t,r=>function(i){const a=r.call(this,i);$n.started++,$n.open++;const o=()=>{$n.open--};return Promise.resolve(a).then(o,o),a})}}const cl=e=>{if(!e||e.done||e.prepared||e.ready)return 0;try{return Ep(e)?0:1}catch{return 0}};x.gpuWaits=()=>{const e=J==="webgl2"?1:J==="webgpu"?2:0;if(!e)return null;let t=$n.open;if(e===1){t=cl(on)+cl(ln)+cl(Lr)+cl(Pr)+cl(ue&&ue.pending);for(let r=0;r<Et.length;r++)t+=cl(Et[r]);for(let r=0;r<zr.length;r++)t+=cl(zr[r])}return ks[0]=e,ks[1]=$n.calls,ks[2]=$n.ms,ks[3]=t,ks[4]=$n.started,ks};const Vp=new WeakMap;function t1(){const e=n.getExtension("WEBGL_debug_renderer_info");return e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)}function Ww(){return!uc()&&Vp.get(n)||t1()}function qw(e){return e===11?vf:e!==10||(Po=n.getExtension("WEBGL_lose_context"),!Po)?!1:(vf=!1,Po.loseContext(),!0)}function uc(){return!n||typeof n.isContextLost=="function"&&n.isContextLost()}const zu={kind:"webgl2",info:Ww,readCanvasRgba:Ow,drive:qw,present:vy,canPresentQuiet:rb,renderDirty:J_,renderScrollShift:Z_,glassLightAngle:Q_,isLost:uc};let st=zu;x.backendKind=()=>J,x.backendInfo=()=>{let e="";if(J==="webgpu"||J==="webgl2"&&n)try{e=String(st.info()??"")}catch{e=""}return{backend:J,requested:iu(),fallbackReason:Ne,renderer:e}},x.glassLightAngle=e=>st.glassLightAngle(e),x.renderDirty=(e,t,r,i)=>st.renderDirty(e,t,r,i),x.renderScrollShift=(e,t,r,i,a,o)=>st.renderScrollShift(e,t,r,i,a,o);function r1(e,t,r){const i=or,a=dt,o=Yt;if(or=!1,dt=!1,Yt=[],!i||a||!e||jn)return null;const l=Q.width,f=Q.height,s=[];for(let u=0;u<o.length;u++){const[d,p,g,m]=o[u];if(d*me>=l||p*me>=f||(d+g)*me<=0||(p+m)*me<=0)continue;const h=Math.max(0,Math.floor(d*me)-1),_=Math.max(0,Math.floor(p*me)-1),v=Math.min(l,Math.ceil((d+g)*me)+1),b=Math.min(f,Math.ceil((p+m)*me)+1);v>h&&b>_&&(s.push([h,f-b,v-h,b-_]),t&&u>=r&&t.push([h,f-b,v,f-_]))}return s}function Wu(e,t,r,i){let a,o;try{if(a=n.createTexture(),!a)return null;if(n.bindTexture(n.TEXTURE_2D,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,e,t,r),o=n.createFramebuffer(),o&&(n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0),!i||n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE))return{t:a,fb:o,w:t,h:r}}catch(l){if(!i)throw l}return o&&n.deleteFramebuffer(o),a&&n.deleteTexture(a),null}function Kw(e=!1){const t=Q.width,r=Q.height;if(Re&&Re.w===t&&Re.h===r||(Re&&(n.deleteTexture(Re.t),n.deleteFramebuffer(Re.fb)),ot&&(n.deleteTexture(ot.t),n.deleteFramebuffer(ot.fb),ot=null),Re=null,lt=!1,!(t>0&&r>0)))return;const i=Z===0&&Ke;if(i&&i.failedCanvas){if(i.failedCanvas.w===t&&i.failedCanvas.h===r)return;i.failedCanvas=null}Re=Wu(n.RGBA8,t,r,e),e&&!Re&&(i.failedCanvas={w:t,h:r})}function n1(){const e=Q.width,t=Q.height;ot&&ot.w===e&&ot.h===t||(ot&&(n.deleteTexture(ot.t),n.deleteFramebuffer(ot.fb)),ot=null,e>0&&t>0&&(ot=Wu(n.RGBA8,e,t,!0)))}function qu(){return!(rr>0)||!(Bt>0)||!(me>0)||Math.abs(rr*me-Q.width)>=.5||Math.abs(Bt*me-Q.height)>=.5}function dc(e,t,r,i,a,o,l){let f=!0;for(;f&&r>e&&i>t;){f=!1;for(let s=0;s<l.length&&r>e&&i>t;s++){const u=l[s];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],f=!0),u[3]>=i&&u[1]<i&&(i=u[1],f=!0)),i>t&&u[1]<=t&&u[3]>=i&&(u[0]<=e&&u[2]>e&&(e=u[2],f=!0),u[2]>=r&&u[0]<r&&(r=u[0],f=!0))}}r>e&&i>t&&n.blitFramebuffer(e+a,t+o,r+a,i+o,e,t,r,i,n.COLOR_BUFFER_BIT,n.NEAREST)}const Hw=3,Vw=8,Yw=32;function i1(e,t,r){if(!t)return e&&{...e,parts:a1(e.parts.concat(r))};const i=Q.width,a=Q.height,o=Math.max(0,Math.ceil(ol*me-1e-6)),l=Math.min(i,Math.floor((ol+Ss)*me+1e-6)),f=a-Math.max(0,Math.ceil(ll*me-1e-6)),s=a-Math.min(a,Math.floor((ll+Fs)*me+1e-6)),u=sl,d=-fl;if(!e)return{bx0:o,by0Gl:s,bx1:l,by1Gl:f,dx:u,dy:d,parts:r,spent:0};const p=o1(r);if(e.bx0!==o||e.bx1!==l||e.by0Gl!==s||e.by1Gl!==f)return null;const g=[],m=(_,v,b,w)=>{b>_&&w>v&&g.push([_,v,b-_,w-v])};for(const[_,v,b,w]of e.parts){const y=_+b,E=v+w,A=Math.max(_,o),R=Math.max(v,s),M=Math.min(y,l),F=Math.min(E,f);if(M<=A||F<=R){m(_,v,y,E);continue}m(Math.max(o,A+u),Math.max(s,R+d),Math.min(l,M+u),Math.min(f,F+d)),m(_,v,y,R),m(_,F,y,E),m(_,R,A,F),m(M,R,y,F)}const h=a1(g.concat(r));return{bx0:o,by0Gl:s,bx1:l,by1Gl:f,dx:e.dx+u,dy:e.dy+d,parts:h,spent:e.spent+Hw*Math.max(0,o1(h)-p)}}function a1(e){if(e.length>Yw)return e;for(let t=0;t<e.length;t++)for(let r=t+1;r<e.length;r++){const i=e[t],a=e[r],o=Math.min(i[0],a[0]),l=Math.min(i[1],a[1]),f=Math.max(i[0]+i[2],a[0]+a[2])-o,s=Math.max(i[1]+i[3],a[1]+a[3])-l;if(!(f*s>i[2]*i[3]+a[2]*a[3]+4096)){e[t]=[o,l,f,s],e.splice(r,1),t=-1;break}}return e}const o1=e=>e.reduce((t,r)=>t+r[2]*r[3],0);function l1(e,t){return t.length<=Vw&&e.spent<=Q.width*Q.height&&Fn===null&&!xr&&Ze<0}function jw(e,t,r,i){const a=Q.width,o=Q.height;if(!(a>0&&o>0)||qu())return!1;const{bx0:l,by0Gl:f,bx1:s,by1Gl:u,dx:d,dy:p}=i,g=s-l,m=u-f;if(g<=0||m<=0||Math.abs(d)>=g||Math.abs(p)>=m)return!1;const h=[];for(let y=0;y<r.length;y++){const E=r[y],A=Math.max(0,E[0]),R=Math.max(0,E[1]),M=Math.min(a,E[0]+E[2]),F=Math.min(o,E[1]+E[3]);M>A&&F>R&&h.push([A,R,M,F])}n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,e),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t),f>0&&dc(0,0,a,f,0,0,h),u<o&&dc(0,u,a,o,0,0,h),l>0&&dc(0,f,l,u,0,0,h),s<a&&dc(s,f,a,u,0,0,h);const _=Math.max(l,l+d),v=Math.min(s,s+d),b=Math.max(f,f+p),w=Math.min(u,u+p);return v>_&&w>b&&dc(_,b,v,w,-d,-p,h),n.bindFramebuffer(n.FRAMEBUFFER,t),!0}function ul(e,t,r,i=null,a=!1,o=Uu){const l=e*P,f=Math.round(c[l+5]),s=xi(),u=b_(l,f,s),{isContained:d,isProgressive:p,blur:g,dualW:m,isDual:h,dualWsp:_,sp:v,k:b,sg:w}=u,y=f===6&&c[l+23]>0,E=f===6&&!y,A=f===6&&Math.abs(c[l+7])<.01&&c[l+11]>.005&&c[l+11]<.31?2.2:1;let R=d||p?0:3*g+(f===6?c[l+21]*A*(1+Math.abs(c[l+22]))+Math.max(c[l+23],0):0)+2,M=1e9,F=1e9,S=-1e9,k=-1e9,C=0;a||(G_.fill(0),X_.fill(0));const H=G_,L=X_;for(let be=e;be<t;be++){const N=be*P;let ee=Math.max(c[N],c[N+16]),oe=Math.max(c[N+1],c[N+17]),ge=Math.min(c[N]+c[N+2],c[N+18]),Te=Math.min(c[N+1]+c[N+3],c[N+19]);if(f===6){const T=Math.max(E?c[N+23]:c[l+23],0)+(E&&c[N+23]<=-2.5?13:E&&c[N+23]<-.5?8:0);if(ee=c[N]-T,oe=c[N+1]-T,ge=c[N]+c[N+2]+T,Te=c[N+1]+c[N+3]+T,!a&&y&&C<8){for(let D=0;D<4;D++)H[C*4+D]=c[N+D];if(Math.max(Math.abs(c[N+36]),Math.abs(c[N+37]),Math.abs(c[N+38]),Math.abs(c[N+39]))>0)for(let D=0;D<4;D++)L[C*4+D]=c[N+36+D];else for(let D=0;D<4;D++)L[C*4+D]=c[N+4];C++}if(E){const D=3*g+c[N+21]*A*(1+Math.abs(c[N+22]))+Math.max(c[N+23],0)+2;D>R&&(R=D)}}else if(f===5&&c[N+21]===0&&c[N+22]===0&&c[N+23]<-.5){const T=c[N+23]<=-2.5?13:8;ee=Math.max(c[N]-T,c[N+16]),oe=Math.max(c[N+1]-T,c[N+17]),ge=Math.min(c[N]+c[N+2]+T,c[N+18]),Te=Math.min(c[N+1]+c[N+3]+T,c[N+19])}M=Math.min(M,ee),F=Math.min(F,oe),S=Math.max(S,ge),k=Math.max(k,Te)}const I=Ds(r),B=(f===5||E)&&c[l+20]<0?I.tidAt.get(c[l+20]):null;for(let be=0;B&&be<B.length;be++){const N=B[be];if(N<t)continue;const ee=N*P;if(E){const oe=Math.max(c[ee+23],0)+(c[ee+23]<=-2.5?13:c[ee+23]<-.5?8:0);M=Math.min(M,c[ee]-oe),F=Math.min(F,c[ee+1]-oe),S=Math.max(S,c[ee]+c[ee+2]+oe),k=Math.max(k,c[ee+1]+c[ee+3]+oe);{const ge=3*g+c[ee+21]*A*(1+Math.abs(c[ee+22]))+Math.max(c[ee+23],0)+2;ge>R&&(R=ge)}}else{const oe=c[ee+21]===0&&c[ee+22]===0&&c[ee+23]<-.5?c[ee+23]<=-2.5?13:8:0;M=Math.min(M,Math.max(c[ee]-oe,c[ee+16])),F=Math.min(F,Math.max(c[ee+1]-oe,c[ee+17])),S=Math.max(S,Math.min(c[ee]+c[ee+2]+oe,c[ee+18])),k=Math.max(k,Math.min(c[ee+1]+c[ee+3]+oe,c[ee+19]))}}let q=M,z=F,W=S,X=k;p&&([q,z,W,X]=gw(l,g,[q,z,W,X]));for(let be=t;be<r;){const N=be*P,ee=Math.round(c[N+5]);if(ee===8){let oe=Math.round(c[N+12]);oe<0&&(oe=0),be+1+oe>r&&(oe=r-be-1),be+=1+oe;continue}if((ee===5||ee===6)&&c[N+20]<0&&c[N+20]!==c[l+20])break;if((ee===2||ee===7||ee===10||ee===11||ee===18)&&c[N+23]<0&&(!i||i[be]>=0)){let oe,ge,Te,T;ee===2||ee===7?[oe,ge,Te,T]=Yl(c,N):ee===10?(oe=c[N]+c[N+2]*.5,ge=c[N+1]+c[N+3]*.5,Te=T=Math.max(-c[N+23]*.5,1)):(oe=c[N]+c[N+2]*.5+c[N+6],ge=c[N+1]+c[N+3]*.5+c[N+7],Te=T=Math.max(-c[N+23]*.5,1)),q=Math.min(q,oe-Te),z=Math.min(z,ge-T),W=Math.max(W,oe+Te),X=Math.max(X,ge+T)}be++}const V=Bn(),$=On(),se=Math.max(0,Math.floor((q-R)*s)),ne=Math.min(V,Math.ceil((W+R)*s)),de=Math.max(0,$-Math.ceil((X+R)*s)),_e=Math.min($,$-Math.floor((z-R)*s));if(ne<=se||_e<=de||S<=M||k<=F)return null;if(a)return{px0:se,pb0:de,w:ne-se,h:_e-de,top:$};if(ze&&(ne<=le[0]||le[0]+le[2]<=se||_e<=le[1]||le[1]+le[3]<=de))return null;const xe=ne-se,te=_e-de,G=(d||p)&&(c[l+4]!==0||[24,25,26,27,44,45,46,47].some(be=>c[l+be]>0));let j=null;if(G){j=Aw,j.set([se/s,($-de)/s,1/s,-1/s],0),j.set([c[l],c[l+1],c[l]+c[l+2],c[l+1]+c[l+3]],4),p&&(j[4]=Math.min(j[4],q),j[5]=Math.min(j[5],z),j[6]=Math.max(j[6],W),j[7]=Math.max(j[7],X));for(let be=0;be<4;be++)j[8+be]=c[l+36+be],j[12+be]=c[l+(c[l+24]>0||c[l+25]>0||c[l+26]>0||c[l+27]>0?60:16)+be],j[16+be]=c[l+24+be],j[20+be]=c[l+28+be],j[24+be]=c[l+40+be],j[28+be]=c[l+44+be],j[32+be]=c[l+48+be]}const fe=p?[c[l+52],c[l+53],c[l+54],c[l+55]]:null,pe=p?[c[l+56],c[l+57],c[l+58],c[l+59]]:null;let Fe=0,je=0,Ue=xe,$e=te;if(p){let be=Math.floor(M*s)-se-2,N=$-Math.ceil(k*s)-de-2,ee=Math.ceil(S*s)-se+2,oe=$-Math.floor(F*s)-de+2;be<0&&(be=0),N<0&&(N=0),ee>xe&&(ee=xe),oe>te&&(oe=te),ee<=be&&(be=0,ee=xe),oe<=N&&(N=0,oe=te),Fe=be,je=N,Ue=ee-be,$e=oe-N}let pt=(f===6||p)&&o;if(f===6||p){const be=q-R,N=z-R,ee=W+R,oe=X+R;for(let ge=0;ge<I.holesN;ge++){const Te=I.holes[ge];if(Te>=e)break;if(I.kind[Te]!==9)continue;const T=Te*P,D=Math.max(c[T],c[T+16]),ie=Math.max(c[T+1],c[T+17]),U=Math.min(c[T]+c[T+2],c[T+18]),re=Math.min(c[T+1]+c[T+3],c[T+19]);if(D<U&&ie<re&&D<ee&&be<U&&ie<oe&&N<re){pt=!0;break}}}return{px0:se,pb0:de,w:xe,h:te,top:$,k:b,contained:G,progressive:p,dualScale:h,dualW:m,dualWsp:_,n:C,through:pt,sg:w,sp:v,fade:fe,fadex:pe,visX:Fe,visY:je,visW:Ue,visH:$e,gb:[M-2,F-2,S+2,k+2],shape:H,rad:L,edge:j}}function Yp(e,t){let r=Math.round(c[e*P+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function jp(e){return e===8||e===14||e===15}function $p(e,t){if(e[0]>=t[2]||t[0]>=e[2]||e[1]>=t[3]||t[1]>=e[3])return!1;const r=Math.max(e[2],t[2])-Math.min(e[0],t[0]),i=Math.max(e[3],t[3])-Math.min(e[1],t[1]);return r*i<=1.5*((e[2]-e[0])*(e[3]-e[1])+(t[2]-t[0])*(t[3]-t[1]))}function s1(e){for(const t of e)for(const r of e)if(!((t[2]-t[0])*(t[3]-t[1])>=(r[2]-r[0])*(r[3]-r[1])||$p(t,r)))for(let i=0;i<2;i++){const a=1-i;r[a]>t[a]||r[a+2]<t[a+2]||(r[i]<=t[i]&&t[i]<r[i+2]&&r[i+2]<t[i+2]&&(t[i]=r[i+2]),t[i]<r[i]&&r[i]<t[i+2]&&t[i+2]<=r[i+2]&&(t[i+2]=r[i]))}}function Qp(e,t,r,i,a=null,o=null,l=null){if(!e||!e.length||t<=0)return;const f=Bn(),s=On(),u=[],d=ze;ze=!1,vr.clear();const p=new Set;let g=t,m=0,h=0;for(;g>0&&Math.round(c[(g-1)*P+5])===12;)g--;for(let v=0;v<g;){const b=Math.round(c[v*P+5]),w=c[v*P+20]|0;if(b===12){v++;continue}if(jp(b)&&(h=0),b===8){v+=1+Yp(v,g);continue}if(b===14||b===15){b===14?m++:m&&m--,v++;continue}if(w>=0||w===h){v++;continue}const y=c[v*P+20];p.has(y)?vr.set(y,null):p.add(y);let E=v+1;for(;E<g&&(c[E*P+20]|0)===w&&Math.round(c[E*P+5])===b;)E++;h=w;const A=ul(v,E,t,r,!0);if(A){a&&!m&&(b===5||b===6)&&a.set(v,{end:E,m:A});const R=[Math.max(0,A.px0-1),Math.max(0,A.pb0-1),Math.min(f,A.px0+A.w+1),Math.min(s,A.pb0+A.h+1)],M=i&&!m&&(b===5||b===6)&&!o?.some(F=>R[0]<F[2]&&R[2]>F[0]&&R[1]<F[3]&&R[3]>F[1]);u.push({start:v,end:E,box:R,probe:M,hit:!1})}v=E}for(const v of e)v[2]+=v[0],v[3]+=v[1];let _;do{_=!1;for(let v=0;v<2;v++){v===1&&s1(e);for(const b of e)for(const w of u){const y=w.box;if(!(b[0]>=y[2]||b[2]<=y[0]||b[1]>=y[3]||b[3]<=y[1])){if(w.probe){w.probe=!1;const E=ul(w.start,w.end,t,r),A=Zp(w.start,t,g,E,r)&&(l?l(E,i,w.start):x1(E,i,w.start));A&&(l?A.tex:A.bt)&&(pl.has(A)||pl.size<an-v1-1)?(pl.add(A),hc.set(w.start,A),gc(w.start,A),w.hit=!0):gc(w.start,null)}w.hit||b[0]<=y[0]&&b[1]<=y[1]&&b[2]>=y[2]&&b[3]>=y[3]||v===0&&!$p(b,y)||(b[0]=Math.min(b[0],y[0]),b[1]=Math.min(b[1],y[1]),b[2]=Math.max(b[2],y[2]),b[3]=Math.max(b[3],y[3]),_=!0)}}if(v===0&&_)break}for(let v=0;v<e.length;v++){const b=e[v];for(let w=v+1;w<e.length;){const y=e[w];$p(b,y)?(b[0]=Math.min(b[0],y[0]),b[1]=Math.min(b[1],y[1]),b[2]=Math.max(b[2],y[2]),b[3]=Math.max(b[3],y[3]),e.splice(w,1),_=!0):w++}}}while(_);for(const v of e)v[2]-=v[0],v[3]-=v[1];ze=d}function Jp(e){const t=[e.w],r=[e.h];for(let i=1;i<=3;i++)t[i]=t[i-1]+1>>1,r[i]=r[i-1]+1>>1;return[t,r]}function f1(e){const t=e.k>0?.55:.3;return e.useRgba8Py?Le[4]:e.progressive||e.contained&&e.k===0?ye[4]:e.dualScale&&e.sg<=t?lc(e.k):ye[e.k]}function $w(e,t,r,i){const[a,o]=Jp(e),l=e.progressive?0:e.k,f=1<<l,s=xi();for(let u=0;u<4;u++)ic[u]=e.gb[u];Lp.set(e.shape),Pp.set(e.rad),ac=e.n,yi=e.through?1:0,ht=t,Gt[0]=s/f/r,Gt[1]=-s/f/i,Gt[2]=-e.px0/f/r,Gt[3]=(e.top-e.pb0)/f/i,e.progressive?(xt[0]=(e.visX+.5)/r,xt[1]=(e.visY+.5)/i,xt[2]=(e.visX+e.visW-.5)/r,xt[3]=(e.visY+e.visH-.5)/i):(xt[0]=.5/r,xt[1]=.5/i,xt[2]=(a[l]-.5)/r,xt[3]=(o[l]-.5)/i)}function c1(e,t,r){r.fill(0);const i=-.5/(e*e);if(t){const a=Math.exp(i),o=Math.exp(4*i),l=Math.exp(9*i),f=.5+a,s=o+l,u=a/f,d=(2*o+3*l)/Math.max(s,1e-6),p=.5/(f+s);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=s*p,r[5]=f*p,r[6]=f*p,r[7]=s*p,r[17]=1}else{const a=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=a&&o<7;l+=2,o++){const f=Math.exp(l*l*i),s=Math.exp((l+1)*(l+1)*i);r[o*2]=(l*f+(l+1)*s)/(f+s),r[o*2+1]=f+s}r[16]=o}}function Qw(e){const t=e.w,r=e.h,i=e.k,a=e.contained,o=x.env("INVAR_BLUR_FUSED")!=="0"&&!(Ke&&Z===0),l=!!(et&&Re&&et===Re.fb&&Re.t&&i>=1&&!e.progressive&&!a),f=!!(e.progressive&&e.through&&!(Le&&et===Le[0].fb));e.useRgba8Py=f,f?(rc(t,r),gr=null):j_(t,r);const s=f?Le:ye,u=f?O_:lc;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),l||(n.bindFramebuffer(n.READ_FRAMEBUFFER,et),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s[0].fb),!Tg()&&typeof n.invalidateFramebuffer=="function"&&n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),n.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)),sc();const[d,p]=Jp(e);if(e.dualScale){if(!Qe(l?Re:ye[0],d[0],p[0],ye[1],d[1],p[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const m=(e.dualWsp>0?e.dualWsp:14)*xi()/8,h=.75*(1-1/64)/3+1/6,_=Math.sqrt(Math.max(m*m-h,0));if(i===1&&_>=oc&&o){if(!Qe(ye[1],d[1],p[1],ye[3],d[3],p[3],8,0,0,0))return}else for(let R=2;R<=3;R++)if(!Qe(ye[R-1],d[R-1],p[R-1],ye[R],d[R],p[R],1,0,0,0))return;if(_>.3){const R=lc(3);if(!Qe(ye[3],d[3],p[3],R,d[3],p[3],6,_,1,0)||!Qe(R,d[3],p[3],ye[3],d[3],p[3],6,_,0,1))return}const v=nc;v.fill(0);const b=1<<3-i,w=ye[3].w,y=ye[3].h;v[16]=(d[3]-.5)/w,v[17]=(p[3]-.5)/y,v[18]=1-e.dualW,v[19]=i>0?.277:0,v[20]=1/(b*w),v[21]=1/(b*y),v[22]=1/w,v[23]=1/y;const E=i>0?.55:.3,A=lc(i);if(e.sg>E){if(!Qe(ye[i],d[i],p[i],A,d[i],p[i],2,e.sg,1,0))return;n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,ye[3].t),Qe(A,d[i],p[i],ye[i],d[i],p[i],5,e.sg,0,1,!1,v)}else n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,ye[3].t),Qe(ye[i],d[i],p[i],A,d[i],p[i],5,0,0,0,!1,v);sc();return}if(e.progressive){if(a){if(!Qe(s[0],t,r,s[4],t,r,3,0,0,0,!1,e.edge))return;n.bindFramebuffer(n.READ_FRAMEBUFFER,s[4].fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s[0].fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)}let g=0;for(let _=1;_<=i;_++){const v=xp(e.sp,_,i),b=g+.75*(1<<2*_-2),w=Math.max(v*v-b,0),y=Math.sqrt(w)/(1<<_),E=d[_]*p[_]<=z_,A=o&&y>.3&&(E?y<=Up:y<=Np),R=u(_);if(A){if(!Qe(s[_-1],d[_-1],p[_-1],R,d[_],p[_],1,0,0,0)||(c1(y,!E,nc),!Qe(R,d[_],p[_],s[_],d[_],p[_],7,y,0,0,!1,nc)))return}else if(!Qe(s[_-1],d[_-1],p[_-1],s[_],d[_],p[_],1,0,0,0)||y>.3&&(!Qe(s[_],d[_],p[_],R,d[_],p[_],2,y,1,0)||!Qe(R,d[_],p[_],s[_],d[_],p[_],2,y,0,1)))return;g=Math.max(b,v*v)}const m=xi(),h=nc;h.fill(0),h[0]=e.px0/m,h[1]=(e.top-e.pb0)/m,h[2]=1/m,h[3]=-1/m;for(let _=0;_<4;_++)h[4+_]=e.fade[_],h[8+_]=e.fadex[_];h[12]=e.sp,h[13]=i;for(let _=0;_<4;_++){const v=1<<_,b=s[_].w,w=s[_].h;h[16+_*4+0]=1/(v*b),h[16+_*4+1]=1/(v*w),h[16+_*4+2]=(d[_]-.5)/b,h[16+_*4+3]=(p[_]-.5)/w}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,s[1].t),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,s[2].t),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,s[3].t),n.enable(n.SCISSOR_TEST),n.scissor(e.visX,e.visY,e.visW,e.visH),Qe(s[0],t,r,s[4],t,r,4,0,0,0,!1,h),n.disable(n.SCISSOR_TEST),sc();return}if(!(a&&!Qe(ye[0],t,r,ye[4],t,r,3,0,0,0,!1,e.edge))){if(i>=2&&!a&&e.sg>.3&&(i>=3||e.sg>=oc)&&o){if(!Qe(l?Re:ye[0],d[0],p[0],ye[2],d[2],p[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let g=3;g<=i;g++)if(!Qe(ye[g-1],d[g-1],p[g-1],ye[g],d[g],p[g],1,0,0,0))return}else for(let g=1;g<=i;g++){const m=g===1&&l;if(!Qe(m?Re:g===1&&a?ye[4]:ye[g-1],d[g-1],p[g-1],ye[g],d[g],p[g],1,0,0,0,!1,null,m?e.px0:0,m?e.pb0:0))return}if(e.sg>.3){const g=f1(e),m=a&&i===0?ye[0]:lc(i);if(!Qe(g,d[i],p[i],m,d[i],p[i],2,e.sg,1,0))return;Qe(m,d[i],p[i],g,d[i],p[i],2,e.sg,0,1)}}}function u1(e,t,r,i){const a=e*P,o=Math.round(c[a+5]),l=o===17?0:c[a+32];if(l!==0&&o===6&&(c[a+23]>0||c[t*P+23]>0)){r[i]=-1/0,r[i+1]=-1/0,r[i+2]=1/0,r[i+3]=1/0;return}let f=o===2||o===14||o===15?Math.abs(c[a+7])*3+(o===2&&c[a+20]<=-2.5?14:2):1;const s=(o===0||o===5)&&c[a+21]===0&&c[a+22]===0&&c[a+23]<-.5;o===6?f=Math.max(c[a+23],c[t*P+23],0)+(c[a+23]<=-2.5?14:c[a+23]<-.5?9:2):s&&(f=c[a+23]<=-2.5?14:9),f+=1;const u=Math.min(c[a],c[a]+c[a+2])-f,d=Math.max(c[a],c[a]+c[a+2])+f,p=Math.min(c[a+1],c[a+1]+c[a+3])-f,g=Math.max(c[a+1],c[a+1]+c[a+3])+f;let m=u,h=d,_=p,v=g;if(l!==0){const b=Math.cos(l),w=Math.sin(l),y=c[a+33],E=c[a+34],A=u-y,R=d-y,M=p-E,F=g-E,S=y+b*A-w*M,k=E+w*A+b*M,C=y+b*R-w*M,H=E+w*R+b*M,L=y+b*A-w*F,I=E+w*A+b*F,B=y+b*R-w*F,q=E+w*R+b*F;m=Math.min(S,C,L,B)-1,h=Math.max(S,C,L,B)+1,_=Math.min(k,H,I,q)-1,v=Math.max(k,H,I,q)+1}if(o!==14&&o!==15&&(l===0||c[a+35]>.5)){const b=o===6&&(c[a+23]>0||c[t*P+23]>0)?t*P:a;if(c[b+16]>m&&(m=c[b+16]),c[b+17]>_&&(_=c[b+17]),c[b+18]<h&&(h=c[b+18]),c[b+19]<v&&(v=c[b+19]),(c[b+24]>0||c[b+25]>0||c[b+26]>0||c[b+27]>0)&&(c[b+60]-1>m&&(m=c[b+60]-1),c[b+61]-1>_&&(_=c[b+61]-1),c[b+62]+1<h&&(h=c[b+62]+1),c[b+63]+1<v&&(v=c[b+63]+1)),(c[b+44]>0||c[b+45]>0||c[b+46]>0||c[b+47]>0)&&(c[b+40]-1>m&&(m=c[b+40]-1),c[b+41]-1>_&&(_=c[b+41]-1),c[b+42]+1<h&&(h=c[b+42]+1),c[b+43]+1<v&&(v=c[b+43]+1)),h<=m||v<=_){r[i]=1e9,r[i+1]=1e9,r[i+2]=-1e9,r[i+3]=-1e9;return}}r[i]=m,r[i+1]=_,r[i+2]=h,r[i+3]=v}const pc=new Float64Array(4);function d1(e,t,r){return u1(e,t,pc,0),pc[2]>r[0]&&pc[0]<r[2]&&pc[3]>r[1]&&pc[1]<r[3]}let Vr=0;const Oe={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function Jw(){Oe.f32=null,Oe.gen=-1,Oe.n=-1,Oe.sc=-1,Oe.kind=new Int32Array(0),Oe.box=new Float64Array(0),Oe.wide=new Int32Array(0),Oe.holes=new Int32Array(0),Oe.tidAt.clear(),Oe.ext.clear()}function Ds(e){if(Oe.f32===c&&Oe.gen===Vr&&Oe.n===e)return Oe;if(Oe.kind.length<e){const f=Math.max(e,Oe.kind.length+(Oe.kind.length>>1),256);Oe.kind=new Int32Array(f),Oe.box=new Float64Array(f*4),Oe.wide=new Int32Array(f),Oe.holes=new Int32Array(f)}const t=Oe.kind,r=Oe.wide,i=Oe.holes,a=Oe.tidAt;a.clear(),Oe.ext.clear(),Oe.boxed=!1;let o=0,l=0;for(let f=0;f<e;f++){const s=f*P,u=c[s+20],d=Math.round(c[s+5]);if(t[f]=d,u<0){const p=a.get(u);p?p.push(f):a.set(u,[f])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&c[s+23]>0)&&(r[o++]=f),d===9&&(i[l++]=f)}return Oe.wideN=o,Oe.holesN=l,Oe.f32=c,Oe.gen=Vr,Oe.n=e,Oe}function mc(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let i=0;i<e.n;i++)i>0&&c[i*P+20]!==c[(i-1)*P+20]&&(r=i),u1(i,r,t,i*4);return e.boxed=!0,t}function dl(e,t,r){const i=t*4;return e[i+2]>r[0]&&e[i]<r[2]&&e[i+3]>r[1]&&e[i+1]<r[3]}function p1(e,t,r,i,a){(e.sc!==i||e.donorOf!==a)&&(e.ext.clear(),e.sc=i,e.donorOf=a);const o=e.ext.get(t);if(o!==void 0)return o;const f=e.tidAt.get(t)[0];let s=f+1;for(;s<r&&c[s*P+20]===t;){const p=e.kind[s];if(p===8||p===14||p===15)break;s++}const u=ul(f,s,r,a,!0),d=u?[u.px0/i,(u.top-(u.pb0+u.h))/i,(u.px0+u.w)/i,(u.top-u.pb0)/i]:null;return e.ext.set(t,d),d}function m1(e){const t=c[e*P+20]|0,r=mt();if(t>=At)return!0;if(t>ve){const i=Ge.get(t-ve);if(!i||!(r?i.wgpuView&&!(Ee&&Ee.pendingMipTex&&Ee.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&Z!==0){const a=ae[Z],o=a&&a.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>yr)return!0;if(t>0&&Math.round(c[e*P+5])!==9){const i=ft.get(t);if(!i||!(r?i.wgpuView&&!(Ee&&Ee.pendingMipTex&&Ee.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&Z!==0){const a=ae[Z],o=a&&a.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function Zp(e,t,r,i,a=null){const o=xi(),l=oa;l[0]=i.px0/o,l[1]=(i.top-(i.pb0+i.h))/o,l[2]=(i.px0+i.w)/o,l[3]=(i.top-i.pb0)/o;const f=Ds(t),s=mc(f),u=f.kind,d=f.wide,p=[];let g=!1;for(let y=0;y<32;y++){let E=!1;const A=(y&1)===1;for(let R=A?0:f.wideN-1;A?R<f.wideN:R>=0;R+=A?1:-1){const M=d[R];if(M>=e||!dl(s,M,l))continue;const F=M*P,S=c[F+20];if(S<0){if(p.indexOf(S)>=0)continue;if(p.length>=32)return!1;p.push(S);const k=p1(f,S,t,o,a);k&&(k[0]<l[0]&&(l[0]=k[0],E=!0),k[1]<l[1]&&(l[1]=k[1],E=!0),k[2]>l[2]&&(l[2]=k[2],E=!0),k[3]>l[3]&&(l[3]=k[3],E=!0))}else if(u[M]===8){let k=Math.round(c[F+12]);k<0&&(k=0),M+1+k>e&&(k=e-M-1);for(let C=M+1;C<=M+k;C++){const H=u[C],L=C*P;if(H===7&&c[L+23]<0){const[I,B,q,z]=Yl(c,L);I-q<l[0]&&(l[0]=I-q,E=!0),B-z<l[1]&&(l[1]=B-z,E=!0),I+q>l[2]&&(l[2]=I+q,E=!0),B+z>l[3]&&(l[3]=B+z,E=!0)}else if(H===7||(H===10||H===11||H===18)&&c[L+23]>0){const I=c[L+23]+4;c[L+21]-I<l[0]&&(l[0]=c[L+21]-I,E=!0),c[L+22]-I<l[1]&&(l[1]=c[L+22]-I,E=!0),c[L+21]+I>l[2]&&(l[2]=c[L+21]+I,E=!0),c[L+22]+I>l[3]&&(l[3]=c[L+22]+I,E=!0)}}}else if(u[M]===7&&c[F+23]<0){const[k,C,H,L]=Yl(c,F);k-H<l[0]&&(l[0]=k-H,E=!0),C-L<l[1]&&(l[1]=C-L,E=!0),k+H>l[2]&&(l[2]=k+H,E=!0),C+L>l[3]&&(l[3]=C+L,E=!0)}else{const k=c[F+23]+4,C=c[F+21]-k,H=c[F+22]-k,L=c[F+21]+k,I=c[F+22]+k;C<l[0]&&(l[0]=C,E=!0),H<l[1]&&(l[1]=H,E=!0),L>l[2]&&(l[2]=L,E=!0),I>l[3]&&(l[3]=I,E=!0)}}if(!E){g=!0;break}}if(!g)return!1;pn.length<e&&(pn=new Int32Array(Math.max(e,pn.length*2)));const m=t-r;let h=0,_=!1,v=0,b=0,w=0;for(let y=0;y<e;y++){const E=u[y];if(E===8){let R=Math.round(c[y*P+12]);if(R<0&&(R=0),y+1+R>e&&(R=e-y-1),_||dl(s,y,l))for(let M=y;M<=y+R;M++){if(m1(M))return!1;pn[v++]=M,w+=P}y+=R;continue}E===14&&(h===0&&(_=dl(s,y,l)),h++);const A=_||dl(s,y,l);if(E===15&&h>0&&--h===0&&(_=!1),!!A){if(m1(y))return!1;pn[v++]=y,w+=P}}b=Zw(b);for(let y=0;y<b;y+=2)w+=(Pt[y+1]-Pt[y])*P;return la=w,sa=v,gs=b,!0}function h1(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function Zw(e){if(e<=2)return e;let t=!0;for(let a=2;a<e;a+=2)if(Pt[a]<=Pt[a-1]){t=!1;break}if(t)return e;const r=[];for(let a=0;a<e;a+=2)r.push([Pt[a],Pt[a+1]]);r.sort((a,o)=>a[0]-o[0]||a[1]-o[1]);let i=0;for(const[a,o]of r)i>0&&a<=Pt[i-1]?o>Pt[i-1]&&(Pt[i-1]=o):(Pt[i++]=a,Pt[i++]=o);return i}function g1(e,t,r,i){if(x.env("INVAR_GLASS_SHIFT")==="0")return null;const a=e.grab;if(!a||a.contained||t.contained||a.progressive||t.progressive||a.w!==t.w||a.h!==t.h||a.top!==t.top||a.visX!==t.visX||a.visY!==t.visY||a.visW!==t.visW||a.visH!==t.visH||a.k!==t.k||a.dualScale!==t.dualScale||a.dualW!==t.dualW||a.dualWsp!==t.dualWsp||a.n!==t.n||a.through!==t.through||a.sg!==t.sg||a.sp!==t.sp)return null;const o=r*P;if(e.gkind!==c[o+5]||e.gw!==c[o+2]||e.gh!==c[o+3])return null;const l=c[o]-e.gx,f=c[o+1]-e.gy;if(l===0&&f===0||!(i>0))return null;const s=l*i,u=-f*i,d=Math.round(s),p=Math.round(u);if(Math.abs(s-d)>1/256||Math.abs(u-p)>1/256||t.px0-a.px0!==d||t.pb0-a.pb0!==p)return null;const g=1e-4;if(Math.abs(t.gb[0]-(a.gb[0]+l))>g||Math.abs(t.gb[2]-(a.gb[2]+l))>g||Math.abs(t.gb[1]-(a.gb[1]+f))>g||Math.abs(t.gb[3]-(a.gb[3]+f))>g)return null;for(let m=0;m<t.n;m++){const h=m*4;if(Math.abs(t.shape[h]-(a.shape[h]+l))>g||Math.abs(t.shape[h+1]-(a.shape[h+1]+f))>g||t.shape[h+2]!==a.shape[h+2]||t.shape[h+3]!==a.shape[h+3])return null;for(let _=0;_<4;_++)if(t.rad[h+_]!==a.rad[h+_])return null}return[l,f]}function eE(e){const t=Math.round(c[e+5]);if(t===7)return!0;const r=c[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(c[e+21]===0&&c[e+22]===0&&r<-.5&&r>-2.5):!1}function tE(e,t,r,i,a){if(Math.round(c[e+5])!==0||!(c[e+2]>=0&&c[e+3]>=0&&c[e+6]<=0&&c[e+11]>=1)||c[e+4]!==0||c[e+20]!==0||c[e+21]!==0||c[e+22]!==0||c[e+23]!==0||c[e+32]!==0||c[e+36]!==0||c[e+37]!==0||c[e+38]!==0||c[e+39]!==0||c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+24]<0||c[e+25]<0||c[e+26]<0||c[e+27]<0||c[e+44]<0||c[e+45]<0||c[e+46]<0||c[e+47]<0||c[e]>t||c[e+1]>r||c[e]+c[e+2]<i||c[e+1]+c[e+3]<a||c[e+16]>t||c[e+17]>r||c[e+18]<i||c[e+19]<a)return!1;if(c[e+60]!==0||c[e+61]!==0||c[e+62]!==0||c[e+63]!==0||c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0){const f=Math.max(c[e+24],c[e+25],c[e+26],c[e+27]),s=f>0?1.75*f+1:0;if(c[e+60]>t-s||c[e+61]>r-s||c[e+62]<i+s||c[e+63]<a+s)return!1}const l=Math.max(c[e+44],c[e+45],c[e+46],c[e+47]);if(l>0){const f=1.75*l+1;if(c[e+40]>t-f||c[e+41]>r-f||c[e+42]<i+f||c[e+43]<a+f)return!1}return!0}function em(e,t,r,i,a,o,l,f,s,u,d,p){let m=0;if(a>=0)for(let _=0;_<4;_++){const v=c[e+a+_],b=t[r+a+_];if(v!==b)return!1;v<0&&(p=!0),v>m&&(m=v)}const h=m>0?1.75*m+1:0;for(let _=0;_<4;_++){const v=c[e+i+_],b=t[r+i+_],w=_&1?l:o;if(Math.abs(b)>=1e8){if(v!==b)return!1;continue}if(Math.abs(v-(b+w))<=1e-4)continue;if(p||v!==b)return!1;const y=_===0?f:_===1?s:_===2?u:d;if(_<2?!(v<=y-h):!(v>=y+h))return!1}return!0}function Ku(e,t,r,i,a,o){const l=Math.fround(i),f=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,s=Math.fround(f*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),p=Math.fround(Math.fround(e[t+2]+f)*l),g=Math.fround(Math.fround(e[t+3]+f)*l),m=Math.max(0,Math.floor(u-s)),h=Math.max(0,Math.floor(d-s)),_=Math.min(a,Math.ceil(u+p)),v=Math.min(o,Math.ceil(d+g));return[m,h,_,v]}function _1(e,t,r,i,a,o,l,f,s,u){const p=Math.min(o.px0/f,l.px0/f,oa[0],oa[0]-i),g=Math.min((o.top-o.pb0-o.h)/f,(l.top-l.pb0-l.h)/f,oa[1],oa[1]-a),m=Math.max((o.px0+o.w)/f,(l.px0+l.w)/f,oa[2],oa[2]-i),h=Math.max((o.top-o.pb0)/f,(l.top-l.pb0)/f,oa[3],oa[3]-a),_=o.px0-l.px0,v=l.pb0-o.pb0;let b=0,w=0;for(let y=0;y<sa;y++){const E=pn[y]*P,A=c[E+20];if(t&&t[y]&&(!(A<0)||A===c[r*P+20]||vr.get(A)!==t[y]))return!1;let R=!0;for(let B=0;B<P;B++)if(!(B===20&&t&&t[y])&&e[w+B]!==c[E+B]){R=!1;break}const M=Math.round(c[E+5]);if(M===15&&b>0&&b--,R){if(b>0||!tE(E,p,g,m,h))return!1;w+=P;continue}if(M===17)return!1;if(M===14){const B=Ku(c,E,Math.abs(c[E+7]),f,s,u),q=Ku(e,w,Math.abs(e[w+7]),f,s,u);if(B[0]-q[0]!==_||B[2]-q[2]!==_||B[1]-q[1]!==v||B[3]-q[3]!==v)return!1}const S=c[E+32]!==0&&c[E+35]<=.5||b>0||M===14,k=eE(E),C=c[E+60]!==0||c[E+61]!==0||c[E+62]!==0||c[E+63]!==0,H=e[w+60]!==0||e[w+61]!==0||e[w+62]!==0||e[w+63]!==0,L=c[E+44]!==0||c[E+45]!==0||c[E+46]!==0||c[E+47]!==0,I=e[w+44]!==0||e[w+45]!==0||e[w+46]!==0||e[w+47]!==0;if(C!==H||L!==I)return!1;for(let B=0;B<P;B++){if(B===20&&t&&t[y])continue;const q=e[w+B],z=c[E+B];if(B===0){if(Math.abs(z-(q+i))>1e-4)return!1}else if(B===1){if(Math.abs(z-(q+a))>1e-4)return!1}else if(B===16){if(!em(E,e,w,16,-1,i,a,p,g,m,h,S))return!1}else{if(B===17||B===18||B===19)continue;if(B===40)if(L){if(!em(E,e,w,40,44,i,a,p,g,m,h,S))return!1}else for(let W=0;W<4;W++){const X=W&1?a:i;if(c[E+40+W]!==e[w+40+W]&&Math.abs(c[E+40+W]-(e[w+40+W]+X))>1e-4)return!1}else{if(B===41||B===42||B===43)continue;if(B===60){if(C&&!em(E,e,w,60,24,i,a,p,g,m,h,S))return!1}else{if(B===61||B===62||B===63)continue;if(B===33||B===34){const W=B===33?i:a;if(c[E+32]!==0){if(Math.abs(z-(q+W))>1e-4)return!1}else if(z!==q&&Math.abs(z-(q+W))>1e-4)return!1}else if(B===52||B===54||B===56||B===58){const W=B===56||B===58?i:a;if(c[E+B+1]!==0||e[w+B+1]!==0){if(Math.abs(z-(q+W))>1e-4)return!1}else if(z!==q)return!1}else if(k&&B===21){if(Math.abs(z-(q+i))>1e-4)return!1}else if(k&&B===22){if(Math.abs(z-(q+a))>1e-4)return!1}else if(z!==q)return!1}}}}M===14&&b++,w+=P}for(let y=0;y<gs;y+=2){const E=Pt[y]*P,A=Pt[y+1]*P;for(let R=E;R<A;R++)if(e[w++]!==c[R])return!1}return!0}function x1(e,t,r){const i=Ye?1:0;for(let a=0;a<an;a++){const o=Tt[a];if(!o.valid||o.gamutP3!==i||o.underN!==la||o.picked!==sa)continue;let l=!0;for(let f=0;f<6;f++)if(o.key[f]!==t[f]){l=!1;break}if(!(!l||!h1(o.grab,e))&&b1(o.under,o.refs,r))return o}for(let a=0;a<an;a++){const o=Tt[a];if(!o.valid||o.gamutP3!==i||o.underN!==la||o.picked!==sa)continue;let l=!0;for(let s=0;s<6;s++)if(o.key[s]!==t[s]){l=!1;break}if(!l)continue;const f=g1(o,e,r,t[2]);if(f&&_1(o.under,o.refs,r,f[0],f[1],e,o.grab,t[2],t[0],t[1]))return o}return null}function b1(e,t,r){let i=0;for(let a=0;a<sa;a++){const o=pn[a]*P,l=c[o+20];if(t&&t[a]){if(!(l<0)||l===c[r*P+20]||vr.get(l)!==t[a])return!1;for(let f=0;f<P;f++)if(f!==20&&e[i+f]!==c[o+f])return!1}else for(let f=0;f<P;f++)if(e[i+f]!==c[o+f])return!1;i+=P}for(let a=0;a<gs;a+=2){const o=Pt[a]*P,l=Pt[a+1]*P;for(let f=o;f<l;f++)if(e[i++]!==c[f])return!1}return!0}const v1=16;let Qn=new Int32Array(0);const ma=new Set,Hu=new Set,pl=new Set,hc=new Map,Ls=new Map;function tm(e,t){return e.px0+e.w+t<=le[0]||e.px0>=le[0]+le[2]+t||e.pb0+e.h+t<=le[1]||e.pb0>=le[1]+le[3]+t}let Ps=0,Cs=!1,Vu=-1;function Yu(e,t,r,i){if(ma.clear(),Ps=0,e<=0)return 0;Qn.length<e&&(Qn=new Int32Array(e)),Qn.fill(0,0,e);const a=new Map;let o=!1;for(let g=0;g<e;){const m=g*P,h=Math.round(c[m+5]);if(h===8){let v=Math.round(c[m+12]);v<0&&(v=0),g+1+v>e&&(v=e-g-1),g+=1+v;continue}const _=c[m+20]|0;_<0&&(a.set(_,(a.get(_)||0)+1),h===5&&c[m+22]<-.5&&(o=!0)),g++}if(!o)return 0;const l=[];let f=-1,s=0,u=0,d=0;const p=1/(i>0?i:1);for(let g=0;g<e;){const m=g*P,h=Math.round(c[m+5]);if(h===8){let v=Math.round(c[m+12]);v<0&&(v=0),g+1+v>e&&(v=e-g-1),g+=1+v;continue}const _=c[m+20]|0;if(_<0&&h===5&&c[m+22]<-.5&&l.length<v1&&c[m+11]<=.001&&c[m+15]>=.999&&Math.abs(c[m+6]-1)<=.001&&c[m+12]===0&&c[m+13]===0&&c[m+14]===0&&c[m+32]===0&&c[m+24]===0&&c[m+25]===0&&c[m+26]===0&&c[m+27]===0&&c[m+44]===0&&c[m+45]===0&&c[m+46]===0&&c[m+47]===0&&c[m+4]===0&&c[m+36]===0&&c[m+37]===0&&c[m+38]===0&&c[m+39]===0){const v=Math.max(c[m],c[m+16]),b=Math.max(c[m+1],c[m+17]),w=Math.min(c[m]+c[m+2],c[m+18]),y=Math.min(c[m+1]+c[m+3],c[m+19]);w>v&&y>b&&a.get(_)===1&&(l.push({idx:g,tid:_,vx0:v,vy0:b,vx1:w,vy1:y}),ma.add(_))}if((h===5||h===6)&&_<0){let v=0;if(h===6){const b=c[m+7]<0?0:Math.abs(c[m+7]),y=c[m+7]>=-.001&&c[m+7]<=.1&&c[m+11]<.12&&c[m+11]>.01&&b<.1?1.2:b,E=Math.abs(c[m+7])<.01&&c[m+11]>.005&&c[m+11]<.31?2.2:1;v=3*y+c[m+21]*E*(1+Math.abs(c[m+22]))+Math.max(c[m+23],0)+2}_!==u?(f=g,s=h,u=_,d=v):h===6&&v>d&&(d=v)}else if((h===2||h===7||h===10||h===11||h===18)&&c[m+23]<0&&c[m+32]===0&&s===6&&l.length>0){const v=Math.max(c[m],0),b=Math.max(c[m+1],0),w=Math.min(c[m]+c[m+2],t),y=Math.min(c[m+1]+c[m+3],r);if(w>v&&y>b){let E,A,R,M;h===2||h===7?[E,A,R,M]=Yl(c,m):h===10?(E=c[m]+c[m+2]*.5,A=c[m+1]+c[m+3]*.5,R=M=Math.max(-c[m+23]*.5,1)):(E=c[m]+c[m+2]*.5+c[m+6],A=c[m+1]+c[m+3]*.5+c[m+7],R=M=Math.max(-c[m+23]*.5,1));const F=[Math.max(E-.76*R-p,0),Math.max(A-.6*M-p,0),Math.min(E+.76*R+p,t),Math.min(A+.6*M+p,r)];if(F[2]>F[0]&&F[3]>F[1]){const S=Math.min(v,F[0]),k=Math.min(b,F[1]),C=Math.max(w,F[2]),H=Math.max(y,F[3]),L=[F[0]-d,F[1]-d,F[2]+d,F[3]+d];for(let I=l.length-1;I>=0;I--){const B=l[I];if(!(B.idx>=f)&&B.vx0<=S&&B.vy0<=k&&B.vx1>=C&&B.vy1>=H){let q=!1,z=B.idx+1,W=0,X=!1;for(let V=B.idx+1;V<f;){const $=V*P,se=Math.round(c[$+5]);if(se===12){X=!1,V++;continue}if(se===8){let de=Math.round(c[$+12]);if(de<0&&(de=0),V+1+de>e&&(de=e-V-1),c[$+32]!==0){q=!0;break}const _e=Math.max(c[$+7],0)*3+Math.max(c[$+14],0)+4;let xe=c[$],te=c[$+1],G=c[$]+c[$+2],j=c[$+1]+c[$+3];for(let fe=V+1;fe<V+1+de;fe++){const pe=fe*P;Math.round(c[pe+5])===12||c[pe+2]<=0||c[pe+3]<=0||(c[pe]<xe&&(xe=c[pe]),c[pe+1]<te&&(te=c[pe+1]),c[pe]+c[pe+2]>G&&(G=c[pe]+c[pe+2]),c[pe+1]+c[pe+3]>j&&(j=c[pe+1]+c[pe+3]))}if(G+_e>L[0]&&xe-_e<L[2]&&j+_e>L[1]&&te-_e<L[3]){q=!0;break}X=!1,V+=1+de;continue}if(se===9){if(d1(V,V,L)){q=!0;break}X=!1,V++;continue}const ne=c[$+20];if(ne<0?(!X||ne!==W)&&(z=V,W=ne,X=!0):(z=V,X=!1),d1(V,z,L)){q=!0;break}V++}q||(Qn[g]=B.tid,Ps++);break}}}}}g++}return Ps}function rE(e,t){const r=f1(e);let i=-1,a=-1,o=-1,l=-1,f=-1,s=-1;for(let p=0;p<an;p++){if(Hu.has(p)||pl.has(Tt[p]))continue;const g=Tt[p];if((s<0||g.used<Tt[s].used)&&(s=p),g.used>t)continue;const m=g.bt!==null,h=m&&g.bw===r.w&&g.bh===r.h&&g.bf===r.format;g.valid?h&&(o<0||g.used<Tt[o].used)&&(o=p):h?i<0&&(i=p):m?l<0&&(l=p):a<0&&(a=p),(f<0||g.used<Tt[f].used)&&(f=p)}const u=i>=0?i:a>=0?a:o>=0?o:l>=0?l:f>=0?f:s,d=Tt[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const p=d.bt,g=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=p,r.fb=g}else{d.bt&&(n.deleteFramebuffer(d.bfb),n.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const p=Yn(d.bf,d.bw,d.bh);r.t=p.t,r.fb=p.fb}return d}function nE(e,t){t.used=++hs,t.lastFrame=io+1,$w(e,t.bt,t.bw,t.bh)}const vr=new Map;function gc(e,t){const r=c[e*P+20],i=t&&t.valid?t.key:null;vr.has(r)?vr.get(r)!==i&&vr.set(r,null):vr.set(r,i)}function iE(e,t,r,i){(!e.under||e.under.length<la||e.under.length>Math.max(la*4,P*64))&&(e.under=new Float32Array(Math.max(la,P)));const a=e.under;let o=null,l=0;for(let s=0;s<sa;s++){const u=pn[s]*P,d=c[u+20];if(d<0){const p=vr.get(d);if(!p||d===c[i*P+20])return;(o??=[])[s]=p}for(let p=0;p<P;p++)a[l+p]=c[u+p];l+=P}for(let s=0;s<gs;s+=2){const u=Pt[s]*P,d=Pt[s+1]*P;a.set(c.subarray(u,d),l),l+=d-u}e.underN=la,e.picked=sa,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const f=i*P;e.gx=c[f],e.gy=c[f+1],e.gw=c[f+2],e.gh=c[f+3],e.gkind=c[f+5],e.key=r,e.refs=o,e.gamutP3=Ye?1:0,e.valid=!0}function aE(e,t,r,i,a,o,l,f,s=null){Vu=-1;const u=ul(e,t,r,s);if(!u)return gc(e,null),!1;const d=[Bn(),On(),xi(),a,o,l];let p=et===Re?.fb?hc.get(e):null,g=p||Zp(e,r,i,u,s);!p&&g&&(p=x1(u,d,e));let m=!1;if(!p){m=!0,Qw(u),p=rE(u,f);const w=!ze||u.px0>=le[0]&&u.px0+u.w<=le[0]+le[2]&&u.pb0>=le[1]&&u.pb0+u.h<=le[1]+le[3];g&&!br&&w&&(iE(p,u,d,e),p.valid||(g=!1))}gc(e,p),Vu=Tt.indexOf(p),nE(u,p);const h=m&&(g||!vs),_=H_(e,r,u,h,ht,xs,hn,m&&!h,p.valid?p.key:null),v=_.length>0;v&&Nw(_,xs);const b=Dw(e,t,r,h,xs,hn,s);return Op(),m||v||b?Si():(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,ht||Me),gt++),!0}function Si(){n.bindFramebuffer(n.FRAMEBUFFER,et);const e=Pu();n.viewport(0,0-e,Bn(),On()),ze?(n.enable(n.SCISSOR_TEST),n.scissor(le[0],le[1]-e,le[2],le[3])):n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),n.bindVertexArray(Vi),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Un||Me),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,kr),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,ht||Me),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,ca[il]||Me),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,ue.tex[ue.cur]||Me),gt++,ut=null}const Us=4096,w1=16384,E1=2,oE=8,y1=140,ha=new Int32Array(y1*5),sr=new Int32Array(y1*5),bn={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},vn={x0:0,y0:0,x1:0,y1:0},Xt=new Float32Array(4),Fi=[0,0],wn=new Int32Array(11),En=new Int32Array(11),yn=new Int32Array(11),Tn=new Int32Array(11);function T1(e,t,r,i){const a=e.x0+r,o=e.y0+r,l=e.x1-r,f=e.y1-r;if(t<o||t>f||l<=a)return!1;const s=t<(e.y0+e.y1)*.5,u=s?e.r0:e.r3,d=s?e.r1:e.r2,p=s?t-o:f-t;let g=0,m=0;const h=u-r;if(h>0&&p<h){const w=h-p;g=h-Math.sqrt(Math.max(h*h-w*w,0))}const _=d-r;if(_>0&&p<_){const w=_-p;m=_-Math.sqrt(Math.max(_*_-w*w,0))}const v=a+g,b=l-m;return Fi[i]=v,Fi[i+1]=b,v<b}function lE(e,t,r,i){const a=T1(e,t,i,0),o=Fi[0],l=Fi[1],f=T1(e,r,i,0),s=Fi[0],u=Fi[1],d=Math.max(o,s),p=Math.min(l,u);return Fi[0]=d,Fi[1]=p,a&&f&&d<p}function rm(e,t,r,i,a){const o=c[e+2]*.5,l=c[e+3]*.5,f=Math.min(o,l);if(f<=r)return!1;for(let u=0;u<4;u++){const d=c[e+36+u];if(d<0){Xt[u]=Math.min(-d,f)*i;continue}const p=Math.min(d,f);if(p<=0){Xt[u]=0;continue}if(f-p<.25*p)return!1;Xt[u]=Math.min(p*1.25,f)*i}const s=r*i;return a.x0=c[e]*i+s,a.y0=(c[e+1]-t)*i+s,a.x1=(c[e]+c[e+2])*i-s,a.y1=(c[e+1]-t+c[e+3])*i-s,a.r0=Math.max(Xt[0]-s,0),a.r1=Math.max(Xt[1]-s,0),a.r2=Math.max(Xt[2]-s,0),a.r3=Math.max(Xt[3]-s,0),a.x0<a.x1&&a.y0<a.y1}function sE(e,t){for(let r=16;r<P;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&c[e+r]!==c[t+r])return!1;return!0}function R1(e,t,r,i,a,o,l){const f=t===2?c[e+7]*3+2:1;let s=Math.floor((c[e]-f)*r),u=Math.floor((c[e+1]-f)*r),d=Math.ceil((c[e]+c[e+2]+f)*r),p=Math.ceil((c[e+1]+c[e+3]+f)*r);c[e+35]<.5&&(s=Math.max(s,Math.floor(Math.max(c[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(c[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(c[e+18]*r,1e8))),p=Math.min(p,Math.ceil(Math.min(c[e+19]*r,1e8))),(c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0)&&(s=Math.max(s,Math.floor(Math.max(c[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(c[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(c[e+62]*r,1e8))+1),p=Math.min(p,Math.ceil(Math.min(c[e+63]*r,1e8))+1))),vn.x0=Math.max(s,i),vn.y0=Math.max(u,a),vn.x1=Math.min(d,o),vn.y1=Math.min(p,l)}function fE(e,t,r,i,a,o,l,f){for(let W=0;W<4;W++)if(c[e+24+W]>0||c[e+44+W]!==0)return-1;if(c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+35]>.5)return-1;R1(e,0,t,r,i,a,o);const s=c[e+2]*.5,u=c[e+3]*.5,d=Math.min(s,u);for(let W=0;W<4;W++){const X=c[e+36+W];if(X<0){Xt[W]=Math.min(-X,d)*t;continue}const V=Math.min(X,d);if(V<=0){Xt[W]=0;continue}if(d-V<.25*V)return-1;Xt[W]=Math.min(V*1.25,d)*t}const p=E1,g=c[e]*t,m=c[e+1]*t,h=(c[e]+c[e+2])*t,_=(c[e+1]+c[e+3])*t,v=Math.max(Math.ceil(c[e+16]*t)+1,r),b=Math.max(Math.ceil(c[e+17]*t)+1,i),w=Math.min(Math.floor(c[e+18]*t)-1,a),y=Math.min(Math.floor(c[e+19]*t)-1,o),E=vn.x0,A=vn.x1,R=vn.y0,M=vn.y1;let F=Math.ceil(g+p),S=Math.floor(h-p),k=Math.ceil(m+p),C=Math.floor(_-p);if(F<v&&(F=v),S>w&&(S=w),k<b&&(k=b),C>y&&(C=y),F<E||k<R||S>A||C>M||F>=S||k>=C)return-1;let H=Math.ceil(g+Math.max(Xt[0],Xt[3])),L=Math.floor(h-Math.max(Xt[1],Xt[2])),I=Math.ceil(m+Math.max(Xt[0],Xt[1])),B=Math.floor(_-Math.max(Xt[3],Xt[2]));if(H<F&&(H=F),L>S&&(L=S),I<k&&(I=k),B>C&&(B=C),H>L){const W=(H+L)/2|0;H=L=W<F?F:W>S?S:W}if(I>B){const W=(I+B)/2|0;I=B=W<k?k:W>C?C:W}wn[0]=H,En[0]=k,yn[0]=L,Tn[0]=I,wn[1]=F,En[1]=I,yn[1]=S,Tn[1]=B,wn[2]=H,En[2]=B,yn[2]=L,Tn[2]=C,wn[3]=E,En[3]=R,yn[3]=A,Tn[3]=k,wn[4]=E,En[4]=k,yn[4]=H,Tn[4]=I,wn[5]=L,En[5]=k,yn[5]=A,Tn[5]=I,wn[6]=E,En[6]=I,yn[6]=F,Tn[6]=B,wn[7]=S,En[7]=I,yn[7]=A,Tn[7]=B,wn[8]=E,En[8]=B,yn[8]=H,Tn[8]=C,wn[9]=L,En[9]=B,yn[9]=A,Tn[9]=C,wn[10]=E,En[10]=C,yn[10]=A,Tn[10]=M;let q=0,z=0;for(let W=0;W<11;W++){const X=wn[W],V=En[W],$=yn[W],se=Tn[W];if($<=X||se<=V)continue;const ne=z*5;l[ne]=X,l[ne+1]=V,l[ne+2]=$,l[ne+3]=se,l[ne+4]=W<3?1:0,W<3&&(q+=($-X)*(se-V)),z++}return q<f||q<z*w1?-1:z}function cE(e){const t=Math.round(c[e*P+5]);return t===0||t===2}let ju=!0,_c=!0;function A1(e,t,r,i,a,o,l,f,s){if(!ju)return-1;const u=e*P,d=Math.round(c[u+5]);if(c[u+32]!==0||c[u+20]!==0||c[u+23]<0)return-1;if(d===2){if(c[u+12]<-.5)return-1;if(c[u+12]>.5){if(!rm(u,c[u+13],0,r,bn))return-1}else{if(e+1>=t)return-1;const X=u+P;if(Math.round(c[X+5])!==0||c[X+20]!==0||c[X+11]!==1||c[X+22]>0||c[X+6]>0&&c[X+15]!==1||!sE(u,X))return-1;for(let V=0;V<4;V++)if(c[X+24+V]>0||c[X+44+V]>0)return-1;if(c[X+53]!==0||c[X+55]!==0||c[X+57]!==0||c[X+59]!==0||!rm(X,0,0,r,bn))return-1}}else if(d===0){if(c[u+22]>0)return-1;if(c[u+11]>0&&c[u+6]<=0)return Math.abs(c[u+2])*Math.abs(c[u+3])*r*r<w1?-1:fE(u,r,i,a,o,l,f,s);if(c[u+11]!==0||c[u+6]<=0||!rm(u,0,c[u+6],r,bn))return-1}else return-1;R1(u,d,r,i,a,o,l);const p=vn.x0,g=vn.y0,m=vn.x1,h=vn.y1,_=m>p&&h>g?(m-p)*(h-g):0;if(_<=Us)return-1;const v=E1,b=g,w=h;let y=Math.ceil(bn.y0+v),E=Math.floor(bn.y1-v);const A=Math.max(bn.r0,bn.r1),R=Math.max(bn.r2,bn.r3),M=Math.max(p,Math.ceil(bn.x0+v)),F=Math.max(g,y),S=Math.min(m,Math.floor(bn.x1-v)),k=Math.min(h,E);if((S>M&&k>F?(S-M)*(k-F):0)<=2*Us)return-1;let H=y+Math.ceil(A),L=E-Math.ceil(R);H>L&&(H=L=(H+L)/2|0);const I=X=>X<b?b:X>w?w:X;y=I(y),E=I(E),H=I(H),L=I(L);let B=_+Us,q=-1,z=-1;const W=Math.max(H-y,E-L);for(let X=1;X<=32&&(X===1||(W/X|0)>=oE);X*=2){let V=0,$=0;for(let se=0;se<2*X+3;se++){let ne,de;if(y>=E){if(se>0)break;ne=b,de=w}else if(se===0)ne=b,de=y;else if(se<=X)ne=y+((H-y)*(se-1)/X|0),de=y+((H-y)*se/X|0);else if(se===X+1)ne=H,de=L;else if(se<=2*X+1){const te=se-X-2;ne=L+((E-L)*te/X|0),de=L+((E-L)*(te+1)/X|0)}else ne=E,de=w;if(ne>=de)continue;let _e=0,xe=0;if(ne>=y&&de<=E&&lE(bn,ne,de,v)&&(_e=Math.max(p,Math.ceil(Fi[0])),xe=Math.min(m,Math.floor(Fi[1]))),_e>=xe){if(m>p){const te=V*5;sr[te]=p,sr[te+1]=ne,sr[te+2]=m,sr[te+3]=de,sr[te+4]=0,V++,$+=(m-p)*(de-ne)+Us}}else{if(_e>p){const te=V*5;sr[te]=p,sr[te+1]=ne,sr[te+2]=_e,sr[te+3]=de,sr[te+4]=0,V++,$+=(_e-p)*(de-ne)+Us}if(m>xe){const te=V*5;sr[te]=xe,sr[te+1]=ne,sr[te+2]=m,sr[te+3]=de,sr[te+4]=0,V++,$+=(m-xe)*(de-ne)+Us}}}if($<B&&(B=$,z=V,f.set(sr.subarray(0,V*5),0)),q>=0&&$>=q)break;q=$}return z}function ki(e,t){I_(e),n.drawArraysInstanced(n.TRIANGLES,0,6,t)}function xc(e){if(!_c)return!1;const t=e*P;return Math.round(c[t+5])===0&&c[t+6]<=0&&c[t+20]===0&&c[t+21]===0&&c[t+22]===0&&c[t+23]===0&&c[t+24]<=0&&c[t+25]<=0&&c[t+26]<=0&&c[t+27]<=0&&c[t+32]===0&&c[t+4]>=0&&c[t+36]===0&&c[t+37]===0&&c[t+38]===0&&c[t+39]===0&&c[t+44]===0&&c[t+45]===0&&c[t+46]===0&&c[t+47]===0&&c[t+53]===0&&c[t+55]===0&&c[t+57]===0&&c[t+59]===0}function nm(e,t,r,i,a,o){if(!(t>0&&r>0))return!1;const l=e*P;return Math.round(c[l+5])===0&&c[l+2]>0&&c[l+3]>0&&c[l+4]===0&&c[l+6]<=0&&c[l+20]===0&&c[l+21]===0&&c[l+22]===0&&c[l+23]===0&&c[l+24]<=0&&c[l+25]<=0&&c[l+26]<=0&&c[l+27]<=0&&c[l+32]===0&&c[l+36]===0&&c[l+37]===0&&c[l+38]===0&&c[l+39]===0&&c[l+44]===0&&c[l+45]===0&&c[l+46]===0&&c[l+47]===0&&c[l+53]===0&&c[l+55]===0&&c[l+57]===0&&c[l+59]===0&&c[l]<=0&&c[l+1]<=0&&c[l]+c[l+2]>=t&&c[l+1]+c[l+3]>=r&&c[l+16]<=0&&c[l+17]<=0&&c[l+18]>=t&&c[l+19]>=r&&Math.abs(c[l+11]-1)<=1e-6&&Math.abs(c[l+8]-i)<=1e-6&&Math.abs(c[l+9]-a)<=1e-6&&Math.abs(c[l+10]-o)<=1e-6}function uE(e,t,r){const i=Bn(),a=On(),o=xi(),l=Pu(),f=ze?le[0]:0,s=ze?a-(le[1]+le[3]):0,u=ze?le[0]+le[2]:i,d=ze?a-le[1]:a,p=Ke&&Z===0||x.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let g=e;for(let m=e;m<t;m++){if(!cE(m))continue;if(p){const w=m*P;if(Math.round(c[w+5])===0&&c[w+11]>0&&c[w+6]<=0&&(c[w+2]*c[w+3]*o*o<p||c[w+36]===0&&c[w+37]===0&&c[w+38]===0&&c[w+39]===0||c[w+22]!==0||c[w+23]!==0))continue}const h=A1(m,r,o,f,s,u,d,ha,p);if(h<0)continue;m>g&&ki(g,m-g),n.enable(n.SCISSOR_TEST);let _=!1;const v=i/o,b=a/o;for(let w=0;w<h;w++){const y=w*5,E=!!(ha[y+4]&&h_());(w===0||E!==_)&&(Lt(E?za:ut),E&&(fc!==v||cc!==b)&&(n.uniform2f(Sf,v,b),fc=v,cc=b),_=E),n.scissor(ha[y],a-ha[y+3]-l,ha[y+2]-ha[y],ha[y+3]-ha[y+1]),ki(m,1)}_&&Lt(ut),ze?n.scissor(le[0],le[1]-l,le[2],le[3]):n.disable(n.SCISSOR_TEST),g=m+1}t>g&&ki(g,t-g)}const ve=12582912,At=16777216,so=20971520,$u=4194303,M1=1,im=2,am=4,om=8,lm=16,S1=32,rA=64,Qu=-1,F1=1,k1=2,D1=4,L1=8,dE=65536,P1=8,pE=16777216,Rn=16,mE=256,sm=268435456,fm=1048576,C1=1572863,hE=2097151,Ge=new Map;let ml=new Float32Array(P*256);const Jn=new Map;let bc=null,Zn=null;const cm=new Float32Array(64),um=new Float32Array(4);function fo(e){if(e>=At)return null;if(e>ve)return Ge.get(e-ve);if(e>Rl)return Se.get(e-Rl);if(e>yr){const t=tt.get(e-yr);return t&&t.shown&&t.uploadedGen!==t.shownGen&&Fl(t),t}return e?ft.get(e):null}function U1(e,t){for(let r=0;r<t;r++){const i=r*P,a=Math.round(e[i+5]),o=e[i+20]|0;if(o>ve&&o<At&&(a===4||a===17)){const l=Ge.get(o-ve);(!l||!l.topDown)&&(e[i+13]=1-e[i+13],e[i+15]=-e[i+15])}}}const gE=4,_E=1e4,xE=100,N1=1e3,jt=new Set,Ns=new Set;let Di=[],dm=0,vc=1/0,I1=0,B1=0,pm=-1/0;function bE(){let e=0;for(const t of Ge.values())e+=t.w*t.h*(t.isF16?8:4);return e}function O1(){Ge.clear(),jt.clear(),Ns.clear(),Di=[],vc=1/0,pm=-1/0}function G1(e){Ct(e),xa(e),e.fb&&n.deleteFramebuffer(e.fb),e.tex&&n.deleteTexture(e.tex),e.tex=e.fb=null}function vE(e,t,r){performance.now()-I1>=_E&&(vc=1/0);const i=bE()+t*r*4;if(i>=vc||n.isContextLost&&n.isContextLost())return null;const a=n.createTexture(),o=n.createFramebuffer();if(!a||!o)return a&&n.deleteTexture(a),o&&n.deleteFramebuffer(o),null;n.bindTexture(n.TEXTURE_2D,a),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0);const l={tex:a,fb:o,w:t,h:r,isF16:!1,topDown:!1,job:null,unsure:!0,made:performance.now(),asked:!1};return Di.push({id:e,L:l,bytes:i,fence:null}),l}function mm(){if(dm||!Di.length)return;const e=Di[Di.length-1];e.fence||(e.fence=Qo()),dm=setTimeout(()=>{dm=0,he(0,hm)},gE)}function X1(e,t,r){G1(t),Ge.delete(e);for(const i of jt){const a=Ge.get(i);a?.job?.tids.has(ve+e)&&X1(i,a,!0)}r&&(B1=performance.now(),Ns.add(e),vx(e))}function hm(e=!0,t=0){if(K||!n||!Di.length)return;if(n.isContextLost&&n.isContextLost()){Di=[];return}if(e&&!Di.some(l=>l.fence&&Jo(l.fence))){mm();return}const r=Di;Di=[];const i=bt(n),a=performance.now(),o=a-pm<N1;for(const l of r){if(l.fence&&zn(l.fence,!1),Ge.get(l.id)!==l.L||!l.L.fb)continue;n.bindFramebuffer(n.FRAMEBUFFER,l.L.fb);const f=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(f&&!i){l.L.unsure=!1;continue}!f||o?(vc=Math.min(vc,l.bytes),I1=a):pm=a,X1(l.id,l.L,l.id!==t)}n.bindFramebuffer(n.FRAMEBUFFER,null)}function gm(e){for(const t of jt){const r=Ge.get(t)?.job;r&&e(r,t)&&ga(t)}}function Ju(e,t,r){const i=e.get(r);return i?(jt.size&&gm(a=>a.tids.has(t+r)),e.delete(r),No(t+r),i):null}function z1(e,t,r,i){gm(({cells:a})=>{for(let o=0;o<a.length;o+=4)if(a[o]<e+r&&e<a[o]+a[o+2]&&a[o+1]<t+i&&t<a[o+1]+a[o+3])return!0;return!1})}function wc(e,t,r){const i=Ge.get(e);if(!i||!jt.size)return i;const a=i.w!==t||i.h!==r;return gm((o,l)=>l!==e&&o.tids.has(ve+e)&&(a||l>=fm&&l<=hE)),Ge.get(e)}function wE(e,t,r,i,a,o){const l=performance.now(),f=wc(e,t,r),s=f&&f.job?f.job.at:l;let u=f;Ns.delete(e);const d=()=>(n.bindFramebuffer(n.FRAMEBUFFER,null),0),p=()=>(u.unsure&&hm(!1,e),Ge.get(e)===u);if((!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps)&&(u&&G1(u),Ge.delete(e),u=vE(e,t,r),!u||(Ge.set(e,u),f&&l-f.made<xE&&!p())))return d();const g=_r>=0&&e>=fm&&e<=C1&&Math.abs(i-In)<.001&&t===qr&&r===Kr,m={f64:a,count:o,scale:i,whole:g,angle:lr,at:s,pends:null,tids:new Set,cells:[],going:!1},h=()=>{for(let v=0;v<o*P;v+=P){const b=a[v+20]|0,w=Math.round(a[v+5]);(b>yr||b>0&&(w===4||w===17))&&m.tids.add(b),(w===1||w===3||w===7||w===11)&&m.cells.push(a[v+12],a[v+13],a[v+14],a[v+15])}},_=jt.size>0;return _&&h(),_m(u,m)?(m.f64=Float32Array.from(typeof a.subarray=="function"?a.subarray(0,o*P):a),_||h(),u.job=m,jt.delete(e),jt.add(e),No(ve+e),xn(ve+e),lt=!1,mm(),1):p()?(mm(),Zu(e,u,m),1):d()}function _m(e,t,r=new Set){if(r.add(t),Z!==0||Ot||Ke||!Jf()||typeof requestAnimationFrame!="function"||typeof setTimeout!="function"||typeof document<"u"&&document.hidden||performance.now()-t.at>=(ar()?pp:$f))return!1;if(!t.pends){const a=c;try{c=t.f64,Vr++,t.pends=vp(t.count,t.scale).slice(),ku(t.pends)}finally{c=a,Vr++,fn=-1,Qi=0}}let i=!!e.unsure;for(const a of t.pends)Tp(a)||(i=!0);if(jt.size)for(const a of t.tids){const o=a>ve?Ge.get(a-ve):null;o&&o.job&&!r.has(o.job)&&_m(o,o.job,r)&&(i=!0)}return i}function EE(){let e=!1;for(const t of jt){const r=Ge.get(t)?.job?.pends;r&&!r.links&&r.every(Tp)&&Rp(r)}for(const t of jt){const r=Ge.get(t);!r||!r.job?jt.delete(t):_m(r,r.job)?e=!0:Zu(t,r,r.job)}return e}function W1(e,t){for(let r=0;r<e;r++){const i=c[r*P+20]|0;if(i>ve&&i<At&&t(i-ve))return!0}return!1}function ga(e){const t=Ge.get(e);return!t||!t.job||he(0,()=>Zu(e,t,t.job)),t}const xm=e=>e>ve&&e<At?ga(e-ve):fo(e);function Zu(e,t,r){const{f64:i,count:a,scale:o}=r,l=t.w,f=t.h;r.going=!0;for(const R of r.tids){const M=R>ve?Ge.get(R-ve):null;M&&M.job&&!M.job.going&&Zu(R-ve,M,M.job)}if(Ge.get(e)!==t||(t.job=null,jt.delete(e),t.unsure&&(hm(!1),Ge.get(e)!==t)))return;r.pends&&r.pends.links&&Fu(r.pends,!1),Rp(r.pends);const s=a*P;if(ml.length<s+P&&(ml=new Float32Array(s*2+P)),s>0){if(typeof i.subarray=="function")ml.set(i.subarray(0,s),0);else for(let R=0;R<s;R++)ml[R]=i[R];U1(ml,a)}ml.fill(0,s,s+P),Vr++;const u=c,d=et,p=qr,g=Kr,m=In,h=ze,_=le[0],v=le[1],b=le[2],w=le[3],y=br,E=_r,A=lr;try{c=ml,et=t.fb,r.angle!==A&&(lr=r.angle,gt++),_r=r.whole?0:-1,r.whole&&Bp(a,hn),$t=-1,D0(a),L0(a,0,0,0,!1,0,l,f,o,!1)}finally{Ke?.turn?.pend.done&&!Ke.fence&&hr(Ke),lr=A,c=u,Vr++,fn=-1,Qi=0,et=d,_r=E,$t=-1,qr=p,Kr=g,In=m,ze=h,le[0]=_,le[1]=v,le[2]=b,le[3]=w,br=y,gt++,n.bindFramebuffer(n.FRAMEBUFFER,null)}E_(),t.gamutP3=Ye?1:0,t.topDown=!1,Ct(t),No(ve+e),xn(ve+e),lt=!1,t.asked&&(t.asked=!1,queueMicrotask(()=>{!K&&we&&we(qv,e,0)}))}x.layerSupported=()=>J==="webgpu"?mt()?1:0:Dn()?1:0,x.layerRender=(e,t,r,i,a,o)=>{ah(a,o)&&(a=Er,o=cr);const l=lr;return he(0,()=>{const f=lr,s=l!==f;s&&(lr=l,mt()||gt++);try{if(mt())return NR(e,t,r,i,a,o);if(!n||e<=0||e>=At-ve||t<=0||r<=0||!(i>0)||o<0)return 0;for(let u=0;u<o;u++)if((a[u*P+20]|0)>=At)return 0;return wE(e,t,r,i,a,o)}finally{s&&(lr=f,mt()||gt++)}})||0},x.layerReady=e=>{if(mt())return 1;const t=Ge.get(e);return t&&t.job&&(t.asked=!0),t&&!t.job?1:0},x.layerDestroy=e=>{he(0,()=>{const t=Ju(Ge,ve,e);t&&(t.gpu3dWgpu&&Ee&&Ee.backend&&Ee.backend.gpu3dDestroyLayer&&Ee.backend.gpu3dDestroyLayer(t),Ct(t),xa(t),t.wgpuTex&&Sr(t.wgpuTex),n&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex)),xn(ve+e),lt=!1,Hp(!0))})},x.layerReadRgba=(e,t)=>he(0,()=>{if(J==="webgpu"||!n||(e|0)<=0||!t||!t.byteLength)return 0;const r=ga(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const i=r.w|0,a=r.h|0,o=i*4,l=o*a;if(l<=0||t.byteLength<l)return 0;const f=n.getParameter(n.READ_FRAMEBUFFER_BINDING),s=n.getParameter(n.PACK_ALIGNMENT);try{if(bt(n),n.bindFramebuffer(n.READ_FRAMEBUFFER,r.fb),n.getError()!==n.NO_ERROR)return 0;if(n.pixelStorei(n.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(n.readPixels(0,0,i,a,n.RGBA,n.FLOAT,u),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)for(let d=0;d<l;d++){const p=u[d];t[d]=p>0?p>=1?255:Math.round(p*255):0}else for(let d=0;d<a;d++){const p=(a-1-d)*o,g=d*o;for(let m=0;m<o;m++){const h=u[p+m];t[g+m]=h>0?h>=1?255:Math.round(h*255):0}}}else{const u=new Uint8Array(l);if(n.readPixels(0,0,i,a,n.RGBA,n.UNSIGNED_BYTE,u),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)t.set(u);else for(let d=0;d<a;d++){const p=(a-1-d)*o;t.set(u.subarray(p,p+o),d*o)}}return l}finally{n.pixelStorei(n.PACK_ALIGNMENT,s||4),n.bindFramebuffer(n.READ_FRAMEBUFFER,f)}})||0,x.layerUploadRgba=(e,t,r,i)=>he(0,()=>{if(J==="webgpu")return Ee&&Ee.backend&&Ee.backend.layerUploadRgba&&Ee.backend.layerUploadRgba(e|0,t|0,r|0,i)?1:0;const a=t|0,o=r|0;if(!n||(e|0)<=0||a<=0||o<=0||a>16384||o>16384||!i)return 0;const l=a*4,f=l*o;if(i.byteLength<f)return 0;ga(e|0);let s=wc(e|0,a,o);if(s&&s.isF16)return 0;const u=!!(s&&s.tex&&s.fb&&s.w===a&&s.h===o);if(!u){const S=n.getParameter(n.MAX_TEXTURE_SIZE)|0;if(S<=0||a>S||o>S)return 0}const d=new Uint8Array(f);for(let S=0;S<o;S++){const k=(o-1-S)*l;d.set(i.subarray(k,k+l),S*l)}const p=n.getParameter(n.ACTIVE_TEXTURE),g=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),m=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING),h=n.getParameter(n.UNPACK_ALIGNMENT),_=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),v=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),b=n.getParameter(n.UNPACK_ROW_LENGTH),w=n.getParameter(n.UNPACK_SKIP_ROWS),y=n.getParameter(n.UNPACK_SKIP_PIXELS);n.activeTexture(n.TEXTURE0);const E=n.getParameter(n.TEXTURE_BINDING_2D);let A=!0,R=null,M=null;try{if(!u)for(;n.getError()!==n.NO_ERROR;);if(n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),u?(n.bindTexture(n.TEXTURE_2D,s.tex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,a,o,n.RGBA,n.UNSIGNED_BYTE,d),s.mipmaps&&n.generateMipmap(n.TEXTURE_2D)):(R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,a,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texSubImage2D(n.TEXTURE_2D,0,0,0,a,o,n.RGBA,n.UNSIGNED_BYTE,d),M=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,M),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0),A=!!R&&!!M&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE),!u&&n.getError()!==n.NO_ERROR)for(A=!1;n.getError()!==n.NO_ERROR;);}catch{A=!1}finally{n.pixelStorei(n.UNPACK_ALIGNMENT,h||4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!_),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!v),n.pixelStorei(n.UNPACK_ROW_LENGTH,b|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,w|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,y|0),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,m),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,g)}let F=E;return u||(A?(s&&(Ct(s),xa(s),F===s.tex&&(F=null),s.fb&&n.deleteFramebuffer(s.fb),s.tex&&n.deleteTexture(s.tex)),s={tex:R,fb:M,w:a,h:o,isF16:!1,f16Oom:!1,topDown:!1},Ge.set(e|0,s)):(M&&n.deleteFramebuffer(M),R&&n.deleteTexture(R))),n.bindTexture(n.TEXTURE_2D,F),n.activeTexture(p),A?(s.gamutP3=Ye?1:0,s.topDown=!1,Ct(s),No(ve+(e|0)),xn(ve+(e|0)),lt=!1,1):0})||0;const Or=new Map;let yE=1;function e0(e,t=!1){if(!Or.size)return;const r=[...Or.entries()];Or.clear();const i=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,i.push(o)));if(!i.length||K||!we)return;const a=()=>{for(let o=0;o<i.length&&!(K||!we);o++)we(Vf,i[o],-1);K||x.requestFrame()};t?queueMicrotask(a):a()}x.layerReadStart=e=>{const t=e|0;if(t<=0||K)return 0;const r=Ge.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const i=r.w|0,a=r.h|0,o=yE++;if(mt()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:Dt,cancelled:!1,notified:!1,data:null,w:i,h:a};return Or.set(o,u),V2(t).then(d=>{if(!(u.cancelled||u.notified||K||Or.get(o)!==u)){if(u.deviceGen!==Dt||!d||!d.px){Or.delete(o),u.notified=!0,we&&we(Vf,o,-1),x.requestFrame();return}u.data=d.px,u.notified=!0,we&&we(Vf,o,d.px.byteLength),x.requestFrame()}},()=>{u.cancelled||u.notified||K||Or.get(o)!==u||(Or.delete(o),u.notified=!0,we&&we(Vf,o,-1),x.requestFrame())}),o}const l=new Uint8Array(i*a*4);if(x.layerReadRgba(t,l)!==l.byteLength)return 0;const s={layerId:t,layerGen:0,deviceGen:Dt,cancelled:!1,notified:!1,data:l,w:i,h:a};return Or.set(o,s),queueMicrotask(()=>{s.cancelled||s.notified||K||Or.get(o)!==s||(s.notified=!0,we&&we(Vf,o,l.byteLength),x.requestFrame())}),o},x.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const i=Or.get(r);if(!i||i.cancelled||!i.data)return 0;const a=i.data.byteLength;return t.byteLength<a?0:(t.set(i.data),i.data=null,Or.delete(r),a)},x.layerReadCancel=e=>{const t=e|0,r=Or.get(t);r&&(r.cancelled=!0,r.data=null,Or.delete(t))},x.layerReadRgbaAsync=async e=>{if(mt())return V2(e|0);const t=Ge.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return x.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const TE=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,RE=`#version 300 es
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
`,AE=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function q1(e){if(!n||!e||!e.src)return!1;const t=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(t,TE),n.compileShader(t),!n.getShaderParameter(t,n.COMPILE_STATUS))return n.deleteShader(t),!1;const r=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(r,RE+e.src+AE),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return console.error("invar custom shader compile failed:",n.getShaderInfoLog(r)),n.deleteShader(t),n.deleteShader(r),!1;const i=n.createProgram();return n.attachShader(i,t),n.attachShader(i,r),n.linkProgram(i),n.deleteShader(t),n.deleteShader(r),n.getProgramParameter(i,n.LINK_STATUS)?(e.prog&&n.deleteProgram(e.prog),e.prog=i,e.uRes=n.getUniformLocation(i,"invar_res"),e.uData=n.getUniformLocation(i,"u_data"),e.uFlip=n.getUniformLocation(i,"u_flip"),e.uTex=[n.getUniformLocation(i,"u_tex0"),n.getUniformLocation(i,"u_tex1"),n.getUniformLocation(i,"u_tex2"),n.getUniformLocation(i,"u_tex3")],!0):(console.error("invar custom shader link failed:",n.getProgramInfoLog(i)),n.deleteProgram(i),!1)}function bm(){const e=Ee&&!Ee.lost?Ee.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function vm(e){if(!e)return;n&&e.prog&&n.deleteProgram(e.prog),e.prog=null;const t=bm();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}x.shaderCreate=(e,t,r="")=>he(0,()=>{if(K||!Q||e<=0||typeof t!="string"||!t)return 0;const i={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(J==="webgpu"||J==="pending"){const a=J==="webgpu"?bm():null;if(i.wgsl&&(J==="pending"||a&&a.shaderCreate(i)))return vm(Jn.get(e)),Jn.set(e,i),1;if(i.wgpu=null,!ui("wgpu-custom-shader",J==="webgpu"||If,!0))return 0}return!n||!q1(i)?0:(vm(Jn.get(e)),Jn.set(e,i),1)})||0,x.shaderDestroy=e=>{he(0,()=>{const t=Jn.get(e);t&&(Jn.delete(e),vm(t))})},x.shaderRun=(e,t,r,i,a,o,l,f,s)=>he(0,()=>{if(J==="webgpu"){const y=Jn.get(e);if(!y||e<=0||t<=0||r<=0||i<=0)return 0;const E=bm(),A=E&&y.wgsl?E.shaderRun(y,t,r,i,a,o,l,f,s):-1;if(A!==-1)return A?1:0;if(J==="webgpu"&&!ui("wgpu-custom-shader",!0,!0))return 0}if(J==="pending"||!n||e<=0||t<=0||r<=0||i<=0)return 0;const u=Math.min(4,Math.max(0,f|0)),d=ve+t;for(let y=0;y<u;y++){const E=l[y]|0;if(E===d||E>=At)return 0;if(E>=ve){const A=ga(E-ve);if(!A||!A.tex)return 0}}const p=Jn.get(e);if(!p||!p.prog&&!q1(p))return 0;Zn===null&&(Zn=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),ga(t);let g=wc(t,r,i);const m=!g||g.w!==r||g.h!==i,h=!m&&!!g.f16Oom,_=(s&1)!==0&&Zn&&!h,v=(s&2)!==0;if(!m&&g.topDown&&g.isF16===_&&!!g.mipmaps===v&&!l0(g,t,!1))return 0;if(m||g.isF16!==_||!!g.mipmaps!==v){const y=v?32-Math.clz32(Math.max(r,i)):1;g&&(Ct(g),xa(g),g.fb&&n.deleteFramebuffer(g.fb),g.tex&&n.deleteTexture(g.tex));let E=_,A=!1,R=null,M=null;if(E){bt(n),R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,y,n.RGBA16F,r,i);let F=!1,S=!1,k;for(;(k=n.getError())!==n.NO_ERROR;)k===n.OUT_OF_MEMORY?F=!0:S=!0;let C=n.FRAMEBUFFER_UNSUPPORTED;if(!F&&!S){for(n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,v?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0);(k=n.getError())!==n.NO_ERROR;)k===n.OUT_OF_MEMORY?F=!0:S=!0;!F&&!S&&(C=n.checkFramebufferStatus(n.FRAMEBUFFER))}if(F||S||C!==n.FRAMEBUFFER_COMPLETE)for(M&&n.deleteFramebuffer(M),R&&n.deleteTexture(R),R=null,M=null,E=!1,F&&!S?A=!0:Zn=!1;n.getError()!==n.NO_ERROR;);}if(!R&&(R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,y,n.RGBA8,r,i),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,v?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE))return n.deleteFramebuffer(M),n.deleteTexture(R),n.bindFramebuffer(n.FRAMEBUFFER,null),0;g={tex:R,fb:M,w:r,h:i,isF16:E,mipmaps:v,mips:y,f16Oom:A,topDown:!1},Ge.set(t,g)}bc||(bc=n.createVertexArray()),cm.fill(0);const b=Math.min(64,Math.max(0,o|0));for(let y=0;y<b;y++)cm[y]=a[y];um.fill(0);const w=[Me,Me,Me,Me];for(let y=0;y<u;y++){const E=l[y]|0;if(E<=0)continue;const A=fo(E);A&&A.tex&&(w[y]=A.tex,E>ve&&!A.topDown&&(um[y]=1))}n.bindFramebuffer(n.FRAMEBUFFER,g.fb),n.viewport(0,0,r,i),n.disable(n.SCISSOR_TEST),n.disable(n.BLEND),Lt(p.prog),p.uRes&&n.uniform2f(p.uRes,r,i),p.uData&&n.uniform4fv(p.uData,cm),p.uFlip&&n.uniform4fv(p.uFlip,um);for(let y=0;y<4;y++)n.activeTexture(n.TEXTURE0+y),n.bindTexture(n.TEXTURE_2D,w[y]),p.uTex[y]&&n.uniform1i(p.uTex[y],y);n.bindVertexArray(bc),n.drawArrays(n.TRIANGLES,0,3),v&&(n.bindTexture(n.TEXTURE_2D,g.tex),n.generateMipmap(n.TEXTURE_2D));for(let y=0;y<4;y++)n.activeTexture(n.TEXTURE0+y),n.bindTexture(n.TEXTURE_2D,Me);return n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),Lt(null),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),ut=null,gt++,g.gamutP3=void 0,g.topDown=!1,Ct(g),No(ve+t),xn(ve+t),lt=!1,1})||0;let wm=null,Is=null,Bs=null,Os=null,Gs=null,Mt=null;function ME(){if(wm===n&&Is&&Bs&&Os&&Gs)return!0;wm=null,Is=null,Bs=null,Os=null,Gs=null,Mt=null;const e=`#version 300 es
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
}`,r=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(r,e),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return n.deleteShader(r),!1;const i=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))return n.deleteShader(r),n.deleteShader(i),!1;const a=n.createProgram();return n.attachShader(a,r),n.attachShader(a,i),n.linkProgram(a),n.deleteShader(r),n.deleteShader(i),n.getProgramParameter(a,n.LINK_STATUS)?(Is=a,Mt={view:n.getUniformLocation(a,"u_view"),sel1:n.getUniformLocation(a,"u_sel1"),sel2:n.getUniformLocation(a,"u_sel2"),tint:n.getUniformLocation(a,"u_tint"),params:n.getUniformLocation(a,"u_params"),flip:n.getUniformLocation(a,"u_flip"),t0:n.getUniformLocation(a,"u_t0"),t1:n.getUniformLocation(a,"u_t1")},Bs=n.createVertexArray(),Os=n.createBuffer(),Gs=n.createBuffer(),wm=n,!0):(n.deleteProgram(a),!1)}function co(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}x.meshDrawBatch=(e,t,r,i,a,o,l,f,s,u)=>he(0,()=>{if(J==="webgpu")return Ee&&Ee.backend&&Ee.backend.meshDrawBatch(e,t,r,i,a,o,l,f,s,u)?1:0;if(!n||e<=0||t<=0||r<=0||o<0||f<0||u<0||o>0&&(!a||a.length<o*4)||f>0&&(!l||l.length<f)||u>0&&(!s||s.length<u*24))return 0;const d=ve+e;for(let m=0;m<u;m++){const h=m*24,_=co(s[h]),v=co(s[h+1]),b=co(s[h+2]),w=co(s[h+3]),y=co(s[h+4]),E=co(s[h+5]),A=co(s[h+6]);if(_===null||v===null||b===null||w===null||y===null||E===null||A===null||w===d||y===d||w>=At||y>=At||E<0||E>6||A<0||A>2||v<3||_<0||v>f-_||b<0||b>=o)return 0;const R=o-b;for(let M=0;M<v;M++){const F=l[_+M];if(F<0||F>=R)return 0}}if(jt.size)for(let m=0;m<u;m++)xm(s[m*24+3]),xm(s[m*24+4]);if(!ME())return 0;ga(e);let p=wc(e,t,r);if(p&&p.isF16)return 0;let g=!1;if(!p||p.w!==t||p.h!==r){g=!0,p&&(Ct(p),xa(p),p.fb&&n.deleteFramebuffer(p.fb),p.tex&&n.deleteTexture(p.tex));const m=n.createTexture();n.bindTexture(n.TEXTURE_2D,m),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const h=n.createFramebuffer();if(n.bindFramebuffer(n.FRAMEBUFFER,h),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,m,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return n.deleteFramebuffer(h),n.deleteTexture(m),n.bindFramebuffer(n.FRAMEBUFFER,null),0;p={tex:m,fb:h,w:t,h:r,isF16:!1,f16Oom:!1,topDown:!1},Ge.set(e,p)}if(!i&&!g&&p.topDown&&!l0(p,e,!1))return 0;if(n.bindFramebuffer(n.FRAMEBUFFER,p.fb),n.viewport(0,0,t,r),n.disable(n.SCISSOR_TEST),n.disable(n.CULL_FACE),n.colorMask(!0,!0,!0,!0),(i||g)&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),u>0&&o>0&&f>0&&a&&l){n.enable(n.BLEND),Lt(Is),n.bindVertexArray(Bs),n.bindBuffer(n.ARRAY_BUFFER,Os),n.bufferData(n.ARRAY_BUFFER,a.subarray(0,o*4),n.STREAM_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Gs),n.bufferData(n.ELEMENT_ARRAY_BUFFER,l.subarray(0,f),n.STREAM_DRAW),n.enableVertexAttribArray(0),n.enableVertexAttribArray(1),Mt.t0&&n.uniform1i(Mt.t0,0),Mt.t1&&n.uniform1i(Mt.t1,1);let m=-1,h=-1;for(let _=0;_<u;_++){const v=_*24,b=s[v]|0,w=s[v+1]|0,y=s[v+2]|0;if(w<3||b<0||b+w>f||y<0||y>=o)continue;const E=s[v+3]|0,A=s[v+4]|0;let R=s[v+5]|0;if((R<0||R>6)&&(R=0),R!==m&&(R===0?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA)):R===1?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.DST_COLOR,n.ZERO,n.ZERO,n.ONE)):R===2?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)):(n.colorMask(R===3,R===4,R===5,R===6),n.blendEquationSeparate(n.MAX,n.MAX),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)),m=R),y!==h){const S=y*16;n.vertexAttribPointer(0,2,n.FLOAT,!1,16,S),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,S+8),h=y}Mt.view&&n.uniform4f(Mt.view,s[v+8],s[v+9],s[v+10],s[v+11]),Mt.sel1&&n.uniform4f(Mt.sel1,s[v+12],s[v+13],s[v+14],s[v+15]),Mt.sel2&&n.uniform4f(Mt.sel2,s[v+16],s[v+17],s[v+18],s[v+19]),Mt.tint&&n.uniform4f(Mt.tint,s[v+20],s[v+21],s[v+22],s[v+7]),Mt.params&&n.uniform4f(Mt.params,s[v+6],E>0?1:0,0,0);const M=E>0?fo(E):null,F=A>0?fo(A):null;Mt.flip&&n.uniform2f(Mt.flip,E>ve&&E<At&&!(M&&M.topDown)?1:0,A>ve&&A<At&&!(F&&F.topDown)?1:0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,M&&M.tex?M.tex:Me),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,F&&F.tex?F.tex:Me),n.drawElements(n.TRIANGLES,w,n.UNSIGNED_INT,b*4)}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Me),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,Me),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),Lt(null)}return n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),p.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Me)),ut=null,gt++,p.gamutP3=void 0,p.topDown=!1,Ct(p),No(ve+e),xn(ve+e),lt=!1,1})||0;const K1=[4,8,12,16,4];function H1(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength),r=e.byteLength;let i=0;return{get pos(){return i},len:r,i32(){if(i+4>r)return null;const a=t.getInt32(i,!0);return i+=4,a},f32(){if(i+4>r)return null;const a=t.getFloat32(i,!0);return i+=4,a},bool(){const a=this.i32();return a===0||a===1?a===1:null},str(){const a=this.i32();if(a===null||a<0||a>r-i)return null;const o=a===0?"":xd(e.subarray(i,i+a));return i+=a,o}}}function Em(e){if(!e||!(e.byteLength>0))return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),r=H1(t),i=r.str(),a=r.str(),o=r.str(),l=r.str(),f=r.str();if(i===null||a===null||o===null||l===null||f===null)return null;const s=r.i32();if(s===null||s<0||s>Rn)return null;const u=[];let d=0;for(let G=0;G<s;G++){const j=r.i32(),fe=r.str();if(j===null||j<0||j>=Rn||d&1<<j||fe===null)return null;d|=1<<j,u.push({slot:j,name:fe})}const p=r.i32();if(p===null||p<0||p>Rn)return null;const g=[];let m=0;for(let G=0;G<p;G++){const j=r.i32(),fe=r.i32(),pe=r.str();if(j===null||j<0||j>=Rn||fe===null||fe<0||fe>=Rn||m&1<<j||pe===null)return null;m|=1<<j,g.push({texSlot:j,sampSlot:fe,name:pe})}const h=r.i32(),_=r.i32();if(h===null||h<0||_===null||_<0||_>Rn)return null;const v=[];let b=0;for(let G=0;G<_;G++){const j=r.i32(),fe=r.i32(),pe=r.i32();if(j===null||j<0||j>=Rn||b&1<<j||fe===null||fe<0||fe>4||pe===null||pe<0)return null;b|=1<<j,v.push({location:j,format:fe,offset:pe})}const w=r.i32(),y=r.bool(),E=r.i32(),A=r.i32(),R=r.i32(),M=r.i32(),F=r.bool(),S=r.bool(),k=r.i32(),C=r.bool(),H=r.i32(),L=r.i32(),I=r.i32(),B=r.i32(),q=r.i32(),z=r.i32();if(w===null||w!==0&&w!==3&&w!==7||y===null||E!==1&&E!==4||A===null||A<0||A>2||R===null||R<0||R>2||M===null||M<0||M>1||F===null||S===null||k===null||k<0||k>8||C===null||H===null||L===null||I===null||B===null||q===null||z===null||H<0||H>9||L<0||L>9||I<0||I>4||B<0||B>9||q<0||q>9||z<0||z>4)return null;let W=!1,X=0,V=0,$=[{stride:h,stepMode:0,attrs:v.slice()}],se="",ne="",de="",_e="",xe="",te="";if(r.pos<r.len){const G=r.bool(),j=r.f32(),fe=r.f32(),pe=r.i32();if(G===null||j===null||!Number.isFinite(j)||fe===null||!Number.isFinite(fe)||pe===null||pe<1||pe>P1)return null;W=G,X=j,V=fe,$=[];for(let Fe=0;Fe<pe;Fe++){const je=r.i32(),Ue=r.i32();if(je===null||je<0||Ue!==0&&Ue!==1)return null;$.push({stride:je,stepMode:Ue,attrs:[]})}for(let Fe=0;Fe<_;Fe++){const je=r.i32();if(je===null||je<0||je>=pe)return null;$[je].attrs.push(v[Fe])}}for(let G=0;G<$.length;G++){const j=$[G];for(let fe=0;fe<j.attrs.length;fe++){const pe=j.attrs[fe],Fe=K1[pe.format];if(pe.offset+Fe>j.stride)return null}}return r.pos<r.len&&(se=r.str(),ne=r.str(),de=r.str(),se===null||ne===null||de===null)||r.pos<r.len&&(_e=r.str(),xe=r.str(),te=r.str(),_e===null||xe===null||te===null)||r.pos!==r.len?null:{glslVs:i,glslFs:a,mslSrc:o,mslVs:l,mslFs:f,hlslSrc:se,hlslVs:ne,hlslFs:de,wgslSrc:_e,wgslVs:xe,wgslFs:te,uniformBlocks:u,textureBindings:g,streams:$,attrs:v,colorFormat:w,hasDepth:y,sampleCount:E,topology:A,cullMode:R,frontFace:M,depthTest:F,depthWrite:S,depthCompare:k,blendEnabled:C,srcRgb:H,dstRgb:L,opRgb:I,srcAlpha:B,dstAlpha:q,opAlpha:z,polygonOffsetEnabled:W,polygonOffsetFactor:X,polygonOffsetUnits:V}}function V1(e,t){if(!t||t.byteLength<4||t.byteLength>sm)return null;const r=e?e.length|0:0;if(r<0||r>mE)return null;const i=t instanceof Uint8Array?t:new Uint8Array(t.buffer||t,t.byteOffset||0,t.byteLength),a=new DataView(i.buffer,i.byteOffset,i.byteLength),o=i.byteLength;if(a.getInt32(0,!0)!==r)return null;if(r===0)return o===4?[]:null;const f=new Set;for(let d=0;d<r;d++){const p=e[d]|0;if(p<=0||f.has(p))return null;f.add(p)}let s=4;const u=[];for(let d=0;d<r;d++){if(s+4>o)return null;const p=a.getInt32(s,!0);if(s+=4,p<=0||p>o-s)return null;const g=Em(i.subarray(s,s+p));if(!g)return null;u.push(g),s+=p}return s===o?u:null}function Y1(e,t,r,i,a,o,l){if(!e||!(e.byteLength>0)||t<=0||r<=0||i<=0||o!==1&&o!==4)return null;const f=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),s=H1(f),u=s.i32();if(u!==0&&u!==1)return null;const d=[s.f32(),s.f32(),s.f32(),s.f32()];for(let R=0;R<4;R++)if(d[R]===null||!Number.isFinite(d[R]))return null;const p=s.i32(),g=s.f32();if(p!==0&&p!==1||g===null||!Number.isFinite(g)||g<0||g>1||o===4&&u!==1||a&&p!==1)return null;const m=s.i32(),h=s.i32(),_=s.i32(),v=s.i32();if(m===null||h===null||_===null||v===null||m<0||h<0||_<=0||v<=0||m>t-_||h>r-v)return null;const b=s.i32();if(b===null||b<0||b>dE||b*60>s.len-s.pos)return null;const w=ve+i,y=At+i,E=(l&lm)!==0,A=[];for(let R=0;R<b;R++){const M=s.i32(),F=s.i32();if(M===null||M<=0||F===null||F<1||F>P1)return null;const S=[];for(let te=0;te<F;te++){const G=s.i32();if(G===null||G<=0)return null;S.push(G)}const k=s.i32(),C=s.i32(),H=s.i32(),L=s.i32(),I=s.i32();if(k===null||k<0||C!==0&&C!==1||H===null||H<0||L===null||L<0||I===null||I<0||I>pE)return null;const B=s.i32();if(B===null||B<0||B>Rn)return null;const q=[];let z=0;for(let te=0;te<B;te++){const G=s.i32(),j=s.i32();if(G===null||G<0||G>=Rn||z&1<<G||j===null||j<=0)return null;z|=1<<G,q.push({slot:G,bufId:j})}const W=s.i32();if(W===null||W<0||W>Rn)return null;const X=[];let V=0;const $=new Map;for(let te=0;te<W;te++){const G=s.i32(),j=s.i32(),fe=s.i32(),pe=s.i32();if(G===null||G<0||G>=Rn||j===null||j<0||j>=Rn||V&1<<G||fe===null||fe<=0||pe===null||pe<=0||$.has(j)&&$.get(j)!==pe||fe===w||fe===y||fe===At||fe===so||fe>=so+$u+1||fe>At&&fe<so&&!E)return null;V|=1<<G,$.set(j,pe),X.push({tslot:G,sslot:j,tid:fe,sid:pe})}const se=s.i32(),ne=s.i32(),de=s.i32(),_e=s.i32(),xe=s.i32();if(se!==0&&se!==1||ne===null||de===null||_e===null||xe===null||se===1&&(_e<0||xe<0))return null;A.push({pipeId:M,vbIds:S,ibId:k,ibU32:C===1,count:H,first:L,instCount:I,uniforms:q,textures:X,hasSc:se===1,sx:ne,sy:de,sw:_e,sh:xe})}return s.pos!==s.len?null:{hasCc:u===1,cc:d,hasCd:p===1,cd:g,vx:m,vy:h,vw:_,vh:v,draws:A}}function ym(e){switch(e|0){case 0:return{bpp:4,wgpu:"rgba8unorm",kind:"u8"};case 1:return{bpp:4,wgpu:"rgba8unorm-srgb",kind:"srgb"};case 2:return{bpp:4,wgpu:"rg16float",kind:"f16x2"};case 3:return{bpp:8,wgpu:"rgba16float",kind:"f16x4"};case 6:return{bpp:16,wgpu:"rgba32float",kind:"f32x4"};default:return null}}function j1(e,t,r,i,a,o,l){if(!Number.isInteger(e)||e<=0||e>$u||!Number.isInteger(t)||!Number.isInteger(r)||t<=0||r<=0||l>0&&(t>l||r>l))return null;const f=ym(i);if(!f)return null;const s=!!a;if(i===6&&s||!o||!(o.byteLength>0))return null;const u=t*r*f.bpp;if(!Number.isSafeInteger(u)||u!==o.byteLength)return null;const d=o instanceof Uint8Array?o:new Uint8Array(o.buffer||o,o.byteOffset||0,o.byteLength);return{info:f,wantMips:s,u8:d}}const Tm=new Float32Array(1),$1=new Uint32Array(Tm.buffer);function t0(e){return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function SE(e){return e<=0?0:e>=1?1:e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055}function Rm(e){const t=e*255+.5;return t<=0?0:t>=255?255:t|0}function r0(e){const t=(e&32768)<<16;let r=e>>10&31,i=e&1023,a;if(r===0)if(i===0)a=t;else{for(r=113;(i&1024)===0;)i<<=1,r--;i&=1023,a=t|r<<23|i<<13}else r===31?a=t|2139095040|i<<13:a=t|r+112<<23|i<<13;return $1[0]=a>>>0,Tm[0]}function FE(e){Tm[0]=e;const t=$1[0],r=t>>>16&32768,i=(t>>>23&255)-127+15,a=t&8388607;if(i<=0){if(i<-10)return r;const f=a|8388608,s=14-i;let u=f>>>s;const d=f&(1<<s)-1,p=1<<s-1;return(d>p||d===p&&u&1)&&u++,r|u}if(i>=31)return i===143&&a!==0?r|32256:r|31744;let o=r|i<<10|a>>>13;const l=a&8191;return(l>4096||l===4096&&o&1)&&o++,o}function kE(e,t,r,i,a,o){const l=ym(e);if(!l||e===6)return null;const f=l.bpp,s=new Uint8Array(a*o*f),u=e===2||e===3?new DataView(t.buffer,t.byteOffset,t.byteLength):null,d=e===2||e===3?new DataView(s.buffer,s.byteOffset,s.byteLength):null;for(let p=0;p<o;p++){const g=Math.min(p*2,i-1),m=Math.min(g+1,i-1);for(let h=0;h<a;h++){const _=Math.min(h*2,r-1),v=Math.min(_+1,r-1),b=(g*r+_)*f,w=(g*r+v)*f,y=(m*r+_)*f,E=(m*r+v)*f,A=(p*a+h)*f;if(e===0)for(let R=0;R<4;R++)s[A+R]=Rm((t[b+R]+t[w+R]+t[y+R]+t[E+R])*(.25/255));else if(e===1){for(let R=0;R<3;R++){const M=(t0(t[b+R]/255)+t0(t[w+R]/255)+t0(t[y+R]/255)+t0(t[E+R]/255))*.25;s[A+R]=Rm(SE(M))}s[A+3]=Rm((t[b+3]+t[w+3]+t[y+3]+t[E+3])*(.25/255))}else{const R=e===2?2:4;for(let M=0;M<R;M++){const F=(r0(u.getUint16(b+M*2,!0))+r0(u.getUint16(w+M*2,!0))+r0(u.getUint16(y+M*2,!0))+r0(u.getUint16(E+M*2,!0)))*.25;d.setUint16(A+M*2,FE(F),!0)}}}}return s}function Q1(e,t,r,i,a){const o=[{w:t,h:r,data:i}];if(!a||t<=1&&r<=1)return o;let l=t,f=r,s=i;for(;l>1||f>1;){const u=l>1?l>>1:1,d=f>1?f>>1:1,p=kE(e,s,l,f,u,d);if(!p)return null;o.push({w:u,h:d,data:p}),s=p,l=u,f=d}return o}let _a=null,Xs=0,Am=0,n0=0,Ec=0,J1=0,yc=null,hl=null,gl=null,Li=null;const Pi=new Map,_l=new Map,ei=new Map,uo=[],xl=new Map;function Z1(){return x.env("INVAR_GPU3D_DEBUG")==="1"}const DE=60,po=new Set;function zs(){uo.length=0,Pi.clear(),_l.clear(),ei.clear(),xl.clear(),_a=null,Xs=0,Am=0,n0=0,Ec=0,J1=0,yc=null,hl=null,gl=null,Li=null}function Ct(e){if(!e||!e.gpu3dGl)return;const t=e.gpu3dGl;e.gpu3dGl=null,n&&n===_a&&!(n.isContextLost&&n.isContextLost())&&(t.passFb&&n.deleteFramebuffer(t.passFb),t.depthFb&&n.deleteFramebuffer(t.depthFb),t.resolvedDepthFb&&n.deleteFramebuffer(t.resolvedDepthFb),t.msaaColorRb&&n.deleteRenderbuffer(t.msaaColorRb),t.msaaDepthRb&&n.deleteRenderbuffer(t.msaaDepthRb),t.depthTex&&n.deleteTexture(t.depthTex),t.resolvedDepthTex&&n.deleteTexture(t.resolvedDepthTex))}function xa(e){if(po.delete(e),!e||!e.flip)return;const t=e.flip;e.flip=null,n&&!(n.isContextLost&&n.isContextLost())&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex))}function LE(){const e=n&&n===_a&&!(n.isContextLost&&n.isContextLost());for(const t of Ge.values())Ct(t),xa(t);if(e){for(const t of Pi.values())t.buf&&n.deleteBuffer(t.buf);for(const t of _l.values())t.samp&&n.deleteSampler(t.samp);for(const t of ei.values())mo(t),t.was&&mo(t.was);for(const t of xl.values())t.tex&&n.deleteTexture(t.tex);Li&&n.deleteVertexArray(Li)}zs()}function ti(){return!n||n.isContextLost&&n.isContextLost()?(zs(),!1):(_a!==n&&(zs(),_a=n,Xs=n.getParameter(n.MAX_SAMPLES)|0,Am=n.getParameter(n.MAX_TEXTURE_SIZE)|0,n0=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS)|0,Ec=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS)|0,J1=n.getParameter(n.MAX_VERTEX_ATTRIBS)|0,Zn===null&&(Zn=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),gl=n.DEPTH_COMPONENT32F),!0)}function ex(){if(!ti())return!1;if(yc!==null)return yc;if(!Zn||Xs<4)return yc=!1,!1;let e=!1;const t=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),r=n.getParameter(n.RENDERBUFFER_BINDING);let i=null,a=null;try{bt(n);const o=n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES);for(o&&o.length>0&&o[0]>=4&&(i=n.createRenderbuffer(),a=n.createFramebuffer(),n.bindRenderbuffer(n.RENDERBUFFER,i),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,n.RGBA16F,2,2),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,i),e=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{a&&n.deleteFramebuffer(a),i&&n.deleteRenderbuffer(i),n.bindRenderbuffer(n.RENDERBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t)}return yc=e,e}function tx(){if(!ti())return!1;if(hl!==null)return hl;if(Xs<4)return hl=!1,!1;let e=!1;const t=n.getParameter(n.READ_FRAMEBUFFER_BINDING),r=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),i=n.getParameter(n.RENDERBUFFER_BINDING),a=n.getParameter(n.ACTIVE_TEXTURE);n.activeTexture(n.TEXTURE0);const o=n.getParameter(n.TEXTURE_BINDING_2D);let l=null,f=null,s=null,u=null;try{for(bt(n),l=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,l),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,gl,2,2),f=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,f),n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,l),s=n.createTexture(),n.bindTexture(n.TEXTURE_2D,s),n.texStorage2D(n.TEXTURE_2D,1,gl,2,2),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),u=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,u),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,s,0),n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.blitFramebuffer(0,0,2,2,0,0,2,2,n.DEPTH_BUFFER_BIT,n.NEAREST),e=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{f&&n.deleteFramebuffer(f),u&&n.deleteFramebuffer(u),l&&n.deleteRenderbuffer(l),s&&n.deleteTexture(s),n.bindTexture(n.TEXTURE_2D,o),n.activeTexture(a),n.bindRenderbuffer(n.RENDERBUFFER,i),n.bindFramebuffer(n.READ_FRAMEBUFFER,t),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,r)}return hl=e,e}function Mm(){if(!ti())return 0;let e=M1|lm;return Xs>=4&&(e|=im),Zn&&(e|=am),ex()&&(e|=om),tx()&&(e|=S1),e}function PE(e){return e===1||e===2?n.ELEMENT_ARRAY_BUFFER:e===3?n.UNIFORM_BUFFER:n.ARRAY_BUFFER}function rx(e){return e===1?2:e===2?4:0}function nx(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function bl(e,t,r,i){let a=-1;const o=r+i;if(t===2)for(let l=r;l<o;l++){const f=l*2,s=e[f]|e[f+1]<<8;s!==65535&&s>a&&(a=s)}else for(let l=r;l<o;l++){const f=l*4,s=(e[f]|e[f+1]<<8|e[f+2]<<16|e[f+3]<<24)>>>0;s!==4294967295&&s>a&&(a=s)}return a}function CE(e,t,r,i){const a=e.sliceMaxCache;if(!a)return bl(e.shadow,t,r,i);const o=r+":"+i,l=a.get(o);if(l!==void 0)return l.max;const f=bl(e.shadow,t,r,i);return a.size>=256&&a.clear(),a.set(o,{first:r,end:r+i,max:f}),f}function UE(e,t,r){if(!ti()||e<=0||t<0||t>3||!r||r.byteLength<=0||r.byteLength>sm)return 0;const i=rx(t),a=PE(t),o=i?nx(r).slice():null,l=o||r,f=n.getParameter(a===n.ARRAY_BUFFER?n.ARRAY_BUFFER_BINDING:a===n.ELEMENT_ARRAY_BUFFER?n.ELEMENT_ARRAY_BUFFER_BINDING:n.UNIFORM_BUFFER_BINDING),s=n.createBuffer();if(!s)return 0;let u=!0;try{bt(n),n.bindBuffer(a,s),n.bufferData(a,l,n.DYNAMIC_DRAW),n.getError()!==n.NO_ERROR&&(u=!1)}catch{u=!1}finally{n.bindBuffer(a,f)}if(!u)return n.deleteBuffer(s),0;const d=Pi.get(e);return d&&d.buf&&n.deleteBuffer(d.buf),Pi.set(e,{buf:s,usage:t,target:a,byteLen:l.byteLength,shadow:o,maxIndex:i?bl(o,i,0,Math.floor(o.byteLength/i)):0,sliceMaxCache:i?new Map:null}),1}function NE(e,t,r){if(!ti()||e<=0||t<0||!r||r.byteLength<=0)return 0;const i=Pi.get(e);if(!i||!i.buf||t>i.byteLen||r.byteLength>i.byteLen-t)return 0;const a=rx(i.usage),o=a?nx(r).slice():null,l=o||r,f=Z1();try{if(f&&bt(n),i.target===n.ELEMENT_ARRAY_BUFFER&&n.bindVertexArray(null),n.bindBuffer(i.target,i.buf),n.bufferSubData(i.target,t,l),f){const s=n.getError();if(s!==n.NO_ERROR){for(x.log("invar webgl2 gpu3d GL error at bufferUpdate: 0x"+s.toString(16));n.getError()!==n.NO_ERROR;);return 0}}if(a){const s=Math.floor(i.byteLen/a);if(t===0&&o.byteLength===i.byteLen)i.shadow.set(o,0),i.maxIndex=bl(i.shadow,a,0,s),i.sliceMaxCache&&i.sliceMaxCache.clear();else{const u=Math.floor(t/a),d=Math.min(s,Math.ceil((t+o.byteLength)/a));if(d>u){const p=i.maxIndex,g=bl(i.shadow,a,u,d-u);i.shadow.set(o,t);const m=bl(i.shadow,a,u,d-u);if(m>=p?i.maxIndex=m:g===p&&(i.maxIndex=bl(i.shadow,a,0,s)),i.sliceMaxCache&&i.sliceMaxCache.size>0)for(const[h,_]of i.sliceMaxCache)_.first<d&&u<_.end&&i.sliceMaxCache.delete(h)}else i.shadow.set(o,t)}}return 1}catch{return 0}finally{n.bindBuffer(i.target,null)}}function IE(e){const t=Pi.get(e);t&&(Pi.delete(e),n&&n===_a&&!(n.isContextLost&&n.isContextLost())&&t.buf&&n.deleteBuffer(t.buf))}function ix(e){return e===1?n.REPEAT:e===2?n.MIRRORED_REPEAT:n.CLAMP_TO_EDGE}function ax(e,t){return t?e===0||e===3||e===5?n.NEAREST:n.LINEAR:e===0?n.NEAREST:e===1?n.LINEAR:e===2?n.LINEAR_MIPMAP_LINEAR:e===3?n.NEAREST_MIPMAP_NEAREST:e===4?n.LINEAR_MIPMAP_NEAREST:n.NEAREST_MIPMAP_LINEAR}function ox(e){return e===1?n.NEVER:e===2?n.LESS:e===3?n.EQUAL:e===4?n.LEQUAL:e===5?n.GREATER:e===6?n.NOTEQUAL:e===7?n.GEQUAL:n.ALWAYS}function i0(e){return e===0?n.ZERO:e===1?n.ONE:e===2?n.SRC_COLOR:e===3?n.ONE_MINUS_SRC_COLOR:e===4?n.SRC_ALPHA:e===5?n.ONE_MINUS_SRC_ALPHA:e===6?n.DST_COLOR:e===7?n.ONE_MINUS_DST_COLOR:e===8?n.DST_ALPHA:n.ONE_MINUS_DST_ALPHA}function lx(e){return e===1?n.FUNC_SUBTRACT:e===2?n.FUNC_REVERSE_SUBTRACT:e===3?n.MIN:e===4?n.MAX:n.FUNC_ADD}function BE(e,t,r,i,a,o){if(!ti()||e<=0||t<0||t>2||r<0||r>2||i<0||i>5||a<0||a>5||o<0||o>8)return 0;const l=n.createSampler();if(!l)return 0;n.samplerParameteri(l,n.TEXTURE_WRAP_S,ix(t)),n.samplerParameteri(l,n.TEXTURE_WRAP_T,ix(r)),n.samplerParameteri(l,n.TEXTURE_MAG_FILTER,ax(i,!0)),n.samplerParameteri(l,n.TEXTURE_MIN_FILTER,ax(a,!1)),o!==0?(n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.samplerParameteri(l,n.TEXTURE_COMPARE_FUNC,ox(o))):n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.NONE);const f=_l.get(e);f&&f.samp&&n.deleteSampler(f.samp);const s=(i===0||i===3||i===5)&&(a===0||a===3);return _l.set(e,{samp:l,compare:o!==0,minFilter:a,nearest:s}),1}function OE(e){const t=_l.get(e);t&&(_l.delete(e),n&&n===_a&&!(n.isContextLost&&n.isContextLost())&&t.samp&&n.deleteSampler(t.samp))}function GE(){return Mm()!==0?"webgl2":""}function XE(e,t){if(e===2||e===3){if((t.byteOffset&1)===0)return new Uint16Array(t.buffer,t.byteOffset,t.byteLength>>1);const r=t.slice();return new Uint16Array(r.buffer,0,r.byteLength>>1)}if(e===6){if((t.byteOffset&3)===0)return new Float32Array(t.buffer,t.byteOffset,t.byteLength>>2);const r=t.slice();return new Float32Array(r.buffer,0,r.byteLength>>2)}return t}function zE(e,t,r,i,a,o){if(!ti())return 0;const l=j1(e,t,r,i,a,o,Qs(n));if(!l)return 0;const f=Q1(i,t,r,l.u8,l.wantMips);if(!f)return 0;const s=i===0?n.RGBA8:i===1?n.SRGB8_ALPHA8:i===2?n.RG16F:i===3?n.RGBA16F:n.RGBA32F,u=i===2?n.RG:n.RGBA,d=i===2||i===3?n.HALF_FLOAT:i===6?n.FLOAT:n.UNSIGNED_BYTE,p=n.getParameter(n.ACTIVE_TEXTURE),g=n.getParameter(n.TEXTURE_BINDING_2D),m=n.getParameter(n.UNPACK_ALIGNMENT),h=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),_=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),v=n.getParameter(n.UNPACK_COLORSPACE_CONVERSION_WEBGL),b=n.getParameter(n.UNPACK_ROW_LENGTH),w=n.getParameter(n.UNPACK_SKIP_ROWS),y=n.getParameter(n.UNPACK_SKIP_PIXELS),E=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING);let A=null;try{if(bt(n),A=n.createTexture(),!A)return 0;n.bindTexture(n.TEXTURE_2D,A),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.texStorage2D(n.TEXTURE_2D,f.length,s,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_BASE_LEVEL,0),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAX_LEVEL,f.length-1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,i===6?n.NEAREST:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,i===6?n.NEAREST:f.length>1?n.LINEAR_MIPMAP_LINEAR:n.LINEAR);for(let M=0;M<f.length;M++){const F=f[M];n.texSubImage2D(n.TEXTURE_2D,M,0,0,F.w,F.h,u,d,XE(i,F.data))}if(n.getError()!==n.NO_ERROR){for(;n.getError()!==n.NO_ERROR;);return n.deleteTexture(A),0}}catch{for(A&&n.deleteTexture(A);n.getError()!==n.NO_ERROR;);return 0}finally{n.bindBuffer(n.PIXEL_UNPACK_BUFFER,E),n.pixelStorei(n.UNPACK_ALIGNMENT,m),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!h),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!_),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,v),n.pixelStorei(n.UNPACK_ROW_LENGTH,b|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,w|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,y|0),n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,g)}const R=xl.get(e);return R&&R.tex&&n.deleteTexture(R.tex),xl.set(e,{tex:A,w:t,h:r,fmt:i,levels:f.length}),1}function WE(e){const t=xl.get(e);t&&(xl.delete(e),n&&n===_a&&!(n.isContextLost&&n.isContextLost())&&t.tex&&n.deleteTexture(t.tex))}function qE(e,t){let r=0;const i=e.length;for(;r<i;){const s=e.charCodeAt(r);if(s===32||s===9||s===13||s===10)r++;else break}if(!e.startsWith("#version",r))return console.error("invar gpu3d "+t+": GLSL source must start with `#version 300 es`"),null;let a=r+8,o=-1,l=!1;for(;a<i;)if(e.charCodeAt(a)===47&&a+1<i&&e.charCodeAt(a+1)===42){const s=e.indexOf("*/",a+2);if(s===-1)return console.error("invar gpu3d "+t+": unterminated block comment after #version"),null;const u=e.indexOf(`
`,a);u!==-1&&u<s&&(l=!0),a=s+2}else if(e.charCodeAt(a)===47&&a+1<i&&e.charCodeAt(a+1)===47)for(;a<i&&e.charCodeAt(a)!==10;)a++;else if(e.charCodeAt(a)===10){o=a+1;break}else if(l){const s=e.charCodeAt(a);if(s!==32&&s!==9&&s!==13){o=a;break}a++}else a++;if(o===-1)return console.error("invar gpu3d "+t+": no code after the #version line"),null;let f=1;for(let s=0;s<o;s++)e.charCodeAt(s)===10&&f++;return{at:o,line:f}}function sx(e,t,r,i){const a=qE(e,t);if(!a)return null;const o=a.at>0&&e.charCodeAt(a.at-1)===10?"":`
`;return e.slice(0,a.at)+o+r+"#line "+a.line+`
`+e.slice(a.at)+i}function KE(e){return sx(e,"vertex shader",`#define main pion_gpu_user_main
`,`
#undef main
void main() {
  pion_gpu_user_main();
  gl_Position.y = -gl_Position.y;
}
`)}function HE(e){return e.includes("gl_PointCoord")?sx(e,"fragment shader",`#define gl_PointCoord vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y)
`,""):e}function VE(e){if(!e.glslVs||!e.glslFs||e.colorFormat===3&&!Zn||e.sampleCount===4&&Xs<4||e.colorFormat===3&&e.sampleCount===4&&!ex())return null;const t=KE(e.glslVs);if(!t)return null;const r=HE(e.glslFs);return r?{prog:null,desc:e,job:null,was:null,src:[t,r],shaders:null,fence:null,since:0,step:a0}:null}function fx(e){e.shaders=[n.VERTEX_SHADER,n.FRAGMENT_SHADER].map((t,r)=>{const i=n.createShader(t);return n.shaderSource(i,e.src[r]),n.compileShader(i),i}),e.src=null,e.prog=n.createProgram();for(const t of e.shaders)n.attachShader(e.prog,t);n.linkProgram(e.prog)}function mo(e){if(e.shaders)for(const t of e.shaders)n.deleteShader(t);e.prog&&n.deleteProgram(e.prog),e.fence&&zn(e.fence,!0),e.shaders=e.prog=e.fence=null,e.step=km}function cx(e){const{prog:t,desc:r,shaders:i}=e;if(!n.getProgramParameter(t,n.LINK_STATUS)){const a=i.findIndex(o=>!n.getShaderParameter(o,n.COMPILE_STATUS));return a>=0?console.error("invar gpu3d GLSL "+(a?"FS":"VS")+" compile failed:",n.getShaderInfoLog(i[a])):console.error("invar gpu3d GLSL link failed:",n.getProgramInfoLog(t)),mo(e),!1}for(const a of i)n.deleteShader(a);e.shaders=null;for(let a=0;a<r.uniformBlocks.length;a++){const o=r.uniformBlocks[a];if(!o.name)continue;const l=n.getUniformBlockIndex(t,o.name);l!==n.INVALID_INDEX&&n.uniformBlockBinding(t,l,o.slot)}Lt(t);for(let a=0;a<r.textureBindings.length;a++){const o=r.textureBindings[a];if(!o.name)continue;const l=n.getUniformLocation(t,o.name);l&&n.uniform1i(l,o.texSlot)}return ut=null,gt++,jE(e),!0}function YE(e){switch(e){case n.FLOAT_MAT2:case n.FLOAT_MAT2x3:case n.FLOAT_MAT2x4:return 2;case n.FLOAT_MAT3:case n.FLOAT_MAT3x2:case n.FLOAT_MAT3x4:return 3;case n.FLOAT_MAT4:case n.FLOAT_MAT4x2:case n.FLOAT_MAT4x3:return 4;default:return 1}}function jE(e){const t=e.desc,r=new Map,i=n.getProgramParameter(e.prog,n.ACTIVE_UNIFORM_BLOCKS)|0;for(let s=0;s<i;s++){const u=n.getActiveUniformBlockParameter(e.prog,s,n.UNIFORM_BLOCK_BINDING)|0,d=n.getActiveUniformBlockParameter(e.prog,s,n.UNIFORM_BLOCK_DATA_SIZE)|0,p=r.get(u);(p===void 0||d>p)&&r.set(u,d>0?d:0)}const a=new Set,o=n.getProgramParameter(e.prog,n.ACTIVE_ATTRIBUTES)|0;for(let s=0;s<o;s++){const u=n.getActiveAttrib(e.prog,s);if(!u||!u.name||u.name.startsWith("gl_"))continue;const d=n.getAttribLocation(e.prog,u.name);if(d<0)continue;const p=(u.size>0?u.size:1)*YE(u.type);for(let g=0;g<p;g++)a.add(d+g)}const l=[];for(let s=0;s<t.streams.length;s++){const u=t.streams[s];let d=0;for(let p=0;p<u.attrs.length;p++){const g=u.attrs[p];if(!a.has(g.location))continue;const m=g.offset+K1[g.format];m>d&&(d=m)}l.push({stride:u.stride,stepMode:u.stepMode,activeMaxEnd:d})}e.samplers=[],e.warms=!/\b([iu]sampler|sampler(?!2D\b|2DShadow\b))/.test(t.glslVs+t.glslFs);const f=t.textureBindings.length?n.getProgramParameter(e.prog,n.ACTIVE_UNIFORMS)|0:0;for(let s=0;s<f;s++){const{name:u,type:d}=n.getActiveUniform(e.prog,s),p=t.textureBindings.find(g=>g.name===u);p&&e.samplers.push({texSlot:p.texSlot,shadow:d===n.SAMPLER_2D_SHADOW})}e.uboMinSizes=r,e.streamChecks=l,e.drawSigs=new Set,e.loggedSigFails=new Set}const a0=0,Sm=1,Fm=2,km=3,$E=4,QE=100;let o0=null;const JE=()=>Ze<0&&!globalThis.__mbrender&&us();function ux(e,t){for(const o of e)if(Dm(o|0)===0)return 0;const r=[];for(const o of t){const l=VE(o);if(!l)return 0;r.push(l)}const i=JE();if(!i){for(let o=0;o<r.length;o++)if(fx(r[o]),!cx(r[o])){for(let l=0;l<o;l++)mo(r[l]);return 0}}const a={ids:Array.from(e,o=>o|0),pipes:r};for(let o=0;o<r.length;o++)r[o].job=a,r[o].was=ei.get(a.ids[o])||null,ei.set(a.ids[o],r[o]);return i?(uo.push(a),o0||px()):dx(a,!1),1}function dx(e,t){e.pipes.forEach((r,i)=>{const{was:a}=r;if(r.job=r.was=null,!t){a&&mo(a);return}mo(r),ei.get(e.ids[i])===r&&(a?ei.set(e.ids[i],a):ei.delete(e.ids[i]))})}function px(){if(!uo.length||!ti())return;const e=performance.now(),t=ar();let r=!1,i=!1,a=!1;const o=()=>!r||performance.now()-e<$E,l=t?uo.slice():uo.slice(0,1),f=d=>e-d.since>pp,s=d=>l.some(p=>p.pipes.some(g=>g.step===d&&(d===a0||!Jo(g.fence)&&!f(g))));let u=s(Fm)||!t&&(s(a0)||s(Sm));for(const d of l){let p=0,g=!1;for(const m of d.pipes){if(m.step===a0&&o()&&(t||!i))fx(m),t||(m.fence=Qo()),m.since=e,m.step=Sm,r=i=!0;else if(m.step===Sm&&!u&&o()&&(!t||n.getProgramParameter(m.prog,Ql.COMPLETION_STATUS_KHR)||f(m))){if(m.fence&&zn(m.fence,!0),m.fence=null,r=!0,!cx(m)){g=!0;break}u=!0,m.warms&&ZE(m),m.fence=Qo(),m.since=e,m.step=Fm}else m.step===Fm&&(Jo(m.fence)||f(m))&&(zn(m.fence,!0),m.fence=null,m.step=km);m.step!==km&&p++}p&&!g||(uo.splice(uo.indexOf(d),1),dx(d,g),a=!0)}if(a&&x.requestFrame(),uo.length&&!o0){const d=()=>{cancelAnimationFrame(p.raf),clearTimeout(p.timer),o0=null,he(0,px)},p=o0={raf:requestAnimationFrame(d),timer:setTimeout(d,QE)}}}function ZE(e){const t=e.desc,r=new Set(e.uboMinSizes.keys()),i=new Set([0]),a={fb:null,rbs:[],bufs:[],texs:[],samps:[]},o=(f,s)=>{const u=n.createBuffer();return a.bufs.push(u),n.bindBuffer(f,u),n.bufferData(f,s,n.STATIC_DRAW),u},l=(f,s)=>{const u=n.createRenderbuffer();a.rbs.push(u),n.bindRenderbuffer(n.RENDERBUFFER,u),t.sampleCount===4?n.renderbufferStorageMultisample(n.RENDERBUFFER,4,s,1,1):n.renderbufferStorage(n.RENDERBUFFER,s,1,1),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,f,n.RENDERBUFFER,u)};try{if(Li||(Li=n.createVertexArray()),n.bindVertexArray(null),a.fb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a.fb),l(n.COLOR_ATTACHMENT0,t.colorFormat===3?n.RGBA16F:n.RGBA8),t.hasDepth&&l(n.DEPTH_ATTACHMENT,gl),n.viewport(0,0,1,1),n.disable(n.SCISSOR_TEST),Lt(e.prog),n.bindVertexArray(Li),hx(t,t.hasDepth),gx(t,t.streams.map(f=>({buf:o(n.ARRAY_BUFFER,Math.max(4,f.stride*3))}))),r.size){const f=o(n.UNIFORM_BUFFER,Math.max(16,...e.uboMinSizes.values()));for(const s of r)n.bindBufferBase(n.UNIFORM_BUFFER,s,f)}for(const{texSlot:f,shadow:s}of e.samplers){if(i.add(f),n.activeTexture(n.TEXTURE0+f),n.bindSampler(f,null),!s){n.bindTexture(n.TEXTURE_2D,Me);continue}const u=Lm(1,1);a.texs.push(u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE)}n.drawArraysInstanced(mx(t),0,3,1)}catch(f){x.log("invar webgl2 gpu3d first draw ahead: "+f)}finally{_x(r,i),ut=null,gt++,n.deleteFramebuffer(a.fb);for(const f of a.rbs)n.deleteRenderbuffer(f);for(const f of a.bufs)n.deleteBuffer(f);for(const f of a.texs)n.deleteTexture(f)}}function ey(e,t){if(!ti()||e<=0)return 0;const r=Em(t);return r?ux([e],[r]):0}function ty(e,t){if(!ti())return 0;const r=V1(e,t);return r?r.length===0?1:ux(e,r):0}function Dm(e){const t=ei.get(e);return t?t.job?0:t.prog?1:-1:-1}function ry(e){const t=ei.get(e);t&&(ei.delete(e),n&&n===_a&&!(n.isContextLost&&n.isContextLost())&&(mo(t),t.was&&mo(t.was)),t.was=null)}function Lm(e,t){const r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,gl,e,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}function ny(e,t,r,i,a,o,l){if(!o&&l===1)return Ct(e),!0;const f=e.gpu3dGl;if(f&&f.w===t&&f.h===r&&f.isF16===i&&f.mips===a&&f.hasDepth===o&&f.sampleCount===l&&f.colorTex===e.tex)return!0;Ct(e);const s={w:t,h:r,isF16:i,mips:a,hasDepth:o,sampleCount:l,colorTex:e.tex,passFb:null,depthTex:null,depthFb:null,msaaColorRb:null,msaaDepthRb:null,resolvedDepthTex:null,resolvedDepthFb:null};let u=!1;try{if(bt(n),s.passFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s.passFb),l===4){if(s.msaaColorRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,s.msaaColorRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,i?n.RGBA16F:n.RGBA8,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,s.msaaColorRb),o&&(s.msaaDepthRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,s.msaaDepthRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,gl,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,s.msaaDepthRb),tx())){if(s.resolvedDepthTex=Lm(t,r),s.resolvedDepthFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s.resolvedDepthFb),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,s.resolvedDepthTex,0),n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return e.gpu3dGl=s,Ct(e),!1;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s.passFb)}}else n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e.tex,0),o&&(s.depthTex=Lm(t,r),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,s.depthTex,0));for(u=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR;n.getError()!==n.NO_ERROR;);}catch{u=!1}return u?(e.gpu3dGl=s,!0):(e.gpu3dGl=s,Ct(e),!1)}function l0(e,t,r){if(!e||!e.tex||!e.fb||!!e.topDown===r)return!0;const i=e.w|0,a=e.h|0;if(i<=0||a<=0)return!1;const o=e.mipmaps?el(i,a):1,l=!!e.isF16,f=e.tex,s=e.fb,u=e.flip;if(u&&u.tex&&u.fb&&u.w===i&&u.h===a&&!!u.isF16===l&&!!u.mipmaps==!!e.mipmaps&&(u.mips||1)===o){n.bindFramebuffer(n.READ_FRAMEBUFFER,s),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,u.fb),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,a,0,a,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,u.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Me)),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ct(e),e.tex=u.tex,e.fb=u.fb,e.mips=o,e.topDown=r,e.flip={tex:f,fb:s,w:i,h:a,isF16:l,mipmaps:!!e.mipmaps,mips:o,lastFrame:io},po.add(e);const E=ve+t;return Ot?Uo(E):xn(E),lt=!1,!0}xa(e);const d=n.getParameter(n.READ_FRAMEBUFFER_BINDING),p=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),g=n.getParameter(n.ACTIVE_TEXTURE),m=n.isEnabled(n.SCISSOR_TEST),h=n.getParameter(n.COLOR_WRITEMASK);n.activeTexture(n.TEXTURE0);const _=n.getParameter(n.TEXTURE_BINDING_2D);let v=null,b=null,w=!1;try{for(bt(n),v=n.createTexture(),n.bindTexture(n.TEXTURE_2D,v),n.texStorage2D(n.TEXTURE_2D,o,l?n.RGBA16F:n.RGBA8,i,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,e.mipmaps?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),b=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,s),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,b),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,v,0),v&&b&&n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,a,0,a,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.bindTexture(n.TEXTURE_2D,v),n.generateMipmap(n.TEXTURE_2D)),w=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{for(w=!1;n.getError()!==n.NO_ERROR;);}finally{n.colorMask(h[0],h[1],h[2],h[3]),m?n.enable(n.SCISSOR_TEST):n.disable(n.SCISSOR_TEST),n.bindTexture(n.TEXTURE_2D,w&&_===f?null:_),n.activeTexture(g),n.bindFramebuffer(n.READ_FRAMEBUFFER,d),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,p)}if(!w)return b&&n.deleteFramebuffer(b),v&&n.deleteTexture(v),!1;Ct(e),e.tex=v,e.fb=b,e.mips=o,e.topDown=r,e.flip={tex:f,fb:s,w:i,h:a,isF16:l,mipmaps:!!e.mipmaps,mips:o,lastFrame:io},po.add(e);const y=ve+t;return Ot?Uo(y):xn(y),lt=!1,!0}const mx=e=>e.topology===1?n.LINES:e.topology===2?n.POINTS:n.TRIANGLES;function hx(e,t){e.cullMode===0?n.disable(n.CULL_FACE):(n.enable(n.CULL_FACE),n.cullFace(e.cullMode===1?n.FRONT:n.BACK)),n.frontFace(e.frontFace===1?n.CCW:n.CW),t&&(e.depthTest||e.depthWrite)?(n.enable(n.DEPTH_TEST),n.depthFunc(!e.depthTest||e.depthCompare===0?n.ALWAYS:ox(e.depthCompare))):n.disable(n.DEPTH_TEST),n.depthMask(t&&e.depthWrite),e.polygonOffsetEnabled?(n.enable(n.POLYGON_OFFSET_FILL),n.polygonOffset(e.polygonOffsetFactor,e.polygonOffsetUnits)):n.disable(n.POLYGON_OFFSET_FILL),e.blendEnabled?(n.enable(n.BLEND),n.blendEquationSeparate(lx(e.opRgb),lx(e.opAlpha)),n.blendFuncSeparate(i0(e.srcRgb),i0(e.dstRgb),i0(e.srcAlpha),i0(e.dstAlpha))):n.disable(n.BLEND)}function gx(e,t){for(let r=0;r<16;r++)n.disableVertexAttribArray(r);for(let r=0;r<e.streams.length;r++){const i=e.streams[r];n.bindBuffer(n.ARRAY_BUFFER,t[r].buf);const a=i.stepMode===1?1:0;for(let o=0;o<i.attrs.length;o++){const l=i.attrs[o];n.enableVertexAttribArray(l.location),l.format===4?n.vertexAttribIPointer(l.location,1,n.UNSIGNED_INT,i.stride,l.offset):n.vertexAttribPointer(l.location,l.format+1,n.FLOAT,!1,i.stride,l.offset),n.vertexAttribDivisor(l.location,a)}}}function _x(e,t){n.disable(n.SCISSOR_TEST),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.depthFunc(n.LESS),n.disable(n.POLYGON_OFFSET_FILL),n.polygonOffset(0,0),n.disable(n.CULL_FACE),n.cullFace(n.BACK),n.frontFace(n.CCW),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.clearDepth(1),n.enable(n.BLEND),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);for(const r of e)n.bindBufferBase(n.UNIFORM_BUFFER,r,null);n.bindBuffer(n.UNIFORM_BUFFER,null);for(const r of t)n.activeTexture(n.TEXTURE0+r),n.bindSampler(r,null),n.bindTexture(n.TEXTURE_2D,Me);n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null),Lt(null)}function iy(e,t,r,i,a){if(e<=0||e>=At-ve)return 0;const o=()=>{const F=Ge.get(e);F&&Ct(F)},l=()=>(o(),0);if(!ti())return l();const f=Am;if(f<=0||t<=0||r<=0||t>f||r>f)return l();const s=(i&F1)!==0,u=(i&k1)!==0,d=(i&D1)!==0?4:1,p=(i&L1)!==0,g=Mm();if(d===4&&!(g&im)||s&&!(g&am)||s&&d===4&&!(g&om))return l();const m=Y1(a,t,r,e,u,d,g);if(!m)return l();const h=p?el(t,r):1;ga(e);let _=wc(e,t,r);const v=!_||!_.tex||!_.fb||_.w!==t||_.h!==r||!!_.isF16!==s||!!_.mipmaps!==p||(_.mips||1)!==h,b=[];let w=!1;for(let F=0;F<m.draws.length;F++){const S=m.draws[F],k=ei.get(S.pipeId),C=Dm(S.pipeId);if(C<0)return l();C===0&&(w=!0);const H=k.desc;if(H.colorFormat===3!==s||H.hasDepth!==u||H.sampleCount!==d||S.vbIds.length<H.streams.length)return l();const L=[];for(let te=0;te<S.vbIds.length;te++){const G=Pi.get(S.vbIds[te]);if(!G||!G.buf||G.usage!==0)return l();L.push(G)}let I=null;if(S.ibId>0){if(I=Pi.get(S.ibId),!I||!I.buf||I.usage!==(S.ibU32?2:1))return l();if(S.count>0&&S.instCount>0){const te=S.ibU32?4:2,G=S.first*te,j=S.count*te;if(G<0||j<0||G>I.byteLen||j>I.byteLen-G)return l()}}const B=new Map;for(let te=0;te<S.uniforms.length;te++){const G=Pi.get(S.uniforms[te].bufId);if(!G||!G.buf||G.usage!==3)return l();B.set(S.uniforms[te].slot,G)}const q=[],z=new Map;for(let te=0;te<H.uniformBlocks.length;te++){const G=H.uniformBlocks[te].slot;if(n0>0&&G>=n0)return l();const j=B.get(G);if(!j)return l();z.set(G,j.byteLen),q.push({slot:G,buf:j.buf})}if(S.count>0&&S.instCount>0&&k.uboMinSizes)for(const[te,G]of k.uboMinSizes){const j=z.get(te);if(j===void 0)return x.log("invar webgl2 gpu3d missing active UBO binding at slot "+te),l();if(j<G)return x.log("invar webgl2 gpu3d UBO size too small at slot "+te+": "+j+" < "+G),l()}if(S.count>0&&S.instCount>0&&k.streamChecks){let te=1/0;for(let G=0;G<k.streamChecks.length;G++){const j=k.streamChecks[G];if(j.activeMaxEnd===0)continue;const fe=L[G].byteLen;if(j.stepMode===1){const pe=(S.instCount-1)*j.stride+j.activeMaxEnd;if(fe<pe)return x.log("invar webgl2 gpu3d instance stream too small at stream "+G+": "+fe+" < "+pe),l()}else if(I){const pe=fe<j.activeMaxEnd?0:1+Math.floor((fe-j.activeMaxEnd)/j.stride);pe<te&&(te=pe)}else{const pe=(S.first+S.count-1)*j.stride+j.activeMaxEnd;if(fe<pe)return x.log("invar webgl2 gpu3d vertex stream too small at stream "+G+": "+fe+" < "+pe),l()}}if(I&&I.maxIndex>=te){const G=S.ibU32?4:2,j=CE(I,G,S.first,S.count);if(j>=te)return x.log("invar webgl2 gpu3d index out of bounds: "+j+" >= "+te),l()}}const W=new Map,X=new Map,V=new Map,$=new Map,se=new Map,ne=new Map;for(let te=0;te<S.textures.length;te++){const G=S.textures[te],j=_l.get(G.sid);if(!j||!j.samp||ne.has(G.sslot)&&ne.get(G.sslot)!==G.sid)return l();let fe=null,pe=-1,Fe=0,je=null;if(G.tid>=so){if(G.tid===so||G.tid>=so+$u+1)return l();const Ue=xl.get(G.tid-so);if(!Ue||!Ue.tex)return l();fe=Ue.tex,pe=Ue.fmt,Fe=Ue.fmt===0?0:Ue.fmt===1?1:Ue.fmt===2?2:Ue.fmt===3?3:4}else if(G.tid>=At){const Ue=G.tid-At,$e=ga(Ue),pt=$e&&$e.gpu3dGl;if(!$e||!pt||!pt.hasDepth||pt.colorTex!==$e.tex||pt.w!==$e.w||pt.h!==$e.h||pt.isF16!==!!$e.isF16||pt.mips!==($e.mips||1))return $e&&Ct($e),l();if(pt.sampleCount===4){if(!hl||!pt.resolvedDepthTex)return l();fe=pt.resolvedDepthTex}else{if(!pt.depthTex)return l();fe=pt.depthTex}Fe=5}else{const Ue=xm(G.tid);if(!Ue||!Ue.tex)return l();fe=Ue.tex,G.tid>ve&&G.tid<At&&(je={id:G.tid-ve,layer:Ue},Fe=Ue.isF16?3:0)}if(_&&(fe===_.tex||_.gpu3dGl&&(fe===_.gpu3dGl.depthTex||fe===_.gpu3dGl.resolvedDepthTex)))return l();W.set(G.tslot,fe),X.set(G.tslot,pe),V.set(G.tslot,Fe),$.set(G.tslot,je),ne.set(G.sslot,G.sid),se.set(G.sslot,j)}const de=[];let _e=(s?1:0)+(u?2:0)+(d===4?4:0)+(I?S.ibU32?16:8:0);const xe=H.textureBindings.length<=11;xe||(_e=""+_e);for(let te=0;te<H.textureBindings.length;te++){const G=H.textureBindings[te];if(Ec>0&&(G.texSlot>=Ec||G.sampSlot>=Ec))return l();const j=W.get(G.texSlot),fe=se.get(G.sampSlot);if(!j||!fe||!fe.samp||X.get(G.texSlot)===6&&(fe.compare||!fe.nearest))return l();const pe=$.get(G.texSlot),Fe=V.get(G.texSlot)*2+(fe.compare?1:0);xe?_e=_e*16+Fe:_e+=":"+Fe,de.push({tslot:G.texSlot,tex:j,samp:fe.samp,srcLayerInfo:pe})}b.push({dr:S,pipe:k,vbs:L,ib:I,ubs:q,texs:de,sigKey:_e})}if(w)return Qu;const y=Z1(),E=new Set,A=new Set,R=F=>{if(!y)return!0;const S=n.getError();if(S===n.NO_ERROR)return!0;for(x.log("invar webgl2 gpu3d GL error at "+F+": 0x"+S.toString(16));n.getError()!==n.NO_ERROR;);return!1};let M=!1;try{y&&bt(n);const F=new Set;for(let H=0;H<b.length;H++){const L=b[H].texs;for(let I=0;I<L.length;I++){const B=L[I];if(!B.srcLayerInfo)continue;const{id:q,layer:z}=B.srcLayerInfo;if(!z.topDown&&!F.has(q)&&(F.add(q),E.add(0),!l0(z,q,!0)))return o(),0;B.tex=z.tex}}if(v){E.add(0),n.activeTexture(n.TEXTURE0),bt(n);let H=null,L=null;try{if(H=n.createTexture(),n.bindTexture(n.TEXTURE_2D,H),n.texStorage2D(n.TEXTURE_2D,h,s?n.RGBA16F:n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,p?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),L=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,L),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0),!H||!L||n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE||n.getError()!==n.NO_ERROR){for(L&&n.deleteFramebuffer(L),H&&n.deleteTexture(H);n.getError()!==n.NO_ERROR;);return o(),0}}catch{for(L&&n.deleteFramebuffer(L),H&&n.deleteTexture(H);n.getError()!==n.NO_ERROR;);return o(),0}_&&(Ct(_),xa(_),_.fb&&n.deleteFramebuffer(_.fb),_.tex&&n.deleteTexture(_.tex),Ot?Uo(ve+e):xn(ve+e)),_={tex:H,fb:L,w:t,h:r,isF16:s,mipmaps:p,mips:h,f16Oom:!1,topDown:!1},Ge.set(e,_)}else if(!m.hasCc&&!_.topDown&&(E.add(0),!l0(_,e,!0)))return o(),0;if((u||d===4)&&E.add(0),!ny(_,t,r,s,h,u,d)||(Li||(Li=n.createVertexArray()),!Li))return o(),0;const S=_.gpu3dGl?_.gpu3dGl.passFb:_.fb;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,S),n.viewport(m.vx,m.vy,m.vw,m.vh),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.depthMask(!0);let k=0;if(m.hasCc?(n.clearColor(m.cc[0],m.cc[1],m.cc[2],m.cc[3]),k|=n.COLOR_BUFFER_BIT):v&&(n.clearColor(0,0,0,0),k|=n.COLOR_BUFFER_BIT),u&&m.hasCd&&(n.clearDepth(m.cd),k|=n.DEPTH_BUFFER_BIT),k&&n.clear(k),!R("clear"))return o(),0;E.has(0)&&(n.activeTexture(n.TEXTURE0),n.bindSampler(0,null),n.bindTexture(n.TEXTURE_2D,Me)),n.bindVertexArray(Li);let C=!0;for(let H=0;H<b.length;H++){const{dr:L,pipe:I,vbs:B,ib:q,ubs:z,texs:W,sigKey:X}=b[H];if(L.count===0||L.instCount===0)continue;const V=!I.drawSigs||!I.drawSigs.has(X),$=I.desc;Lt(I.prog),hx($,u),L.hasSc?(n.enable(n.SCISSOR_TEST),n.scissor(L.sx,L.sy,L.sw,L.sh)):n.disable(n.SCISSOR_TEST),V&&bt(n),gx($,B);for(let ne=0;ne<z.length;ne++)A.add(z[ne].slot),n.bindBufferBase(n.UNIFORM_BUFFER,z[ne].slot,z[ne].buf);for(let ne=0;ne<W.length;ne++)E.add(W[ne].tslot),n.activeTexture(n.TEXTURE0+W[ne].tslot),n.bindTexture(n.TEXTURE_2D,W[ne].tex),n.bindSampler(W[ne].tslot,W[ne].samp);const se=mx($);if(q){n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,q.buf);const ne=L.ibU32?n.UNSIGNED_INT:n.UNSIGNED_SHORT,de=L.ibU32?4:2;n.drawElementsInstanced(se,L.count,ne,L.first*de,L.instCount)}else n.drawArraysInstanced(se,L.first,L.count,L.instCount);if(V){const ne=n.getError();if(ne===n.NO_ERROR)I.drawSigs&&I.drawSigs.add(X);else{for(;n.getError()!==n.NO_ERROR;);ne!==n.OUT_OF_MEMORY&&ne!==n.CONTEXT_LOST_WEBGL&&I.loggedSigFails&&!I.loggedSigFails.has(X)&&(I.loggedSigFails.size>=64&&I.loggedSigFails.clear(),I.loggedSigFails.add(X),x.log("invar webgl2 gpu3d GL error at first draw (sig "+X+"): 0x"+ne.toString(16))),C=!1;break}}else if(!R("draw")){C=!1;break}for(let ne=0;ne<z.length;ne++)n.bindBufferBase(n.UNIFORM_BUFFER,z[ne].slot,null);for(let ne=0;ne<W.length;ne++)n.activeTexture(n.TEXTURE0+W[ne].tslot),n.bindSampler(W[ne].tslot,null),n.bindTexture(n.TEXTURE_2D,Me)}if(!C||d===4&&_.gpu3dGl&&(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,S),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,_.fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST),!R("blit-color")||u&&hl&&_.gpu3dGl.resolvedDepthFb&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,_.gpu3dGl.resolvedDepthFb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.DEPTH_BUFFER_BIT,n.NEAREST),!R("blit-depth")))||p&&(E.add(0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,_.tex),n.generateMipmap(n.TEXTURE_2D),!R("mipmap")))return o(),0;M=!0}catch(F){x.log("invar webgl2 gpu3d pass error: "+F),o(),M=!1}finally{n.isContextLost&&n.isContextLost()||_x(A,E),ut=null,gt++}return M?(_.topDown=!0,_.gamutP3=void 0,Ot?Uo(ve+e):xn(ve+e),lt=!1,1):0}function fr(){const e=Ee&&!Ee.lost?Ee.backend:null;return e&&typeof e.gpu3dCaps=="function"?e:null}x.gpu3dCaps=()=>he(0,()=>{if(J==="webgpu"){const e=fr();return e?e.gpu3dCaps()|0:0}return J==="pending"?0:Mm()|0})||0,x.gpu3dBackendName=()=>he(0,()=>{if(J==="webgpu"){const e=fr();return e&&e.gpu3dBackendName?e.gpu3dBackendName():""}return J==="pending"?"":GE()})||"",x.gpu3dTextureCreate=(e,t,r,i,a,o)=>he(0,()=>{if(J==="webgpu"){const l=fr();return l&&l.gpu3dTextureCreate&&l.gpu3dTextureCreate(e|0,t|0,r|0,i|0,!!a,o)?1:0}return J==="pending"?0:zE(e|0,t|0,r|0,i|0,!!a,o)?1:0})||0,x.gpu3dTextureDestroy=e=>{he(0,()=>{const t=fr();t&&t.gpu3dTextureDestroy&&t.gpu3dTextureDestroy(e|0),bx(3,e|0),WE(e|0)})},x.gpu3dBufferCreate=(e,t,r)=>he(0,()=>{if(J==="webgpu"){const i=fr();return i&&i.gpu3dBufferCreate(e|0,t|0,r)?1:0}return J==="pending"?0:UE(e|0,t|0,r)?1:0})||0,x.gpu3dBufferUpdate=(e,t,r)=>he(0,()=>{if(J==="webgpu"){const i=fr();return i&&i.gpu3dBufferUpdate(e|0,t|0,r)?1:0}return J==="pending"?0:NE(e|0,t|0,r)?1:0})||0,x.gpu3dBufferDestroy=e=>{he(0,()=>{const t=fr();t&&t.gpu3dBufferDestroy(e|0),bx(0,e|0),IE(e|0)})},x.gpu3dSamplerCreate=(e,t,r,i,a,o)=>he(0,()=>{if(J==="webgpu"){const l=fr();return l&&l.gpu3dSamplerCreate(e|0,t|0,r|0,i|0,a|0,o|0)?1:0}return J==="pending"?0:BE(e|0,t|0,r|0,i|0,a|0,o|0)?1:0})||0,x.gpu3dSamplerDestroy=e=>{he(0,()=>{const t=fr();t&&t.gpu3dSamplerDestroy(e|0),OE(e|0)})},x.gpu3dPipelineCreate=(e,t)=>he(0,()=>{if(J==="webgpu"){const r=fr();return r&&r.gpu3dPipelineCreate(e|0,t)?1:0}return J==="pending"?0:ey(e|0,t)?1:0})||0,x.gpu3dPipelinesCreate=(e,t)=>he(0,()=>{if(J==="webgpu"){const r=fr();return r&&r.gpu3dPipelinesCreate(e,t)?1:0}return J==="pending"?0:ty(e,t)?1:0})||0,x.gpu3dBatchGroupSet=e=>{he(0,()=>{const t=e|0,r=fr();J==="webgpu"?r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(t):t<=0&&r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(0)})},x.gpu3dPipelineDestroy=e=>{he(0,()=>{const t=fr();t&&t.gpu3dPipelineDestroy(e|0),ry(e|0)})},x.gpu3dPipelineStatus=e=>he(0,()=>{if(J==="webgpu"){const t=fr();return t?t.gpu3dPipelineStatus(e|0):-1}return J==="pending"?-1:Dm(e|0)})??-1;let xx=0;x.gpu3dLastError=()=>xx,x.gpu3dPassRun=(e,t,r,i,a)=>{const o=he(0,()=>{if(J==="webgpu"){const l=fr();return l?l.gpu3dPassRun(e|0,t|0,r|0,i|0,a):0}return J==="pending"?0:iy(e|0,t|0,r|0,i|0,a)});return xx=o===Qu?4:o?0:2,o&&o!==Qu?1:0};let Tc=[];function ay(e,t){Tc.push([e,t]),queueMicrotask(()=>{!K&&we&&we(Kv,0,0)})}function bx(e,t){Tc=Tc.filter(r=>r[0]!==e||r[1]!==t)}function vx(e){queueMicrotask(()=>{!K&&we&&we(Wv,e,0)})}x.gpu3dTakeFailures=(e,t)=>{const r=Tc.splice(0,t);for(let i=0;i<r.length;i++)e.set(r[i],i*2);return r.length},x.gpu3dReset=()=>{Tc=[],he(0,()=>{const e=fr();e&&e.gpu3dReset(),LE()})};const Yr=512,s0=16,wx=new Float64Array(Yr);let Ex=0;for(let e=0;e<Yr;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(Yr-1)));wx[e]=t,Ex+=t*t}const oy=.5*Math.sqrt(Yr*Ex),f0=new Float64Array(Yr),c0=new Float64Array(Yr),yx=new Float32Array(Yr),Pm=new Float64Array(s0),Tx=new Int32Array(s0),Rx=new Int32Array(s0);let ri=0,Ws=0,u0=8,Cm=0,Um=0,wr=0,d0=null,ni=null,p0=null,Rc=0,Nm=0,Im=0,vl=null;const Ax=16e3,qs=16e3,Mx=new Int16Array(qs);let Ks=0,m0=0,wl=0,Hs=0,Ac=0,Bm=!1,Om=0,Gm=0,Sx=0,Fx=1,kx=0,Dx=0,Lx=0,Px=0,Cx=1,Ux=0,Nx=0,Ix=0,Bx=0,h0=0,Xm=0,g0=0,zm=0,_0=0,Wm=0,x0=0,qm=0,Mc=null,Sc=null,b0=null,Fc=null;function ly(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let i=85,a=Math.min(6400,r*.45);i>a*.5&&(i=a*.5);const o=(Yr>>1)-1,l=a/i,f=r/Yr;let s=0;for(let u=0;u<t;u++){const d=t-1-u;let p=u===0?1:s+1;p>o-d&&(p=o-d),p<1&&(p=1);const g=i*Math.pow(l,(u+1)/t);let m=Math.floor(g/f+.5);m<p&&(m=p),m>o-d&&(m=o-d),Tx[u]=p,Rx[u]=m,s=m}}function sy(e,t){const r=Yr;for(let i=1,a=0;i<r;i++){let o=r>>1;for(;a&o;o>>=1)a^=o;if(a^=o,i<a){const l=e[i];e[i]=e[a],e[a]=l;const f=t[i];t[i]=t[a],t[a]=f}}for(let i=2;i<=r;i<<=1){const a=-2*Math.PI/i,o=Math.cos(a),l=Math.sin(a),f=i>>1;for(let s=0;s<r;s+=i){let u=1,d=0;for(let p=0;p<f;p++){const g=s+p,m=g+f,h=e[m]*u-t[m]*d,_=e[m]*d+t[m]*u;e[m]=e[g]-h,t[m]=t[g]-_,e[g]+=h,t[g]+=_;const v=u*o-d*l;d=u*l+d*o,u=v}}}}function Km(){Cm=0,Um=0,Pm.fill(0),Nm=0,Im=0,Ks=0,m0=0,wl=0,Hs=0,Ac=0,Bm=!1,Om=0,Gm=0,h0=0,Xm=0,g0=0,zm=0,_0=0,Wm=0,x0=0,qm=0}function Ox(e,t,r){const i=2*Math.PI*t/e,a=Math.cos(i),l=Math.sin(i)/(2*r),f=1+l;return[(1-a)*.5/f,(1-a)/f,(1-a)*.5/f,-2*a/f,(1-l)/f]}function Gx(e,t){const r=t>=8e3&&t<=192e3?t:48e3,i=r>Ax;if(i&&Sx!==r){const o=Math.min(6500,r*.45);[Fx,kx,Dx,Lx,Px]=Ox(r,o,.541196100146197),[Cx,Ux,Nx,Ix,Bx]=Ox(r,o,1.3065629648763766),Sx=r}const a=Ax/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const f=l-Om+.995*Gm;Om=l,Gm=f;let s=f;if(i){const u=Fx*s+kx*h0+Dx*Xm-Lx*g0-Px*zm;Xm=h0,h0=s,zm=g0,g0=u;const d=Cx*u+Ux*_0+Nx*Wm-Ix*x0-Bx*qm;Wm=_0,_0=u,qm=x0,x0=d,s=d}for(Bm||(Ac=s,Bm=!0,Hs=0),Hs+=a;Hs>=1;){Hs-=1;let u=a>0?1-Hs/a:1;u<0?u=0:u>1&&(u=1);let d=Ac+(s-Ac)*u;d>1?d=1:d<-1&&(d=-1);let p=Math.floor(d*32767+.5);p>32767?p=32767:p<-32768&&(p=-32768),wl>=qs&&(Ks=(Ks+1)%qs,wl=qs-1),Mx[m0]=p,m0=(m0+1)%qs,wl++}Ac=s}}function Hm(){if(Sc){try{Sc.port.onmessage=null,Sc.disconnect()}catch{}Sc=null}if(b0){try{URL.revokeObjectURL(b0)}catch{}b0=null}if(Mc){try{Mc.onaudioprocess=null,Mc.disconnect()}catch{}Mc=null}if(Fc){try{Fc.disconnect()}catch{}Fc=null}if(vl&&(vl(),vl=null),Rc&&(cancelAnimationFrame(Rc),Rc=0),d0){for(const e of d0.getTracks())try{e.stop()}catch{}d0=null}if(p0=null,ni){const e=ni;ni=null;try{e.close().catch(()=>{})}catch{}}}function Xx(){we&&we(Xv,ri,Ws),x.requestFrame()}function El(e){ri=e,e!==2&&Km(),Ws++,Xx()}function zx(e){if(K||e!==wr||ri!==2||!p0)return;p0.getFloatTimeDomainData(yx);let t=0,r=0;for(let i=0;i<Yr;i++){let a=yx[i];Number.isFinite(a)?a>4?a=4:a<-4&&(a=-4):a=0;const o=a-Nm+.995*Im;Nm=a,Im=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),f0[i]=o*wx[i],c0[i]=0}Cm=Math.min(1,Math.max(0,Math.sqrt(t/Yr))),Um=Math.min(1,Math.max(0,r)),sy(f0,c0);for(let i=0;i<u0;i++){const a=Tx[i],o=Rx[i];let l=0;for(let f=a;f<=o;f++)l+=f0[f]*f0[f]+c0[f]*c0[f];Pm[i]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/oy:0))}Ws++,Xx(),Rc=requestAnimationFrame(()=>zx(e))}x.micStart=e=>{if(K)return 0;const t=Math.max(1,Math.min(s0,e|0));wr++;const r=wr;Hm(),u0=t,Km(),ri=1,Ws++;const i=typeof navigator<"u"?navigator.mediaDevices:null;return!i||typeof i.getUserMedia!="function"?(queueMicrotask(()=>{!K&&r===wr&&El(4)}),0):(i.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if(K||r!==wr)throw o;if(o&&o.name==="OverconstrainedError")return i.getUserMedia({audio:!0});throw o}).then(o=>{if(K||r!==wr){for(const m of o.getTracks())try{m.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const m of o.getTracks())try{m.stop()}catch{}El(4);return}const f=new l,s=f.createMediaStreamSource(o),u=f.createAnalyser();u.fftSize=Yr,u.smoothingTimeConstant=0,s.connect(u);const d=()=>{if(typeof f.createScriptProcessor!="function")return!1;try{const m=f.createScriptProcessor(2048,1,1),h=f.createGain();return h.gain.value=0,m.onaudioprocess=_=>{if(r!==wr||ri!==2)return;const v=_.inputBuffer;v&&v.numberOfChannels>0&&Gx(v.getChannelData(0),f.sampleRate||48e3)},s.connect(m),m.connect(h),h.connect(f.destination),Mc=m,Fc=h,!0}catch(m){return console.warn("invar: mic ScriptProcessor PCM capture failed",m),!1}};if(!!(f.audioWorklet&&typeof f.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const m='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',h=URL.createObjectURL(new Blob([m],{type:"application/javascript"}));b0=h,f.audioWorklet.addModule(h).then(()=>{if(r!==wr||!ni)return;const _=new AudioWorkletNode(f,"invar-mic-pcm"),v=f.createGain();v.gain.value=0,_.port.onmessage=b=>{r!==wr||ri!==2||b.data&&b.data.length&&Gx(b.data,f.sampleRate||48e3)},s.connect(_),_.connect(v),v.connect(f.destination),Sc=_,Fc=v}).catch(()=>{r!==wr||!ni||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");d0=o,ni=f,p0=u,ly(f.sampleRate||48e3,u0);for(const m of o.getAudioTracks())m.addEventListener("ended",()=>{r===wr&&(ri===1||ri===2)&&(Hm(),El(5))},{once:!0});const g=()=>{K||r!==wr||ri===2||!ni||ni.state!=="running"||(vl&&(vl(),vl=null),El(2),Rc=requestAnimationFrame(()=>zx(r)))};if(f.state==="running")g();else{const m=()=>{r!==wr||!ni||typeof ni.resume=="function"&&ni.resume().then(()=>g()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const h=()=>m();window.addEventListener("pointerdown",h,{passive:!0}),window.addEventListener("keydown",h,{passive:!0}),vl=()=>{window.removeEventListener("pointerdown",h),window.removeEventListener("keydown",h)}}m()}}).catch(o=>{if(K||r!==wr)return;const l=o&&o.name?o.name:"";El(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},x.micStop=()=>{wr++,Hm(),ri=0,Km(),Ws++},x.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(u0,Math.max(0,(t|0)-4));e[0]=ri,e[1]=Ws,e[2]=Cm,e[3]=Um;for(let i=0;i<r;i++)e[4+i]=Pm[i];return 4+r},x.micReadPcm=(e,t)=>{if(!e||t<2||wl<=0)return 0;const r=(t|0)>>1,i=Math.min(wl,r);for(let a=0;a<i;a++){const o=Mx[Ks]&65535;Ks=(Ks+1)%qs,e[a*2]=o&255,e[a*2+1]=o>>8&255}return wl-=i,i*2};const Vm=Math.PI/180;let yl=0,ba=0,ho=0,Ym=0,jm=0,$m=0,v0=null,w0=-1,kc=0;function Qm(){Ym=0,jm=0,$m=0}function Wx(){if(kc){try{clearTimeout(kc)}catch{}kc=0}}function E0(){if(Wx(),v0&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",v0)}catch{}v0=null,w0=-1}function qx(){we&&we(zv,ba,ho),x.requestFrame()}function y0(e){ba=e,e!==2&&Qm(),ho++,qx()}function Kx(e){const t=r=>{if(e!==yl)return;Wx();const i=r&&r.beta!=null?Number(r.beta):Number.NaN,a=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(i)&&!Number.isFinite(a)&&!Number.isFinite(o)){E0(),y0(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(w0>=0&&l-w0<15)return;w0=l,Ym=Number.isFinite(i)?i*Vm:0,jm=Number.isFinite(a)?a*Vm:0;let f=Number.isFinite(o)?o:0;f=(f%360+360)%360,f>180&&(f-=360),$m=f*Vm,ba=2,ho++,qx()};v0=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(kc=setTimeout(()=>{kc=0,!(e!==yl||ba!==1)&&(E0(),y0(4))},1e3))}x.tiltStart=()=>{yl++;const e=yl;E0(),Qm();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return ba=4,ho++,0;if(ba=1,ho++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(i=>{e===yl&&(i==="granted"?Kx(e):y0(3))}).catch(()=>{e===yl&&y0(3)})}catch{return ba=3,ho++,0}return 1}return Kx(e),1},x.tiltStop=()=>{yl++,E0(),ba=0,Qm(),ho++},x.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=ba,e[1]=ho,e[2]=Ym,e[3]=jm,e[4]=$m,5);const fy=512;let go=0,An=0,va=0,T0=0,_o=null,R0="[]",A0=0;const xo=new Map;let jr=[],Jm=!1;function cy(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function Dc(){Jm||(Jm=!0,Promise.resolve().then(()=>{Jm=!1,we&&we(Hv,An,va),x.requestFrame()}))}function Hx(){const e=[],t=_o&&_o.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function Zm(){return JSON.stringify(Hx().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function Vx(){xo.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(xo.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),xo.clear(),_o)try{_o.onstatechange=null}catch{}_o=null,R0="[]",jr=[],T0=0}function uy(e,t,r){if(t!==go||An!==1||!xo.has(e))return;const i=r&&r.data;if(!i||i.length<1||i.length>3)return;const a=cy(i[0]);if(a===0||a!==i.length)return;for(let f=1;f<a;f++)if(i[f]>=128)return;if(jr.length>=fy*3){T0++,Dc();return}const o=a*16777216+i[0]*65536+(a>1?i[1]:0)*256+(a>2?i[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:x.now();jr.push(e,o,l),Dc()}x.midiStart=()=>{if(An===1)return 1;go++;const e=go;Vx();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return An=2,va++,0;let i;try{i=t.requestMIDIAccess({sysex:!1})}catch{return An=3,va++,0}return An=1,va++,Promise.resolve(i).then(a=>{if(e===go){_o=a;try{a.onstatechange=()=>{if(e!==go||An!==1)return;const o=Zm();o!==R0&&(R0=o,va++,Dc())}}catch{}R0=Zm(),va++,Dc()}},a=>{e===go&&(An=a&&a.name==="NotSupportedError"?2:3,va++,Dc())}),1},x.midiStop=()=>{go++,Vx(),An=0,va++},x.midiInputs=()=>An===1&&_o?Zm():"[]",x.midiOpen=e=>{if(An!==1||!_o)return 0;const t=Hx().find(o=>String(o.id)===String(e));if(!t)return 0;A0=A0>=2147483646?1:A0+1;const r=A0,i=go,a=o=>uy(r,i,o);try{t.addEventListener("midimessage",a);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return xo.set(r,{port:t,listener:a}),r},x.midiClose=e=>{const t=xo.get(e);if(!t)return;xo.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(xo.forEach(a=>{a.port===t.port&&(r=!0)}),!r)try{const a=t.port.close&&t.port.close();a&&a.catch&&a.catch(()=>{})}catch{}const i=[];for(let a=0;a<jr.length;a+=3)jr[a]!==e&&i.push(jr[a],jr[a+1],jr[a+2]);jr=i},x.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),i=Math.min(r,jr.length/3);e[0]=An,e[1]=va,e[2]=T0,e[3]=i,T0=0;for(let a=0;a<i*3;a++)e[4+a]=jr[a];return jr=jr.slice(i*3),4+i*3};function M0(e){try{e()}catch(t){try{console.error(t)}catch{}}}function dy(){const e=Bd;if(Bd=null,e&&M0(e),Nf.size>0){const t=Array.from(Nf);Nf.clear();for(const r of t)M0(r.fn)}wa()}function S0(){return st.isLost()?!1:(E_(),Uf=typeof performance<"u"&&performance.now?performance.now():0,zo||(zo=!0,Z===0&&(es=!0,Ci=null,dy())),!0)}let Ci=null;function Vs(e,t=-1,r=0){if(!(!Ci||Z!==0||zo))try{Ci(e,t,r)}catch{}}const py={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},Lc={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},my={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};x.setBootStage=e=>{Ci=typeof e=="function"?e:null},x.bootTracker=({bp:e,bs:t,bt:r,cfg:i}={})=>{const a=typeof i?.loading=="string"?i.loading.trim():"",o=typeof i?.starting=="string"?i.starting.trim():"",l=a!==""&&a!==Lc.runtime,f=o!==""&&o!==Lc.start;let s=!1,u=!1,d=-1,p=-1,g=-1,m=0,h=t&&t.textContent||(l?a:Lc.runtime),_,v;r&&h&&r.setAttribute("aria-valuetext",h);const b=(y,E=-1,A=0)=>{if(s||u&&y!=="ready")return;const R=py[y];if(R===void 0||R<d)return;let M=my[y],F="";if(y==="shaders"&&E>=0&&A>0){if(A!==m)m=A,g=-1;else if(R===d&&E<g)return;const C=Math.min(E,A);g=Math.max(g,C),M=.65+C/A*.29,F=f?o:`Compiling shaders \xB7 ${C}/${A}`}else y!=="ready"&&(F=R<=3?l?a:Lc[y]:f?o:Lc[y]);const S=y!=="ready"&&M!=null;let k=M==null?null:Math.max(0,Math.min(100,Math.round(M*100)));k!==null&&(y!=="ready"&&k>=100&&(k=99),k<p&&(k=p),p=k),d=R,e&&(k===null?_!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),_=null,v=null):(k!==_||S!==v)&&(e.className=S?"run":"",e.style.width=k+"%",r?.setAttribute("aria-valuenow",""+k),_=k,v=S)),F&&F!==h&&(t&&(t.textContent=F),r?.setAttribute("aria-valuetext",F),h=F),y==="ready"&&(s=!0,Ci===b&&(Ci=null))},w=()=>{u=!0,Ci===b&&(Ci=null)};return x.setBootStage(b),{step:b,stop:w}},x.isShaderWaiting=()=>!K&&(Wt!==0||J==="pending"&&au()||J==="webgpu"&&(!es||ru>0||Ee?.glassAwaited?.())),x.setOnFirstPresented=e=>{es?typeof e=="function"&&M0(e):Bd=typeof e=="function"?e:null},x.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(es)return M0(e),()=>{};const t={fn:e};return Nf.add(t),()=>{Nf.delete(t)}};function F0(){return Xg||K||Ze>=0||typeof window<"u"&&(window.__done!==void 0||window.__shot!==void 0)}function k0(){if(hu=!1,qo){const e=qo,t=Wf;qo=0,Wf=!1;try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}if(ea){try{document.removeEventListener("visibilitychange",ea)}catch{}ea=null}}function eh(){if(is){const e=is;is=0;try{typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}}function hy(){is||typeof setTimeout!="function"||(is=setTimeout(()=>{is=0,$a&&($a=!1,nr=3,Ei=null,k0())},Rv))}function th(){Xg=!0,nr=3,Ei=null,$a=!1,eh(),k0()}function Tl(){$a&&St.size===0&&Jr.size===0&&($a=!1,eh(),wa())}function gy(){ea||typeof document>"u"||typeof document.addEventListener!="function"||(ea=()=>{if(!document.hidden){try{document.removeEventListener("visibilitychange",ea)}catch{}ea=null,wa()}},document.addEventListener("visibilitychange",ea))}function Yx(e=!1){if(Xn||cn||!e&&Z!==0||wt.size>0||Wt||kt||De&&!ar())return!0;if(!Ot)return!1;for(let t=0;t<Je;t++){const r=ae[t];if(!(t===Z||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||r.shaderWaitRaf||r.shaderDeferred||r.prewarmInFlight&&!wp(r.extParallel)))return!0}return!1}function Ui(e=!1){hu&&!Yx(e)&&(hu=!1,wa())}function _y(e){return!!(Yx(!1)||e&&typeof e.timeRemaining=="function"&&e.timeRemaining()<4)}function xy(){const e=new Float32Array(P*2);e[2]=8,e[3]=8,e[11]=1,e[16]=0,e[17]=0,e[18]=16,e[19]=16;const t=P;e[t+5]=13,e[t+12]=-1,e[t+14]=1;const r=c,i=ze,a=Er,o=cr,l=Ni,f=vr.size>0?Array.from(vr.entries()):null,s=Qn,u=Ps,d=ma.size>0?Array.from(ma):null;try{c=e,Er=new Float32Array(P*2),Qn=new Int32Array(2),ah(e,2),s1([[0,0,10,100],[0,20,100,80]]),Qp([[0,0,8,8],[20,0,8,8]],1,null,null),mc({n:1,box:new Float64Array(4),boxed:!1}),Yu(1,16,16,1)}finally{if(c=r,ze=i,Er=a,cr=o,Ni=l,vr.clear(),f)for(let p=0;p<f.length;p++)vr.set(f[p][0],f[p][1]);if(Qn=s,Ps=u,ma.clear(),d)for(let p=0;p<d.length;p++)ma.add(d[p])}}function wa(){if(!(!es||qo||ea||nr>=3)){if(F0()){th();return}typeof requestIdleCallback=="function"?(Wf=!0,qo=requestIdleCallback(jx)):typeof setTimeout=="function"&&(Wf=!1,qo=setTimeout(jx,16))}}function jx(e){if(qo=0,Wf=!1,F0()){th();return}if(typeof document<"u"&&document.hidden){gy();return}if(_y(e)){typeof requestIdleCallback=="function"?wa():hu=!0;return}if(nr===0){if(nr=1,J==="webgl2"&&n&&!n.isContextLost()&&Re&&!ot&&Q&&Q.width>0&&Q.height>0&&Ap())try{n1()}finally{n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}wa();return}if(nr===1){nr=2,xy(),Ei?wa():nr=3;return}if(nr===2){const t=Ei;if(!t){nr=3;return}const r=Zd>=7;if(r){if(St.size>0||Jr.size>0){$a=!0,hy();return}if(Rr.size===0){nr=3,Ei=null;return}}let i=0;r&&(gu=!0);try{i=t(Zd++)}catch{i=0}finally{r&&(gu=!1,J==="webgl2"&&n&&!n.isContextLost()&&n.bindTexture(n.TEXTURE_2D,null))}i&&!F0()?wa():(nr=3,Ei=null)}}x.setIdlePrewarm=e=>{$a=!1,eh(),k0(),Zd=0,Ei=typeof e=="function"?e:null,Ei&&!F0()&&nr>=3?nr=2:!Ei&&nr===2&&(nr=3),Ei&&es&&wa()};function rh(e=!1){return e&&!gn?!1:ib(oo,()=>by(e))}function by(e){const t=oo,r=Es,i=ys,a=Ts;Z===0&&Ke===void 0&&t>0&&Fn===null&&(Ke=xw());let o=Z===0&&Ke,l=!1;if(o){if(n.isContextLost())return hr(o),!1;if(!Jf()||typeof requestAnimationFrame!="function")hr(o),o.fence?.draw&&(zn(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if(ds())return hr(o),kt=dt=!0,!1;if(o.fence){const S=o.fence.sync;if(Jo(o.fence))S&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<$f)return Zo();o.overdue=!0,zn(o.fence,!1)}o.fence.draw&&hr(o),o.fence.failed?(l=!0,o=Ke=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}if(Ns.size&&Z===0){if(e&&performance.now()-B1<N1&&W1(t,S=>Ns.has(S)))return Zo();e||Ns.clear()}const f=jt.size>0&&he(0,EE)&&W1(t,S=>!!Ge.get(S)?.job);_r=1,xs=Gp(),vs=(e||ws)&&bs===Ta,ws=!1,bs=Ta,(!o||!kt||fn!==Vr||Qi!==me)&&(hn++,Bp(t,hn));const s=vp(t,me,!!o);if(o&&n.isContextLost())return hr(o),!1;if(o?.turn&&!s.includes(o.turn.pend)&&hr(o),f)return ku(s),Zo();const u=Z===0&&!zo&&Ci!==null;if(t>0&&s.length>0&&!l&&Jf()&&!(n.isContextLost&&n.isContextLost())&&(Z===0?typeof requestAnimationFrame=="function":!!(ae[Z]&&!ae[Z].closed&&typeof ae[Z].win.requestAnimationFrame=="function"))){ku(s);const k=typeof performance<"u"&&performance.now?performance.now():0;let C=0,H;for(let L=0;L<s.length;L++){const I=s[L],B=o&&o.overdue&&!I.done&&I.fence?.sync;Tp(I)?(C++,B&&!I.fence.failed&&(o.overdue=!1)):H=I}if(o){if(s.some(L=>L.fence?.failed))hr(o),o=Ke=null;else{if(H)return hr(o),o.fence=H.fence,o.started=k,u&&Vs("shaders",-1,s.length),Zo();if(vw(s,o))return Zo()}if(n.isContextLost())return!1;if(o=Ke,o&&s.links)return Zo()}else if(C<s.length){u&&Vs("shaders",ar()?C:-1,s.length),(!dr||C>Xo)&&(dr=k||Number.MIN_VALUE,Xo=C),Z===0&&ds()&&($i=!0);const L=ar()?pp:$f;if(!(dr>0&&k>dr&&k-dr>=L))return Zo()}else u&&ar()&&Vs("shaders",C,s.length);!o&&Z===0&&Ke===null&&!l&&dr>0&&!$i&&!ds()&&C===s.length&&T_()&&!s.some(L=>L.fence?.failed)&&k>dr&&k-dr>=sw&&(Ke=R_())}Yf(),dr=0,Xo=0,$i=!1,s.links&&Fu(s,!1),Rp(s),u&&Vs("draw"),Yu(t,Q.width/me,Q.height/me,me),Cs=!0;let d=Br;Br=!1;const p=!or||dt||jn||kt;kt=!1,p&&(d=!1);const g=d&&!lt&&!qu();d&&!g&&(!lt||!Re||Re.w!==Q.width||Re.h!==Q.height||qu())&&(d=!1,dt=!0);const m=!p&&!dt&&pa,h=Yt.length,_=m?[]:null;if(m){for(let S=0;S<Rt;S++){const k=Ve[S];k.active&&k.settleLeft>0&&Yt.push([k.cx-k.hx-4,k.cy-k.hy-4,k.hx*2+8,k.hy*2+8])}for(const S of ue.slots)S.who!==0&&S.settleLeft>0&&Yt.push([S.cx-S.hx-2,S.cy-S.hy-2,S.hx*2+4,S.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,dt=!0);const v=p||dt,b=!!(Re&&Re.w===Q.width&&Re.h===Q.height&&!n.isContextLost()&&Fn===null&&!xr&&Ze<0),w=!!(v&&o&&o.used&&!n.isContextLost()),y=w||v&&b||g;if((!v||y)&&Kw(w),!Re||v&&!y)return or=!1,dt=!1,Yt=[],lt=!1,et=null,D0(t),lo=!1,L0(t,r,i,a,!1,1,Q.width,Q.height,me,!0),Cs=!1,jn=br,zp(!0,hn),Ou(),S0();let E=r1(!v&&lt,_,h),A=null,R=!1;E&&(d||Re.ride)&&(A=i1(Re.ride,d,E),E=A&&A.parts),Re.ride=null,pl.clear(),hc.clear(),Ls.clear(),qr=Q.width,Kr=Q.height,In=me,E&&Qp(E,t,t>0?Qn:null,[qr,Kr,me,r,i,a],Ls,_);let M=!1;A&&(R=d&&!(o&&o.used)&&l1(A,E),R?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)):n1(),M=(R||!!ot)&&jw(Re.fb,R?null:ot.fb,E,A),R=R&&M),et=R?null:M?ot.fb:Re.fb;const F=M||!A;if(D0(t),lo=!1,!E||!F)L0(t,r,i,a,!1,1,Q.width,Q.height,me,!0),jn=br;else if(E.length){let S=!1;for(const k of E){for(let C=0;C<4;C++)le[C]=k[C];L0(t,r,i,a,!0,1,Q.width,Q.height,me,!0),S=S||br}jn=S}if(R)Re.ride=A;else if(M){const S=Re;Re=ot,ot=S}return Cs=!1,pl.clear(),hc.clear(),Ls.clear(),zp(!E||!F,hn),Ou(),lt=!jn,et=null,R?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),S0()):(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,Re.fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.blitFramebuffer(0,0,Re.w,Re.h,0,0,Re.w,Re.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,null),S0())}function vy(e,t,r,i,a){if(ws=tb(),Ay())return ws=!1,Gp(),Ou(),Fp(),"quiet";const o=t*P;if(c.length<o+P&&(c=new Float32Array(o*2+P)),typeof e.subarray=="function")c.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)c[l]=e[l];return U1(c,t),c.fill(0,o,o+P),c[o]=-16,c[o+1]=-16,c[o+2]=rr+32,c[o+3]=Bt+32,c[o+8]=r,c[o+9]=i,c[o+10]=a,c[o+11]=1,c[o+16]=-1e9,c[o+17]=-1e9,c[o+18]=1e9,c[o+19]=1e9,Vr++,$t=-1,oo=t,Es=r,ys=i,Ts=a,gn=!0,rh(!1)?(Fp(),"presented"):"deferred"}function nh(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const i=r.getContext("2d");if(!i)return;const a=i.createImageData(t.w,t.h);a.data.set(t.px),i.putImageData(a,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function wy(e){if(e){if(st.kind==="webgpu"&&typeof st.readCanvasRgbaAsync=="function"){const t=Dt,r=Z;st.readCanvasRgbaAsync().then(i=>{!i||Dt!==t||K||r!==0&&(!ae[r]||ae[r].closed)||nh(e,i)}).catch(()=>{});return}nh(e,st.readCanvasRgba())}}function Ey(){if(Fn===null)return;const e=Fn;Fn=null,wy(e)}const Ys=new Map;let Er=new Float32Array(0),cr=0,Ni=0;const $x=8,Gr=new Float32Array(20*$x);function ih(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function Qx(e,t,r){const i=e[t+16],a=e[t+17],o=e[t+18],l=e[t+19];if(o<i||l<a)return!0;const f=e[t],s=e[t+1],u=e[t+2],d=e[t+3],p=f+u,g=s+d;let m=Math.max(Math.min(f,p)-r,i-2),h=Math.max(Math.min(s,g)-r,a-2),_=Math.min(Math.max(f,p)+r,Math.max(i,o)+2),v=Math.min(Math.max(s,g)+r,Math.max(a,l)+2);if(_<m||v<h)return!0;if(e[t+24]>0||e[t+25]>0||e[t+26]>0||e[t+27]>0){const b=e[t+60],w=e[t+61],y=e[t+62],E=e[t+63];if(m=Math.max(m,b-2),h=Math.max(h,w-2),_=Math.min(_,Math.max(b,y)+2),v=Math.min(v,Math.max(w,E)+2),_<m||v<h)return!0}if(e[t+44]>0||e[t+45]>0||e[t+46]>0||e[t+47]>0){const b=e[t+40],w=e[t+41],y=e[t+42],E=e[t+43];if(m=Math.max(m,b-2),h=Math.max(h,w-2),_=Math.min(_,Math.max(b,y)+2),v=Math.min(v,Math.max(w,E)+2),_<m||v<h)return!0}return!1}function yy(e){if(e.heads){e.allCullable=0,e.allUnclipped=0;return}const t=e.a,r=e.masks,i=e.n;let a=1/0,o=1/0,l=-1/0,f=-1/0,s=1;for(let u=0;u<i;u++){const d=u*P,p=ih(t,d);if(p<0||!Number.isFinite(p)){e.allCullable=0,e.allUnclipped=0;return}const g=t[d],m=t[d+1],h=t[d+2],_=t[d+3],v=t[d+16],b=t[d+17],w=t[d+18],y=t[d+19];if(!Number.isFinite(g)||!Number.isFinite(m)||!Number.isFinite(h)||!Number.isFinite(_)||!Number.isFinite(v)||!Number.isFinite(b)||!Number.isFinite(w)||!Number.isFinite(y)){e.allCullable=0,e.allUnclipped=0;return}const E=g+h,A=m+_,R=Math.min(g,E)-p,M=Math.max(g,E)+p,F=Math.min(m,A)-p,S=Math.max(m,A)+p;if(R<a&&(a=R),M>l&&(l=M),F<o&&(o=F),S>f&&(f=S),s){const k=!(t[d+24]>0||t[d+25]>0||t[d+26]>0||t[d+27]>0)&&!(t[d+44]>0||t[d+45]>0||t[d+46]>0||t[d+47]>0),C=r[u]&15,H=C===15?v<=R&&w>=M&&b<=F&&y>=S:C===0&&v<=-1e5&&w>=1e5&&b<=-1e5&&y>=1e5;(!k||!H)&&(s=0)}}e.minX=a,e.minY=o,e.maxX=l,e.maxY=f,e.allCullable=1,e.allUnclipped=s&&a>=-1e5&&l<=1e5&&o>=-1e5&&f<=1e5?1:0}function Ty(e){const t=e.a,r=e.n,i=new Uint32Array(t.buffer,t.byteOffset,r*P);for(let a=0;a<r;a++){const o=a*P;if(Math.round(t[o+5])===8)return 0;const l=ih(t,o);if(l>=0&&Qx(t,o,l))return 0;for(let f=o,s=o+P;f<s;f++){const u=i[f];if(u===2147483648||(u&2147483647)>2139095040)return 0}}return 1}x.groupSet=(e,t,r,i)=>{if(e<=0)return;if(!(i>0)||t.length<i*P||r.length<i){Ys.delete(e);return}const a=new Float32Array(i*P),o=new Int32Array(i);a.set(t.length===a.length?t:t.subarray(0,a.length));for(let f=0;f<i;f++)o[f]=r[f];let l=!1;for(let f=0;f<i;f++)if(a[f*P+5]===13){l=!0;break}Ys.set(e,{owner:Z,a,masks:o,n:i,heads:l,allCullable:-1,allUnclipped:0,minX:0,minY:0,maxX:0,maxY:0,copy:-1})};function Jx(e,t,r,i,a,o){e[t+16]<r&&(e[t+16]=r),e[t+17]<i&&(e[t+17]=i),e[t+18]>a&&(e[t+18]=a),e[t+19]>o&&(e[t+19]=o)}function Zx(e,t,r,i,a,o,l,f,s,u,d){const p=Ni?-1:ih(e,t);if(p>=0&&d){const h=e[t],_=e[t+1],v=e[t+2],b=e[t+3];if(f<o||s<l||Math.max(h,h+v)+i+p<o-2||Math.min(h,h+v)+i-p>f+2||Math.max(_,_+b)+a+p<l-2||Math.min(_,_+b)+a-p>s+2)return}const g=cr*P,m=Er;m.set(e.subarray(t,t+P),g),u&&(m[g]+=i,m[g+1]+=a,r!==0&&(r&15&&(r&1&&(m[g+16]+=i),r&2&&(m[g+17]+=a),r&4&&(m[g+18]+=i),r&8&&(m[g+19]+=a)),r&240&&(r&16&&(m[g+40]+=i),r&32&&(m[g+41]+=a),r&64&&(m[g+42]+=i),r&128&&(m[g+43]+=a)),r&245760&&(r&16384&&(m[g+60]+=i),r&32768&&(m[g+61]+=a),r&65536&&(m[g+62]+=i),r&131072&&(m[g+63]+=a))),p<0&&m[g+5]===17?(m[g+32]+=i,m[g+33]+=a,m[g+34]+=i,m[g+35]+=a,m[g+36]+=i,m[g+37]+=a,m[g+38]+=i,m[g+39]+=a):r&7936&&(r&256&&(m[g+33]+=i,m[g+34]+=a),r&512&&(m[g+52]+=a),r&1024&&(m[g+54]+=a),r&2048&&(m[g+56]+=i),r&4096&&(m[g+58]+=i)),d&&Jx(m,g,o,l,f,s)),!(p>=0&&Qx(m,g,p))&&(cr++,Ni?Ni--:Math.round(m[g+5])===8&&(Ni=Math.max(0,Math.trunc(Math.fround(m[g+12]+.5)))))}function eb(e,t,r,i){const a=Math.min(r,Math.max(1,e[t+14]|0)),o=i<$x&&Ys.get(e[t+12]|0),l=e[t+13]|0;let f=0;if(o&&o.owner===Z&&(o.heads||l>=0&&l<=o.n-a)){const u=e[t],d=e[t+1],p=e[t+16],g=e[t+17],m=e[t+18],h=e[t+19],_=!!(p||g||m||h);if(!o.heads&&!Ni){if((!i&&e[t+11]>=1||_)&&(o.allCullable<0&&yy(o),o.allCullable)){if(!i&&e[t+11]>=1)return a;if(_){if(m<p||h<g||o.maxX<=1e8&&o.minX>=-1e8&&o.maxY<=1e8&&o.minY>=-1e8&&u>=-1e8&&u<=1e8&&d>=-1e8&&d<=1e8&&(o.maxX+u<p-2.0001||o.minX+u>m+2.0001||o.maxY+d<g-2.0001||o.minY+d>h+2.0001))return a;if(o.allUnclipped&&o.minX+u>=p&&o.maxX+u<=m&&o.minY+d>=g&&o.maxY+d<=h&&o.minX+u>=-1e5&&o.maxX+u<=1e5&&o.minY+d>=-1e5&&o.maxY+d<=1e5){const w=cr*P,y=Er,E=o.masks;y.set(l===0&&a===o.n?o.a:o.a.subarray(l*P,(l+a)*P),w);for(let A=0;A<a;A++){const R=w+A*P,M=E[l+A];y[R]+=u,y[R+1]+=d,M!==0&&(M&15&&(y[R+16]+=u,y[R+17]+=d,y[R+18]+=u,y[R+19]+=d),M&240&&(M&16&&(y[R+40]+=u),M&32&&(y[R+41]+=d),M&64&&(y[R+42]+=u),M&128&&(y[R+43]+=d)),M&245760&&(M&16384&&(y[R+60]+=u),M&32768&&(y[R+61]+=d),M&65536&&(y[R+62]+=u),M&131072&&(y[R+63]+=d)),M&7936&&(M&256&&(y[R+33]+=u,y[R+34]+=d),M&512&&(y[R+52]+=d),M&1024&&(y[R+54]+=d),M&2048&&(y[R+56]+=u),M&4096&&(y[R+58]+=u))),y[R+16]<p&&(y[R+16]=p),y[R+17]<g&&(y[R+17]=g),y[R+18]>m&&(y[R+18]=m),y[R+19]>h&&(y[R+19]=h)}return cr+=a,a}}}if(!_&&u===0&&d===0&&(o.copy<0&&(o.copy=Ty(o)),o.copy))return Er.set(l===0&&a===o.n?o.a:o.a.subarray(l*P,(l+a)*P),cr*P),cr+=a,a}const v=o.a,b=o.masks;for(let w=o.heads?0:l;w<o.n&&f<a;w++){const y=w*P;if(v[y+5]!==13){Zx(v,y,b[w],u,d,p,g,m,h,!0,_),f++;continue}const E=i*20;Gr.set(v.subarray(y,y+20),E),Gr[E]+=u,Gr[E+1]+=d,Gr[E+15]+=e[t+15],_&&(Gr[E+16]||Gr[E+17]||Gr[E+18]||Gr[E+19]?Jx(Gr,E,p,g,m,h):(Gr[E+16]=p,Gr[E+17]=g,Gr[E+18]=m,Gr[E+19]=h)),f+=eb(Gr,E,a-f,i+1)}}const s=Math.min(a-f,Ni);return s&&(Er.fill(0,cr*P,(cr+s)*P),cr+=s,Ni-=s),a}function Ry(e,t){const r=Er,i=1-t;let a=0;for(let o=e;o<cr;o++){const l=o*P,f=r[l+5];if(f===14){a++;continue}f===15&&(a=Math.max(0,a-1)),!a&&(r[l+11]*=i,f===0||f===16?r[l+15]*=i:(f===1&&r[l+4]>.5||f===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=i))}}function ah(e,t){let r=0;for(;r<t&&e[r*P+5]!==13;)r++;if(r>=t)return!1;Er.length<t*P&&(Er=new Float32Array(2*t*P)),cr=Ni=0;for(let i=0;i<t;){const a=i*P;if(e[a+5]!==13)Zx(e,a,0,0,0,0,0,0,0,!1,!1),i++;else{const o=cr;i+=eb(e,a,t-i,0),e[a+11]&&Ry(o,e[a+11])}}return!0}x.present=(e,t,r,i,a)=>{!(or&&st.canPresentQuiet?.())&&ah(e,t)&&(e=Er,t=cr);const o=st.present(e,t,r,i,a);return o==="deferred"&&Z===0&&(Xd=!0),Fn!==null&&o==="presented"&&Ey(),o};function tb(){return or&&!bi&&!dt&&!Br&&Yt.length===0&&!jn&&!!Re&&lt&&Re.w===Q.width&&Re.h===Q.height}function rb(){return tb()&&!pa&&!P0()&&Ze<0&&!xr&&Fn===null}function Ay(){return rb()?(or=!1,!0):!1}let $t=-1;function D0(e){if($t===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>aa&&(console.warn("invar: instances past "+aa*64+" not drawn: "+t),r=aa),!Un||r>jl){let l=jl||16;for(;l<r;)l*=2;l>aa&&(l=r),Un&&n.deleteTexture(Un),Un=U_(Rg,l),jl=l}n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Un);const i=Math.min(t,r*64),a=i>>6,o=i&63;a>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,Rg,a,n.RGBA,n.FLOAT,c,0),o>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,a,o*16,1,n.RGBA,n.FLOAT,c,a*64*P),n.activeTexture(n.TEXTURE0),$t=e}function nb(e,t){let r=0,i=0,a=0;for(let o=e;o<t;){if(Math.round(c[o*P+5])===8){o+=1+Yp(o,t);continue}const l=c[o*P+20]|0;let f=o+1;if(l<0){for(;f<t&&(c[f*P+20]|0)===l;)f++;if(l!==a){a=l;const s=ze&&!Ps&&Ls.get(o),u=s&&s.end===f?s.m:ul(o,f,t);u&&(!ze||!tm(u,0))&&(u.w>r&&(r=u.w),u.h>i&&(i=u.h))}}o=f}(r>na||i>ia)&&(j_(r,i),Si())}function L0(e,t,r,i,a,o=1,l=Q.width,f=Q.height,s=me,u=!1){const d=Uu;Uu=!!u&&o<.999;try{vr.clear();const p=e*P;ju=x.env("INVAR_STRIPS")!=="0",_c=x.env("INVAR_FAST_RECT")!=="0",br=!1,ze=a;const g=et,m=ze,h=le[0],_=le[1],v=le[2],b=le[3];qr=l,Kr=f,In=s,n.bindFramebuffer(n.FRAMEBUFFER,et),n.viewport(0,0,l,f),a?(n.enable(n.SCISSOR_TEST),n.scissor(le[0],le[1],le[2],le[3])):n.disable(n.SCISSOR_TEST);let w=0;if(e&&o===1&&_c&&l<=4096&&f<=4096&&Number.isInteger(s)&&s>=1&&s<=4&&c[0]===0&&c[1]===0&&c[2]*s===l&&c[3]*s===f&&c[11]===1&&(c[8]===0||c[8]===1)&&(c[9]===0||c[9]===1)&&(c[10]===0||c[10]===1)&&nm(0,l/s,f/s,c[8],c[9],c[10]))for(n.clearColor(c[8],c[9],c[10],1),w=1;w<e&&xc(w);){const X=w*P;if(c[X+8]!==c[8]||c[X+9]!==c[9]||c[X+10]!==c[10]||c[X+11]!==1)break;w++}else n.clearColor(t,r,i,o);if(n.clear(n.COLOR_BUFFER_BIT),e===0){a&&(n.disable(n.SCISSOR_TEST),ze=!1);return}const y=vp(e,s),E=$o(16,Xa,y),A=$o(1,Cd,y);ht=null,Gt.fill(0),xt.fill(0),ic.fill(0),ac=0,yi=0,_n=0,Op(),n.bindVertexArray(Vi),$t!==e&&D0(e),Si();let R=e;for(;R>0&&Math.round(c[(R-1)*P+5])===12;)R--;Cs||Yu(e,l/s,f/s,s);const M=e>0?Qn:null,F=new Map;Hu.clear();let S=0,k=!1,C=!1,H=-1;if(!w&&o>=1&&s>0){const X=l/s,V=f/s;for(;w<R&&nm(w,X,V,t,r,i);)w++}const L=[];let I=0;const B=hs,q=2/(s>0?s:1),z=a?[le[0]/s-q,(f-(le[1]+le[3]))/s-q,(le[0]+le[2])/s+q,(f-le[1])/s+q]:null;let W=null;for(;w<e;){const X=c[w*P+20]|0,V=Math.round(c[w*P+5]);if(V===12){w++;continue}if(jp(V)&&(S=0),V===14){if(L.length>=Cu){I++,w++;continue}const N=w*P,ee=Math.abs(c[N+7]),oe=ee<=0&&c[N+6]>.5;if(oe&&w+1<e&&Math.round(c[N+P+5])===15){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Me),w+=2;continue}const[ge,Te,T,D]=Ku(c,N,ee,s,l,f),ie=T-ge,U=D-Te,re=f-(Te+U);if(ie<=0||U<=0||!oe&&ee<=0){L.push({px0:ge,py0:Te,pb0:re,w:ie,h:U,sigma:oe?-1:ee,active:!1}),w++;continue}if(a&&L.length===0&&(T+2<=le[0]||ge>=le[0]+le[2]+2||re+U+2<=le[1]||re>=le[1]+le[3]+2)){const Fr=L_(w,e,!0);if(Fr>=0){!oe&&(!Le||ie>Hn||U>Vn)&&(n.activeTexture(n.TEXTURE2),rc(ie,U),Si()),w=Fr+1;continue}}const ce=L.length,qe={px0:ge,py0:Te,pb0:re,w:ie,h:U,sigma:oe?-1:ee,active:!0};if(!ce&&!oe&&ee>0&&Number.isFinite(ee)&&ie>0&&U>0){const Fr=L_(w,e);if(qe.bits=P_(w,Fr),qe.bits&&Tw(qe,l,f,s)){qe.cachedLevel=gr.k,L.push(qe),w=Fr;continue}}const Ln=ce===0&&!oe&&ge===0&&re===0&&yw(w,e);let tn=ce===0&&!oe&&ge===0&&re>0&&!!qe.bits&&!no&&!to&&!ro&&!tl&&!rl&&c[N+5]===14;if(tn){const Fr=w+1+qe.bits.length/P;tn=c[Fr*P+5]===15;for(let rn=w+1;tn&&rn<Fr;rn++){const Ut=rn*P;tn=c[Ut+5]===0&&c[Ut+6]===0&&c[Ut+21]===0&&c[Ut+22]===0&&!(M&&M[rn])&&c[Ut+53]===0&&c[Ut+55]===0&&c[Ut+57]===0&&c[Ut+59]===0}}const pi=Ln||tn;if(pi?rc(ie,U):Rw(ce,l,f),ce===0&&w+1<e&&c[N+5]===14&&c[N+P+5]===15&&c[N+7]>0&&Number.isFinite(ee)&&D_(N)&&D_(N+P)){rc(ie,U),Si(),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Me),w+=2;continue}!C&&H>=0&&(nb(H,e),C=!0),qe.direct=pi,L.push(qe),pi&&(gr=null),et=pi?Le[0].fb:Ir[ce],ze=!0,le[0]=ge,le[1]=re,le[2]=ie,le[3]=U,n.bindFramebuffer(n.FRAMEBUFFER,et),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),Si(),w++;continue}if(V===15){if(I>0){I--,w++;continue}if(L.length===0){w++;continue}const N=L.pop();if(!N.active){w++;continue}const ee=L.length,oe=N.sigma<0;let ge=N.cachedLevel??0;if(!oe&&N.cachedLevel===void 0){gr=null,N.direct||rc(N.w,N.h);const T=cs(N.sigma*s,3,!1);ge=T.k;const D=T.sg,ie=[N.w,0,0,0],U=[N.h,0,0,0];for(let ce=1;ce<=3;ce++)ie[ce]=ie[ce-1]+1>>1,U[ce]=U[ce-1]+1>>1;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),N.direct||(n.bindFramebuffer(n.FRAMEBUFFER,Le[0].fb),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.READ_FRAMEBUFFER,Ir[ee]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le[0].fb),n.blitFramebuffer(N.px0,N.pb0,N.px0+N.w,N.pb0+N.h,0,0,N.w,N.h,n.COLOR_BUFFER_BIT,n.NEAREST));let re=!0;for(let ce=1;ce<=ge&&re;ce++)re=Qe(Le[ce-1],ie[ce-1],U[ce-1],Le[ce],ie[ce],U[ce],1,0,0,0,!0);if(re&&D>.3){const ce=O_(ge);re=Qe(Le[ge],ie[ge],U[ge],ce,ie[ge],U[ge],2,D,1,0,!0)&&Qe(ce,ie[ge],U[ge],Le[ge],ie[ge],U[ge],2,D,0,1,!0)}re?N.bits&&Le[ge]?.t&&!uc()&&(gr={...N,tw:l,th:f,sc:s,blPyW:Hn,blPyH:Vn,k:ge,gamutP3:Ye?1:0,bits:N.bits.slice()}):ge=0}let Te=L.length-1;for(;Te>=0&&!L[Te].active;)Te--;if(Te>=0){const T=L[Te];et=Ir[Te],ze=!0,le[0]=T.px0,le[1]=T.pb0,le[2]=T.w,le[3]=T.h}else et=g,ze=m,le[0]=h,le[1]=_,le[2]=v,le[3]=b;if(Si(),nt.set(c.subarray(w*P,(w+1)*P)),nt[0]=N.px0/s,nt[1]=N.py0/s,nt[2]=N.w/s,nt[3]=N.h/s,nt[4]=0,nt[5]=4,nt[6]=0,nt[7]=0,nt[8]=1,nt[9]=1,nt[10]=1,oe)nt[12]=N.px0/l,nt[13]=(N.pb0+N.h)/f,nt[14]=N.w/l,nt[15]=-N.h/f;else{const T=1<<ge,D=Le[ge].w,ie=Le[ge].h;nt[12]=0,nt[13]=N.h/(T*ie),nt[14]=N.w/(T*D),nt[15]=-N.h/(T*ie)}nt[20]=nt[21]=nt[22]=nt[23]=0,nt.fill(0,32,40),ps(4),tg(Ye?1:0),kp(1),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,oe?dn[ee]:Le[ge].t),B_(nt),n.drawArraysInstanced(n.TRIANGLES,0,6,1),n.bindTexture(n.TEXTURE_2D,Un||Me),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Me),w++;continue}if(V===8){let N=Math.round(c[w*P+12]);N<0&&(N=0),w+1+N>e&&(N=e-w-1);const ee=w*P;if(N<=0||c[ee+11]<=.001||c[ee+2]<=0||c[ee+3]<=0){w+=1+N;continue}lo=!0;const oe=xi(),ge=Math.max(c[ee+7],0),Te=Math.max(c[ee+14],0),T=ge*3+Te+4;let D=c[ee],ie=c[ee+1],U=c[ee]+c[ee+2],re=c[ee+1]+c[ee+3],ce=1e9,qe=1e9,Ln=-1e9,tn=-1e9,pi=!1,Fr=!1;for(let it=w+1;it<w+1+N;it++){const ke=it*P,Kl=Math.round(c[ke+5]);if(Kl===12||c[ke+2]<=0||c[ke+3]<=0)continue;Kl!==17&&c[ke+32]!==0&&(pi=!0);const Oa=Kl===0&&c[ke+23]<-.5&&c[ke+21]===0&&c[ke+22]===0,Oo=Kl===2?Math.abs(c[ke+7])*3+(c[ke+20]<=-2.5?14:2):Oa?c[ke+23]<=-2.5?14:9:1,Hl=c[ke]-Oo,Go=c[ke+1]-Oo,ct=c[ke]+c[ke+2]+Oo,Sd=c[ke+1]+c[ke+3]+Oo;Hl<D&&(D=Hl),Go<ie&&(ie=Go),ct>U&&(U=ct),Sd>re&&(re=Sd),Hl<ce&&(ce=Hl),Go<qe&&(qe=Go),ct>Ln&&(Ln=ct),Sd>tn&&(tn=Sd),Fr=!0}if(!Fr){w+=1+N;continue}let rn=c[ee]-T,Ut=c[ee+1]-T,mi=c[ee]+c[ee+2]+T,Qc=c[ee+1]+c[ee+3]+T;if(!pi&&c[ee+32]===0){const it=ge*3+2;if(rn=Math.max(rn,ce-it),Ut=Math.max(Ut,qe-it),mi=Math.min(mi,Ln+it),Qc=Math.min(Qc,tn+it),mi<=rn||Qc<=Ut){w+=1+N;continue}}else rn=D-T,Ut=ie-T,mi=U+T,Qc=re+T;const _g=Math.floor(rn*oe)/oe,xg=Math.floor(Ut*oe)/oe,Ia=Math.min(Math.max(1,Math.ceil((mi-_g)*oe)),Math.max(Bn(),2048)),hi=Math.min(Math.max(1,Math.ceil((Qc-xg)*oe)),Math.max(On(),2048));if(z&&!L.length&&!dl(W||(W=mc(Ds(e))),w,z)){for(let it=w+1;it<=w+N;it++){const ke=c[it*P+20]|0;ke>0&&ke<=yr&&!ft.get(ke)?.tex&&(br=!0)}(!yt||Ia>qn||hi>Kn)&&(n.activeTexture(n.TEXTURE2),$_(Ia,hi),Si()),w+=1+N;continue}$_(Ia,hi);const JR=ht;n.bindFramebuffer(n.FRAMEBUFFER,yt[0].fb),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Me),n.viewport(0,0,Ia,hi),n.enable(n.SCISSOR_TEST),n.scissor(0,0,Ia,hi),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),tl=_g,rl=xg,to=Ia/oe,ro=hi/oe,no=hi,gt++;let Ba=w+1,av=w+1+N;for(;Ba<av;){const it=c[Ba*P+20]|0,ke=Math.round(c[Ba*P+5]);if(ke===5||ke===6||ke===8||ke===9||ke===12||ke===14||ke===15||it<0){Ba++;continue}const Kl=Yo(ke);let Oa=Ba+1;for(;Oa<av&&(c[Oa*P+20]|0)===it;){const ct=Math.round(c[Oa*P+5]);if(ct===5||ct===6||ct===8||ct===9||ct===12||ct===14||ct===15||(Kl?ct!==ke:Yo(ct)))break;Oa++}let Oo=Me,Hl=1,Go=null;if(it>yr){const ct=fo(it);if(!ct||!ct.tex){Ba=Oa;continue}Oo=ct.tex,Go=ct}else if(it>0){const ct=ft.get(it);ct&&ct.tex?(Oo=ct.tex,Hl=ct.mips||1,Go=ct):br=!0}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Oo),ps(Kl?ke:nn),tg(T2(it,Go)),kp(Hl),ki(Ba,Oa-Ba),Ba=Oa}const Wl=[Ia,Ia+1>>1,(Ia+1>>1)+1>>1],ql=[hi,hi+1>>1,(hi+1>>1)+1>>1],ov=ge*oe;let{k:Nt,sg:bg}=cs(ov,2,!0);if(ov>.25){n.disable(n.BLEND),sc();let it=!0;for(let ke=1;ke<=Nt&&it;ke++)it=Qe(yt[ke-1],Wl[ke-1],ql[ke-1],yt[ke],Wl[ke],ql[ke],1,0,0,0);it&&bg>.3&&(it=Qe(yt[Nt],Wl[Nt],ql[Nt],yt[3],Wl[Nt],ql[Nt],2,bg,1,0)&&Qe(yt[3],Wl[Nt],ql[Nt],yt[Nt],Wl[Nt],ql[Nt],2,bg,0,1)),it||(Nt=0)}else Nt=0;tl=0,rl=0,to=0,ro=0,no=0,ht=yt[Nt].t;const Rd=yt[Nt].w,Ad=yt[Nt].h,Md=1<<Nt;Gt[0]=oe/Md/Rd,Gt[1]=-oe/Md/Ad,Gt[2]=-(_g*oe)/Md/Rd,Gt[3]=(hi+xg*oe)/Md/Ad,xt[0]=.5/Rd,xt[1]=.5/Ad,xt[2]=(Wl[Nt]-.5)/Rd,xt[3]=(ql[Nt]-.5)/Ad,Si(),ps(8),ki(w,1),ht=JR,n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,ht||Me),w+=1+N;continue}const $=V===9,se=X>=0&&V!==6&&Yo(V),ne=X===0&&V===0&&xc(w)&&g_(),de=X===0&&!ne,_e=de?bp(V,w*P):V;let xe=_e;de&&(_e===16||_e===1)&&Qf(w*P,s)&&(xe=_e===16?E:A);const te=M&&X>=0?M[w]:0;let G=w+1;for(;G<e&&(c[G*P+20]|0)===X;){const N=Math.round(c[G*P+5]);if(N===8||N===14||N===15||N===9!==$||(X<0||se?N!==V:!$&&Yo(N))||X===0&&V===0&&xc(G)!==ne||de&&(V===0||V===11)&&bp(V,G*P)!==_e||X>=0&&(M?M[G]:0)!==te)break;xe!==_e&&!Qf(G*P,s)&&(xe=_e),G++}if(X<0){const N=X!==S;lo=!0,H<0&&(H=w);const ee=N&&a&&!L.length&&Ls.get(w);if(ee&&ee.end===G&&!ma.has(X)&&tm(ee.m,2)){S=X,k=!1,w=G;continue}if(C||(C=!0,nb(H,e)),X!==S&&(k=aE(w,G,e,R,t,r,i,B,M),S=X,k&&L.length===0&&Vu>=0&&ma.has(X)&&(Hu.add(Vu),F.set(X,{bt:ht,map:Float32Array.from(Gt),uvc:Float32Array.from(xt)}))),k){L.length===0&&V_(w,G,ic,hn,N);const oe=V===6&&c[w*P+23]>0,ge=(Te,T,D)=>{if(D&&Nr&&Nr.u.u_through){const ie=yi,U=Nr.u.u_through;for(let re=0;re<T;re++){const ce=Te+re;yi=2,n.uniform1f(U,2),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),ki(ce,1),yi=ie,n.uniform1f(U,ie),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),ki(ce,1)}return}ki(Te,T)};if(V===6&&!oe){let Te=w;for(;Te<G;){const T=Au(Te*P);let D=Te+1;for(;D<G&&Au(D*P)===T;)D++;ps($o(T,Vl[T],y)),ge(Te,D-Te,yi>.5),Te=D}}else{const Te=V===6?6:Yo(V)?V:nn;ps(Te),ge(w,oe?1:G-w,(V===6||V===5&&c[w*P+22]<-.5)&&yi>.5)}}w=G;continue}const j=G;if(ne){for(;w<G&&c[w*P+11]===0;)w++;if(w===G)continue;for(;c[(G-1)*P+11]===0;)G--}if(ze&&z&&L.length===0&&!$&&V!==17&&(X===0||X>yr||ft.get(X)?.tex)){const N=W||(W=mc(Ds(e)));let ee=!1;for(let oe=w;oe<G;oe++)if(dl(N,oe,z)){ee=!0;break}if(!ee){w=j;continue}}let fe=!1,pe=null,Fe=null,je=null;if(te<0){const N=F.get(te);N&&(pe=ht,Fe=Float32Array.from(Gt),je=Float32Array.from(xt),ht=N.bt,Gt.set(N.map),xt.set(N.uvc),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,ht||Me),gt++,fe=!0)}const Ue=()=>{fe&&(ht=pe,Gt.set(Fe),xt.set(je),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,ht||Me),gt++)};ne?(ut=Ki,Lt(Ki),n.uniform2f(Ff,l/s,f/s),n.uniform1f(kf,s),n.uniform1f(Df,f-Pu()),n.uniform1i(Lf,S_())):(de&&se&&(xe=$o(xe,Vl[xe],y)),ps(se?xe:nn));const $e=$?null:fo(X),pt=Z===0||X>Rl&&X<=ve,be=!$e||!$e.tex?null:pt?$e.tex:WR(ae[Z],X,$e);if(!$&&X>yr&&!be){X>ve&&(br=!0),Ue(),w=j;continue}if(!$&&X>0&&X<=yr&&!be&&(br=!0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,be||Me),!ne){let N;if(!$&&!pt&&X>0&&X<=Rl){const ee=ae[Z]&&ae[Z].texs?ae[Z].texs.get(X):null;ee&&ee.gamutP3!==void 0&&(N=ee.gamutP3)}tg($?Ye?1:0:T2(X,$e,N)),kp(be&&X>0&&X<=yr&&$e&&$e.mips?$e.mips:1)}$?(n.enable(n.BLEND),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),ki(w,G-w),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA)):X===0?uE(w,G,e):ki(w,G-w),Ue(),w=j}Hu.clear(),L.length>0&&(et=g,ze=m,le[0]=h,le[1]=_,le[2]=v,le[3]=b,n.bindFramebuffer(n.FRAMEBUFFER,et)),(a||L.length>0)&&n.disable(n.SCISSOR_TEST),ze=!1}finally{Uu=d}}const Se=new Map,Rl=8388608,Al=e=>e.kind===1||e.kind===6;function js(e){e.inPicture&&!K&&he(e.wid,()=>{$t=fn=-1,dt=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&Sr(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function Pc(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!K&&!e.doc.hidden&&he(e.wid,()=>Xp(e.wid)))}function P0(){for(const e of Se.values())if(e.wid===Z&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function My(e){const t=e.el,r=t.videoWidth,i=t.videoHeight;if(t.readyState<2||!r||!i||t.error||e.doc.hidden||e.videoDenied)return!1;const a=mt();if((a?e.wgpuView:e.tex&&e.context===n&&e.glGen===sn)&&!e.videoDirty)return e.videoValid;try{if(a){if(!H2(e,t))return!1}else{if(!n||n.isContextLost()||r>aa||i>aa||(n.activeTexture(n.TEXTURE1),(!e.tex||e.context!==n||e.glGen!==sn)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=n,e.glGen=sn,e.tex=ug(),!e.tex)))return!1;n.bindTexture(n.TEXTURE_2D,e.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.gamutP3=n.unpackColorSpace==="display-p3"?1:0}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return Ta++,!0}function ib(e,t){if(!Se.size)return t();qr=Q.width,Kr=Q.height,In=me;const r=Ds(e),i=[],a=c;for(const o of Se.values())Al(o)&&o.wid===Z&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],f=l*P,s=Se.get(a[f+20]-Rl);if(!s||!Al(s)||s.wid!==Z||s.clip.style.display==="none")continue;const u=Math.max(0,a[f],a[f+16]),d=Math.max(0,a[f+1],a[f+17]),p=Math.min(qr/me,a[f]+a[f+2],a[f+18]),g=Math.min(Kr/me,a[f+1]+a[f+3],a[f+19]);if(!(p<=u||g<=d))for(const[m,h]of r.tidAt){if(h[0]<=l||r.kind[h[0]]!==5&&r.kind[h[0]]!==6)continue;const _=p1(r,m,e,me,null);if(!_||p<=_[0]||u>=_[2]||g<=_[1]||d>=_[3])continue;const v=s.videoRect,b=!!s.inPicture;s.sampled=!0,s.videoRect=[u,d,p-u,g-d],s.inPicture=s.videoValid=My(s),b!==s.inPicture&&($t=fn=-1,s.inPicture||Ta++),or&&!dt&&(b!==s.inPicture||s.inPicture&&s.videoDirty)&&(Yt.push(s.videoRect),v&&Br&&Yt.push(v)),s.videoDirty=s.doc.hidden,s.inPicture&&i.push(l);break}}for(const o of Se.values())if(!(o.wid!==Z||!o.videoRect||o.sampled)){if(o.inPicture&&($t=fn=-1,Ta++),o.inPicture&&or&&!dt){const[l,f,s,u]=o.videoRect;Yt.push(o.videoRect),Br&&Yt.push([l+sl/me,f+fl/me,s,u])}o.videoRect=null,o.inPicture=!1}if(!i.length)return t();for(const o of i)r.kind[o]=a[o*P+5]=4;try{return t()}finally{for(const o of i)a[o*P+5]=9,r.f32===a&&(r.kind[o]=9)}}function ab(e,t,r){t.frameGen=0,t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null,t.frameStamp=null;const i=(o,l)=>{if(o!==t.frameGen)return;if(t.frameRequest=null,t.frameRaf=null,K||!Se.has(e)){t.frameGoing=!1;return}const f=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;f!==t.frameStamp&&(t.frameStamp=f,Pc(t),ky(e,t)),Qt(e),!K&&!r.paused&&!r.ended&&Se.has(e)?a():t.frameGoing=!1},a=()=>{if(K){t.frameGoing=!1;return}const o=t.frameGen;r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback((l,f)=>i(o,f)):t.frameRaf=requestAnimationFrame(()=>i(o))};r.addEventListener("playing",()=>{!K&&!t.frameGoing&&(t.frameGoing=!0,a())})}function ob(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=e.frameStamp=null,e.frameGoing=!1,e.frameGen++}const Sy=-5,Cc=-6;function lb(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function Fy(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?Sy:Cc}const $s=(e,t,r)=>!K&&Se.get(e)===t&&t.camGen===r;function C0(e){const t=e.stream;e.stream=null,e.lumaAsk=e.luma=null,lb(t),ob(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,js(e)}function sb(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&he(e.wid||0,()=>x.viewPlace(e.id,...e.placed))}function Uc(e,t,r){C0(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,ya(e,t,-1),Qt(e)}function ky(e,t){const r=t.lumaAsk,i=t.el;if(!r||!t.stream||!$s(e,t,r.gen)||!(i.readyState>=2))return;const a=i.videoWidth|0,o=i.videoHeight|0;if(a<=0||o<=0)return;const l=r.max>0?Math.min(1,r.max/Math.max(a,o)):1,f=Math.max(1,Math.round(a*l)),s=Math.max(1,Math.round(o*l));try{const u=t.lumaCanvas||(t.lumaCanvas=document.createElement("canvas"));u.width!==f&&(u.width=f),u.height!==s&&(u.height=s);const d=u.getContext("2d",{willReadFrequently:!0});if(!d)return;d.drawImage(i,0,0,f,s);const p=d.getImageData(0,0,f,s).data,g=new Uint8Array(f*s);for(let m=0,h=0;m<g.length;m++,h+=4)g[m]=77*p[h]+150*p[h+1]+29*p[h+2]>>8;t.luma={data:g,w:f,h:s}}catch{return}t.lumaAsk=null,x.requestFrame()}function fb(e,t){const r=++t.camGen;C0(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,sb(t),Qt(e);const i=Cr.navigator||(typeof navigator<"u"?navigator:null),a=i?i.mediaDevices:null;if(Cr.isSecureContext===!1||!a||typeof a.getUserMedia!="function"){Uc(e,t,Cc);return}const o=l=>{try{return Promise.resolve(a.getUserMedia(l))}catch(f){return Promise.reject(f)}};o({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if($s(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return o({video:!0,audio:!1});throw l}).then(l=>{if(!$s(e,t,r)){lb(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{$s(e,t,r)&&t.stream===l&&Uc(e,t,Cc)})}catch{}let f;try{f=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{f=void 0}t.mirrored=f==="user"?!0:f==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,sb(t),t.el.srcObject=l;const s=()=>{$s(e,t,r)&&t.stream===l&&Uc(e,t,Cc)};let u;try{u=t.el.play?.()}catch{s();return}u&&typeof u.catch=="function"&&u.catch(s),Qt(e)},l=>{$s(e,t,r)&&Uc(e,t,Fy(l))})}let cb=0,Dy=0,Ii=null;function oh(){if(!Ii){Ii=Ie.createElement("div"),Ii.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",Ie.body.insertBefore(Ii,Ie.body.firstChild);const e=Q||Ie.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return Ii}const Ly=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),Py='<script>(function(P,S){"use strict";var s=P.postMessage.bind(P);window.invarHost={post:function(t){s({invarSaid:typeof t==="string"?t:S(t)},"*")}};addEventListener("message",function(e){if(e.source===P&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)})})(parent,String);<\/script>',lh=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},ub=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of Se.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,lh(t),x.requestFrame())};window.addEventListener("message",ub);const U0=e=>`${x.siteName||"mbui"}-preview-${e}`,Cy=e=>e.startsWith(U0("")),sh=(e,t)=>{e.said.push(JSON.stringify(t)),x.requestFrame()},N0=(e,t)=>{e.bridged!==!1&&sh(e,{said:JSON.stringify(t)})},Uy=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},Ny=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),Iy=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),sh(e,{gone:t.id})):t.type==="socket"?N0(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?N0(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?N0(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&N0(e,{p:"sendBinary",sid:t.sid,b64:Uy(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),sh(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},Ml=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},I0=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:U0("nav"),action:t,path:r},e.origin)},db=e=>{if(!(typeof e.data?.type!="string"||!Cy(e.data.type)))for(const t of Se.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(U0("").length);if(r==="ready"&&!t.port){const{port1:i,port2:a}=new MessageChannel;t.port=i,i.onmessage=o=>Iy(t,o.data),e.source.postMessage({type:U0("port"),streams:!0},t.origin,[a])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},x.requestFrame())}};window.addEventListener("message",db);let Ea=null,ii=[];const By=e=>e.kind===3&&e.seen&&e.touch!=="through",fh=()=>{if(!Q||!xf)return;const e=[...Se.values()].filter(r=>(r.wid||0)===Z&&By(r));Q.style.pointerEvents=e.length?"none":"",e.length&&!Ea&&(Ea=Ie.createElement("div"),Ea.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",Ie.body.insertBefore(Ea,oh()),xf(Ea));const t=e.flatMap(r=>r.covers);for(;ii.length>t.length;)ii.pop().remove();t.forEach(([r,i,a,o],l)=>{ii[l]||(ii[l]=Ie.createElement("div"),ii[l].style.cssText="position:fixed;z-index:2;touch-action:none",Ie.body.appendChild(ii[l]),xf(ii[l])),Object.assign(ii[l].style,{left:r+"px",top:i+"px",width:a-r+"px",height:o-i+"px"})})},B0=e=>{(e===0||Co(e))&&he(e,fh)};x.viewSiteNext=e=>{const t=Se.get(e);return t&&t.said&&t.said.length?t.said.shift():""},x.viewSiteBody=(e,t)=>{const r=Se.get(e),i=r&&r.bodies&&r.bodies.get(t);return i&&r.bodies.delete(t),i||new Uint8Array(0)},x.viewSiteHead=(e,t,r,i)=>{const a=Se.get(e);!a||a.kind!==3||Ml(a,{id:t,head:{status:r,headers:JSON.parse(i)}})},x.viewSiteChunk=(e,t,r)=>{const i=Se.get(e);if(!i||i.kind!==3)return;const a=new Uint8Array(r);Ml(i,{id:t,chunk:a},[a.buffer])},x.viewSiteEnd=(e,t,r)=>{const i=Se.get(e);!i||i.kind!==3||Ml(i,r?{id:t,error:r}:{id:t,end:!0})},x.viewSiteState=e=>{const t=Se.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},x.viewSiteLoad=(e,t)=>{const r=Se.get(e);r&&r.kind===3&&I0(r,"go",t)},x.viewTell=(e,t,r)=>{const i=Se.get(e);if(i&&t===5){i.clip.style.zIndex=String(++cb);return}if(i&&i.kind===3){if(t===2)i.touch=r.split(" ")[0],i.el.style.pointerEvents=i.touch==="through"?"none":"auto",B0(i.wid||0);else if(t===4){const a=r?r.split(" ").map(Number):[];i.covers=[];for(let o=0;o+3<a.length;o+=4)i.covers.push(a.slice(o,o+4));B0(i.wid||0)}else if(t===7){const[a,o,l,f,s]=JSON.parse(r);if(o==="open")Ml(i,{type:"socket-open",sid:a,protocol:l});else if(o==="text")Ml(i,{type:"socket-message",sid:a,text:l});else if(o==="binary"){const u=Ny(l);Ml(i,{type:"socket-message",sid:a,binary:u},[u.buffer])}else o==="close"&&Ml(i,{type:"socket-close",sid:a,code:l,reason:f,failed:s})}return}!i||i.kind!==2||t===1&&(i.scripts.push(r),lh(i))};const ya=(e,t,r)=>{t.ready||!Se.has(e)||(t.ready=!0,He(Jg,e,r))};x.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==4&&e!==6&&e!==7&&!(e===3&&x.siteFrame))return 0;if(e===7){const s=t.indexOf(`
`),u=s<0?"":t.slice(0,s);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(u)?null:JSON.parse(u)}catch{d=null}if(d===null||typeof d!="object"||Array.isArray(d)||!Object.keys(d).every(p=>p==="media_needs_tap")||"media_needs_tap"in d&&typeof d.media_needs_tap!="boolean")return 0;t=t.slice(s+1),e=2}if(e===6&&t!=="front"&&t!=="back")return 0;let r=null;if(e===4){const s=Number(t);if(!Number.isInteger(s)||s<=0||(r=tt.get(s),!r||r.closed||r.layerView))return 0}let i=!0;if(e===3&&t.indexOf(`
`)>=0){const s=t.indexOf(`
`),u=t.slice(s+1);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(u)?null:JSON.parse(u)}catch{d=null}const p=d!==null&&typeof d=="object"&&!Array.isArray(d)&&Object.keys(d).every(g=>g==="media_ask"||g==="bridged")&&(!("media_ask"in d)||typeof d.media_ask=="boolean")&&(!("bridged"in d)||typeof d.bridged=="boolean");if(p&&d.bridged===!1&&(i=!1),t=t.slice(0,s),!p||/[\r\u0000]/.test(t))return 0}const a=++Dy,o=s=>(Ie||document).createElement(s),l=o("div");l.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===4||e===6?"#000":"#fff");const f={kind:e,clip:l,wid:Z,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(Ly(f),e===1){const s=o("video");s.playsInline=!0;for(const u of["loadeddata","seeked","emptied","error","resize"])s.addEventListener(u,()=>Pc(f));s.style.cssText="position:absolute;object-fit:fill",s.addEventListener("loadedmetadata",()=>{f.state=1,f.info[0]=s.duration*1e3,f.info[3]=s.videoWidth,f.info[4]=s.videoHeight,Qt(a)}),s.addEventListener("loadeddata",()=>{f.info[6]=1,ya(a,f,1),Qt(a)}),s.addEventListener("error",()=>{f.state<0||(f.state=s.error?.code===4||s.error?.code===3?-4:-1,ya(a,f,-1),Qt(a))});for(const u of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])s.addEventListener(u,()=>Qt(a));s.addEventListener("seeked",()=>{if(f.pendingSeek!==null){const u=f.pendingSeek;f.pendingSeek=null;const d=Math.max(0,u.ms/1e3);u.near&&typeof s.fastSeek=="function"?s.fastSeek(d):s.currentTime=d}Qt(a)}),ab(a,f,s),f.el=s,f.type=t,f.scrubbing=!1,f.pendingSeek=null,f.ask=u=>{const d={id:++f.nextRead,offset:u,length:4194304};f.reads.push(d),f.waiting.set(d.id,d),f.ready||He(Jg,a,0),x.requestFrame()},f.ask(0)}else if(e===4){const s=o("canvas");s.style.cssText="position:absolute;pointer-events:none",f.el=s,f.streamId=r.id,f.state=1,f.info[6]=1,f.ctx2d=null,f.gl2=null,f.gl2Res=null,f.wgpuCtx=null,f.wgpuDeviceGen=0,f.wgpuColorSpace=null,f.drawnGen=-1,f.pointerEl=null,f.pointerUrl=null,f.closed=!1,Mb(f,s),r.layerView=f,r.shown&&Zs(r,f)}else if(e===6){const s=o("video");s.muted=!0,s.playsInline=!0,s.autoplay=!0,s.setAttribute("muted",""),s.setAttribute("playsinline",""),s.style.cssText="position:absolute;object-fit:cover";for(const p of["loadeddata","emptied","resize"])s.addEventListener(p,()=>Pc(f));f.id=a,s.addEventListener("error",()=>{f.stream&&Se.get(a)===f&&Uc(a,f,Cc)});const u=()=>{!f.stream||!s.videoWidth||!s.videoHeight||(f.info[3]=s.videoWidth,f.info[4]=s.videoHeight,Qt(a))};s.addEventListener("loadedmetadata",u),s.addEventListener("resize",u);const d=()=>{!f.stream||s.error||f.state===1||!(s.readyState>=2)||!(s.videoWidth>0)||!(s.videoHeight>0)||(f.state=1,f.info[3]=s.videoWidth,f.info[4]=s.videoHeight,f.info[6]=1,ya(a,f,1),Qt(a))};s.addEventListener("loadeddata",d),s.addEventListener("playing",d),ab(a,f,s),f.el=s,f.front=t==="front",f.mirrored=f.front,f.camGen=0,f.stream=null}else if(e===3){const s=o("iframe");s.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const u=new URL(x.siteFrame,location.href);f.origin=u.origin,f.bridged=i,f.nonce=crypto.randomUUID(),f.said=[],f.bodies=new Map,f.covers=[],f.scale=1,f.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},u.searchParams.set("n",f.nonce),u.searchParams.set("path",t),s.src=u.href,s.addEventListener("load",()=>{f.state=1,f.info[6]=1,ya(a,f,1),Qt(a)}),s.addEventListener("error",()=>{f.state=-1,ya(a,f,-1),Qt(a)}),f.el=s}else{const s=o("iframe");s.setAttribute("sandbox","allow-scripts"),s.style.cssText="position:absolute;border:0;background:#fff",s.addEventListener("load",()=>{f.state=1,f.info[6]=1,ya(a,f,1),f.there=!0,lh(f),Qt(a)}),s.addEventListener("error",()=>{f.state=-1,ya(a,f,-1),Qt(a)}),f.said=[],f.scripts=[],f.there=!1,s.srcdoc=Py+t,f.info[5]=new TextEncoder().encode(t).length,f.el=s}return l.appendChild(f.el),l.style.zIndex=String(++cb),f.layer=oh(),f.doc=Ie,f.layer.appendChild(l),Se.set(a,f),e===4&&H0(r),e===6&&fb(a,f),a},x.viewPlace=(e,t,r,i,a,o,l,f,s,u,d=0,p=0,g=0,m=0)=>{const h=Se.get(e);if(!h)return;const _=oh();if(h.layer!==_){const R=h.wid||0;if(Al(h)&&js(h),h.wid=Z,h.layer=_,h.doc!==Ie)if(h.doc=Ie,h.kind===3){h.port&&(h.port.close(),h.port=null);try{const M=new URL(h.el.src,location.href);M.searchParams.set("path",h.at&&h.at.path||"/"),h.el.src=M.href}catch{}}else h.kind===2&&(h.there=!1);_.appendChild(h.clip),R!==Z&&B0(R)}Al(h)&&!u&&h.inPicture&&Pc(h),Object.assign(h.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,f-o)+"px",height:Math.max(0,s-l)+"px",display:u?"block":"none"});const v=Math.max(0,Math.min(i,a)/2),b=1.5/(me||1),w=R=>{const M=Math.min(Math.abs(R),v);if(!(M>0))return 0;const F=R<0?0:Math.min(Math.max((v-M)/(.25*M),0),1),S=2+.8284271247461903*F,k=Math.min(M*(1+.25*F),v),C=(Math.SQRT2*k*(1-2**(-1/S))*.995-b)/(Math.SQRT2-1);return Math.max(0,Math.min(C,M*(1-1.5*Math.sqrt(b/M))))},y=[d,p,g,m].map(w),E=y.some(R=>R>0);h.kind===6&&h.mirrored&&y.splice(0,4,y[1],y[0],y[3],y[2]);const A=h.scale||1;if(Object.assign(h.el.style,{left:t-o+"px",top:r-l+"px",width:i/A+"px",height:a/A+"px",borderRadius:E?y.map(R=>R/A+"px").join(" "):"",overflow:E?"hidden":""}),(h.kind===3||h.kind===4||h.kind===6)&&(h.placed=[t,r,i,a,o,l,f,s,u,d,p,g,m]),h.kind===4){const R=tt.get(h.streamId);if(H0(R),R&&R.shown&&u&&i>0&&a>0){const M=Sb(h),F=Math.max(1,Math.round(i*M.dpr)),S=Math.max(1,Math.round(a*M.dpr));(!h.ctx2d&&(h.el.width!==F||h.el.height!==S)||h.drawnGen!==R.shownGen)&&Bc(R,h)}}if(h.kind===3&&(h.el.style.transform=A===1?"":`scale(${A})`,h.seen=u&&f>o&&s>l?[o,l,f,s]:null,fh()),u&&x.log&&x.env("INVAR_DRAW_LOG")==="1"){const R=me||1,M=h.el.getBoundingClientRect(),F=h.clip.getBoundingClientRect(),S=Q||(Ie||document).querySelector("canvas"),k=S?S.getBoundingClientRect():{left:0,top:0},C=I=>I.toFixed(4),H=(Cr.getComputedStyle?Cr:window).getComputedStyle(h.el),L=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(I=>parseFloat(H[I])||0);x.log(`VIEWAT ${e} ${C((M.left-k.left)*R)} ${C((M.top-k.top)*R)} ${C(M.width*R)} ${C(M.height*R)} ${C((F.left-k.left)*R)} ${C((F.top-k.top)*R)} ${C((F.right-k.left)*R)} ${C((F.bottom-k.top)*R)} ${C(Math.max(...L)*R)} ${L.map(I=>C(I*R)).join(" ")}`)}},x.viewClose=e=>{const t=Ju(Se,Rl,e);if(t){if(O0(t),t.kind===1&&(ob(t),js(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===4){t.closed=!0;const r=tt.get(t.streamId);if(r&&(Bi.delete(r),r.layerView===t&&(r.layerView=null)),t.pointerEl&&(t.pointerEl.remove(),t.pointerEl=null),t.pointerUrl=null,t.wgpuCtx){try{t.wgpuCtx.unconfigure()}catch{}t.wgpuCtx=null}K0(t),t.ctx2d=null}t.kind===6&&(t.camGen++,C0(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),B0(t.wid||0)}},x.viewControl=(e,t,r)=>{const i=Se.get(e);if(i&&i.kind===3){t===5?I0(i,"back"):t===6?I0(i,"forward"):t===7?I0(i,"reload"):t===8&&r>0&&r!==i.scale&&(i.scale=r,i.placed&&x.viewPlace(e,...i.placed));return}if(i&&i.kind===6){if(t===30){const o=r>0;o!==i.front&&(i.front=o,fb(e,i));return}if(t===31){i.luma=null,i.lumaAsk=i.state<0?null:{max:r>0?Math.min(2147483647,Math.max(1,Math.floor(r))):0,gen:i.camGen};return}if(t!==21&&t!==22&&t!==23)return}else if(!i||i.kind!==1)return;const a=(o,l)=>{const f=Math.max(0,o/1e3);l&&typeof i.el.fastSeek=="function"?i.el.fastSeek(f):i.el.currentTime=f};if(t===1)i.pendingSeek=null,i.el.play().catch(()=>{});else if(t===2)i.pendingSeek=null,i.el.pause();else if(t===9){if(i.scrubbing=r>0,!i.scrubbing&&i.pendingSeek!==null&&!i.el.seeking){const o=i.pendingSeek;i.pendingSeek=null,a(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;i.scrubbing&&i.el.seeking?i.pendingSeek={ms:r,near:o}:(i.pendingSeek=null,a(r,o))}else t===4?i.el.playbackRate=r:t===10?i.el.volume=Math.max(0,Math.min(1,r)):t===21?(O0(i),pb(e,i,hb(i))):t===22?Oy(e,i,r):t===23&&O0(i)};function pb(e,t,r){t.still=r&&r.length?r:null,t.grab=t.still?"2":"-1";const i=t.grabGen,a=t.still?1:-1;queueMicrotask(()=>{!K&&we&&Se.get(e)===t&&t.grabGen===i&&we(Uv,e,a)})}function O0(e){e.grabGen=(e.grabGen||0)+1,e.grab=void 0,e.still=null}function Oy(e,t,r){O0(t);const i=t.grabGen,a=l=>{!K&&Se.get(e)===t&&t.grabGen===i&&pb(e,t,l)},o=()=>a(null);try{const l=mb(t,r);if(!l){o();return}l.toBlob(f=>{f?f.arrayBuffer().then(s=>a(new Uint8Array(s))).catch(o):o()},"image/jpeg",.9)}catch{o()}}x.viewText=(e,t)=>{const r=Se.get(e);if(!r||t!==2||r.grab===void 0)return"";const i=r.grab;return r.grab=void 0,i},x.viewStill=e=>{const t=Se.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return hb(t)},x.viewLuma=e=>{const t=Se.get(e),r=t&&t.luma||null;return r&&(t.luma=null),r};function mb(e,t){if(!e||!e.el||typeof document>"u")return null;const r=e.el,i=(r.tagName||"").toUpperCase();if(i!=="VIDEO"&&i!=="CANVAS"||i==="VIDEO"&&typeof r.readyState=="number"&&r.readyState<2)return null;const a=i==="VIDEO"?r.videoWidth|0:r.width|0,o=i==="VIDEO"?r.videoHeight|0:r.height|0;if(a<=0||o<=0)return null;const l=t>0?Math.min(1,t/Math.max(a,o)):1,f=Math.max(1,Math.round(a*l)),s=Math.max(1,Math.round(o*l)),u=document.createElement("canvas");u.width=f,u.height=s;const d=u.getContext("2d");return d?(e.kind===6&&e.mirrored&&(d.translate(f,0),d.scale(-1,1)),d.drawImage(r,0,0,f,s),u):null}function hb(e){try{const t=mb(e,0);if(!t)return new Uint8Array(0);const r=t.toDataURL("image/png"),i=r.indexOf(",");if(i<0)return new Uint8Array(0);const a=atob(r.slice(i+1)),o=new Uint8Array(a.length);for(let l=0;l<a.length;l++)o[l]=a.charCodeAt(l);return o}catch{return new Uint8Array(0)}}x.viewInfo=(e,t)=>{const r=Se.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const i=r.el.buffered,a=r.el.currentTime;r.info[8]=0;for(let o=0;o<i.length;o++)i.start(o)<=a+.001&&(r.info[8]=Math.max(r.info[8],i.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let i=0;i<10;i++)t[i]=r.info[i]||0;return r.state};const ch=new Float64Array(10);function Qt(e){const t=Se.get(e);if(!t)return;const r=x.viewInfo(e,ch);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((i,a)=>i===ch[a])||(t.stoodState=r,t.stoodSaid=Array.from(ch),He(Ov,e,0))}x.viewReadNext=(e,t)=>{const r=Se.get(e),i=r&&r.reads.shift();return i?(t[0]=i.offset,t[1]=i.length,i.id):0},x.viewReadAnswer=(e,t,r,i,a)=>{const o=Se.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!a||i===-2)&&o.waiting.delete(t),i===-2){o.state=-1,ya(e,o,-1),Qt(e);return}const f=new Uint8Array(r);if(o.parts.push(f),o.have+=f.length,l.got=(l.got||0)+f.length,o.info[5]=o.have,Qt(e),i>=0&&(o.total=i),!a){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const ft=new Map;let uh=0;function Gy(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),i=r.getUint32(8,!0),a=r.getUint32(12,!0);return i<=0||a<=0||i>16384||a>16384||i*a*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:i,h:a,pixels:new Uint8Array(t.buffer,t.byteOffset+16,i*a*4)}}function gb(e,t,r,i,a,o,l,f){const s=t*r,u=s*2;for(let d=l;d<f;d++){const p=d*r,g=(d+1)*r,m=Math.floor(p/o),h=Math.floor((g-1)/o),_=d*a*4;for(let v=0;v<a;v++){const b=v*t,w=(v+1)*t,y=Math.floor(b/a),E=Math.floor((w-1)/a),A=y===E?t:(y+1)*a-b,R=y===E?0:w-E*a;let M=0,F=0,S=0,k=0;for(let q=m;q<=h;q++){const z=q*o>p?q*o:p,X=((q+1)*o<g?(q+1)*o:g)-z,V=q*t*4,$=V+y*4;let se=e[$]*A,ne=e[$+1]*A,de=e[$+2]*A,_e=e[$+3]*A;if(y+1<E){let xe=0,te=0,G=0,j=0;for(let fe=y+1;fe<E;fe++){const pe=V+fe*4;xe+=e[pe],te+=e[pe+1],G+=e[pe+2],j+=e[pe+3]}se+=xe*a,ne+=te*a,de+=G*a,_e+=j*a}if(E>y){const xe=V+E*4;se+=e[xe]*R,ne+=e[xe+1]*R,de+=e[xe+2]*R,_e+=e[xe+3]*R}M+=se*X,F+=ne*X,S+=de*X,k+=_e*X}let C=Math.floor((k*2+s)/u);C>255&&(C=255);let H=Math.floor((M*2+s)/u),L=Math.floor((F*2+s)/u),I=Math.floor((S*2+s)/u);H>C&&(H=C),L>C&&(L=C),I>C&&(I=C);const B=_+v*4;i[B]=H,i[B+1]=L,i[B+2]=I,i[B+3]=C}}}function nA(e,t,r,i,a){const o=new Uint8Array(i*a*4);if(i<=t&&a<=r)return gb(e,t,r,o,i,a,0,a),o;const l=t/i,f=r/a;for(let s=0;s<a;s++){const u=(s+.5)*f-.5,d=u<0?0:u>=r?r-1:Math.floor(u),p=d+1<r?d+1:r-1,g=u<0||u>=r-1?0:u-d,m=1-g,h=d*t*4,_=p*t*4,v=s*i*4;for(let b=0;b<i;b++){const w=(b+.5)*l-.5,y=w<0?0:w>=t?t-1:Math.floor(w),E=y+1<t?y+1:t-1,A=w<0||w>=t-1?0:w-y,R=1-A,M=h+y*4,F=h+E*4,S=_+y*4,k=_+E*4,C=R*m,H=A*m,L=R*g,I=A*g;let B=Math.round(e[M+3]*C+e[F+3]*H+e[S+3]*L+e[k+3]*I);B<0?B=0:B>255&&(B=255);const q=v+b*4;for(let z=0;z<3;z++){let W=Math.round(e[M+z]*C+e[F+z]*H+e[S+z]*L+e[k+z]*I);W<0?W=0:W>B&&(W=B),o[q+z]=W}o[q+3]=B}}return o}async function dh(e,t,r,i,a,o){const l=new Uint8Array(i*a*4),f=262144,s=Math.max(1,Math.ceil(r/a)),u=Math.max(1,t*s);if(u<=f){const h=Math.max(1,Math.min(a,Math.floor(f/u)));for(let _=0;_<a;_+=h){if(await new Promise(v=>setTimeout(v,0)),!o())return null;gb(e,t,r,l,i,a,_,Math.min(a,_+h))}return l}const d=t*r,p=d*2,g=Math.max(1,Math.floor(f/Math.max(1,t))),m=new Float64Array(i*4);for(let h=0;h<a;h++){const _=h*r,v=(h+1)*r,b=Math.floor(_/a),w=Math.floor((v-1)/a);m.fill(0);for(let E=b;E<=w;E+=g){if(await new Promise(R=>setTimeout(R,0)),!o())return null;const A=Math.min(w,E+g-1);for(let R=E;R<=A;R++){const M=R*a>_?R*a:_,S=((R+1)*a<v?(R+1)*a:v)-M,k=R*t*4;for(let C=0;C<i;C++){const H=C*t,L=(C+1)*t,I=Math.floor(H/i),B=Math.floor((L-1)/i),q=I===B?t:(I+1)*i-H,z=I===B?0:L-B*i,W=k+I*4;let X=e[W]*q,V=e[W+1]*q,$=e[W+2]*q,se=e[W+3]*q;if(I+1<B){let de=0,_e=0,xe=0,te=0;for(let G=I+1;G<B;G++){const j=k+G*4;de+=e[j],_e+=e[j+1],xe+=e[j+2],te+=e[j+3]}X+=de*i,V+=_e*i,$+=xe*i,se+=te*i}if(B>I){const de=k+B*4;X+=e[de]*z,V+=e[de+1]*z,$+=e[de+2]*z,se+=e[de+3]*z}const ne=C*4;m[ne]+=X*S,m[ne+1]+=V*S,m[ne+2]+=$*S,m[ne+3]+=se*S}}}const y=h*i*4;for(let E=0;E<i;E++){const A=E*4;let R=Math.floor((m[A+3]*2+d)/p);R>255&&(R=255);let M=Math.floor((m[A]*2+d)/p),F=Math.floor((m[A+1]*2+d)/p),S=Math.floor((m[A+2]*2+d)/p);M>R&&(M=R),F>R&&(F=R),S>R&&(S=R);const k=y+E*4;l[k]=M,l[k+1]=F,l[k+2]=S,l[k+3]=R}}return l}function Qs(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function bt(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;let r=!1;for(let i=0;i<8;i++){const a=e.getError();if(typeof a!="number"||a===t)break;a===1285&&(r=!0)}return r}function Nc(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}function _b(e){if(!e||typeof e.getError!="function")return{any:!1,oomOnly:!1};const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=typeof e.OUT_OF_MEMORY=="number"?e.OUT_OF_MEMORY:1285;let i=!1,a=!0;for(let o=0;o<8;o++){const l=e.getError();if(typeof l!="number"||l===t)break;i=!0,l!==r&&(a=!1)}return{any:i,oomOnly:i&&a}}const Xy=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function zy(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return Xy.some(r=>r.test(t))}async function Wy(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),i=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(i){const o=parseFloat(i[3]),l=parseFloat(i[4]);if(o>0&&l>0)return[o,l]}const a=t>0?Math.min(t,300):300;return[a,a]}async function xb(e,t){const r=await zy(e),i=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,a=URL.createObjectURL(i);try{const o=new Image;if(o.decoding="async",await new Promise((m,h)=>{o.onload=m,o.onerror=()=>h(new Error("image did not load")),o.src=a}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,f=o.naturalHeight||o.height||0;if(!(l>0&&f>0)){if(!r)throw new Error("image has no size");[l,f]=await Wy(i,t)}const s=t>0?Math.min(1,t/Math.max(l,f)):1,u=Math.max(1,Math.round(l*s)),d=Math.max(1,Math.round(f*s)),p=document.createElement("canvas");return p.width=u,p.height=d,p.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(p),ow:Math.round(l),oh:Math.round(f),blob:i}}finally{URL.revokeObjectURL(a)}}async function G0(e,t,r){const i=ft.get(e),a=ArrayBuffer.isView(t);if(a){const o=Gy(t);if(o!==null){const l=i.gen=(i.gen||0)+1,f=()=>ft.get(e)===i&&i.gen===l;if(await Promise.resolve(),!f())return;if(!o.ok){i.state=-1,He(at,e,-1),x.requestFrame();return}i.bytes=t,i.blob=null,i.maxPx=r,i.lostRecoverable=!1;try{if(J==="pending"&&(await x.ready,!f()||K))return;if(J==="none"){i.state=-1,He(at,e,-1),x.requestFrame();return}if(J==="webgpu"){if(!mt()){i.state=0,i.lostRecoverable=!0;return}const _=Ee.device.limits&&Ee.device.limits.maxTextureDimension2D||4096,v=r>0?Math.min(r,_):_;let b=o.w,w=o.h,y=o.pixels;if(Math.max(b,w)>v){const R=v/Math.max(b,w);if(b=Math.max(1,Math.min(v,Math.round(o.w*R))),w=Math.max(1,Math.min(v,Math.round(o.h*R))),y=await dh(o.pixels,o.w,o.h,b,w,f),y===null||!f())return;if(!mt()){i.state=0,i.lostRecoverable=!0;return}}const E=y!==o.pixels;if(E){const R=lg(i,y.byteLength);if(R==="fallback")return;if(R==="fail"){i.state=-1,He(at,e,-1),x.requestFrame();return}}const A=K2(b,w,y);if(A?Object.assign(i,{state:1,tex:null,wgpuTex:A.tex,wgpuView:A.view,w:b,h:w,ow:o.w,oh:o.h,mips:A.mips,gamutP3:0,cpuPixels:y,cpuPixelsOwned:E,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(E&&(tr=Math.max(0,tr-y.byteLength)),i.state=-1),!f())return;He(at,e,i.state),x.requestFrame();return}let s=Dn();if(!s||s.isContextLost&&s.isContextLost()){i.state=-1,i.lostRecoverable=!0,He(at,e,-1),x.requestFrame();return}const u=Qs(s),d=r>0?Math.min(r,u):u;let p=o.w,g=o.h,m=o.pixels;if(Math.max(p,g)>d){const _=d/Math.max(p,g);if(p=Math.max(1,Math.min(d,Math.round(o.w*_))),g=Math.max(1,Math.min(d,Math.round(o.h*_))),m=await dh(o.pixels,o.w,o.h,p,g,f),m===null||!f())return;if(s=Dn(),!s||s.isContextLost&&s.isContextLost()){i.state=0,i.lostRecoverable=!0;return}}bt(s);const h=s.createTexture();if(h){if(s.bindTexture(s.TEXTURE_2D,h),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,p,g,0,s.RGBA,s.UNSIGNED_BYTE,m),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.generateMipmap(s.TEXTURE_2D),!!(s.isContextLost&&s.isContextLost())){s.deleteTexture(h),i.state=0,i.lostRecoverable=!0;return}Nc(s)?(s.deleteTexture(h),i.state=-1):(Object.assign(i,{state:1,tex:h,w:p,h:g,ow:o.w,oh:o.h,mips:el(p,g),bytes:t,blob:null,maxPx:r,lostRecoverable:!1,gamutP3:0}),Uo(e))}else{if(s.isContextLost&&s.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}}catch{if(!f())return;const u=Dn();if(!u||u.isContextLost&&u.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}if(!f())return;He(at,e,i.state),x.requestFrame();return}}try{const o=a?new Blob([t]):t;let l,f,s,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:f,oh:s,blob:u}=await xb(o,r));else{let g=null;try{g=await createImageBitmap(o)}catch{g=null}if(g){l=g,f=l.width,s=l.height;const m=Math.max(f,s),h=m<=4096&&r>0&&m<=r*2?1:r>0?Math.min(1,r/m):1;if(h<1){const _=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(f*h)),resizeHeight:Math.max(1,Math.round(s*h)),resizeQuality:"high"});l.close(),l=_}}else({bmp:l,ow:f,oh:s,blob:u}=await xb(o,r))}if(!ft.has(e)||J==="pending"&&(await x.ready,!ft.has(e)||K))return l.close();if(J==="none"){l.close(),i.state=-1,He(at,e,-1),x.requestFrame();return}if(J==="webgpu"){if(!mt()){l.close(),i.state=0,i.lostRecoverable=!0;return}const g=l.width*l.height*4;i.blob=u,i.maxPx=r;const m=lg(i,g);if(m==="fallback"){l.close();return}if(m==="fail"){l.close(),i.state=-1,He(at,e,-1),x.requestFrame();return}const h=LR(l),_=h?FR(l):null;l.close(),!h||!_?(tr=Math.max(0,tr-g),h&&h.tex&&Sr(h.tex),i.state=-1):Object.assign(i,{state:1,tex:null,wgpuTex:h.tex,wgpuView:h.view,w:h.w,h:h.h,ow:f,oh:s,mips:h.mips,gamutP3:h.gamutP3?1:0,cpuPixels:_,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),He(at,e,i.state),x.requestFrame();return}const d=Dn(),p=d.createTexture();d.bindTexture(d.TEXTURE_2D,p),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(i,{state:1,tex:p,w:l.width,h:l.height,ow:f,oh:s,mips:el(l.width,l.height),gamutP3:d.unpackColorSpace==="display-p3"?1:0,blob:u,maxPx:r}),Uo(e),l.close()}catch{if(!ft.has(e))return;i.state=-1}He(at,e,i.state),x.requestFrame()}x.imageLoad=(e,t)=>{const r=++uh;return ft.set(r,{state:0}),fetch(e).then(i=>i.ok?i.blob():Promise.reject(i.status)).then(i=>G0(r,i,t)).catch(()=>{const i=ft.get(r);!i||i.state!==0||(i.state=-1,He(at,r,-1),x.requestFrame())}),r},x.imageLoadBytes=(e,t)=>{const r=++uh;return ft.set(r,{state:0}),G0(r,e,t),r},x.imageInfo=(e,t)=>{const r=ft.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},x.imagePixels=(e,t)=>{const r=ft.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const f=r.w*r.h*4;if(r.cpuPixels.length<f)return 0;for(let s=0;s<f;s++)t[s]=r.cpuPixels[s];return 1}if(!r.tex)return 0;const i=Dn();if(!i)return 0;const a=i.getParameter(i.FRAMEBUFFER_BINDING),o=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,o),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r.tex,0);let l=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;if(l){const f=new Uint8Array(r.w*r.h*4);i.readPixels(0,0,r.w,r.h,i.RGBA,i.UNSIGNED_BYTE,f);for(let s=0;s<f.length;s++)t[s]=f[s]}return i.bindFramebuffer(i.FRAMEBUFFER,a),i.deleteFramebuffer(o),l?1:0},x.imageFree=e=>{const t=Ju(ft,0,e);if(t&&(t.wgpuTex&&(Sr(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(tr=Math.max(0,tr-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=Dn();r&&r.deleteTexture(t.tex)}ss.delete(at+":"+e)};const ph=4096,Js=new Map;let qy=0;x.pdfProvider=null;function bb(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),f=ft.get(l.id);if(f&&f.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=Dn(),i=mt()?Ee.device.limits&&Ee.device.limits.maxTextureDimension2D||ph:r?Qs(r):ph,a=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(a,i,ph));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const f=ft.get(t.id);if(!f||f.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){f.state=-1,He(at,t.id,-1),x.requestFrame();return}if(J==="pending"){await x.ready;const m=ft.get(t.id);if(!m||m!==f||m.gen!==t.gen||e.closed||K)return}if(J==="none"){f.state=-1,He(at,t.id,-1),x.requestFrame();return}if(J==="webgpu"){if(!mt()){f.state=0,f.lostRecoverable=!0;return}const m=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),h=lg(f,m.byteLength);if(h==="fallback")return;if(h==="fail"){f.state=-1,He(at,t.id,-1),x.requestFrame();return}const _=K2(l.w,l.h,m);if(!_){tr=Math.max(0,tr-m.byteLength),f.state=-1,He(at,t.id,-1),x.requestFrame();return}const v=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),b=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(f,{state:1,tex:null,wgpuTex:_.tex,wgpuView:_.view,w:l.w,h:l.h,ow:v,oh:b,mips:_.mips,gamutP3:0,cpuPixels:m,cpuPixelsOwned:!0,lostRecoverable:!1}),He(at,t.id,1),x.requestFrame();return}const s=Dn();if(!s||s.isContextLost&&s.isContextLost()){f.state=0,f.lostRecoverable=!0;return}bt(s);const u=s.createTexture();if(!u){if(s.isContextLost&&s.isContextLost()){f.state=0,f.lostRecoverable=!0;return}f.state=-1,He(at,t.id,-1),x.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(s.bindTexture(s.TEXTURE_2D,u),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,l.w,l.h,0,s.RGBA,s.UNSIGNED_BYTE,d),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.generateMipmap(s.TEXTURE_2D),s.isContextLost&&s.isContextLost()){s.deleteTexture(u),f.state=0,f.lostRecoverable=!0;return}if(Nc(s)){s.deleteTexture(u),f.state=-1,He(at,t.id,-1),x.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),g=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(f,{state:1,tex:u,w:l.w,h:l.h,ow:p,oh:g,mips:el(l.w,l.h),gamutP3:0,lostRecoverable:!1}),Uo(t.id),He(at,t.id,1),x.requestFrame()},()=>{const l=ft.get(t.id);!l||l.gen!==t.gen||(l.state=-1,He(at,t.id,-1),x.requestFrame())}).finally(()=>{e.active=!1,bb(e)})}function mh(e,t){const r=Js.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,He(at,e,-1),x.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),bb(r)}x.pdfOpen=e=>{const t=x.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++qy,i=typeof AbortController=="function"?new AbortController:null,a={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:i,queue:[],active:!1};return Js.set(r,a),Promise.resolve().then(()=>t.open(e,i?{signal:i.signal}:void 0)).then(o=>{if(a.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){a.state=-1,a.pages=-1,He(wu,r,-1),x.requestFrame();return}a.handle=o.handle!==void 0?o.handle:r,a.pages=o.pages,a.sizes=o.sizes,a.state=1,He(wu,r,1),x.requestFrame()},()=>{a.closed||(a.state=-1,a.pages=-1,He(wu,r,-1),x.requestFrame())}),r},x.pdfPages=e=>{const t=Js.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},x.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const i=Js.get(e);!i||i.closed||i.state!==1||t<0||t>=i.pages||(r[0]=i.sizes[t*2]||0,r[1]=i.sizes[t*2+1]||0)},x.pdfPageLoad=(e,t,r)=>{const i=++uh,a={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return ft.set(i,a),mh(i,a),i},x.pdfClose=e=>{const t=Js.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const i of r){const a=ft.get(i.id);a&&a.gen===i.gen&&(a.state=-1,He(at,i.id,-1))}if(Js.delete(e),ss.delete(wu+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const yr=4194304,Ky=5e3,Hy=2e3,Vy=.95,Yy=60,jy=.04,$y=500,Qy=200,Jy=10,Zy=180,tt=new Map;let eT=0,Ta=0,Ra=0;const tT=1500;let X0=!1;const vb=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(X0=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,i=null;const a=()=>{r||(r=!0,i!==null&&(typeof clearTimeout=="function"&&clearTimeout(i),i=null),t())};typeof setTimeout=="function"&&(i=setTimeout(()=>{i=null,a()},tT));try{e.then(o=>{X0=!!(o&&o.supported),a()},()=>{a()})}catch{a()}})})();x.h264Here=()=>X0?1:0,x.streamLayers=()=>2;const Mn=e=>String(e),wb=3;let z0=!1,W0=!1;function ai(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),e.layerView&&!e.layerView.closed&&we?(z0&&(e.streamedFromRaf=!0),e.streamedPending||(e.streamedPending=!0,queueMicrotask(()=>{e.streamedPending=!1;const r=!!e.streamedFromRaf;if(e.streamedFromRaf=!1,!K&&!e.closed&&we){const i=W0;r&&(W0=!0);try{we(Bv,e.id,0)}finally{W0=i}}}))):x.requestFrame()}}function rT(e,t,r){const i=r-t/1e3;let a=r-e.lastArrivalMs>=Qy;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(i-o.offset)>$y&&(e.samples=[],e.lows=[],e.holdMs=0,a=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,f={time:r,offset:i,late:0};for(e.samples.push(f);e.lows.length&&e.lows[e.lows.length-1].offset>=i;)e.lows.pop();for(e.lows.push(f);e.samples[0].time<r-Ky;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const s=e.lows[0].offset;f.late=i-s;const u=[];for(let p=e.samples.length-1;p>=0&&e.samples[p].time>=r-Hy;p--)u.push(e.samples[p].late);u.sort((p,g)=>p-g);const d=Math.min(Yy,u[Math.floor(Vy*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*jy),e.lastArrivalMs=r,{base:s,immediate:a}}function hh(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function nT(e,t){let r=0;for(;r<e.paced.length&&hh(e,e.paced[r],t);)r++;return r}function Eb(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function iT(e,t,r,i,a){return e<=2?"idle":e>Jy||a>Zy?"overrun":e-t<=2?"idle":r<500||i<250?"backlog":"catchUp"}function yb(e,t,r=0){let i=nT(e,t);const a=iT(i,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(a==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),a!=="backlog"){do{const o=e.paced.shift();o.frame.close(),i--;const l=Eb(o,t);ai(e,l>0?`d ${Mn(o.ts)} ${l}`:`d ${Mn(o.ts)}`)}while(a==="overrun"&&i>2);i<=2&&(e.backlogSince=null),a==="catchUp"&&(e.lastCatchUp=t)}}function Tb(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h,gpuEpoch:t.gpuEpoch}),e.drawnThisFrame=!0;const i=Eb(t,r);ai(e,i>0?`f ${Mn(t.ts)} ${t.w} ${t.h} ${i}`:`f ${Mn(t.ts)} ${t.w} ${t.h}`)}function Rb(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>aT(e)))}function aT(e){if(e.paceRaf=0,e.closed)return;const t=z0;z0=!0;try{e.drawnThisFrame=!1;const r=performance.now();yb(e,r,1);let i=!1;e.paced.length&&hh(e,e.paced[0],r)&&(Tb(e,e.paced.shift(),r),i=!0),(i||e.paced.length)&&Rb(e)}finally{z0=t}}function oT(e,t){const r=performance.now(),i=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),yb(e,r),i&&e.paced.length&&hh(e,e.paced[0],r)&&Tb(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&Rb(e)}function lT(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function gh(e){const t=e.decodedSinceStart>0;if(Ic(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=wb){e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0;return}ai(e,"b")}function Ab(e){if(Ic(e),!e.config||e.closed||!X0||e.configBad)return!1;const t=++e.gen,r=Ra;let i=null;try{return i=new VideoDecoder({output:a=>{if(t!==e.gen||e.closed)return a.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const o=a.timestamp;for(;e.inside.length&&e.inside[0]<=o;)e.inside.shift();const l=e.arrivals.get(o),f=l&&l.length?l.shift():null;l&&l.length===0&&e.arrivals.delete(o);for(const u of e.arrivals.keys())if(u<o)e.arrivals.delete(u);else break;const s=performance.now();oT(e,{ts:o,frame:a,w:a.displayWidth,h:a.displayHeight,arrived:f?f.arrived:s,base:f?f.base:s-o/1e3,immediate:f?f.immediate:!1,gpuEpoch:f?f.gpuEpoch:r})},error:a=>{t!==e.gen||e.closed||(console.warn("stream "+e.id+": the H.264 decoder failed",a),gh(e))}}),i.configure(e.config),e.decoder=i,e.needKey=!0,!0}catch(a){if(i)try{i.close()}catch{}return console.warn("stream "+e.id+": no H.264 decoder",a),e.failStreak++,e.failStreak>=wb&&(e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0),!1}}function Ic(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&ai(e,"d "+Mn(t)),e.inside=[],lT(e),e.needKey=!0}x.streamOpen=()=>{const e=++eT;return tt.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,streamedPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,decoder:null,config:null,tex:null,shown:null,shownGen:0,shownEpoch:0,uploadedGen:0,layerView:null,closed:!1,pointerUrl:null,pointerW:0,pointerH:0,pointerHx:0,pointerHy:0,pointerX:0,pointerY:0,pointerShown:!1,jpegs:Promise.resolve()}),e},x.streamH264=(e,t,r,i)=>{const a=tt.get(e);if(!a)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let f="";for(let d=0;d<o.length;d++)f+=l(o[d]);const s=o.length>=4&&o[0]===1?`${r}x${i}:${f}`:null,u=s!==a.configKey;a.configKey=s,a.config=s?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:i,optimizeForLatency:!0}:null,u&&(a.failStreak=0,a.configBad=!1),!a.config||a.configBad?Ic(a):Ab(a)},x.streamFrame=(e,t,r,i)=>{const a=tt.get(e);if(!a)return;if(a.decoder&&a.decoder.state==="closed"&&gh(a),!a.decoder&&(!r||!a.config||a.configBad||!Ab(a))||a.needKey&&!r)return ai(a,"d "+Mn(i));a.needKey=!1;const o=performance.now(),l=rT(a,i,o),f={arrived:o,base:l.base,immediate:l.immediate,gpuEpoch:Ra},s=a.arrivals.get(i);s?s.push(f):a.arrivals.set(i,[f]);try{a.inside.push(i),a.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:i,data:new Uint8Array(t)}))}catch{const d=a.inside.lastIndexOf(i);d>=0&&a.inside.splice(d,1);const p=a.arrivals.get(i);if(p){const g=p.lastIndexOf(f);g>=0&&p.splice(g,1),p.length===0&&a.arrivals.delete(i)}ai(a,"d "+Mn(i)),gh(a);return}a.inside.length>=2&&ai(a,"d "+Mn(a.inside.shift()))},x.streamFlush=(e,t)=>{const r=tt.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||Ic(r))},x.streamJpeg=(e,t,r)=>{const i=tt.get(e);if(!i)return;const a=new Blob([new Uint8Array(t)],{type:"image/jpeg"});i.jpegs=i.jpegs.then(()=>{const o=Ra;return createImageBitmap(a).then(l=>{if(i.closed)return l.close();i.decoded.push({ts:r,frame:l,w:l.width,h:l.height,gpuEpoch:o}),ai(i,`f ${Mn(r)} ${l.width} ${l.height}`)},()=>ai(i,"d "+Mn(r)))})},x.streamNext=e=>{const t=tt.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};const sT=`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,fT=`#version 300 es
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
}`;function Mb(e,t){t.addEventListener("contextrestored",()=>{if(e.closed)return;e.ctx2d=null;const r=tt.get(e.streamId);r&&!r.closed&&r.layerView===e&&r.shown&&Zs(r,e)}),t.addEventListener("webglcontextlost",r=>{r&&typeof r.preventDefault=="function"&&r.preventDefault(),e.gl2Res=null}),t.addEventListener("webglcontextrestored",()=>{if(e.closed)return;e.gl2Res=null;const r=tt.get(e.streamId);r&&!r.closed&&r.layerView===e&&r.shown&&Zs(r,e)})}const cT=4,q0=new Set;function Sb(e){const t=e&&e.wid?e.wid:0;if(t===Z)return{dpr:Cr&&Cr.devicePixelRatio||me||1,gamutP3:!!Ye};const r=ae[t];return r&&!r.closed?{dpr:r.hostWin&&r.hostWin.devicePixelRatio||r.dpr||1,gamutP3:!!r.surfaceGamutP3}:{dpr:me||1,gamutP3:!!Ye}}function K0(e){if(e&&(q0.delete(e),!!e.gl2)){if(e.gl2Res){try{e.gl2Res.tex&&e.gl2.deleteTexture(e.gl2Res.tex),e.gl2Res.vao&&e.gl2.deleteVertexArray(e.gl2Res.vao),e.gl2Res.prog&&e.gl2.deleteProgram(e.gl2Res.prog)}catch{}e.gl2Res=null}try{const t=e.gl2.getExtension&&e.gl2.getExtension("WEBGL_lose_context");t&&t.loseContext()}catch{}e.gl2=null}}function _h(e){const t=e&&e.el,r=e&&e.doc||Ie;if(!t||!r||typeof r.createElement!="function")return!1;const i=r.createElement("canvas");return i.style.cssText=t.style.cssText,e.clip&&typeof e.clip.insertBefore=="function"&&e.clip.insertBefore(i,t),typeof t.remove=="function"&&t.remove(),e.el=i,e.ctx2d=null,e.drawnGen=-1,Mb(e,i),!0}function uT(e){if(!K)for(const t of Se.values()){if(t.kind!==4||t.closed||(t.wid||0)!==e||!t.placed||!t.placed[8])continue;const r=tt.get(t.streamId);r&&!r.closed&&r.shown&&(Bi.delete(r),Zs(r,t))}}function dT(e,t,r,i,a,o,l){if(!e||!e.shown||!t||t.closed||!t.el||t.ctx2d||t.wgpuCtx||t.gl2Failed||!(r>0&&i>0))return!1;try{if(!t.gl2){if(!q0.has(t)&&q0.size>=cT||(t.gl2=t.el.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1}),!t.gl2))return!1;q0.add(t)}const f=t.gl2;if(typeof f.isContextLost=="function"&&f.isContextLost())return t.gl2Res=null,!1;if(!t.gl2Res){const _=f.createShader(f.VERTEX_SHADER);f.shaderSource(_,sT),f.compileShader(_);const v=f.createShader(f.FRAGMENT_SHADER);f.shaderSource(v,fT),f.compileShader(v);const b=f.createProgram();if(f.attachShader(b,_),f.attachShader(b,v),f.linkProgram(b),f.deleteShader(_),f.deleteShader(v),!f.getProgramParameter(b,f.LINK_STATUS))return f.deleteProgram(b),K0(t),t.gl2Failed=!0,_h(t),!1;const w=f.createTexture();f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,w),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE);const y=f.createVertexArray(),E=f.getUniformLocation(b,"u_img"),A=f.getUniformLocation(b,"u_inv_dst"),R=f.getUniformLocation(b,"u_gamut");t.gl2Res={prog:b,tex:w,vao:y,uImg:E,uInvDst:A,uGamut:R,uploadedGen:-1,gamutP3:0,cs:null}}const s=Qs(f)||8192,u=Math.min(r|0,s),d=Math.min(i|0,s);t.el.width!==u&&(t.el.width=u),t.el.height!==d&&(t.el.height=d);const p=t.gl2Res,g=l?"display-p3":"srgb";if(p.cs!==g){let _=0;if(l&&"drawingBufferColorSpace"in f)try{f.drawingBufferColorSpace="display-p3",f.drawingBufferColorSpace==="display-p3"&&(_=1)}catch{}else if("drawingBufferColorSpace"in f)try{f.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in f)try{f.unpackColorSpace=_?"display-p3":"srgb"}catch{}p.cs=_?"display-p3":"srgb",p.uploadedGen=-1}f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,p.tex),p.uploadedGen!==e.shownGen&&(f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,1),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,f.RGBA,f.UNSIGNED_BYTE,e.shown),p.gamutP3=f.unpackColorSpace==="display-p3"?1:0,p.uploadedGen=e.shownGen);const m=p.cs==="display-p3"?1:0;let h=m;return p.gamutP3&&!m?h|=2:!p.gamutP3&&m&&(h|=4),f.viewport(0,0,u,d),f.useProgram(p.prog),f.bindVertexArray(p.vao),f.uniform1i(p.uImg,0),f.uniform2f(p.uInvDst,1/u,1/d),f.uniform1f(p.uGamut,h),f.drawArrays(f.TRIANGLES,0,3),t.info[3]=a,t.info[4]=o,t.drawnGen=e.shownGen,!0}catch(f){return x&&x.log&&x.log("invar glDrawStreamLayer error: "+(f&&f.message?f.message:String(f))),t.gl2Res||(K0(t),t.gl2Failed=!0,_h(t)),!1}}const Bi=new Set;let Oi=0;function xh(){if(Oi&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(Oi),Oi=0,K){Bi.clear();return}if(Bi.size===0)return;const e=[...Bi];Bi.clear();for(const t of e){if(t.closed)continue;const r=t.layerView&&!t.layerView.closed?t.layerView:null;r&&Zs(t,r)}!cn&&!Oi&&typeof requestAnimationFrame=="function"&&(Oi=requestAnimationFrame(xh))}function Bc(e,t){if(K)return;const r=typeof document>"u"||document.visibilityState==="visible";if(Xn||W0||Ze>=0||!r||typeof requestAnimationFrame!="function"){Bi.delete(e),Zs(e,t);return}Bi.add(e),!cn&&!Oi&&(Oi=requestAnimationFrame(xh))}function Zs(e,t){if(!e||!e.shown||!t||t.closed||!t.el)return!1;const r=e.shown,i=(r.displayWidth||r.codedWidth||r.videoWidth||r.width||0)|0,a=(r.displayHeight||r.codedHeight||r.videoHeight||r.height||0)|0;if(!(i>0&&a>0))return!1;const o=Sb(t),l=t.placed&&t.placed[2]>0?Math.max(1,Math.round(t.placed[2]*o.dpr)):i,f=t.placed&&t.placed[3]>0?Math.max(1,Math.round(t.placed[3]*o.dpr)):a;if(J==="webgpu"&&mt()&&We&&typeof We.wgpuDrawStreamLayer=="function"){if(We.wgpuDrawStreamLayer(e,t,l,f,o.gamutP3))return!0;if(t.wgpuCtx)return!1}if(!t.wgpuCtx&&!t.ctx2d&&!t.gl2Failed){if(dT(e,t,l,f,i,a,o.gamutP3))return!0;if(t.gl2)return!1}if(t.wgpuCtx||t.gl2)return!1;let s=!1;if(t.el.width!==i&&(t.el.width=i,s=!0),t.el.height!==a&&(t.el.height=a,s=!0),t.ctx2d)s&&(t.ctx2d.globalCompositeOperation="copy");else try{t.ctx2d=t.el.getContext("2d"),t.ctx2d&&(t.ctx2d.globalCompositeOperation="copy")}catch{t.ctx2d=null}if(!t.ctx2d)return!1;if(typeof t.ctx2d.isContextLost=="function"&&t.ctx2d.isContextLost())return t.ctx2d=null,!1;try{return t.ctx2d.drawImage(r,0,0,i,a),t.info[3]=i,t.info[4]=a,t.drawnGen=e.shownGen,!0}catch{return!1}}function Sl(e){return!!(e.layerView&&!e.layerView.closed&&e.layerView.clip&&e.layerView.clip.style.display!=="none")}const Fb=3;function Fl(e,t=!1){if(!e.shown)return;if(J==="webgpu"){mt()&&H2(e)&&(e.shownEpoch=Ra,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,e.uploadedGen=e.shownGen);return}if(!t&&e.recoverOomExhaustedGen&&e.recoverOomExhaustedGen===e.shownGen)return;const r=Dn();if(!r||r.isContextLost())return;const i=!!(t||e.shownEpoch!==Ra);i&&bt(r),r.activeTexture(r.TEXTURE1);let a=!1;if(!e.tex){if(e.tex=r.createTexture(),!e.tex){i&&(r.isContextLost&&r.isContextLost()||(_b(r),e.recoverOomRetries=(e.recoverOomRetries||0)+1,e.recoverOomRetries>=Fb&&(e.recoverOomExhaustedGen=e.shownGen)),e.uploadedGen=0);return}a=!0,r.bindTexture(r.TEXTURE_2D,e.tex),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}r.bindTexture(r.TEXTURE_2D,e.tex);let o=!1;try{r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e.shown)}catch{o=!0}if(i||o){const l=!!(r.isContextLost&&r.isContextLost()),f=l?{any:!1,oomOnly:!1}:_b(r);if(l||o||f.any){if(a&&e.tex){try{r.deleteTexture(e.tex)}catch{}e.tex=null}if(e.uploadedGen=0,!l)if(!o&&f.oomOnly)e.recoverOomRetries=(e.recoverOomRetries||0)+1,e.recoverOomRetries>=Fb&&(e.recoverOomExhaustedGen=e.shownGen);else{if(e.shown){if(typeof e.shown.close=="function")try{e.shown.close()}catch{}e.shown=null}e.recoverOomRetries=0,e.recoverOomExhaustedGen=0}return}}e.gamutP3=r.unpackColorSpace==="display-p3"?1:0,e.shownEpoch=Ra,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,e.uploadedGen=e.shownGen}function bh(e){if(!(!e||!e.pointerUrl)){if(typeof URL<"u"&&typeof URL.revokeObjectURL=="function")try{URL.revokeObjectURL(e.pointerUrl)}catch{}e.pointerUrl=null}}function H0(e){if(!e||e.closed)return;const t=e.layerView&&!e.layerView.closed?e.layerView:null;if(!t||!t.clip)return;if(!e.pointerUrl||!(e.pointerW>0&&e.pointerH>0)){t.pointerEl&&(t.pointerEl.style.display="none",t.pointerUrl&&(t.pointerEl.src="",t.pointerUrl=null));return}if(!t.pointerEl){const s=(t.doc||Ie||document).createElement("img");s.alt="",s.draggable=!1,s.style.cssText="position:absolute;pointer-events:none;user-select:none;max-width:none;max-height:none;z-index:1;display:none",t.clip.appendChild(s),t.pointerEl=s}if(t.pointerUrl!==e.pointerUrl&&(t.pointerEl.src=e.pointerUrl,t.pointerUrl=e.pointerUrl),!e.pointerShown||!t.placed||!t.placed[8]){t.pointerEl.style.display="none";return}const[r,i,a,o,l,f]=t.placed;Object.assign(t.pointerEl.style,{left:r-l+e.pointerX*a-e.pointerHx+"px",top:i-f+e.pointerY*o-e.pointerHy+"px",width:e.pointerW+"px",height:e.pointerH+"px",display:"block"})}x.streamPointer=(e,t,r,i,a,o)=>{const l=tt.get(e);if(!l||l.closed)return;bh(l);const f=t&&t.length?new Uint8Array(t):null;f&&Number.isFinite(r)&&Number.isFinite(i)&&r>0&&i>0&&typeof URL<"u"&&typeof URL.createObjectURL=="function"?(l.pointerUrl=URL.createObjectURL(new Blob([f],{type:"image/png"})),l.pointerW=r,l.pointerH=i,l.pointerHx=Number.isFinite(a)?a:0,l.pointerHy=Number.isFinite(o)?o:0):(l.pointerW=0,l.pointerH=0,l.pointerHx=0,l.pointerHy=0),H0(l)},x.streamPointerAt=(e,t,r,i)=>{const a=tt.get(e);if(!a||a.closed)return;const o=Number.isFinite(t)&&Number.isFinite(r);o&&(a.pointerX=t,a.pointerY=r),a.pointerShown=!!i&&o,H0(a)},x.streamPicture=(e,t,r)=>{const i=tt.get(e),a=()=>{if(r&&typeof r.close=="function")try{r.close()}catch{}};if(!i||i.closed||!r)return a(),!1;const o=(r.displayWidth??r.codedWidth??r.width??0)|0,l=(r.displayHeight??r.codedHeight??r.height??0)|0;return o>0&&l>0?(i.decoded.push({ts:t,frame:r,w:o,h:l,gpuEpoch:Ra}),ai(i,`f ${Mn(t)} ${o} ${l}`),!0):(a(),!1)},x.streamShow=(e,t)=>{const r=tt.get(e);if(!r)return;let i=-1;for(let l=r.decoded.length-1;l>=0;l--)if(r.decoded[l].ts===t){i=l;break}if(i<0)return;const a=r.decoded[i];r.decoded=r.decoded.filter(l=>l.ts>t?!0:(l!==a&&l.frame&&typeof l.frame.close=="function"&&l.frame.close(),!1)),r.shown&&typeof r.shown.close=="function"&&r.shown.close(),r.shown=a.frame,r.shownEpoch=a.gpuEpoch??0,r.shownGen=(r.shownGen||0)+1,r.recoverOomRetries=0,r.recoverOomExhaustedGen=0;const o=r.layerView&&!r.layerView.closed?r.layerView:null;o&&(Bc(r,o),o.clip&&o.clip.style.display!=="none")||(Ta++,Fl(r))},x.streamClose=e=>{const t=Ju(tt,yr,e);if(t){Ic(t),Bi.delete(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1,t.streamedPending=!1,t.streamedFromRaf=!1,t.layerView&&(t.layerView.pointerEl&&(t.layerView.pointerEl.remove(),t.layerView.pointerEl=null),t.layerView.pointerUrl=null,t.layerView.streamId=0,t.layerView=null),bh(t),t.pointerShown=!1;for(const r of t.decoded)r.frame&&typeof r.frame.close=="function"&&r.frame.close();if(t.decoded=[],t.shown&&typeof t.shown.close=="function"&&t.shown.close(),t.shown=null,t.uploadedGen=0,t.slBg=null,t.slBgView=null,t.slBgGen=0,t.wgpuTex&&(Sr(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.tex){const r=Dn();r&&r.deleteTexture(t.tex)}Ta++}};const pT=new Intl.Segmenter(void 0,{granularity:"grapheme"}),vh=e=>!e||typeof e.isContextLost=="function"&&e.isContextLost();let ef=null,Sn=null,V0=null,Y0=null;const wh=16384,mT=512,kb=64,$r=new Map,bo=new Map,tf=new Map;let Tr=0,Gi=0;const Eh=new Map,Db=Array.from({length:128},(e,t)=>String.fromCharCode(t)),Xi=[];let kl=0,Xe=null;const Lb=2048,yh=8*1024*1024,hT=2048,gT=32,_T=5,xT=3,Pb=120,bT=.5,Cb=120,vT=150,Rr=new Map;let rf=0;const St=new Set;let Dl=0,Ll=0,Ub=0,Aa=null,Pl=null,j0=null,$0=null,Q0=null,Oc=!1;const oi=()=>Oc||vh(j0);let vo="",wo="";function J0(e,t,r){e&&(t&&typeof e.removeEventListener=="function"&&e.removeEventListener("contextlost",t),r&&typeof e.removeEventListener=="function"&&e.removeEventListener("contextrestored",r),e.width=0,e.height=0)}function wT(){J0(ef,V0,Y0),ef=Sn=V0=Y0=null,J0(Pl,$0,Q0),Pl=j0=$0=Q0=null,Oc=!1,vo=wo=""}function Nb(){J0(ef,V0,Y0);const e=document.createElement("canvas"),t=e.getContext("2d"),r=()=>{e===ef&&(vo="")},i=()=>{e!==ef||K||(vo="",!(J==="webgl2"&&(!n||n.isContextLost()))&&(Ar(),x.requestFrame()))};typeof e.addEventListener=="function"&&(e.addEventListener("contextlost",r),e.addEventListener("contextrestored",i)),ef=e,Sn=t,V0=r,Y0=i,vo=""}function Ib(){J0(Pl,$0,Q0);const e=document.createElement("canvas"),t=e.getContext("2d",{willReadFrequently:!0});e.width=e.height=0;const r=()=>{e===Pl&&(Oc=!0,wo="",Fa(),Xe=null)},i=()=>{e!==Pl||K||(Oc=!1,wo="",t&&(t.fillStyle="#000",t.textBaseline="alphabetic"),!(J==="webgl2"&&(!n||n.isContextLost()))&&(Ar(),x.requestFrame()))};typeof e.addEventListener=="function"&&(e.addEventListener("contextlost",r),e.addEventListener("contextrestored",i)),Pl=e,j0=t,$0=r,Q0=i,Oc=vh(t),wo=""}function Th(){nR(),Nb(),Ib()}Nb(),Ib();const Rh=e=>{e!==vo&&(Sn.font=e,vo=e)},zi=new Set,Cl=e=>{const t=e>>8&31;return t?zi.has(t)?t:0:e&2?zi.has(3)?3:0:e&4?0:e&16&&zi.has(2)?2:zi.has(1)?1:0},nf=new Map,ET=e=>{const t=nf.get(e)||0;return t>0&&t!==e&&zi.has(t)?`"mbface${t}", `:""},Eo=(e,t,r)=>{const i=r&2?fv:r&4?sv:lv,a=Cl(r),o=a&&r&32?Sh(r):null,l=o&&FT(a,o)?`"mbface${a}${o.suffix}", `:"",f=a&&r&64&&kT(a)?`"mbface${a}n", `:"",s=a?ET(a):"";return`${r&1?"italic ":""}${t} ${e}px ${a?`${l}${f}"mbface${a}", ${s}${i}`:i}`},Ma=new Map,li=new Map,Ah=new WeakMap,Mh=e=>[e.family,e.style,e.weight,e.stretch,e.unicodeRange,e.variant,e.featureSettings,e.variationSettings,e.ascentOverride,e.descentOverride,e.lineGapOverride,e.sizeAdjust].join("|");let yT=1;const yo=(e,t,r)=>{const i=new FontFace(e,t,r);return Ah.set(i,[yT++,e,t,r,Mh(i)]),i},Ul=[{suffix:"t",feats:'"tnum" 1',featsCsv:"tnum=1",kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',featsCsv:"tnum=1,pwid=1",kind:3,faces:new Map,cjk:new Map}],Sh=e=>Ul[e&64?1:0],Fh=e=>{if(!(e&32))return!1;const t=Cl(e);return t!==0&&Sh(e).faces.get(t)===!0},TT=(e,t,r)=>{const i=zc(e,t),a=Ph(rd(e),r.featsCsv);return a?i.featureSettings=a:delete i.featureSettings,i},kh=(e,t,r)=>{try{return yo(`mbface${e}${r.suffix}`,t.src,TT(e,t.weight,r))}catch{return null}},RT=e=>Ul.filter((t,r)=>t.faces.has(e)||r===0&&e<Gc),Bb=(e,t,r)=>Promise.all(r.map(i=>{const a=kh(e,t,i);return a?a.load().then(()=>[i,a],()=>[i,null]):[i,null]})),Ob=(e,t,r,i,a)=>{for(const[o,l]of r)l&&sf(e,t,o.kind,l,i,a)?o.faces.set(e,!0):o.faces.get(e)===!1&&o.faces.set(e,null)},AT=(e,t,r,i,a)=>{const o=kh(e,t,r);return o?o.load().then(()=>sf(e,t,r.kind,o,i,a),()=>!1):Promise.resolve(!1)},MT=(e,t,r,i,a)=>{(Jt.get(e)||0)===r&&(i?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(i||a)&&(lf(e),Ar(),x.requestFrame()))},ST=(e,t,r)=>{const i=Sa.get(e);return(i||[]).map(([a,,o])=>{const l={...o};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let f;try{f=yo(`mbface${e}${t.suffix}`,a,l)}catch{return Promise.resolve(!1)}return f.load().then(()=>(Jt.get(e)||0)!==r||Sa.get(e)!==i?!1:(ff.get(e).push(f),document.fonts.add(f),!0),()=>!1)})},Z0=(e,t,r)=>{const i=Sa.get(e);if(!i)return Promise.resolve([]);const a=t.cjk.get(e);if(a&&a.gen===r&&a.files===i)return a.all;const o=Promise.all(ST(e,t,r));return t.cjk.set(e,{gen:r,files:i,all:o}),o},FT=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const i=Jt.get(e)||0,a=To.get(e)||0,o=[...Ma.get(e)||[]];return Promise.all([Promise.all(o.map(l=>AT(e,l,t,i,a))),Z0(e,t,i)]).then(([l,f])=>{MT(e,t,i,l.some(Boolean),f.some(Boolean))},()=>{}),!1},kT=e=>{const t=li.get(e);if(t!==void 0)return t;li.set(e,!1);const r=Jt.get(e)||0,i=To.get(e)||0,a=Sa.get(e),o=[...Ma.get(e)||[]];let l=!1;const f=o.map(s=>{const u=zc(e,s.weight),d=Ph(rd(e),"pwid=1");d?u.featureSettings=d:delete u.featureSettings;const p=yo(`mbface${e}n`,s.src,u);return p.load().then(()=>{sf(e,s,1,p,r,i)&&(lf(e),l=!0)},()=>{})});for(const[s,,u]of a||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const p=yo(`mbface${e}n`,s,d);f.push(p.load().then(()=>{(Jt.get(e)||0)===r&&Sa.get(e)===a&&(ff.get(e).push(p),document.fonts.add(p),l=!0)},()=>{}))}return Promise.all(f).then(()=>{(Jt.get(e)||0)===r&&(l?(li.set(e,!0),lf(e),Ar(),x.requestFrame()):li.get(e)===!1&&(li.set(e,!0),Ar(),x.requestFrame()))},()=>{}),!1},DT=(e,t,r)=>{Ma.has(e)||Ma.set(e,[]);const i={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return Ma.get(e).push(i),i};let ed=!1,td=!1;const Gc=7,Ar=()=>{Fa(),vo=wo="",$r.clear(),bo.clear(),tf.clear(),Tr=0,Gi++,Xe=null,kl++,td=!1,ed=!0},LT=e=>{let t=!1;const r=[];for(const[i,a]of nf)a!==e||i===e||(i<Gc?t=!0:r.push(i));return{whole:t,tries:r}},Dh=e=>{const t=e>0&&e<32?LT(e):{whole:!1,tries:[]};for(const r of t.tries)of(r),tf.delete(r);if(t.whole){Ar();return}if(e>=Gc&&e<32){Fa(),vo=wo="",$r.clear(),bo.clear(),tf.delete(e),Tr=0,Gi++,Xe=null;return}Ar()},PT=65536;function CT(){Xn||!ed&&Xi.length<=PT||((!ed||td)&&Ar(),Fa(),Eh.clear(),Xi.length=0,ed=!1)}const Jt=new Map,To=new Map,Lh=new Map,Xc=new Set,Nl=new Map,af=(e,t,r)=>{for(let i=0;i<e.length;i++)if(e[i][0]===t){e[i][1]=r;return}e.push([t,r])},Gb=(e,t)=>{if(t)for(const r of String(t).split(",")){const i=r.indexOf("=");if(i!==4||i+1>=r.length)continue;const a=Number(r.slice(i+1));Number.isInteger(a)&&af(e,r.slice(0,4),a)}},Xb=e=>e.map(([t,r])=>`"${t}" ${r}`).join(", "),Ph=(e,t)=>{const r=e.map(([i,a])=>[i,a]);return Gb(r,t),Xb(r)},UT=e=>{const t=(Jt.get(e)||0)+1;return Jt.set(e,t),t},zb=e=>{const t=(To.get(e)||0)+1;return To.set(e,t),t},of=e=>{if(e<Gc)return 0;const t=(Lh.get(e)||0)+1;return Lh.set(e,t),t},lf=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of Ma.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of ff.get(e)||[])t(r)},NT=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],sf=(e,t,r,i,a,o)=>{if((Jt.get(e)||0)!==a)return!1;const[l,f]=NT[r],s=t[l];return s&&t[f]>=o?!1:(s&&document.fonts.delete(s),t[l]=i,t[f]=o,document.fonts.add(i),!0)},rd=e=>{const t=[];return Nl.has(e)?Gb(t,Nl.get(e)):(e===1||e===2)&&(af(t,"cv11",1),af(t,"ss01",1)),Xc.has(e)&&(af(t,"calt",0),af(t,"liga",0),af(t,"clig",0)),t},zc=(e,t)=>{const r=Xb(rd(e));return{weight:t?String(t):"1 1000",...r?{featureSettings:r}:{}}},Ch=(e,t,r)=>{const i=Jt.get(e)||0,a=To.get(e)||0;let o;try{o=yo(`mbface${e}`,t,zc(e,r))}catch(p){return(Jt.get(e)||0)===i&&Va("invar:face",{face:e,weight:r,ok:!1,error:p}),Promise.resolve(!1)}let l;const f=new Promise(p=>{l=p}),s=DT(e,t,r);s.settle=(p,g)=>{s.settled||(s.settled=!0,(Jt.get(e)||0)===i?(Va("invar:face",p?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:g}),l(!!p)):l(!1))};const u=RT(e);for(const p of u)p.faces.has(e)||p.faces.set(e,!1);const d=Promise.all([Bb(e,s,u),...u.map(p=>Z0(e,p,i))]);return o.load().then(()=>d).then(([p])=>{if((Jt.get(e)||0)!==i){s.settle(!1);return}if((To.get(e)||0)===a){if(!sf(e,s,0,o,i,a)){s.settle(!1);return}Ob(e,s,p,i,a),lf(e),zi.add(e),of(e),Ar(),x.requestFrame(),s.settle(!0)}},p=>{if((Jt.get(e)||0)!==i){s.settle(!1);return}(To.get(e)||0)===a&&s.settle(!1,p)}),f},Uh=e=>e>0&&e<32&&typeof FontFace=="function";x.faceAdd=(e,t,r)=>Uh(e)?(Ch(e,`url(${JSON.stringify(t)})`,r),!0):!1,x.faceAddBytes=(e,t,r)=>Uh(e)?(Ch(e,t,r),!0):!1,x.faceAddAsync=(e,t,r)=>Uh(e)?Ch(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1);const Wb=e=>{const t=Ma.get(e);if(!t||!t.length||typeof FontFace!="function")return;const r=Jt.get(e)||0,i=zb(e),a=li.has(e),o=Ul.filter(d=>d.faces.has(e)),l=[...t],f=[],s=[],u=()=>(Jt.get(e)||0)===r&&(To.get(e)||0)===i;for(const d of l){const p=!d.settled;let g;try{g=yo(`mbface${e}`,d.src,zc(e,d.weight))}catch(m){p&&d.settle&&u()&&d.settle(!1,m);continue}if(p){const m=Promise.all([Bb(e,d,o),...o.map(h=>Z0(e,h,r))]);g.load().then(()=>m).then(([h])=>{u()&&sf(e,d,0,g,r,i)&&(Ob(e,d,h,r,i),zi.add(e),lf(e),of(e),Ar(),x.requestFrame(),!d.settled&&d.settle&&d.settle(!0))},h=>{u()&&!d.settled&&d.settle&&d.settle(!1,h)})}else s.push(g.load().then(()=>{f.push({entry:d,kind:0,ff:g})},()=>{}))}if(a)for(const d of l){const p=zc(e,d.weight),g=Ph(rd(e),"pwid=1");g?p.featureSettings=g:delete p.featureSettings;let m;try{m=yo(`mbface${e}n`,d.src,p)}catch{continue}s.push(m.load().then(()=>{f.push({entry:d,kind:1,ff:m})},()=>{}))}for(const d of o)for(const p of l){if(!p.settled)continue;const g=kh(e,p,d);g&&s.push(g.load().then(()=>{f.push({entry:p,kind:d.kind,ff:g})},()=>{}))}s.length&&Promise.all(s).then(()=>{if(!u())return;let d=0;const p=new Set;for(const{entry:g,kind:m,ff:h}of f)sf(e,g,m,h,r,i)&&(d++,p.add(m));if(d){zi.add(e),lf(e),a&&li.get(e)===!1&&li.set(e,!0);for(const g of o)p.has(g.kind)&&g.faces.get(e)!==!0&&g.faces.set(e,!0);of(e),Ar(),x.requestFrame()}})};x.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;Xc.has(e)!==r&&(r?Xc.add(e):Xc.delete(e),Wb(e))},x.faceSetFeatures=(e,t,r)=>{if(!(e>0&&e<32))return;const i=!!t,a=i?String(r||""):"";Nl.has(e)===i&&(!i||Nl.get(e)===a)||(i?Nl.set(e,a):Nl.delete(e),Wb(e))},x.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(nf.get(e)||0)!==r&&(r?nf.set(e,r):nf.delete(e),of(e),Dh(e),x.requestFrame())},x.setHostAutospace=()=>{},x.localFontInfo=()=>"";const IT="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",BT=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],OT={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},GT=(e,t)=>{const r=[];for(const i of e){for(const a of OT[t])r.push(`local(${JSON.stringify(`${i} ${a}`)})`),r.push(`local(${JSON.stringify(`${i.replace(/ /g,"")}-${a}`)})`);t===400&&r.push(`local(${JSON.stringify(i)})`)}return r.join(", ")},Sa=new Map,ff=new Map,qb=e=>{Sa.delete(e);for(const t of Ul)t.cjk.delete(e);for(const t of ff.get(e)||[])document.fonts.delete(t);ff.delete(e)};x.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const i=Number.isFinite(t)?Math.round(t/100)*100:100,a=Array.isArray(r)&&r.length?r.map(String):BT;qb(e);const o=[];for(let d=100;d<=900;d+=100){const p=Math.min(900,Math.max(100,d+i));o.push([GT(a,p),d,{weight:String(d),unicodeRange:IT}])}Sa.set(e,o);const l=[];ff.set(e,l);const f=li.has(e),s=Ul.filter(d=>d.faces.has(e)),u=(d,[p,,g],m)=>{const h=yo(d,p,{...g,...m});return h.load().then(()=>Sa.get(e)!==o?!1:(document.fonts.add(h),l.push(h),!0),()=>!1)};return Promise.all([...o.map(d=>u(`mbface${e}`,d,{})),...f?o.map(d=>u(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...s.map(d=>Z0(e,d,Jt.get(e)||0).then(p=>p.some(Boolean)))]).then(d=>{Sa.get(e)!==o||!d.some(p=>p)||(zi.add(e),Ar(),x.requestFrame())}),!0},x.faceClear=e=>{UT(e),zb(e),of(e);const t=Ma.get(e);if(Xc.delete(e),Nl.delete(e),Ma.delete(e),t)for(const a of t)!a.settled&&a.settle&&a.settle(!1);qb(e),li.delete(e);for(const a of Ul)a.faces.delete(e);const r=nf.delete(e);if(!zi.delete(e)){r&&Dh(e);return}const i=[`mbface${e}`,`mbface${e}n`,...Ul.map(a=>`mbface${e}${a.suffix}`)];for(const a of[...document.fonts])i.includes(a.family.replace(/"/g,""))&&document.fonts.delete(a);Dh(e)},x.fontMetrics=(e,t,r,i)=>{const a=Eo(e,t,r);let o=bo.get(a);if(o===void 0){Rh(a);const l=Sn.measureText("H"),f=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(f)&&f>0?f:-1],bo.size>256&&bo.clear(),bo.set(a,o)}i[0]=o[0],i[1]=o[1],i[2]=o[2],i[3]=o[0],i[4]=o[1],i[5]=0};const XT=new Float64Array(6);x.fontCapHeight=(e,t,r)=>{const i=Eo(e,t,r);let a=bo.get(i);return a===void 0&&(x.fontMetrics(e,t,r,XT),a=bo.get(i),a===void 0)?-1:a[3]};const Kb=(e,t,r)=>{const i=Cl(r),a=i>=Gc&&Lh.get(i)||0,o=a?e+""+t+""+r+""+a:e+""+t+""+r;let l=Eh.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},Eh.set(o,l)),l},cf=(e,t,r,i,a)=>{let o=e.ascii[t];return o<0&&(o=Xi.length,Xi.push({c:Db[t],size:r,weight:i,style:a}),e.ascii[t]=o),o},Il=(e,t,r,i,a)=>{let o=e.other.get(t);return o===void 0&&(o=Xi.length,Xi.push({c:t,size:r,weight:i,style:a}),e.other.set(t,o)),o},zT=(e,t,r,i)=>{const a=Kb(t,r,i);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return cf(a,o,t,r,i)}return Il(a,e,t,r,i)};x.textKey=zT;const Hb=e=>{let t=$r.get(e);if(t!==void 0)return $r.size>64&&($r.delete(e),$r.set(e,t)),t;if($r.size>=mT){const r=$r.keys().next().value,i=$r.get(r);$r.delete(r),Tr-=i.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},$r.set(e,t),t},uf=e=>{if(Tr<wh)return;for(const[r,i]of $r)if(i!==e&&($r.delete(r),Tr-=i.count,Tr<wh))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,Tr-=t,Tr<wh)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,Tr-=e.count,e.count=0)},Bl=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=Sn.measureText(Db[t]).width,uf(e),e.asciiAdv[t]=r,e.count++,Tr++),r},df=(e,t)=>{if(t.length===1){const i=t.charCodeAt(0);if(i<128)return Bl(e,i)}let r=e.charAdv.get(t);return r===void 0&&(r=Sn.measureText(t).width,uf(e),e.charAdv.set(t,r),e.count++,Tr++),r},WT=(e,t,r,i)=>{const a=i?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=a.get(o);return l===void 0&&(l=Sn.measureText(i?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,uf(e),a.set(o,l),e.count++,Tr++),l},Nh=(e,t,r)=>{const i=r?e.prefixAdvNoLig:e.prefixAdv;let a=i.get(t);return a===void 0&&(a=Sn.measureText(t).width,uf(e),i.set(t,a),e.count++,Tr++),a},nd=e=>e.length===1&&e>="0"&&e<="9",Vb=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const i=Bl(e,r);i>t&&(t=i)}e.tabW=t}return e.tabW},Yb=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},qT=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,jb=e=>e===32||e===9||e===10||e===12288,$b=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let si=256,id=new Uint16Array(si),Qr=new Float64Array(si),ur=new Float64Array(si),ad=new Float64Array(si);const Ih=e=>{if(!(e<=si)){for(;si<e;)si<<=1;id=new Uint16Array(si),Qr=new Float64Array(si),ur=new Float64Array(si),ad=new Float64Array(si)}},Qb=(e,t,r,i,a)=>{Ih(r);for(let d=0;d<r;d++){const p=t.charCodeAt(d);id[d]=p,Qr[d]=Bl(e,p)}const o=i?t.split("").join("\u200C"):t,l=Sn.measureText(o).width;let f=Qr[0];ur[0]=0;for(let d=1;d<r;d++){const p=WT(e,id[d-1],id[d],i);f+=p-Qr[d-1],ur[d]=f-Qr[d]}const s=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-f)>s){ur[0]=0;for(let d=1;d<r-1;d++){const p=i?o.slice(0,d*2+1):t.slice(0,d+1);ur[d]=Nh(e,p,i)-Qr[d]}ur[r-1]=l-Qr[r-1]}const u=a?new Float64Array(r):ad;for(let d=0;d<r;d++){const g=(d+1<r?ur[d+1]:l)-ur[d];u[d]=g>0?g:0}return u},KT=(e,t,r,i,a)=>{Ih(r);for(let s=0;s<r;s++){const u=t.charCodeAt(s);Qr[s]=u<128?Bl(e,u):df(e,t[s])}const o=i?t.split("").join("\u200C"):t;ur[0]=0;let l=Qr[0];for(let s=1;s<r;s++){const u=i?o.slice(0,s*2+1):t.slice(0,s+1);l=Nh(e,u,i),ur[s]=l-Qr[s]}const f=a?new Float64Array(r):ad;for(let s=0;s<r;s++){const d=(s+1<r?ur[s+1]:l)-ur[s];f[s]=d>0?d:0}return f};x.glyphInkBBox=(e,t,r,i,a)=>{if(!a||a.length<7)return-1;if(!e.length)return 0;const o=Math.floor(a.length/7),l=new Float64Array(4*Math.min(e.length,o+1)),f=x.shape(e,t,r,i,l);if(f<0||f>o)return-1;for(let s=0;s<f;s++){const u=s*4,d=s*7,p=l[u],g=l[u+1];a[d]=p,a[d+1]=g,a[d+2]=l[u+2];const m=e.slice(p,p+g);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(m)){a.fill(0,d+3,d+7);continue}const h=Sn.measureText(m);if(![h.actualBoundingBoxLeft,h.actualBoundingBoxRight,h.actualBoundingBoxAscent,h.actualBoundingBoxDescent].every(Number.isFinite))return-1;a[d+3]=-h.actualBoundingBoxLeft,a[d+4]=-h.actualBoundingBoxAscent,a[d+5]=h.actualBoundingBoxRight,a[d+6]=h.actualBoundingBoxDescent}return f},x.shape=(e,t,r,i,a)=>{const o=e.length;if(o===0)return 0;const l=Eo(t,r,i);Rh(l);const f=Hb(l),s=Kb(t,r,i),u=a.length/4,d=(i&8)!==0,p=(i&32)!==0&&!Fh(i),g=p?Vb(f):0;let m=!0;for(let y=0;y<o;y++)if(!qT(e.charCodeAt(y))){m=!1;break}if(m){const y=d?f.wordAdvNoLig:f.wordAdv;let E=0,A=0;for(;A<o&&E<u;){const R=e.charCodeAt(A);if(jb(R)){let q=0,z=-1;R!==10&&(q=R<128?Bl(f,R):df(f,e[A]),R!==32&&R!==9&&(z=Il(s,e[A],t,r,i)));const W=E*4;a[W]=A,a[W+1]=1,a[W+2]=q,a[W+3]=z,E++,A++;continue}const M=A;let F=R>=33&&R<=126,S=R>=13312&&R<=40959,k=A+1;for(;k<o;){const q=e.charCodeAt(k);if(jb(q))break;const z=q>=13312&&q<=40959;if(S&&z)break;(q<33||q>126)&&(F=!1),S=z,k++}const C=k-M;if(C===1){let q=R<128?Bl(f,R):df(f,e[M]);q<0&&(q=0),p&&R>=48&&R<=57&&(q=g);const z=R<128?cf(s,R,t,r,i):Il(s,e[M],t,r,i),W=E*4;a[W]=M,a[W+1]=1,a[W+2]=q,a[W+3]=z,E++,A=k;continue}const H=e.slice(M,k),L=C<=kb;let I=L?y.get(H):void 0;I===void 0&&(I=F?Qb(f,H,C,d,L):KT(f,H,C,d,L),L&&(uf(f),y.set(H,I),f.count++,Tr++));const B=Math.min(C,u-E);for(let q=0;q<B;q++){const z=e.charCodeAt(M+q);let W=I[q];p&&z>=48&&z<=57&&(W=g);const X=z<128?cf(s,z,t,r,i):Il(s,e[M+q],t,r,i),V=E*4;a[V]=M+q,a[V+1]=1,a[V+2]=W,a[V+3]=X,E++}A=k}return E}const h=[...pT.segment(e)],_=y=>/^\s+$/.test(y),v=d?f.wordAdvNoLig:f.wordAdv;let b=0,w=0;for(;w<h.length&&b<u;){const y=h[w],E=y.segment;if(_(E)){let I=0,B=-1;E!==`
`&&(I=df(f,E),E!==" "&&E!=="	"&&(B=E.length===1&&E.charCodeAt(0)<128?cf(s,E.charCodeAt(0),t,r,i):Il(s,E,t,r,i)));const q=b*4;a[q]=y.index,a[q+1]=E.length,a[q+2]=I,a[q+3]=B,b++,w++;continue}const A=w;let R=E.length===1&&E.charCodeAt(0)>=33&&E.charCodeAt(0)<=126,M=Yb(E),F=w+1;for(;F<h.length;){const I=h[F].segment;if(_(I))break;const B=Yb(I);if(M&&B)break;(I.length!==1||I.charCodeAt(0)<33||I.charCodeAt(0)>126)&&(R=!1),M=B,F++}const S=F-A;if(S===1){let I=df(f,E);I<0&&(I=0),p&&nd(E)&&(I=g);const B=E.length===1&&E.charCodeAt(0)<128?cf(s,E.charCodeAt(0),t,r,i):Il(s,E,t,r,i),q=b*4;a[q]=y.index,a[q+1]=E.length,a[q+2]=I,a[q+3]=B,b++,w=F;continue}const k=e.slice(h[A].index,h[F-1].index+h[F-1].segment.length),C=S<=kb;let H=C?v.get(k):void 0;if(H===void 0){if(R)H=Qb(f,k,S,d,C);else{Ih(S);for(let z=0;z<S;z++)Qr[z]=df(f,h[A+z].segment);ur[0]=0;let I=Qr[0],B=h[A].segment;for(let z=1;z<S;z++)B=d?B+"\u200C"+h[A+z].segment:e.slice(h[A].index,h[A+z].index+h[A+z].segment.length),I=Nh(f,B,d),ur[z]=I-Qr[z];const q=C?new Float64Array(S):ad;for(let z=0;z<S;z++){const X=(z+1<S?ur[z+1]:I)-ur[z];q[z]=X>0?X:0}H=q}C&&(uf(f),v.set(k,H),f.count++,Tr++)}const L=Math.min(S,u-b);for(let I=0;I<L;I++){const B=h[A+I],q=B.segment;let z=H[I];p&&nd(q)&&(z=g);const W=q.length===1&&q.charCodeAt(0)<128?cf(s,q.charCodeAt(0),t,r,i):Il(s,q,t,r,i),X=b*4;a[X]=B.index,a[X+1]=q.length,a[X+2]=z,a[X+3]=W,b++}w=F}return b},x.atlasGeneration=()=>(td=!0,kl),x.atlasSize=e=>e?0:(Cf=!0,Ae);const Jb=e=>e===1?.25:e===2?-.5:e===3?-.25:0;function Zb(e){if(e.bgen===Gi)return;const t=Eo(e.size,e.weight,e.style);Rh(t);const r=Sn.measureText(e.c);if(e.bl=r.actualBoundingBoxLeft,e.br=r.actualBoundingBoxRight,e.ba=r.actualBoundingBoxAscent,e.bd=r.actualBoundingBoxDescent,e.style&32&&nd(e.c)&&!Fh(e.style)){const i=Hb(t);e.tabShift=(Vb(i)-Bl(i,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=Gi}const od=Object.freeze({empty:!0,bytes:0,scanned:-1});function Bh(e,t,r=!1){const i=me,a=t>>>26&7;Zb(e);const o=e.tabShift*i+(a<4?Jb(a):0),l=e2(Pl,j0,e.c,Eo(e.size*i,e.weight,e.style),i,o,e.bl,e.br,e.ba,e.bd,wo);if(!l)return od;wo=l.font;const{img:f,x0:s,y0:u}=l;let d=0,p=-1;r?p=$b(e.c)||Cl(e.style)>0?Oh(f):0:d=t2(e,()=>Oh(f));const g=r2(f);if(!g||g.img.width>512||g.img.height>512)return p<0?od:{empty:!0,bytes:0,scanned:p};const m=g.img.width,h=g.img.height;return{empty:!1,key:t,img:g.img,pw:m,ph:h,color:d,scanned:p,w:m/i,h:h/i,ox:(s+g.dx)/i,oy:(g.dy+u)/i,bytes:m*h*4}}function e2(e,t,r,i,a,o,l,f,s,u,d){const g=Math.floor(-l*a+o)-2,m=Math.ceil(f*a+o)+2,h=Math.ceil(s*a),_=Math.ceil(u*a),v=m-g,b=h+_+4;return v<=4||b<=4||v>514||b>514?null:((v>e.width||b>e.height)&&(e.width=Math.max(e.width,Math.ceil(v/64)*64),e.height=Math.max(e.height,Math.ceil(b/64)*64),d="",t.fillStyle="#000",t.textBaseline="alphabetic"),t.clearRect(0,0,v,b),i!==d&&(t.font=i),t.fillText(r,-g+o,2+h),{img:t.getImageData(0,0,v,b),x0:g,y0:-h-2,font:i})}const Oh=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function t2(e,t){let r=$b(e.c),i=0,a=0;if(!r&&(i=Cl(e.style),i>0)){const l=tf.get(i)||0,f=e.c.charCodeAt(0);a=f>=48&&f<=57||f>=65&&f<=90||f>=97&&f<=122?1:f>=33&&f<=126?0:2,((l&4)!==0||(l&(a||1))===0)&&(r=!0)}if(!r)return 0;const o=t();if(i>0){const l=tf.get(i)||0;tf.set(i,l|a|(o?4:0))}return o}function HT(e,t){if(t.empty){Xe=null,e.w=0;return}Xe={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function r2(e){const t=e.width,r=e.height,i=e.data;let a=r,o=-1,l=t,f=-1;for(let m=0;m<r;m++){const h=m*t*4+3;let _=0;for(;_<t&&i[h+_*4]===0;)_++;if(_===t)continue;let v=t-1;for(;i[h+v*4]===0;)v--;a===r&&(a=m),o=m,_<l&&(l=_),v>f&&(f=v)}if(o<0)return null;const s=f-l+1,u=o-a+1,d=s+2,p=u+2;if(d===t&&p===r&&l===1&&a===1)return{img:e,dx:0,dy:0};const g=new ImageData(d,p);if(s<=64&&u>2&&i.byteOffset%4===0){const m=new Uint32Array(i.buffer,i.byteOffset,t*r),h=new Uint32Array(g.data.buffer,g.data.byteOffset,d*p);for(let _=0;_<u;_++){let v=(_+a)*t+l,b=(_+1)*d+1;for(let w=0;w<s;w++)h[b++]=m[v++]}}else for(let m=0;m<u;m++){const h=((m+a)*t+l)*4;g.data.set(i.subarray(h,h+s*4),((m+1)*d+1)*4)}return{img:g,dx:l-1,dy:a-1}}x.glyph=(e,t)=>{const r=e>=0?Xi[e&67108863]:void 0;if(!r){if(gu){Xe=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}for(let a=0;a<8;a++)t[a]=0;return}let i=null;if(Rr.size!==0){const a=Rr.get(e);if(a!==void 0){if(Rr.delete(e),rf-=a.r.bytes,a.faces!==null&&(a.faces!==Gl||!Xh()))r.bgen=-1;else if(a.e===r&&a.bgen===Gi&&a.dpr===me&&a.gen===kl&&(i=a.r,i.scanned>=0)){const o=t2(r,()=>i.scanned);i=i.empty?od:{...i,color:o,scanned:-1}}}}if(i===null){if(gu||oi()){Xe=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}if(St.size!==0&&St.delete(e),Jr.size!==0&&Jr.delete(e),$a&&St.size===0&&Jr.size===0&&Tl(),i=Bh(r,e),i.empty&&oi()){Xe=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}}HT(r,i),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},x.glyphsAheadAble=()=>!K&&typeof requestIdleCallback=="function",x.glyphsAhead=(e,t)=>{if(x.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&St.size<hT;r++){const i=e[r]|0;(i&-268435456)!==0||!Xi[i&67108863]||Rr.has(i)||Jr.has(i)||St.add(i)}fd(),Ol(0)}};const n2=(e,t,r,i=null)=>{if(!(r.bytes>yh)){for(;Rr.size!==0&&(Rr.size>=Lb||rf+r.bytes>yh);){const a=Rr.keys().next().value;rf-=Rr.get(a).r.bytes,Rr.delete(a)}Rr.set(e,{e:t,r,bgen:Gi,dpr:me,gen:kl,faces:i}),rf+=r.bytes}};function Fa(){Rr.clear(),rf=0,St.clear(),sd(),Dl&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(Dl),Dl=0),Ll&&(clearTimeout(Ll),Ll=0),Aa&&(document.removeEventListener("visibilitychange",Aa),Aa=null),Tl()}function VT(){Aa||(Aa=()=>{document.hidden||(document.removeEventListener("visibilitychange",Aa),Aa=null,Ol(0))},document.addEventListener("visibilitychange",Aa))}const i2=e=>{const t=Cl(e.style);return t?e.style&32&&Sh(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&li.get(t)===void 0:!1};function Ol(e){if(!(K||oi()||Dl||Ll||Aa||St.size===0)&&typeof requestIdleCallback=="function"){if(e>0){Ll=setTimeout(()=>{Ll=0,Ol(0)},e);return}Dl=requestIdleCallback(sR)}}const YT=e=>{if(K||Xn||Z!==0||e<Ub||wt.size>0||e-Uf<Cb||De&&!ar()||Wt||kt)return!0;if(!Ot)return!1;for(let t=0;t<Je;t++){const r=ae[t];if(!(t===Z||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<Cb||r.prewarmInFlight&&!wp(r.extParallel)||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function jT(e,t,r){const i=new OffscreenCanvas(1,1),a=i.getContext("2d"),o=new OffscreenCanvas(1,1),l=o.getContext("2d",{willReadFrequently:!0}),f=()=>!a||!l||typeof a.isContextLost=="function"&&a.isContextLost()||typeof l.isContextLost=="function"&&l.isContextLost();typeof o.addEventListener=="function"&&o.addEventListener("contextlost",()=>self.postMessage({failed:!0})),l&&(l.fillStyle="#000",l.textBaseline="alphabetic");let s="",u="",d=Promise.resolve();const p=new Map,g=({faces:_,use:v,lang:b})=>{for(const[w,y,E,A]of _)p.set(w,new FontFace(y,E,A));return b&&l&&"lang"in l&&(a.lang=l.lang=b),Promise.all(v.map(w=>p.get(w).load())).then(()=>{self.fonts.clear();for(const w of v)self.fonts.add(p.get(w));for(const w of[...p.keys()])v.includes(w)||p.delete(w);s=u=""})},m=([_,v,b,w,y],E)=>{v!==s&&(a.font=v,s=v);const A=a.measureText(_),R=[A.actualBoundingBoxLeft,A.actualBoundingBoxRight,A.actualBoundingBoxAscent,A.actualBoundingBoxDescent],M=e(o,l,_,b,E,w,...R,u);if(!M)return[[0,0,0,0,-1,...R],null];u=M.font;const F=y?r(M.img):0,S=t(M.img);return!S||S.img.width>512||S.img.height>512?[[0,0,0,0,F,...R],null]:[[S.img.width,S.img.height,M.x0+S.dx,M.y0+S.dy,F,...R],S.img.data]},h=({id:_,sc:v,glyphs:b})=>{if(f()){self.postMessage({failed:!0});return}const w=[],y=[];let E=0;for(const M of b){const[F,S]=m(M,v);if(f()){self.postMessage({failed:!0});return}w.push(...F),S&&(y.push(S),E+=S.length)}const A=new Uint8ClampedArray(E);let R=0;for(const M of y)A.set(M,R),R+=M.length;self.postMessage({id:_,meta:w,px:A},[A.buffer])};self.onmessage=({data:_})=>{d=d.then(()=>_.use?g(_):h(_)).catch(()=>self.postMessage({failed:!0}))}}const $T=32,QT=1<<20,JT=e=>4*Math.min(512,Math.ceil(e.size*me*1.25)+4)**2;let zt=null,Gh=-1,Gl=[],ld=!1;const Xh=()=>{if(Xn&&ld)return!0;let e=0;for(const t of document.fonts)if(Gl[e++]!==t||Ah.get(t)[4]!==Mh(t))return!1;return e!==Gl.length?!1:(ld=!0,!0)},Wc=new Map,qc=new Map;let ZT=1,Kc=0;const Jr=new Map,Ro=new Map,eR=e=>{if(e.length!==1)return!1;const t=e.charCodeAt(0);return t>32&&t<127||t>=19968&&t<=40869||t>=12353&&t<=12435||t>=12449&&t<=12534||t===12540||t>=12289&&t<=12290||t>=12298&&t<=12305||t>=65281&&t<=65374||t>=44032&&t<=55203},tR=e=>{const t=e.c.charCodeAt(0);return`${e.weight}/${e.style}/${t<127?"l":t>=44032&&t<=55203?"k":t>=19968&&t<=40869?"h":t>=12353&&t<=12543?"n":"p"}`},rR={h:"\u9AA8",n:"\u3042",p:"\uFF0C"};function a2(e,t){const r=Wc.get(e);Wc.delete(e);for(const{key:i,kind:a,probe:o}of r.list)o?Ro.get(a)===e&&Ro.delete(a):Jr.get(i)===e&&(Jr.delete(i),t&&St.add(i))}function sd(e=!1){for(const t of[...Wc.keys()])a2(t,e);Jr.clear()}function zh(e=!1){zt&&zt.terminate(),zt=!1,sd(e),qc.clear(),Kc=0}function nR(){zt&&(zt.terminate(),zt=null),Gh=-1,Gl=[],ld=!1,Ro.clear(),sd(!1),qc.clear(),Kc=0}function Wh(){zt&&(zh(!K),Ol(0),Tl())}function iR(){if(zt===!1)return!1;if(zt===null){if(zt=!1,typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof Blob!="function"||x.env("INVAR_GLYPH_WORKER")==="0")return!1;try{const a=`(${jT})(${e2},${r2},${Oh})`,o=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));zt=new Worker(o),URL.revokeObjectURL(o),zt.onerror=l=>{l.preventDefault&&l.preventDefault(),Wh()},zt.onmessageerror=Wh,zt.onmessage=({data:l})=>aR(l)}catch{return zt=!1,!1}}if(Gh===Gi&&Xh())return!0;const e=[],t=[],r=new Set(Gl),i=[...document.fonts];for(const a of i){const o=Ah.get(a);if(!o||o[4]!==Mh(a))return zh(!0),!1;if(e.push(o[0]),r.has(a))continue;let l=o[2];const f=typeof l=="string"&&/^url\((".*")\)$/.exec(l);f&&(l=`url(${JSON.stringify(new URL(JSON.parse(f[1]),document.baseURI).href)})`),t.push([o[0],o[1],l,o[3]])}return Gl=i,Gh=Gi,sd(!0),Ro.clear(),zt.postMessage({use:e,faces:t,lang:document.documentElement?.lang||""}),!0}function fd(){if(St.size===0||K||Z!==0||oi()||!iR())return;let e=[],t=[],r=0;const i=()=>{if(e.length===0)return;const l=ZT++;Wc.set(l,{gen:Gi,under:kl,sc:me,list:e}),qc.set(l,r),Kc+=r;for(const{key:f,kind:s,probe:u}of e)u?Ro.set(s,l):Jr.set(f,l);zt.postMessage({id:l,sc:me,glyphs:t}),e=[],t=[],r=0},a=(l,f,s,u)=>{const d=JT(f),p=l>>>26&7;(e.length>=$T||r>0&&r+d>QT)&&i(),r+=d,e.push({key:l,e:f,kind:s,probe:u}),t.push([f.c,Eo(f.size,f.weight,f.style),Eo(f.size*me,f.weight,f.style),p<4?Jb(p):0,Cl(f.style)>0])},o=new Set;for(const l of St){if(Rr.size+Jr.size+e.length>=Lb||Kc+r>yh)break;const f=Xi[l&67108863];if(!f||i2(f)){St.delete(l);continue}if(!eR(f.c)||f.style&32&&nd(f.c)&&!Fh(f.style))continue;const s=tR(f),u=Ro.get(s);u!==!1&&(u===void 0&&!o.has(s)&&(o.add(s),a(0,{c:rR[s.at(-1)]||f.c,size:f.size,weight:f.weight,style:f.style,bgen:-1},s,!0)),St.delete(l),a(l,f,s,!1))}i()}function aR({id:e,meta:t,px:r,failed:i}){if(i){Wh();return}if(!zt)return;Kc-=qc.get(e),qc.delete(e);const a=Wc.get(e);if(!a){fd(),Tl();return}if(!oi()&&a.gen===Gi&&a.sc===me&&a.under===kl&&Xh()){let o=0;a.list.forEach(({key:l,e:f,kind:s,probe:u},d)=>{const[p,g,m,h,_,...v]=t.slice(d*9,d*9+9),b=p*g*4,w=a.sc,y=o;if(o+=b,!u&&(Jr.get(l)!==e||Ro.get(s)!==!0))return;Zb(f);const E=p===0?_<0?od:{empty:!0,bytes:0,scanned:_}:{empty:!1,key:l,img:new ImageData(r.slice(y,o),p,g),pw:p,ph:g,color:0,scanned:_,w:p/w,h:g/w,ox:m/w,oy:h/w,bytes:b},A=f.bl===v[0]&&f.br===v[1]&&f.ba===v[2]&&f.bd===v[3]&&(!u||oR(Bh(f,0,!0),E));if(u||!A){Ro.set(s,A);return}Jr.delete(l),n2(l,f,E,Gl)})}a2(e,!0),fd(),Ol(0),Tl()}const oR=(e,t)=>e.empty!==t.empty||e.scanned!==t.scanned?!1:e.empty?!0:e.pw===t.pw&&e.ph===t.ph&&e.ox===t.ox&&e.oy===t.oy&&e.img.data.every((r,i)=>r===t.img.data[i]);function o2(){if(oi())return!1;const e=St.values().next().value;St.delete(e);const t=Xi[e&67108863];if(!t||Rr.has(e)||i2(t))return!1;const r=Bh(t,e,!0);return r.empty&&oi()?!1:(n2(e,t,r),!0)}function lR(e){if(St.size===0||K||Z!==0||Ot||Wt||kt||oi()||De&&!ar())return;const t=e+su*bT;for(;St.size!==0&&!oi()&&performance.now()<t;)o2();Tl()}function sR(e){if(Dl=0,K||oi())return;if(typeof document<"u"&&document.hidden){VT();return}const t=performance.now();if(fd(),YT(t)){Ol(Pb);return}let r=0;for(;r<gT&&St.size!==0&&performance.now()-t<_T&&(!e||e.timeRemaining()>=xT);)o2()&&r++;Ol(r===0?Pb:0),Tl()}x.glyphAheadStats=()=>({entries:Rr.size,bytes:rf,queued:St.size,idle:Dl!==0,timer:Ll!==0});const cd=(e,t,r,i,a,o,l,f)=>{if(!t||e.isContextLost()===!0)return!1;jt.size&&z1(r,i,a,o);const s=Math.floor(i/Ae);e.bindTexture(e.TEXTURE_2D_ARRAY,t);const u="unpackColorSpace"in e&&e.unpackColorSpace!=="srgb",d=u?e.unpackColorSpace:null;if(u)try{e.unpackColorSpace="srgb"}catch{}f&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let p=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,i-s*Ae,s,a,o,1,e.RGBA,e.UNSIGNED_BYTE,l)}catch{p=!1}finally{if(f&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u)try{e.unpackColorSpace=d}catch{}}return p},qh=[],Kh=()=>{Fa(),kl++,td=!1;const e=qh[Z]||(qh[Z]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,x.requestFrame())},l2=()=>{ld=!1;const e=qh[Z];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},s2=500;let Hh=-1/0;const fR=()=>jh().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:kr)),f2=()=>{Kh(),x.requestFrame()},Vh=()=>{if(K||!fR())return;const e=performance.now();if(e-Hh<s2){Dp();return}Hh=e;const t=()=>{let r=!1,i=!1;for(const[a,o]of jh()){if(!a||a.isContextLost())continue;if(!o){if(kr)continue;const f=Ae,s=a.getParameter(a.MAX_TEXTURE_SIZE)|0,u=a.MAX_3D_TEXTURE_SIZE?a.getParameter(a.MAX_3D_TEXTURE_SIZE)|0:0,d=F_(a,_t,s,u);if(!d)break;kr=d,r=!0,Ae!==f&&(i=!0,It=Array.from({length:_t},()=>[0,0]));continue}if(i&&o.atlasTex&&(a.deleteTexture(o.atlasTex),o.atlasTex=null,o.cvOk=!1,o.blPyCache=null),o.atlasTex)continue;const l=Zf(a,_t,Ae);l&&(o.atlasTex=l,o.cvOk=!1,o.blPyCache=null,r=!0)}r&&f2()};Z===0?t():he(0,t)};x.glyphPut=(e,t,r)=>{if(!Xe||Xe.key!==e)return!1;Vh();const i=Math.floor(r/Ae);if(i<0||i>=_t||t+Xe.pw>Ae||r-i*Ae+Xe.ph>Ae)return Xe=null,!1;if(J==="webgpu"){const u=mt()?PR(t,r,Xe.img):!1,d=Xe.pw,p=Xe.ph;if(Xe=null,!u)return Kh(),!1;const g=It[i];return g[0]=Math.min(Ae,Math.max(g[0],t+d)),g[1]=Math.min(Ae,Math.max(g[1],r-i*Ae+p)),!0}const a=!!Xe.color;let o=cd(n,kr,t,r,Xe.pw,Xe.ph,Xe.img,a);if(Ot)for(let u=0;u<Je;u++){const d=ae[u];u!==Z&&d&&!d.closed&&d.gl&&(cd(d.gl,d.atlasTex,t,r,Xe.pw,Xe.ph,Xe.img,a)||(o=!1))}const l=Xe.pw,f=Xe.ph;if(Xe=null,!o)return Kh(),!1;const s=It[i];return s[0]=Math.min(Ae,Math.max(s[0],t+l)),s[1]=Math.min(Ae,Math.max(s[1],r-i*Ae+f)),!0},x.glyphPicture=(e,t)=>{if(!Xe||Xe.key!==e)return!1;const r=Xe.pw*Xe.ph;if(t.length<r*4)return!1;const i=Xe.img.data;for(let a=0;a<r*4;a+=4){const o=i[a+3];Xe.color?(t[a]=Math.round(i[a]*o/255),t[a+1]=Math.round(i[a+1]*o/255),t[a+2]=Math.round(i[a+2]*o/255)):t[a]=t[a+1]=t[a+2]=o,t[a+3]=o}return!0};let Yh=null,c2=null,pf=null;x.atlasPut=(e,t,r,i,a)=>{J!=="webgpu"&&Vh();const o=Math.floor(t/Ae);if(r<=0||i<=0||e<0||o<0||o>=_t||e+r>Ae||t-o*Ae+i>Ae)return!1;const l=r*i;if(a.length<l)return!1;if(!pf||l>pf.length){const d=Ae*Ae;let p=pf?pf.length:1024;for(;p<l;)p*=2;p>d&&(p=d),Yh=new ArrayBuffer(p*4),c2=new Uint8Array(Yh),pf=new Uint32Array(Yh)}for(let d=0;d<l;d++)pf[d]=(a[d]&255)*16843009>>>0;const f=c2.subarray(0,l*4);if(J==="webgpu"){if(!mt()||!CR(e,t,r,i,f))return!1;const d=It[o];return d[0]=Math.min(Ae,Math.max(d[0],e+r)),d[1]=Math.min(Ae,Math.max(d[1],t-o*Ae+i)),!0}let s=cd(n,kr,e,t,r,i,f,!1);if(Ot)for(let d=0;d<Je;d++){const p=ae[d];d!==Z&&p&&!p.closed&&p.gl&&!cd(p.gl,p.atlasTex,e,t,r,i,f,!1)&&(s=!1)}if(!s)return!1;const u=It[o];return u[0]=Math.min(Ae,Math.max(u[0],e+r)),u[1]=Math.min(Ae,Math.max(u[1],t-o*Ae+i)),!0};const jh=()=>{const e=[[n,null]];if(Ot)for(let t=0;t<Je;t++){const r=ae[t];t!==Z&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};x.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(Ae*Ae*4));return Math.min(Math.max(2,Math.min(32,t)),Id)},x.atlasPagesNow=e=>e?1:_t,x.atlasPages=(e,t)=>{if(e)return t===1;if(t===_t)return!0;if(t<1||t>x.atlasPagesMost(!1)||J==="pending")return!1;if(J==="webgpu"){if(!mt()||!UR(t))return!1;for(_t=t,It.length=Math.min(It.length,t);It.length<t;)It.push([0,0]);return!0}t<_t&&jt.size&&z1(0,t*Ae,Ae,(_t-t)*Ae);const r=Math.min(t,_t),i=[];let a=!0;for(const[l,f]of jh()){if(!l||l.isContextLost())continue;const s=f?f.atlasTex:kr,u=Zf(l,t);if(!u){a=!1;break}if(s&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),p=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,p),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let g=0;g<r;g++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,s,0,g),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,g,0,0,Ae,Ae);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(p)}if(i.push([l,f,u,s]),l.getError()!==l.NO_ERROR){a=!1;break}}if(!a){for(const[l,,f]of i)l.deleteTexture(f);return!1}let o=!1;for(const[l,f,s,u]of i)f?f.atlasTex=s:kr=s,u?l.deleteTexture(u):o=!0;for(_t=t,It.length=Math.min(It.length,t);It.length<t;)It.push([0,0]);return o&&f2(),!0},window.__mbref={};let ka=null,fi=null,Fn=null;const u2=e=>"#"+(e&16777215).toString(16).padStart(6,"0");x.refBegin=(e,t,r,i)=>{ka=document.createElement("canvas"),ka.width=Math.round(e*r),ka.height=Math.round(t*r),fi=ka.getContext("2d"),fi.fillStyle=u2(i),fi.fillRect(0,0,ka.width,ka.height),fi.scale(r,r)},x.refText=(e,t,r,i,a,o,l,f)=>{for(let u=0;u<5;u++)f[u]=0;if(!fi)return;fi.font=Eo(t,r,i),fi.fillStyle=u2(l),fi.textBaseline="alphabetic",fi.fillText(e,a,o);const s=fi.measureText(e);f[0]=s.width,f[1]=-s.actualBoundingBoxLeft,f[2]=-s.actualBoundingBoxAscent,f[3]=s.actualBoundingBoxRight,f[4]=s.actualBoundingBoxDescent},x.refEnd=e=>ka?(window.__mbref[e]=ka.toDataURL("image/png"),ka=fi=null,!0):!1,x.refFrame=e=>(Fn=e,!0);let kn=!1,Zr=!1,Wi=!1,Da=null,mf=null;const d2=new WeakMap;let hf=0,ud=0,dd=20,ci=null,gf=null;function cR(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",i=r.lastIndexOf(`
`,t-1)+1,a=r.slice(i,t);if(!a)return 0;try{const o=Cr.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if(gf||(gf=Ie.createElement("canvas")?.getContext?.("2d")||null),gf&&typeof gf.measureText=="function"){gf.font=l;let f=a;if(a.includes("	")){f="";for(const s of a)f+=s==="	"?" ".repeat(8-f.length%8):s}return Math.round(gf.measureText(f).width)}}catch{}return e.scrollLeft||0}let La="";function p2(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const Hc=()=>Ao===4&&Dr?Dr:rt,Pa=e=>e!=null&&(e===rt||Dr!=null&&e===Dr);x.setIme=(e,t,r,i,a,o,l,f)=>{kn=e;const s=Hc(),u=s===rt?Dr:rt;if(e&&Zr&&Ie.activeElement===s?ci=[t,r,a]:(ci=null,hf=t,ud=r,dd=a,s===rt&&s.style.width&&(s.style.width=""),s.style.left=`${t}px`,s.style.top=`${r}px`,s.style.height=`${a}px`),u&&(u.value&&(u.value=""),Ie.activeElement===u&&(Vc=!0,u.blur(),Vc=!1)),e&&!Zr){const d=s.value!==o||s.selectionStart!==l||s.selectionEnd!==f;s.value!==o&&(s.value=o),(s.selectionStart!==l||s.selectionEnd!==f)&&s.setSelectionRange(l,f),d&&typeof s.scrollWidth=="number"&&(l===0&&f===0?(s.scrollTop=0,s.scrollLeft=0):l===o.length&&f===o.length&&(s.scrollTop=s.scrollHeight,s.scrollLeft=s.scrollWidth)),La=o}e||(Zr=!1,Wi=!1,ci=null,rt&&rt.style&&(rt.style.width=""),Dr&&Dr.value&&(Dr.value="",s===Dr&&(La="")),Pa(Ie.activeElement)&&Ie.activeElement.blur()),e&&Ie.activeElement!==s&&pd()};const pd=()=>{Da||Hc().focus({preventScroll:!0})},m2={},uR=8,md=[m2,{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"},m2];let Ao=0,Vc=!1;x.imeAction=e=>{const t=md[e]?e:0;if(t===Ao)return;if(md[t]===md[Ao]){Ao=t;return}const r=Zr;r&&h2(!1);const i=Hc();Ao=t;const a=Hc(),o=md[t];for(const l of["inputmode","enterkeyhint","autocorrect"])o[l]?a.setAttribute(l,o[l]):a.removeAttribute(l);i!==a&&(Zr=!1,Wi=!1,ci=null,i&&i.style&&(i.style.width=""),i.value="",La=""),Ie.activeElement===i&&(Zr=!1,Wi=!1,ci=null,i&&i.style&&(i.style.width=""),Vc=!0,i.blur(),Vc=!1),r&&Pe.text(1,"",0,0)},x.imeLetGo=()=>{Zr&&h2(!0)};function h2(e){const t=Hc(),r=t.cloneNode(!1);r.value="",t===rt&&(r.style.width=""),d2.get(t)?.abort(),t.parentNode.insertBefore(r,t),t===rt?rt=r:Dr=r,mf&&mf(r),Zr=!1,Wi=!1,ci=null,La="";const i=Z;let a=!1,o=!1;if(t.addEventListener("compositionend",()=>{a=!0,o&&he(i,()=>$h(t))},{once:!0}),t.blur(),!a){o=!0,Da=t;return}$h(t),e&&pd()}function $h(e){Da===e&&(Da=null,kn&&pd()),e.value="",e.remove()}function dR(e,t,r){const i=Math.min(e.length,t.length);let a=t.length-r;if(a>e.length||!e.endsWith(t.slice(r)))for(a=0;a<i&&e[e.length-1-a]===t[t.length-1-a];)a++;let o=0;for(;o<i-a&&e[o]===t[o];)o++;return o>0&&(t.charCodeAt(o-1)&64512)===55296&&o--,a>0&&(t.charCodeAt(t.length-a)&64512)===56320&&a--,[o,e.length-a,t.slice(o,t.length-a)]}function hd(e){if(!Gn){const t=Q.getBoundingClientRect();Bf=t.left,Of=t.top,Gn=!0,!xr&&typeof t.width=="number"&&typeof t.height=="number"&&(t.width!==rr||t.height!==Bt)&&(bi=!0,x.requestFrame())}return[e.clientX-Bf,e.clientY-Of]}function Qh(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function Jh(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,i=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(i)?e:e+(r-i)}let _f=-1;function en(e,t,r,i,a){if(K)return;const[o,l]=hd(t),f=t.timeStamp>0?t.timeStamp:i!==void 0?i:t.timeStamp;_f=f>0?Jh(f,a!==void 0?a:Qh(t)):f,fu&&e>=10&&Z===0&&(_f=Ng=Math.max(_f,Ng)),pu=Math.max(pu,_f);try{Pe.pointer(e,o,l,r)}finally{_f=-1}}const g2=()=>{const e=Cr.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let xf=null;function _2(e=window,t=0){const r=(T,D,ie,U)=>T.addEventListener(D,re=>he(t,()=>ie(re)),U),i=()=>!!Pe&&!K&&J!=="pending"&&J!=="none"&&(Wo||!au()||vt),a=(T,D,ie,U)=>T.addEventListener(D,re=>he(t,()=>{i()&&ie(re)}),U),o=(T,D)=>D?typeof T=="boolean"?{capture:T,signal:D}:T?{...T,signal:D}:{signal:D}:T,l=T=>T.pointerType==="touch",f=T=>(T.shiftKey?1:0)|(T.ctrlKey?2:0)|(T.altKey?4:0)|(T.metaKey?8:0),s=(T,D=!1)=>{Tf=T,Wo&&Pe&&(D||T!==Pd)&&Pe.key(0,T)};let u=null,d=null;r(e,"pointerdown",()=>{u=null,d=null},!0);const p=(T,D=null)=>(x.menuKept=!0,T(),u={kept:x.menuKept,pid:D},u.kept),g=(T,D)=>{const ie=U=>U.button===2||U.button===0&&U.ctrlKey&&qi()===8&&!l(U)?2:U.button===1?3:0;a(T,"pointerdown",U=>{U.preventDefault(),s(f(U)),Gn=!1;const re=T===Q?Q:Ea||T,ce=U.pointerId|0,qe=ie(U);if(wt.set(ce,{isTouch:l(U),el:re,btn:qe,clientX:U.clientX,clientY:U.clientY,ending:Da}),zf(),t===0&&Hr.delete(U.pointerId),u={kept:!0,pid:ce},re&&typeof re.setPointerCapture=="function")try{re.setPointerCapture(U.pointerId)}catch{}l(U)?(en(10,U,U.pointerId),g2()&&zg()):qe===2?p(()=>en(0,U,2),ce):(U.button===0||U.button===1)&&en(0,U,qe),kn&&pd()},o(void 0,D)),a(T,"pointermove",U=>{if(l(U)){if(t===0&&Hr.has(U.pointerId))return;const re=typeof U.getCoalescedEvents=="function"?U.getCoalescedEvents():null;if(re&&re.length>0)for(let ce=0;ce<re.length;ce++)en(ce+1<re.length?14:11,re[ce],U.pointerId,U.timeStamp,Qh(U));else en(11,U,U.pointerId)}else en(1,U,0)},o(void 0,D)),fu&&t===0&&a(T,"pointerrawupdate",U=>{!pr||!l(U)||!wt.has(U.pointerId|0)||(Hr.has(U.pointerId)||Hr.set(U.pointerId,{down:wt.get(U.pointerId|0),before:null,last:null,next:[],at:null,newest:-1,said:-1,past:!1}),Ev(U))},o(void 0,D)),a(T,"pointerup",U=>{const re=U.pointerId|0,ce=wt.get(re);if(wt.delete(re),zf(),Ui(!0),t===0&&Hr.delete(U.pointerId),d===re){d=null;return}l(U)?(en(12,U,U.pointerId),g2()&&zg()):U.button===0?en(2,U,ce&&ce.btn===2?2:0):(U.button===1||U.button===2)&&en(2,U,ie(U)),ce&&ce.ending&&ce.ending===Da&&$h(Da)},o(void 0,D)),a(T,"touchend",U=>{kn&&U.cancelable&&U.preventDefault()},o({passive:!1},D)),a(T,"pointercancel",U=>(wt.delete(U.pointerId|0),zf(),Ui(!0),t===0&&Hr.delete(U.pointerId),l(U)?en(13,U,U.pointerId):en(3,U,0)),o(void 0,D)),a(T,"pointerleave",U=>{const re=U.relatedTarget,ce=re===Q||re!=null&&(re===Ea||ii.includes(re));U.pointerType==="mouse"&&!ce&&Pe.pointer(7,-1,-1,0)},o(void 0,D)),r(T,"auxclick",U=>{U.button===1&&U.preventDefault()},o(void 0,D)),a(T,"wheel",U=>{const re=U.deltaMode===1?16:U.deltaMode===2?Bt:1,[ce,qe]=hd(U),Ln=(U.shiftKey?1:0)|(U.ctrlKey?18:0)|(U.altKey?4:0)|(U.metaKey?8:0);Be&&(Be.wheelUntil=performance.now()+Za),Ub=performance.now()+vT,x.wheelKept=!0,Pe.wheel(ce,qe,U.deltaX*re,U.deltaY*re,(U.deltaMode===1?4:0)|Ln<<4),(!U.ctrlKey||x.wheelKept)&&U.preventDefault()},o({passive:!1},D))};xf=g;const m={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},h={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},_=T=>/^Key[A-Z]$/.test(T)?T.slice(3).toLowerCase():/^Digit[0-9]$/.test(T)?T.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[T]||"",v=new Set(["r","w","t","n","l","q","v"]),b=new Set(["Shift","Control","Alt","Meta","OS"]),w=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),y=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),E=new Map;mg.set(t,E);const A=new Map,R=T=>{b.has(T.key)&&s(f(T),!0)},M=new Map,F=(T,D)=>nv?.(T,D.location,D.keyCode,D.mods,D.code,D.key),S=T=>({location:T.location|0,keyCode:T.keyCode|0,code:T.code||"",key:T.key||"Unidentified",mods:f(T)|(T.getModifierState?.("CapsLock")?16:0)|(T.getModifierState?.("NumLock")?32:0)}),k=T=>T.isComposing||T.keyCode===229?4:0;let C=null;const H=()=>{if(!C)return;const{k:T,flags:D,timer:ie}=C;C=null,e.clearTimeout(ie),!(!yd||!kn)&&(M.set(T.code,T),F(D,T))},L=T=>{if(!yd||!kn||!Pa(T.target))return;const D=S(T),ie=1|(T.repeat?2:0)|k(T);if(C){if(D.code==="ControlLeft")return;D.code==="AltRight"&&(D.key==="AltGraph"||T.getModifierState?.("AltGraph"))?(e.clearTimeout(C.timer),C=null):H()}if(D.code==="ControlLeft"&&!M.has(D.code)&&/win/i.test(navigator.userAgentData?.platform||navigator.platform||"")){if(T.getModifierState?.("AltGraph"))return;C={k:D,flags:ie,timer:e.setTimeout(()=>he(t,H),50)};return}M.set(D.code||D.key,D),F(ie,D)},I=T=>{H();const D=S(T);if(!M.delete(D.code||D.key)){if(D.code!=="PrintScreen"||!yd||!kn||!Pa(T.target))return;F(1,D)}if(T.key==="Meta"&&qi()===8)for(const[ie,U]of[...M].reverse())y.has(U.code)||w.has(U.key)||(M.delete(ie),F(16,{...U,mods:D.mods}));F(k(T),D)},B=()=>{C&&e.clearTimeout(C.timer),C=null,M.size&&(M.clear(),F(8,{location:0,keyCode:0,mods:0,code:"",key:""}))};a(e,"keydown",T=>{if(L(T),(T.key==="Meta"||T.key==="OS")&&qi()===8){for(const D of E.values())D.meta=!0;for(const D of A.values())D.meta=!0}else if(!w.has(T.key)&&!y.has(T.code)){const D=T.code||T.key;D&&(E.set(D,{meta:!!T.metaKey}),pg=pg+1&2147483647)}R(T)},!0),a(e,"keyup",T=>{I(T),R(T)},!0);const q=T=>we?.(Gv,0,T?1:0),z=(T,D,ie)=>{D&&T&&A.set(T.code||T.key,{code:D,meta:!!T.metaKey}),Pe.key(D,ie|(T?.repeat?262144:0))};let W=!0,X=null;const V=(T,D,ie)=>{W=p(()=>z(T,D,ie)),X=u,W&&T.preventDefault()},$=T=>!!T?.closest?.("#a11y"),se=T=>!Pa(T)&&!$(T)&&(!!T?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(T?.tagName)),ne=(T,D)=>{Pe.key(T,D),we?.(vu,T,D)},de=()=>{if(E.clear(),B(),q(!1),A.size){const T=[...A.values()];A.clear();for(const D of T)we?.(vu,D.code,0)}s(0,!0)};a(e,"keyup",T=>{if(T.key==="Meta"||T.key==="OS"){if(qi()===8)for(const[U,re]of E)re.meta&&E.delete(U)}else{const U=T.code||T.key;U&&E.delete(U)}if(T.code==="Space"&&q(!1),T.isComposing||T.keyCode===229)return;if(T.key==="Meta"||T.key==="OS"){if(qi()===8){const U=f(T),re=[];for(const[ce,qe]of A)qe.meta&&(A.delete(ce),re.push(qe.code));for(const ce of re)we?.(vu,ce,U)}return}const D=T.code||T.key;if(T.key==="ContextMenu"&&W&&!se(T.target)&&T.preventDefault(),X&&(T.key==="ContextMenu"||T.key==="F10")){const U=X;X=null,e.setTimeout(()=>he(t,()=>{u===U&&(u=null)}),100)}const ie=A.get(D);ie&&(A.delete(D),we?.(vu,ie.code,f(T)))},!0),r(e,"contextmenu",T=>{if(T.defaultPrevented||se(T.target))return;const D=u;if(u=null,wt.size>(D&&wt.has(D.pid)?1:0)||(D?D.kept:$(T.target))){T.preventDefault();return}if(!D)return;const U=D.pid===null?void 0:wt.get(D.pid);if(U){wt.delete(D.pid),Ui(!0),d=D.pid;try{U.el.releasePointerCapture(D.pid)}catch{}en(3,T,0)}de()}),r(e,"blur",()=>{u=null,de()});let _e=0,xe=!1,te=NaN,G=NaN,j=null;const fe=T=>{const D=T.dataTransfer&&T.dataTransfer.types;return D?typeof D.contains=="function"&&!Array.isArray(D)?D.contains("Files"):Array.from(D).includes("Files"):!1},pe=T=>{T.wid=t,x.post("invar.drop",JSON.stringify(T),null)},Fe=T=>{xe=!0;const[D,ie]=hd(T);if(D===te&&ie===G)return;te=D,G=ie;const U=JSON.stringify({type:"over",x:D,y:ie,wid:t});if(j&&mr.length>0&&mr[mr.length-1]===j){j[1]=U,j[3]=bu("invar.drop")+bu(U);return}const re=mr.length;x.post("invar.drop",U,null),j=mr.length===re+1?mr[re]:null},je=T=>{const D=xe;_e=0,xe=!1,te=NaN,G=NaN,j=null,D&&T&&pe({type:"left"})};r(e,"dragenter",T=>{fe(T)&&(T.preventDefault(),_e++,Fe(T))}),r(e,"dragover",T=>{if(fe(T)){if(T.preventDefault(),T.dataTransfer)try{T.dataTransfer.dropEffect="copy"}catch{}Fe(T)}}),r(e,"dragleave",T=>{xe&&(_e=Math.max(0,_e-1),_e===0&&je(!0))}),r(e,"drop",T=>{if(!fe(T)){je(!0);return}T.preventDefault(),je(!1);const[D,ie]=hd(T),U=x.dropFiles(T.dataTransfer);U>0?pe({type:"drop",x:D,y:ie,pick:U,paths:[]}):pe({type:"left"})}),r(e,"blur",()=>je(!0)),r(e,"pagehide",()=>{E.clear(),mg.delete(t)}),r(Ie,"visibilitychange",()=>{Ie.hidden&&de()});const Ue=T=>qi()===8?T.metaKey:T.ctrlKey,$e=(T,D)=>Ue(T)&&(v.has(D)&&!(D==="l"&&T.shiftKey)||!T.altKey&&!(T.ctrlKey&&T.metaKey)&&["+","=","-","0"].includes(D)),pt=T=>{if(qi()!==8||!T.ctrlKey||T.metaKey)return 0;const D=/^[a-z]$/i.test(T.key)?T.key.toLowerCase():/^Key[A-Z]$/.test(T.code)?T.code.slice(3).toLowerCase():T.key;return T.altKey?{b:20,f:21}[D]||0:T.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(D)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[D]||0},be=[],N=(T,D,ie=a)=>be.push([T,D,ie]);N("keydown",T=>{if(T.isComposing||T.keyCode===229)return;const D=f(T);if(Io&&h[T.key]){const re=h[T.key];if(re===54||re===51&&D===1){V(T,re,D);return}z(T,re,D),T.preventDefault();return}if(Io&&(T.metaKey||T.ctrlKey||T.altKey)&&!m[T.key]){if(T.getModifierState?.("AltGraph")&&!T.metaKey)return;const ce=T.key.length===1&&T.key.charCodeAt(0)>=32&&T.key.charCodeAt(0)<127?T.key.toLowerCase():_(T.code);ce&&!$e(T,ce)&&(z(T,1e3+ce.charCodeAt(0),D),T.preventDefault());return}if(!Io&&qi()===8&&T.ctrlKey&&!T.altKey&&!T.metaKey&&!T.shiftKey&&T.key.toLowerCase()==="o"){z(T,7,1),Pe.key(3,0),T.preventDefault();return}const ie=!Io&&pt(T);if(ie){z(T,ie,T.shiftKey?1:0),T.preventDefault();return}if((T.metaKey||T.ctrlKey)&&!m[T.key]){const re=T.key.toLowerCase(),ce=Ue(T)?{a:12,c:13,x:14}[re]:void 0;ce?(z(T,ce,D),T.preventDefault()):re.length===1&&!$e(T,re)&&(z(T,1e3+re.charCodeAt(0),D),T.preventDefault());return}if(!Io&&T.key==="F10"&&D===1){V(T,51,D);return}const U=m[T.key];if(U===54){V(T,U,D);return}U&&(z(T,U,D),T.preventDefault())}),a(e,"keydown",T=>{const D=T===wd;if(D&&(wd=null),T.defaultPrevented&&!D||Pa(T.target)||kn||T.isComposing||T.keyCode===229||T.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(T.target?.tagName)||!Io&&T.altKey&&!T.shiftKey&&!T.ctrlKey&&!T.metaKey&&T.key==="ArrowLeft"&&P2(T))return;const ie=f(T);if(!Io&&T.key==="F10"&&ie===1){V(T,51,ie);return}const U=m[T.key];if(U===54){V(T,U,ie);return}if(U){z(T,U,ie),T.preventDefault();return}const re=T.key.length===1?T.key.toLowerCase():"";if(!re||$e(T,re))return;T.code==="Space"&&!T.repeat&&q(!0);const ce=Ue(T)?{a:12,c:13,x:14}[re]:void 0;z(T,ce??1e3+re.charCodeAt(0),ie),T.preventDefault()}),a(e,"mouseup",T=>{T.button===3&&P2(T)}),N("input",(T,D)=>{if(T.isComposing||Zr)return;const ie=La,U=D.value;La=U;const[re,ce,qe]=dR(ie,U,D.selectionStart);if(re===ce&&qe===`
`){ne(7,0);return}ce>re&&Pe.text(3,"",re,ce),(ce>re||qe)&&Pe.text(0,qe,0,0)}),N("blur",()=>{!Vc&&kn&&Td()>0&&!Pa(Ie.activeElement)&&(Pe.text(7,"",0,0),x.requestFrame())},r);const ee=T=>{const D=[...T.clipboardData?.files||[]],ie=Ao===uR&&kn&&Pa(T.target),U=D.length||ie?$R(T.clipboardData?.getData("text/html")):"";if(D.length||U){const re={files:D,html:U,text:T.clipboardData.getData("text/plain")||""};$c=re,ne(1118,qi()),!D.length&&$c===re&&($c=null)}else{const re=T.clipboardData?.getData("text/plain")||"";if(re&&Pa(T.target))Pe.text(8,re,0,0);else if(re)return}T.preventDefault()};N("paste",ee),a(e,"paste",T=>{Pa(T.target)||ee(T)}),N("compositionstart",(T,D)=>{if(Zr=!0,Wi=!1,ci=null,D===rt){const ie=cR(D),U=Math.max(D.scrollWidth||0,ie)+1024;D.style.left=`${hf-ie}px`,D.style.width=`${U}px`,D.scrollLeft=0}}),N("compositionupdate",T=>{const D=T.data||"";D&&(Wi=!0),Pe.text(1,D,D.length,0)}),N("compositionend",(T,D)=>{const ie=Wi;Zr=!1,Wi=!1;const U=ci;if(ci=null,D===rt&&(D.style.width=""),U&&(T.data||!ie)){const[re,ce,qe]=U;hf=re,ud=ce,dd=qe,D.style.left=`${re}px`,D.style.top=`${ce}px`,D.style.height=`${qe}px`}else D===rt&&(D.style.left=`${hf}px`);La=D.value,Pe.text(1,"",0,0),T.data&&Pe.text(0,T.data,0,0)}),mf=T=>{const D=typeof AbortController=="function"?new AbortController:null;D&&d2.set(T,D);for(const[ie,U,re]of be)re(T,ie,ce=>U(ce,T),D?{signal:D.signal}:void 0)};for(const T of[rt,Dr])T&&mf(T);const oe=()=>he(t,()=>{bi=!0,Gn=!1,x.requestFrame()});if(r(e,"resize",oe),r(e,"scroll",()=>{Gn=!1}),t===0){const T=()=>{const D=Yd(e);(D===null||vi===null||jd(D,vi))&&!xr&&Ze<0&&Ji===0&&(Ji=performance.now()+1500,ts=180),oe()};r(e,"orientationchange",T),e.screen&&e.screen.orientation&&typeof e.screen.orientation.addEventListener=="function"&&r(e.screen.orientation,"change",T)}e.visualViewport&&(r(e.visualViewport,"resize",oe),r(e.visualViewport,"scroll",()=>{Gn=!1,x.requestFrame()}));const ge=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),Te=T=>{if(K)return;if(qt)try{qt.abort()}catch{}qt=typeof AbortController=="function"?new AbortController:null;const D=qt?qt.signal:void 0;if(Ht){try{Ht.disconnect()}catch{}Ht=null}if(g(T,D),t===0){const ie=du.get(T)||T;ie.addEventListener("webglcontextlost",_R,o(void 0,D)),ie.addEventListener("webglcontextrestored",()=>he(0,xR),o(void 0,D))}else T.addEventListener("webglcontextlost",ie=>{K||(ie.preventDefault(),he(t,sp))},o(void 0,D)),T.addEventListener("webglcontextrestored",()=>{K||he(t,()=>{K||(eo(),Ms(),$t=-1,ae[t]&&ae[t].texs&&ae[t].texs.clear(),dg(),x.requestFrame())})},o(void 0,D));ge&&(Ht=new ge(oe),Ht.observe(T))};if(Ka=Te,Te(Q),e.matchMedia){let T;const D=()=>{T&&T.removeEventListener("change",ie),T=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),T.addEventListener("change",ie)},ie=()=>{D(),x.requestFrame()};D()}}const pR=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];x.setCursor=e=>{Ie.body.style.cursor=pR[e]||"default"},x.setSystemTip=e=>{const t=Q||Ie.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},x.clipboardSet=e=>x.clipboardSetThen(e),x.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},x.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,i=typeof t=="string"&&t.length>0;if(!r&&!i)return Promise.resolve(!1);const a=navigator.clipboard;if(!a)return Promise.resolve(!1);try{if(i&&a.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),a.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&a.writeText?a.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function x2(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function b2(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function v2(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const i=r.width,a=r.height;if(!(i>0&&a>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const f=new OffscreenCanvas(i,a),s=f.getContext("2d");if(!s)throw new Error("no 2d context");return s.drawImage(r,0,0),f.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=i,o.height=a;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((f,s)=>o.toBlob(u=>u?f(u):s(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}x.clipboardImageThen=e=>{const t=x2(),r=b2();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const i=v2(e);return i?t.write([new r({"image/png":i})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Zh=0;const Mo=new Map;function w2(){if(!Mo.size)return;const e=Array.from(Mo.values());Mo.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}x.clipboardImageBegin=e=>{if(K)return 0;const t=x2(),r=b2();if(!t||!t.write||!r)return 0;let i,a;const o=new Promise((d,p)=>{i=d,a=p});o.catch(()=>{});const l=Zh=Zh>=1073741823?1:Zh+1,f={resolveBlob:i,rejectBlob:a,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},s=d=>{if(f.doneFired||f.cancelled||K)return;f.doneFired=!0,Mo.delete(l),f.blobSettled||(f.blobSettled=!0,f.rejectBlob(new Error(d?"write settled early":"write rejected")));const p=f.onDone;f.onDone=null,p&&p(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return f.cancelled=!0,f.blobSettled=!0,f.onDone=null,a(d),0}return Mo.set(l,f),Promise.resolve(u).then(()=>s(!0),()=>s(!1)),l},x.clipboardImageFinish=(e,t)=>{const r=Mo.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||K)){r.finishCalled=!0;try{const i=v2(t);if(!i){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof i.then=="function"){i.then(a=>{r.cancelled||K||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(a))},a=>{r.cancelled||K||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(a))});return}r.blobSettled=!0,r.resolveBlob(i)}catch(i){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))}}},x.clipboardImageCancel=e=>{const t=Mo.get(e);t&&(Mo.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let Mr=null,E2=[];x.textMenuOwn=e=>{E2=e?e.split(`
`).slice(0,8):[]},x.textMenu=(e,t,r,i,a,o)=>{if(!e){Mr&&(Mr.remove(),Mr=null);return}if(!Mr){Mr=document.createElement("div"),Mr.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])Mr.addEventListener(d,p=>p.stopPropagation());document.body.append(Mr)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),f=[[1,l?"\u526A\u5207":"Cut",()=>Pe.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>Pe.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,qi())],[8,l?"\u5168\u9009":"Select all",()=>Pe.key(12,0)],...E2.map((d,p)=>[64,d,()=>Pe.key(60+p,0)])];Mr.replaceChildren();for(const[d,p,g]of f){if(!(o&d)||!p)continue;const m=document.createElement("button");m.textContent=p,m.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",m.addEventListener("click",h=>{h.stopPropagation(),Mr&&(Mr.remove(),Mr=null),g(),x.requestFrame()}),Mr.append(m)}const s=Q.getBoundingClientRect(),u=r-48;Mr.style.left=s.left+t+i/2+"px",Mr.style.top=s.top+(u>=8?u:r+a+12)+"px"};const y2=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;x.wordAt=(e,t)=>{if(!y2)return-1;const r=y2.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},x.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),x.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>Ag&&t.splice(0,t.length-Ag)},x.benchMode=()=>Number(Dd.get("bench")||0),x.exit=e=>{window.__done=e,document.title="DONE "+e},x.eventTime=()=>_f;const eg=new Map,So=new Map,gd=[];let Ca=0,Ye=0,Fo=!1,ko=!1;function tg(e){!Nr||!Nr.u||!Nr.u.u_gamut||Nr.gamutSent!==e&&(n.uniform1f(Nr.u.u_gamut,e),Nr.gamutSent=e)}function T2(e,t,r){let i=Ye?1:0;if(e>0&&t){let a;if(r!==void 0)a=r?1:0;else if(e<=ve)a=t.gamutP3?1:0;else if(t.gamutP3!==void 0)a=t.gamutP3?1:0;else return i;a&&!Ye?i|=2:!a&&Ye&&(i|=4)}return i}function mR(e){const t=e||(typeof window<"u"?window:null);try{return!!(t&&typeof t.matchMedia=="function"&&t.matchMedia("(color-gamut: p3)").matches)}catch{return!1}}function Xl(){const e=Ye,r=Ca===1&&mR(Cr||(typeof window<"u"?window:null))?1:0;if(mt()&&Ce&&Ce.ctx&&Ee&&Ee.device&&!Ee.lost){if((r?!ko:ko)||Ye!==r){const i=o=>{const l={device:Ee.device,format:Ee.surfFmt,alphaMode:"premultiplied",usage:G2};return o&&(l.colorSpace=o),l};let a=!1;if(r)try{Ce.ctx.configure(i("display-p3")),a=!0}catch{try{Ce.ctx.configure(i())}catch{}}else try{Ce.ctx.configure(i())}catch{}if(ko=a,Ye=a?1:0,Ye!==e){Bu(),Ce.blPyCache=null,Ce.cvOk=!1,Ce.swapOk=!1,Ce.solidBundle=null,dt=!0;for(const o of tt.values())o&&o.shown&&Sl(o)&&Bc(o,o.layerView);x.requestFrame()}}return}if(n&&!(n.isContextLost&&n.isContextLost())){if((r?!Fo:Fo)||Ye!==r){let i=!1;if(r){if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="display-p3",i=n.drawingBufferColorSpace==="display-p3"}catch{}if(i&&"unpackColorSpace"in n)try{n.unpackColorSpace="display-p3"}catch{}}else{if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in n)try{n.unpackColorSpace="srgb"}catch{}}if(Fo=!!(r&&i),Ye=Fo?1:0,Ye!==e){if(Z!==0&&ae[Z]&&ae[Z].texs)for(const[a,o]of ae[Z].texs)a>yr&&a<=Rl&&o&&(o.gen=-1);Bu(),gr=null,lt=!1,dt=!0,gt++;for(const a of tt.values())a&&a.shown&&Sl(a)&&Bc(a,a.layerView);x.requestFrame()}}return}Ye=0}function R2(){if(!ae[0]){Xl();return}for(let e=0;e<Je;e++){const t=ae[e];!t||e!==0&&(t.closed||t.closing)||he(e,Xl)}}let bf=null;function A2(e){if(!e||e.closed||e.closing||e.p3Unsub||Ca!==1)return;const t=e.win;if(!(!t||typeof t.matchMedia!="function"))try{const r=t.matchMedia("(color-gamut: p3)");if(!r)return;const i=e.wid,a=()=>{Ca===1&&!e.closed&&!e.closing&&he(i,Xl)};typeof r.addEventListener=="function"?(r.addEventListener("change",a),e.p3Unsub=()=>{try{r.removeEventListener("change",a)}catch{}}):typeof r.addListener=="function"&&(r.addListener(a),e.p3Unsub=()=>{try{r.removeListener(a)}catch{}})}catch{}}function M2(e){if(!(!e||!e.p3Unsub)){try{e.p3Unsub()}catch{}e.p3Unsub=null}}function S2(){if(bf){try{bf()}catch{}bf=null}for(let e=1;e<Je;e++)ae[e]&&M2(ae[e])}function hR(){if(Ca!==1){S2();return}if(!bf&&typeof window<"u"&&typeof window.matchMedia=="function")try{const e=window.matchMedia("(color-gamut: p3)");if(e){const t=()=>{Ca===1&&R2()};typeof e.addEventListener=="function"?(e.addEventListener("change",t),bf=()=>{try{e.removeEventListener("change",t)}catch{}}):typeof e.addListener=="function"&&(e.addListener(t),bf=()=>{try{e.removeListener(t)}catch{}})}}catch{}for(let e=1;e<Je;e++){const t=ae[e];t&&!t.closed&&!t.closing&&A2(t)}}x.setColorGamut=e=>{const t=e|0;return t!==0&&t!==1?!1:(Ca=t,hR(),R2(),!0)},x.surfaceGamut=()=>Ye?1:0;let Yc=null,rg=null,_d=null;const Do=[],Lo=()=>{Yc=null},F2=()=>{for(const e of Do)try{e()}catch{}Do.length=0,Yc=null,rg=null,_d=null},gR=e=>{if(_d===e)return Do.length>0;if(F2(),_d=e,typeof window<"u"&&typeof window.addEventListener=="function"){window.addEventListener("resize",Lo,{passive:!0}),Do.push(()=>{try{window.removeEventListener("resize",Lo)}catch{}});const t=window.visualViewport;t&&typeof t.addEventListener=="function"&&(t.addEventListener("resize",Lo,{passive:!0}),Do.push(()=>{try{t.removeEventListener("resize",Lo)}catch{}}))}if(typeof MutationObserver=="function"&&e)try{const t=new MutationObserver(Lo);t.observe(e,{attributes:!0}),Do.push(()=>{try{t.disconnect()}catch{}})}catch{}return typeof document<"u"&&document.fonts&&typeof document.fonts.addEventListener=="function"&&(document.fonts.addEventListener("loadingdone",Lo),Do.push(()=>{try{document.fonts.removeEventListener("loadingdone",Lo)}catch{}})),Do.length>0},k2=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=eg.get(e);if(!t&&(t=matchMedia(e),eg.set(e,t),t)){const r=i=>{So.set(e,!!(i&&"matches"in i?i.matches:t.matches)),Lo(),x.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),So.set(e,!!t.matches),gd.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),So.set(e,!!t.matches),gd.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var D2=()=>{for(const e of gd)e();gd.length=0,eg.clear(),So.clear(),F2(),S2(),Ca=0,Ye=0,Fo=!1,ko=!1};if(x.fontScale=()=>{if(typeof window>"u"||typeof document>"u"||!document.documentElement)return 1;const e=document.documentElement,t=window.devicePixelRatio||1;if(Yc!==null&&_d===e&&rg===t)return Yc;const r=gR(e);let i=1;try{const a=parseFloat(window.getComputedStyle(e).fontSize);Number.isFinite(a)&&a>4&&a<128&&(i=a/16)}catch{}return r&&(Yc=i,rg=t),i},x.mediaMatches=e=>{if(So.has(e))return So.get(e);const t=k2(e);return So.has(e)?So.get(e):!!(t&&t.matches)},x.reduceTransparency=()=>x.mediaMatches("(prefers-reduced-transparency: reduce)"),x.increaseContrast=()=>x.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])k2(e);x.gpuMs=()=>-1,x.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let ng=null,L2=!1;x.setBack=e=>{ng=e},x.backEnabled=e=>{L2=e};const P2=e=>!ng||!L2?!1:(e.preventDefault(),ng(2,0,1,0),!0);let Po=null,vf=!1;const _R=e=>{K||(e.preventDefault(),e0(!0),!K&&(zs(),po.clear(),he(0,sp),Po&&requestAnimationFrame(()=>{!K&&Po&&Po.restoreContext()})))},xR=()=>{if(!K){if(_t=1,It=[[0,0]],eo(),Ot)for(let e=0;e<Je;e++){const t=ae[e];e===Z||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=Zf(t.gl,1,Ae),t.cvOk=!1,t.blPyCache=null)}Ms(),zs(),O1(),po.clear();for(const e of Jn.values())e.prog=null;bc=null,Zn=null,Is=null,Bs=null,Os=null,Gs=null,Mt=null,$t=-1,Th(),Ar(),Ra++;for(const e of tt.values())e.tex=null,e.uploadedGen=0,e.recoverOomRetries=0,e.recoverOomExhaustedGen=0,Sl(e)||Fl(e,!0);for(const[e,t]of ft)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),ss.delete(at+":"+e),Uo(e),t.pdf?mh(e,t):G0(e,t.bytes||t.blob,t.maxPx));Po=null,vf=!0,!(we&&(we(rp,0,0),K))&&x.requestFrame()}};x.drive=e=>st.drive(e);const bR=4*1024*1024;let O=null,Y=0,ig=42;const Xr=new Map;let C2=1;const U2=typeof TextDecoder<"u"?new TextDecoder:null,xd=e=>{if(U2)return U2.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let zl=null;function vR(){if(O)return Promise.resolve(O);if(zl)return zl;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=Jc||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),zl=fetch(t).then(i=>i.ok&&!(i.headers.get("content-type")||"").includes("text/html")?i.arrayBuffer():null).then(i=>{if(!i||i.byteLength<8)return null;const a=new Uint8Array(i,0,4);return a[0]!==0||a[1]!==97||a[2]!==115||a[3]!==109?null:WebAssembly.instantiate(i,{})}).then(i=>{if(!i)return null;const a=i.instance.exports,o=a.ghostty_alloc(0,4096);if(!o)return null;O=a,Y=o;try{const l=a.ghostty_type_json(),f=new Uint8Array(a.memory.buffer);let s=l;for(;f[s]!==0;)s++;const d=JSON.parse(xd(f.subarray(l,s)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(ig=d)}catch{}return O}).then(i=>(i||(zl=null),i)).catch(()=>(zl=null,null)),zl}catch{return zl=null,Promise.resolve(null)}}function N2(e){const t=new DataView(O.memory.buffer),r=new Uint8Array(O.memory.buffer),i=Y+440,a=l=>(t.setUint16(i,l,!0),r[i+2]=0,O.ghostty_terminal_get(e.term,30,i)===0&&r[i+2]!==0);let o=0;return a(1)&&(o|=1),a(2004)&&(o|=2),r[Y]=0,O.ghostty_terminal_get(e.term,11,Y)===0&&r[Y]!==0&&(o|=4),t.setInt32(Y,0,!0),O.ghostty_terminal_get(e.term,6,Y)===0&&t.getInt32(Y,!0)===1&&(o|=8),a(1007)&&(o|=16),a(1004)&&(o|=32),O.ghostty_terminal_get(e.term,31,Y+112)===0&&(o|=64),r[Y]=1,(O.ghostty_terminal_get(e.term,32,Y)!==0||r[Y]!==0)&&(o|=128),o}function I2(e,t){if(!O)return null;const r=e>0?e:1,i=t>0?t:1;if(O.ghostty_terminal_new(0,Y,r,i)!==0)return null;const a=new DataView(O.memory.buffer).getUint32(Y,!0);if(O.ghostty_render_state_new(0,Y)!==0)return O.ghostty_terminal_free(a),null;const o=new DataView(O.memory.buffer).getUint32(Y,!0);if(O.ghostty_render_state_row_iterator_new(0,Y)!==0)return O.ghostty_render_state_free(o),O.ghostty_terminal_free(a),null;const l=new DataView(O.memory.buffer).getUint32(Y,!0);if(O.ghostty_render_state_row_cells_new(0,Y)!==0)return O.ghostty_render_state_row_iterator_free(l),O.ghostty_render_state_free(o),O.ghostty_terminal_free(a),null;const f=new DataView(O.memory.buffer).getUint32(Y,!0);new DataView(O.memory.buffer).setUint32(Y,bR,!0),O.ghostty_terminal_set(a,28,Y);let s=0,u=0;return O.ghostty_mouse_encoder_new(0,Y)===0&&(s=new DataView(O.memory.buffer).getUint32(Y,!0),new Uint8Array(O.memory.buffer)[Y]=1,O.ghostty_mouse_encoder_set(s,5,Y)),O.ghostty_mouse_event_new(0,Y)===0&&(u=new DataView(O.memory.buffer).getUint32(Y,!0)),{term:a,render:o,rowIt:l,cells:f,mouse:s,mouseEv:u}}function B2(e,t){const r=t.length;if(r<=2816)new Uint8Array(O.memory.buffer).set(t,Y+1280),O.ghostty_terminal_vt_write(e.term,Y+1280,r);else{const i=O.ghostty_alloc(0,r);if(!i)return;new Uint8Array(O.memory.buffer).set(t,i),O.ghostty_terminal_vt_write(e.term,i,r),O.ghostty_free(0,i,r)}e.mouseSynced=!1}x.termOpen=(e,t)=>{const r=e>0?e:1,i=t>0?t:1;if(!O){const l=C2++,f={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return Xr.set(l,f),vR().then(s=>{const u=Xr.get(l);if(!u||!u.pending)return;const d=s?I2(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,x.requestFrame();return}Object.assign(u,d),u.pending=!1;const p=u.pendingOps;u.pendingOps=[];for(let g=0;g<p.length;g++){const m=p[g];m.op==="write"?B2(u,m.data):m.op==="resize"?(O.ghostty_terminal_resize(u.term,m.cols,m.rows,m.cw,m.ch),u.mouseSynced=!1):m.op==="scroll"&&O2(u,m.kind,m.value)}x.requestFrame()}),l}const a=I2(r,i);if(!a)return 0;const o=C2++;return Xr.set(o,{...a,pending:!1,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},x.termWrite=(e,t)=>{const r=Xr.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}O&&B2(r,t)}},x.termResize=(e,t,r,i,a)=>{const o=Xr.get(e);if(!o||o.closed)return;const l=t>0?t:1,f=r>0?r:1,s=i>0?i:8,u=a>0?a:16;if(o.pending){o.cols=l,o.rows=f,o.pendingOps.push({op:"resize",cols:l,rows:f,cw:s,ch:u});return}O&&(O.ghostty_terminal_resize(o.term,l,f,s,u),o.mouseSynced=!1)},x.termModes=e=>{const t=Xr.get(e);return t&&t.closed?-1:t&&!t.pending&&O?N2(t):0},x.termFrame=(e,t)=>{const r=Xr.get(e);if(!r||r.pending||r.closed||!O||O.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let i=new DataView(O.memory.buffer),a=new Uint8Array(O.memory.buffer);t&1&&(i.setInt32(Y,2,!0),O.ghostty_render_state_set(r.render,1,Y)),O.ghostty_render_state_get(r.render,1,Y);const o=i.getUint16(Y,!0);O.ghostty_render_state_get(r.render,2,Y);const l=i.getUint16(Y,!0);O.ghostty_render_state_get(r.render,3,Y);const f=i.getInt32(Y,!0);a[Y]=0,O.ghostty_render_state_get(r.render,11,Y);const s=a[Y]!==0;a[Y]=0,O.ghostty_render_state_get(r.render,14,Y);const u=a[Y]!==0;a[Y]=0,O.ghostty_render_state_get(r.render,12,Y);const d=a[Y]!==0;i.setInt32(Y,1,!0),O.ghostty_render_state_get(r.render,10,Y);const p=i.getInt32(Y,!0);let g=0,m=0,h=!1;u&&(O.ghostty_render_state_get(r.render,15,Y),g=i.getUint16(Y,!0),O.ghostty_render_state_get(r.render,16,Y),m=i.getUint16(Y,!0),a[Y]=0,O.ghostty_render_state_get(r.render,17,Y),h=a[Y]!==0);const _=O.ghostty_terminal_get(r.term,18,Y)===0,v=_?a[Y]:0,b=_?a[Y+1]:0,w=_?a[Y+2]:0,y=O.ghostty_terminal_get(r.term,19,Y)===0,E=y?a[Y]:0,A=y?a[Y+1]:0,R=y?a[Y+2]:0,M=O.ghostty_terminal_get(r.term,20,Y)===0,F=M?a[Y]:0,S=M?a[Y+1]:0,k=M?a[Y+2]:0;let C=0;s&&u&&(C|=1),d&&(C|=2),h&&(C|=4),M&&(C|=8),_&&(C|=16),y&&(C|=32);const H=N2(r);i=new DataView(O.memory.buffer),a=new Uint8Array(O.memory.buffer);const L=Y+16;i.setBigUint64(L,0n,!0),i.setBigUint64(L+8,0n,!0),i.setBigUint64(L+16,0n,!0),O.ghostty_terminal_get(r.term,9,L);const I=Number(i.getBigUint64(L,!0)&0xffffffffn)>>>0,B=Number(i.getBigUint64(L+8,!0)&0xffffffffn)>>>0,q=Number(i.getBigUint64(L+16,!0)&0xffffffffn)>>>0;let z=r.buf,W=0;const X=Fe=>{if(W+Fe<=z.length)return;let je=z.length*2;for(;je<W+Fe;)je*=2;const Ue=new Uint8Array(je);Ue.set(z.subarray(0,W)),z=r.buf=Ue},V=Fe=>{X(1),z[W++]=Fe&255},$=Fe=>{X(2),z[W++]=Fe&255,z[W++]=Fe>>>8&255},se=Fe=>{X(4),z[W++]=Fe&255,z[W++]=Fe>>>8&255,z[W++]=Fe>>>16&255,z[W++]=Fe>>>24&255};V(1),V(f===2?2:f===1?1:0),$(o),$(l),$(g),$(m),V(p>=0&&p<=3?p:1),V(C),$(H),V(v),V(b),V(w),V(E),V(A),V(R),V(F),V(S),V(k),V(0),se(I),se(B),se(q);const ne=W;$(0),se(0);let de=0,_e=!1;const xe=Y+512,te=Y+256,G=Y+160,j=Y+176,fe=Y+192,pe=BigInt(ig);if(f!==0&&(i.setUint32(Y,r.rowIt,!0),O.ghostty_render_state_get(r.render,4,Y)===0))for(;O.ghostty_render_state_row_iterator_next_dirty(r.rowIt,Y);){i=new DataView(O.memory.buffer),a=new Uint8Array(O.memory.buffer);const Fe=i.getUint16(Y,!0);i.setUint32(te,8,!0);let je=65535,Ue=65535;O.ghostty_render_state_row_get(r.rowIt,4,te)===0&&(je=i.getUint16(te+4,!0),Ue=i.getUint16(te+6,!0)),$(Fe),$(je),$(Ue);const $e=W;$(0);let pt=0;if(i.setUint32(Y,r.cells,!0),O.ghostty_render_state_row_get(r.rowIt,3,Y)===0){let be=0;for(;O.ghostty_render_state_row_cells_next(r.cells);){const N=be++;let ee=0;if(O.ghostty_render_state_row_cells_get(r.cells,1,Y)===0){const mi=i.getBigUint64(Y,!0);ee=Number(mi>>pe&3n)}if(ee===2||ee===3)continue;i.setUint32(j,fe,!0),i.setUint32(j+4,64,!0),i.setUint32(j+8,0,!0);let oe=O.ghostty_render_state_row_cells_get(r.cells,9,j)===0?i.getUint32(j+8,!0):0;oe===1&&a[fe]===32&&(oe=0),oe>64&&(oe=64),a.fill(0,G,G+16),O.ghostty_render_state_row_cells_get(r.cells,2,G);const ge=i.getUint16(G+12,!0)&2047,Te=O.ghostty_render_state_row_cells_get(r.cells,6,Y)===0,T=Te?a[Y]:0,D=Te?a[Y+1]:0,ie=Te?a[Y+2]:0,U=O.ghostty_render_state_row_cells_get(r.cells,5,Y)===0,re=U?a[Y]:0,ce=U?a[Y+1]:0,qe=U?a[Y+2]:0;let Ln=!1,tn=0,pi=0,Fr=0;const rn=a[G+8];if(rn===2)tn=a[G+9],pi=a[G+10],Fr=a[G+11],Ln=!0;else if(rn===1&&(_e||(_e=O.ghostty_render_state_get(r.render,9,xe)===0),_e)){const mi=a[G+9]*3;tn=a[xe+mi],pi=a[xe+mi+1],Fr=a[xe+mi+2],Ln=!0}if(oe===0&&!U&&(ge&2e3)===0)continue;let Ut=ge;Te&&(Ut|=2048),U&&(Ut|=4096),Ln&&(Ut|=8192),$(N),V(ee===1?2:1),V(oe),$(Ut),Te&&(V(T),V(D),V(ie)),U&&(V(re),V(ce),V(qe)),Ln&&(V(tn),V(pi),V(Fr)),oe>0&&(X(oe),z.set(a.subarray(fe,fe+oe),W),W+=oe),pt++}}z[$e]=pt&255,z[$e+1]=pt>>>8&255,de++}return O.ghostty_render_state_clean(r.render),z[ne]=de&255,z[ne+1]=de>>>8&255,z.slice(0,W)};function O2(e,t,r){const i=Y+88,a=new DataView(O.memory.buffer);if(new Uint8Array(O.memory.buffer).fill(0,i,i+24),t===0)a.setInt32(i,2,!0),a.setInt32(i+8,r|0,!0);else if(t===1)a.setInt32(i,0,!0);else if(t===2)a.setInt32(i,1,!0);else if(t===3)a.setInt32(i,3,!0),a.setUint32(i+8,r>0?r>>>0:0,!0);else return;O.ghostty_terminal_scroll_viewport(e.term,i)}x.termScroll=(e,t,r)=>{const i=Xr.get(e);if(!(!i||i.closed)){if(i.pending){i.pendingOps.push({op:"scroll",kind:t,value:r});return}O&&O2(i,t,r)}},x.termSelect=(e,t,r,i,a,o)=>{const l=Xr.get(e);if(!l||l.pending||l.closed||!O)return 0;const f=Y+112;if(t===0)return l.dragActive=!1,O.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(O.memory.buffer).fill(0,f,f+20),O.ghostty_terminal_select_all(l.term,f)===0&&O.ghostty_terminal_set(l.term,22,f)===0?1:0;const s=new DataView(O.memory.buffer),u=new Uint8Array(O.memory.buffer);O.ghostty_terminal_get(l.term,1,Y);const d=Math.max(1,s.getUint16(Y,!0));O.ghostty_terminal_get(l.term,2,Y);const p=Math.max(1,s.getUint16(Y,!0)),g=(E,A)=>E<=0?0:E>=A?A-1:E|0,m=g(r,d),h=g(i,p),_=g(a,d),v=g(o,p),b=Y+40,w=Y+64,y=Y+136;if(u.fill(0,b,b+48),s.setInt32(b,1,!0),s.setUint16(b+8,m,!0),s.setUint32(b+12,h,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,y,y+24),O.ghostty_terminal_grid_ref(l.term,b,y+4)!==0?0:(s.setUint32(y,t===2?20:24,!0),u.fill(0,f,f+20),(t===2?O.ghostty_terminal_select_word(l.term,y,f):O.ghostty_terminal_select_line(l.term,y,f))===0&&O.ghostty_terminal_set(l.term,22,f)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==i){const E=Y+16;s.setBigUint64(E+8,0n,!0),O.ghostty_terminal_get(l.term,9,E);const A=Number(s.getBigUint64(E+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=i,l.dragScreenX0=m,l.dragScreenY0=A+h,l.dragActive=!0}return u.fill(0,b,b+48),s.setInt32(b,2,!0),s.setUint16(b+8,l.dragScreenX0,!0),s.setUint32(b+12,l.dragScreenY0>>>0,!0),s.setInt32(w,1,!0),s.setUint16(w+8,_,!0),s.setUint32(w+12,v,!0),u.fill(0,f,f+20),O.ghostty_terminal_grid_ref(l.term,b,f)!==0||O.ghostty_terminal_grid_ref(l.term,w,f+8)!==0?0:O.ghostty_terminal_set(l.term,22,f)===0?1:0}return 0};function wR(e,t){if(O.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(O.memory.buffer),i=new Uint8Array(O.memory.buffer);if(r.setUint32(Y,e.rowIt,!0),O.ghostty_render_state_get(e.render,4,Y)!==0)return"";const a=Y+256,o=Y+176,l=Y+192,f=BigInt(ig),s=[];for(;O.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(O.memory.buffer),i=new Uint8Array(O.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(a,8,!0),O.ghostty_render_state_row_get(e.rowIt,4,a)!==0)continue;u=r.getUint16(a+4,!0),d=r.getUint16(a+6,!0)}if(r.setUint32(Y,e.cells,!0),O.ghostty_render_state_row_get(e.rowIt,3,Y)!==0)continue;let p=0,g="";for(;O.ghostty_render_state_row_cells_next(e.cells);){const m=p++;if(m<u||m>d)continue;if(O.ghostty_render_state_row_cells_get(e.cells,1,Y)===0){const _=Number(r.getBigUint64(Y,!0)>>f&3n);if(_===2||_===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const h=O.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;g+=h>0?xd(i.subarray(l,l+Math.min(h,64))):" "}s.push(g.replace(/ +$/,""))}for(;!t&&s.length>0&&s[s.length-1]==="";)s.pop();return s.join(`
`)}x.termText=(e,t)=>{const r=Xr.get(e);if(!r||r.pending||r.closed||!O)return"";const i=Y+112;if(t!==0&&O.ghostty_terminal_get(r.term,31,i)!==0)return"";if(t!==0&&O.ghostty_formatter_terminal_new&&O.ghostty_formatter_terminal_new(0,Y,r.term)===0){let a=new DataView(O.memory.buffer),o=new Uint8Array(O.memory.buffer);const l=a.getUint32(Y,!0);o[Y]=1,O.ghostty_formatter_set(l,3,Y),O.ghostty_formatter_set(l,2,Y),O.ghostty_formatter_set(l,4,i);let f="";if(O.ghostty_formatter_format_alloc(l,0,Y,Y+4)===0){a=new DataView(O.memory.buffer),o=new Uint8Array(O.memory.buffer);const s=a.getUint32(Y,!0),u=a.getUint32(Y+4,!0);s&&u&&(f=xd(o.subarray(s,s+u))),O.ghostty_free(0,s,u)}return O.ghostty_formatter_free(l),f}return wR(r,t!==0)},x.termMouse=(e,t,r,i,a,o,l,f,s,u)=>{const d=Xr.get(e);if(!d||d.pending||d.closed||!O||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(O.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const p=new DataView(O.memory.buffer),g=new Uint8Array(O.memory.buffer);g[Y]=d.mouseButtons!==0?1:0,O.ghostty_mouse_encoder_set(d.mouse,4,Y);const m=Y+264;g.fill(0,m,m+36),p.setUint32(m,36,!0),p.setUint32(m+4,l>0?l:1,!0),p.setUint32(m+8,f>0?f:1,!0),p.setUint32(m+12,s>0?s:1,!0),p.setUint32(m+16,u>0?u:1,!0),O.ghostty_mouse_encoder_set(d.mouse,3,m),O.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?O.ghostty_mouse_event_set_button(d.mouseEv,r):O.ghostty_mouse_event_clear_button(d.mouseEv),O.ghostty_mouse_event_set_mods(d.mouseEv,i&15);const h=Y+432;p.setFloat32(h,a<0?0:a,!0),p.setFloat32(h+4,o<0?0:o,!0),O.ghostty_mouse_event_set_position(d.mouseEv,h);const _=Y+304;if(p.setUint32(Y,0,!0),O.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,_,128,Y)!==0)return new Uint8Array(0);const v=new DataView(O.memory.buffer).getUint32(Y,!0);return v?new Uint8Array(O.memory.buffer).slice(_,_+v):new Uint8Array(0)},x.termClose=e=>{const t=Xr.get(e);t&&(Xr.delete(e),!(t.pending||t.closed||!O)&&(t.mouseEv&&O.ghostty_mouse_event_free(t.mouseEv),t.mouse&&O.ghostty_mouse_encoder_free(t.mouse),O.ghostty_render_state_row_cells_free(t.cells),O.ghostty_render_state_row_iterator_free(t.rowIt),O.ghostty_render_state_free(t.render),O.ghostty_terminal_free(t.term),Xr.delete(e)))};const ER=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,yR=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,TR=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,G2=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,ag=4;function Sr(e){if(e){Ee&&Ee.cancelPendingMipmap&&Ee.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const X2=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let We=null,jc=null,og=null,Ua=null;function Zt(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function RR(e){if(We)return We;if(typeof e!="function")return null;let t=null;try{t=e(kR())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<X2.length;r++)if(typeof t[X2[r]]!="function")return null;return We=t,We}function z2(e,t){typeof t=="function"&&(vt||K||J==="webgl2"||J==="none"||Wr&&Wr.settled||(og=e,jc=t,Wr&&!Wr.settled&&typeof Wr.onCompanion=="function"&&Wr.onCompanion(e===ag?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(x._registerWebGPUFactory=(e,t)=>{z2(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&z2(e.abi,e.factory)}function AR(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const i=new URL(e).origin;i&&i!=="null"&&(t=i)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const i=e?new URL(r,e):new URL(r);return i.protocol!=="http:"&&i.protocol!=="https:"&&i.protocol!=="file:"||t&&i.origin!==t?null:i.href}catch{return null}}if(Jc&&typeof URL=="function")try{const i=e?new URL(Jc,e):new URL(Jc),a=new URL("./host_webgpu.js",i);return i.search&&(a.search=i.search),a.href}catch{}return"./host_webgpu.js"}function W2(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,i=e.maxStorageBufferBindingSize||0,a=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&i>=65536&&a>=64&&o>=262144}function lg(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(tr=Math.max(0,tr-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),tr+t<=dv?(tr+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!vt&&!K&&J==="webgpu"?(he(0,()=>ui("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function wf(){if(Ua){const t=Ua;Ua=null,t({cancelled:!0})}if(!Wr)return;const e=Wr;if(Wr=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,Zt(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const MR=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function bd(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function SR(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let i=0;i<r.length;i++)if(typeof r[i]=="string"&&MR.test(r[i]))return!0}return!1}function q2(){if(Wr||vt||K||!au())return Wr;const e=bd();if(!e)return null;const t=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let i=null;const a={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};a.promise=new Promise(u=>{i=u}),a.settle=u=>{if(a.settled){u&&u.device&&Zt(u.device);return}if(a.settled=!0,a.onCompanion=null,a.timer&&(clearTimeout(a.timer),a.timer=0),a.script&&(a.script.onload=null,a.script.onerror=null,a.script=null),!u||!u.ok){if(a.device){const d=a.device;a.device=null,Zt(d)}u&&u.device&&Zt(u.device)}i(u)},a.promise.catch(()=>{}),Wr=a;let o=null,l=null,f=!1;const s=()=>{if(f||a.settled||a.cancelled||K||!o||!l)return;f=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{a.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(a.settled||a.cancelled||K)){if(!d||!d.ok){a.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}a.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{a.settled||a.cancelled||K||a.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(a.onCompanion=u=>{if(a.settled||a.cancelled||K)return;if(!u||!u.ok||typeof u.factory!="function"){a.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=RR(u.factory);if(!d){a.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,s()},a.timer=setTimeout(()=>{a.timedOut=!0,a.timer=0,a.settle({ok:!1,reason:"wgpu-timeout"})},r),jc)a.onCompanion(og===ag?{ok:!0,factory:jc}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")a.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=AR();if(!u)a.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");a.script=d,d.async=!0,d.src=u,d.onload=()=>{a.settled||a.cancelled||K||(jc?a.onCompanion(og===ag?{ok:!0,factory:jc}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):a.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{a.settled||a.cancelled||K||a.settle({ok:!1,reason:"wgpu-module-load-error"})};const p=document.head||document.documentElement||document.body;!p||typeof p.appendChild!="function"?a.settle({ok:!1,reason:"wgpu-module-load-error"}):p.appendChild(d)}catch{a.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!a.settled&&!a.cancelled&&!K&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{a.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(a.settled||a.cancelled||K)return;if(!u)try{u=await e.requestAdapter({})}catch{a.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(a.settled||a.cancelled||K)return;if(!u){a.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=Wd();if((!d||d==="auto")&&SR(u)){a.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!W2(u.limits)){a.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let p=null;try{const m=[];u.features&&typeof u.features.has=="function"&&u.features.has("float32-filterable")&&m.push("float32-filterable"),p=m.length>0?await u.requestDevice({requiredFeatures:m}):await u.requestDevice()}catch{a.settle({ok:!1,reason:"wgpu-device-error"});return}if(a.settled||a.cancelled||K){Zt(p);return}if(!p){a.settle({ok:!1,reason:"wgpu-no-device"});return}if(a.device=p,zw(p),p.limits&&!W2(p.limits)){a.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof p.addEventListener=="function"&&p.addEventListener("uncapturederror",m=>{const h=m&&m.error?String(m.error.message||m.error):"uncaptured WebGPU error";x.log("invar webgpu uncapturederror: "+h)});const g=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:p,surfFmt:g},s()}catch{a.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{a.settle({ok:!1,reason:"wgpu-probe-error"})}),a}function FR(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const i=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");i.width=t,i.height=r;const a=i.getContext("2d");if(!a)return null;a.drawImage(e,0,0);const l=a.getImageData(0,0,t,r).data,f=new Uint8Array(t*r*4);for(let s=0;s<f.length;s+=4){const u=l[s+3];u===255?(f[s]=l[s],f[s+1]=l[s+1],f[s+2]=l[s+2],f[s+3]=255):u===0?(f[s]=0,f[s+1]=0,f[s+2]=0,f[s+3]=0):(f[s]=(l[s]*u+127)/255|0,f[s+1]=(l[s+1]*u+127)/255|0,f[s+2]=(l[s+2]*u+127)/255|0,f[s+3]=u)}return f}catch{return null}}function kR(){return{AD_MAX:Rt,AD_PEAK_W:Nu,ATLAS:4096,get atlasSide(){return Ae},atlasSideInitial:Fd,atlasSideFallback:kd,setAtlasSide(e){Ae=e},BLUR_LAYERS:Cu,FRAME_SNAP_ID_MAX:C1,FRAME_SNAP_ID_MIN:fm,GLASS_SLOTS:an,H:x,INST:P,LAYER_TEX:ve,LAYER_DEPTH_TEX:At,GPU3D_TEX_BASE:so,GPU3D_TEX_MAX_ID:$u,GPU3D_CAP_SUPPORTED:M1,GPU3D_CAP_MSAA_4X:im,GPU3D_CAP_FLOAT_TARGETS:am,GPU3D_CAP_FLOAT_MSAA:om,GPU3D_CAP_DEPTH_SAMPLE:lm,GPU3D_CAP_DEPTH_RESOLVE_4X:S1,GPU3D_TARGET_FLOAT16:F1,GPU3D_TARGET_DEPTH:k1,GPU3D_TARGET_MSAA_4X:D1,GPU3D_TARGET_MIPMAPS:L1,GPU3D_PASS_WAITS:Qu,GPU3D_MAX_BATCH_BYTES:sm,parseGpu3dPipelineDesc:Em,parseGpu3dBatchFrame:V1,parseGpu3dPass:Y1,gpu3dTexFormatInfo:ym,gpu3dValidateTexArgs:j1,gpu3dBuildMipChain:Q1,gpu3dFailed:ay,layerLost:vx,MB_BLUR_2D_PX:z_,MB_BLUR_2D_SG:Up,MB_BLUR_7X7_SG:Np,MB_WINS:Je,MB_X4_SG:oc,STREAM_TEX:yr,VEIL_MAX:Ti,VEIL_SETTLE_SEC:q_,VEIL_TAU:W_,adAdvanceCurMask:V_,adCollectAndMatch:H_,adFillUniforms:Op,adFinalizeFrame:zp,adNextDt:Gp,bandOut:ha,bareTextBox:Yl,blur2dLooks:c1,blurDownsamplePlan:cs,blurParams:nc,boxHits:dl,captureKeys:vr,closeGlassParts:Qp,computeDonorPlan:Yu,customShaders:Jn,cut:le,damageBounds:Ls,damageHits:hc,damagePinnedSlots:pl,destroyDeviceOnce:Zt,donorEligTids:ma,fallbackToWebGL2:ui,finishPresent:S0,frameBoxes:mc,frameIndex:Ds,freeVideoPicture:js,gadBox:Mi,ggb:ic,glassIdleTick:Ou,gmap:Gt,grabLevels:Jp,grabOf:ul,grabSame:h1,blurLayerBounds:Ku,blurBitsShiftEq:C_,grabShiftSame:g1,grad:Pp,gshape:Lp,guvc:xt,images:ft,inWin:he,invalidateWgpuSurfaces:Hp,isRedundantClearRect:nm,isSimpleRect:xc,isWgpuActive:mt,applyCurrentWinColorGamut:Xl,colorGamutRequested:()=>Ca===1,surfaceGamutP3:()=>Ye===1,layers:Ge,liquidKindFor:Au,mbBands:A1,meshExactInt:co,mipCount:el,outsideCut:tm,plainBlurBits:P_,plainClip:Qf,progLevelPx:xp,rememberCapture:gc,resetsGlassBinding:jp,rtH:On,rtScale:xi,rtW:Bn,shiftStretched:qu,shotAt:Ze,slotGone:Na,slotsForget:No,slotsInvalidate:Bu,slotsInvalidateLayer:xn,streams:tt,rideNext:i1,rideShown:l1,takeParts:r1,texSourceOf:fo,underSame:b1,underShiftSame:_1,underTake:Zp,veilAssign:Bp,views:Se,webglBackend:zu,webglGlassLightAngle:Q_,webglRenderDirty:J_,webglRenderScrollShift:Z_,wins:ae,withVideoPictures:ib,writeRefFrameDataUrl:nh,get activeBackendKind(){return J},set activeBackendKind(e){J=e},get adCurDt(){return xs},set adCurDt(e){xs=e},get adCurMask(){return _n},set adCurMask(e){_n=e},get adFrameSerial(){return hn},set adFrameSerial(e){hn=e},get adMode(){return _r},set adMode(e){_r=e},get adSameAgain(){return vs},set adSameAgain(e){vs=e},get adSettling(){return pa},set adSettling(e){pa=e},get adSlots(){return Ve},set adSlots(e){Ve=e},get adStreamsSeen(){return bs},set adStreamsSeen(e){bs=e},get adToldSame(){return ws},set adToldSame(e){ws=e},get atlasPagesN(){return _t},set atlasPagesN(e){_t=e},get canvas(){return Q},set canvas(e){Q=e},get cb(){return Pe},set cb(e){Pe=e},get contextAnew(){return vf},set contextAnew(e){vf=e},get cssH(){return Bt},set cssH(e){Bt=e},get cssW(){return rr},set cssW(e){rr=e},get curH(){return Kr},set curH(e){Kr=e},get curScale(){return In},set curScale(e){In=e},get curW(){return qr},set curW(e){qr=e},get cutOn(){return ze},set cutOn(e){ze=e},get deviceGen(){return Dt},set deviceGen(e){Dt=e},get dirty(){return Yt},set dirty(e){Yt=e},get dirtyTold(){return or},set dirtyTold(e){or=e},get sizeDirty(){return bi},get dirtyWhole(){return dt},set dirtyWhole(e){dt=e},get donorOfBuf(){return Qn},set donorOfBuf(e){Qn=e},get donorPlanReady(){return Cs},set donorPlanReady(e){Cs=e},get dpr(){return me},set dpr(e){e!==me&&Fa(),me=e},get drewMissing(){return br},set drewMissing(e){br=e},get f32(){return c},set f32(e){c=e},get f32Gen(){return Vr},set f32Gen(e){Vr=e},get fallbackLocked(){return vt},set fallbackLocked(e){vt=e},get fastRectOn(){return _c},set fastRectOn(e){_c=e},get firstFrameSubmitted(){return Eg},set firstFrameSubmitted(e){Eg=e},get gadN(){return Rs},set gadN(e){Rs=e},get glassDrawn(){return lo},set glassDrawn(e){lo=e},get glassLightAngle(){return lr},set glassLightAngle(e){lr=e},get glassSlotsClock(){return hs},set glassSlotsClock(e){hs=e},get gn(){return ac},set gn(e){ac=e},get gthrough(){return yi},set gthrough(e){yi=e},get lastB(){return Ts},set lastB(e){Ts=e},get lastG(){return ys},set lastG(e){ys=e},get lastKept(){return gn},set lastKept(e){gn=e},get lastN(){return oo},set lastN(e){oo=e},get lastR(){return Es},set lastR(e){Es=e},get missing(){return jn},set missing(e){jn=e},get refFrameName(){return Fn},set refFrameName(e){Fn=e},get renderBackend(){return st},set renderBackend(e){st=e},get rendering(){return xr},set rendering(e){xr=e},get shiftCh(){return Fs},set shiftCh(e){Fs=e},get shiftCw(){return Ss},set shiftCw(e){Ss=e},get shiftCx(){return ol},set shiftCx(e){ol=e},get shiftCy(){return ll},set shiftCy(e){ll=e},get shiftDxPx(){return sl},set shiftDxPx(e){sl=e},get shiftDyPx(){return fl},set shiftDyPx(e){fl=e},get shiftHas(){return Br},set shiftHas(e){Br=e},get stopped(){return K},set stopped(e){K=e},get streamShows(){return Ta},set streamShows(e){Ta=e},get stripsOn(){return ju},set stripsOn(e){ju=e},get underIdx(){return pn},set underIdx(e){pn=e},get underNowN(){return la},set underNowN(e){la=e},get underPicked(){return sa},set underPicked(e){sa=e},get underRows(){return Pt},set underRows(e){Pt=e},get underRowsN(){return gs},set underRowsN(e){gs=e},get veil(){return ue},set veil(e){ue=e},get videoPending(){return P0},set videoPending(e){P0=e},get wgpuFramePipelinesPending(){return ru},set wgpuFramePipelinesPending(e){ru=e},get wgpuLayerGen(){return yg},set wgpuLayerGen(e){yg=e},get wgpuPipelinesPending(){return Gd},set wgpuPipelinesPending(e){Gd=e},get wgpuState(){return Ee},set wgpuState(e){Ee=e},get wgpuWin(){return Ce},set wgpuWin(e){Ce=e},get winActive(){return Z},set winActive(e){Z=e}}}function DR(e){We&&We.destroyWgpuWin(e)}function vd(){We?We.destroyWgpuDevice():(Gd=0,ru=0)}function K2(e,t,r){return We?We.wgpuUploadRgbaTexture(e,t,r):null}function LR(e){return We?We.wgpuUploadBitmapTexture(e):null}function H2(e,t=null){return We?We.wgpuUploadStream(e,t):!1}function PR(e,t,r){return We?We.wgpuPutGlyph(e,t,r):!1}function CR(e,t,r,i,a){return We?We.wgpuAtlasPut(e,t,r,i,a):!1}function UR(e){return We?We.wgpuAtlasResizePages(e):!1}function NR(e,t,r,i,a,o){return We?We.wgpuLayerRender(e,t,r,i,a,o):0}function V2(e){return We?We.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function IR(e){return We?We.wgpuSetupPopupWindow(e):!1}function sg(e,t){const i=(t||Ie||document).createElement("canvas");if(e){if(e.id&&(i.id=e.id),e.className&&(i.className=e.className),e.style&&i.style&&(i.style.cssText=e.style.cssText||""),e.attributes)for(const a of[...e.attributes])a&&a.name&&a.name!=="style"&&a.name!=="id"&&a.name!=="class"&&i.setAttribute(a.name,a.value);i.width=e.width,i.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(i,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(i,e),typeof e.remove=="function"&&e.remove())}return i}function BR(){if(wi&&(Qd(wi),wi=0),cn=!1,fs(),Yf(),ao){try{cancelAnimationFrame(ao)}catch{}ao=0}for(let e=1;e<Je;e++){const t=ae[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,yu(t.prewarmTimer,t.prewarmIsIdle),Ru(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function Y2(e,t,r=!1,i=Z){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(wt&&wt.size>0){const a=[...wt.entries()];wt.clear(),Hr.clear();const o=[];for(const[l,f]of a){if(f&&f.el&&typeof f.el.releasePointerCapture=="function")try{f.el.releasePointerCapture(l)}catch{}f&&f.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&Pe&&typeof Pe.pointer=="function"){const l=i>0?ae[i]:null,f=()=>{if(!(K||!Pe||typeof Pe.pointer!="function"))for(let s=0;s<o.length&&!(K||!Pe||typeof Pe.pointer!="function"||i>0&&(ae[i]!==l||!l||l.closed||l.closing));s++){const[u,d]=o[s];try{Pe.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{K||i>0&&(ae[i]!==l||!l||l.closed||l.closing)||he(i,f)}):f()}}}function OR(e,t,r,i){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!i||i.byteLength<t*r*4)return null;bt(e);const a=e.createTexture();return a?(e.bindTexture(e.TEXTURE_2D,a),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||Nc(e)?(e.deleteTexture(a),null):a):null}function ui(e,t,r=!1){if(vt||K)return!1;const i=J==="webgpu",a=!!(r||Xn);if(vt=!0,Dt++,wf(),BR(),e0(!0,a),K)return!1;vd();const o=Q;if(t&&o){if(Y2(o,Ie,a,0),K)return!1;if(qt){try{qt.abort()}catch{}qt=null}if(Ht){try{Ht.disconnect()}catch{}Ht=null}Q=sg(o,Ie),ae[0]&&(ae[0].canvas=Q)}If=!1,Od=!1,st=zu,i&&(_t=1,It=[[0,0]]),Cf||(Ae=4096);try{eo()}catch(l){return n=null,J="none",Ne=e+"+webgl2-failed",Ha("none",Ne),x.stop(),Va("invar:fatal",{backend:"none",reason:Ne,error:l}),!1}if(J="webgl2",Ne=e,Ha("webgl2",e),Xl(),(t||du.get(Q)!==Q)&&typeof Ka=="function"&&Ka(Q),Ra++,i){Ms(),zs(),O1(),po.clear();for(const f of Jn.values())f.prog=null,f.wgpu=null;bc=null,Zn=null,Is=null,Bs=null,Os=null,Gs=null,Mt=null,$t=-1,Th(),Ar();for(const f of tt.values()){f.tex=null,f.wgpuTex=null,f.wgpuView=null,f.slBg=null,f.slBgView=null,f.slBgGen=0,f.uploadedGen=0,f.recoverOomRetries=0,f.recoverOomExhaustedGen=0;const s=f.layerView&&!f.layerView.closed?f.layerView:null;if(s&&s.wgpuCtx){try{s.wgpuCtx.unconfigure()}catch{}s.wgpuCtx=null,s.wgpuDeviceGen=0,s.wgpuColorSpace=null,_h(s)}Sl(f)?f.shown&&Bc(f,f.layerView):Fl(f,!0)}const l=Qs(n);for(const[f,s]of ft)if(!(s.state!==1&&!s.lostRecoverable&&!(s.state===0&&(s.bytes||s.blob||s.pdf)))){if(s.state===1&&s.cpuPixels&&s.w>0&&s.h>0&&s.w<=l&&s.h<=l&&s.cpuPixels.byteLength>=s.w*s.h*4){const u=OR(n,s.w,s.h,s.cpuPixels);if(u){s.cpuPixelsOwned&&(tr=Math.max(0,tr-s.cpuPixels.byteLength)),Object.assign(s,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:el(s.w,s.h),gamutP3:0,lostRecoverable:!1});continue}}s.gen=(s.gen||0)+1,s.cpuPixelsOwned&&s.cpuPixels&&(tr=Math.max(0,tr-s.cpuPixels.byteLength)),Object.assign(s,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),ss.delete(at+":"+f),s.pdf?mh(f,s):G0(f,s.bytes||s.blob,s.maxPx)}for(let f=1;f<Je;f++){if(K)return!1;const s=ae[f];if(!s||s.closed||s.closing)continue;let u=!1;if(he(f,()=>{try{if(Y2(Q,Ie,a,f),K)return;if(qt){try{qt.abort()}catch{}qt=null}if(Ht){try{Ht.disconnect()}catch{}Ht=null}Q=sg(Q,Ie),s.canvas=Q,eo(),Ms(),$t=-1,s.texs.clear(),dg(),typeof Ka=="function"&&Ka(Q),u=!0}catch(d){x.log("invar popup fallback rebuild failed ("+f+"): "+d)}}),K)return!1;if(!u){Na(s,!0);try{s.win.close()}catch{}}}if(vf=!0,we){if(a)queueMicrotask(()=>{!K&&we&&we(rp,1,0)});else if(we(rp,0,0),K)return!1}}else{(oi()||vh(Sn))&&Th();for(const l of tt.values())l.shown&&!l.tex&&!Sl(l)&&Fl(l,!0)}return Va("invar:backend",{backend:"webgl2",fallbackReason:e,gen:Dt}),dt=!0,lt=!1,x.requestFrame(),!0}function fg(e,t){n=null,J="none",Ne=e,Ha("none",Ne),x.stop(),Va("invar:fatal",{backend:"none",reason:Ne,error:t})}let Ef=null;function j2({warmPipelines:e=!1}={}){if(K)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(Ef)return e!==!0?Ef:Ef.then(async i=>K?{backend:"none",fallbackReason:"stopped"}:J==="webgpu"&&Ee&&Ee.backend?(await Ee.backend.warmCorePipelines({requireKind0:!0}),K?{backend:"none",fallbackReason:"stopped"}:{backend:J,fallbackReason:Ne}):i);if(J!=="pending")return e===!0&&J==="webgpu"&&Ee&&Ee.backend?Ee.backend.warmCorePipelines({requireKind0:!0}).then(()=>K?{backend:"none",fallbackReason:"stopped"}:{backend:J,fallbackReason:Ne}):Promise.resolve({backend:J,fallbackReason:Ne});const t=(async()=>{const i=++Dt,a=iu();if(a==="webgpu"&&!vt){const L=qd();L&&(vt=!0,Ne=L)}if(a!=="webgpu"||vt){if(wf(),J==="pending"){try{eo()}catch(L){const I=Ne?Ne+"+webgl2-failed":"webgl2-failed";throw fg(I,L),L}Ha("webgl2",Ne),Ne&&Va("invar:backend",{backend:"webgl2",fallbackReason:Ne,gen:Dt})}return K?{backend:"none",fallbackReason:"stopped"}:{backend:J,fallbackReason:Ne}}if(!bd()){if(!ui("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:Ne}}const l=Wr||q2(),f=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(K)return f&&f.device&&Zt(f.device),{backend:"none",fallbackReason:"stopped"};if(vt||Dt!==i)return f&&f.device&&Zt(f.device),{backend:J,fallbackReason:Ne};if(!f||!f.ok||!We){if(f&&f.device&&Zt(f.device),!ui(f&&f.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:Ne}}const{device:s,surfFmt:u}=f;let d=null;try{d=Bg(Q).getContext("webgpu")}catch{d=null}if(!d){if(Zt(s),!ui("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:Ne}}If=!0;let p=null,g=null;const m=typeof s.pushErrorScope=="function"&&typeof s.popErrorScope=="function";let h=!1;const _=s.lost&&typeof s.lost.then=="function"?s.lost.then(L=>({lost:!0,info:L})):new Promise(()=>{});try{m&&(s.pushErrorScope("validation"),s.pushErrorScope("out-of-memory"),s.pushErrorScope("internal"),h=!0),d.configure({device:s,format:u,alphaMode:"premultiplied",usage:G2}),Od=!0;const L=s.createCommandEncoder();if(s.queue.submit([L.finish()]),h){h=!1;let I=null;const B=new Promise($=>{I=$,Ua=$}),q=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),z=Number.isFinite(q)&&q>0?q:3e3;let W=0;const X=new Promise($=>{W=setTimeout(()=>{W=0,$({timedOut:!0})},z)}),V=Promise.all([s.popErrorScope(),s.popErrorScope(),s.popErrorScope()]);V.catch(()=>{});try{const $=await Promise.race([V.then(se=>({errs:se})),_,B,X]);if(!($&&$.cancelled)){if($&&$.timedOut)p="wgpu-init-scope-timeout";else if($&&$.lost)g="wgpu-lost-before-frame:"+($.info&&$.info.reason||"unknown");else if($&&$.errs){const se=$.errs.find(Boolean);se&&(p="wgpu-init-scope-error:"+(se.message||String(se)))}}}finally{W&&(clearTimeout(W),W=0),Ua===I&&(Ua=null)}}}catch{h&&(h=!1,Promise.all([s.popErrorScope(),s.popErrorScope(),s.popErrorScope()]).catch(()=>{})),p="wgpu-configure-error"}if(K)return Zt(s),{backend:"none",fallbackReason:"stopped"};if(vt||Dt!==i)return Zt(s),{backend:J,fallbackReason:Ne};if(p||g){if(Zt(s),!ui(p||g,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:Ne}}const v=i,b=Math.max(1,_t),w=s.limits||{},E=Fd(Cf?Ae:4096,w.maxTextureDimension2D|0),A=w.maxTextureDimension3D|0,R=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),M=Number.isFinite(R)&&R>0?R:3e3;let F=null,S=0,k=null,C=E;for(;C>0;){let L=null,I=!1,B=!1;try{if(m&&(s.pushErrorScope("validation"),s.pushErrorScope("out-of-memory"),s.pushErrorScope("internal"),B=!0),L=s.createTexture({size:[C,C,b],format:"rgba8unorm",usage:TR|yR|ER}),B){B=!1;let q=null;const z=new Promise(se=>{q=se,Ua=se});let W=0;const X=new Promise(se=>{W=setTimeout(()=>{W=0,se({timedOut:!0})},M)}),V=Promise.all([s.popErrorScope(),s.popErrorScope(),s.popErrorScope()]);V.catch(()=>{});let $;try{$=await Promise.race([V.then(se=>({errs:se}),()=>({scopeRejected:!0})),_,z,X])}finally{W&&(clearTimeout(W),W=0),Ua===q&&(Ua=null)}if($&&$.cancelled){Sr(L),L=null;break}else if($&&$.timedOut){Sr(L),L=null,k="wgpu-init-scope-timeout";break}else if($&&$.lost){Sr(L),L=null,k="wgpu-lost-before-frame:"+($.info&&$.info.reason||"unknown");break}else if($&&$.scopeRejected){Sr(L),L=null,k="wgpu-scope-rejected";break}else $&&$.errs&&$.errs.find(Boolean)&&(I=!0)}}catch{B&&(B=!1,Promise.all([s.popErrorScope(),s.popErrorScope(),s.popErrorScope()]).catch(()=>{})),I=!0}if(K||vt||Dt!==i){Sr(L),L=null;break}if(!I&&L){F=L,S=C;break}Sr(L),L=null,C=kd(C,A)}if(K)return Sr(F),Zt(s),{backend:"none",fallbackReason:"stopped"};if(vt||Dt!==i)return Sr(F),Zt(s),{backend:J,fallbackReason:Ne};if(k||!F){if(Sr(F),Zt(s),!ui(k||"wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:Ne}}S!==E&&x.log("invar webgpu atlas fallback side="+S+" (initial="+E+" max3d="+A+")");let H=null;try{Id=Math.min(256,w.maxTextureArrayLayers|0||256),H=We.createWebGPUBackend({...f,atlasTex:F,atlasSide:S,atlasPages:b})}catch{if(Sr(F),Zt(s),!ui("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:J,fallbackReason:Ne}}Ee=H.state,l&&l.device===s&&(l.device=null),Ce={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},ae[0]&&(ae[0].wgpuWin=Ce),st=H,ko=!1,Ye=0,s.lost&&typeof s.lost.then=="function"&&s.lost.then(L=>{K||s.__invarDestroyed||L&&L.reason==="destroyed"||Dt!==v||J!=="webgpu"||he(0,()=>ui("wgpu-device-lost:"+(L&&L.reason||"unknown"),!0))}).catch(()=>{}),Ha("webgpu",null),Xl(),Va("invar:backend",{backend:"webgpu",fallbackReason:null,gen:Dt});for(const L of tt.values())L.shown&&!L.wgpuTex&&!Sl(L)&&Fl(L);return e===!0?await H.warmCorePipelines({requireKind0:!0}):e!=="none"&&H.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),K?{backend:"none",fallbackReason:"stopped"}:{backend:J,fallbackReason:Ne}})();Ef=t;const r=()=>{Ef===t&&(Ef=null)};return t.then(r,r),t}x.run=(e,t,r,i,a,o)=>{document.title=e,Q=document.getElementById("c"),Ii&&Q&&Q.style&&(Q.style.zIndex="1"),rt=document.getElementById("ime"),rt&&rt.style&&(rt.style.whiteSpace="pre",rt.style.overflowWrap="normal",rt.style.pointerEvents="none",rt.style.tabSize="8"),Dr=p2(document,rt),Vs("graphics");let f=iu()==="webgpu"&&!vt,s=null;if(f){const d=qd();d?(vt=!0,Ne=d,f=!1,s=d):bd()||(vt=!0,Ne="wgpu-unsupported",f=!1,s="wgpu-unsupported")}let u=null;if(!f){wf();try{eo()}catch(d){fg(s?s+"+webgl2-failed":"webgl2-failed",d);return}Ha(st.kind,Ne),Ne&&Va("invar:backend",{backend:"webgl2",fallbackReason:Ne,gen:Dt});for(const d of tt.values())d.shown&&!d.tex&&!Sl(d)&&Fl(d)}_2(),Se.size&&fh(),VR(),ae[0]={wid:0,win:window,closed:!1,closing:!1,wake:ep,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:qt,rebindCanvasEl:Ka,activePointers:wt},window.addEventListener("pagehide",()=>{for(let d=1;d<Je;d++){const p=ae[d];if(p&&!p.closed){Na(p,!1);try{p.win.close()}catch{}}}}),Pd=0,Pe={frame:t,pointer:r,wheel:i,key:(d,p)=>{Pd=p,a(d,p)},text:o},window.__mb=Pe,np(),Vs("firstFrame"),f?(u=j2({warmPipelines:!1}).catch(d=>(x.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([vb,u]).then(()=>{K||J==="none"||J==="pending"||(Wo=!0,x.requestFrame())})):vb.then(()=>{K||J==="none"||(Wo=!0,x.requestFrame())})};const GR=17,$2=new Map;function XR(e){Object.assign(e,{canvas:Q,gl:n,vs:_i,vsAd:Cn,prog:Nd,progs:Ft,progFlat:za,ufVp:Sf,progRect:Ki,urVp:Ff,urScale:kf,urTop:Df,urBlur:Lf,progGen:gt,progNow:ut,postProgs:Hi,adProg:Ri,adPeakProg:Ai,vao:Vi,quadBuf:tu,instTex:Un,instTexRows:jl,blCompTex:$l,glBound:Pf,maxTex2d:aa,atlasTex:kr,standTex:Me,ta:rt,pw:Dr,U:Vd,ADU:mn,ADPU:fa,extParallel:Ql,pvs:Jl,progsAll:Zl,glGen:sn,prewarmQueued:Wa,prewarmTimer:Yi,prewarmIsIdle:qa,prewarmInFlight:De,prewarmPlan:Be,prewarmPolls:er,prewarmNeedIdle:ji,prewarmTarget:Nn,shaderWaitRaf:Wt,shaderWaitStart:dr,shaderWaitReadyCount:Xo,shaderWaitHidden:$i,shaderDeferred:kt,presentedOnce:zo,lastPresentAt:Uf,startNeededGen:fn,startNeededScale:Qi,startNeededPending:Kt,pendingFences:Ya,pendingProgs:Et,pendingFlat:on,pendingRect:ln,pendingPostProgs:zr,pendingAd:Lr,pendingAdPeak:Pr,cssW:rr,cssH:Bt,dpr:me,curW:qr,curH:Kr,curScale:In,rectLeft:Bf,rectTop:Of,rectValid:Gn,sizeDirty:bi,sizeObserver:Ht,lv:ye,lvW:na,lvH:ia,bdTex:ht,lensLv:yt,lensW:qn,lensH:Kn,lensOx:tl,lensOy:rl,lensVpW:to,lensVpH:ro,lensPh:no,blTex:dn,blFb:Ir,blW:ec,blH:tc,blPy:Le,blPyW:Hn,blPyH:Vn,blPyCache:gr,glassSlots:Tt,glassSlotsClock:hs,glassFrameSeq:io,adTex:ca,adFb:ua,adPeakTex:da,adPeakFb:nl,adCur:il,adSlots:Ve,veil:ue,adLastTime:_s,adFrameSerial:hn,adSettling:pa,adRaf:ao,adStreamsSeen:bs,adSameAgain:vs,lastN:oo,lastR:Es,lastG:ys,lastB:Ts,lastKept:gn,f32:c,cv:Re,cv2:ot,cvOk:lt,ufVpW:fc,ufVpH:cc,target:et,dirty:Yt,dirtyWhole:dt,dirtyTold:or,shiftHas:Br,shiftCx:ol,shiftCy:ll,shiftCw:Ss,shiftCh:Fs,shiftDxPx:sl,shiftDyPx:fl,missing:jn,drewMissing:br,cutOn:ze,glassLightAngle:lr,uploadedFor:$t,imeActive:kn,composing:Zr,compHasData:Wi,imeEnding:Da,imeWire:mf,imeX:hf,imeY:ud,imeH:dd,imePendingPos:ci,taHad:La,imeKind:Ao,viewLayer:Ii,under:Ea,coverBoxes:ii,takePresses:xf,doc:Ie,hostWin:Cr,glassIdle:As,wgpuWin:Ce,canvasAbort:qt,rebindCanvasEl:Ka,activePointers:wt,surfaceGamutP3:Ye,glGamutApplied:Fo,wgpuGamutApplied:ko})}function zR(e){({canvas:Q,gl:n,vs:_i,vsAd:Cn,prog:Nd,progs:Ft,progFlat:za,ufVp:Sf,progRect:Ki,urVp:Ff,urScale:kf,urTop:Df,urBlur:Lf,progGen:gt,progNow:ut,postProgs:Hi,adProg:Ri,adPeakProg:Ai,vao:Vi,quadBuf:tu,instTex:Un,instTexRows:jl,blCompTex:$l,glBound:Pf,maxTex2d:aa,atlasTex:kr,standTex:Me,ta:rt,pw:Dr,U:Vd,ADU:mn,ADPU:fa,extParallel:Ql,pvs:Jl,progsAll:Zl,glGen:sn,prewarmQueued:Wa,prewarmTimer:Yi,prewarmIsIdle:qa,prewarmInFlight:De,prewarmPlan:Be,prewarmPolls:er,prewarmNeedIdle:ji,prewarmTarget:Nn,shaderWaitRaf:Wt,shaderWaitStart:dr,shaderWaitReadyCount:Xo,shaderWaitHidden:$i,shaderDeferred:kt,presentedOnce:zo,lastPresentAt:Uf,startNeededGen:fn,startNeededScale:Qi,startNeededPending:Kt,pendingFences:Ya,pendingProgs:Et,pendingFlat:on,pendingRect:ln,pendingPostProgs:zr,pendingAd:Lr,pendingAdPeak:Pr,cssW:rr,cssH:Bt,dpr:me,curW:qr,curH:Kr,curScale:In,rectLeft:Bf,rectTop:Of,rectValid:Gn,sizeDirty:bi,sizeObserver:Ht,lv:ye,lvW:na,lvH:ia,bdTex:ht,lensLv:yt,lensW:qn,lensH:Kn,lensOx:tl,lensOy:rl,lensVpW:to,lensVpH:ro,lensPh:no,blTex:dn,blFb:Ir,blW:ec,blH:tc,blPy:Le,blPyW:Hn,blPyH:Vn,blPyCache:gr,glassSlots:Tt,glassSlotsClock:hs,glassFrameSeq:io,adTex:ca,adFb:ua,adPeakTex:da,adPeakFb:nl,adCur:il,adSlots:Ve,veil:ue,adLastTime:_s,adFrameSerial:hn,adSettling:pa,adRaf:ao,adStreamsSeen:bs,adSameAgain:vs,lastN:oo,lastR:Es,lastG:ys,lastB:Ts,lastKept:gn,f32:c,cv:Re,cv2:ot,cvOk:lt,ufVpW:fc,ufVpH:cc,target:et,dirty:Yt,dirtyWhole:dt,dirtyTold:or,shiftHas:Br,shiftCx:ol,shiftCy:ll,shiftCw:Ss,shiftCh:Fs,shiftDxPx:sl,shiftDyPx:fl,missing:jn,drewMissing:br,cutOn:ze,glassLightAngle:lr,uploadedFor:$t,imeActive:kn,composing:Zr,compHasData:Wi,imeEnding:Da,imeWire:mf,imeX:hf,imeY:ud,imeH:dd,imePendingPos:ci,taHad:La,imeKind:Ao,viewLayer:Ii,under:Ea,coverBoxes:ii,takePresses:xf,doc:Ie,hostWin:Cr,glassIdle:As,wgpuWin:Ce,canvasAbort:qt,rebindCanvasEl:Ka,activePointers:wt,surfaceGamutP3:Ye,glGamutApplied:Fo,wgpuGamutApplied:ko}=e)}function cg(e){if(e===Z)return!0;const t=ae[e],r=ae[Z];return!t||!r||e!==0&&t.closed?!1:(XR(r),zR(t),Z=e,!0)}function he(e,t){if(e===Z)return t();const r=Z;if(cg(e))try{return t()}finally{cg(r)}}const Dn=()=>Z===0||!ae[0]?n:ae[0].gl,Co=e=>{const t=e>0&&e<Je?ae[e]:null;return t&&!t.closed&&!t.closing?t:null},Q2=()=>Ze<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function J2(e,t,r,i,a){if(!e||!t||r<=0||i<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),a===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,a);let f=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(f=new Uint8Array(r*i*4),e.readPixels(0,0,r,i,e.RGBA,e.UNSIGNED_BYTE,f)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),f}function ug(){const e=n.createTexture();return e?(n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),e):null}function WR(e,t,r){if(!e||!n)return null;let i=e.texs.get(t);if(t>yr&&t<=ve){if(!r.shown)return null;const p=r.shownGen||0;if(i&&i.gen===p)return i.tex;if(n.isContextLost&&n.isContextLost())return null;if(n.activeTexture(n.TEXTURE1),!i){const g=ug();if(!g)return null;i={tex:g,gen:-1},e.texs.set(t,i)}return n.bindTexture(n.TEXTURE_2D,i.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r.shown),i.gen=p,i.gamutP3=n.unpackColorSpace==="display-p3"?1:0,i.tex}if(i)return i.tex||null;if(n.isContextLost&&n.isContextLost())return null;const a=t<=yr?r.gamutP3?1:0:r.gamutP3,o=J2(ae[0].gl,r.tex,r.w,r.h);if(!o)return null;const l=Qs(n);let f=r.w,s=r.h,u=o;if(f>l||s>l){const p=l/Math.max(f,s);f=Math.max(1,Math.min(l,Math.round(r.w*p))),s=Math.max(1,Math.min(l,Math.round(r.h*p)));const g=n,m=r.tex,h={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1,gamutP3:a};e.texs.set(t,h);const _=()=>!e.closed&&e.texs.get(t)===h&&fo(t)===r&&r.tex===m;return dh(o,r.w,r.h,f,s,_).then(v=>{if(!v||!_()){e.texs.get(t)===h&&e.texs.delete(t);return}const b=e.gl||g;if(!b||b.isContextLost&&b.isContextLost()){e.texs.get(t)===h&&e.texs.delete(t);return}try{b.activeTexture(b.TEXTURE1),bt(b);const w=b.createTexture();if(!w){e.texs.get(t)===h&&e.texs.delete(t);return}if(b.bindTexture(b.TEXTURE_2D,w),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),b.pixelStorei(b.UNPACK_ALIGNMENT,4),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,f,s,0,b.RGBA,b.UNSIGNED_BYTE,v),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR_MIPMAP_LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.generateMipmap(b.TEXTURE_2D),Nc(b)||b.isContextLost&&b.isContextLost()){b.deleteTexture(w),e.texs.get(t)===h&&e.texs.delete(t);return}if(h.tex=w,h.pending=!1,e.cvOk=!1,e.glassSlots){const y=Math.fround(t);for(let E=0;E<an;E++)al(e.glassSlots[E],y)&&(e.glassSlots[E].valid=!1,e.glassSlots[E].refs=null)}x.requestFrame()}catch{e.texs.get(t)===h&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===h&&e.texs.delete(t)}),null}n.activeTexture(n.TEXTURE1),bt(n);const d=ug();return d?(n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,f,s,0,n.RGBA,n.UNSIGNED_BYTE,u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.generateMipmap(n.TEXTURE_2D),Nc(n)||n.isContextLost&&n.isContextLost()?(n.deleteTexture(d),null):(e.texs.set(t,{tex:d,gen:0,gamutP3:a}),d)):null}function Uo(e){if(!Ot)return;const t=Math.fround(e),r=[];for(let i=1;i<Je;i++){const a=ae[i];if(!a||a.closed||a.closing)continue;let o=!!(a.texs&&a.texs.has(e));if(!o){const l=i===Z?Tt:a.glassSlots;if(l){for(let f=0;f<l.length;f++)if(al(l[f],t)){o=!0;break}}}if(!o){const l=i===Z?Ce:a.wgpuWin;if(l&&l.glassSlots){for(let f=0;f<l.glassSlots.length;f++)if(al(l.glassSlots[f],t)){o=!0;break}}}o&&r.push(i)}No(e),xn(e);for(let i=0;i<r.length;i++){const a=r[i];if(a===Z)lt=!1,gr=null,Ce&&(Ce.blPyCache=null);else{const o=ae[a];o.cvOk=!1,o.blPyCache=null,o.wgpuWin&&(o.wgpuWin.blPyCache=null)}}}function No(e){if(Ot)for(let t=1;t<Je;t++){const r=ae[t],i=r&&r.texs.get(e);if(i&&(r.texs.delete(e),i.tex))try{(t===Z?n:r.gl).deleteTexture(i.tex)}catch{}}}function dg(){if(!(!ae[0]||!ae[0].atlasTex||!kr))for(let e=0;e<It.length&&e<_t;e++){const[t,r]=It[e];if(!t||!r)continue;const i=J2(ae[0].gl,ae[0].atlasTex,t,r,e);i&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,kr),n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,n.RGBA,n.UNSIGNED_BYTE,i))}}function Na(e,t){if(e.closed)return;Z===e.wid&&cg(0),e.closed=!0;for(const[i,a]of Ys)a.owner===e.wid&&Ys.delete(i);Ot--;try{const i=e.win.innerWidth,a=e.win.innerHeight;e.role&&i>0&&a>0&&$2.set(e.role,{w:i,h:a,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,M2(e),e.wgpuWin&&(DR(e.wgpuWin),e.wgpuWin=null);for(const i of e.texs.values())if(i.tex)try{e.gl.deleteTexture(i.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const a of[e.atlasTex,e.standTex])a&&r.deleteTexture(a);for(const a of e.lv||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.lensLv||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.blPy||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.blTex||[])a&&r.deleteTexture(a);for(const a of e.blFb||[])a&&r.deleteFramebuffer(a);for(const a of e.glassSlots||[])a.bt&&(r.deleteFramebuffer(a.bfb),r.deleteTexture(a.bt));for(const a of e.adFb||[])a&&r.deleteFramebuffer(a);for(const a of e.adTex||[])a&&r.deleteTexture(a);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const a of e.progs||[])a&&a.p&&r.deleteProgram(a.p);for(const a of e.postProgs||[])a&&a.p&&r.deleteProgram(a.p);for(const a of e.pendingProgs||[])un(a,r);for(const a of e.pendingPostProgs||[])un(a,r);jf(e.pendingFences,r);for(const a of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])un(a,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){un(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const a of e.veil.fb)a&&r.deleteFramebuffer(a);for(const a of e.veil.tex)a&&r.deleteTexture(a)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const a of e.vsAd.values())r.deleteShader(a);const i=r.getExtension("WEBGL_lose_context");i&&i.loseContext()}catch{}yu(e.prewarmTimer,e.prewarmIsIdle),Ru(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(gi).fill(null),postProgs:new Array(Pn+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Pn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(gi).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:Ud(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:Ip(),veil:Iu(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const i of Se.values())i.wid===e.wid&&(Al(i)&&js(i),i.clip.remove(),i.layer=null,i.seen=null,i.kind===3&&i.port&&(i.port.close(),i.port=null));if(Ui(),!t||K){ae[e.wid]===e&&(ae[e.wid]=null),!K&&x.tellState&&x.tellState();return}queueMicrotask(()=>{ae[e.wid]===e&&(ae[e.wid]=null),!K&&(we&&we(GR,e.wid,-1),x.tellState&&x.tellState(),x.requestFrame())})}function qR(){for(let e=1;e<Je;e++){const t=ae[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){Na(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(r=>Z2(t,r))}}}function Z2(e,t){if(e.pending=!1,e.raf=0,!(K||e.closed||e.closing)){if(e.win.closed){Na(e,!0);return}!Wo||!Pe||window.__done!==void 0||he(e.wid,()=>{np(),Xn=!0,l2();const r=Og(Jh(t,e.win),e.frame);e.wake.at=-1,Qa=r;try{Pe.frame(rr,Math.max(1,Bt),me,r)}finally{Qa=-1,Xn=!1}})}}function KR(e){if(!Q2()||!ae[0]||!Pe||J==="pending"||J==="none")return 0;let t=1;for(;t<Je&&ae[t];)t++;if(t>=Je)return 0;let r={};if(e.startsWith("{"))try{const S=JSON.parse(e);S&&typeof S=="object"&&(r=S)}catch{}if(r&&r.overlay===!0)return 0;const i=S=>typeof S=="number"&&S>0&&Number.isFinite(S)?Math.round(S):0,a=typeof r.role=="string"?r.role:"",o=a?$2.get(a):null,l=o?o.w:i(r.w)||Math.round(rr||900),f=o?o.h:i(r.h)||Math.round(Bt||700),s=i(r.minW),u=i(r.minH);let d=o?o.left:null,p=o?o.top:null;for(let S=1;S<Je;S++){const k=Co(S);if(!(!k||!a||k.role!==a))try{d=k.win.screenX+28,p=k.win.screenY+28}catch{}}const g=d===null||p===null?"":`,left=${Math.round(d)},top=${Math.round(p)}`;let m=null;try{m=window.open("about:blank","",`popup=yes,width=${l},height=${f}${g}`)}catch{m=null}if(!m)return 0;let h=null;try{h=m.document}catch{h=null}if(!h||!h.body){try{m.close()}catch{}return 0}const _=ae[0],v=document;let b="";try{b=window.getComputedStyle(v.body).backgroundColor||""}catch{b=""}h.title=String(r.title||v.title||"");const w=h.createElement("style");w.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${b||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(h.head||h.documentElement).appendChild(w);const y=h.createElement("canvas"),E=h.createElement("textarea"),A=Z===0?rt:_.ta;for(const S of A&&A.attributes?[...A.attributes]:[])S.name!=="id"&&S.name!=="style"&&E.setAttribute(S.name,S.value);h.body.appendChild(y),h.body.appendChild(E);const R=p2(h,E),M={wid:t,win:m,role:a,minW:s,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},frame:{at:-1},texs:new Map,canvas:y,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(gi).fill(null),postProgs:new Array(Pn+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Pn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(gi).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:E,pw:R,U:{},cssW:0,cssH:0,dpr:m.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:Ud(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:Ip(),veil:Iu(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeEnding:null,imeWire:null,imeX:0,imeY:0,imeH:20,imePendingPos:null,taHad:"",imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:h,hostWin:m,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map,surfaceGamutP3:0,glGamutApplied:!1,wgpuGamutApplied:!1};ae[t]=M,Ot++;let F=!1;if(he(t,()=>{try{if(J==="webgpu"){if(!IR(M))throw new Error("WebGPU popup context setup failed")}else eo(),dg();_2(m,t),HR(M),F=!0}catch(S){x.log("window "+t+": "+S)}}),!F){Na(M,!1);try{m.close()}catch{}return 0}return x.tellState&&x.tellState(),x.requestFrame(),t}function HR(e){const t=e.win,r=e.wid,i=l=>{Tf=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,i,{capture:!0,passive:!0});t.addEventListener("blur",()=>{Tf=0});const a=()=>{x.tellState&&x.tellState()};t.addEventListener("focus",a),t.addEventListener("blur",a);try{e.doc.addEventListener("visibilitychange",a)}catch{}Ca===1&&A2(e),t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(wd=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),f=Math.max(0,e.minH-t.innerHeight);if(l||f)try{t.resizeBy(l,f)}catch{}}),t.addEventListener("message",ub),t.addEventListener("message",db);const o=()=>{e.closed||Na(e,!K)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const yf=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};x.windowsNow=()=>{let e=yf(document);for(let t=1;t<Je;t++){const r=Co(t);r&&(e|=yf(r.doc))}return e},x.windowsSaid=()=>{let e=String(yf(document));for(let t=1;t<Je;t++){const r=Co(t);r&&(e+=","+t+":"+yf(r.doc))}return e},x.windows=(e,t,r)=>{if(e===0)return Q2()?1:0;if(e===1)return KR(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const i=Co(t);if(!i)return 0;if(i.win.closed)return Na(i,!0),0;try{i.win.focus()}catch{}return 1}if(e===3){const i=Co(t);return i?(i.closing=!0,queueMicrotask(()=>{Na(i,!1);try{i.win.close()}catch{}}),1):0}if(e===4)return Z;if(e===5){const i=t<0?Z:t,a=String(r||"");if(i===0)return document.title=a,1;const o=Co(i);if(!o)return 0;try{o.doc.title=a}catch{return 0}return 1}if(e===8){if(t===0)return 8|yf(document);const i=Co(t);return i?8|yf(i.doc):0}return 0};let Tf=0,wd=null,pg=0;const mg=new Map;x.modsHeld=()=>Tf,x.nonModKeysHeld=()=>{let e=0;for(const t of mg.values())e+=t.size;return e},x.nonModKeyDownSeq=()=>pg;let Rf=null,ev="0,0,0,0",tv=!1;function Ed(){if(!Rf&&document.body&&document.body.appendChild){Rf=document.createElement("div");const f=Rf.style;f.position="fixed",f.left=f.top="0",f.width=f.height="0",f.visibility="hidden",f.pointerEvents="none",f.paddingTop="env(safe-area-inset-top, 0px)",f.paddingRight="env(safe-area-inset-right, 0px)",f.paddingBottom="env(safe-area-inset-bottom, 0px)",f.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(Rf)}if(!Rf||!window.getComputedStyle)return;const e=window.getComputedStyle(Rf),t=f=>{const s=parseFloat(f);return s>0?s:0},r=t(e.paddingTop),i=t(e.paddingRight),a=t(e.paddingLeft),o=Td()>0?0:t(e.paddingBottom),l=[r,o,a,i].join(",");l!==ev&&(ev=l,x.post("system",JSON.stringify({bars:{top:r,bottom:o,left:a,right:i}})))}x.barsNow=Ed;const rv=()=>location.pathname+location.search+location.hash;x.historyLocation=rv,x.historyPush=e=>{history.pushState(null,"",e)},x.historyReplace=e=>{history.replaceState(null,"",e)},x.historyBack=()=>{history.back()},x.setPageTitle=e=>{document.title=e},x.loadedTitle=()=>cv,x.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function VR(){const e=i=>{Tf=(i.shiftKey?1:0)|(i.ctrlKey?2:0)|(i.altKey?4:0)|(i.metaKey?8:0)};for(const i of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(i,e,{capture:!0,passive:!0});const t=()=>{Tf=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",i=>{i.key==="Escape"&&!i.isComposing&&i.keyCode!==229&&!i.defaultPrevented&&(wd=i,i.preventDefault())},{capture:!0});const r=()=>{Ed()};window.addEventListener("orientationchange",r),window.screen?.orientation?.addEventListener?.("change",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{x.post("history",JSON.stringify({location:rv()}))}),tv=!0,Ed()}x.renderInit=(e,t,r)=>{Dt++,wf(),vd(),xr=!0,Q=document.getElementById("c"),If&&Q&&(Q=sg(Q,Ie),ae[0]&&(ae[0].canvas=Q)),Ii&&Q&&Q.style&&(Q.style.zIndex="1"),If=!1,Od=!1,rr=e,Bt=t,me!==r&&Fa(),me=r,Q.width=Math.round(e*r),Q.height=Math.round(t*r),Q.style.width=e+"px",Q.style.height=t+"px",vt=!0,_t=1,It=[[0,0]],Ae=4096,Cf=!1,Hh=-1/0,st=zu;try{eo()}catch(i){throw fg("webgl2-failed",i),i}Ha(st.kind,null)},x.renderInitAsync=async(e,t,r,i)=>{xr=!0,Q=document.getElementById("c"),Ii&&Q&&Q.style&&(Q.style.zIndex="1"),rr=e,Bt=t,me!==r&&Fa(),me=r,Q.width=Math.round(e*r),Q.height=Math.round(t*r),Q.style.width=e+"px",Q.style.height=t+"px",J==="webgpu"&&Ce&&(Ce.cvOk=!1,Ce.swapOk=!1,gn=!1);const a=i&&i.warmPipelines!==void 0?i.warmPipelines:!0;return j2({warmPipelines:a})},x.renderPixels=()=>st.readCanvasRgba(),x.renderPixelsAsync=async()=>st.kind==="webgpu"&&typeof st.readCanvasRgbaAsync=="function"?st.readCanvasRgbaAsync():st.readCanvasRgba(),x.renderInfo=()=>st.info(),x.renderGrabOf=(e,t,r,i)=>{const a=i*P,o=c;c=new Float32Array(a+P),c.set(e.subarray(0,a));try{const l=ul(t,r,i);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{c=o}};let Io=!1,yd=!1,nv=null;x.keyCatch=e=>{Io=(e&-5)!==0,yd=(e&4)!==0},x.setKeyPhysical=e=>{nv=e};function Td(){if(Z!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=document.documentElement,r=t&&t.clientWidth;if(e.width>0&&r>0&&Math.abs(e.width-r)>2)return 0;let i=Bt;if(!Gn&&!xr&&Q&&typeof Q.getBoundingClientRect=="function"){const o=Q.getBoundingClientRect();o&&o.height>0&&(i=o.height)}const a=i-e.height-e.offsetTop;return a>=1?a:0}x.imeInset=Td;const iv=1<<30,hg=32<<20,YR=16*1024*1024,di=new Map;let jR=1;const $R=e=>e&&e.length<=hg?e:"";let $c=null;const qi=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function QR(e){if(e.type==="image/png")return e.size<=iv?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>hg)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>YR)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const i=await new Promise(a=>r.toBlob(a,"image/png"));return i?i.size<=iv?[1,new Uint8Array(await i.arrayBuffer())]:[2,null]:[3,null]}x.clipRead=()=>{const e=jR++,t={state:0,text:"",html:"",picture:0,png:new Uint8Array(0),files:[]};di.set(e,t);const r=$c;return $c=null,(async()=>{const i=navigator.clipboard;try{if(r){t.text=r.text,t.html=r.html;for(const a of r.files)a.size>1024*1024*1024||t.files.push([a.name||(a.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await a.arrayBuffer())])}else if(i&&i.read)for(const a of await i.read()){if(a.types.includes("text/plain")&&(t.text=await(await a.getType("text/plain")).text()),a.types.includes("text/html"))try{const l=await a.getType("text/html");l.size<=hg&&(t.html=await l.text())}catch{}const o=a.types.find(l=>l.startsWith("image/"));if(o)try{const[l,f]=await QR(await a.getType(o));t.picture=l,f&&(t.png=f)}catch{t.picture=3}break}else i&&i.readText&&(t.text=await i.readText())}catch{if(!r&&!t.text&&!t.picture&&i&&i.readText)try{t.text=await i.readText()}catch{}}t.state=1,He(Nv,e,1),x.requestFrame()})(),e},x.clipState=e=>di.has(e)?di.get(e).state:-1,x.clipPicture=e=>(di.get(e)||{}).picture||0,x.clipText=e=>(di.get(e)||{}).text||"",x.clipHtml=e=>(di.get(e)||{}).html||"",x.clipPng=e=>(di.get(e)||{}).png||new Uint8Array(0),x.clipFiles=e=>(di.get(e)||{}).files?.length||0,x.clipFileName=(e,t)=>(di.get(e)||{}).files?.[t]?.[0]||"",x.clipFile=(e,t)=>(di.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),x.clipEnd=e=>{di.delete(e)},x.clipSet=(e,t,r)=>{const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&i.write?i.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Bo=null,gg=!1;x.keepAwake=e=>{gg=!!e,e&&!Bo&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!gg){t.release();return}Bo=t,t.addEventListener("release",()=>{Bo===t&&(Bo=null)})}).catch(()=>{}):!e&&Bo&&(Bo.release().catch(()=>{}),Bo=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&gg&&!Bo&&x.keepAwake(!0)}),x.haptic=()=>{},globalThis.__mbhost=x,au()&&bd()&&q2()})();
