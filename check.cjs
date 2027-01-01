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
await p.setViewportSize({width:360,height:820})
await p.locator('main .count .big').click()
assert.equal(await p.innerText('main output'),'1')
await p.locator('main>.row button.primary').click()
assert.equal(await p.innerText('dialog button[aria-pressed=true]'),'ಎಲ್ಲವೂ')
await p.waitForSelector('dialog .topics button:nth-child(240)')
for(const j of [0,1,2,3,4]){
await p.locator("dialog .row button").nth(j).click()
const titles=await p.locator("dialog .topics button").allTextContents()
assert(!titles.some(t=>/[A-Za-z]/.test(t)))
if(j===3)assert.equal(titles.length,43)
if(j===1)assert.equal(titles.length,124)
}
await p.keyboard.press("Escape")
await p.locator('.tiles button').first().click()
assert.equal(await p.locator('article .memory,article .count').count(),0)
assert(!/Hide lines|ಮರೆಮಾಡಿ/.test(await p.innerText('dialog')))
const card=p.locator("article").filter({hasText:"3293"})
await card.scrollIntoViewIfNeeded()
await card.getByText(/ಸಾರ್ವಭೌಮತ್ವ/).waitFor()
assert.equal(await p.locator("footer a").count(),0)
assert.equal(await p.locator("dialog header button").evaluate(el=>getComputedStyle(el).outlineStyle),"none")
await p.keyboard.press("Escape")
for(const i of [0,1,2]){
await p.locator('nav button').nth(i).click()
if(i===0){await p.locator('dialog .row button').nth(2).click();await p.waitForSelector('dialog .topics button');console.log('Prophets',await p.locator('dialog .topics button').count())}
if(i===1){await p.locator('.shorts button').first().click();await p.waitForSelector('article .pronounce');console.log(await p.locator('.pronounce').first().innerText());await p.keyboard.press('Escape')}
if(i===2){await p.waitForSelector('dialog .panel > p');console.log(await p.innerText('dialog .panel > p'))}
await p.keyboard.press('Escape')
}
}finally{await browser.close()}
})()
