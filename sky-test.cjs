const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({timezoneId:'UTC',viewport:{width:612,height:950},reducedMotion:'reduce'})
p.on('pageerror',console.error)
const time=t=>p.clock.setFixedTime(new Date('2027-01-01T'+t+':00+05:30'))
await time('18:03')
await p.goto('http://127.0.0.1:4173')
await p.waitForSelector('.prayerbar button',{timeout:5000})
console.log(await p.innerText('.prayerbar'))
assert.match(await p.innerText('.prayerbar'),/Bengaluru/)
assert.match(await p.innerText(".prayerbar"),/Maghrib\s+6:04 PM/)
for(const [t,n] of [['18:03',0],['18:04',1],['19:04',1],['23:56',1],['06:41',1],['06:42',0]]){
 await time(t)
 await p.waitForFunction(n=>document.querySelectorAll('.night .moon').length===n,n,{timeout:4500})
 if(t==='19:04'||t==='23:56'){
 await p.waitForTimeout(1300)
 await p.locator('.hero').screenshot({path:'/tmp/'+t.slice(0,2)+'.png'})
 }
 console.log(t,n)
}
}finally{await b.close()}
})()
