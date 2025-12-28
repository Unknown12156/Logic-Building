///    Write a function that tells if provided year is a leap year or not

function leapYear(year) {
    if (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) {
        console.log("Leap Year");
    }

    else {
        console.log("Not Leap");
    }

}
leapYear(2100)