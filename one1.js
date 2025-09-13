let para = document.getElementById("myPara");
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");

btn1.addEventListener("click", addclass1);
function addclass1() {
    para.classList.add("highlight");
}
btn2.addEventListener("click", addclass2);
function addclass2() {
    para.classList.remove("highlight");
}
btn3.addEventListener("click", addclass3);
function addclass3() {
    para.classList.toggle("highlight");
}


function changeImg() {
    let img = document.getElementById("img");
    img.src = "https://images.unsplash.com/photo-1593696954577-ab3d39317b97?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGZyZWUlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D";
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", changeImg);
} else {
    console.log("DOMContentLoaded has already fired");
    changeImg();
}


// document.addEventListener("DOMContentLoaded", function () {
//     console.log("DOM is loaded.");
// });


const intervalID = setInterval(() => {
    console.log("This will stop after 5 seconds");
}, 1000);
setTimeout(() => {
    clearInterval(intervalID);
}, 5000);


let timeoutID = setTimeout(() => {
    console.log("This will not run");
}, 5000);
clearTimeout(timeoutID);

const p = document.querySelector("p");
const span = document.querySelector("span");
p.addEventListener("click", (event) => {
    console.log("P listener: ");
    console.log(event.target);
});
span.addEventListener("click", (event) => {
    console.log("Span listener: ");
    console.log(event.target);
    
  event.stopPropagation();

});

