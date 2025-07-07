//object create
console.log('let us start');

let rectangle = { //property
    length: 10,
    breadth: 15,


//behavior (method)
    draw: function(){
        console.log('draw ▭');
},


};

//factory function

function createRectangle(l , b){
    return reactangle= {
        length: l,
        breadth:b,

        draw() {
            console.log('draw ▭')

        }
    };
}

let reactangle1 = createRectangle(5,4); // function call


//constructor function -> it is written in Pascal Notation -> first letter of every word is capital -> NumberOfStudents
//constructor function -> property/methods -> initialize/define 

//function creation 

function Rectangle(l,b) {  // Pascal Notation
    this.length=l;  // this -> refers to the current object 
    this.breadth=b;
    this.draw= function(){
        console.log('drawing');
    }
}

//object creation 
let rect=new Rectangle(8,10);  // new -> creates a empty object -> empty object is refered using this keyword

//DYNAMIC NATURE OF OBJECTS -> CAN ADD N DELETE THE NEW PROPERTIES

rect.color='blue';
console.log(rect);

delete rect.color;
console.log(rect);

//FUNCTION IS ALSO AN OBJECT -> it also have methods n properties that we can call

let Rectangle1= new Function (
    'length',
    'breadth',
    `function Rectangle(l,b) {  // Pascal Notation
    this.length=l;  // this -> refers to the current object 
    this.breadth=b;
    this.draw= function(){
        console.log('drawing');
    }
}`
);

let rect1 = new Rectangle1(2,3);
console.log(rect1);


// Primitive n refrence type

// primitive -- it creates a COPY n makes changes in the copy
let a =5;
let b=a;
a++;
console.log(a);
console.log(b);


//reference -- here there is an object which refers to the ADDRESS so both variable points to same address n both make changes in the same value
let c = {
    value : 5

};
let d=c;
c.value++;
console.log(c.value);
console.log(d.value);

// primitives are copied by value n refrence are copied by reference/address


// object cloning --
// iteration (for loop) #1

let src =  {
    a:10,
    b:20,
    c:30,
};

let dest={};

for(let key in src){
    dest[key]=src[key];
}
console.log(dest);
src.a++;
console.log(dest);


//assign #2
let src1 =  {
    a:10,
    b:20,
    c:30,
};

let srcc = {value:40};

let dest1= Object.assign({},src1,srcc);
console.log(dest1);

src1.a++;
console.log(dest1);

//spread operator #3


let src2 =  {
    a:10,
    b:20,
    c:30,
};
let desti = {...src2};
console.log(desti);

