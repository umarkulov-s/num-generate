// // var result = document.getElementById("res");
// // var isShow = true;
// // function show() {
// //   if (isShow) {
// //     for (let i = 0; i < 5; i++) {
// //       result.innerHTML += `<h1>${i}</h1>`;
// //     }
// //   } else {
// //     result.innerHTML = "";
// //   }
// //   isShow = !isShow;
// // }

// // function calc() {
// //    console.log("hello wrld");
// // }

// // var resdate = document.getElementById('demo');

// // function kkk() {
// //    resdate.innerHTML = date();
// // }
// // kkk()




// var a = +prompt("birinchi sonni kiriting").trim();

// var amal = prompt("amalni yozing ").trim();

// var b = +prompt("ikkinchi sonni yozing").trim();

// var result;

// function calc(a,b) {
//    if(amal == "+"){
//      console.log(a + b);
//    }
//    else if(amal == "-"){
//      console.log(a - b);
//    }
//    else if(amal == "/"){
//      console.log(a / b);
//    }
//    else if(amal == "*"){
//      console.log(a * b);
//    }
//    else{
//       console.log("notogri amal kiritildi")
//    }
// }
// calc(a,b);

function def(son) {
    if (son % 2 === 0) {
        return "juft";
    } else {
        return "toq";
    }
}

var input = +prompt("Son kiriting:");

var natija = def(input);

console.log(natija);