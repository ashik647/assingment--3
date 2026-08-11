function filterActiveUsers(users) {
    // start in 

    if  ( ! Array.isArray(users) ||users.length ===0 || !('isActive' in users[0]))
        return "Invalid" ;

    let newArray = users.filter(valueIn => valueIn.isActive)
    //finally 
        return newArray;
    

}
console.log(filterActiveUsers([{name:'a' , isActive:true}]))


