const start=new Date(2026,4,29);const now=new Date();start.setHours(0,0,0,0);now.setHours(0,0,0,0);document.getElementById("days").textContent=Math.max(0,Math.floor((now-start)/86400000));const box=document.getElementById("lightbox"),big=document.getElementById("big");document.querySelectorAll(".gallery button").forEach(b=>b.onclick=()=>{big.src=b.dataset.img;box.classList.add("open")});document.getElementById("close").onclick=()=>box.classList.remove("open");box.onclick=e=>{if(e.target===box)box.classList.remove("open")};setInterval(()=>{const h=document.createElement("div");h.className="heart";h.textContent=["♡","♥","❤","❥"][Math.floor(Math.random()*4)];h.style.left=Math.random()*100+"vw";h.style.fontSize=14+Math.random()*24+"px";h.style.animationDuration=8+Math.random()*8+"s";document.body.appendChild(h);setTimeout(()=>h.remove(),17000)},850);

const loveWords = [
  "Je t’aime",
  "Je suis là",
  "Mon amour",
  "Pour toujours",
  "Tu es ma personne",
  "Ma femme",
  "Toi et moi",
  "Mon cœur",
  "Je pense à toi",
  "Tu comptes pour moi",
  "Ma plus belle histoire",
  "Je te choisis",
  "Avec toi",
  "Notre amour",
  "Je reste près de toi"
];

const loveWordsLayer = document.getElementById("loveWords");
for (let i = 0; i < 28; i++) {
  const word = document.createElement("span");
  word.className = "love-word";
  word.textContent = loveWords[i % loveWords.length];
  word.style.left = (Math.random() * 92) + "vw";
  word.style.top = (Math.random() * 100) + "vh";
  word.style.fontSize = (14 + Math.random() * 18) + "px";
  word.style.animationDuration = (12 + Math.random() * 18) + "s";
  word.style.animationDelay = (-Math.random() * 20) + "s";
  loveWordsLayer.appendChild(word);
}
