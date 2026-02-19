// console.log("Hello Js")
// console.warn("Hello warn")
// console.error("Hello erro")

// //single line comment
// /* multi line comment */

// //Js Variable
// var fname="Suhana"
// var lname="Sapkota"
// console.log("Hello I am", fname , lname)

// var a// variable declared
// a=3 // assign

// //es6, ECMA script 6, Modern Js (2015)=> let, const
// var b=3
// console.log(b) //3
// var b=5
// console.log(b) //5
// // war can be re-declared and re-assign

// let c=3;
// console.log(c)
// c=5;
// console.log(c)
// //let can not be re-declared but can re-assign

// const d=3
// console.log(d)

// // const const can not be re-declared and re-assign

// var age=16
// console.log(age) //16
// if(true)
// {
//     let age=10
//     console.log(age) //10
// }
// console.log(age) //16
// // var is global, let and const is block scope

// //Data Type
// // 1. Primitive Data ( string, number, boolean, undefined, null(bug), symbol, BigInt)

let a="suhana"
console.log(typeof a)
let b=50
console.log(typeof b)
let c='50'
console.log(typeof c)
let d=true
console.log(typeof d)
let e
console.log(typeof e)
let f=null
console.log(typeof f)
console.log(Symbol('suhana')==Symbol('suhana'))

// //2. Non Primitive Data
// array, object
// array single variable ma multi data storage
let fruits=['mango' ,'apple', 'banana']
console.log(fruits[1])
console.log(typeof fruits)

//object key value
let sir=['sajan', 'aarambha', 'aarshave']
let sir1={sir:'sajan', son1:'aarambha',son2:'aarshav'}
console.log(sir1.son1)
console.log(typeof sir1)