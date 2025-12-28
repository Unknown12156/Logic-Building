///    Write a function that calculate factorial of a given number


function factorial(fact) {
    let ans = 1;
    for (let index = 1; index <= fact; index++) {


        ans = ans * index;

    }
    return ans;
}
console.log(factorial(14));