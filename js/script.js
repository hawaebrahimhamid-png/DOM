// let someperson = {
//   name: "abebe",
//   age: 30,
//   education: {
//     school: "evangadi",
//     field: "full stack",
//     grade: "3.9",
//   },
//   getName: function () {
//     return this.name;
//   },
// };
// console.log(someperson.education.grade);

//
//  let abebe={
//     pr1=1,
//     pr2=4
//  }
// abebe.pr1=55;

//  selecting indivadual element

var abebe = document.getElementById("two");
console.log(abebe);
console.log(abebe.className);
abebe.className = "green";

//
// var elone = document.querySelector(".yellow");
// console.log(elone);
// elone.className = "brown";

// selecting multiple element

let el = document.getElementsByClassName("yellow");
console.log(el);

// //
// let el1 = document.getElementsByTagName("li");
// console.log(el1);
// //
// let el2 = document.querySelectorAll(".yellow");
// console.log(el2);
// el2[0].className = "brown";
// //
// let el4 = document.getElementsByTagName("li");
// console.log(el4);
// for (let i = 0; i < el4.length; i = i + 1) {
//   var selectedItem = el4[i];
//   selectedItem.className = "red";
// }
// altering

var ab = document.getElementById("three");
console.log(ab);
ab.textContent = "ice cream";

//
let someparagraph = document.createElement("p");
console.log(someparagraph);
someparagraph.textContent = "abebe beso bela";
document.body.appendChild(someparagraph);

//
let ll = document.getElementById("two");
console.log(ll);
ll.classList.add("almaz");

//
let st = document.querySelector("h1");
st.style.backgroundColor = "blue";
st.style.color = "white";
st.style.padding = "10px";
st.style.borderBottom = "2px solid black";
