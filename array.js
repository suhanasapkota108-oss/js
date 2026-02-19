// array is a single variable used to store an ordered collection or list of multiple 
// values, known as elements

// Creating Arrays
// 1. Literal
let fruits=['mango','apple','banana','kiwi']
// 2. using new Constructor
let fruits1=new Array('mango','apple','banana','kiwi')

// accesing an element of array indexing =0
console.log(fruits[1])
// all access loop
for (const a of fruits)
{
    console.log(a)
}

// adding an element in array (push, shift)
fruits.push('Papaya')
console.log(fruits)
fruits.unshift('Pineapple')
console.log(fruits)

// removing an element in array (pop, unshift)
fruits.pop()
console.log(fruits)
fruits.shift()
console.log(fruits)

// replacing an element in array (object[2])
fruits[1]='Watermelon'
console.log(fruits)

// select an element slice(0,3) 0=> 0 indexing bata start, 3=> end
console.log(fruits.slice(0,3))
// adding extra or replacing 
fruits.splice(1,0, "Raspberries")
console.log(fruits)

console.log(fruits.concat(fruits1))
console.log(fruits.join())
console.log(fruits.join('/'))
console.log(fruits.length)
console.log(fruits.includes('kiwi'))
console.log(fruits.indexOf('kiwi'))
console.log(fruits.lastIndexOf('kiwi'))
console.log(fruits1.sort())
console.log(fruits1.reverse())

// find, filter, map
let age=[1,30,20,11,7,90]
let find=age.find(function abc(q)
{
    return q> 20
})
console.log(find)
let afind=age.find(q=>q> 20)
console.log(afind)

// filter
let agefilter=age.filter(a=>a> 20)
console.log(agefilter)

// map
let ageMap=age.map(a=>a+5)
console.log(ageMap)

age.map(a=>console.log(a+5))
agefilter.map(a=>console.log(a))

let number =[22,10,7,61,40,60]
let even=number.filter(a=>a%2== 0)
even.map(a=>console.log("map",a))