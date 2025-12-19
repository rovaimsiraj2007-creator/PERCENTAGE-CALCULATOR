// let marks = prompt("enter your marks");

// if(marks >= 100){
//     alert("A Grade")
// }else if(marks >= 90){
//     alert("B Grade")
// }else if(marks >= 80){
//     alert("C Grade" )
// }else{
//     alert("FAIL")
// }

let totalmarks = prompt("Enter your Total marks ");
let obtainedmarks = prompt("Enter your Obtained marks ");
let percentage = (obtainedmarks / totalmarks) * 100;
alert(percentage + "%");

if (percentage >= 90) {
  alert("A GRADE");
} else if (percentage >= 80) {
  alert("B GRADE");
} else if (percentage >= 70) {
  alert("C GRADE");
} else if (percentage >= 60) {
  alert("D GRADE");
} else {
  alert("GARDE F FAILED");
}
