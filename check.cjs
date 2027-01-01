const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--disable-webgl']})
try{
const p=await browser.newPage({timezoneId:'UTC'});p.setDefaultTimeout(6000)
p.on('pageerror',console.error)
await p.addInitScript(()=>localStorage.setItem("settings",JSON.stringify({place:{name:"Bengaluru",lat:12.97,lon:77.59,zone:"Asia/Kolkata"},method:"Karachi",asr:"Shafi",shift:0})))
await p.clock.setFixedTime(new Date("2027-01-01T18:29:58Z"))
await p.goto(process.argv[2]||'http://127.0.0.1:4173')
await p.waitForSelector('.picks button')
const cards=()=>p.locator('.picks [lang=ar]').allTextContents()
const one=await cards();assert.equal(one.length,3)
await p.clock.setFixedTime(new Date("2027-01-01T18:30:01Z"))
await p.waitForTimeout(2200)
const two=await cards();console.log('Midnight',two.map((x,i)=>x!==one[i]),await p.innerText('.date'));assert(two.every((x,i)=>x!==one[i]))
await p.reload();await p.waitForSelector('.picks button');assert.deepEqual(await cards(),two)
await p.locator('.language [lang=kn]').click()
for(const i of [0,1,2]){
await p.locator('nav button').nth(i).click()
if(i===0){await p.locator('dialog .row button').nth(2).click();await p.waitForSelector('dialog .topics button');console.log('Prophets',await p.locator('dialog .topics button').count())}
if(i===1){await p.locator('.shorts button').first().click();await p.waitForSelector('article .pronounce');console.log(await p.locator('.pronounce').first().innerText());await p.keyboard.press('Escape')}
if(i===2){await p.waitForSelector('dialog .panel > p');console.log(await p.innerText('dialog .panel > p'))}
await p.keyboard.press('Escape')
}
}finally{await browser.close()}
})()
