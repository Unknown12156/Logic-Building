//  Write a function that returns a reverse of a string
function reverse(arr) {

    let arr2 = [];
    for (let i = arr.length - 1; i >= 0; i--) {


        arr2.push(arr[i])
    }
    console.log(arr2);
}

let arr = ["h", "e", "l", "l", "o"]
reverse(arr)

