// console.log(Math.trunc(Math.random() * 10) +1);

// console.log(Math.min(90, 1));

// console.log(Math.max(90,12,1223,12313,12));

// console.log(Math.floor(90.09));

// console.log(Math.trunc(90.02314159));

// console.log(Math.floor(90.9090997213));

// var a = +prompt("1-20 gacha sonni ").trim();

// var b = Math.trunc(Math.random() * 21) +1;

//     if (a === b) {
//          console.log("Son togri keldi");

//     }else{
//         console.log("son togri kelmadi siz tanlagan son: " + a + " edi. Random son esa: " +b);
//     }

// function narda(a) {

// }

// var b = +prompt("7dan kattami kickinami yoki teng?");

// var c = Math.trunc(Math.random)

// var aftor = prompt("Tosh yoki qaychi yoki qogoz").trim().toLowerCase();

// var arr = ["tosh", "qaychi", "qogoz"];

// var random = Math.trunc(Math.random()* arr.length);

// if (aftor == "tosh" && arr[random] == "qaychi"){
//     console.log("siz yutdingiz, raqib " + arr[random] + " tanalagan edi");
// }
// else if(aftor == "tosh" && arr[random] == "qogoz"){
//     console.log("siz yutqizdingiz, raqib " + arr[random] + " tanalagan edi");
// }
// else if(aftor == "tosh" && arr[random] == "tosh"){
//     console.log("teng hisob, raqib ham " + arr[random] + " tanalagan edi");
// }
// else if(aftor == "qogoz" && arr[random] == "tosh"){
//     console.log("siz yutdingiz, raqib " + arr[random] + " tanalagan edi");
// }
// else if(aftor == "qogoz" && arr[random] == "qaychi"){
//     console.log("siz yutqizdingiz, raqib " + arr[random] + " tanalagan edi");
// }
// else if(aftor == "qogoz" && arr[random] == "qogoz"){
//     console.log("teng hisob, raqib ham " + arr[random] + " tanalagan edi");
// }

// else if(aftor == "qaychi" && arr[random] == "qogoz"){
//     console.log("siz yutdingiz, raqib " + arr[random] + " tanalagan edi");
// }
// else if(aftor == "qaychi" && arr[random] == "tosh"){
//     console.log("siz yutqizdingiz, raqib " + arr[random] + " tanalagan edi");
// }
// else if(aftor == "qaychi" && arr[random] == "qaychi"){
//     console.log("siz yutdingiz, raqib " + arr[random] + " tanalagan edi");
// }

// var a = "+99890" + Math.trunc(Math.random() *10000000)

// console.log(a);

// console.log(    a.padEnd(13, "0"));

// function play(user){

// var arr = ["tosh", "qaychi", "qogoz"];

// var random = Math.trunc(Math.random() * arr.length);

// var computer = arr[random];

// var result = "";

// if (user == computer){
//     result = "Teng hisob, raqib ham " + computer + " tanladi";
// }
// else if(user == "tosh" && computer == "qaychi"){
//     result = "Siz yutdingiz, raqib " + computer + " tanladi";
// }
// else if(user == "qogoz" && computer == "tosh"){
//     result = "Siz yutdingiz, raqib " + computer + " tanladi";
// }
// else if(user == "qaychi" && computer == "qogoz"){
//     result = "Siz yutdingiz, raqib " + computer + " tanladi";
// }
// else{
//     result = "Siz yutqizdingiz, raqib " + computer + " tanladi";
// }

// document.getElementById("result").textContent = result;

// }

// var btn = document.getElementById("btn");
// btn.style.padding = "20px 40px";
// btk.style.padding = "20px 40px";
// btm.style.padding = "20px 40px";
// btm.style.margin = "20px 90px";
// btn.style.marginLeft = "550px";
// div.style.textAlign = "center";
// result.style.marginLeft = "700px";

// var a = "+99890" + Math.trunc(Math.random() *10000000)

// console.log(a);

// console.log(    a.padEnd(13, "0"));

// var txt = +prompt("nechta raqam chiqsin");

// var arr = [];

// function generate() {
//   format(
//     Math.trunc(Math.random() * 10000000000)
//       .toString()
//       .padEnd(11, 7),
//   );
// }

// for (let i = 0; i < txt; i++) {
//   arr.push(generate());
// }

// function format(num) {
//   arr.push(`+1 (${num.slice(0, 3)}) ${num.slice(4, 7)} ${num.slice(7, 11)}`);
// }

// generate();
// console.log(arr);



var txt = +prompt("Nechta raqam chiqsin");
var arr = [];

function generate() {
  var num = Math.trunc(Math.random() * 10000000000)
    .toString()
    .padEnd(11, "7");

  return format(num);
}

function format(num) {
  return `+1 (${num.slice(0, 3)}) ${num.slice(3, 6)} ${num.slice(6, 10)}`;
}

for (var i = 0; i < txt; i++) {
  arr.push(generate());
}

var obj = {};
var duplicateCount = 0;

for (var i = 0; i < arr.length; i++) {
  if (obj[arr[i]]) {
    obj[arr[i]]++;
    duplicateCount++;
  } else {
    obj[arr[i]] = 1;
  }
}

console.log("Array uzunligi:", arr.length);
console.log("Takrorlanganlar soni:", duplicateCount);
console.log(arr);