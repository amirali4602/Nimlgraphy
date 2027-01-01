import { readFile, readdir, stat } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { posts } from "../js/data/posts.js";
import { portfolioImages } from "../js/data/portfolio-images.js";
const root=resolve(fileURLToPath(new URL("../",import.meta.url)));
const read=p=>readFile(resolve(root,p),"utf8");
const html=await read("index.html"), htmlStat=await stat(resolve(root,"index.html"));
const required=["home","gallery","posts","post-dialog","posts-grid","posts-more","about","services","booking","grid","lb","bgb","hrs","send"];
const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);
const duplicates=ids.filter((id,i)=>ids.indexOf(id)!==i);
if(duplicates.length)throw Error("شناسه تکراری: "+[...new Set(duplicates)].join(", "));
for(const id of required)if(!ids.includes(id))throw Error("شناسه ضروری مفقود: "+id);
if(!/<html lang="fa" dir="rtl">/.test(html)||!/<title>نیمول گرافی/.test(html))throw Error("metadata پایه فارسی نامعتبر است.");
if(/<style\b/i.test(html))throw Error("stylesheet inline باقی مانده است.");
const tags=[...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
if(tags.some(m=>!/application\/ld\+json/i.test(m[1])&&!/\bsrc=/.test(m[1])))throw Error("اسکریپت اجرایی inline باقی مانده است.");
if(!html.includes('<script type="module" src="js/app.js"></script>'))throw Error("app entrypoint مفقود است.");
for(const [,href] of html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g))await stat(resolve(root,href));
if(Object.keys(portfolioImages).length!==17)throw Error("تعداد تصاویر پرتفولیو تغییر کرده است.");
for(const asset of Object.values(portfolioImages))await stat(resolve(root,asset));
if(posts.length!==27||posts.reduce((n,p)=>n+p.photos.length,0)!==51)throw Error("تعداد پست‌ها یا تصاویر کانال تغییر کرده است.");
for(const p of posts)for(const photo of p.photos)await stat(resolve(root,photo.asset));
const fragments=[...html.matchAll(/\bhref=["']#([^"']+)["']/g)].map(m=>m[1]);
if(fragments.some(id=>!ids.includes(id)))throw Error("پیوند داخلی بدون مقصد وجود دارد.");
const canonical="https://amirali4602.github.io/Nimlgraphy/", description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
if(!description||description.length<40||!html.includes(`<link rel="canonical" href="${canonical}">`))throw Error("SEO metadata نامعتبر است.");
const jsonld=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
if(!jsonld)throw Error("JSON-LD مفقود است.");
const graph=JSON.parse(jsonld)["@graph"]??[];
if(!graph.some(x=>x["@type"]==="WebSite"&&x.url===canonical)||graph.some(x=>["Person","LocalBusiness","Review","AggregateRating"].includes(x["@type"])))throw Error("JSON-LD نامعتبر یا حاوی ادعای تأییدنشده است.");
const robots=await read("robots.txt"),sitemap=await read("sitemap.xml");
if(!robots.includes("Allow: /")||!robots.includes(`Sitemap: ${canonical}sitemap.xml`)||!sitemap.includes(`<loc>${canonical}</loc>`))throw Error("robots/sitemap نامعتبر است.");
async function walk(dir){const entries=await readdir(dir,{withFileTypes:true});let out=[];for(const e of entries){const f=resolve(dir,e.name);if(e.isDirectory())out.push(...await walk(f));else if(e.isFile()&&e.name.endsWith(".js"))out.push(f);}return out;}
const files=await walk(resolve(root,"js")), graphMap=new Map();
for(const file of files){
 const source=await readFile(file,"utf8"),result=spawnSync(process.execPath,["--check",file],{encoding:"utf8"});
 if(result.status!==0)throw Error("Syntax error "+relative(root,file)+": "+result.stderr);
 const imports=[...source.matchAll(/(?:import|export)\s+(?:[^"'()]*?\s+from\s*)?["']([^"']+)["']/g)].map(m=>m[1]).filter(s=>s.startsWith("."));
 const targets=[];for(const spec of imports){const target=resolve(file,"..",spec);await stat(target);targets.push(target);}graphMap.set(file,targets);
}
const visiting=new Set(),visited=new Set();
function visit(file){if(visiting.has(file))throw Error("Circular dependency: "+relative(root,file));if(visited.has(file))return;visiting.add(file);for(const dep of graphMap.get(file)??[])visit(dep);visiting.delete(file);visited.add(file);}
for(const file of files)visit(file);
const deploy=await read(".github/workflows/deploy.yml");
if(!deploy.includes("cp -R css js assets _site")||!deploy.includes("cp robots.txt sitemap.xml _site/")||deploy.includes("cp -R reference"))throw Error("محدوده artifact انتشار نامعتبر است.");
console.log(`ساختار معتبر است؛ HTML ${htmlStat.size.toLocaleString("en-US")} بایت، ${files.length} ماژول، ۱۷ تصویر پرتفولیو، ۲۷ پست و ۵۱ تصویر Telegram بررسی شد.`);
