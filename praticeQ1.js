// create a array of No. from 1 to n...
// use the reduce method to calculate the sum and multiplication of all no. in the array...



let num = prompt("enter any no..");

let arr =[];
for(let i=0; i<=num; i++){
    arr[i-1] = i;
}
console.log(arr);

const sumArr = arr.reduce((res, curr) =>{
    let sum = res + curr;
    return sum
});

console.log(sumArr);