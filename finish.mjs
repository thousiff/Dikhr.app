import fs from "node:fs"
import topics from "./topics.json" with {type:"json"}
import meanings from "./meanings.json" with {type:"json"}
import hadith from "./hadith.json" with {type:"json"}
import assert from "node:assert/strict"
assert.equal(new Set(hadith.map(x=>x.id)).size,40)
assert(hadith.every(x=>x.kn.meaning&&x.en.meaning&&x.arabic&&!x.audio))
const main="site/assets/index-DbqM7lKl.js"
let s=fs.readFileSync(main,"utf8")
function change(a,b){
 assert(s.includes(a),a)
 s=s.replace(a,()=>b)
}
function span(start,end,b){
 let i=s.indexOf(start),j=s.indexOf(end,i)
 assert(i>=0&&j>i,start)
 s=s.slice(0,i)+b+s.slice(j)
}
change('ct={','ct={...topicLabels,')
change('function align(x,ctx){',`function align(x,ctx){
const translated=localMeanings[x.id];
if(translated){
 x.kn.meaning=translated[1];
 if(translated[2])x.kn.transliteration=translated[2];
 x.verification.knMeaning="HadeethEnc 1.36.0 · "+translated[0]
}
`)
change('e.entries.filter(x=>x.group!=="Surahs").map(x=>align(x,ctx))','[...e.entries.filter(x=>x.group!=="Surahs").map(x=>align(x,ctx)),...extraHadith]')
change('e.topic,prophet(e),e.topicKn','e.topic,prophet(e),ct[prophet(e)],e.topicKn')
s=s.replaceAll('u===`kn`&&r[0].topicKn','a!=="Prophets’ duas"&&u===`kn`&&r[0].topicKn')
change('function({entries:e,read:t})','function({entries:e,read:t,startAll})')
change('k.useState(`Topics`)','k.useState(startAll?"All":"Topics")')
change('O.jsx(pt,{entries:y','O.jsx(pt,{startAll:e.startAll,entries:y')
change('()=>d({title:`Duas`}),children:[O.jsx(P,{name:`Duas`}),c(`All`),` · `,c(`Duas`)','()=>d({title:"Duas",startAll:true}),children:[O.jsx(P,{name:"Duas"}),c("All readings")')
span('e.arabic&&O.jsx(`div`,{className:`row`','O.jsx(`p`,{lang:`ar`,dir:`rtl`,children:p})','')
span('O.jsxs(`p`,{className:`pronounce`','O.jsx(`p`,{lang:e[n].meaning','e[n].transliteration&&O.jsx("p",{className:"pronounce",lang:n,children:e[n].transliteration}),')
change('O.jsxs(`details`,{children:[O.jsx(`summary`,{children:n(`Dhikr counter`)}),O.jsx(ft,{})]}),','')
change(',e.kind===`dhikr`&&O.jsx(ft,{})','')
change('O.jsx(`h2`,{children:c(`Today’s reflections`)})','O.jsx(ft,{}),O.jsx("h2",{children:c("Today’s reflections")})')
change('e.showModal(),()=>e.close()','e.showModal(),e.focus({preventScroll:true}),()=>e.close()')
change('O.jsx(`p`,{lang:e[n].meaning?n:`en`,children:e[n].meaning||("English · "+e.en.meaning)})','i&&!e.kn.meaning?O.jsxs("details",{children:[O.jsx("summary",{children:"ಇಂಗ್ಲಿಷ್ ಅರ್ಥ"}),O.jsx("p",{lang:"en",children:e.en.meaning})]}):O.jsx("p",{lang:n,children:e[n].meaning})')
change('r[o].meaning||("English · "+r.en.meaning)','r[o].meaning||r.kn.narration||""')
change('lang:r[o].meaning?o:`en`','lang:o')
change('rotation.filter(t=>t.kind===e)','dailyPool[e]')
const book=JSON.parse(fs.readFileSync("original/library.json")).entries
const selected=book.filter(x=>["12","27","35","36","149","210","230","intro-3","intro-4"].includes(x.id))
let idx=s.indexOf(".map(x=>align(x,{}));",s.indexOf("const rotation="))+".map(x=>align(x,{}));".length
assert(idx>30)
s=s.slice(0,idx)+`
const dailyPool={
 dua:[...rotation.filter(x=>x.id==="13"),...${JSON.stringify(selected)}.map(x=>align(x,{}))],
 hadith:[...rotation.filter(x=>x.kind==="hadith"&&x.kn.meaning),...extraHadith.filter(x=>x.arabic.length<175&&x.kn.meaning.length<350)],
 dhikr:rotation.filter(x=>x.kind==="dhikr"&&x.kn.meaning)
};
`+s.slice(idx)
change('c("All readings"),` (`,y.length,`)`','c("All readings"),_.length?" ("+y.length+")":"…"')
change('O.jsxs(`footer`,','O.jsx("p",{className:"libraryNote",children:o==="kn"?"ಕುರ್‌ಆನ್ ವಿಭಾಗದಲ್ಲಿ ೧೧೪ ಸೂರಾಗಳು ಮತ್ತು ೬,೨೩೬ ಆಯತ್‌ಗಳು ಲಭ್ಯವಿವೆ.":"All 114 surahs and 6,236 ayahs are in the Quran tab."}),O.jsxs(`footer`,')
change('children:r[o].transliteration','children:r[o].transliteration||null')

change('i&&e.kn.narration&&','i&&e.kn.narration&&!e.kn.meaning&&')
change('HadeethEnc (5377 · Kannada v1.36.0)','HadeethEnc (English v1.25.0 · Kannada v1.36.0)')
fs.writeFileSync(main,'import {topicLabels,localMeanings,extraHadith} from "./localization.js";\n'+s)
fs.writeFileSync("site/assets/localization.js",Object.entries({topicLabels:topics,localMeanings:meanings,extraHadith:hadith}).map(([k,v])=>"export const "+k+"="+JSON.stringify(v)).join(";\n"))
const guide="site/assets/Guides-DFHyq-kn.js"
s=fs.readFileSync(guide,"utf8")
let data=JSON.parse(s.split('JSON.parse(`')[1].split('`)')[0])
for(const x of data)for(const p of x.steps){
 if(p.text.includes("Hide lines")){
 p.text="Use Repeat to listen again when a recording is available. The dhikr counter is on Home."
 p.kn="ಧ್ವನಿಮುದ್ರಣ ಇದ್ದರೆ ಮತ್ತೆ ಕೇಳಲು ಪುನರಾವರ್ತನೆ ಆಯ್ಕೆಮಾಡಿ. ಝಿಕ್ರ್ ಎಣಿಸಲು ಮುಖಪುಟದಲ್ಲಿ ಎಣಿಕೆ ಗುಂಡಿ ಒತ್ತಿ."
 }
 if(p.kn.includes('father'))p.kn="ಅರಬಿ ಪದಗಳನ್ನು ಕನ್ನಡ ಅಕ್ಷರಗಳಲ್ಲಿ ಹೇಗೆ ಓದಬೇಕು ಎಂಬುದನ್ನು ಲಿಪ್ಯಂತರ ತೋರಿಸುತ್ತದೆ. ಅ, ಇ, ಉ ಹ್ರಸ್ವ ಸ್ವರಗಳು. ಆ, ಈ, ಊ ದೀರ್ಘ ಸ್ವರಗಳು. ಉದಾಹರಣೆಗೆ, ‘ಲಾ’ ಓದುವಾಗ ‘ಆ’ ಧ್ವನಿಯನ್ನು ಎಳೆದು ಹೇಳಿ. ‘ಅಲ್ಲಾಹ್’ ಪದದಲ್ಲಿ ‘ಲ್ಲ’ ಅನ್ನು ಒತ್ತಿ ಹೇಳಿ. ಕೆಲವು ಅರಬಿ ಧ್ವನಿಗಳಿಗೆ ಕನ್ನಡದಲ್ಲಿ ಸಮಾನ ಅಕ್ಷರಗಳಿಲ್ಲ. ಸರಿಯಾದ ಉಚ್ಚಾರಣೆ ಕಲಿಯಲು ಪಠಣವನ್ನು ಆಲಿಸಿ."
}
span('JSON.parse(`','`)', 'JSON.parse(`'+JSON.stringify(data).replaceAll('\\','\\\\'))
fs.writeFileSync(guide,s)
fs.appendFileSync("site/assets/index-u231WjoY.css",`
dialog header button:focus-visible{outline:none;text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px}
main>.count{display:flex;flex-wrap:wrap;justify-content:center;gap:1rem;align-items:center;padding:1rem;margin-block:1.4rem;border-radius:1rem;background:#e4f4ef}
main>.count h2,main>.count .row{margin:0}
main>.count .big{min-height:64px}
@media(max-width:560px){main>.count{gap:.5rem}main>.count h2{width:100%;justify-content:center}}
`)
const report="site/report.html"
let notes=fs.readFileSync(report,"utf8")
const remaining=notes.match(/Missing Kannada meanings · 165 IDs<\/summary>Awaiting approved translations\. (.*?)<\/details>/)[1].split(", ").filter(k=>!meanings[k])
notes=notes.replace(/Missing Kannada meanings · 165 IDs<\/summary>Awaiting approved translations\. .*?<\/details>/,"Missing direct Kannada meanings · "+remaining.length+" IDs</summary>"+remaining.join(", ")+"</details>")
const credits=hadith.map(x=>x.source.url).concat(Object.values(meanings).map(([id])=>"https://hadeethenc.com/kn/browse/hadith/"+id))
notes+="<pre>"+"#---------------------------\n# Translated Prophetic Hadiths\n# Language: English\n# Source: https://hadeethenc.com/en\n# Last update: 2026-05-10 17:43:35 (v1.25.0)\n# Check for updates: https://hadeethenc.com/en/check/en/v1.25.0\n# PLEASE DON'T REMOVE THIS IMPORTANT INFORMATION!\n#---------------------------"+"</pre>"
notes=notes.replace("<h1>Sources and review</h1>",'<h1>Sources and review</h1><p>40 additional narrations from HadeethEnc, English v1.25.0 and Kannada v1.36.0. These are a separate selection. The 467 handbook surah records are excluded from the Duas count because all surahs are available in Quran.</p><details><summary>Hadith sources and Kannada excerpts</summary>'+credits.map(url=>'<a href="'+url+'">'+url.split('/').pop()+'</a>').join(' · ')+'</details>')
fs.writeFileSync(report,notes)
s=fs.readFileSync(main,'utf8')
change('children:c(`About`)}),O.jsx(`a`,{href:`/report.html`,target:`_blank`,rel:`noreferrer`,children:c(`Sources & review notes`)})','children:c(`About`)})')
change('children:e[n].meaning})','children:e[n].meaning}),i&&["88","85"].includes(e.id)&&O.jsx("p",{lang:"kn",children:e.id==="88"?"ನೂರು ಬಾರಿ":"ಮೂರು ಬಾರಿ"})')
fs.writeFileSync(main,s)
