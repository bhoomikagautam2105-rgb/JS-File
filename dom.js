// let h1 = document.getElementById("heading");
// console.dir(h1);
// console.log(h1);

// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText = h2.innerText + " from apna college";

let divs = document.querySelectorAll(".box");

let idx =1;
for(div of divs){
    div.innerText = `new unique text ${idx}`;
    idx++; 
}