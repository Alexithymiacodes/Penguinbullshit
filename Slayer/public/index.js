const monsters= ["Imps", "Goblins", "Birds", "cows"] 
function pickMonster () {
const randomIndex = Math.floor(Math.random() * monsters.length);
const randomMonster= monsters[randomIndex] 
document.getElementById("result").textContent= randomMonster; }