const students = [
  { 
    id: 1,
    name: "Tom", 
    age: 18, 
    city: "Bishkek",
    grades: [5, 4, 3, 5],
    hobbies: ["football", "gaming"],
    isGraduated: false
  },
  { 
    id: 2,
    name: "Anna", 
    age: 20, 
    city: "Osh",
    grades: [3, 2, 4, 3],
    hobbies: ["reading", "painting", "yoga"],
    isGraduated: true
  },
  { 
    id: 3,
    name: "Bob", 
    age: 19, 
    city: "Karakol",
    grades: [5, 5, 5, 4],
    hobbies: [],
    isGraduated: false
  },
  { 
    id: 4,
    name: "Lisa", 
    age: 22, 
    city: "Bishkek",
    grades: [4, 5, 5, 5],
    hobbies: ["volleyball", "travel"],
    isGraduated: true
  },
  { 
    id: 5,
    name: "John", 
    age: 21, 
    city: "Talas",
    grades: [2, 3, 2, 4],
    hobbies: ["movies", "football"],
    isGraduated: false
  },
  { 
    id: 6,
    name: "Mila", 
    age: 23, 
    city: "Osh",
    grades: [5, 4, 4, 5],
    hobbies: ["reading", "cooking"],
    isGraduated: true
  },
  { 
    id: 7,
    name: "Alex", 
    age: 19, 
    city: "Naryn",
    grades: [3, 3, 4, 3],
    hobbies: ["music", "football"],
    isGraduated: false
  },
  { 
    id: 8,
    name: "Kate", 
    age: 20, 
    city: "Bishkek",
    grades: [4, 4, 5, 5],
    hobbies: ["dance", "photography"],
    isGraduated: true
  },
  { 
    id: 9,
    name: "Nick", 
    age: 18, 
    city: "Talas",
    grades: [5, 5, 4, 5],
    hobbies: ["gaming", "reading"],
    isGraduated: false
  },
  { 
    id: 10,
    name: "Sara", 
    age: 21, 
    city: "Osh",
    grades: [4, 5, 3, 4],
    hobbies: ["travel", "yoga"],
    isGraduated: true
  }
];



const input = document.querySelector(".search")
const button = document.querySelector("button")
const content = document.querySelector(".content")

students.forEach((oneStudent) => {
    
    let status;
    if (oneStudent.isGraduated === true) {
        status = "green";}
        else { status = "red" }
    
    

    const card = document.createElement("div");
    card.classList.add("card")
    content.append(card)

    const nameElement = document.createElement("h1")
    nameElement.classList.add("name")
    card.append(nameElement)

    const ageElement = document.createElement("p")
    ageElement.classList.add("age")
    card.append(ageElement)

    const cityElement = document.createElement("p")
    cityElement.classList.add("city")
    card.append(cityElement)

    const gradeElement = document.createElement("p")
    gradeElement.classList.add("grades")
    card.append(gradeElement)

    const hobbysElement = document.createElement("p")
    hobbysElement.classList.add("hobbys")
    card.append(hobbysElement)
    
    nameElement.innerHTML = "<span class='status " + status + "'></span>" + oneStudent.name
    ageElement.innerHTML = "<b>Age: </b>" + oneStudent.age
    cityElement.innerHTML = "<b>City: </b>" + oneStudent.city
    gradeElement.innerHTML = "<b>Grades: </b>"  + oneStudent.grades
    hobbysElement.innerHTML = "<b>Hobbies: </b>" + oneStudent.hobbies
    

})

button.addEventListener("click", () => {

    const value = input.value.trim().toLowerCase();

    const index = students.findIndex((student) => {
        return student.name.toLowerCase() === value;
    });

    if (index === -1) {
        alert("Пользователь не найден");
    } else {
        alert(`Индекс студента: ${index}`);
    }

});

//----------------- 2 ---------------
console.log("Имена студентов:")
console.log(students.map((item, index) => {
    return item.name
}))

console.log("Студенты, возрастом больше 19 лет:")
console.log(students.filter((item) => {
    return item.age > 19
}));

console.log("ID, name и средний балл");

console.log(students.map((item) => {

    const sum = item.grades.reduce((acc, grade) => {
        return acc + grade;
    }, 0)

    return item.id + " " + item.name + " " + sum / item.grades.length
}));

console.log("Самый старший:");
const old = students.reduce((acc, item) => {
    if (acc.age > item.age) return acc
    else return item
}); 
console.log(old);

console.log("Самый младший:");
const young = students.reduce((acc, item) => {
    if (acc.age < item.age) return acc
    else return item
}); 
console.log(young);

console.log("Разница в возрасте:");
console.log(old.age - young.age);

console.log("Успешно отучились:");
console.log(students.filter((item) => {
    return item.isGraduated === true
}));

console.log("Студенты в обратном порядке:");
console.log(students.reverse())
