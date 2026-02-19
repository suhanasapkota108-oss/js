//Js Operator Js (Symbols which perform operation on operands)
// 2+3 // 2,3 operand , 1 operator
// Arithmetic Operator: +, -, *, /, %, ++, --, **(exponentiation)
// let a, b
// a=10; b=3;
// console.log("a + b=", a + b)
// console.log("a - b=", a - b)
// console.log("a * b=", a * b)
// console.log("a / b=", a / b)
// console.log("a % b=", a % b)
// console.log("a ** b=", a ** b)
// //pre-increment, post-increment
// console.log("increment a=", ++a)
// console.log("increment a=", a++)
// console.log(a)

//Assignment Operator: =, +=, -=, *=, /=, %=
let a=1;
b=3;
console.log(a+=b)
console.log(a-=b)
console.log(a*=b)
console.log(a/=b)
console.log(a%=b)

//Comparison Operator : == , ===, != , !==, > , <, >== , <=
console.log(3=='3') // true (value check only)
console.log(3==='3') // false (value + type check)
console.log(3!=4) // true 
console.log(3!=='3') // true 
console.log(3>4) // false 
console.log(3<4) // true 
console.log(3>=3) // true
console.log(3<=2) //false

//Logical Operator : && , || , !
console.log(true && true) //true
console.log("admin"=="admin" && 'pass'=='pass') //true

console.log( true || false ) //true
console.log( false || false) //false

console.log( !true ) // false
console.log( !false ) //true

//ternary Operator : condition ? true : false
let age=16
let res= age>=18 ? "You can vote" : "You can not vote"
console.log(res)

//Data Conversion
// 1. Implicit Data Conversion => automatic conversion by js engine
// 2. Explicit Data Conversion => manual conversion by programmer

console.log('5'+3) //53 (number to string)
console.log('5'-3) //2

console.log(parseInt(3.4))
console.log(Number(true))
console.log(typeof String(123))