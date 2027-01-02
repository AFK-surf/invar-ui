import assert from "node:assert/strict";
import { promisify } from "node:util";
import { execFile, execFileSync } from "node:child_process";
import { readFileSync, cpSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { build } from "esbuild";

const cwd = mkdtempSync(join(tmpdir(), "icons-consumer-"));
const run = (cmd, ...args) => execFileSync(cmd, args, { cwd, stdio: "inherit" });
// Copy the locked aliases so react-dom resolves the matching React peer.
function fixture(from, to = from) {
  const dest = join(cwd, "node_modules", to);
  rmSync(dest, { recursive: true, force: true });
  cpSync(resolve("node_modules", from), dest, { recursive: true });
}
async function check(label, source) {
  writeFileSync(join(cwd, "check.tsx"), source);
  await Promise.all(
    ["NodeNext", "Bundler"].map(async (mode) => {
      console.log(label, "strict", mode);
      await promisify(execFile)(
        resolve("node_modules/.bin/tsc"),
        [
          "--strict",
          "--noEmit",
          "--target",
          "ES2022",
          "--moduleResolution",
          mode,
          "--module",
          mode === "Bundler" ? "ESNext" : mode,
          "--jsx",
          "react-jsx",
          ...(label === "Vue" ? ["--jsxImportSource", "vue"] : []),
          "check.tsx",
        ],
        { cwd },
      ).catch((error) => {
        console.error(error.stdout);
        throw error;
      });
    }),
  );
}
try {
  // CI tests the exact archive used for the concurrent publication dry run.
  const reuse = process.env.INVAR_ICONS_USE_PACK === "1";
  const [pack] = JSON.parse(
    reuse
      ? readFileSync("release/pack.json", "utf8")
      : execFileSync("npm", ["pack", "--silent", "--json", "--pack-destination", cwd], {
          maxBuffer: 16000000,
        }),
  );
  if (reuse) {
    assert.match(pack.filename, /^invar-ui-icons-[a-zA-Z0-9.+-]+\.tgz$/);
    cpSync(join("release", pack.filename), join(cwd, pack.filename));
  }
  console.log(pack.size, pack.unpackedSize, pack.entryCount);
  const { iconNames, colorIconNames } = await import("../dist/generated/catalog.js");
  const files = new Set(pack.files.map((f) => f.path));
  const logoNames = iconNames.filter((name) => name.endsWith("-logo"));
  for (const [folder, of] of [["icons", iconNames], ["vue", iconNames], ["generated/data", iconNames], ["logos", logoNames], ["generated/logo-data", logoNames], ["color", colorIconNames], ["generated/color-data", colorIconNames]])
    for (const ext of ["js", "d.ts"]) {
      assert.equal(
        [...files].filter((f) => f.startsWith("dist/" + folder + "/") && f.endsWith("." + ext)).length,
        of.length,
      );
    }
  writeFileSync(join(cwd, "package.json"), '{"private":true,"type":"module"}');
  run("npm", "install", "--offline", "--no-audit", "--no-fund", "--ignore-scripts", "./" + pack.filename);
  cpSync("test/inputs.mjs", join(cwd, "inputs.mjs"));
  run("node", "inputs.mjs");
  const pure = `
 import {renderIconSvg,renderIconData,type IconPath,type IconRenderResult} from '@invar-ui/icons/svg'
 import {icon} from '@invar-ui/icons/data/arrow-right'
 import {iconNames} from '@invar-ui/icons/catalog'
 const result:IconRenderResult=renderIconData(icon)
 const path:IconPath=result.paths[0]
 renderIconSvg(icon,{size:16})
 import {renderIconSprite,type IconSpriteOptions} from '@invar-ui/icons/svg'
 import {defineInvarIcon,renderIconElement} from '@invar-ui/icons/web-component'
 import {renderLogoSvg,type LogoData} from '@invar-ui/icons/logo'
 import {logo} from '@invar-ui/icons/logo-data/google-logo'
 const google:LogoData=logo
 renderLogoSvg(google,{size:20,dark:true,title:"Google",prefix:"a-"})
 import {renderColorIconSvg,colorTones,type ColorIconData} from '@invar-ui/icons/color-svg'
 import {icon as laptop} from '@invar-ui/icons/color-data/laptop-pro'
 const inColor:ColorIconData=laptop
 renderColorIconSvg(inColor,{size:32,dark:true,tone:colorTones[0],title:"Laptop",prefix:"a-"})
 const spriteOptions:IconSpriteOptions={prefix:"ui-"}
 renderIconSprite([icon],spriteOptions)
 renderIconElement(document,icon,{title:"Next"})
 const Tag=defineInvarIcon({next:icon})
 if(Tag) {
   const element=new Tag()
   element.icon=icon
   element.name="square"
   element.size=20
   const size:string|null=element.size
   element.color=undefined
 }
 `;
  await check("framework-free", pure);
  run(
    "node",
    "--input-type=module",
    "-e",
    String.raw`
 import assert from 'node:assert/strict'
 import {renderIconSvg,invarPen,renderIconData,resolveVariant} from '@invar-ui/icons/svg'
 import {icon} from '@invar-ui/icons/data/arrow-right'
 import {iconNames,iconGroups,iconWords,iconCovers,iconGroupOf} from '@invar-ui/icons/catalog'
 assert.ok(iconNames.length>0)
 assert.equal(iconNames.length,iconWords.length)
 assert.equal(iconNames.length,iconGroupOf.length)
 assert.equal(iconCovers.length,iconGroups.length)
 assert.ok(iconCovers.every(n=>iconNames.includes(n)))
 assert.equal(renderIconData(icon),renderIconData(icon,{manner:'plain'}))
 assert.equal(resolveVariant({manner:'technical',corner:'c3'}).corner,'c3')
 assert.equal(invarPen(2.25,16),1.5)
 assert.match(renderIconSvg(icon),/stroke-width="1.84"/)
 assert.ok(renderIconSvg(icon,{color:'"<'}).includes('&quot;&lt;'))
 assert.throws(()=>import.meta.resolve('react'))
 const {renderLogoSvg}=await import('@invar-ui/icons/logo')
 const logoOf=async(name)=>(await import('@invar-ui/icons/logo-data/'+name)).logo
 const [apple,music]=[await logoOf('apple-logo'),await logoOf('apple-music-logo')]
 assert.match(renderLogoSvg(apple),/^<svg xmlns="[^"]+" width="24" height="24" viewBox="[^"]+" fill="currentColor" color="#000">/)
 assert.match(renderLogoSvg(apple,{dark:true,size:NaN}),/height="24".* color="#fff">/)
 const [all,ids]=[renderLogoSvg(music,{title:'A & B',prefix:'"x-',dark:true}),/(?: id="|url\(#)([^")]+)/g]
 assert.ok(all.includes('<title>A &amp; B</title>'))
 assert.ok([...all.matchAll(ids)].every(([,id])=>id.startsWith('&quot;x-apple-music-')),all)
 assert.equal(renderLogoSvg(music,{dark:true}),renderLogoSvg(music))
 for(const name of iconNames.filter(n=>n.endsWith('-logo'))){
  const svg=renderLogoSvg(await logoOf(name))
  const [own,asked]=[/ id="([^"]+)"/g,/url\(#([^)]+)\)| href="#([^"]+)"/g].map(re=>new Set([...svg.matchAll(re)].map(m=>m[1]??m[2])))
  assert.deepEqual([...own].sort(),[...asked].sort(),name)
 }
 const {renderColorIconSvg,colorTones,takesTone}=await import('@invar-ui/icons/color-svg')
 const {colorIconNames}=await import('@invar-ui/icons/catalog')
 const colorOf=async(name)=>(await import('@invar-ui/icons/color-data/'+name)).icon
 const [mail,laptop]=[await colorOf('mail'),await colorOf('laptop-pro')]
 assert.deepEqual([takesTone(mail),takesTone(laptop),colorTones.length],[false,true,7])
 assert.equal(renderColorIconSvg(mail,{tone:'rose'}),renderColorIconSvg(mail))
 assert.equal(renderColorIconSvg(mail,{size:NaN}),renderColorIconSvg(mail,{size:24}))
 assert.equal(renderColorIconSvg(laptop,{tone:'none'}),renderColorIconSvg(laptop))
 assert.equal(new Set([renderColorIconSvg(laptop),...colorTones.map(tone=>renderColorIconSvg(laptop,{tone}))]).size,8)
 assert.match(renderColorIconSvg(mail,{title:'A & B',prefix:'"x-'}),/<title>A &amp; B<[/]title>[^]* id="&quot;x-mail-1"/)
 for(const name of colorIconNames)for(const dark of [false,true]){
  const svg=renderColorIconSvg(await colorOf(name),{dark})
  const [own,asked]=[/ id="([^"]+)"/g,/url\(#([^)]+)\)/g].map(re=>new Set([...svg.matchAll(re)].map(m=>m[1])))
  assert.deepEqual([...own].sort(),[...asked].sort(),name)
  assert.doesNotMatch(svg,/NaN|Infinity|undefined/,name)
 }
 `,
  );
  const ssr = String.raw`
 import assert from 'node:assert/strict'
 import {createElement as h,createRef} from 'react'
 import {renderToStaticMarkup as render} from 'react-dom/server'
 import * as icons from '@invar-ui/icons'
 import {ArrowRight as direct,icon} from '@invar-ui/icons/icons/arrow-right'
 import {ArrowRight} from '@invar-ui/icons/react'
 import {iconNames} from '@invar-ui/icons/catalog'
 assert.throws(()=>import.meta.resolve("vue"))
 assert.equal(direct,ArrowRight)
 for(const size of [null,true,NaN,-Infinity,Infinity,-1,0,.004,"24",{}]){
   assert.equal(render(h(direct,{size,color:{}})),render(h(direct)))
 }
 assert.ok(render(h(direct,{size:13.333})).includes('width="13.33" height="13.33" viewBox="0 0 13.33 13.33"'))

 assert.equal(icon.name,ArrowRight.iconName)
 assert.equal(Object.keys(icons).length,iconNames.length)
 for(const name of iconNames){
  const symbol=(/^\d/.test(name)?'Icon':'')+name.split('-').map(x=>x[0].toUpperCase()+x.slice(1)).join('')
  assert.match(symbol,/^[A-Z][A-Za-z0-9]*$/)
  assert.equal(icons[symbol].iconName,name)
 }
 const logos=await import('@invar-ui/icons/logos')
 const {GithubLogo,logo}=await import('@invar-ui/icons/logos/github-logo')
 assert.equal(GithubLogo,logos.GithubLogo)
 assert.deepEqual(Object.values(logos).map(c=>c.logoName).sort(),iconNames.filter(n=>n.endsWith('-logo')).sort())
 assert.ok(render(h(GithubLogo,{size:20})).includes(logo.body))
 assert.match(render(h(GithubLogo)),/width="24".*aria-hidden="true"/)
 assert.match(render(h(logos.AppleLogo,{dark:true,title:'A & B',className:'mark'})),/color="#fff" role="img" class="mark"><title>A &amp; B<.title><path/)
 const twice=render(h('p',null,h(logos.InstagramLogo),h(logos.InstagramLogo)))
 const ids=[...twice.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
 assert.ok(ids.length>2&&new Set(ids).size===ids.length,'the ids of one logo shown twice')
 assert.ok([...twice.matchAll(/url\(#([^)]+)\)/g)].every(m=>ids.includes(m[1])))
 const color=await import('@invar-ui/icons/color')
 const {LaptopPro}=await import('@invar-ui/icons/color/laptop-pro')
 const {colorIconNames}=await import('@invar-ui/icons/catalog')
 assert.equal(LaptopPro,color.LaptopPro)
 assert.deepEqual(Object.values(color).map(c=>c.iconName).sort(),colorIconNames.toSorted())
 assert.match(render(h(LaptopPro)),/width="24".*aria-hidden="true"/)
 assert.match(render(h(LaptopPro,{size:32,tone:'sage',title:'A & B',className:'mark'})),/width="32".*role="img" class="mark"><title>A &amp; B<.title>/)
 const pair=render(h('p',null,h(LaptopPro),h(LaptopPro,{tone:'rose'})))
 const named=[...pair.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
 assert.ok(named.length>2&&new Set(named).size===named.length,'the ids of one icon in colour shown twice')
 assert.ok([...pair.matchAll(/url\(#([^)]+)\)/g)].every(m=>named.includes(m[1])))
 assert.match(render(h(ArrowRight,{ref:createRef()})),/aria-hidden="true"/)
 assert.doesNotMatch(render(h(icons.Bell,{'aria-label':'Alarm'})),/aria-hidden/)
 for(const manner of ['plain','playful','athletic','technical','soft','editorial']){
  const svg=render(h(icons.Heart,{manner,corner:'c1',fill:'filled',stroke:'1.5',stance:'leaning',title:'A & B',className:'mark',style:{margin:2}}))
  for(const match of ['<svg','role="img"','<title>A &amp; B</title>','class="mark"','margin:2px','<path'])assert.ok(svg.includes(match),svg)
 }
 `;
  const react = `
      import {ArrowRight, type IconProps} from '@invar-ui/icons'
      import {Bell} from '@invar-ui/icons/react'
      import {ArrowRight as Direct} from '@invar-ui/icons/icons/arrow-right'
      import {createRef} from 'react'
      const p:IconProps={corner:'r0-sharp',stroke:'1.5',fill:'toned',stance:'leaning'}
      const view=<ArrowRight {...p} title={Direct.iconName} ref={createRef<SVGSVGElement>()}/>
      const bell=<Bell/>
      import {GoogleLogo,type LogoProps} from '@invar-ui/icons/logos'
      import {AppleLogo,logo as apple} from '@invar-ui/icons/logos/apple-logo'
      const l:LogoProps={size:20,dark:true,className:'mark'}
      import {LaptopPro,type ColorIconProps} from '@invar-ui/icons/color'
      import {Mail} from '@invar-ui/icons/color/mail'
      const c:ColorIconProps={size:32,dark:true,tone:'cobalt',className:'mark'}
      const colored=<p><LaptopPro {...c} ref={createRef<SVGSVGElement>()}/><Mail aria-label="Mail"/></p>
      // @ts-expect-error A tone is one of seven.
      const other=<LaptopPro tone="beige"/>
      const marks=<p><GoogleLogo {...l} title={apple.name} ref={createRef<SVGSVGElement>()}/><AppleLogo aria-label="Apple"/></p>
    `;
  fixture("csstype");
  for (const major of [18, 19]) {
    const suffix = major === 18 ? "18" : "";
    fixture("react" + suffix, "react");
    fixture("react-dom" + suffix, "react-dom");
    fixture(major === 18 ? "types-react18" : "@types/react", "@types/react");
    if (major === 18) fixture("@types/prop-types");
    fixture("scheduler");
    run("node", "--input-type=module", "-e", ssr);
    await check("React " + major, pure + react);
  }
  run(
    "node",
    "--conditions=react-server",
    "--input-type=module",
    "-e",
    `
 import {ArrowRight} from '@invar-ui/icons'
 import assert from 'node:assert/strict'
 assert.equal(ArrowRight.render({},null).type,'svg')
 `,
  );
  for (const path of ["react", "react-dom", "@types"])
    rmSync(join(cwd, "node_modules", path), { recursive: true, force: true });
  // Copy the locked Vue runtime and its transitive dependencies without React.
  const lock = JSON.parse(readFileSync("package-lock.json", "utf8"));
  const required = new Set(["vue", "@vue/server-renderer"]);
  for (const name of required) {
    fixture(name);
    for (const dep of Object.keys(lock.packages["node_modules/" + name].dependencies ?? {}))
      required.add(dep);
  }
  // Mount with Vue's development renderer and the native tag checks used by runtime-dom.
  run(
    "node",
    "--input-type=module",
    "-e",
    `
    process.env.NODE_ENV="development"
    const {createRenderer,h}=await import("vue")
    const {isHTMLTag,isSVGTag,isMathMLTag}=await import("@vue/shared")
    const icons=await import("@invar-ui/icons/vue")
    const {iconNames}=await import("@invar-ui/icons/catalog")
    const {default:assert}=await import("node:assert/strict")
    const renderer=createRenderer({
      createElement:()=>({}),insert(){},patchProp(){},remove(){},
      createText:()=>({}),createComment:()=>({}),setText(){},setElementText(){},
      parentNode:()=>null,nextSibling:()=>null
    })
    function mount(components){
      const warnings=[]
      const app=renderer.createApp({render:()=>h("div",components.map(c=>h(c)))})
      app.config.isNativeTag=name=>isHTMLTag(name)||isSVGTag(name)||isMathMLTag(name)
      app.config.warnHandler=message=>warnings.push(message)
      app.mount({})
      app.unmount()
      return warnings
    }
    assert.match(mount([{...icons.Link,name:"link"}]).join(" "),/reserved|built-in/i)
    const components=Object.values(icons).filter(c=>c.iconName)
    assert.equal(components.length,iconNames.length)
    assert.deepEqual(mount(components),[])
    console.log("Vue dev mounts",components.length,"warnings 0, link control detected")
  `,
  );
  const vue = `
    import {h} from "vue"
    import {ArrowRight as VueArrow,createVueIcon,type VueIconProps,type VueIconComponent} from "@invar-ui/icons/vue"
    import {Bell as VueBell,icon as bellData} from "@invar-ui/icons/vue/bell"
    const next:VueIconComponent=createVueIcon(icon)
    const props:VueIconProps={stroke:"1.5",size:20,fill:"filled",title:VueArrow.iconName}
    h(VueArrow,props)
    h(VueBell,{title:bellData.name})
  `;
  run(
    "node",
    "--input-type=module",
    "-e",
    String.raw`
    import assert from "node:assert/strict"
    import {h} from "vue"
    import {renderToString} from "@vue/server-renderer"
    import {ArrowRight,Square,createVueIcon} from "@invar-ui/icons/vue"
    import {ArrowRight as Direct,icon} from "@invar-ui/icons/vue/arrow-right"
    assert.throws(()=>import.meta.resolve("react"))
    assert.throws(()=>import.meta.resolve("@types/react/package.json"))
    assert.equal(Direct,ArrowRight)
    assert.equal(ArrowRight.iconName,"arrow-right")
    assert.equal(Direct.displayName,icon.name)
    const render=(props={},type=ArrowRight)=>renderToString(h(type,props))
    const normal=await render()
    assert.equal(await render({},createVueIcon(icon)),normal)
    for(const size of [null,0,NaN,-1,Infinity,.004,"24",{}])assert.equal(await render({size,color:{}}),normal)
    for(const key of ['stroke-width','stroke-linecap','stroke-linejoin','aria-hidden'])assert.ok(normal.includes(key+'="'),normal)
    assert.doesNotMatch(normal,/strokeWidth|strokeLinecap|strokeLinejoin|fillRule/)
    assert.match(await render({fill:'filled'},Square),/fill-rule="evenodd"/)
    for(const attr of ['aria-label','aria-labelledby']){
      const named=await render({[attr]:'Next'})
      assert.match(named,/role="img"/)
      assert.doesNotMatch(named,/aria-hidden/)
    }
    const svg=await renderToString(h(Direct,{title:'<script>&',size:13.333,class:'next',color:'red',role:'presentation'},{default:()=>h('desc','slot')}))
    for(const text of ['class="next"','role="presentation"','viewBox="0 0 13.33 13.33"','stroke="red"','<title>&lt;script&gt;&amp;</title>','<desc>slot</desc>'])assert.ok(svg.includes(text),svg)
    assert.ok(svg.indexOf('<title>')<svg.indexOf('<path')&&svg.indexOf('<path')<svg.indexOf('<desc>'))
    assert.doesNotMatch(svg,/aria-hidden|<script>/)
  `,
  );
  await check(
    "Vue",
    pure +
      vue +
      `
    const p:VueIconProps={size:20,"aria-label":"Alerts",class:"x"}
    const tsx=<VueBell id="b" class="c" aria-label="Alerts" tabindex={0} role="img" onClick={e=>{const event:MouseEvent=e; e.preventDefault()}}/>
    // @ts-expect-error Invalid corners must not be widened by SVG attributes.
    const invalid=<VueBell corner="INVALID"/>
  `,
  );
  for (const name of ["react", "react-dom", "@types/react"]) fixture(name);
  await check("React + Vue", pure + react + vue);
  for (const [label, folder, contents] of [
    ["react", "icons", 'export {ArrowRight,Bell,Search} from "@invar-ui/icons"'],
    ["react", "logos", 'export {AppleLogo,GoogleLogo,XLogo} from "@invar-ui/icons/logos"'],
    ["react", "color", 'export {Bell,LaptopPro,Mail} from "@invar-ui/icons/color"'],
    ["vue", "vue", 'export {ArrowRight,Bell,Search} from "@invar-ui/icons/vue"'],
    [
      "web-component",
      null,
      `
      import {defineInvarIcon} from "@invar-ui/icons/web-component"
      import {icon as a} from "@invar-ui/icons/data/arrow-right"
      import {icon as b} from "@invar-ui/icons/data/bell"
      import {icon as c} from "@invar-ui/icons/data/search"
      defineInvarIcon([a,b,c])
    `,
    ],
  ]) {
    const result = await build({
      stdin: { contents, resolveDir: cwd },
      bundle: true,
      minify: true,
      format: "esm",
      external: folder ? [label] : [],
      write: false,
      metafile: true,
    });
    const bytes = result.outputFiles[0].contents;
    console.log(label, "minified", bytes.length, "gzip", gzipSync(bytes).length);
    const inputs = Object.values(result.metafile.outputs)[0].inputs;
    for (const dir of ["icons", "vue", "generated/data", "logos", "generated/logo-data", "color", "generated/color-data"]) {
      const kept = Object.entries(inputs)
        .filter(([path, info]) => info.bytesInOutput && path.includes("/dist/" + dir + "/"))
        .map(([path]) => path.split("/").pop())
        .sort();
      const [data, three] = {
        logos: ["generated/logo-data", ["apple-logo.js", "google-logo.js", "x-logo.js"]],
        color: ["generated/color-data", ["bell.js", "laptop-pro.js", "mail.js"]],
      }[folder] ?? ["generated/data", ["arrow-right.js", "bell.js", "search.js"]];
      assert.deepEqual(kept, dir === folder || dir === data ? three : []);
    }
    assert.doesNotMatch(Buffer.from(bytes).toString(), /["'](anchor|rocket)["']|useContext|use client/);
  }
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
