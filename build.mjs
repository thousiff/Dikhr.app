import {cpSync} from "node:fs";cpSync("original","site",{recursive:true})
import fs from 'node:fs'
import {fixKn,latin,qLine} from './corrections.js'
import samples from './original/assets/samples-BFtE4UWC.js'
const read=p=>fs.readFileSync('original/'+p,'utf8'),write=(p,x)=>fs.writeFileSync('site/'+p,x)
const q={},ctx={},book=JSON.parse(read("library.json")).entries
let changed=0
for(let i=1;i<=8;i++)for(const vs of Object.values(JSON.parse(read('quran-'+i+'.json')).chapters)) for(const v of vs){
 if(!v.slice(0,6).every(Boolean)||q[v[0]])throw Error(v[0])
 q[v[0]]=v
 if(qLine(v[0],v[4],v[2])!==v[4])changed++
}
for(const e of book.filter(e=>e.context)){
 const rows=e.verse.split(', ').map(k=>q[k]),join=i=>rows.map(v=>v[i]).join('\n')
 if(e.arabic!==join(1)||e.kn.meaning!==join(5))throw Error(e.id)
 ctx[e.id]=[latin(join(2)),join(3),rows.map(v=>qLine(v[0],v[4],v[2])).join('\n')]
}
console.log(Object.keys(q).length,changed,Object.keys(ctx).length,[...book,...samples].filter(e=>!e.kn.meaning).length)
write('assets/alignment.json',JSON.stringify(ctx))
write('assets/corrections.js',readLocal('corrections.js'))
function readLocal(p){return fs.readFileSync(p,'utf8')}
let file='assets/index-DbqM7lKl.js',s=read(file)
function sub(a,b){if(!s.includes(a))throw Error(a);s=s.replace(a,b)}
sub('ct={','ct={"Quran duas":"ಕುರ್‌ಆನಿನ ದುಆಗಳು","Prophets’ duas":"ಪ್ರವಾದಿಗಳ ದುಆಗಳು",')
sub('k.useState(`All`)','k.useState(`Topics`)')
sub('[`All`,`Topics`,`Quran`,`Surahs`,`Hadith`]','["Topics","Quran duas","Prophets’ duas","Hadith","All"]')
sub('a===`All`||','a==="All"||a==="Prophets’ duas"&&prophet(e)||')
sub('===a)&&(!s','===(a==="Quran duas"?"Quran":a))&&(!s')
sub('e.topic,e.topicKn,ct[e.topic]','e.topic,prophet(e),e.topicKn,ct[e.topic]')
sub('for(let e of d)f.has(e.topic)||f.set(e.topic,[]),f.get(e.topic).push(e);','for(let e of d){let key=a==="Prophets’ duas"?prophet(e):e.topic;if(!f.has(key))f.set(key,[]);f.get(key).push(e)}')
sub('ie=Math.floor(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5)','ie=dayIndex(i,n.place?.zone)')
sub('let n=m.filter(t=>t.kind===e)','let n=rotation.filter(t=>t.kind===e)')
sub('e=>v(e.entries)','async e=>{const ctx=await fetch("/assets/alignment.json").then(r=>r.json());v(e.entries.filter(x=>x.group!=="Surahs").map(x=>align(x,ctx)))}')
sub('e=>()=>g(e.default)','e=>()=>g(e.default.map(x=>align(x,{})))')
sub('e.kn.transliteration?` · ಪರಿಶೀಲಿಸಿಲ್ಲ (unverified)`','e.kn.transliteration?""')
sub('e.verification.arabic!==`verified`&&` · Arabic needs proofreading`','null')
sub('e[n].meaning||e.en.meaning','e[n].meaning||("English · "+e.en.meaning)')
sub('r[o].meaning||r.en.meaning','r[o].meaning||("English · "+r.en.meaning)')
const pool=[...samples,...book.filter(x=>['dhikr','hadith'].includes(x.kind))]
s='import {dayIndex,fixKn,prophet} from "./corrections.js";\n'+
'function align(x,ctx){const row=ctx[x.id];if(row){x.en={transliteration:row[0],meaning:row[1]};x.kn.transliteration=row[2];x.context=false}else x.kn.transliteration=fixKn(x.verse,x.kn.transliteration);return x}\n'+
'const rotation='+JSON.stringify(pool)+'.map(x=>align(x,{}));\n'+s
write(file,s)
file='assets/Quran-CUJQurjw.js'
write(file,'import {fixKn,latin} from "./corrections.js";\n'+read(file).replace('transliteration:n,meaning:i','transliteration:fixKn(o,n),meaning:i').replace('transliteration:s,meaning:a','transliteration:latin(s),meaning:a').replace('children:`Retry`','children:o?"ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ":"Retry"'))
write('report.html',read('report.html').replace('are unverified','await review').replace('Unverified Kannada','Draft Kannada').replace('Handbook excerpts may cover part of the Arabic passage and the Kannada translation shown.','The reader now matches these passages to full Quran verses, including Pickthall and Quran.com reading lines.'))
const more=JSON.parse(readLocal('kannada.json'))
const sal=JSON.parse(readLocal('salawaat.json'))
const main='assets/index-DbqM7lKl.js'
s=fs.readFileSync('site/'+main,'utf8')
sub('function align(x,ctx){','const moreKn='+JSON.stringify(more)+';function align(x,ctx){if(moreKn[x.id]){x.kn.narration=moreKn[x.id][1];x.verification.knNarration="HadeethEnc 1.36.0 "+moreKn[x.id][0]}')
sub('i&&e.kn.notes&&','i&&e.kn.narration&&O.jsxs("section",{lang:"kn",children:[O.jsx("strong",{children:"ಸಂಬಂಧಿತ ಹದೀಸ್"}),O.jsx("p",{children:e.kn.narration})]}),i&&e.kn.notes&&')
sub('e.id===`40`','(e.id==="40"||e.id==="sal-5377")')
sub('...m,..._','...m,..._,'+JSON.stringify(sal))
sub('e.group!==`Full Quran`&&O.jsxs(`p`','e.source.page&&e.group!==`Full Quran`&&O.jsxs(`p`')
sub('HadeethEnc (Kannada','HadeethEnc (5377 · Kannada')
write(main,s)
write(file,fs.readFileSync("site/"+file,"utf8").replace("fixKn,latin","qLine,latin").replace("fixKn(o,n)","qLine(o,n,s)"))
write("report.html",fs.readFileSync("site/report.html","utf8").replace('<h1>Sources and review</h1>','<h1>Sources and review</h1><p>Salawaat · HadeethEnc 5377. Related Kannada narrations from HadeethEnc v1.36.0 accompany the following entries. These are entire narrations and may include additional context.</p><details><summary>Kannada narration credits</summary>'+Object.entries(more).map(([id,[n]])=>id+' · <a href="https://hadeethenc.com/kn/browse/hadith/'+n+'">HadeethEnc '+n+'</a>').join('<br>')+'</details>'))
await import("./finish.mjs")
