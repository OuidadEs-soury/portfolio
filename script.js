window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("boot-screen").style.opacity="0"

setTimeout(()=>{

document.getElementById("boot-screen").style.display="none"

},800)

},2000)

})
const text = [
"Cybersecurity Enthusiast",
"Network Security Explorer",
"Creative Developer"
]

let count = 0
let index = 0
let currentText = ""
let letter = ""

function type(){

if(count === text.length){
count = 0
}

currentText = text[count]

letter = currentText.slice(0, ++index)

document.querySelector(".typing").textContent = letter

if(letter.length === currentText.length){

count++
index = 0
setTimeout(type,1500)

}else{

setTimeout(type,80)

}

}

type()



/* particle background */

const canvas = document.getElementById("particles")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let particles = []

for(let i=0;i<120;i++){

particles.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2,
speedX:(Math.random()-0.5)*0.5,
speedY:(Math.random()-0.5)*0.5

})

}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{

p.x+=p.speedX
p.y+=p.speedY

ctx.fillStyle="#a855f7"
ctx.beginPath()
ctx.arc(p.x,p.y,p.size,0,Math.PI*2)
ctx.fill()

})

requestAnimationFrame(animate)

}

animate()
async function loadRepos(){

const res = await fetch("https://api.github.com/users/OuidadEs-soury/repos")

const repos = await res.json()

const container = document.querySelector(".projects-grid")

repos.slice(0,6).forEach(repo=>{

const card = document.createElement("div")

card.className="card"

card.innerHTML=`

<h3>${repo.name}</h3>

<p>${repo.description || "Project repository"}</p>

<a href="${repo.html_url}" target="_blank">View Repository</a>

`

container.appendChild(card)

})

}

loadRepos()
const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show")

}

})

})

document.querySelectorAll("section").forEach(section=>{

section.classList.add("hidden")

observer.observe(section)

})