const input = document.getElementById("command")
const output = document.getElementById("terminal-output")

const commands = {

help:"commands: about skills projects github",

about:"Cybersecurity enthusiast and infrastructure graduate.",

skills:"Linux, pfSense, Nmap, Nikto, Hydra, OpenVPN, Snort, Suricata",

projects:"pfSense Firewall Lab | Mood Tracker | Zombie Game",

github:"github.com/OuidadEs-soury"

}

input.addEventListener("keypress",function(e){

if(e.key==="Enter"){

const cmd=input.value.toLowerCase()

output.innerHTML+=`<div>> ${cmd}</div>`

if(commands[cmd]){

output.innerHTML+=`<div>${commands[cmd]}</div>`

}else{

output.innerHTML+=`<div>command not found</div>`

}

input.value=""

}
const commands = {

help:"about | skills | projects | github | contact",

about:"Digital Infrastructure graduate specialized in cybersecurity.",

skills:"Linux, pfSense, Snort, Suricata, Nmap, Nikto, Hydra, Networking",

projects:"Firewall Lab | Mood Tracker | Zombie Game",

github:"https://github.com/OuidadEs-soury",

contact:"Email: widadelsouri@gmail.com"

}

})