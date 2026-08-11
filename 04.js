function bonusScore(scores) {
    // Write your code here

    if(!Array.isArray || scores.length===0 || typeof scores === "string"){

        return "Invalid"

    }
    

let find= scores.every(num => typeof num === "number");
if(!find){
    return "Invalid"
}

let sum = scores.map(scores => scores+10);

let totalSum = sum.reduce((pre,curr) => pre+ curr,0);

return totalSum

}

console.log(bonusScore([100]))

