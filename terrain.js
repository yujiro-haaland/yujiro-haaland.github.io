const menu=document.querySelector('button'),nav=document.querySelector('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>menu.click()
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const {sin,cos,exp,PI}=Math
let w,h,x=0,y=0,frame,sky
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight
 let scale=Math.min(1.5,devicePixelRatio)
 canvas.width=w*scale;canvas.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0)
 draw()
}
function draw(){
 frame=0
 const mobile=w<=760,scroll=Math.min(scrollY/h,1),cx=w*(mobile?.68:.742)+x*10,cy=h*(mobile?.733:.466)-scroll*52+y*6,r=Math.min(w*.16,h*.238)
 const radius=mobile?w*.255:r
 sky=ctx.createRadialGradient(cx,cy,0,cx,cy,radius*2.6)
 for(let [p,c] of [[0,'#ff8159'],[.36,'#aa404a'],[.62,'#422038'],[1,'#0a0a16']])sky.addColorStop(p,c)
 ctx.fillStyle=sky;ctx.fillRect(0,0,w,h)
 for(let i=1;i<470;i++){
 ctx.fillStyle='rgba(255,230,218,'+(.35+.32*sin(i))+')'
 ctx.fillRect((i*71.37%1.01)*w+x*4,(i*i*13.39%1.03)*h,1.35,1.35)}
 ctx.save();ctx.beginPath();ctx.arc(cx,cy,radius,0,2*PI);ctx.clip()
 let sun=ctx.createLinearGradient(0,cy-radius,0,cy+radius)
 sun.addColorStop(0,'#ffe19b');sun.addColorStop(.52,'#ff8454');sun.addColorStop(1,'#ff3958');ctx.fillStyle=sun
 for(let i=0;i<24;i++)ctx.fillRect(cx-radius,cy-radius+i*radius/12,2*radius,radius/12+1-Math.max(0,i-10)*radius*.004)
 ctx.restore()
 const unit=mobile?w*1.35:w,base=cy+radius*.42
 let prev
 for(let j=0;j<=65;j++){
 let t=j/65,k=.28+.94*t*t,row=[]
 for(let i=-85;i<=36;i++){
 let a=i/30+x*.045,b=t*9+scroll*.7+y*.09
 let noise=sin(a*17+b*2)+.55*cos(a*31-b*3)+.26*sin(a*68+b*7)+.13*cos(a*111-b*5)
 let ridge=(1-exp(-Math.pow((a+.05*sin(b))*4,2)))*(.23+.09*cos(7*a+b)+.083*noise+.08*sin(b*2))
 let X=cx+unit*k*a,Y=base+unit*k*(t*t*.69-ridge+.018*cos(15*a+b))
 row.push([X,Y])
 }
 ctx.beginPath();for(let p of row)ctx.lineTo(...p)
 ctx.lineTo(row.at(-1)[0],h*3);ctx.lineTo(row[0][0],h*3);ctx.closePath()
 ctx.fillStyle=j<10?'hsl(344 41% '+(26-j*1.4)+'%)':'#100e20';ctx.fill()
 ctx.beginPath()
 row.forEach(([u,v],i)=>{ctx.lineTo(u,v);if(prev){ctx.lineTo(...prev[i]);ctx.moveTo(u,v)}})
 ctx.strokeStyle=j<19?'#ff79599c':'rgba(178,113,196,'+(.28+.18*sin(j*.36))+')';ctx.lineWidth=.85;ctx.stroke()
 prev=row
 }
}
function schedule(){if(!frame&&scrollY<h*1.1)frame=requestAnimationFrame(draw)}
onresize=resize;resize()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 onpointermove=e=>{x=e.clientX/w-.5;y=e.clientY/h-.5;schedule()}
 onscroll=schedule
}
