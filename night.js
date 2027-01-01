export const bengaluru={name:"Bengaluru / Bangalore",lat:12.9716,lon:77.5946,zone:"Asia/Kolkata"}

// The arc tracks the length of the local night, not astronomical moonrise.
export function nightAt(days,now){
 if(!days)return null
 const [prev,today,next]=days
 const early=now<today[1]
 const start=early?prev[4]:today[4],end=early?today[1]:next[1]
 if(!(start<=now&&now<end))return null
 const t=(now-start)/(end-start)
 // Approximate lunar phase from the 6 January 2000 new moon.
 const age=(now-Date.UTC(2000,0,6,18,14))/(86400000*29.530588853)
 const phase=age-Math.floor(age),cos=Math.cos(2*Math.PI*phase)
 const right=phase<.5?1:0
 const edge=cos>0?1-right:right
 return {
  left:(50+43.45*Math.cos(Math.PI*t))+"%",
  top:(68.82-62.65*Math.sin(Math.PI*t))+"%",
  path:'M24 3A21 21 0 0 '+right+' 24 45A'+(21*Math.abs(cos))+' 21 0 0 '+edge+' 24 3Z'
 }
}
