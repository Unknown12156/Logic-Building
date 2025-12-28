// Write a function that calculates and prints the sum of the digits of a given number
function sumOfGivenNumber(num) {
    let string = String(num);
    let splitedString = string.split('')
    let sum = 0
    splitedString.forEach((num) => {
        sum += Number(num);
    });
    console.log(sum);

}
sumOfGivenNumber(566);