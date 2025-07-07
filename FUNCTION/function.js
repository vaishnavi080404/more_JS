
// Functions - Block of code that performs specific task,can be invoked/call whenever needed. & Methods


/*
function funcName(){  //function definition
    //do some work
}

function funcName(param1,param2,...){  //function call
    //do some work
}
*/
myFunction(); //we can call the function at the start also this is called hoisting(it is the process of moving function declaration to the top of file and it is done automatically by JS engine) -- in JS- JS engine puts the all the function declaration of the file to the top thus they executed first 

//function declaration
function myFunction(){
    console.log("welcome!");
    console.log("learning JS!");
}
myFunction();//function call /invoke
myFunction();

/*function myFunction(msg){  // parameter ->input used in function definition
    console.log(msg);
}
myFunction("learning JS!"); // argument used in function call
*/


//function assignment -> named function assignment

//stand(); //hoisting is only for finction decalaration n not for fuction assingment

let stand = function walk() {
    console.log('walking');
};

//anonymous function assignment

let satnd2 = function(){
    console.log('walking');
}

stand();
satnd2();
//walk(); we cant call function like this  

let jump = stand;
jump();

let x=1;
x='a';
console.log(x);

function adding(a,b){
    console.log(arguments); // all the data that is passed is stored in arguments n it is an object
    return a+b;
}

let ans = adding (1,2,3,4,5);//only 1 n 2 are taken as input n it returns the result



function sum (){
    let total =0;
    for(let value of arguments )
        total= total+value;
    return total;
}
let answ = sum (1,2,3,4,5);
console.log(answ);


//rest operator

function sum (...args){
    console.log(args);
}
sum(1,2,3,4,5,6);

function total (num, ...args){ //after args we cant add anything . in the num-> 1 is gone and the rest numbers are gone in args
    console.log(args);
}
total(1,2,2,3,5,8);


//default parameters left to right - if r is default then all the parameters after r ahould be default 
function interest(p,r=6,t=2){
    return (p*r*t)/100;
}
console.log(interest(10000,5));

let person ={
    fName: "Vaishnavi",
    lName: "Khedekar"
};
function fullName (){
    return `${person.fName} ${person.lName}`;
}

console.log(fullName());


//GETTER SETTER

let somebody ={
    firstN:'Vaishnavi',
    lastN :'Khedekar',
    get fullN(){
        return `${somebody.firstN} ${somebody.lastN}`;
    },

    set fullN(value){
        let parts= value.split(' ');
        this.firstN =parts[0];
        this.lastN=parts[1];
    }

};
console.log(somebody.fullN);
somebody.fullN='Vidhi Khedekar';
console.log(somebody.fullN);













function addNumbers(a,b){
    console.log(a+b);

}
addNumbers(121,883);

function addNum(a,b){ // local variables -> scope func params are local variables of function they are block scope
    result= a+b;
    console.log("before return")
    return result;
    console.log("after return")  //unreachable
}
let res = addNum(2,3);
console.log(res);

// Arrow Functions
//  compact way of writing function

/*const funcName=(p1,p2...)=>{
    // do so work
}*/


// subtract func
function sub(a,b){
    return a-b;
}
const arrowSum=(a,b)=>{
    console.log(a+b);
};


arrowSum(8,2);

function mul(x,y){
    return x*y;
}

mul(8,8)
const arrowMul=(x,y)=>{
    console.log(x*y);

};

arrowMul(8,2);

const printHello =()=>{

console.log(":)")
}

printHello();

function countVowels(str){
    let count =0;
    for(const char of str){
        if( char==="a"|| char==="e"||char==="i"||char==="o"||char==="u"){
            count++;
        }
    }

    return(count);

}

const arrowVowels=(str)=>{
    let count =0;
    for(const char of str){
        if( char==="a"|| char==="e"||char==="i"||char==="o"||char==="u"){
            count++;
}
}
return(count);
}

/* HIGHER ORDER FUNCTION/METHODS- THEY EITHER TAKE ANOTHER FUNC AS PARAM INSIDE THEM OR RETURNS ANOTHER  FUNC AS THEIR O/P*/


//forEach loop in ARRAY (arr.forEach(callBackFunction) callBackFunction -- to execute for each element in array --it is passed as an argument to another function)

let aray =[1,2,3,4,5];

aray.forEach(function printVal(val){
    console.log(val);
});

let nums=[2,3,4,5];
nums.forEach((num)=>{
    console.log(num*num);
});

let calcSquare =(num)=>{
    console.log(num*num);
};
nums.forEach(calcSquare);



let Arr =["pune","mumbai","delhi","nashik"];

Arr.forEach((val,idx,arr)=>{
    console.log(val.toUpperCase(),idx,arr); // val.toUPperCase
});