// {key : value}
let personDetails ={
    id:1,
    name:"Suhana",
    phone: 67687
}
 console.log(personDetails.name)
 console.log(personDetails.phone)

 //JSON
 let studentDetails=[
   { id:1, name:"Suhana", edu:'m'},
      { id:2, name:"Ram", edu:'b'},
         { id:3, name:"Hari", edu:'b'}
 ]
 console.log(studentDetails[1].name)
  console.log(studentDetails[1].name, studentDetails[1].edu)
  studentDetails.map(a=>console.log(a.name))
    studentDetails.map(a=>console.log(a.edu))

    let filterdata=studentDetails.filter(a=>a.edu=='b')
    filterdata.map(a=>console.log(a.name))