function countHashtags(caption) {
    // Write your code here…

    if(typeof caption !== "string"  ){
        return  "Invalid";

    }
    let newArray1= caption.split(" ");

    let newArray2 = newArray1.filter(word1=> word1.startsWith("#"));

      let hashtagCount = newArray2.length;


      let longestTag ="" ;

        if( hashtagCount >0){
            longestTag = newArray2.reduce((pre,curr) => {
                let current= curr.slice(1); 
                // finally
                let totalAns = current.length> pre.length ? current: pre;
                return totalAns
            } , "")
        }
       return { hashtagCount ,longestTag }
       //done
}
console.log(countHashtags("Loving this weather today #sunny #vibes #weekend"));


console.log(countHashtags("No hashtags here"))
console.log(countHashtags("#ai #ml data science"))