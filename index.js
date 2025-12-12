const students = [
  {
    id: 1,
    name: "Ali Khan",
    age: 20,
    gender: "Male",
    grade: "A",
    department: "Computer Science"
  },
  {
    id: 2,
    name: "Ayesha Ahmed",
    age: 19,
    gender: "Female",
    grade: "B",
    department: "Software Engineering"
  },
  {
    id: 3,
    name: "Hassan Raza",
    age: 21,
    gender: "Male",
    grade: "A+",
    department: "IT"
  },
  {
    id: 4,
    name: "Zainab Fatima",
    age: 22,
    gender: "Female",
    grade: "A",
    department: "Cyber Security"
  },
  {
    id: 5,
    name: "Usman Ali",
    age: 20,
    gender: "Male",
    grade: "C",
    department: "Computer Science"
  },
  {
    id: 6,
    name: "Maria Siddiqui",
    age: 18,
    gender: "Female",
    grade: "B+",
    department: "Artificial Intelligence"
  },
  {
    id: 7,
    name: "Hamza Tariq",
    age: 23,
    gender: "Male",
    grade: "A",
    department: "Data Science"
  },
  {
    id: 8,
    name: "Sana Malik",
    age: 21,
    gender: "Female",
    grade: "B",
    department: "Software Engineering"
  },
  {
    id: 9,
    name: "Bilal Hussain",
    age: 22,
    gender: "Male",
    grade: "A-",
    department: "Computer Science"
  },
  {
    id: 10,
    name: "Iqra Javed",
    age: 19,
    gender: "Female",
    grade: "A",
    department: "IT"
  }
];
const show= document.getElementById("show");
for(let i=0;i<students.length;i++){
    show.innerHTML+=`<div style="border:2px solid black; width:200px;">
    <h3>ID: ${students[i].id}</h3>
    <h3>Name: ${students[i].name}</h3>
    <h3>Age: ${students[i].age}</h3>
    <h3>Gender: ${students[i].gender}</h3>
    <h3>Grade: ${students[i].grade}</h3>
    <h3>Department: ${students[i].department}</h3>
    <button onClick=display(${students[i].id})>click me</button>
    </div>`;    
}
function display(a){
 console.log(students[a-1]);
    
}
function filter(){
    const select= document.getElementById("select").value;
show.innerHTML="";
    for(let i=0;i<students.length;i++){
        if(students[i].gender===select){
    show.innerHTML+=`<div style="border:2px solid black; width:200px;">
    <h3>ID: ${students[i].id}</h3>
    <h3>Name: ${students[i].name}</h3>
    <h3>Age: ${students[i].age}</h3>
    <h3>Gender: ${students[i].gender}</h3>
    <h3>Grade: ${students[i].grade}</h3>
    <h3>Department: ${students[i].department}</h3>
    <button onClick=display(${students[i].id})>click me</button>
    </div>`;    
}
}
}