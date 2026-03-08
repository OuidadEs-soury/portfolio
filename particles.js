const canvas=document.getElementById("particles")
const ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

let mouse={x:null,y:null}

window.addEventListener("mousemove",e=>{

mouse.x=e.x
mouse.y=e.y

})

let particles=[]

for(let i=0;i<260;i++)
particles.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2,
speedX:(Math.random()-0.5)*0.6,
speedY:(Math.random()-0.5)*0.6

})
}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{

p.x+=p.speedX
p.y+=p.speedY

if(mouse.x){

const dx=p.x-mouse.x
const dy=p.y-mouse.y
const dist=Math.sqrt(dx*dx+dy*dy)

if(dist<120){

p.x+=dx/20
p.y+=dy/20

}

}

ctx.fillStyle="#a855f7"

ctx.beginPath()
ctx.arc(p.x,p.y,p.size,0,Math.PI*2)

ctx.fill()

})

requestAnimationFrame(animate)

}

animate()