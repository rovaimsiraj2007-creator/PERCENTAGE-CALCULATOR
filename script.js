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

function calculate(){
let totalmarks = Number(document.getElementById("totalmarks").value);
let obtainedmarks = Number(document.getElementById("obtainedmarks").value);
let percentage = (obtainedmarks / totalmarks) * 100;
document.getElementById('result1').innerHTML="percentage:"+percentage+"%";


if (percentage >= 90) {
  document.getElementById('result2').innerHTML="A-1 GRADE";
} else if (percentage >= 70) {
  document.getElementById('result3').innerHTML="A GRADE";
} else if (percentage >= 50) {
  document.getElementById('result4').innerHTML="B GRADE";
} else if (percentage >= 40) {
  document.getElementById('result5').innerHTML="C GRADE";
} else {
  document.getElementById('result6').innerHTML="GARDE F FAILED";
}

}