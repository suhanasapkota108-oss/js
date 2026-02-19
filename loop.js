// /while loop
let a=0;
do
{
    console.log(" do while loop", a)
    a++
}
while(a< 10)


//for of, for in loop (array)
let fruits=['mango', 'apple', 'kiwi']
for (const a of fruits)
{
    console.log(a)
}
for (const a in fruits)
{
    console.log(a)
}

//function in Js => block of code for reusable and perform special task
// function declared
function abc()
{
    console.log("hello i am function")
}
// function call
abc()

//function with arguement and parameter
function greeting(a)
{
    console.log("good" , a)
}
greeting('morning')
greeting('evening')
greeting('night')
greeting()


//function with arguement *parameter

function sum(a, b) //parameter
{
    console.log(a+b)
}
sum(20,1) // arguement
sum(6770, 1)

//default parameter
function multi(a=5, b=3)
{
    console.log(a*b)
}
multi(2,5)
multi()

//function with return statement
function shop(amt)
{
    return amt
}
// let res=shop(500)
let res=shop(1500) 
console.log(res > 1000 ? "went to shop" : "stay at home")

function sum2(a,b)
{
    return a+b
}
console.log(sum2(3,7))

function efg()
{
    console.log("code execute")
    return "hello" // return cn be use only once and return means  end of function
    console.log("code not execute")
}
console.log(efg())

//es5 function expression, ( single variable store a function)
// single parameter
let sum4=function (a)
{
    return a*a
}
console.log(sum4(4))

//multi parameter
let sum6=function(a,b)
{
    return a+b
}
console.log(sum6(4,5))

//arrow function es6 ()=>
// single parameter
let sum7=(a)=>a*a; console.log(sum7(5))
//Multi parameter
let sum8=(a,b)=>a*b; console.log(sum8(5,6))
//no parameter
let sum9=()=> "hello"; console.log(sum9())
//with return value
let sum10=(a,b)=>
{
    return a+b
}
console.log(sum10(5,6))