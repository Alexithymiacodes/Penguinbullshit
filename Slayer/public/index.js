const monsters= ["Imps", "Goblins", "Birds", "Cows"] 


function pickMonster () {
const level= document.getElementById("levelInput").valueAsNumber;
if (level >= 10) { 
    monsters.push ("dwarfs")
}
const randomIndex = Math.floor(Math.random() * monsters.length);
const randomMonster= monsters[randomIndex] 
document.getElementById("result").textContent= randomMonster; } 