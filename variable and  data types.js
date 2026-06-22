///use case of let var const
//using let we cant  change the value after declaring means let a let alater

//using var we can change the value we can declare the value of variable very much as we can make 

///using var doesnt respect the scope of the global and local where let respect that

// var name = "rohit";

// var name = "radha";
// console.log(name);

let age = 56;

age = 89;

console.log(age);

//using const we fixed the value of that variable we cannot change it

// const toy = 6456818;

// toy = 64984646;

// console.log(toy);

// if (true) {
//     let name = "toy";

// }
// console.log(name); -- not runing

//data types:-

//primitive data type
//number, string, boolean, undefined, null, bigint, symbol
//data type automatically handle by js 

//number
let a  = 10;
let b = 5.63
console.log(a,b);

//string
let d = "anjali"; // we can use double and single string both
console.log(d);

//boolean
let login = true;
console.log(login);

//undefined
let user; //unintentional absence of value
console.log(user);

const p; // we cant use const in the undefined case
console.log(p);

var user;
console.log(user);


///big int :-
let p = 54888888882455n;
console.log(p);

//null:-
let name = null; // intentionally absence of the value 
console.log(name);

// 3 bit me 8 number :- 


let weather = current_weather("dwarka");
//25
// null
// undefined

//symbol

let st1 = Symbol("id1");

let st2 = Symbol("id1");

console.log(st2 == st1);


//non primitive data type
//array,objects,function

// array can store valaues of different data types

arr = [56566,true,"shubh"];

//by seeing this data type we cant intepret this make thats why we using objects

console.log(arr);

//objects:- provide meaningful information that can be intepretable

let user = {
    name: "rohit",
    class: 5,
    age: 13
}

console.log(user);

//function:- 

function add() {
    console.log("shubham");
}

add();

// we can store the funstion in the variable in java script

let p = function add() {
    console.log("radhe");
}

console.log(p);
p()

// for finding type of any variable 

let shubham = 564949;
console.log(typeof shubham);