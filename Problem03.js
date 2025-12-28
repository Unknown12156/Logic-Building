///   Write a function that calculates and prints the area of a rectangle given its lengths and width


function rectangleArea(l, w) {
    if (l >= 0 && w >= 0) {
console.log(`The Area Of Rectange is ${l*w}`);
    }
    else{
        console.log("Area Of rectangle Can't be Negative or Zero");
    }
}

rectangleArea(23, 67)
rectangleArea(-23, 0)