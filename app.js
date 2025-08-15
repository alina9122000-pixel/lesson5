// function declaretion
// function expression
// function arrow 

// setInterval
// setTimeout


// function declaretion
// function name() {
//     alert("hello world")
// }
// name()


// function expression
// let name = function() {
//     alert("hello world")
// }
// name()


// function arrow 
// let name = () => {
//     alert("salam")
// }
// name() 



// setInterval(function() {
//     alert("hello world")
// }, 1000)


// setTimeout(function() {
//     alert("hello")
// }, 3000)


let btn1 = document.getElementById("btn1")
function addalert(){
    alert("hello world")
}
btn1.onclick = addalert



let btn2 = document.getElementById("btn2")
let text = document.getElementById("text")
btn2.onclick = function(){
    text.innerHTML = "hello world"
    text.style.color = "red"
    text.style.background = "black"
};



let btn3 = document.getElementById("btn3");
let text2 = document.getElementById("text2");
  btn3.onclick = function () {
    let name = promt("sdfghj");
    text2.innerHTML = name;
  }









function changeColor(color) {
  document.getElementById("colorBox").style.backgroundColor = color;
}