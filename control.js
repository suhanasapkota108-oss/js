//  Control Flow statements
// if (true), else (false), elself(true), switch

let mark = 48
if (mark < 100 && mark > 80) {
    console.log("Grade A+")
}
else if (mark < 80 && mark > 60) {
    console.log("Grade B+")
}
else {
    console.log("Failed")
}

console.log(new Date)
console.log(new Date().getFullYear())
console.log(new Date().getMonth() + 1)
console.log(new Date().getDay() + 1)
console.log(new Date().getDate())
console.log(new Date().getHours())
console.log(new Date().getMinutes())

switch (new Date().getDay()) {
    case 0: console.log("Today is Sun"); break
    case 0: console.log("Today is Mon"); break
    case 0: console.log("Today is TUe"); break
    case 0: console.log("Today is Th"); break
    case 0: console.log("Today is Fri"); break
    case 0: console.log("Today is Sat"); break
default: console.log("Unknown Days")

}

//Loop (for, while, do while, for in, for of)
for(let a=1; a< 10; a++)
{
    if(a==3)
    {
        console.log("happy birthday 3")
        //break
        continue
    }
    // console.log('for loop ${a}')
    console.log("for loop", a)
}
console.log("Stop Loop")

//Nested Loop
for (let a= 1; a< 5; a++)
{
    console.log("outer loop",a)
    for ( let b=1; b< 3; b++)
   console.log("Inner Loop", b) }

//while loop
let a=1
while(a< 5)
{
    console.log("while loop", a)
    a++
}