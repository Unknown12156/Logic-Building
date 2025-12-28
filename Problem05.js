//  Write a function that finds and prints the smallest number among three given numbers 
function smallest(a, b, c) {
    if (a < b && a < c) {
        console.log(`${a} is smallest Number`);
    }
    else if(b<a && b < c){
         console.log(`${b} is smallest Number`);
    }
    else {
         console.log(`${c} is smallest Number`);
    }

}
smallest(2453, 554, 134);