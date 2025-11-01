// function countVowel(str){
//     let count = 0;
//     for(let i = 0; i<=str.length;i++){
//         if(str[i]==="a"|| str[i]==="o"||str[i]==="i"||str[i]==="e"||str[i]==="u"){
//             count++;
//         }
//     }
//     console.log(count);
// }
// countVowel("bhoomika");

                                        // By arrow function

let count =(str) =>{
    let count = 0;
    for(let i = 0; i<=str.length;i++){
        if(str[i]==="a"|| str[i]==="o"||str[i]==="i"||str[i]==="e"||str[i]==="u"){
            count++;
        }
    }
    console.log(count);
}