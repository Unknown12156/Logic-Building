//  Write a function that generates and prints a multiplication table for a given number up to a specified

function tableOfGivenNumber(num,upto){
    for(let i = 1; i<=upto;i++){
        console.log(`${num} * ${i} = ${num*i}`);
    }

}
tableOfGivenNumber(22,10)