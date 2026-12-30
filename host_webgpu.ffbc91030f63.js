(()=>{"use strict";function Ds(l){const{AD_MAX:li,AD_PEAK_W:hl,ATLAS:Br,BLUR_LAYERS:Gs,FRAME_SNAP_ID_MAX:en,FRAME_SNAP_ID_MIN:tn,GLASS_SLOTS:Wr,H:oe,INST:H,LAYER_TEX:lt,LAYER_DEPTH_TEX:Ei,GPU3D_TEX_BASE:Vr,GPU3D_TEX_MAX_ID:rn,GPU3D_CAP_SUPPORTED:ln,GPU3D_CAP_MSAA_4X:As,GPU3D_CAP_FLOAT_TARGETS:qs,GPU3D_CAP_FLOAT_MSAA:Fs,GPU3D_CAP_DEPTH_SAMPLE:sn,GPU3D_CAP_DEPTH_RESOLVE_4X:Os,GPU3D_TARGET_FLOAT16:an,GPU3D_TARGET_DEPTH:nn,GPU3D_TARGET_MSAA_4X:on,GPU3D_TARGET_MIPMAPS:cn,GPU3D_PASS_WAITS:un,GPU3D_MAX_BATCH_BYTES:fn,parseGpu3dPipelineDesc:pn,parseGpu3dBatchFrame:dn,parseGpu3dPass:mn,gpu3dTexFormatInfo:O0,gpu3dValidateTexArgs:vn,gpu3dBuildMipChain:_n,gpu3dFailed:gn,layerLost:xn,MB_BLUR_2D_PX:bn,MB_BLUR_2D_SG:hn,MB_BLUR_7X7_SG:yn,MB_WINS:Es,MB_X4_SG:Kr,STREAM_TEX:Pi,VEIL_MAX:Ni,VEIL_SETTLE_SEC:wn,VEIL_TAU:Sn,adAdvanceCurMask:kn,adCollectAndMatch:Cn,adFillUniforms:yl,adFinalizeFrame:Ns,adNextDt:wl,bandOut:xi,bareTextBox:Pn,blur2dLooks:Tn,blurDownsamplePlan:Sl,blurParams:ji,boxHits:Is,captureKeys:Bs,closeGlassParts:Ln,computeDonorPlan:kl,customShaders:Yr,cut:ct,damageBounds:$i,damageHits:cr,damagePinnedSlots:ur,destroyDeviceOnce:zn,donorEligTids:Ws,fallbackToWebGL2:Qt,finishPresent:Cl,frameBoxes:Vs,frameIndex:Ks,freeVideoPicture:Mn,gadBox:Rn,ggb:bi,glassIdleTick:Un,gmap:tt,grabLevels:Ys,grabOf:Dn,grabSame:Gn,blurLayerBounds:An,blurBitsShiftEq:qn,grabShiftSame:Fn,grad:Hs,gshape:js,guvc:He,images:On,inWin:si,invalidateWgpuSurfaces:Ti,isSimpleRect:E0,isWgpuActive:En,layers:Pt,liquidKindFor:Pl,mbBands:zr,meshExactInt:Xi,mipCount:Hr,outsideCut:Nn,plainBlurBits:In,progLevelPx:Bn,rememberCapture:Tl,resetsGlassBinding:Ll,rtH:$s,rtScale:Ji,rtW:Xs,shiftStretched:Js,shotAt:fr,slotGone:Wn,slotsForget:pr,slotsInvalidate:dr,slotsInvalidateLayer:mr,streams:Vn,rideNext:Kn,rideShown:Yn,takeParts:Hn,texSourceOf:hi,underSame:jn,underShiftSame:$n,underTake:Xn,veilAssign:Zs,views:zl,webglBackend:Jn,webglGlassLightAngle:Zn,webglRenderDirty:Qn,webglRenderScrollShift:eo,wins:ai,withVideoPictures:to,writeRefFrameDataUrl:io}=l,Nt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,Mt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,st=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,jr=typeof GPUTextureUsage<"u"?GPUTextureUsage.STORAGE_BINDING:8,at=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,ro=32,lo=typeof GPUBufferUsage<"u"?GPUBufferUsage.MAP_READ:1,nt=typeof GPUBufferUsage<"u"?GPUBufferUsage.COPY_DST:8,It=typeof GPUBufferUsage<"u"?GPUBufferUsage.UNIFORM:64,Zi=typeof GPUBufferUsage<"u"?GPUBufferUsage.STORAGE:128,so=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDIRECT:256,ao=typeof GPUMapMode<"u"?GPUMapMode.READ:1,Mr=1024,Ml=256,no=65536,oo=8,co=64,uo=1024*1024,Qs=16384,fo=256,ea=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag)?.get||null,po=u=>{if(!ArrayBuffer.isView(u))return"";if(ea)return ea.call(u)||"";const x=Object.prototype.toString.call(u);return x.startsWith("[object ")?x.slice(8,-1):""},vr=()=>oe.env("INVAR_WEB_GPU_DRIVEN")!=="0";function _r(u){u&&(u.instShadowValid=!1,u.instShadowN=-1,u.instShadowWin=null,u.instShadowF32Ref=null,u.instShadowF32Gen=-1)}function gr(u){u&&(u.uboShadowValid=!1,u.uboShadowLen=0,u.uboShadowWin=null)}function xr(u){u&&(u.cullUboShadowValid=!1,u.cullUboShadowLen=0,u.cullUboShadowWin=null)}const mo=[0,1,2,3,4,7,9,10,11,16,17,18],Rl=[0,1,2,3,4,11,16],Ul=new Set(Rl),vo=[0,1,2,4,11,16],ta=64,_o=new Set([5,6,13,20,21]),br=u=>u===-1||Ul.has(u),Dl=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18]),ia=8,Gl=`
fn mb_smoothness(r: f32, room: f32) -> f32 {
  if (r <= 0.0) { return 0.0; }
  return clamp((room - r) / (0.25 * r), 0.0, 1.0);
}
fn mb_capsule_room(ha: f32, rr: f32) -> f32 {
  return min((ha - rr) / (0.4 * rr), 1.0);
}
fn mb_capsule_ease(u_in: f32, k: f32) -> f32 {
  let u0 = 1.0 - 0.675 * k;
  let u1 = 1.0 + 0.4 * k;
  if (k <= 0.0 || u_in <= u0 || u_in >= u1) { return 0.0; }
  let h = u1 - u0;
  let t = (u_in - u0) / h;
  let t2 = t * t;
  let t3 = t2 * t;
  let t4 = t3 * t;
  let m = 1.0 - t;
  let m2 = m * m;
  let s = sqrt(u0 * (2.0 - u0));
  let v = 1.0 - u0;
  let s3 = s * s * s;
  let c0 = 1.0 - s;
  let c1 = -v / s * h;
  let c2 = h * h / s3;
  let c3 = -3.0 * v * h * h * h / (s3 * s * s);
  let w0 = 1.0 - t4 * (35.0 - 84.0 * t + 70.0 * t2 - 20.0 * t3);
  let w1 = t - t4 * (20.0 - 45.0 * t + 36.0 * t2 - 10.0 * t3);
  let w2 = (t2 - t4 * (10.0 - 20.0 * t + 15.0 * t2 - 4.0 * t3)) / 2.0;
  let w3 = (t3 - t4 * (4.0 - 6.0 * t + 4.0 * t2 - t3)) / 6.0;
  let eased = c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + k * k * sqrt(k) * t4 * m2 * m2;
  let circ = select(0.0, 1.0 - sqrt(u_in * (2.0 - u_in)), u_in < 1.0);
  return eased - circ;
}
fn mb_corner_shape(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  let q = abs(p) - hs + vec2<f32>(R);
  let m = max(q, vec2<f32>(0.0));
  let l = length(m);
  if (s <= 0.0 || min(m.x, m.y) <= 0.0 || l <= R - band || l >= 1.107 * R + band) {
    return l + min(max(q.x, q.y), 0.0) - R;
  }
  let hi = max(m.x, m.y);
  let t = min(m.x, m.y) / hi;
  if (s >= 1.0) {
    let A = 1.0000098 + t * (-0.00106380035 + t * (0.0390446602 + t * (1.21491043 + t * (-1.49650831 + t * (1.90947795 + t * (-2.77580972 + t * (2.11536546 + t * -0.591224537)))))));
    let B = 1.00001404 + t * (-0.00136262193 + t * (0.039570688 + t * (0.648050719 + t * (-0.725922772 + t * (0.327888394 + t * (-0.914717465 + t * (1.13728689 + t * -0.403984265)))))));
    return hi * A - R * B;
  }
  let n = 2.0 + 0.8284271247461903 * s;
  let tn1 = pow(t, n - 1.0);
  let tn = tn1 * t;
  let uu = pow(1.0 + tn, 1.0 / n);
  return (hi * uu - R) * (1.0 + tn) / (uu * sqrt(1.0 + tn1 * tn1));
}
fn mb_capsule_tail(along: f32, across: f32, ha: f32, hc: f32, rr: f32) -> f32 {
  let k = mb_capsule_room(ha, rr);
  let tight = 1.0 - mb_smoothness(rr, hc);
  if (k <= 0.0 || tight <= 0.0) { return 0.0; }
  let e = mb_capsule_ease((ha - along) / rr, k);
  if (e == 0.0) { return 0.0; }
  let qa = along - ha + rr;
  let qc = across - hc + rr;
  let ma = max(qa, 0.0);
  let mc = max(qc, 0.0);
  let l = sqrt(ma * ma + mc * mc);
  let n = select(select(0.0, 1.0, qc >= qa), mc / l, l > 0.0);
  return tight * e * rr * n;
}
fn mb_sd_corner(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  if (s < 0.0) { return mb_corner_shape(p, hs, r, 0.0, band); }
  let d = mb_corner_shape(p, hs, r, s, band);
  let rr = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  if (s >= 1.0 || rr <= 0.0) { return d; }
  let a = abs(p);
  return d + (1.0 - s) * (mb_capsule_tail(a.x, a.y, hs.x, hs.y, rr) + mb_capsule_tail(a.y, a.x, hs.y, hs.x, rr));
}
fn mb_corner_of(p: vec2<f32>, r: vec4<f32>) -> f32 {
  return select(select(r.z, r.y, p.y < 0.0), select(r.w, r.x, p.y < 0.0), p.x < 0.0);
}
fn mb_clip_corner(p: vec2<f32>, k: vec2<f32>, inward: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = r * (1.0 + 0.25 * max(s, 0.0));
  let hv = max(hs, vec2<f32>(R, R));
  return mb_sd_corner(max(hv - (p - k) * inward, vec2<f32>(0.0, 0.0)), hv, r, s, band);
}
fn mb_sd_clip(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, band: f32) -> f32 {
  let hs = max((c.zw - c.xy) * 0.5, vec2<f32>(0.0, 0.0));
  let q = abs(p - (c.xy + hs)) - hs;
  var d = length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  let tl = p - c.xy;
  let br = c.zw - p;
  if (r.x > 0.0) {
    let lx = r.x * select(select(1.75, 1.25, s.x >= 1.0), 1.0, s.x < 0.0);
    if (tl.x < lx && tl.y < lx) { d = max(d, mb_clip_corner(p, c.xy, vec2<f32>(1.0, 1.0), hs, r.x, s.x, band)); }
  }
  if (r.y > 0.0) {
    let ly = r.y * select(select(1.75, 1.25, s.y >= 1.0), 1.0, s.y < 0.0);
    if (br.x < ly && tl.y < ly) { d = max(d, mb_clip_corner(p, c.zy, vec2<f32>(-1.0, 1.0), hs, r.y, s.y, band)); }
  }
  if (r.z > 0.0) {
    let lz = r.z * select(select(1.75, 1.25, s.z >= 1.0), 1.0, s.z < 0.0);
    if (br.x < lz && br.y < lz) { d = max(d, mb_clip_corner(p, c.zw, vec2<f32>(-1.0, -1.0), hs, r.z, s.z, band)); }
  }
  if (r.w > 0.0) {
    let lw = r.w * select(select(1.75, 1.25, s.w >= 1.0), 1.0, s.w < 0.0);
    if (tl.x < lw && br.y < lw) { d = max(d, mb_clip_corner(p, c.xw, vec2<f32>(1.0, -1.0), hs, r.w, s.w, band)); }
  }
  return d;
}
fn mb_sd_box(p: vec2<f32>, hs: vec2<f32>, r: f32, band: f32) -> f32 {
  let room = min(hs.x, hs.y);
  if (r < 0.0) { return mb_sd_corner(p, hs, min(-r, room), -1.0, band); }
  let rr = min(r, room);
  return mb_sd_corner(p, hs, rr, mb_smoothness(rr, room), band);
}
`,go=`
override POST_MODE: i32 = 0;

struct PostUniforms {
  u_a: vec4<f32>,
  u_b: vec4<f32>,
  u_c: array<vec4<f32>, 9>,
};

@group(0) @binding(0) var<uniform> pu: PostUniforms;
@group(0) @binding(1) var u_src: texture_2d<f32>;
@group(0) @binding(2) var u_lv1: texture_2d<f32>;
@group(0) @binding(3) var u_lv2: texture_2d<f32>;
@group(0) @binding(4) var u_lv3: texture_2d<f32>;
@group(0) @binding(5) var s_post: sampler;

${Gl}

fn mb_max4(v: vec4<f32>) -> f32 { return max(max(v.x, v.y), max(v.z, v.w)); }
fn mb_contained_rect_dist(p: vec2<f32>, c: vec4<f32>) -> f32 {
  let hs = (c.zw - c.xy) * 0.5;
  let q = abs(p - c.xy - hs) - hs;
  return length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
}
fn mb_contained_clip_dist(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>) -> f32 {
  let hs = max((c.zw - c.xy) * 0.5, vec2<f32>(0.0, 0.0));
  let q = abs(p - (c.xy + hs)) - hs;
  var d = length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  if (r.x > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.x, c.y), vec2<f32>( 1.0,  1.0), hs, r.x, s.x, 1e9)); }
  if (r.y > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.z, c.y), vec2<f32>(-1.0,  1.0), hs, r.y, s.y, 1e9)); }
  if (r.z > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.z, c.w), vec2<f32>(-1.0, -1.0), hs, r.z, s.z, 1e9)); }
  if (r.w > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.x, c.w), vec2<f32>( 1.0, -1.0), hs, r.w, s.w, 1e9)); }
  return d;
}
fn mb_contained_dist(p: vec2<f32>, box: vec4<f32>, rr: vec4<f32>, clip: vec4<f32>, rc: vec4<f32>, rs: vec4<f32>,
                     outer: vec4<f32>, orc: vec4<f32>, ors: vec4<f32>) -> f32 {
  let hs = (box.zw - box.xy) * 0.5;
  let q = p - box.xy - hs;
  var d = max(mb_sd_box(q, hs, mb_corner_of(q, rr), 1e9), mb_contained_clip_dist(p, clip, rc, rs));
  if (mb_max4(orc) > 0.0) { d = max(d, mb_contained_clip_dist(p, outer, orc, ors)); }
  return d;
}
fn mb_contained_corner(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, pad: f32) -> bool {
  let ar = abs(r);
  let R = ar * 2.5 + vec4<f32>(pad, pad, pad, pad);
  return (ar.x > 0.0 && p.x < c.x + R.x && p.y < c.y + R.x) ||
         (ar.y > 0.0 && p.x > c.z - R.y && p.y < c.y + R.y) ||
         (ar.z > 0.0 && p.x > c.z - R.z && p.y > c.w - R.z) ||
         (ar.w > 0.0 && p.x < c.x + R.w && p.y > c.w - R.w);
}
fn mb_contained_point(p: vec2<f32>, box: vec4<f32>, rr: vec4<f32>, clip: vec4<f32>, rc: vec4<f32>, rs: vec4<f32>,
                      outer: vec4<f32>, orc: vec4<f32>, ors: vec4<f32>, pixel: f32) -> vec2<f32> {
  let pad = 1.5 * pixel;
  if (!mb_contained_corner(p, box, rr, pad) && !mb_contained_corner(p, clip, rc, pad) &&
      !mb_contained_corner(p, outer, orc, pad)) { return p; }
  var lo = max(box.xy, clip.xy);
  var hi = min(box.zw, clip.zw);
  if (mb_max4(orc) > 0.0) { lo = max(lo, outer.xy); hi = min(hi, outer.zw); }
  var inside = (lo + hi) * 0.5;
  var outside = p;
  var id: f32 = 0.0;
  var inset: f32 = 0.0;
  for (var i = 0; i < 17; i = i + 1) {
    var probe = p;
    if (i == 1) { probe = (lo + hi) * 0.5; }
    else if (i == 2) { probe = clamp((clip.xy + clip.zw) * 0.5, lo, hi); }
    else if (i == 3) { probe = clamp((box.xy + box.zw) * 0.5, lo, hi); }
    else if (i == 4) { probe = select(inside, clamp((outer.xy + outer.zw) * 0.5, lo, hi), mb_max4(orc) > 0.0); }
    else if (i > 4) { probe = (outside + inside) * 0.5; }
    let d = mb_contained_dist(probe, box, rr, clip, rc, rs, outer, orc, ors);
    if (i == 0) {
      if (d <= -pad) { return p; }
      var straight = max(mb_contained_rect_dist(p, box), mb_contained_rect_dist(p, clip));
      if (mb_max4(orc) > 0.0) { straight = max(straight, mb_contained_rect_dist(p, outer)); }
      if (d <= straight + 0.001 * pixel) { return p; }
    } else if (i <= 4) {
      if (i == 1 || d < id) { inside = probe; id = d; }
      if (i == 4) {
        if (id >= 0.0) { return p; }
        inset = min(pad, -id * 0.5);
      }
    } else if (d > -inset) {
      outside = probe;
    } else {
      inside = probe;
    }
  }
  return inside;
}

@vertex
fn vs_post(@builtin(vertex_index) vid: u32) -> @builtin(position) vec4<f32> {
  var pts = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pts[vid], 0.0, 1.0);
}

// A progressive blur's look at deviation target_px (whole-size pixels) from its levels: u_src whole size, u_lv1..3
// each Gaussian to sp^(j/k); under lv1's an exact 3x3 / 7x7 Gaussian of u_src going over to lv1, above it between
// the levels by the log of the deviation, at sp or more the top level itself
fn mb_prog_bezier(r: f32, cb: vec4<f32>) -> f32 {
  let x = 1.0 - clamp(r, 0.0, 1.0);
  if (x <= 0.0) { return 1.0; }
  if (x >= 1.0) { return 0.0; }
  let ax = 3.0 * cb.x - 3.0 * cb.z + 1.0;
  let bx = 3.0 * cb.z - 6.0 * cb.x;
  let cx = 3.0 * cb.x;
  var lo: f32 = 0.0;
  var hi: f32 = 1.0;
  var t: f32 = x;
  var step_sz: f32 = 1.0;
  for (var i: i32 = 0; i < 24; i = i + 1) {
    let fx = ((ax * t + bx) * t + cx) * t - x;
    if (fx == 0.0) { break; }
    if (fx < 0.0) { lo = t; } else { hi = t; }
    if (hi - lo <= 2e-6) { t = 0.5 * (lo + hi); break; }
    let dx = (3.0 * ax * t + 2.0 * bx) * t + cx;
    if (dx > 1e-6 && abs(2.0 * fx) < step_sz * dx) {
      let dt = fx / dx;
      let nt = t - dt;
      if (nt > lo && nt < hi) {
        if (abs(dt) <= 2e-6 && dx > 0.02) { t = nt; break; }
        step_sz = abs(dt);
        t = nt;
        continue;
      }
    }
    step_sz = 0.5 * (hi - lo);
    t = 0.5 * (lo + hi);
  }
  let u = 1.0 - t;
  let y = 3.0 * u * u * t * cb.y + 3.0 * u * t * t * cb.w + t * t * t;
  return clamp(1.0 - y, 0.0, 1.0);
}
fn mb_prog_pyr(fc: vec4<f32>, m0: vec4<f32>, m1: vec4<f32>, m2: vec4<f32>, m3: vec4<f32>, sp: f32, kf: f32, target_px: f32) -> vec4<f32> {
  let ki = i32(kf + 0.5);
  if (target_px >= sp) {
    if (ki <= 1) { return textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0); }
    if (ki == 2) { return textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0); }
    return textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0);
  }
  let sig1 = pow(sp, 1.0 / kf);
  if (target_px <= sig1 || kf <= 1.05) {
    let uv0_min = m0.xy * 0.5;
    let uv0_max = m0.zw;
    let c_uv = fc.xy * m0.xy;
    var g_small: vec4<f32>;
    if (target_px <= 0.01) {
      g_small = textureSampleLevel(u_src, s_post, clamp(c_uv, uv0_min, uv0_max), 0.0);
    } else if (target_px <= 0.55) {
      let inv2 = -0.5 / (target_px * target_px);
      let w1 = exp(inv2);
      let o1 = w1 / (0.5 + w1);
      let ox = vec2<f32>(o1, 0.0) * m0.xy;
      let oy = vec2<f32>(0.0, o1) * m0.xy;
      g_small = (textureSampleLevel(u_src, s_post, clamp(c_uv - ox - oy, uv0_min, uv0_max), 0.0) +
                 textureSampleLevel(u_src, s_post, clamp(c_uv + ox - oy, uv0_min, uv0_max), 0.0) +
                 textureSampleLevel(u_src, s_post, clamp(c_uv - ox + oy, uv0_min, uv0_max), 0.0) +
                 textureSampleLevel(u_src, s_post, clamp(c_uv + ox + oy, uv0_min, uv0_max), 0.0)) * 0.25;
    } else {
      let inv2 = -0.5 / (target_px * target_px);
      let w1 = exp(inv2);
      let w2 = exp(4.0 * inv2);
      let w3 = exp(9.0 * inv2);
      let W1 = 0.5 + w1;
      let W2 = w2 + w3;
      let o1 = w1 / W1;
      let o2 = (2.0 * w2 + 3.0 * w3) / max(W2, 1e-6);
      let inv_sum = 0.5 / (W1 + W2);
      let p1 = W1 * inv_sum;
      let p2 = W2 * inv_sum;
      var ox = array<f32, 4>(-o2, -o1, o1, o2);
      var pw = array<f32, 4>(p2, p1, p1, p2);
      g_small = vec4<f32>(0.0);
      for (var iy = 0; iy < 4; iy = iy + 1) {
        var row = vec4<f32>(0.0);
        let uy = clamp(c_uv.y + ox[iy] * m0.y, uv0_min.y, uv0_max.y);
        for (var ix = 0; ix < 4; ix = ix + 1) {
          let ux = clamp(c_uv.x + ox[ix] * m0.x, uv0_min.x, uv0_max.x);
          row = row + textureSampleLevel(u_src, s_post, vec2<f32>(ux, uy), 0.0) * pw[ix];
        }
        g_small = g_small + row * pw[iy];
      }
    }
    let blend_lo = min(1.1, sig1 * 0.45);
    let bt = clamp((target_px - blend_lo) / max(sig1 - blend_lo, 1e-4), 0.0, 1.0);
    let blend1 = select(0.0, pow(bt, 1.8), bt > 0.0);
    if (blend1 > 0.0) {
      let c_lv1 = textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0);
      return mix(g_small, c_lv1, blend1);
    }
    return g_small;
  }
  // three levels (k 3): lv2 at the soft core, 3.25 of 32 (mb_prog_level_px), between lv1 and lv3 by the log of the
  // deviation, so a core of lv2 is a level itself, never lv1 mixed in
  if (kf > 2.5) {
    let sig2 = min(pow(sp, 2.0 / 3.0), max(sig1 * 1.35, sp * 0.1015625));
    if (target_px <= sig2) {
      return mix(textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0), textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0), clamp(log(target_px / sig1) / max(log(sig2 / sig1), 1e-4), 0.0, 1.0));
    }
    return mix(textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0), textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0), clamp(log(target_px / sig2) / max(log(sp / sig2), 1e-4), 0.0, 1.0));
  }
  let lv_u = clamp(1.0 + (kf - 1.0) * log(target_px / sig1) / max(log(sp / sig1), 1e-4), 1.0, kf);
  var idx = min(i32(floor(lv_u)), ki - 1);
  if (idx < 0) { idx = 0; }
  let f = lv_u - f32(idx);
  var c0: vec4<f32>;
  var c1: vec4<f32>;
  if (idx == 0) {
    c0 = textureSampleLevel(u_src, s_post, clamp(fc.xy * m0.xy, m0.xy * 0.5, m0.zw), 0.0);
    c1 = textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0);
  } else if (idx == 1) {
    c0 = textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0);
    c1 = textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0);
  } else {
    c0 = textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0);
    c1 = textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0);
  }
  return mix(c0, c1, f);
}

@fragment
fn fs_post(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let ts = pu.u_a.xy;
  let lo = ts * 0.5;
  let hi = pu.u_b.xy;
  if (POST_MODE == 8) {
    let c = floor(fc.xy) * 4.0 + vec2<f32>(2.0);
    let o4 = vec4<f32>(-3.0333333, -0.9545454, 0.9545454, 3.0333333);
    let w4 = vec4<f32>(0.15625, 0.34375, 0.34375, 0.15625);
    var acc = vec4<f32>(0.0);
    for (var iy = 0; iy < 4; iy = iy + 1) {
      let uy = clamp((c.y + o4[iy]) * ts.y, lo.y, hi.y);
      let row = textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.x) * ts.x, lo.x, hi.x), uy), 0.0) * w4.x +
                textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.y) * ts.x, lo.x, hi.x), uy), 0.0) * w4.y +
                textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.z) * ts.x, lo.x, hi.x), uy), 0.0) * w4.z +
                textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.w) * ts.x, lo.x, hi.x), uy), 0.0) * w4.w;
      acc = acc + row * w4[iy];
    }
    return acc;
  }
  if (POST_MODE == 7) {
    let uv = fc.xy * ts;
    let m = i32(pu.u_c[4].x + 0.5);
    let flat4 = pu.u_c[4].y > 0.5;
    let taps = select(2 * m - 1, 4, flat4);
    var acc = vec4<f32>(0.0);
    var wsum: f32 = 0.0;
    for (var b = 0; b < 13; b = b + 1) {
      if (b >= taps) { break; }
      let bi = select((b + 1) / 2, b, flat4);
      let pb = pu.u_c[bi / 2];
      var oy = select(select(pb.z, pb.x, (bi & 1) == 0), pu.u_c[0][b], flat4);
      let wy = select(select(pb.w, pb.y, (bi & 1) == 0), pu.u_c[1][b], flat4);
      if (!flat4 && (b & 1) == 0 && b > 0) { oy = -oy; }
      var row = vec4<f32>(0.0);
      var rs: f32 = 0.0;
      for (var a = 0; a < 13; a = a + 1) {
        if (a >= taps) { break; }
        let ai = select((a + 1) / 2, a, flat4);
        let pa = pu.u_c[ai / 2];
        var ox = select(select(pa.z, pa.x, (ai & 1) == 0), pu.u_c[0][a], flat4);
        let wx = select(select(pa.w, pa.y, (ai & 1) == 0), pu.u_c[1][a], flat4);
        if (!flat4 && (a & 1) == 0 && a > 0) { ox = -ox; }
        row = row + textureSampleLevel(u_src, s_post, clamp(uv + vec2<f32>(ox, oy) * ts, lo, hi), 0.0) * wx;
        rs = rs + wx;
      }
      acc = acc + (row / rs) * wy;
      wsum = wsum + wy;
    }
    return acc / wsum;
  }
  if (POST_MODE == 6) {
    let uv = fc.xy * ts;
    let dir = pu.u_b.zw * ts;
    let sg = pu.u_a.w;
    let k = -0.5 / (sg * sg);
    let c0 = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0);
    var oS = c0;
    var oL = pow(max(c0.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
    var wsum: f32 = 1.0;
    let n = i32(ceil(sg * 3.0));
    for (var i = 1; i <= 64; i = i + 2) {
      if (i > n) { break; }
      let fi = f32(i);
      let fi1 = f32(i + 1);
      let w1 = exp((fi * fi) * k);
      let w2 = exp((fi1 * fi1) * k);
      let w = w1 + w2;
      let off = (fi * w1 + fi1 * w2) / w;
      let cp = textureSampleLevel(u_src, s_post, clamp(uv + dir * off, lo, hi), 0.0);
      let cm = textureSampleLevel(u_src, s_post, clamp(uv - dir * off, lo, hi), 0.0);
      oS = oS + (cp + cm) * w;
      oL = oL + (pow(max(cp.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) + pow(max(cm.rgb, vec3<f32>(0.0)), vec3<f32>(2.2))) * w;
      wsum = wsum + 2.0 * w;
    }
    let outS = oS / wsum;
    let outL = pow(max(oL / wsum, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2));
    let bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
    return vec4<f32>(mix(outS.rgb, outL, bw), outS.a);
  }
  if (POST_MODE == 5) {
    var cSharp: vec4<f32>;
    let sg = pu.u_a.w;
    if (sg > 0.3) {
      let uv = fc.xy * ts;
      let dir = pu.u_b.zw * ts;
      let k = -0.5 / (sg * sg);
      var o_sum = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0);
      var wsum: f32 = 1.0;
      let n = i32(ceil(sg * 3.0));
      for (var i = 1; i <= 64; i = i + 2) {
        if (i > n) { break; }
        let fi = f32(i);
        let fi1 = f32(i + 1);
        let w1 = exp((fi * fi) * k);
        let w2 = exp((fi1 * fi1) * k);
        let w = w1 + w2;
        let off = (fi * w1 + fi1 * w2) / w;
        o_sum = o_sum + (textureSampleLevel(u_src, s_post, clamp(uv + dir * off, lo, hi), 0.0) +
                         textureSampleLevel(u_src, s_post, clamp(uv - dir * off, lo, hi), 0.0)) * w;
        wsum = wsum + 2.0 * w;
      }
      cSharp = o_sum / wsum;
    } else if (pu.u_c[4].w > 0.001) {
      let uv = fc.xy * ts;
      let ox = vec2<f32>(pu.u_c[4].w, 0.0) * ts;
      let oy = vec2<f32>(0.0, pu.u_c[4].w) * ts;
      cSharp = (textureSampleLevel(u_src, s_post, clamp(uv - ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_post, clamp(uv + ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_post, clamp(uv - ox + oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_post, clamp(uv + ox + oy, lo, hi), 0.0)) * 0.25;
    } else {
      cSharp = textureSampleLevel(u_src, s_post, clamp(fc.xy * ts, lo, hi), 0.0);
    }
    let cWide = textureSampleLevel(u_lv3, s_post, clamp(fc.xy * pu.u_c[5].xy, pu.u_c[5].zw * 0.5, pu.u_c[4].xy), 0.0);
    return mix(cWide, cSharp, pu.u_c[4].z);
  }
  if (POST_MODE == 4) {
    let p = pu.u_c[0].xy + fc.xy * pu.u_c[0].zw;
    var ramp: f32 = 1.0;
    if (pu.u_c[1].y != 0.0) { ramp = ramp * clamp((p.y - pu.u_c[1].x) / abs(pu.u_c[1].y), 0.0, 1.0); }
    if (pu.u_c[1].w != 0.0) { ramp = ramp * clamp((pu.u_c[1].z - p.y) / abs(pu.u_c[1].w), 0.0, 1.0); }
    if (pu.u_c[2].y != 0.0) { ramp = ramp * clamp((p.x - pu.u_c[2].x) / abs(pu.u_c[2].y), 0.0, 1.0); }
    if (pu.u_c[2].w != 0.0) { ramp = ramp * clamp((pu.u_c[2].z - p.x) / abs(pu.u_c[2].w), 0.0, 1.0); }
    let sp = max(pu.u_c[3].x, 1.0);
    let kf = pu.u_c[3].y;
    let m0 = pu.u_c[4];
    let m1 = pu.u_c[5];
    let m2 = pu.u_c[6];
    let m3 = pu.u_c[7];
    if (kf < 0.5) { return textureSampleLevel(u_src, s_post, clamp(fc.xy * m0.xy, m0.xy * 0.5, m0.zw), 0.0); }
    let r = clamp(ramp, 0.0, 1.0);
    if (r <= 0.0) { return textureSampleLevel(u_src, s_post, clamp(fc.xy * m0.xy, m0.xy * 0.5, m0.zw), 0.0); }
    // UIScrollEdgeEffect.soft: the mask m, easeInEaseOut (0.52 smoothstep + 0.48 smootherstep, within 1/255), drives
    // two Gaussians from the same levels, a core of 3.25/32 of the deviation (lv2 whole) under the whole deviation (lv3;
    // with fewer levels sp sqrt(m)), the halo 0.60 m of it; whole (r 1) the core still shows: no seam where the ramp tops out
    var m: f32;
    if (pu.u_c[3].w > 0.5) {
      m = mb_prog_bezier(r, pu.u_c[8]);
    } else {
      let s3 = r * r * (3.0 - 2.0 * r);
      let s5 = r * r * r * (r * (r * 6.0 - 15.0) + 10.0);
      m = 0.52 * s3 + 0.48 * s5;
    }
    let core_px = sp * 0.1015625 * m;
    let w_halo = 0.60 * m;
    let c_core = mb_prog_pyr(fc, m0, m1, m2, m3, sp, kf, core_px);
    var c_halo: vec4<f32>;
    if (kf > 2.5) {
      c_halo = textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0);
    } else {
      c_halo = mb_prog_pyr(fc, m0, m1, m2, m3, sp, kf, sp * sqrt(m));
    }
    return mix(c_core, c_halo, w_halo);
  }
  if (POST_MODE == 3) {
    var p = pu.u_c[0].xy + fc.xy * pu.u_c[0].zw;
    p = mb_contained_point(p, pu.u_c[1], pu.u_c[2], pu.u_c[3], pu.u_c[4], pu.u_c[5], pu.u_c[6], pu.u_c[7], pu.u_c[8], pu.u_c[0].z);
    return textureSampleLevel(u_src, s_post, clamp((p - pu.u_c[0].xy) / pu.u_c[0].zw * ts, lo, hi), 0.0);
  }
  if (POST_MODE == 1) {
    let uv = fc.xy * 2.0 * ts;
    var s = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0) * 4.0;
    s = s + textureSampleLevel(u_src, s_post, clamp(uv - ts, lo, hi), 0.0);
    s = s + textureSampleLevel(u_src, s_post, clamp(uv + ts, lo, hi), 0.0);
    s = s + textureSampleLevel(u_src, s_post, clamp(uv + vec2<f32>(ts.x, -ts.y), lo, hi), 0.0);
    s = s + textureSampleLevel(u_src, s_post, clamp(uv + vec2<f32>(-ts.x, ts.y), lo, hi), 0.0);
    return s / 8.0;
  }
  let uv = fc.xy * ts;
  let dir = pu.u_b.zw * ts;
  let sg = pu.u_a.w;
  let k = -0.5 / (sg * sg);
  var s = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0);
  var wsum: f32 = 1.0;
  let n = i32(ceil(sg * 3.0));
  for (var i = 1; i <= 64; i = i + 2) {
    if (i > n) { break; }
    let fi = f32(i);
    let fi1 = f32(i + 1);
    let w1 = exp((fi * fi) * k);
    let w2 = exp((fi1 * fi1) * k);
    let w = w1 + w2;
    let off = (fi * w1 + fi1 * w2) / w;
    s = s + (textureSampleLevel(u_src, s_post, clamp(uv + dir * off, lo, hi), 0.0) +
             textureSampleLevel(u_src, s_post, clamp(uv - dir * off, lo, hi), 0.0)) * w;
    wsum = wsum + 2.0 * w;
  }
  return s / wsum;
}
`,xo=`
struct BlurCsUniforms {
  dims: vec4<u32>,
  crop: vec4<f32>,
  params: vec4<f32>,
  lv3map: vec4<f32>,
  lv3lim: vec4<f32>,
};

@group(0) @binding(0) var<uniform> cu: BlurCsUniforms;
@group(0) @binding(1) var u_src: texture_2d<f32>;
@group(0) @binding(2) var u_lv3: texture_2d<f32>;
@group(0) @binding(3) var s_lin: sampler;
@group(0) @binding(4) var u_dst: texture_storage_2d<rgba8unorm, write>;

var<workgroup> cs_tile: array<u32, 512>;
var<workgroup> cs_w: array<f32, 33>;
var<workgroup> cs_hw: array<f32, 16>;
var<workgroup> cs_hoff: array<f32, 16>;

@compute @workgroup_size(16, 16, 1)
fn cs_down2_crop(@builtin(global_invocation_id) gid: vec3<u32>) {
  let gx = gid.x;
  let gy = gid.y;
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  if (gx >= dw || gy >= dh) {
    if (cu.params.w > 0.5 && gx <= dw + 1u && gy <= dh + 1u) {
      let td = textureDimensions(u_dst);
      if (gx < td.x && gy < td.y) {
        textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(0.0));
      }
    }
    return;
  }
  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(cu.dims.x), f32(cu.dims.y)) - vec2<f32>(0.5)) * inv;
  let uv = (cu.crop.xy + vec2<f32>(f32(gx) * 2.0 + 1.0, f32(gy) * 2.0 + 1.0)) * inv;
  var s = textureSampleLevel(u_src, s_lin, clamp(uv, lo, hi), 0.0) * 4.0;
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv - inv, lo, hi), 0.0);
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv + inv, lo, hi), 0.0);
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv + vec2<f32>(inv.x, -inv.y), lo, hi), 0.0);
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv + vec2<f32>(-inv.x, inv.y), lo, hi), 0.0);
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), s * 0.125);
}

@compute @workgroup_size(16, 16, 1)
fn cs_down4_crop(@builtin(global_invocation_id) gid: vec3<u32>) {
  let gx = gid.x;
  let gy = gid.y;
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  if (gx >= dw || gy >= dh) {
    if (cu.params.w > 0.5 && gx <= dw + 1u && gy <= dh + 1u) {
      let td = textureDimensions(u_dst);
      if (gx < td.x && gy < td.y) {
        textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(0.0));
      }
    }
    return;
  }
  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(cu.dims.x), f32(cu.dims.y)) - vec2<f32>(0.5)) * inv;
  let c = cu.crop.xy + vec2<f32>(f32(gx) * 4.0 + 2.0, f32(gy) * 4.0 + 2.0);
  let o4 = vec4<f32>(-3.0333333, -0.9545454, 0.9545454, 3.0333333);
  let w4 = vec4<f32>(0.15625, 0.34375, 0.34375, 0.15625);
  var acc = vec4<f32>(0.0);
  for (var iy = 0; iy < 4; iy = iy + 1) {
    let uy = clamp((c.y + o4[iy]) * inv.y, lo.y, hi.y);
    let row = textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.x) * inv.x, lo.x, hi.x), uy), 0.0) * w4.x +
              textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.y) * inv.x, lo.x, hi.x), uy), 0.0) * w4.y +
              textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.z) * inv.x, lo.x, hi.x), uy), 0.0) * w4.z +
              textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.w) * inv.x, lo.x, hi.x), uy), 0.0) * w4.w;
    acc = acc + row * w4[iy];
  }
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), acc);
}

@compute @workgroup_size(4, 64, 1)
fn cs_blur_hv(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
  @builtin(workgroup_id) wgid: vec3<u32>
) {
  let sw = i32(cu.dims.x);
  let sh = i32(cu.dims.y);
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  let sg = cu.params.x;
  let k = -0.5 / (sg * sg);
  let n = i32(ceil(sg * 3.0));
  let r = min(n + (n & 1), 32);
  let pairs = min((n + 1) >> 1, 16);
  let totalRows = 64 + 2 * r;
  if (lid.x == 0u && lid.y <= 32u) {
    let fi = f32(lid.y);
    cs_w[lid.y] = exp((fi * fi) * k);
  } else if (lid.x == 1u && lid.y < 16u) {
    let fi = f32(lid.y * 2u + 1u);
    let fi1 = fi + 1.0;
    let w1 = exp((fi * fi) * k);
    let w2 = exp((fi1 * fi1) * k);
    let w = w1 + w2;
    cs_hw[lid.y] = w;
    cs_hoff[lid.y] = (fi * w1 + fi1 * w2) / max(w, 1e-20);
  }
  workgroupBarrier();

  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(sw), f32(sh)) - vec2<f32>(0.5)) * inv;
  let cx = clamp(i32(wgid.x) * 4 + i32(lid.x), 0, sw - 1);
  let ux = (cu.crop.x + f32(cx) + 0.5) * inv.x;
  let baseY = i32(wgid.y) * 64 - r;

  for (var row = i32(lid.y); row < totalRows; row = row + 64) {
    let cy = clamp(baseY + row, 0, sh - 1);
    let uy = (cu.crop.y + f32(cy) + 0.5) * inv.y;
    var s = textureSampleLevel(u_src, s_lin, clamp(vec2<f32>(ux, uy), lo, hi), 0.0);
    var wsum: f32 = 1.0;
    for (var pi = 0; pi < pairs; pi = pi + 1) {
      let w = cs_hw[u32(pi)];
      let off = cs_hoff[u32(pi)];
      s = s + (textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux + inv.x * off, lo.x, hi.x), uy), 0.0) +
               textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux - inv.x * off, lo.x, hi.x), uy), 0.0)) * w;
      wsum = wsum + 2.0 * w;
    }
    cs_tile[u32(row) * 4u + lid.x] = pack4x8unorm(s / wsum);
  }
  workgroupBarrier();

  let gx = gid.x;
  let gy = gid.y;
  if (gx >= dw || gy >= dh) {
    if (cu.params.w > 0.5 && gx <= dw + 1u && gy <= dh + 1u) {
      let td = textureDimensions(u_dst);
      if (gx < td.x && gy < td.y) {
        textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(0.0));
      }
    }
    return;
  }
  let centerRow = i32(lid.y) + r;
  var vs = unpack4x8unorm(cs_tile[u32(centerRow) * 4u + lid.x]);
  var vwsum: f32 = 1.0;
  for (var i = 1; i <= r; i = i + 1) {
    let w = cs_w[u32(i)];
    let cp = unpack4x8unorm(cs_tile[u32(centerRow + i) * 4u + lid.x]);
    let cm = unpack4x8unorm(cs_tile[u32(centerRow - i) * 4u + lid.x]);
    vs = vs + (cp + cm) * w;
    vwsum = vwsum + 2.0 * w;
  }
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vs / vwsum);
}

@compute @workgroup_size(4, 64, 1)
fn cs_blur_hv_wide(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
  @builtin(workgroup_id) wgid: vec3<u32>
) {
  let sw = i32(cu.dims.x);
  let sh = i32(cu.dims.y);
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  let sg = cu.params.x;
  let k = -0.5 / (sg * sg);
  let n = i32(ceil(sg * 3.0));
  let r = min(n + (n & 1), 32);
  let pairs = min((n + 1) >> 1, 16);
  let totalRows = 64 + 2 * r;
  if (lid.x == 0u && lid.y < 16u) {
    let fi = f32(lid.y * 2u + 1u);
    let fi1 = fi + 1.0;
    let w1 = exp((fi * fi) * k);
    let w2 = exp((fi1 * fi1) * k);
    let w = w1 + w2;
    cs_hw[lid.y] = w;
    cs_hoff[lid.y] = (fi * w1 + fi1 * w2) / max(w, 1e-20);
  }
  workgroupBarrier();

  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(sw), f32(sh)) - vec2<f32>(0.5)) * inv;
  let cx = clamp(i32(wgid.x) * 4 + i32(lid.x), 0, sw - 1);
  let ux = (cu.crop.x + f32(cx) + 0.5) * inv.x;
  let baseY = i32(wgid.y) * 64 - r;

  for (var row = i32(lid.y); row < totalRows; row = row + 64) {
    let cy = clamp(baseY + row, 0, sh - 1);
    let uy = (cu.crop.y + f32(cy) + 0.5) * inv.y;
    let c0 = textureSampleLevel(u_src, s_lin, clamp(vec2<f32>(ux, uy), lo, hi), 0.0);
    var oS = c0;
    var oL = pow(max(c0.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
    var wsum: f32 = 1.0;
    for (var pi = 0; pi < pairs; pi = pi + 1) {
      let w = cs_hw[u32(pi)];
      let off = cs_hoff[u32(pi)];
      let cp = textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux + inv.x * off, lo.x, hi.x), uy), 0.0);
      let cm = textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux - inv.x * off, lo.x, hi.x), uy), 0.0);
      oS = oS + (cp + cm) * w;
      oL = oL + (pow(max(cp.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) + pow(max(cm.rgb, vec3<f32>(0.0)), vec3<f32>(2.2))) * w;
      wsum = wsum + 2.0 * w;
    }
    let outS = oS / wsum;
    let outL = pow(max(oL / wsum, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2));
    let bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
    cs_tile[u32(row) * 4u + lid.x] = pack4x8unorm(vec4<f32>(mix(outS.rgb, outL, bw), outS.a));
  }
  workgroupBarrier();

  let gx = gid.x;
  let gy = gid.y;
  if (gx >= dw || gy >= dh) { return; }
  let centerRow = i32(lid.y) + r;
  let c0 = unpack4x8unorm(cs_tile[u32(centerRow) * 4u + lid.x]);
  var oS = c0;
  var oL = pow(max(c0.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
  var vwsum: f32 = 1.0;
  for (var pi = 0; pi < pairs; pi = pi + 1) {
    let w = cs_hw[u32(pi)];
    let off = cs_hoff[u32(pi)];
    let lo_i = pi * 2 + 1;
    let f = off - f32(lo_i);
    let cp = mix(
      unpack4x8unorm(cs_tile[u32(centerRow + lo_i) * 4u + lid.x]),
      unpack4x8unorm(cs_tile[u32(centerRow + lo_i + 1) * 4u + lid.x]),
      f
    );
    let cm = mix(
      unpack4x8unorm(cs_tile[u32(centerRow - lo_i) * 4u + lid.x]),
      unpack4x8unorm(cs_tile[u32(centerRow - lo_i - 1) * 4u + lid.x]),
      f
    );
    oS = oS + (cp + cm) * w;
    oL = oL + (pow(max(cp.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) + pow(max(cm.rgb, vec3<f32>(0.0)), vec3<f32>(2.2))) * w;
    vwsum = vwsum + 2.0 * w;
  }
  let outS = oS / vwsum;
  let outL = pow(max(oL / vwsum, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2));
  let bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(mix(outS.rgb, outL, bw), outS.a));
}

@compute @workgroup_size(4, 64, 1)
fn cs_blur_hv_dual(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
  @builtin(workgroup_id) wgid: vec3<u32>
) {
  let sw = i32(cu.dims.x);
  let sh = i32(cu.dims.y);
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  let sg = cu.params.x;
  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(sw), f32(sh)) - vec2<f32>(0.5)) * inv;
  let gx = gid.x;
  let gy = gid.y;
  var cSharp: vec4<f32> = vec4<f32>(0.0);

  if (sg > 0.3) {
    let k = -0.5 / (sg * sg);
    let n = i32(ceil(sg * 3.0));
    let r = min(n + (n & 1), 32);
    let pairs = min((n + 1) >> 1, 16);
    let totalRows = 64 + 2 * r;
    if (lid.x == 0u && lid.y <= 32u) {
      let fi = f32(lid.y);
      cs_w[lid.y] = exp((fi * fi) * k);
    } else if (lid.x == 1u && lid.y < 16u) {
      let fi = f32(lid.y * 2u + 1u);
      let fi1 = fi + 1.0;
      let w1 = exp((fi * fi) * k);
      let w2 = exp((fi1 * fi1) * k);
      let w = w1 + w2;
      cs_hw[lid.y] = w;
      cs_hoff[lid.y] = (fi * w1 + fi1 * w2) / max(w, 1e-20);
    }
    workgroupBarrier();

    let cx = clamp(i32(wgid.x) * 4 + i32(lid.x), 0, sw - 1);
    let ux = (cu.crop.x + f32(cx) + 0.5) * inv.x;
    let baseY = i32(wgid.y) * 64 - r;

    for (var row = i32(lid.y); row < totalRows; row = row + 64) {
      let cy = clamp(baseY + row, 0, sh - 1);
      let uy = (cu.crop.y + f32(cy) + 0.5) * inv.y;
      var s = textureSampleLevel(u_src, s_lin, clamp(vec2<f32>(ux, uy), lo, hi), 0.0);
      var wsum: f32 = 1.0;
      for (var pi = 0; pi < pairs; pi = pi + 1) {
        let w = cs_hw[u32(pi)];
        let off = cs_hoff[u32(pi)];
        s = s + (textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux + inv.x * off, lo.x, hi.x), uy), 0.0) +
                 textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux - inv.x * off, lo.x, hi.x), uy), 0.0)) * w;
        wsum = wsum + 2.0 * w;
      }
      cs_tile[u32(row) * 4u + lid.x] = pack4x8unorm(s / wsum);
    }
    workgroupBarrier();

    if (gx >= dw || gy >= dh) { return; }
    let centerRow = i32(lid.y) + r;
    var vs = unpack4x8unorm(cs_tile[u32(centerRow) * 4u + lid.x]);
    var vwsum: f32 = 1.0;
    for (var i = 1; i <= r; i = i + 1) {
      let w = cs_w[u32(i)];
      let cp = unpack4x8unorm(cs_tile[u32(centerRow + i) * 4u + lid.x]);
      let cm = unpack4x8unorm(cs_tile[u32(centerRow - i) * 4u + lid.x]);
      vs = vs + (cp + cm) * w;
      vwsum = vwsum + 2.0 * w;
    }
    cSharp = vs / vwsum;
  } else {
    if (gx >= dw || gy >= dh) { return; }
    let fc = vec2<f32>(f32(gx) + 0.5, f32(gy) + 0.5);
    let uv = (cu.crop.xy + fc) * inv;
    if (cu.params.z > 0.001) {
      let ox = vec2<f32>(cu.params.z, 0.0) * inv;
      let oy = vec2<f32>(0.0, cu.params.z) * inv;
      cSharp = (textureSampleLevel(u_src, s_lin, clamp(uv - ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_lin, clamp(uv + ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_lin, clamp(uv - ox + oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_lin, clamp(uv + ox + oy, lo, hi), 0.0)) * 0.25;
    } else {
      cSharp = textureSampleLevel(u_src, s_lin, clamp(uv, lo, hi), 0.0);
    }
  }
  let fc = vec2<f32>(f32(gx) + 0.5, f32(gy) + 0.5);
  let cWide = textureSampleLevel(u_lv3, s_lin, clamp(fc * cu.lv3map.xy, cu.lv3map.zw * 0.5, cu.lv3lim.xy), 0.0);
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), mix(cWide, cSharp, cu.params.y));
}
`,bo=`
struct AdUniforms {
  u_map: vec4<f32>,
  u_uvc: vec4<f32>,
  u_box: vec4<f32>,
  u_param: vec4<f32>,
  u_ink: vec4<f32>,
};

@group(0) @binding(0) var<uniform> au: AdUniforms;
@group(0) @binding(1) var u_bd: texture_2d<f32>;
@group(0) @binding(2) var u_prev: texture_2d<f32>;
@group(0) @binding(3) var u_peak: texture_2d<f32>;
@group(0) @binding(4) var s_ad: sampler;

@vertex
fn vs_ad_quad(@builtin(vertex_index) vid: u32) -> @builtin(position) vec4<f32> {
  var pts = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pts[vid], 0.0, 1.0);
}

fn ad_luma(c: vec3<f32>) -> f32 { return dot(c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn ad_ink_luma(c: vec3<f32>) -> f32 { return dot(c * c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn ad_unpack16(rg: vec2<f32>) -> f32 {
  let hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
  let lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
  return (hi * 256.0 + lo) / 65535.0;
}
fn ad_pack16(v: f32) -> vec2<f32> {
  let q = floor(clamp(v, 0.0, 1.0) * 65535.0 + 0.5);
  let hi = floor(q / 256.0);
  let lo = q - hi * 256.0;
  return vec2<f32>(hi / 255.0, lo / 255.0);
}
fn ad_srgb_to_lin(c: f32) -> f32 {
  return select(pow(max((c + 0.055) / 1.055, 0.0), 2.4), c / 12.92, c <= 0.04045);
}
fn ad_wcag_luma(c: vec3<f32>) -> f32 {
  return 0.2126 * ad_srgb_to_lin(c.r) + 0.7152 * ad_srgb_to_lin(c.g) + 0.0722 * ad_srgb_to_lin(c.b);
}
fn ad_lin_to_srgb(y_in: f32) -> f32 {
  let y = clamp(y_in, 0.0, 1.0);
  return select(1.055 * pow(max(y, 0.0), 1.0 / 2.4) - 0.055, 12.92 * y, y <= 0.0031308);
}
fn ad_bare_ink_for(rgb: vec3<f32>, Lbg: f32) -> vec3<f32> {
  let ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
  if (ch > 0.08) { return rgb; }
  let origL = ad_luma(rgb);
  let origY = ad_wcag_luma(rgb);
  let tgt = 4.65;
  var out_c: f32 = 0.0;
  if (Lbg >= 0.1792) {
    let pref = select(clamp(1.0 - origL, 0.02, 0.45), origL, origL < 0.5);
    let y_pref = select(ad_srgb_to_lin(pref), origY, origL < 0.5);
    let y_max = max(0.0, (Lbg + 0.05) / tgt - 0.05);
    if (origL < 0.5 && origY <= y_max) { return rgb; }
    out_c = ad_lin_to_srgb(min(y_pref, y_max));
  } else {
    let pref = select(clamp(1.06 - origL, 0.55, 0.98), origL, origL >= 0.5);
    let y_pref = select(ad_srgb_to_lin(pref), origY, origL >= 0.5);
    let y_min = min(1.0, tgt * (Lbg + 0.05) - 0.05);
    if (origL >= 0.5 && origY >= y_min) { return rgb; }
    out_c = ad_lin_to_srgb(max(y_pref, y_min));
  }
  return vec3<f32>(out_c);
}

@fragment
fn fs_ad_peak(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let lx = i32(fc.x);
  let c = au.u_box.xy;
  let h = au.u_box.zw;
  var peak: f32 = 0.0;
  if (au.u_uvc.z > au.u_uvc.x && au.u_uvc.w > au.u_uvc.y) {
    let rx = max(h.x - 4.0, 0.0);
    let ry = max(h.y - 4.0, 0.0);
    let nx = select(0, i32(clamp(ceil(rx / 8.0), 1.0, 64.0)), rx > 0.0);
    let ny = select(0, i32(clamp(ceil(ry / 8.0), 1.0, 8.0)), ry > 0.0);
    let sx = select(0.0, rx / f32(nx), nx > 0);
    let sy = select(0.0, ry / f32(ny), ny > 0);
    for (var iy = 0; iy <= 16; iy = iy + 1) {
      if (iy > ny * 2) { break; }
      let py = c.y + f32(iy - ny) * sy;
      for (var ix = lx; ix <= 128; ix = ix + 32) {
        if (ix > nx * 2) { break; }
        let px = c.x + f32(ix - nx) * sx;
        let guv = vec2<f32>(px, py) * au.u_map.xy + au.u_map.zw;
        if (guv.x >= au.u_uvc.x && guv.x <= au.u_uvc.z && guv.y >= au.u_uvc.y && guv.y <= au.u_uvc.w) {
          let y = ad_ink_luma(clamp(textureSampleLevel(u_bd, s_ad, guv, 0.0).rgb, vec3<f32>(0.0), vec3<f32>(1.0)));
          if (y > peak) {
            peak = y;
            if (peak >= 0.08) { break; }
          }
        }
      }
      if (peak >= 0.08) { break; }
    }
  }
  return vec4<f32>(clamp(peak, 0.0, 1.0), 0.0, 0.0, 1.0);
}

@fragment
fn fs_ad(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let is_dark = au.u_param.x;
  let is_inverting = au.u_param.y > 3.5;
  let p1 = au.u_param.y - select(0.0, 4.0, is_inverting);
  let is_through = p1 > 1.5;
  let is_new = p1 - select(0.0, 2.0, is_through);
  let dt = au.u_param.z;
  let hole_y = select(1.0, 0.0, is_dark > 0.5);
  let c = au.u_box.xy;
  let h = au.u_box.zw;
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0;
  var mx2: f32 = -1.0;
  var mn1: f32 = 2.0;
  var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let uv = clamp(vec2<f32>(px, py) * au.u_map.xy + au.u_map.zw, au.u_uvc.xy, au.u_uvc.zw);
      let smp = textureSampleLevel(u_bd, s_ad, uv, 0.0);
      let a = select(1.0, clamp(smp.a, 0.0, 1.0), is_through);
      let y = ad_ink_luma(clamp(smp.rgb + vec3<f32>((1.0 - a) * hole_y), vec3<f32>(0.0), vec3<f32>(1.0)));
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  let bgL = (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
  let sid = i32(au.u_param.w + 0.5);
  let prev = textureLoad(u_prev, vec2<i32>(sid, 0), 0);
  let prevT = ad_unpack16(prev.rg);
  var latch: f32 = 0.0;
  var tgt: f32 = 0.0;
  let slot_tint_a = select(max(-is_dark, 0.0), max(is_dark - select(1.0, 2.0, is_dark > 1.5), 0.0), is_dark > 0.5);
  if (is_dark > 0.5) {
    let baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
    let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
    tgt = smoothstep(0.08, 0.42, bgL) * (1.0 - extra);
    latch = 64.0 / 255.0;
  } else {
    let baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
    let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
    let c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
    let effBgL = c_eq * c_eq;
    let q = floor(extra * 46.0 + 0.5);
    if (is_inverting) {
      let pcode = i32(floor(clamp(prev.b, 0.0, 1.0) * 255.0 + 0.5));
      let prev_dark = (is_new <= 0.5) && (pcode > 208);
      let on = select(effBgL < 0.14, effBgL <= 0.21, prev_dark);
      tgt = select(0.0, 1.0, on);
      latch = select((160.0 + q) / 255.0, (255.0 - q) / 255.0, on);
    } else {
      tgt = (1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra);
      latch = q / 255.0;
    }
  }
  var nextT: f32 = prevT;
  if (is_new > 0.5 || dt >= 1.0 || slot_tint_a >= 0.88) {
    nextT = tgt;
  } else if (dt > 0.0) {
    nextT = mix(prevT, tgt, 1.0 - exp(-dt / 0.070));
    if (abs(nextT - tgt) < 0.003) { nextT = tgt; }
  }
  var outBgL = bgL;
  if (is_dark > 0.5) {
    outBgL = max(bgL, mx1);
    if (outBgL < 0.08 && au.u_uvc.z > au.u_uvc.x && au.u_uvc.w > au.u_uvc.y) {
      let psz = vec2<i32>(textureDimensions(u_peak, 0));
      if (psz.x >= 32 && sid < psz.y) {
        for (var lx = 0; lx < 32; lx = lx + 1) {
          let y = textureLoad(u_peak, vec2<i32>(lx, sid), 0).r;
          if (y > outBgL) {
            outBgL = y;
            if (outBgL >= 0.08) { break; }
          }
        }
      }
    }
  }
  return vec4<f32>(ad_pack16(nextT), latch, clamp(outBgL, 0.0, 1.0));
}

@fragment
fn fs_veil(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let c = au.u_box.xy;
  let h = max(au.u_box.zw, vec2<f32>(1.0));
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0;
  var mx2: f32 = -1.0;
  var mn1: f32 = 2.0;
  var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let uv = clamp(vec2<f32>(px, py) * au.u_map.xy + au.u_map.zw, au.u_uvc.xy, au.u_uvc.zw);
      let y = ad_wcag_luma(textureSampleLevel(u_bd, s_ad, uv, 0.0).rgb);
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  let r = vec3<f32>((sum - mx1 - mx2 - mn1 - mn2) / 11.0, mn2, mx2);
  let ink = ad_bare_ink_for(au.u_ink.rgb, r.x);
  let yi = ad_wcag_luma(ink);
  let cr = select((yi + 0.05) / (r.z + 0.05), (r.y + 0.05) / (yi + 0.05), yi < r.x);
  let want = vec2<f32>(1.0 - smoothstep(2.0, 4.5, cr), select(0.0, 1.0, ad_luma(ink) < 0.5));
  let prev = textureLoad(u_prev, vec2<i32>(i32(au.u_param.z + 0.5), 0), 0);
  let k = select(select(1.0 - exp(-au.u_param.y / au.u_param.w), 0.0, au.u_param.y <= 0.0), 1.0, au.u_param.x > 0.5 || prev.a < 0.5);
  var now = mix(prev.rg, want, k);
  if (abs(now.x - want.x) < 0.013) { now.x = want.x; }
  if (abs(now.y - want.y) < 0.013) { now.y = want.y; }
  return vec4<f32>(now, select(0.0, 1.0, now.x == want.x && now.y == want.y), 1.0);
}
`,ho=`
struct MeshUniforms {
  u_view: vec4<f32>,
  u_sel1: vec4<f32>,
  u_sel2: vec4<f32>,
  u_tint: vec4<f32>,
  u_params: vec4<f32>,
  u_flip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> mu: MeshUniforms;
@group(0) @binding(1) var u_t0: texture_2d<f32>;
@group(0) @binding(2) var u_t1: texture_2d<f32>;
@group(0) @binding(3) var s_mesh: sampler;

struct MeshIn {
  @location(0) a_pos: vec2<f32>,
  @location(1) a_uv: vec2<f32>,
};

struct MeshOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) v_uv: vec2<f32>,
  @location(1) v_ndc: vec2<f32>,
};

@vertex
fn vs_mesh(in: MeshIn) -> MeshOut {
  let p = vec2<f32>((in.a_pos.x - mu.u_view.x) * mu.u_view.z, -(in.a_pos.y - mu.u_view.y) * mu.u_view.w);
  var out: MeshOut;
  out.pos = vec4<f32>(p, 0.0, 1.0);
  out.v_uv = in.a_uv;
  out.v_ndc = p;
  return out;
}

@fragment
fn fs_mesh(in: MeshOut) -> @location(0) vec4<f32> {
  let uv0 = vec2<f32>(in.v_uv.x, select(in.v_uv.y, 1.0 - in.v_uv.y, mu.u_flip.x > 0.5));
  var c = select(vec4<f32>(1.0), textureSampleLevel(u_t0, s_mesh, uv0, 0.0), mu.u_params.y > 0.5);
  c = vec4<f32>(c.rgb * mu.u_tint.rgb, c.a);
  let mode = mu.u_params.x;
  let alpha = mu.u_tint.a;
  if (mode > 1.5) {
    let a = c.a * alpha;
    return vec4<f32>(a, a, a, a);
  }
  var f: f32 = 1.0;
  let s1 = dot(mu.u_sel1, vec4<f32>(1.0));
  let s2 = dot(mu.u_sel2, vec4<f32>(1.0));
  if (s1 > 0.5 || s2 > 0.5) {
    let scr = vec2<f32>(in.v_ndc.x * 0.5 + 0.5, select(0.5 - in.v_ndc.y * 0.5, in.v_ndc.y * 0.5 + 0.5, mu.u_flip.y > 0.5));
    let m = textureSampleLevel(u_t1, s_mesh, clamp(scr, vec2<f32>(0.0), vec2<f32>(1.0)), 0.0);
    if (s1 > 0.5) { f = f * dot(m, mu.u_sel1); }
    if (s2 > 0.5) { f = f * dot(m, mu.u_sel2); }
  }
  c = c * (alpha * f);
  if (mode > 0.5) {
    return vec4<f32>(vec3<f32>(1.0 - c.a) + c.rgb, 1.0);
  }
  return c;
}
`,yo=`
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var src_smp: sampler;

struct MipOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn vs_mip(@builtin(vertex_index) vid: u32) -> MipOut {
  var p = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  let xy = p[vid];
  var out: MipOut;
  out.pos = vec4<f32>(xy, 0.0, 1.0);
  out.uv = vec2<f32>(xy.x * 0.5 + 0.5, 0.5 - xy.y * 0.5);
  return out;
}

@fragment
fn fs_mip(in: MipOut) -> @location(0) vec4<f32> {
  return textureSample(src_tex, src_smp, in.uv);
}
`,wo=`
struct BlitUniforms {
  offset: vec2<i32>,
  _pad: vec2<i32>,
};
@group(0) @binding(0) var<uniform> bu: BlitUniforms;
@group(0) @binding(1) var u_src: texture_2d<f32>;

@vertex
fn vs_blit(@builtin(vertex_index) vid: u32) -> @builtin(position) vec4<f32> {
  var pts = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pts[vid], 0.0, 1.0);
}

@fragment
fn fs_blit(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  return textureLoad(u_src, vec2<i32>(fc.xy) + bu.offset, 0);
}
`,So=`
struct CullUniforms {
  first_inst: u32,
  count: u32,
  wg_count: u32,
  cull_base: u32,
  indirect_slot: u32,
  wg_base: u32,
  vp_w: f32,
  vp_h: f32,
  scale: f32,
  cut_x0: f32,
  cut_y0: f32,
  cut_x1: f32,
  cut_y1: f32,
  _pad0: u32,
  _pad1: u32,
  _pad2: u32,
};

struct CullInst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  pad: vec4<f32>,
  rc: vec4<f32>,
  rs: vec4<f32>,
  rot: vec4<f32>,
  rr: vec4<f32>,
  oclip: vec4<f32>,
  orc: vec4<f32>,
  ors: vec4<f32>,
  fade: vec4<f32>,
  fadex: vec4<f32>,
  rclip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> u: CullUniforms;
@group(0) @binding(1) var<storage, read> insts: array<CullInst>;
@group(0) @binding(2) var<storage, read_write> wg_counts: array<u32>;
@group(0) @binding(3) var<storage, read_write> wg_offsets: array<u32>;
@group(0) @binding(4) var<storage, read_write> indirect_buf: array<u32>;
@group(0) @binding(5) var<storage, read_write> cull_idx: array<u32>;

var<workgroup> wg_scan: array<u32, 256>;

fn cull_rot_pt(pt: vec2<f32>, piv: vec2<f32>, cs: f32, sn: f32) -> vec2<f32> {
  let d = pt - piv;
  return piv + vec2<f32>(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
}

fn cull_is_visible(inst: CullInst) -> bool {
  let kind = i32(floor(inst.p.y + 0.5));
  var grow: f32 = 2.0;
  if (kind == 2) {
    grow = abs(inst.p.w) * 3.0 + 4.0;
  } else if (kind != 0 && kind != 1 && kind != 3 && kind != 4 && kind != 11 && kind != 16) {
    return true;
  }
  let a_clip = inst.clip;
  if (a_clip.z < a_clip.x || a_clip.w < a_clip.y) {
    return false;
  }
  let rlo = min(inst.rect.xy, inst.rect.xy + inst.rect.zw);
  let rhi = max(inst.rect.xy, inst.rect.xy + inst.rect.zw);
  let p0 = rlo - vec2<f32>(grow);
  let p1 = rhi + vec2<f32>(grow);
  var qlo = p0;
  var qhi = p1;
  if (inst.rot.x != 0.0) {
    let cs = cos(inst.rot.x);
    let sn = sin(inst.rot.x);
    let piv = inst.rot.yz;
    let c0 = cull_rot_pt(vec2<f32>(p0.x, p0.y), piv, cs, sn);
    let c1 = cull_rot_pt(vec2<f32>(p1.x, p0.y), piv, cs, sn);
    let c2 = cull_rot_pt(vec2<f32>(p0.x, p1.y), piv, cs, sn);
    let c3 = cull_rot_pt(vec2<f32>(p1.x, p1.y), piv, cs, sn);
    qlo = min(min(c0, c1), min(c2, c3));
    qhi = max(max(c0, c1), max(c2, c3));
  }
  // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 2 points at 1/4x and up)
  let ep = max(1.5, 2.0 * u.scale + 1.0) / max(u.scale, 1.0e-6);
  let use_screen_clip = inst.rot.x != 0.0 && inst.rot.w > 0.5;
  let clip_lo = select(p0, qlo, use_screen_clip);
  let clip_hi = select(p1, qhi, use_screen_clip);
  if (clip_hi.x < a_clip.x - ep || clip_lo.x > a_clip.z + ep ||
      clip_hi.y < a_clip.y - ep || clip_lo.y > a_clip.w + ep) {
    return false;
  }
  if (qhi.x < u.cut_x0 - ep || qlo.x > u.cut_x1 + ep ||
      qhi.y < u.cut_y0 - ep || qlo.y > u.cut_y1 + ep) {
    return false;
  }
  if (inst.rot.x == 0.0) {
    let rc = inst.rc;
    if (max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0) {
      let r_hi = max(inst.rclip.zw, inst.rclip.xy);
      if (qhi.x < inst.rclip.x - ep || qlo.x > r_hi.x + ep ||
          qhi.y < inst.rclip.y - ep || qlo.y > r_hi.y + ep) {
        return false;
      }
    }
  }
  return true;
}

fn cull_wg_exclusive_scan(lid: u32, val: u32) -> u32 {
  wg_scan[lid] = val;
  workgroupBarrier();
  for (var step: u32 = 1u; step < 256u; step = step << 1u) {
    var add_val: u32 = 0u;
    if (lid >= step) {
      add_val = wg_scan[lid - step];
    }
    workgroupBarrier();
    wg_scan[lid] = wg_scan[lid] + add_val;
    workgroupBarrier();
  }
  return wg_scan[lid] - val;
}

@compute @workgroup_size(256, 1, 1)
fn cs_cull_count(
  @builtin(workgroup_id) wg_id: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>
) {
  let gid = wg_id.x * 256u + lid.x;
  var vis: u32 = 0u;
  if (gid < u.count) {
    if (cull_is_visible(insts[u.first_inst + gid])) {
      vis = 1u;
    }
  }
  let _ex = cull_wg_exclusive_scan(lid.x, vis);
  if (lid.x == 255u) {
    wg_counts[u.wg_base + wg_id.x] = wg_scan[255u];
  }
}

@compute @workgroup_size(256, 1, 1)
fn cs_cull_scan(@builtin(local_invocation_id) lid: vec3<u32>) {
  var c: u32 = 0u;
  if (lid.x < u.wg_count) {
    c = wg_counts[u.wg_base + lid.x];
  }
  let ex = cull_wg_exclusive_scan(lid.x, c);
  if (lid.x < u.wg_count) {
    wg_offsets[u.wg_base + lid.x] = ex;
  }
  if (lid.x == 255u) {
    let base = u.indirect_slot * 4u;
    indirect_buf[base + 0u] = 6u;
    indirect_buf[base + 1u] = wg_scan[255u];
    indirect_buf[base + 2u] = 0u;
    indirect_buf[base + 3u] = 0u;
  }
}

@compute @workgroup_size(256, 1, 1)
fn cs_cull_scatter(
  @builtin(workgroup_id) wg_id: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>
) {
  let gid = wg_id.x * 256u + lid.x;
  var vis: u32 = 0u;
  if (gid < u.count) {
    if (cull_is_visible(insts[u.first_inst + gid])) {
      vis = 1u;
    }
  }
  let local_off = cull_wg_exclusive_scan(lid.x, vis);
  if (vis != 0u) {
    let out_i = u.cull_base + wg_offsets[u.wg_base + wg_id.x] + local_off;
    cull_idx[out_i] = u.first_inst + gid;
  }
}
`,ko=`
override ONE_KIND: i32 = -1;
override SHORT_CLIP: bool = false;
override USE_CULL_IDX: bool = false;

struct FrameUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  _pad: vec2<f32>,
  _pad1: vec4<f32>,
  _pad2: vec4<f32>,
  _pad3: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<u32>,
};

struct Inst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  pad: vec4<f32>,
  rc: vec4<f32>,
  rs: vec4<f32>,
  rot: vec4<f32>,
  rr: vec4<f32>,
  oclip: vec4<f32>,
  orc: vec4<f32>,
  ors: vec4<f32>,
  fade: vec4<f32>,
  fadex: vec4<f32>,
  rclip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> u: FrameUniforms;
@group(0) @binding(1) var<storage, read> insts: array<Inst>;
@group(0) @binding(2) var u_atlas: texture_2d_array<f32>;
@group(0) @binding(3) var s_atlas: sampler;
@group(0) @binding(4) var<storage, read> cull_idx: array<u32>;

@group(1) @binding(0) var u_img: texture_2d<f32>;
@group(1) @binding(1) var s_img: sampler;

fn mb_luma_weights(gf: f32) -> vec3<f32> {
  return select(vec3<f32>(0.2126, 0.7152, 0.0722), vec3<f32>(0.2289746, 0.6917385, 0.0792869), (i32(gf + 0.5) & 1) != 0);
}
fn mb_srgb_to_lin_1(v: f32) -> f32 {
  return select(pow(max((v + 0.055) / 1.055, 0.0), 2.4), v / 12.92, v <= 0.04045);
}
fn mb_lin_to_srgb_1(v: f32) -> f32 {
  let x = clamp(v, 0.0, 1.0);
  return select(1.055 * pow(x, 1.0 / 2.4) - 0.055, x * 12.92, x <= 0.0031308);
}
fn mb_srgb_to_p3(c: vec3<f32>) -> vec3<f32> {
  let l = vec3<f32>(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  let p = vec3<f32>(
    0.8224619687 * l.r + 0.1775380313 * l.g,
    0.0331941989 * l.r + 0.9668058011 * l.g,
    0.0170826307 * l.r + 0.0723974407 * l.g + 0.9105199286 * l.b
  );
  return vec3<f32>(mb_lin_to_srgb_1(p.r), mb_lin_to_srgb_1(p.g), mb_lin_to_srgb_1(p.b));
}
fn mb_srgb_premul_to_p3(p: vec4<f32>) -> vec4<f32> {
  if (p.a <= 1e-5) { return p; }
  let unp = clamp(p.rgb / p.a, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(mb_srgb_to_p3(unp) * p.a, p.a);
}
fn mb_p3_to_srgb(c: vec3<f32>) -> vec3<f32> {
  let l = vec3<f32>(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  let s = vec3<f32>(
    1.2249401763 * l.r - 0.2249401763 * l.g,
    -0.0420569547 * l.r + 1.0420569547 * l.g,
    -0.0196375546 * l.r - 0.0786360456 * l.g + 1.0982736002 * l.b
  );
  return vec3<f32>(mb_lin_to_srgb_1(s.r), mb_lin_to_srgb_1(s.g), mb_lin_to_srgb_1(s.b));
}
fn mb_p3_premul_to_srgb(p: vec4<f32>) -> vec4<f32> {
  if (p.a <= 1e-5) { return p; }
  let unp = clamp(p.rgb / p.a, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(mb_p3_to_srgb(unp) * p.a, p.a);
}
fn mb_convert_ext_tex(pic: vec4<f32>, gf_f: f32) -> vec4<f32> {
  let gf = i32(gf_f + 0.5);
  if ((gf & 2) != 0) { return mb_p3_premul_to_srgb(pic); }
  if ((gf & 4) != 0) { return mb_srgb_premul_to_p3(pic); }
  return pic;
}

struct VsOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rot: vec4<f32>,
  @location(1) @interpolate(flat) v_rect: vec4<f32>,
  @location(2) @interpolate(flat) v_packed: vec4<f32>,
  @location(3) @interpolate(flat) v_color: vec4<f32>,
  @location(4) @interpolate(flat) v_c2: vec4<f32>,
  @location(5) @interpolate(flat) v_clip: vec4<f32>,
  @location(6) @interpolate(flat) v_pad: vec4<f32>,
  @location(7) @interpolate(flat) v_rc: vec4<f32>,
  @location(8) @interpolate(flat) v_rr: vec4<f32>,
  @location(9) @interpolate(flat) v_oclip: vec4<f32>,
  @location(10) @interpolate(flat) v_orc: vec4<f32>,
  @location(11) @interpolate(flat) v_rs_ors: vec4<u32>,
  @location(12) @interpolate(flat) v_rclip: vec4<f32>,
  @location(13) v_ramp: vec4<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> VsOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  let corner = corners[vid];
  var actual_i = inst_i;
  if (USE_CULL_IDX) {
    actual_i = cull_idx[u.opt_i.w + inst_i];
  }
  let inst = insts[actual_i];
  let a_rect = inst.rect;
  let a_p = inst.p;
  let a_color = inst.color;
  let a_c2 = inst.c2;
  let a_clip = inst.clip;
  let a_pad = inst.pad;
  let a_rc = inst.rc;
  let a_rs = inst.rs;
  let a_rot = inst.rot;
  let a_rr = inst.rr;
  let a_oclip = inst.oclip;
  let a_orc = inst.orc;
  let a_ors = inst.ors;
  let a_fade = inst.fade;
  let a_fadex = inst.fadex;
  let a_rclip = inst.rclip;

  let kind = i32(floor(a_p.y + 0.5));
  var grow: f32 = 0.0;
  if (kind == 2) {
    grow = a_p.w * 3.0 + 2.0;
  } else if (kind == 0 || kind == 4 || kind == 16) {
    grow = 1.0;
  }
  let pos = a_rect.xy - vec2<f32>(grow) + corner * (a_rect.zw + vec2<f32>(2.0 * grow));
  var at = pos;
  // The unused pivot carries the pixel origin (a 64th of a pixel, mb_qpx), rounded before fragment subtraction.
  var vrot = vec4<f32>(0.0, 0.0, mb_qpx(a_rect.x, u.scale), mb_qpx(a_rect.y, u.scale));
  if (a_rot.x != 0.0) {
    let cs = cos(a_rot.x);
    let sn = sin(a_rot.x);
    let d = pos - a_rot.yz;
    at = a_rot.yz + vec2<f32>(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
    let k = select(1.0, 2.0, a_rot.w > 0.5);
    vrot = vec4<f32>(cs * k, sn * k, a_rot.y, a_rot.z);
  }
  let rel = at - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var rc = a_rc;
  var orc = a_orc;
  var off_clip = false;
  if (a_rot.x == 0.0) {
    let p0 = a_rect.xy - vec2<f32>(grow);
    let p1 = a_rect.xy + a_rect.zw + vec2<f32>(grow);
    let qlo = min(p0, p1);
    let qhi = max(p0, p1);
    // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 0.5 points at 1x and up)
    let ep = max(1.5, 0.5 * u.scale + 1.0) / max(u.scale, 1.0e-6);
    let rc_pos = max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0;
    let r_hi = max(a_rclip.zw, a_rclip.xy);
    if (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
        qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
        qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep ||
        (rc_pos && (qhi.x < a_rclip.x - ep || qlo.x > r_hi.x + ep || qhi.y < a_rclip.y - ep || qlo.y > r_hi.y + ep))) {
      off_clip = true;
    } else {
      if (rc_pos && !(kind == 4 && a_pad.z > 0.5) &&
          qlo.x >= a_rclip.x + ep && qlo.y >= a_rclip.y + ep &&
          qhi.x <= a_rclip.z - ep && qhi.y <= a_rclip.w - ep) {
        let lim = rc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_rs)) + vec4<f32>(1.0);
        if (!(qlo.x < a_rclip.x + lim.x && qlo.y < a_rclip.y + lim.x)) { rc.x = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.y && qlo.y < a_rclip.y + lim.y)) { rc.y = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.z && qhi.y > a_rclip.w - lim.z)) { rc.z = 0.0; }
        if (!(qlo.x < a_rclip.x + lim.w && qhi.y > a_rclip.w - lim.w)) { rc.w = 0.0; }
      }
      if (min(min(orc.x, orc.y), min(orc.z, orc.w)) >= 0.0 &&
          max(max(orc.x, orc.y), max(orc.z, orc.w)) > 0.0 &&
          qlo.x >= a_oclip.x + ep && qlo.y >= a_oclip.y + ep &&
          qhi.x <= a_oclip.z - ep && qhi.y <= a_oclip.w - ep) {
        let olim = orc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_ors)) + vec4<f32>(1.0);
        if (!(qlo.x < a_oclip.x + olim.x && qlo.y < a_oclip.y + olim.x)) { orc.x = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.y && qlo.y < a_oclip.y + olim.y)) { orc.y = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.z && qhi.y > a_oclip.w - olim.z)) { orc.z = 0.0; }
        if (!(qlo.x < a_oclip.x + olim.w && qhi.y > a_oclip.w - olim.w)) { orc.w = 0.0; }
      }
    }
  }

  var out: VsOut;
  out.pos = select(vec4<f32>(ndc, 0.0, 1.0), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rot = vrot;
  var vp = a_p;
  var vpad = a_pad;
  if (kind == 1) { vp.w = a_p.x; }
  if (kind == 1 || kind == 3 || kind == 11) { vp.x = a_rot.x; }
  if (kind == 4 && a_pad.z > 0.5) { vpad.x = a_rot.w; }
  let fade_mask = select(0.0, 1.0, a_fadex.y < 0.0) + select(0.0, 2.0, a_fade.y < 0.0)
                + select(0.0, 4.0, a_fadex.w < 0.0) + select(0.0, 8.0, a_fade.w < 0.0);
  vp.y = vp.y + fade_mask * 32.0;

  out.v_rect = a_rect;
  out.v_packed = vp;
  out.v_color = a_color;
  out.v_c2 = a_c2;
  out.v_clip = a_clip;
  out.v_pad = vpad;
  out.v_rc = rc;
  out.v_oclip = a_oclip;
  out.v_orc = orc;
  out.v_rs_ors = vec4<u32>(
    pack2x16snorm(vec2<f32>(a_rs.x, a_ors.x)),
    pack2x16snorm(vec2<f32>(a_rs.y, a_ors.y)),
    pack2x16snorm(vec2<f32>(a_rs.z, a_ors.z)),
    pack2x16snorm(vec2<f32>(a_rs.w, a_ors.w))
  );
  out.v_rclip = a_rclip;
  out.v_rr = a_rr;
  let cq = select(pos, at, a_rot.w > 0.5);
  out.v_ramp = vec4<f32>(
    select(2.0, (cq.x - a_fadex.x) / abs(a_fadex.y), a_fadex.y != 0.0),
    select(2.0, (cq.y - a_fade.x) / abs(a_fade.y), a_fade.y != 0.0),
    select(2.0, (a_fadex.z - cq.x) / abs(a_fadex.w), a_fadex.w != 0.0),
    select(2.0, (a_fade.z - cq.y) / abs(a_fade.w), a_fade.w != 0.0)
  );
  return out;
}

${Gl}

fn clip_cover(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, sc: f32) -> f32 {
  let d = mb_sd_clip(p, c, r, s, 1.0 + 2.0 / sc);
  return clamp(0.5 - d * sc, 0.0, 1.0);
}

// A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
// it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
// where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
fn mb_qpx(c: f32, s: f32) -> f32 {
  let p = c * s;
  if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) { return p; }
  return floor(p * 64.0 + 0.5) / 64.0;
}

fn mb_qpx4(c: vec4<f32>, s: f32) -> vec4<f32> {
  return vec4<f32>(mb_qpx(c.x, s), mb_qpx(c.y, s), mb_qpx(c.z, s), mb_qpx(c.w, s));
}

// clip_cover of the pixel whose middle is fp (pixels), the clip cq in pixels (mb_qpx4): worked out from fp - cq.xy, the
// same to the bit for a pixel and its clip moved whole pixels together
fn clip_cover_px(fp: vec2<f32>, cq: vec4<f32>, r: vec4<f32>, s: vec4<f32>, sc: f32) -> f32 {
  return clip_cover((fp - cq.xy) / sc, vec4<f32>(0.0, 0.0, (cq.zw - cq.xy) / sc), r, s, sc);
}

fn mb_dither(px: vec2<f32>) -> f32 {
  let x = u32(i32(floor(px.x)) & 7);
  let y = u32(i32(floor(px.y)) & 7) ^ x;
  let m = ((y & 1u) << 5u) | ((x & 1u) << 4u) | ((y & 2u) << 2u) | ((x & 2u) << 1u) | ((y & 4u) >> 1u) | ((x & 4u) >> 2u);
  return f32(m) / 64.0 - 63.0 / 128.0;
}

fn mb_erf(x: f32) -> f32 {
  let s = sign(x);
  let a = abs(x);
  var t = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
  t = t * t;
  return s - s / (t * t);
}

fn mb_shadow_row(x: f32, y: f32, sigma: f32, r: f32, hs: vec2<f32>) -> f32 {
  let delta = min(hs.y - r - abs(y), 0.0);
  let curved = hs.x - r + sqrt(max(0.0, r * r - delta * delta));
  let k = 0.7071067811865476 / sigma;
  return 0.5 * (mb_erf((x + curved) * k) - mb_erf((x - curved) * k));
}

fn mb_shadow(p: vec2<f32>, hs: vec2<f32>, r: f32, sigma: f32) -> f32 {
  let rr = min(abs(r), min(hs.x, hs.y));
  let lo = clamp(-3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let hi = clamp(3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let st = (hi - lo) / 4.0;
  var y = lo + st * 0.5;
  var v: f32 = 0.0;
  for (var i = 0; i < 4; i = i + 1) {
    let g = exp(-(y * y) / (2.0 * sigma * sigma)) / (2.5066282746310002 * sigma);
    v = v + mb_shadow_row(p.x, p.y - y, sigma, rr, hs) * g * st;
    y = y + st;
  }
  return v;
}

fn notch_cut(d: f32, p: vec2<f32>, r: vec4<f32>, pad: vec4<f32>) -> f32 {
  if (pad.z <= 0.0) { return d; }
  let b = pad.z - length(p - vec2<f32>(r.x + r.z * 0.5, r.y + pad.y));
  let f = max(pad.w, 0.0);
  let uu = max(vec2<f32>(f + d, f + b), vec2<f32>(0.0));
  return min(-f, max(d, b)) + length(uu);
}

fn mb_cr(x_in: f32) -> f32 {
  let x = abs(x_in);
  if (x >= 2.0) { return 0.0; }
  if (x < 1.0) { return (1.5 * x - 2.5) * x * x + 1.0; }
  return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
}

struct Cr5 {
  u: array<f32, 5>,
  w: array<f32, 5>,
};

fn mb_cr5(tc: f32, inv_sz: f32, s: f32) -> Cr5 {
  let c = floor(tc);
  let f = tc - c;
  let inv_s = 1.0 / s;
  let k0 = mb_cr((-3.0 - f) * inv_s);
  let k1 = mb_cr((-2.0 - f) * inv_s);
  let k2 = mb_cr((-1.0 - f) * inv_s);
  let k3 = mb_cr(( 0.0 - f) * inv_s);
  let k4 = mb_cr(( 1.0 - f) * inv_s);
  let k5 = mb_cr(( 2.0 - f) * inv_s);
  let k6 = mb_cr(( 3.0 - f) * inv_s);
  let k7 = mb_cr(( 4.0 - f) * inv_s);
  let wA = k0 + k1;
  let wC = k3 + k4;
  let wE = k6 + k7;
  let sum = wA + k2 + wC + k5 + wE;
  let norm = select(1.0, 1.0 / sum, sum > 1e-6);
  var out: Cr5;
  out.u[0] = (c - 2.5 + select(0.0, k1 / wA, wA < -1e-6)) * inv_sz;
  out.u[1] = (c - 0.5) * inv_sz;
  out.u[2] = (c + 0.5 + select(0.0, k4 / wC, wC >  1e-6)) * inv_sz;
  out.u[3] = (c + 2.5) * inv_sz;
  out.u[4] = (c + 3.5 + select(0.0, k7 / wE, wE < -1e-6)) * inv_sz;
  out.w[0] = wA * norm;
  out.w[1] = k2 * norm;
  out.w[2] = wC * norm;
  out.w[3] = k5 * norm;
  out.w[4] = wE * norm;
  return out;
}

fn mb_sample_pic(uv: vec2<f32>, dudx: vec2<f32>, dudy: vec2<f32>) -> vec4<f32> {
  let sz = vec2<f32>(textureDimensions(u_img, 0));
  let rate = vec2<f32>(length(dudx * sz), length(dudy * sz));
  if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005) {
    return textureSampleLevel(u_img, s_img, uv, 0.0);
  }
  if (max(rate.x, rate.y) <= 1.005) {
    let pos = uv * sz - vec2<f32>(0.5);
    let tc = floor(pos);
    let f = pos - tc;
    let f2 = f * f;
    let f3 = f2 * f;
    let w0 = -0.5 * f3 + f2 - 0.5 * f;
    let w1 =  1.5 * f3 - 2.5 * f2 + vec2<f32>(1.0);
    let w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
    let w3 =  0.5 * f3 - 0.5 * f2;
    let w12 = w1 + w2;
    let t0 = (tc - vec2<f32>(0.5)) / sz;
    let t12 = (tc + vec2<f32>(0.5) + w2 / w12) / sz;
    let t3 = (tc + vec2<f32>(2.5)) / sz;
    var c =
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t0.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t0.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t12.y), 0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t12.y), 0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t3.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t3.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
    let ca = clamp(c.a, 0.0, 1.0);
    return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
  }
  let rmin = min(rate.x, rate.y);
  let mips = max(u.img_mips, 1);
  let L = select(0, min(i32(max(0.0, ceil(log2(rmin)) - 1.0)), mips - 1), mips > 1 && rmin > 2.0);
  let msz = vec2<f32>(textureDimensions(u_img, L));
  let s = vec2<f32>(length(dudx * msz), length(dudy * msz));
  if (max(s.x, s.y) > 2.05) {
    return textureSampleGrad(u_img, s_img, uv, dudx, dudy);
  }
  let cx = mb_cr5(uv.x * msz.x - 0.5, 1.0 / msz.x, max(s.x, 1.0));
  let cy = mb_cr5(uv.y * msz.y - 0.5, 1.0 / msz.y, max(s.y, 1.0));
  var c = vec4<f32>(0.0);
  let lv = f32(L);
  for (var j = 0; j < 5; j = j + 1) {
    var row = vec4<f32>(0.0);
    for (var i = 0; i < 5; i = i + 1) {
      row = row + textureSampleLevel(u_img, s_img, vec2<f32>(cx.u[i], cy.u[j]), lv) * cx.w[i];
    }
    c = c + row * cy.w[j];
  }
  let ca = clamp(c.a, 0.0, 1.0);
  return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
}

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
  var v_p = in.v_packed;
  let fade_mask = select(floor(in.v_packed.y / 32.0), 0.0, SHORT_CLIP);
  if (!SHORT_CLIP) {
    v_p.y = v_p.y - fade_mask * 32.0;
  }

  let at_p = in.pos.xy / u.scale + u.origin;
  let axis_aligned = all(in.v_rot.xy == vec2<f32>(0.0));
  let screen_px = in.pos.xy + u.origin * u.scale;
  let local_px = screen_px - in.v_rot.zw;
  let size_px = in.v_rect.zw * u.scale;
  var p = at_p;
  var cp = at_p;
  var dpdx_p = vec2<f32>(1.0 / u.scale, 0.0);
  var dpdy_p = vec2<f32>(0.0, 1.0 / u.scale);
  if (!SHORT_CLIP) {
    let rl = dot(in.v_rot.xy, in.v_rot.xy);
    if (rl > 0.5) {
      let cs = select(in.v_rot.xy, in.v_rot.xy * 0.5, rl > 2.0);
      let d = at_p - in.v_rot.zw;
      p = in.v_rot.zw + vec2<f32>(cs.x * d.x + cs.y * d.y, -cs.y * d.x + cs.x * d.y);
      cp = select(p, at_p, rl > 2.0);
      dpdx_p = vec2<f32>(cs.x, -cs.y) / u.scale;
      dpdy_p = vec2<f32>(cs.y, cs.x) / u.scale;
    }
  }

  // Where cp is the pixel itself: in pixels against the clips' edges quantized (mb_qpx), so a pixel moved whole pixels
  // with them is cut and covered the same.
  let rl_c = dot(in.v_rot.xy, in.v_rot.xy);
  let px_clip = SHORT_CLIP || rl_c <= 0.5 || rl_c > 2.0;
  if (px_clip) {
    let cq = mb_qpx4(in.v_clip, u.scale);
    if (screen_px.x < cq.x || screen_px.y < cq.y || screen_px.x > cq.z || screen_px.y > cq.w) {
      discard;
    }
  } else if (cp.x < in.v_clip.x || cp.y < in.v_clip.y || cp.x > in.v_clip.z || cp.y > in.v_clip.w) {
    discard;
  }
  var cover: f32 = 1.0;
  if (!SHORT_CLIP) {
    let sm0 = unpack2x16snorm(in.v_rs_ors.x);
    let sm1 = unpack2x16snorm(in.v_rs_ors.y);
    let sm2 = unpack2x16snorm(in.v_rs_ors.z);
    let sm3 = unpack2x16snorm(in.v_rs_ors.w);
    let v_rs = vec4<f32>(sm0.x, sm1.x, sm2.x, sm3.x);
    let v_ors = vec4<f32>(sm0.y, sm1.y, sm2.y, sm3.y);
    if (max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0) {
      cover = select(clip_cover(cp, in.v_rclip, in.v_rc, v_rs, u.scale), clip_cover_px(screen_px, mb_qpx4(in.v_rclip, u.scale), in.v_rc, v_rs, u.scale), px_clip);
      if (cover <= 0.0) { discard; }
    }
    let orc_pos = max(max(in.v_orc.x, in.v_orc.y), max(in.v_orc.z, in.v_orc.w)) > 0.0;
    let orc_neg = !orc_pos && (min(min(in.v_orc.x, in.v_orc.y), min(in.v_orc.z, in.v_orc.w)) < 0.0);
    if ((ONE_KIND < 0 || ONE_KIND == 4) && orc_neg && v_ors.x < 0.0 && v_ors.x > -0.5) {
      let oq = mb_qpx4(in.v_oclip, u.scale);
      let from_c = select(cp - 0.5 * (in.v_oclip.xy + in.v_oclip.zw), (screen_px - 0.5 * (oq.xy + oq.zw)) / u.scale, px_clip);
      let core_r = -in.v_orc.x;
      let band_w = max(core_r * (-v_ors.x), 1.0 / u.scale);
      let t = clamp((length(from_c) - core_r) / band_w, 0.0, 1.0);
      var cov = t * t * (3.0 - 2.0 * t);
      if (t > 0.0 && t < 1.0) {
        let px = at_p * u.scale;
        let guard = min(2.0 * min(cov, 1.0 - cov), 2.0 / 255.0);
        cov = cov + mb_dither(px + floor(px.yx * 0.5)) * guard;
      }
      cover = cover * cov;
      if (cover <= 0.0) { discard; }
    } else if (orc_pos || orc_neg) {
      let oc = select(clip_cover(cp, in.v_oclip, select(-in.v_orc, in.v_orc, orc_pos), v_ors, u.scale),
          clip_cover_px(screen_px, mb_qpx4(in.v_oclip, u.scale), select(-in.v_orc, in.v_orc, orc_pos), v_ors, u.scale), px_clip);
      cover = cover * select(1.0 - oc, oc, orc_pos);
      if (cover <= 0.0) { discard; }
    }
  }

  let kind = select(i32(floor(v_p.y + 0.5)), ONE_KIND, ONE_KIND >= 0);
  if (!SHORT_CLIP) {
    var ramp = clamp(in.v_ramp, vec4<f32>(0.0), vec4<f32>(1.0));
    let fm = i32(fade_mask);
    let eased = vec4<bool>((fm & 1) != 0, (fm & 2) != 0, (fm & 4) != 0, (fm & 8) != 0);
    var in_smooth = false;
    if (any(eased)) {
      in_smooth = any(select(vec4<f32>(1.0), ramp, eased) < vec4<f32>(1.0));
      let rq = vec4<f32>(1.0) - ramp;
      ramp = select(ramp, vec4<f32>(1.0) - rq * rq * rq * (vec4<f32>(4.0) - 3.0 * rq), eased);
    }
    var fade_r = ramp.x * ramp.y * ramp.z * ramp.w;
    if (fade_r <= 0.0) { discard; }
    let dk = i32(floor(v_p.y + 0.5));
    if (in_smooth && (dk == 0 || dk == 4)) {
      let px = at_p * u.scale;
      let guard = min(2.0 * min(fade_r, 1.0 - fade_r), 2.0 / 255.0);
      fade_r = fade_r + mb_dither(px + floor(px.yx * 0.5)) * guard;
    }
    cover = cover * fade_r;
    if (cover <= 0.0) { discard; }
  }

  let col = in.v_color;
  var o = vec4<f32>(0.0);

  if (kind == 1 || kind == 3 || kind == 11) {
    let off = abs(in.v_rect.zw * u.scale - in.v_c2.zw);
    let r0 = in.v_rect.xy * u.scale;
    let r0i = floor(r0 + vec2<f32>(0.5));
    let exact = (v_p.x == 0.0) && (max(off.x, off.y) <= 0.05) && (max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05);
    let local_glyph = u.opt_f.y > 0.0 && axis_aligned && (kind == 1 || kind == 3);
    let tex = select(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, local_glyph) * in.v_c2.zw,
        floor(select(p * u.scale, screen_px, local_glyph) - r0i) + vec2<f32>(0.5), exact);
    let atlas_sz = vec2<f32>(textureDimensions(u_atlas));
    let layer = max(floor(in.v_c2.y / atlas_sz.y), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * atlas_sz.y);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / atlas_sz;
    let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
    if (kind == 1 && i32(floor(v_p.y + 0.5)) == 1 && v_p.w > 0.5) {
      let gt = clamp(select((p.x - in.v_rect.x) / max(in.v_rect.z, 1e-6), local_px.x / max(size_px.x, 1e-6), local_glyph), 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      o = mix(c0, c1, gt) * t.a;
      return o * cover;
    }
    if ((kind == 11 || i32(floor(v_p.y + 0.5)) == 11) && in.v_pad.w == 0.0 && (in.v_pad.y != 0.0 || in.v_pad.z != 0.0)) {
      let guv = (p - in.v_rect.xy) / max(in.v_rect.zw, vec2<f32>(1e-6));
      let gt = clamp(in.v_pad.x + guv.x * in.v_pad.y + guv.y * in.v_pad.z, 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      var gf = mix(c0, c1, gt);
      let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
      o = vec4<f32>(gfrgb, gf.a) * t.a;
      return o * cover;
    }
    var tc = t;
    if (kind == 3 && (i32(u.opt_f.z + 0.5) & 1) != 0) {
      tc = mb_srgb_premul_to_p3(tc);
    }
    if (kind == 3 && v_p.w > 0.0) {
      tc = vec4<f32>(mix(tc.rgb, vec3<f32>(dot(tc.rgb, mb_luma_weights(u.opt_f.z))), v_p.w), tc.a);
    }
    o = select(tc * col.a, vec4<f32>(col.rgb, 1.0) * (t.a * col.a), kind == 1 || kind == 11);
    return o * cover;
  }

  let hs = in.v_rect.zw * 0.5;
  let c = in.v_rect.xy + hs;
  let band = 1.0 + 2.0 / u.scale + select(max(v_p.z, 0.0), max(v_p.w, 0.5), kind == 2);
  let local_q = select(p - c, local_px / u.scale - hs,
      axis_aligned && (kind == 4 || (u.opt_f.y > 0.0 && (kind == 0 || kind == 2))));
  let rad = mb_corner_of(local_q, in.v_rr);
  var d = mb_sd_box(local_q, hs, rad, band);

  if (!SHORT_CLIP && kind == 0 && in.v_pad.w >= 0.0) {
    d = notch_cut(d, p, in.v_rect, in.v_pad);
  }

  if (ONE_KIND == 4) {
    let uv = in.v_c2.xy + clamp(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, axis_aligned), vec2<f32>(0.0), vec2<f32>(1.0)) * in.v_c2.zw;
    let extent = max(select(in.v_rect.zw, size_px, axis_aligned), vec2<f32>(1e-6));
    let dudx = select(dpdx_p, vec2<f32>(1.0, 0.0), axis_aligned) / extent * in.v_c2.zw;
    let dudy = select(dpdy_p, vec2<f32>(0.0, 1.0), axis_aligned) / extent * in.v_c2.zw;
    var pic = mb_sample_pic(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)), dudx, dudy);
    if (in.v_pad.z >= -0.5) {
      pic = mb_convert_ext_tex(pic, u.opt_f.z);
    }
    var edge = clamp(0.5 - d * u.scale, 0.0, 1.0);
    if (in.v_pad.z > 0.5) {
      let size = in.v_rect.zw / in.v_c2.zw;
      let lo = in.v_rect.xy - in.v_c2.xy * size;
      let hi = lo + size;
      var a = lo - p;
      var b = p - hi;
      if (axis_aligned) {
        a = -in.v_c2.xy * size - local_px / u.scale;
        b = local_px / u.scale - (vec2<f32>(1.0) - in.v_c2.xy) * size;
      }
      if (in.v_c2.x >= 0.0) { a.x = -1e9; }
      if (in.v_c2.y >= 0.0) { a.y = -1e9; }
      if (in.v_c2.x + in.v_c2.z <= 1.0) { b.x = -1e9; }
      if (in.v_c2.y + in.v_c2.w <= 1.0) { b.y = -1e9; }
      let q = max(a, b);
      let pd = length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
      pic = pic * (in.v_pad.w * clamp(0.5 - pd * u.scale, 0.0, 1.0));
      pic = pic + vec4<f32>(col.rgb * in.v_pad.y, in.v_pad.y) * (1.0 - pic.a);
      if (in.v_pad.x < 0.5 && max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) <= 0.0 &&
          max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0 &&
          select(all(in.v_rclip.xy >= in.v_rect.xy) && all(in.v_rclip.zw <= in.v_rect.xy + in.v_rect.zw),
              // (in pixels as its rect_px, the clip quantized: damage span_shift.pion span_pic_inside)
              all(mb_qpx4(in.v_rclip, u.scale).xy >= in.v_rot.zw) && all(mb_qpx4(in.v_rclip, u.scale).zw - in.v_rot.zw <= size_px),
              axis_aligned)) {
        edge = 1.0;
      }
    } else if (in.v_pad.z < -0.5) {
      pic = vec4<f32>(col.rgb * pic.a, pic.a);
    } else if (v_p.z > 0.0) {
      let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
      let bc = vec4<f32>(col.rgb, 1.0) * in.v_pad.y;
      pic = mix(bc + pic * (1.0 - bc.a), pic, inner);
    } else {
      pic = vec4<f32>(pic.rgb * col.rgb, pic.a);
    }
    if (v_p.w > 0.0) {
      pic = vec4<f32>(mix(pic.rgb, vec3<f32>(dot(pic.rgb, mb_luma_weights(u.opt_f.z))), v_p.w), pic.a);
    }
    o = pic * (col.a * edge);
    return o * cover;
  }

  if (ONE_KIND == 2) {
    let p3_dither = (i32(u.opt_f.z + 0.5) & 1) != 0;
    if (in.v_c2.x < -0.5) {
      let q = local_q - in.v_c2.yz;
      let hh = max(hs - vec2<f32>(in.v_c2.w), vec2<f32>(0.0));
      let r0 = mb_corner_of(q, in.v_rr);
      let hr_abs = max(abs(r0) - in.v_c2.w, 0.0);
      let hr = select(hr_abs, -hr_abs, r0 < 0.0);
      let inb = clamp(0.5 - d * u.scale, 0.0, 1.0);
      // Branch, not select(): WGSL select() evaluates both sides, so blur 0 would run mb_shadow's Gaussian loop
      // with sigma 0 (division by zero) for nothing; the other four renderers short-circuit with ?:
      var sa: f32;
      if (v_p.w > 0.0) {
        sa = inb * (1.0 - mb_shadow(q, hh, hr, v_p.w));
      } else {
        sa = max(inb - clamp(0.5 - mb_sd_box(q, hh, hr, band) * u.scale, 0.0, 1.0), 0.0);
      }
      var eff_a = col.a * sa;
      if (p3_dither && eff_a > 0.0 && eff_a < 1.0) { eff_a = clamp(eff_a + mb_dither(p * u.scale) / 255.0, 0.0, 1.0); }
      o = vec4<f32>(col.rgb, 1.0) * eff_a;
      return o * cover;
    }
    var a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
    if (in.v_c2.x > 0.5) {
      let q = local_q + vec2<f32>(0.0, in.v_c2.y);
      let db = mb_sd_box(q, hs, mb_corner_of(q, in.v_rr), band);
      a = a * clamp(0.5 + db * u.scale, 0.0, 1.0);
    }
    var eff_a = col.a * a;
    if (p3_dither && eff_a > 0.0 && eff_a < 1.0) { eff_a = clamp(eff_a + mb_dither(p * u.scale) / 255.0, 0.0, 1.0); }
    o = vec4<f32>(col.rgb, 1.0) * eff_a;
    return o * cover;
  }

  let a = clamp(0.5 - d * u.scale, 0.0, 1.0);
  if (kind == 16 && i32(floor(v_p.y + 0.5)) == 16) {
    let gd = in.v_pad.yz / max(length(in.v_pad.yz), 1e-6);
    let gt = clamp(dot(p - c, gd) / max(abs(in.v_rect.z * gd.x) + abs(in.v_rect.w * gd.y), 1e-6) + 0.5, 0.0, 1.0);
    let gf = mix(vec4<f32>(col.rgb, 1.0) * col.a, vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a, gt);
    let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
    o = vec4<f32>(gfrgb, gf.a) * a;
    return o * cover;
  }

  var fill = vec4<f32>(col.rgb, 1.0) * col.a;
  if (v_p.z > 0.0) {
    let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
    if (in.v_c2.a < 0.0) {
      let ra = min(-in.v_c2.a, 1.0);
      let denom = 1.0 - a * (1.0 - inner) * cover * ra;
      if (col.a > 0.0 && denom > 1e-4 && cover > 1e-4) {
        o = fill * min((a * inner) / denom, 1.0 / cover);
      } else {
        o = vec4<f32>(0.0);
      }
      return o * cover;
    }
    let bc = vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a;
    fill = mix(bc, fill, inner);
  }
  o = fill * a;
  return o * cover;
}
`,Co=`
override ONE_KIND: i32 = -1;
override SHORT_CLIP: bool = false;

struct FrameUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  glight: vec2<f32>,
  gb: vec4<f32>,
  map: vec4<f32>,
  uvc: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<i32>,
  shape: array<vec4<f32>, 8>,
  rad: array<vec4<f32>, 8>,
  ad_box: array<vec4<f32>, 16>,
};

struct Inst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  pad: vec4<f32>,
  rc: vec4<f32>,
  rs: vec4<f32>,
  rot: vec4<f32>,
  rr: vec4<f32>,
  oclip: vec4<f32>,
  orc: vec4<f32>,
  ors: vec4<f32>,
  fade: vec4<f32>,
  fadex: vec4<f32>,
  rclip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> u: FrameUniforms;
@group(0) @binding(1) var<storage, read> insts: array<Inst>;
@group(0) @binding(2) var u_atlas: texture_2d_array<f32>;
@group(0) @binding(3) var s_atlas: sampler;

@group(1) @binding(0) var u_img: texture_2d<f32>;
@group(1) @binding(1) var s_img: sampler;

@group(2) @binding(0) var u_bd: texture_2d<f32>;
@group(2) @binding(1) var u_ad: texture_2d<f32>;

fn mb_luma_weights(gf: f32) -> vec3<f32> {
  return select(vec3<f32>(0.2126, 0.7152, 0.0722), vec3<f32>(0.2289746, 0.6917385, 0.0792869), (i32(gf + 0.5) & 1) != 0);
}
fn mb_srgb_to_lin_1(v: f32) -> f32 {
  return select(pow(max((v + 0.055) / 1.055, 0.0), 2.4), v / 12.92, v <= 0.04045);
}
fn mb_lin_to_srgb_1(v: f32) -> f32 {
  let x = clamp(v, 0.0, 1.0);
  return select(1.055 * pow(x, 1.0 / 2.4) - 0.055, x * 12.92, x <= 0.0031308);
}
fn mb_srgb_to_p3(c: vec3<f32>) -> vec3<f32> {
  let l = vec3<f32>(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  let p = vec3<f32>(
    0.8224619687 * l.r + 0.1775380313 * l.g,
    0.0331941989 * l.r + 0.9668058011 * l.g,
    0.0170826307 * l.r + 0.0723974407 * l.g + 0.9105199286 * l.b
  );
  return vec3<f32>(mb_lin_to_srgb_1(p.r), mb_lin_to_srgb_1(p.g), mb_lin_to_srgb_1(p.b));
}
fn mb_srgb_premul_to_p3(p: vec4<f32>) -> vec4<f32> {
  if (p.a <= 1e-5) { return p; }
  let unp = clamp(p.rgb / p.a, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(mb_srgb_to_p3(unp) * p.a, p.a);
}
fn mb_p3_to_srgb(c: vec3<f32>) -> vec3<f32> {
  let l = vec3<f32>(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  let s = vec3<f32>(
    1.2249401763 * l.r - 0.2249401763 * l.g,
    -0.0420569547 * l.r + 1.0420569547 * l.g,
    -0.0196375546 * l.r - 0.0786360456 * l.g + 1.0982736002 * l.b
  );
  return vec3<f32>(mb_lin_to_srgb_1(s.r), mb_lin_to_srgb_1(s.g), mb_lin_to_srgb_1(s.b));
}
fn mb_p3_premul_to_srgb(p: vec4<f32>) -> vec4<f32> {
  if (p.a <= 1e-5) { return p; }
  let unp = clamp(p.rgb / p.a, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(mb_p3_to_srgb(unp) * p.a, p.a);
}
fn mb_convert_ext_tex(pic: vec4<f32>, gf_f: f32) -> vec4<f32> {
  let gf = i32(gf_f + 0.5);
  if ((gf & 2) != 0) { return mb_p3_premul_to_srgb(pic); }
  if ((gf & 4) != 0) { return mb_srgb_premul_to_p3(pic); }
  return pic;
}
@group(2) @binding(2) var u_veil: texture_2d<f32>;
@group(2) @binding(3) var s_bd: sampler;

fn backdrop4(p: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(u_bd, s_bd, clamp(p * u.map.xy + u.map.zw, u.uvc.xy, u.uvc.zw), 0.0);
}
fn backdrop(p: vec2<f32>) -> vec3<f32> { return backdrop4(p).rgb; }
fn luma(c: vec3<f32>) -> f32 { return dot(c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn mb_ink_luma(c: vec3<f32>) -> f32 { return dot(c * c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn mb_srgb_to_lin(c: f32) -> f32 {
  return select(pow(max((c + 0.055) / 1.055, 0.0), 2.4), c / 12.92, c <= 0.04045);
}
fn mb_wcag_luma(c: vec3<f32>) -> f32 {
  return 0.2126 * mb_srgb_to_lin(c.r) + 0.7152 * mb_srgb_to_lin(c.g) + 0.0722 * mb_srgb_to_lin(c.b);
}
fn mb_lin_to_srgb(y_in: f32) -> f32 {
  let y = clamp(y_in, 0.0, 1.0);
  return select(1.055 * pow(max(y, 0.0), 1.0 / 2.4) - 0.055, 12.92 * y, y <= 0.0031308);
}
fn mb_bare_half(v: f32) -> vec2<f32> {
  let w = floor(v / 4096.0);
  return vec2<f32>(w, v - w * 4096.0);
}
fn mb_backdrop_wcag_range(c: vec2<f32>, h: vec2<f32>) -> vec3<f32> {
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0; var mx2: f32 = -1.0;
  var mn1: f32 = 2.0; var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let y = mb_wcag_luma(backdrop(vec2<f32>(px, py)));
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  return vec3<f32>((sum - mx1 - mx2 - mn1 - mn2) / 11.0, mn2, mx2);
}
fn mb_bare_ink_for(rgb: vec3<f32>, Lbg: f32) -> vec3<f32> {
  let ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
  if (ch > 0.08) { return rgb; }
  let origL = luma(rgb);
  let origY = mb_wcag_luma(rgb);
  let tgt = 4.65;
  var out_c: f32 = 0.0;
  if (Lbg >= 0.1792) {
    let pref = select(clamp(1.0 - origL, 0.02, 0.45), origL, origL < 0.5);
    let y_pref = select(mb_srgb_to_lin(pref), origY, origL < 0.5);
    let y_max = max(0.0, (Lbg + 0.05) / tgt - 0.05);
    if (origL < 0.5 && origY <= y_max) { return rgb; }
    out_c = mb_lin_to_srgb(min(y_pref, y_max));
  } else {
    let pref = select(clamp(1.06 - origL, 0.55, 0.98), origL, origL >= 0.5);
    let y_pref = select(mb_srgb_to_lin(pref), origY, origL >= 0.5);
    let y_min = min(1.0, tgt * (Lbg + 0.05) - 0.05);
    if (origL >= 0.5 && origY >= y_min) { return rgb; }
    out_c = mb_lin_to_srgb(max(y_pref, y_min));
  }
  return vec3<f32>(out_c);
}
fn mb_bare_adaptive_ink_at(rgb: vec3<f32>, ac: vec2<f32>, h: vec2<f32>) -> vec3<f32> {
  return mb_bare_ink_for(rgb, mb_backdrop_wcag_range(ac, max(h, vec2<f32>(1.0))).x);
}
fn mb_bare_ink_held(rgb: vec3<f32>, ac: vec2<f32>, h: vec2<f32>, st: vec4<f32>) -> vec3<f32> {
  if (st.a < 0.5) { return mb_bare_adaptive_ink_at(rgb, ac, h); }
  let bg = mb_backdrop_wcag_range(ac, max(h, vec2<f32>(1.0))).x;
  return mix(mb_bare_ink_for(rgb, min(bg, 0.1791)), mb_bare_ink_for(rgb, max(bg, 0.1792)), st.g);
}
fn mb_bare_state(pz: f32) -> vec4<f32> {
  if (pz < 0.0) { return textureLoad(u_veil, vec2<i32>(i32(-pz + 0.5) - 1, 0), 0); }
  return vec4<f32>(0.0);
}
fn mb_backdrop_luma_rect(c: vec2<f32>, h: vec2<f32>, hole_y: f32) -> f32 {
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0; var mx2: f32 = -1.0;
  var mn1: f32 = 2.0; var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let smp = backdrop4(vec2<f32>(px, py));
      let a = select(1.0, clamp(smp.a, 0.0, 1.0), u.opt_f.x > 0.5);
      let y = mb_ink_luma(clamp(smp.rgb + vec3<f32>((1.0 - a) * hole_y), vec3<f32>(0.0), vec3<f32>(1.0)));
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  return (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
}
fn mb_unpack16(rg: vec2<f32>) -> f32 {
  let hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
  let lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
  return (hi * 256.0 + lo) / 65535.0;
}
fn ad_sample_ink(ac: vec2<f32>, self_c: vec2<f32>, fallback_r: f32, prefer_dark: bool) -> vec4<f32> {
  let ad_n = u.opt_i.y;
  let ad_cur = u.opt_i.z;
  if (ad_n > 0) {
    var best: i32 = -1;
    var best_score: i32 = -1;
    var best_d: f32 = 1e9;
    var best_px = vec4<f32>(0.0);
    for (var i = 0; i < 16; i = i + 1) {
      if (i >= ad_n) { break; }
      let box = u.ad_box[i];
      let d = length(ac - box.xy);
      if (d <= 2.0) {
        let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
        let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
        let slot_dark = (code >= 48 && code <= 95);
        let in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
        let in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
        let in_cur = ((ad_cur & (1 << u32(i))) != 0);
        let score = select(select(0, 4, in_box), 8, in_strict) + select(0, 2, in_cur) + select(0, 1, slot_dark == prefer_dark);
        if (score > best_score || (score == best_score && d < best_d)) {
          best = i; best_score = score; best_d = d; best_px = px;
        }
      }
    }
    if (best < 0) {
      best_score = -1;
      best_d = 1e9;
      for (var i = 0; i < 16; i = i + 1) {
        if (i >= ad_n) { break; }
        let box = u.ad_box[i];
        let diff = abs(ac - box.xy);
        if (diff.x <= box.z + 2.0 && diff.y <= box.w + 2.0) {
          let d = length(diff);
          let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
          let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
          let slot_dark = (code >= 48 && code <= 95);
          let in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
          let in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
          let in_cur = ((ad_cur & (1 << u32(i))) != 0);
          let score = select(select(0, 4, in_box), 8, in_strict) + select(0, 2, in_cur) + select(0, 1, slot_dark == prefer_dark);
          if (score > best_score || (score == best_score && d < best_d)) {
            best = i; best_score = score; best_d = d; best_px = px;
          }
        }
      }
    }
    if (best >= 0) {
      return vec4<f32>(mb_unpack16(best_px.rg), best_px.a, best_px.b, 1.0);
    }
  }
  let bgL = mb_backdrop_luma_rect(ac, vec2<f32>(max(fallback_r, 1.0)), select(1.0, 0.0, prefer_dark));
  let fbLatch = select(0.0, 64.0 / 255.0, prefer_dark);
  return vec4<f32>(1.0 - smoothstep(0.06, 0.34, bgL), bgL, fbLatch, 0.0);
}
fn mb_adaptive_ink_at(rgb: vec3<f32>, ac: vec2<f32>, fallback_r: f32, rect: vec4<f32>) -> vec3<f32> {
  let ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
  let origL = luma(rgb);
  if (ch > 0.08) { return rgb; }
  let cap = ad_sample_ink(ac, rect.xy + rect.zw * 0.5, fallback_r, origL >= 0.5);
  let capsuleDarkT = cap.x;
  let capsuleBgL = cap.y;
  let capsuleLatch = cap.z;
  let code = i32(floor(clamp(capsuleLatch, 0.0, 1.0) * 255.0 + 0.5));
  if (origL >= 0.5) {
    if (cap.w < 0.5) { return rgb; }
    if (code < 48 || code > 95) { return rgb; }
    let liftW = smoothstep(0.03, 0.08, capsuleBgL);
    return mix(rgb, max(rgb, vec3<f32>(0.95)), liftW);
  }
  if (code >= 160) {
    let inkT = smoothstep(0.0, 1.0, capsuleDarkT);
    let lightL = clamp(1.06 - origL, 0.68, 0.98);
    return mix(rgb, vec3<f32>(lightL), inkT);
  }
  if (origL > 0.16) {
    let darkT = smoothstep(0.0, 1.0, capsuleDarkT);
    return mix(rgb, min(rgb, vec3<f32>(0.20)), darkT);
  }
  return rgb;
}
fn ad_sample(ac: vec2<f32>, fallback_r: f32, is_dark_glass: bool, tint_a: f32) -> vec2<f32> {
  let ad_n = u.opt_i.y;
  if (ad_n > 0) {
    var best: i32 = -1;
    var best_d: f32 = 1e9;
    var best_px = vec4<f32>(0.0);
    for (var i = 0; i < 16; i = i + 1) {
      if (i >= ad_n) { break; }
      let d = length(ac - u.ad_box[i].xy);
      if (d <= 2.0 && d < best_d) {
        let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
        let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
        let slot_dark = (code >= 48 && code <= 95);
        if (slot_dark != is_dark_glass) { continue; }
        best = i; best_d = d; best_px = px;
      }
    }
    if (best < 0) {
      best_d = 1e9;
      for (var i = 0; i < 16; i = i + 1) {
        if (i >= ad_n) { break; }
        let diff = abs(ac - u.ad_box[i].xy);
        if (diff.x <= u.ad_box[i].z + 2.0 && diff.y <= u.ad_box[i].w + 2.0) {
          let d = length(diff);
          if (d < best_d) {
            let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
            let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
            let slot_dark = (code >= 48 && code <= 95);
            if (slot_dark != is_dark_glass) { continue; }
            best = i; best_d = d; best_px = px;
          }
        }
      }
    }
    if (best >= 0) {
      return vec2<f32>(mb_unpack16(best_px.rg), 1.0);
    }
  }
  let bgL = mb_backdrop_luma_rect(ac, vec2<f32>(max(fallback_r, 1.0)), select(1.0, 0.0, is_dark_glass));
  let baseDens = mix(0.404, tint_a, smoothstep(0.405, 0.46, tint_a));
  let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
  if (is_dark_glass) { return vec2<f32>(smoothstep(0.08, 0.42, bgL) * (1.0 - extra), 0.0); }
  let c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
  let effBgL = c_eq * c_eq;
  return vec2<f32>((1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra), 0.0);
}

struct VsOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rot: vec4<f32>,
  @location(1) @interpolate(flat) v_rect: vec4<f32>,
  @location(2) @interpolate(flat) v_packed: vec4<f32>,
  @location(3) @interpolate(flat) v_color: vec4<f32>,
  @location(4) @interpolate(flat) v_c2: vec4<f32>,
  @location(5) @interpolate(flat) v_clip: vec4<f32>,
  @location(6) @interpolate(flat) v_pad: vec4<f32>,
  @location(7) @interpolate(flat) v_rc: vec4<f32>,
  @location(8) @interpolate(flat) v_rr: vec4<f32>,
  @location(9) @interpolate(flat) v_oclip: vec4<f32>,
  @location(10) @interpolate(flat) v_orc: vec4<f32>,
  @location(11) @interpolate(flat) v_rs_ors: vec4<u32>,
  @location(12) @interpolate(flat) v_rclip: vec4<f32>,
  @location(13) v_ramp: vec4<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> VsOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  let corner = corners[vid];
  let inst = insts[inst_i];
  let a_rect = inst.rect;
  let a_p = inst.p;
  let a_color = inst.color;
  let a_c2 = inst.c2;
  let a_clip = inst.clip;
  let a_pad = inst.pad;
  let a_rc = inst.rc;
  let a_rs = inst.rs;
  let a_rot = inst.rot;
  let a_rr = inst.rr;
  let a_oclip = inst.oclip;
  let a_orc = inst.orc;
  let a_ors = inst.ors;
  let a_fade = inst.fade;
  let a_fadex = inst.fadex;
  let a_rclip = inst.rclip;

  let kind = i32(floor(a_p.y + 0.5));
  let merged_liquid = (kind == 6) && (a_pad.w > 0.0);
  let tail_05 = (kind == 0 || kind == 5) && (a_pad.w < -0.5) && (a_pad.y == 0.0) && (a_pad.z == 0.0);
  var grow: f32 = 0.0;
  if (kind == 2) {
    grow = a_p.w * 3.0 + select(2.0, 14.0, a_pad.x <= -2.5);
  } else if (kind == 6 && a_pad.w <= 0.0) {
    grow = select(select(2.0, 9.0, a_pad.w < -0.5), 14.0, a_pad.w <= -2.5);
  } else if (tail_05) {
    grow = select(9.0, 14.0, a_pad.w <= -2.5);
  } else if (kind == 0 || kind == 4 || kind == 5 || kind == 8 || kind == 9 || kind == 16) {
    grow = 1.0;
  }
  var pos = a_rect.xy - vec2<f32>(grow) + corner * (a_rect.zw + vec2<f32>(2.0 * grow));
  if (merged_liquid) {
    pos = mix(u.gb.xy, u.gb.zw, corner);
  }
  var at = pos;
  // The unused pivot carries the pixel origin (a 64th of a pixel, mb_qpx), rounded before fragment subtraction.
  var vrot = vec4<f32>(0.0, 0.0, select(a_rect.xy * u.scale, vec2<f32>(mb_qpx(a_rect.x, u.scale), mb_qpx(a_rect.y, u.scale)), kind != 17 && !merged_liquid));
  var pw: f32 = 1.0;
  var pq = vec2<f32>(0.0);
  if (kind == 17) {
    if (vid == 0u) {
      at = a_rot.xy;
      pw = max(a_fade.x, 1e-4);
    } else if (vid == 1u || vid == 4u) {
      at = a_rot.zw;
      pw = max(a_fade.y, 1e-4);
    } else if (vid == 2u || vid == 3u) {
      at = a_rr.xy;
      pw = max(a_fade.z, 1e-4);
    } else {
      at = a_rr.zw;
      pw = max(a_fade.w, 1e-4);
    }
    let lpad = max(a_pad.y, 0.0);
    pq = vec2<f32>(-lpad, -lpad) + corner * (a_p.zw + vec2<f32>(2.0 * lpad));
  } else if (a_rot.x != 0.0) {
    let cs = cos(a_rot.x);
    let sn = sin(a_rot.x);
    let d = pos - a_rot.yz;
    at = a_rot.yz + vec2<f32>(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
    let k = select(1.0, 2.0, a_rot.w > 0.5);
    vrot = vec4<f32>(cs * k, sn * k, a_rot.y, a_rot.z);
  }
  let rel = at - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var rc = a_rc;
  var orc = a_orc;
  var off_clip = false;
  if (a_rot.x == 0.0 && kind != 17 && !merged_liquid) {
    let p0 = a_rect.xy - vec2<f32>(grow);
    let p1 = a_rect.xy + a_rect.zw + vec2<f32>(grow);
    let qlo = min(p0, p1);
    let qhi = max(p0, p1);
    // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 0.5 points at 1x and up)
    let ep = max(1.5, 0.5 * u.scale + 1.0) / max(u.scale, 1.0e-6);
    let rc_pos = max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0;
    let r_hi = max(a_rclip.zw, a_rclip.xy);
    if (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
        qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
        qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep ||
        (rc_pos && (qhi.x < a_rclip.x - ep || qlo.x > r_hi.x + ep || qhi.y < a_rclip.y - ep || qlo.y > r_hi.y + ep))) {
      off_clip = true;
    } else {
      if (rc_pos && !(kind == 4 && a_pad.z > 0.5) &&
          qlo.x >= a_rclip.x + ep && qlo.y >= a_rclip.y + ep &&
          qhi.x <= a_rclip.z - ep && qhi.y <= a_rclip.w - ep) {
        let lim = rc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_rs)) + vec4<f32>(1.0);
        if (!(qlo.x < a_rclip.x + lim.x && qlo.y < a_rclip.y + lim.x)) { rc.x = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.y && qlo.y < a_rclip.y + lim.y)) { rc.y = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.z && qhi.y > a_rclip.w - lim.z)) { rc.z = 0.0; }
        if (!(qlo.x < a_rclip.x + lim.w && qhi.y > a_rclip.w - lim.w)) { rc.w = 0.0; }
      }
      if (min(min(orc.x, orc.y), min(orc.z, orc.w)) >= 0.0 &&
          max(max(orc.x, orc.y), max(orc.z, orc.w)) > 0.0 &&
          qlo.x >= a_oclip.x + ep && qlo.y >= a_oclip.y + ep &&
          qhi.x <= a_oclip.z - ep && qhi.y <= a_oclip.w - ep) {
        let olim = orc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_ors)) + vec4<f32>(1.0);
        if (!(qlo.x < a_oclip.x + olim.x && qlo.y < a_oclip.y + olim.x)) { orc.x = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.y && qlo.y < a_oclip.y + olim.y)) { orc.y = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.z && qhi.y > a_oclip.w - olim.z)) { orc.z = 0.0; }
        if (!(qlo.x < a_oclip.x + olim.w && qhi.y > a_oclip.w - olim.w)) { orc.w = 0.0; }
      }
    }
  }

  var out: VsOut;
  out.pos = select(vec4<f32>(ndc * pw, 0.0, pw), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rot = vrot;
  var vp = a_p;
  var vpad = a_pad;
  var vrr = a_rr;
  var vcol = a_color;
  if (kind == 1) { vp.w = a_p.x; }
  if (kind == 1 || kind == 3 || kind == 7 || kind == 11) { vp.x = a_rot.x; }
  if (kind == 4 && a_pad.z > 0.5) { vpad.x = a_rot.w; }
  if (vid == 0u || vid == 3u) {
    if ((ONE_KIND < 0 || ONE_KIND == 7) && kind == 7) {
      // Branch, not select(): both inks read the backdrop, and select() would read it for the unused one too
      var rgb7: vec3<f32>;
      if (a_pad.w < 0.0) {
        rgb7 = mb_bare_ink_held(a_color.rgb, a_pad.yz, mb_bare_half(-a_pad.w), mb_bare_state(a_p.z));
      } else {
        rgb7 = mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect);
      }
      vcol = vec4<f32>(rgb7, a_color.a);
    } else if ((ONE_KIND < 0 || ONE_KIND == 10 || ONE_KIND == 11 || ONE_KIND == 18) && (kind == 10 || kind == 11 || kind == 18)) {
      if (a_pad.w > 0.0) {
        vcol = vec4<f32>(mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect), a_color.a);
      } else if (a_pad.w < 0.0) {
        let off = select(vec2<f32>(0.0), a_p.zw, kind == 11 || kind == 18);
        vcol = vec4<f32>(mb_bare_adaptive_ink_at(a_color.rgb, a_rect.xy + a_rect.zw * 0.5 + off, vec2<f32>(max(-a_pad.w * 0.5, 1.0))), a_color.a);
      }
    } else if ((ONE_KIND < 0 || ONE_KIND == 0) && kind == 0 && a_pad.w < 0.0 && !tail_05) {
      var col0 = a_color;
      let ch = max(max(col0.r, col0.g), col0.b) - min(min(col0.r, col0.g), col0.b);
      let cap = ad_sample_ink(a_pad.yz, a_rect.xy + a_rect.zw * 0.5, -a_pad.w * 0.5, false);
      let code = i32(floor(clamp(cap.z, 0.0, 1.0) * 255.0 + 0.5));
      let darkT = select(0.0, cap.x, code >= 160);
      if (ch <= 0.08 && luma(col0.rgb) < 0.5) {
        col0 = vec4<f32>(mix(col0.rgb, vec3<f32>(1.0), darkT), mix(col0.a, select(min(col0.a * 1.45, 0.28), col0.a, col0.a >= 0.75), darkT));
      } else if (ch > 0.08 && luma(col0.rgb) < 0.35) {
        col0 = vec4<f32>(mix(col0.rgb, min(col0.rgb * 1.65 + vec3<f32>(0.28, 0.20, 0.18), vec3<f32>(1.0)), darkT), mix(col0.a, select(min(col0.a * 1.45, 0.36), col0.a, col0.a >= 0.75), darkT));
      }
      vcol = col0;
    } else if ((ONE_KIND < 0 || ONE_KIND == 6 || ONE_KIND == 13 || ONE_KIND == 20) && kind == 6 && a_c2.z < -0.5) {
      if (smoothstep(0.105, 0.305, a_color.a) > 0.0) {
        let is_dark_v = (luma(a_color.rgb) < 0.35);
        let merged_v = (ONE_KIND < 0 || ONE_KIND == 6) && (a_pad.w > 0.0);
        let ac = select(a_rect.xy + a_rect.zw * 0.5, (u.gb.xy + u.gb.zw) * 0.5, merged_v);
        let ar = select(max(min(a_rect.z, a_rect.w) * 0.5, 1.0), max(min(u.gb.z - u.gb.x, u.gb.w - u.gb.y) * 0.5, 1.0), merged_v) * 0.5;
        let ad = ad_sample(ac, ar, is_dark_v, a_color.a);
        vpad.x = ad.x;
        vp.y = 6.0 + ad.y * 0.25;
      }
    }
  }
  let fade_mask = select(0.0, 1.0, a_fadex.y < 0.0) + select(0.0, 2.0, a_fade.y < 0.0)
                + select(0.0, 4.0, a_fadex.w < 0.0) + select(0.0, 8.0, a_fade.w < 0.0);
  vp.y = vp.y + fade_mask * 32.0;

  out.v_rect = a_rect;
  out.v_packed = vp;
  out.v_color = vcol;
  out.v_c2 = a_c2;
  out.v_clip = a_clip;
  out.v_pad = vpad;
  out.v_rc = rc;
  out.v_oclip = a_oclip;
  out.v_orc = orc;
  out.v_rs_ors = vec4<u32>(
    pack2x16snorm(vec2<f32>(a_rs.x, a_ors.x)),
    pack2x16snorm(vec2<f32>(a_rs.y, a_ors.y)),
    pack2x16snorm(vec2<f32>(a_rs.z, a_ors.z)),
    pack2x16snorm(vec2<f32>(a_rs.w, a_ors.w))
  );
  out.v_rclip = a_rclip;
  if (kind == 17) {
    out.v_rr = a_fadex;
    out.v_ramp = vec4<f32>(pq, 0.0, 0.0);
  } else {
    out.v_rr = vrr;
    let cq = select(pos, at, a_rot.w > 0.5);
    out.v_ramp = vec4<f32>(
      select(2.0, (cq.x - a_fadex.x) / abs(a_fadex.y), a_fadex.y != 0.0),
      select(2.0, (cq.y - a_fade.x) / abs(a_fade.y), a_fade.y != 0.0),
      select(2.0, (a_fadex.z - cq.x) / abs(a_fadex.w), a_fadex.w != 0.0),
      select(2.0, (a_fade.z - cq.y) / abs(a_fade.w), a_fade.w != 0.0)
    );
  }
  return out;
}

fn mb_smoothness(r: f32, room: f32) -> f32 {
  if (r <= 0.0) { return 0.0; }
  return clamp((room - r) / (0.25 * r), 0.0, 1.0);
}

fn mb_capsule_room(ha: f32, rr: f32) -> f32 {
  return min((ha - rr) / (0.4 * rr), 1.0);
}

fn mb_capsule_ease(u_in: f32, k: f32) -> f32 {
  let u0 = 1.0 - 0.675 * k;
  let u1 = 1.0 + 0.4 * k;
  if (k <= 0.0 || u_in <= u0 || u_in >= u1) { return 0.0; }
  let h = u1 - u0;
  let t = (u_in - u0) / h;
  let t2 = t * t;
  let t3 = t2 * t;
  let t4 = t3 * t;
  let m = 1.0 - t;
  let m2 = m * m;
  let s = sqrt(u0 * (2.0 - u0));
  let v = 1.0 - u0;
  let s3 = s * s * s;
  let c0 = 1.0 - s;
  let c1 = -v / s * h;
  let c2 = h * h / s3;
  let c3 = -3.0 * v * h * h * h / (s3 * s * s);
  let w0 = 1.0 - t4 * (35.0 - 84.0 * t + 70.0 * t2 - 20.0 * t3);
  let w1 = t - t4 * (20.0 - 45.0 * t + 36.0 * t2 - 10.0 * t3);
  let w2 = (t2 - t4 * (10.0 - 20.0 * t + 15.0 * t2 - 4.0 * t3)) / 2.0;
  let w3 = (t3 - t4 * (4.0 - 6.0 * t + 4.0 * t2 - t3)) / 6.0;
  let eased = c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + k * k * sqrt(k) * t4 * m2 * m2;
  let circ = select(0.0, 1.0 - sqrt(u_in * (2.0 - u_in)), u_in < 1.0);
  return eased - circ;
}

fn mb_corner_shape(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  let q = abs(p) - hs + vec2<f32>(R);
  let m = max(q, vec2<f32>(0.0));
  let l = length(m);
  if (s <= 0.0 || min(m.x, m.y) <= 0.0 || l <= R - band || l >= 1.107 * R + band) {
    return l + min(max(q.x, q.y), 0.0) - R;
  }
  let hi = max(m.x, m.y);
  let t = min(m.x, m.y) / hi;
  if (s >= 1.0) {
    let A = 1.0000098 + t * (-0.00106380035 + t * (0.0390446602 + t * (1.21491043 + t * (-1.49650831 + t * (1.90947795 + t * (-2.77580972 + t * (2.11536546 + t * -0.591224537)))))));
    let B = 1.00001404 + t * (-0.00136262193 + t * (0.039570688 + t * (0.648050719 + t * (-0.725922772 + t * (0.327888394 + t * (-0.914717465 + t * (1.13728689 + t * -0.403984265)))))));
    return hi * A - R * B;
  }
  let n = 2.0 + 0.8284271247461903 * s;
  let tn1 = pow(t, n - 1.0);
  let tn = tn1 * t;
  let uu = pow(1.0 + tn, 1.0 / n);
  return (hi * uu - R) * (1.0 + tn) / (uu * sqrt(1.0 + tn1 * tn1));
}

fn mb_capsule_tail(along: f32, across: f32, ha: f32, hc: f32, rr: f32) -> f32 {
  let k = mb_capsule_room(ha, rr);
  let tight = 1.0 - mb_smoothness(rr, hc);
  if (k <= 0.0 || tight <= 0.0) { return 0.0; }
  let e = mb_capsule_ease((ha - along) / rr, k);
  if (e == 0.0) { return 0.0; }
  let qa = along - ha + rr;
  let qc = across - hc + rr;
  let ma = max(qa, 0.0);
  let mc = max(qc, 0.0);
  let l = sqrt(ma * ma + mc * mc);
  let n = select(select(0.0, 1.0, qc >= qa), mc / l, l > 0.0);
  return tight * e * rr * n;
}

fn mb_sd_corner(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  if (s < 0.0) { return mb_corner_shape(p, hs, r, 0.0, band); }
  let d = mb_corner_shape(p, hs, r, s, band);
  let rr = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  if (s >= 1.0 || rr <= 0.0) { return d; }
  let a = abs(p);
  return d + (1.0 - s) * (mb_capsule_tail(a.x, a.y, hs.x, hs.y, rr) + mb_capsule_tail(a.y, a.x, hs.y, hs.x, rr));
}

fn mb_corner_of(p: vec2<f32>, r: vec4<f32>) -> f32 {
  return select(select(r.z, r.y, p.y < 0.0), select(r.w, r.x, p.y < 0.0), p.x < 0.0);
}

fn mb_clip_corner(p: vec2<f32>, k: vec2<f32>, inward: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = r * (1.0 + 0.25 * max(s, 0.0));
  let hv = max(hs, vec2<f32>(R, R));
  return mb_sd_corner(max(hv - (p - k) * inward, vec2<f32>(0.0, 0.0)), hv, r, s, band);
}

fn mb_sd_clip(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, band: f32) -> f32 {
  let hs = max((c.zw - c.xy) * 0.5, vec2<f32>(0.0, 0.0));
  let q = abs(p - (c.xy + hs)) - hs;
  var d = length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  let tl = p - c.xy;
  let br = c.zw - p;
  if (r.x > 0.0) {
    let lx = r.x * select(select(1.75, 1.25, s.x >= 1.0), 1.0, s.x < 0.0);
    if (tl.x < lx && tl.y < lx) { d = max(d, mb_clip_corner(p, c.xy, vec2<f32>(1.0, 1.0), hs, r.x, s.x, band)); }
  }
  if (r.y > 0.0) {
    let ly = r.y * select(select(1.75, 1.25, s.y >= 1.0), 1.0, s.y < 0.0);
    if (br.x < ly && tl.y < ly) { d = max(d, mb_clip_corner(p, c.zy, vec2<f32>(-1.0, 1.0), hs, r.y, s.y, band)); }
  }
  if (r.z > 0.0) {
    let lz = r.z * select(select(1.75, 1.25, s.z >= 1.0), 1.0, s.z < 0.0);
    if (br.x < lz && br.y < lz) { d = max(d, mb_clip_corner(p, c.zw, vec2<f32>(-1.0, -1.0), hs, r.z, s.z, band)); }
  }
  if (r.w > 0.0) {
    let lw = r.w * select(select(1.75, 1.25, s.w >= 1.0), 1.0, s.w < 0.0);
    if (tl.x < lw && br.y < lw) { d = max(d, mb_clip_corner(p, c.xw, vec2<f32>(1.0, -1.0), hs, r.w, s.w, band)); }
  }
  return d;
}

fn mb_sd_box(p: vec2<f32>, hs: vec2<f32>, r: f32, band: f32) -> f32 {
  let room = min(hs.x, hs.y);
  if (r < 0.0) { return mb_sd_corner(p, hs, min(-r, room), -1.0, band); }
  let rr = min(r, room);
  return mb_sd_corner(p, hs, rr, mb_smoothness(rr, room), band);
}

fn clip_cover(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, sc: f32) -> f32 {
  let d = mb_sd_clip(p, c, r, s, 1.0 + 2.0 / sc);
  return clamp(0.5 - d * sc, 0.0, 1.0);
}

// A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
// it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
// where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
fn mb_qpx(c: f32, s: f32) -> f32 {
  let p = c * s;
  if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) { return p; }
  return floor(p * 64.0 + 0.5) / 64.0;
}

fn mb_qpx4(c: vec4<f32>, s: f32) -> vec4<f32> {
  return vec4<f32>(mb_qpx(c.x, s), mb_qpx(c.y, s), mb_qpx(c.z, s), mb_qpx(c.w, s));
}

// clip_cover of the pixel whose middle is fp (pixels), the clip cq in pixels (mb_qpx4): worked out from fp - cq.xy, the
// same to the bit for a pixel and its clip moved whole pixels together
fn clip_cover_px(fp: vec2<f32>, cq: vec4<f32>, r: vec4<f32>, s: vec4<f32>, sc: f32) -> f32 {
  return clip_cover((fp - cq.xy) / sc, vec4<f32>(0.0, 0.0, (cq.zw - cq.xy) / sc), r, s, sc);
}

fn mb_dither(px: vec2<f32>) -> f32 {
  let x = u32(i32(floor(px.x)) & 7);
  let y = u32(i32(floor(px.y)) & 7) ^ x;
  let m = ((y & 1u) << 5u) | ((x & 1u) << 4u) | ((y & 2u) << 2u) | ((x & 2u) << 1u) | ((y & 4u) >> 1u) | ((x & 4u) >> 2u);
  return f32(m) / 64.0 - 63.0 / 128.0;
}

fn mb_erf(x: f32) -> f32 {
  let s = sign(x);
  let a = abs(x);
  var t = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
  t = t * t;
  return s - s / (t * t);
}

fn mb_shadow_row(x: f32, y: f32, sigma: f32, r: f32, hs: vec2<f32>) -> f32 {
  let delta = min(hs.y - r - abs(y), 0.0);
  let curved = hs.x - r + sqrt(max(0.0, r * r - delta * delta));
  let k = 0.7071067811865476 / sigma;
  return 0.5 * (mb_erf((x + curved) * k) - mb_erf((x - curved) * k));
}

fn mb_shadow(p: vec2<f32>, hs: vec2<f32>, r: f32, sigma: f32) -> f32 {
  let rr = min(abs(r), min(hs.x, hs.y));
  let lo = clamp(-3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let hi = clamp(3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let st = (hi - lo) / 4.0;
  var y = lo + st * 0.5;
  var v: f32 = 0.0;
  for (var i = 0; i < 4; i = i + 1) {
    let g = exp(-(y * y) / (2.0 * sigma * sigma)) / (2.5066282746310002 * sigma);
    v = v + mb_shadow_row(p.x, p.y - y, sigma, rr, hs) * g * st;
    y = y + st;
  }
  return v;
}

fn mb_quad_edge(lp: vec2<f32>, a: vec2<f32>, b: vec2<f32>, aa: i32, sc: f32) -> f32 {
  let e = b - a;
  let len = length(e);
  if (len < 1e-6) { return 1.0; }
  let p = lp - a;
  let d = dot(p, vec2<f32>(e.y, -e.x)) / len;
  if (aa == 0) { return select(0.0, 1.0, d <= 0.0); }
  if (d <= 0.0) {
    let s = dot(p, e) / len;
    var dist = -d;
    if (s < 0.0) {
      dist = length(p);
    } else if (s > len) {
      dist = length(lp - b);
    }
    return clamp(0.5 + dist * sc, 0.0, 1.0);
  }
  return clamp(0.5 - d * sc, 0.0, 1.0);
}

fn mb_quad_cover(lp: vec2<f32>, v0: vec2<f32>, v1: vec2<f32>, v2: vec2<f32>, v3: vec2<f32>, mask: i32, sc: f32) -> f32 {
  var c = mb_quad_edge(lp, v0, v1, mask & 1, sc);
  c = min(c, mb_quad_edge(lp, v1, v2, mask & 2, sc));
  c = min(c, mb_quad_edge(lp, v2, v3, mask & 4, sc));
  c = min(c, mb_quad_edge(lp, v3, v0, mask & 8, sc));
  return c;
}

fn notch_cut(d: f32, p: vec2<f32>, r: vec4<f32>, pad: vec4<f32>) -> f32 {
  if (pad.z <= 0.0) { return d; }
  let b = pad.z - length(p - vec2<f32>(r.x + r.z * 0.5, r.y + pad.y));
  let f = max(pad.w, 0.0);
  let uu = max(vec2<f32>(f + d, f + b), vec2<f32>(0.0));
  return min(-f, max(d, b)) + length(uu);
}

fn mb_cbez_dw(q: vec2<f32>, p0: vec2<f32>, p1: vec2<f32>, p2: vec2<f32>, p3: vec2<f32>, n: i32) -> vec2<f32> {
  var a = p0;
  var d2: f32 = 1e20;
  var w: f32 = 0.0;
  let inv_n = 1.0 / f32(n);
  for (var i = 1; i <= 12; i = i + 1) {
    if (i > n) { break; }
    let t = f32(i) * inv_n;
    let m = 1.0 - t;
    let m2 = m * m;
    let t2 = t * t;
    let b = (m2 * m) * p0 + (3.0 * m2 * t) * p1 + (3.0 * m * t2) * p2 + (t2 * t) * p3;
    let pa = q - a;
    let ba = b - a;
    let h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
    let diff = pa - ba * h;
    d2 = min(d2, dot(diff, diff));
    if ((a.y > q.y) != (b.y > q.y)) {
      if (q.x < a.x + (q.y - a.y) * (b.x - a.x) / (b.y - a.y)) { w = 1.0 - w; }
    }
    a = b;
  }
  return vec2<f32>(d2, w);
}

fn sd_bubble_shape(p: vec2<f32>, r: vec4<f32>, rad: vec4<f32>, pad_w: f32) -> f32 {
  if (r.z <= 0.0 || r.w <= 0.0) { return 1e6; }
  if (pad_w > -0.5) {
    let hs0 = r.zw * 0.5;
    return mb_sd_box(p - r.xy - hs0, hs0, mb_corner_of(p - r.xy - hs0, rad), 1e9);
  }
  if (pad_w <= -2.5) {
    let hs0 = r.zw * 0.5;
    let d_box = mb_sd_box(p - r.xy - hs0, hs0, mb_corner_of(p - r.xy - hs0, rad), 1e9);
    let code = -pad_w - 3.0;
    let side = i32(floor(code / 4096.0));
    let raw_off = (code - f32(side) * 4096.0) * 0.5;
    let edge_len = select(r.w, r.z, side < 2);
    let cross_len = select(r.z, r.w, side < 2);
    let r_a = select(select(rad.y, rad.x, side == 2), select(rad.w, rad.x, side == 0), side < 2);
    let r_b = select(select(rad.z, rad.w, side == 2), select(rad.z, rad.y, side == 0), side < 2);
    let min_off = min(edge_len * 0.5, max(abs(r_a), 4.0) + 14.0);
    let max_off = max(edge_len * 0.5, edge_len - max(abs(r_b), 4.0) - 14.0);
    let off = clamp(raw_off, min_off, max_off);
    var q: vec2<f32>;
    if (side == 0) { q = vec2<f32>(p.x - (r.x + off), p.y - r.y); }
    else if (side == 1) { q = vec2<f32>(p.x - (r.x + off), (r.y + r.w) - p.y); }
    else if (side == 2) { q = vec2<f32>(p.y - (r.y + off), p.x - r.x); }
    else { q = vec2<f32>(p.y - (r.y + off), (r.x + r.z) - p.x); }
    let edge_margin = min(off, edge_len - off);
    let base_y = min(min(22.0, cross_len * 0.5), max(2.0, edge_margin - 15.0));
    let apex_y = -7.5;
    let tip_r = 2.5;
    let half_b = base_y - apex_y;
    let uv = vec2<f32>(abs(q.x), q.y);
    let v = uv - vec2<f32>(0.0, apex_y);
    let e = vec2<f32>(half_b, half_b);
    let t = clamp(dot(v, e) / max(dot(e, e), 1e-6), 0.0, 1.0);
    let w1 = v - e * t;
    let w2 = vec2<f32>(max(uv.x - half_b, 0.0), uv.y - base_y);
    let d2 = min(dot(w1, w1), dot(w2, w2));
    let s_in = max((v.x - v.y) * 0.70710678, uv.y - base_y);
    let d_tri = select(sqrt(d2), -sqrt(d2), s_in < 0.0) - tip_r;
    let h_sm = max(4.0 - abs(d_box - d_tri), 0.0) * 0.25;
    return min(d_box, d_tri) - h_sm * h_sm;
  }
  let tail_side = select(-1.0, 1.0, pad_w > -1.5);
  let w = r.z;
  let h = r.w;
  let lp = vec2<f32>(select(r.x + w - p.x, p.x - r.x, tail_side > 0.0), p.y - r.y);
  let tl = select(rad.y, rad.x, tail_side > 0.0);
  let tr = select(rad.x, rad.y, tail_side > 0.0);
  let bl = select(rad.z, rad.w, tail_side > 0.0);
  let hs = vec2<f32>(w * 0.5, h * 0.5);
  let c = lp - hs;
  var r_quad: f32 = 0.0;
  if (c.x < 0.0 && c.y < 0.0) { r_quad = tl; }
  else if (c.x >= 0.0 && c.y < 0.0) { r_quad = tr; }
  else if (c.x < 0.0 && c.y >= 0.0) { r_quad = bl; }
  let d_smooth = mb_sd_box(c, hs, r_quad, 1e9);
  let ts = clamp(min(w, h) / 36.0, 0.55, 1.0);
  let q = (lp - vec2<f32>(w, h)) / ts;
  if (q.x <= -18.0 && d_smooth > 0.0) { return d_smooth; }
  if (q.x <= -36.0 || q.y <= -30.0) { return d_smooth; }
  if (d_smooth <= 0.0 && max(-18.0 - q.x, -11.5 - q.y) * ts >= -d_smooth) { return d_smooth; }
  let r0 = mb_cbez_dw(q, vec2<f32>(0.0, -11.5), vec2<f32>(0.0, -5.6), vec2<f32>(1.7, -2.2), vec2<f32>(4.45, -1.65), 12);
  let r1 = mb_cbez_dw(q, vec2<f32>(4.45, -1.65), vec2<f32>(5.48, -1.48), vec2<f32>(5.45, -0.15), vec2<f32>(4.05, 0.0), 6);
  let r2 = mb_cbez_dw(q, vec2<f32>(4.05, 0.0), vec2<f32>(0.8, 0.0), vec2<f32>(-4.2, -0.8), vec2<f32>(-7.5, -3.5), 10);
  let r3 = mb_cbez_dw(q, vec2<f32>(-7.5, -3.5), vec2<f32>(-10.5, -1.2), vec2<f32>(-13.8, 0.0), vec2<f32>(-18.0, 0.0), 10);
  let ud_t = sqrt(min(min(r0.x, r1.x), min(r2.x, r3.x)));
  if (q.x > -18.0 && q.y > -11.5) {
    let wsum = i32(r0.y + r1.y + r2.y + r3.y + 0.5);
    let in_core = (wsum == 1 || wsum == 3);
    let d_tail = select(ud_t, -ud_t, in_core) * ts;
    return max(d_tail, max(-lp.y, -lp.x));
  }
  if (d_smooth <= 0.0) { return max(d_smooth, -ud_t * ts); }
  if (q.x > 0.0) { return min(d_smooth, ud_t * ts); }
  return d_smooth;
}

fn mb_sd_quad_bezier(pos: vec2<f32>, A: vec2<f32>, B: vec2<f32>, C: vec2<f32>) -> f32 {
  let a = B - A;
  let b = A - 2.0 * B + C;
  let c = a * 2.0;
  let d = A - pos;
  let ac = C - A;
  let bb = dot(b, b);
  let t_lin = clamp(dot(pos - A, ac) / max(dot(ac, ac), 1e-12), 0.0, 1.0);
  if (bb <= 1e-10 * max(dot(a, a), 1e-8)) {
    return length(pos - A - ac * t_lin);
  }
  let vl = d + (c + b * t_lin) * t_lin;
  var bestT = t_lin;
  var res = dot(vl, vl);
  let kk = 1.0 / bb;
  let kx = kk * dot(a, b);
  let ky = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
  let kz = kk * dot(d, a);
  let p = ky - kx * kx;
  let p3 = p * p * p;
  let q = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
  let h = q * q + 4.0 * p3;
  if (h >= 0.0) {
    let sh = sqrt(h);
    let x = (vec2<f32>(sh, -sh) - vec2<f32>(q)) * 0.5;
    let uv = sign(x) * pow(max(abs(x), vec2<f32>(1e-20)), vec2<f32>(1.0 / 3.0));
    let t = clamp(uv.x + uv.y - kx, 0.0, 1.0);
    let v = d + (c + b * t) * t;
    let dd = dot(v, v);
    if (dd < res) { res = dd; bestT = t; }
  } else {
    let z = sqrt(-p);
    let denom = min(p * z * 2.0, -1e-12);
    let ang = acos(clamp(q / denom, -1.0, 1.0)) / 3.0;
    let m = cos(ang);
    let n = sin(ang) * 1.732050808;
    let t0 = clamp((m + m) * z - kx, 0.0, 1.0);
    let t1 = clamp((-n - m) * z - kx, 0.0, 1.0);
    let t2 = clamp((n - m) * z - kx, 0.0, 1.0);
    let v0 = d + (c + b * t0) * t0;
    let v1 = d + (c + b * t1) * t1;
    let v2 = d + (c + b * t2) * t2;
    let d0 = dot(v0, v0);
    let d1 = dot(v1, v1);
    let d2 = dot(v2, v2);
    if (d0 < res) { res = d0; bestT = t0; }
    if (d1 < res) { res = d1; bestT = t1; }
    if (d2 < res) { res = d2; bestT = t2; }
  }
  for (var ni = 0; ni < 2; ni = ni + 1) {
    let vn = d + (c + b * bestT) * bestT;
    let dp = c + 2.0 * b * bestT;
    let fp = dot(dp, dp) + 2.0 * dot(vn, b);
    if (fp > 1e-12) {
      let nt = clamp(bestT - dot(vn, dp) / fp, 0.0, 1.0);
      let nv = d + (c + b * nt) * nt;
      let nd = dot(nv, nv);
      if (nd < res) { res = nd; bestT = nt; } else { break; }
    } else { break; }
  }
  return sqrt(res);
}

fn sd_rr(p: vec2<f32>, r: vec4<f32>, rad: vec4<f32>) -> f32 {
  let hs = r.zw * 0.5;
  let q = p - r.xy - hs;
  return mb_sd_box(q, hs, mb_corner_of(q, rad), 1e9);
}
fn smin_k(a: f32, b: f32, k: f32) -> f32 {
  if (k <= 0.0) { return min(a, b); }
  let h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
fn sd_group(p: vec2<f32>, k: f32) -> f32 {
  var d: f32 = 1e9;
  let un = u.opt_i.x;
  for (var i = 0; i < 8; i = i + 1) {
    if (i >= un) { break; }
    d = smin_k(d, sd_rr(p, u.shape[i], u.rad[i]), k);
  }
  return d;
}
fn mb_contour_int(t: f32, w: f32) -> f32 {
  let uu = clamp(t, 0.0, w);
  return uu - uu * uu / (2.0 * w);
}
fn mb_bevel_F(t: f32, w0: f32, L: f32) -> f32 {
  if (t <= w0) { return t; }
  return w0 + L * (1.0 - exp(-(t - w0) / max(L, 0.0001)));
}
fn mb_bevel_cov(sd_px: f32, sc: f32, w0_pt: f32, L_pt: f32) -> f32 {
  let invS = 1.0 / max(sc, 1.0);
  let s0 = max(sd_px - 0.5, 0.0) * invS;
  let s1 = max(sd_px + 0.5, 0.0) * invS;
  if (s1 <= s0) { return 0.0; }
  return max(sc * (mb_bevel_F(s1, w0_pt, L_pt) - mb_bevel_F(s0, w0_pt, L_pt)), 0.0);
}
fn mb_snell_intersect(s: f32, ior: f32, H_opt: f32) -> f32 {
  let invLen = inverseSqrt(1.0 + s * s);
  let cosI = invLen;
  let sinI = abs(s) * invLen;
  let eta = 1.0 / ior;
  let sinT = sinI * eta;
  let cosT = sqrt(max(1.0 - sinT * sinT, 0.0001));
  let k = eta * cosI - cosT;
  let Tr = k * (s * invLen);
  let Tz = -eta + k * invLen;
  return H_opt * (Tr / max(-Tz, 0.0001));
}
fn mb_droplet_snell(d: f32, rawAmount: f32, halfMinor: f32, role: i32, ior: f32) -> vec2<f32> {
  let hs = clamp(halfMinor / 19.2, 0.72, 1.25);
  let refScale = clamp(rawAmount / 9.0, 0.0, 2.0);
  let medialTaper = 1.0 - smoothstep(0.68 * halfMinor, 0.96 * halfMinor, d);
  var s_lip: f32 = 0.0;
  var s_cap: f32 = 0.0;
  var H_opt: f32 = 0.0;
  if (role == 1) {
    let r_lip = 5.0 * hs;
    let L_lip = 1.15 * hs;
    s_lip = 10.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
    H_opt = 9.4 * hs * refScale;
  } else if (role == 2) {
    let r_lip = 3.8 * hs;
    let L_lip = 0.52 * hs;
    s_lip = 6.3 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
    let uu = max(d - 1.20 * hs, 0.0) / (2.80 * hs);
    s_cap = 1.28 * 1.847264 * uu * uu * exp(-uu) * medialTaper;
    H_opt = 10.6 * hs * refScale;
  } else if (role == 3) {
    let r_lip = 2.15 * hs;
    let L_lip = 0.42 * hs;
    s_lip = 14.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
    let uu = max(d - 1.95 * hs, 0.0) / (1.80 * hs);
    let capCut = 1.0 - smoothstep(7.5 * hs, 10.5 * hs, d);
    s_cap = 1.16 * 1.847264 * uu * uu * exp(-uu) * capCut * medialTaper;
    H_opt = 10.6 * hs * refScale;
  } else if (role == 5) {
    let r_lip = 12.0 * hs;
    let L_lip = 4.6 * hs;
    s_lip = 2.6 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
    H_opt = 5.4 * hs * min(refScale, 1.5);
  } else {
    let r_lip = 4.4 * hs;
    let L_lip = 1.75 * hs;
    s_lip = 1.45 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
    let uu = max(d - 2.6 * hs, 0.0) / (2.4 * hs);
    let capCut = 1.0 - smoothstep(8.5 * hs, 12.0 * hs, d);
    s_cap = 0.55 * 1.847264 * uu * uu * exp(-uu) * capCut * medialTaper;
    H_opt = 3.2 * hs * min(refScale, 1.5);
  }
  return vec2<f32>(mb_snell_intersect(s_lip - s_cap, ior, H_opt), s_lip);
}

fn mb_unpack_pair(pv: f32) -> vec2<f32> {
  let p = floor(pv + 0.5);
  let hi = floor(p / 2048.0);
  return vec2<f32>(hi / 2047.0, (p - hi * 2048.0) / 2047.0);
}
fn mb_prog_bezier(r: f32, cb: vec4<f32>) -> f32 {
  let x = 1.0 - clamp(r, 0.0, 1.0);
  if (x <= 0.0) { return 1.0; }
  if (x >= 1.0) { return 0.0; }
  let ax = 3.0 * cb.x - 3.0 * cb.z + 1.0;
  let bx = 3.0 * cb.z - 6.0 * cb.x;
  let cx = 3.0 * cb.x;
  var lo: f32 = 0.0;
  var hi: f32 = 1.0;
  var t: f32 = x;
  var step_sz: f32 = 1.0;
  for (var i: i32 = 0; i < 24; i = i + 1) {
    let fx = ((ax * t + bx) * t + cx) * t - x;
    if (fx == 0.0) { break; }
    if (fx < 0.0) { lo = t; } else { hi = t; }
    if (hi - lo <= 2e-6) { t = 0.5 * (lo + hi); break; }
    let dx = (3.0 * ax * t + 2.0 * bx) * t + cx;
    if (dx > 1e-6 && abs(2.0 * fx) < step_sz * dx) {
      let dt = fx / dx;
      let nt = t - dt;
      if (nt > lo && nt < hi) {
        if (abs(dt) <= 2e-6 && dx > 0.02) { t = nt; break; }
        step_sz = abs(dt);
        t = nt;
        continue;
      }
    }
    step_sz = 0.5 * (hi - lo);
    t = 0.5 * (lo + hi);
  }
  let u = 1.0 - t;
  let y = 3.0 * u * u * t * cb.y + 3.0 * u * t * t * cb.w + t * t * t;
  return clamp(1.0 - y, 0.0, 1.0);
}

fn mb_cr(x_in: f32) -> f32 {
  let x = abs(x_in);
  if (x >= 2.0) { return 0.0; }
  if (x < 1.0) { return (1.5 * x - 2.5) * x * x + 1.0; }
  return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
}

struct Cr5 {
  u: array<f32, 5>,
  w: array<f32, 5>,
};

fn mb_cr5(tc: f32, inv_sz: f32, s: f32) -> Cr5 {
  let c = floor(tc);
  let f = tc - c;
  let inv_s = 1.0 / s;
  let k0 = mb_cr((-3.0 - f) * inv_s);
  let k1 = mb_cr((-2.0 - f) * inv_s);
  let k2 = mb_cr((-1.0 - f) * inv_s);
  let k3 = mb_cr(( 0.0 - f) * inv_s);
  let k4 = mb_cr(( 1.0 - f) * inv_s);
  let k5 = mb_cr(( 2.0 - f) * inv_s);
  let k6 = mb_cr(( 3.0 - f) * inv_s);
  let k7 = mb_cr(( 4.0 - f) * inv_s);
  let wA = k0 + k1;
  let wC = k3 + k4;
  let wE = k6 + k7;
  let sum = wA + k2 + wC + k5 + wE;
  let norm = select(1.0, 1.0 / sum, sum > 1e-6);
  var out: Cr5;
  out.u[0] = (c - 2.5 + select(0.0, k1 / wA, wA < -1e-6)) * inv_sz;
  out.u[1] = (c - 0.5) * inv_sz;
  out.u[2] = (c + 0.5 + select(0.0, k4 / wC, wC >  1e-6)) * inv_sz;
  out.u[3] = (c + 2.5) * inv_sz;
  out.u[4] = (c + 3.5 + select(0.0, k7 / wE, wE < -1e-6)) * inv_sz;
  out.w[0] = wA * norm;
  out.w[1] = k2 * norm;
  out.w[2] = wC * norm;
  out.w[3] = k5 * norm;
  out.w[4] = wE * norm;
  return out;
}

fn mb_sample_pic(uv: vec2<f32>, dudx: vec2<f32>, dudy: vec2<f32>) -> vec4<f32> {
  let sz = vec2<f32>(textureDimensions(u_img, 0));
  let rate = vec2<f32>(length(dudx * sz), length(dudy * sz));
  if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005) {
    return textureSampleLevel(u_img, s_img, uv, 0.0);
  }
  if (max(rate.x, rate.y) <= 1.005) {
    let pos = uv * sz - vec2<f32>(0.5);
    let tc = floor(pos);
    let f = pos - tc;
    let f2 = f * f;
    let f3 = f2 * f;
    let w0 = -0.5 * f3 + f2 - 0.5 * f;
    let w1 =  1.5 * f3 - 2.5 * f2 + vec2<f32>(1.0);
    let w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
    let w3 =  0.5 * f3 - 0.5 * f2;
    let w12 = w1 + w2;
    let t0 = (tc - vec2<f32>(0.5)) / sz;
    let t12 = (tc + vec2<f32>(0.5) + w2 / w12) / sz;
    let t3 = (tc + vec2<f32>(2.5)) / sz;
    var c =
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t0.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t0.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t12.y), 0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t12.y), 0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t3.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t3.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
    let ca = clamp(c.a, 0.0, 1.0);
    return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
  }
  let rmin = min(rate.x, rate.y);
  let mips = max(u.img_mips, 1);
  let L = select(0, min(i32(max(0.0, ceil(log2(rmin)) - 1.0)), mips - 1), mips > 1 && rmin > 2.0);
  let msz = vec2<f32>(textureDimensions(u_img, L));
  let s = vec2<f32>(length(dudx * msz), length(dudy * msz));
  if (max(s.x, s.y) > 2.05) {
    return textureSampleGrad(u_img, s_img, uv, dudx, dudy);
  }
  let cx = mb_cr5(uv.x * msz.x - 0.5, 1.0 / msz.x, max(s.x, 1.0));
  let cy = mb_cr5(uv.y * msz.y - 0.5, 1.0 / msz.y, max(s.y, 1.0));
  var c = vec4<f32>(0.0);
  let lv = f32(L);
  for (var j = 0; j < 5; j = j + 1) {
    var row = vec4<f32>(0.0);
    for (var i = 0; i < 5; i = i + 1) {
      row = row + textureSampleLevel(u_img, s_img, vec2<f32>(cx.u[i], cy.u[j]), lv) * cx.w[i];
    }
    c = c + row * cy.w[j];
  }
  let ca = clamp(c.a, 0.0, 1.0);
  return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
}

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
  // Compute derivatives in uniform control flow before any discard.
  let d_lp_dx = dpdx(in.v_ramp.xy);
  let d_lp_dy = dpdy(in.v_ramp.xy);
  var ld17: f32 = 0.0;
  var fw17: f32 = 1e-4;
  if (ONE_KIND == 17) {
    let lp17 = in.v_ramp.xy;
    let sz17 = max(in.v_packed.zw, vec2<f32>(1e-6));
    let lhs17 = sz17 * 0.5;
    let lq17 = lp17 - lhs17;
    let r4_17 = select(vec4<f32>(in.v_packed.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
    let kband17 = select(1e9, in.v_pad.z, in.v_pad.z > 0.0);
    ld17 = mb_sd_box(lq17, lhs17, mb_corner_of(lq17, r4_17), kband17);
    fw17 = max(length(vec2<f32>(dpdx(ld17), dpdy(ld17))), 1e-4);
  }

  var v_p = in.v_packed;
  let fade_mask = select(floor(in.v_packed.y / 32.0), 0.0, SHORT_CLIP);
  if (!SHORT_CLIP) {
    v_p.y = v_p.y - fade_mask * 32.0;
  }

  let at_p = in.pos.xy / u.scale + u.origin;
  let axis_aligned = all(in.v_rot.xy == vec2<f32>(0.0));
  let screen_px = in.pos.xy + u.origin * u.scale;
  let local_px = screen_px - in.v_rot.zw;
  let size_px = in.v_rect.zw * u.scale;
  var p = at_p;
  var cp = at_p;
  var dpdx_p = vec2<f32>(1.0 / u.scale, 0.0);
  var dpdy_p = vec2<f32>(0.0, 1.0 / u.scale);
  if (!SHORT_CLIP) {
    let rl = dot(in.v_rot.xy, in.v_rot.xy);
    if (rl > 0.5) {
      let cs = select(in.v_rot.xy, in.v_rot.xy * 0.5, rl > 2.0);
      let d = at_p - in.v_rot.zw;
      p = in.v_rot.zw + vec2<f32>(cs.x * d.x + cs.y * d.y, -cs.y * d.x + cs.x * d.y);
      cp = select(p, at_p, rl > 2.0);
      dpdx_p = vec2<f32>(cs.x, -cs.y) / u.scale;
      dpdy_p = vec2<f32>(cs.y, cs.x) / u.scale;
    }
  }

  // Where cp is the pixel itself: in pixels against the clips' edges quantized (mb_qpx), so a pixel moved whole pixels
  // with them is cut and covered the same.
  let rl_c = dot(in.v_rot.xy, in.v_rot.xy);
  let px_clip = SHORT_CLIP || rl_c <= 0.5 || rl_c > 2.0;
  if (px_clip) {
    let cq = mb_qpx4(in.v_clip, u.scale);
    if (screen_px.x < cq.x || screen_px.y < cq.y || screen_px.x > cq.z || screen_px.y > cq.w) {
      discard;
    }
  } else if (cp.x < in.v_clip.x || cp.y < in.v_clip.y || cp.x > in.v_clip.z || cp.y > in.v_clip.w) {
    discard;
  }
  var cover: f32 = 1.0;
  if (!SHORT_CLIP) {
    let sm0 = unpack2x16snorm(in.v_rs_ors.x);
    let sm1 = unpack2x16snorm(in.v_rs_ors.y);
    let sm2 = unpack2x16snorm(in.v_rs_ors.z);
    let sm3 = unpack2x16snorm(in.v_rs_ors.w);
    let v_rs = vec4<f32>(sm0.x, sm1.x, sm2.x, sm3.x);
    let v_ors = vec4<f32>(sm0.y, sm1.y, sm2.y, sm3.y);
    if (max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0) {
      cover = select(clip_cover(cp, in.v_rclip, in.v_rc, v_rs, u.scale), clip_cover_px(screen_px, mb_qpx4(in.v_rclip, u.scale), in.v_rc, v_rs, u.scale), px_clip);
      if (cover <= 0.0) { discard; }
    }
    let orc_pos = max(max(in.v_orc.x, in.v_orc.y), max(in.v_orc.z, in.v_orc.w)) > 0.0;
    let orc_neg = !orc_pos && (min(min(in.v_orc.x, in.v_orc.y), min(in.v_orc.z, in.v_orc.w)) < 0.0);
    if ((ONE_KIND < 0 || ONE_KIND == 4) && orc_neg && v_ors.x < 0.0 && v_ors.x > -0.5) {
      let oq = mb_qpx4(in.v_oclip, u.scale);
      let from_c = select(cp - 0.5 * (in.v_oclip.xy + in.v_oclip.zw), (screen_px - 0.5 * (oq.xy + oq.zw)) / u.scale, px_clip);
      let core_r = -in.v_orc.x;
      let band_w = max(core_r * (-v_ors.x), 1.0 / u.scale);
      let t = clamp((length(from_c) - core_r) / band_w, 0.0, 1.0);
      var cov = t * t * (3.0 - 2.0 * t);
      if (t > 0.0 && t < 1.0) {
        let px = at_p * u.scale;
        let guard = min(2.0 * min(cov, 1.0 - cov), 2.0 / 255.0);
        cov = cov + mb_dither(px + floor(px.yx * 0.5)) * guard;
      }
      cover = cover * cov;
      if (cover <= 0.0) { discard; }
    } else if (orc_pos || orc_neg) {
      let oc = select(clip_cover(cp, in.v_oclip, select(-in.v_orc, in.v_orc, orc_pos), v_ors, u.scale),
          clip_cover_px(screen_px, mb_qpx4(in.v_oclip, u.scale), select(-in.v_orc, in.v_orc, orc_pos), v_ors, u.scale), px_clip);
      cover = cover * select(1.0 - oc, oc, orc_pos);
      if (cover <= 0.0) { discard; }
    }
  }

  let is_single_liquid = (ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21);
  let kind = select(select(i32(floor(v_p.y + 0.5)), ONE_KIND, ONE_KIND >= 0), 6, is_single_liquid);
  let prog_glass = (!SHORT_CLIP && kind == 5 && in.v_pad.z < -0.5);
  var fade_r: f32 = 1.0;
  if (!SHORT_CLIP && kind != 17) {
    var ramp = clamp(in.v_ramp, vec4<f32>(0.0), vec4<f32>(1.0));
    let fm = i32(fade_mask);
    let eased = vec4<bool>((fm & 1) != 0, (fm & 2) != 0, (fm & 4) != 0, (fm & 8) != 0);
    var in_smooth = false;
    if (!prog_glass && any(eased)) {
      in_smooth = any(select(vec4<f32>(1.0), ramp, eased) < vec4<f32>(1.0));
      let rq = vec4<f32>(1.0) - ramp;
      ramp = select(ramp, vec4<f32>(1.0) - rq * rq * rq * (vec4<f32>(4.0) - 3.0 * rq), eased);
    }
    fade_r = ramp.x * ramp.y * ramp.z * ramp.w;
    if (fade_r <= 0.0) { discard; }
    let dk = i32(floor(v_p.y + 0.5));
    if (in_smooth && (dk == 0 || dk == 4)) {
      let px = at_p * u.scale;
      let guard = min(2.0 * min(fade_r, 1.0 - fade_r), 2.0 / 255.0);
      fade_r = fade_r + mb_dither(px + floor(px.yx * 0.5)) * guard;
    }
    if (!prog_glass) {
      cover = cover * fade_r;
      if (cover <= 0.0) { discard; }
    }
  }

  let col = in.v_color;
  var o = vec4<f32>(0.0);

  if (kind == 9) {
    let hh = in.v_rect.zw * 0.5;
    let hq = p - in.v_rect.xy - hh;
    let a = clamp(0.5 - mb_sd_box(hq, hh, mb_corner_of(hq, in.v_rr), 1.0 + 2.0 / u.scale) * u.scale, 0.0, 1.0);
    if (a <= 0.0) { discard; }
    o = vec4<f32>(0.0, 0.0, 0.0, a * col.a);
    return o * cover;
  }

  if (kind == 18) {
    let lp = p - in.v_rect.xy;
    let a = mb_quad_cover(lp, in.v_c2.xy * in.v_rect.zw, in.v_c2.zw * in.v_rect.zw, in.v_rr.xy * in.v_rect.zw, in.v_rr.zw * in.v_rect.zw, i32(floor(v_p.x + 0.5)), u.scale);
    o = vec4<f32>(col.rgb, 1.0) * (col.a * a);
    return o * cover;
  }

  if (kind == 10) {
    let lp = p - in.v_rect.xy;
    var d: f32 = 0.0;
    if (v_p.z > 1.5) {
      let q0 = lp - in.v_rr.xy;
      let q = vec2<f32>(abs(-q0.x * in.v_c2.y + q0.y * in.v_c2.x), q0.x * in.v_c2.x + q0.y * in.v_c2.y);
      let sc = in.v_c2.zw;
      let ra = in.v_rr.z;
      let cap = (sc.x <= 0.0 && sc.y > 0.0) || (sc.y * q.x > sc.x * q.y);
      d = select(abs(length(q) - ra), length(q - sc * ra), cap) - v_p.x;
    } else if (v_p.z > 0.5) {
      let s = max(max(in.v_rect.z, in.v_rect.w), 1.0);
      let sz = in.v_rect.zw / s;
      d = mb_sd_quad_bezier(lp / s, in.v_c2.xy * sz, in.v_rr.xy * sz, in.v_c2.zw * sz) * s - v_p.x;
    } else {
      let a = in.v_c2.xy * in.v_rect.zw;
      let c = in.v_c2.zw * in.v_rect.zw;
      let ab = c - a;
      let h = clamp(dot(lp - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      d = length(lp - a - ab * h) - v_p.x;
    }
    o = vec4<f32>(col.rgb, 1.0) * (col.a * clamp(0.5 - d * u.scale, 0.0, 1.0));
    return o * cover;
  }

  if (kind == 1 || kind == 3 || kind == 7 || kind == 11) {
    let off = abs(in.v_rect.zw * u.scale - in.v_c2.zw);
    let r0 = in.v_rect.xy * u.scale;
    let r0i = floor(r0 + vec2<f32>(0.5));
    let exact = (v_p.x == 0.0) && (max(off.x, off.y) <= 0.05) && (max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05);
    let local_glyph = u.opt_f.y > 0.0 && axis_aligned && (kind == 1 || kind == 3);
    let tex = select(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, local_glyph) * in.v_c2.zw,
        floor(select(p * u.scale, screen_px, local_glyph) - r0i) + vec2<f32>(0.5), exact);
    let atlas_sz = vec2<f32>(textureDimensions(u_atlas));
    let layer = max(floor(in.v_c2.y / atlas_sz.y), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * atlas_sz.y);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / atlas_sz;
    let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
    if (kind == 1 && i32(floor(v_p.y + 0.5)) == 1 && v_p.w > 0.5) {
      let gt = clamp(select((p.x - in.v_rect.x) / max(in.v_rect.z, 1e-6), local_px.x / max(size_px.x, 1e-6), local_glyph), 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      o = mix(c0, c1, gt) * t.a;
      return o * cover;
    }
    if ((kind == 11 || i32(floor(v_p.y + 0.5)) == 11) && in.v_pad.w == 0.0 && (in.v_pad.y != 0.0 || in.v_pad.z != 0.0)) {
      let guv = (p - in.v_rect.xy) / max(in.v_rect.zw, vec2<f32>(1e-6));
      let gt = clamp(in.v_pad.x + guv.x * in.v_pad.y + guv.y * in.v_pad.z, 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      var gf = mix(c0, c1, gt);
      let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
      o = vec4<f32>(gfrgb, gf.a) * t.a;
      return o * cover;
    }
    var tc = t;
    if (kind == 3 && (i32(u.opt_f.z + 0.5) & 1) != 0) {
      tc = mb_srgb_premul_to_p3(tc);
    }
    if (kind == 3 && v_p.w > 0.0) {
      tc = vec4<f32>(mix(tc.rgb, vec3<f32>(dot(tc.rgb, mb_luma_weights(u.opt_f.z))), v_p.w), tc.a);
    }
    o = select(tc * col.a, vec4<f32>(col.rgb, 1.0) * (t.a * col.a), kind == 1 || kind == 7 || kind == 11);
    return o * cover;
  }

  if (kind == 6) {
    let has_single_liquid = (ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21);
    let has_merged_liquid = (ONE_KIND < 0 || ONE_KIND == 6);
    let has_droplet = (ONE_KIND < 0 || ONE_KIND == 13 || ONE_KIND == 21);
    let has_bubble = (ONE_KIND < 0 || ONE_KIND == 13);
    let has_reg_liquid = (ONE_KIND != 21);
    let has_clear_liquid = (ONE_KIND != 20);
    let k = in.v_pad.w;
    let s_rr = select(vec4<f32>(v_p.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
    var d6: f32 = 0.0;
    var halfMinor: f32 = 1e9;
    var extSpineVec = vec2<f32>(0.0, 0.0);
    var analytic_grad = false;
    var a_normal = vec2<f32>(0.0, 0.0);
    if (has_single_liquid || !has_merged_liquid || k <= 0.0) {
      let hs6 = in.v_rect.zw * 0.5;
      halfMinor = min(hs6.x, hs6.y);
      let ct = in.v_rect.xy + hs6;
      let ch = max(hs6 - vec2<f32>(halfMinor, halfMinor), vec2<f32>(0.0, 0.0));
      extSpineVec = p - clamp(p, ct - ch, ct + ch);
      if ((!has_bubble || in.v_pad.w >= -0.5) && in.v_rect.z > 0.0 && in.v_rect.w > 0.0) {
        let rmax = min(max(max(s_rr.x, s_rr.y), max(s_rr.z, s_rr.w)), halfMinor);
        let reach = select(min(rmax * 1.75, halfMinor * 1.4), rmax * 1.25, rmax <= 0.8 * halfMinor) + 0.51;
        let rel = p - ct;
        let ap = abs(rel);
        let dx = ap.x - hs6.x;
        let dy = ap.y - hs6.y;
        if (ap.x <= hs6.x - reach && dy >= dx + 0.51 && ap.y >= 0.51) {
          d6 = dy;
          a_normal = vec2<f32>(0.0, select(-1.0, 1.0, rel.y >= 0.0));
          analytic_grad = true;
        } else if (ap.y <= hs6.y - reach && dx >= dy + 0.51 && ap.x >= 0.51) {
          d6 = dx;
          a_normal = vec2<f32>(select(-1.0, 1.0, rel.x >= 0.0), 0.0);
          analytic_grad = true;
        } else if (ap.x <= hs6.x - reach && ap.y <= hs6.y - reach) {
          d6 = max(dx, dy);
        } else if (has_bubble) {
          d6 = sd_bubble_shape(p, in.v_rect, s_rr, in.v_pad.w);
        } else {
          d6 = sd_rr(p, in.v_rect, s_rr);
        }
      } else if (has_bubble) {
        d6 = sd_bubble_shape(p, in.v_rect, s_rr, in.v_pad.w);
      } else {
        d6 = sd_rr(p, in.v_rect, s_rr);
      }
    } else {
      d6 = 1e9;
      let un = u.opt_i.x;
      for (var i = 0; i < 8; i = i + 1) {
        if (i >= un) { break; }
        let di = sd_rr(p, u.shape[i], u.rad[i]);
        let hsi = u.shape[i].zw * 0.5;
        let hi = min(hsi.x, hsi.y);
        let cti = u.shape[i].xy + hsi;
        let chi = max(hsi - vec2<f32>(hi, hi), vec2<f32>(0.0, 0.0));
        let vi = p - clamp(p, cti - chi, cti + chi);
        if (i == 0) {
          d6 = di; halfMinor = hi; extSpineVec = vi;
        } else {
          let hh = max(k - abs(d6 - di), 0.0) / k;
          let w = select(1.0 - 0.5 * hh, 0.5 * hh, d6 < di);
          d6 = min(d6, di) - hh * hh * k * 0.25;
          halfMinor = mix(halfMinor, hi, w);
          extSpineVec = mix(extSpineVec, vi, w);
        }
      }
    }
    halfMinor = max(halfMinor, 1.0);
    let sd_px = -d6 * u.scale;
    let materialAlpha = clamp(sd_px + 0.5, 0.0, 1.0);
    let edgeW = max(0.90 * u.scale, 2.6);
    let outward = -sd_px;
    let ext_cov = select(0.0, mb_contour_int(max(outward + 0.5, 0.0), edgeW) - mb_contour_int(max(outward - 0.5, 0.0), edgeW), outward > -0.5);
    if (materialAlpha < 0.01 && ext_cov < 0.01) { discard; }
    let regMix = select(smoothstep(0.105, 0.305, col.a), 0.0, !has_reg_liquid);
    let is_clear = has_clear_liquid && (regMix <= 0.0);
    let is_adaptive = has_reg_liquid && (!is_clear && in.v_c2.z < -0.5);
    let spot_raw = select(in.v_c2.z, -in.v_c2.z - 1.0, in.v_c2.z < -0.5);
    let is_dark = has_reg_liquid && (!is_clear && luma(col.rgb) < 0.35);
    let clearVeil = select(0.0, smoothstep(0.005, 0.102, col.a), is_clear);
    let droplet = select(0.0, 1.0 - clearVeil, has_droplet && is_clear);
    let is_drop = has_droplet && (droplet > 0.001) && (has_single_liquid || !has_merged_liquid || k <= 0.0);
    let inward = max(-d6, 0.0);
    let convexDome = (in.v_c2.y < 0.0);
    let rawBevel = abs(in.v_c2.y);
    let rawAmount = max(in.v_pad.y, 0.0);
    let colChroma = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
    let solidFade = 1.0 - smoothstep(0.88, 0.99, col.a);
    let lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
    let clearBevel = min(rawBevel * lensScale, halfMinor * 0.72);
    let clearAmount = min(rawAmount * lensScale, halfMinor * 0.58);
    let regBevel = min(rawBevel * 0.90, 0.58 * halfMinor);
    let regAmount = min(rawAmount * 0.96, 0.88 * halfMinor);
    let bevel = mix(clearBevel, regBevel, regMix);
    let amount = mix(clearAmount, regAmount, regMix);
    var surfaceNormal = vec2<f32>(0.0, 0.0);
    var shortening: f32 = 0.0;
    var disp = vec2<f32>(0.0, 0.0);
    let need_grad = (inward < max(bevel, 23.0)) || (ext_cov > 0.0) || is_drop;
    if (need_grad) {
      if (analytic_grad) {
        surfaceNormal = a_normal;
        shortening = 1.0;
      } else {
        let e = 0.5;
        var grad: vec2<f32>;
        if (has_single_liquid || !has_merged_liquid || k <= 0.0) {
          if (has_bubble) {
            grad = vec2<f32>(
              sd_bubble_shape(p + vec2<f32>(e, 0.0), in.v_rect, s_rr, in.v_pad.w) - sd_bubble_shape(p - vec2<f32>(e, 0.0), in.v_rect, s_rr, in.v_pad.w),
              sd_bubble_shape(p + vec2<f32>(0.0, e), in.v_rect, s_rr, in.v_pad.w) - sd_bubble_shape(p - vec2<f32>(0.0, e), in.v_rect, s_rr, in.v_pad.w)
            ) / (2.0 * e);
          } else {
            grad = vec2<f32>(
              sd_rr(p + vec2<f32>(e, 0.0), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(e, 0.0), in.v_rect, s_rr),
              sd_rr(p + vec2<f32>(0.0, e), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(0.0, e), in.v_rect, s_rr)
            ) / (2.0 * e);
          }
        } else {
          grad = vec2<f32>(
            sd_group(p + vec2<f32>(e, 0.0), k) - sd_group(p - vec2<f32>(e, 0.0), k),
            sd_group(p + vec2<f32>(0.0, e), k) - sd_group(p - vec2<f32>(0.0, e), k)
          ) / (2.0 * e);
        }
        let gradLen = length(grad);
        surfaceNormal = select(vec2<f32>(0.0, 0.0), grad / gradLen, gradLen > 0.0001);
        shortening = sqrt(clamp(gradLen, 0.0, 1.0));
      }
      if (!convexDome && inward < bevel && bevel > 0.001 && amount > 0.0) {
        let bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
        let clearVeilR = smoothstep(0.005, 0.102, col.a) * (1.0 - smoothstep(0.001, 0.008, abs(v_p.w))) * (1.0 - regMix);
        let clearBevelX = pow(bevelX, mix(1.0, 0.78, clearVeilR));
        let clearAmt = amount * mix(1.0, 2.20, clearVeilR);
        let clearMag = clearAmt * (1.0 - sqrt(max(1.0 - clearBevelX * clearBevelX, 0.0))) * shortening;
        let regMag = amount * (1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0))) * shortening;
        let mag = mix(clearMag, regMag, regMix);
        disp = surfaceNormal * (-mag);
      }
    }
    if (convexDome && rawAmount > 0.0) {
      let domeR = max(halfMinor, 1.0);
      let sl = length(extSpineVec);
      let rFrac = clamp(sl / domeR, 0.0, 1.0);
      let domeDir = select(vec2<f32>(0.0, 0.0), extSpineVec / sl, sl > 0.0001);
      disp = domeDir * min(rawAmount, domeR * 0.70) * (0.35 * rFrac + 0.65 * rFrac * rFrac);
    }
    let dropRole = select(0, i32(floor((-v_p.w + 4.0) / 16.0)), v_p.w <= -8.0);
    let rawZoomDelta = select(select(0.0, -v_p.w, v_p.w < 0.0), (-v_p.w) - f32(dropRole) * 16.0, v_p.w <= -8.0);
    let lensZoom = clamp(1.0 + rawZoomDelta, 1.0, 3.0);
    var sampleBase = p;
    if (lensZoom > 1.0001) {
      let zoomC = select((u.gb.xy + u.gb.zw) * 0.5, in.v_rect.xy + in.v_rect.zw * 0.5, is_single_liquid || k <= 0.0);
      let zoomMask = select(1.0, smoothstep(0.22, 0.52, inward / halfMinor), dropRole == 4);
      let invZoom = mix(1.0, 1.0 / lensZoom, zoomMask);
      sampleBase = zoomC + (p - zoomC) * invZoom;
    }
    let isRoleSlid = (dropRole == 1);
    let isRoleSw = (dropRole == 2);
    let isRoleSeg = (dropRole == 3);
    let isRoleTab = (dropRole == 4);
    let isRoleLoupe = (dropRole == 5);
    let isModernDrop = is_drop && (dropRole >= 1) && (dropRole <= 5);
    var snellSLip: f32 = 0.0;
    var snellDmag: f32 = 0.0;
    var dropHairline: f32 = 0.0;
    var pressAmt: f32 = 0.0;
    var menAA: f32 = 0.0;
    var tabRimS: f32 = 0.0;
    if (is_drop) {
      pressAmt = clamp(in.v_c2.x, 0.0, 1.0);
      dropHairline = (1.0 - smoothstep(0.18, 0.62, inward)) * pressAmt;
      if (isModernDrop) {
        let sn = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, 1.52);
        snellSLip = sn.y;
        snellDmag = clamp(sn.x * shortening, -halfMinor, halfMinor);
        let dropDisp = surfaceNormal * snellDmag;
        if (isRoleSlid && snellSLip > 0.6 && pressAmt > 0.001) {
          menAA = 0.35 * smoothstep(0.6, 2.0, snellSLip) * pressAmt * droplet;
        }
        disp = mix(disp, dropDisp, droplet);
      } else {
        let bevelX = select(0.0, 1.0 - clamp(inward / bevel, 0.0, 1.0), bevel > 0.001);
        let paraxialDisp = -surfaceNormal * (bevelX * bevelX * 3.6 * pressAmt);
        var dropDisp = mix(paraxialDisp, surfaceNormal * 0.85, dropHairline);
        let dLen = length(dropDisp);
        if (dLen > halfMinor) { dropDisp = dropDisp * (halfMinor / dLen); }
        disp = mix(disp, dropDisp, droplet);
      }
    }
    var refractColor: vec3<f32>;
    if (isModernDrop) {
      let rimS = select(0.0, clamp((abs(in.v_pad.z) - 0.04) / 0.12, 0.0, 1.0) * droplet, isRoleTab);
      tabRimS = rimS;
      let rimW = select(0.0, 1.0 - smoothstep(-0.25, 0.25, d6), rimS > 0.0 && pressAmt > 0.001 && d6 < 0.25);
      if (rimW > 0.0) {
        let rimHs = halfMinor / 36.6;
        let rimD = inward / max(rimHs, 0.001);
        let rimLo = select(u.gb.xy, in.v_rect.xy, is_single_liquid || k <= 0.0);
        let rimHi = select(u.gb.zw, in.v_rect.xy + in.v_rect.zw, is_single_liquid || k <= 0.0);
        let rimOut = p - (rimLo + rimHi) * 0.5;
        let rimOutL = length(rimOut);
        let rimNv = select(surfaceNormal, normalize(mix(surfaceNormal, rimOut / rimOutL, 0.3)), rimOutL > 0.001);
        let rimT = vec2<f32>(rimNv.y, -rimNv.x);
        let uRim = clamp(rimD / 17.5, 0.0, 1.0);
        let magBell = select(0.0, 39.0 * pow(uRim, 1.30) * pow(1.0 - uRim, 1.60), uRim > 0.0 && uRim < 1.0);
        let rimDisp = rimNv * (magBell * rimHs * pressAmt);
        let rimM = clamp(0.115 * rimD - 0.08, 0.0, 1.0);
        let rimQ0 = p + rimDisp;
        let rimMid = backdrop(mix(sampleBase + disp, rimQ0, rimS));
        refractColor = rimMid;
        if (rimM < 1.0) {
          let sideScale = 0.20 + 0.80 * rimNv.y * rimNv.y;
          let wR0 = 0.085; let wG0 = 0.380; let wB0 = 0.085;
          var rimAcc = rimMid * vec3<f32>(wR0, wG0, wB0);
          var sumR = wR0; var sumG = wG0; var sumB = wB0;
          for (var rk = 1; rk <= 6; rk = rk + 1) {
            let uu = f32(rk) / 6.0;
            let wO = 0.05 + 0.36 * uu;
            let wG = max(0.0, 0.24 * (1.0 - uu / 0.72));
            let tOff = uu * 4.9 * sideScale * rimHs * pressAmt;
            let nOff = uu * 0.42 * sideScale * rimHs * pressAmt;
            let qA = p + rimDisp + rimNv * nOff + rimT * tOff;
            let qB = p + rimDisp - rimNv * nOff - rimT * tOff;
            let cA = backdrop(mix(sampleBase + disp, qA, rimS));
            let cB = backdrop(mix(sampleBase + disp, qB, rimS));
            rimAcc = rimAcc + vec3<f32>(cA.r * wO, (cA.g + cB.g) * wG, cB.b * wO);
            sumR = sumR + wO; sumG = sumG + 2.0 * wG; sumB = sumB + wO;
          }
          rimAcc = rimAcc / vec3<f32>(sumR, sumG, sumB);
          refractColor = mix(rimAcc, rimMid, rimM);
        }
        if (rimW < 1.0) { refractColor = mix(backdrop(sampleBase + disp), refractColor, rimW); }
      } else if (abs(in.v_pad.z) > 0.001 && snellSLip > select(0.15, 0.05, isRoleLoupe) && pressAmt > 0.001) {
        let iorR = select(1.47, 1.38, isRoleLoupe);
        let iorB = select(1.58, 1.70, isRoleLoupe);
        let dispR = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorR).x * shortening;
        let dispB = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorB).x * shortening;
        let caW = select(smoothstep(0.15, 1.20, snellSLip), smoothstep(0.05, 0.40, snellSLip), isRoleLoupe) * clamp(abs(in.v_pad.z) / 0.04, 0.0, 1.0) * droplet;
        let dR = clamp(mix(snellDmag, dispR, caW), -halfMinor, halfMinor);
        let dB = clamp(mix(snellDmag, dispB, caW), -halfMinor, halfMinor);
        let dispR2 = mix(disp, surfaceNormal * dR, droplet);
        let dispB2 = mix(disp, surfaceNormal * dB, droplet);
        refractColor = vec3<f32>(backdrop(sampleBase + dispR2).r, backdrop(sampleBase + disp).g, backdrop(sampleBase + dispB2).b);
      } else {
        refractColor = backdrop(sampleBase + disp);
      }
    } else if (inward >= bevel || abs(in.v_pad.z) * (1.0 - regMix) * amount * u.scale <= 0.25) {
      refractColor = backdrop(sampleBase + disp);
    } else {
      let ds = in.v_pad.z * 0.5 * (1.0 - regMix);
      refractColor = vec3<f32>(backdrop(sampleBase + disp * (1.0 + ds)).r, backdrop(sampleBase + disp).g, backdrop(sampleBase + disp * (1.0 - ds)).b);
    }
    if (menAA > 0.01) {
      let aaOff = select(0.35, 0.25, isModernDrop);
      let nOff = surfaceNormal * aaOff;
      let tOff = vec2<f32>(-surfaceNormal.y, surfaceNormal.x) * aaOff;
      let mc = sampleBase + disp;
      let menAvg = (backdrop(mc + nOff + tOff) + backdrop(mc + nOff - tOff) + backdrop(mc - nOff + tOff) + backdrop(mc - nOff - tOff)) * 0.25;
      refractColor = mix(refractColor, menAvg, menAA);
    }
    let bgA = select(1.0, clamp(backdrop4(sampleBase + disp).a, 0.0, 1.0), u.opt_f.x > 0.5);
    var emission = vec3<f32>(0.0);
    var transmittance: f32 = 1.0;
    var lift: f32 = 0.0;
    var chromaGain: f32 = 1.0;
    var contourStr: f32 = 0.0;
    var contourDirAmt: f32 = 0.77;
    var bevelShadowStr: f32 = 0.0;
    var glintLum: f32 = 1.35;
    var glintFaceGain: f32 = 0.25;
    var glintVib: f32 = 1.5;
    var fogT: f32 = 0.0;
    var darkAdGlareW: f32 = 0.0;
    var darkMixSaved: f32 = 0.0;
    var brightTSaved: f32 = 0.0;
    var regExtra: f32 = 0.0;
    if (is_clear) {
      emission = vec3<f32>(1.0, 1.0, 1.0) * (0.1255 * clearVeil);
      transmittance = mix(1.0, 0.95, clearVeil);
      lift = 0.0;
      chromaGain = mix(1.08, 1.06, clearVeil);
      contourStr = 0.0;
      contourDirAmt = mix(0.32, 0.77, clearVeil);
      bevelShadowStr = 0.0;
      glintLum = mix(1.85, 1.35, clearVeil);
      glintFaceGain = mix(0.14, 0.25, clearVeil);
      glintVib = mix(2.4, 1.5, clearVeil);
    } else if (is_adaptive) {
      let is_inverting = (v_p.z < 0.0);
      var val = in.v_pad.x;
      let ad_slotted = (v_p.y > 6.1);
      if (u.opt_f.x > 0.5) { val = val * bgA; }
      let baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
      if (is_dark) {
        let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        let denseT = val * solidFade;
        fogT = denseT * 0.65;
        brightTSaved = 0.0;
        regExtra = extra;
        let darkPow = pow(extra, 1.00);
        let darkCPow = pow(extra, 1.05);
        let darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
        let darkEm = mix(vec3<f32>((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
        let darkTrans = mix(0.59, 0.0, darkPow);
        let darkLift = mix(0.55, 0.0, extra);
        let darkChroma = mix(1.05, 0.0, darkCPow);
        emission = darkEm;
        transmittance = mix(darkTrans, min(darkTrans, 0.24), denseT);
        lift = mix(darkLift, 0.10, denseT);
        chromaGain = mix(darkChroma, 0.55, denseT);
        darkAdGlareW = (1.0 - extra);
        contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      } else if (is_inverting && ad_slotted) {
        let darkMix = val * solidFade;
        fogT = 0.0;
        darkMixSaved = darkMix;
        let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        let lightPow = pow(extra, 1.35);
        let lightBaseDens = mix(0.525, 1.0, lightPow);
        let darkExtra = extra;
        regExtra = mix(extra, darkExtra, darkMix);
        let darkPow = pow(darkExtra, 1.00);
        let darkCPow = pow(darkExtra, 1.05);
        let darkBump = 3.5 * smoothstep(0.0, 0.16, darkExtra) * (1.0 - smoothstep(0.22, 0.38, darkExtra));
        let lightEm = mix(vec3<f32>(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightBaseDens;
        let darkEm = mix(vec3<f32>((34.0 + darkBump) / 255.0), vec3<f32>(32.0 / 255.0), pow(darkExtra, 1.5));
        let lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
        emission = mix(lightEm, darkEm, darkMix);
        transmittance = mix(1.0 - lightBaseDens, mix(0.59, 0.0, darkPow), darkMix);
        lift = mix(lightLift, mix(0.55, 0.0, darkExtra), darkMix);
        chromaGain = mix(mix(1.00, 0.0, lightPow), mix(1.05, 0.0, darkCPow), darkMix);
        contourStr = mix(0.43, 0.88, darkMix);
        contourDirAmt = mix(0.77, 1.0, darkMix);
        bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      } else {
        let denseT = val * solidFade;
        fogT = denseT * 0.60;
        darkMixSaved = 0.0;
        let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        regExtra = extra;
        let lightPow = pow(extra, 1.35);
        let lightBaseDens = mix(0.525, 1.0, lightPow);
        let lightDens = mix(lightBaseDens, max(lightBaseDens, 0.74), denseT);
        let lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
        emission = mix(vec3<f32>(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
        transmittance = 1.0 - lightDens;
        lift = lightLift * (1.0 - 0.5 * denseT);
        chromaGain = mix(mix(1.00, 0.0, lightPow), 0.55, denseT);
        contourStr = 0.43; contourDirAmt = 0.77; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      }
    } else if (is_dark) {
      let darkDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
      let extra = clamp((darkDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      regExtra = extra;
      let darkPow = pow(extra, 1.00);
      let darkCPow = pow(extra, 1.05);
      let darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
      emission = mix(vec3<f32>((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
      transmittance = mix(0.59, 0.0, darkPow);
      lift = mix(0.55, 0.0, extra);
      chromaGain = mix(1.05, 0.0, darkCPow);
      contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
      glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
    } else {
      let baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
      let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      regExtra = extra;
      let lightPow = pow(extra, 1.35);
      let lightDens = mix(0.525, 1.0, lightPow);
      emission = mix(vec3<f32>(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
      transmittance = 1.0 - lightDens;
      lift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
      chromaGain = mix(1.00, 0.0, lightPow);
      contourStr = 0.43; contourDirAmt = 0.77; bevelShadowStr = 0.036;
      glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
    }
    if (regMix > 0.001 && fogT > 0.001) {
      let fc = sampleBase + disp;
      let rD = mix(3.2, 4.2, fogT);
      let s1 = backdrop(fc + vec2<f32>( rD,  rD));
      let s2 = backdrop(fc + vec2<f32>(-rD,  rD));
      let s3 = backdrop(fc + vec2<f32>( rD, -rD));
      let s4 = backdrop(fc + vec2<f32>(-rD, -rD));
      let lowC = (refractColor * 2.0 + s1 + s2 + s3 + s4) * (1.0 / 6.0);
      let interior = select(1.0, smoothstep(0.30 * bevel, 0.85 * bevel, inward), bevel > 0.001);
      let dampW = interior * (fogT * 0.72) * regMix;
      refractColor = mix(refractColor, lowC, dampW);
    }
    if (regMix > 0.0 && regMix < 1.0) {
      emission = mix(vec3<f32>(0.1255, 0.1255, 0.1255), emission, regMix);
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
    let rawRefractColor = refractColor;
    var extRimEnv = refractColor;
    var extRimValid: f32 = 0.0;
    var extBlurT: f32 = 0.0;
    let extDensFade = 1.0 - smoothstep(0.35, 0.85, regExtra);
    let extRadLen = length(extSpineVec);
    let extRadDir = select(vec2<f32>(0.0, 1.0), extSpineVec / extRadLen, extRadLen > 0.001);
    if (regMix > 0.001 && solidFade > 0.001 && extDensFade > 0.001 && colChroma < 0.16 && inward < 76.0) {
      let extBlur = max(v_p.w, 0.0);
      let extRefrSigned = min(in.v_pad.y, in.v_pad.y * (1.0 + abs(in.v_pad.z)));
      let extRefrGate = smoothstep(-1.0, 0.0, in.v_pad.y);
      let extMaxReach = max(3.0 * extBlur + extRefrSigned - 2.0, 0.0) * extRefrGate;
      if (extMaxReach > 1.0) {
        extBlurT = smoothstep(2.0, 10.0, extBlur);
        let extBaseValid = smoothstep(1.0, 4.0, extMaxReach) * extDensFade * extRefrGate;
        let extTintGate = 1.0 - smoothstep(0.08, 0.16, colChroma);
        let diffTail = exp(-max(inward - 2.0, 0.0) / 30.0) * (1.0 - smoothstep(52.0, 76.0, inward));
        let radCenterGate = smoothstep(0.18, 0.55, extRadLen / max(halfMinor, 1.0));
        let wideGate = smoothstep(4.0, 10.0, extBlur) * smoothstep(24.0, 48.0, halfMinor) * diffTail * radCenterGate;
        if (wideGate > 0.001) {
          let rDir = extRadDir;
          let tDir = vec2<f32>(-rDir.y, rDir.x);
          let dOutNear = inward + min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.60);
          let dOutFar  = inward + min(mix(18.0, 40.0, extBlurT), extMaxReach * 0.88);
          let spread   = min(14.0 + 0.36 * inward, extMaxReach * 0.45);
          let dBack    = min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.45);
          let wNear = backdrop(p + rDir * dOutNear);
          let wFarL = backdrop(p + rDir * dOutFar - tDir * spread);
          let wFarR = backdrop(p + rDir * dOutFar + tDir * spread);
          let wBack = backdrop(p - rDir * dBack);
          let wideAmb = wNear * 0.24 + (wFarL + wFarR) * 0.32 + wBack * 0.12;
          let ambDelta = smoothstep(0.008, 0.052, length(wideAmb - refractColor));
          let ambY = luma(wideAmb);
          let ambCh = wideAmb - vec3<f32>(ambY);
          let ambChLen = length(ambCh);
          let refY = luma(refractColor);
          let refChLen = length(refractColor - vec3<f32>(refY));
          let neutralRefGate = 1.0 - smoothstep(0.06, 0.16, refChLen);
          let regDarkAmb = select(darkMixSaved, 1.0 - brightTSaved, is_dark);
          let lightHeadroom = min(refY + 0.036 * diffTail * smoothstep(0.01, 0.08, ambChLen) * neutralRefGate, mix(0.995, 0.945, smoothstep(0.015, 0.08, ambChLen)));
          let lightAmbY = clamp(lightHeadroom, 0.0, 0.995);
          let lightAmbD = ambCh * mix(1.00, 1.48, diffTail * neutralRefGate);
          var sLA: f32 = 1.0;
          if (lightAmbD.r > 0.0001) { sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.r); } else if (lightAmbD.r < -0.0001) { sLA = min(sLA, lightAmbY / (-lightAmbD.r)); }
          if (lightAmbD.g > 0.0001) { sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.g); } else if (lightAmbD.g < -0.0001) { sLA = min(sLA, lightAmbY / (-lightAmbD.g)); }
          if (lightAmbD.b > 0.0001) { sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.b); } else if (lightAmbD.b < -0.0001) { sLA = min(sLA, lightAmbY / (-lightAmbD.b)); }
          let lightAmbTarget = clamp(vec3<f32>(lightAmbY) + lightAmbD * clamp(sLA, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let darkAmbY = clamp(mix(refY, ambY, 0.65) + 0.024 * diffTail * smoothstep(0.01, 0.08, ambChLen), 0.0, 0.995);
          let darkAmbD = ambCh * mix(0.90, 1.12, diffTail);
          var sDA: f32 = 1.0;
          if (darkAmbD.r > 0.0001) { sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.r); } else if (darkAmbD.r < -0.0001) { sDA = min(sDA, darkAmbY / (-darkAmbD.r)); }
          if (darkAmbD.g > 0.0001) { sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.g); } else if (darkAmbD.g < -0.0001) { sDA = min(sDA, darkAmbY / (-darkAmbD.g)); }
          if (darkAmbD.b > 0.0001) { sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.b); } else if (darkAmbD.b < -0.0001) { sDA = min(sDA, darkAmbY / (-darkAmbD.b)); }
          let darkAmbTarget = clamp(vec3<f32>(darkAmbY) + darkAmbD * clamp(sDA, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let ambTarget = mix(lightAmbTarget, darkAmbTarget, regDarkAmb);
          let ambStr = mix(0.48, 0.30, regDarkAmb) * neutralRefGate;
          let ambW = ambStr * wideGate * extBaseValid * extTintGate * solidFade * regMix * ambDelta * bgA;
          refractColor = mix(refractColor, ambTarget, ambW);
        }
        if (need_grad && inward < 1.3) {
          let rimDirRaw = mix(surfaceNormal, extRadDir, 0.36 * extBlurT);
          let rimDirLen = length(rimDirRaw);
          let rimDir = select(surfaceNormal, rimDirRaw / rimDirLen, rimDirLen > 0.001);
          let pEdge = p + surfaceNormal * inward;
          let dRimNear = min(mix(6.5, 18.0, extBlurT), extMaxReach);
          let dRimFar  = min(mix(10.0, 38.0, extBlurT), extMaxReach);
          let rNear = backdrop(pEdge + rimDir * dRimNear);
          let rFar  = backdrop(pEdge + rimDir * dRimFar);
          extRimEnv = mix(rNear, rFar, mix(0.42, 0.72, extBlurT));
          extRimValid = extBaseValid * shortening * bgA;
        }
      }
    }
    let tintDarkEnv = (1.0 - smoothstep(0.18, 0.55, luma(refractColor))) * bgA;
    let regDarkContour = tintDarkEnv * max(select(darkMixSaved, 1.0, is_dark), smoothstep(0.08, 0.16, colChroma));
    let regExtContour = mix(0.34, 0.85, regDarkContour) * solidFade;
    contourStr = mix(contourStr, regExtContour, regMix);
    let Y = luma(refractColor);
    let regDarkOpt = select(darkMixSaved, 1.0, is_dark);
    let transLum = clamp(Y * (1.0 + lift * (1.0 - Y)), 0.0, 1.0);
    let Lt = clamp(transLum * transmittance, 0.0, 1.0);
    var baseLum = Lt;
    var kneeScale: f32 = 1.0;
    var darkKneeW: f32 = 0.0;
    let overlayKnee = smoothstep(0.09, 0.16, regExtra) * regMix * select(1.0, 0.0, is_adaptive);
    darkKneeW = overlayKnee * regDarkOpt;
    if (overlayKnee > 0.0) {
      let lightKneeW = overlayKnee * (1.0 - regDarkOpt) * bgA;
      let kt = transLum * 2.0;
      let kt2 = kt * kt;
      let kDenom = 1.0 + kt2 * kt2;
      let kInv = pow(kDenom, -0.25);
      let Lc = Lt * kInv;
      let D = max(transmittance - Lt, 0.0);
      let dt = D / 0.205;
      let dt2 = dt * dt;
      let dInv = pow(1.0 + dt2 * dt2, -0.25);
      let Dc = D * dInv;
      baseLum = Lt + (Lc - Lt) * darkKneeW + (max(transmittance - Dc, 0.0) - Lt) * lightKneeW;
      let darkKS = pow(kDenom, -0.075);
      kneeScale = 1.0 + (darkKS - 1.0) * darkKneeW + (dInv - 1.0) * lightKneeW;
    }
    var chromaVec = (refractColor - vec3<f32>(Y)) * (chromaGain * abs(v_p.z) * kneeScale);
    if (darkAdGlareW > 0.001) {
      if (baseLum > 0.18) {
        let over = baseLum - 0.18;
        let capped = 0.18 + 0.115 * (over / (over + 0.115));
        let newLum = mix(baseLum, capped, darkAdGlareW);
        chromaVec = chromaVec * (newLum / max(baseLum, 0.0001));
        baseLum = newLum;
      }
      let testRaw = emission + vec3<f32>(baseLum) + chromaVec;
      let peak = max(testRaw.r, max(testRaw.g, testRaw.b));
      if (peak > 0.44) {
        let lum0 = luma(emission) + baseLum;
        let s = clamp((0.44 - lum0) / max(peak - lum0, 0.0001), 0.0, 1.0);
        chromaVec = chromaVec * mix(1.0, s, darkAdGlareW);
      }
    }
    let transmittedColor = vec3<f32>(baseLum) + chromaVec;
    let rawBase = emission + transmittedColor;
    let maxC = max(rawBase.r, max(rawBase.g, rawBase.b));
    var legacyBase = rawBase;
    if (maxC > 1.0) {
      let lumL = clamp(luma(emission) + baseLum, 0.0, 0.999);
      let sL = clamp((1.0 - lumL) / max(maxC - lumL, 0.0001), 0.0, 1.0);
      legacyBase = vec3<f32>(lumL) + (rawBase - vec3<f32>(lumL)) * sL;
    }
    legacyBase = clamp(legacyBase, vec3<f32>(0.0), vec3<f32>(1.0));
    let clearClampW = smoothstep(0.005, 0.102, col.a);
    var baseColor = mix(legacyBase, clamp(rawBase, vec3<f32>(0.0), vec3<f32>(1.0)), clearClampW);
    if (regMix > 0.001 && (maxC > 1.0 || min(rawBase.r, min(rawBase.g, rawBase.b)) < 0.0)) {
      let lumR = clamp(luma(emission) + baseLum, 0.001, 0.999);
      let dC = rawBase - vec3<f32>(lumR);
      var s: f32 = 1.0;
      if (dC.r > 0.0001) { s = min(s, (1.0 - lumR) / dC.r); } else if (dC.r < -0.0001) { s = min(s, lumR / (-dC.r)); }
      if (dC.g > 0.0001) { s = min(s, (1.0 - lumR) / dC.g); } else if (dC.g < -0.0001) { s = min(s, lumR / (-dC.g)); }
      if (dC.b > 0.0001) { s = min(s, (1.0 - lumR) / dC.b); } else if (dC.b < -0.0001) { s = min(s, lumR / (-dC.b)); }
      let regProjected = clamp(vec3<f32>(lumR) + dC * clamp(s, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
      let projMix = mix(0.25, mix(0.08, 0.35, regDarkOpt), smoothstep(0.08, 0.16, regExtra));
      let regMapped = mix(clamp(rawBase, vec3<f32>(0.0), vec3<f32>(1.0)), regProjected, projMix);
      baseColor = mix(baseColor, regMapped, regMix);
    }
    let holeTrans = select(transmittance, min(transmittance, mix(0.295, 0.247, darkKneeW)), is_dark);
    var ga = select(1.0, 1.0 - (1.0 - bgA) * clamp(holeTrans, 0.0, 1.0), u.opt_f.x > 0.5);
    let isTailBubble = has_bubble && (in.v_pad.w < -0.5);
    let prominentT = smoothstep(0.81, 0.85, col.a);
    if (colChroma > 0.08 && col.a > 0.001) {
      let tintW = select(mix(0.46, 0.98, smoothstep(0.40, 0.58, col.a)), col.a * 1.15, col.a <= 0.40);
      let prominentBase = mix(baseColor, col.rgb, tintW);
      let prominentGa = mix(ga, 1.0, tintW);
      if (isTailBubble && prominentT < 0.999) {
        let tClear = 1.0 - smoothstep(0.54, 0.60, col.a);
        let refChroma = refractColor - vec3<f32>(Y);
        let clearGlass = clamp(col.rgb * (0.635 + 0.375 * clamp(Y, 0.0, 1.0)) + refChroma * 0.24, vec3<f32>(0.0), vec3<f32>(1.0));
        let regTintW = select(mix(0.67, 0.99, clamp((col.a - 0.65) / 0.15, 0.0, 1.0)), clamp(col.a * (0.67 / 0.65), 0.0, 0.67), col.a <= 0.65);
        let darkFrost = vec3<f32>(34.0 / 255.0) + refractColor * 0.59;
        let lightFrost = vec3<f32>(253.0 / 255.0) * 0.525 + refractColor * 0.475;
        let frostedBase = mix(darkFrost, lightFrost, smoothstep(0.20, 0.65, Y));
        let regGlass = clamp(mix(frostedBase, col.rgb, regTintW) + refChroma * mix(0.14, 0.06, clamp((col.a - 0.65) / 0.15, 0.0, 1.0)), vec3<f32>(0.0), vec3<f32>(1.0));
        let glassColor = mix(regGlass, clearGlass, tClear);
        let glassGa = mix(ga, 1.0, clamp(mix(regTintW, col.a * 1.40, tClear), 0.0, 1.0));
        baseColor = mix(glassColor, prominentBase, prominentT);
        ga = mix(glassGa, prominentGa, prominentT);
      } else {
        baseColor = prominentBase;
        ga = prominentGa;
      }
    }
    var spot: f32 = 0.0;
    if (spot_raw > 0.5) {
      let q = spot_raw - 1.0;
      let qx = floor(q * 0.000244140625);
      let qy = q - qx * 4096.0;
      let gp = in.v_rect.xy + vec2<f32>(qx * 0.5 - 256.0, qy * 0.5 - 256.0);
      let gr = max(min(in.v_rect.z, in.v_rect.w) * 1.5, 64.0);
      spot = 1.0 - smoothstep(gr * 0.1, gr, length(p - gp));
      let spotGain = select(0.08, 0.16, isTailBubble && colChroma > 0.08 && prominentT < 0.999);
      baseColor = clamp(baseColor + vec3<f32>(spotGain * spot), vec3<f32>(0.0), vec3<f32>(1.0));
    }
    var rn = vec2<f32>(0.0, 0.0);
    var tangency: f32 = 0.0;
    if (need_grad) {
      let la = u.glight;
      rn = vec2<f32>(surfaceNormal.x * la.x + surfaceNormal.y * la.y, -surfaceNormal.x * la.y + surfaceNormal.y * la.x);
      tangency = abs(rn.x);
    }
    var result = baseColor;
    if (bevelShadowStr >= 0.001 && inward < 23.0) {
      let lightFacing = -rn.y;
      let shadowShift = 6.0 * lightFacing;
      let penumbra = 2.0 * shadowShift;
      let bevelLeading = select(1.0, smoothstep(0.0, penumbra, inward), penumbra > 0.001);
      let bevelFalloff = 1.0 - smoothstep(0.0, 16.0, inward - shadowShift);
      let wrappedFacing = smoothstep(0.0, 1.0, lightFacing * 0.5 + 0.5);
      let bevelDir = mix(1.0, wrappedFacing, 0.5);
      let bevelShadow = clamp(bevelLeading * bevelFalloff * bevelDir * bevelShadowStr, 0.0, 1.0);
      result = max(result - transmittedColor * bevelShadow, vec3<f32>(0.0));
    }
    let clearVeilC = smoothstep(0.005, 0.102, col.a);
    if (in.v_c2.x > 0.01 && inward < 6.0 && regMix < 0.999) {
      let glintProfile = mix(
        clamp(1.0 - inward / 1.2, 0.0, 1.0) + 0.21 * clamp(1.0 - inward / 4.8, 0.0, 1.0),
        clamp(1.0 - inward / 1.35, 0.0, 1.0) + 0.24 * clamp(1.0 - inward / 5.5, 0.0, 1.0),
        clearVeilC
      );
      let dirLobe = pow(max(1.0 - tangency, 0.0), mix(0.85, 1.35, clearVeilC));
      let lobe = mix(mix(0.30, 0.08, clearVeilC), 1.0, dirLobe);
      let tabRimAmt = droplet * select(0.0, clamp((abs(in.v_pad.z) - 0.04) / 0.12, 0.0, 1.0), isRoleTab);
      let glintGain = max(0.58 * clearVeilC, 0.44 * tabRimAmt);
      let glint = clamp(in.v_c2.x * glintGain * lobe * glintProfile + spot * 0.08 * glintProfile, 0.0, 1.0) * (1.0 - regMix);
      let resLum = luma(result);
      let glintTarget = vec3<f32>(glintLum) + result * glintFaceGain + (result - vec3<f32>(resLum)) * glintVib;
      result = clamp(mix(result, glintTarget, glint), vec3<f32>(0.0), vec3<f32>(1.0));
      ga = mix(ga, 1.0, glint);
    }
    let clrWallW = clearVeilC * (1.0 - regMix);
    if (clrWallW > 0.001 && inward < 4.0) {
      let clrAcross = pow(max(1.0 - rn.y * rn.y, 0.0), 1.8);
      let clrInvS = 1.0 / max(u.scale, 1.0);
      let clrW0 = mix(max(0.20, 0.50 * clrInvS), max(0.28, 0.75 * clrInvS), clrAcross);
      let clrL  = mix(0.06, 0.12, clrAcross);
      let clrCov = mb_bevel_cov(sd_px, u.scale, clrW0, clrL);
      let clrHair = clamp(clrCov / max(materialAlpha, 0.001), 0.0, 1.0) * clrAcross * clrWallW;
      if (clrHair > 0.001) {
        let clrEnv = backdrop(p + surfaceNormal * 1.2);
        let clrBrightGate = smoothstep(0.55, 0.90, luma(clrEnv)) * 0.55;
        let clrWall = pow(max(clrEnv, vec3<f32>(1e-6)), vec3<f32>(1.75)) * 0.695;
        result = mix(result, clrWall, clrHair * clrBrightGate);
      }
    }
    if (regMix > 0.001) {
      let regDark = select(darkMixSaved, 1.0, is_dark);
      let regDarkRim = regDark * tintDarkEnv;
      let tintChroma = smoothstep(0.08, 0.16, colChroma);
      if (in.v_c2.x > 0.01 && inward < 12.0 && solidFade > 0.001) {
        let along = -rn.y;
        let lit = max(along, 0.0);
        let opp = max(-along, 0.0);
        let lit2 = lit * lit;
        let opp2 = opp * opp;
        let diagPos = max(rn.x * rn.y, 0.0) * 2.0;
        let diagNeg = max(-rn.x * rn.y, 0.0) * 2.0;
        let regLobe = 1.0 * (lit2 * lit2) + mix(0.96, 0.94, regDark) * (opp2 * opp2) + mix(0.22, 0.30, regDark) * (diagPos * diagPos) + mix(0.18, 0.24, regDark) * (diagNeg * diagNeg) + 0.06 * regDark;
        let regCore = exp(-max(0.0, inward - 0.15) / 0.55);
        let regTailLight = exp(-inward / 2.2);
        let regTailDark  = exp(-inward / 3.8);
        let regTail = mix(regTailLight, regTailDark, regDark);
        let resY = luma(result);
        let regEaseLight = 1.0 / max(1.0 - 0.75 * resY, 0.25);
        let regEase = mix(regEaseLight, pow(max(1.0 - resY, 0.0), 0.25), regDarkRim);
        let regRimGain = 1.0 * clamp(in.v_c2.x / 0.6, 0.0, 1.5);
        let regCoreW = mix(0.21, 0.24, regDark) * (1.0 - tintChroma);
        let regTailW = mix(0.030, 0.055, regDark) * (1.0 - tintChroma);
        var lipY = resY;
        if (inward < 3.0 && regDarkRim < 0.999 && tintChroma < 0.999) {
          let tang = vec2<f32>(-surfaceNormal.y, surfaceNormal.x) * 3.0;
          let lt1 = backdrop(sampleBase + disp + tang);
          let lt2 = backdrop(sampleBase + disp - tang);
          let avgBgY = (Y + luma(lt1) + luma(lt2)) * (1.0 / 3.0);
          lipY = clamp(luma(emission) + clamp(avgBgY * (1.0 + lift * (1.0 - avgBgY)) * transmittance, 0.0, 1.0), 0.0, 1.0);
        }
        let brightLip = smoothstep(0.77, 0.92, lipY) * (1.0 - regDarkRim) * (1.0 - tintChroma);
        let lipProfile = exp(-max(0.0, inward - 0.70) / 0.55);
        let tailShort = select(1.0, shortening, in.v_pad.w < -0.5);
        let regRim = (regRimGain * regLobe * (regEase * (regCoreW * regCore + regTailW * regTail) + 0.72 * brightLip * lipProfile) + spot * 0.10 * regCore) * solidFade * regMix * tailShort;
        let regDarkEff = select(darkMixSaved, 1.0 - brightTSaved, is_dark);
        let extRimCoreMask = 1.0 - smoothstep(0.55, 0.95, inward);
        let rimSrc = mix(refractColor, extRimEnv, extRimValid * extRimCoreMask * (1.0 - tintChroma));
        let rimSrcY = luma(rimSrc);
        let rimSrcChroma = rimSrc - vec3<f32>(rimSrcY);
        let rimPeak = max(0.0, max(rimSrcChroma.r, max(rimSrcChroma.g, rimSrcChroma.b)));
        let extRimW = extRimValid * extRimCoreMask * (1.0 - tintChroma);
        let rimTarget = clamp(vec3<f32>(1.0 - rimPeak * 0.25 * extRimW) + rimSrcChroma * mix(1.0, mix(1.12, 1.40, regDarkEff), extRimW), vec3<f32>(0.0), vec3<f32>(1.0));
        var neutralRimRes = mix(result, rimTarget, clamp(regRim, 0.0, 1.0));
        var gaRim = mix(ga, 1.0, clamp(regRim, 0.0, 1.0));
        if (extRimValid > 0.001 && inward < 1.2 && tintChroma < 0.999) {
          let extRimGate = smoothstep(0.0, 0.6, in.v_c2.x);
          let extDiff = smoothstep(0.02, 0.18, length(extRimEnv - rawRefractColor));
          let extLip = exp(-inward / 0.28) * (1.0 - smoothstep(0.65, 1.05, inward));
          let extDir = mix(0.62, 1.0, min(abs(rn.y) * 1.15, 1.0));
          let extY = luma(extRimEnv);
          let extCh = extRimEnv - vec3<f32>(extY);
          let lightLum = clamp(mix(0.985, extY, mix(0.24, 0.14, extBlurT)), 0.84, 0.985);
          let lightD = extCh * mix(0.95, 0.55, extBlurT);
          var sL: f32 = 1.0;
          if (lightD.r > 0.0001) { sL = min(sL, (1.0 - lightLum) / lightD.r); } else if (lightD.r < -0.0001) { sL = min(sL, lightLum / (-lightD.r)); }
          if (lightD.g > 0.0001) { sL = min(sL, (1.0 - lightLum) / lightD.g); } else if (lightD.g < -0.0001) { sL = min(sL, lightLum / (-lightD.g)); }
          if (lightD.b > 0.0001) { sL = min(sL, (1.0 - lightLum) / lightD.b); } else if (lightD.b < -0.0001) { sL = min(sL, lightLum / (-lightD.b)); }
          let extReflLight = clamp(vec3<f32>(lightLum) + lightD * clamp(sL, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let darkLum = clamp(extY * 1.28 + 0.16, 0.0, 0.90);
          let darkD = extCh * mix(2.15, 2.75, extBlurT);
          var sD: f32 = 1.0;
          if (darkD.r > 0.0001) { sD = min(sD, (1.0 - darkLum) / darkD.r); } else if (darkD.r < -0.0001) { sD = min(sD, darkLum / (-darkD.r)); }
          if (darkD.g > 0.0001) { sD = min(sD, (1.0 - darkLum) / darkD.g); } else if (darkD.g < -0.0001) { sD = min(sD, darkLum / (-darkD.g)); }
          if (darkD.b > 0.0001) { sD = min(sD, (1.0 - darkLum) / darkD.b); } else if (darkD.b < -0.0001) { sD = min(sD, darkLum / (-darkD.b)); }
          let extReflDark = clamp(vec3<f32>(darkLum) + darkD * clamp(sD, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let extRefl = mix(extReflLight, extReflDark, regDarkEff);
          let extMixW = clamp(mix(mix(0.65, 0.52, extBlurT), mix(0.88, 0.86, extBlurT), regDarkEff) * extRimGate * extDir * extLip * extDiff * extRimValid * solidFade * regMix * (1.0 - tintChroma), 0.0, 0.90);
          neutralRimRes = mix(neutralRimRes, extRefl, extMixW);
          gaRim = mix(gaRim, 1.0, extMixW);
        }
        if (tintChroma > 0.001) {
          let stainedT = select(0.0, 1.0 - smoothstep(0.81, 0.85, col.a), isTailBubble);
          let lightEnv = smoothstep(0.45, 0.85, Y) * stainedT;
          let tintCore = exp(-inward / 0.80);
          let tintTail = exp(-inward / 3.2);
          let lightRimMask = mix(1.0, smoothstep(0.38, 0.65, inward) * 0.40, lightEnv);
          let tintRimAmt = clamp(regRimGain * regLobe * (0.95 * tintCore + 0.12 * tintTail) * solidFade * regMix * tailShort * lightRimMask, 0.0, 1.0);
          let rLin = pow(max(result, vec3<f32>(0.0)), vec3<f32>(2.2));
          let brightTint = smoothstep(0.40, 0.70, resY);
          var tintLit = pow(clamp(rLin * (1.0 + mix(1.05, 0.65, brightTint) * tintRimAmt) + vec3<f32>(mix(0.007, 0.002, brightTint) * tintRimAmt), vec3<f32>(0.0), vec3<f32>(1.0)), vec3<f32>(1.0 / 2.2));
          if (stainedT > 0.001) {
            let tReg = smoothstep(0.54, 0.62, col.a);
            let outerDarkW = (1.0 - smoothstep(0.28, 0.58, inward)) * lightEnv * solidFade * regMix;
            tintLit = tintLit * mix(1.0, 0.86, outerDarkW);
            let tintPeak = smoothstep(0.38, 0.62, inward) * exp(-max(0.0, inward - 0.65) / 0.55);
            let tintEdge = exp(-inward / 0.55);
            let rimProfile = mix(tintEdge, tintPeak, lightEnv);
            let rimStrength = mix(1.0, 0.82, lightEnv);
            let rimAmt = clamp(regRimGain * (regLobe * 0.68 + 0.10) * rimProfile * rimStrength * solidFade * regMix * stainedT * tailShort, 0.0, 0.68);
            let specCol = clamp(col.rgb * mix(1.65, 1.45, tReg) + vec3<f32>(mix(0.24, 0.12, tReg)), vec3<f32>(0.0), vec3<f32>(1.0));
            tintLit = mix(tintLit, specCol, rimAmt);
          }
          result = mix(neutralRimRes, tintLit, tintChroma);
          ga = mix(gaRim, mix(ga, 1.0, tintRimAmt), tintChroma);
        } else {
          result = neutralRimRes;
          ga = gaRim;
        }
      }
    }
    if (isModernDrop) {
      let backdropLuma = clamp(Y, 0.0, 1.0);
      let brightBg = smoothstep(0.35, 0.75, backdropLuma);
      let liftGain = select(select(select(0.098, 0.014, isRoleSeg), 0.025, isRoleTab), 0.020, isRoleLoupe);
      var dropRes = clamp(refractColor + vec3<f32>(liftGain * pressAmt * (1.0 - backdropLuma)), vec3<f32>(0.0), vec3<f32>(1.0));
      let domeScale = clamp(in.v_rect.w / 38.4, 0.80, 1.35);
      let sizeGate = smoothstep(28.0, 36.0, in.v_rect.w);
      let roleVol = select(select(select(1.0, mix(0.32, 0.30, brightBg), isRoleTab), 0.65, isRoleSeg), 0.0, isRoleLoupe);
      let upperFace = smoothstep(-0.15, 0.85, -surfaceNormal.y);
      let qTop = (inward - 8.5 * domeScale) / (6.2 * domeScale);
      let topEnv = exp(-qTop * qTop) * upperFace * smoothstep(0.55, 1.80, inward);
      dropRes = dropRes * (1.0 - mix(0.20, 0.082, brightBg) * roleVol * sizeGate * pressAmt * topEnv);
      let sideArc = pow(max(abs(surfaceNormal.x), 0.0), 1.6);
      let sideEnv = exp(-max(inward - 1.5, 0.0) / 4.2) * smoothstep(0.25, 1.20, inward);
      let sideVol = select(select(select(1.0, mix(0.25, 0.28, brightBg), isRoleTab), 0.55, isRoleSeg), 0.0, isRoleLoupe);
      dropRes = dropRes * (1.0 - mix(0.16, 0.065, brightBg) * sideVol * sizeGate * pressAmt * sideArc * sideEnv);
      let lowerFace = smoothstep(0.10, 0.85, surfaceNormal.y);
      let lowEnv = exp(-max(inward - 2.0, 0.0) / 5.5) * smoothstep(0.50, 1.60, inward);
      let lowVol = select(select(select(1.0, mix(0.30, 0.60, brightBg), isRoleTab), 0.45, isRoleSeg), mix(0.65, 0.45, brightBg), isRoleLoupe);
      dropRes = clamp(dropRes + vec3<f32>(mix(0.032, 0.025, brightBg) * lowerFace * lowEnv * lowVol * sizeGate * pressAmt), vec3<f32>(0.0), vec3<f32>(1.0));
      if (isRoleTab && tabRimS > 0.001 && pressAmt > 0.001 && inward < 14.0) {
        let wallBand = smoothstep(1.4, 4.2, inward) * (1.0 - smoothstep(8.2, 13.5, inward));
        let dirShade = mix(0.38, 1.0, smoothstep(-0.55, 0.75, -surfaceNormal.y) * 0.62 + 0.38 * abs(surfaceNormal.x));
        dropRes = dropRes * (1.0 - mix(0.14, 0.036, brightBg) * wallBand * dirShade * pressAmt * tabRimS);
        let botGlow = smoothstep(0.15, 0.90, surfaceNormal.y) * smoothstep(0.8, 2.6, inward) * (1.0 - smoothstep(5.0, 11.0, inward));
        dropRes = clamp(dropRes + vec3<f32>(mix(0.044, 0.026, brightBg) * botGlow * pressAmt * tabRimS), vec3<f32>(0.0), vec3<f32>(1.0));
      }
      let isThinLens = isRoleTab || isRoleLoupe;
      if (pressAmt > 0.001 && inward < 12.0) {
        let litTop = max(-surfaceNormal.y, 0.0);
        let litBot = max(surfaceNormal.y, 0.0);
        let lobeFloor = select(select(0.05, 0.14, isRoleLoupe), mix(0.10, 0.28, tabRimS), isRoleTab);
        let dirLobe = 0.96 * (litTop * litTop * litTop) + 1.00 * (litBot * litBot * litBot) + lobeFloor;
        let rimStart = select(0.45, 0.60, isRoleSw);
        let rimPeak  = select(0.75, 0.95, isRoleSw);
        let rimRise = smoothstep(rimStart, rimPeak, inward);
        let rimInset = max(inward - rimPeak, 0.0);
        let rimEnv = rimRise * (0.90 * exp(-rimInset / 0.36) + 0.12 * exp(-rimInset / 1.15));
        let tabRimBoost = select(select(0.24, 0.34, isRoleLoupe), mix(0.28, 0.52, tabRimS), isRoleTab);
        let tabRimBright = select(select(0.14, 0.34, isRoleLoupe), mix(0.34, 0.58, tabRimS), isRoleTab);
        let rimStr = mix(tabRimBoost, tabRimBright, brightBg) * dirLobe * rimEnv * pressAmt;
        dropRes = mix(dropRes, vec3<f32>(1.0), clamp(rimStr, 0.0, 1.0));
      }
      let across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.35);
      let invS = 1.0 / max(u.scale, 1.0);
      let hsWall = clamp(halfMinor / 19.2, 0.72, 1.25);
      let w0_top = select(select(0.24, mix(0.18, 0.20, brightBg), isThinLens), 0.30, isRoleSw) * hsWall;
      let w0_side = select(max(0.52 * hsWall, 1.55 * invS), max(0.24 * hsWall, 0.95 * invS), isThinLens);
      let w0_eff = mix(w0_top, w0_side, across);
      let L_eff  = select(mix(0.12, 0.42, across), mix(mix(0.08, 0.13, across), mix(0.10, 0.13, across), brightBg), isThinLens) * hsWall;
      let wallCov = mb_bevel_cov(sd_px, u.scale, w0_eff, L_eff);
      let wallRaw = clamp(wallCov / max(materialAlpha, 0.001), 0.0, 1.0);
      let wallBlend = wallRaw * select(0.94, 0.82, isThinLens) * pressAmt;
      if (wallBlend > 0.001) {
        let envBg = backdrop(p + surfaceNormal * 1.2);
        let envY = luma(envBg);
        let envChroma = max(envBg.r, max(envBg.g, envBg.b)) - min(envBg.r, min(envBg.g, envBg.b));
        let brightEnv = smoothstep(0.35, 0.75, envY);
        let satEnv = smoothstep(0.10, 0.35, envChroma);
        let wallMix = select(wallBlend, wallRaw * mix(mix(0.62, 0.56, tabRimS), mix(0.92, 0.76, tabRimS), brightEnv) * pressAmt, isThinLens);
        let tabMulDark = mix(0.50, 0.62, tabRimS);
        let tabMulBright = mix(mix(0.79, 0.72, across), mix(0.84, 0.79, across), tabRimS);
        let neutralMul = select(mix(0.26, mix(0.80, 0.72, across), brightEnv), mix(tabMulDark, tabMulBright, brightEnv), isThinLens);
        let neutralTint = envBg * neutralMul;
        let satTint = pow(max(envBg, vec3<f32>(0.0001)), vec3<f32>(1.25)) * mix(0.72, 0.84, select(0.0, tabRimS, isRoleTab));
        dropRes = mix(dropRes, mix(neutralTint, satTint, satEnv), wallMix);
      }
      if (!isRoleLoupe && pressAmt > 0.001 && inward < 12.0 && abs(in.v_pad.z) > 0.005) {
        let chromaGate = smoothstep(0.005, 0.04, abs(in.v_pad.z));
        let pBand = smoothstep(0.45, 0.75, inward) * (1.0 - smoothstep(1.35, 2.20, inward)) * pressAmt * chromaGate * (1.0 - tabRimS);
        let hw = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
        let pDark = mix(vec3<f32>(-0.025, 0.015, 0.045), vec3<f32>(0.048, 0.012, -0.032), hw);
        let pLight = mix(vec3<f32>(-0.085, 0.0, 0.0), vec3<f32>(-0.015, -0.075, -0.135), hw);
        let pAdd = mix(pDark, pLight, brightBg);
        dropRes = clamp(dropRes + pAdd * pBand, vec3<f32>(0.0), vec3<f32>(1.0));
      }
      result = mix(result, dropRes, droplet);
    } else if (is_drop) {
      let backdropLuma = clamp(Y, 0.0, 1.0);
      let brightBg = smoothstep(0.35, 0.75, backdropLuma);
      let liftGain = select(select(0.101, 0.008, isRoleSeg), 0.025, isRoleTab);
      let lensLift = liftGain * pressAmt * (1.0 - backdropLuma) * (1.0 - dropHairline);
      result = clamp(result + vec3<f32>(lensLift), vec3<f32>(0.0), vec3<f32>(1.0));
      let domeScale = clamp(in.v_rect.w / 38.0, 0.85, 1.35);
      let sizeGate = smoothstep(28.0, 36.0, in.v_rect.w);
      let upperFace = smoothstep(0.0, 0.75, -surfaceNormal.y);
      let qDome = (inward - 9.2 * domeScale) / (5.6 * domeScale);
      let domeEnv = exp(-qDome * qDome) * upperFace * smoothstep(0.65, 1.85, inward);
      let domeStr = mix(0.196, 0.086, brightBg) * sizeGate;
      result = result * (1.0 - domeStr * domeEnv * pressAmt);
      let lightSh = smoothstep(0.75, 1.80, inward) * (1.0 - smoothstep(4.5, 8.5, inward)) * upperFace * brightBg * sizeGate;
      result = result * (1.0 - 0.032 * lightSh * pressAmt);
      if (pressAmt > 0.001 && inward < 12.0) {
        let along = surfaceNormal.y;
        let lit = max(along, 0.0);
        let opp = max(-along, 0.0);
        let lobe = 1.0 * (lit * lit * lit) + 1.0 * (opp * opp * opp) + 0.14;
        let insetPt = max(0.0, inward - 0.60);
        let core = exp(-insetPt / 0.48);
        let shoulder = exp(-insetPt / 1.8);
        let ease = pow(max(1.0 - clamp(luma(result), 0.0, 1.0), 0.0), 0.30);
        let rimGain = select(select(1.0, 0.75, isRoleTab), 0.85, isRoleSeg);
        let rimLight = pressAmt * rimGain * lobe * ease * (0.205 * core + 0.025 * shoulder) * (1.0 - dropHairline);
        result = mix(result, vec3<f32>(1.0), clamp(rimLight, 0.0, 1.0));
      }
      if (isRoleSeg && pressAmt > 0.01) {
        let prismBand = smoothstep(0.40, 0.80, inward) * (1.0 - smoothstep(1.15, 1.85, inward)) * (1.0 - dropHairline) * pressAmt;
        if (prismBand > 0.001) {
          let hW = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
          let rawD = mix(vec3<f32>(-0.045, 0.015, 0.030), vec3<f32>(0.075, -0.015, -0.060), hW);
          let darkPrism = (rawD - vec3<f32>(luma(rawD))) * 0.60 * prismBand;
          let lightPrism = mix(vec3<f32>(-0.068, 0.0, 0.0), vec3<f32>(-0.055, -0.148, -0.188), hW) * prismBand;
          let pD = mix(darkPrism, lightPrism, brightBg);
          var sP: f32 = 1.0;
          if (pD.r > 0.0001) { sP = min(sP, (1.0 - result.r) / pD.r); } else if (pD.r < -0.0001) { sP = min(sP, result.r / (-pD.r)); }
          if (pD.g > 0.0001) { sP = min(sP, (1.0 - result.g) / pD.g); } else if (pD.g < -0.0001) { sP = min(sP, result.g / (-pD.g)); }
          if (pD.b > 0.0001) { sP = min(sP, (1.0 - result.b) / pD.b); } else if (pD.b < -0.0001) { sP = min(sP, result.b / (-pD.b)); }
          result = clamp(result + pD * clamp(sP, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
        }
      }
      if (dropHairline > 0.001) {
        let across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.75);
        let shadeTB = mix(0.047, 0.161, brightBg);
        let shadeEnds = mix(0.063, 0.239, brightBg);
        let shade = mix(shadeTB, shadeEnds, across) * pressAmt;
        result = max(result - vec3<f32>(shade * dropHairline), vec3<f32>(0.0));
      }
    }
    result = clamp(result + vec3<f32>(mb_dither(p * u.scale) / 255.0), vec3<f32>(0.0), vec3<f32>(1.0));
    var extUseCov = ext_cov;
    var contourDir = mix(1.0, tangency, contourDirAmt);
    if (outward > -0.5 && regMix > 0.001 && solidFade > 0.001) {
      let extAcross = pow(max(1.0 - rn.y * rn.y, 0.0), mix(1.6, 2.2, regDarkContour));
      let extRegDir = mix(mix(0.30, 1.0, extAcross), extAcross, regDarkContour);
      let extW0 = mix(0.28, 0.36, extAcross);
      let extL  = mix(0.08, 0.14, extAcross);
      let regExtCov = mb_bevel_cov(outward, u.scale, extW0, extL);
      extUseCov = mix(ext_cov, regExtCov, regMix);
      contourDir = mix(contourDir, extRegDir, regMix);
    }
    let extTintSuppress = select(1.0, mix(1.0 - smoothstep(0.08, 0.16, colChroma), 1.0, prominentT), isTailBubble);
    let extA = extUseCov * contourStr * contourDir * extTintSuppress * in.v_c2.w;
    let visA = materialAlpha * in.v_c2.w;
    if (u.opt_f.x > 0.5) { ga = max(ga, max(result.r, max(result.g, result.b))); }
    let outA = clamp(visA * ga + extA, 0.0, 1.0) * cover;
    if (u.opt_f.x > 1.5) {
      let covA = clamp(visA + extA, 0.0, 1.0) * cover;
      var eraseK = 0.0;
      if (1.0 - outA > 1e-4) {
        eraseK = clamp((covA - outA) / (1.0 - outA), 0.0, 1.0);
      }
      return vec4<f32>(0.0, 0.0, 0.0, eraseK);
    }
    o = vec4<f32>(result * (visA * cover), outA);
    return o;
  }

  if (kind == 8) {
    let s_rr = select(vec4<f32>(v_p.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
    let d8 = sd_rr(p, in.v_rect, s_rr);
    let materialAlpha = clamp(0.5 - d8 * u.scale, 0.0, 1.0);
    if (materialAlpha < 0.005) { discard; }
    let halfMinor = max(min(in.v_rect.z, in.v_rect.w) * 0.5, 1.0);
    let inward = max(-d8, 0.0);
    let rawBevel = max(in.v_c2.y, 0.0);
    let rawAmount = max(in.v_c2.z, 0.0);
    let lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
    let bevel = rawBevel * lensScale;
    let amount = rawAmount * lensScale;
    var disp = vec2<f32>(0.0, 0.0);
    if (inward < bevel && bevel > 0.001 && amount > 0.001) {
      let e = 0.5;
      let grad = vec2<f32>(
        sd_rr(p + vec2<f32>(e, 0.0), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(e, 0.0), in.v_rect, s_rr),
        sd_rr(p + vec2<f32>(0.0, e), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(0.0, e), in.v_rect, s_rr)
      ) / (2.0 * e);
      let gradLen = length(grad);
      let surfaceNormal = select(vec2<f32>(0.0, 0.0), grad / gradLen, gradLen > 0.0001);
      let shortening = sqrt(clamp(gradLen, 0.0, 1.0));
      let bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
      let curve = select(1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0)), bevelX * bevelX, v_p.w <= 0.05);
      let mag = amount * curve * shortening;
      disp = surfaceNormal * (-mag);
    }
    let uv = (p + disp) * u.map.xy + u.map.zw;
    var fg = vec4<f32>(0.0);
    if (uv.x >= u.uvc.x && uv.x <= u.uvc.z && uv.y >= u.uvc.y && uv.y <= u.uvc.w) {
      fg = textureSampleLevel(u_bd, s_bd, uv, 0.0);
    }
    o = fg * (materialAlpha * col.a);
    return o * cover;
  }

  if (kind == 17) {
    let lp = in.v_ramp.xy;
    let sz = max(v_p.zw, vec2<f32>(1e-6));
    let edge = clamp(0.5 - ld17 / fw17, 0.0, 1.0);
    let uv = in.v_c2.xy + clamp(lp / sz, vec2<f32>(0.0), vec2<f32>(1.0)) * in.v_c2.zw;
    let dudx = (d_lp_dx / sz) * in.v_c2.zw;
    let dudy = (d_lp_dy / sz) * in.v_c2.zw;
    var pic = textureSampleGrad(u_img, s_img, clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)), dudx, dudy);
    pic = mb_convert_ext_tex(pic, u.opt_f.z);
    pic = vec4<f32>(pic.rgb * col.rgb, pic.a);
    o = pic * (col.a * edge);
    return o * cover;
  }

  let hs = in.v_rect.zw * 0.5;
  let c = in.v_rect.xy + hs;
  let band = 1.0 + 2.0 / u.scale + select(max(v_p.z, 0.0), max(v_p.w, 0.5), kind == 2);
  let local_q = select(p - c, local_px / u.scale - hs,
      axis_aligned && (kind == 4 || (u.opt_f.y > 0.0 && (kind == 0 || kind == 2))));
  let rad = mb_corner_of(local_q, in.v_rr);
  var d = mb_sd_box(local_q, hs, rad, band);

  let tail_05 = (!SHORT_CLIP) && (kind == 0 || kind == 5) && (in.v_pad.w < -0.5) && (in.v_pad.y == 0.0) && (in.v_pad.z == 0.0);
  let s_rr0 = select(vec4<f32>(v_p.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
  if (!SHORT_CLIP) {
    if (tail_05) {
      d = sd_bubble_shape(p, in.v_rect, s_rr0, in.v_pad.w);
    } else if ((kind == 0 && in.v_pad.w >= 0.0) || kind == 5) {
      d = notch_cut(d, p, in.v_rect, in.v_pad);
    }
  }

  if (ONE_KIND == 4) {
    let uv = in.v_c2.xy + clamp(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, axis_aligned), vec2<f32>(0.0), vec2<f32>(1.0)) * in.v_c2.zw;
    let extent = max(select(in.v_rect.zw, size_px, axis_aligned), vec2<f32>(1e-6));
    let dudx = select(dpdx_p, vec2<f32>(1.0, 0.0), axis_aligned) / extent * in.v_c2.zw;
    let dudy = select(dpdy_p, vec2<f32>(0.0, 1.0), axis_aligned) / extent * in.v_c2.zw;
    var pic = mb_sample_pic(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)), dudx, dudy);
    if (in.v_pad.z >= -0.5) {
      pic = mb_convert_ext_tex(pic, u.opt_f.z);
    }
    var edge = clamp(0.5 - d * u.scale, 0.0, 1.0);
    if (in.v_pad.z > 0.5) {
      let size = in.v_rect.zw / in.v_c2.zw;
      let lo = in.v_rect.xy - in.v_c2.xy * size;
      let hi = lo + size;
      var a = lo - p;
      var b = p - hi;
      if (axis_aligned) {
        a = -in.v_c2.xy * size - local_px / u.scale;
        b = local_px / u.scale - (vec2<f32>(1.0) - in.v_c2.xy) * size;
      }
      if (in.v_c2.x >= 0.0) { a.x = -1e9; }
      if (in.v_c2.y >= 0.0) { a.y = -1e9; }
      if (in.v_c2.x + in.v_c2.z <= 1.0) { b.x = -1e9; }
      if (in.v_c2.y + in.v_c2.w <= 1.0) { b.y = -1e9; }
      let q = max(a, b);
      let pd = length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
      pic = pic * (in.v_pad.w * clamp(0.5 - pd * u.scale, 0.0, 1.0));
      pic = pic + vec4<f32>(col.rgb * in.v_pad.y, in.v_pad.y) * (1.0 - pic.a);
      if (in.v_pad.x < 0.5 && max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) <= 0.0 &&
          max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0 &&
          select(all(in.v_rclip.xy >= in.v_rect.xy) && all(in.v_rclip.zw <= in.v_rect.xy + in.v_rect.zw),
              // (in pixels as its rect_px, the clip quantized: damage span_shift.pion span_pic_inside)
              all(mb_qpx4(in.v_rclip, u.scale).xy >= in.v_rot.zw) && all(mb_qpx4(in.v_rclip, u.scale).zw - in.v_rot.zw <= size_px),
              axis_aligned)) {
        edge = 1.0;
      }
    } else if (in.v_pad.z < -0.5) {
      pic = vec4<f32>(col.rgb * pic.a, pic.a);
    } else if (v_p.z > 0.0) {
      let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
      let bc = vec4<f32>(col.rgb, 1.0) * in.v_pad.y;
      pic = mix(bc + pic * (1.0 - bc.a), pic, inner);
    } else {
      pic = vec4<f32>(pic.rgb * col.rgb, pic.a);
    }
    if (v_p.w > 0.0) {
      pic = vec4<f32>(mix(pic.rgb, vec3<f32>(dot(pic.rgb, mb_luma_weights(u.opt_f.z))), v_p.w), pic.a);
    }
    o = pic * (col.a * edge);
    return o * cover;
  }

  if (ONE_KIND == 2) {
    let p3_dither = (i32(u.opt_f.z + 0.5) & 1) != 0;
    if (in.v_c2.x < -0.5) {
      let q = local_q - in.v_c2.yz;
      let hh = max(hs - vec2<f32>(in.v_c2.w), vec2<f32>(0.0));
      let r0 = mb_corner_of(q, in.v_rr);
      let hr_abs = max(abs(r0) - in.v_c2.w, 0.0);
      let hr = select(hr_abs, -hr_abs, r0 < 0.0);
      let inb = clamp(0.5 - d * u.scale, 0.0, 1.0);
      // Branch, not select(): WGSL select() evaluates both sides, so blur 0 would run mb_shadow's Gaussian loop
      // with sigma 0 (division by zero) for nothing; the other four renderers short-circuit with ?:
      var sa: f32;
      if (v_p.w > 0.0) {
        sa = inb * (1.0 - mb_shadow(q, hh, hr, v_p.w));
      } else {
        sa = max(inb - clamp(0.5 - mb_sd_box(q, hh, hr, band) * u.scale, 0.0, 1.0), 0.0);
      }
      var eff_a = col.a * sa;
      if (p3_dither && eff_a > 0.0 && eff_a < 1.0) { eff_a = clamp(eff_a + mb_dither(p * u.scale) / 255.0, 0.0, 1.0); }
      o = vec4<f32>(col.rgb, 1.0) * eff_a;
      return o * cover;
    }
    if (!SHORT_CLIP && in.v_pad.x <= -2.5) {
      let d_sh = sd_bubble_shape(p, in.v_rect, s_rr0, in.v_pad.x);
      let sig = max(v_p.w, 0.25);
      var a_sh = 0.5 * (1.0 - mb_erf(d_sh / (sig * 1.41421356)));
      if (in.v_c2.x > 0.5) {
        let db = sd_bubble_shape(p + vec2<f32>(0.0, in.v_c2.y), in.v_rect, s_rr0, in.v_pad.x);
        a_sh = a_sh * clamp(0.5 + db * u.scale, 0.0, 1.0);
      }
      var eff_a = col.a * a_sh;
      if (p3_dither && eff_a > 0.0 && eff_a < 1.0) { eff_a = clamp(eff_a + mb_dither(p * u.scale) / 255.0, 0.0, 1.0); }
      o = vec4<f32>(col.rgb, 1.0) * eff_a;
      return o * cover;
    }
    var a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
    if (in.v_c2.x > 0.5) {
      let q = local_q + vec2<f32>(0.0, in.v_c2.y);
      let db = mb_sd_box(q, hs, mb_corner_of(q, in.v_rr), band);
      a = a * clamp(0.5 + db * u.scale, 0.0, 1.0);
    }
    var eff_a = col.a * a;
    if (p3_dither && eff_a > 0.0 && eff_a < 1.0) { eff_a = clamp(eff_a + mb_dither(p * u.scale) / 255.0, 0.0, 1.0); }
    o = vec4<f32>(col.rgb, 1.0) * eff_a;
    return o * cover;
  }

  let a = clamp(0.5 - d * u.scale, 0.0, 1.0);
  if (kind == 5) {
    if (prog_glass && u.opt_f.x > 0.5) {
      let b4 = backdrop4(p);
      var g3 = b4.rgb;
      var ga = b4.a;
      let f_clamped = clamp(fade_r, 0.0, 1.0);
      var soft_w: f32;
      if (in.v_pad.z < -1.5) {
        let p1 = mb_unpack_pair(in.v_pad.y);
        let p2 = mb_unpack_pair(in.v_pad.w);
        soft_w = mb_prog_bezier(f_clamped, vec4<f32>(p1, p2));
      } else {
        let s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
        let s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
        let m_soft = 0.52 * s3 + 0.48 * s5;
        soft_w = pow(max(m_soft, 0.0), 0.92);
      }
      let ps = soft_w;
      let sat = mix(1.0, v_p.z, ps);
      g3 = max(mix(vec3<f32>(luma(g3)), g3, sat), vec3<f32>(0.0));
      ga = min(max(ga, max(g3.r, max(g3.g, g3.b))), 1.0);
      let ta = col.a * soft_w;
      g3 = g3 * (1.0 - ta) + col.rgb * ta;
      ga = ga * (1.0 - ta) + ta;
      if (in.v_c2.x + in.v_c2.y + in.v_c2.z > 0.0) {
        let edge = clamp(0.5 + (d + 0.5) * u.scale, 0.0, 1.0);
        var dLit: f32 = sd_rr(p - vec2<f32>(0.5), in.v_rect, in.v_rr);
        var dBack: f32 = sd_rr(p + vec2<f32>(0.5), in.v_rect, in.v_rr);
        if (!SHORT_CLIP) {
          dLit = select(notch_cut(dLit, p - vec2<f32>(0.5), in.v_rect, in.v_pad), sd_bubble_shape(p - vec2<f32>(0.5), in.v_rect, s_rr0, in.v_pad.w), tail_05);
          dBack = select(notch_cut(dBack, p + vec2<f32>(0.5), in.v_rect, in.v_pad), sd_bubble_shape(p + vec2<f32>(0.5), in.v_rect, s_rr0, in.v_pad.w), tail_05);
        }
        let lit = clamp(0.5 + dLit * u.scale, 0.0, 1.0);
        let back = clamp(0.5 + dBack * u.scale, 0.0, 1.0);
        var w4 = vec4<f32>(g3, ga);
        w4 = mix(w4, vec4<f32>(1.0), in.v_c2.x * edge);
        w4 = mix(w4, vec4<f32>(1.0), in.v_c2.y * lit);
        w4 = mix(w4, vec4<f32>(1.0), in.v_c2.z * back);
        g3 = w4.rgb;
        ga = w4.a;
      }
      let dn = mb_dither(p * u.scale) * ps / 255.0;
      if (ga > 0.0 && ga < 1.0) {
        ga = clamp(ga + dn, 0.0, 1.0);
      }
      g3 = clamp(g3 + vec3<f32>(dn), vec3<f32>(0.0), vec3<f32>(ga));
      let edge_a = smoothstep(0.0, 0.04, fade_r);
      let visA = a * in.v_c2.w * edge_a;
      if (u.opt_f.x > 1.5) {
        let outA = clamp(visA * ga, 0.0, 1.0) * cover;
        let covA = clamp(visA, 0.0, 1.0) * cover;
        var eraseK = 0.0;
        if (1.0 - outA > 1e-4) {
          eraseK = clamp((covA - outA) / (1.0 - outA), 0.0, 1.0);
        }
        return vec4<f32>(0.0, 0.0, 0.0, eraseK);
      }
      o = vec4<f32>(g3, ga) * visA;
      return o * cover;
    }
    var g3 = backdrop(p);
    // UIScrollEdgeEffect.soft's veil and saturation follow its mask, Core Animation's easeInEaseOut
    // (cubic-bezier(0.42, 0, 0.58, 1)) closed form within 1/255: 0.52 smoothstep + 0.48 smootherstep, to the 0.92
    let f_clamped = clamp(fade_r, 0.0, 1.0);
    var soft_w: f32;
    if (prog_glass && in.v_pad.z < -1.5) {
      let p1 = mb_unpack_pair(in.v_pad.y);
      let p2 = mb_unpack_pair(in.v_pad.w);
      soft_w = mb_prog_bezier(f_clamped, vec4<f32>(p1, p2));
    } else {
      let s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
      let s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
      let m_soft = 0.52 * s3 + 0.48 * s5;
      soft_w = pow(max(m_soft, 0.0), 0.92);
    }
    let ps = select(1.0, soft_w, prog_glass);
    let sat = select(v_p.z, mix(1.0, v_p.z, ps), prog_glass);
    g3 = max(mix(vec3<f32>(luma(g3)), g3, sat), vec3<f32>(0.0));
    let ta = select(col.a, col.a * soft_w, prog_glass);
    g3 = g3 * (1.0 - ta) + col.rgb * ta;
    if (in.v_c2.x + in.v_c2.y + in.v_c2.z > 0.0) {
      let edge = clamp(0.5 + (d + 0.5) * u.scale, 0.0, 1.0);
      var dLit: f32 = sd_rr(p - vec2<f32>(0.5), in.v_rect, in.v_rr);
      var dBack: f32 = sd_rr(p + vec2<f32>(0.5), in.v_rect, in.v_rr);
      if (!SHORT_CLIP) {
        dLit = select(notch_cut(dLit, p - vec2<f32>(0.5), in.v_rect, in.v_pad), sd_bubble_shape(p - vec2<f32>(0.5), in.v_rect, s_rr0, in.v_pad.w), tail_05);
        dBack = select(notch_cut(dBack, p + vec2<f32>(0.5), in.v_rect, in.v_pad), sd_bubble_shape(p + vec2<f32>(0.5), in.v_rect, s_rr0, in.v_pad.w), tail_05);
      }
      let lit = clamp(0.5 + dLit * u.scale, 0.0, 1.0);
      let back = clamp(0.5 + dBack * u.scale, 0.0, 1.0);
      g3 = mix(g3, vec3<f32>(1.0), in.v_c2.x * edge);
      g3 = mix(g3, vec3<f32>(1.0), in.v_c2.y * lit);
      g3 = mix(g3, vec3<f32>(1.0), in.v_c2.z * back);
    }
    g3 = g3 + vec3<f32>(mb_dither(p * u.scale) * ps / 255.0);
    let edge_a = select(1.0, smoothstep(0.0, 0.04, fade_r), prog_glass);
    o = vec4<f32>(g3, 1.0) * (a * in.v_c2.w * edge_a);
    return o * cover;
  }
  if (kind == 16 && i32(floor(v_p.y + 0.5)) == 16) {
    let gd = in.v_pad.yz / max(length(in.v_pad.yz), 1e-6);
    let gt = clamp(dot(p - c, gd) / max(abs(in.v_rect.z * gd.x) + abs(in.v_rect.w * gd.y), 1e-6) + 0.5, 0.0, 1.0);
    let gf = mix(vec4<f32>(col.rgb, 1.0) * col.a, vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a, gt);
    let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
    o = vec4<f32>(gfrgb, gf.a) * a;
    return o * cover;
  }

  var fill = vec4<f32>(col.rgb, 1.0) * col.a;
  if (v_p.z > 0.0) {
    let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
    if (in.v_c2.a < 0.0) {
      let ra = min(-in.v_c2.a, 1.0);
      let denom = 1.0 - a * (1.0 - inner) * cover * ra;
      if (col.a > 0.0 && denom > 1e-4 && cover > 1e-4) {
        o = fill * min((a * inner) / denom, 1.0 / cover);
      } else {
        o = vec4<f32>(0.0);
      }
      return o * cover;
    }
    let bc = vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a;
    fill = mix(bc, fill, inner);
  }
  o = fill * a;
  return o * cover;
}
`,Po=`
override USE_CULL_IDX: bool = false;
struct FastUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  _pad: vec2<f32>,
  _pad1: vec4<f32>,
  _pad2: vec4<f32>,
  _pad3: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<u32>,
};
struct FastInst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  _r0: vec4<f32>, _r1: vec4<f32>, _r2: vec4<f32>, _r3: vec4<f32>,
  rr: vec4<f32>,
  _r5: vec4<f32>, _r6: vec4<f32>, _r7: vec4<f32>, _r8: vec4<f32>,
  _r9: vec4<f32>, _r10: vec4<f32>,
};
@group(0) @binding(0) var<uniform> u: FastUniforms;
@group(0) @binding(1) var<storage, read> insts: array<FastInst>;
@group(0) @binding(4) var<storage, read> cull_idx: array<u32>;

${Gl}

// A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
// it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
// where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
fn mb_qpx(c: f32, s: f32) -> f32 {
  let p = c * s;
  if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) { return p; }
  return floor(p * 64.0 + 0.5) / 64.0;
}

fn mb_qpx4(c: vec4<f32>, s: f32) -> vec4<f32> {
  return vec4<f32>(mb_qpx(c.x, s), mb_qpx(c.y, s), mb_qpx(c.z, s), mb_qpx(c.w, s));
}

struct RectOut {
  @location(4) @interpolate(flat) rect_px: vec4<f32>,
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rect: vec4<f32>,
  @location(1) @interpolate(flat) v_color: vec4<f32>,
  @location(2) @interpolate(flat) v_clip: vec4<f32>,
  @location(3) @interpolate(flat) v_rr: vec4<f32>,
};

@vertex
fn vs_rect(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> RectOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  var actual_i = inst_i;
  if (USE_CULL_IDX) {
    actual_i = cull_idx[u.opt_i.w + inst_i];
  }
  let inst = insts[actual_i];
  let a_rect = inst.rect;
  let a_clip = inst.clip;
  let p0 = a_rect.xy - vec2<f32>(1.0);
  let p1 = a_rect.xy + a_rect.zw + vec2<f32>(1.0);
  let qlo = min(p0, p1);
  let qhi = max(p0, p1);
  // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 0.5 points at 1x and up)
  let ep = max(1.5, 0.5 * u.scale + 1.0) / max(u.scale, 1.0e-6);
  let off_clip = (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
      qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
      qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep);
  let pos = p0 + corners[vid] * (a_rect.zw + vec2<f32>(2.0));
  let rel = pos - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var out: RectOut;
  out.rect_px = vec4<f32>(mb_qpx(a_rect.x, u.scale), mb_qpx(a_rect.y, u.scale), a_rect.zw * u.scale);
  out.pos = select(vec4<f32>(ndc, 0.0, 1.0), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rect = a_rect;
  out.v_color = inst.color;
  out.v_clip = a_clip;
  out.v_rr = inst.rr;
  return out;
}

@fragment
fn fs_rect(in: RectOut) -> @location(0) vec4<f32> {
  let p = in.pos.xy / u.scale + u.origin;
  let fp = in.pos.xy + u.origin * u.scale;
  let cq = mb_qpx4(in.v_clip, u.scale);
  if (fp.x < cq.x || fp.y < cq.y || fp.x > cq.z || fp.y > cq.w) {
    discard;
  }
  let hs = in.v_rect.zw * 0.5;
  let rel = select(p - (in.v_rect.xy + hs), (in.pos.xy + u.origin * u.scale - in.rect_px.xy) / u.scale - hs, u.opt_f.y > 0.0);
  let rad = mb_corner_of(rel, in.v_rr);
  var d: f32;
  if (rad == 0.0) {
    let q = abs(rel) - hs;
    d = length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
  } else {
    d = mb_sd_box(rel, hs, rad, 1.0 + 2.0 / u.scale);
  }
  return (vec4<f32>(in.v_color.rgb, 1.0) * in.v_color.a) * clamp(0.5 - d * u.scale, 0.0, 1.0);
}

@fragment
fn fs_flat(in: RectOut) -> @location(0) vec4<f32> {
  return vec4<f32>(in.v_color.rgb, 1.0) * in.v_color.a;
}
`,To=`
override USE_CULL_IDX: bool = false;
struct FastUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  _pad: vec2<f32>,
  _pad1: vec4<f32>,
  _pad2: vec4<f32>,
  _pad3: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<u32>,
};
struct FastInst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  _r0: vec4<f32>, _r1: vec4<f32>, _r2: vec4<f32>,
  _r3: vec4<f32>, _r4: vec4<f32>, _r5: vec4<f32>, _r6: vec4<f32>,
  _r7: vec4<f32>, _r8: vec4<f32>, _r9: vec4<f32>, _r10: vec4<f32>,
};
@group(0) @binding(0) var<uniform> u: FastUniforms;
@group(0) @binding(1) var<storage, read> insts: array<FastInst>;
@group(0) @binding(2) var u_atlas: texture_2d_array<f32>;
@group(0) @binding(3) var s_atlas: sampler;
@group(0) @binding(4) var<storage, read> cull_idx: array<u32>;

// A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
// it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
// where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
fn mb_qpx(c: f32, s: f32) -> f32 {
  let p = c * s;
  if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) { return p; }
  return floor(p * 64.0 + 0.5) / 64.0;
}

fn mb_qpx4(c: vec4<f32>, s: f32) -> vec4<f32> {
  return vec4<f32>(mb_qpx(c.x, s), mb_qpx(c.y, s), mb_qpx(c.z, s), mb_qpx(c.w, s));
}

struct GlyphOut {
  @location(4) @interpolate(flat) rect_px: vec4<f32>,
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rect: vec4<f32>,
  @location(1) @interpolate(flat) v_color: vec4<f32>,
  @location(2) @interpolate(flat) v_c2: vec4<f32>,
  @location(3) @interpolate(flat) v_clip: vec4<f32>,
};

@vertex
fn vs_glyph(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> GlyphOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  var actual_i = inst_i;
  if (USE_CULL_IDX) {
    actual_i = cull_idx[u.opt_i.w + inst_i];
  }
  let inst = insts[actual_i];
  let a_rect = inst.rect;
  let a_clip = inst.clip;
  let qlo = min(a_rect.xy, a_rect.xy + a_rect.zw);
  let qhi = max(a_rect.xy, a_rect.xy + a_rect.zw);
  // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 0.5 points at 1x and up)
  let ep = max(1.5, 0.5 * u.scale + 1.0) / max(u.scale, 1.0e-6);
  let off_clip = (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
      qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
      qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep);
  let pos = a_rect.xy + corners[vid] * a_rect.zw;
  let rel = pos - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var out: GlyphOut;
  out.rect_px = vec4<f32>(mb_qpx(a_rect.x, u.scale), mb_qpx(a_rect.y, u.scale), a_rect.zw * u.scale);
  out.pos = select(vec4<f32>(ndc, 0.0, 1.0), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rect = a_rect;
  out.v_color = inst.color;
  out.v_c2 = inst.c2;
  out.v_clip = a_clip;
  return out;
}

@fragment
fn fs_glyph(in: GlyphOut) -> @location(0) vec4<f32> {
  let p = in.pos.xy / u.scale + u.origin;
  let fp = in.pos.xy + u.origin * u.scale;
  let cq = mb_qpx4(in.v_clip, u.scale);
  if (fp.x < cq.x || fp.y < cq.y || fp.x > cq.z || fp.y > cq.w) {
    discard;
  }
  let off = abs(in.v_rect.zw * u.scale - in.v_c2.zw);
  let r0 = in.v_rect.xy * u.scale;
  let r0i = floor(r0 + vec2<f32>(0.5));
  let exact = (max(off.x, off.y) <= 0.05) && (max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05);
  let px = in.pos.xy + u.origin * u.scale;
  let tex = select(select((p - in.v_rect.xy) / in.v_rect.zw, (px - in.rect_px.xy) / in.rect_px.zw, u.opt_f.y > 0.0) * in.v_c2.zw,
      floor(select(p * u.scale, px, u.opt_f.y > 0.0) - r0i) + vec2<f32>(0.5), exact);
  let atlas_sz = vec2<f32>(textureDimensions(u_atlas));
  let layer = max(floor(in.v_c2.y / atlas_sz.y), 0.0);
  let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * atlas_sz.y);
  let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / atlas_sz;
  let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
  return vec4<f32>(in.v_color.rgb, 1.0) * (t.a * in.v_color.a);
}
`;function Al(u){if(!u)return;if(u.destroyed=!0,u.frameScopeTimers){for(const m of u.frameScopeTimers)clearTimeout(m),u.deviceFrameScopeTimers&&u.deviceFrameScopeTimers.delete(m);u.frameScopeTimers.clear(),u.deviceFrameScopeTimers=null}const x=m=>{if(m&&m.tex)try{m.tex.destroy()}catch{}};if(x(u.cv),x(u.cv2),u.lvSets){for(const m of u.lvSets.values()){if(m.lv)for(const $ of m.lv)x($);if(m.lvTmp)for(const $ of m.lvTmp)x($)}u.lvSets.clear()}else{if(u.lv)for(const m of u.lv)x(m);if(u.lvTmp)for(const m of u.lvTmp)x(m)}if(u.lv=null,u.lvTmp=null,u.lvW=0,u.lvH=0,u.lensLv){for(const m of u.lensLv)x(m);u.lensLv=null}if(u.blTex){for(const m of u.blTex)x(m);u.blTex=null}if(u.blPy){for(const m of u.blPy)x(m);u.blPy=null}if(u.blPyW=0,u.blPyH=0,u.blPyCache=null,u.glassSlots){for(const m of u.glassSlots)x(m),m.tex=null,m.view=null,m.under=null,m.underN=0,m.refs=null,m.valid=!1;u.glassSlots=null}if(u.adTex){for(const m of u.adTex)x(m);u.adTex=null}if(x(u.adPeakTex),u.adPeakTex=null,u.veilTex){for(const m of u.veilTex)x(m);u.veilTex=null}if(u.ctx&&typeof u.ctx.unconfigure=="function")try{u.ctx.unconfigure()}catch{}u.cv=null,u.cv2=null,u.cvOk=!1,u.swapOk=!1,u.solidBundle=null,u.ctx=null}function Ii(u){if(u){if(u.prewarmTimer&&(clearTimeout(u.prewarmTimer),u.prewarmTimer=0),u.frameScopeTimers){for(const x of u.frameScopeTimers)clearTimeout(x);u.frameScopeTimers.clear()}if(u.fullCoreTimer&&(clearTimeout(u.fullCoreTimer),u.fullCoreTimer=0),u.fullCoreCancel){const x=u.fullCoreCancel;u.fullCoreCancel=null;try{x()}catch{}}if(u.pipelineJobs){for(const x of u.pipelineJobs.values())x.finished=!0,x.timer&&(clearTimeout(x.timer),x.timer=0);u.pipelineJobs.clear()}for(;u.pipelineQueue&&u.pipelineQueue.length>0;){const x=u.pipelineQueue.shift();x.finished=!0,x.timer&&(clearTimeout(x.timer),x.timer=0);try{x.resolve(null)}catch{}}if(u.pipelineWaiters){for(const x of[...u.pipelineWaiters])try{x(null)}catch{}u.pipelineWaiters.clear()}u.pipelinePromises&&u.pipelinePromises.clear(),u.pipelineInFlight=0,l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0}}function Lo(){const u=l.wgpuState;l.wgpuState=null,u?(u.lost=!0,Ii(u)):(l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0),Al(l.wgpuWin),l.wgpuWin=null;for(let x=0;x<Es;x++){const m=ai[x];m&&m.wgpuWin&&(Al(m.wgpuWin),m.wgpuWin=null)}for(const x of Pt.values())if(x&&x.gpu3dWgpu&&(u&&u.backend&&u.backend.gpu3dDestroyLayer?u.backend.gpu3dDestroyLayer(x):x.gpu3dWgpu=null),x&&x.wgpuTex){try{x.wgpuTex.destroy()}catch{}x.wgpuTex=null,x.wgpuView=null,x.wgpuView0=null}if(u&&u.backend&&u.backend.gpu3dReset&&u.backend.gpu3dReset(),Yr)for(const x of Yr.values())x.wgpu=null;for(const x of On.values())if(x&&x.wgpuTex){try{x.wgpuTex.destroy()}catch{}x.wgpuTex=null,x.wgpuView=null,x.wgpuView0=null}for(const x of zl.values())if(x.wgpuTex&&Mn(x),x.kind===4&&x.wgpuCtx){try{x.wgpuCtx.unconfigure()}catch{}x.wgpuDeviceGen=0,x.wgpuColorSpace=null}for(const x of Vn.values()){if(x&&x.wgpuTex){try{x.wgpuTex.destroy()}catch{}x.wgpuTex=null,x.wgpuView=null}x&&(x.uploadedGen=0,x.slBg=null,x.slBgView=null,x.slBgGen=0)}if(u){if(u.lost=!0,u.pendingAtlasTexes){for(const x of u.pendingAtlasTexes)try{x.destroy()}catch{}u.pendingAtlasTexes.clear()}try{u.atlasTex&&u.atlasTex.destroy()}catch{}try{u.standTex&&u.standTex.destroy()}catch{}try{u.instBuf&&u.instBuf.destroy()}catch{}u.instShadowU32=null,u.instShadowI32=null,u.instShadowF32=null,_r(u);try{u.uboBuf&&u.uboBuf.destroy()}catch{}u.uboShadowU32=null,gr(u);try{u.postUboBuf&&u.postUboBuf.destroy()}catch{}try{u.adUboBuf&&u.adUboBuf.destroy()}catch{}try{u.meshUboBuf&&u.meshUboBuf.destroy()}catch{}try{u.blitUboBuf&&u.blitUboBuf.destroy()}catch{}try{u.blurCsUboBuf&&u.blurCsUboBuf.destroy()}catch{}u.blurCsUboBuf=null;try{u.streamLayerPipe&&u.streamLayerPipe.ubo&&u.streamLayerPipe.ubo.destroy()}catch{}u.streamLayerPipe=null;try{u.cullDummyIdxBuf&&u.cullDummyIdxBuf.destroy()}catch{}u.cullDummyIdxBuf=null;try{u.cullIdxBuf&&u.cullIdxBuf.destroy()}catch{}u.cullIdxBuf=null;try{u.wgCountsBuf&&u.wgCountsBuf.destroy()}catch{}u.wgCountsBuf=null;try{u.wgOffsetsBuf&&u.wgOffsetsBuf.destroy()}catch{}u.wgOffsetsBuf=null;try{u.indirectBuf&&u.indirectBuf.destroy()}catch{}u.indirectBuf=null;try{u.cullUboBuf&&u.cullUboBuf.destroy()}catch{}u.cullUboBuf=null,u.cullUboShadowU32=null,xr(u),u.cullBg=null;try{u.meshVbo&&u.meshVbo.destroy()}catch{}try{u.meshIbo&&u.meshIbo.destroy()}catch{}u.pendingMipmaps&&(u.pendingMipmaps.length=0),u.pendingMipTex&&u.pendingMipTex.clear(),u.mipBaseOnlyTex&&u.mipBaseOnlyTex.clear(),u.device&&zn(u.device)}}function hr(u,x){if(!u||!x||x.length===0)return;let m=!1;for(let $=0;$<x.length;$++){const U=x[$];!U||!U.tex||(u.pendingMipTex&&u.pendingMipTex.delete(U.tex),u.mipBaseOnlyTex&&u.mipBaseOnlyTex.delete(U.tex),(U.retries||0)>0&&(m=!0))}m&&!u.lost&&!l.stopped&&(Ti(!0),oe.requestFrame())}function $t(u,x){if(!u||u.lost||!x||x.length===0)return;u.pendingMipmaps||(u.pendingMipmaps=[]);let m=!1;for(let $=x.length-1;$>=0;$--){const U=x[$];if(!U||!U.tex||U.mips<=1)continue;const B=(U.retries||0)+1;B<=3?(U.retries=B,u.pendingMipTex&&u.pendingMipTex.add(U.tex),u.pendingMipmaps.some(de=>de.tex===U.tex)||(u.pendingMipmaps.unshift(U),m=!0)):(u.pendingMipTex&&u.pendingMipTex.delete(U.tex),u.mipBaseOnlyTex&&u.mipBaseOnlyTex.add(U.tex),oe.log("invar webgpu mipmap generation dropped after 3 retries"))}m&&$r(u)}function yr(u,x,m,$=null,U=null){if(!u||u.lost||!m||m.length===0)return!1;let B=!1;for(let de=0;de<m.length;de++){const me=m[de];if(!me||!me.tex||me.mips<=1)continue;let De=null;try{De=u.getMipPipeline?u.getMipPipeline(me.format):null}catch(je){oe.log("invar webgpu mipmap pipeline error: "+je),De=null}if(!De){$&&$.push(me);continue}try{for(let je=1;je<me.mips;je++){const Oe=me.tex.createView({baseMipLevel:je-1,mipLevelCount:1}),Se=me.tex.createView({baseMipLevel:je,mipLevelCount:1}),xt=u.device.createBindGroup({layout:u.mipBgl,entries:[{binding:0,resource:Oe},{binding:1,resource:u.linearClamp}]}),Dt=x.beginRenderPass({colorAttachments:[{view:Se,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});Dt.setPipeline(De),Dt.setBindGroup(0,xt),Dt.draw(3,1,0,0),Dt.end()}B=!0,U&&U.push(me)}catch(je){oe.log("invar webgpu mipmap encode error: "+je),$&&$.push(me)}}return B}function $r(u){if(!u||u.lost||u.mipmapFlushScheduled||!u.pendingMipmaps||u.pendingMipmaps.length===0)return;u.mipmapFlushScheduled=!0;const x=u.gen;queueMicrotask(()=>{if(u.mipmapFlushScheduled=!1,u.lost||u.gen!==x||l.deviceGen!==x){u.pendingMipmaps&&(u.pendingMipmaps.length=0),u.pendingMipTex&&u.pendingMipTex.clear();return}if(!u.pendingMipmaps||u.pendingMipmaps.length===0)return;const m=u.pendingMipmaps.splice(0),$=[],U=[];try{const B=u.device.createCommandEncoder();yr(u,B,m,$,U)&&(u.queue.submit([B.finish()]),hr(u,U)),$.length>0&&$t(u,$)}catch(B){oe.log("invar webgpu mipmap flush error: "+B),$t(u,m)}})}function wr(u,x,m,$,U="rgba8unorm"){const B=l.wgpuState;if(!(!B||B.lost||!u||$<=1)){B.pendingMipmaps||(B.pendingMipmaps=[]),B.pendingMipTex&&B.pendingMipTex.add(u),B.mipBaseOnlyTex&&B.mipBaseOnlyTex.delete(u);for(let de=0;de<B.pendingMipmaps.length;de++)if(B.pendingMipmaps[de].tex===u){B.pendingMipmaps[de].mips=$,B.pendingMipmaps[de].format=U,B.pendingMipmaps[de].retries=0,$r(B);return}B.pendingMipmaps.push({tex:u,mips:$,format:U,retries:0}),$r(B)}}function zo(u,x,m){const $=l.wgpuState;if(!$||$.lost||!(u>0&&x>0))return null;const U=Hr(u,x);try{const B=$.device.createTexture({size:[u,x,1],mipLevelCount:U,format:"rgba8unorm",usage:st|Mt|at});return $.queue.writeTexture({texture:B,mipLevel:0},m,{bytesPerRow:u*4,rowsPerImage:x},[u,x,1]),U>1&&wr(B,u,x,U),Ti(!0),{tex:B,view:B.createView(),w:u,h:x,mips:U}}catch{return null}}function ql(u,x,m,$,U){const B={texture:m,premultipliedAlpha:!0};if(l.colorGamutRequested&&l.colorGamutRequested())try{return u.queue.copyExternalImageToTexture({source:x},{...B,colorSpace:"display-p3"},[$,U]),1}catch{}return u.queue.copyExternalImageToTexture({source:x},B,[$,U]),0}function Mo(u){const x=l.wgpuState;if(!x||x.lost||!u)return null;const m=u.width|0,$=u.height|0;if(!(m>0&&$>0))return null;const U=Hr(m,$);try{const B=x.device.createTexture({size:[m,$,1],mipLevelCount:U,format:"rgba8unorm",usage:st|Mt|at}),de=ql(x,u,B,m,$);return U>1&&wr(B,m,$,U),Ti(!0),{tex:B,view:B.createView(),w:m,h:$,mips:U,gamutP3:de}}catch{return null}}function Ro(u,x,m,$,U){try{return ql(u,m,x.wgpuTex,$,U)}catch(B){if(!B||B.name!=="TypeError")throw B;const de=Uo(x,m,$,U);if(!de)throw B;return ql(u,de,x.wgpuTex,$,U)}}function Uo(u,x,m,$){const U=!!(l.colorGamutRequested&&l.colorGamutRequested());if(!u.via2d||u.viaP3!==U||u.via2d.isContextLost?.()){if(typeof OffscreenCanvas>"u"||(u.via2d=new OffscreenCanvas(m,$).getContext("2d",{colorSpace:U?"display-p3":"srgb"}),!u.via2d))return null;u.viaP3=U}const B=u.via2d.canvas;return B.width!==m&&(B.width=m),B.height!==$&&(B.height=$),u.via2d.globalCompositeOperation="copy",u.via2d.drawImage(x,0,0,m,$),B}function ra(u,x=null,m=!1){const $=l.wgpuState;if(!$||$.lost||!u)return!1;const U=x||u.shown;if(!U||(x||u.videoBinding)&&(U.readyState<2||!U.videoWidth||!U.videoHeight||U.error))return!1;const B=(U.videoWidth||U.displayWidth||U.codedWidth||U.width||0)|0,de=(U.videoHeight||U.displayHeight||U.codedHeight||U.height||0)|0;if(B>0&&de>0){if((x||u.videoBinding)&&Math.max(B,de)>$.device.limits.maxTextureDimension2D)return!1;if(!u.wgpuTex||u.wgpuW!==B||u.wgpuH!==de){if(u.wgpuTex)try{u.wgpuTex.destroy()}catch{}u.wgpuTex=$.device.createTexture({size:[B,de,1],format:"rgba8unorm",usage:st|Mt|at}),u.wgpuView=u.wgpuTex.createView(),u.wgpuW=B,u.wgpuH=de}try{return u.gamutP3=Ro($,u,U,B,de),!x&&!m&&Ti(!0),!0}catch(me){if(x)throw me;return!1}}}const Do=`
struct StreamLayerUbo {
  inv_dst: vec2<f32>,
  gamut_flags: f32,
  _pad: f32,
};
@group(0) @binding(0) var<uniform> u: StreamLayerUbo;
@group(0) @binding(1) var u_img: texture_2d<f32>;
@group(0) @binding(2) var s_img: sampler;

fn mb_srgb_to_lin_1(c: f32) -> f32 {
  if (c <= 0.04045) { return c / 12.92; }
  return pow((c + 0.055) / 1.055, 2.4);
}
fn mb_lin_to_srgb_1(c: f32) -> f32 {
  let x = clamp(c, 0.0, 1.0);
  if (x <= 0.0031308) { return x * 12.92; }
  return 1.055 * pow(x, 1.0 / 2.4) - 0.055;
}
fn mb_srgb_to_p3(c: vec3<f32>) -> vec3<f32> {
  let l = vec3<f32>(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  let p = vec3<f32>(
    0.8224619687 * l.r + 0.1775380313 * l.g,
    0.0331941989 * l.r + 0.9668058011 * l.g,
    0.0170826307 * l.r + 0.0723974407 * l.g + 0.9105199286 * l.b
  );
  return vec3<f32>(mb_lin_to_srgb_1(p.r), mb_lin_to_srgb_1(p.g), mb_lin_to_srgb_1(p.b));
}
fn mb_p3_to_srgb(c: vec3<f32>) -> vec3<f32> {
  let l = vec3<f32>(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  let s = vec3<f32>(
    1.2249401763 * l.r - 0.2249401763 * l.g,
    -0.0420569547 * l.r + 1.0420569547 * l.g,
    -0.0196375546 * l.r - 0.0786360456 * l.g + 1.0982736002 * l.b
  );
  return vec3<f32>(mb_lin_to_srgb_1(s.r), mb_lin_to_srgb_1(s.g), mb_lin_to_srgb_1(s.b));
}
fn mb_convert_ext_tex(pic: vec4<f32>, gf_f: f32) -> vec4<f32> {
  let gf = i32(gf_f + 0.5);
  if ((gf & 2) != 0) {
    if (pic.a <= 1e-5) { return pic; }
    let unp = clamp(pic.rgb / pic.a, vec3<f32>(0.0), vec3<f32>(1.0));
    return vec4<f32>(mb_p3_to_srgb(unp) * pic.a, pic.a);
  }
  if ((gf & 4) != 0) {
    if (pic.a <= 1e-5) { return pic; }
    let unp = clamp(pic.rgb / pic.a, vec3<f32>(0.0), vec3<f32>(1.0));
    return vec4<f32>(mb_srgb_to_p3(unp) * pic.a, pic.a);
  }
  return pic;
}
fn mb_cr(x_in: f32) -> f32 {
  let x = abs(x_in);
  if (x >= 2.0) { return 0.0; }
  if (x < 1.0) { return (1.5 * x - 2.5) * x * x + 1.0; }
  return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
}
struct Cr5 {
  u: array<f32, 5>,
  w: array<f32, 5>,
};
fn mb_cr5(tc: f32, inv_sz: f32, s: f32) -> Cr5 {
  let c = floor(tc);
  let f = tc - c;
  let inv_s = 1.0 / s;
  let k0 = mb_cr((-3.0 - f) * inv_s);
  let k1 = mb_cr((-2.0 - f) * inv_s);
  let k2 = mb_cr((-1.0 - f) * inv_s);
  let k3 = mb_cr(( 0.0 - f) * inv_s);
  let k4 = mb_cr(( 1.0 - f) * inv_s);
  let k5 = mb_cr(( 2.0 - f) * inv_s);
  let k6 = mb_cr(( 3.0 - f) * inv_s);
  let k7 = mb_cr(( 4.0 - f) * inv_s);
  let wA = k0 + k1;
  let wC = k3 + k4;
  let wE = k6 + k7;
  let sum = wA + k2 + wC + k5 + wE;
  let norm = select(1.0, 1.0 / sum, sum > 1e-6);
  var out: Cr5;
  out.u[0] = (c - 2.5 + select(0.0, k1 / wA, wA < -1e-6)) * inv_sz;
  out.u[1] = (c - 0.5) * inv_sz;
  out.u[2] = (c + 0.5 + select(0.0, k4 / wC, wC >  1e-6)) * inv_sz;
  out.u[3] = (c + 2.5) * inv_sz;
  out.u[4] = (c + 3.5 + select(0.0, k7 / wE, wE < -1e-6)) * inv_sz;
  out.w[0] = wA * norm;
  out.w[1] = k2 * norm;
  out.w[2] = wC * norm;
  out.w[3] = k5 * norm;
  out.w[4] = wE * norm;
  return out;
}
fn mb_sample_pic(uv: vec2<f32>, dudx: vec2<f32>, dudy: vec2<f32>) -> vec4<f32> {
  let sz = vec2<f32>(textureDimensions(u_img, 0));
  let rate = vec2<f32>(length(dudx * sz), length(dudy * sz));
  if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005) {
    return textureSampleLevel(u_img, s_img, uv, 0.0);
  }
  if (max(rate.x, rate.y) <= 1.005) {
    let pos = uv * sz - vec2<f32>(0.5);
    let tc = floor(pos);
    let f = pos - tc;
    let f2 = f * f;
    let f3 = f2 * f;
    let w0 = -0.5 * f3 + f2 - 0.5 * f;
    let w1 =  1.5 * f3 - 2.5 * f2 + vec2<f32>(1.0);
    let w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
    let w3 =  0.5 * f3 - 0.5 * f2;
    let w12 = w1 + w2;
    let t0 = (tc - vec2<f32>(0.5)) / sz;
    let t12 = (tc + vec2<f32>(0.5) + w2 / w12) / sz;
    let t3 = (tc + vec2<f32>(2.5)) / sz;
    var c =
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t0.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t0.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t12.y), 0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t12.y), 0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t3.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t3.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
    let ca = clamp(c.a, 0.0, 1.0);
    return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
  }
  if (max(rate.x, rate.y) > 2.05) {
    return textureSampleGrad(u_img, s_img, uv, dudx, dudy);
  }
  let cx = mb_cr5(uv.x * sz.x - 0.5, 1.0 / sz.x, max(rate.x, 1.0));
  let cy = mb_cr5(uv.y * sz.y - 0.5, 1.0 / sz.y, max(rate.y, 1.0));
  var c = vec4<f32>(0.0);
  for (var j = 0; j < 5; j = j + 1) {
    var row = vec4<f32>(0.0);
    for (var i = 0; i < 5; i = i + 1) {
      row = row + textureSampleLevel(u_img, s_img, vec2<f32>(cx.u[i], cy.u[j]), 0.0) * cx.w[i];
    }
    c = c + row * cy.w[j];
  }
  let ca = clamp(c.a, 0.0, 1.0);
  return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
}

@vertex
fn vs_main(@builtin(vertex_index) vid: u32) -> @builtin(position) vec4<f32> {
  var pos = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pos[vid], 0.0, 1.0);
}

@fragment
fn fs_main(@builtin(position) pos: vec4<f32>) -> @location(0) vec4<f32> {
  let uv = clamp(pos.xy * u.inv_dst, vec2<f32>(0.0), vec2<f32>(1.0));
  let dudx = vec2<f32>(u.inv_dst.x, 0.0);
  let dudy = vec2<f32>(0.0, u.inv_dst.y);
  let pic = mb_convert_ext_tex(mb_sample_pic(uv, dudx, dudy), u.gamut_flags);
  return vec4<f32>(pic.rgb, 1.0);
}
`;function Go(u){if(u.streamLayerPipe)return u.streamLayerPipe;const x=u.device.createShaderModule({label:"invar-stream-layer",code:Do}),m=typeof GPUShaderStage<"u"?GPUShaderStage.FRAGMENT:2,$=u.device.createBindGroupLayout({entries:[{binding:0,visibility:m,buffer:{type:"uniform"}},{binding:1,visibility:m,texture:{sampleType:"float"}},{binding:2,visibility:m,sampler:{type:"filtering"}}]}),U=u.device.createRenderPipeline({layout:u.device.createPipelineLayout({bindGroupLayouts:[$]}),vertex:{module:x,entryPoint:"vs_main"},fragment:{module:x,entryPoint:"fs_main",targets:[{format:u.surfFmt}]},primitive:{topology:"triangle-list"}}),B=u.device.createBuffer({size:16,usage:It|nt}),de=u.device.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"});return u.streamLayerPipe={pipe:U,bgl:$,ubo:B,sampler:de,uboF32:new Float32Array(4)},u.streamLayerPipe}function Ao(u,x,m,$,U){const B=l.wgpuState;if(!B||B.lost||!u||!u.shown||!x||x.closed||!x.el||x.ctx2d||x.gl2||!(m>0&&$>0))return!1;const de=B.device.limits&&B.device.limits.maxTextureDimension2D||8192,me=Math.min(m|0,de),De=Math.min($|0,de);if(u.uploadedGen!==u.shownGen||!u.wgpuTex||!u.wgpuView){if(!ra(u,null,!0))return!1;u.uploadedGen=u.shownGen}const je=U!==void 0?!!U:!!(l.surfaceGamutP3&&l.surfaceGamutP3()),Oe=je?"display-p3":"srgb";try{if(!x.wgpuCtx&&(x.wgpuCtx=x.el.getContext("webgpu"),!x.wgpuCtx))return!1;if(x.el.width!==me&&(x.el.width=me),x.el.height!==De&&(x.el.height=De),x.wgpuDeviceGen!==B.gen||x.wgpuColorSpace!==Oe){const Tt={device:B.device,format:B.surfFmt,alphaMode:"opaque",usage:at};je&&(Tt.colorSpace="display-p3");try{x.wgpuCtx.configure(Tt)}catch{delete Tt.colorSpace,x.wgpuCtx.configure(Tt)}x.wgpuDeviceGen=B.gen,x.wgpuColorSpace=Tt.colorSpace||"srgb"}const Se=Go(B);(u.slBgView!==u.wgpuView||u.slBgGen!==B.gen)&&(u.slBg=B.device.createBindGroup({layout:Se.bgl,entries:[{binding:0,resource:{buffer:Se.ubo}},{binding:1,resource:u.wgpuView},{binding:2,resource:Se.sampler}]}),u.slBgView=u.wgpuView,u.slBgGen=B.gen);const xt=x.wgpuColorSpace==="display-p3"?1:0,Dt=u.gamutP3?1:0;let qt=xt;Dt&&!xt?qt|=2:!Dt&&xt&&(qt|=4),Se.uboF32[0]=1/me,Se.uboF32[1]=1/De,Se.uboF32[2]=qt,Se.uboF32[3]=0,B.queue.writeBuffer(Se.ubo,0,Se.uboF32);const Bt=x.wgpuCtx.getCurrentTexture(),Wt=B.device.createCommandEncoder(),Xt=Wt.beginRenderPass({colorAttachments:[{view:Bt.createView(),loadOp:"clear",clearValue:{r:0,g:0,b:0,a:1},storeOp:"store"}]});return Xt.setViewport(0,0,me,De,0,1),Xt.setPipeline(Se.pipe),Xt.setBindGroup(0,u.slBg),Xt.draw(3,1,0,0),Xt.end(),B.queue.submit([Wt.finish()]),x.info[3]=u.wgpuW,x.info[4]=u.wgpuH,x.drawnGen=u.shownGen,!0}catch(Se){return oe&&oe.log&&oe.log("invar wgpuDrawStreamLayer error: "+(Se&&Se.message?Se.message:String(Se))),!1}}function qo(u,x,m){const $=l.wgpuState;if(!$||$.lost||!$.atlasTex||!m)return!1;const U=$.atlasSide||l.atlasSide||Br,B=Math.floor(x/U),de=m.width|0,me=m.height|0;if(B<0||B>=l.atlasPagesN||!(de>0&&me>0))return!1;const De=m.data,je=new Uint8Array(de*me*4);for(let Oe=0;Oe<je.length;Oe+=4){const Se=De[Oe+3];Se===255?(je[Oe]=De[Oe],je[Oe+1]=De[Oe+1],je[Oe+2]=De[Oe+2],je[Oe+3]=255):Se>0&&(je[Oe]=(De[Oe]*Se+127)/255|0,je[Oe+1]=(De[Oe+1]*Se+127)/255|0,je[Oe+2]=(De[Oe+2]*Se+127)/255|0,je[Oe+3]=Se)}try{return $.queue.writeTexture({texture:$.atlasTex,origin:[u,x-B*U,B]},je,{bytesPerRow:de*4,rowsPerImage:me},[de,me,1]),!0}catch{return!1}}function Fo(u,x,m,$,U){const B=l.wgpuState;if(!B||B.lost||!B.atlasTex)return!1;const de=B.atlasSide||l.atlasSide||Br,me=Math.floor(x/de);try{return B.queue.writeTexture({texture:B.atlasTex,origin:[u,x-me*de,me]},U,{bytesPerRow:m*4,rowsPerImage:$},[m,$,1]),!0}catch{return!1}}function Oo(u){const x=l.wgpuState;if(!x||x.lost)return!1;const m=x.atlasSide||l.atlasSide||Br,$=Math.min(u,l.atlasPagesN),U=x.atlasTex,B=x.device,de=typeof B.pushErrorScope=="function"&&typeof B.popErrorScope=="function";let me=!1,De=null;try{if(de&&(B.pushErrorScope("validation"),B.pushErrorScope("out-of-memory"),B.pushErrorScope("internal"),me=!0),De=B.createTexture({size:[m,m,Math.max(1,u)],format:"rgba8unorm",usage:st|Mt|Nt}),U&&$>0){const Oe=B.createCommandEncoder();for(let Se=0;Se<$;Se++)Oe.copyTextureToTexture({texture:U,origin:[0,0,Se]},{texture:De,origin:[0,0,Se]},[m,m,1]);x.queue.submit([Oe.finish()])}const je=De.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,u)});if(me){me=!1;const Oe=x.gen,Se=Promise.all([B.popErrorScope(),B.popErrorScope(),B.popErrorScope()]);U&&(x.pendingAtlasTexes||(x.pendingAtlasTexes=new Set),x.pendingAtlasTexes.add(U)),x.atlasTex=De,x.atlasView=je,x.frameBg=null;let xt=!1;const Dt=Number(oe.env("INVAR_WEBGPU_TIMEOUT_MS")),qt=Number.isFinite(Dt)&&Dt>0?Dt:5e3,Bt=Tt=>{l.stopped||x.lost||l.deviceGen!==Oe||l.activeBackendKind!=="webgpu"||si(0,()=>Qt(Tt,!0))};let Wt=setTimeout(()=>{x.frameScopeTimers&&x.frameScopeTimers.delete(Wt),Wt=0,!xt&&(xt=!0,oe.log("invar webgpu atlas resize scope timed out"),Bt("wgpu-atlas-resize-timeout"))},qt);x.frameScopeTimers&&x.frameScopeTimers.add(Wt);const Xt=()=>{if(Wt){const Tt=Wt;Wt=0,x.frameScopeTimers&&x.frameScopeTimers.delete(Tt),clearTimeout(Tt)}};return Se.then(Tt=>{if(xt||(xt=!0,Xt(),l.stopped||x.lost||l.deviceGen!==Oe||l.activeBackendKind!=="webgpu"))return;const Jt=Tt.find(Boolean);if(Jt){oe.log("invar webgpu atlas resize scope error: "+(Jt.message||Jt)),Bt("wgpu-atlas-resize-error");return}if(U){x.pendingAtlasTexes&&x.pendingAtlasTexes.delete(U);try{U.destroy()}catch{}}},Tt=>{xt||(xt=!0,Xt(),oe.log("invar webgpu atlas resize scope rejected: "+Tt),Bt("wgpu-scope-rejected"))}),!0}if(U)try{U.destroy()}catch{}return x.atlasTex=De,x.atlasView=je,x.frameBg=null,!0}catch{if(me&&Promise.all([B.popErrorScope(),B.popErrorScope(),B.popErrorScope()]).catch(()=>{}),De)try{De.destroy()}catch{}return!1}}function Eo(u){const x=u&32768?-1:1,m=u>>10&31,$=u&1023;return m===0?x*Math.pow(2,-14)*($/1024):m===31?$?NaN:x*(1/0):x*Math.pow(2,m-15)*(1+$/1024)}async function Fl(u,x,m,$,U,B=null,de=null){const me=l.wgpuState;if(!me||me.lost||!u||!(x>0&&m>0))return null;const De=l.deviceGen,Oe=x*(U?8:4),Se=x*4,xt=Math.ceil(Oe/256)*256,Dt=xt*m,qt=me.device.createBuffer({size:Dt,usage:lo|nt});let Bt=null;try{const Wt=me.device.createCommandEncoder();let Xt=u;if(B&&de&&me.blitIntoView&&(Bt=me.device.createTexture({size:[x,m,1],format:de,usage:at|Nt}),me.blitIntoView(Wt,B,Bt.createView(),de,x,m,0,0),Xt=Bt),Wt.copyTextureToBuffer({texture:Xt},{buffer:qt,bytesPerRow:xt,rowsPerImage:m},[x,m,1]),me.queue.submit([Wt.finish()]),await qt.mapAsync(ao),l.deviceGen!==De||!l.wgpuState||l.wgpuState.lost){try{qt.unmap()}catch{}return null}const Tt=qt.getMappedRange(),Jt=new Uint8Array(Se*m);if(U){const Li=new Uint16Array(Tt),Bi=xt>>1;for(let Zt=0;Zt<m;Zt++){const ve=Zt*Bi,Lt=Zt*Se;for(let yt=0;yt<Se;yt++){const Wi=Eo(Li[ve+yt]);Jt[Lt+yt]=Wi>0?Wi>=1?255:Math.round(Wi*255):0}}}else{const Li=new Uint8Array(Tt);for(let Bi=0;Bi<m;Bi++){const Zt=Bi*xt,ve=Bi*Se;if($)for(let Lt=0;Lt<Se;Lt+=4)Jt[ve+Lt]=Li[Zt+Lt+2],Jt[ve+Lt+1]=Li[Zt+Lt+1],Jt[ve+Lt+2]=Li[Zt+Lt],Jt[ve+Lt+3]=Li[Zt+Lt+3];else Jt.set(Li.subarray(Zt,Zt+Se),ve)}}return qt.unmap(),{w:x,h:m,px:Jt}}catch{return null}finally{try{Bt&&Bt.destroy()}catch{}try{qt.destroy()}catch{}}}function No(u){const{adapter:x,device:m,coreMod:$,surfFmt:U}=u,B=$;let de=null,me="idle",De=null,je=null,Oe=null,Se=null,xt=null,Dt=null,qt=null,Bt=null;const Wt=()=>(Bt||(Bt=m.createShaderModule({label:"invar-blit",code:wo})),Bt),Xt=()=>(je||(je=m.createShaderModule({label:"invar-mip",code:yo})),je),Tt=()=>(Oe||(Oe=m.createShaderModule({label:"invar-post",code:go})),Oe),Jt=()=>(Se||(Se=m.createShaderModule({label:"invar-ad",code:bo})),Se),Li=()=>(xt||(xt=m.createShaderModule({label:"invar-mesh",code:ho})),xt),Bi=()=>(Dt||(Dt=m.createShaderModule({label:"invar-rect",code:Po})),Dt),Zt=()=>(qt||(qt=m.createShaderModule({label:"invar-glyph",code:To})),qt),ve=m.queue,Lt=m.limits||{},yt=Math.max(256,Lt.minUniformBufferOffsetAlignment||256),Wi=Math.ceil(624/yt)*yt,la=Wi/4,Ol=Math.ceil(176/yt)*yt,sa=Ol/4,El=Math.ceil(80/yt)*yt,aa=El/4,Nl=Math.ceil(96/yt)*yt,na=Nl/4,Il=Math.ceil(16/yt)*yt,oa=Il/4,ca=Math.ceil(80/yt)*yt,Ko=ca/4,ua=Math.ceil(64/yt)*yt,Yo=ua/4,Bl=Math.min(Lt.maxStorageBufferBindingSize||128*1024*1024,Lt.maxBufferSize||256*1024*1024),yi=m.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),Wl=m.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:624}},{binding:1,visibility:1,buffer:{type:"read-only-storage"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:3,visibility:2,sampler:{type:"filtering"}},{binding:4,visibility:1,buffer:{type:"read-only-storage"}}]}),Xr=m.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Jr=m.createBindGroupLayout({entries:[{binding:0,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:3,sampler:{type:"filtering"}}]}),Vl=m.createPipelineLayout({bindGroupLayouts:[Wl,Xr,Jr]}),Kl=m.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:176}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),fa=m.createPipelineLayout({bindGroupLayouts:[Kl]}),Yl=m.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,sampler:{type:"filtering"}}]}),pa=m.createPipelineLayout({bindGroupLayouts:[Yl]}),Hl=m.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:96}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,sampler:{type:"filtering"}}]}),da=m.createPipelineLayout({bindGroupLayouts:[Hl]}),ma=m.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Ho=m.createPipelineLayout({bindGroupLayouts:[ma]}),jl=new Map,$l=m.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}}]}),va=m.createPipelineLayout({bindGroupLayouts:[$l]}),Xl=new Map,Jl=m.createTexture({size:[1,1,1],format:"rgba8unorm",usage:st|Mt});ve.writeTexture({texture:Jl},new Uint8Array(4),{bytesPerRow:4,rowsPerImage:1},[1,1,1]);const Rr=Jl.createView(),jo=m.createBindGroup({layout:Xr,entries:[{binding:0,resource:Rr},{binding:1,resource:yi}]}),$o=m.createBindGroup({layout:Jr,entries:[{binding:0,resource:Rr},{binding:1,resource:Rr},{binding:2,resource:Rr},{binding:3,resource:yi}]}),Zl=Math.max(1,l.atlasPagesN),_a=Lt.maxTextureDimension3D|0;let ni=0,Ur=null;if(u.atlasTex&&u.atlasPages===Zl&&u.atlasSide>0)Ur=u.atlasTex,ni=u.atlasSide;else{if(u.atlasTex)try{u.atlasTex.destroy()}catch{}const e=u.atlasSide||l.atlasSideInitial(Br,Lt.maxTextureDimension2D|0);ni=e;let i=null;for(;ni>0;)try{Ur=m.createTexture({size:[ni,ni,Zl],format:"rgba8unorm",usage:st|Mt|Nt});break}catch(r){i=r,ni=l.atlasSideFallback(ni,_a)}if(!Ur)throw i||new Error("WebGPU atlas allocation failed");ni!==e&&oe.log("invar webgpu atlas fallback side="+ni+" (initial="+e+" max3d="+_a+")")}l.setAtlasSide(ni);const Xo=Ur.createView({dimension:"2d-array",arrayLayerCount:Zl});let Zr=4096*H*4;Zr>Bl&&(Zr=Math.floor(Bl/(H*4))*(H*4));let Jo=m.createBuffer({size:Math.max(H*4*16,Zr),usage:Zi|nt});const Zo=m.createBuffer({size:16,usage:Zi|nt}),ga=Lt.maxBufferSize||256*1024*1024;let Ql=Math.min(512,Math.max(16,Math.floor(ga/Wi))),Qo=m.createBuffer({size:Ql*Wi,usage:It|nt}),xa=new Float32Array(Ql*la),ec=new Int32Array(xa.buffer),es=256,tc=m.createBuffer({size:es*Ol,usage:It|nt}),ic=new Float32Array(es*sa),ts=128,rc=m.createBuffer({size:ts*El,usage:It|nt}),lc=new Float32Array(ts*aa),is=128,sc=m.createBuffer({size:is*Nl,usage:It|nt}),ac=new Float32Array(is*na),rs=64,nc=m.createBuffer({size:rs*Il,usage:It|nt}),oc=new Int32Array(rs*oa);const ba=new WeakMap,t={adapter:x,device:m,queue:ve,surfFmt:U,coreMod:$,atlasSide:ni,linearClamp:yi,bglFrame:Wl,bglImg:Xr,bglOpt:Jr,pipelineLayout:Vl,bglPost:Kl,postLayout:fa,bglAd:Yl,adLayout:pa,bglMesh:Hl,meshLayout:da,mipBgl:ma,mipPipelines:jl,getMipPipeline:null,bglBlit:$l,blitLayout:va,blitPipelines:Xl,blitIntoView:null,standTex:Jl,standView:Rr,standImgBg:jo,standOptBg:$o,atlasTex:Ur,atlasView:Xo,instBuf:Jo,instBufBytes:Zr,maxStorageBytes:Bl,instShadowU32:null,instShadowI32:null,instShadowF32:null,instShadowN:-1,instShadowWin:null,instShadowValid:!1,instShadowF32Ref:null,instShadowF32Gen:-1,uboAlign:yt,uboStride:Wi,uboFloats:la,uboCapSlots:Ql,maxUboBufBytes:ga,uboBuf:Qo,uboCpu:xa,uboI32:ec,uboShadowU32:null,uboShadowLen:0,uboShadowWin:null,uboShadowValid:!1,postUboStride:Ol,postUboFloats:sa,postUboCap:es,postUboBuf:tc,postUboCpu:ic,adUboStride:El,adUboFloats:aa,adUboCap:ts,adUboBuf:rc,adUboCpu:lc,meshUboStride:Nl,meshUboFloats:na,meshUboCap:is,meshUboBuf:sc,meshUboCpu:ac,blitUboStride:Il,blitUboFloats:oa,blitUboCap:rs,blitUboBuf:nc,blitUboI32:oc,blurCsUboStride:ca,blurCsUboFloats:Ko,blurCsUboCap:0,blurCsUboBuf:null,blurCsUboCpu:null,blurCsUboU32:null,blurCsMod:null,bglBlurCs:null,blurCsLayout:null,blurCsPipes:null,blurCsReady:!1,blurCsCompiling:!1,blurCsFailed:!1,cullDummyIdxBuf:Zo,cullUboStride:ua,cullUboFloats:Yo,cullUboCap:0,cullUboBuf:null,cullUboCpu:null,cullUboU32:null,cullUboShadowU32:null,cullUboShadowLen:0,cullUboShadowWin:null,cullUboShadowValid:!1,cullIdxBuf:null,cullIdxCap:0,wgCountsBuf:null,wgOffsetsBuf:null,cullWgCap:0,indirectBuf:null,indirectCap:0,cullCsMod:null,bglCullCs:null,cullCsLayout:null,cullCsPipes:null,cullCsReady:!1,cullCsCompiling:!1,cullCsFailed:!1,cullBg:null,cullRenderPipes:new Map,cullRenderPending:new Set,cullRenderFailed:new Set,meshVbo:null,meshVboBytes:0,meshIbo:null,meshIboBytes:0,frameBg:null,pipelines:new Map,pipeArr:new Array(512),fastPipes:new Map,postPipes:new Map,adPipes:new Map,meshPipes:new Map,pipelinePromises:new Map,pipelineJobs:new Map,pipelineQueue:[],pipelineWaiters:new Set,pipelineInFlight:0,glassAwaited:Gc,glassFailed:new Set,prewarmStarted:!1,prewarmTimer:0,frameScopeTimers:new Set,fullCoreTimer:0,fullCoreCancel:null,pendingMipmaps:[],pendingMipTex:new Set,mipBaseOnlyTex:new Set,mipmapFlushScheduled:!1,cancelPendingMipmap:e=>{if(e&&(t.pendingMipTex&&t.pendingMipTex.delete(e),t.mipBaseOnlyTex&&t.mipBaseOnlyTex.delete(e),!(!t.pendingMipmaps||t.pendingMipmaps.length===0)))for(let i=t.pendingMipmaps.length-1;i>=0;i--)t.pendingMipmaps[i].tex===e&&t.pendingMipmaps.splice(i,1)},lost:!1,gen:l.deviceGen};function ls(e){if(!e)return t.standImgBg;let i=ba.get(e);return i||(i=m.createBindGroup({layout:Xr,entries:[{binding:0,resource:e},{binding:1,resource:yi}]}),ba.set(e,i)),i}const cc=new WeakMap,uc=new WeakMap,fc=new WeakMap,pc=new WeakMap,dc=new WeakMap;function Dr(e,i,r){let s=e;for(let p=0;p<i.length-1;p++){let a=s.get(i[p]);a||(a=new WeakMap,s.set(i[p],a)),s=a}const n=i[i.length-1];let c=s.get(n);return c||(c=r(),s.set(n,c)),c}function mc(e,i,r){const s=e||t.standView,n=i||t.standView,c=r||t.standView;return s===t.standView&&n===t.standView&&c===t.standView?t.standOptBg:Dr(cc,[s,n,c],()=>m.createBindGroup({layout:Jr,entries:[{binding:0,resource:s},{binding:1,resource:n},{binding:2,resource:c},{binding:3,resource:yi}]}))}function Qr(){return t.frameBg||(t.frameBg=m.createBindGroup({layout:Wl,entries:[{binding:0,resource:{buffer:t.uboBuf,offset:0,size:624}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:t.atlasView},{binding:3,resource:t.linearClamp},{binding:4,resource:{buffer:t.cullIdxBuf||t.cullDummyIdxBuf}}]})),t.frameBg}function ha(e){const i=e*H*4;if(i>t.maxStorageBytes)return!1;if(i<=t.instBufBytes)return!0;let r=t.instBufBytes;for(;r<i;)r=Math.min(t.maxStorageBytes,r*2);if(r<i)return!1;try{t.instBuf.destroy()}catch{}return t.instBufBytes=r,t.instBuf=m.createBuffer({size:r,usage:Zi|nt}),t.frameBg=null,t.cullBg=null,_r(t),!0}function ss(e){if(e<=t.uboCapSlots)return!0;if(e*t.uboStride>t.maxUboBufBytes)return!1;let r=t.uboCapSlots;for(;r<e;)r*=2;if(r*t.uboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.uboStride)),r<e)return!1;try{t.uboBuf.destroy()}catch{}t.uboCapSlots=r,t.uboBuf=m.createBuffer({size:r*t.uboStride,usage:It|nt});const s=new Float32Array(r*t.uboFloats);return s.set(t.uboCpu),t.uboCpu=s,t.uboI32=new Int32Array(s.buffer),t.frameBg=null,gr(t),!0}const el=76007|1<<20|1<<21;function vc(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]===0&&e[i+25]===0&&e[i+26]===0&&e[i+27]===0)return!0;const s=e[i+5],n=s===0||s===16;if(!n&&s!==1&&s!==11||e[i+20]!==0||e[i+23]!==0||s===0&&e[i+22]!==0||e[i+32]!==0||e[i+35]!==0||!(r>=.25&&r<=16))return!1;const c=e[i],p=e[i+1],a=e[i+2],o=e[i+3],f=e[i+60],v=e[i+61],d=e[i+62],k=e[i+63];if(!(a>0&&o>0&&f<d&&v<k&&c>=-32768&&p>=-32768&&c+a<=32768&&p+o<=32768&&f>=-32768&&v>=-32768&&d<=32768&&k<=32768))return!1;const w=(n?1:0)+.5/r+.125,b=c-f-w,Y=p-v-w,N=d-(c+a)-w,V=k-(p+o)-w,M=1+2/r;for(let R=0;R<4;R++){const h=e[i+24+R];if(h===0)continue;const g=1.25*h;if(!(g>0&&g<=32768&&e[i+28+R]===1))return!1;const _=R===0||R===3?b:N,T=R<2?Y:V;if(_>g||T>g)continue;const y=Math.max(g-_,0),q=Math.max(g-T,0);if(!(g>M&&y*y+q*q<(g-M)*(g-M)))return!1}return!0}function _c(e,i){if(!l.fastRectOn)return!1;const r=i*H;return Math.round(e[r+5])===0&&e[r+6]<=0&&e[r+20]===0&&e[r+21]===0&&e[r+22]===0&&e[r+23]===0&&e[r+24]<=0&&e[r+25]<=0&&e[r+26]<=0&&e[r+27]<=0&&e[r+32]===0&&e[r+4]>=0&&e[r+36]===0&&e[r+37]===0&&e[r+38]===0&&e[r+39]===0&&e[r+44]===0&&e[r+45]===0&&e[r+46]===0&&e[r+47]===0&&e[r+53]===0&&e[r+55]===0&&e[r+57]===0&&e[r+59]===0}function ya(e,i,r,s,n,c,p){if(!(r>0&&s>0))return!1;const a=i*H;return Math.round(e[a+5])===0&&e[a+2]>0&&e[a+3]>0&&e[a+4]===0&&e[a+6]<=0&&e[a+20]===0&&e[a+21]===0&&e[a+22]===0&&e[a+23]===0&&e[a+24]<=0&&e[a+25]<=0&&e[a+26]<=0&&e[a+27]<=0&&e[a+32]===0&&e[a+36]===0&&e[a+37]===0&&e[a+38]===0&&e[a+39]===0&&e[a+44]===0&&e[a+45]===0&&e[a+46]===0&&e[a+47]===0&&e[a+53]===0&&e[a+55]===0&&e[a+57]===0&&e[a+59]===0&&e[a]<=0&&e[a+1]<=0&&e[a]+e[a+2]>=r&&e[a+1]+e[a+3]>=s&&e[a+16]<=0&&e[a+17]<=0&&e[a+18]>=r&&e[a+19]>=s&&Math.abs(e[a+11]-1)<=1e-6&&Math.abs(e[a+8]-n)<=1e-6&&Math.abs(e[a+9]-c)<=1e-6&&Math.abs(e[a+10]-p)<=1e-6}function as(e,i,r,s,n,c,p,a,o){let f=c,v=p,d=a,k=0,w=!1;if(i>0&&o===1&&l.fastRectOn&&r<=4096&&s<=4096&&Number.isInteger(n)&&n>=1&&n<=4&&e[0]===0&&e[1]===0&&e[2]*n===r&&e[3]*n===s&&e[11]===1&&(e[8]===0||e[8]===1)&&(e[9]===0||e[9]===1)&&(e[10]===0||e[10]===1)&&ya(e,0,r/n,s/n,e[8],e[9],e[10]))for(f=e[8],v=e[9],d=e[10],w=!0,k=1;k<i&&_c(e,k);){const b=k*H;if(e[b+8]!==f||e[b+9]!==v||e[b+10]!==d||e[b+11]!==1)break;k++}else if(o>=1&&n>0){const b=r/n,Y=s/n;for(;k<i&&ya(e,k,b,Y,c,p,a);)k++}return{clearR:f,clearG:v,clearB:d,start:k,usedOpaqueFillClear:w}}function wa(e,i,r,s=!1){const n=Math.min(r-1,i+(s?co:oo)+1);for(let c=i+1;c<=n;c++){const p=c*H,a=Math.round(e[p+5]);if(a===15){if(s){for(let f=40;f<60;f++)if(e[p+f]!==0)return-1}return c}if(!(a===0||a===2||s&&(a===1||a===3||a===11||a===16))||e[p+20]!==0)return-1}return-1}function gc(e,i,r,s,n){const c=e.blPyCache,p=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;if(!c||c.gamutP3!==p||c.tw!==r||c.th!==s||c.sc!==n||c.sigma!==i.sigma||c.w!==i.w||c.h!==i.h||c.blPyW!==e.blPyW||c.blPyH!==e.blPyH||!e.blPy?.[c.k]?.view||c.k!==Sl(i.sigma*n,3,!1).k||c.bits.length!==i.bits.length)return!1;if(c.px0===i.px0&&c.py0===i.py0&&c.pb0===i.pb0){for(let v=0;v<c.bits.length;v++)if(c.bits[v]!==i.bits[v])return!1;return!t.lost}if(oe.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const a=i.px0-c.px0,o=i.py0-c.py0;return i.pb0-c.pb0!==-o?!1:qn(c.bits,i.bits,a,o,n)&&!t.lost}function ns(){l.stripsOn=oe.env("INVAR_STRIPS")!=="0",l.fastRectOn=oe.env("INVAR_FAST_RECT")!=="0"}function tl(){return oe.env("INVAR_STRIPS")==="pieces"?0:uo}function Vi(e,i,r,s){return e[i+11]===0&&e[i+6]>0?!0:e[i+11]>0&&e[i+6]<=0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&(e[i+36]!==0||e[i+37]!==0||e[i+38]!==0||e[i+39]!==0)&&e[i+2]>0&&e[i+3]>0?e[i+2]*e[i+3]*r*r>=(s>Qs?s:Qs):!1}function il(e,i,r,s,n,c,p,a){if(!l.stripsOn)return!1;const o=i*H;if((e[o+20]|0)!==0)return!1;const f=Math.round(e[o+5]);if(f!==2&&!(f===0&&Vi(e,o,s,p))||f===0&&e[o+11]>0&&e[o+6]<=0&&!a)return!1;if(l.f32===e)return zr(i,r,s,0,0,n,c,xi,p)>=0;const d=l.f32;try{return l.f32=e,zr(i,r,s,0,0,n,c,xi,p)>=0}finally{l.f32=d}}function os(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]<=0&&e[i+25]<=0&&e[i+26]<=0&&e[i+27]<=0)return!0;if(!(r>0&&vc(e,i,r)))return!1;const s=Math.round(e[i+5]),n=(s===0||s===16?1:0)+1/r+.25,c=e[i],p=e[i+1],a=e[i+2],o=e[i+3];return c-n>=e[i+60]&&p-n>=e[i+61]&&c+a+n<=e[i+62]&&p+o+n<=e[i+63]}function Gr(e,i,r){return l.fastRectOn?Math.round(e[i+5])===0&&e[i+6]<=0&&e[i+20]===0&&e[i+21]===0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&os(e,i,r):!1}function Ar(e,i,r){return Math.round(e[i+5])===1&&(e[i+20]|0)===0&&e[i+4]<=.5&&e[i+6]===0&&e[i+23]>=0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&os(e,i,r)}function Ki(e,i,r){return!Ul.has(r)||e[i+23]<0||r===11&&e[i+23]!==0}function zi(e,i,r){return!(r!==0&&r!==1&&r!==3&&r!==11&&r!==16||e[i+23]<0||Ki(e,i,r))}function xc(e,i,r,s,n,c,p,a,o,f){const v=r*H;if(e[v+5]!==i[v+5])return!1;const d=Math.round(e[v+5]);if(e[v+20]!==i[v+20])return!1;const k=e[v+20]|0,w=e[v+23]<0,b=i[v+23]<0;return!(w!==b||b&&(d===7||d===2)&&e[v+6]!==0!=(i[v+6]!==0)||Ki(e,v,d)!==Ki(i,v,d)||zi(e,v,d)!==zi(i,v,d)||Vt(e,v,d,n)!==Vt(i,v,d,n)||d===0&&(a.fastRectReady&&Gr(e,v,n)!==Gr(i,v,n)||a.fastRectReady&&e[v+11]===0!=(i[v+11]===0))||k===0&&l.stripsOn&&(d===0||d===2)&&il(e,r,s,n,c,p,o,a.flatReady)!==il(i,r,s,n,c,p,o,f)||d===1&&a.fastGlyphReady&&Ar(e,v,n)!==Ar(i,v,n))}function cs(e,i,r){let s=0;const n=r-3;for(;s<n&&e[s]===i[s]&&e[s+1]===i[s+1]&&e[s+2]===i[s+2]&&e[s+3]===i[s+3];)s+=4;for(;s<r&&e[s]===i[s];)s++;if(s>=r)return{first:r,last:-1};let c=r-1;for(;c>s+3&&e[c]===i[c]&&e[c-1]===i[c-1]&&e[c-2]===i[c-2]&&e[c-3]===i[c-3];)c-=4;for(;c>s&&e[c]===i[c];)c--;return{first:s,last:c}}function Sr(e,i,r=null){if(!e||!e.wgpuView)return null;const s=e.wgpuTex;return s&&(t.pendingMipTex.size>0&&t.pendingMipTex.has(s)&&!(r&&r.has(s))||t.mipBaseOnlyTex.size>0&&t.mipBaseOnlyTex.has(s))?(e.wgpuView0||(e.wgpuView0=s.createView({baseMipLevel:0,mipLevelCount:1})),{view:e.wgpuView0,mips:1}):{view:e.wgpuView,mips:i}}function Sa(e,i=null){const r=e&&e.adTex?e.adTex[e.adCur].view:t.standView,s=e&&e.veilTex?e.veilTex[e.veilCur].view:t.standView,n=i||t.standView;return mc(n,r,s)}function us(e,i,r,s,n,c,p,a,o){o===void 0&&(o=tl());const f=i*H,v=e[f+20]|0,d=Math.round(e[f+5]),k=n?n[i]:0;if(v===0&&zi(e,f,d)){const V=!!(c&&d===0&&Gr(e,f,s)),M=!!(p&&d===1&&Ar(e,f,s));let R=!V&&!M&&Vt(e,f,d,s),h=d===0&&Vi(e,f,s,o)?1:0,g=i+1;for(;g<r&&(e[g*H+20]|0)===0;){const L=g*H,I=Math.round(e[L+5]);if(I!==d||n&&n[g]!==k||d===0&&c&&Gr(e,L,s)!==V||d===1&&p&&Ar(e,L,s)!==M||!zi(e,L,I))break;R&&!Vt(e,L,I,s)&&(R=!1),I===0&&Vi(e,L,s,o)&&h++,g++}const T=g<r&&(e[g*H+20]|0)===0&&(!n||n[g]===k)&&zi(e,g*H,Math.round(e[g*H+5]))&&!((V||M)&&g-i>=ta);if(!T||!a)return{start:i,end:g,pipeKind:d,fastTag:V?"rect":M?"glyph":"",runCore:!1,multi:!1,wantMulti:T,allShort:R,bandableCount:h};(V||M)&&(R=!0);let y=g,q=-1,S=-1;for(;y<r&&(e[y*H+20]|0)===0;){const L=y*H,I=Math.round(e[L+5]);if(n&&n[y]!==k||!zi(e,L,I))break;const G=I===0&&c&&Gr(e,L,s)?0:I===1&&p&&Ar(e,L,s)?1:-1;if(G>=0){if(G!==q&&(q=G,S=y),y-S+1>=ta){y=S;break}}else q=-1,S=-1;R&&!Vt(e,L,I,s)&&(R=!1),I===0&&Vi(e,L,s,o)&&h++,y++}return y===g?{start:i,end:g,pipeKind:d,fastTag:V?"rect":M?"glyph":"",runCore:!1,multi:!1,wantMulti:!1,allShort:R,bandableCount:h}:{start:i,end:y,pipeKind:-1,fastTag:"",runCore:!1,multi:!0,wantMulti:!0,allShort:R,bandableCount:h}}const w=Ki(e,f,d);let b=d!==9&&Vt(e,f,d,s),Y=v===0&&(d===2||d===0&&Vi(e,f,s,o))?1:0,N=i+1;for(;N<r&&(e[N*H+20]|0)===v;){const V=N*H,M=Math.round(e[V+5]);if(M===8||M===14||M===15||M!==d||Ki(e,V,M)!==w||n&&n[N]!==k)break;b&&!Vt(e,V,M,s)&&(b=!1),v===0&&(M===2||M===0&&Vi(e,V,s,o))&&Y++,N++}return{start:i,end:N,pipeKind:d,fastTag:"",runCore:w,multi:!1,wantMulti:!1,allShort:b,bandableCount:Y}}function fs(e,i){me="failed",i&&oe.log(i),queueMicrotask(()=>{!t.lost&&!l.stopped&&t.gen===e&&l.deviceGen===e&&l.activeBackendKind==="webgpu"&&(Ii(t),si(0,()=>Qt("wgpu-shader-compile-error",!0)))})}function ka(){if(me==="failed"||t.lost||l.stopped)return{mod:null,validPromise:Promise.resolve(null)};const e=t.gen;if(!de)try{de=m.createShaderModule({label:"invar-core-full",code:Co})}catch(i){return fs(e,"invar webgpu invar-core-full compile error: "+i),{mod:null,validPromise:Promise.resolve(null)}}if(!De){const i=de;me="validating",De=(async()=>{try{if(i&&typeof i.getCompilationInfo=="function"){const r=await Promise.race([i.getCompilationInfo(),new Promise((s,n)=>{t.fullCoreCancel=()=>s({__cancelled:!0});const c=()=>{if(hc()){t.fullCoreTimer=setTimeout(c,sl());return}t.fullCoreTimer=0,t.fullCoreCancel=null,n(new Error("invar-core-full compile timeout"))};t.fullCoreTimer=setTimeout(c,sl())})]).finally(()=>{t.fullCoreTimer&&(clearTimeout(t.fullCoreTimer),t.fullCoreTimer=0),t.fullCoreCancel=null});if(r&&r.__cancelled)return me="failed",null;if(r&&Array.isArray(r.messages)&&r.messages.some(s=>s&&s.type==="error")){const s=r.messages.filter(n=>n&&n.type==="error").map(n=>`${n.lineNum}:${n.linePos} ${n.message}`).join("; ");return fs(e,"invar webgpu invar-core-full compile error: "+s),null}}return t.lost||l.stopped||t.gen!==e||l.deviceGen!==e?(me="failed",null):(me="validated",i)}catch(r){return fs(e,"invar webgpu invar-core-full compile error: "+r),null}})()}return{mod:de,validPromise:De}}function bc(){return me==="validated"&&de?Promise.resolve(de):ka().validPromise}function hc(){if(t.fullCoreSync)return!1;let e=!1;for(const i of t.pipelineJobs.values())if(i.useCore){if(!i.late)return!1;e=!0}return e}function yc(){return t.fullCoreSync=!0,ka().mod}function ps(e,i){const r=e==="glyph"?Zt():Bi();return{layout:Vl,vertex:{module:r,entryPoint:e==="glyph"?"vs_glyph":"vs_rect"},fragment:{module:r,entryPoint:e==="flat"?"fs_flat":e==="rect"?"fs_rect":"fs_glyph",targets:[{format:i,blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function rl(e,i,r,s,n=!1){const c=e===-1?31:e;if(c<0||c>31)return-1;const p=i===U?0:i==="rgba8unorm"?4:-1;return p<0?-1:(n?256:0)|c<<3|p|(r==="destout"?2:0)|(s?1:0)}function Vt(e,i,r,s=0){return!((el&1<<r)===0||e[i+32]!==0||!os(e,i,s)||e[i+53]!==0||e[i+55]!==0||e[i+57]!==0||e[i+59]!==0||(r===0||r===5)&&(e[i+21]!==0||e[i+22]!==0||e[i+23]!==0))}function ll(e,i,r,s=!1,n=null){const c=n||B;return{layout:Vl,vertex:{module:c,entryPoint:"vs_main"},fragment:{module:c,entryPoint:"fs_main",constants:s?{ONE_KIND:e,SHORT_CLIP:!0}:{ONE_KIND:e},targets:[{format:i,blend:r==="destout"?{color:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"}}:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function sl(){const e=Number(oe.env("INVAR_WEBGPU_TIMEOUT_MS"));return Number.isFinite(e)&&e>0?e:5e3}function al(e){if(e.timer||e.finished||t.lost||l.stopped)return;const i=t.gen;e.timer=setTimeout(()=>{if(e.timer=0,!(e.finished||t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)){if(e.late){e.overdue=!0,e.inFlight&&(e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),oe.log("invar webgpu glass pipeline overdue ("+e.key+"): drawn without it"),Qi();return}if(e.timedOut=!0,e.finished=!0,e.inFlight)e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1);else{const r=t.pipelineQueue.indexOf(e);r>=0&&t.pipelineQueue.splice(r,1)}l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.pipelinePromises.delete(e.key),e.settle(null),e.urgent?(Ii(t),!t.lost&&!l.stopped&&t.gen===i&&l.deviceGen===i&&l.activeBackendKind==="webgpu"&&si(0,()=>Qt("wgpu-pipeline-timeout:"+e.key,!0))):Qi()}},sl())}function Qi(){if(t.lost||l.stopped||t.gen!==l.deviceGen){Ii(t);return}for(;t.pipelineInFlight<ia&&t.pipelineQueue.length>0;){const e=l.wgpuFramePipelinesPending>0?t.pipelineQueue.findIndex(n=>!n.late):0;if(e<0)break;const i=t.pipelineQueue.splice(e,1)[0];if(i.finished)continue;if(t.lost||l.stopped||t.gen!==l.deviceGen){i.timer&&(clearTimeout(i.timer),i.timer=0),i.finished=!0,i.settle(null),Ii(t);return}i.inFlight=!0,t.pipelineInFlight++,i.late&&al(i);const r=t.gen;let s;try{if(i.fastTag){const n=ps(i.fastTag,i.format);s=typeof m.createRenderPipelineAsync=="function"?m.createRenderPipelineAsync(n):Promise.resolve(m.createRenderPipeline(n))}else if(i.useCore&&me!=="validated")s=bc().then(n=>{if(!n||i.finished||i.timedOut||t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return null;const c=ll(i.kind,i.format,i.blendMode,i.shortClip,n);return typeof m.createRenderPipelineAsync=="function"?m.createRenderPipelineAsync(c):m.createRenderPipeline(c)});else{const n=i.useCore?de:B,c=ll(i.kind,i.format,i.blendMode,i.shortClip,n);s=typeof m.createRenderPipelineAsync=="function"?m.createRenderPipelineAsync(c):Promise.resolve(m.createRenderPipeline(c))}}catch(n){s=Promise.reject(n)}s.then(n=>{if(i.finished||i.timedOut)return;i.finished=!0;const c=i.inFlight;if(i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),c&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.lost||l.stopped||t.gen!==r||l.deviceGen!==r){i.settle(null),Ii(t);return}if(!n){t.pipelinePromises.delete(i.key),i.settle(null),i.urgent?(Ii(t),si(0,()=>Qt("wgpu-pipeline-null:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),Qi());return}i.fastTag?t.fastPipes.set(i.fastTag+":"+i.format,n):(t.pipelines.set(i.key,n),i.idx>=0&&(t.pipeArr[i.idx]=n)),t.pipelinePromises.delete(i.key),i.settle(n),Qi(),l.wgpuFramePipelinesPending===0&&oe.requestFrame()},n=>{if(i.finished||i.timedOut)return;i.finished=!0;const c=i.inFlight;i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),c&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.pipelinePromises.delete(i.key),oe.log("invar webgpu pipeline error ("+i.key+"): "+n),i.settle(null),i.urgent?(Ii(t),!t.lost&&!l.stopped&&t.gen===r&&l.deviceGen===r&&l.activeBackendKind==="webgpu"&&si(0,()=>Qt("wgpu-pipeline-error:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),Qi())})}}function Qe(e,i,r,s=!1,n=!1,c=!1,p=!1){br(e)||(c=!0);const a=rl(e,i,r,n,c);if(a>=0){const k=t.pipeArr[a];if(k)return Promise.resolve(k)}const o=`${e}:${i}:${r}:${n?1:0}:${c?1:0}`,f=t.pipelines.get(o);if(f)return a>=0&&(t.pipeArr[a]=f),Promise.resolve(f);if(t.lost||l.stopped)return Promise.resolve(null);const v=t.pipelinePromises.get(o);if(v){if(s){const k=t.pipelineJobs.get(o);k&&!k.finished&&(k.urgent||(k.late=k.overdue=!1,k.urgent=!0,l.wgpuFramePipelinesPending++),al(k));const w=t.pipelineQueue.findIndex(b=>b.key===o);if(w>0){const[b]=t.pipelineQueue.splice(w,1);t.pipelineQueue.unshift(b)}}return v}l.wgpuPipelinesPending++,s&&l.wgpuFramePipelinesPending++;const d=new Promise(k=>{let w=!1;const b=N=>{w||(w=!0,t.pipelineWaiters.delete(b),k(N))};t.pipelineWaiters.add(b);const Y={key:o,idx:a,kind:e,format:i,blendMode:r,shortClip:n,useCore:c,urgent:s,late:p,resolve:b,settle:b,timer:0,inFlight:!1,finished:!1,timedOut:!1,overdue:!1};t.pipelineJobs.set(o,Y),p||al(Y),s||p?t.pipelineQueue.unshift(Y):t.pipelineQueue.push(Y),Qi()});return t.pipelinePromises.set(o,d),d}function N0(e,i,r,s=!1,n=!1){br(e)||(n=!0);const c=rl(e,i,r,s,n);if(c>=0){const o=t.pipeArr[c];if(o)return o}const p=`${e}:${i}:${r}:${s?1:0}:${n?1:0}`,a=t.pipelines.get(p);return a?(c>=0&&(t.pipeArr[c]=a),a):(Qe(e,i,r,!0,s,n),null)}function Mi(e,i){const r=e+":"+i,s=t.fastPipes.get(r);if(s)return Promise.resolve(s);if(t.lost||l.stopped)return Promise.resolve(null);const n="fast:"+r,c=t.pipelinePromises.get(n);if(c)return c;l.wgpuPipelinesPending++;const p=new Promise(a=>{let o=!1;const f=d=>{o||(o=!0,t.pipelineWaiters.delete(f),a(d))};t.pipelineWaiters.add(f);const v={key:n,idx:-1,kind:-1,fastTag:e,format:i,blendMode:"premul",shortClip:!1,urgent:!1,resolve:f,settle:f,timer:0,inFlight:!1,finished:!1,timedOut:!1};t.pipelineJobs.set(n,v),al(v),t.pipelineQueue.push(v),Qi()});return t.pipelinePromises.set(n,p),p}function Ri(e,i,r=!1){const s=e+":"+i,n=t.fastPipes.get(s);if(n)return n;if(r)try{const c=m.createRenderPipeline(ps(e,i));return t.fastPipes.set(s,c),c}catch{return null}return l.firstFrameSubmitted&&Mi(e,i),null}function Rt(e,i,r,s=!1,n=!1){br(e)||(n=!0);const c=rl(e,i,r,s,n);if(c>=0&&t.pipeArr[c])return!0;const p=`${e}:${i}:${r}:${s?1:0}:${n?1:0}`,a=t.pipelines.get(p);return a?(c>=0&&(t.pipeArr[c]=a),!0):!1}function ds(){if(t.prewarmStarted||t.lost||l.stopped||t.gen!==l.deviceGen)return;t.prewarmStarted=!0;const e=t.gen,i=[()=>Mi("rect",U),()=>Mi("flat",U),()=>Mi("glyph",U),()=>Qe(-1,U,"premul",!1,!1,!1),()=>Qe(-1,U,"premul",!1,!0,!1)];for(const n of Rl)i.push(()=>Qe(n,U,"premul",!1,!1,!1));for(const n of[0,1,2,11,16])i.push(()=>Qe(n,U,"premul",!1,!0,!1));if(U!=="rgba8unorm"){i.push(()=>Qe(-1,"rgba8unorm","premul",!1,!1,!1));for(const n of Rl)i.push(()=>Qe(n,"rgba8unorm","premul",!1,!1,!1))}let r=0;const s=()=>{if(t.prewarmTimer=0,t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")return;let n=0;for(;r<i.length&&n<2&&t.pipelineQueue.length<ia;)i[r++](),n++;r<i.length&&(t.prewarmTimer=setTimeout(s,32))};t.prewarmTimer=setTimeout(s,120)}async function wc({requireKind0:e=!1,minimal:i=!1}={}){const r=[];if(i&&!e){r.push(Mi("rect",U)),r.push(Mi("glyph",U));for(const c of vo)r.push(Qe(c,U,"premul",!1,!1,!1))}else{r.push(Mi("rect",U)),r.push(Mi("flat",U)),r.push(Mi("glyph",U));const c=U==="rgba8unorm"?["rgba8unorm"]:[U,"rgba8unorm"];for(const p of c){r.push(Qe(-1,p,"premul",!1,!1,!1)),p===U&&r.push(Qe(-1,p,"premul",!1,!0,!1));for(const a of mo){const o=e&&p===U&&a===0,f=!Ul.has(a);r.push(Qe(a,p,a===9?"destout":"premul",o,!1,f)),!f&&(a===0||a===11)&&r.push(Qe(a,p,"premul",!1,!1,!0)),p===U&&(a===0||a===1||a===2||a===7||a===11||a===16)&&r.push(Qe(a,p,"premul",!1,!0,f))}}}const s=t.gen;Ai&&r.push(Ai);const n=m.lost&&typeof m.lost.then=="function"?m.lost.then(()=>"lost"):new Promise(()=>{});await Promise.race([Promise.all(r).then(()=>"done"),n]),e&&!l.stopped&&!t.lost&&l.deviceGen===s&&l.activeBackendKind==="webgpu"&&(t.pipelines.has("0:"+U+":premul:0:0")||si(0,()=>Qt("wgpu-pipeline-error:0:"+U,!0)))}function Sc(e,i,r,s){const n=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(!(i>0&&r>0)||i>n||r>n)return!1;if(!e.cv||e.cv.w!==i||e.cv.h!==r){if(e.cv&&e.cv.tex)try{e.cv.tex.destroy()}catch{}if(e.cv2&&e.cv2.tex){try{e.cv2.tex.destroy()}catch{}e.cv2=null}const c=m.createTexture({size:[i,r,1],format:U,usage:at|st});e.cv={tex:c,view:c.createView(),w:i,h:r},e.cvOk=!1}if(s&&(!e.cv2||e.cv2.w!==i||e.cv2.h!==r)){if(e.cv2&&e.cv2.tex)try{e.cv2.tex.destroy()}catch{}const c=m.createTexture({size:[i,r,1],format:U,usage:at|st});e.cv2={tex:c,view:c.createView(),w:i,h:r}}return!0}function nl(e){if(e<=t.blitUboCap)return 1;if(e*t.blitUboStride>t.maxUboBufBytes)return 0;let r=t.blitUboCap;for(;r<e;)r*=2;if(r*t.blitUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blitUboStride)),r<e)return 0;try{t.blitUboBuf.destroy()}catch{}t.blitUboCap=r,t.blitUboBuf=m.createBuffer({size:r*t.blitUboStride,usage:It|nt});const s=new Int32Array(r*t.blitUboFloats);return s.set(t.blitUboI32),t.blitUboI32=s,2}function ms(e){let i=Xl.get(e);if(!i){const r=Wt();i=Fr("blit:"+e,{layout:va,vertex:{module:r,entryPoint:"vs_blit"},fragment:{module:r,entryPoint:"fs_blit",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),Xl.set(e,i)}return i}function vs(e){return Dr(pc,[t.blitUboBuf,e],()=>m.createBindGroup({layout:$l,entries:[{binding:0,resource:{buffer:t.blitUboBuf,offset:0,size:16}},{binding:1,resource:e}]}))}function ol(e,i,r,s,n,c,p,a,o,f=null){const v=i.blitCursor++,d=nl(i.blitCursor);if(d===0)return-1;d===2&&(i.grew=!0);const k=v*t.blitUboFloats;t.blitUboI32[k+0]=a|0,t.blitUboI32[k+1]=o|0,t.blitUboI32[k+2]=0,t.blitUboI32[k+3]=0;const w=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return w.setViewport(0,0,c,p,0,1),f?w.setScissorRect(f[0],f[1],f[2],f[3]):w.setScissorRect(0,0,c,p),w.setPipeline(ms(n)),w.setBindGroup(0,vs(r),[v*t.blitUboStride]),w.draw(3,1,0,0),w.end(),1}t.blitIntoView=(e,i,r,s,n,c,p,a)=>{t.blitUboI32[0]=p|0,t.blitUboI32[1]=a|0,t.blitUboI32[2]=0,t.blitUboI32[3]=0,ve.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,4));const o=e.beginRenderPass({colorAttachments:[{view:r,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});o.setViewport(0,0,n,c,0,1),o.setScissorRect(0,0,n,c),o.setPipeline(ms(s)),o.setBindGroup(0,vs(i),[0]),o.draw(3,1,0,0),o.end()};function qr(e,i,r,s,n,c,p,a){let o=!0;for(;o&&s>i&&n>r;){o=!1;for(let f=0;f<a.length&&s>i&&n>r;f++){const v=a[f];v[0]<=i&&v[2]>=s&&(v[1]<=r&&v[3]>r&&(r=v[3],o=!0),v[3]>=n&&v[1]<n&&(n=v[1],o=!0)),n>r&&v[1]<=r&&v[3]>=n&&(v[0]<=i&&v[2]>i&&(i=v[2],o=!0),v[2]>=s&&v[0]<s&&(s=v[0],o=!0))}}s>i&&n>r&&e.push([i,r,s-i,n-r,c,p])}function kc(e,i,r,s,n,c,p,a){if(!(n>0&&c>0)||Js())return!1;const{bx0:o,bx1:f,dx:v}=a,d=c-a.by1Gl,k=c-a.by0Gl,w=-a.dy,b=f-o,Y=k-d;if(b<=0||Y<=0||Math.abs(v)>=b||Math.abs(w)>=Y)return!1;const N=[];for(let q=0;q<p.length;q++){const S=p[q],L=Math.max(0,S[0]),I=Math.max(0,S[1]),G=Math.min(n,S[0]+S[2]),J=Math.min(c,S[1]+S[3]);G>L&&J>I&&N.push([L,I,G,J])}const V=[];d>0&&qr(V,0,0,n,d,0,0,N),k<c&&qr(V,0,k,n,c,0,0,N),o>0&&qr(V,0,d,o,k,0,0,N),f<n&&qr(V,f,d,n,k,0,0,N);const M=Math.max(o,o+v),R=Math.min(f,f+v),h=Math.max(d,d+w),g=Math.min(k,k+w);if(R>M&&g>h&&qr(V,M,h,R,g,-v,-w,N),V.length===0)return!0;const _=nl(i.blitCursor+V.length);if(_===0)return!1;_===2&&(i.grew=!0);const T=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});T.setViewport(0,0,n,c,0,1),T.setPipeline(ms(U));const y=vs(r);for(let q=0;q<V.length;q++){const S=V[q],L=i.blitCursor++,I=L*t.blitUboFloats;t.blitUboI32[I+0]=S[4]|0,t.blitUboI32[I+1]=S[5]|0,t.blitUboI32[I+2]=0,t.blitUboI32[I+3]=0,T.setScissorRect(S[0],S[1],S[2],S[3]),T.setBindGroup(0,y,[L*t.blitUboStride]),T.draw(3,1,0,0)}return T.end(),!0}function _s(e){if(e<=t.postUboCap)return 1;if(e*t.postUboStride>t.maxUboBufBytes)return 0;let r=t.postUboCap;for(;r<e;)r*=2;if(r*t.postUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.postUboStride)),r<e)return 0;try{t.postUboBuf.destroy()}catch{}t.postUboCap=r,t.postUboBuf=m.createBuffer({size:r*t.postUboStride,usage:It|nt});const s=new Float32Array(r*t.postUboFloats);return s.set(t.postUboCpu),t.postUboCpu=s,2}function gs(e){if(e<=t.blurCsUboCap&&t.blurCsUboBuf)return 1;if(e*t.blurCsUboStride>t.maxUboBufBytes)return 0;let r=Math.max(64,t.blurCsUboCap||64);for(;r<e;)r*=2;if(r*t.blurCsUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blurCsUboStride)),r<e)return 0;const s=!!t.blurCsUboBuf;try{t.blurCsUboBuf&&t.blurCsUboBuf.destroy()}catch{}t.blurCsUboCap=r,t.blurCsUboBuf=m.createBuffer({size:r*t.blurCsUboStride,usage:It|nt});const n=new Float32Array(r*t.blurCsUboFloats);return t.blurCsUboCpu&&n.set(t.blurCsUboCpu),t.blurCsUboCpu=n,t.blurCsUboU32=new Uint32Array(n.buffer),s?2:1}function Cc(){if(t.blurCsFailed||t.lost||l.stopped)return!1;if(t.bglBlurCs&&t.blurCsLayout&&t.blurCsMod)return!0;if(typeof m.createComputePipelineAsync!="function")return t.blurCsFailed=!0,!1;const e=typeof m.pushErrorScope=="function"&&typeof m.popErrorScope=="function",i=t.gen;e&&(m.pushErrorScope("validation"),m.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglBlurCs=m.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:r,sampler:{type:"filtering"}},{binding:4,visibility:r,storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}]}),t.blurCsLayout=m.createPipelineLayout({bindGroupLayouts:[t.bglBlurCs]}),t.blurCsMod=m.createShaderModule({label:"invar-blur-cs",code:xo})}catch(r){return e&&Promise.all([m.popErrorScope(),m.popErrorScope()]).catch(()=>{}),t.blurCsFailed=!0,t.blurCsReady=!1,oe.log("invar webgpu blur compute setup failed (staying on render pass): "+r),!1}return e&&Promise.all([m.popErrorScope(),m.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const s=r&&r.find(Boolean);s&&(t.blurCsFailed=!0,t.blurCsReady=!1,oe.log("invar webgpu blur compute setup scope error (staying on render pass): "+(s.message||s)))},()=>{}),!0}function Pc(){if(t.blurCsReady||t.blurCsCompiling||t.blurCsFailed||t.lost||l.stopped||!Cc())return;t.blurCsCompiling=!0;const e=t.gen,i=["cs_down2_crop","cs_down4_crop","cs_blur_hv","cs_blur_hv_wide","cs_blur_hv_dual"];Promise.all(i.map(r=>m.createComputePipelineAsync({layout:t.blurCsLayout,compute:{module:t.blurCsMod,entryPoint:r}}))).then(r=>{if(t.blurCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(s=>!s)){t.blurCsFailed=!0;return}t.blurCsPipes={down2:r[0],down4:r[1],blurHv:r[2],blurHvWide:r[3],blurHvDual:r[4]},t.blurCsReady=!0}},r=>{t.blurCsCompiling=!1,t.blurCsFailed=!0,oe.log("invar webgpu blur compute compile failed (staying on render pass): "+r)})}function er(e){if(!(e>.3))return!0;const i=Math.ceil(e*3);return i+(i&1)<=ro}function xs(e=!1){return oe.env("INVAR_WEB_COMPUTE_BLUR")==="0"||t.blurCsFailed||t.lost||l.stopped?!1:t.blurCsReady&&t.blurCsPipes?!0:(e||Pc(),!1)}function Tc(){if(t.cullCsFailed||t.lost||l.stopped)return!1;if(t.bglCullCs&&t.cullCsLayout&&t.cullCsMod)return!0;if(typeof m.createComputePipelineAsync!="function")return t.cullCsFailed=!0,!1;const e=typeof m.pushErrorScope=="function"&&typeof m.popErrorScope=="function",i=t.gen;e&&(m.pushErrorScope("validation"),m.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglCullCs=m.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:64}},{binding:1,visibility:r,buffer:{type:"read-only-storage"}},{binding:2,visibility:r,buffer:{type:"storage"}},{binding:3,visibility:r,buffer:{type:"storage"}},{binding:4,visibility:r,buffer:{type:"storage"}},{binding:5,visibility:r,buffer:{type:"storage"}}]}),t.cullCsLayout=m.createPipelineLayout({bindGroupLayouts:[t.bglCullCs]}),t.cullCsMod=m.createShaderModule({label:"invar-cull-cs",code:So})}catch(r){return e&&Promise.all([m.popErrorScope(),m.popErrorScope()]).catch(()=>{}),t.cullCsFailed=!0,t.cullCsReady=!1,oe.log("invar webgpu cull compute setup failed (staying on direct draw): "+r),!1}return e&&Promise.all([m.popErrorScope(),m.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const s=r&&r.find(Boolean);s&&(t.cullCsFailed=!0,t.cullCsReady=!1,oe.log("invar webgpu cull compute setup scope error (staying on direct draw): "+(s.message||s)))},()=>{}),!0}function Lc(){if(t.cullCsReady||t.cullCsCompiling||t.cullCsFailed||t.lost||l.stopped||!Tc())return;t.cullCsCompiling=!0;const e=t.gen,i=["cs_cull_count","cs_cull_scan","cs_cull_scatter"];Promise.all(i.map(async r=>m.createComputePipelineAsync({layout:t.cullCsLayout,compute:{module:t.cullCsMod,entryPoint:r}}))).then(r=>{if(t.cullCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(s=>!s)){t.cullCsFailed=!0;return}t.cullCsPipes={count:r[0],scan:r[1],scatter:r[2]},t.cullCsReady=!0}},r=>{t.cullCsCompiling=!1,t.cullCsFailed=!0,oe.log("invar webgpu cull compute compile failed (staying on direct draw): "+r)})}function zc(e=!1){return!vr()||t.cullCsFailed||t.lost||l.stopped?!1:t.cullCsReady&&t.cullCsPipes?!0:(e||Lc(),!1)}function Mc(e,i){const r=`fast:${e}:${i}`,s=t.cullRenderPipes.get(r);if(s)return s;if(t.cullRenderFailed.has(r)||t.cullRenderPending.has(r)||t.lost||l.stopped)return null;if(typeof m.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(r),null;t.cullRenderPending.add(r);const n=t.gen;let c;try{const p=ps(e,i);p.vertex={...p.vertex,constants:{USE_CULL_IDX:!0}},c=m.createRenderPipelineAsync(p)}catch(p){return t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),oe.log("invar webgpu cull fast pipeline error ("+r+"): "+p),null}return c.then(p=>{if(t.cullRenderPending.delete(r),!(t.lost||l.stopped||t.gen!==n||l.deviceGen!==n||l.activeBackendKind!=="webgpu")){if(!p){t.cullRenderFailed.add(r);return}t.cullRenderPipes.set(r,p)}},p=>{t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),oe.log("invar webgpu cull fast pipeline compile failed ("+r+"): "+p)}),null}function Rc(e,i,r,s){const n=`basic:${e}:${i}:${r}:${s?1:0}`,c=t.cullRenderPipes.get(n);if(c)return c;if(t.cullRenderFailed.has(n)||t.cullRenderPending.has(n)||t.lost||l.stopped)return null;if(typeof m.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(n),null;t.cullRenderPending.add(n);const p=t.gen;let a;try{const o=ll(e,i,r,s,B);o.vertex={...o.vertex,constants:{USE_CULL_IDX:!0}},a=m.createRenderPipelineAsync(o)}catch(o){return t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),oe.log("invar webgpu cull basic pipeline error ("+n+"): "+o),null}return a.then(o=>{if(t.cullRenderPending.delete(n),!(t.lost||l.stopped||t.gen!==p||l.deviceGen!==p||l.activeBackendKind!=="webgpu")){if(!o){t.cullRenderFailed.add(n);return}t.cullRenderPipes.set(n,o)}},o=>{t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),oe.log("invar webgpu cull basic pipeline compile failed ("+n+"): "+o)}),null}function bs(e,i,r){let s=!1;if(Math.max(16,e*4)>t.maxStorageBytes)return 0;if(!t.cullIdxBuf||e>t.cullIdxCap){const o=!!t.cullIdxBuf;let f=Math.max(65536,t.cullIdxCap||65536);for(;f<e;)f*=2;if(f*4>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/4)),f<e)return 0;if(t.cullIdxBuf)try{t.cullIdxBuf.destroy()}catch{}t.cullIdxCap=f,t.cullIdxBuf=m.createBuffer({size:f*4,usage:Zi|nt}),t.frameBg=null,t.cullBg=null,o&&(s=!0)}if(Math.max(16,i*4)>t.maxStorageBytes)return 0;if(!t.wgCountsBuf||!t.wgOffsetsBuf||i>t.cullWgCap){const o=!!t.wgCountsBuf;let f=Math.max(512,t.cullWgCap||512);for(;f<i;)f*=2;if(f*4>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/4)),f<i)return 0;if(t.wgCountsBuf)try{t.wgCountsBuf.destroy()}catch{}if(t.wgOffsetsBuf)try{t.wgOffsetsBuf.destroy()}catch{}t.cullWgCap=f,t.wgCountsBuf=m.createBuffer({size:f*4,usage:Zi|nt}),t.wgOffsetsBuf=m.createBuffer({size:f*4,usage:Zi|nt}),t.cullBg=null,o&&(s=!0)}if(Math.max(64,r*16)>t.maxStorageBytes)return 0;if(!t.indirectBuf||r>t.indirectCap){const o=!!t.indirectBuf;let f=Math.max(64,t.indirectCap||64);for(;f<r;)f*=2;if(f*16>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/16)),f<r)return 0;if(t.indirectBuf)try{t.indirectBuf.destroy()}catch{}t.indirectCap=f,t.indirectBuf=m.createBuffer({size:f*16,usage:Zi|so|nt}),t.cullBg=null,o&&(s=!0)}if(Math.max(t.cullUboStride,r*t.cullUboStride)>t.maxUboBufBytes)return 0;if(!t.cullUboBuf||r>t.cullUboCap){const o=!!t.cullUboBuf;let f=Math.max(64,t.cullUboCap||64);for(;f<r;)f*=2;if(f*t.cullUboStride>t.maxUboBufBytes&&(f=Math.floor(t.maxUboBufBytes/t.cullUboStride)),f<r)return 0;if(t.cullUboBuf)try{t.cullUboBuf.destroy()}catch{}t.cullUboCap=f,t.cullUboBuf=m.createBuffer({size:f*t.cullUboStride,usage:It|nt});const v=new Float32Array(f*t.cullUboFloats);t.cullUboCpu&&v.set(t.cullUboCpu),t.cullUboCpu=v,t.cullUboU32=new Uint32Array(v.buffer),t.cullBg=null,xr(t),o&&(s=!0)}return s?2:1}function Ca(){return t.cullBg||(t.cullBg=m.createBindGroup({layout:t.bglCullCs,entries:[{binding:0,resource:{buffer:t.cullUboBuf,offset:0,size:64}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:{buffer:t.wgCountsBuf}},{binding:3,resource:{buffer:t.wgOffsetsBuf}},{binding:4,resource:{buffer:t.indirectBuf}},{binding:5,resource:{buffer:t.cullIdxBuf}}]})),t.cullBg}function it(e,i,r,s,n,c,p,a,o,f,v,d,k,w=0,b=null,Y=0,N=0,V=0,M=0,R=0,h=0,g=0,_=0,T=0){const y=i.blurCsCursor++,q=gs(i.blurCsCursor);if(q===0)return-1;q===2&&(i.grew=!0);const S=y*t.blurCsUboFloats,L=t.blurCsUboCpu,I=t.blurCsUboU32;I[S+0]=o>>>0,I[S+1]=f>>>0,I[S+2]=d>>>0,I[S+3]=k>>>0,L[S+4]=p,L[S+5]=a,L[S+6]=1/n,L[S+7]=1/c,L[S+8]=w,L[S+9]=Y,L[S+10]=N,L[S+11]=T,L[S+12]=V,L[S+13]=M,L[S+14]=R,L[S+15]=h,L[S+16]=g,L[S+17]=_,L[S+18]=0,L[S+19]=0;const G=b||t.standView,J=Dr(dc,[t.blurCsUboBuf,s,G,v],()=>m.createBindGroup({layout:t.bglBlurCs,entries:[{binding:0,resource:{buffer:t.blurCsUboBuf,offset:0,size:80}},{binding:1,resource:s},{binding:2,resource:G},{binding:3,resource:yi},{binding:4,resource:v}]}));e.setPipeline(r),e.setBindGroup(0,J,[y*t.blurCsUboStride]);const ne=r===t.blurCsPipes.blurHv||r===t.blurCsPipes.blurHvWide||r===t.blurCsPipes.blurHvDual,O=T?d+2:d,P=T?k+2:k,C=ne?O+3>>2:O+15>>4,D=ne?P+63>>6:P+15>>4;return e.dispatchWorkgroups(Math.max(1,C),Math.max(1,D),1),1}function hs(e){if(e<=t.adUboCap)return 1;if(e*t.adUboStride>t.maxUboBufBytes)return 0;let r=t.adUboCap;for(;r<e;)r*=2;if(r*t.adUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.adUboStride)),r<e)return 0;try{t.adUboBuf.destroy()}catch{}t.adUboCap=r,t.adUboBuf=m.createBuffer({size:r*t.adUboStride,usage:It|nt});const s=new Float32Array(r*t.adUboFloats);return s.set(t.adUboCpu),t.adUboCpu=s,2}function Uc(e){if(e<=t.meshUboCap)return!0;if(e*t.meshUboStride>t.maxUboBufBytes)return!1;let r=t.meshUboCap;for(;r<e;)r*=2;if(r*t.meshUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.meshUboStride)),r<e)return!1;try{t.meshUboBuf.destroy()}catch{}t.meshUboCap=r,t.meshUboBuf=m.createBuffer({size:r*t.meshUboStride,usage:It|nt});const s=new Float32Array(r*t.meshUboFloats);return s.set(t.meshUboCpu),t.meshUboCpu=s,!0}function Ft(e,i,r,s=!1,n=!1,c=!1){br(e)||(c=!0);const p=rl(e,i,r,n,c);if(p>=0){const f=t.pipeArr[p];if(f)return f}const a=`${e}:${i}:${r}:${n?1:0}:${c?1:0}`,o=t.pipelines.get(a);if(o)return p>=0&&(t.pipeArr[p]=o),o;if(s)try{const f=c?yc():B;if(!f)return null;const v=m.createRenderPipeline(ll(e,i,r,n,f));return t.pipelines.set(a,v),p>=0&&(t.pipeArr[p]=v),v}catch{return null}return n?(l.firstFrameSubmitted&&Qe(e,i,r,!1,!0,c),Ft(e,i,r,!1,!1,c)):(Qe(e,i,r,!0,!1,c),null)}function ys(){return l.rendering||fr>=0||l.refFrameName!==null}function cl(e,i,r,s,n="premul"){if(r||ys())return Ft(e,i,n,r,s,!0);const c=p=>{t.glassFailed.has(`${e}:${i}:${n}:${p?1:0}:1`)||Qe(e,i,n,!1,p,!0,!0)};if(s){if(Rt(e,i,n,!0,!0))return Ft(e,i,n,!1,!0,!0);l.firstFrameSubmitted&&c(!0)}return Rt(e,i,n,!1,!0)?Ft(e,i,n,!1,!1,!0):(c(!1),null)}function ws(e){if(e&&e.glassMissing){for(const i of e.glassMissing)if(t.pipelines.has(i))return!0}return!1}function Dc(e){let i=null;if(e&&!e.destroyed&&e.glassMissing)for(const r of e.glassMissing){const s=t.pipelineJobs.get(r);s&&!s.finished&&!s.overdue&&(i||(i=[])).push(r)}return i}function Gc(){for(let e=0;e<Es;e++){const i=ai[e];if(i&&(i.closed||i.closing))continue;const r=e===l.winActive?l.wgpuWin:i&&i.wgpuWin;if(r&&!r.destroyed&&(ws(r)||Dc(r)))return!0}return!1}function Ac(e,i){const r=i*H,s=Math.round(e[r+5]);let n=e[r+8],c=e[r+9],p=e[r+10],a=e[r+11];if(s===5){if(e[r+22]<-.5)return null}else{const f=Math.min(Math.max((a-.105)/.2,0),1),v=a<.46?0:(a-.404)/.596;if(Math.max(n,c,p)-Math.min(n,c,p)>.08)a=Math.max(a,.404);else if(.2126*n+.7152*c+.0722*p<.35){a=.41+.59*v;const d=v**1.5,k=34/255*(1-d);n=(k+n*d)/a,c=(k+c*d)/a,p=(k+p*d)/a}else{a=.525+.475*v**1.35;const d=253/255*(1-v);n=d+n*v,c=d+c*v,p=d+p*v}a*=f*f*(3-2*f)}if(a*=e[r+15],!(a>0))return null;const o=new Float32Array(e.subarray(r,r+H));return o[5]=0,o[6]=0,o[7]=0,o[8]=n,o[9]=c,o[10]=p,o[11]=Math.min(a,1),o[12]=o[13]=o[14]=o[15]=0,o[36]>0||o[37]>0||o[38]>0||o[39]>0||(o[36]=o[37]=o[38]=o[39]=o[4]),o[20]=0,(s!==5||o[23]<0)&&(o[21]=o[22]=o[23]=0),o}function Fr(e,i){const r=typeof m.pushErrorScope=="function"&&typeof m.popErrorScope=="function",s=t.gen;r&&(m.pushErrorScope("validation"),m.pushErrorScope("internal"));let n;try{n=m.createRenderPipeline(i)}catch(c){throw r&&Promise.all([m.popErrorScope(),m.popErrorScope()]).catch(()=>{}),c}return r&&Promise.all([m.popErrorScope(),m.popErrorScope()]).then(c=>{if(l.stopped||t.lost||t.gen!==s||l.deviceGen!==s||l.activeBackendKind!=="webgpu")return;const p=c.find(Boolean);p&&(oe.log("invar webgpu sync pipeline scope error ("+e+"): "+(p.message||p)),si(0,()=>Qt("wgpu-sync-pipeline-error:"+e,!0)))},()=>{}),n}function Pa(e="rgba8unorm"){let i=jl.get(e);if(!i)try{const r=Xt();i=Fr("mip:"+e,{layout:Ho,vertex:{module:r,entryPoint:"vs_mip"},fragment:{module:r,entryPoint:"fs_mip",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),jl.set(e,i)}catch{return e!=="rgba8unorm"?Pa("rgba8unorm"):null}return i}t.getMipPipeline=Pa;function qc(e,i){const r=`${e}:${i}`;let s=t.postPipes.get(r);if(!s){const n=Tt();s=Fr("post:"+r,{layout:fa,vertex:{module:n,entryPoint:"vs_post"},fragment:{module:n,entryPoint:"fs_post",constants:{POST_MODE:e},targets:[{format:i}]},primitive:{topology:"triangle-list"}}),t.postPipes.set(r,s)}return s}function Ss(e){let i=t.adPipes.get(e);if(!i){const r=Jt();i=Fr("ad:"+e,{layout:pa,vertex:{module:r,entryPoint:"vs_ad_quad"},fragment:{module:r,entryPoint:e,targets:[{format:"rgba8unorm"}]},primitive:{topology:"triangle-list"}}),t.adPipes.set(e,i)}return i}function Fc(e){let i=t.meshPipes.get(e);if(!i){const r=Li();let s,n=15;e===0?s={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}:e===1?s={color:{srcFactor:"dst",dstFactor:"zero",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}:e===2?s={color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one",operation:"add"}}:(n=1<<e-3,s={color:{srcFactor:"one",dstFactor:"one",operation:"max"},alpha:{srcFactor:"one",dstFactor:"one",operation:"max"}}),i=Fr("mesh:"+e,{layout:da,vertex:{module:r,entryPoint:"vs_mesh",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x2"},{shaderLocation:1,offset:8,format:"float32x2"}]}]},fragment:{module:r,entryPoint:"fs_mesh",targets:[{format:"rgba8unorm",blend:s,writeMask:n}]},primitive:{topology:"triangle-list"}}),t.meshPipes.set(e,i)}return i}function dt(e,i,r,s){const n=m.createTexture({size:[e,i,1],format:r,usage:s});return{tex:n,view:n.createView(),w:e,h:i,fmt:r}}function kr(e,i){if(i)if(e&&e.deferDestroy)e.deferDestroy.push(i);else try{i.destroy()}catch{}}function Ui(e,i){if(!e||!e.deferDestroy||!e.deferDestroy.length)return;const r=e.deferDestroy;if(e.deferDestroy=[],i&&typeof ve.onSubmittedWorkDone=="function")ve.onSubmittedWorkDone().then(()=>{for(const s of r)try{s.destroy()}catch{}},()=>{});else for(const s of r)try{s.destroy()}catch{}}function Oc(e,i,r,s,n,c=null){e.lvSets||(e.lvSets=new Map);const p=s+":"+n;let a=e.lvSets.get(p);if(!a||a.w<i||a.h<r){const o=Math.max(a?a.w:0,i),f=Math.max(a?a.h:0,r);if(a){if(a.lv)for(const R of a.lv)R&&R.tex&&kr(c,R.tex);if(a.lvTmp)for(const R of a.lvTmp)R&&R.tex&&kr(c,R.tex)}const v=R=>at|st|(R==="rgba8unorm"?jr:0)|Nt|Mt,d=v(s),k=v(n),w=o+1>>1,b=f+1>>1,Y=w+1>>1,N=b+1>>1,V=Y+1>>1,M=N+1>>1;a={lv:[dt(o,f,s,d),dt(w,b,n,k),dt(Y,N,n,k),dt(V,M,n,k),dt(o,f,n,k)],lvTmp:[null,dt(w,b,n,k),dt(Y,N,n,k),dt(V,M,n,k)],w:o,h:f},e.lvSets.set(p,a)}e.lv=a.lv,e.lvTmp=a.lvTmp,e.lvW=a.w,e.lvH=a.h}function Ta(e,i,r,s=null){if(e.lensLv&&e.lensW>=i&&e.lensH>=r)return;const n=Math.max(e.lensW||0,i),c=Math.max(e.lensH||0,r);if(e.lensLv)for(const d of e.lensLv)d&&d.tex&&kr(s,d.tex);const p=at|st|jr|Nt,a=n+1>>1,o=c+1>>1,f=a+1>>1,v=o+1>>1;e.lensLv=[dt(n,c,"rgba8unorm",p),dt(a,o,"rgba8unorm",p),dt(f,v,"rgba8unorm",p),dt(n,c,"rgba8unorm",p)],e.lensW=n,e.lensH=c}function Ec(e,i,r,s,n=null){e.blTex||(e.blTex=[null,null,null,null]);const c=e.blTex[i];if(c&&c.w===r&&c.h===s)return c;c&&c.tex&&kr(n,c.tex);const p=at|st|Nt|Mt;return e.blTex[i]=dt(r,s,"rgba8unorm",p),e.blTex[i]}function La(e,i,r,s=null){if(e.blPy&&e.blPyW>=i&&e.blPyH>=r)return;e.blPyCache=null;const n=Math.max(e.blPyW||0,i),c=Math.max(e.blPyH||0,r);if(e.blPy)for(const w of e.blPy)w&&w.tex&&kr(s,w.tex);const p=at|st|jr|Nt|Mt,a=n+1>>1,o=c+1>>1,f=a+1>>1,v=o+1>>1,d=f+1>>1,k=v+1>>1;e.blPy=[dt(n,c,"rgba8unorm",p),dt(a,o,"rgba8unorm",p),dt(f,v,"rgba8unorm",p),dt(d,k,"rgba8unorm",p),dt(n,c,"rgba8unorm",p)],e.blPyW=n,e.blPyH=c}function za(e){return e.glassSlots||(e.glassSlots=Array.from({length:Wr},()=>({tex:null,view:null,fmt:"",bw:0,bh:0,gamutP3:0,valid:!1,lastFrame:0,px0:0,pb0:0,w:0,h:0,k:0,sg:0,sp:0,contained:!1,progressive:!1,dualScale:!1,dualW:0,dualWsp:0,through:!1,key:null,under:null,underN:0,picked:0,refs:null,edge:null,fade:null,fadex:null,visX:0,visY:0,visW:0,visH:0}))),e.glassSlots}function Ma(e){if(!e.adTex){const i=at|st|Nt|Mt;e.adTex=[dt(li,1,"rgba8unorm",i),dt(li,1,"rgba8unorm",i)],e.adCur=0}if(e.adPeakTex||(e.adPeakTex=dt(hl,li,"rgba8unorm",at|st)),!e.veilTex){const i=at|st|Nt|Mt;e.veilTex=[dt(Ni,1,"rgba8unorm",i),dt(Ni,1,"rgba8unorm",i)],e.veilCur=0}}function Ra(e,i){const r=i.k>0?.55:.3;return i.dualScale&&i.sg<=r?i.k>0?e.lvTmp[i.k]:e.lv[4]:i.progressive||i.contained&&i.k===0?e.lv[4]:e.lv[i.k]}function Nc(e,i,r,s){const[n,c]=Ys(e),p=e.progressive?0:e.k,a=1<<p,o=Ji(),f=e.top-(e.pb0+e.h);for(let v=0;v<4;v++)bi[v]=e.gb[v];if(js.set(e.shape),Hs.set(e.rad),l.gn=e.n,l.gthrough=e.through?1:0,tt[0]=o/a/r,tt[1]=o/a/s,tt[2]=-e.px0/a/r,tt[3]=-f/a/s,e.progressive){const v=e.h-(e.visY+e.visH);He[0]=(e.visX+.5)/r,He[1]=(v+.5)/s,He[2]=(e.visX+e.visW-.5)/r,He[3]=(v+e.visH-.5)/s}else He[0]=.5/r,He[1]=.5/s,He[2]=(n[p]-.5)/r,He[3]=(c[p]-.5)/s;return i}function Ua(e,i,r,s){const n=za(e),c=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;for(let p=0;p<Wr;p++){const a=n[p];if(!a.valid||!a.tex||a.gamutP3!==c||a.underN!==l.underNowN||a.picked!==l.underPicked||!a.key||a.key.length!==r.length)continue;let o=!0;for(let f=0;f<r.length;f++)if(a.key[f]!==r[f]){o=!1;break}if(!(!o||!Gn(a.grab,i))&&jn(a.under,a.refs,s))return a}for(let p=0;p<Wr;p++){const a=n[p];if(!a.valid||!a.tex||a.gamutP3!==c||a.underN!==l.underNowN||a.picked!==l.underPicked||!a.key||a.key.length!==r.length)continue;let o=!0;for(let v=0;v<r.length;v++)if(a.key[v]!==r[v]){o=!1;break}if(!o)continue;const f=Fn(a,i,s,r[2]);if(f&&$n(a.under,a.refs,s,f[0],f[1],i,a.grab,r[2],r[0],r[1]))return a}return null}function Ic(e,i,r,s,n,c=null){const p=za(i),a=Ra(i,r);let o=-1,f=1/0,v=-1,d=1/0;for(let M=0;M<Wr;M++){if(n&&n.has(M)||ur.has(p[M]))continue;const R=p[M];if(!R.valid){o=M;break}R.lastFrame<f&&(f=R.lastFrame,o=M),R.tex&&R.bw===a.w&&R.bh===a.h&&R.fmt===a.fmt&&R.lastFrame<d&&(d=R.lastFrame,v=M)}o>=0&&p[o].valid&&v>=0&&(d===f||d<s-1)&&(o=v),o<0&&(o=0);const k=p[o],w=k.tex,b=k.view,Y=k.bw,N=k.bh,V=k.fmt;if(k.tex=a.tex,k.view=a.view,k.bw=a.w,k.bh=a.h,k.fmt=a.fmt,k.valid=!1,k.refs=null,k.lastFrame=s,w&&Y===a.w&&N===a.h&&V===a.fmt)a.tex=w,a.view=b;else{w&&kr(c,w);const M=at|st|(a.fmt==="rgba8unorm"?jr:0)|Nt|Mt,R=m.createTexture({size:[a.w,a.h,1],format:a.fmt,usage:M});a.tex=R,a.view=R.createView()}return{slot:k,idx:o}}function Bc(e,i,r,s){(!e.under||e.under.length<l.underNowN||e.under.length>Math.max(l.underNowN*4,H*64))&&(e.under=new Float32Array(Math.max(l.underNowN,H)));const n=e.under;let c=null,p=0;for(let o=0;o<l.underPicked;o++){const f=l.underIdx[o]*H,v=l.f32[f+20];if(v<0){const d=Bs.get(v);if(!d||v===l.f32[s*H+20])return;(c??=[])[o]=d}for(let d=0;d<H;d++)n[p+d]=l.f32[f+d];p+=H}for(let o=0;o<l.underRowsN;o+=2){const f=l.underRows[o]*H,v=l.underRows[o+1]*H;n.set(l.f32.subarray(f,v),p),p+=v-f}e.underN=l.underNowN,e.picked=l.underPicked,e.key=r.slice(),e.grab={...i,shape:i.shape.slice(0,i.n*4),rad:i.rad.slice(0,i.n*4),edge:i.edge?i.edge.slice():null};const a=s*H;e.gx=l.f32[a],e.gy=l.f32[a+1],e.gw=l.f32[a+2],e.gh=l.f32[a+3],e.gkind=l.f32[a+5],e.refs=c,e.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,e.valid=!0}function Ee(e,i,r,s,n,c,p,a,o,f,v,d,k=!1,w=null,b=null,Y=null,N=null,V=null){const M=i.postCursor++,R=_s(i.postCursor);if(R===0)return-1;R===2&&(i.grew=!0);const h=M*t.postUboFloats,g=t.postUboCpu;if(g[h+0]=1/r.w,g[h+1]=1/r.h,g[h+2]=o,g[h+3]=f,g[h+4]=(s-.5)/r.w,g[h+5]=(n-.5)/r.h,g[h+6]=v,g[h+7]=d,w){const L=Math.min(36,w.length);for(let I=0;I<L;I++)g[h+8+I]=w[I];for(let I=L;I<36;I++)g[h+8+I]=0}else g.fill(0,h+8,h+44);const _=b?b.view:t.standView,T=Y?Y.view:t.standView,y=N?N.view:t.standView,q=Dr(uc,[t.postUboBuf,r.view,_,T,y],()=>m.createBindGroup({layout:Kl,entries:[{binding:0,resource:{buffer:t.postUboBuf,offset:0,size:176}},{binding:1,resource:r.view},{binding:2,resource:_},{binding:3,resource:T},{binding:4,resource:y},{binding:5,resource:yi}]})),S=e.beginRenderPass({colorAttachments:[{view:c.view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return S.setViewport(0,0,p,a,0,1),V?S.setScissorRect(V[0],V[1],V[2],V[3]):S.setScissorRect(0,0,p,a),S.setPipeline(qc(o,c.fmt)),S.setBindGroup(0,q,[M*t.postUboStride]),S.draw(3,1,0,0),S.end(),1}function Wc(e,i,r,s,n,c,p,a,o=!1){const f=a.w,v=a.h,d=a.k,k=a.contained,w=a.top-(a.pb0+v),b=oe.env("INVAR_WEB_BLUR_FUSED")!=="0"&&oe.env("INVAR_BLUR_FUSED")!=="0",Y=!a.through&&xs(o),N=Y?t.blurCsPipes:null,V=Y&&!k&&!a.progressive&&(d>=1||(a.dualScale||a.sg>.3)&&er(a.sg)),M=a.through?n:"rgba8unorm",R=a.through&&!a.progressive?"rgb10a2unorm":"rgba8unorm";if(Oc(r,f,v,M,R,i),!V&&ol(e,i,s,r.lv[0].view,r.lv[0].fmt,f,v,a.px0,w)<0)return-1;const[h,g]=Ys(a),_=r.lv,T=r.lvTmp;let y=null;const q=()=>(y||(y=e.beginComputePass()),y),S=()=>{y&&(y.end(),y=null)};if(a.dualScale){const J=(a.dualWsp>0?a.dualWsp:14)*Ji()/8,ne=.75*(1-1/64)/3+1/6,O=Math.sqrt(Math.max(J*J-ne,0)),P=Y&&er(O);if(Y){const z=q();if(V){if(it(z,i,N.down2,s,c,p,a.px0,w,f,v,_[1].view,h[1],g[1])<0)return S(),-1}else if(it(z,i,N.down2,_[0].view,_[0].w,_[0].h,0,0,h[0],g[0],_[1].view,h[1],g[1])<0)return S(),-1;const A=O>.3&&P?T[3]:_[3];if(d===1&&O>=Kr&&b){if(it(z,i,N.down4,_[1].view,_[1].w,_[1].h,0,0,h[1],g[1],A.view,h[3],g[3])<0)return S(),-1}else if(it(z,i,N.down2,_[1].view,_[1].w,_[1].h,0,0,h[1],g[1],_[2].view,h[2],g[2])<0||it(z,i,N.down2,_[2].view,_[2].w,_[2].h,0,0,h[2],g[2],A.view,h[3],g[3])<0)return S(),-1;if(O>.3){if(P){if(it(z,i,N.blurHvWide,T[3].view,T[3].w,T[3].h,0,0,h[3],g[3],_[3].view,h[3],g[3],O)<0)return S(),-1}else if(S(),Ee(e,i,_[3],h[3],g[3],T[3],h[3],g[3],6,O,1,0)<0||Ee(e,i,T[3],h[3],g[3],_[3],h[3],g[3],6,O,0,1)<0)return-1}}else{if(Ee(e,i,_[0],h[0],g[0],_[1],h[1],g[1],1,0,0,0)<0)return-1;if(d===1&&O>=Kr&&b){if(Ee(e,i,_[1],h[1],g[1],_[3],h[3],g[3],8,0,0,0)<0)return-1}else for(let z=2;z<=3;z++)if(Ee(e,i,_[z-1],h[z-1],g[z-1],_[z],h[z],g[z],1,0,0,0)<0)return-1;if(O>.3&&(Ee(e,i,_[3],h[3],g[3],T[3],h[3],g[3],6,O,1,0)<0||Ee(e,i,T[3],h[3],g[3],_[3],h[3],g[3],6,O,0,1)<0))return-1}const C=1<<3-d,D=_[3].w,K=_[3].h,re=(h[3]-.5)/D,Z=(g[3]-.5)/K,ee=1-a.dualW,j=d>0?.277:0,E=1/(C*D),X=1/(C*K),be=1/D,se=1/K,ue=d>0?.55:.3,F=d>0?T[d]:_[4];if(a.sg>ue)if(Y&&er(a.sg)){const z=q();if(V&&d===0){if(it(z,i,N.blurHvDual,s,c,p,a.px0,w,f,v,_[0].view,h[0],g[0],a.sg,_[3].view,ee,j,E,X,be,se,re,Z)<0)return S(),-1}else{if(it(z,i,N.blurHvDual,_[d].view,_[d].w,_[d].h,0,0,h[d],g[d],F.view,h[d],g[d],a.sg,_[3].view,ee,j,E,X,be,se,re,Z)<0)return S(),-1;if(d>0){const A=_[d];_[d]=T[d],T[d]=A}else{const A=_[0];_[0]=_[4],_[4]=A}}S()}else{S();const z=ji;if(z.fill(0),z[16]=re,z[17]=Z,z[18]=ee,z[19]=j,z[20]=E,z[21]=X,z[22]=be,z[23]=se,Ee(e,i,_[d],h[d],g[d],F,h[d],g[d],2,a.sg,1,0)<0||Ee(e,i,F,h[d],g[d],_[d],h[d],g[d],5,a.sg,0,1,!1,z,null,null,_[3])<0)return-1}else if(Y){const z=q(),A=V&&d===0?s:_[d].view,ie=V&&d===0?c:_[d].w,ze=V&&d===0?p:_[d].h,Xe=V&&d===0?a.px0:0,ke=V&&d===0?w:0;if(it(z,i,N.blurHvDual,A,ie,ze,Xe,ke,h[d],g[d],F.view,h[d],g[d],0,_[3].view,ee,j,E,X,be,se,re,Z)<0)return S(),-1;S()}else{S();const z=ji;if(z.fill(0),z[16]=re,z[17]=Z,z[18]=ee,z[19]=j,z[20]=E,z[21]=X,z[22]=be,z[23]=se,Ee(e,i,_[d],h[d],g[d],F,h[d],g[d],5,0,0,0,!1,z,null,null,_[3])<0)return-1}return 1}if(a.progressive){if(k){const P=Ji(),C=ji;if(C.set(a.edge),C[0]=a.px0/P,C[1]=w/P,C[2]=1/P,C[3]=1/P,Ee(e,i,_[0],f,v,_[4],f,v,3,0,0,0,!1,C)<0||ol(e,i,_[4].view,_[0].view,_[0].fmt,f,v,0,0)<0)return-1}let G=0;for(let P=1;P<=d;P++){const C=Bn(a.sp,P,d),D=G+.75*(1<<2*P-2),K=Math.max(C*C-D,0),re=Math.sqrt(K)/(1<<P),Z=T[P];if(Y&&(re<=.3||er(re))){const ee=q();if(re>.3){if(it(ee,i,N.down2,_[P-1].view,_[P-1].w,_[P-1].h,0,0,h[P-1],g[P-1],Z.view,h[P],g[P])<0||it(ee,i,N.blurHv,Z.view,Z.w,Z.h,0,0,h[P],g[P],_[P].view,h[P],g[P],re)<0)return S(),-1}else if(it(ee,i,N.down2,_[P-1].view,_[P-1].w,_[P-1].h,0,0,h[P-1],g[P-1],_[P].view,h[P],g[P])<0)return S(),-1}else{S();const ee=h[P]*g[P]<=bn;if(b&&re>.3&&(ee?re<=hn:re<=yn)){if(Ee(e,i,_[P-1],h[P-1],g[P-1],Z,h[P],g[P],1,0,0,0)<0||(Tn(re,!ee,ji),Ee(e,i,Z,h[P],g[P],_[P],h[P],g[P],7,re,0,0,!1,ji)<0))return-1}else if(Ee(e,i,_[P-1],h[P-1],g[P-1],_[P],h[P],g[P],1,0,0,0)<0||re>.3&&(Ee(e,i,_[P],h[P],g[P],Z,h[P],g[P],2,re,1,0)<0||Ee(e,i,Z,h[P],g[P],_[P],h[P],g[P],2,re,0,1)<0))return-1}G=Math.max(D,C*C)}S();const J=Ji(),ne=ji;ne.fill(0),ne[0]=a.px0/J,ne[1]=w/J,ne[2]=1/J,ne[3]=1/J;for(let P=0;P<4;P++)ne[4+P]=a.fade[P],ne[8+P]=a.fadex[P];ne[12]=a.sp,ne[13]=d,ne[15]=a.progEaseOn?1:0,a.progEaseOn&&(ne[32]=a.progEase[0],ne[33]=a.progEase[1],ne[34]=a.progEase[2],ne[35]=a.progEase[3]);for(let P=0;P<4;P++){const C=1<<P,D=_[P].w,K=_[P].h;ne[16+P*4+0]=1/(C*D),ne[16+P*4+1]=1/(C*K),ne[16+P*4+2]=(h[P]-.5)/D,ne[16+P*4+3]=(g[P]-.5)/K}const O=a.h-(a.visY+a.visH);return Ee(e,i,_[0],f,v,_[4],f,v,4,0,0,0,!1,ne,_[1],_[2],_[3],[a.visX,O,a.visW,a.visH])<0?-1:1}if(k){const G=Ji(),J=ji;if(J.set(a.edge),J[0]=a.px0/G,J[1]=w/G,J[2]=1/G,J[3]=1/G,Ee(e,i,_[0],f,v,_[4],f,v,3,0,0,0,!1,J)<0)return-1}const L=a.sg>.3,I=L&&Y&&er(a.sg);if(Y&&(d>=1||I)){const G=q();if(d>=2&&!k&&L&&(d>=3||a.sg>=Kr)&&b){const J=d===2&&I?T[2]:_[2];if(V){if(it(G,i,N.down4,s,c,p,a.px0,w,f,v,J.view,h[2],g[2])<0)return S(),-1}else if(it(G,i,N.down4,_[0].view,_[0].w,_[0].h,0,0,h[0],g[0],J.view,h[2],g[2])<0)return S(),-1;for(let ne=3;ne<=d;ne++){const O=ne===d&&I?T[ne]:_[ne];if(it(G,i,N.down2,_[ne-1].view,_[ne-1].w,_[ne-1].h,0,0,h[ne-1],g[ne-1],O.view,h[ne],g[ne])<0)return S(),-1}}else for(let J=1;J<=d;J++){const ne=J===d&&I?T[J]:_[J];if(J===1&&V){if(it(G,i,N.down2,s,c,p,a.px0,w,f,v,ne.view,h[1],g[1])<0)return S(),-1}else{const O=J===1&&k?_[4]:_[J-1];if(it(G,i,N.down2,O.view,O.w,O.h,0,0,h[J-1],g[J-1],ne.view,h[J],g[J])<0)return S(),-1}}if(I){if(d===0)if(V){if(it(G,i,N.blurHv,s,c,p,a.px0,w,f,v,_[0].view,h[0],g[0],a.sg)<0)return S(),-1}else{if(it(G,i,N.blurHv,_[4].view,_[4].w,_[4].h,0,0,h[0],g[0],_[0].view,h[0],g[0],a.sg)<0)return S(),-1;const J=_[4];_[4]=_[0],_[0]=J}else if(it(G,i,N.blurHv,T[d].view,T[d].w,T[d].h,0,0,h[d],g[d],_[d].view,h[d],g[d],a.sg)<0)return S(),-1;return S(),1}S()}else if(d>=2&&!k&&L&&(d>=3||a.sg>=Kr)&&b){if(Ee(e,i,_[0],h[0],g[0],_[2],h[2],g[2],8,0,0,0)<0)return-1;for(let G=3;G<=d;G++)if(Ee(e,i,_[G-1],h[G-1],g[G-1],_[G],h[G],g[G],1,0,0,0)<0)return-1}else for(let G=1;G<=d;G++)if(Ee(e,i,G===1&&k?_[4]:_[G-1],h[G-1],g[G-1],_[G],h[G],g[G],1,0,0,0)<0)return-1;if(L){const G=Ra(r,a),J=k&&d===0?_[0]:d>0?T[d]:_[4];if(Ee(e,i,G,h[d],g[d],J,h[d],g[d],2,a.sg,1,0)<0||Ee(e,i,J,h[d],g[d],G,h[d],g[d],2,a.sg,0,1)<0)return-1}return 1}function ks(e,i,r,s,n,c,p,a,o,f){const v=i.adCursor++,d=hs(i.adCursor);if(d===0)return-1;d===2&&(i.grew=!0);const k=v*t.adUboFloats,w=t.adUboCpu;w[k+0]=tt[0],w[k+1]=tt[1],w[k+2]=tt[2],w[k+3]=tt[3],w[k+4]=He[0],w[k+5]=He[1],w[k+6]=He[2],w[k+7]=He[3],w[k+8]=a[0],w[k+9]=a[1],w[k+10]=a[2],w[k+11]=a[3],w[k+12]=o[0],w[k+13]=o[1],w[k+14]=o[2],w[k+15]=o[3],w[k+16]=f[0],w[k+17]=f[1],w[k+18]=f[2],w[k+19]=f[3];const b=n||t.standView,Y=c||t.standView,N=p||t.standView,V=Dr(fc,[t.adUboBuf,b,Y,N],()=>m.createBindGroup({layout:Yl,entries:[{binding:0,resource:{buffer:t.adUboBuf,offset:0,size:80}},{binding:1,resource:b},{binding:2,resource:Y},{binding:3,resource:N},{binding:4,resource:yi}]}));return e.setScissorRect(s[0],s[1],s[2],s[3]),e.setBindGroup(0,V,[v*t.adUboStride]),e.draw(3,1,0,0),1}function Vc(e,i,r,s,n,c){if(!n.length||!s)return 1;Ma(r);const p=r.adCur,a=1-p,o=n.some(v=>v.isDark>0);if(o){const v=e.beginRenderPass({colorAttachments:[{view:r.adPeakTex.view,loadOp:"load",storeOp:"store"}]});v.setViewport(0,0,hl,li,0,1),v.setPipeline(Ss("fs_ad_peak"));for(const d of n)if(!(d.isDark<=0)&&ks(v,i,"fs_ad_peak",[0,d.sid,hl,1],s,null,null,[d.cx,d.cy,d.hx,d.hy],[0,0,0,0],[0,0,0,0])<0)return v.end(),-1;v.end()}e.copyTextureToTexture({texture:r.adTex[p].tex},{texture:r.adTex[a].tex},[li,1,1]);const f=e.beginRenderPass({colorAttachments:[{view:r.adTex[a].view,loadOp:"load",storeOp:"store"}]});f.setViewport(0,0,li,1,0,1),f.setPipeline(Ss("fs_ad"));for(const v of n)if(ks(f,i,"fs_ad",[v.sid,0,1,1],s,r.adTex[p].view,o?r.adPeakTex.view:null,[v.cx,v.cy,v.hx,v.hy],[v.isDark>0?v.isDark+v.tintA:-v.tintA,v.isNew+(v.through?2:0)+(v.isInverting?4:0),c,v.sid],[0,0,0,0])<0)return f.end(),-1;return f.end(),r.adCur=a,1}function Kc(e,i,r,s,n,c,p,a,o,f,v=null,d=null){if(l.adMode<=0||!s)return 1;const k=l.f32[n*H+20];let w=null,b=0,Y=0,N=!1;for(let V=c;V<p;V++){const M=V*H,R=Math.round(l.f32[M+5]);if((R===5||R===6)&&l.f32[M+20]<0&&l.f32[M+20]!==k){if(!v)break;N=!0;continue}if(R!==7||l.f32[M+23]>=0||l.f32[M+6]>=0)continue;const h=v?v[V]:0;if(N?h!==(k|0):h<0)continue;const g=Math.round(-l.f32[M+6])-1;if(g<0||g>=Ni)continue;const _=l.veil.slots[g];if(_.updated===f)continue;w||(d&&d(),Ma(r),b=r.veilCur,Y=1-b,e.copyTextureToTexture({texture:r.veilTex[b].tex},{texture:r.veilTex[Y].tex},[Ni,1,1]),w=e.beginRenderPass({colorAttachments:[{view:r.veilTex[Y].view,loadOp:"load",storeOp:"store"}]}),w.setViewport(0,0,Ni,1,0,1),w.setPipeline(Ss("fs_veil")));const[T,y,q,S]=Pn(l.f32,M);if(ks(w,i,"fs_veil",[g,0,1,1],s,r.veilTex[b].view,null,[T,y,q,S],[_.isNew?1:0,o,g,Sn],[l.f32[M+8],l.f32[M+9],l.f32[M+10],1])<0)return w.end(),-1;_.isNew?_.settleLeft=0:a?_.settleLeft=wn:_.settleLeft=Math.max(_.settleLeft-o,0),_.isNew=!1,_.updated=f,_.cx=T,_.cy=y,_.hx=q,_.hy=S}return w&&(w.end(),r.veilCur=Y),1}function Da(e,i,r,s,n,c,p,a,o,f,v,d,k,w,b,Y=1,N=!1,V=!0,M=null,R=!1,h=!1,g=!1,_=!1,T=null,y=null,q=!0,S=!1){const L=(l.fastRectOn?Ri("rect",c,N):null)||Ft(0,c,"premul",N);if(!L)return 0;const I=tl(),G=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,J=(ae,ge)=>{let fe=G;if(ae>0&&ge){let et;if(ae<=lt)et=ge.gamutP3?1:0;else if(ge.gamutP3!==void 0)et=ge.gamutP3?1:0;else return fe;et&&!G?fe|=2:!et&&G&&(fe|=4)}return fe},ne=(ae,ge,fe,et,ot,vt,Ze=0,ht=G)=>{const wt=i.uboCursor++,qe=t.uboBuf;if(!ss(i.uboCursor))return-1;t.uboBuf!==qe&&(i.grew=!0);const _e=wt*t.uboFloats,pe=t.uboCpu,Pe=t.uboI32;if(pe[_e+0]=ae,pe[_e+1]=ge,pe[_e+2]=fe,Pe[_e+3]=et|0,pe[_e+4]=ot,pe[_e+5]=vt,pe[_e+6]=Math.cos(l.glassLightAngle),pe[_e+7]=Math.sin(l.glassLightAngle),pe[_e+8]=bi[0],pe[_e+9]=bi[1],pe[_e+10]=bi[2],pe[_e+11]=bi[3],pe[_e+12]=tt[0],pe[_e+13]=tt[1],pe[_e+14]=tt[2],pe[_e+15]=tt[3],pe[_e+16]=He[0],pe[_e+17]=He[1],pe[_e+18]=He[2],pe[_e+19]=He[3],pe[_e+20]=l.gthrough,pe[_e+21]=C!==n?1:0,pe[_e+22]=ht,pe[_e+23]=0,Pe[_e+24]=l.gn|0,Pe[_e+25]=l.gadN|0,Pe[_e+26]=l.adCurMask|0,Pe[_e+27]=Ze|0,l.gn>0){const te=Math.min(l.gn,8)*4;for(let _t=0;_t<te;_t++)pe[_e+28+_t]=js[_t],pe[_e+60+_t]=Hs[_t]}if(l.gadN>0){const te=Math.min(l.gadN,16)*4;for(let _t=0;_t<te;_t++)pe[_e+92+_t]=Rn[_t]}return wt};let O=null,P=s,C=n,D=c,K=[0,0,p,a],re=null,Z=null,ee=null,j=null,E=null,X=null,be=-1,se=-1,ue=-1,F=-1,z=!0;const A=()=>{Z&&(Z.end(),Z=null,ee=null,j=null,E=null,X=null,be=-1,se=-1,ue=-1,F=-1,z=!0)},ie=(ae,ge=null)=>{A();const fe={view:C,loadOp:ae,storeOp:"store"};ae==="clear"&&(fe.clearValue=ge||{r:0,g:0,b:0,a:0}),Z=e.beginRenderPass({colorAttachments:[fe]}),Z.setViewport(0,0,p,a,0,1),Z.setScissorRect(K[0],K[1],K[2],K[3]),X=Qr()},ze=()=>{Z||ie("load")},Xe=()=>Sa(r,re),ke=(ae,ge,fe,et=null,ot=0,vt=G)=>{ze();let Ze=be,ht=!1;if(z||Ze<0||fe!==se||ot!==ue||vt!==F){if(Ze=ne(p/o,a/o,o,fe,0,0,ot,vt),Ze<0)return-1;be=Ze,se=fe,ue=ot,F=vt,z=!1,ht=!0}const wt=Qr();wt!==X&&(i.grew=!0,X=wt,ht=!0),ae!==ee&&(Z.setPipeline(ae),ee=ae),ht&&Z.setBindGroup(0,X,[Ze*t.uboStride]);const qe=ge||t.standView;qe!==j&&(Z.setBindGroup(1,ls(qe)),j=qe);const _e=et||Xe();return _e!==E&&(Z.setBindGroup(2,_e),E=_e),1},Re=(ae,ge,fe,et,ot,vt=null,Ze=G)=>ke(ae,ge,fe,vt,0,Ze)<0?-1:(Z.draw(6,ot,0,et),1),Ve=(ae,ge,fe,et,ot,vt=!1)=>{const Ze=_o.has(ae),ht=Ze?cl(ae,D,N,ge,"premul"):Ft(ae,D,"premul",N,ge,!0),wt=vt?Ze?cl(ae,D,N,ge,"destout"):Ft(ae,D,"destout",N,ge,!0):null;if(ht&&(!vt||wt)){if(!vt)return Re(ht,t.standView,1,fe,et);const Pe=l.gthrough;try{for(let te=fe;te<fe+et;te++)if(l.gthrough=2,z=!0,Re(wt,t.standView,1,te,1)<0||(l.gthrough=Pe,z=!0,Re(ht,t.standView,1,te,1)<0))return-1}finally{l.gthrough!==Pe&&(l.gthrough=Pe,z=!0)}return 1}if(!Ze||N||ys())return 0;i.glassMissing||(i.glassMissing=new Set),ht||(i.glassMissing.add(`${ae}:${D}:premul:0:1`),ge&&i.glassMissing.add(`${ae}:${D}:premul:1:1`)),vt&&!wt&&(i.glassMissing.add(`${ae}:${D}:destout:0:1`),ge&&i.glassMissing.add(`${ae}:${D}:destout:1:1`));const qe=v+1+i.compInsts.length;for(let Pe=fe;Pe<ot;Pe++){const te=Ac(f,Pe);te&&i.compInsts.push(te)}const _e=v+1+i.compInsts.length-qe;if(_e===0)return 1;const pe=Ft(0,D,"premul");return pe?Re(pe,t.standView,1,qe,_e):0},bt=(ae,ge,fe,et,ot)=>{const vt=K[0],Ze=K[1],ht=K[0]+K[2],wt=K[1]+K[3];let qe=null,_e=!1,pe=et;for(let Pe=et;Pe<ot;Pe++){const te=Pe*H,_t=Math.round(f[te+5]);if(_t!==2&&!(_t===0&&Vi(f,te,o,I))||_t===0&&f[te+11]>0&&f[te+6]<=0&&(_e||(_e=!0,qe=Ri("flat",D,N)),!qe))continue;const Ne=zr(Pe,v,o,vt,Ze,ht,wt,xi,I);if(!(Ne<0)){if(Pe>pe&&Re(ae,ge,fe,pe,Pe-pe)<0)return-1;if(Ne>0){let ut=null;for(let gt=0;gt<Ne;gt++){const ti=gt*5,qi=xi[ti],ir=xi[ti+1],rr=xi[ti+2]-qi,Si=xi[ti+3]-ir;if(rr>0&&Si>0){const St=xi[ti+4]===1&&qe?qe:ae;if(St!==ut){if(ke(St,ge,fe)<0)return-1;ut=St}Z.setScissorRect(qi,ir,rr,Si),Z.draw(6,1,0,Pe)}}Z.setScissorRect(K[0],K[1],K[2],K[3])}pe=Pe+1}}return ot>pe&&Re(ae,ge,fe,pe,ot-pe)<0?-1:1},ui=++l.glassSlotsClock,tr=(ae,ge)=>{Bs.clear(),P=s,C=n,D=c,K=ae?[ae[0],ae[1],ae[2],ae[3]]:[0,0,p,a],l.cutOn=!!ae,ae&&(ct[0]=ae[0],ct[1]=a-(ae[1]+ae[3]),ct[2]=ae[2],ct[3]=ae[3]);const fe=2/(o>0?o:1),et=ae?[ae[0]/o-fe,ae[1]/o-fe,(ae[0]+ae[2])/o+fe,(ae[1]+ae[3])/o+fe]:null;re=null,tt.fill(0),He.fill(0),bi.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,yl(),z=!0;const ot=ge?{clearR:d,clearG:k,clearB:w,start:0,usedOpaqueFillClear:!1}:as(f,v,p,a,o,d,k,w,Y);if(ge){if(Z?Z.setScissorRect(K[0],K[1],K[2],K[3]):ie("load"),Re(L,t.standView,1,v,1,t.standOptBg)<0)return A(),-1}else ie("clear",{r:ot.clearR,g:ot.clearG,b:ot.clearB,a:Y});if(v===0)return 1;let vt=v;for(;vt>0&&Math.round(f[(vt-1)*H+5])===12;)vt--;V&&!l.donorPlanReady&&kl(v,p/o,a/o,o);const Ze=V&&v>0?l.donorOfBuf:null,ht=new Map,wt=new Set,qe=[];let _e=0,pe=0,Pe=!1,te=ot.start;const _t=!!(T&&y&&!N&&!V&&!R&&!h&&!_&&y.format===c&&y.sc===o&&y.minFlat===I);let fi=0;for(;te<v;){const Ne=f[te*H+20]|0,ut=Math.round(f[te*H+5]);if(ut===12){te++;continue}if(Ll(ut)&&(pe=0),ut===14){if(qe.length>=Gs){_e++,te++;continue}const W=te*H,le=Math.abs(f[W+7]),ye=le<=0&&f[W+6]>.5;if(ye&&te+1<v&&Math.round(f[W+H+5])===15){te+=2;continue}const[Q,Fe,ce,we]=An(f,W,le,o,p,a),Ce=ce-Q,Ge=we-Fe,Te=a-(Fe+Ge);if(Ce<=0||Ge<=0||!ye&&le<=0){qe.push({px0:Q,py0:Fe,pb0:Te,w:Ce,h:Ge,sigma:ye?-1:le,active:!1}),te++;continue}if(ae&&qe.length===0&&(ce+2<=ae[0]||Q>=ae[0]+ae[2]+2||we+2<=ae[1]||Fe>=ae[1]+ae[3]+2)){const jt=wa(f,te,v,!0);if(jt>=0){!ye&&(!r.blPy||Ce>r.blPyW||Ge>r.blPyH)&&La(r,Ce,Ge,i),te=jt+1;continue}}const Je=qe.length,Ie={px0:Q,py0:Fe,pb0:Te,w:Ce,h:Ge,sigma:ye?-1:le,active:!0};if(q&&!Je&&!ye&&le>0&&Number.isFinite(le)&&Ce>0&&Ge>0){const jt=wa(f,te,v);if(Ie.bits=In(te,jt),Ie.bits&&gc(r,Ie,p,a,o)){Ie.cachedLevel=r.blPyCache.k,qe.push(Ie),te=jt;continue}}const $e=Ec(r,Je,p,a,i);qe.push(Ie),A(),P=$e.tex,C=$e.view,D="rgba8unorm",K=[Q,Fe,Ce,Ge],l.cutOn=!0,ct[0]=Q,ct[1]=Te,ct[2]=Ce,ct[3]=Ge,ie("clear",{r:0,g:0,b:0,a:0}),te++;continue}if(ut===15){if(_e>0){_e--,te++;continue}if(qe.length===0){te++;continue}const W=qe.pop();if(!W.active){te++;continue}const le=qe.length,ye=W.sigma<0;let Q=W.cachedLevel??0;if(W.cachedLevel===void 0){if(A(),!ye){r.blPyCache=null,La(r,W.w,W.h,i);const Te=Sl(W.sigma*o,3,!1);Q=Te.k;const Je=Te.sg,Ie=[W.w,0,0,0],$e=[W.h,0,0,0];for(let We=1;We<=3;We++)Ie[We]=Ie[We-1]+1>>1,$e[We]=$e[We-1]+1>>1;const jt=xs(N),Ci=jt&&er(Je);if(jt&&(Q>=1||Je>.3&&Ci)){const We=t.blurCsPipes,ft=e.beginComputePass();if(Q===0){if(it(ft,i,We.blurHv,r.blTex[le].view,p,a,W.px0,W.py0,W.w,W.h,r.blPy[0].view,W.w,W.h,Je,null,0,0,0,0,0,0,0,0,1)<0)return ft.end(),-1;ft.end()}else{for(let mt=1;mt<=Q;mt++){const lr=mt===1?r.blTex[le].view:r.blPy[mt-1].view,sr=mt===1?p:r.blPy[mt-1].w,Nr=mt===1?a:r.blPy[mt-1].h,Ir=mt===1?W.px0:0,di=mt===1?W.py0:0,mi=mt===Q&&Je>.3&&Ci?r.blPy[4]:r.blPy[mt],vi=mt===Q&&!(Je>.3)?1:0;if(it(ft,i,We.down2,lr,sr,Nr,Ir,di,Ie[mt-1],$e[mt-1],mi.view,Ie[mt],$e[mt],0,null,0,0,0,0,0,0,0,0,vi)<0)return ft.end(),-1}if(Je>.3){if(Ci){if(it(ft,i,We.blurHv,r.blPy[4].view,r.blPy[4].w,r.blPy[4].h,0,0,Ie[Q],$e[Q],r.blPy[Q].view,Ie[Q],$e[Q],Je,null,0,0,0,0,0,0,0,0,1)<0)return ft.end(),-1;ft.end()}else if(ft.end(),Ee(e,i,r.blPy[Q],Ie[Q],$e[Q],r.blPy[4],Ie[Q],$e[Q],2,Je,1,0,!0)<0||Ee(e,i,r.blPy[4],Ie[Q],$e[Q],r.blPy[Q],Ie[Q],$e[Q],2,Je,0,1,!0)<0)return-1}else ft.end()}}else{if(ol(e,i,r.blTex[le].view,r.blPy[0].view,"rgba8unorm",W.w,W.h,W.px0,W.py0)<0)return-1;for(let We=1;We<=Q;We++)if(Ee(e,i,r.blPy[We-1],Ie[We-1],$e[We-1],r.blPy[We],Ie[We],$e[We],1,0,0,0,!0)<0)return-1;if(Je>.3&&(Ee(e,i,r.blPy[Q],Ie[Q],$e[Q],r.blPy[4],Ie[Q],$e[Q],2,Je,1,0,!0)<0||Ee(e,i,r.blPy[4],Ie[Q],$e[Q],r.blPy[Q],Ie[Q],$e[Q],2,Je,0,1,!0)<0))return-1}q&&W.bits&&r.blPy?.[Q]?.view&&!t.lost&&(r.blPyCache={px0:W.px0,py0:W.py0,pb0:W.pb0,w:W.w,h:W.h,sigma:W.sigma,tw:p,th:a,sc:o,blPyW:r.blPyW,blPyH:r.blPyH,k:Q,gamutP3:l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,bits:W.bits.slice()})}let Ge=qe.length-1;for(;Ge>=0&&!qe[Ge].active;)Ge--;if(Ge>=0){const Te=qe[Ge];P=r.blTex[Ge].tex,C=r.blTex[Ge].view,D="rgba8unorm",K=[Te.px0,Te.py0,Te.w,Te.h],l.cutOn=!0,ct[0]=Te.px0,ct[1]=Te.pb0,ct[2]=Te.w,ct[3]=Te.h}else P=s,C=n,D=c,K=ae?[ae[0],ae[1],ae[2],ae[3]]:[0,0,p,a],l.cutOn=!!ae,ae&&(ct[0]=ae[0],ct[1]=a-(ae[1]+ae[3]),ct[2]=ae[2],ct[3]=ae[3])}const Fe=Ft(4,D,"premul",N);if(!Fe)return A(),0;const ce=new Float32Array(H);if(ce.set(f.subarray(te*H,(te+1)*H)),ce[0]=W.px0/o,ce[1]=W.py0/o,ce[2]=W.w/o,ce[3]=W.h/o,ce[4]=0,ce[5]=4,ce[6]=0,ce[7]=0,ce[8]=1,ce[9]=1,ce[10]=1,ye)ce[12]=W.px0/p,ce[13]=W.py0/a,ce[14]=W.w/p,ce[15]=W.h/a;else{const Ge=1<<Q,Te=r.blPy[Q].w,Je=r.blPy[Q].h;ce[12]=0,ce[13]=0,ce[14]=W.w/(Ge*Te),ce[15]=W.h/(Ge*Je)}ce[20]=ce[21]=ce[22]=ce[23]=0,ce.fill(0,32,40);const we=v+1+i.compInsts.length;i.compInsts.push(ce);const Ce=ye?r.blTex[le].view:r.blPy[Q].view;if(Re(Fe,Ce,1,we,1)<0)return A(),-1;te++;continue}if(ut===8){let W=Math.round(f[te*H+12]);W<0&&(W=0),te+1+W>v&&(W=v-te-1);const le=te*H;if(W<=0||f[le+11]<=.001||f[le+2]<=0||f[le+3]<=0){te+=1+W;continue}const ye=Ft(8,D,"premul",N);if(!ye)return A(),0;l.glassDrawn=!0;const Q=Ji(),Fe=Math.max(f[le+7],0),ce=Math.max(f[le+14],0),we=Fe*3+ce+4;let Ce=f[le],Ge=f[le+1],Te=f[le]+f[le+2],Je=f[le+1]+f[le+3],Ie=1e9,$e=1e9,jt=-1e9,Ci=-1e9,kt=!1,We=!1;for(let pt=te+1;pt<te+1+W;pt++){const Ue=pt*H,Ae=Math.round(f[Ue+5]);if(Ae===12||f[Ue+2]<=0||f[Ue+3]<=0)continue;Ae!==17&&f[Ue+32]!==0&&(kt=!0);const zt=Ae===0&&f[Ue+23]<-.5&&f[Ue+21]===0&&f[Ue+22]===0,Ct=Ae===2?Math.abs(f[Ue+7])*3+(f[Ue+20]<=-2.5?14:2):zt?f[Ue+23]<=-2.5?14:9:1,Oi=f[Ue]-Ct,ar=f[Ue+1]-Ct,nr=f[Ue]+f[Ue+2]+Ct,or=f[Ue+1]+f[Ue+3]+Ct;Oi<Ce&&(Ce=Oi),ar<Ge&&(Ge=ar),nr>Te&&(Te=nr),or>Je&&(Je=or),Oi<Ie&&(Ie=Oi),ar<$e&&($e=ar),nr>jt&&(jt=nr),or>Ci&&(Ci=or),We=!0}if(!We){te+=1+W;continue}let ft=f[le]-we,mt=f[le+1]-we,lr=f[le]+f[le+2]+we,sr=f[le+1]+f[le+3]+we;if(!kt&&f[le+32]===0){const pt=Fe*3+2;if(ft=Math.max(ft,Ie-pt),mt=Math.max(mt,$e-pt),lr=Math.min(lr,jt+pt),sr=Math.min(sr,Ci+pt),lr<=ft||sr<=mt){te+=1+W;continue}}else ft=Ce-we,mt=Ge-we,lr=Te+we,sr=Je+we;const Nr=Math.floor(ft*Q)/Q,Ir=Math.floor(mt*Q)/Q,di=Math.min(Math.max(1,Math.ceil((lr-Nr)*Q)),Math.max(Xs(),2048)),mi=Math.min(Math.max(1,Math.ceil((sr-Ir)*Q)),Math.max($s(),2048));if(et&&!qe.length&&!Is(O||(O=Vs(Ks(v))),te,et)){for(let pt=te+1;pt<=te+W;pt++){const Ue=pt*H,Ae=Math.round(f[Ue+5]);if(Ae===5||Ae===6||Ae===8||Ae===9||Ae===12||Ae===14||Ae===15)continue;const zt=f[Ue+20]|0;zt>0&&(zt<=Pi||zt>lt)&&!hi(zt)?.wgpuView&&(l.drewMissing=!0)}(!r.lensLv||di>r.lensW||mi>r.lensH)&&Ta(r,di,mi,i),te+=1+W;continue}Ta(r,di,mi,i),A();const vi=e.beginRenderPass({colorAttachments:[{view:r.lensLv[0].view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});vi.setViewport(0,0,di,mi,0,1),vi.setScissorRect(0,0,di,mi);const D0=Qr();let _i=te+1,Xa=te+1+W,Ja=!0;for(;_i<Xa;){const pt=f[_i*H+20]|0,Ue=Math.round(f[_i*H+5]);if(Ue===5||Ue===6||Ue===8||Ue===9||Ue===12||Ue===14||Ue===15||pt<0){_i++;continue}let Ae=_i+1;const zt=Ki(f,_i*H,Ue);for(;Ae<Xa&&(f[Ae*H+20]|0)===pt&&Math.round(f[Ae*H+5])===Ue&&Ki(f,Ae*H,Ue)===zt;)Ae++;let Ct=(el&1<<Ue)!==0;if(Ct){for(let ri=_i;ri<Ae;ri++)if(!Vt(f,ri*H,Ue)){Ct=!1;break}}const Oi=Ft(Ue,"rgba8unorm","premul",N,Ct,zt);if(!Oi){Ja=!1,_i=Ae;continue}let ar=t.standView,nr=1,or=!1,Qa=null;if(pt>0){const ri=hi(pt);Qa=ri;const Us=Sr(ri,pt<=Pi&&ri&&ri.mips?ri.mips:1,M);Us?(ar=Us.view,nr=Us.mips):pt>Pi?(pt>lt&&(l.drewMissing=!0),or=!0):l.drewMissing=!0}if(!or){const ri=ne(di/Q,mi/Q,Q,nr,Nr,Ir,0,J(pt,Qa));if(ri<0)return vi.end(),-1;vi.setPipeline(Oi),vi.setBindGroup(0,D0,[ri*t.uboStride]),vi.setBindGroup(1,ls(ar)),vi.setBindGroup(2,t.standOptBg),vi.draw(6,Ae-_i,0,_i)}_i=Ae}if(vi.end(),!Ja)return 0;const Gt=[di,di+1>>1,(di+1>>1)+1>>1],At=[mi,mi+1>>1,(mi+1>>1)+1>>1],Za=Fe*Q;let{k:Le,sg:gi}=Sl(Za,2,!0),Fi=r.lensLv[0];if(Za>.25){const pt=xs(N),Ue=pt&&er(gi);if(pt&&(Le>0||gi>.3)){const Ae=t.blurCsPipes,zt=e.beginComputePass();for(let Ct=1;Ct<=Le;Ct++){const Oi=Ct===Le&&gi>.3&&Ue?r.lensLv[3]:r.lensLv[Ct];if(it(zt,i,Ae.down2,r.lensLv[Ct-1].view,r.lensLv[Ct-1].w,r.lensLv[Ct-1].h,0,0,Gt[Ct-1],At[Ct-1],Oi.view,Gt[Ct],At[Ct])<0)return zt.end(),-1}if(gi>.3)if(Ue){if(Le===0){if(it(zt,i,Ae.blurHv,r.lensLv[0].view,r.lensLv[0].w,r.lensLv[0].h,0,0,Gt[0],At[0],r.lensLv[3].view,Gt[0],At[0],gi)<0)return zt.end(),-1;Fi=r.lensLv[3]}else{if(it(zt,i,Ae.blurHv,r.lensLv[3].view,r.lensLv[3].w,r.lensLv[3].h,0,0,Gt[Le],At[Le],r.lensLv[Le].view,Gt[Le],At[Le],gi)<0)return zt.end(),-1;Fi=r.lensLv[Le]}zt.end()}else{if(zt.end(),Ee(e,i,r.lensLv[Le],Gt[Le],At[Le],r.lensLv[3],Gt[Le],At[Le],2,gi,1,0)<0||Ee(e,i,r.lensLv[3],Gt[Le],At[Le],r.lensLv[Le],Gt[Le],At[Le],2,gi,0,1)<0)return-1;Fi=r.lensLv[Le]}else zt.end(),Fi=r.lensLv[Le]}else{for(let Ae=1;Ae<=Le;Ae++)if(Ee(e,i,r.lensLv[Ae-1],Gt[Ae-1],At[Ae-1],r.lensLv[Ae],Gt[Ae],At[Ae],1,0,0,0)<0)return-1;if(gi>.3&&(Ee(e,i,r.lensLv[Le],Gt[Le],At[Le],r.lensLv[3],Gt[Le],At[Le],2,gi,1,0)<0||Ee(e,i,r.lensLv[3],Gt[Le],At[Le],r.lensLv[Le],Gt[Le],At[Le],2,gi,0,1)<0))return-1;Fi=r.lensLv[Le]}}else Le=0,Fi=r.lensLv[0];const G0=re,A0=Float32Array.from(tt),q0=Float32Array.from(He);re=Fi.view;const gl=Fi.w,xl=Fi.h,bl=1<<Le;if(tt[0]=Q/bl/gl,tt[1]=Q/bl/xl,tt[2]=-(Nr*Q)/bl/gl,tt[3]=-(Ir*Q)/bl/xl,He[0]=.5/gl,He[1]=.5/xl,He[2]=(Gt[Le]-.5)/gl,He[3]=(At[Le]-.5)/xl,z=!0,Re(ye,t.standView,1,te,1)<0)return A(),-1;re=G0,tt.set(A0),He.set(q0),z=!0,te+=1+W;continue}const gt=ut===9;if(Ne<0){let W=te+1;for(;W<v&&(f[W*H+20]|0)===Ne;){const Q=Math.round(f[W*H+5]);if(Q===8||Q===14||Q===15||Q!==ut)break;W++}const le=Ne!==pe;l.glassDrawn=!0;const ye=le&&ae&&!qe.length&&$i.get(te);if(ye&&ye.end===W&&!Ws.has(Ne)&&Nn(ye.m,2)){Tl(te,null),pe=Ne,Pe=!1,te=W;continue}if(le){const Q=Dn(te,W,v,Ze,!1,!!(S&&Y<.999));if(!Q)Tl(te,null),Pe=!1,pe=Ne;else{const Fe=[Xs(),$s(),Ji(),d,k,w,Y,q?1:0];let ce=C===n?cr.get(te):null,we=ce||Xn(te,v,vt,Q,Ze);!ce&&we&&(ce=Ua(r,Q,Fe,te));let Ce=!1,Ge=-1;if(ce)ce.lastFrame=ui,Ge=r.glassSlots.indexOf(ce);else{if(Ce=!0,A(),Wc(e,i,r,C,D,p,a,Q,N)<0)return-1;const Ie=Ic(e,r,Q,ui,wt,i);ce=Ie.slot,Ge=Ie.idx;const $e=!l.cutOn||Q.px0>=ct[0]&&Q.px0+Q.w<=ct[0]+ct[2]&&Q.pb0>=ct[1]&&Q.pb0+Q.h<=ct[1]+ct[3];we&&!l.drewMissing&&$e&&(Bc(ce,Q,Fe,te),ce.valid||(we=!1))}Tl(te,ce),re=Nc(Q,ce.view,ce.bw,ce.bh);const Te=Ce&&(we||!l.adSameAgain),Je=Cn(te,v,Q,Te,ce.tex,l.adCurDt,l.adFrameSerial,Ce&&!Te,ce.valid?ce.key:null);if(Je.length&&(A(),Vc(e,i,r,re,Je,l.adCurDt)<0)||l.adMode>0&&Kc(e,i,r,re,te,W,v,Te,l.adCurDt,l.adFrameSerial,Ze,A)<0)return-1;yl(),z=!0,Pe=!0,pe=Ne,qe.length===0&&Ge>=0&&Ws.has(Ne)&&(wt.add(Ge),ht.set(Ne,{btView:re,map:Float32Array.from(tt),uvc:Float32Array.from(He)}))}}if(Pe){if(qe.length===0){const Fe=l.adCurMask;kn(te,W,bi,l.adFrameSerial,le),l.adCurMask!==Fe&&(z=!0)}const Q=ut===6&&f[te*H+23]>0;if(ut===6&&!Q){let Fe=te;for(;Fe<W;){const ce=Pl(Fe*H);let we=Fe+1;for(;we<W&&Pl(we*H)===ce;)we++;let Ce=(el&1<<ce)!==0;if(Ce){for(let Te=Fe;Te<we;Te++)if(!Vt(f,Te*H,ce,o)){Ce=!1;break}}const Ge=Ve(ce,Ce,Fe,we-Fe,we,l.gthrough>.5);if(Ge!==1)return A(),Ge;Fe=we}}else{const Fe=Q?1:W-te;let ce=(el&1<<ut)!==0;if(ce){for(let Ce=te;Ce<te+Fe;Ce++)if(!Vt(f,Ce*H,ut,o)){ce=!1;break}}const we=Ve(ut,ce,te,Fe,W,(ut===6||ut===5&&f[te*H+22]<-.5)&&l.gthrough>.5);if(we!==1)return A(),we}}te=W;continue}const ti=Ne===0&&ut===0&&l.fastRectOn?Ri("rect",D,N):null,qi=Ne===0&&ut===1?Ri("glyph",D,N):null,ir=!!(ti||Ne===0&&l.fastRectOn&&t.fastPipes.has("rect:"+D)),rr=!!(qi||Ne===0&&t.fastPipes.has("glyph:"+D)),Si=Rt(-1,D,"premul",!1,!1);let St=null;if(_t&&qe.length===0&&D===c&&(l.fastRectOn&&t.fastPipes.has("rect:"+D))===y.fastRectReady&&t.fastPipes.has("glyph:"+D)===y.fastGlyphReady&&Si===y.allowMulti){for(;fi<T.length&&T[fi].start<te;)fi++;fi<T.length&&T[fi].start===te&&(St=T[fi++])}St||(St=us(f,te,v,o,Ze,ir,rr,Si,I)),St.wantMulti&&!Si&&l.firstFrameSubmitted&&Qe(-1,D,"premul",!1,!1,!1);const Lr=St.end;let Me=te,xe=St.end;if(St.fastTag==="rect"){for(;Me<xe&&f[Me*H+11]===0;)Me++;if(Me===xe){te=Lr;continue}for(;f[(xe-1)*H+11]===0;)xe--}const Be=Ze?Ze[te]:0;if(et&&qe.length===0&&!gt&&ut!==17&&(Ne===0||Ne>Pi&&Ne<=lt||hi(Ne)?.wgpuView)){const W=O||(O=Vs(Ks(v)));let le=!1;for(let ye=Me;ye<xe;ye++)if(Is(W,ye,et)){le=!0;break}if(!le){te=Lr;continue}}let he=!1,ii=null,Ot=null,Ke=null;if(Be<0){const W=ht.get(Be);W&&(ii=re,Ot=Float32Array.from(tt),Ke=Float32Array.from(He),re=W.btView,tt.set(W.map),He.set(W.uvc),z=!0,he=!0)}const Et=()=>{he&&(re=ii,tt.set(Ot),He.set(Ke),z=!0)},Yt=gt?"destout":"premul";let Ht=null;if(St.fastTag==="rect")Ht=ti;else if(St.fastTag==="glyph")Ht=qi;else{let W=St.pipeKind;Ne===0&&!St.multi&&!St.runCore&&!gt&&Si&&zi(f,te*H,W)&&!Rt(W,D,Yt,!1,!1)&&(l.firstFrameSubmitted&&Qe(W,D,Yt,!1,!1,!1),W=-1);let le=!gt&&St.allShort;W===-1&&le&&!Rt(-1,D,Yt,!0,!1)&&(l.firstFrameSubmitted&&Qe(-1,D,Yt,!1,!0,!1),le=!1),Ht=Ft(W,D,Yt,N,le,St.runCore)}if(!Ht)return Et(),A(),0;let ki=t.standView,pi=1,rt=!1,Ye=null;if(!gt&&Ne>0){const W=hi(Ne);Ye=W;const le=Sr(W,Ne<=Pi&&W&&W.mips?W.mips:1,M);le?(ki=le.view,pi=le.mips):Ne>Pi?(Ne>lt&&(l.drewMissing=!0),rt=!0):l.drewMissing=!0}if(!rt){const W=gt?G:J(Ne,Ye);if((l.stripsOn&&Ne===0&&!gt&&St.bandableCount>0?bt(Ht,ki,pi,Me,xe):Re(Ht,ki,pi,Me,xe-Me,null,W))<0)return Et(),A(),-1}Et(),te=Lr}return C!==n&&A(),1};if(!b){if(vr()&&!V&&!R&&!h&&!_&&!N){P=s,C=n,D=c,K=[0,0,p,a],l.cutOn=!1,re=null,tt.fill(0),He.fill(0),bi.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,yl(),z=!0;const ge=as(f,v,p,a,o,d,k,w,Y);let fe=ge.start;const et=fe,ot=l.fastRectOn?Ri("rect",D,!1):null,vt=Ri("glyph",D,!1),Ze=!!ot,ht=!!vt,wt=Rt(-1,D,"premul",!1,!1),qe=!!(T&&y&&y.format===D&&y.sc===o&&y.fastRectReady===Ze&&y.fastGlyphReady===ht&&y.allowMulti===wt&&y.minFlat===I);let _e=0;const pe=[],Pe=[],te=[];let _t=null,fi=0,Ne=0,ut=!0,gt=!1;const ti=p/o,qi=a/o;let ir=null,rr=!1;const Si=(Me,xe)=>{for(let Be=Me;Be<xe;Be++){const he=Be*H,ii=Math.round(f[he+5]);if(ii!==2&&!(ii===0&&Vi(f,he,o,I)))continue;if(ii===0&&f[he+11]>0&&f[he+6]<=0){if(rr||(rr=!0,ir=Ri("flat",D,!1)),zr(Be,v,o,0,0,p,a,xi,I)>=0){if(ir)return!0;gt=!0}}else if(zr(Be,v,o,0,0,p,a,xi,I)>=0)return!0}return!1};for(;fe<v;){const Me=f[fe*H+20]|0,xe=Math.round(f[fe*H+5]);if(xe===12){fe++;continue}const Be=xe===9;Me===0&&xe===0&&l.fastRectOn&&!Ze&&(gt=!0),Me===0&&xe===1&&!ht&&(gt=!0);let he=null;if(qe){for(;_e<T.length&&T[_e].start<fe;)_e++;_e<T.length&&T[_e].start===fe&&(he=T[_e++])}he||(he=us(f,fe,v,o,null,Ze,ht,wt,I)),he.wantMulti&&!wt&&(gt=!0,l.firstFrameSubmitted&&Qe(-1,D,"premul",!1,!1,!1)),he.multi&&(l.fastRectOn&&!Ze||!ht)&&(gt=!0);const ii=he.end;let Ot=fe,Ke=he.end;if(he.fastTag==="rect"){for(;Ot<Ke&&f[Ot*H+11]===0;)Ot++;if(Ot===Ke){fe=ii;continue}for(;f[(Ke-1)*H+11]===0;)Ke--}const Et=Be?"destout":"premul";let Yt=null,Ht=he.pipeKind,ki=!1;if(he.fastTag==="rect")Yt=ot;else if(he.fastTag==="glyph")Yt=vt;else{let le=he.pipeKind;Me===0&&!he.multi&&!he.runCore&&!Be&&wt&&zi(f,fe*H,le)&&!Rt(le,D,Et,!1,!1)&&(gt=!0,l.firstFrameSubmitted&&Qe(le,D,Et,!1,!1,!1),le=-1);let ye=!Be&&he.allShort;le===-1&&ye&&!Rt(-1,D,Et,!0,!1)?(gt=!0,l.firstFrameSubmitted&&Qe(-1,D,Et,!1,!0,!1),ye=!1):ye&&!Rt(le,D,Et,!0,he.runCore)&&(gt=!0),Ht=le,ki=ye,Yt=Ft(le,D,Et,!1,ye,he.runCore)}if(!Yt)return 0;let pi=t.standView,rt=1,Ye=!1,W=null;if(!Be&&Me>0){const le=hi(Me);W=le;const ye=Sr(le,Me<=Pi&&le&&le.mips?le.mips:1,M);if(_t||(_t=new Set),!_t.has(Me)){_t.add(Me);const Q=Me<=lt?le&&le.gamutP3?1:0:le&&le.gamutP3!==void 0?le.gamutP3?1:0:G;te.push({tid:Me,view:ye?ye.view:null,mips:ye?ye.mips:0,gamutP3:Q})}ye?(pi=ye.view,rt=ye.mips):Me>Pi?(Me>lt&&(l.drewMissing=!0),Ye=!0):l.drewMissing=!0}if(!Ye){const le=Be?G:J(Me,W),ye=Ke-Ot,Q=ye>=Mr&&!Be&&!he.runCore&&(he.fastTag==="rect"||he.fastTag==="glyph"||br(Ht));let Fe=!1;if(Q){const ce=zc(!1),we=he.fastTag?Mc(he.fastTag,D):Rc(Ht,D,Et,ki);if(ce&&we){let Ce=Ot,Ge=!0;for(;Ce<Ke;){const Te=Math.min(no,Ke-Ce),Je=Te+Ml-1>>>8,Ie=bs(fi+Te,Ne+Je,i.cullCursor+1);if(Ie===0){Ge=!1;break}Ie===2&&(i.grew=!0);const $e=i.cullCursor++,jt=Ne,Ci=fi;Ne+=Je,fi+=Te;const kt=$e*t.cullUboFloats,We=t.cullUboU32,ft=t.cullUboCpu;We[kt+0]=Ce>>>0,We[kt+1]=Te>>>0,We[kt+2]=Je>>>0,We[kt+3]=Ci>>>0,We[kt+4]=$e>>>0,We[kt+5]=jt>>>0,ft[kt+6]=ti,ft[kt+7]=qi,ft[kt+8]=o,ft[kt+9]=0,ft[kt+10]=0,ft[kt+11]=ti,ft[kt+12]=qi,We[kt+13]=0,We[kt+14]=0,We[kt+15]=0,Pe.push({uboSlot:$e,wgCount:Je}),pe.push({pipe:we,imgView:pi,mips:rt,start:0,count:0,indirectOff:$e*16,cullBase:Ci,gamutFlags:le,bandable:!1,uboSlot:-1}),Ce+=Te}if(!Ge&&Ce<Ke){const Te=l.stripsOn&&Me===0&&!Be&&he.bandableCount>0&&Si(Ce,Ke);Te&&(ut=!1),pe.push({pipe:Yt,imgView:pi,mips:rt,start:Ce,count:Ke-Ce,indirectOff:-1,cullBase:0,gamutFlags:le,bandable:Te,uboSlot:-1})}Fe=!0}else{const Ce=he.fastTag?`fast:${he.fastTag}:${D}`:`basic:${Ht}:${D}:${Et}:${ki?1:0}`;!t.cullCsFailed&&!t.cullRenderFailed.has(Ce)&&(gt=!0)}}if(!Fe){const ce=l.stripsOn&&Me===0&&!Be&&he.bandableCount>0&&Si(Ot,Ke);ce&&(ut=!1),pe.push({pipe:Yt,imgView:pi,mips:rt,start:Ot,count:ye,indirectOff:-1,cullBase:0,gamutFlags:le,bandable:ce,uboSlot:-1})}}fe=ii}if(i.grew)return r&&(r.solidBundle=null),1;if(Pe.length>0){const Me=Ca(),xe=e.beginComputePass();xe.setPipeline(t.cullCsPipes.count);for(let Be=0;Be<Pe.length;Be++){const he=Pe[Be];xe.setBindGroup(0,Me,[he.uboSlot*t.cullUboStride]),xe.dispatchWorkgroups(he.wgCount,1,1)}xe.setPipeline(t.cullCsPipes.scan);for(let Be=0;Be<Pe.length;Be++){const he=Pe[Be];xe.setBindGroup(0,Me,[he.uboSlot*t.cullUboStride]),xe.dispatchWorkgroups(1,1,1)}xe.setPipeline(t.cullCsPipes.scatter);for(let Be=0;Be<Pe.length;Be++){const he=Pe[Be];xe.setBindGroup(0,Me,[he.uboSlot*t.cullUboStride]),xe.dispatchWorkgroups(he.wgCount,1,1)}xe.end()}if(pe.length===0)return r&&(r.solidBundle=null),ie("clear",{r:ge.clearR,g:ge.clearG,b:ge.clearB,a:Y}),A(),1;if(ut&&r&&r.firstValidated&&!g&&typeof m.createRenderBundleEncoder=="function"){let Me=-1,xe=-1,Be=-1,he=-1;for(let rt=0;rt<pe.length;rt++){const Ye=pe[rt];if(he<0||Ye.mips!==Me||Ye.cullBase!==xe||Ye.gamutFlags!==Be){if(he=ne(ti,qi,o,Ye.mips,0,0,Ye.cullBase,Ye.gamutFlags),he<0)return r.solidBundle=null,-1;Me=Ye.mips,xe=Ye.cullBase,Be=Ye.gamutFlags}Ye.uboSlot=he}if(i.grew)return r.solidBundle=null,1;const ii=t.cullIdxBuf||t.cullDummyIdxBuf,Ot=Xe(),Ke=r.solidBundle;let Et=!!(Ke&&Ke.fmt===c&&Ke.gen===t.gen&&Ke.gamutP3===G&&Ke.instBuf===t.instBuf&&Ke.uboBuf===t.uboBuf&&Ke.atlasView===t.atlasView&&Ke.cullIdxBuf===ii&&Ke.indirectBuf===t.indirectBuf&&Ke.optBg===Ot&&Ke.W===p&&Ke.Hh===a&&Ke.sc===o&&Ke.ops.length===pe.length);if(Et)for(let rt=0;rt<pe.length;rt++){const Ye=Ke.ops[rt],W=pe[rt];if(Ye.pipe!==W.pipe||Ye.imgView!==W.imgView||Ye.mips!==W.mips||Ye.start!==W.start||Ye.count!==W.count||Ye.indirectOff!==W.indirectOff||Ye.uboSlot!==W.uboSlot||Ye.cullBase!==W.cullBase||Ye.gamutFlags!==W.gamutFlags){Et=!1;break}}const Yt=!!(l.firstFrameSubmitted&&!l.drewMissing&&!l.missing&&!gt&&l.gadN===0),Ht=i.uboCursor,ki=i.cullCursor,pi=rt=>{const Ye=Ht*t.uboFloats,W=Ye>0?new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,Ye).slice():null,le=ki*t.cullUboFloats,ye=le>0&&t.cullUboU32?t.cullUboU32.slice(0,le):null;return{bundle:rt,fmt:c,gen:t.gen,gamutP3:G,instBuf:t.instBuf,uboBuf:t.uboBuf,atlasView:t.atlasView,cullIdxBuf:ii,indirectBuf:t.indirectBuf,cullUboBuf:Pe.length>0?t.cullUboBuf:null,wgCountsBuf:Pe.length>0?t.wgCountsBuf:null,wgOffsetsBuf:Pe.length>0?t.wgOffsetsBuf:null,optBg:Ot,W:p,Hh:a,sc:o,n:v,cssW:l.cssW,cssH:l.cssH,r:d,g:k,b:w,clearR:ge.clearR,clearG:ge.clearG,clearB:ge.clearB,usedOpaqueFillClear:ge.usedOpaqueFillClear,glassLightAngle:l.glassLightAngle,firstClearSkipped:et,stripsOn:l.stripsOn,minFlat:I,fastRectOn:l.fastRectOn,fastRectReady:Ze,fastGlyphReady:ht,flatReady:t.fastPipes.has("flat:"+D),allowMulti:wt,cullCsReady:t.cullCsReady,fullyUpgraded:Yt,cullJobs:Pe,cullCount:ki,cullUboSnapshot:ye,uboCount:Ht,uboSnapshot:W,usedTids:te,ops:pe}};if(Et)r.solidBundle=pi(Ke.bundle);else{const rt=m.createRenderBundleEncoder({colorFormats:[c]}),Ye=Qr();let W=null,le=null,ye=-1,Q=!1;for(let ce=0;ce<pe.length;ce++){const we=pe[ce];we.pipe!==W&&(rt.setPipeline(we.pipe),W=we.pipe),we.uboSlot!==ye&&(rt.setBindGroup(0,Ye,[we.uboSlot*t.uboStride]),ye=we.uboSlot);const Ce=we.imgView||t.standView;Ce!==le&&(rt.setBindGroup(1,ls(Ce)),le=Ce),Q||(rt.setBindGroup(2,Ot),Q=!0),we.indirectOff>=0?rt.drawIndirect(t.indirectBuf,we.indirectOff):rt.draw(6,we.count,0,we.start)}const Fe=rt.finish();r.solidBundle=pi(Fe)}return ie("clear",{r:ge.clearR,g:ge.clearG,b:ge.clearB,a:Y}),Z.executeBundles([r.solidBundle.bundle]),A(),1}r&&(r.solidBundle=null);const Lr=Xe();ie("clear",{r:ge.clearR,g:ge.clearG,b:ge.clearB,a:Y});for(let Me=0;Me<pe.length;Me++){const xe=pe[Me];if(xe.indirectOff>=0){if(ke(xe.pipe,xe.imgView,xe.mips,Lr,xe.cullBase,xe.gamutFlags)<0)return A(),-1;Z.drawIndirect(t.indirectBuf,xe.indirectOff)}else if(xe.bandable){if(bt(xe.pipe,xe.imgView,xe.mips,xe.start,xe.start+xe.count)<0)return A(),-1}else if(Re(xe.pipe,xe.imgView,xe.mips,xe.start,xe.count,Lr,xe.gamutFlags)<0)return A(),-1}return A(),1}r&&(r.solidBundle=null);const ae=tr(null,!1);return A(),ae}if(r&&(r.solidBundle=null),b.length>0)for(const ae of b){const ge=tr(ae,!0);if(ge!==1)return A(),ge}return A(),1}function ul(e,i,r,s,n,c){return si(0,()=>Qt(e,!0))&&l.rendering&&!l.cb&&l.activeBackendKind==="webgl2"?Jn.present(i,r,s,n,c):"fallback"}function Yc(e,i,r,s=1,n=!1){let c=-1;const p=!!(n&&s<.999),a=tl(),o=l.fastRectOn?Ri("rect",r,!1):null,f=Ri("glyph",r,!1),v=l.fastRectOn&&r!=="rgba8unorm"?t.fastPipes.get("rect:rgba8unorm")||null:o,d=r!=="rgba8unorm"?t.fastPipes.get("glyph:rgba8unorm")||null:f,k=Rt(-1,r,"premul",!1,!1);let w=!!(o||Ft(0,r,"premul",!1,!1,!1)),b=0,Y=0,N=0,V=0,M=0,R=0,h=0,g=!1,_=!1,T=!1,y=!1;const q=[];let S=!0,L=0,I=0,G=-1,J=0,ne=0,O=o?0:1,P=0,C=0,D=0,K=0,re=0,Z=0,ee=0;const j=[0,0,0,0,0,0,0,0],E=(se,ue,F,z,A=!1)=>{br(se)||(A=!0);const ie=1<<(se===-1?30:se),ze=ue?"rgba8unorm":r;if(F==="destout"){const Xe=(ue?4:0)|(A?2:0)|(z?1:0);if((j[Xe]&ie)!==0)return;if(j[Xe]|=ie,z){if(Rt(se,ze,F,!0,A))return;l.firstFrameSubmitted&&Qe(se,ze,F,!1,!0,A),E(se,ue,F,!1,A);return}Ft(se,ze,F,!1,!1,A)||(w=!1);return}if(z){if(ue)if(A){if((ee&ie)!==0)return;ee|=ie}else{if((re&ie)!==0)return;re|=ie}else if(A){if((D&ie)!==0)return;D|=ie}else{if((P&ie)!==0)return;P|=ie}if(Rt(se,ze,F,!0,A))return;l.firstFrameSubmitted&&Qe(se,ze,F,!1,!0,A),E(se,ue,F,!1,A);return}if(ue)if(A){if((Z&ie)!==0)return;Z|=ie}else{if((K&ie)!==0)return;K|=ie}else if(A){if((C&ie)!==0)return;C|=ie}else{if((O&ie)!==0)return;O|=ie}Ft(se,ze,F,!1,!1,A)||(w=!1)},X=(se,ue,F,z=!1)=>{const A=(z||se!==5)&&(y||p);if(ys())E(se,ue,"premul",F,!0),A&&E(se,ue,"destout",F,!0);else{const ie=ue?"rgba8unorm":r;cl(se,ie,!1,F,"premul"),A&&cl(se,ie,!1,F,"destout"),(!Rt(se,ie,"premul",!1,!0)||A&&!Rt(se,ie,"destout",!1,!0))&&(N++,E(0,ue,"premul",!1))}};for(let se=0;se<i;){const ue=se*H,F=Math.round(e[ue+5]);if(F===12){se++;continue}if(F<0||F>21||!Dl.has(F)){c=F;break}const z=e[ue+20]|0;z<0?(g=!0,z!==I&&(Y++,I=z)):Ll(F)&&(I=0);const A=L>0;if(F===14){g=!0,_=!0,G=-1;const Ve=Math.abs(e[ue+7]),bt=Ve<=0&&e[ue+6]>.5;L<Gs&&(bt||Ve>0)&&L++,se++;continue}if(F===15){g=!0,_=!0,G=-1,b++,L>0&&L--,E(4,L>0,"premul",!1),se++;continue}if(F===8){g=!0,G=-1,V++,M++,E(8,A,"premul",!1);let Ve=Math.round(e[ue+12]);Ve<0&&(Ve=0),se+1+Ve>i&&(Ve=i-se-1);let bt=-1,ui=0,tr=!1;for(let ae=se+1;ae<se+1+Ve;ae++){const ge=ae*H,fe=Math.round(e[ge+5]);if(fe===12){bt=-1,ui=0,tr=!1;continue}if(fe<0||fe>21||!Dl.has(fe)){c=fe;break}const et=e[ge+20]|0;if(fe===9&&(y=!0),fe===5||fe===6||fe===8||fe===9||fe===14||fe===15||et<0){bt=-1,ui=0,tr=!1;continue}const ot=Ki(e,ge,fe);(fe!==bt||et!==ui||ot!==tr)&&(M++,bt=fe,ui=et,tr=ot),(fe===7||fe===2)&&e[ge+23]<0&&e[ge+6]!==0&&(T=!0),E(fe,!0,"premul",Vt(e,ge,fe,l.dpr),ot)}if(c>=0)break;se+=1+Ve;continue}if((F===5||F===6)&&(g=!0),F===9&&(y=!0),z<0){if((F===7||F===2)&&e[ue+23]<0&&e[ue+6]!==0&&(T=!0),F===6&&e[ue+23]<=0){const Ve=Pl(ue);(Ve!==G||z!==J)&&(M++,G=Ve,J=z,ne=0),X(Ve,A,Vt(e,ue,Ve,l.dpr))}else(F!==G||z!==J)&&(M++,G=F,J=z,ne=0),F===5||F===6?X(F,A,Vt(e,ue,F,l.dpr),F===5&&e[ue+22]<-.5):E(F,A,F===9?"destout":"premul",F!==9&&Vt(e,ue,F,l.dpr),!0);se++;continue}G=-1,J=0,ne=0;const ie=!!(A?v:o),ze=!!(A?d:f),Xe=A?"rgba8unorm":r,ke=A?Rt(-1,Xe,"premul",!1,!1):k,Re=us(e,se,i,l.dpr,null,ie,ze,ke,a);if(Re.wantMulti&&!ke&&l.firstFrameSubmitted&&Qe(-1,Xe,"premul",!1,!1,!1),M++,R+=Re.bandableCount,!Re.multi)for(let Ve=se;Ve<Re.end;Ve++){const bt=Ve*H;e[bt+23]<0&&(h++,(F===7||F===2)&&e[bt+6]!==0&&(T=!0))}if(S&&(g||_||V>0||T||A?S=!1:q.push(Re)),!Re.fastTag){const Ve=Re.pipeKind===9?"destout":"premul";let bt=Re.pipeKind;z===0&&!Re.multi&&!Re.runCore&&bt!==9&&ke&&zi(e,se*H,bt)&&!Rt(bt,Xe,Ve,!1,!1)&&(l.firstFrameSubmitted&&Qe(bt,Xe,Ve,!1,!1,!1),bt=-1);let ui=bt!==9&&Re.allShort;bt===-1&&ui&&!Rt(-1,Xe,Ve,!0,!1)&&(l.firstFrameSubmitted&&Qe(-1,Xe,Ve,!1,!0,!1),ui=!1),E(bt,A,Ve,ui,Re.runCore)}se=Re.end}const be=S&&!g&&!_&&V===0&&!T&&c<0;return{unsupKind:c,ready:w,blurPops:b,glassCaptures:Y,glassFills:N,lensCount:V,runCount:M,bandable:R,adaptiveNonGlass:h,hasGlass:g,hasBlurLayer:_,hasLens:V>0,hasVeil:T,runs:be?q:null,runsMeta:be?{format:r,sc:l.dpr,fastRectReady:!!o,fastGlyphReady:!!f,allowMulti:k,minFlat:a}:null}}function Ga(e,i,r){let s=t.uboShadowValid&&t.uboShadowWin===r&&t.uboShadowLen===i&&t.uboShadowU32&&t.uboShadowU32.length>=i;if(s){const n=t.uboShadowU32;for(let c=0;c<i;c++)if(e[c]!==n[c]){s=!1;break}}s||((!t.uboShadowU32||t.uboShadowU32.length<i)&&(t.uboShadowU32=new Uint32Array(Math.max(i,t.uboCapSlots*t.uboFloats))),t.uboShadowU32.set(e,0),t.uboShadowLen=i,t.uboShadowWin=r,t.uboShadowValid=!0,ve.writeBuffer(t.uboBuf,0,e,0,i))}function Aa(e,i,r){let s=t.cullUboShadowValid&&t.cullUboShadowWin===r&&t.cullUboShadowLen===i&&t.cullUboShadowU32&&t.cullUboShadowU32.length>=i;if(s){const n=t.cullUboShadowU32;for(let c=0;c<i;c++)if(e[c]!==n[c]){s=!1;break}}s||((!t.cullUboShadowU32||t.cullUboShadowU32.length<i)&&(t.cullUboShadowU32=new Uint32Array(Math.max(i,t.cullUboCap*t.cullUboFloats))),t.cullUboShadowU32.set(e,0),t.cullUboShadowLen=i,t.cullUboShadowWin=r,t.cullUboShadowValid=!0,ve.writeBuffer(t.cullUboBuf,0,e,0,i))}function Hc(e,i,r,s,n,c,p,a){if(c||!vr()||!(i>0))return null;const o=po(e),f=o==="Float32Array"&&(e.byteOffset&3)===0,v=o==="Float64Array";if(!f&&!v)return null;const d=i*H,k=d+H;if(e.length<d)return null;const w=l.wgpuWin,b=w&&w.solidBundle,Y=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;if(!b||!b.fullyUpgraded||b.n!==i||b.fmt!==U||b.gen!==t.gen||b.gamutP3!==Y||b.W!==p||b.Hh!==a||b.sc!==l.dpr)return null;const N=t.cullIdxBuf||t.cullDummyIdxBuf;if(b.instBuf!==t.instBuf||b.uboBuf!==t.uboBuf||b.atlasView!==t.atlasView||b.cullIdxBuf!==N||b.indirectBuf!==t.indirectBuf)return null;const V=tl();if(b.stripsOn!==l.stripsOn||b.minFlat!==V||b.fastRectOn!==l.fastRectOn||b.glassLightAngle!==l.glassLightAngle)return null;const M=!!(l.fastRectOn&&t.fastPipes.has("rect:"+U)),R=t.fastPipes.has("glyph:"+U),h=t.fastPipes.has("flat:"+U),g=Rt(-1,U,"premul",!1,!1);if(b.fastRectReady!==M||b.fastGlyphReady!==R||b.flatReady!==h||b.allowMulti!==g||b.cullCsReady!==t.cullCsReady||b.cullJobs.length>0&&(!t.cullCsReady||!t.cullCsPipes||b.cullUboBuf!==t.cullUboBuf||b.wgCountsBuf!==t.wgCountsBuf||b.wgOffsetsBuf!==t.wgOffsetsBuf))return null;const _=!w.firstValidated||w.validatedW!==p||w.validatedH!==a;if(l.shiftHas||l.dirtyTold&&!l.dirtyWhole||l.missing||l.rendering||l.refFrameName!==null||zl.size!==0||l.videoPending()||l.adSettling||l.gadN!==0||t.pendingMipmaps&&t.pendingMipmaps.length>0||_||!t.instShadowValid||t.instShadowWin!==w||t.instShadowN!==i||!l.lastKept||l.lastN!==i||l.f32.length<k||!t.instShadowU32||t.instShadowU32.length<k||!t.instShadowI32||!t.instShadowF32||l.f32!==t.instShadowF32Ref||l.f32Gen!==t.instShadowF32Gen||b.optBg!==Sa(w,null))return null;if(b.usedTids.length>0)for(let C=0;C<b.usedTids.length;C++){const D=b.usedTids[C],K=hi(D.tid),re=Sr(K,D.tid<=Pi&&K&&K.mips?K.mips:1,null),Z=re?re.view:null,ee=re?re.mips:0,j=D.tid<=lt?K&&K.gamutP3?1:0:K&&K.gamutP3!==void 0?K.gamutP3?1:0:Y;if(Z!==D.view||ee!==D.mips||j!==(D.gamutP3?1:0))return null}let T,y;if(f){const C=new Int32Array(e.buffer,e.byteOffset,d);T=cs(C,t.instShadowI32,d),y=e}else{t.instShadowF32Gen=-1,l.f32.set(e.subarray(0,d),0);const C=new Int32Array(l.f32.buffer,l.f32.byteOffset,d);T=cs(C,t.instShadowI32,d),y=l.f32}const q=!Object.is(r,l.lastR)||!Object.is(s,l.lastG)||!Object.is(n,l.lastB)||!Object.is(l.cssW,b.cssW)||!Object.is(l.cssH,b.cssH),S=T.first<d,L=S?T.first/H|0:0,I=S?T.last/H|0:-1,G=S?I-L+1:0;let J=!0,ne=b.clearR,O=b.clearG,P=b.clearB;if(r!==b.r||s!==b.g||n!==b.b||S&&L<=b.firstClearSkipped){const C=as(y,i,p,a,l.dpr,r,s,n,1);C.start!==b.firstClearSkipped||C.usedOpaqueFillClear!==b.usedOpaqueFillClear||C.usedOpaqueFillClear&&(C.clearR!==b.clearR||C.clearG!==b.clearG||C.clearB!==b.clearB)?J=!1:(ne=C.clearR,O=C.clearG,P=C.clearB)}if(J&&G>Math.min(fo,i)&&(J=!1),J&&S){const C=t.instShadowF32;if(l.stripsOn&&L>b.firstClearSkipped){const K=L-1,re=K*H;(C[re+20]|0)===0&&Math.round(C[re+5])===2&&il(C,K,i,l.dpr,p,a,V,b.flatReady)!==il(y,K,i,l.dpr,p,a,V,h)&&(J=!1)}const D=L<b.firstClearSkipped?b.firstClearSkipped:L;for(let K=D;J&&K<=I;K++)if(!xc(C,y,K,i,l.dpr,p,a,b,V,h)){J=!1;break}}if(!J)return{status:null,copiedF32:v,diff:T,sentinelDirty:q};try{const D=w.ctx.getCurrentTexture().createView(),K=m.createCommandEncoder();if(b.cullJobs.length>0){const ee=Ca(),j=K.beginComputePass();j.setPipeline(t.cullCsPipes.count);for(let E=0;E<b.cullJobs.length;E++){const X=b.cullJobs[E];j.setBindGroup(0,ee,[X.uboSlot*t.cullUboStride]),j.dispatchWorkgroups(X.wgCount,1,1)}j.setPipeline(t.cullCsPipes.scan);for(let E=0;E<b.cullJobs.length;E++){const X=b.cullJobs[E];j.setBindGroup(0,ee,[X.uboSlot*t.cullUboStride]),j.dispatchWorkgroups(1,1,1)}j.setPipeline(t.cullCsPipes.scatter);for(let E=0;E<b.cullJobs.length;E++){const X=b.cullJobs[E];j.setBindGroup(0,ee,[X.uboSlot*t.cullUboStride]),j.dispatchWorkgroups(X.wgCount,1,1)}j.end()}const re=K.beginRenderPass({colorAttachments:[{view:D,loadOp:"clear",storeOp:"store",clearValue:{r:ne,g:O,b:P,a:1}}]});re.setViewport(0,0,p,a,0,1),re.setScissorRect(0,0,p,a),re.executeBundles([b.bundle]),re.end();const Z=K.finish();if(t.instShadowF32Gen=-1,S){const ee=T.first,j=T.last,E=j+1-ee;f&&l.f32.set(e.subarray(ee,j+1),ee);const X=new Uint32Array(y.buffer,y.byteOffset,d);E*10<k*6?(t.instShadowU32.set(X.subarray(ee,j+1),ee),ve.writeBuffer(t.instBuf,ee*4,X,ee,E)):(t.instShadowU32.set(X,0),ve.writeBuffer(t.instBuf,0,X,0,d))}if(q){l.f32.fill(0,d,d+H),l.f32[d]=-16,l.f32[d+1]=-16,l.f32[d+2]=l.cssW+32,l.f32[d+3]=l.cssH+32,l.f32[d+8]=r,l.f32[d+9]=s,l.f32[d+10]=n,l.f32[d+11]=1,l.f32[d+16]=-1e9,l.f32[d+17]=-1e9,l.f32[d+18]=1e9,l.f32[d+19]=1e9;const ee=new Uint32Array(l.f32.buffer,l.f32.byteOffset+d*4,H);t.instShadowU32.set(ee,d),ve.writeBuffer(t.instBuf,d*4,ee,0,H),b.r=r,b.g=s,b.b=n,b.clearR=ne,b.clearG=O,b.clearB=P,b.cssW=l.cssW,b.cssH=l.cssH}b.uboCount>0&&b.uboSnapshot&&Ga(b.uboSnapshot,b.uboCount*t.uboFloats,w),b.cullCount>0&&b.cullUboSnapshot&&t.cullUboBuf&&Aa(b.cullUboSnapshot,b.cullCount*t.cullUboFloats,w),ve.submit([Z])}catch(C){return _r(t),gr(t),xr(t),w.solidBundle=null,oe.log("invar webgpu present error: "+C),{status:ul("wgpu-present-error",e,i,r,s,n)}}return l.f32Gen++,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,l.lastN=i,l.lastR=r,l.lastG=s,l.lastB=n,l.lastKept=!0,l.adMode=1,l.adCurDt=wl(),l.adFrameSerial++,l.adSameAgain=!1,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,l.shiftHas=!1,l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1,l.curW=p,l.curH=a,l.curScale=l.dpr,l.donorPlanReady=!0,l.drewMissing=!1,l.glassDrawn=!1,l.missing=!1,Ns(!0,l.adFrameSerial),w.swapOk=!0,w.swapW=p,w.swapH=a,w.swapDpr=l.dpr,w.cvOk=!1,l.winActive===0&&(l.firstFrameSubmitted=!0),w.validatedW=p,w.validatedH=a,w.firstValidated=!0,l.firstFrameSubmitted&&ds(),Cl(),{status:"presented"}}function qa(e,i){return l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===e&&l.wgpuWin.cv.h===i&&l.wgpuWin.cvDpr===l.dpr||l.wgpuWin.swapOk&&l.wgpuWin.swapW===e&&l.wgpuWin.swapH===i&&l.wgpuWin.swapDpr===l.dpr}function Fa(e){return e&&!l.sizeDirty&&!l.adSettling&&!l.videoPending()&&fr<0&&!l.rendering&&l.refFrameName===null}function jc(){if(!l.wgpuWin||!l.dirtyTold||l.dirtyWhole||l.shiftHas||l.dirty.length||l.missing||ws(l.wgpuWin))return!1;const e=l.canvas.width|0,i=l.canvas.height|0,r=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;return e<=r&&i<=r&&Fa(qa(e,i))}function Cs(e,i,r,s,n,c,p=!1){if(t.lost||!l.wgpuWin||!l.wgpuWin.ctx)return"deferred";ns();const a=l.canvas.width|0,o=l.canvas.height|0;if(!(a>0&&o>0))return"deferred";const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(a>f||o>f)return ul("wgpu-canvas-oversized:"+a+"x"+o,i,r,s,n,c);const v=qa(a,o),d=ws(l.wgpuWin);let k=null;if(e){if(!l.lastKept)return"deferred";r=l.lastN,s=l.lastR,n=l.lastG,c=l.lastB}else{if(l.adToldSame=l.dirtyTold&&!l.dirtyWhole&&!l.shiftHas&&l.dirty.length===0&&!l.missing&&v,!d&&Fa(l.adToldSame))return l.adToldSame=!1,l.dirtyTold=!1,wl(),Un(),"quiet";const w=d?null:Hc(i,r,s,n,c,p,a,o);if(w&&w.status!==null)return w.status;const b=r*H;if(t.instShadowF32Gen=-1,w)!w.copiedF32&&w.diff.first<b&&((w.diff.last+1-w.diff.first)*10<b*6?l.f32.set(i.subarray(w.diff.first,w.diff.last+1),w.diff.first):l.f32.set(i.subarray(0,b),0)),k={first:w.diff.first,last:w.diff.last,sentinelDirty:w.sentinelDirty};else if(l.f32.length<b+H&&(l.f32=new Float32Array(b*2+H)),typeof i.subarray=="function")l.f32.set(i.subarray(0,b),0);else for(let Y=0;Y<b;Y++)l.f32[Y]=i[Y];l.f32Gen++,l.f32.fill(0,b,b+H),l.f32[b]=-16,l.f32[b+1]=-16,l.f32[b+2]=l.cssW+32,l.f32[b+3]=l.cssH+32,l.f32[b+8]=s,l.f32[b+9]=n,l.f32[b+10]=c,l.f32[b+11]=1,l.f32[b+16]=-1e9,l.f32[b+17]=-1e9,l.f32[b+18]=1e9,l.f32[b+19]=1e9,l.lastN=r,l.lastR=s,l.lastG=n,l.lastB=c,l.lastKept=!0}if(d){l.dirtyWhole=!0,dr(),l.wgpuWin.blPyCache=null;for(const w of l.adSlots)w.overFills&&(w.overFills=w.active=!1,w.settleLeft=0);for(const w of l.veil.slots)w.overFills&&(w.overFills=!1,w.isNew=!0)}return to(r,()=>$c(e,i,r,s,n,c,p,a,o,v,k))}function $c(e,i,r,s,n,c,p,a,o,f,v=null){ns();const d=Yc(l.f32,r,U,1,!0);if(t.lost||l.stopped||l.deviceGen!==t.gen||l.activeBackendKind!=="webgpu"||!l.wgpuWin)return"deferred";if(d.unsupKind>=0)return ul("wgpu-unsupported-kind:"+d.unsupKind,i,r,s,n,c);if(!d.ready)return l.dirtyWhole=!0,l.wgpuWin.cvOk=!1,l.wgpuWin.swapOk=!1,"deferred";l.adMode=1,l.adCurDt=wl(),l.adFrameSerial++,l.adSameAgain=(e||l.adToldSame)&&l.adStreamsSeen===l.streamShows,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,zl.size!==0&&(v=null),d.hasVeil&&(Zs(r,l.adFrameSerial),v=null);let k=l.shiftHas;l.shiftHas=!1;const w=!!(l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===a&&l.wgpuWin.cv.h===o&&l.wgpuWin.cvDpr===l.dpr),b=!l.dirtyTold||l.dirtyWhole||l.missing,Y=b||!w;Y&&(k=!1),k&&(!w||Js())&&(k=!1,l.dirtyWhole=!0);const N=!Y&&!l.dirtyWhole&&l.adSettling,V=l.dirty.length,M=N?[]:null;if(N){for(let O=0;O<li;O++){const P=l.adSlots[O];P.active&&P.settleLeft>0&&l.dirty.push([P.cx-P.hx-4,P.cy-P.hy-4,P.hx*2+8,P.hy*2+8])}for(const O of l.veil.slots)O.who!==0&&O.settleLeft>0&&l.dirty.push([O.cx-O.hx-2,O.cy-O.hy-2,O.hx*2+4,O.hy*2+4])}const R=Y||l.dirtyWhole,g=(!l.wgpuWin.firstValidated||l.wgpuWin.validatedW!==a||l.wgpuWin.validatedH!==o)&&typeof m.pushErrorScope=="function"&&typeof m.popErrorScope=="function";let _=!1;const T=t.gen,y=l.wgpuWin,q=l.winActive,S=!p&&R&&b&&!k&&!l.rendering&&l.refFrameName===null&&!d.hasGlass;let L=null,I=R,G=null;const J=d.hasGlass||d.hasVeil?{adCur:y.adCur||0,veilCur:y.veilCur||0,adSlots:l.adSlots.map(O=>({...O})),veilSlots:l.veil.slots.map(O=>({...O}))}:null,ne=()=>{if(J){y.adTex&&(y.adCur=J.adCur),y.veilTex&&(y.veilCur=J.veilCur);for(let O=0;O<l.adSlots.length;O++)Object.assign(l.adSlots[O],J.adSlots[O]);for(let O=0;O<l.veil.slots.length;O++)Object.assign(l.veil.slots[O],J.veilSlots[O])}};try{g&&(m.pushErrorScope("validation"),m.pushErrorScope("out-of-memory"),m.pushErrorScope("internal"),_=!0);let O=null,P=null;if(S)O=y.ctx.getCurrentTexture(),P=O.createView();else if(!Sc(y,a,o,k||!!(y.cv&&y.cv.ride)))throw new Error("canvas texture allocation failed");l.curW=a,l.curH=o,l.curScale=l.dpr,l.donorPlanReady=!1,d.hasGlass?kl(r,a/l.dpr,o/l.dpr,l.dpr):l.donorPlanReady=!0,ur.clear(),cr.clear(),$i.clear();let C=S?null:Hn(!R&&y.cvOk,M,V),D=null;C&&(k||y.cv.ride)&&(D=Kn(y.cv.ride,k,C),C=D&&D.parts),S||(y.cv.ride=null);let K=!!D&&k&&!d.hasGlass&&!d.hasBlurLayer&&!d.hasLens&&!d.hasVeil&&!p&&fr<0&&Yn(D,C);C&&C.length>0&&d.hasGlass&&Ln(C,r,r>0?l.donorOfBuf:null,[l.curW,l.curH,l.dpr,s,n,c,1,1],$i,M,(z,A,ie)=>Ua(y,z,A,ie)),S&&(l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1);let re=C?C.map(([z,A,ie,ze])=>[z,o-(A+ze),ie,ze]):null,Z=Math.max(1,re?re.length:1);const ee=z=>{const A=r+1+(d.blurPops+d.glassFills)*z,ie=(d.runCount+d.bandable*2+d.blurPops+(d.hasGlass?d.adaptiveNonGlass*2+d.glassCaptures*4:0)+16)*z,ze=(d.glassCaptures*14+d.blurPops*8+d.lensCount*6+16)*z,Xe=((li*2+Ni)*Math.max(1,d.glassCaptures)+16)*z,ke=(d.glassCaptures+d.blurPops+8)*z,Re=t.blurCsReady?(d.glassCaptures*8+d.blurPops*6+d.lensCount*4+8)*z:0;return ha(A)&&ss(ie)&&_s(ze)&&hs(Xe)&&nl(ke)>0&&(Re===0||gs(Re)>0)};if(!ee(Z)&&(Z>1&&(re=null,Z=1,k=!1,ur.clear(),cr.clear(),$i.clear()),!ee(Z)))throw new Error("UBO buffer limit exceeded");t.cullCsReady&&vr()&&!re&&!d.hasGlass&&!d.hasBlurLayer&&!d.hasLens&&!d.hasVeil&&r>=Mr&&bs(r,Math.ceil(r/Ml)+16,Math.max(16,Math.ceil(r/Mr)+16)),l.drewMissing=!1,l.glassDrawn=!1;let j=null,E=null,X=!1,be=null,se=null;for(let z=0;z<2;z++){j=m.createCommandEncoder(),be=[],se=[];let A=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(L=t.pendingMipmaps.splice(0),yr(t,j,L,be,se),se.length>0)){A=new Set;for(let Ve=0;Ve<se.length;Ve++)A.add(se[Ve].tex)}E={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,cullCursor:0,grew:!1,compInsts:[],deferDestroy:[]},X=!1,D&&y.cvOk&&re&&y.cv2&&(K&&!O&&(O=y.ctx.getCurrentTexture(),P=O.createView()),kc(j,E,y.cv.view,K?P:y.cv2.view,a,o,re,D)&&(X=!0)),K=K&&X;const ie=S||K,ze=ie?O:X?y.cv2.tex:y.cv.tex,Xe=ie?P:X?y.cv2.view:y.cv.view,ke=!re||D&&!X?null:re;I=!ke,ke||(ur.clear(),cr.clear(),$i.clear());const Re=Da(j,E,y,ze,Xe,U,a,o,l.dpr,l.f32,r,s,n,c,ke,1,!1,d.hasGlass,A,d.hasBlurLayer,d.hasLens,!!D,d.hasVeil,d.runs,d.runsMeta,!0,!0);if(Re!==1&&(dr(),y.blPyCache=null),Re===0)return ne(),L&&(t.pendingMipmaps.unshift(...L),L=null,$r(t)),Ui(E,!1),_&&(_=!1,Promise.all([m.popErrorScope(),m.popErrorScope(),m.popErrorScope()]).catch(()=>{})),l.dirtyWhole=!0,y.cvOk=!1,y.swapOk=!1,"deferred";if(Re===-1)throw ne(),Ui(E,!1),new Error("UBO buffer limit exceeded");if(!ie&&(O||(O=y.ctx.getCurrentTexture()),ol(j,E,(X?y.cv2:y.cv).view,O.createView(),U,a,o,0,0)<0))throw ne(),Ui(E,!1),new Error("UBO buffer limit exceeded");if(E.grew){if(dr(),y.blPyCache=null,ur.clear(),cr.clear(),$i.clear(),ne(),l.drewMissing=!1,l.glassDrawn=!1,re&&(re=null,k=!1,t.cullCsReady&&vr()&&!d.hasGlass&&!d.hasBlurLayer&&!d.hasLens&&!d.hasVeil&&r>=Mr&&bs(r,Math.ceil(r/Ml)+16,Math.max(16,Math.ceil(r/Mr)+16))),L&&(t.pendingMipmaps.unshift(...L),L=null),Ui(E,!1),z===1)throw new Error("UBO buffer limit exceeded");continue}break}if(K)y.cv.ride=D;else if(X){const z=y.cv;y.cv=y.cv2,y.cv2=z}const ue=(r+1)*H,F=vr();if(!F||E.compInsts.length>0){ve.writeBuffer(t.instBuf,0,l.f32.subarray(0,ue));for(let z=0;z<E.compInsts.length;z++)ve.writeBuffer(t.instBuf,(r+1+z)*H*4,E.compInsts[z]);_r(t)}else{const z=new Uint32Array(l.f32.buffer,l.f32.byteOffset,ue);if(t.instShadowValid&&t.instShadowWin===y&&t.instShadowN===r&&t.instShadowU32&&t.instShadowU32.length>=ue&&t.instShadowI32){const A=t.instShadowU32;let ie,ze;if(v){const Xe=r*H;ie=v.first,ze=v.last;for(let ke=Xe;ke<ue;ke++)z[ke]!==A[ke]&&(ze<0&&(ie=ke),ze=ke);ie>=Xe&&ze<0&&(ie=ue)}else{const Xe=new Int32Array(l.f32.buffer,l.f32.byteOffset,ue),ke=cs(Xe,t.instShadowI32,ue);ie=ke.first,ze=ke.last}if(ie<ue){const Xe=ze+1-ie;Xe*10<ue*6?(A.set(z.subarray(ie,ze+1),ie),ve.writeBuffer(t.instBuf,ie*4,z,ie,Xe)):(A.set(z,0),ve.writeBuffer(t.instBuf,0,z,0,ue))}t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen}else{if(!t.instShadowU32||t.instShadowU32.length<ue){let A=t.instShadowU32?t.instShadowU32.length:4096*H;for(;A<ue;)A*=2;t.instShadowU32=new Uint32Array(A),t.instShadowI32=new Int32Array(t.instShadowU32.buffer),t.instShadowF32=new Float32Array(t.instShadowU32.buffer)}t.instShadowU32.set(z,0),t.instShadowN=r,t.instShadowWin=y,t.instShadowValid=!0,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,ve.writeBuffer(t.instBuf,0,z,0,ue)}}if(E.uboCursor>0){const z=E.uboCursor*t.uboFloats;if(!F)ve.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,z)),gr(t);else{const A=new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,z);Ga(A,z,y)}}if(E.postCursor>0&&ve.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,E.postCursor*t.postUboFloats)),E.adCursor>0&&ve.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,E.adCursor*t.adUboFloats)),E.blitCursor>0&&ve.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,E.blitCursor*t.blitUboFloats)),E.blurCsCursor>0&&t.blurCsUboBuf&&ve.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,E.blurCsCursor*t.blurCsUboFloats)),E.cullCursor>0&&t.cullUboBuf){const z=E.cullCursor*t.cullUboFloats,A=t.cullUboU32.subarray(0,z);F?Aa(A,z,y):(ve.writeBuffer(t.cullUboBuf,0,A),xr(t))}ve.submit([j.finish()]),G=E.glassMissing||null,L=null,se&&se.length>0&&hr(t,se),be&&be.length>0&&$t(t,be),Ui(E,!0)}catch(O){return ne(),_r(t),gr(t),xr(t),y&&(y.solidBundle=null,y.blPyCache=null),L&&($t(t,L),L=null),_&&(_=!1,Promise.all([m.popErrorScope(),m.popErrorScope(),m.popErrorScope()]).catch(()=>{})),oe.log("invar webgpu present error: "+O),ul("wgpu-present-error",i||l.f32,r,s,n,c)}finally{ur.clear(),cr.clear(),$i.clear()}if(N&&!I){for(let O=0;O<li;O++){const P=l.adSlots[O];P.active&&P.settleLeft>0&&P.seenSerial!==l.adFrameSerial&&(P.active=!1,P.settleLeft=0,P.lastBd=null,P.lastKey=null)}for(const O of l.veil.slots)O.who!==0&&O.settleLeft>0&&O.updated!==l.adFrameSerial&&(O.who=0,O.settleLeft=0)}if(Ns(I,l.adFrameSerial),l.missing=l.drewMissing,G){if(!I&&y.glassMissing)for(const O of y.glassMissing)G.add(O);y.glassMissing=G;for(let O=0;O<li;O++){const P=l.adSlots[O],C=J.adSlots[O];P.overFills=P.active&&(!C.active||!!C.overFills)}for(let O=0;O<Ni;O++){const P=l.veil.slots[O],C=J.veilSlots[O];P.overFills=C.who!==0&&(C.isNew||!!C.overFills)}}else if(I&&y.glassMissing){y.glassMissing=null;for(const O of l.adSlots)O.overFills=!1;for(const O of l.veil.slots)O.overFills=!1}if(S?(y.swapOk=!l.missing,y.swapW=a,y.swapH=o,y.swapDpr=l.dpr,y.cvOk=!1):(y.cvOk=!l.missing,y.cvDpr=l.dpr,y.swapOk=!1),q===0&&(l.firstFrameSubmitted=!0),_){_=!1;const O=l.refFrameName;O!==null&&(l.refFrameName=null);const P=Promise.all([m.popErrorScope(),m.popErrorScope(),m.popErrorScope()]),C=O!==null?Fl(y.cv.tex,a,o,U==="bgra8unorm",!1,y.cv.view,U):null;let D=!1;const K=()=>y.destroyed||q!==0&&(!ai[q]||ai[q].closed||ai[q].closing||ai[q].wgpuWin!==y),re=j=>{C&&C.catch(()=>{}),!(K()||l.stopped||t.lost||l.deviceGen!==T||l.activeBackendKind!=="webgpu")&&(O!==null&&l.refFrameName===null&&(l.refFrameName=O),si(0,()=>Qt(j,!0)))};y.frameScopeTimers||(y.frameScopeTimers=new Set),y.deviceFrameScopeTimers=t.frameScopeTimers;let Z=setTimeout(()=>{if(t.frameScopeTimers.delete(Z),y.frameScopeTimers&&y.frameScopeTimers.delete(Z),Z=0,!D){if(D=!0,K()){C&&C.catch(()=>{});return}oe.log("invar webgpu frame scope timed out"),re("wgpu-frame-scope-timeout")}},sl());t.frameScopeTimers.add(Z),y.frameScopeTimers.add(Z);const ee=()=>{if(Z){const j=Z;Z=0;const E=t.frameScopeTimers.delete(j),X=y.frameScopeTimers?y.frameScopeTimers.delete(j):!1;(E||X)&&clearTimeout(j)}};return P.then(j=>{if(D){C&&C.catch(()=>{});return}if(D=!0,ee(),K()||l.stopped||t.lost||l.deviceGen!==T||l.activeBackendKind!=="webgpu"){C&&C.catch(()=>{});return}const E=j.find(Boolean);if(E){oe.log("invar webgpu frame scope error: "+(E.message||E)),re("wgpu-canvas-error");return}y.validatedW=a,y.validatedH=o,y.firstValidated=!0,l.firstFrameSubmitted&&ds(),si(q,()=>{K()||l.stopped||t.lost||l.deviceGen!==T||l.activeBackendKind!=="webgpu"||(Cl(),C&&C.then(X=>{!X||l.deviceGen!==T||l.stopped||K()||io(O,X)}).catch(()=>{}),q===0&&fr>=0&&oe.requestFrame())})},j=>{if(D){C&&C.catch(()=>{});return}if(D=!0,ee(),K()){C&&C.catch(()=>{});return}oe.log("invar webgpu frame scope rejected: "+j),re("wgpu-scope-rejected")}),"pending-scope"}return y.validatedW=a,y.validatedH=o,y.firstValidated=!0,l.firstFrameSubmitted&&ds(),Cl(),"presented"}function Xc(e,i,r,s,n){return Cs(!1,e,i,r,s,n)}function Jc(){return Cs(!0,null,l.lastN,l.lastR,l.lastG,l.lastB)}function Zc(e,i,r,s,n,c){if(t.lost||e<=0||e>=Ei-lt||i<=0||r<=0||!(s>0)||c<0)return 0;ns();const p=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>p||r>p)return 0;const a=lt+e;let o=0,f=0,v=0,d=0;for(let F=0;F<c;F++){const z=F*H,A=Math.round(n[z+5]);if(A!==12&&!Dl.has(A))return 0;const ie=n[z+20]|0;if(ie===a||ie>=Ei)return 0;ie<0&&ie!==d?(f++,d=ie):ie>=0&&Ll(A)&&(d=0),A===15&&o++,A===8&&v++}if(!ha(c+1+o))return 0;const k=c*2+o+16,w=f*14+o*8+v*6+16,b=(li*2+Ni)*Math.max(1,f)+16,Y=f+o+8,N=t.blurCsReady?f*8+o*6+v*4+8:0;if(!ss(k)||!_s(w)||!hs(b)||nl(Y)===0||N>0&&gs(N)===0)return 0;const V=Pt.get(e);let M=V,R=null;if(!M||M.w!==i||M.h!==r||!M.wgpuTex||M.isF16||M.mipmaps)try{R=m.createTexture({size:[i,r,1],format:"rgba8unorm",usage:at|st|Nt|Mt});const F=R.createView();M={tex:null,fb:null,wgpuTex:R,wgpuView:F,wgpuRenderView:F,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen}}catch{if(R)try{R.destroy()}catch{}return 0}const h=c*H,g=new Float32Array(h+H);if(h>0)if(typeof n.subarray=="function")g.set(n.subarray(0,h),0);else for(let F=0;F<h;F++)g[F]=n[F];const _=l.wgpuWin||{cv:null,cv2:null},T=l.f32,y=l.f32Gen,q=l.curW,S=l.curH,L=l.curScale,I=l.cutOn,G=ct.slice(),J=l.adMode,ne=l.donorPlanReady,O=Float32Array.from(tt),P=Float32Array.from(He),C=Float32Array.from(bi),D=l.gn,K=l.gthrough,re=l.adCurMask,Z=l.gadN,ee=e>=tn&&e<=en&&i===l.canvas.width&&r===l.canvas.height&&s===l.dpr;let j=0,E=null,X=null,be=null,se=null,ue=null;try{l.f32=g,l.f32Gen++,l.curW=i,l.curH=r,l.curScale=s,l.cutOn=!1,l.adMode=ee?0:-1,ee&&Zs(c,l.adFrameSerial),l.donorPlanReady=!1,kl(c,i/s,r/s,s);for(let F=0;F<2;F++){E=m.createCommandEncoder(),se=[],ue=[];let z=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(be=t.pendingMipmaps.splice(0),yr(t,E,be,se,ue),ue.length>0)){z=new Set;for(let A=0;A<ue.length;A++)z.add(ue[A].tex)}if(X={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,grew:!1,compInsts:[],deferDestroy:[]},j=Da(E,X,_,M.wgpuTex,M.wgpuRenderView||M.wgpuView,"rgba8unorm",i,r,s,g,c,0,0,0,null,0,!0,!0,z,!1,!1,!1,!1,null,null,!1,!1),j===1&&X.grew){if(dr(),_.blPyCache=null,be&&(t.pendingMipmaps.unshift(...be),be=null),Ui(X,!1),F===1){j=-1;break}continue}break}}catch(F){oe.log("invar webgpu layerRender encode error: "+F),j=-1}finally{l.f32=T,l.f32Gen=y,l.curW=q,l.curH=S,l.curScale=L,l.cutOn=I;for(let F=0;F<4;F++)ct[F]=G[F];l.adMode=J,l.donorPlanReady=ne,tt.set(O),He.set(P),bi.set(C),l.gn=D,l.gthrough=K,l.adCurMask=re,l.gadN=Z}if(j!==1){if(be&&($t(t,be),be=null),dr(),_.blPyCache=null,Ui(X,!1),R)try{R.destroy()}catch{}return 0}try{_r(t),gr(t),xr(t),ve.writeBuffer(t.instBuf,0,g.subarray(0,(c+1)*H));for(let F=0;F<X.compInsts.length;F++)ve.writeBuffer(t.instBuf,(c+1+F)*H*4,X.compInsts[F]);X.uboCursor>0&&ve.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,X.uboCursor*t.uboFloats)),X.postCursor>0&&ve.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,X.postCursor*t.postUboFloats)),X.adCursor>0&&ve.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,X.adCursor*t.adUboFloats)),X.blitCursor>0&&ve.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,X.blitCursor*t.blitUboFloats)),X.blurCsCursor>0&&t.blurCsUboBuf&&ve.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,X.blurCsCursor*t.blurCsUboFloats)),X.cullCursor>0&&t.cullUboBuf&&ve.writeBuffer(t.cullUboBuf,0,t.cullUboU32.subarray(0,X.cullCursor*t.cullUboFloats)),ve.submit([E.finish()])}catch(F){if(be&&($t(t,be),be=null),dr(),_.blPyCache=null,Ui(X,!1),R)try{R.destroy()}catch{}return oe.log("invar webgpu layerRender submit error: "+F),0}if(be=null,ue&&ue.length>0&&hr(t,ue),se&&se.length>0&&$t(t,se),Ui(X,!0),R){if(V&&V.wgpuTex){Ut(V),t.cancelPendingMipmap(V.wgpuTex);try{V.wgpuTex.destroy()}catch{}}Pt.set(e,M)}return Ut(M),M.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,pr(lt+e),mr(lt+e),Ti(!0),1}function Qc(e,i,r,s,n,c,p,a,o,f){if(t.lost||e<=0||i<=0||r<=0)return 0;const v=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>v||r>v||c<0||a<0||f<0||c>0&&(!n||n.length<c*4)||a>0&&(!p||p.length<a)||f>0&&(!o||o.length<f*24))return 0;const d=lt+e;for(let R=0;R<f;R++){const h=R*24,g=Xi(o[h]),_=Xi(o[h+1]),T=Xi(o[h+2]),y=Xi(o[h+3]),q=Xi(o[h+4]),S=Xi(o[h+5]),L=Xi(o[h+6]);if(g===null||_===null||T===null||y===null||q===null||S===null||L===null||y===d||q===d||y>=Ei||q>=Ei||S<0||S>6||L<0||L>2||_<3||g<0||_>a-g||T<0||T>=c)return 0;const I=c-T;for(let G=0;G<_;G++){const J=p[g+G];if(J<0||J>=I)return 0}}let k=Pt.get(e),w=k;if(w&&w.isF16||f>0&&!Uc(f))return 0;let b=!1;if(!w||w.w!==i||w.h!==r||!w.wgpuTex){b=!0;let R=null;try{R=m.createTexture({size:[i,r,1],format:"rgba8unorm",usage:at|st|Nt|Mt})}catch{if(R)try{R.destroy()}catch{}return 0}if(k&&k.wgpuTex){Ut(k),t.cancelPendingMipmap(k.wgpuTex);try{k.wgpuTex.destroy()}catch{}}const h=R.createView();w={tex:null,fb:null,wgpuTex:R,wgpuView:h,wgpuRenderView:h,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Pt.set(e,w)}const Y=m.createCommandEncoder();let N=null;const V=[],M=[];t.pendingMipmaps&&t.pendingMipmaps.length>0&&(N=t.pendingMipmaps.splice(0),yr(t,Y,N,V,M));try{const R=Y.beginRenderPass({colorAttachments:[{view:w.wgpuRenderView||w.wgpuView,loadOp:s||b?"clear":"load",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});if(R.setViewport(0,0,i,r,0,1),R.setScissorRect(0,0,i,r),f>0&&c>0&&a>0&&n&&p){const h=Math.max(16,Math.ceil(c*16/4)*4);if(!t.meshVbo||t.meshVboBytes<h){if(t.meshVbo)try{t.meshVbo.destroy()}catch{}t.meshVboBytes=Math.max(h,4096),t.meshVbo=m.createBuffer({size:t.meshVboBytes,usage:32|nt})}const g=Math.max(4,Math.ceil(a*4/4)*4);if(!t.meshIbo||t.meshIboBytes<g){if(t.meshIbo)try{t.meshIbo.destroy()}catch{}t.meshIboBytes=Math.max(g,4096),t.meshIbo=m.createBuffer({size:t.meshIboBytes,usage:16|nt})}const _=n instanceof Float32Array?n.subarray(0,c*4):Float32Array.from(n.slice(0,c*4)),T=p instanceof Uint32Array?p.subarray(0,a):Uint32Array.from(p.slice(0,a));ve.writeBuffer(t.meshVbo,0,_),ve.writeBuffer(t.meshIbo,0,T),R.setVertexBuffer(0,t.meshVbo),R.setIndexBuffer(t.meshIbo,"uint32");let y=-1;for(let q=0;q<f;q++){const S=q*24,L=o[S]|0,I=o[S+1]|0,G=o[S+2]|0,J=o[S+3]|0,ne=o[S+4]|0,O=o[S+5]|0,P=q*t.meshUboFloats,C=t.meshUboCpu;C[P+0]=o[S+8],C[P+1]=o[S+9],C[P+2]=o[S+10],C[P+3]=o[S+11],C[P+4]=o[S+12],C[P+5]=o[S+13],C[P+6]=o[S+14],C[P+7]=o[S+15],C[P+8]=o[S+16],C[P+9]=o[S+17],C[P+10]=o[S+18],C[P+11]=o[S+19],C[P+12]=o[S+20],C[P+13]=o[S+21],C[P+14]=o[S+22],C[P+15]=o[S+7],C[P+16]=o[S+6],C[P+17]=J>0?1:0,C[P+18]=0,C[P+19]=0,C[P+20]=0,C[P+21]=0,C[P+22]=0,C[P+23]=0,O!==y&&(R.setPipeline(Fc(O)),y=O);const D=J>0?hi(J):null,K=ne>0?hi(ne):null,re=m.createBindGroup({layout:Hl,entries:[{binding:0,resource:{buffer:t.meshUboBuf,offset:0,size:96}},{binding:1,resource:D&&D.wgpuView?D.wgpuView:t.standView},{binding:2,resource:K&&K.wgpuView?K.wgpuView:t.standView},{binding:3,resource:yi}]});R.setBindGroup(0,re,[q*t.meshUboStride]),R.drawIndexed(I,1,L,G,0)}ve.writeBuffer(t.meshUboBuf,0,t.meshUboCpu.subarray(0,f*t.meshUboFloats))}R.end(),ve.submit([Y.finish()]),N=null,M.length>0&&hr(t,M),V.length>0&&$t(t,V)}catch(R){return N&&($t(t,N),N=null),oe.log("invar webgpu meshDrawBatch error: "+R),0}return w.mipmaps&&w.mips>1&&wr(w.wgpuTex,i,r,w.mips,"rgba8unorm"),Ut(w),w.gamutP3=void 0,pr(lt+e),mr(lt+e),Ti(!0),1}function e0(e,i,r,s){if(t.lost||e<=0||i<=0||r<=0||i>16384||r>16384||!s)return 0;const n=i*r*4;if(s.byteLength<n)return 0;const c=Pt.get(e);if(c&&c.isF16)return 0;const p=s.byteLength===n?s:s.subarray(0,n),a={bytesPerRow:i*4,rowsPerImage:r};let o=c;if(!o||o.w!==i||o.h!==r||!o.wgpuTex){const f=Math.min(16384,t.device.limits&&t.device.limits.maxTextureDimension2D||8192);if(i>f||r>f)return 0;let v=null,d=null;try{v=m.createTexture({size:[i,r,1],format:"rgba8unorm",usage:at|st|Nt|Mt}),d=v.createView(),ve.writeTexture({texture:v,mipLevel:0},p,a,[i,r,1])}catch(k){if(oe.log("invar webgpu layerUploadRgba error: "+k),v)try{v.destroy()}catch{}return 0}if(c&&c.wgpuTex){Ut(c),t.cancelPendingMipmap(c.wgpuTex);try{c.wgpuTex.destroy()}catch{}}o={tex:null,fb:null,wgpuTex:v,wgpuView:d,wgpuRenderView:d,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Pt.set(e,o)}else{try{ve.writeTexture({texture:o.wgpuTex,mipLevel:0},p,a,[i,r,1])}catch(f){return oe.log("invar webgpu layerUploadRgba error: "+f),0}o.mipmaps&&o.mips>1&&wr(o.wgpuTex,i,r,o.mips,"rgba8unorm")}return Ut(o),o.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,pr(lt+e),mr(lt+e),Ti(!0),1}const t0=`diagnostic(off, derivative_uniformity);
struct InvarShaderU { d: array<vec4<f32>, 16>, res: vec4<f32> }
@group(0) @binding(0) var<uniform> invar_ub: InvarShaderU;
@group(0) @binding(1) var invar_t0: texture_2d<f32>;
@group(0) @binding(2) var invar_t1: texture_2d<f32>;
@group(0) @binding(3) var invar_t2: texture_2d<f32>;
@group(0) @binding(4) var invar_t3: texture_2d<f32>;
@group(0) @binding(5) var invar_smp: sampler;
var<private> invar_res: vec2<f32>;
fn invar_u(i: i32) -> vec4<f32> { return invar_ub.d[clamp(i, 0, 15)]; }
fn invar_tex0(uv: vec2<f32>) -> vec4<f32> { return textureSampleLevel(invar_t0, invar_smp, uv, 0.0); }
fn invar_tex0_lod(uv: vec2<f32>, lod: f32) -> vec4<f32> { return textureSampleLevel(invar_t0, invar_smp, uv, lod); }
fn invar_tex1(uv: vec2<f32>) -> vec4<f32> { return textureSampleLevel(invar_t1, invar_smp, uv, 0.0); }
fn invar_tex1_lod(uv: vec2<f32>, lod: f32) -> vec4<f32> { return textureSampleLevel(invar_t1, invar_smp, uv, lod); }
fn invar_tex2(uv: vec2<f32>) -> vec4<f32> { return textureSampleLevel(invar_t2, invar_smp, uv, 0.0); }
fn invar_tex2_lod(uv: vec2<f32>, lod: f32) -> vec4<f32> { return textureSampleLevel(invar_t2, invar_smp, uv, lod); }
fn invar_tex3(uv: vec2<f32>) -> vec4<f32> { return textureSampleLevel(invar_t3, invar_smp, uv, 0.0); }
fn invar_tex3_lod(uv: vec2<f32>, lod: f32) -> vec4<f32> { return textureSampleLevel(invar_t3, invar_smp, uv, lod); }
`,i0=`
@vertex fn invar_custom_vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn invar_custom_fs(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  invar_res = invar_ub.res.xy;
  return invar_frag(fc.xy / invar_res);
}
`,fl=272;let pl=null,Oa=null;const Or=new Float32Array(fl/4);function Ea(e,i,r){i.failed||(i.failed=!0,!(l.stopped||t.lost||l.deviceGen!==i.gen||l.activeBackendKind!=="webgpu")&&(e.wgpu!==i||Yr&&Yr.get(e.id)!==e||(oe.log("invar webgpu custom shader "+e.id+" failed, falling back to WebGL2: "+r),si(0,()=>Qt("wgpu-custom-shader",!0)))))}const Di=typeof m.pushErrorScope=="function"&&typeof m.popErrorScope=="function",Na=["out-of-memory","validation","internal"];function Gi(){if(!Di)return;let e=0;try{for(let i=0;i<Na.length;i++)m.pushErrorScope(Na[i]),e++}catch(i){for(let r=0;r<e;r++)try{m.popErrorScope().catch(()=>{})}catch{}throw i}}function wi(){return Promise.all([m.popErrorScope(),m.popErrorScope(),m.popErrorScope()])}function dl(e,i,r){Di&&wi().then(s=>{const n=s.find(Boolean);n&&Ea(e,i,r+": "+(n.message||n))},()=>{})}function Ps(e,i){let r=e.wgpu;if(!r||r.st!==t){pl||(pl=m.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",minBindingSize:fl}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),Oa=m.createPipelineLayout({bindGroupLayouts:[pl]})),r={st:t,gen:l.deviceGen,mod:null,ubuf:null,pipes:new Map,failed:!1},e.wgpu=r,Gi();try{r.mod=m.createShaderModule({label:"invar-custom-"+e.id,code:t0+e.wgsl+i0}),r.ubuf=m.createBuffer({size:fl,usage:It|nt})}finally{dl(e,r,"module")}typeof r.mod.getCompilationInfo=="function"&&r.mod.getCompilationInfo().then(n=>{const c=n&&Array.isArray(n.messages)?n.messages.filter(p=>p&&p.type==="error"):[];c.length>0&&Ea(e,r,c.map(p=>`${p.lineNum}:${p.linePos} ${p.message}`).join("; "))},()=>{})}if(r.failed)return null;let s=r.pipes.get(i);if(!s){Gi();try{s=m.createRenderPipeline({label:"invar-custom-"+e.id+":"+i,layout:Oa,vertex:{module:r.mod,entryPoint:"invar_custom_vs"},fragment:{module:r.mod,entryPoint:"invar_custom_fs",targets:[{format:i}]},primitive:{topology:"triangle-list"}})}finally{dl(e,r,"pipeline "+i)}r.pipes.set(i,s)}return s}function r0(e){if(t.lost||!e||!e.wgsl)return!1;try{return!!Ps(e,"rgba8unorm")}catch(i){if(oe.log("invar webgpu custom shader create error: "+i),e.wgpu&&e.wgpu.ubuf)try{e.wgpu.ubuf.destroy()}catch{}return e.wgpu=null,!1}}function l0(e){const i=e&&e.wgpu;if(i&&(e.wgpu=null,i.ubuf&&i.st===t))try{i.ubuf.destroy()}catch{}}function s0(e,i,r,s,n,c,p,a,o){if(t.lost||!e||!e.wgsl||i<=0||r<=0||s<=0)return 0;const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(r>f||s>f)return 0;const v=Math.min(4,Math.max(0,a|0)),d=lt+i;for(let q=0;q<v;q++){const S=p[q]|0;if(S===d||S>=Ei)return 0;if(S>=lt){const L=Pt.get(S-lt);if(!L||!L.wgpuTex)return 0}}const k=(o&1)!==0&&t.customF16Ok!==!1,w=(o&2)!==0;let b;try{b=Ps(e,k?"rgba16float":"rgba8unorm")}catch(q){return oe.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+q),Qt("wgpu-custom-shader",!0,!0)?-1:0}if(!b)return 0;const Y=Pt.get(i);let N=Y;if(!N||N.w!==r||N.h!==s||!N.wgpuTex||!!N.isF16!==k||!!N.mipmaps!==w){const q=w?Hr(r,s):1,S=at|st|Nt|Mt;let L=null,I=k;if(I)try{L=m.createTexture({size:[r,s,1],mipLevelCount:q,format:"rgba16float",usage:S})}catch{L=null,t.customF16Ok=!1,I=!1}if(!L)try{L=m.createTexture({size:[r,s,1],mipLevelCount:q,format:"rgba8unorm",usage:S})}catch{return 0}if(Y&&Y.wgpuTex){Ut(Y),t.cancelPendingMipmap(Y.wgpuTex);try{Y.wgpuTex.destroy()}catch{}}const G=L.createView();N={tex:null,fb:null,wgpuTex:L,wgpuView:G,wgpuRenderView:q>1?L.createView({baseMipLevel:0,mipLevelCount:1}):G,w:r,h:s,isF16:I,mipmaps:w,mips:q,layerGen:++l.wgpuLayerGen},Pt.set(i,N)}const V=N.isF16?"rgba16float":"rgba8unorm";if(V!==(k?"rgba16float":"rgba8unorm")){try{b=Ps(e,V)}catch(q){return oe.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+q),Qt("wgpu-custom-shader",!0,!0)?-1:0}if(!b)return 0}const M=e.wgpu;Or.fill(0);const R=Math.min(64,Math.max(0,c|0));for(let q=0;q<R;q++)Or[q]=n[q];Or[64]=r,Or[65]=s;const h=m.createCommandEncoder();let g=null;const _=[],T=[];let y=null;t.pendingMipmaps&&t.pendingMipmaps.length>0&&(g=t.pendingMipmaps.splice(0),yr(t,h,g,_,T),T.length>0&&(y=new Set(T.map(q=>q.tex)))),Gi();try{const q=[t.standView,t.standView,t.standView,t.standView];for(let I=0;I<v;I++){const G=p[I]|0;if(G<=0)continue;const J=Sr(hi(G),1,y);J&&J.view&&(q[I]=J.view)}const S=m.createBindGroup({layout:pl,entries:[{binding:0,resource:{buffer:M.ubuf,offset:0,size:fl}},{binding:1,resource:q[0]},{binding:2,resource:q[1]},{binding:3,resource:q[2]},{binding:4,resource:q[3]},{binding:5,resource:yi}]});ve.writeBuffer(M.ubuf,0,Or);const L=h.beginRenderPass({colorAttachments:[{view:N.wgpuRenderView||N.wgpuView,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});L.setPipeline(b),L.setBindGroup(0,S),L.draw(3,1,0,0),L.end(),ve.submit([h.finish()]),g=null}catch(q){return g&&$t(t,g),oe.log("invar webgpu custom shader run error: "+q),dl(e,M,"run"),0}return dl(e,M,"run"),T.length>0&&hr(t,T),_.length>0&&$t(t,_),N.mipmaps&&N.mips>1&&wr(N.wgpuTex,r,s,N.mips,V),Ut(N),N.gamutP3=void 0,pr(d),mr(d),Ti(!0),1}function a0(){try{const e=x&&x.info;if(e){const i=[e.vendor,e.architecture,e.device,e.description].filter(Boolean);if(i.length)return"WebGPU ("+i.join(" / ")+")"}}catch{}return"WebGPU"}const n0=typeof GPUBufferUsage<"u"?GPUBufferUsage.VERTEX:32,o0=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDEX:16,Ia=typeof GPUShaderStage<"u"?GPUShaderStage.VERTEX:1,Ts=typeof GPUShaderStage<"u"?GPUShaderStage.FRAGMENT:2,Ba=["clamp-to-edge","repeat","mirror-repeat"],Wa=["always","never","less","equal","less-equal","greater","not-equal","greater-equal","always"],c0=["float32","float32x2","float32x3","float32x4","uint32"],u0=["triangle-list","line-list","point-list"],f0=["none","front","back"],ml=["zero","one","src","one-minus-src","src-alpha","one-minus-src-alpha","dst","one-minus-dst","dst-alpha","one-minus-dst-alpha"],Va=["add","subtract","reverse-subtract","min","max"],oi=new Map,vl=new Map,ei=new Map,Yi=new Map,Cr=new Map,p0=!!(m&&m.features&&typeof m.features.has=="function"&&m.features.has("float32-filterable"));let Hi=0,Er=null,Pr=null,ci=null,Ai=null,Kt=0;function Ut(e){if(!e||(e.depthSubmitSeq=(e.depthSubmitSeq||0)+1,!e.gpu3dWgpu))return;const i=e.gpu3dWgpu;if(e.gpu3dWgpu=null,i.depthTex)try{i.depthTex.destroy()}catch{}if(i.msaaColorTex)try{i.msaaColorTex.destroy()}catch{}if(i.msaaDepthTex)try{i.msaaDepthTex.destroy()}catch{}if(i.resolvedDepthTex)try{i.resolvedDepthTex.destroy()}catch{}}function d0(){Kt++,Cr.clear(),Hi=0;for(const e of Pt.values())Ut(e);for(const e of oi.values())if(e.buf)try{e.buf.destroy()}catch{}oi.clear(),vl.clear(),ei.clear();for(const e of Yi.values())if(e.tex)try{e.tex.destroy()}catch{}Yi.clear(),Er=null,Pr=null,ci=null,Ai=null,!t.lost&&!l.stopped&&l.deviceGen===t.gen&&Ls()}function Ls(){if(t.lost||l.stopped||l.deviceGen!==t.gen)return Er=null,Pr=null,ci=!1,Ai=null,Promise.resolve(!1);if(ci===!0||ci===!1)return Promise.resolve(ci);if(Ai)return Ai;if(typeof m.createBindGroupLayout!="function"||typeof m.createShaderModule!="function")return ci=!1,Promise.resolve(!1);ci="pending";const e=t.gen,i=Kt,r=()=>t.lost||l.stopped||l.deviceGen!==e||t.gen!==e||Kt!==i,s=o=>{if(l.deviceGen!==e||t.gen!==e||Kt!==i)return!1;oe.log("invar webgpu depth resolve 4x unavailable: "+o),Er=null,Pr=null,ci=!1,Ai=null;for(const f of Pt.values())f&&f.gpu3dWgpu&&f.gpu3dWgpu.sampleCount===4&&f.gpu3dWgpu.hasDepth&&Ut(f);return!1};let n=null,c=null,p=null;Gi();try{n=m.createBindGroupLayout({entries:[{binding:0,visibility:Ts,texture:{sampleType:"depth",viewDimension:"2d",multisampled:!0}}]}),c=m.createShaderModule({label:"invar-gpu3d-depth-resolve-4x",code:`
@group(0) @binding(0) var src_depth: texture_depth_multisampled_2d;
@vertex fn vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn fs(@builtin(position) fc: vec4<f32>) -> @builtin(frag_depth) f32 {
  return textureLoad(src_depth, vec2<i32>(fc.xy), 0);
}
`});const o=m.createPipelineLayout({bindGroupLayouts:[n]});p=m.createRenderPipeline({label:"invar-gpu3d-depth-resolve-4x",layout:o,vertex:{module:c,entryPoint:"vs"},fragment:{module:c,entryPoint:"fs",targets:[]},primitive:{topology:"triangle-list"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"always"}})}catch(o){if(Di)try{wi().catch(()=>{})}catch{}return Promise.resolve(s(o))}const a=[];return Di&&a.push(wi().then(o=>{const f=o.find(Boolean);if(f)throw new Error(f.message||String(f))})),c&&typeof c.getCompilationInfo=="function"&&a.push(c.getCompilationInfo().then(o=>{const f=o&&Array.isArray(o.messages)?o.messages.filter(v=>v&&v.type==="error"):[];if(f.length>0)throw new Error(f.map(v=>`${v.lineNum}:${v.linePos} ${v.message}`).join("; "))})),a.length===0?Promise.resolve(s("no async validation API available")):(Ai=Promise.all(a).then(()=>r()?!1:(Er=n,Pr=p,ci=!0,!0),o=>r()?!1:s(o)),Ai)}function zs(){if(t.lost)return 0;ci===null&&Ls();let e=ln|As|sn;return t.customF16Ok!==!1&&(e|=qs|Fs),ci===!0&&(e|=Os),e}function m0(e,i,r){if(t.lost||e<=0||i<0||i>3||!r||r.byteLength<=0||r.byteLength>fn)return!1;const s=i===3?16:4,n=Math.ceil(r.byteLength/s)*s,c=(i===0?n0:i===3?It:o0)|nt,p=r instanceof Uint8Array?r:new Uint8Array(r.buffer||r,r.byteOffset||0,r.byteLength),a=new Uint8Array(n);a.set(p);let o=null,f=!1;try{Gi(),f=Di,o=m.createBuffer({size:n,usage:c}),ve.writeBuffer(o,0,a,0,n)}catch(k){if(oe.log("invar webgpu gpu3d buffer create error: "+k),o)try{o.destroy()}catch{}if(f)try{wi().catch(()=>{})}catch{}return!1}const v=oi.get(e);if(v&&v.buf)try{v.buf.destroy()}catch{}const d={buf:o,usage:i,byteLen:r.byteLength,allocSize:n,shadow:a};return oi.set(e,d),f&&Ka("buffer",0,oi,e,d,o),!0}function Ka(e,i,r,s,n,c){const p=a=>{if(!(t.lost||r.get(s)!==n)){oe.log("invar webgpu gpu3d "+e+" scope "+a),r.delete(s);try{c.destroy()}catch{}gn(i,s)}};wi().then(a=>{const o=a.find(Boolean);o&&p("error: "+(o.message||o))},a=>p("rejected: "+a))}function v0(e,i,r){if(t.lost||e<=0||i<0||!r||r.byteLength<=0)return!1;const s=oi.get(e);if(!s||!s.buf||i>s.byteLen||r.byteLength>s.byteLen-i)return!1;const n=r instanceof Uint8Array?r:new Uint8Array(r.buffer||r,r.byteOffset||0,r.byteLength);try{if((i&3)===0&&(n.byteLength&3)===0)return s.shadow&&s.shadow.set(n,i),ve.writeBuffer(s.buf,i,n),!0;if(!s.shadow)return!1;s.shadow.set(n,i);const c=i&-4,p=Math.min(s.allocSize,i+n.byteLength+3&-4);return ve.writeBuffer(s.buf,c,s.shadow,c,p-c),!0}catch(c){return oe.log("invar webgpu gpu3d buffer update error: "+c),!1}}function _0(e){const i=oi.get(e);if(i&&(oi.delete(e),i.buf))try{i.buf.destroy()}catch{}}function g0(e,i,r,s,n,c){if(t.lost||e<=0||i<0||i>2||r<0||r>2||s<0||s>5||n<0||n>5||c<0||c>8)return!1;const p=s===0||s===3||s===5?"nearest":"linear",a=n===0||n===3||n===5?"nearest":"linear",o=n===2||n===5?"linear":"nearest",f={addressModeU:Ba[i],addressModeV:Ba[r],magFilter:p,minFilter:a,mipmapFilter:o};c!==0&&(f.compare=Wa[c]);try{const v=m.createSampler(f);return vl.set(e,{samp:v,compare:c!==0,nearest:p==="nearest"&&a==="nearest"&&o==="nearest"}),!0}catch(v){return oe.log("invar webgpu gpu3d sampler create error: "+v),!1}}function x0(e){vl.delete(e)}function b0(){return zs()!==0?"webgpu":""}function h0(e,i,r,s,n,c){if(t.lost)return!1;const p=t.device&&t.device.limits&&t.device.limits.maxTextureDimension2D||8192,a=vn(e,i,r,s,n,c,p);if(!a)return!1;const o=_n(s,i,r,a.u8,a.wantMips);if(!o)return!1;let f=null,v=null,d=!1,k=null;try{Gi(),d=Di,f=m.createTexture({size:[i,r,1],mipLevelCount:o.length,format:a.info.wgpu,usage:st|Mt});for(let b=0;b<o.length;b++){const Y=o[b];ve.writeTexture({texture:f,mipLevel:b},Y.data,{bytesPerRow:Y.w*a.info.bpp,rowsPerImage:Y.h},{width:Y.w,height:Y.h,depthOrArrayLayers:1})}v=f.createView(),k={tex:f,view:v,w:i,h:r,fmt:s,levels:o.length};const w=Yi.get(e);if(w&&w.tex)try{w.tex.destroy()}catch{}return Yi.set(e,k),d&&(d=!1,Ka("texture",3,Yi,e,k,f)),!0}catch(w){if(f)try{f.destroy()}catch{}return oe.log("invar webgpu gpu3d texture create error: "+w),!1}finally{if(d){d=!1;try{wi().catch(()=>{})}catch{}}}}function y0(e){const i=Yi.get(e);if(i&&(Yi.delete(e),i.tex))try{i.tex.destroy()}catch{}}function w0(e){const i=e.replace(/\r\n|[\r\u000b\u000c\u0085\u2028\u2029]/g,`
`).replace(/[\u200e\u200f]/g," ");let r="",s=0;for(let n=0;n<i.length;n++){const c=i[n],p=i[n+1];if(s>0){c==="/"&&p==="*"?(s++,n++):c==="*"&&p==="/"?(s--,n++,s===0&&(r+=" ")):c===`
`&&(r+=`
`);continue}if(c==="/"&&p==="*"){s=1,n++;continue}if(c==="/"&&p==="/"){for(;n<i.length&&i[n]!==`
`;)n++;r+=`
`;continue}r+=c}return s===0?r:null}function S0(e){if(e.indexOf("")!==-1||e.indexOf("")!==-1)return null;const i=[],r=[];let s="",n=0,c=-1;for(let v=0;v<e.length;v++){const d=e[v];if(d==="{")n===0&&(s+=" "+i.length+"",c=v+1),r.push(0),n++;else if(d==="}"){if(n--,n<0||r.pop()!==0)return null;n===0&&(i.push(e.slice(c,v)),c=-1,s+=";")}else if(n===0)s+=d;else if(d==="(")r[r.length-1]++;else if(d===")")if(r[r.length-1]>0)r[r.length-1]--;else return null}if(n!==0||r.length!==0)return null;const p=[];let a=0,o=0;for(let v=0;v<s.length;v++){const d=s[v];if(d==="(")a++;else if(d===")")if(a>0)a--;else return null;else if(d===";"&&a===0){const k=s.slice(o,v).trim();k&&p.push(k),o=v+1}}if(a!==0)return null;const f=s.slice(o).trim();return f&&p.push(f),{decls:p,bodies:i}}function Ya(e){const i=[];let r=0;for(;r<e.length;){for(;r<e.length&&/\s/.test(e[r]);)r++;if(e[r]!=="@")break;r++;const s=/^[A-Za-z_][A-Za-z0-9_]*/.exec(e.slice(r));if(!s)return null;const n=s[0];r+=n.length;let c=null,p=r;for(;p<e.length&&/\s/.test(e[p]);)p++;if(e[p]==="("){r=p+1;const a=r;let o=1;for(;r<e.length&&o>0;)e[r]==="("?o++:e[r]===")"&&o--,r++;if(o!==0)return null;c=e.slice(a,r-1).trim()}i.push({name:n,arg:c})}return{attrs:i,rest:e.slice(r).trim()}}function k0(e){const i=new Map,r=new Map,s=()=>({kinds:i,uniformMinSizes:new Map});try{const n=w0(e);if(n===null)return s();const c=S0(n);if(!c)return s();const p=(M,R)=>M>1?Math.ceil(R/M)*M:R,a=(M,R)=>{const h=[];let g=0,_=0,T=0;for(let y=0;y<M.length;y++){const q=M[y];q==="<"?g++:q===">"?g>0&&g--:q==="("?_++:q===")"?_>0&&_--:q===R&&g===0&&_===0&&(h.push(M.slice(T,y)),T=y+1)}return h.push(M.slice(T)),h},o=new Map,f=new Map,v=new Map,d=new Map,k=[],w=(M,R,h)=>{if(d.has(R)){const g=d.get(R);g&&g.set(R,null),M.set(R,null),d.set(R,null)}else d.set(R,M),M.set(R,h)};for(let M=0;M<c.decls.length;M++){const R=Ya(c.decls[M]);if(!R){if(/\bvar\b/.test(c.decls[M]))return s();continue}const h=R.rest;let g;(g=/^const\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?::\s*[^=;]+)?=\s*([\s\S]+)$/.exec(h))?w(o,g[1],g[2].trim()):(g=/^alias\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([\s\S]+)$/.exec(h))?w(f,g[1],g[2].trim()):(g=/^struct\s+([A-Za-z_][A-Za-z0-9_]*)\s*\x01(\d+)\x02$/.exec(h))?w(v,g[1],c.bodies[Number(g[2])]):/^var(?:\s*<|\s+)/.test(h)&&k.push(R)}const b=(M,R)=>{const h=String(M||"").trim();if(!h)return NaN;let g=0;const _=()=>{for(;g<h.length&&/\s/.test(h[g]);)g++},T=()=>{let L=y();if(!Number.isSafeInteger(L))return NaN;for(;;){_();const I=h[g];if(I!=="+"&&I!=="-")break;g++;const G=y();if(!Number.isSafeInteger(G))return NaN;if(L=I==="+"?L+G:L-G,!Number.isSafeInteger(L))return NaN}return L},y=()=>{let L=q();if(!Number.isSafeInteger(L))return NaN;for(;;){_();const I=h[g];if(I!=="*"&&I!=="/"&&I!=="%")break;g++;const G=q();if(!Number.isSafeInteger(G))return NaN;if((I==="/"||I==="%")&&G===0)return NaN;if(L=I==="*"?L*G:I==="/"?Math.trunc(L/G):L%G,!Number.isSafeInteger(L))return NaN}return L},q=()=>{if(_(),h[g]==="+")return g++,q();if(h[g]==="-"){g++;const G=q();return Number.isSafeInteger(G)?-G:NaN}if(h[g]==="("){g++;const G=T();return _(),h[g]!==")"?NaN:(g++,G)}const L=h.slice(g);let I;if(I=/^(0[xX][0-9a-fA-F]+)(?:[ui]\b)?/.exec(L)){if(L[I[0].length]===".")return NaN;g+=I[0].length;const G=parseInt(I[1],16);return Number.isSafeInteger(G)?G:NaN}if(I=/^(\d+)(?:[ui]\b)?/.exec(L)){if(L[I[0].length]===".")return NaN;g+=I[0].length;const G=parseInt(I[1],10);return Number.isSafeInteger(G)?G:NaN}if(I=/^([A-Za-z_][A-Za-z0-9_]*)/.exec(L)){const G=I[1];if(g+=G.length,_(),h[g]==="("||!o.has(G)||o.get(G)===null||R.has(G))return NaN;R.add(G);const J=b(o.get(G),R);return R.delete(G),J}return NaN},S=T();return _(),g===h.length&&Number.isSafeInteger(S)?S:NaN},Y=new Map,N=(M,R)=>{const h=String(M||"").replace(/\s+/g,"");if(!h)return null;if(Y.has(h))return Y.get(h);if(f.has(h)){const _=f.get(h);if(_===null||R.has("a:"+h))return null;R.add("a:"+h);const T=N(_,R);return R.delete("a:"+h),T&&Y.set(h,T),T}let g=null;if(h==="f32"||h==="i32"||h==="u32")g={align:4,size:4};else if(h==="f16")g={align:2,size:2};else{let _;if(_=/^vec([234])([fiuh])$/.exec(h)){const T=Number(_[1]),y=_[2]==="h"?2:4;g={align:(T===2?2:4)*y,size:T*y}}else if(_=/^vec([234])<([fiu]32|f16)>$/.exec(h)){const T=Number(_[1]),y=_[2]==="f16"?2:4;g={align:(T===2?2:4)*y,size:T*y}}else if(_=/^mat([234])x([234])([fh])$/.exec(h)){const T=Number(_[1]),y=Number(_[2]),q=_[3]==="h"?2:4,S=(y===2?2:4)*q;g={align:S,size:T*p(S,y*q)}}else if(_=/^mat([234])x([234])<(f32|f16)>$/.exec(h)){const T=Number(_[1]),y=Number(_[2]),q=_[3]==="f16"?2:4,S=(y===2?2:4)*q;g={align:S,size:T*p(S,y*q)}}else if(h.startsWith("array<")&&h.endsWith(">")){const T=h.slice(6,-1),y=a(T,",");if(y.length!==2)return null;const q=b(y[1],new Set);if(!(q>0))return null;const S=N(y[0],R);if(!S)return null;const L=p(S.align,S.size);g={align:S.align,size:q*L}}else if(v.has(h)){const T=v.get(h);if(T===null||R.has("s:"+h))return null;R.add("s:"+h);const y=a(T,",");let q=0,S=1,L=!0;for(let I=0;I<y.length;I++){const G=y[I].trim();if(!G)continue;const J=Ya(G);if(!J){L=!1;break}let ne=null,O=null;for(let re=0;re<J.attrs.length;re++){const Z=J.attrs[re];if(Z.name==="align"){const ee=b(Z.arg,new Set);if(!(ee>0)||(ee&ee-1)!==0||ne!==null){L=!1;break}ne=ee}else if(Z.name==="size"){const ee=b(Z.arg,new Set);if(!(ee>0)||O!==null){L=!1;break}O=ee}}if(!L)break;const P=/^[A-Za-z_][A-Za-z0-9_]*\s*:\s*(.+)$/.exec(J.rest);if(!P){L=!1;break}const C=N(P[1],R);if(!C){L=!1;break}const D=ne!==null?ne:C.align;if(D<C.align){L=!1;break}const K=O!==null?O:C.size;if(K<C.size){L=!1;break}q=p(D,q)+K,D>S&&(S=D)}R.delete("s:"+h),L&&q>0&&(g={align:S,size:p(S,q)})}}return g&&Y.set(h,g),g},V=new Set;for(let M=0;M<k.length;M++){const{attrs:R,rest:h}=k[M],g=/^var(?:\s*<\s*([^>]+?)\s*>)?\s+[A-Za-z_][A-Za-z0-9_]*\s*:\s*([\s\S]+)$/.exec(h),_=g?!!(g[1]&&g[1].split(",")[0].trim()==="uniform"):/^var\s*<\s*uniform\b/.test(h);if(!g){if(_)return s();continue}let T=null,y=null,q=!1;for(let I=0;I<R.length;I++){const G=R[I];G.name==="group"?T?q=!0:T=G:G.name==="binding"&&(y?q=!0:y=G)}if(q||!!T!=!!y){if(_)return s();continue}if(!T)continue;const S=b(T.arg,new Set);if(!Number.isSafeInteger(S)){if(_)return s();continue}if(S!==0)continue;const L=b(y.arg,new Set);if(!Number.isSafeInteger(L)||L<0){if(_)return s();continue}if(V.has(L)||i.has(L)?(V.add(L),i.delete(L)):i.set(L,g[2].replace(/\s+/g,"")),_)if(V.has(L)||r.has(L))r.set(L,0);else{const I=N(g[2],new Set);r.set(L,I&&I.size>0?I.size:0)}else V.has(L)&&r.has(L)&&r.set(L,0)}}catch{return s()}return{kinds:i,uniformMinSizes:r}}function Ha(e){if(!(e>0))return;const i=Cr.get(e);Cr.delete(e),i&&(i.sealed=!0,i.pendingChecks<=0&&(i.settled=!0,i.failed||(i.entries=null)))}function C0(e){const i=e|0;if(i<=0){const r=Hi;Hi=0,Ha(r);return}Hi>0&&Hi!==i&&Ha(Hi),Hi=i,Cr.has(i)||Cr.set(i,Rs(!1))}function _l(e,i){if(!e||e.failed)return;if(e.failed=!0,e.sealed&&e.pendingChecks<=0&&(e.settled=!0),l.deviceGen!==e.gen||Kt!==e.resetGen){e.entries=null;return}const r=e.entries;if(e.entries=null,r)for(let s=r.length-1;s>=0;s--){const n=r[s];n.rec.failed=!0,n.rec.pipe=null,ei.get(n.id)===n.rec&&(n.prev!==void 0?ei.set(n.id,n.prev):ei.delete(n.id))}oe.log("invar webgpu gpu3d pipeline batch rolled back: "+i),oe.requestFrame()}function Tr(e){e.pendingChecks--,e.sealed&&e.pendingChecks<=0&&(e.settled=!0,e.failed||(e.entries=null),oe.requestFrame())}function P0(e,i,r){if(!e.wgslSrc)return null;const s=t.device&&t.device.limits||{},n=s.maxVertexBufferArrayStride||2048,c=s.maxVertexAttributes||16,p=s.maxVertexBuffers||8;if(e.colorFormat===3&&t.customF16Ok===!1||e.streams.length>p||e.attrs.length>c)return null;for(let _=0;_<e.streams.length;_++){const T=e.streams[_];if(T.stride>n||T.stride%4!==0)return null;for(let y=0;y<T.attrs.length;y++)if(T.attrs[y].offset%4!==0)return null}const{kinds:a,uniformMinSizes:o}=k0(e.wgslSrc),f=new Map,v=new Map,d=new Set,k=new Set;for(const _ of e.textureBindings){const T=a.get(16+_.texSlot)||"texture_2d<f32>",y=T.startsWith("texture_depth_");f.set(_.texSlot,y?"depth":T.includes("<u32>")?"uint":T.includes("<i32>")?"sint":"float"),(a.get(32+_.sampSlot)||"sampler")==="sampler_comparison"?v.set(_.sampSlot,"comparison"):(y?d.add(_.sampSlot):k.add(_.sampSlot),v.has(_.sampSlot)||v.set(_.sampSlot,"filtering"))}for(const _ of d)!k.has(_)&&v.get(_)!=="comparison"&&v.set(_,"non-filtering");const w=[],b=Ia|Ts;let Y=!1;for(const _ of e.uniformBlocks){const T=o.get(_.slot)||0;if(T>0){const y=Math.ceil(T/16)*16;w.push({binding:_.slot,visibility:b,buffer:{type:"uniform",minBindingSize:y}})}else Y=!0,w.push({binding:_.slot,visibility:b,buffer:{type:"uniform"}})}for(const[_,T]of f)w.push({binding:16+_,visibility:b,texture:{sampleType:T,viewDimension:"2d"}});for(const[_,T]of v)w.push({binding:32+_,visibility:b,sampler:{type:T}});const N=e.streams.map(_=>({arrayStride:_.stride,stepMode:_.stepMode===1?"instance":"vertex",attributes:_.attrs.map(T=>({shaderLocation:T.location,format:c0[T.format],offset:T.offset}))})),V={format:e.colorFormat===3?"rgba16float":"rgba8unorm"};if(e.blendEnabled){const _=Va[e.opRgb],T=Va[e.opAlpha],y=_==="min"||_==="max",q=T==="min"||T==="max";V.blend={color:{operation:_,srcFactor:y?"one":ml[e.srcRgb],dstFactor:y?"one":ml[e.dstRgb]},alpha:{operation:T,srcFactor:q?"one":ml[e.srcAlpha],dstFactor:q?"one":ml[e.dstAlpha]}}}const M={label:"invar-gpu3d-"+i,vertex:{module:null,entryPoint:e.wgslVs||"vs_main",buffers:N},fragment:{module:null,entryPoint:e.wgslFs||"fs_main",targets:[V]},primitive:{topology:u0[e.topology],cullMode:f0[e.cullMode],frontFace:e.frontFace===1?"cw":"ccw"},multisample:{count:e.sampleCount}};if(e.hasDepth){const _={format:"depth32float",depthWriteEnabled:!!e.depthWrite,depthCompare:e.depthTest?Wa[e.depthCompare]:"always"};e.polygonOffsetEnabled&&e.topology===0&&(_.depthBias=Math.trunc(e.polygonOffsetUnits),_.depthBiasSlopeScale=e.polygonOffsetFactor),M.depthStencil=_}const R={id:i,gen:l.deviceGen,resetGen:Kt,desc:e,bgl:null,pipe:null,mod:null,pipeDescBase:null,failed:!1,texSlots:f,sampSlots:v,uniformMinSizes:o,unverifiedUniform:Y,batch:r,variants:null},h=(_,T)=>{l.deviceGen!==R.gen||Kt!==R.resetGen||_l(r,"pipe "+R.id+" "+_+": "+T)};let g=!1;try{Gi(),g=Di;const _=m.createBindGroupLayout({entries:w}),T=m.createPipelineLayout({bindGroupLayouts:[_]}),y=m.createShaderModule({label:"invar-gpu3d-mod-"+i,code:e.wgslSrc});M.layout=T,M.vertex.module=y,M.fragment.module=y,R.bgl=_,R.mod=y,R.pipeDescBase=M;let q=Promise.resolve();typeof y.getCompilationInfo=="function"&&(r.pendingChecks++,q=y.getCompilationInfo().then(S=>{const L=S&&Array.isArray(S.messages)?S.messages.filter(I=>I&&I.type==="error"):[];L.length>0&&h("WGSL error",L.map(I=>`${I.lineNum}:${I.linePos} ${I.message}`).join("; ")),Tr(r)},S=>{t.lost||h("WGSL compilationInfo rejected",S),Tr(r)})),fr>=0||globalThis.__mbrender||typeof m.createRenderPipelineAsync!="function"?R.pipe=m.createRenderPipeline(M):(r.pendingChecks++,r.compiling=!0,m.createRenderPipelineAsync(M).then(S=>{R.pipe=S,Tr(r)},S=>q.then(()=>{h("pipeline error",S&&S.message||S),Tr(r)})))}catch(_){oe.log("invar webgpu gpu3d pipeline create error: "+_),R.failed=!0,R.pipe=null}return g&&(r.pendingChecks++,wi().then(_=>{const T=_.find(Boolean);T&&h("pipeline scope error",T.message||T),Tr(r)},_=>{t.lost||h("pipeline scope rejected",_),Tr(r)})),R.failed?null:R}function Ms(e){const i=ei.get(e);return!i||i.failed||i.gen!==l.deviceGen||i.resetGen!==Kt?-1:i.batch.compiling&&!i.batch.settled?0:i.pipe?1:-1}function T0(e){const i=Ms(e),r=i===1?ei.get(e).variants:null;if(r){for(const s of r.values())if(s.compiling)return 0}return i}function L0(e,i){if(t.lost||e<=0)return!1;const r=pn(i);return r?ja([e],[r],Rs(!0)):!1}function Rs(e){return{failed:!1,settled:!1,sealed:e,compiling:!1,pendingChecks:0,entries:[],gen:l.deviceGen,resetGen:Kt}}function z0(e,i){if(t.lost)return!1;const r=Hi,s=r>0&&Cr.get(r)||null;if(s&&(s.failed||s.gen!==l.deviceGen||s.resetGen!==Kt))return!1;const n=dn(e,i);return n?n.length===0?!0:ja(e,n,s||Rs(!0)):(s&&_l(s,"invalid batch frame"),!1)}function ja(e,i,r){const s=r.sealed?null:r;for(let c=0;c<i.length;c++){const p=e[c]|0,a=ei.get(p);if(a&&a.batch&&a.batch!==r&&!a.batch.settled)return s&&_l(s,"overlapping pending pipeline id "+p),!1}const n=[];for(let c=0;c<i.length;c++){const p=e[c]|0,a=ei.has(p)?ei.get(p):void 0,o=P0(i[c],p,r);if(!o){for(let f=0;f<n.length;f++)n[f].rec.failed=!0,n[f].rec.pipe=null;return s?_l(s,"pipe "+p+" synchronous create failed"):(r.failed=!0,r.sealed&&r.pendingChecks<=0&&(r.settled=!0),r.entries=null),!1}n.push({id:p,rec:o,prev:a})}r.entries||(r.entries=[]);for(let c=0;c<n.length;c++){const p=n[c];r.entries.push(p),ei.set(p.id,p.rec)}return r.sealed&&r.pendingChecks<=0&&!r.failed&&(r.settled=!0,r.entries=null),!0}function M0(e){ei.delete(e)}function R0(e,i,r,s,n,c,p){if(!n&&c===1)return Ut(e),!0;const a=e.gpu3dWgpu;if(a&&a.w===i&&a.h===r&&a.format===s&&a.colorTex===e.wgpuTex&&a.hasDepth===n&&a.sampleCount===c&&(!n||c!==4||!!a.resolvedDepthTex===p))return!0;Ut(e);const o={w:i,h:r,format:s,colorTex:e.wgpuTex,mips:e.mips||1,hasDepth:n,sampleCount:c,depthTex:null,depthView:null,msaaColorTex:null,msaaColorView:null,msaaDepthTex:null,msaaDepthView:null,resolvedDepthTex:null,resolvedDepthView:null};try{c===4?(o.msaaColorTex=m.createTexture({size:[i,r,1],sampleCount:4,format:s,usage:at}),o.msaaColorView=o.msaaColorTex.createView(),n&&(o.msaaDepthTex=m.createTexture({size:[i,r,1],sampleCount:4,format:"depth32float",usage:at|st}),o.msaaDepthView=o.msaaDepthTex.createView({aspect:"depth-only"}),p&&(o.resolvedDepthTex=m.createTexture({size:[i,r,1],sampleCount:1,format:"depth32float",usage:at|st}),o.resolvedDepthView=o.resolvedDepthTex.createView({aspect:"depth-only"})))):n&&(o.depthTex=m.createTexture({size:[i,r,1],sampleCount:1,format:"depth32float",usage:at|st}),o.depthView=o.depthTex.createView({aspect:"depth-only"}))}catch(f){return oe.log("invar webgpu gpu3d attachment alloc error: "+f),e.gpu3dWgpu=o,Ut(e),!1}return e.gpu3dWgpu=o,!0}function U0(e,i,r,s,n){if(e<=0||e>=Ei-lt)return!1;const c=()=>{const C=Pt.get(e);C&&Ut(C)},p=()=>(c(),!1);if(t.lost||i<=0||r<=0)return p();const a=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>a||r>a)return p();const o=(s&an)!==0,f=(s&nn)!==0,v=(s&on)!==0?4:1,d=(s&cn)!==0,k=zs();if(v===4&&!(k&As)||o&&!(k&qs)||o&&v===4&&!(k&Fs))return p();const w=(k&Os)!==0,b=mn(n,i,r,e,f,v,k);if(!b)return p();const Y=o?"rgba16float":"rgba8unorm",N=d?Hr(i,r):1;let V=Pt.get(e),M=V;const R=!M||!M.wgpuTex||M.w!==i||M.h!==r||!!M.isF16!==o||!!M.mipmaps!==d||(M.mips||1)!==N,h=[];let g=!1;for(let C=0;C<b.draws.length;C++){const D=b.draws[C],K=ei.get(D.pipeId),re=Ms(D.pipeId);if(re<0)return p();re===0&&(g=!0);const Z=K.desc;if(Z.colorFormat===3!==o||Z.hasDepth!==f||Z.sampleCount!==v||D.vbIds.length<Z.streams.length)return p();const ee=[];for(let F=0;F<Z.streams.length;F++){const z=oi.get(D.vbIds[F]);if(!z||!z.buf||z.usage!==0)return p();ee.push(z)}let j=null;if(D.ibId>0){if(j=oi.get(D.ibId),!j||!j.buf||j.usage!==(D.ibU32?2:1))return p();if(D.count>0&&D.instCount>0){const F=D.ibU32?4:2,z=D.first*F,A=D.count*F;if(z<0||A<0||z>j.byteLen||A>j.byteLen-z)return p()}}const E=new Map;for(const F of D.uniforms){const z=oi.get(F.bufId);if(!z||!z.buf||z.usage!==3||!(z.byteLen>0)||!(z.allocSize>0))return p();E.set(F.slot,z)}const X=new Map,be=new Map,se=new Map;for(const F of D.textures){const z=vl.get(F.sid);if(!z||!z.samp||se.has(F.sslot)&&se.get(F.sslot)!==F.sid)return p();X.set(F.tslot,F),se.set(F.sslot,F.sid),be.set(F.sslot,z)}const ue=[];if(f&&K.unverifiedUniform)return p();for(const F of Z.uniformBlocks){const z=E.get(F.slot);if(!z)return p();const A=K.uniformMinSizes&&K.uniformMinSizes.get(F.slot)||0;if(A>0&&z.byteLen<A)return p();ue.push({kind:"buf",binding:F.slot,buf:z.buf})}for(const[F]of K.texSlots){const z=X.get(F);if(!z)return p();ue.push({kind:"tex",binding:16+F,tid:z.tid})}for(const[F]of K.sampSlots){const z=be.get(F);if(!z)return p();ue.push({kind:"samp",binding:32+F,samp:z.samp})}h.push({dr:D,rec:K,vbs:ee,ib:j,bgPlan:ue,sMap:be})}for(const C of h){let D=0,K=0;const re=C.sMap;for(const Z of C.bgPlan)if(Z.kind==="tex")if(Z.tid>=Vr){if(Z.tid===Vr||Z.tid>=Vr+rn+1)return p();const ee=Yi.get(Z.tid-Vr);if(!ee||!ee.view)return p();if(Z.view=ee.view,ee.fmt===6){const j=Z.binding-16;for(const E of C.rec.desc.textureBindings){if(E.texSlot!==j)continue;const X=re.get(E.sampSlot);if(!X||X.compare||!X.nearest)return p();p0||(D|=1<<E.texSlot,K|=1<<E.sampSlot)}}}else if(Z.tid>=Ei){const ee=Z.tid-Ei,j=Pt.get(ee),E=j&&j.gpu3dWgpu;if(!j||!E||!E.hasDepth||E.colorTex!==j.wgpuTex||E.w!==j.w||E.h!==j.h||E.mips!==(j.mips||1))return j&&Ut(j),p();if(E.sampleCount===4){if(!w||!E.resolvedDepthView)return p();Z.view=E.resolvedDepthView}else{if(!E.depthView)return p();Z.view=E.depthView}const X=Z.binding-16;if(C.rec.texSlots.get(X)==="float")for(const be of C.rec.desc.textureBindings){if(be.texSlot!==X)continue;const se=re.get(be.sampSlot);if(!se||se.compare||!se.nearest)return p();D|=1<<be.texSlot,K|=1<<be.sampSlot}}else{const ee=hi(Z.tid);if(!ee||!ee.wgpuView||M&&ee.wgpuTex&&ee.wgpuTex===M.wgpuTex)return p();Z.src=ee}if(C.bgl=C.rec.bgl,C.pipe=C.rec.pipe,D!==0&&Ms(C.dr.pipeId)===1){for(const j of C.rec.desc.textureBindings)if((K&1<<j.sampSlot)!==0){const E=re.get(j.sampSlot);if(!E||E.compare||!E.nearest)return p()}const Z=D+":"+K;C.rec.variants||(C.rec.variants=new Map);let ee=C.rec.variants.get(Z);if(!ee){if(!C.rec.mod||!C.rec.pipeDescBase)return p();const j=Ia|Ts,E=[];for(const A of C.rec.desc.uniformBlocks){const ie=C.rec.uniformMinSizes&&C.rec.uniformMinSizes.get(A.slot)||0;ie>0?E.push({binding:A.slot,visibility:j,buffer:{type:"uniform",minBindingSize:Math.ceil(ie/16)*16}}):E.push({binding:A.slot,visibility:j,buffer:{type:"uniform"}})}for(const[A,ie]of C.rec.texSlots){const ze=(D&1<<A)!==0?"unfilterable-float":ie;E.push({binding:16+A,visibility:j,texture:{sampleType:ze,viewDimension:"2d"}})}for(const[A,ie]of C.rec.sampSlots){const ze=(K&1<<A)!==0&&ie!=="comparison"?"non-filtering":ie;E.push({binding:32+A,visibility:j,sampler:{type:ze}})}const X=ee={bgl:null,pipe:null,failed:!1,compiling:!1,gen:l.deviceGen,resetGen:Kt},be=()=>!t.lost&&l.deviceGen===X.gen&&Kt===X.resetGen,se=A=>{X.failed||!be()||(X.failed=!0,X.pipe=null,oe.log("invar webgpu gpu3d unfilterable variant error: "+(A&&A.message||A)))};let ue=!1,F=null;try{Gi(),ue=Di,X.bgl=m.createBindGroupLayout({entries:E});const A=m.createPipelineLayout({bindGroupLayouts:[X.bgl]}),ie=Object.assign({},C.rec.pipeDescBase,{layout:A});fr>=0||globalThis.__mbrender||typeof m.createRenderPipelineAsync!="function"?X.pipe=m.createRenderPipeline(ie):(X.compiling=!0,F=m.createRenderPipelineAsync(ie))}catch(A){X.compiling=!1,se(A)}const z=ue?wi().then(A=>{const ie=A.find(Boolean);ie&&se(ie)},se):null;F&&Promise.all([F.then(A=>{X.pipe=A},se),z]).then(()=>{X.compiling=!1,be()&&oe.requestFrame()}),C.rec.variants.set(Z,ee)}if(ee.compiling){g=!0;continue}if(ee.failed||!ee.pipe||!ee.bgl)return p();C.bgl=ee.bgl,C.pipe=ee.pipe}}if(g)return un;let _=0;const T=l.deviceGen,y=Kt;let q=null,S=M,L=null;const I=[],G=[];let J=null,ne=!1,O=null,P=null;try{if(Gi(),ne=Di,R){const j=at|st|Nt|Mt;O=m.createTexture({size:[i,r,1],mipLevelCount:N,format:Y,usage:j});const E=O.createView(),X=N>1?O.createView({baseMipLevel:0,mipLevelCount:1}):E,be={tex:null,fb:null,wgpuTex:O,wgpuView:E,wgpuRenderView:X,w:i,h:r,isF16:o,mipmaps:d,mips:N,layerGen:++l.wgpuLayerGen};if(V&&V.wgpuTex){Ut(V),t.cancelPendingMipmap(V.wgpuTex);try{V.wgpuTex.destroy()}catch{}pr(lt+e),mr(lt+e)}O=null,M=be,S=M,Pt.set(e,M)}if(!R0(M,i,r,Y,f,v,w))return p();_=M.depthSubmitSeq=(M.depthSubmitSeq||0)+1,q=M.gpu3dWgpu;const C=m.createCommandEncoder();t.pendingMipmaps&&t.pendingMipmaps.length>0&&(L=t.pendingMipmaps.splice(0),yr(t,C,L,I,G),G.length>0&&(J=new Set(G.map(j=>j.tex))));const D=M.gpu3dWgpu,K=M.wgpuRenderView||M.wgpuView,Z={colorAttachments:[v===4?{view:D.msaaColorView,resolveTarget:K,loadOp:"clear",storeOp:"discard",clearValue:{r:b.cc[0],g:b.cc[1],b:b.cc[2],a:b.cc[3]}}:{view:K,loadOp:b.hasCc||R?"clear":"load",storeOp:"store",clearValue:b.hasCc?{r:b.cc[0],g:b.cc[1],b:b.cc[2],a:b.cc[3]}:{r:0,g:0,b:0,a:0}}]};f&&(Z.depthStencilAttachment={view:v===4?D.msaaDepthView:D.depthView,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:b.cd});const ee=C.beginRenderPass(Z);ee.setViewport(b.vx,b.vy,b.vw,b.vh,0,1);for(const j of h){const{dr:E,rec:X,vbs:be,ib:se,bgPlan:ue}=j;if(E.count===0||E.instCount===0)continue;let F=b.vx,z=b.vy,A=b.vx+b.vw,ie=b.vy+b.vh;if(E.hasSc&&(F=Math.max(0,E.sx),z=Math.max(0,E.sy),A=Math.min(i,E.sx+E.sw),ie=Math.min(r,E.sy+E.sh),A<=F||ie<=z))continue;ee.setScissorRect(F,z,A-F,ie-z),ee.setPipeline(j.pipe||X.pipe);const ze=[];for(const ke of ue)if(ke.kind==="buf")ze.push({binding:ke.binding,resource:{buffer:ke.buf}});else if(ke.kind==="samp")ze.push({binding:ke.binding,resource:ke.samp});else if(ke.view)ze.push({binding:ke.binding,resource:ke.view});else{const Re=Sr(ke.src,1,J);ze.push({binding:ke.binding,resource:Re&&Re.view?Re.view:t.standView})}const Xe=m.createBindGroup({layout:j.bgl||X.bgl,entries:ze});ee.setBindGroup(0,Xe);for(let ke=0;ke<be.length;ke++)ee.setVertexBuffer(ke,be[ke].buf);se?(ee.setIndexBuffer(se.buf,E.ibU32?"uint32":"uint16"),ee.drawIndexed(E.count,E.instCount,E.first,0,0)):ee.draw(E.count,E.instCount,E.first,0)}if(ee.end(),v===4&&f&&w&&D.msaaDepthView&&D.resolvedDepthView&&Pr){const j=C.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:D.resolvedDepthView,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:1}});j.setViewport(0,0,i,r,0,1),j.setScissorRect(0,0,i,r),j.setPipeline(Pr);const E=m.createBindGroup({layout:Er,entries:[{binding:0,resource:D.msaaDepthView}]});j.setBindGroup(0,E),j.draw(3,1,0,0),j.end()}ve.submit([C.finish()]),L=null,ne&&(P=wi(),ne=!1)}catch(C){if(O){try{O.destroy()}catch{}O=null}return L&&($t(t,L),L=null),oe.log("invar webgpu gpu3d pass error: "+C),p()}finally{if(ne){ne=!1;try{wi().catch(()=>{})}catch{}}}if(P){const C=D=>{t.lost||l.deviceGen!==T||Kt!==y||(oe.log("invar webgpu gpu3d pass scope "+D),Pt.get(e)===S&&(S.gpu3dWgpu===q&&S.depthSubmitSeq===_&&Ut(S),xn(e)))};P.then(D=>{const K=D.find(Boolean);K&&C("error: "+(K.message||K))},D=>C("rejected: "+D))}return G.length>0&&hr(t,G),I.length>0&&$t(t,I),M.mipmaps&&M.mips>1&&wr(M.wgpuTex,i,r,M.mips,Y),M.gamutP3=void 0,pr(lt+e),mr(lt+e),Ti(!0),!0}const $a={kind:"webgpu",state:t,info:a0,readCanvasRgba:()=>{throw new Error("H.renderPixels() is synchronous WebGL2-only; use await H.renderPixelsAsync() for WebGPU.")},readCanvasRgbaAsync:async()=>{const e=l.wgpuWin,i=l.winActive;if(!e)return null;const r=l.canvas.width|0,s=l.canvas.height|0;if(!!!(e.cv&&e.cvOk&&!e.cv.ride&&e.cv.w===r&&e.cv.h===s&&e.cvDpr===l.dpr)&&l.lastKept&&Cs(!0,null,l.lastN,l.lastR,l.lastG,l.lastB,!0),!e.cv||!e.cvOk||e.cv.ride||e.cv.w!==r||e.cv.h!==s||e.cvDpr!==l.dpr)return null;const c=await Fl(e.cv.tex,e.cv.w,e.cv.h,U==="bgra8unorm",!1,e.cv.view,U);return!c||i!==0&&(!ai[i]||ai[i].closed||ai[i].wgpuWin!==e)||i===0&&(ai[0]?ai[0].wgpuWin!==e&&l.wgpuWin!==e:l.wgpuWin!==e)?null:c},drive:e=>e===11?l.contextAnew:!1,present:Xc,canPresentQuiet:jc,presentFromCache:Jc,renderDirty:Qn,renderScrollShift:eo,glassLightAngle:Zn,isLost:()=>t.lost,warmCorePipelines:wc,layerRender:Zc,meshDrawBatch:Qc,layerUploadRgba:e0,shaderCreate:r0,shaderRun:s0,shaderDestroy:l0,gpu3dCaps:zs,gpu3dBackendName:b0,gpu3dBufferCreate:m0,gpu3dBufferUpdate:v0,gpu3dBufferDestroy:_0,gpu3dTextureCreate:h0,gpu3dTextureDestroy:y0,gpu3dSamplerCreate:g0,gpu3dSamplerDestroy:x0,gpu3dPipelineCreate:L0,gpu3dPipelinesCreate:z0,gpu3dPipelineStatus:T0,gpu3dBatchGroupSet:C0,gpu3dPipelineDestroy:M0,gpu3dPassRun:U0,gpu3dDestroyLayer:Ut,gpu3dReset:d0};return t.backend=$a,Ls(),$a}function Io(u,x,m,$,U,B){return l.wgpuState&&l.wgpuState.backend?l.wgpuState.backend.layerRender(u,x,m,$,U,B):0}async function Bo(u){const x=u|0,m=Pt.get(x);if(!m||!m.wgpuTex||!(m.w>0&&m.h>0))return null;const $=m.layerGen,U=await Fl(m.wgpuTex,m.w,m.h,!1,!!m.isF16);if(!U)return null;const B=Pt.get(x);return!B||B!==m||B.layerGen!==$?null:U}function Wo(u){if(!En())return!1;const x=l.wgpuState.device,m=l.deviceGen,$=typeof x.pushErrorScope=="function"&&typeof x.popErrorScope=="function";let U=!1;try{const B=u.canvas.getContext("webgpu");if(!B)return!1;if($&&(x.pushErrorScope("validation"),x.pushErrorScope("out-of-memory"),x.pushErrorScope("internal"),U=!0),B.configure({device:x,format:l.wgpuState.surfFmt,alphaMode:"premultiplied",usage:at}),l.wgpuWin={ctx:B,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},u.wgpuWin=l.wgpuWin,U){U=!1;const de=me=>{if(!(l.stopped||l.deviceGen!==m||u.closed||u.closing)){oe.log(me),Wn(u,!0);try{u.win.close()}catch{}}};Promise.all([x.popErrorScope(),x.popErrorScope(),x.popErrorScope()]).then(me=>{const De=me.find(Boolean);De&&de("invar webgpu popup configure scope error: "+(De.message||De))},me=>{de("invar webgpu popup configure scope rejected: "+me)})}return typeof l.applyCurrentWinColorGamut=="function"&&l.applyCurrentWinColorGamut(),!0}catch{return U&&Promise.all([x.popErrorScope(),x.popErrorScope(),x.popErrorScope()]).catch(()=>{}),!1}}async function Vo(u){try{const x=u.createShaderModule({label:"invar-basic",code:ko});if(x&&typeof x.getCompilationInfo=="function"){const m=await x.getCompilationInfo();if(m&&Array.isArray(m.messages)&&m.messages.some($=>$&&$.type==="error")){const $=m.messages.filter(U=>U&&U.type==="error").map(U=>`${U.lineNum}:${U.linePos} ${U.message}`).join("; ");return oe.log("invar webgpu invar-basic compile error: "+$),{ok:!1,reason:"wgpu-shader-compile-error"}}}return{ok:!0,mod:x}}catch{return{ok:!1,reason:"wgpu-shader-compile-error"}}}return{compileCoreShader:Vo,createWebGPUBackend:No,destroyWgpuWin:Al,destroyWgpuDevice:Lo,wgpuUploadRgbaTexture:zo,wgpuUploadBitmapTexture:Mo,wgpuUploadStream:ra,wgpuDrawStreamLayer:Ao,wgpuPutGlyph:qo,wgpuAtlasPut:Fo,wgpuAtlasResizePages:Oo,wgpuLayerRender:Io,wgpuLayerReadRgbaAsync:Bo,wgpuSetupPopupWindow:Wo}}typeof globalThis<"u"&&(globalThis.__mbhost&&typeof globalThis.__mbhost._registerWebGPUFactory=="function"?globalThis.__mbhost._registerWebGPUFactory(4,Ds):globalThis.__invarPendingWebGPU={abi:4,factory:Ds})})();
