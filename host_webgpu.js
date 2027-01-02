(()=>{"use strict";function As(l){const{AD_MAX:si,AD_PEAK_W:hl,ATLAS:yl,BLUR_LAYERS:qs,FRAME_SNAP_ID_MAX:on,FRAME_SNAP_ID_MIN:cn,GLASS_SLOTS:Vr,H:oe,INST:Z,LAYER_TEX:st,LAYER_DEPTH_TEX:Ni,GPU3D_TEX_BASE:Wr,GPU3D_TEX_MAX_ID:un,GPU3D_CAP_SUPPORTED:fn,GPU3D_CAP_MSAA_4X:Fs,GPU3D_CAP_FLOAT_TARGETS:Os,GPU3D_CAP_FLOAT_MSAA:Es,GPU3D_CAP_DEPTH_SAMPLE:pn,GPU3D_CAP_DEPTH_RESOLVE_4X:Ns,GPU3D_TARGET_FLOAT16:dn,GPU3D_TARGET_DEPTH:Is,GPU3D_TARGET_MSAA_4X:mn,GPU3D_TARGET_MIPMAPS:vn,GPU3D_TARGET_DEPTH_ONLY:Bs,GPU3D_PASS_WAITS:_n,GPU3D_MAX_BATCH_BYTES:gn,parseGpu3dPipelineDesc:xn,parseGpu3dBatchFrame:bn,parseGpu3dPass:hn,gpu3dTexFormatInfo:I0,gpu3dValidateTexArgs:yn,gpu3dBuildMipChain:wn,gpu3dFailed:Sn,layerLost:Vs,MB_BLUR_2D_PX:kn,MB_BLUR_2D_SG:Cn,MB_BLUR_7X7_SG:Pn,MB_WINS:Ws,MB_X4_SG:Kr,STREAM_TEX:Li,VEIL_MAX:Ii,VEIL_SETTLE_SEC:Tn,VEIL_TAU:Ln,adAdvanceCurMask:zn,adCollectAndMatch:Mn,adFillUniforms:wl,adFinalizeFrame:Ks,adNextDt:Sl,bandOut:bi,bareTextBox:Rn,blur2dLooks:Un,blurDownsamplePlan:kl,blurParams:$i,boxHits:Ys,captureKeys:Hs,closeGlassParts:Dn,computeDonorPlan:Cl,customShaders:Yr,cut:ot,damageBounds:Xi,damageHits:ur,damagePinnedSlots:fr,destroyDeviceOnce:Gn,donorEligTids:js,fallbackToWebGL2:ei,finishPresent:Pl,frameBoxes:$s,frameIndex:Xs,instTid:Pt,freeVideoPicture:An,gadBox:qn,ggb:hi,glassIdleTick:Fn,gmap:Qe,grabLevels:Js,grabOf:On,grabSame:En,blurLayerBounds:Nn,blurBitsShiftEq:In,grabShiftSame:Bn,grad:Zs,gshape:Qs,guvc:He,images:Vn,inWin:ai,invalidateWgpuSurfaces:yi,isSimpleRect:B0,isWgpuActive:Wn,layers:Tt,liquidKindFor:Tl,mbBands:Mr,meshExactInt:Ji,mipCount:Hr,outsideCut:Kn,plainBlurBits:Yn,progLevelPx:Hn,rememberCapture:Ll,resetsGlassBinding:zl,rtH:ea,rtScale:Zi,rtW:ta,shiftStretched:ia,shotAt:pr,slotGone:jn,slotsForget:dr,slotsInvalidate:mr,slotsInvalidateLayer:vr,streams:$n,rideNext:Xn,rideShown:Jn,takeParts:Zn,texSourceOf:wi,underSame:Qn,underShiftSame:eo,underTake:to,veilAssign:ra,views:Ml,webglBackend:io,webglGlassLightAngle:ro,webglRenderDirty:lo,webglRenderScrollShift:so,wins:ni,withVideoPictures:ao,writeRefFrameDataUrl:no}=l,Nt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,Rt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,et=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,jr=typeof GPUTextureUsage<"u"?GPUTextureUsage.STORAGE_BINDING:8,tt=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,oo=32,co=typeof GPUBufferUsage<"u"?GPUBufferUsage.MAP_READ:1,at=typeof GPUBufferUsage<"u"?GPUBufferUsage.COPY_DST:8,It=typeof GPUBufferUsage<"u"?GPUBufferUsage.UNIFORM:64,Qi=typeof GPUBufferUsage<"u"?GPUBufferUsage.STORAGE:128,uo=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDIRECT:256,fo=typeof GPUMapMode<"u"?GPUMapMode.READ:1,Rr=1024,Rl=256,po=65536,mo=8,vo=64,_o=1024*1024,la=16384,go=256,sa=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag)?.get||null,xo=u=>{if(!ArrayBuffer.isView(u))return"";if(sa)return sa.call(u)||"";const b=Object.prototype.toString.call(u);return b.startsWith("[object ")?b.slice(8,-1):""},_r=()=>oe.env("INVAR_WEB_GPU_DRIVEN")!=="0";function gr(u){u&&(u.instShadowValid=!1,u.instShadowN=-1,u.instShadowWin=null,u.instShadowF32Ref=null,u.instShadowF32Gen=-1)}function xr(u){u&&(u.uboShadowValid=!1,u.uboShadowLen=0,u.uboShadowWin=null)}function br(u){u&&(u.cullUboShadowValid=!1,u.cullUboShadowLen=0,u.cullUboShadowWin=null)}const bo=[0,1,2,3,4,7,9,10,11,16,17,18],Ul=[0,1,2,3,4,11,16],Dl=new Set(Ul),ho=[0,1,2,4,11,16],aa=64,yo=new Set([5,6,13,20,21]),hr=u=>u===-1||Dl.has(u),Gl=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18]),na=8,Al=`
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
`,wo=`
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

${Al}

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
`,So=`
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
`,ko=`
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
`,Co=`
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
`,Po=`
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
`,To=`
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
`,Lo=`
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
`,zo=`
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

${Al}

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
`,Mo=`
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
`,Ro=`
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

${Al}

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
`,Uo=`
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
`;function ql(u){if(!u)return;if(u.destroyed=!0,u.frameScopeTimers){for(const d of u.frameScopeTimers)clearTimeout(d),u.deviceFrameScopeTimers&&u.deviceFrameScopeTimers.delete(d);u.frameScopeTimers.clear(),u.deviceFrameScopeTimers=null}const b=d=>{if(d&&d.tex)try{d.tex.destroy()}catch{}};if(b(u.cv),b(u.cv2),u.lvSets){for(const d of u.lvSets.values()){if(d.lv)for(const Q of d.lv)b(Q);if(d.lvTmp)for(const Q of d.lvTmp)b(Q)}u.lvSets.clear()}else{if(u.lv)for(const d of u.lv)b(d);if(u.lvTmp)for(const d of u.lvTmp)b(d)}if(u.lv=null,u.lvTmp=null,u.lvW=0,u.lvH=0,u.lensLv){for(const d of u.lensLv)b(d);u.lensLv=null}if(u.blTex){for(const d of u.blTex)b(d);u.blTex=null}if(u.blPy){for(const d of u.blPy)b(d);u.blPy=null}if(u.blPyW=0,u.blPyH=0,u.blPyCache=null,u.glassSlots){for(const d of u.glassSlots)b(d),d.tex=null,d.view=null,d.under=null,d.underN=0,d.refs=null,d.valid=!1;u.glassSlots=null}if(u.adTex){for(const d of u.adTex)b(d);u.adTex=null}if(b(u.adPeakTex),u.adPeakTex=null,u.veilTex){for(const d of u.veilTex)b(d);u.veilTex=null}if(u.ctx&&typeof u.ctx.unconfigure=="function")try{u.ctx.unconfigure()}catch{}u.cv=null,u.cv2=null,u.cvOk=!1,u.swapOk=!1,u.solidBundle=null,u.ctx=null}function Bi(u){if(u){if(u.prewarmTimer&&(clearTimeout(u.prewarmTimer),u.prewarmTimer=0),u.frameScopeTimers){for(const b of u.frameScopeTimers)clearTimeout(b);u.frameScopeTimers.clear()}if(u.fullCoreTimer&&(clearTimeout(u.fullCoreTimer),u.fullCoreTimer=0),u.fullCoreCancel){const b=u.fullCoreCancel;u.fullCoreCancel=null;try{b()}catch{}}if(u.pipelineJobs){for(const b of u.pipelineJobs.values())b.finished=!0,b.timer&&(clearTimeout(b.timer),b.timer=0);u.pipelineJobs.clear()}for(;u.pipelineQueue&&u.pipelineQueue.length>0;){const b=u.pipelineQueue.shift();b.finished=!0,b.timer&&(clearTimeout(b.timer),b.timer=0);try{b.resolve(null)}catch{}}if(u.pipelineWaiters){for(const b of[...u.pipelineWaiters])try{b(null)}catch{}u.pipelineWaiters.clear()}u.pipelinePromises&&u.pipelinePromises.clear(),u.pipelineInFlight=0,l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0}}function Do(){const u=l.wgpuState;l.wgpuState=null,u?(u.lost=!0,Bi(u)):(l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0),ql(l.wgpuWin),l.wgpuWin=null;for(let b=0;b<Ws;b++){const d=ni[b];d&&d.wgpuWin&&(ql(d.wgpuWin),d.wgpuWin=null)}for(const b of Tt.values())if(b&&b.gpu3dWgpu&&(u&&u.backend&&u.backend.gpu3dDestroyLayer?u.backend.gpu3dDestroyLayer(b):b.gpu3dWgpu=null),b&&b.wgpuTex){try{b.wgpuTex.destroy()}catch{}b.wgpuTex=null,b.wgpuView=null,b.wgpuView0=null}if(u&&u.backend&&u.backend.gpu3dReset&&u.backend.gpu3dReset(),Yr)for(const b of Yr.values())b.wgpu=null;for(const b of Vn.values())if(b&&b.wgpuTex){try{b.wgpuTex.destroy()}catch{}b.wgpuTex=null,b.wgpuView=null,b.wgpuView0=null}for(const b of Ml.values())if(b.wgpuTex&&An(b),b.kind===4&&b.wgpuCtx){try{b.wgpuCtx.unconfigure()}catch{}b.wgpuDeviceGen=0,b.wgpuColorSpace=null}for(const b of $n.values()){if(b&&b.wgpuTex){try{b.wgpuTex.destroy()}catch{}b.wgpuTex=null,b.wgpuView=null}b&&(b.uploadedGen=0,b.slBg=null,b.slBgView=null,b.slBgGen=0)}if(u){if(u.lost=!0,u.pendingAtlasTexes){for(const b of u.pendingAtlasTexes)try{b.destroy()}catch{}u.pendingAtlasTexes.clear()}try{u.atlasTex&&u.atlasTex.destroy()}catch{}try{u.standTex&&u.standTex.destroy()}catch{}try{u.instBuf&&u.instBuf.destroy()}catch{}u.instShadowU32=null,u.instShadowI32=null,u.instShadowF32=null,gr(u);try{u.uboBuf&&u.uboBuf.destroy()}catch{}u.uboShadowU32=null,xr(u);try{u.postUboBuf&&u.postUboBuf.destroy()}catch{}try{u.adUboBuf&&u.adUboBuf.destroy()}catch{}try{u.meshUboBuf&&u.meshUboBuf.destroy()}catch{}try{u.blitUboBuf&&u.blitUboBuf.destroy()}catch{}try{u.blurCsUboBuf&&u.blurCsUboBuf.destroy()}catch{}u.blurCsUboBuf=null;try{u.streamLayerPipe&&u.streamLayerPipe.ubo&&u.streamLayerPipe.ubo.destroy()}catch{}u.streamLayerPipe=null;try{u.cullDummyIdxBuf&&u.cullDummyIdxBuf.destroy()}catch{}u.cullDummyIdxBuf=null;try{u.cullIdxBuf&&u.cullIdxBuf.destroy()}catch{}u.cullIdxBuf=null;try{u.wgCountsBuf&&u.wgCountsBuf.destroy()}catch{}u.wgCountsBuf=null;try{u.wgOffsetsBuf&&u.wgOffsetsBuf.destroy()}catch{}u.wgOffsetsBuf=null;try{u.indirectBuf&&u.indirectBuf.destroy()}catch{}u.indirectBuf=null;try{u.cullUboBuf&&u.cullUboBuf.destroy()}catch{}u.cullUboBuf=null,u.cullUboShadowU32=null,br(u),u.cullBg=null;try{u.meshVbo&&u.meshVbo.destroy()}catch{}try{u.meshIbo&&u.meshIbo.destroy()}catch{}u.pendingMipmaps&&(u.pendingMipmaps.length=0),u.pendingMipTex&&u.pendingMipTex.clear(),u.mipBaseOnlyTex&&u.mipBaseOnlyTex.clear(),u.device&&Gn(u.device)}}function yr(u,b){if(!u||!b||b.length===0)return;let d=!1;for(let Q=0;Q<b.length;Q++){const z=b[Q];!z||!z.tex||(u.pendingMipTex&&u.pendingMipTex.delete(z.tex),u.mipBaseOnlyTex&&u.mipBaseOnlyTex.delete(z.tex),(z.retries||0)>0&&(d=!0))}d&&!u.lost&&!l.stopped&&(yi(!0),oe.requestFrame())}function Xt(u,b){if(!u||u.lost||!b||b.length===0)return;u.pendingMipmaps||(u.pendingMipmaps=[]);let d=!1;for(let Q=b.length-1;Q>=0;Q--){const z=b[Q];if(!z||!z.tex||z.mips<=1)continue;const F=(z.retries||0)+1;F<=3?(z.retries=F,u.pendingMipTex&&u.pendingMipTex.add(z.tex),u.pendingMipmaps.some(_e=>_e.tex===z.tex)||(u.pendingMipmaps.unshift(z),d=!0)):(u.pendingMipTex&&u.pendingMipTex.delete(z.tex),u.mipBaseOnlyTex&&u.mipBaseOnlyTex.add(z.tex),oe.log("invar webgpu mipmap generation dropped after 3 retries"))}d&&$r(u)}function wr(u,b,d,Q=null,z=null){if(!u||u.lost||!d||d.length===0)return!1;let F=!1;for(let _e=0;_e<d.length;_e++){const pe=d[_e];if(!pe||!pe.tex||pe.mips<=1)continue;let ke=null;try{ke=u.getMipPipeline?u.getMipPipeline(pe.format):null}catch(it){oe.log("invar webgpu mipmap pipeline error: "+it),ke=null}if(!ke){Q&&Q.push(pe);continue}try{for(let it=1;it<pe.mips;it++){const Bt=pe.tex.createView({baseMipLevel:it-1,mipLevelCount:1}),Ge=pe.tex.createView({baseMipLevel:it,mipLevelCount:1}),xt=u.device.createBindGroup({layout:u.mipBgl,entries:[{binding:0,resource:Bt},{binding:1,resource:u.linearClamp}]}),Dt=b.beginRenderPass({colorAttachments:[{view:Ge,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});Dt.setPipeline(ke),Dt.setBindGroup(0,xt),Dt.draw(3,1,0,0),Dt.end()}F=!0,z&&z.push(pe)}catch(it){oe.log("invar webgpu mipmap encode error: "+it),Q&&Q.push(pe)}}return F}function $r(u){if(!u||u.lost||u.mipmapFlushScheduled||!u.pendingMipmaps||u.pendingMipmaps.length===0)return;u.mipmapFlushScheduled=!0;const b=u.gen;queueMicrotask(()=>{if(u.mipmapFlushScheduled=!1,u.lost||u.gen!==b||l.deviceGen!==b){u.pendingMipmaps&&(u.pendingMipmaps.length=0),u.pendingMipTex&&u.pendingMipTex.clear();return}if(!u.pendingMipmaps||u.pendingMipmaps.length===0)return;const d=u.pendingMipmaps.splice(0),Q=[],z=[];try{const F=u.device.createCommandEncoder();wr(u,F,d,Q,z)&&(u.queue.submit([F.finish()]),yr(u,z)),Q.length>0&&Xt(u,Q)}catch(F){oe.log("invar webgpu mipmap flush error: "+F),Xt(u,d)}})}function Sr(u,b,d,Q,z="rgba8unorm"){const F=l.wgpuState;if(!(!F||F.lost||!u||Q<=1)){F.pendingMipmaps||(F.pendingMipmaps=[]),F.pendingMipTex&&F.pendingMipTex.add(u),F.mipBaseOnlyTex&&F.mipBaseOnlyTex.delete(u);for(let _e=0;_e<F.pendingMipmaps.length;_e++)if(F.pendingMipmaps[_e].tex===u){F.pendingMipmaps[_e].mips=Q,F.pendingMipmaps[_e].format=z,F.pendingMipmaps[_e].retries=0,$r(F);return}F.pendingMipmaps.push({tex:u,mips:Q,format:z,retries:0}),$r(F)}}function Go(u,b,d){const Q=l.wgpuState;if(!Q||Q.lost||!(u>0&&b>0))return null;const z=Hr(u,b);try{const F=Q.device.createTexture({size:[u,b,1],mipLevelCount:z,format:"rgba8unorm",usage:et|Rt|tt});return Q.queue.writeTexture({texture:F,mipLevel:0},d,{bytesPerRow:u*4,rowsPerImage:b},[u,b,1]),z>1&&Sr(F,u,b,z),yi(!0),{tex:F,view:F.createView(),w:u,h:b,mips:z}}catch{return null}}function Fl(u,b,d,Q,z){const F={texture:d,premultipliedAlpha:!0};if(l.colorGamutRequested&&l.colorGamutRequested())try{return u.queue.copyExternalImageToTexture({source:b},{...F,colorSpace:"display-p3"},[Q,z]),1}catch{}return u.queue.copyExternalImageToTexture({source:b},F,[Q,z]),0}function Ao(u){const b=l.wgpuState;if(!b||b.lost||!u)return null;const d=u.width|0,Q=u.height|0;if(!(d>0&&Q>0))return null;const z=Hr(d,Q);try{const F=b.device.createTexture({size:[d,Q,1],mipLevelCount:z,format:"rgba8unorm",usage:et|Rt|tt}),_e=Fl(b,u,F,d,Q);return z>1&&Sr(F,d,Q,z),yi(!0),{tex:F,view:F.createView(),w:d,h:Q,mips:z,gamutP3:_e}}catch{return null}}function qo(u,b,d,Q,z){try{return Fl(u,d,b.wgpuTex,Q,z)}catch(F){if(!F||F.name!=="TypeError")throw F;const _e=Fo(b,d,Q,z);if(!_e)throw F;return Fl(u,_e,b.wgpuTex,Q,z)}}function Fo(u,b,d,Q){const z=!!(l.colorGamutRequested&&l.colorGamutRequested());if(!u.via2d||u.viaP3!==z||u.via2d.isContextLost?.()){if(typeof OffscreenCanvas>"u"||(u.via2d=new OffscreenCanvas(d,Q).getContext("2d",{colorSpace:z?"display-p3":"srgb"}),!u.via2d))return null;u.viaP3=z}const F=u.via2d.canvas;return F.width!==d&&(F.width=d),F.height!==Q&&(F.height=Q),u.via2d.globalCompositeOperation="copy",u.via2d.drawImage(b,0,0,d,Q),F}function oa(u,b=null,d=!1){const Q=l.wgpuState;if(!Q||Q.lost||!u)return!1;const z=b||u.shown;if(!z||(b||u.videoBinding)&&(z.readyState<2||!z.videoWidth||!z.videoHeight||z.error))return!1;const F=(z.videoWidth||z.displayWidth||z.codedWidth||z.width||0)|0,_e=(z.videoHeight||z.displayHeight||z.codedHeight||z.height||0)|0;if(F>0&&_e>0){if((b||u.videoBinding)&&Math.max(F,_e)>Q.device.limits.maxTextureDimension2D)return!1;if(!u.wgpuTex||u.wgpuW!==F||u.wgpuH!==_e){if(u.wgpuTex)try{u.wgpuTex.destroy()}catch{}u.wgpuTex=Q.device.createTexture({size:[F,_e,1],format:"rgba8unorm",usage:et|Rt|tt}),u.wgpuView=u.wgpuTex.createView(),u.wgpuW=F,u.wgpuH=_e}try{return u.gamutP3=qo(Q,u,z,F,_e),!b&&!d&&yi(!0),!0}catch(pe){if(b)throw pe;return!1}}}const Oo=`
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
`;function Eo(u){if(u.streamLayerPipe)return u.streamLayerPipe;const b=u.device.createShaderModule({label:"invar-stream-layer",code:Oo}),d=typeof GPUShaderStage<"u"?GPUShaderStage.FRAGMENT:2,Q=u.device.createBindGroupLayout({entries:[{binding:0,visibility:d,buffer:{type:"uniform"}},{binding:1,visibility:d,texture:{sampleType:"float"}},{binding:2,visibility:d,sampler:{type:"filtering"}}]}),z=u.device.createRenderPipeline({layout:u.device.createPipelineLayout({bindGroupLayouts:[Q]}),vertex:{module:b,entryPoint:"vs_main"},fragment:{module:b,entryPoint:"fs_main",targets:[{format:u.surfFmt}]},primitive:{topology:"triangle-list"}}),F=u.device.createBuffer({size:16,usage:It|at}),_e=u.device.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"});return u.streamLayerPipe={pipe:z,bgl:Q,ubo:F,sampler:_e,uboF32:new Float32Array(4)},u.streamLayerPipe}function No(u,b,d,Q,z){const F=l.wgpuState;if(!F||F.lost||!u||!u.shown||!b||b.closed||!b.el||b.ctx2d||b.gl2||!(d>0&&Q>0))return!1;const _e=F.device.limits&&F.device.limits.maxTextureDimension2D||8192,pe=Math.min(d|0,_e),ke=Math.min(Q|0,_e);if(u.uploadedGen!==u.shownGen||!u.wgpuTex||!u.wgpuView){if(!oa(u,null,!0))return!1;u.uploadedGen=u.shownGen}const it=z!==void 0?!!z:!!(l.surfaceGamutP3&&l.surfaceGamutP3()),Bt=it?"display-p3":"srgb";try{if(!b.wgpuCtx&&(b.wgpuCtx=b.el.getContext("webgpu"),!b.wgpuCtx))return!1;if(b.el.width!==pe&&(b.el.width=pe),b.el.height!==ke&&(b.el.height=ke),b.wgpuDeviceGen!==F.gen||b.wgpuColorSpace!==Bt){const Lt={device:F.device,format:F.surfFmt,alphaMode:"opaque",usage:tt};it&&(Lt.colorSpace="display-p3");try{b.wgpuCtx.configure(Lt)}catch{delete Lt.colorSpace,b.wgpuCtx.configure(Lt)}b.wgpuDeviceGen=F.gen,b.wgpuColorSpace=Lt.colorSpace||"srgb"}const Ge=Eo(F);(u.slBgView!==u.wgpuView||u.slBgGen!==F.gen)&&(u.slBg=F.device.createBindGroup({layout:Ge.bgl,entries:[{binding:0,resource:{buffer:Ge.ubo}},{binding:1,resource:u.wgpuView},{binding:2,resource:Ge.sampler}]}),u.slBgView=u.wgpuView,u.slBgGen=F.gen);const xt=b.wgpuColorSpace==="display-p3"?1:0,Dt=u.gamutP3?1:0;let qt=xt;Dt&&!xt?qt|=2:!Dt&&xt&&(qt|=4),Ge.uboF32[0]=1/pe,Ge.uboF32[1]=1/ke,Ge.uboF32[2]=qt,Ge.uboF32[3]=0,F.queue.writeBuffer(Ge.ubo,0,Ge.uboF32);const Vt=b.wgpuCtx.getCurrentTexture(),Wt=F.device.createCommandEncoder(),Jt=Wt.beginRenderPass({colorAttachments:[{view:Vt.createView(),loadOp:"clear",clearValue:{r:0,g:0,b:0,a:1},storeOp:"store"}]});return Jt.setViewport(0,0,pe,ke,0,1),Jt.setPipeline(Ge.pipe),Jt.setBindGroup(0,u.slBg),Jt.draw(3,1,0,0),Jt.end(),F.queue.submit([Wt.finish()]),b.info[3]=u.wgpuW,b.info[4]=u.wgpuH,b.drawnGen=u.shownGen,!0}catch(Ge){return oe&&oe.log&&oe.log("invar wgpuDrawStreamLayer error: "+(Ge&&Ge.message?Ge.message:String(Ge))),!1}}function Io(u,b,d){const Q=l.wgpuState;if(!Q||Q.lost||!Q.atlasTex||!d)return!1;const z=d.width|0,F=d.height|0;if(!(z>0&&F>0))return!1;const _e=d.data,pe=new Uint8Array(z*F*4);for(let ke=0;ke<pe.length;ke+=4){const it=_e[ke+3];it===255?(pe[ke]=_e[ke],pe[ke+1]=_e[ke+1],pe[ke+2]=_e[ke+2],pe[ke+3]=255):it>0&&(pe[ke]=(_e[ke]*it+127)/255|0,pe[ke+1]=(_e[ke+1]*it+127)/255|0,pe[ke+2]=(_e[ke+2]*it+127)/255|0,pe[ke+3]=it)}return ca(u,b,z,F,pe)}function ca(u,b,d,Q,z){const F=l.wgpuState;if(!F||F.lost||!F.atlasTex)return!1;const _e=F.atlasSide||l.atlasSide||yl,pe=Math.floor(b/_e);if(u<0||pe<0||pe>=l.atlasPagesN||u+d>_e||b-pe*_e+Q>_e)return!1;try{return F.queue.writeTexture({texture:F.atlasTex,origin:[u,b-pe*_e,pe]},z,{bytesPerRow:d*4,rowsPerImage:Q},[d,Q,1]),!0}catch{return!1}}function Bo(u){const b=l.wgpuState;if(!b||b.lost)return!1;const d=b.atlasSide||l.atlasSide||yl,Q=Math.min(u,l.atlasPagesN),z=b.atlasTex,F=b.device,_e=typeof F.pushErrorScope=="function"&&typeof F.popErrorScope=="function";let pe=!1,ke=null;try{if(_e&&(F.pushErrorScope("validation"),F.pushErrorScope("out-of-memory"),F.pushErrorScope("internal"),pe=!0),ke=F.createTexture({size:[d,d,Math.max(1,u)],format:"rgba8unorm",usage:et|Rt|Nt}),z&&Q>0){const Bt=F.createCommandEncoder();for(let Ge=0;Ge<Q;Ge++)Bt.copyTextureToTexture({texture:z,origin:[0,0,Ge]},{texture:ke,origin:[0,0,Ge]},[d,d,1]);b.queue.submit([Bt.finish()])}const it=ke.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,u)});if(pe){pe=!1;const Bt=b.gen,Ge=Promise.all([F.popErrorScope(),F.popErrorScope(),F.popErrorScope()]);z&&(b.pendingAtlasTexes||(b.pendingAtlasTexes=new Set),b.pendingAtlasTexes.add(z)),b.atlasTex=ke,b.atlasView=it,b.frameBg=null;let xt=!1;const Dt=Number(oe.env("INVAR_WEBGPU_TIMEOUT_MS")),qt=Number.isFinite(Dt)&&Dt>0?Dt:5e3,Vt=Lt=>{l.stopped||b.lost||l.deviceGen!==Bt||l.activeBackendKind!=="webgpu"||ai(0,()=>ei(Lt,!0))};let Wt=setTimeout(()=>{b.frameScopeTimers&&b.frameScopeTimers.delete(Wt),Wt=0,!xt&&(xt=!0,oe.log("invar webgpu atlas resize scope timed out"),Vt("wgpu-atlas-resize-timeout"))},qt);b.frameScopeTimers&&b.frameScopeTimers.add(Wt);const Jt=()=>{if(Wt){const Lt=Wt;Wt=0,b.frameScopeTimers&&b.frameScopeTimers.delete(Lt),clearTimeout(Lt)}};return Ge.then(Lt=>{if(xt||(xt=!0,Jt(),l.stopped||b.lost||l.deviceGen!==Bt||l.activeBackendKind!=="webgpu"))return;const Zt=Lt.find(Boolean);if(Zt){oe.log("invar webgpu atlas resize scope error: "+(Zt.message||Zt)),Vt("wgpu-atlas-resize-error");return}if(z){b.pendingAtlasTexes&&b.pendingAtlasTexes.delete(z);try{z.destroy()}catch{}}},Lt=>{xt||(xt=!0,Jt(),oe.log("invar webgpu atlas resize scope rejected: "+Lt),Vt("wgpu-scope-rejected"))}),!0}if(z)try{z.destroy()}catch{}return b.atlasTex=ke,b.atlasView=it,b.frameBg=null,!0}catch{if(pe&&Promise.all([F.popErrorScope(),F.popErrorScope(),F.popErrorScope()]).catch(()=>{}),ke)try{ke.destroy()}catch{}return!1}}function Vo(u){const b=u&32768?-1:1,d=u>>10&31,Q=u&1023;return d===0?b*Math.pow(2,-14)*(Q/1024):d===31?Q?NaN:b*(1/0):b*Math.pow(2,d-15)*(1+Q/1024)}async function Ol(u,b,d,Q,z,F=null,_e=null){const pe=l.wgpuState;if(!pe||pe.lost||!u||!(b>0&&d>0))return null;const ke=l.deviceGen,Bt=b*(z?8:4),Ge=b*4,xt=Math.ceil(Bt/256)*256,Dt=xt*d,qt=pe.device.createBuffer({size:Dt,usage:co|at});let Vt=null;try{const Wt=pe.device.createCommandEncoder();let Jt=u;if(F&&_e&&pe.blitIntoView&&(Vt=pe.device.createTexture({size:[b,d,1],format:_e,usage:tt|Nt}),pe.blitIntoView(Wt,F,Vt.createView(),_e,b,d,0,0),Jt=Vt),Wt.copyTextureToBuffer({texture:Jt},{buffer:qt,bytesPerRow:xt,rowsPerImage:d},[b,d,1]),pe.queue.submit([Wt.finish()]),await qt.mapAsync(fo),l.deviceGen!==ke||!l.wgpuState||l.wgpuState.lost){try{qt.unmap()}catch{}return null}const Lt=qt.getMappedRange(),Zt=new Uint8Array(Ge*d);if(z){const zi=new Uint16Array(Lt),Vi=xt>>1;for(let Qt=0;Qt<d;Qt++){const xe=Qt*Vi,zt=Qt*Ge;for(let yt=0;yt<Ge;yt++){const Wi=Vo(zi[xe+yt]);Zt[zt+yt]=Wi>0?Wi>=1?255:Math.round(Wi*255):0}}}else{const zi=new Uint8Array(Lt);for(let Vi=0;Vi<d;Vi++){const Qt=Vi*xt,xe=Vi*Ge;if(Q)for(let zt=0;zt<Ge;zt+=4)Zt[xe+zt]=zi[Qt+zt+2],Zt[xe+zt+1]=zi[Qt+zt+1],Zt[xe+zt+2]=zi[Qt+zt],Zt[xe+zt+3]=zi[Qt+zt+3];else Zt.set(zi.subarray(Qt,Qt+Ge),xe)}}return qt.unmap(),{w:b,h:d,px:Zt}}catch{return null}finally{try{Vt&&Vt.destroy()}catch{}try{qt.destroy()}catch{}}}function Wo(u){const{adapter:b,device:d,coreMod:Q,surfFmt:z}=u,F=Q;let _e=null,pe="idle",ke=null,it=null,Bt=null,Ge=null,xt=null,Dt=null,qt=null,Vt=null;const Wt=()=>(Vt||(Vt=d.createShaderModule({label:"invar-blit",code:To})),Vt),Jt=()=>(it||(it=d.createShaderModule({label:"invar-mip",code:Po})),it),Lt=()=>(Bt||(Bt=d.createShaderModule({label:"invar-post",code:wo})),Bt),Zt=()=>(Ge||(Ge=d.createShaderModule({label:"invar-ad",code:ko})),Ge),zi=()=>(xt||(xt=d.createShaderModule({label:"invar-mesh",code:Co})),xt),Vi=()=>(Dt||(Dt=d.createShaderModule({label:"invar-rect",code:Ro})),Dt),Qt=()=>(qt||(qt=d.createShaderModule({label:"invar-glyph",code:Uo})),qt),xe=d.queue,zt=d.limits||{},yt=Math.max(256,zt.minUniformBufferOffsetAlignment||256),Wi=Math.ceil(624/yt)*yt,ua=Wi/4,El=Math.ceil(176/yt)*yt,fa=El/4,Nl=Math.ceil(80/yt)*yt,pa=Nl/4,Il=Math.ceil(96/yt)*yt,da=Il/4,Bl=Math.ceil(16/yt)*yt,ma=Bl/4,va=Math.ceil(80/yt)*yt,$o=va/4,_a=Math.ceil(64/yt)*yt,Xo=_a/4,Vl=Math.min(zt.maxStorageBufferBindingSize||128*1024*1024,zt.maxBufferSize||256*1024*1024),Si=d.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),Wl=d.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:624}},{binding:1,visibility:1,buffer:{type:"read-only-storage"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:3,visibility:2,sampler:{type:"filtering"}},{binding:4,visibility:1,buffer:{type:"read-only-storage"}}]}),Xr=d.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Jr=d.createBindGroupLayout({entries:[{binding:0,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:3,sampler:{type:"filtering"}}]}),Kl=d.createPipelineLayout({bindGroupLayouts:[Wl,Xr,Jr]}),Yl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:176}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),ga=d.createPipelineLayout({bindGroupLayouts:[Yl]}),Hl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,sampler:{type:"filtering"}}]}),xa=d.createPipelineLayout({bindGroupLayouts:[Hl]}),jl=d.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:96}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,sampler:{type:"filtering"}}]}),ba=d.createPipelineLayout({bindGroupLayouts:[jl]}),ha=d.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Jo=d.createPipelineLayout({bindGroupLayouts:[ha]}),$l=new Map,Xl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}}]}),ya=d.createPipelineLayout({bindGroupLayouts:[Xl]}),Jl=new Map,Zl=d.createTexture({size:[1,1,1],format:"rgba8unorm",usage:et|Rt});xe.writeTexture({texture:Zl},new Uint8Array(4),{bytesPerRow:4,rowsPerImage:1},[1,1,1]);const Ur=Zl.createView(),Zo=d.createBindGroup({layout:Xr,entries:[{binding:0,resource:Ur},{binding:1,resource:Si}]}),Qo=d.createBindGroup({layout:Jr,entries:[{binding:0,resource:Ur},{binding:1,resource:Ur},{binding:2,resource:Ur},{binding:3,resource:Si}]}),Ql=Math.max(1,l.atlasPagesN),wa=zt.maxTextureDimension3D|0;let oi=0,Dr=null;if(u.atlasTex&&u.atlasPages===Ql&&u.atlasSide>0)Dr=u.atlasTex,oi=u.atlasSide;else{if(u.atlasTex)try{u.atlasTex.destroy()}catch{}const e=u.atlasSide||l.atlasSideInitial(yl,zt.maxTextureDimension2D|0);oi=e;let i=null;for(;oi>0;)try{Dr=d.createTexture({size:[oi,oi,Ql],format:"rgba8unorm",usage:et|Rt|Nt});break}catch(r){i=r,oi=l.atlasSideFallback(oi,wa)}if(!Dr)throw i||new Error("WebGPU atlas allocation failed");oi!==e&&oe.log("invar webgpu atlas fallback side="+oi+" (initial="+e+" max3d="+wa+")")}l.setAtlasSide(oi);const ec=Dr.createView({dimension:"2d-array",arrayLayerCount:Ql});let Zr=4096*Z*4;Zr>Vl&&(Zr=Math.floor(Vl/(Z*4))*(Z*4));let tc=d.createBuffer({size:Math.max(Z*4*16,Zr),usage:Qi|at});const ic=d.createBuffer({size:16,usage:Qi|at}),Sa=zt.maxBufferSize||256*1024*1024;let es=Math.min(512,Math.max(16,Math.floor(Sa/Wi))),rc=d.createBuffer({size:es*Wi,usage:It|at}),ka=new Float32Array(es*ua),lc=new Int32Array(ka.buffer),ts=256,sc=d.createBuffer({size:ts*El,usage:It|at}),ac=new Float32Array(ts*fa),is=128,nc=d.createBuffer({size:is*Nl,usage:It|at}),oc=new Float32Array(is*pa),rs=128,cc=d.createBuffer({size:rs*Il,usage:It|at}),uc=new Float32Array(rs*da),ls=64,fc=d.createBuffer({size:ls*Bl,usage:It|at}),pc=new Int32Array(ls*ma);const Ca=new WeakMap,t={adapter:b,device:d,queue:xe,surfFmt:z,coreMod:Q,atlasSide:oi,linearClamp:Si,bglFrame:Wl,bglImg:Xr,bglOpt:Jr,pipelineLayout:Kl,bglPost:Yl,postLayout:ga,bglAd:Hl,adLayout:xa,bglMesh:jl,meshLayout:ba,mipBgl:ha,mipPipelines:$l,getMipPipeline:null,bglBlit:Xl,blitLayout:ya,blitPipelines:Jl,blitIntoView:null,standTex:Zl,standView:Ur,standImgBg:Zo,standOptBg:Qo,atlasTex:Dr,atlasView:ec,instBuf:tc,instBufBytes:Zr,maxStorageBytes:Vl,instShadowU32:null,instShadowI32:null,instShadowF32:null,instShadowN:-1,instShadowWin:null,instShadowValid:!1,instShadowF32Ref:null,instShadowF32Gen:-1,uboAlign:yt,uboStride:Wi,uboFloats:ua,uboCapSlots:es,maxUboBufBytes:Sa,uboBuf:rc,uboCpu:ka,uboI32:lc,uboShadowU32:null,uboShadowLen:0,uboShadowWin:null,uboShadowValid:!1,postUboStride:El,postUboFloats:fa,postUboCap:ts,postUboBuf:sc,postUboCpu:ac,adUboStride:Nl,adUboFloats:pa,adUboCap:is,adUboBuf:nc,adUboCpu:oc,meshUboStride:Il,meshUboFloats:da,meshUboCap:rs,meshUboBuf:cc,meshUboCpu:uc,blitUboStride:Bl,blitUboFloats:ma,blitUboCap:ls,blitUboBuf:fc,blitUboI32:pc,blurCsUboStride:va,blurCsUboFloats:$o,blurCsUboCap:0,blurCsUboBuf:null,blurCsUboCpu:null,blurCsUboU32:null,blurCsMod:null,bglBlurCs:null,blurCsLayout:null,blurCsPipes:null,blurCsReady:!1,blurCsCompiling:!1,blurCsFailed:!1,cullDummyIdxBuf:ic,cullUboStride:_a,cullUboFloats:Xo,cullUboCap:0,cullUboBuf:null,cullUboCpu:null,cullUboU32:null,cullUboShadowU32:null,cullUboShadowLen:0,cullUboShadowWin:null,cullUboShadowValid:!1,cullIdxBuf:null,cullIdxCap:0,wgCountsBuf:null,wgOffsetsBuf:null,cullWgCap:0,indirectBuf:null,indirectCap:0,cullCsMod:null,bglCullCs:null,cullCsLayout:null,cullCsPipes:null,cullCsReady:!1,cullCsCompiling:!1,cullCsFailed:!1,cullBg:null,cullRenderPipes:new Map,cullRenderPending:new Set,cullRenderFailed:new Set,meshVbo:null,meshVboBytes:0,meshIbo:null,meshIboBytes:0,frameBg:null,pipelines:new Map,pipeArr:new Array(512),fastPipes:new Map,postPipes:new Map,adPipes:new Map,meshPipes:new Map,pipelinePromises:new Map,pipelineJobs:new Map,pipelineQueue:[],pipelineWaiters:new Set,pipelineInFlight:0,glassAwaited:Oc,glassFailed:new Set,prewarmStarted:!1,prewarmTimer:0,frameScopeTimers:new Set,fullCoreTimer:0,fullCoreCancel:null,pendingMipmaps:[],pendingMipTex:new Set,mipBaseOnlyTex:new Set,mipmapFlushScheduled:!1,cancelPendingMipmap:e=>{if(e&&(t.pendingMipTex&&t.pendingMipTex.delete(e),t.mipBaseOnlyTex&&t.mipBaseOnlyTex.delete(e),!(!t.pendingMipmaps||t.pendingMipmaps.length===0)))for(let i=t.pendingMipmaps.length-1;i>=0;i--)t.pendingMipmaps[i].tex===e&&t.pendingMipmaps.splice(i,1)},lost:!1,gen:l.deviceGen};function ss(e){if(!e)return t.standImgBg;let i=Ca.get(e);return i||(i=d.createBindGroup({layout:Xr,entries:[{binding:0,resource:e},{binding:1,resource:Si}]}),Ca.set(e,i)),i}const dc=new WeakMap,mc=new WeakMap,vc=new WeakMap,_c=new WeakMap,gc=new WeakMap;function Gr(e,i,r){let s=e;for(let m=0;m<i.length-1;m++){let a=s.get(i[m]);a||(a=new WeakMap,s.set(i[m],a)),s=a}const n=i[i.length-1];let c=s.get(n);return c||(c=r(),s.set(n,c)),c}function xc(e,i,r){const s=e||t.standView,n=i||t.standView,c=r||t.standView;return s===t.standView&&n===t.standView&&c===t.standView?t.standOptBg:Gr(dc,[s,n,c],()=>d.createBindGroup({layout:Jr,entries:[{binding:0,resource:s},{binding:1,resource:n},{binding:2,resource:c},{binding:3,resource:Si}]}))}function Qr(){return t.frameBg||(t.frameBg=d.createBindGroup({layout:Wl,entries:[{binding:0,resource:{buffer:t.uboBuf,offset:0,size:624}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:t.atlasView},{binding:3,resource:t.linearClamp},{binding:4,resource:{buffer:t.cullIdxBuf||t.cullDummyIdxBuf}}]})),t.frameBg}function Pa(e){const i=e*Z*4;if(i>t.maxStorageBytes)return!1;if(i<=t.instBufBytes)return!0;let r=t.instBufBytes;for(;r<i;)r=Math.min(t.maxStorageBytes,r*2);if(r<i)return!1;try{t.instBuf.destroy()}catch{}return t.instBufBytes=r,t.instBuf=d.createBuffer({size:r,usage:Qi|at}),t.frameBg=null,t.cullBg=null,gr(t),!0}function as(e){if(e<=t.uboCapSlots)return!0;if(e*t.uboStride>t.maxUboBufBytes)return!1;let r=t.uboCapSlots;for(;r<e;)r*=2;if(r*t.uboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.uboStride)),r<e)return!1;try{t.uboBuf.destroy()}catch{}t.uboCapSlots=r,t.uboBuf=d.createBuffer({size:r*t.uboStride,usage:It|at});const s=new Float32Array(r*t.uboFloats);return s.set(t.uboCpu),t.uboCpu=s,t.uboI32=new Int32Array(s.buffer),t.frameBg=null,xr(t),!0}const el=76007|1<<20|1<<21;function bc(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]===0&&e[i+25]===0&&e[i+26]===0&&e[i+27]===0)return!0;const s=e[i+5],n=s===0||s===16;if(!n&&s!==1&&s!==11||e[i+20]!==0||e[i+23]!==0||s===0&&e[i+22]!==0||e[i+32]!==0||e[i+35]!==0||!(r>=.25&&r<=16))return!1;const c=e[i],m=e[i+1],a=e[i+2],o=e[i+3],f=e[i+60],v=e[i+61],p=e[i+62],S=e[i+63];if(!(a>0&&o>0&&f<p&&v<S&&c>=-32768&&m>=-32768&&c+a<=32768&&m+o<=32768&&f>=-32768&&v>=-32768&&p<=32768&&S<=32768))return!1;const w=(n?1:0)+.5/r+.125,y=c-f-w,K=m-v-w,L=p-(c+a)-w,Y=S-(m+o)-w,q=1+2/r;for(let R=0;R<4;R++){const _=e[i+24+R];if(_===0)continue;const g=1.25*_;if(!(g>0&&g<=32768&&e[i+28+R]===1))return!1;const h=R===0||R===3?y:L,M=R<2?K:Y;if(h>g||M>g)continue;const x=Math.max(g-h,0),T=Math.max(g-M,0);if(!(g>q&&x*x+T*T<(g-q)*(g-q)))return!1}return!0}function hc(e,i){if(!l.fastRectOn)return!1;const r=i*Z;return Math.round(e[r+5])===0&&e[r+6]<=0&&e[r+20]===0&&e[r+21]===0&&e[r+22]===0&&e[r+23]===0&&e[r+24]<=0&&e[r+25]<=0&&e[r+26]<=0&&e[r+27]<=0&&e[r+32]===0&&e[r+4]>=0&&e[r+36]===0&&e[r+37]===0&&e[r+38]===0&&e[r+39]===0&&e[r+44]===0&&e[r+45]===0&&e[r+46]===0&&e[r+47]===0&&e[r+53]===0&&e[r+55]===0&&e[r+57]===0&&e[r+59]===0}function Ta(e,i,r,s,n,c,m){if(!(r>0&&s>0))return!1;const a=i*Z;return Math.round(e[a+5])===0&&e[a+2]>0&&e[a+3]>0&&e[a+4]===0&&e[a+6]<=0&&e[a+20]===0&&e[a+21]===0&&e[a+22]===0&&e[a+23]===0&&e[a+24]<=0&&e[a+25]<=0&&e[a+26]<=0&&e[a+27]<=0&&e[a+32]===0&&e[a+36]===0&&e[a+37]===0&&e[a+38]===0&&e[a+39]===0&&e[a+44]===0&&e[a+45]===0&&e[a+46]===0&&e[a+47]===0&&e[a+53]===0&&e[a+55]===0&&e[a+57]===0&&e[a+59]===0&&e[a]<=0&&e[a+1]<=0&&e[a]+e[a+2]>=r&&e[a+1]+e[a+3]>=s&&e[a+16]<=0&&e[a+17]<=0&&e[a+18]>=r&&e[a+19]>=s&&Math.abs(e[a+11]-1)<=1e-6&&Math.abs(e[a+8]-n)<=1e-6&&Math.abs(e[a+9]-c)<=1e-6&&Math.abs(e[a+10]-m)<=1e-6}function ns(e,i,r,s,n,c,m,a,o){let f=c,v=m,p=a,S=0,w=!1;if(i>0&&o===1&&l.fastRectOn&&r<=4096&&s<=4096&&Number.isInteger(n)&&n>=1&&n<=4&&e[0]===0&&e[1]===0&&e[2]*n===r&&e[3]*n===s&&e[11]===1&&(e[8]===0||e[8]===1)&&(e[9]===0||e[9]===1)&&(e[10]===0||e[10]===1)&&Ta(e,0,r/n,s/n,e[8],e[9],e[10]))for(f=e[8],v=e[9],p=e[10],w=!0,S=1;S<i&&hc(e,S);){const y=S*Z;if(e[y+8]!==f||e[y+9]!==v||e[y+10]!==p||e[y+11]!==1)break;S++}else if(o>=1&&n>0){const y=r/n,K=s/n;for(;S<i&&Ta(e,S,y,K,c,m,a);)S++}return{clearR:f,clearG:v,clearB:p,start:S,usedOpaqueFillClear:w}}function La(e,i,r,s=!1){const n=Math.min(r-1,i+(s?vo:mo)+1);for(let c=i+1;c<=n;c++){const m=c*Z,a=Math.round(e[m+5]);if(a===15){if(s){for(let f=40;f<60;f++)if(e[m+f]!==0)return-1}return c}if(!(a===0||a===2||s&&(a===1||a===3||a===11||a===16))||e[m+20]!==0)return-1}return-1}function yc(e,i,r,s,n){const c=e.blPyCache,m=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;if(!c||c.gamutP3!==m||c.tw!==r||c.th!==s||c.sc!==n||c.sigma!==i.sigma||c.w!==i.w||c.h!==i.h||c.blPyW!==e.blPyW||c.blPyH!==e.blPyH||!e.blPy?.[c.k]?.view||c.k!==kl(i.sigma*n,3,!1).k||c.bits.length!==i.bits.length)return!1;if(c.px0===i.px0&&c.py0===i.py0&&c.pb0===i.pb0){for(let v=0;v<c.bits.length;v++)if(c.bits[v]!==i.bits[v])return!1;return!t.lost}if(oe.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const a=i.px0-c.px0,o=i.py0-c.py0;return i.pb0-c.pb0!==-o?!1:In(c.bits,i.bits,a,o,n)&&!t.lost}function os(){l.stripsOn=oe.env("INVAR_STRIPS")!=="0",l.fastRectOn=oe.env("INVAR_FAST_RECT")!=="0"}function tl(){return oe.env("INVAR_STRIPS")==="pieces"?0:_o}function Ki(e,i,r,s){return e[i+11]===0&&e[i+6]>0?!0:e[i+11]>0&&e[i+6]<=0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&(e[i+36]!==0||e[i+37]!==0||e[i+38]!==0||e[i+39]!==0)&&e[i+2]>0&&e[i+3]>0?e[i+2]*e[i+3]*r*r>=(s>la?s:la):!1}function il(e,i,r,s,n,c,m,a){if(!l.stripsOn)return!1;const o=i*Z;if((e[o+20]|0)!==0)return!1;const f=Math.round(e[o+5]);if(f!==2&&!(f===0&&Ki(e,o,s,m))||f===0&&e[o+11]>0&&e[o+6]<=0&&!a)return!1;if(l.f32===e)return Mr(i,r,s,0,0,n,c,bi,m)>=0;const p=l.f32;try{return l.f32=e,Mr(i,r,s,0,0,n,c,bi,m)>=0}finally{l.f32=p}}function cs(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]<=0&&e[i+25]<=0&&e[i+26]<=0&&e[i+27]<=0)return!0;if(!(r>0&&bc(e,i,r)))return!1;const s=Math.round(e[i+5]),n=(s===0||s===16?1:0)+1/r+.25,c=e[i],m=e[i+1],a=e[i+2],o=e[i+3];return c-n>=e[i+60]&&m-n>=e[i+61]&&c+a+n<=e[i+62]&&m+o+n<=e[i+63]}function Ar(e,i,r){return l.fastRectOn?Math.round(e[i+5])===0&&e[i+6]<=0&&e[i+20]===0&&e[i+21]===0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&cs(e,i,r):!1}function qr(e,i,r){return Math.round(e[i+5])===1&&(e[i+20]|0)===0&&e[i+4]<=.5&&e[i+6]===0&&e[i+23]>=0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&cs(e,i,r)}function za(e,i,r){return r===2&&e[i+20]<=-2.5}function Yi(e,i,r){return!!(!Dl.has(r)||za(e,i,r)||e[i+23]<0||r===11&&e[i+23]!==0)}function Mi(e,i,r){return!(r!==0&&r!==1&&r!==3&&r!==11&&r!==16||e[i+23]<0||Yi(e,i,r))}function wc(e,i,r,s,n,c,m,a,o,f){const v=r*Z;if(e[v+5]!==i[v+5])return!1;const p=Math.round(e[v+5]);if(e[v+20]!==i[v+20])return!1;const S=Pt(e,v)|0,w=e[v+23]<0,y=i[v+23]<0;return!(w!==y||y&&(p===7||p===2)&&e[v+6]!==0!=(i[v+6]!==0)||Yi(e,v,p)!==Yi(i,v,p)||Mi(e,v,p)!==Mi(i,v,p)||Kt(e,v,p,n)!==Kt(i,v,p,n)||p===0&&(a.fastRectReady&&Ar(e,v,n)!==Ar(i,v,n)||a.fastRectReady&&e[v+11]===0!=(i[v+11]===0))||S===0&&l.stripsOn&&(p===0||p===2)&&il(e,r,s,n,c,m,o,a.flatReady)!==il(i,r,s,n,c,m,o,f)||p===1&&a.fastGlyphReady&&qr(e,v,n)!==qr(i,v,n))}function us(e,i,r){let s=0;const n=r-3;for(;s<n&&e[s]===i[s]&&e[s+1]===i[s+1]&&e[s+2]===i[s+2]&&e[s+3]===i[s+3];)s+=4;for(;s<r&&e[s]===i[s];)s++;if(s>=r)return{first:r,last:-1};let c=r-1;for(;c>s+3&&e[c]===i[c]&&e[c-1]===i[c-1]&&e[c-2]===i[c-2]&&e[c-3]===i[c-3];)c-=4;for(;c>s&&e[c]===i[c];)c--;return{first:s,last:c}}function kr(e,i,r=null){if(!e||!e.wgpuView)return null;const s=e.wgpuTex;return s&&(t.pendingMipTex.size>0&&t.pendingMipTex.has(s)&&!(r&&r.has(s))||t.mipBaseOnlyTex.size>0&&t.mipBaseOnlyTex.has(s))?(e.wgpuView0||(e.wgpuView0=s.createView({baseMipLevel:0,mipLevelCount:1})),{view:e.wgpuView0,mips:1}):{view:e.wgpuView,mips:i}}function Ma(e,i=null){const r=e&&e.adTex?e.adTex[e.adCur].view:t.standView,s=e&&e.veilTex?e.veilTex[e.veilCur].view:t.standView,n=i||t.standView;return xc(n,r,s)}function fs(e,i,r,s,n,c,m,a,o){o===void 0&&(o=tl());const f=i*Z,v=Pt(e,f)|0,p=Math.round(e[f+5]),S=n?n[i]:0;if(v===0&&Mi(e,f,p)){const Y=!!(c&&p===0&&Ar(e,f,s)),q=!!(m&&p===1&&qr(e,f,s));let R=!Y&&!q&&Kt(e,f,p,s),_=p===0&&Ki(e,f,s,o)?1:0,g=i+1;for(;g<r&&(Pt(e,g*Z)|0)===0;){const P=g*Z,A=Math.round(e[P+5]);if(A!==p||n&&n[g]!==S||p===0&&c&&Ar(e,P,s)!==Y||p===1&&m&&qr(e,P,s)!==q||!Mi(e,P,A))break;R&&!Kt(e,P,A,s)&&(R=!1),A===0&&Ki(e,P,s,o)&&_++,g++}const M=g<r&&(Pt(e,g*Z)|0)===0&&(!n||n[g]===S)&&Mi(e,g*Z,Math.round(e[g*Z+5]))&&!((Y||q)&&g-i>=aa);if(!M||!a)return{start:i,end:g,pipeKind:p,fastTag:Y?"rect":q?"glyph":"",runCore:!1,multi:!1,wantMulti:M,allShort:R,bandableCount:_};(Y||q)&&(R=!0);let x=g,T=-1,k=-1;for(;x<r&&(Pt(e,x*Z)|0)===0;){const P=x*Z,A=Math.round(e[P+5]);if(n&&n[x]!==S||!Mi(e,P,A))break;const U=A===0&&c&&Ar(e,P,s)?0:A===1&&m&&qr(e,P,s)?1:-1;if(U>=0){if(U!==T&&(T=U,k=x),x-k+1>=aa){x=k;break}}else T=-1,k=-1;R&&!Kt(e,P,A,s)&&(R=!1),A===0&&Ki(e,P,s,o)&&_++,x++}return x===g?{start:i,end:g,pipeKind:p,fastTag:Y?"rect":q?"glyph":"",runCore:!1,multi:!1,wantMulti:!1,allShort:R,bandableCount:_}:{start:i,end:x,pipeKind:-1,fastTag:"",runCore:!1,multi:!0,wantMulti:!0,allShort:R,bandableCount:_}}const w=Yi(e,f,p);let y=p!==9&&Kt(e,f,p,s),K=v===0&&(p===2||p===0&&Ki(e,f,s,o))?1:0,L=i+1;for(;L<r&&(Pt(e,L*Z)|0)===v;){const Y=L*Z,q=Math.round(e[Y+5]);if(q===8||q===14||q===15||q!==p||Yi(e,Y,q)!==w||n&&n[L]!==S)break;y&&!Kt(e,Y,q,s)&&(y=!1),v===0&&(q===2||q===0&&Ki(e,Y,s,o))&&K++,L++}return{start:i,end:L,pipeKind:p,fastTag:"",runCore:w,multi:!1,wantMulti:!1,allShort:y,bandableCount:K}}function ps(e,i){pe="failed",i&&oe.log(i),queueMicrotask(()=>{!t.lost&&!l.stopped&&t.gen===e&&l.deviceGen===e&&l.activeBackendKind==="webgpu"&&(Bi(t),ai(0,()=>ei("wgpu-shader-compile-error",!0)))})}function Ra(){if(pe==="failed"||t.lost||l.stopped)return{mod:null,validPromise:Promise.resolve(null)};const e=t.gen;if(!_e)try{_e=d.createShaderModule({label:"invar-core-full",code:Mo})}catch(i){return ps(e,"invar webgpu invar-core-full compile error: "+i),{mod:null,validPromise:Promise.resolve(null)}}if(!ke){const i=_e;pe="validating",ke=(async()=>{try{if(i&&typeof i.getCompilationInfo=="function"){const r=await Promise.race([i.getCompilationInfo(),new Promise((s,n)=>{t.fullCoreCancel=()=>s({__cancelled:!0});const c=()=>{if(kc()){t.fullCoreTimer=setTimeout(c,sl());return}t.fullCoreTimer=0,t.fullCoreCancel=null,n(new Error("invar-core-full compile timeout"))};t.fullCoreTimer=setTimeout(c,sl())})]).finally(()=>{t.fullCoreTimer&&(clearTimeout(t.fullCoreTimer),t.fullCoreTimer=0),t.fullCoreCancel=null});if(r&&r.__cancelled)return pe="failed",null;if(r&&Array.isArray(r.messages)&&r.messages.some(s=>s&&s.type==="error")){const s=r.messages.filter(n=>n&&n.type==="error").map(n=>`${n.lineNum}:${n.linePos} ${n.message}`).join("; ");return ps(e,"invar webgpu invar-core-full compile error: "+s),null}}return t.lost||l.stopped||t.gen!==e||l.deviceGen!==e?(pe="failed",null):(pe="validated",i)}catch(r){return ps(e,"invar webgpu invar-core-full compile error: "+r),null}})()}return{mod:_e,validPromise:ke}}function Sc(){return pe==="validated"&&_e?Promise.resolve(_e):Ra().validPromise}function kc(){if(t.fullCoreSync)return!1;let e=!1;for(const i of t.pipelineJobs.values())if(i.useCore){if(!i.late)return!1;e=!0}return e}function Cc(){return t.fullCoreSync=!0,Ra().mod}function ds(e,i){const r=e==="glyph"?Qt():Vi();return{layout:Kl,vertex:{module:r,entryPoint:e==="glyph"?"vs_glyph":"vs_rect"},fragment:{module:r,entryPoint:e==="flat"?"fs_flat":e==="rect"?"fs_rect":"fs_glyph",targets:[{format:i,blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function rl(e,i,r,s,n=!1){const c=e===-1?31:e;if(c<0||c>31)return-1;const m=i===z?0:i==="rgba8unorm"?4:-1;return m<0?-1:(n?256:0)|c<<3|m|(r==="destout"?2:0)|(s?1:0)}function Kt(e,i,r,s=0){return!((el&1<<r)===0||za(e,i,r)||e[i+32]!==0||!cs(e,i,s)||e[i+53]!==0||e[i+55]!==0||e[i+57]!==0||e[i+59]!==0||(r===0||r===5)&&(e[i+21]!==0||e[i+22]!==0||e[i+23]!==0))}function ll(e,i,r,s=!1,n=null){const c=n||F;return{layout:Kl,vertex:{module:c,entryPoint:"vs_main"},fragment:{module:c,entryPoint:"fs_main",constants:s?{ONE_KIND:e,SHORT_CLIP:!0}:{ONE_KIND:e},targets:[{format:i,blend:r==="destout"?{color:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"}}:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function sl(){const e=Number(oe.env("INVAR_WEBGPU_TIMEOUT_MS"));return Number.isFinite(e)&&e>0?e:5e3}function al(e){if(e.timer||e.finished||t.lost||l.stopped)return;const i=t.gen;e.timer=setTimeout(()=>{if(e.timer=0,!(e.finished||t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)){if(e.late){e.overdue=!0,e.inFlight&&(e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),oe.log("invar webgpu glass pipeline overdue ("+e.key+"): drawn without it"),er();return}if(e.timedOut=!0,e.finished=!0,e.inFlight)e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1);else{const r=t.pipelineQueue.indexOf(e);r>=0&&t.pipelineQueue.splice(r,1)}l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.pipelinePromises.delete(e.key),e.settle(null),e.urgent?(Bi(t),!t.lost&&!l.stopped&&t.gen===i&&l.deviceGen===i&&l.activeBackendKind==="webgpu"&&ai(0,()=>ei("wgpu-pipeline-timeout:"+e.key,!0))):er()}},sl())}function er(){if(t.lost||l.stopped||t.gen!==l.deviceGen){Bi(t);return}for(;t.pipelineInFlight<na&&t.pipelineQueue.length>0;){const e=l.wgpuFramePipelinesPending>0?t.pipelineQueue.findIndex(n=>!n.late):0;if(e<0)break;const i=t.pipelineQueue.splice(e,1)[0];if(i.finished)continue;if(t.lost||l.stopped||t.gen!==l.deviceGen){i.timer&&(clearTimeout(i.timer),i.timer=0),i.finished=!0,i.settle(null),Bi(t);return}i.inFlight=!0,t.pipelineInFlight++,i.late&&al(i);const r=t.gen;let s;try{if(i.fastTag){const n=ds(i.fastTag,i.format);s=typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(n):Promise.resolve(d.createRenderPipeline(n))}else if(i.useCore&&pe!=="validated")s=Sc().then(n=>{if(!n||i.finished||i.timedOut||t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return null;const c=ll(i.kind,i.format,i.blendMode,i.shortClip,n);return typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(c):d.createRenderPipeline(c)});else{const n=i.useCore?_e:F,c=ll(i.kind,i.format,i.blendMode,i.shortClip,n);s=typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(c):Promise.resolve(d.createRenderPipeline(c))}}catch(n){s=Promise.reject(n)}s.then(n=>{if(i.finished||i.timedOut)return;i.finished=!0;const c=i.inFlight;if(i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),c&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.lost||l.stopped||t.gen!==r||l.deviceGen!==r){i.settle(null),Bi(t);return}if(!n){t.pipelinePromises.delete(i.key),i.settle(null),i.urgent?(Bi(t),ai(0,()=>ei("wgpu-pipeline-null:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),er());return}i.fastTag?t.fastPipes.set(i.fastTag+":"+i.format,n):(t.pipelines.set(i.key,n),i.idx>=0&&(t.pipeArr[i.idx]=n)),t.pipelinePromises.delete(i.key),i.settle(n),er(),l.wgpuFramePipelinesPending===0&&oe.requestFrame()},n=>{if(i.finished||i.timedOut)return;i.finished=!0;const c=i.inFlight;i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),c&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.pipelinePromises.delete(i.key),oe.log("invar webgpu pipeline error ("+i.key+"): "+n),i.settle(null),i.urgent?(Bi(t),!t.lost&&!l.stopped&&t.gen===r&&l.deviceGen===r&&l.activeBackendKind==="webgpu"&&ai(0,()=>ei("wgpu-pipeline-error:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),er())})}}function Je(e,i,r,s=!1,n=!1,c=!1,m=!1){hr(e)||(c=!0);const a=rl(e,i,r,n,c);if(a>=0){const S=t.pipeArr[a];if(S)return Promise.resolve(S)}const o=`${e}:${i}:${r}:${n?1:0}:${c?1:0}`,f=t.pipelines.get(o);if(f)return a>=0&&(t.pipeArr[a]=f),Promise.resolve(f);if(t.lost||l.stopped)return Promise.resolve(null);const v=t.pipelinePromises.get(o);if(v){if(s){const S=t.pipelineJobs.get(o);S&&!S.finished&&(S.urgent||(S.late=S.overdue=!1,S.urgent=!0,l.wgpuFramePipelinesPending++),al(S));const w=t.pipelineQueue.findIndex(y=>y.key===o);if(w>0){const[y]=t.pipelineQueue.splice(w,1);t.pipelineQueue.unshift(y)}}return v}l.wgpuPipelinesPending++,s&&l.wgpuFramePipelinesPending++;const p=new Promise(S=>{let w=!1;const y=L=>{w||(w=!0,t.pipelineWaiters.delete(y),S(L))};t.pipelineWaiters.add(y);const K={key:o,idx:a,kind:e,format:i,blendMode:r,shortClip:n,useCore:c,urgent:s,late:m,resolve:y,settle:y,timer:0,inFlight:!1,finished:!1,timedOut:!1,overdue:!1};t.pipelineJobs.set(o,K),m||al(K),s||m?t.pipelineQueue.unshift(K):t.pipelineQueue.push(K),er()});return t.pipelinePromises.set(o,p),p}function V0(e,i,r,s=!1,n=!1){hr(e)||(n=!0);const c=rl(e,i,r,s,n);if(c>=0){const o=t.pipeArr[c];if(o)return o}const m=`${e}:${i}:${r}:${s?1:0}:${n?1:0}`,a=t.pipelines.get(m);return a?(c>=0&&(t.pipeArr[c]=a),a):(Je(e,i,r,!0,s,n),null)}function Ri(e,i){const r=e+":"+i,s=t.fastPipes.get(r);if(s)return Promise.resolve(s);if(t.lost||l.stopped)return Promise.resolve(null);const n="fast:"+r,c=t.pipelinePromises.get(n);if(c)return c;l.wgpuPipelinesPending++;const m=new Promise(a=>{let o=!1;const f=p=>{o||(o=!0,t.pipelineWaiters.delete(f),a(p))};t.pipelineWaiters.add(f);const v={key:n,idx:-1,kind:-1,fastTag:e,format:i,blendMode:"premul",shortClip:!1,urgent:!1,resolve:f,settle:f,timer:0,inFlight:!1,finished:!1,timedOut:!1};t.pipelineJobs.set(n,v),al(v),t.pipelineQueue.push(v),er()});return t.pipelinePromises.set(n,m),m}function Ui(e,i,r=!1){const s=e+":"+i,n=t.fastPipes.get(s);if(n)return n;if(r)try{const c=d.createRenderPipeline(ds(e,i));return t.fastPipes.set(s,c),c}catch{return null}return l.firstFrameSubmitted&&Ri(e,i),null}function Ut(e,i,r,s=!1,n=!1){hr(e)||(n=!0);const c=rl(e,i,r,s,n);if(c>=0&&t.pipeArr[c])return!0;const m=`${e}:${i}:${r}:${s?1:0}:${n?1:0}`,a=t.pipelines.get(m);return a?(c>=0&&(t.pipeArr[c]=a),!0):!1}function ms(){if(t.prewarmStarted||t.lost||l.stopped||t.gen!==l.deviceGen)return;t.prewarmStarted=!0;const e=t.gen,i=[()=>Ri("rect",z),()=>Ri("flat",z),()=>Ri("glyph",z),()=>Je(-1,z,"premul",!1,!1,!1),()=>Je(-1,z,"premul",!1,!0,!1)];for(const n of Ul)i.push(()=>Je(n,z,"premul",!1,!1,!1));for(const n of[0,1,2,11,16])i.push(()=>Je(n,z,"premul",!1,!0,!1));if(z!=="rgba8unorm"){i.push(()=>Je(-1,"rgba8unorm","premul",!1,!1,!1));for(const n of Ul)i.push(()=>Je(n,"rgba8unorm","premul",!1,!1,!1))}let r=0;const s=()=>{if(t.prewarmTimer=0,t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")return;let n=0;for(;r<i.length&&n<2&&t.pipelineQueue.length<na;)i[r++](),n++;r<i.length&&(t.prewarmTimer=setTimeout(s,32))};t.prewarmTimer=setTimeout(s,120)}async function Pc({requireKind0:e=!1,minimal:i=!1}={}){const r=[];if(i&&!e){r.push(Ri("rect",z)),r.push(Ri("glyph",z));for(const c of ho)r.push(Je(c,z,"premul",!1,!1,!1))}else{r.push(Ri("rect",z)),r.push(Ri("flat",z)),r.push(Ri("glyph",z));const c=z==="rgba8unorm"?["rgba8unorm"]:[z,"rgba8unorm"];for(const m of c){r.push(Je(-1,m,"premul",!1,!1,!1)),m===z&&r.push(Je(-1,m,"premul",!1,!0,!1));for(const a of bo){const o=e&&m===z&&a===0,f=!Dl.has(a);r.push(Je(a,m,a===9?"destout":"premul",o,!1,f)),!f&&(a===0||a===11)&&r.push(Je(a,m,"premul",!1,!1,!0)),m===z&&(a===0||a===1||a===2||a===7||a===11||a===16)&&r.push(Je(a,m,"premul",!1,!0,f))}}}const s=t.gen;qi&&r.push(qi);const n=d.lost&&typeof d.lost.then=="function"?d.lost.then(()=>"lost"):new Promise(()=>{});await Promise.race([Promise.all(r).then(()=>"done"),n]),e&&!l.stopped&&!t.lost&&l.deviceGen===s&&l.activeBackendKind==="webgpu"&&(t.pipelines.has("0:"+z+":premul:0:0")||ai(0,()=>ei("wgpu-pipeline-error:0:"+z,!0)))}function Tc(e,i,r,s){const n=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(!(i>0&&r>0)||i>n||r>n)return!1;if(!e.cv||e.cv.w!==i||e.cv.h!==r){if(e.cv&&e.cv.tex)try{e.cv.tex.destroy()}catch{}if(e.cv2&&e.cv2.tex){try{e.cv2.tex.destroy()}catch{}e.cv2=null}const c=d.createTexture({size:[i,r,1],format:z,usage:tt|et});e.cv={tex:c,view:c.createView(),w:i,h:r},e.cvOk=!1}if(s&&(!e.cv2||e.cv2.w!==i||e.cv2.h!==r)){if(e.cv2&&e.cv2.tex)try{e.cv2.tex.destroy()}catch{}const c=d.createTexture({size:[i,r,1],format:z,usage:tt|et});e.cv2={tex:c,view:c.createView(),w:i,h:r}}return!0}function nl(e){if(e<=t.blitUboCap)return 1;if(e*t.blitUboStride>t.maxUboBufBytes)return 0;let r=t.blitUboCap;for(;r<e;)r*=2;if(r*t.blitUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blitUboStride)),r<e)return 0;try{t.blitUboBuf.destroy()}catch{}t.blitUboCap=r,t.blitUboBuf=d.createBuffer({size:r*t.blitUboStride,usage:It|at});const s=new Int32Array(r*t.blitUboFloats);return s.set(t.blitUboI32),t.blitUboI32=s,2}function vs(e){let i=Jl.get(e);if(!i){const r=Wt();i=Or("blit:"+e,{layout:ya,vertex:{module:r,entryPoint:"vs_blit"},fragment:{module:r,entryPoint:"fs_blit",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),Jl.set(e,i)}return i}function _s(e){return Gr(_c,[t.blitUboBuf,e],()=>d.createBindGroup({layout:Xl,entries:[{binding:0,resource:{buffer:t.blitUboBuf,offset:0,size:16}},{binding:1,resource:e}]}))}function ol(e,i,r,s,n,c,m,a,o,f=null){const v=i.blitCursor++,p=nl(i.blitCursor);if(p===0)return-1;p===2&&(i.grew=!0);const S=v*t.blitUboFloats;t.blitUboI32[S+0]=a|0,t.blitUboI32[S+1]=o|0,t.blitUboI32[S+2]=0,t.blitUboI32[S+3]=0;const w=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return w.setViewport(0,0,c,m,0,1),f?w.setScissorRect(f[0],f[1],f[2],f[3]):w.setScissorRect(0,0,c,m),w.setPipeline(vs(n)),w.setBindGroup(0,_s(r),[v*t.blitUboStride]),w.draw(3,1,0,0),w.end(),1}t.blitIntoView=(e,i,r,s,n,c,m,a)=>{t.blitUboI32[0]=m|0,t.blitUboI32[1]=a|0,t.blitUboI32[2]=0,t.blitUboI32[3]=0,xe.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,4));const o=e.beginRenderPass({colorAttachments:[{view:r,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});o.setViewport(0,0,n,c,0,1),o.setScissorRect(0,0,n,c),o.setPipeline(vs(s)),o.setBindGroup(0,_s(i),[0]),o.draw(3,1,0,0),o.end()};function Fr(e,i,r,s,n,c,m,a){let o=!0;for(;o&&s>i&&n>r;){o=!1;for(let f=0;f<a.length&&s>i&&n>r;f++){const v=a[f];v[0]<=i&&v[2]>=s&&(v[1]<=r&&v[3]>r&&(r=v[3],o=!0),v[3]>=n&&v[1]<n&&(n=v[1],o=!0)),n>r&&v[1]<=r&&v[3]>=n&&(v[0]<=i&&v[2]>i&&(i=v[2],o=!0),v[2]>=s&&v[0]<s&&(s=v[0],o=!0))}}s>i&&n>r&&e.push([i,r,s-i,n-r,c,m])}function Lc(e,i,r,s,n,c,m,a){if(!(n>0&&c>0)||ia())return!1;const{bx0:o,bx1:f,dx:v}=a,p=c-a.by1Gl,S=c-a.by0Gl,w=-a.dy,y=f-o,K=S-p;if(y<=0||K<=0||Math.abs(v)>=y||Math.abs(w)>=K)return!1;const L=[];for(let T=0;T<m.length;T++){const k=m[T],P=Math.max(0,k[0]),A=Math.max(0,k[1]),U=Math.min(n,k[0]+k[2]),$=Math.min(c,k[1]+k[3]);U>P&&$>A&&L.push([P,A,U,$])}const Y=[];p>0&&Fr(Y,0,0,n,p,0,0,L),S<c&&Fr(Y,0,S,n,c,0,0,L),o>0&&Fr(Y,0,p,o,S,0,0,L),f<n&&Fr(Y,f,p,n,S,0,0,L);const q=Math.max(o,o+v),R=Math.min(f,f+v),_=Math.max(p,p+w),g=Math.min(S,S+w);if(R>q&&g>_&&Fr(Y,q,_,R,g,-v,-w,L),Y.length===0)return!0;const h=nl(i.blitCursor+Y.length);if(h===0)return!1;h===2&&(i.grew=!0);const M=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});M.setViewport(0,0,n,c,0,1),M.setPipeline(vs(z));const x=_s(r);for(let T=0;T<Y.length;T++){const k=Y[T],P=i.blitCursor++,A=P*t.blitUboFloats;t.blitUboI32[A+0]=k[4]|0,t.blitUboI32[A+1]=k[5]|0,t.blitUboI32[A+2]=0,t.blitUboI32[A+3]=0,M.setScissorRect(k[0],k[1],k[2],k[3]),M.setBindGroup(0,x,[P*t.blitUboStride]),M.draw(3,1,0,0)}return M.end(),!0}function gs(e){if(e<=t.postUboCap)return 1;if(e*t.postUboStride>t.maxUboBufBytes)return 0;let r=t.postUboCap;for(;r<e;)r*=2;if(r*t.postUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.postUboStride)),r<e)return 0;try{t.postUboBuf.destroy()}catch{}t.postUboCap=r,t.postUboBuf=d.createBuffer({size:r*t.postUboStride,usage:It|at});const s=new Float32Array(r*t.postUboFloats);return s.set(t.postUboCpu),t.postUboCpu=s,2}function xs(e){if(e<=t.blurCsUboCap&&t.blurCsUboBuf)return 1;if(e*t.blurCsUboStride>t.maxUboBufBytes)return 0;let r=Math.max(64,t.blurCsUboCap||64);for(;r<e;)r*=2;if(r*t.blurCsUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blurCsUboStride)),r<e)return 0;const s=!!t.blurCsUboBuf;try{t.blurCsUboBuf&&t.blurCsUboBuf.destroy()}catch{}t.blurCsUboCap=r,t.blurCsUboBuf=d.createBuffer({size:r*t.blurCsUboStride,usage:It|at});const n=new Float32Array(r*t.blurCsUboFloats);return t.blurCsUboCpu&&n.set(t.blurCsUboCpu),t.blurCsUboCpu=n,t.blurCsUboU32=new Uint32Array(n.buffer),s?2:1}function zc(){if(t.blurCsFailed||t.lost||l.stopped)return!1;if(t.bglBlurCs&&t.blurCsLayout&&t.blurCsMod)return!0;if(typeof d.createComputePipelineAsync!="function")return t.blurCsFailed=!0,!1;const e=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",i=t.gen;e&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglBlurCs=d.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:r,sampler:{type:"filtering"}},{binding:4,visibility:r,storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}]}),t.blurCsLayout=d.createPipelineLayout({bindGroupLayouts:[t.bglBlurCs]}),t.blurCsMod=d.createShaderModule({label:"invar-blur-cs",code:So})}catch(r){return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),t.blurCsFailed=!0,t.blurCsReady=!1,oe.log("invar webgpu blur compute setup failed (staying on render pass): "+r),!1}return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const s=r&&r.find(Boolean);s&&(t.blurCsFailed=!0,t.blurCsReady=!1,oe.log("invar webgpu blur compute setup scope error (staying on render pass): "+(s.message||s)))},()=>{}),!0}function Mc(){if(t.blurCsReady||t.blurCsCompiling||t.blurCsFailed||t.lost||l.stopped||!zc())return;t.blurCsCompiling=!0;const e=t.gen,i=["cs_down2_crop","cs_down4_crop","cs_blur_hv","cs_blur_hv_wide","cs_blur_hv_dual"];Promise.all(i.map(r=>d.createComputePipelineAsync({layout:t.blurCsLayout,compute:{module:t.blurCsMod,entryPoint:r}}))).then(r=>{if(t.blurCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(s=>!s)){t.blurCsFailed=!0;return}t.blurCsPipes={down2:r[0],down4:r[1],blurHv:r[2],blurHvWide:r[3],blurHvDual:r[4]},t.blurCsReady=!0}},r=>{t.blurCsCompiling=!1,t.blurCsFailed=!0,oe.log("invar webgpu blur compute compile failed (staying on render pass): "+r)})}function tr(e){if(!(e>.3))return!0;const i=Math.ceil(e*3);return i+(i&1)<=oo}function bs(e=!1){return oe.env("INVAR_WEB_COMPUTE_BLUR")==="0"||t.blurCsFailed||t.lost||l.stopped?!1:t.blurCsReady&&t.blurCsPipes?!0:(e||Mc(),!1)}function Rc(){if(t.cullCsFailed||t.lost||l.stopped)return!1;if(t.bglCullCs&&t.cullCsLayout&&t.cullCsMod)return!0;if(typeof d.createComputePipelineAsync!="function")return t.cullCsFailed=!0,!1;const e=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",i=t.gen;e&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglCullCs=d.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:64}},{binding:1,visibility:r,buffer:{type:"read-only-storage"}},{binding:2,visibility:r,buffer:{type:"storage"}},{binding:3,visibility:r,buffer:{type:"storage"}},{binding:4,visibility:r,buffer:{type:"storage"}},{binding:5,visibility:r,buffer:{type:"storage"}}]}),t.cullCsLayout=d.createPipelineLayout({bindGroupLayouts:[t.bglCullCs]}),t.cullCsMod=d.createShaderModule({label:"invar-cull-cs",code:Lo})}catch(r){return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),t.cullCsFailed=!0,t.cullCsReady=!1,oe.log("invar webgpu cull compute setup failed (staying on direct draw): "+r),!1}return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const s=r&&r.find(Boolean);s&&(t.cullCsFailed=!0,t.cullCsReady=!1,oe.log("invar webgpu cull compute setup scope error (staying on direct draw): "+(s.message||s)))},()=>{}),!0}function Uc(){if(t.cullCsReady||t.cullCsCompiling||t.cullCsFailed||t.lost||l.stopped||!Rc())return;t.cullCsCompiling=!0;const e=t.gen,i=["cs_cull_count","cs_cull_scan","cs_cull_scatter"];Promise.all(i.map(async r=>d.createComputePipelineAsync({layout:t.cullCsLayout,compute:{module:t.cullCsMod,entryPoint:r}}))).then(r=>{if(t.cullCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(s=>!s)){t.cullCsFailed=!0;return}t.cullCsPipes={count:r[0],scan:r[1],scatter:r[2]},t.cullCsReady=!0}},r=>{t.cullCsCompiling=!1,t.cullCsFailed=!0,oe.log("invar webgpu cull compute compile failed (staying on direct draw): "+r)})}function Dc(e=!1){return!_r()||t.cullCsFailed||t.lost||l.stopped?!1:t.cullCsReady&&t.cullCsPipes?!0:(e||Uc(),!1)}function Gc(e,i){const r=`fast:${e}:${i}`,s=t.cullRenderPipes.get(r);if(s)return s;if(t.cullRenderFailed.has(r)||t.cullRenderPending.has(r)||t.lost||l.stopped)return null;if(typeof d.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(r),null;t.cullRenderPending.add(r);const n=t.gen;let c;try{const m=ds(e,i);m.vertex={...m.vertex,constants:{USE_CULL_IDX:!0}},c=d.createRenderPipelineAsync(m)}catch(m){return t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),oe.log("invar webgpu cull fast pipeline error ("+r+"): "+m),null}return c.then(m=>{if(t.cullRenderPending.delete(r),!(t.lost||l.stopped||t.gen!==n||l.deviceGen!==n||l.activeBackendKind!=="webgpu")){if(!m){t.cullRenderFailed.add(r);return}t.cullRenderPipes.set(r,m)}},m=>{t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),oe.log("invar webgpu cull fast pipeline compile failed ("+r+"): "+m)}),null}function Ac(e,i,r,s){const n=`basic:${e}:${i}:${r}:${s?1:0}`,c=t.cullRenderPipes.get(n);if(c)return c;if(t.cullRenderFailed.has(n)||t.cullRenderPending.has(n)||t.lost||l.stopped)return null;if(typeof d.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(n),null;t.cullRenderPending.add(n);const m=t.gen;let a;try{const o=ll(e,i,r,s,F);o.vertex={...o.vertex,constants:{USE_CULL_IDX:!0}},a=d.createRenderPipelineAsync(o)}catch(o){return t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),oe.log("invar webgpu cull basic pipeline error ("+n+"): "+o),null}return a.then(o=>{if(t.cullRenderPending.delete(n),!(t.lost||l.stopped||t.gen!==m||l.deviceGen!==m||l.activeBackendKind!=="webgpu")){if(!o){t.cullRenderFailed.add(n);return}t.cullRenderPipes.set(n,o)}},o=>{t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),oe.log("invar webgpu cull basic pipeline compile failed ("+n+"): "+o)}),null}function hs(e,i,r){let s=!1;if(Math.max(16,e*4)>t.maxStorageBytes)return 0;if(!t.cullIdxBuf||e>t.cullIdxCap){const o=!!t.cullIdxBuf;let f=Math.max(65536,t.cullIdxCap||65536);for(;f<e;)f*=2;if(f*4>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/4)),f<e)return 0;if(t.cullIdxBuf)try{t.cullIdxBuf.destroy()}catch{}t.cullIdxCap=f,t.cullIdxBuf=d.createBuffer({size:f*4,usage:Qi|at}),t.frameBg=null,t.cullBg=null,o&&(s=!0)}if(Math.max(16,i*4)>t.maxStorageBytes)return 0;if(!t.wgCountsBuf||!t.wgOffsetsBuf||i>t.cullWgCap){const o=!!t.wgCountsBuf;let f=Math.max(512,t.cullWgCap||512);for(;f<i;)f*=2;if(f*4>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/4)),f<i)return 0;if(t.wgCountsBuf)try{t.wgCountsBuf.destroy()}catch{}if(t.wgOffsetsBuf)try{t.wgOffsetsBuf.destroy()}catch{}t.cullWgCap=f,t.wgCountsBuf=d.createBuffer({size:f*4,usage:Qi|at}),t.wgOffsetsBuf=d.createBuffer({size:f*4,usage:Qi|at}),t.cullBg=null,o&&(s=!0)}if(Math.max(64,r*16)>t.maxStorageBytes)return 0;if(!t.indirectBuf||r>t.indirectCap){const o=!!t.indirectBuf;let f=Math.max(64,t.indirectCap||64);for(;f<r;)f*=2;if(f*16>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/16)),f<r)return 0;if(t.indirectBuf)try{t.indirectBuf.destroy()}catch{}t.indirectCap=f,t.indirectBuf=d.createBuffer({size:f*16,usage:Qi|uo|at}),t.cullBg=null,o&&(s=!0)}if(Math.max(t.cullUboStride,r*t.cullUboStride)>t.maxUboBufBytes)return 0;if(!t.cullUboBuf||r>t.cullUboCap){const o=!!t.cullUboBuf;let f=Math.max(64,t.cullUboCap||64);for(;f<r;)f*=2;if(f*t.cullUboStride>t.maxUboBufBytes&&(f=Math.floor(t.maxUboBufBytes/t.cullUboStride)),f<r)return 0;if(t.cullUboBuf)try{t.cullUboBuf.destroy()}catch{}t.cullUboCap=f,t.cullUboBuf=d.createBuffer({size:f*t.cullUboStride,usage:It|at});const v=new Float32Array(f*t.cullUboFloats);t.cullUboCpu&&v.set(t.cullUboCpu),t.cullUboCpu=v,t.cullUboU32=new Uint32Array(v.buffer),t.cullBg=null,br(t),o&&(s=!0)}return s?2:1}function Ua(){return t.cullBg||(t.cullBg=d.createBindGroup({layout:t.bglCullCs,entries:[{binding:0,resource:{buffer:t.cullUboBuf,offset:0,size:64}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:{buffer:t.wgCountsBuf}},{binding:3,resource:{buffer:t.wgOffsetsBuf}},{binding:4,resource:{buffer:t.indirectBuf}},{binding:5,resource:{buffer:t.cullIdxBuf}}]})),t.cullBg}function rt(e,i,r,s,n,c,m,a,o,f,v,p,S,w=0,y=null,K=0,L=0,Y=0,q=0,R=0,_=0,g=0,h=0,M=0){const x=i.blurCsCursor++,T=xs(i.blurCsCursor);if(T===0)return-1;T===2&&(i.grew=!0);const k=x*t.blurCsUboFloats,P=t.blurCsUboCpu,A=t.blurCsUboU32;A[k+0]=o>>>0,A[k+1]=f>>>0,A[k+2]=p>>>0,A[k+3]=S>>>0,P[k+4]=m,P[k+5]=a,P[k+6]=1/n,P[k+7]=1/c,P[k+8]=w,P[k+9]=K,P[k+10]=L,P[k+11]=M,P[k+12]=Y,P[k+13]=q,P[k+14]=R,P[k+15]=_,P[k+16]=g,P[k+17]=h,P[k+18]=0,P[k+19]=0;const U=y||t.standView,$=Gr(gc,[t.blurCsUboBuf,s,U,v],()=>d.createBindGroup({layout:t.bglBlurCs,entries:[{binding:0,resource:{buffer:t.blurCsUboBuf,offset:0,size:80}},{binding:1,resource:s},{binding:2,resource:U},{binding:3,resource:Si},{binding:4,resource:v}]}));e.setPipeline(r),e.setBindGroup(0,$,[x*t.blurCsUboStride]);const ae=r===t.blurCsPipes.blurHv||r===t.blurCsPipes.blurHvWide||r===t.blurCsPipes.blurHvDual,O=M?p+2:p,C=M?S+2:S,D=ae?O+3>>2:O+15>>4,W=ae?C+63>>6:C+15>>4;return e.dispatchWorkgroups(Math.max(1,D),Math.max(1,W),1),1}function ys(e){if(e<=t.adUboCap)return 1;if(e*t.adUboStride>t.maxUboBufBytes)return 0;let r=t.adUboCap;for(;r<e;)r*=2;if(r*t.adUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.adUboStride)),r<e)return 0;try{t.adUboBuf.destroy()}catch{}t.adUboCap=r,t.adUboBuf=d.createBuffer({size:r*t.adUboStride,usage:It|at});const s=new Float32Array(r*t.adUboFloats);return s.set(t.adUboCpu),t.adUboCpu=s,2}function qc(e){if(e<=t.meshUboCap)return!0;if(e*t.meshUboStride>t.maxUboBufBytes)return!1;let r=t.meshUboCap;for(;r<e;)r*=2;if(r*t.meshUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.meshUboStride)),r<e)return!1;try{t.meshUboBuf.destroy()}catch{}t.meshUboCap=r,t.meshUboBuf=d.createBuffer({size:r*t.meshUboStride,usage:It|at});const s=new Float32Array(r*t.meshUboFloats);return s.set(t.meshUboCpu),t.meshUboCpu=s,!0}function Ft(e,i,r,s=!1,n=!1,c=!1){hr(e)||(c=!0);const m=rl(e,i,r,n,c);if(m>=0){const f=t.pipeArr[m];if(f)return f}const a=`${e}:${i}:${r}:${n?1:0}:${c?1:0}`,o=t.pipelines.get(a);if(o)return m>=0&&(t.pipeArr[m]=o),o;if(s)try{const f=c?Cc():F;if(!f)return null;const v=d.createRenderPipeline(ll(e,i,r,n,f));return t.pipelines.set(a,v),m>=0&&(t.pipeArr[m]=v),v}catch{return null}return n?(l.firstFrameSubmitted&&Je(e,i,r,!1,!0,c),Ft(e,i,r,!1,!1,c)):(Je(e,i,r,!0,!1,c),null)}function ws(){return l.rendering||pr>=0||l.refFrameName!==null}function cl(e,i,r,s,n="premul"){if(r||ws())return Ft(e,i,n,r,s,!0);const c=m=>{t.glassFailed.has(`${e}:${i}:${n}:${m?1:0}:1`)||Je(e,i,n,!1,m,!0,!0)};if(s){if(Ut(e,i,n,!0,!0))return Ft(e,i,n,!1,!0,!0);l.firstFrameSubmitted&&c(!0)}return Ut(e,i,n,!1,!0)?Ft(e,i,n,!1,!1,!0):(c(!1),null)}function Ss(e){if(e&&e.glassMissing){for(const i of e.glassMissing)if(t.pipelines.has(i))return!0}return!1}function Fc(e){let i=null;if(e&&!e.destroyed&&e.glassMissing)for(const r of e.glassMissing){const s=t.pipelineJobs.get(r);s&&!s.finished&&!s.overdue&&(i||(i=[])).push(r)}return i}function Oc(){for(let e=0;e<Ws;e++){const i=ni[e];if(i&&(i.closed||i.closing))continue;const r=e===l.winActive?l.wgpuWin:i&&i.wgpuWin;if(r&&!r.destroyed&&(Ss(r)||Fc(r)))return!0}return!1}function Ec(e,i){const r=i*Z,s=Math.round(e[r+5]);let n=e[r+8],c=e[r+9],m=e[r+10],a=e[r+11];if(s===5){if(e[r+22]<-.5)return null}else{const f=Math.min(Math.max((a-.105)/.2,0),1),v=a<.46?0:(a-.404)/.596;if(Math.max(n,c,m)-Math.min(n,c,m)>.08)a=Math.max(a,.404);else if(.2126*n+.7152*c+.0722*m<.35){a=.41+.59*v;const p=v**1.5,S=34/255*(1-p);n=(S+n*p)/a,c=(S+c*p)/a,m=(S+m*p)/a}else{a=.525+.475*v**1.35;const p=253/255*(1-v);n=p+n*v,c=p+c*v,m=p+m*v}a*=f*f*(3-2*f)}if(a*=e[r+15],!(a>0))return null;const o=new Float32Array(e.subarray(r,r+Z));return o[5]=0,o[6]=0,o[7]=0,o[8]=n,o[9]=c,o[10]=m,o[11]=Math.min(a,1),o[12]=o[13]=o[14]=o[15]=0,o[36]>0||o[37]>0||o[38]>0||o[39]>0||(o[36]=o[37]=o[38]=o[39]=o[4]),o[20]=0,(s!==5||o[23]<0)&&(o[21]=o[22]=o[23]=0),o}function Or(e,i){const r=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",s=t.gen;r&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));let n;try{n=d.createRenderPipeline(i)}catch(c){throw r&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),c}return r&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(c=>{if(l.stopped||t.lost||t.gen!==s||l.deviceGen!==s||l.activeBackendKind!=="webgpu")return;const m=c.find(Boolean);m&&(oe.log("invar webgpu sync pipeline scope error ("+e+"): "+(m.message||m)),ai(0,()=>ei("wgpu-sync-pipeline-error:"+e,!0)))},()=>{}),n}function Da(e="rgba8unorm"){let i=$l.get(e);if(!i)try{const r=Jt();i=Or("mip:"+e,{layout:Jo,vertex:{module:r,entryPoint:"vs_mip"},fragment:{module:r,entryPoint:"fs_mip",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),$l.set(e,i)}catch{return e!=="rgba8unorm"?Da("rgba8unorm"):null}return i}t.getMipPipeline=Da;function Nc(e,i){const r=`${e}:${i}`;let s=t.postPipes.get(r);if(!s){const n=Lt();s=Or("post:"+r,{layout:ga,vertex:{module:n,entryPoint:"vs_post"},fragment:{module:n,entryPoint:"fs_post",constants:{POST_MODE:e},targets:[{format:i}]},primitive:{topology:"triangle-list"}}),t.postPipes.set(r,s)}return s}function ks(e){let i=t.adPipes.get(e);if(!i){const r=Zt();i=Or("ad:"+e,{layout:xa,vertex:{module:r,entryPoint:"vs_ad_quad"},fragment:{module:r,entryPoint:e,targets:[{format:"rgba8unorm"}]},primitive:{topology:"triangle-list"}}),t.adPipes.set(e,i)}return i}function Ic(e){let i=t.meshPipes.get(e);if(!i){const r=zi();let s,n=15;e===0?s={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}:e===1?s={color:{srcFactor:"dst",dstFactor:"zero",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}:e===2?s={color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one",operation:"add"}}:(n=1<<e-3,s={color:{srcFactor:"one",dstFactor:"one",operation:"max"},alpha:{srcFactor:"one",dstFactor:"one",operation:"max"}}),i=Or("mesh:"+e,{layout:ba,vertex:{module:r,entryPoint:"vs_mesh",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x2"},{shaderLocation:1,offset:8,format:"float32x2"}]}]},fragment:{module:r,entryPoint:"fs_mesh",targets:[{format:"rgba8unorm",blend:s,writeMask:n}]},primitive:{topology:"triangle-list"}}),t.meshPipes.set(e,i)}return i}function dt(e,i,r,s){const n=d.createTexture({size:[e,i,1],format:r,usage:s});return{tex:n,view:n.createView(),w:e,h:i,fmt:r}}function Cr(e,i){if(i)if(e&&e.deferDestroy)e.deferDestroy.push(i);else try{i.destroy()}catch{}}function Di(e,i){if(!e||!e.deferDestroy||!e.deferDestroy.length)return;const r=e.deferDestroy;if(e.deferDestroy=[],i&&typeof xe.onSubmittedWorkDone=="function")xe.onSubmittedWorkDone().then(()=>{for(const s of r)try{s.destroy()}catch{}},()=>{});else for(const s of r)try{s.destroy()}catch{}}function Bc(e,i,r,s,n,c=null){e.lvSets||(e.lvSets=new Map);const m=s+":"+n;let a=e.lvSets.get(m);if(!a||a.w<i||a.h<r){const o=Math.max(a?a.w:0,i),f=Math.max(a?a.h:0,r);if(a){if(a.lv)for(const R of a.lv)R&&R.tex&&Cr(c,R.tex);if(a.lvTmp)for(const R of a.lvTmp)R&&R.tex&&Cr(c,R.tex)}const v=R=>tt|et|(R==="rgba8unorm"?jr:0)|Nt|Rt,p=v(s),S=v(n),w=o+1>>1,y=f+1>>1,K=w+1>>1,L=y+1>>1,Y=K+1>>1,q=L+1>>1;a={lv:[dt(o,f,s,p),dt(w,y,n,S),dt(K,L,n,S),dt(Y,q,n,S),dt(o,f,n,S)],lvTmp:[null,dt(w,y,n,S),dt(K,L,n,S),dt(Y,q,n,S)],w:o,h:f},e.lvSets.set(m,a)}e.lv=a.lv,e.lvTmp=a.lvTmp,e.lvW=a.w,e.lvH=a.h}function Ga(e,i,r,s=null){if(e.lensLv&&e.lensW>=i&&e.lensH>=r)return;const n=Math.max(e.lensW||0,i),c=Math.max(e.lensH||0,r);if(e.lensLv)for(const p of e.lensLv)p&&p.tex&&Cr(s,p.tex);const m=tt|et|jr|Nt,a=n+1>>1,o=c+1>>1,f=a+1>>1,v=o+1>>1;e.lensLv=[dt(n,c,"rgba8unorm",m),dt(a,o,"rgba8unorm",m),dt(f,v,"rgba8unorm",m),dt(n,c,"rgba8unorm",m)],e.lensW=n,e.lensH=c}function Vc(e,i,r,s,n=null){e.blTex||(e.blTex=[null,null,null,null]);const c=e.blTex[i];if(c&&c.w===r&&c.h===s)return c;c&&c.tex&&Cr(n,c.tex);const m=tt|et|Nt|Rt;return e.blTex[i]=dt(r,s,"rgba8unorm",m),e.blTex[i]}function Aa(e,i,r,s=null){if(e.blPy&&e.blPyW>=i&&e.blPyH>=r)return;e.blPyCache=null;const n=Math.max(e.blPyW||0,i),c=Math.max(e.blPyH||0,r);if(e.blPy)for(const w of e.blPy)w&&w.tex&&Cr(s,w.tex);const m=tt|et|jr|Nt|Rt,a=n+1>>1,o=c+1>>1,f=a+1>>1,v=o+1>>1,p=f+1>>1,S=v+1>>1;e.blPy=[dt(n,c,"rgba8unorm",m),dt(a,o,"rgba8unorm",m),dt(f,v,"rgba8unorm",m),dt(p,S,"rgba8unorm",m),dt(n,c,"rgba8unorm",m)],e.blPyW=n,e.blPyH=c}function qa(e){return e.glassSlots||(e.glassSlots=Array.from({length:Vr},()=>({tex:null,view:null,fmt:"",bw:0,bh:0,gamutP3:0,valid:!1,lastFrame:0,px0:0,pb0:0,w:0,h:0,k:0,sg:0,sp:0,contained:!1,progressive:!1,dualScale:!1,dualW:0,dualWsp:0,through:!1,key:null,under:null,underN:0,picked:0,refs:null,edge:null,fade:null,fadex:null,visX:0,visY:0,visW:0,visH:0}))),e.glassSlots}function Fa(e){if(!e.adTex){const i=tt|et|Nt|Rt;e.adTex=[dt(si,1,"rgba8unorm",i),dt(si,1,"rgba8unorm",i)],e.adCur=0}if(e.adPeakTex||(e.adPeakTex=dt(hl,si,"rgba8unorm",tt|et)),!e.veilTex){const i=tt|et|Nt|Rt;e.veilTex=[dt(Ii,1,"rgba8unorm",i),dt(Ii,1,"rgba8unorm",i)],e.veilCur=0}}function Oa(e,i){const r=i.k>0?.55:.3;return i.dualScale&&i.sg<=r?i.k>0?e.lvTmp[i.k]:e.lv[4]:i.progressive||i.contained&&i.k===0?e.lv[4]:e.lv[i.k]}function Wc(e,i,r,s){const[n,c]=Js(e),m=e.progressive?0:e.k,a=1<<m,o=Zi(),f=e.top-(e.pb0+e.h);for(let v=0;v<4;v++)hi[v]=e.gb[v];if(Qs.set(e.shape),Zs.set(e.rad),l.gn=e.n,l.gthrough=e.through?1:0,Qe[0]=o/a/r,Qe[1]=o/a/s,Qe[2]=-e.px0/a/r,Qe[3]=-f/a/s,e.progressive){const v=e.h-(e.visY+e.visH);He[0]=(e.visX+.5)/r,He[1]=(v+.5)/s,He[2]=(e.visX+e.visW-.5)/r,He[3]=(v+e.visH-.5)/s}else He[0]=.5/r,He[1]=.5/s,He[2]=(n[m]-.5)/r,He[3]=(c[m]-.5)/s;return i}function Ea(e,i,r,s){const n=qa(e),c=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;for(let m=0;m<Vr;m++){const a=n[m];if(!a.valid||!a.tex||a.gamutP3!==c||a.underN!==l.underNowN||a.picked!==l.underPicked||!a.key||a.key.length!==r.length)continue;let o=!0;for(let f=0;f<r.length;f++)if(a.key[f]!==r[f]){o=!1;break}if(!(!o||!En(a.grab,i))&&Qn(a.under,a.refs,s))return a}for(let m=0;m<Vr;m++){const a=n[m];if(!a.valid||!a.tex||a.gamutP3!==c||a.underN!==l.underNowN||a.picked!==l.underPicked||!a.key||a.key.length!==r.length)continue;let o=!0;for(let v=0;v<r.length;v++)if(a.key[v]!==r[v]){o=!1;break}if(!o)continue;const f=Bn(a,i,s,r[2]);if(f&&eo(a.under,a.refs,s,f[0],f[1],i,a.grab,r[2],r[0],r[1]))return a}return null}function Kc(e,i,r,s,n,c=null){const m=qa(i),a=Oa(i,r);let o=-1,f=1/0,v=-1,p=1/0;for(let q=0;q<Vr;q++){if(n&&n.has(q)||fr.has(m[q]))continue;const R=m[q];if(!R.valid){o=q;break}R.lastFrame<f&&(f=R.lastFrame,o=q),R.tex&&R.bw===a.w&&R.bh===a.h&&R.fmt===a.fmt&&R.lastFrame<p&&(p=R.lastFrame,v=q)}o>=0&&m[o].valid&&v>=0&&(p===f||p<s-1)&&(o=v),o<0&&(o=0);const S=m[o],w=S.tex,y=S.view,K=S.bw,L=S.bh,Y=S.fmt;if(S.tex=a.tex,S.view=a.view,S.bw=a.w,S.bh=a.h,S.fmt=a.fmt,S.valid=!1,S.refs=null,S.lastFrame=s,w&&K===a.w&&L===a.h&&Y===a.fmt)a.tex=w,a.view=y;else{w&&Cr(c,w);const q=tt|et|(a.fmt==="rgba8unorm"?jr:0)|Nt|Rt,R=d.createTexture({size:[a.w,a.h,1],format:a.fmt,usage:q});a.tex=R,a.view=R.createView()}return{slot:S,idx:o}}function Yc(e,i,r,s){(!e.under||e.under.length<l.underNowN||e.under.length>Math.max(l.underNowN*4,Z*64))&&(e.under=new Float32Array(Math.max(l.underNowN,Z)));const n=e.under;let c=null,m=0;for(let o=0;o<l.underPicked;o++){const f=l.underIdx[o]*Z,v=Pt(l.f32,f);if(v<0){const p=Hs.get(v);if(!p||v===Pt(l.f32,s*Z))return;(c??=[])[o]=p}for(let p=0;p<Z;p++)n[m+p]=l.f32[f+p];m+=Z}for(let o=0;o<l.underRowsN;o+=2){const f=l.underRows[o]*Z,v=l.underRows[o+1]*Z;n.set(l.f32.subarray(f,v),m),m+=v-f}e.underN=l.underNowN,e.picked=l.underPicked,e.key=r.slice(),e.grab={...i,shape:i.shape.slice(0,i.n*4),rad:i.rad.slice(0,i.n*4),edge:i.edge?i.edge.slice():null};const a=s*Z;e.gx=l.f32[a],e.gy=l.f32[a+1],e.gw=l.f32[a+2],e.gh=l.f32[a+3],e.gkind=l.f32[a+5],e.refs=c,e.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,e.valid=!0}function Ne(e,i,r,s,n,c,m,a,o,f,v,p,S=!1,w=null,y=null,K=null,L=null,Y=null){const q=i.postCursor++,R=gs(i.postCursor);if(R===0)return-1;R===2&&(i.grew=!0);const _=q*t.postUboFloats,g=t.postUboCpu;if(g[_+0]=1/r.w,g[_+1]=1/r.h,g[_+2]=o,g[_+3]=f,g[_+4]=(s-.5)/r.w,g[_+5]=(n-.5)/r.h,g[_+6]=v,g[_+7]=p,w){const P=Math.min(36,w.length);for(let A=0;A<P;A++)g[_+8+A]=w[A];for(let A=P;A<36;A++)g[_+8+A]=0}else g.fill(0,_+8,_+44);const h=y?y.view:t.standView,M=K?K.view:t.standView,x=L?L.view:t.standView,T=Gr(mc,[t.postUboBuf,r.view,h,M,x],()=>d.createBindGroup({layout:Yl,entries:[{binding:0,resource:{buffer:t.postUboBuf,offset:0,size:176}},{binding:1,resource:r.view},{binding:2,resource:h},{binding:3,resource:M},{binding:4,resource:x},{binding:5,resource:Si}]})),k=e.beginRenderPass({colorAttachments:[{view:c.view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return k.setViewport(0,0,m,a,0,1),Y?k.setScissorRect(Y[0],Y[1],Y[2],Y[3]):k.setScissorRect(0,0,m,a),k.setPipeline(Nc(o,c.fmt)),k.setBindGroup(0,T,[q*t.postUboStride]),k.draw(3,1,0,0),k.end(),1}function Hc(e,i,r,s,n,c,m,a,o=!1){const f=a.w,v=a.h,p=a.k,S=a.contained,w=a.top-(a.pb0+v),y=oe.env("INVAR_WEB_BLUR_FUSED")!=="0"&&oe.env("INVAR_BLUR_FUSED")!=="0",K=!a.through&&bs(o),L=K?t.blurCsPipes:null,Y=K&&!S&&!a.progressive&&(p>=1||(a.dualScale||a.sg>.3)&&tr(a.sg)),q=a.through?n:"rgba8unorm",R=a.through&&!a.progressive?"rgb10a2unorm":"rgba8unorm";if(Bc(r,f,v,q,R,i),!Y&&ol(e,i,s,r.lv[0].view,r.lv[0].fmt,f,v,a.px0,w)<0)return-1;const[_,g]=Js(a),h=r.lv,M=r.lvTmp;let x=null;const T=()=>(x||(x=e.beginComputePass()),x),k=()=>{x&&(x.end(),x=null)};if(a.dualScale){const $=(a.dualWsp>0?a.dualWsp:14)*Zi()/8,ae=.75*(1-1/64)/3+1/6,O=Math.sqrt(Math.max($*$-ae,0)),C=K&&tr(O);if(K){const G=T();if(Y){if(rt(G,i,L.down2,s,c,m,a.px0,w,f,v,h[1].view,_[1],g[1])<0)return k(),-1}else if(rt(G,i,L.down2,h[0].view,h[0].w,h[0].h,0,0,_[0],g[0],h[1].view,_[1],g[1])<0)return k(),-1;const I=O>.3&&C?M[3]:h[3];if(p===1&&O>=Kr&&y){if(rt(G,i,L.down4,h[1].view,h[1].w,h[1].h,0,0,_[1],g[1],I.view,_[3],g[3])<0)return k(),-1}else if(rt(G,i,L.down2,h[1].view,h[1].w,h[1].h,0,0,_[1],g[1],h[2].view,_[2],g[2])<0||rt(G,i,L.down2,h[2].view,h[2].w,h[2].h,0,0,_[2],g[2],I.view,_[3],g[3])<0)return k(),-1;if(O>.3){if(C){if(rt(G,i,L.blurHvWide,M[3].view,M[3].w,M[3].h,0,0,_[3],g[3],h[3].view,_[3],g[3],O)<0)return k(),-1}else if(k(),Ne(e,i,h[3],_[3],g[3],M[3],_[3],g[3],6,O,1,0)<0||Ne(e,i,M[3],_[3],g[3],h[3],_[3],g[3],6,O,0,1)<0)return-1}}else{if(Ne(e,i,h[0],_[0],g[0],h[1],_[1],g[1],1,0,0,0)<0)return-1;if(p===1&&O>=Kr&&y){if(Ne(e,i,h[1],_[1],g[1],h[3],_[3],g[3],8,0,0,0)<0)return-1}else for(let G=2;G<=3;G++)if(Ne(e,i,h[G-1],_[G-1],g[G-1],h[G],_[G],g[G],1,0,0,0)<0)return-1;if(O>.3&&(Ne(e,i,h[3],_[3],g[3],M[3],_[3],g[3],6,O,1,0)<0||Ne(e,i,M[3],_[3],g[3],h[3],_[3],g[3],6,O,0,1)<0))return-1}const D=1<<3-p,W=h[3].w,ie=h[3].h,E=(_[3]-.5)/W,j=(g[3]-.5)/ie,ne=1-a.dualW,ce=p>0?.277:0,N=1/(D*W),V=1/(D*ie),ue=1/W,X=1/ie,re=p>0?.55:.3,J=p>0?M[p]:h[4];if(a.sg>re)if(K&&tr(a.sg)){const G=T();if(Y&&p===0){if(rt(G,i,L.blurHvDual,s,c,m,a.px0,w,f,v,h[0].view,_[0],g[0],a.sg,h[3].view,ne,ce,N,V,ue,X,E,j)<0)return k(),-1}else{if(rt(G,i,L.blurHvDual,h[p].view,h[p].w,h[p].h,0,0,_[p],g[p],J.view,_[p],g[p],a.sg,h[3].view,ne,ce,N,V,ue,X,E,j)<0)return k(),-1;if(p>0){const I=h[p];h[p]=M[p],M[p]=I}else{const I=h[0];h[0]=h[4],h[4]=I}}k()}else{k();const G=$i;if(G.fill(0),G[16]=E,G[17]=j,G[18]=ne,G[19]=ce,G[20]=N,G[21]=V,G[22]=ue,G[23]=X,Ne(e,i,h[p],_[p],g[p],J,_[p],g[p],2,a.sg,1,0)<0||Ne(e,i,J,_[p],g[p],h[p],_[p],g[p],5,a.sg,0,1,!1,G,null,null,h[3])<0)return-1}else if(K){const G=T(),I=Y&&p===0?s:h[p].view,H=Y&&p===0?c:h[p].w,de=Y&&p===0?m:h[p].h,ve=Y&&p===0?a.px0:0,Te=Y&&p===0?w:0;if(rt(G,i,L.blurHvDual,I,H,de,ve,Te,_[p],g[p],J.view,_[p],g[p],0,h[3].view,ne,ce,N,V,ue,X,E,j)<0)return k(),-1;k()}else{k();const G=$i;if(G.fill(0),G[16]=E,G[17]=j,G[18]=ne,G[19]=ce,G[20]=N,G[21]=V,G[22]=ue,G[23]=X,Ne(e,i,h[p],_[p],g[p],J,_[p],g[p],5,0,0,0,!1,G,null,null,h[3])<0)return-1}return 1}if(a.progressive){if(S){const C=Zi(),D=$i;if(D.set(a.edge),D[0]=a.px0/C,D[1]=w/C,D[2]=1/C,D[3]=1/C,Ne(e,i,h[0],f,v,h[4],f,v,3,0,0,0,!1,D)<0||ol(e,i,h[4].view,h[0].view,h[0].fmt,f,v,0,0)<0)return-1}let U=0;for(let C=1;C<=p;C++){const D=Hn(a.sp,C,p),W=U+.75*(1<<2*C-2),ie=Math.max(D*D-W,0),E=Math.sqrt(ie)/(1<<C),j=M[C];if(K&&(E<=.3||tr(E))){const ne=T();if(E>.3){if(rt(ne,i,L.down2,h[C-1].view,h[C-1].w,h[C-1].h,0,0,_[C-1],g[C-1],j.view,_[C],g[C])<0||rt(ne,i,L.blurHv,j.view,j.w,j.h,0,0,_[C],g[C],h[C].view,_[C],g[C],E)<0)return k(),-1}else if(rt(ne,i,L.down2,h[C-1].view,h[C-1].w,h[C-1].h,0,0,_[C-1],g[C-1],h[C].view,_[C],g[C])<0)return k(),-1}else{k();const ne=_[C]*g[C]<=kn;if(y&&E>.3&&(ne?E<=Cn:E<=Pn)){if(Ne(e,i,h[C-1],_[C-1],g[C-1],j,_[C],g[C],1,0,0,0)<0||(Un(E,!ne,$i),Ne(e,i,j,_[C],g[C],h[C],_[C],g[C],7,E,0,0,!1,$i)<0))return-1}else if(Ne(e,i,h[C-1],_[C-1],g[C-1],h[C],_[C],g[C],1,0,0,0)<0||E>.3&&(Ne(e,i,h[C],_[C],g[C],j,_[C],g[C],2,E,1,0)<0||Ne(e,i,j,_[C],g[C],h[C],_[C],g[C],2,E,0,1)<0))return-1}U=Math.max(W,D*D)}k();const $=Zi(),ae=$i;ae.fill(0),ae[0]=a.px0/$,ae[1]=w/$,ae[2]=1/$,ae[3]=1/$;for(let C=0;C<4;C++)ae[4+C]=a.fade[C],ae[8+C]=a.fadex[C];ae[12]=a.sp,ae[13]=p,ae[15]=a.progEaseOn?1:0,a.progEaseOn&&(ae[32]=a.progEase[0],ae[33]=a.progEase[1],ae[34]=a.progEase[2],ae[35]=a.progEase[3]);for(let C=0;C<4;C++){const D=1<<C,W=h[C].w,ie=h[C].h;ae[16+C*4+0]=1/(D*W),ae[16+C*4+1]=1/(D*ie),ae[16+C*4+2]=(_[C]-.5)/W,ae[16+C*4+3]=(g[C]-.5)/ie}const O=a.h-(a.visY+a.visH);return Ne(e,i,h[0],f,v,h[4],f,v,4,0,0,0,!1,ae,h[1],h[2],h[3],[a.visX,O,a.visW,a.visH])<0?-1:1}if(S){const U=Zi(),$=$i;if($.set(a.edge),$[0]=a.px0/U,$[1]=w/U,$[2]=1/U,$[3]=1/U,Ne(e,i,h[0],f,v,h[4],f,v,3,0,0,0,!1,$)<0)return-1}const P=a.sg>.3,A=P&&K&&tr(a.sg);if(K&&(p>=1||A)){const U=T();if(p>=2&&!S&&P&&(p>=3||a.sg>=Kr)&&y){const $=p===2&&A?M[2]:h[2];if(Y){if(rt(U,i,L.down4,s,c,m,a.px0,w,f,v,$.view,_[2],g[2])<0)return k(),-1}else if(rt(U,i,L.down4,h[0].view,h[0].w,h[0].h,0,0,_[0],g[0],$.view,_[2],g[2])<0)return k(),-1;for(let ae=3;ae<=p;ae++){const O=ae===p&&A?M[ae]:h[ae];if(rt(U,i,L.down2,h[ae-1].view,h[ae-1].w,h[ae-1].h,0,0,_[ae-1],g[ae-1],O.view,_[ae],g[ae])<0)return k(),-1}}else for(let $=1;$<=p;$++){const ae=$===p&&A?M[$]:h[$];if($===1&&Y){if(rt(U,i,L.down2,s,c,m,a.px0,w,f,v,ae.view,_[1],g[1])<0)return k(),-1}else{const O=$===1&&S?h[4]:h[$-1];if(rt(U,i,L.down2,O.view,O.w,O.h,0,0,_[$-1],g[$-1],ae.view,_[$],g[$])<0)return k(),-1}}if(A){if(p===0)if(Y){if(rt(U,i,L.blurHv,s,c,m,a.px0,w,f,v,h[0].view,_[0],g[0],a.sg)<0)return k(),-1}else{if(rt(U,i,L.blurHv,h[4].view,h[4].w,h[4].h,0,0,_[0],g[0],h[0].view,_[0],g[0],a.sg)<0)return k(),-1;const $=h[4];h[4]=h[0],h[0]=$}else if(rt(U,i,L.blurHv,M[p].view,M[p].w,M[p].h,0,0,_[p],g[p],h[p].view,_[p],g[p],a.sg)<0)return k(),-1;return k(),1}k()}else if(p>=2&&!S&&P&&(p>=3||a.sg>=Kr)&&y){if(Ne(e,i,h[0],_[0],g[0],h[2],_[2],g[2],8,0,0,0)<0)return-1;for(let U=3;U<=p;U++)if(Ne(e,i,h[U-1],_[U-1],g[U-1],h[U],_[U],g[U],1,0,0,0)<0)return-1}else for(let U=1;U<=p;U++)if(Ne(e,i,U===1&&S?h[4]:h[U-1],_[U-1],g[U-1],h[U],_[U],g[U],1,0,0,0)<0)return-1;if(P){const U=Oa(r,a),$=S&&p===0?h[0]:p>0?M[p]:h[4];if(Ne(e,i,U,_[p],g[p],$,_[p],g[p],2,a.sg,1,0)<0||Ne(e,i,$,_[p],g[p],U,_[p],g[p],2,a.sg,0,1)<0)return-1}return 1}function Cs(e,i,r,s,n,c,m,a,o,f){const v=i.adCursor++,p=ys(i.adCursor);if(p===0)return-1;p===2&&(i.grew=!0);const S=v*t.adUboFloats,w=t.adUboCpu;w[S+0]=Qe[0],w[S+1]=Qe[1],w[S+2]=Qe[2],w[S+3]=Qe[3],w[S+4]=He[0],w[S+5]=He[1],w[S+6]=He[2],w[S+7]=He[3],w[S+8]=a[0],w[S+9]=a[1],w[S+10]=a[2],w[S+11]=a[3],w[S+12]=o[0],w[S+13]=o[1],w[S+14]=o[2],w[S+15]=o[3],w[S+16]=f[0],w[S+17]=f[1],w[S+18]=f[2],w[S+19]=f[3];const y=n||t.standView,K=c||t.standView,L=m||t.standView,Y=Gr(vc,[t.adUboBuf,y,K,L],()=>d.createBindGroup({layout:Hl,entries:[{binding:0,resource:{buffer:t.adUboBuf,offset:0,size:80}},{binding:1,resource:y},{binding:2,resource:K},{binding:3,resource:L},{binding:4,resource:Si}]}));return e.setScissorRect(s[0],s[1],s[2],s[3]),e.setBindGroup(0,Y,[v*t.adUboStride]),e.draw(3,1,0,0),1}function jc(e,i,r,s,n,c){if(!n.length||!s)return 1;Fa(r);const m=r.adCur,a=1-m,o=n.some(v=>v.isDark>0);if(o){const v=e.beginRenderPass({colorAttachments:[{view:r.adPeakTex.view,loadOp:"load",storeOp:"store"}]});v.setViewport(0,0,hl,si,0,1),v.setPipeline(ks("fs_ad_peak"));for(const p of n)if(!(p.isDark<=0)&&Cs(v,i,"fs_ad_peak",[0,p.sid,hl,1],s,null,null,[p.cx,p.cy,p.hx,p.hy],[0,0,0,0],[0,0,0,0])<0)return v.end(),-1;v.end()}e.copyTextureToTexture({texture:r.adTex[m].tex},{texture:r.adTex[a].tex},[si,1,1]);const f=e.beginRenderPass({colorAttachments:[{view:r.adTex[a].view,loadOp:"load",storeOp:"store"}]});f.setViewport(0,0,si,1,0,1),f.setPipeline(ks("fs_ad"));for(const v of n)if(Cs(f,i,"fs_ad",[v.sid,0,1,1],s,r.adTex[m].view,o?r.adPeakTex.view:null,[v.cx,v.cy,v.hx,v.hy],[v.isDark>0?v.isDark+v.tintA:-v.tintA,v.isNew+(v.through?2:0)+(v.isInverting?4:0),c,v.sid],[0,0,0,0])<0)return f.end(),-1;return f.end(),r.adCur=a,1}function $c(e,i,r,s,n,c,m,a,o,f,v=null,p=null){if(l.adMode<=0||!s)return 1;const S=Pt(l.f32,n*Z);let w=null,y=0,K=0,L=!1;for(let Y=c;Y<m;Y++){const q=Y*Z,R=Math.round(l.f32[q+5]),_=Pt(l.f32,q);if((R===5||R===6)&&_<0&&_!==S){if(!v)break;L=!0;continue}if(R!==7||l.f32[q+23]>=0||l.f32[q+6]>=0)continue;const g=v?v[Y]:0;if(L?g!==(S|0):g<0)continue;const h=Math.round(-l.f32[q+6])-1;if(h<0||h>=Ii)continue;const M=l.veil.slots[h];if(M.updated===f)continue;w||(p&&p(),Fa(r),y=r.veilCur,K=1-y,e.copyTextureToTexture({texture:r.veilTex[y].tex},{texture:r.veilTex[K].tex},[Ii,1,1]),w=e.beginRenderPass({colorAttachments:[{view:r.veilTex[K].view,loadOp:"load",storeOp:"store"}]}),w.setViewport(0,0,Ii,1,0,1),w.setPipeline(ks("fs_veil")));const[x,T,k,P]=Rn(l.f32,q);if(Cs(w,i,"fs_veil",[h,0,1,1],s,r.veilTex[y].view,null,[x,T,k,P],[M.isNew?1:0,o,h,Ln],[l.f32[q+8],l.f32[q+9],l.f32[q+10],1])<0)return w.end(),-1;M.isNew?M.settleLeft=0:a?M.settleLeft=Tn:M.settleLeft=Math.max(M.settleLeft-o,0),M.isNew=!1,M.updated=f,M.cx=x,M.cy=T,M.hx=k,M.hy=P}return w&&(w.end(),r.veilCur=K),1}function Na(e,i,r,s,n,c,m,a,o,f,v,p,S,w,y,K=1,L=!1,Y=!0,q=null,R=!1,_=!1,g=!1,h=!1,M=null,x=null,T=!0,k=!1){const P=(l.fastRectOn?Ui("rect",c,L):null)||Ft(0,c,"premul",L);if(!P)return 0;const A=tl(),U=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,$=(se,ye)=>{let me=U;if(se>0&&ye){let Ze;if(se<=st)Ze=ye.gamutP3?1:0;else if(ye.gamutP3!==void 0)Ze=ye.gamutP3?1:0;else return me;Ze&&!U?me|=2:!Ze&&U&&(me|=4)}return me},ae=(se,ye,me,Ze,nt,vt,Xe=0,ht=U)=>{const wt=i.uboCursor++,Oe=t.uboBuf;if(!as(i.uboCursor))return-1;t.uboBuf!==Oe&&(i.grew=!0);const he=wt*t.uboFloats,ge=t.uboCpu,ze=t.uboI32;if(ge[he+0]=se,ge[he+1]=ye,ge[he+2]=me,ze[he+3]=Ze|0,ge[he+4]=nt,ge[he+5]=vt,ge[he+6]=Math.cos(l.glassLightAngle),ge[he+7]=Math.sin(l.glassLightAngle),ge[he+8]=hi[0],ge[he+9]=hi[1],ge[he+10]=hi[2],ge[he+11]=hi[3],ge[he+12]=Qe[0],ge[he+13]=Qe[1],ge[he+14]=Qe[2],ge[he+15]=Qe[3],ge[he+16]=He[0],ge[he+17]=He[1],ge[he+18]=He[2],ge[he+19]=He[3],ge[he+20]=l.gthrough,ge[he+21]=D!==n?1:0,ge[he+22]=ht,ge[he+23]=0,ze[he+24]=l.gn|0,ze[he+25]=l.gadN|0,ze[he+26]=l.adCurMask|0,ze[he+27]=Xe|0,l.gn>0){const te=Math.min(l.gn,8)*4;for(let _t=0;_t<te;_t++)ge[he+28+_t]=Qs[_t],ge[he+60+_t]=Zs[_t]}if(l.gadN>0){const te=Math.min(l.gadN,16)*4;for(let _t=0;_t<te;_t++)ge[he+92+_t]=qn[_t]}return wt};let O=null,C=s,D=n,W=c,ie=[0,0,m,a],E=null,j=null,ne=null,ce=null,N=null,V=null,ue=-1,X=-1,re=-1,J=-1,G=!0;const I=()=>{j&&(j.end(),j=null,ne=null,ce=null,N=null,V=null,ue=-1,X=-1,re=-1,J=-1,G=!0)},H=(se,ye=null)=>{I();const me={view:D,loadOp:se,storeOp:"store"};se==="clear"&&(me.clearValue=ye||{r:0,g:0,b:0,a:0}),j=e.beginRenderPass({colorAttachments:[me]}),j.setViewport(0,0,m,a,0,1),j.setScissorRect(ie[0],ie[1],ie[2],ie[3]),V=Qr()},de=()=>{j||H("load")},ve=()=>Ma(r,E),Te=(se,ye,me,Ze=null,nt=0,vt=U)=>{de();let Xe=ue,ht=!1;if(G||Xe<0||me!==X||nt!==re||vt!==J){if(Xe=ae(m/o,a/o,o,me,0,0,nt,vt),Xe<0)return-1;ue=Xe,X=me,re=nt,J=vt,G=!1,ht=!0}const wt=Qr();wt!==V&&(i.grew=!0,V=wt,ht=!0),se!==ne&&(j.setPipeline(se),ne=se),ht&&j.setBindGroup(0,V,[Xe*t.uboStride]);const Oe=ye||t.standView;Oe!==ce&&(j.setBindGroup(1,ss(Oe)),ce=Oe);const he=Ze||ve();return he!==N&&(j.setBindGroup(2,he),N=he),1},be=(se,ye,me,Ze,nt,vt=null,Xe=U)=>Te(se,ye,me,vt,0,Xe)<0?-1:(j.draw(6,nt,0,Ze),1),Ae=(se,ye,me,Ze,nt,vt=!1)=>{const Xe=yo.has(se),ht=Xe?cl(se,W,L,ye,"premul"):Ft(se,W,"premul",L,ye,!0),wt=vt?Xe?cl(se,W,L,ye,"destout"):Ft(se,W,"destout",L,ye,!0):null;if(ht&&(!vt||wt)){if(!vt)return be(ht,t.standView,1,me,Ze);const ze=l.gthrough;try{for(let te=me;te<me+Ze;te++)if(l.gthrough=2,G=!0,be(wt,t.standView,1,te,1)<0||(l.gthrough=ze,G=!0,be(ht,t.standView,1,te,1)<0))return-1}finally{l.gthrough!==ze&&(l.gthrough=ze,G=!0)}return 1}if(!Xe||L||ws())return 0;i.glassMissing||(i.glassMissing=new Set),ht||(i.glassMissing.add(`${se}:${W}:premul:0:1`),ye&&i.glassMissing.add(`${se}:${W}:premul:1:1`)),vt&&!wt&&(i.glassMissing.add(`${se}:${W}:destout:0:1`),ye&&i.glassMissing.add(`${se}:${W}:destout:1:1`));const Oe=v+1+i.compInsts.length;for(let ze=me;ze<nt;ze++){const te=Ec(f,ze);te&&i.compInsts.push(te)}const he=v+1+i.compInsts.length-Oe;if(he===0)return 1;const ge=Ft(0,W,"premul");return ge?be(ge,t.standView,1,Oe,he):0},bt=(se,ye,me,Ze,nt)=>{const vt=ie[0],Xe=ie[1],ht=ie[0]+ie[2],wt=ie[1]+ie[3];let Oe=null,he=!1,ge=Ze;for(let ze=Ze;ze<nt;ze++){const te=ze*Z,_t=Math.round(f[te+5]);if(_t!==2&&!(_t===0&&Ki(f,te,o,A))||_t===0&&f[te+11]>0&&f[te+6]<=0&&(he||(he=!0,Oe=Ui("flat",W,L)),!Oe))continue;const Ie=Mr(ze,v,o,vt,Xe,ht,wt,bi,A);if(!(Ie<0)){if(ze>ge&&be(se,ye,me,ge,ze-ge)<0)return-1;if(Ie>0){let ut=null;for(let gt=0;gt<Ie;gt++){const ii=gt*5,Fi=bi[ii],rr=bi[ii+1],lr=bi[ii+2]-Fi,Ci=bi[ii+3]-rr;if(lr>0&&Ci>0){const St=bi[ii+4]===1&&Oe?Oe:se;if(St!==ut){if(Te(St,ye,me)<0)return-1;ut=St}j.setScissorRect(Fi,rr,lr,Ci),j.draw(6,1,0,ze)}}j.setScissorRect(ie[0],ie[1],ie[2],ie[3])}ge=ze+1}}return nt>ge&&be(se,ye,me,ge,nt-ge)<0?-1:1},fi=++l.glassSlotsClock,ir=(se,ye)=>{Hs.clear(),C=s,D=n,W=c,ie=se?[se[0],se[1],se[2],se[3]]:[0,0,m,a],l.cutOn=!!se,se&&(ot[0]=se[0],ot[1]=a-(se[1]+se[3]),ot[2]=se[2],ot[3]=se[3]);const me=2/(o>0?o:1),Ze=se?[se[0]/o-me,se[1]/o-me,(se[0]+se[2])/o+me,(se[1]+se[3])/o+me]:null;E=null,Qe.fill(0),He.fill(0),hi.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,wl(),G=!0;const nt=ye?{clearR:p,clearG:S,clearB:w,start:0,usedOpaqueFillClear:!1}:ns(f,v,m,a,o,p,S,w,K);if(ye){if(j?j.setScissorRect(ie[0],ie[1],ie[2],ie[3]):H("load"),be(P,t.standView,1,v,1,t.standOptBg)<0)return I(),-1}else H("clear",{r:nt.clearR,g:nt.clearG,b:nt.clearB,a:K});if(v===0)return 1;let vt=v;for(;vt>0&&Math.round(f[(vt-1)*Z+5])===12;)vt--;Y&&!l.donorPlanReady&&Cl(v,m/o,a/o,o);const Xe=Y&&v>0?l.donorOfBuf:null,ht=new Map,wt=new Set,Oe=[];let he=0,ge=0,ze=!1,te=nt.start;const _t=!!(M&&x&&!L&&!Y&&!R&&!_&&!h&&x.format===c&&x.sc===o&&x.minFlat===A);let pi=0;for(;te<v;){const Ie=Pt(f,te*Z)|0,ut=Math.round(f[te*Z+5]);if(ut===12){te++;continue}if(zl(ut)&&(ge=0),ut===14){if(Oe.length>=qs){he++,te++;continue}const B=te*Z,le=Math.abs(f[B+7]),Ce=le<=0&&f[B+6]>.5;if(Ce&&te+1<v&&Math.round(f[B+Z+5])===15){te+=2;continue}const[ee,Ee,fe,Pe]=Nn(f,B,le,o,m,a),Le=fe-ee,qe=Pe-Ee,Me=a-(Ee+qe);if(Le<=0||qe<=0||!Ce&&le<=0){Oe.push({px0:ee,py0:Ee,pb0:Me,w:Le,h:qe,sigma:Ce?-1:le,active:!1}),te++;continue}if(se&&Oe.length===0&&(fe+2<=se[0]||ee>=se[0]+se[2]+2||Pe+2<=se[1]||Ee>=se[1]+se[3]+2)){const $t=La(f,te,v,!0);if($t>=0){!Ce&&(!r.blPy||Le>r.blPyW||qe>r.blPyH)&&Aa(r,Le,qe,i),te=$t+1;continue}}const $e=Oe.length,Be={px0:ee,py0:Ee,pb0:Me,w:Le,h:qe,sigma:Ce?-1:le,active:!0};if(T&&!$e&&!Ce&&le>0&&Number.isFinite(le)&&Le>0&&qe>0){const $t=La(f,te,v);if(Be.bits=Yn(te,$t),Be.bits&&yc(r,Be,m,a,o)){Be.cachedLevel=r.blPyCache.k,Oe.push(Be),te=$t;continue}}const je=Vc(r,$e,m,a,i);Oe.push(Be),I(),C=je.tex,D=je.view,W="rgba8unorm",ie=[ee,Ee,Le,qe],l.cutOn=!0,ot[0]=ee,ot[1]=Me,ot[2]=Le,ot[3]=qe,H("clear",{r:0,g:0,b:0,a:0}),te++;continue}if(ut===15){if(he>0){he--,te++;continue}if(Oe.length===0){te++;continue}const B=Oe.pop();if(!B.active){te++;continue}const le=Oe.length,Ce=B.sigma<0;let ee=B.cachedLevel??0;if(B.cachedLevel===void 0){if(I(),!Ce){r.blPyCache=null,Aa(r,B.w,B.h,i);const Me=kl(B.sigma*o,3,!1);ee=Me.k;const $e=Me.sg,Be=[B.w,0,0,0],je=[B.h,0,0,0];for(let We=1;We<=3;We++)Be[We]=Be[We-1]+1>>1,je[We]=je[We-1]+1>>1;const $t=bs(L),Ti=$t&&tr($e);if($t&&(ee>=1||$e>.3&&Ti)){const We=t.blurCsPipes,ft=e.beginComputePass();if(ee===0){if(rt(ft,i,We.blurHv,r.blTex[le].view,m,a,B.px0,B.py0,B.w,B.h,r.blPy[0].view,B.w,B.h,$e,null,0,0,0,0,0,0,0,0,1)<0)return ft.end(),-1;ft.end()}else{for(let mt=1;mt<=ee;mt++){const sr=mt===1?r.blTex[le].view:r.blPy[mt-1].view,ar=mt===1?m:r.blPy[mt-1].w,Ir=mt===1?a:r.blPy[mt-1].h,Br=mt===1?B.px0:0,mi=mt===1?B.py0:0,vi=mt===ee&&$e>.3&&Ti?r.blPy[4]:r.blPy[mt],_i=mt===ee&&!($e>.3)?1:0;if(rt(ft,i,We.down2,sr,ar,Ir,Br,mi,Be[mt-1],je[mt-1],vi.view,Be[mt],je[mt],0,null,0,0,0,0,0,0,0,0,_i)<0)return ft.end(),-1}if($e>.3){if(Ti){if(rt(ft,i,We.blurHv,r.blPy[4].view,r.blPy[4].w,r.blPy[4].h,0,0,Be[ee],je[ee],r.blPy[ee].view,Be[ee],je[ee],$e,null,0,0,0,0,0,0,0,0,1)<0)return ft.end(),-1;ft.end()}else if(ft.end(),Ne(e,i,r.blPy[ee],Be[ee],je[ee],r.blPy[4],Be[ee],je[ee],2,$e,1,0,!0)<0||Ne(e,i,r.blPy[4],Be[ee],je[ee],r.blPy[ee],Be[ee],je[ee],2,$e,0,1,!0)<0)return-1}else ft.end()}}else{if(ol(e,i,r.blTex[le].view,r.blPy[0].view,"rgba8unorm",B.w,B.h,B.px0,B.py0)<0)return-1;for(let We=1;We<=ee;We++)if(Ne(e,i,r.blPy[We-1],Be[We-1],je[We-1],r.blPy[We],Be[We],je[We],1,0,0,0,!0)<0)return-1;if($e>.3&&(Ne(e,i,r.blPy[ee],Be[ee],je[ee],r.blPy[4],Be[ee],je[ee],2,$e,1,0,!0)<0||Ne(e,i,r.blPy[4],Be[ee],je[ee],r.blPy[ee],Be[ee],je[ee],2,$e,0,1,!0)<0))return-1}T&&B.bits&&r.blPy?.[ee]?.view&&!t.lost&&(r.blPyCache={px0:B.px0,py0:B.py0,pb0:B.pb0,w:B.w,h:B.h,sigma:B.sigma,tw:m,th:a,sc:o,blPyW:r.blPyW,blPyH:r.blPyH,k:ee,gamutP3:l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,bits:B.bits.slice()})}let qe=Oe.length-1;for(;qe>=0&&!Oe[qe].active;)qe--;if(qe>=0){const Me=Oe[qe];C=r.blTex[qe].tex,D=r.blTex[qe].view,W="rgba8unorm",ie=[Me.px0,Me.py0,Me.w,Me.h],l.cutOn=!0,ot[0]=Me.px0,ot[1]=Me.pb0,ot[2]=Me.w,ot[3]=Me.h}else C=s,D=n,W=c,ie=se?[se[0],se[1],se[2],se[3]]:[0,0,m,a],l.cutOn=!!se,se&&(ot[0]=se[0],ot[1]=a-(se[1]+se[3]),ot[2]=se[2],ot[3]=se[3])}const Ee=Ft(4,W,"premul",L);if(!Ee)return I(),0;const fe=new Float32Array(Z);if(fe.set(f.subarray(te*Z,(te+1)*Z)),fe[0]=B.px0/o,fe[1]=B.py0/o,fe[2]=B.w/o,fe[3]=B.h/o,fe[4]=0,fe[5]=4,fe[6]=0,fe[7]=0,fe[8]=1,fe[9]=1,fe[10]=1,Ce)fe[12]=B.px0/m,fe[13]=B.py0/a,fe[14]=B.w/m,fe[15]=B.h/a;else{const qe=1<<ee,Me=r.blPy[ee].w,$e=r.blPy[ee].h;fe[12]=0,fe[13]=0,fe[14]=B.w/(qe*Me),fe[15]=B.h/(qe*$e)}fe[20]=fe[21]=fe[22]=fe[23]=0,fe.fill(0,32,40);const Pe=v+1+i.compInsts.length;i.compInsts.push(fe);const Le=Ce?r.blTex[le].view:r.blPy[ee].view;if(be(Ee,Le,1,Pe,1)<0)return I(),-1;te++;continue}if(ut===8){let B=Math.round(f[te*Z+12]);B<0&&(B=0),te+1+B>v&&(B=v-te-1);const le=te*Z;if(B<=0||f[le+11]<=.001||f[le+2]<=0||f[le+3]<=0){te+=1+B;continue}const Ce=Ft(8,W,"premul",L);if(!Ce)return I(),0;l.glassDrawn=!0;const ee=Zi(),Ee=Math.max(f[le+7],0),fe=Math.max(f[le+14],0),Pe=Ee*3+fe+4;let Le=f[le],qe=f[le+1],Me=f[le]+f[le+2],$e=f[le+1]+f[le+3],Be=1e9,je=1e9,$t=-1e9,Ti=-1e9,kt=!1,We=!1;for(let pt=te+1;pt<te+1+B;pt++){const De=pt*Z,Fe=Math.round(f[De+5]);if(Fe===12||f[De+2]<=0||f[De+3]<=0)continue;Fe!==17&&f[De+32]!==0&&(kt=!0);const Mt=Fe===0&&f[De+23]<-.5&&f[De+21]===0&&f[De+22]===0,Ct=Fe===2?Math.abs(f[De+7])*3+(f[De+20]<=-2.5?14:2):Mt?f[De+23]<=-2.5?14:9:1,Ei=f[De]-Ct,nr=f[De+1]-Ct,or=f[De]+f[De+2]+Ct,cr=f[De+1]+f[De+3]+Ct;Ei<Le&&(Le=Ei),nr<qe&&(qe=nr),or>Me&&(Me=or),cr>$e&&($e=cr),Ei<Be&&(Be=Ei),nr<je&&(je=nr),or>$t&&($t=or),cr>Ti&&(Ti=cr),We=!0}if(!We){te+=1+B;continue}let ft=f[le]-Pe,mt=f[le+1]-Pe,sr=f[le]+f[le+2]+Pe,ar=f[le+1]+f[le+3]+Pe;if(!kt&&f[le+32]===0){const pt=Ee*3+2;if(ft=Math.max(ft,Be-pt),mt=Math.max(mt,je-pt),sr=Math.min(sr,$t+pt),ar=Math.min(ar,Ti+pt),sr<=ft||ar<=mt){te+=1+B;continue}}else ft=Le-Pe,mt=qe-Pe,sr=Me+Pe,ar=$e+Pe;const Ir=Math.floor(ft*ee)/ee,Br=Math.floor(mt*ee)/ee,mi=Math.min(Math.max(1,Math.ceil((sr-Ir)*ee)),Math.max(ta(),2048)),vi=Math.min(Math.max(1,Math.ceil((ar-Br)*ee)),Math.max(ea(),2048));if(Ze&&!Oe.length&&!Ys(O||(O=$s(Xs(v))),te,Ze)){for(let pt=te+1;pt<=te+B;pt++){const De=pt*Z,Fe=Math.round(f[De+5]);if(Fe===5||Fe===6||Fe===8||Fe===9||Fe===12||Fe===14||Fe===15)continue;const Mt=Pt(f,De)|0;Mt>0&&(Mt<=Li||Mt>st)&&!wi(Mt)?.wgpuView&&(l.drewMissing=!0)}(!r.lensLv||mi>r.lensW||vi>r.lensH)&&Ga(r,mi,vi,i),te+=1+B;continue}Ga(r,mi,vi,i),I();const _i=e.beginRenderPass({colorAttachments:[{view:r.lensLv[0].view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});_i.setViewport(0,0,mi,vi,0,1),_i.setScissorRect(0,0,mi,vi);const q0=Qr();let gi=te+1,ln=te+1+B,sn=!0;for(;gi<ln;){const pt=Pt(f,gi*Z)|0,De=Math.round(f[gi*Z+5]);if(De===5||De===6||De===8||De===9||De===12||De===14||De===15||pt<0){gi++;continue}let Fe=gi+1;const Mt=Yi(f,gi*Z,De);for(;Fe<ln&&(Pt(f,Fe*Z)|0)===pt&&Math.round(f[Fe*Z+5])===De&&Yi(f,Fe*Z,De)===Mt;)Fe++;let Ct=(el&1<<De)!==0;if(Ct){for(let li=gi;li<Fe;li++)if(!Kt(f,li*Z,De)){Ct=!1;break}}const Ei=Ft(De,"rgba8unorm","premul",L,Ct,Mt);if(!Ei){sn=!1,gi=Fe;continue}let nr=t.standView,or=1,cr=!1,nn=null;if(pt>0){const li=wi(pt);nn=li;const Gs=kr(li,pt<=Li&&li&&li.mips?li.mips:1,q);Gs?(nr=Gs.view,or=Gs.mips):pt>Li?(pt>st&&(l.drewMissing=!0),cr=!0):l.drewMissing=!0}if(!cr){const li=ae(mi/ee,vi/ee,ee,or,Ir,Br,0,$(pt,nn));if(li<0)return _i.end(),-1;_i.setPipeline(Ei),_i.setBindGroup(0,q0,[li*t.uboStride]),_i.setBindGroup(1,ss(nr)),_i.setBindGroup(2,t.standOptBg),_i.draw(6,Fe-gi,0,gi)}gi=Fe}if(_i.end(),!sn)return 0;const Gt=[mi,mi+1>>1,(mi+1>>1)+1>>1],At=[vi,vi+1>>1,(vi+1>>1)+1>>1],an=Ee*ee;let{k:Re,sg:xi}=kl(an,2,!0),Oi=r.lensLv[0];if(an>.25){const pt=bs(L),De=pt&&tr(xi);if(pt&&(Re>0||xi>.3)){const Fe=t.blurCsPipes,Mt=e.beginComputePass();for(let Ct=1;Ct<=Re;Ct++){const Ei=Ct===Re&&xi>.3&&De?r.lensLv[3]:r.lensLv[Ct];if(rt(Mt,i,Fe.down2,r.lensLv[Ct-1].view,r.lensLv[Ct-1].w,r.lensLv[Ct-1].h,0,0,Gt[Ct-1],At[Ct-1],Ei.view,Gt[Ct],At[Ct])<0)return Mt.end(),-1}if(xi>.3)if(De){if(Re===0){if(rt(Mt,i,Fe.blurHv,r.lensLv[0].view,r.lensLv[0].w,r.lensLv[0].h,0,0,Gt[0],At[0],r.lensLv[3].view,Gt[0],At[0],xi)<0)return Mt.end(),-1;Oi=r.lensLv[3]}else{if(rt(Mt,i,Fe.blurHv,r.lensLv[3].view,r.lensLv[3].w,r.lensLv[3].h,0,0,Gt[Re],At[Re],r.lensLv[Re].view,Gt[Re],At[Re],xi)<0)return Mt.end(),-1;Oi=r.lensLv[Re]}Mt.end()}else{if(Mt.end(),Ne(e,i,r.lensLv[Re],Gt[Re],At[Re],r.lensLv[3],Gt[Re],At[Re],2,xi,1,0)<0||Ne(e,i,r.lensLv[3],Gt[Re],At[Re],r.lensLv[Re],Gt[Re],At[Re],2,xi,0,1)<0)return-1;Oi=r.lensLv[Re]}else Mt.end(),Oi=r.lensLv[Re]}else{for(let Fe=1;Fe<=Re;Fe++)if(Ne(e,i,r.lensLv[Fe-1],Gt[Fe-1],At[Fe-1],r.lensLv[Fe],Gt[Fe],At[Fe],1,0,0,0)<0)return-1;if(xi>.3&&(Ne(e,i,r.lensLv[Re],Gt[Re],At[Re],r.lensLv[3],Gt[Re],At[Re],2,xi,1,0)<0||Ne(e,i,r.lensLv[3],Gt[Re],At[Re],r.lensLv[Re],Gt[Re],At[Re],2,xi,0,1)<0))return-1;Oi=r.lensLv[Re]}}else Re=0,Oi=r.lensLv[0];const F0=E,O0=Float32Array.from(Qe),E0=Float32Array.from(He);E=Oi.view;const gl=Oi.w,xl=Oi.h,bl=1<<Re;if(Qe[0]=ee/bl/gl,Qe[1]=ee/bl/xl,Qe[2]=-(Ir*ee)/bl/gl,Qe[3]=-(Br*ee)/bl/xl,He[0]=.5/gl,He[1]=.5/xl,He[2]=(Gt[Re]-.5)/gl,He[3]=(At[Re]-.5)/xl,G=!0,be(Ce,t.standView,1,te,1)<0)return I(),-1;E=F0,Qe.set(O0),He.set(E0),G=!0,te+=1+B;continue}const gt=ut===9;if(Ie<0){let B=te+1;for(;B<v&&(Pt(f,B*Z)|0)===Ie;){const ee=Math.round(f[B*Z+5]);if(ee===8||ee===14||ee===15||ee!==ut)break;B++}const le=Ie!==ge;l.glassDrawn=!0;const Ce=le&&se&&!Oe.length&&Xi.get(te);if(Ce&&Ce.end===B&&!js.has(Ie)&&Kn(Ce.m,2)){Ll(te,null),ge=Ie,ze=!1,te=B;continue}if(le){const ee=On(te,B,v,Xe,!1,!!(k&&K<.999));if(!ee)Ll(te,null),ze=!1,ge=Ie;else{const Ee=[ta(),ea(),Zi(),p,S,w,K,T?1:0];let fe=D===n?ur.get(te):null,Pe=fe||to(te,v,vt,ee,Xe);!fe&&Pe&&(fe=Ea(r,ee,Ee,te));let Le=!1,qe=-1;if(fe)fe.lastFrame=fi,qe=r.glassSlots.indexOf(fe);else{if(Le=!0,I(),Hc(e,i,r,D,W,m,a,ee,L)<0)return-1;const Be=Kc(e,r,ee,fi,wt,i);fe=Be.slot,qe=Be.idx;const je=!l.cutOn||ee.px0>=ot[0]&&ee.px0+ee.w<=ot[0]+ot[2]&&ee.pb0>=ot[1]&&ee.pb0+ee.h<=ot[1]+ot[3];Pe&&!l.drewMissing&&je&&(Yc(fe,ee,Ee,te),fe.valid||(Pe=!1))}Ll(te,fe),E=Wc(ee,fe.view,fe.bw,fe.bh);const Me=Le&&(Pe||!l.adSameAgain),$e=Mn(te,v,ee,Me,fe.tex,l.adCurDt,l.adFrameSerial,Le&&!Me,fe.valid?fe.key:null);if($e.length&&(I(),jc(e,i,r,E,$e,l.adCurDt)<0)||l.adMode>0&&$c(e,i,r,E,te,B,v,Me,l.adCurDt,l.adFrameSerial,Xe,I)<0)return-1;wl(),G=!0,ze=!0,ge=Ie,Oe.length===0&&qe>=0&&js.has(Ie)&&(wt.add(qe),ht.set(Ie,{btView:E,map:Float32Array.from(Qe),uvc:Float32Array.from(He)}))}}if(ze){if(Oe.length===0){const Ee=l.adCurMask;zn(te,B,hi,l.adFrameSerial,le),l.adCurMask!==Ee&&(G=!0)}const ee=ut===6&&f[te*Z+23]>0;if(ut===6&&!ee){let Ee=te;for(;Ee<B;){const fe=Tl(Ee*Z);let Pe=Ee+1;for(;Pe<B&&Tl(Pe*Z)===fe;)Pe++;let Le=(el&1<<fe)!==0;if(Le){for(let Me=Ee;Me<Pe;Me++)if(!Kt(f,Me*Z,fe,o)){Le=!1;break}}const qe=Ae(fe,Le,Ee,Pe-Ee,Pe,l.gthrough>.5);if(qe!==1)return I(),qe;Ee=Pe}}else{const Ee=ee?1:B-te;let fe=(el&1<<ut)!==0;if(fe){for(let Le=te;Le<te+Ee;Le++)if(!Kt(f,Le*Z,ut,o)){fe=!1;break}}const Pe=Ae(ut,fe,te,Ee,B,(ut===6||ut===5&&f[te*Z+22]<-.5)&&l.gthrough>.5);if(Pe!==1)return I(),Pe}}te=B;continue}const ii=Ie===0&&ut===0&&l.fastRectOn?Ui("rect",W,L):null,Fi=Ie===0&&ut===1?Ui("glyph",W,L):null,rr=!!(ii||Ie===0&&l.fastRectOn&&t.fastPipes.has("rect:"+W)),lr=!!(Fi||Ie===0&&t.fastPipes.has("glyph:"+W)),Ci=Ut(-1,W,"premul",!1,!1);let St=null;if(_t&&Oe.length===0&&W===c&&(l.fastRectOn&&t.fastPipes.has("rect:"+W))===x.fastRectReady&&t.fastPipes.has("glyph:"+W)===x.fastGlyphReady&&Ci===x.allowMulti){for(;pi<M.length&&M[pi].start<te;)pi++;pi<M.length&&M[pi].start===te&&(St=M[pi++])}St||(St=fs(f,te,v,o,Xe,rr,lr,Ci,A)),St.wantMulti&&!Ci&&l.firstFrameSubmitted&&Je(-1,W,"premul",!1,!1,!1);const zr=St.end;let Ue=te,we=St.end;if(St.fastTag==="rect"){for(;Ue<we&&f[Ue*Z+11]===0;)Ue++;if(Ue===we){te=zr;continue}for(;f[(we-1)*Z+11]===0;)we--}const Ve=Xe?Xe[te]:0;if(Ze&&Oe.length===0&&!gt&&ut!==17&&(Ie===0||Ie>Li&&Ie<=st||wi(Ie)?.wgpuView)){const B=O||(O=$s(Xs(v)));let le=!1;for(let Ce=Ue;Ce<we;Ce++)if(Ys(B,Ce,Ze)){le=!0;break}if(!le){te=zr;continue}}let Se=!1,ri=null,Ot=null,Ke=null;if(Ve<0){const B=ht.get(Ve);B&&(ri=E,Ot=Float32Array.from(Qe),Ke=Float32Array.from(He),E=B.btView,Qe.set(B.map),He.set(B.uvc),G=!0,Se=!0)}const Et=()=>{Se&&(E=ri,Qe.set(Ot),He.set(Ke),G=!0)},Ht=gt?"destout":"premul";let jt=null;if(St.fastTag==="rect")jt=ii;else if(St.fastTag==="glyph")jt=Fi;else{let B=St.pipeKind;Ie===0&&!St.multi&&!St.runCore&&!gt&&Ci&&Mi(f,te*Z,B)&&!Ut(B,W,Ht,!1,!1)&&(l.firstFrameSubmitted&&Je(B,W,Ht,!1,!1,!1),B=-1);let le=!gt&&St.allShort;B===-1&&le&&!Ut(-1,W,Ht,!0,!1)&&(l.firstFrameSubmitted&&Je(-1,W,Ht,!1,!0,!1),le=!1),jt=Ft(B,W,Ht,L,le,St.runCore)}if(!jt)return Et(),I(),0;let Pi=t.standView,di=1,lt=!1,Ye=null;if(!gt&&Ie>0){const B=wi(Ie);Ye=B;const le=kr(B,Ie<=Li&&B&&B.mips?B.mips:1,q);le?(Pi=le.view,di=le.mips):Ie>Li?(Ie>st&&(l.drewMissing=!0),lt=!0):l.drewMissing=!0}if(!lt){const B=gt?U:$(Ie,Ye);if((l.stripsOn&&Ie===0&&!gt&&St.bandableCount>0?bt(jt,Pi,di,Ue,we):be(jt,Pi,di,Ue,we-Ue,null,B))<0)return Et(),I(),-1}Et(),te=zr}return D!==n&&I(),1};if(!y){if(_r()&&!Y&&!R&&!_&&!h&&!L){C=s,D=n,W=c,ie=[0,0,m,a],l.cutOn=!1,E=null,Qe.fill(0),He.fill(0),hi.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,wl(),G=!0;const ye=ns(f,v,m,a,o,p,S,w,K);let me=ye.start;const Ze=me,nt=l.fastRectOn?Ui("rect",W,!1):null,vt=Ui("glyph",W,!1),Xe=!!nt,ht=!!vt,wt=Ut(-1,W,"premul",!1,!1),Oe=!!(M&&x&&x.format===W&&x.sc===o&&x.fastRectReady===Xe&&x.fastGlyphReady===ht&&x.allowMulti===wt&&x.minFlat===A);let he=0;const ge=[],ze=[],te=[];let _t=null,pi=0,Ie=0,ut=!0,gt=!1;const ii=m/o,Fi=a/o;let rr=null,lr=!1;const Ci=(Ue,we)=>{for(let Ve=Ue;Ve<we;Ve++){const Se=Ve*Z,ri=Math.round(f[Se+5]);if(ri!==2&&!(ri===0&&Ki(f,Se,o,A)))continue;if(ri===0&&f[Se+11]>0&&f[Se+6]<=0){if(lr||(lr=!0,rr=Ui("flat",W,!1)),Mr(Ve,v,o,0,0,m,a,bi,A)>=0){if(rr)return!0;gt=!0}}else if(Mr(Ve,v,o,0,0,m,a,bi,A)>=0)return!0}return!1};for(;me<v;){const Ue=Pt(f,me*Z)|0,we=Math.round(f[me*Z+5]);if(we===12){me++;continue}const Ve=we===9;Ue===0&&we===0&&l.fastRectOn&&!Xe&&(gt=!0),Ue===0&&we===1&&!ht&&(gt=!0);let Se=null;if(Oe){for(;he<M.length&&M[he].start<me;)he++;he<M.length&&M[he].start===me&&(Se=M[he++])}Se||(Se=fs(f,me,v,o,null,Xe,ht,wt,A)),Se.wantMulti&&!wt&&(gt=!0,l.firstFrameSubmitted&&Je(-1,W,"premul",!1,!1,!1)),Se.multi&&(l.fastRectOn&&!Xe||!ht)&&(gt=!0);const ri=Se.end;let Ot=me,Ke=Se.end;if(Se.fastTag==="rect"){for(;Ot<Ke&&f[Ot*Z+11]===0;)Ot++;if(Ot===Ke){me=ri;continue}for(;f[(Ke-1)*Z+11]===0;)Ke--}const Et=Ve?"destout":"premul";let Ht=null,jt=Se.pipeKind,Pi=!1;if(Se.fastTag==="rect")Ht=nt;else if(Se.fastTag==="glyph")Ht=vt;else{let le=Se.pipeKind;Ue===0&&!Se.multi&&!Se.runCore&&!Ve&&wt&&Mi(f,me*Z,le)&&!Ut(le,W,Et,!1,!1)&&(gt=!0,l.firstFrameSubmitted&&Je(le,W,Et,!1,!1,!1),le=-1);let Ce=!Ve&&Se.allShort;le===-1&&Ce&&!Ut(-1,W,Et,!0,!1)?(gt=!0,l.firstFrameSubmitted&&Je(-1,W,Et,!1,!0,!1),Ce=!1):Ce&&!Ut(le,W,Et,!0,Se.runCore)&&(gt=!0),jt=le,Pi=Ce,Ht=Ft(le,W,Et,!1,Ce,Se.runCore)}if(!Ht)return 0;let di=t.standView,lt=1,Ye=!1,B=null;if(!Ve&&Ue>0){const le=wi(Ue);B=le;const Ce=kr(le,Ue<=Li&&le&&le.mips?le.mips:1,q);if(_t||(_t=new Set),!_t.has(Ue)){_t.add(Ue);const ee=Ue<=st?le&&le.gamutP3?1:0:le&&le.gamutP3!==void 0?le.gamutP3?1:0:U;te.push({tid:Ue,view:Ce?Ce.view:null,mips:Ce?Ce.mips:0,gamutP3:ee})}Ce?(di=Ce.view,lt=Ce.mips):Ue>Li?(Ue>st&&(l.drewMissing=!0),Ye=!0):l.drewMissing=!0}if(!Ye){const le=Ve?U:$(Ue,B),Ce=Ke-Ot,ee=Ce>=Rr&&!Ve&&!Se.runCore&&(Se.fastTag==="rect"||Se.fastTag==="glyph"||hr(jt));let Ee=!1;if(ee){const fe=Dc(!1),Pe=Se.fastTag?Gc(Se.fastTag,W):Ac(jt,W,Et,Pi);if(fe&&Pe){let Le=Ot,qe=!0;for(;Le<Ke;){const Me=Math.min(po,Ke-Le),$e=Me+Rl-1>>>8,Be=hs(pi+Me,Ie+$e,i.cullCursor+1);if(Be===0){qe=!1;break}Be===2&&(i.grew=!0);const je=i.cullCursor++,$t=Ie,Ti=pi;Ie+=$e,pi+=Me;const kt=je*t.cullUboFloats,We=t.cullUboU32,ft=t.cullUboCpu;We[kt+0]=Le>>>0,We[kt+1]=Me>>>0,We[kt+2]=$e>>>0,We[kt+3]=Ti>>>0,We[kt+4]=je>>>0,We[kt+5]=$t>>>0,ft[kt+6]=ii,ft[kt+7]=Fi,ft[kt+8]=o,ft[kt+9]=0,ft[kt+10]=0,ft[kt+11]=ii,ft[kt+12]=Fi,We[kt+13]=0,We[kt+14]=0,We[kt+15]=0,ze.push({uboSlot:je,wgCount:$e}),ge.push({pipe:Pe,imgView:di,mips:lt,start:0,count:0,indirectOff:je*16,cullBase:Ti,gamutFlags:le,bandable:!1,uboSlot:-1}),Le+=Me}if(!qe&&Le<Ke){const Me=l.stripsOn&&Ue===0&&!Ve&&Se.bandableCount>0&&Ci(Le,Ke);Me&&(ut=!1),ge.push({pipe:Ht,imgView:di,mips:lt,start:Le,count:Ke-Le,indirectOff:-1,cullBase:0,gamutFlags:le,bandable:Me,uboSlot:-1})}Ee=!0}else{const Le=Se.fastTag?`fast:${Se.fastTag}:${W}`:`basic:${jt}:${W}:${Et}:${Pi?1:0}`;!t.cullCsFailed&&!t.cullRenderFailed.has(Le)&&(gt=!0)}}if(!Ee){const fe=l.stripsOn&&Ue===0&&!Ve&&Se.bandableCount>0&&Ci(Ot,Ke);fe&&(ut=!1),ge.push({pipe:Ht,imgView:di,mips:lt,start:Ot,count:Ce,indirectOff:-1,cullBase:0,gamutFlags:le,bandable:fe,uboSlot:-1})}}me=ri}if(i.grew)return r&&(r.solidBundle=null),1;if(ze.length>0){const Ue=Ua(),we=e.beginComputePass();we.setPipeline(t.cullCsPipes.count);for(let Ve=0;Ve<ze.length;Ve++){const Se=ze[Ve];we.setBindGroup(0,Ue,[Se.uboSlot*t.cullUboStride]),we.dispatchWorkgroups(Se.wgCount,1,1)}we.setPipeline(t.cullCsPipes.scan);for(let Ve=0;Ve<ze.length;Ve++){const Se=ze[Ve];we.setBindGroup(0,Ue,[Se.uboSlot*t.cullUboStride]),we.dispatchWorkgroups(1,1,1)}we.setPipeline(t.cullCsPipes.scatter);for(let Ve=0;Ve<ze.length;Ve++){const Se=ze[Ve];we.setBindGroup(0,Ue,[Se.uboSlot*t.cullUboStride]),we.dispatchWorkgroups(Se.wgCount,1,1)}we.end()}if(ge.length===0)return r&&(r.solidBundle=null),H("clear",{r:ye.clearR,g:ye.clearG,b:ye.clearB,a:K}),I(),1;if(ut&&r&&r.firstValidated&&!g&&typeof d.createRenderBundleEncoder=="function"){let Ue=-1,we=-1,Ve=-1,Se=-1;for(let lt=0;lt<ge.length;lt++){const Ye=ge[lt];if(Se<0||Ye.mips!==Ue||Ye.cullBase!==we||Ye.gamutFlags!==Ve){if(Se=ae(ii,Fi,o,Ye.mips,0,0,Ye.cullBase,Ye.gamutFlags),Se<0)return r.solidBundle=null,-1;Ue=Ye.mips,we=Ye.cullBase,Ve=Ye.gamutFlags}Ye.uboSlot=Se}if(i.grew)return r.solidBundle=null,1;const ri=t.cullIdxBuf||t.cullDummyIdxBuf,Ot=ve(),Ke=r.solidBundle;let Et=!!(Ke&&Ke.fmt===c&&Ke.gen===t.gen&&Ke.gamutP3===U&&Ke.instBuf===t.instBuf&&Ke.uboBuf===t.uboBuf&&Ke.atlasView===t.atlasView&&Ke.cullIdxBuf===ri&&Ke.indirectBuf===t.indirectBuf&&Ke.optBg===Ot&&Ke.W===m&&Ke.Hh===a&&Ke.sc===o&&Ke.ops.length===ge.length);if(Et)for(let lt=0;lt<ge.length;lt++){const Ye=Ke.ops[lt],B=ge[lt];if(Ye.pipe!==B.pipe||Ye.imgView!==B.imgView||Ye.mips!==B.mips||Ye.start!==B.start||Ye.count!==B.count||Ye.indirectOff!==B.indirectOff||Ye.uboSlot!==B.uboSlot||Ye.cullBase!==B.cullBase||Ye.gamutFlags!==B.gamutFlags){Et=!1;break}}const Ht=!!(l.firstFrameSubmitted&&!l.drewMissing&&!l.missing&&!gt&&l.gadN===0),jt=i.uboCursor,Pi=i.cullCursor,di=lt=>{const Ye=jt*t.uboFloats,B=Ye>0?new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,Ye).slice():null,le=Pi*t.cullUboFloats,Ce=le>0&&t.cullUboU32?t.cullUboU32.slice(0,le):null;return{bundle:lt,fmt:c,gen:t.gen,gamutP3:U,instBuf:t.instBuf,uboBuf:t.uboBuf,atlasView:t.atlasView,cullIdxBuf:ri,indirectBuf:t.indirectBuf,cullUboBuf:ze.length>0?t.cullUboBuf:null,wgCountsBuf:ze.length>0?t.wgCountsBuf:null,wgOffsetsBuf:ze.length>0?t.wgOffsetsBuf:null,optBg:Ot,W:m,Hh:a,sc:o,n:v,cssW:l.cssW,cssH:l.cssH,r:p,g:S,b:w,clearR:ye.clearR,clearG:ye.clearG,clearB:ye.clearB,usedOpaqueFillClear:ye.usedOpaqueFillClear,glassLightAngle:l.glassLightAngle,firstClearSkipped:Ze,stripsOn:l.stripsOn,minFlat:A,fastRectOn:l.fastRectOn,fastRectReady:Xe,fastGlyphReady:ht,flatReady:t.fastPipes.has("flat:"+W),allowMulti:wt,cullCsReady:t.cullCsReady,fullyUpgraded:Ht,cullJobs:ze,cullCount:Pi,cullUboSnapshot:Ce,uboCount:jt,uboSnapshot:B,usedTids:te,ops:ge}};if(Et)r.solidBundle=di(Ke.bundle);else{const lt=d.createRenderBundleEncoder({colorFormats:[c]}),Ye=Qr();let B=null,le=null,Ce=-1,ee=!1;for(let fe=0;fe<ge.length;fe++){const Pe=ge[fe];Pe.pipe!==B&&(lt.setPipeline(Pe.pipe),B=Pe.pipe),Pe.uboSlot!==Ce&&(lt.setBindGroup(0,Ye,[Pe.uboSlot*t.uboStride]),Ce=Pe.uboSlot);const Le=Pe.imgView||t.standView;Le!==le&&(lt.setBindGroup(1,ss(Le)),le=Le),ee||(lt.setBindGroup(2,Ot),ee=!0),Pe.indirectOff>=0?lt.drawIndirect(t.indirectBuf,Pe.indirectOff):lt.draw(6,Pe.count,0,Pe.start)}const Ee=lt.finish();r.solidBundle=di(Ee)}return H("clear",{r:ye.clearR,g:ye.clearG,b:ye.clearB,a:K}),j.executeBundles([r.solidBundle.bundle]),I(),1}r&&(r.solidBundle=null);const zr=ve();H("clear",{r:ye.clearR,g:ye.clearG,b:ye.clearB,a:K});for(let Ue=0;Ue<ge.length;Ue++){const we=ge[Ue];if(we.indirectOff>=0){if(Te(we.pipe,we.imgView,we.mips,zr,we.cullBase,we.gamutFlags)<0)return I(),-1;j.drawIndirect(t.indirectBuf,we.indirectOff)}else if(we.bandable){if(bt(we.pipe,we.imgView,we.mips,we.start,we.start+we.count)<0)return I(),-1}else if(be(we.pipe,we.imgView,we.mips,we.start,we.count,zr,we.gamutFlags)<0)return I(),-1}return I(),1}r&&(r.solidBundle=null);const se=ir(null,!1);return I(),se}if(r&&(r.solidBundle=null),y.length>0)for(const se of y){const ye=ir(se,!0);if(ye!==1)return I(),ye}return I(),1}function ul(e,i,r,s,n,c){return ai(0,()=>ei(e,!0))&&l.rendering&&!l.cb&&l.activeBackendKind==="webgl2"?io.present(i,r,s,n,c):"fallback"}function Xc(e,i,r,s=1,n=!1){let c=-1;const m=!!(n&&s<.999),a=tl(),o=l.fastRectOn?Ui("rect",r,!1):null,f=Ui("glyph",r,!1),v=l.fastRectOn&&r!=="rgba8unorm"?t.fastPipes.get("rect:rgba8unorm")||null:o,p=r!=="rgba8unorm"?t.fastPipes.get("glyph:rgba8unorm")||null:f,S=Ut(-1,r,"premul",!1,!1);let w=!!(o||Ft(0,r,"premul",!1,!1,!1)),y=0,K=0,L=0,Y=0,q=0,R=0,_=0,g=!1,h=!1,M=!1,x=!1;const T=[];let k=!0,P=0,A=0,U=-1,$=0,ae=0,O=o?0:1,C=0,D=0,W=0,ie=0,E=0,j=0,ne=0;const ce=[0,0,0,0,0,0,0,0],N=(X,re,J,G,I=!1)=>{hr(X)||(I=!0);const H=1<<(X===-1?30:X),de=re?"rgba8unorm":r;if(J==="destout"){const ve=(re?4:0)|(I?2:0)|(G?1:0);if((ce[ve]&H)!==0)return;if(ce[ve]|=H,G){if(Ut(X,de,J,!0,I))return;l.firstFrameSubmitted&&Je(X,de,J,!1,!0,I),N(X,re,J,!1,I);return}Ft(X,de,J,!1,!1,I)||(w=!1);return}if(G){if(re)if(I){if((ne&H)!==0)return;ne|=H}else{if((E&H)!==0)return;E|=H}else if(I){if((W&H)!==0)return;W|=H}else{if((C&H)!==0)return;C|=H}if(Ut(X,de,J,!0,I))return;l.firstFrameSubmitted&&Je(X,de,J,!1,!0,I),N(X,re,J,!1,I);return}if(re)if(I){if((j&H)!==0)return;j|=H}else{if((ie&H)!==0)return;ie|=H}else if(I){if((D&H)!==0)return;D|=H}else{if((O&H)!==0)return;O|=H}Ft(X,de,J,!1,!1,I)||(w=!1)},V=(X,re,J,G=!1)=>{const I=(G||X!==5)&&(x||m);if(ws())N(X,re,"premul",J,!0),I&&N(X,re,"destout",J,!0);else{const H=re?"rgba8unorm":r;cl(X,H,!1,J,"premul"),I&&cl(X,H,!1,J,"destout"),(!Ut(X,H,"premul",!1,!0)||I&&!Ut(X,H,"destout",!1,!0))&&(L++,N(0,re,"premul",!1))}};for(let X=0;X<i;){const re=X*Z,J=Math.round(e[re+5]);if(J===12){X++;continue}if(J<0||J>21||!Gl.has(J)){c=J;break}const G=Pt(e,re)|0;G<0?(g=!0,G!==A&&(K++,A=G)):zl(J)&&(A=0);const I=P>0;if(J===14){g=!0,h=!0,U=-1;const Ae=Math.abs(e[re+7]),bt=Ae<=0&&e[re+6]>.5;P<qs&&(bt||Ae>0)&&P++,X++;continue}if(J===15){g=!0,h=!0,U=-1,y++,P>0&&P--,N(4,P>0,"premul",!1),X++;continue}if(J===8){g=!0,U=-1,Y++,q++,N(8,I,"premul",!1);let Ae=Math.round(e[re+12]);Ae<0&&(Ae=0),X+1+Ae>i&&(Ae=i-X-1);let bt=-1,fi=0,ir=!1;for(let se=X+1;se<X+1+Ae;se++){const ye=se*Z,me=Math.round(e[ye+5]);if(me===12){bt=-1,fi=0,ir=!1;continue}if(me<0||me>21||!Gl.has(me)){c=me;break}const Ze=Pt(e,ye)|0;if(me===9&&(x=!0),me===5||me===6||me===8||me===9||me===14||me===15||Ze<0){bt=-1,fi=0,ir=!1;continue}const nt=Yi(e,ye,me);(me!==bt||Ze!==fi||nt!==ir)&&(q++,bt=me,fi=Ze,ir=nt),(me===7||me===2)&&e[ye+23]<0&&e[ye+6]!==0&&(M=!0),N(me,!0,"premul",Kt(e,ye,me,l.dpr),nt)}if(c>=0)break;X+=1+Ae;continue}if((J===5||J===6)&&(g=!0),J===9&&(x=!0),G<0){if((J===7||J===2)&&e[re+23]<0&&e[re+6]!==0&&(M=!0),J===6&&e[re+23]<=0){const Ae=Tl(re);(Ae!==U||G!==$)&&(q++,U=Ae,$=G,ae=0),V(Ae,I,Kt(e,re,Ae,l.dpr))}else(J!==U||G!==$)&&(q++,U=J,$=G,ae=0),J===5||J===6?V(J,I,Kt(e,re,J,l.dpr),J===5&&e[re+22]<-.5):N(J,I,J===9?"destout":"premul",J!==9&&Kt(e,re,J,l.dpr),!0);X++;continue}U=-1,$=0,ae=0;const H=!!(I?v:o),de=!!(I?p:f),ve=I?"rgba8unorm":r,Te=I?Ut(-1,ve,"premul",!1,!1):S,be=fs(e,X,i,l.dpr,null,H,de,Te,a);if(be.wantMulti&&!Te&&l.firstFrameSubmitted&&Je(-1,ve,"premul",!1,!1,!1),q++,R+=be.bandableCount,!be.multi)for(let Ae=X;Ae<be.end;Ae++){const bt=Ae*Z;e[bt+23]<0&&(_++,(J===7||J===2)&&e[bt+6]!==0&&(M=!0))}if(k&&(g||h||Y>0||M||I?k=!1:T.push(be)),!be.fastTag){const Ae=be.pipeKind===9?"destout":"premul";let bt=be.pipeKind;G===0&&!be.multi&&!be.runCore&&bt!==9&&Te&&Mi(e,X*Z,bt)&&!Ut(bt,ve,Ae,!1,!1)&&(l.firstFrameSubmitted&&Je(bt,ve,Ae,!1,!1,!1),bt=-1);let fi=bt!==9&&be.allShort;bt===-1&&fi&&!Ut(-1,ve,Ae,!0,!1)&&(l.firstFrameSubmitted&&Je(-1,ve,Ae,!1,!0,!1),fi=!1),N(bt,I,Ae,fi,be.runCore)}X=be.end}const ue=k&&!g&&!h&&Y===0&&!M&&c<0;return{unsupKind:c,ready:w,blurPops:y,glassCaptures:K,glassFills:L,lensCount:Y,runCount:q,bandable:R,adaptiveNonGlass:_,hasGlass:g,hasBlurLayer:h,hasLens:Y>0,hasVeil:M,runs:ue?T:null,runsMeta:ue?{format:r,sc:l.dpr,fastRectReady:!!o,fastGlyphReady:!!f,allowMulti:S,minFlat:a}:null}}function Ia(e,i,r){let s=t.uboShadowValid&&t.uboShadowWin===r&&t.uboShadowLen===i&&t.uboShadowU32&&t.uboShadowU32.length>=i;if(s){const n=t.uboShadowU32;for(let c=0;c<i;c++)if(e[c]!==n[c]){s=!1;break}}s||((!t.uboShadowU32||t.uboShadowU32.length<i)&&(t.uboShadowU32=new Uint32Array(Math.max(i,t.uboCapSlots*t.uboFloats))),t.uboShadowU32.set(e,0),t.uboShadowLen=i,t.uboShadowWin=r,t.uboShadowValid=!0,xe.writeBuffer(t.uboBuf,0,e,0,i))}function Ba(e,i,r){let s=t.cullUboShadowValid&&t.cullUboShadowWin===r&&t.cullUboShadowLen===i&&t.cullUboShadowU32&&t.cullUboShadowU32.length>=i;if(s){const n=t.cullUboShadowU32;for(let c=0;c<i;c++)if(e[c]!==n[c]){s=!1;break}}s||((!t.cullUboShadowU32||t.cullUboShadowU32.length<i)&&(t.cullUboShadowU32=new Uint32Array(Math.max(i,t.cullUboCap*t.cullUboFloats))),t.cullUboShadowU32.set(e,0),t.cullUboShadowLen=i,t.cullUboShadowWin=r,t.cullUboShadowValid=!0,xe.writeBuffer(t.cullUboBuf,0,e,0,i))}function Jc(e,i,r,s,n,c,m,a){if(c||!_r()||!(i>0))return null;const o=xo(e),f=o==="Float32Array"&&(e.byteOffset&3)===0,v=o==="Float64Array";if(!f&&!v)return null;const p=i*Z,S=p+Z;if(e.length<p)return null;const w=l.wgpuWin,y=w&&w.solidBundle,K=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;if(!y||!y.fullyUpgraded||y.n!==i||y.fmt!==z||y.gen!==t.gen||y.gamutP3!==K||y.W!==m||y.Hh!==a||y.sc!==l.dpr)return null;const L=t.cullIdxBuf||t.cullDummyIdxBuf;if(y.instBuf!==t.instBuf||y.uboBuf!==t.uboBuf||y.atlasView!==t.atlasView||y.cullIdxBuf!==L||y.indirectBuf!==t.indirectBuf)return null;const Y=tl();if(y.stripsOn!==l.stripsOn||y.minFlat!==Y||y.fastRectOn!==l.fastRectOn||y.glassLightAngle!==l.glassLightAngle)return null;const q=!!(l.fastRectOn&&t.fastPipes.has("rect:"+z)),R=t.fastPipes.has("glyph:"+z),_=t.fastPipes.has("flat:"+z),g=Ut(-1,z,"premul",!1,!1);if(y.fastRectReady!==q||y.fastGlyphReady!==R||y.flatReady!==_||y.allowMulti!==g||y.cullCsReady!==t.cullCsReady||y.cullJobs.length>0&&(!t.cullCsReady||!t.cullCsPipes||y.cullUboBuf!==t.cullUboBuf||y.wgCountsBuf!==t.wgCountsBuf||y.wgOffsetsBuf!==t.wgOffsetsBuf))return null;const h=!w.firstValidated||w.validatedW!==m||w.validatedH!==a;if(l.shiftHas||l.dirtyTold&&!l.dirtyWhole||l.missing||l.rendering||l.refFrameName!==null||Ml.size!==0||l.videoPending()||l.adSettling||l.gadN!==0||t.pendingMipmaps&&t.pendingMipmaps.length>0||h||!t.instShadowValid||t.instShadowWin!==w||t.instShadowN!==i||!l.lastKept||l.lastN!==i||l.f32.length<S||!t.instShadowU32||t.instShadowU32.length<S||!t.instShadowI32||!t.instShadowF32||l.f32!==t.instShadowF32Ref||l.f32Gen!==t.instShadowF32Gen||y.optBg!==Ma(w,null))return null;if(y.usedTids.length>0)for(let D=0;D<y.usedTids.length;D++){const W=y.usedTids[D],ie=wi(W.tid),E=kr(ie,W.tid<=Li&&ie&&ie.mips?ie.mips:1,null),j=E?E.view:null,ne=E?E.mips:0,ce=W.tid<=st?ie&&ie.gamutP3?1:0:ie&&ie.gamutP3!==void 0?ie.gamutP3?1:0:K;if(j!==W.view||ne!==W.mips||ce!==(W.gamutP3?1:0))return null}let M,x;if(f){const D=new Int32Array(e.buffer,e.byteOffset,p);M=us(D,t.instShadowI32,p),x=e}else{t.instShadowF32Gen=-1,l.f32.set(e.subarray(0,p),0);const D=new Int32Array(l.f32.buffer,l.f32.byteOffset,p);M=us(D,t.instShadowI32,p),x=l.f32}const T=!Object.is(r,l.lastR)||!Object.is(s,l.lastG)||!Object.is(n,l.lastB)||!Object.is(l.cssW,y.cssW)||!Object.is(l.cssH,y.cssH),k=M.first<p,P=k?M.first/Z|0:0,A=k?M.last/Z|0:-1,U=k?A-P+1:0;let $=!0,ae=y.clearR,O=y.clearG,C=y.clearB;if(r!==y.r||s!==y.g||n!==y.b||k&&P<=y.firstClearSkipped){const D=ns(x,i,m,a,l.dpr,r,s,n,1);D.start!==y.firstClearSkipped||D.usedOpaqueFillClear!==y.usedOpaqueFillClear||D.usedOpaqueFillClear&&(D.clearR!==y.clearR||D.clearG!==y.clearG||D.clearB!==y.clearB)?$=!1:(ae=D.clearR,O=D.clearG,C=D.clearB)}if($&&U>Math.min(go,i)&&($=!1),$&&k){const D=t.instShadowF32;if(l.stripsOn&&P>y.firstClearSkipped){const ie=P-1,E=ie*Z;(D[E+20]|0)===0&&Math.round(D[E+5])===2&&il(D,ie,i,l.dpr,m,a,Y,y.flatReady)!==il(x,ie,i,l.dpr,m,a,Y,_)&&($=!1)}const W=P<y.firstClearSkipped?y.firstClearSkipped:P;for(let ie=W;$&&ie<=A;ie++)if(!wc(D,x,ie,i,l.dpr,m,a,y,Y,_)){$=!1;break}}if(!$)return{status:null,copiedF32:v,diff:M,sentinelDirty:T};try{const W=w.ctx.getCurrentTexture().createView(),ie=d.createCommandEncoder();if(y.cullJobs.length>0){const ne=Ua(),ce=ie.beginComputePass();ce.setPipeline(t.cullCsPipes.count);for(let N=0;N<y.cullJobs.length;N++){const V=y.cullJobs[N];ce.setBindGroup(0,ne,[V.uboSlot*t.cullUboStride]),ce.dispatchWorkgroups(V.wgCount,1,1)}ce.setPipeline(t.cullCsPipes.scan);for(let N=0;N<y.cullJobs.length;N++){const V=y.cullJobs[N];ce.setBindGroup(0,ne,[V.uboSlot*t.cullUboStride]),ce.dispatchWorkgroups(1,1,1)}ce.setPipeline(t.cullCsPipes.scatter);for(let N=0;N<y.cullJobs.length;N++){const V=y.cullJobs[N];ce.setBindGroup(0,ne,[V.uboSlot*t.cullUboStride]),ce.dispatchWorkgroups(V.wgCount,1,1)}ce.end()}const E=ie.beginRenderPass({colorAttachments:[{view:W,loadOp:"clear",storeOp:"store",clearValue:{r:ae,g:O,b:C,a:1}}]});E.setViewport(0,0,m,a,0,1),E.setScissorRect(0,0,m,a),E.executeBundles([y.bundle]),E.end();const j=ie.finish();if(t.instShadowF32Gen=-1,k){const ne=M.first,ce=M.last,N=ce+1-ne;f&&l.f32.set(e.subarray(ne,ce+1),ne);const V=new Uint32Array(x.buffer,x.byteOffset,p);N*10<S*6?(t.instShadowU32.set(V.subarray(ne,ce+1),ne),xe.writeBuffer(t.instBuf,ne*4,V,ne,N)):(t.instShadowU32.set(V,0),xe.writeBuffer(t.instBuf,0,V,0,p))}if(T){l.f32.fill(0,p,p+Z),l.f32[p]=-16,l.f32[p+1]=-16,l.f32[p+2]=l.cssW+32,l.f32[p+3]=l.cssH+32,l.f32[p+8]=r,l.f32[p+9]=s,l.f32[p+10]=n,l.f32[p+11]=1,l.f32[p+16]=-1e9,l.f32[p+17]=-1e9,l.f32[p+18]=1e9,l.f32[p+19]=1e9;const ne=new Uint32Array(l.f32.buffer,l.f32.byteOffset+p*4,Z);t.instShadowU32.set(ne,p),xe.writeBuffer(t.instBuf,p*4,ne,0,Z),y.r=r,y.g=s,y.b=n,y.clearR=ae,y.clearG=O,y.clearB=C,y.cssW=l.cssW,y.cssH=l.cssH}y.uboCount>0&&y.uboSnapshot&&Ia(y.uboSnapshot,y.uboCount*t.uboFloats,w),y.cullCount>0&&y.cullUboSnapshot&&t.cullUboBuf&&Ba(y.cullUboSnapshot,y.cullCount*t.cullUboFloats,w),xe.submit([j])}catch(D){return gr(t),xr(t),br(t),w.solidBundle=null,oe.log("invar webgpu present error: "+D),{status:ul("wgpu-present-error",e,i,r,s,n)}}return l.f32Gen++,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,l.lastN=i,l.lastR=r,l.lastG=s,l.lastB=n,l.lastKept=!0,l.adMode=1,l.adCurDt=Sl(),l.adFrameSerial++,l.adSameAgain=!1,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,l.shiftHas=!1,l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1,l.curW=m,l.curH=a,l.curScale=l.dpr,l.donorPlanReady=!0,l.drewMissing=!1,l.glassDrawn=!1,l.missing=!1,Ks(!0,l.adFrameSerial),w.swapOk=!0,w.swapW=m,w.swapH=a,w.swapDpr=l.dpr,w.cvOk=!1,l.winActive===0&&(l.firstFrameSubmitted=!0),w.validatedW=m,w.validatedH=a,w.firstValidated=!0,l.firstFrameSubmitted&&ms(),Pl(),{status:"presented"}}function Va(e,i){return l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===e&&l.wgpuWin.cv.h===i&&l.wgpuWin.cvDpr===l.dpr||l.wgpuWin.swapOk&&l.wgpuWin.swapW===e&&l.wgpuWin.swapH===i&&l.wgpuWin.swapDpr===l.dpr}function Wa(e){return e&&!l.sizeDirty&&!l.adSettling&&!l.videoPending()&&pr<0&&!l.rendering&&l.refFrameName===null}function Zc(){if(!l.wgpuWin||!l.dirtyTold||l.dirtyWhole||l.shiftHas||l.dirty.length||l.missing||Ss(l.wgpuWin))return!1;const e=l.canvas.width|0,i=l.canvas.height|0,r=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;return e<=r&&i<=r&&Wa(Va(e,i))}function Ps(e,i,r,s,n,c,m=!1){if(t.lost||!l.wgpuWin||!l.wgpuWin.ctx)return"deferred";os();const a=l.canvas.width|0,o=l.canvas.height|0;if(!(a>0&&o>0))return"deferred";const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(a>f||o>f)return ul("wgpu-canvas-oversized:"+a+"x"+o,i,r,s,n,c);const v=Va(a,o),p=Ss(l.wgpuWin);let S=null;if(e){if(!l.lastKept)return"deferred";r=l.lastN,s=l.lastR,n=l.lastG,c=l.lastB}else{if(l.adToldSame=l.dirtyTold&&!l.dirtyWhole&&!l.shiftHas&&l.dirty.length===0&&!l.missing&&v,!p&&Wa(l.adToldSame))return l.adToldSame=!1,l.dirtyTold=!1,Sl(),Fn(),"quiet";const w=p?null:Jc(i,r,s,n,c,m,a,o);if(w&&w.status!==null)return w.status;const y=r*Z;if(t.instShadowF32Gen=-1,w)!w.copiedF32&&w.diff.first<y&&((w.diff.last+1-w.diff.first)*10<y*6?l.f32.set(i.subarray(w.diff.first,w.diff.last+1),w.diff.first):l.f32.set(i.subarray(0,y),0)),S={first:w.diff.first,last:w.diff.last,sentinelDirty:w.sentinelDirty};else if(l.f32.length<y+Z&&(l.f32=new Float32Array(y*2+Z)),typeof i.subarray=="function")l.f32.set(i.subarray(0,y),0);else for(let K=0;K<y;K++)l.f32[K]=i[K];l.f32Gen++,l.f32.fill(0,y,y+Z),l.f32[y]=-16,l.f32[y+1]=-16,l.f32[y+2]=l.cssW+32,l.f32[y+3]=l.cssH+32,l.f32[y+8]=s,l.f32[y+9]=n,l.f32[y+10]=c,l.f32[y+11]=1,l.f32[y+16]=-1e9,l.f32[y+17]=-1e9,l.f32[y+18]=1e9,l.f32[y+19]=1e9,l.lastN=r,l.lastR=s,l.lastG=n,l.lastB=c,l.lastKept=!0}if(p){l.dirtyWhole=!0,mr(),l.wgpuWin.blPyCache=null;for(const w of l.adSlots)w.overFills&&(w.overFills=w.active=!1,w.settleLeft=0);for(const w of l.veil.slots)w.overFills&&(w.overFills=!1,w.isNew=!0)}return ao(r,()=>Qc(e,i,r,s,n,c,m,a,o,v,S))}function Qc(e,i,r,s,n,c,m,a,o,f,v=null){os();const p=Xc(l.f32,r,z,1,!0);if(t.lost||l.stopped||l.deviceGen!==t.gen||l.activeBackendKind!=="webgpu"||!l.wgpuWin)return"deferred";if(p.unsupKind>=0)return ul("wgpu-unsupported-kind:"+p.unsupKind,i,r,s,n,c);if(!p.ready)return l.dirtyWhole=!0,l.wgpuWin.cvOk=!1,l.wgpuWin.swapOk=!1,"deferred";l.adMode=1,l.adCurDt=Sl(),l.adFrameSerial++,l.adSameAgain=(e||l.adToldSame)&&l.adStreamsSeen===l.streamShows,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,Ml.size!==0&&(v=null),p.hasVeil&&(ra(r,l.adFrameSerial),v=null);let S=l.shiftHas;l.shiftHas=!1;const w=!!(l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===a&&l.wgpuWin.cv.h===o&&l.wgpuWin.cvDpr===l.dpr),y=!l.dirtyTold||l.dirtyWhole||l.missing,K=y||!w;K&&(S=!1),S&&(!w||ia())&&(S=!1,l.dirtyWhole=!0);const L=!K&&!l.dirtyWhole&&l.adSettling,Y=l.dirty.length,q=L?[]:null;if(L){for(let O=0;O<si;O++){const C=l.adSlots[O];C.active&&C.settleLeft>0&&l.dirty.push([C.cx-C.hx-4,C.cy-C.hy-4,C.hx*2+8,C.hy*2+8])}for(const O of l.veil.slots)O.who!==0&&O.settleLeft>0&&l.dirty.push([O.cx-O.hx-2,O.cy-O.hy-2,O.hx*2+4,O.hy*2+4])}const R=K||l.dirtyWhole,g=(!l.wgpuWin.firstValidated||l.wgpuWin.validatedW!==a||l.wgpuWin.validatedH!==o)&&typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function";let h=!1;const M=t.gen,x=l.wgpuWin,T=l.winActive,k=!m&&R&&y&&!S&&!l.rendering&&l.refFrameName===null&&!p.hasGlass;let P=null,A=R,U=null;const $=p.hasGlass||p.hasVeil?{adCur:x.adCur||0,veilCur:x.veilCur||0,adSlots:l.adSlots.map(O=>({...O})),veilSlots:l.veil.slots.map(O=>({...O}))}:null,ae=()=>{if($){x.adTex&&(x.adCur=$.adCur),x.veilTex&&(x.veilCur=$.veilCur);for(let O=0;O<l.adSlots.length;O++)Object.assign(l.adSlots[O],$.adSlots[O]);for(let O=0;O<l.veil.slots.length;O++)Object.assign(l.veil.slots[O],$.veilSlots[O])}};try{g&&(d.pushErrorScope("validation"),d.pushErrorScope("out-of-memory"),d.pushErrorScope("internal"),h=!0);let O=null,C=null;if(k)O=x.ctx.getCurrentTexture(),C=O.createView();else if(!Tc(x,a,o,S||!!(x.cv&&x.cv.ride)))throw new Error("canvas texture allocation failed");l.curW=a,l.curH=o,l.curScale=l.dpr,l.donorPlanReady=!1,p.hasGlass?Cl(r,a/l.dpr,o/l.dpr,l.dpr):l.donorPlanReady=!0,fr.clear(),ur.clear(),Xi.clear();let D=k?null:Zn(!R&&x.cvOk,q,Y),W=null;D&&(S||x.cv.ride)&&(W=Xn(x.cv.ride,S,D),D=W&&W.parts),k||(x.cv.ride=null);let ie=!!W&&S&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&!m&&pr<0&&Jn(W,D);D&&D.length>0&&p.hasGlass&&Dn(D,r,r>0?l.donorOfBuf:null,[l.curW,l.curH,l.dpr,s,n,c,1,1],Xi,q,(G,I,H)=>Ea(x,G,I,H)),k&&(l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1);let E=D?D.map(([G,I,H,de])=>[G,o-(I+de),H,de]):null,j=Math.max(1,E?E.length:1);const ne=G=>{const I=r+1+(p.blurPops+p.glassFills)*G,H=(p.runCount+p.bandable*2+p.blurPops+(p.hasGlass?p.adaptiveNonGlass*2+p.glassCaptures*4:0)+16)*G,de=(p.glassCaptures*14+p.blurPops*8+p.lensCount*6+16)*G,ve=((si*2+Ii)*Math.max(1,p.glassCaptures)+16)*G,Te=(p.glassCaptures+p.blurPops+8)*G,be=t.blurCsReady?(p.glassCaptures*8+p.blurPops*6+p.lensCount*4+8)*G:0;return Pa(I)&&as(H)&&gs(de)&&ys(ve)&&nl(Te)>0&&(be===0||xs(be)>0)};if(!ne(j)&&(j>1&&(E=null,j=1,S=!1,fr.clear(),ur.clear(),Xi.clear()),!ne(j)))throw new Error("UBO buffer limit exceeded");t.cullCsReady&&_r()&&!E&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&r>=Rr&&hs(r,Math.ceil(r/Rl)+16,Math.max(16,Math.ceil(r/Rr)+16)),l.drewMissing=!1,l.glassDrawn=!1;let ce=null,N=null,V=!1,ue=null,X=null;for(let G=0;G<2;G++){ce=d.createCommandEncoder(),ue=[],X=[];let I=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(P=t.pendingMipmaps.splice(0),wr(t,ce,P,ue,X),X.length>0)){I=new Set;for(let Ae=0;Ae<X.length;Ae++)I.add(X[Ae].tex)}N={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,cullCursor:0,grew:!1,compInsts:[],deferDestroy:[]},V=!1,W&&x.cvOk&&E&&x.cv2&&(ie&&!O&&(O=x.ctx.getCurrentTexture(),C=O.createView()),Lc(ce,N,x.cv.view,ie?C:x.cv2.view,a,o,E,W)&&(V=!0)),ie=ie&&V;const H=k||ie,de=H?O:V?x.cv2.tex:x.cv.tex,ve=H?C:V?x.cv2.view:x.cv.view,Te=!E||W&&!V?null:E;A=!Te,Te||(fr.clear(),ur.clear(),Xi.clear());const be=Na(ce,N,x,de,ve,z,a,o,l.dpr,l.f32,r,s,n,c,Te,1,!1,p.hasGlass,I,p.hasBlurLayer,p.hasLens,!!W,p.hasVeil,p.runs,p.runsMeta,!0,!0);if(be!==1&&(mr(),x.blPyCache=null),be===0)return ae(),P&&(t.pendingMipmaps.unshift(...P),P=null,$r(t)),Di(N,!1),h&&(h=!1,Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]).catch(()=>{})),l.dirtyWhole=!0,x.cvOk=!1,x.swapOk=!1,"deferred";if(be===-1)throw ae(),Di(N,!1),new Error("UBO buffer limit exceeded");if(!H&&(O||(O=x.ctx.getCurrentTexture()),ol(ce,N,(V?x.cv2:x.cv).view,O.createView(),z,a,o,0,0)<0))throw ae(),Di(N,!1),new Error("UBO buffer limit exceeded");if(N.grew){if(mr(),x.blPyCache=null,fr.clear(),ur.clear(),Xi.clear(),ae(),l.drewMissing=!1,l.glassDrawn=!1,E&&(E=null,S=!1,t.cullCsReady&&_r()&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&r>=Rr&&hs(r,Math.ceil(r/Rl)+16,Math.max(16,Math.ceil(r/Rr)+16))),P&&(t.pendingMipmaps.unshift(...P),P=null),Di(N,!1),G===1)throw new Error("UBO buffer limit exceeded");continue}break}if(ie)x.cv.ride=W;else if(V){const G=x.cv;x.cv=x.cv2,x.cv2=G}const re=(r+1)*Z,J=_r();if(!J||N.compInsts.length>0){xe.writeBuffer(t.instBuf,0,l.f32.subarray(0,re));for(let G=0;G<N.compInsts.length;G++)xe.writeBuffer(t.instBuf,(r+1+G)*Z*4,N.compInsts[G]);gr(t)}else{const G=new Uint32Array(l.f32.buffer,l.f32.byteOffset,re);if(t.instShadowValid&&t.instShadowWin===x&&t.instShadowN===r&&t.instShadowU32&&t.instShadowU32.length>=re&&t.instShadowI32){const I=t.instShadowU32;let H,de;if(v){const ve=r*Z;H=v.first,de=v.last;for(let Te=ve;Te<re;Te++)G[Te]!==I[Te]&&(de<0&&(H=Te),de=Te);H>=ve&&de<0&&(H=re)}else{const ve=new Int32Array(l.f32.buffer,l.f32.byteOffset,re),Te=us(ve,t.instShadowI32,re);H=Te.first,de=Te.last}if(H<re){const ve=de+1-H;ve*10<re*6?(I.set(G.subarray(H,de+1),H),xe.writeBuffer(t.instBuf,H*4,G,H,ve)):(I.set(G,0),xe.writeBuffer(t.instBuf,0,G,0,re))}t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen}else{if(!t.instShadowU32||t.instShadowU32.length<re){let I=t.instShadowU32?t.instShadowU32.length:4096*Z;for(;I<re;)I*=2;t.instShadowU32=new Uint32Array(I),t.instShadowI32=new Int32Array(t.instShadowU32.buffer),t.instShadowF32=new Float32Array(t.instShadowU32.buffer)}t.instShadowU32.set(G,0),t.instShadowN=r,t.instShadowWin=x,t.instShadowValid=!0,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,xe.writeBuffer(t.instBuf,0,G,0,re)}}if(N.uboCursor>0){const G=N.uboCursor*t.uboFloats;if(!J)xe.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,G)),xr(t);else{const I=new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,G);Ia(I,G,x)}}if(N.postCursor>0&&xe.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,N.postCursor*t.postUboFloats)),N.adCursor>0&&xe.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,N.adCursor*t.adUboFloats)),N.blitCursor>0&&xe.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,N.blitCursor*t.blitUboFloats)),N.blurCsCursor>0&&t.blurCsUboBuf&&xe.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,N.blurCsCursor*t.blurCsUboFloats)),N.cullCursor>0&&t.cullUboBuf){const G=N.cullCursor*t.cullUboFloats,I=t.cullUboU32.subarray(0,G);J?Ba(I,G,x):(xe.writeBuffer(t.cullUboBuf,0,I),br(t))}xe.submit([ce.finish()]),U=N.glassMissing||null,P=null,X&&X.length>0&&yr(t,X),ue&&ue.length>0&&Xt(t,ue),Di(N,!0)}catch(O){return ae(),gr(t),xr(t),br(t),x&&(x.solidBundle=null,x.blPyCache=null),P&&(Xt(t,P),P=null),h&&(h=!1,Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]).catch(()=>{})),oe.log("invar webgpu present error: "+O),ul("wgpu-present-error",i||l.f32,r,s,n,c)}finally{fr.clear(),ur.clear(),Xi.clear()}if(L&&!A){for(let O=0;O<si;O++){const C=l.adSlots[O];C.active&&C.settleLeft>0&&C.seenSerial!==l.adFrameSerial&&(C.active=!1,C.settleLeft=0,C.lastBd=null,C.lastKey=null)}for(const O of l.veil.slots)O.who!==0&&O.settleLeft>0&&O.updated!==l.adFrameSerial&&(O.who=0,O.settleLeft=0)}if(Ks(A,l.adFrameSerial),l.missing=l.drewMissing,U){if(!A&&x.glassMissing)for(const O of x.glassMissing)U.add(O);x.glassMissing=U;for(let O=0;O<si;O++){const C=l.adSlots[O],D=$.adSlots[O];C.overFills=C.active&&(!D.active||!!D.overFills)}for(let O=0;O<Ii;O++){const C=l.veil.slots[O],D=$.veilSlots[O];C.overFills=D.who!==0&&(D.isNew||!!D.overFills)}}else if(A&&x.glassMissing){x.glassMissing=null;for(const O of l.adSlots)O.overFills=!1;for(const O of l.veil.slots)O.overFills=!1}if(k?(x.swapOk=!l.missing,x.swapW=a,x.swapH=o,x.swapDpr=l.dpr,x.cvOk=!1):(x.cvOk=!l.missing,x.cvDpr=l.dpr,x.swapOk=!1),T===0&&(l.firstFrameSubmitted=!0),h){h=!1;const O=l.refFrameName;O!==null&&(l.refFrameName=null);const C=Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]),D=O!==null?Ol(x.cv.tex,a,o,z==="bgra8unorm",!1,x.cv.view,z):null;let W=!1;const ie=()=>x.destroyed||T!==0&&(!ni[T]||ni[T].closed||ni[T].closing||ni[T].wgpuWin!==x),E=ce=>{D&&D.catch(()=>{}),!(ie()||l.stopped||t.lost||l.deviceGen!==M||l.activeBackendKind!=="webgpu")&&(O!==null&&l.refFrameName===null&&(l.refFrameName=O),ai(0,()=>ei(ce,!0)))};x.frameScopeTimers||(x.frameScopeTimers=new Set),x.deviceFrameScopeTimers=t.frameScopeTimers;let j=setTimeout(()=>{if(t.frameScopeTimers.delete(j),x.frameScopeTimers&&x.frameScopeTimers.delete(j),j=0,!W){if(W=!0,ie()){D&&D.catch(()=>{});return}oe.log("invar webgpu frame scope timed out"),E("wgpu-frame-scope-timeout")}},sl());t.frameScopeTimers.add(j),x.frameScopeTimers.add(j);const ne=()=>{if(j){const ce=j;j=0;const N=t.frameScopeTimers.delete(ce),V=x.frameScopeTimers?x.frameScopeTimers.delete(ce):!1;(N||V)&&clearTimeout(ce)}};return C.then(ce=>{if(W){D&&D.catch(()=>{});return}if(W=!0,ne(),ie()||l.stopped||t.lost||l.deviceGen!==M||l.activeBackendKind!=="webgpu"){D&&D.catch(()=>{});return}const N=ce.find(Boolean);if(N){oe.log("invar webgpu frame scope error: "+(N.message||N)),E("wgpu-canvas-error");return}x.validatedW=a,x.validatedH=o,x.firstValidated=!0,l.firstFrameSubmitted&&ms(),ai(T,()=>{ie()||l.stopped||t.lost||l.deviceGen!==M||l.activeBackendKind!=="webgpu"||(Pl(),D&&D.then(V=>{!V||l.deviceGen!==M||l.stopped||ie()||no(O,V)}).catch(()=>{}),T===0&&pr>=0&&oe.requestFrame())})},ce=>{if(W){D&&D.catch(()=>{});return}if(W=!0,ne(),ie()){D&&D.catch(()=>{});return}oe.log("invar webgpu frame scope rejected: "+ce),E("wgpu-scope-rejected")}),"pending-scope"}return x.validatedW=a,x.validatedH=o,x.firstValidated=!0,l.firstFrameSubmitted&&ms(),Pl(),"presented"}function e0(e,i,r,s,n){return Ps(!1,e,i,r,s,n)}function t0(){return Ps(!0,null,l.lastN,l.lastR,l.lastG,l.lastB)}function i0(e,i,r,s,n,c){if(t.lost||e<=0||e>=Ni-st||i<=0||r<=0||!(s>0)||c<0)return 0;os();const m=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>m||r>m)return 0;const a=st+e;let o=0,f=0,v=0,p=0;for(let J=0;J<c;J++){const G=J*Z,I=Math.round(n[G+5]);if(I!==12&&!Gl.has(I))return 0;const H=Pt(n,G)|0;if(H===a||H>=Ni)return 0;H<0&&H!==p?(f++,p=H):H>=0&&zl(I)&&(p=0),I===15&&o++,I===8&&v++}if(!Pa(c+1+o))return 0;const S=c*2+o+16,w=f*14+o*8+v*6+16,y=(si*2+Ii)*Math.max(1,f)+16,K=f+o+8,L=t.blurCsReady?f*8+o*6+v*4+8:0;if(!as(S)||!gs(w)||!ys(y)||nl(K)===0||L>0&&xs(L)===0)return 0;const Y=Tt.get(e);let q=Y,R=null;if(!q||q.w!==i||q.h!==r||!q.wgpuTex||q.isF16||q.mipmaps)try{R=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:tt|et|Nt|Rt});const J=R.createView();q={tex:null,fb:null,wgpuTex:R,wgpuView:J,wgpuRenderView:J,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen}}catch{if(R)try{R.destroy()}catch{}return 0}const _=c*Z,g=new Float32Array(_+Z);if(_>0)if(typeof n.subarray=="function")g.set(n.subarray(0,_),0);else for(let J=0;J<_;J++)g[J]=n[J];const h=l.wgpuWin||{cv:null,cv2:null},M=l.f32,x=l.f32Gen,T=l.curW,k=l.curH,P=l.curScale,A=l.cutOn,U=ot.slice(),$=l.adMode,ae=l.donorPlanReady,O=Float32Array.from(Qe),C=Float32Array.from(He),D=Float32Array.from(hi),W=l.gn,ie=l.gthrough,E=l.adCurMask,j=l.gadN,ne=e>=cn&&e<=on&&i===l.canvas.width&&r===l.canvas.height&&s===l.dpr;let ce=0,N=null,V=null,ue=null,X=null,re=null;try{l.f32=g,l.f32Gen++,l.curW=i,l.curH=r,l.curScale=s,l.cutOn=!1,l.adMode=ne?0:-1,ne&&ra(c,l.adFrameSerial),l.donorPlanReady=!1,Cl(c,i/s,r/s,s);for(let J=0;J<2;J++){N=d.createCommandEncoder(),X=[],re=[];let G=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(ue=t.pendingMipmaps.splice(0),wr(t,N,ue,X,re),re.length>0)){G=new Set;for(let I=0;I<re.length;I++)G.add(re[I].tex)}if(V={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,grew:!1,compInsts:[],deferDestroy:[]},ce=Na(N,V,h,q.wgpuTex,q.wgpuRenderView||q.wgpuView,"rgba8unorm",i,r,s,g,c,0,0,0,null,0,!0,!0,G,!1,!1,!1,!1,null,null,!1,!1),ce===1&&V.grew){if(mr(),h.blPyCache=null,ue&&(t.pendingMipmaps.unshift(...ue),ue=null),Di(V,!1),J===1){ce=-1;break}continue}break}}catch(J){oe.log("invar webgpu layerRender encode error: "+J),ce=-1}finally{l.f32=M,l.f32Gen=x,l.curW=T,l.curH=k,l.curScale=P,l.cutOn=A;for(let J=0;J<4;J++)ot[J]=U[J];l.adMode=$,l.donorPlanReady=ae,Qe.set(O),He.set(C),hi.set(D),l.gn=W,l.gthrough=ie,l.adCurMask=E,l.gadN=j}if(ce!==1){if(ue&&(Xt(t,ue),ue=null),mr(),h.blPyCache=null,Di(V,!1),R)try{R.destroy()}catch{}return 0}try{gr(t),xr(t),br(t),xe.writeBuffer(t.instBuf,0,g.subarray(0,(c+1)*Z));for(let J=0;J<V.compInsts.length;J++)xe.writeBuffer(t.instBuf,(c+1+J)*Z*4,V.compInsts[J]);V.uboCursor>0&&xe.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,V.uboCursor*t.uboFloats)),V.postCursor>0&&xe.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,V.postCursor*t.postUboFloats)),V.adCursor>0&&xe.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,V.adCursor*t.adUboFloats)),V.blitCursor>0&&xe.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,V.blitCursor*t.blitUboFloats)),V.blurCsCursor>0&&t.blurCsUboBuf&&xe.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,V.blurCsCursor*t.blurCsUboFloats)),V.cullCursor>0&&t.cullUboBuf&&xe.writeBuffer(t.cullUboBuf,0,t.cullUboU32.subarray(0,V.cullCursor*t.cullUboFloats)),xe.submit([N.finish()])}catch(J){if(ue&&(Xt(t,ue),ue=null),mr(),h.blPyCache=null,Di(V,!1),R)try{R.destroy()}catch{}return oe.log("invar webgpu layerRender submit error: "+J),0}if(ue=null,re&&re.length>0&&yr(t,re),X&&X.length>0&&Xt(t,X),Di(V,!0),R){if(Y&&Y.wgpuTex){ct(Y),t.cancelPendingMipmap(Y.wgpuTex);try{Y.wgpuTex.destroy()}catch{}}else Y&&ct(Y);Tt.set(e,q)}return ct(q),q.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,dr(st+e),vr(st+e),yi(!0),1}function r0(e,i,r,s,n,c,m,a,o,f){if(t.lost||e<=0||i<=0||r<=0)return 0;const v=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>v||r>v||c<0||a<0||f<0||c>0&&(!n||n.length<c*4)||a>0&&(!m||m.length<a)||f>0&&(!o||o.length<f*24))return 0;const p=st+e;for(let R=0;R<f;R++){const _=R*24,g=Ji(o[_]),h=Ji(o[_+1]),M=Ji(o[_+2]),x=Ji(o[_+3]),T=Ji(o[_+4]),k=Ji(o[_+5]),P=Ji(o[_+6]);if(g===null||h===null||M===null||x===null||T===null||k===null||P===null||x===p||T===p||x>=Ni||T>=Ni||k<0||k>6||P<0||P>2||h<3||g<0||h>a-g||M<0||M>=c)return 0;const A=c-M;for(let U=0;U<h;U++){const $=m[g+U];if($<0||$>=A)return 0}}let S=Tt.get(e),w=S;if(w&&w.isF16||f>0&&!qc(f))return 0;let y=!1;if(!w||w.w!==i||w.h!==r||!w.wgpuTex){y=!0;let R=null;try{R=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:tt|et|Nt|Rt})}catch{if(R)try{R.destroy()}catch{}return 0}if(S&&S.wgpuTex){ct(S),t.cancelPendingMipmap(S.wgpuTex);try{S.wgpuTex.destroy()}catch{}}else S&&ct(S);const _=R.createView();w={tex:null,fb:null,wgpuTex:R,wgpuView:_,wgpuRenderView:_,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Tt.set(e,w)}const K=d.createCommandEncoder();let L=null;const Y=[],q=[];t.pendingMipmaps&&t.pendingMipmaps.length>0&&(L=t.pendingMipmaps.splice(0),wr(t,K,L,Y,q));try{const R=K.beginRenderPass({colorAttachments:[{view:w.wgpuRenderView||w.wgpuView,loadOp:s||y?"clear":"load",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});if(R.setViewport(0,0,i,r,0,1),R.setScissorRect(0,0,i,r),f>0&&c>0&&a>0&&n&&m){const _=Math.max(16,Math.ceil(c*16/4)*4);if(!t.meshVbo||t.meshVboBytes<_){if(t.meshVbo)try{t.meshVbo.destroy()}catch{}t.meshVboBytes=Math.max(_,4096),t.meshVbo=d.createBuffer({size:t.meshVboBytes,usage:32|at})}const g=Math.max(4,Math.ceil(a*4/4)*4);if(!t.meshIbo||t.meshIboBytes<g){if(t.meshIbo)try{t.meshIbo.destroy()}catch{}t.meshIboBytes=Math.max(g,4096),t.meshIbo=d.createBuffer({size:t.meshIboBytes,usage:16|at})}const h=n instanceof Float32Array?n.subarray(0,c*4):Float32Array.from(n.slice(0,c*4)),M=m instanceof Uint32Array?m.subarray(0,a):Uint32Array.from(m.slice(0,a));xe.writeBuffer(t.meshVbo,0,h),xe.writeBuffer(t.meshIbo,0,M),R.setVertexBuffer(0,t.meshVbo),R.setIndexBuffer(t.meshIbo,"uint32");let x=-1;for(let T=0;T<f;T++){const k=T*24,P=o[k]|0,A=o[k+1]|0,U=o[k+2]|0,$=o[k+3]|0,ae=o[k+4]|0,O=o[k+5]|0,C=T*t.meshUboFloats,D=t.meshUboCpu;D[C+0]=o[k+8],D[C+1]=o[k+9],D[C+2]=o[k+10],D[C+3]=o[k+11],D[C+4]=o[k+12],D[C+5]=o[k+13],D[C+6]=o[k+14],D[C+7]=o[k+15],D[C+8]=o[k+16],D[C+9]=o[k+17],D[C+10]=o[k+18],D[C+11]=o[k+19],D[C+12]=o[k+20],D[C+13]=o[k+21],D[C+14]=o[k+22],D[C+15]=o[k+7],D[C+16]=o[k+6],D[C+17]=$>0?1:0,D[C+18]=0,D[C+19]=0,D[C+20]=0,D[C+21]=0,D[C+22]=0,D[C+23]=0,O!==x&&(R.setPipeline(Ic(O)),x=O);const W=$>0?wi($):null,ie=ae>0?wi(ae):null,E=d.createBindGroup({layout:jl,entries:[{binding:0,resource:{buffer:t.meshUboBuf,offset:0,size:96}},{binding:1,resource:W&&W.wgpuView?W.wgpuView:t.standView},{binding:2,resource:ie&&ie.wgpuView?ie.wgpuView:t.standView},{binding:3,resource:Si}]});R.setBindGroup(0,E,[T*t.meshUboStride]),R.drawIndexed(A,1,P,U,0)}xe.writeBuffer(t.meshUboBuf,0,t.meshUboCpu.subarray(0,f*t.meshUboFloats))}R.end(),xe.submit([K.finish()]),L=null,q.length>0&&yr(t,q),Y.length>0&&Xt(t,Y)}catch(R){return L&&(Xt(t,L),L=null),oe.log("invar webgpu meshDrawBatch error: "+R),0}return w.mipmaps&&w.mips>1&&Sr(w.wgpuTex,i,r,w.mips,"rgba8unorm"),ct(w),w.gamutP3=void 0,dr(st+e),vr(st+e),yi(!0),1}function l0(e,i,r,s){if(t.lost||e<=0||i<=0||r<=0||i>16384||r>16384||!s)return 0;const n=i*r*4;if(s.byteLength<n)return 0;const c=Tt.get(e);if(c&&c.isF16)return 0;const m=s.byteLength===n?s:s.subarray(0,n),a={bytesPerRow:i*4,rowsPerImage:r};let o=c;if(!o||o.w!==i||o.h!==r||!o.wgpuTex){const f=Math.min(16384,t.device.limits&&t.device.limits.maxTextureDimension2D||8192);if(i>f||r>f)return 0;let v=null,p=null;try{v=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:tt|et|Nt|Rt}),p=v.createView(),xe.writeTexture({texture:v,mipLevel:0},m,a,[i,r,1])}catch(S){if(oe.log("invar webgpu layerUploadRgba error: "+S),v)try{v.destroy()}catch{}return 0}if(c&&c.wgpuTex){ct(c),t.cancelPendingMipmap(c.wgpuTex);try{c.wgpuTex.destroy()}catch{}}else c&&ct(c);o={tex:null,fb:null,wgpuTex:v,wgpuView:p,wgpuRenderView:p,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Tt.set(e,o)}else{try{xe.writeTexture({texture:o.wgpuTex,mipLevel:0},m,a,[i,r,1])}catch(f){return oe.log("invar webgpu layerUploadRgba error: "+f),0}o.mipmaps&&o.mips>1&&Sr(o.wgpuTex,i,r,o.mips,"rgba8unorm")}return ct(o),o.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,dr(st+e),vr(st+e),yi(!0),1}const s0=`diagnostic(off, derivative_uniformity);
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
`,a0=`
@vertex fn invar_custom_vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn invar_custom_fs(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  invar_res = invar_ub.res.xy;
  return invar_frag(fc.xy / invar_res);
}
`,fl=272;let pl=null,Ka=null;const Er=new Float32Array(fl/4);function Ya(e,i,r){i.failed||(i.failed=!0,!(l.stopped||t.lost||l.deviceGen!==i.gen||l.activeBackendKind!=="webgpu")&&(e.wgpu!==i||Yr&&Yr.get(e.id)!==e||(oe.log("invar webgpu custom shader "+e.id+" failed, falling back to WebGL2: "+r),ai(0,()=>ei("wgpu-custom-shader",!0)))))}const Gi=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",Ha=["out-of-memory","validation","internal"];function Ai(){if(!Gi)return;let e=0;try{for(let i=0;i<Ha.length;i++)d.pushErrorScope(Ha[i]),e++}catch(i){for(let r=0;r<e;r++)try{d.popErrorScope().catch(()=>{})}catch{}throw i}}function ki(){return Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()])}function dl(e,i,r){Gi&&ki().then(s=>{const n=s.find(Boolean);n&&Ya(e,i,r+": "+(n.message||n))},()=>{})}function Ts(e,i){let r=e.wgpu;if(!r||r.st!==t){pl||(pl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",minBindingSize:fl}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),Ka=d.createPipelineLayout({bindGroupLayouts:[pl]})),r={st:t,gen:l.deviceGen,mod:null,ubuf:null,pipes:new Map,failed:!1},e.wgpu=r,Ai();try{r.mod=d.createShaderModule({label:"invar-custom-"+e.id,code:s0+e.wgsl+a0}),r.ubuf=d.createBuffer({size:fl,usage:It|at})}finally{dl(e,r,"module")}typeof r.mod.getCompilationInfo=="function"&&r.mod.getCompilationInfo().then(n=>{const c=n&&Array.isArray(n.messages)?n.messages.filter(m=>m&&m.type==="error"):[];c.length>0&&Ya(e,r,c.map(m=>`${m.lineNum}:${m.linePos} ${m.message}`).join("; "))},()=>{})}if(r.failed)return null;let s=r.pipes.get(i);if(!s){Ai();try{s=d.createRenderPipeline({label:"invar-custom-"+e.id+":"+i,layout:Ka,vertex:{module:r.mod,entryPoint:"invar_custom_vs"},fragment:{module:r.mod,entryPoint:"invar_custom_fs",targets:[{format:i}]},primitive:{topology:"triangle-list"}})}finally{dl(e,r,"pipeline "+i)}r.pipes.set(i,s)}return s}function n0(e){if(t.lost||!e||!e.wgsl)return!1;try{return!!Ts(e,"rgba8unorm")}catch(i){if(oe.log("invar webgpu custom shader create error: "+i),e.wgpu&&e.wgpu.ubuf)try{e.wgpu.ubuf.destroy()}catch{}return e.wgpu=null,!1}}function o0(e){const i=e&&e.wgpu;if(i&&(e.wgpu=null,i.ubuf&&i.st===t))try{i.ubuf.destroy()}catch{}}function c0(e,i,r,s,n,c,m,a,o){if(t.lost||!e||!e.wgsl||i<=0||r<=0||s<=0)return 0;const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(r>f||s>f)return 0;const v=Math.min(4,Math.max(0,a|0)),p=st+i;for(let T=0;T<v;T++){const k=m[T]|0;if(k===p||k>=Ni)return 0;if(k>=st){const P=Tt.get(k-st);if(!P||!P.wgpuTex)return 0}}const S=(o&1)!==0&&t.customF16Ok!==!1,w=(o&2)!==0;let y;try{y=Ts(e,S?"rgba16float":"rgba8unorm")}catch(T){return oe.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+T),ei("wgpu-custom-shader",!0,!0)?-1:0}if(!y)return 0;const K=Tt.get(i);let L=K;if(!L||L.w!==r||L.h!==s||!L.wgpuTex||!!L.isF16!==S||!!L.mipmaps!==w){const T=w?Hr(r,s):1,k=tt|et|Nt|Rt;let P=null,A=S;if(A)try{P=d.createTexture({size:[r,s,1],mipLevelCount:T,format:"rgba16float",usage:k})}catch{P=null,t.customF16Ok=!1,A=!1}if(!P)try{P=d.createTexture({size:[r,s,1],mipLevelCount:T,format:"rgba8unorm",usage:k})}catch{return 0}if(K&&K.wgpuTex){ct(K),t.cancelPendingMipmap(K.wgpuTex);try{K.wgpuTex.destroy()}catch{}}else K&&ct(K);const U=P.createView();L={tex:null,fb:null,wgpuTex:P,wgpuView:U,wgpuRenderView:T>1?P.createView({baseMipLevel:0,mipLevelCount:1}):U,w:r,h:s,isF16:A,mipmaps:w,mips:T,layerGen:++l.wgpuLayerGen},Tt.set(i,L)}const Y=L.isF16?"rgba16float":"rgba8unorm";if(Y!==(S?"rgba16float":"rgba8unorm")){try{y=Ts(e,Y)}catch(T){return oe.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+T),ei("wgpu-custom-shader",!0,!0)?-1:0}if(!y)return 0}const q=e.wgpu;Er.fill(0);const R=Math.min(64,Math.max(0,c|0));for(let T=0;T<R;T++)Er[T]=n[T];Er[64]=r,Er[65]=s;const _=d.createCommandEncoder();let g=null;const h=[],M=[];let x=null;t.pendingMipmaps&&t.pendingMipmaps.length>0&&(g=t.pendingMipmaps.splice(0),wr(t,_,g,h,M),M.length>0&&(x=new Set(M.map(T=>T.tex)))),Ai();try{const T=[t.standView,t.standView,t.standView,t.standView];for(let A=0;A<v;A++){const U=m[A]|0;if(U<=0)continue;const $=kr(wi(U),1,x);$&&$.view&&(T[A]=$.view)}const k=d.createBindGroup({layout:pl,entries:[{binding:0,resource:{buffer:q.ubuf,offset:0,size:fl}},{binding:1,resource:T[0]},{binding:2,resource:T[1]},{binding:3,resource:T[2]},{binding:4,resource:T[3]},{binding:5,resource:Si}]});xe.writeBuffer(q.ubuf,0,Er);const P=_.beginRenderPass({colorAttachments:[{view:L.wgpuRenderView||L.wgpuView,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});P.setPipeline(y),P.setBindGroup(0,k),P.draw(3,1,0,0),P.end(),xe.submit([_.finish()]),g=null}catch(T){return g&&Xt(t,g),oe.log("invar webgpu custom shader run error: "+T),dl(e,q,"run"),0}return dl(e,q,"run"),M.length>0&&yr(t,M),h.length>0&&Xt(t,h),L.mipmaps&&L.mips>1&&Sr(L.wgpuTex,r,s,L.mips,Y),ct(L),L.gamutP3=void 0,dr(p),vr(p),yi(!0),1}function u0(){try{const e=b&&b.info;if(e){const i=[e.vendor,e.architecture,e.device,e.description].filter(Boolean);if(i.length)return"WebGPU ("+i.join(" / ")+")"}}catch{}return"WebGPU"}const f0=typeof GPUBufferUsage<"u"?GPUBufferUsage.VERTEX:32,p0=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDEX:16,Ls=typeof GPUShaderStage<"u"?GPUShaderStage.VERTEX:1,zs=typeof GPUShaderStage<"u"?GPUShaderStage.FRAGMENT:2,ja=["clamp-to-edge","repeat","mirror-repeat"],$a=["always","never","less","equal","less-equal","greater","not-equal","greater-equal","always"],d0=["float32","float32x2","float32x3","float32x4","uint32"],m0=["triangle-list","line-list","point-list"],v0=["none","front","back"],ml=["zero","one","src","one-minus-src","src-alpha","one-minus-src-alpha","dst","one-minus-dst","dst-alpha","one-minus-dst-alpha"],Xa=["add","subtract","reverse-subtract","min","max"],ci=new Map,vl=new Map,ti=new Map,Hi=new Map,Pr=new Map,_0=!!(d&&d.features&&typeof d.features.has=="function"&&d.features.has("float32-filterable"));let ji=0,Nr=null,Tr=null,ui=null,qi=null,Yt=0;function ct(e){if(!e||(e.depthSubmitSeq=(e.depthSubmitSeq||0)+1,!e.gpu3dWgpu))return;const i=e.gpu3dWgpu;if(e.gpu3dWgpu=null,i.depthTex)try{i.depthTex.destroy()}catch{}if(i.msaaColorTex)try{i.msaaColorTex.destroy()}catch{}if(i.msaaDepthTex)try{i.msaaDepthTex.destroy()}catch{}if(i.resolvedDepthTex)try{i.resolvedDepthTex.destroy()}catch{}}function g0(){Yt++,Pr.clear(),ji=0;for(const e of Tt.values())ct(e);for(const e of ci.values())if(e.buf)try{e.buf.destroy()}catch{}ci.clear(),vl.clear(),ti.clear();for(const e of Hi.values())if(e.tex)try{e.tex.destroy()}catch{}Hi.clear(),Nr=null,Tr=null,ui=null,qi=null,!t.lost&&!l.stopped&&l.deviceGen===t.gen&&Ms()}function Ms(){if(t.lost||l.stopped||l.deviceGen!==t.gen)return Nr=null,Tr=null,ui=!1,qi=null,Promise.resolve(!1);if(ui===!0||ui===!1)return Promise.resolve(ui);if(qi)return qi;if(typeof d.createBindGroupLayout!="function"||typeof d.createShaderModule!="function")return ui=!1,Promise.resolve(!1);ui="pending";const e=t.gen,i=Yt,r=()=>t.lost||l.stopped||l.deviceGen!==e||t.gen!==e||Yt!==i,s=o=>{if(l.deviceGen!==e||t.gen!==e||Yt!==i)return!1;oe.log("invar webgpu depth resolve 4x unavailable: "+o),Nr=null,Tr=null,ui=!1,qi=null;for(const f of Tt.values())f&&f.gpu3dWgpu&&f.gpu3dWgpu.sampleCount===4&&f.gpu3dWgpu.hasDepth&&ct(f);return!1};let n=null,c=null,m=null;Ai();try{n=d.createBindGroupLayout({entries:[{binding:0,visibility:zs,texture:{sampleType:"depth",viewDimension:"2d",multisampled:!0}}]}),c=d.createShaderModule({label:"invar-gpu3d-depth-resolve-4x",code:`
@group(0) @binding(0) var src_depth: texture_depth_multisampled_2d;
@vertex fn vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn fs(@builtin(position) fc: vec4<f32>) -> @builtin(frag_depth) f32 {
  return textureLoad(src_depth, vec2<i32>(fc.xy), 0);
}
`});const o=d.createPipelineLayout({bindGroupLayouts:[n]});m=d.createRenderPipeline({label:"invar-gpu3d-depth-resolve-4x",layout:o,vertex:{module:c,entryPoint:"vs"},fragment:{module:c,entryPoint:"fs",targets:[]},primitive:{topology:"triangle-list"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"always"}})}catch(o){if(Gi)try{ki().catch(()=>{})}catch{}return Promise.resolve(s(o))}const a=[];return Gi&&a.push(ki().then(o=>{const f=o.find(Boolean);if(f)throw new Error(f.message||String(f))})),c&&typeof c.getCompilationInfo=="function"&&a.push(c.getCompilationInfo().then(o=>{const f=o&&Array.isArray(o.messages)?o.messages.filter(v=>v&&v.type==="error"):[];if(f.length>0)throw new Error(f.map(v=>`${v.lineNum}:${v.linePos} ${v.message}`).join("; "))})),a.length===0?Promise.resolve(s("no async validation API available")):(qi=Promise.all(a).then(()=>r()?!1:(Nr=n,Tr=m,ui=!0,!0),o=>r()?!1:s(o)),qi)}function Rs(){if(t.lost)return 0;ui===null&&Ms();let e=fn|Fs|pn;return t.customF16Ok!==!1&&(e|=Os|Es),ui===!0&&(e|=Ns),e}function x0(e,i,r){if(t.lost||e<=0||i<0||i>3||!r||r.byteLength<=0||r.byteLength>gn)return!1;const s=i===3?16:4,n=Math.ceil(r.byteLength/s)*s,c=(i===0?f0:i===3?It:p0)|at,m=r instanceof Uint8Array?r:new Uint8Array(r.buffer||r,r.byteOffset||0,r.byteLength),a=new Uint8Array(n);a.set(m);let o=null,f=!1;try{Ai(),f=Gi,o=d.createBuffer({size:n,usage:c}),xe.writeBuffer(o,0,a,0,n)}catch(S){if(oe.log("invar webgpu gpu3d buffer create error: "+S),o)try{o.destroy()}catch{}if(f)try{ki().catch(()=>{})}catch{}return!1}const v=ci.get(e);if(v&&v.buf)try{v.buf.destroy()}catch{}const p={buf:o,usage:i,byteLen:r.byteLength,allocSize:n,shadow:a};return ci.set(e,p),f&&Ja("buffer",0,ci,e,p,o),!0}function Ja(e,i,r,s,n,c){const m=a=>{if(!(t.lost||r.get(s)!==n)){oe.log("invar webgpu gpu3d "+e+" scope "+a),r.delete(s);try{c.destroy()}catch{}Sn(i,s)}};ki().then(a=>{const o=a.find(Boolean);o&&m("error: "+(o.message||o))},a=>m("rejected: "+a))}function b0(e,i,r){if(t.lost||e<=0||i<0||!r||r.byteLength<=0)return!1;const s=ci.get(e);if(!s||!s.buf||i>s.byteLen||r.byteLength>s.byteLen-i)return!1;const n=r instanceof Uint8Array?r:new Uint8Array(r.buffer||r,r.byteOffset||0,r.byteLength);try{if((i&3)===0&&(n.byteLength&3)===0)return s.shadow&&s.shadow.set(n,i),xe.writeBuffer(s.buf,i,n),!0;if(!s.shadow)return!1;s.shadow.set(n,i);const c=i&-4,m=Math.min(s.allocSize,i+n.byteLength+3&-4);return xe.writeBuffer(s.buf,c,s.shadow,c,m-c),!0}catch(c){return oe.log("invar webgpu gpu3d buffer update error: "+c),!1}}function h0(e){const i=ci.get(e);if(i&&(ci.delete(e),i.buf))try{i.buf.destroy()}catch{}}function y0(e,i,r,s,n,c){if(t.lost||e<=0||i<0||i>2||r<0||r>2||s<0||s>5||n<0||n>5||c<0||c>8)return!1;const m=s===0||s===3||s===5?"nearest":"linear",a=n===0||n===3||n===5?"nearest":"linear",o=n===2||n===5?"linear":"nearest",f={addressModeU:ja[i],addressModeV:ja[r],magFilter:m,minFilter:a,mipmapFilter:o};c!==0&&(f.compare=$a[c]);try{const v=d.createSampler(f);return vl.set(e,{samp:v,compare:c!==0,nearest:m==="nearest"&&a==="nearest"&&o==="nearest"}),!0}catch(v){return oe.log("invar webgpu gpu3d sampler create error: "+v),!1}}function w0(e){vl.delete(e)}function S0(){return Rs()!==0?"webgpu":""}function k0(e,i,r,s,n,c){if(t.lost)return!1;const m=t.device&&t.device.limits&&t.device.limits.maxTextureDimension2D||8192,a=yn(e,i,r,s,n,c,m);if(!a)return!1;const o=wn(s,i,r,a.u8,a.wantMips);if(!o)return!1;let f=null,v=null,p=!1,S=null;try{Ai(),p=Gi,f=d.createTexture({size:[i,r,1],mipLevelCount:o.length,format:a.info.wgpu,usage:et|Rt});for(let y=0;y<o.length;y++){const K=o[y];xe.writeTexture({texture:f,mipLevel:y},K.data,{bytesPerRow:K.w*a.info.bpp,rowsPerImage:K.h},{width:K.w,height:K.h,depthOrArrayLayers:1})}v=f.createView(),S={tex:f,view:v,w:i,h:r,fmt:s,levels:o.length};const w=Hi.get(e);if(w&&w.tex)try{w.tex.destroy()}catch{}return Hi.set(e,S),p&&(p=!1,Ja("texture",3,Hi,e,S,f)),!0}catch(w){if(f)try{f.destroy()}catch{}return oe.log("invar webgpu gpu3d texture create error: "+w),!1}finally{if(p){p=!1;try{ki().catch(()=>{})}catch{}}}}function C0(e){const i=Hi.get(e);if(i&&(Hi.delete(e),i.tex))try{i.tex.destroy()}catch{}}function P0(e){const i=e.replace(/\r\n|[\r\u000b\u000c\u0085\u2028\u2029]/g,`
`).replace(/[\u200e\u200f]/g," ");let r="",s=0;for(let n=0;n<i.length;n++){const c=i[n],m=i[n+1];if(s>0){c==="/"&&m==="*"?(s++,n++):c==="*"&&m==="/"?(s--,n++,s===0&&(r+=" ")):c===`
`&&(r+=`
`);continue}if(c==="/"&&m==="*"){s=1,n++;continue}if(c==="/"&&m==="/"){for(;n<i.length&&i[n]!==`
`;)n++;r+=`
`;continue}r+=c}return s===0?r:null}function T0(e){if(e.indexOf("")!==-1||e.indexOf("")!==-1)return null;const i=[],r=[];let s="",n=0,c=-1;for(let v=0;v<e.length;v++){const p=e[v];if(p==="{")n===0&&(s+=" "+i.length+"",c=v+1),r.push(0),n++;else if(p==="}"){if(n--,n<0||r.pop()!==0)return null;n===0&&(i.push(e.slice(c,v)),c=-1,s+=";")}else if(n===0)s+=p;else if(p==="(")r[r.length-1]++;else if(p===")")if(r[r.length-1]>0)r[r.length-1]--;else return null}if(n!==0||r.length!==0)return null;const m=[];let a=0,o=0;for(let v=0;v<s.length;v++){const p=s[v];if(p==="(")a++;else if(p===")")if(a>0)a--;else return null;else if(p===";"&&a===0){const S=s.slice(o,v).trim();S&&m.push(S),o=v+1}}if(a!==0)return null;const f=s.slice(o).trim();return f&&m.push(f),{decls:m,bodies:i}}function Za(e){const i=[];let r=0;for(;r<e.length;){for(;r<e.length&&/\s/.test(e[r]);)r++;if(e[r]!=="@")break;r++;const s=/^[A-Za-z_][A-Za-z0-9_]*/.exec(e.slice(r));if(!s)return null;const n=s[0];r+=n.length;let c=null,m=r;for(;m<e.length&&/\s/.test(e[m]);)m++;if(e[m]==="("){r=m+1;const a=r;let o=1;for(;r<e.length&&o>0;)e[r]==="("?o++:e[r]===")"&&o--,r++;if(o!==0)return null;c=e.slice(a,r-1).trim()}i.push({name:n,arg:c})}return{attrs:i,rest:e.slice(r).trim()}}function L0(e){const i=new Map,r=new Map,s=()=>({kinds:i,uniformMinSizes:new Map});try{const n=P0(e);if(n===null)return s();const c=T0(n);if(!c)return s();const m=(q,R)=>q>1?Math.ceil(R/q)*q:R,a=(q,R)=>{const _=[];let g=0,h=0,M=0;for(let x=0;x<q.length;x++){const T=q[x];T==="<"?g++:T===">"?g>0&&g--:T==="("?h++:T===")"?h>0&&h--:T===R&&g===0&&h===0&&(_.push(q.slice(M,x)),M=x+1)}return _.push(q.slice(M)),_},o=new Map,f=new Map,v=new Map,p=new Map,S=[],w=(q,R,_)=>{if(p.has(R)){const g=p.get(R);g&&g.set(R,null),q.set(R,null),p.set(R,null)}else p.set(R,q),q.set(R,_)};for(let q=0;q<c.decls.length;q++){const R=Za(c.decls[q]);if(!R){if(/\bvar\b/.test(c.decls[q]))return s();continue}const _=R.rest;let g;(g=/^const\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?::\s*[^=;]+)?=\s*([\s\S]+)$/.exec(_))?w(o,g[1],g[2].trim()):(g=/^alias\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([\s\S]+)$/.exec(_))?w(f,g[1],g[2].trim()):(g=/^struct\s+([A-Za-z_][A-Za-z0-9_]*)\s*\x01(\d+)\x02$/.exec(_))?w(v,g[1],c.bodies[Number(g[2])]):/^var(?:\s*<|\s+)/.test(_)&&S.push(R)}const y=(q,R)=>{const _=String(q||"").trim();if(!_)return NaN;let g=0;const h=()=>{for(;g<_.length&&/\s/.test(_[g]);)g++},M=()=>{let P=x();if(!Number.isSafeInteger(P))return NaN;for(;;){h();const A=_[g];if(A!=="+"&&A!=="-")break;g++;const U=x();if(!Number.isSafeInteger(U))return NaN;if(P=A==="+"?P+U:P-U,!Number.isSafeInteger(P))return NaN}return P},x=()=>{let P=T();if(!Number.isSafeInteger(P))return NaN;for(;;){h();const A=_[g];if(A!=="*"&&A!=="/"&&A!=="%")break;g++;const U=T();if(!Number.isSafeInteger(U))return NaN;if((A==="/"||A==="%")&&U===0)return NaN;if(P=A==="*"?P*U:A==="/"?Math.trunc(P/U):P%U,!Number.isSafeInteger(P))return NaN}return P},T=()=>{if(h(),_[g]==="+")return g++,T();if(_[g]==="-"){g++;const U=T();return Number.isSafeInteger(U)?-U:NaN}if(_[g]==="("){g++;const U=M();return h(),_[g]!==")"?NaN:(g++,U)}const P=_.slice(g);let A;if(A=/^(0[xX][0-9a-fA-F]+)(?:[ui]\b)?/.exec(P)){if(P[A[0].length]===".")return NaN;g+=A[0].length;const U=parseInt(A[1],16);return Number.isSafeInteger(U)?U:NaN}if(A=/^(\d+)(?:[ui]\b)?/.exec(P)){if(P[A[0].length]===".")return NaN;g+=A[0].length;const U=parseInt(A[1],10);return Number.isSafeInteger(U)?U:NaN}if(A=/^([A-Za-z_][A-Za-z0-9_]*)/.exec(P)){const U=A[1];if(g+=U.length,h(),_[g]==="("||!o.has(U)||o.get(U)===null||R.has(U))return NaN;R.add(U);const $=y(o.get(U),R);return R.delete(U),$}return NaN},k=M();return h(),g===_.length&&Number.isSafeInteger(k)?k:NaN},K=new Map,L=(q,R)=>{const _=String(q||"").replace(/\s+/g,"");if(!_)return null;if(K.has(_))return K.get(_);if(f.has(_)){const h=f.get(_);if(h===null||R.has("a:"+_))return null;R.add("a:"+_);const M=L(h,R);return R.delete("a:"+_),M&&K.set(_,M),M}let g=null;if(_==="f32"||_==="i32"||_==="u32")g={align:4,size:4};else if(_==="f16")g={align:2,size:2};else{let h;if(h=/^vec([234])([fiuh])$/.exec(_)){const M=Number(h[1]),x=h[2]==="h"?2:4;g={align:(M===2?2:4)*x,size:M*x}}else if(h=/^vec([234])<([fiu]32|f16)>$/.exec(_)){const M=Number(h[1]),x=h[2]==="f16"?2:4;g={align:(M===2?2:4)*x,size:M*x}}else if(h=/^mat([234])x([234])([fh])$/.exec(_)){const M=Number(h[1]),x=Number(h[2]),T=h[3]==="h"?2:4,k=(x===2?2:4)*T;g={align:k,size:M*m(k,x*T)}}else if(h=/^mat([234])x([234])<(f32|f16)>$/.exec(_)){const M=Number(h[1]),x=Number(h[2]),T=h[3]==="f16"?2:4,k=(x===2?2:4)*T;g={align:k,size:M*m(k,x*T)}}else if(_.startsWith("array<")&&_.endsWith(">")){const M=_.slice(6,-1),x=a(M,",");if(x.length!==2)return null;const T=y(x[1],new Set);if(!(T>0))return null;const k=L(x[0],R);if(!k)return null;const P=m(k.align,k.size);g={align:k.align,size:T*P}}else if(v.has(_)){const M=v.get(_);if(M===null||R.has("s:"+_))return null;R.add("s:"+_);const x=a(M,",");let T=0,k=1,P=!0;for(let A=0;A<x.length;A++){const U=x[A].trim();if(!U)continue;const $=Za(U);if(!$){P=!1;break}let ae=null,O=null;for(let E=0;E<$.attrs.length;E++){const j=$.attrs[E];if(j.name==="align"){const ne=y(j.arg,new Set);if(!(ne>0)||(ne&ne-1)!==0||ae!==null){P=!1;break}ae=ne}else if(j.name==="size"){const ne=y(j.arg,new Set);if(!(ne>0)||O!==null){P=!1;break}O=ne}}if(!P)break;const C=/^[A-Za-z_][A-Za-z0-9_]*\s*:\s*(.+)$/.exec($.rest);if(!C){P=!1;break}const D=L(C[1],R);if(!D){P=!1;break}const W=ae!==null?ae:D.align;if(W<D.align){P=!1;break}const ie=O!==null?O:D.size;if(ie<D.size){P=!1;break}T=m(W,T)+ie,W>k&&(k=W)}R.delete("s:"+_),P&&T>0&&(g={align:k,size:m(k,T)})}}return g&&K.set(_,g),g},Y=new Set;for(let q=0;q<S.length;q++){const{attrs:R,rest:_}=S[q],g=/^var(?:\s*<\s*([^>]+?)\s*>)?\s+[A-Za-z_][A-Za-z0-9_]*\s*:\s*([\s\S]+)$/.exec(_),h=g?!!(g[1]&&g[1].split(",")[0].trim()==="uniform"):/^var\s*<\s*uniform\b/.test(_);if(!g){if(h)return s();continue}let M=null,x=null,T=!1;for(let A=0;A<R.length;A++){const U=R[A];U.name==="group"?M?T=!0:M=U:U.name==="binding"&&(x?T=!0:x=U)}if(T||!!M!=!!x){if(h)return s();continue}if(!M)continue;const k=y(M.arg,new Set);if(!Number.isSafeInteger(k)){if(h)return s();continue}if(k!==0)continue;const P=y(x.arg,new Set);if(!Number.isSafeInteger(P)||P<0){if(h)return s();continue}if(Y.has(P)||i.has(P)?(Y.add(P),i.delete(P)):i.set(P,g[2].replace(/\s+/g,"")),h)if(Y.has(P)||r.has(P))r.set(P,0);else{const A=L(g[2],new Set);r.set(P,A&&A.size>0?A.size:0)}else Y.has(P)&&r.has(P)&&r.set(P,0)}}catch{return s()}return{kinds:i,uniformMinSizes:r}}function Qa(e){if(!(e>0))return;const i=Pr.get(e);Pr.delete(e),i&&(i.sealed=!0,i.pendingChecks<=0&&(i.settled=!0,i.failed||(i.entries=null)))}function z0(e){const i=e|0;if(i<=0){const r=ji;ji=0,Qa(r);return}ji>0&&ji!==i&&Qa(ji),ji=i,Pr.has(i)||Pr.set(i,Ds(!1))}function _l(e,i){if(!e||e.failed)return;if(e.failed=!0,e.sealed&&e.pendingChecks<=0&&(e.settled=!0),l.deviceGen!==e.gen||Yt!==e.resetGen){e.entries=null;return}const r=e.entries;if(e.entries=null,r)for(let s=r.length-1;s>=0;s--){const n=r[s];n.rec.failed=!0,n.rec.pipe=null,ti.get(n.id)===n.rec&&(n.prev!==void 0?ti.set(n.id,n.prev):ti.delete(n.id))}oe.log("invar webgpu gpu3d pipeline batch rolled back: "+i),oe.requestFrame()}function Lr(e){e.pendingChecks--,e.sealed&&e.pendingChecks<=0&&(e.settled=!0,e.failed||(e.entries=null),oe.requestFrame())}function M0(e,i,r){if(!e.wgslSrc)return null;const s=t.device&&t.device.limits||{},n=s.maxVertexBufferArrayStride||2048,c=s.maxVertexAttributes||16,m=s.maxVertexBuffers||8,a=e.colorFormat===5;if(a&&(!e.hasDepth||e.sampleCount!==1)||e.colorFormat===3&&t.customF16Ok===!1||e.streams.length>m||e.attrs.length>c)return null;for(let x=0;x<e.streams.length;x++){const T=e.streams[x];if(T.stride>n||T.stride%4!==0)return null;for(let k=0;k<T.attrs.length;k++)if(T.attrs[k].offset%4!==0)return null}const{kinds:o,uniformMinSizes:f}=L0(e.wgslSrc),v=new Map,p=new Map,S=new Set,w=new Set;for(const x of e.textureBindings){const T=o.get(16+x.texSlot)||"texture_2d<f32>",k=T.startsWith("texture_depth_");v.set(x.texSlot,k?"depth":T.includes("<u32>")?"uint":T.includes("<i32>")?"sint":"float"),(o.get(32+x.sampSlot)||"sampler")==="sampler_comparison"?p.set(x.sampSlot,"comparison"):(k?S.add(x.sampSlot):w.add(x.sampSlot),p.has(x.sampSlot)||p.set(x.sampSlot,"filtering"))}for(const x of S)!w.has(x)&&p.get(x)!=="comparison"&&p.set(x,"non-filtering");const y=!a||!!e.wgslFs,K=[],L=y?Ls|zs:Ls;let Y=!1;for(const x of e.uniformBlocks){const T=f.get(x.slot)||0;if(T>0){const k=Math.ceil(T/16)*16;K.push({binding:x.slot,visibility:L,buffer:{type:"uniform",minBindingSize:k}})}else Y=!0,K.push({binding:x.slot,visibility:L,buffer:{type:"uniform"}})}for(const[x,T]of v)K.push({binding:16+x,visibility:L,texture:{sampleType:T,viewDimension:"2d"}});for(const[x,T]of p)K.push({binding:32+x,visibility:L,sampler:{type:T}});const q=e.streams.map(x=>({arrayStride:x.stride,stepMode:x.stepMode===1?"instance":"vertex",attributes:x.attrs.map(T=>({shaderLocation:T.location,format:d0[T.format],offset:T.offset}))})),R=a?[]:(()=>{const x={format:e.colorFormat===3?"rgba16float":"rgba8unorm"};if(e.blendEnabled){const T=Xa[e.opRgb],k=Xa[e.opAlpha],P=T==="min"||T==="max",A=k==="min"||k==="max";x.blend={color:{operation:T,srcFactor:P?"one":ml[e.srcRgb],dstFactor:P?"one":ml[e.dstRgb]},alpha:{operation:k,srcFactor:A?"one":ml[e.srcAlpha],dstFactor:A?"one":ml[e.dstAlpha]}}}return[x]})(),_={label:"invar-gpu3d-"+i,vertex:{module:null,entryPoint:e.wgslVs||"vs_main",buffers:q},primitive:{topology:m0[e.topology],cullMode:v0[e.cullMode],frontFace:e.frontFace===1?"cw":"ccw"},multisample:{count:e.sampleCount}};if(y&&(_.fragment={module:null,entryPoint:e.wgslFs||"fs_main",targets:R}),e.hasDepth){const x={format:"depth32float",depthWriteEnabled:!!e.depthWrite,depthCompare:e.depthTest?$a[e.depthCompare]:"always"};e.polygonOffsetEnabled&&e.topology===0&&(x.depthBias=Math.trunc(e.polygonOffsetUnits),x.depthBiasSlopeScale=e.polygonOffsetFactor),_.depthStencil=x}const g={id:i,gen:l.deviceGen,resetGen:Yt,desc:e,bgl:null,pipe:null,mod:null,pipeDescBase:null,failed:!1,texSlots:v,sampSlots:p,uniformMinSizes:f,unverifiedUniform:Y,batch:r,variants:null},h=(x,T)=>{l.deviceGen!==g.gen||Yt!==g.resetGen||_l(r,"pipe "+g.id+" "+x+": "+T)};let M=!1;try{Ai(),M=Gi;const x=d.createBindGroupLayout({entries:K}),T=d.createPipelineLayout({bindGroupLayouts:[x]}),k=d.createShaderModule({label:"invar-gpu3d-mod-"+i,code:e.wgslSrc});_.layout=T,_.vertex.module=k,_.fragment&&(_.fragment.module=k),g.bgl=x,g.mod=k,g.pipeDescBase=_;let P=Promise.resolve();typeof k.getCompilationInfo=="function"&&(r.pendingChecks++,P=k.getCompilationInfo().then(A=>{const U=A&&Array.isArray(A.messages)?A.messages.filter($=>$&&$.type==="error"):[];U.length>0&&h("WGSL error",U.map($=>`${$.lineNum}:${$.linePos} ${$.message}`).join("; ")),Lr(r)},A=>{t.lost||h("WGSL compilationInfo rejected",A),Lr(r)})),pr>=0||globalThis.__mbrender||typeof d.createRenderPipelineAsync!="function"?g.pipe=d.createRenderPipeline(_):(r.pendingChecks++,r.compiling=!0,d.createRenderPipelineAsync(_).then(A=>{g.pipe=A,Lr(r)},A=>P.then(()=>{h("pipeline error",A&&A.message||A),Lr(r)})))}catch(x){oe.log("invar webgpu gpu3d pipeline create error: "+x),g.failed=!0,g.pipe=null}return M&&(r.pendingChecks++,ki().then(x=>{const T=x.find(Boolean);T&&h("pipeline scope error",T.message||T),Lr(r)},x=>{t.lost||h("pipeline scope rejected",x),Lr(r)})),g.failed?null:g}function Us(e){const i=ti.get(e);return!i||i.failed||i.gen!==l.deviceGen||i.resetGen!==Yt?-1:i.batch.compiling&&!i.batch.settled?0:i.pipe?1:-1}function R0(e){const i=Us(e),r=i===1?ti.get(e).variants:null;if(r){for(const s of r.values())if(s.compiling)return 0}return i}function U0(e,i){if(t.lost||e<=0)return!1;const r=xn(i);return r?en([e],[r],Ds(!0)):!1}function Ds(e){return{failed:!1,settled:!1,sealed:e,compiling:!1,pendingChecks:0,entries:[],gen:l.deviceGen,resetGen:Yt}}function D0(e,i){if(t.lost)return!1;const r=ji,s=r>0&&Pr.get(r)||null;if(s&&(s.failed||s.gen!==l.deviceGen||s.resetGen!==Yt))return!1;const n=bn(e,i);return n?n.length===0?!0:en(e,n,s||Ds(!0)):(s&&_l(s,"invalid batch frame"),!1)}function en(e,i,r){const s=r.sealed?null:r;for(let c=0;c<i.length;c++){const m=e[c]|0,a=ti.get(m);if(a&&a.batch&&a.batch!==r&&!a.batch.settled)return s&&_l(s,"overlapping pending pipeline id "+m),!1}const n=[];for(let c=0;c<i.length;c++){const m=e[c]|0,a=ti.has(m)?ti.get(m):void 0,o=M0(i[c],m,r);if(!o){for(let f=0;f<n.length;f++)n[f].rec.failed=!0,n[f].rec.pipe=null;return s?_l(s,"pipe "+m+" synchronous create failed"):(r.failed=!0,r.sealed&&r.pendingChecks<=0&&(r.settled=!0),r.entries=null),!1}n.push({id:m,rec:o,prev:a})}r.entries||(r.entries=[]);for(let c=0;c<n.length;c++){const m=n[c];r.entries.push(m),ti.set(m.id,m.rec)}return r.sealed&&r.pendingChecks<=0&&!r.failed&&(r.settled=!0,r.entries=null),!0}function G0(e){ti.delete(e)}function tn(e,i,r,s,n,c,m,a){if(!a&&!n&&c===1)return ct(e),!0;const o=e.gpu3dWgpu;if(o&&o.w===i&&o.h===r&&o.format===s&&!!o.depthOnly==!!a&&o.colorTex===(a?null:e.wgpuTex)&&o.hasDepth===n&&o.sampleCount===c&&(!n||c!==4||!!o.resolvedDepthTex===m))return!0;ct(e);const f={w:i,h:r,format:s,depthOnly:!!a,colorTex:a?null:e.wgpuTex,mips:e.mips||1,hasDepth:n,sampleCount:c,depthTex:null,depthView:null,msaaColorTex:null,msaaColorView:null,msaaDepthTex:null,msaaDepthView:null,resolvedDepthTex:null,resolvedDepthView:null};try{a?(f.depthTex=d.createTexture({size:[i,r,1],sampleCount:1,format:"depth32float",usage:tt|et}),f.depthView=f.depthTex.createView({aspect:"depth-only"})):c===4?(f.msaaColorTex=d.createTexture({size:[i,r,1],sampleCount:4,format:s,usage:tt}),f.msaaColorView=f.msaaColorTex.createView(),n&&(f.msaaDepthTex=d.createTexture({size:[i,r,1],sampleCount:4,format:"depth32float",usage:tt|et}),f.msaaDepthView=f.msaaDepthTex.createView({aspect:"depth-only"}),m&&(f.resolvedDepthTex=d.createTexture({size:[i,r,1],sampleCount:1,format:"depth32float",usage:tt|et}),f.resolvedDepthView=f.resolvedDepthTex.createView({aspect:"depth-only"})))):n&&(f.depthTex=d.createTexture({size:[i,r,1],sampleCount:1,format:"depth32float",usage:tt|et}),f.depthView=f.depthTex.createView({aspect:"depth-only"}))}catch(v){return oe.log("invar webgpu gpu3d attachment alloc error: "+v),e.gpu3dWgpu=f,ct(e),!1}return e.gpu3dWgpu=f,!0}function A0(e,i,r,s,n){if(e<=0||e>=Ni-st)return!1;const c=(s&Bs)!==0;let m=null;const a=()=>{const E=Tt.get(e);E&&E!==m&&!!E.depthOnly===c&&ct(E)},o=()=>(a(),!1);if(t.lost||i<=0||r<=0)return o();const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>f||r>f)return o();const v=(s&dn)!==0,p=(s&Is)!==0,S=(s&mn)!==0?4:1,w=(s&vn)!==0;if(c&&s!==(Bs|Is))return o();const y=Rs();if(S===4&&!(y&Fs)||v&&!(y&Os)||v&&S===4&&!(y&Es))return o();const K=(y&Ns)!==0,L=hn(n,i,r,e,p,S,y,c);if(!L)return o();const Y=c?"depth32float":v?"rgba16float":"rgba8unorm",q=w?Hr(i,r):1;let R=Tt.get(e),_=R;const g=c?!_||!_.depthOnly||_.w!==i||_.h!==r:!_||_.depthOnly||!_.wgpuTex||_.w!==i||_.h!==r||!!_.isF16!==v||!!_.mipmaps!==w||(_.mips||1)!==q,h=[];let M=!1;for(let E=0;E<L.draws.length;E++){const j=L.draws[E],ne=ti.get(j.pipeId),ce=Us(j.pipeId);if(ce<0)return o();ce===0&&(M=!0);const N=ne.desc;if(N.colorFormat===5!==c||!c&&N.colorFormat===3!==v||N.hasDepth!==p||N.sampleCount!==S||j.vbIds.length<N.streams.length)return o();const V=[];for(let H=0;H<N.streams.length;H++){const de=ci.get(j.vbIds[H]);if(!de||!de.buf||de.usage!==0)return o();V.push(de)}let ue=null;if(j.ibId>0){if(ue=ci.get(j.ibId),!ue||!ue.buf||ue.usage!==(j.ibU32?2:1))return o();if(j.count>0&&j.instCount>0){const H=j.ibU32?4:2,de=j.first*H,ve=j.count*H;if(de<0||ve<0||de>ue.byteLen||ve>ue.byteLen-de)return o()}}const X=new Map;for(const H of j.uniforms){const de=ci.get(H.bufId);if(!de||!de.buf||de.usage!==3||!(de.byteLen>0)||!(de.allocSize>0))return o();X.set(H.slot,de)}const re=new Map,J=new Map,G=new Map;for(const H of j.textures){const de=vl.get(H.sid);if(!de||!de.samp||G.has(H.sslot)&&G.get(H.sslot)!==H.sid)return o();re.set(H.tslot,H),G.set(H.sslot,H.sid),J.set(H.sslot,de)}const I=[];if(p&&ne.unverifiedUniform)return o();for(const H of N.uniformBlocks){const de=X.get(H.slot);if(!de)return o();const ve=ne.uniformMinSizes&&ne.uniformMinSizes.get(H.slot)||0;if(ve>0&&de.byteLen<ve)return o();I.push({kind:"buf",binding:H.slot,buf:de.buf})}for(const[H]of ne.texSlots){const de=re.get(H);if(!de)return o();I.push({kind:"tex",binding:16+H,tid:de.tid})}for(const[H]of ne.sampSlots){const de=J.get(H);if(!de)return o();I.push({kind:"samp",binding:32+H,samp:de.samp})}h.push({dr:j,rec:ne,vbs:V,ib:ue,bgPlan:I,sMap:J})}for(const E of h){let j=0,ne=0;const ce=E.sMap;for(const N of E.bgPlan)if(N.kind==="tex")if(N.tid>=Wr){if(N.tid===Wr||N.tid>=Wr+un+1)return o();const V=Hi.get(N.tid-Wr);if(!V||!V.view)return o();if(N.view=V.view,V.fmt===6){const ue=N.binding-16;for(const X of E.rec.desc.textureBindings){if(X.texSlot!==ue)continue;const re=ce.get(X.sampSlot);if(!re||re.compare||!re.nearest)return o();_0||(j|=1<<X.texSlot,ne|=1<<X.sampSlot)}}}else if(N.tid>=Ni){const V=N.tid-Ni,ue=Tt.get(V),X=ue&&ue.gpu3dWgpu,re=X&&X.depthOnly?ue.depthOnly&&X.colorTex===null&&ue.wgpuTex===null&&X.w===ue.w&&X.h===ue.h:X&&X.colorTex===ue.wgpuTex&&X.w===ue.w&&X.h===ue.h&&X.mips===(ue.mips||1);if(!ue||!X||!X.hasDepth||!re)return ue&&ct(ue),o();if(X.sampleCount===4){if(!K||!X.resolvedDepthView)return o();N.view=X.resolvedDepthView}else{if(!X.depthView)return o();N.view=X.depthView}const J=N.binding-16;if(E.rec.texSlots.get(J)==="float")for(const G of E.rec.desc.textureBindings){if(G.texSlot!==J)continue;const I=ce.get(G.sampSlot);if(!I||I.compare||!I.nearest)return o();j|=1<<G.texSlot,ne|=1<<G.sampSlot}}else{const V=wi(N.tid);if(!V||!V.wgpuView||_&&V.wgpuTex&&V.wgpuTex===_.wgpuTex)return o();N.src=V}if(E.bgl=E.rec.bgl,E.pipe=E.rec.pipe,j!==0&&Us(E.dr.pipeId)===1){for(const ue of E.rec.desc.textureBindings)if((ne&1<<ue.sampSlot)!==0){const X=ce.get(ue.sampSlot);if(!X||X.compare||!X.nearest)return o()}const N=j+":"+ne;E.rec.variants||(E.rec.variants=new Map);let V=E.rec.variants.get(N);if(!V){if(!E.rec.mod||!E.rec.pipeDescBase)return o();const ue=Ls|zs,X=[];for(const ve of E.rec.desc.uniformBlocks){const Te=E.rec.uniformMinSizes&&E.rec.uniformMinSizes.get(ve.slot)||0;Te>0?X.push({binding:ve.slot,visibility:ue,buffer:{type:"uniform",minBindingSize:Math.ceil(Te/16)*16}}):X.push({binding:ve.slot,visibility:ue,buffer:{type:"uniform"}})}for(const[ve,Te]of E.rec.texSlots){const be=(j&1<<ve)!==0?"unfilterable-float":Te;X.push({binding:16+ve,visibility:ue,texture:{sampleType:be,viewDimension:"2d"}})}for(const[ve,Te]of E.rec.sampSlots){const be=(ne&1<<ve)!==0&&Te!=="comparison"?"non-filtering":Te;X.push({binding:32+ve,visibility:ue,sampler:{type:be}})}const re=V={bgl:null,pipe:null,failed:!1,compiling:!1,gen:l.deviceGen,resetGen:Yt},J=()=>!t.lost&&l.deviceGen===re.gen&&Yt===re.resetGen,G=ve=>{re.failed||!J()||(re.failed=!0,re.pipe=null,oe.log("invar webgpu gpu3d unfilterable variant error: "+(ve&&ve.message||ve)))};let I=!1,H=null;try{Ai(),I=Gi,re.bgl=d.createBindGroupLayout({entries:X});const ve=d.createPipelineLayout({bindGroupLayouts:[re.bgl]}),Te=Object.assign({},E.rec.pipeDescBase,{layout:ve});pr>=0||globalThis.__mbrender||typeof d.createRenderPipelineAsync!="function"?re.pipe=d.createRenderPipeline(Te):(re.compiling=!0,H=d.createRenderPipelineAsync(Te))}catch(ve){re.compiling=!1,G(ve)}const de=I?ki().then(ve=>{const Te=ve.find(Boolean);Te&&G(Te)},G):null;H&&Promise.all([H.then(ve=>{re.pipe=ve},G),de]).then(()=>{re.compiling=!1,J()&&oe.requestFrame()}),E.rec.variants.set(N,V)}if(V.compiling){M=!0;continue}if(V.failed||!V.pipe||!V.bgl)return o();E.bgl=V.bgl,E.pipe=V.pipe}}if(M)return _n;let x=0;const T=l.deviceGen,k=Yt;let P=null,A=_,U=null;const $=[],ae=[];let O=null,C=!1,D=null,W=null,ie=null;try{if(Ai(),C=Gi,g){if(c)W={tex:null,fb:null,wgpuTex:null,wgpuView:null,wgpuRenderView:null,w:i,h:r,isF16:!1,depthOnly:!0,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen};else{const N=tt|et|Nt|Rt;D=d.createTexture({size:[i,r,1],mipLevelCount:q,format:Y,usage:N});const V=D.createView(),ue=q>1?D.createView({baseMipLevel:0,mipLevelCount:1}):V;W={tex:null,fb:null,wgpuTex:D,wgpuView:V,wgpuRenderView:ue,w:i,h:r,isF16:v,depthOnly:!1,mipmaps:w,mips:q,layerGen:++l.wgpuLayerGen}}if(!tn(W,i,r,Y,p,S,K,c)){if(D){try{D.destroy()}catch{}D=null}return o()}m=R||null,_=W,A=_}else if(!tn(_,i,r,Y,p,S,K,c))return o();x=_.depthSubmitSeq=(_.depthSubmitSeq||0)+1,P=_.gpu3dWgpu;const E=d.createCommandEncoder();t.pendingMipmaps&&t.pendingMipmaps.length>0&&(U=t.pendingMipmaps.splice(0),wr(t,E,U,$,ae),ae.length>0&&(O=new Set(ae.map(N=>N.tex))));const j=_.gpu3dWgpu,ne=c?{colorAttachments:[]}:(()=>{const N=_.wgpuRenderView||_.wgpuView;return{colorAttachments:[S===4?{view:j.msaaColorView,resolveTarget:N,loadOp:"clear",storeOp:"discard",clearValue:{r:L.cc[0],g:L.cc[1],b:L.cc[2],a:L.cc[3]}}:{view:N,loadOp:L.hasCc||g?"clear":"load",storeOp:"store",clearValue:L.hasCc?{r:L.cc[0],g:L.cc[1],b:L.cc[2],a:L.cc[3]}:{r:0,g:0,b:0,a:0}}]}})();p&&(ne.depthStencilAttachment={view:S===4?j.msaaDepthView:j.depthView,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:L.cd});const ce=E.beginRenderPass(ne);ce.setViewport(L.vx,L.vy,L.vw,L.vh,0,1);for(const N of h){const{dr:V,rec:ue,vbs:X,ib:re,bgPlan:J}=N;if(V.count===0||V.instCount===0)continue;let G=L.vx,I=L.vy,H=L.vx+L.vw,de=L.vy+L.vh;if(V.hasSc&&(G=Math.max(0,V.sx),I=Math.max(0,V.sy),H=Math.min(i,V.sx+V.sw),de=Math.min(r,V.sy+V.sh),H<=G||de<=I))continue;ce.setScissorRect(G,I,H-G,de-I),ce.setPipeline(N.pipe||ue.pipe);const ve=[];for(const be of J)if(be.kind==="buf")ve.push({binding:be.binding,resource:{buffer:be.buf}});else if(be.kind==="samp")ve.push({binding:be.binding,resource:be.samp});else if(be.view)ve.push({binding:be.binding,resource:be.view});else{const Ae=kr(be.src,1,O);ve.push({binding:be.binding,resource:Ae&&Ae.view?Ae.view:t.standView})}const Te=d.createBindGroup({layout:N.bgl||ue.bgl,entries:ve});ce.setBindGroup(0,Te);for(let be=0;be<X.length;be++)ce.setVertexBuffer(be,X[be].buf);re?(ce.setIndexBuffer(re.buf,V.ibU32?"uint32":"uint16"),ce.drawIndexed(V.count,V.instCount,V.first,0,0)):ce.draw(V.count,V.instCount,V.first,0)}if(ce.end(),S===4&&p&&K&&j.msaaDepthView&&j.resolvedDepthView&&Tr){const N=E.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:j.resolvedDepthView,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:1}});N.setViewport(0,0,i,r,0,1),N.setScissorRect(0,0,i,r),N.setPipeline(Tr);const V=d.createBindGroup({layout:Nr,entries:[{binding:0,resource:j.msaaDepthView}]});N.setBindGroup(0,V),N.draw(3,1,0,0),N.end()}if(xe.submit([E.finish()]),g){if(m&&m.wgpuTex){ct(m),t.cancelPendingMipmap(m.wgpuTex);try{m.wgpuTex.destroy()}catch{}dr(st+e),vr(st+e),yi(!0)}else m&&ct(m);D=null,Tt.set(e,_)}U=null,C&&(ie=ki(),C=!1)}catch(E){if(W&&ct(W),D){try{D.destroy()}catch{}D=null}return U&&(Xt(t,U),U=null),oe.log("invar webgpu gpu3d pass error: "+E),o()}finally{if(C){C=!1;try{ki().catch(()=>{})}catch{}}}if(ie){const E=j=>{t.lost||l.deviceGen!==T||Yt!==k||(oe.log("invar webgpu gpu3d pass scope "+j),Tt.get(e)===A&&(A.gpu3dWgpu===P&&A.depthSubmitSeq===x?(ct(A),Vs(e)):c||Vs(e)))};ie.then(j=>{const ne=j.find(Boolean);ne&&E("error: "+(ne.message||ne))},j=>E("rejected: "+j))}if(ae.length>0&&yr(t,ae),$.length>0){const E=m&&m.wgpuTex?$.filter(j=>j&&j.tex!==m.wgpuTex):$;E.length>0&&Xt(t,E)}return c||(_.mipmaps&&_.mips>1&&Sr(_.wgpuTex,i,r,_.mips,Y),_.gamutP3=void 0,dr(st+e),vr(st+e),yi(!0)),!0}const rn={kind:"webgpu",state:t,info:u0,readCanvasRgba:()=>{throw new Error("H.renderPixels() is synchronous WebGL2-only; use await H.renderPixelsAsync() for WebGPU.")},readCanvasRgbaAsync:async()=>{const e=l.wgpuWin,i=l.winActive;if(!e)return null;const r=l.canvas.width|0,s=l.canvas.height|0;if(!!!(e.cv&&e.cvOk&&!e.cv.ride&&e.cv.w===r&&e.cv.h===s&&e.cvDpr===l.dpr)&&l.lastKept&&Ps(!0,null,l.lastN,l.lastR,l.lastG,l.lastB,!0),!e.cv||!e.cvOk||e.cv.ride||e.cv.w!==r||e.cv.h!==s||e.cvDpr!==l.dpr)return null;const c=await Ol(e.cv.tex,e.cv.w,e.cv.h,z==="bgra8unorm",!1,e.cv.view,z);return!c||i!==0&&(!ni[i]||ni[i].closed||ni[i].wgpuWin!==e)||i===0&&(ni[0]?ni[0].wgpuWin!==e&&l.wgpuWin!==e:l.wgpuWin!==e)?null:c},drive:e=>e===11?l.contextAnew:!1,present:e0,canPresentQuiet:Zc,presentFromCache:t0,renderDirty:lo,renderScrollShift:so,glassLightAngle:ro,isLost:()=>t.lost,warmCorePipelines:Pc,layerRender:i0,meshDrawBatch:r0,layerUploadRgba:l0,shaderCreate:n0,shaderRun:c0,shaderDestroy:o0,gpu3dCaps:Rs,gpu3dBackendName:S0,gpu3dBufferCreate:x0,gpu3dBufferUpdate:b0,gpu3dBufferDestroy:h0,gpu3dTextureCreate:k0,gpu3dTextureDestroy:C0,gpu3dSamplerCreate:y0,gpu3dSamplerDestroy:w0,gpu3dPipelineCreate:U0,gpu3dPipelinesCreate:D0,gpu3dPipelineStatus:R0,gpu3dBatchGroupSet:z0,gpu3dPipelineDestroy:G0,gpu3dPassRun:A0,gpu3dDestroyLayer:ct,gpu3dReset:g0};return t.backend=rn,Ms(),rn}function Ko(u,b,d,Q,z,F){return l.wgpuState&&l.wgpuState.backend?l.wgpuState.backend.layerRender(u,b,d,Q,z,F):0}async function Yo(u){const b=u|0,d=Tt.get(b);if(!d||!d.wgpuTex||!(d.w>0&&d.h>0))return null;const Q=d.layerGen,z=await Ol(d.wgpuTex,d.w,d.h,!1,!!d.isF16);if(!z)return null;const F=Tt.get(b);return!F||F!==d||F.layerGen!==Q?null:z}function Ho(u){if(!Wn())return!1;const b=l.wgpuState.device,d=l.deviceGen,Q=typeof b.pushErrorScope=="function"&&typeof b.popErrorScope=="function";let z=!1;try{const F=u.canvas.getContext("webgpu");if(!F)return!1;if(Q&&(b.pushErrorScope("validation"),b.pushErrorScope("out-of-memory"),b.pushErrorScope("internal"),z=!0),F.configure({device:b,format:l.wgpuState.surfFmt,alphaMode:"premultiplied",usage:tt}),l.wgpuWin={ctx:F,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},u.wgpuWin=l.wgpuWin,z){z=!1;const _e=pe=>{if(!(l.stopped||l.deviceGen!==d||u.closed||u.closing)){oe.log(pe),jn(u,!0);try{u.win.close()}catch{}}};Promise.all([b.popErrorScope(),b.popErrorScope(),b.popErrorScope()]).then(pe=>{const ke=pe.find(Boolean);ke&&_e("invar webgpu popup configure scope error: "+(ke.message||ke))},pe=>{_e("invar webgpu popup configure scope rejected: "+pe)})}return typeof l.applyCurrentWinColorGamut=="function"&&l.applyCurrentWinColorGamut(),!0}catch{return z&&Promise.all([b.popErrorScope(),b.popErrorScope(),b.popErrorScope()]).catch(()=>{}),!1}}async function jo(u){try{const b=u.createShaderModule({label:"invar-basic",code:zo});if(b&&typeof b.getCompilationInfo=="function"){const d=await b.getCompilationInfo();if(d&&Array.isArray(d.messages)&&d.messages.some(Q=>Q&&Q.type==="error")){const Q=d.messages.filter(z=>z&&z.type==="error").map(z=>`${z.lineNum}:${z.linePos} ${z.message}`).join("; ");return oe.log("invar webgpu invar-basic compile error: "+Q),{ok:!1,reason:"wgpu-shader-compile-error"}}}return{ok:!0,mod:b}}catch{return{ok:!1,reason:"wgpu-shader-compile-error"}}}return{compileCoreShader:jo,createWebGPUBackend:Wo,destroyWgpuWin:ql,destroyWgpuDevice:Do,wgpuUploadRgbaTexture:Go,wgpuUploadBitmapTexture:Ao,wgpuUploadStream:oa,wgpuDrawStreamLayer:No,wgpuPutGlyph:Io,wgpuAtlasPut:ca,wgpuAtlasResizePages:Bo,wgpuLayerRender:Ko,wgpuLayerReadRgbaAsync:Yo,wgpuSetupPopupWindow:Ho}}typeof globalThis<"u"&&(globalThis.__mbhost&&typeof globalThis.__mbhost._registerWebGPUFactory=="function"?globalThis.__mbhost._registerWebGPUFactory(5,As):globalThis.__invarPendingWebGPU={abi:5,factory:As})})();
