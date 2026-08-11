function generateLeaderboard(students) {
    if (!Array.isArray(students)) {
        return "Invalid";
    }

    if (students.length === 0) {

        return "Invalid";
    }

    let Validatation12 = students.every(item => typeof item?.score === "number");

    const qualified = students.filter(value => value.score >= 70);

    const names = qualified.map(({name}) => name.toUpperCase())



    return  names.slice(0,3)
     
   
}
console.log(generateLeaderboard([{name:"A",score:70},{name:"B",score:71}]))
console.log(generateLeaderboard([{name:"Rafi",score:90},{name:"Sadia",score:65},{name:"Karim",score:85},{name:"Nafis",score:75}]

))
