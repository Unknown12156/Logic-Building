let arr = [1,2,3,4,5,5];
let newArr = [];

for (const element of arr) {
    console.log(element);
   if(newArr.includes(element)){
    continue;
   }
   else{
    newArr.push(element)
   }
}   
console.log(newArr);