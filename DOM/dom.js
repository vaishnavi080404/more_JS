console.log(document.addEventListener('click', function(){
    console.log("clicked");
} ))

//removeEventListener

// event object -- when an event occurs, the addEventListener function has an event object which is passed as an argumrnt to the function which is aclled when event occurs, this event object has information about the event that has occured



document.addEventListener('click',function(e) {
    console.log(e);
});

let  links = document.querySelectorAll('a');
let thirdLink=links[2];
thirdLink.addEventListener('click',function(e){
    e.preventDefault();
    console.log("doneee!");

});


// let myDiv = document.createElement('div');

// for (i=1; i<=100; i++){
//     let newElement = document.createElement('p');
//     newElement.textContent="Para"+i;

//     newElement.addEventListener('click', function(e){
//         console.log('clicked para');

//     });
//     myDiv.appendChild(newElement);

// }
// document.body.appendChild(myDiv);

//or

// let myDiv = document.createElement('div');

// function paraStatus(e){
//     console.log('clicked para');
// }

// for (i=1; i<=100; i++){
//     let newElement = document.createElement('p');
//     newElement.textContent="Para"+i;

//     newElement.addEventListener('click',paraStatus );

    
//     myDiv.appendChild(newElement);

// }
// document.body.appendChild(myDiv);

//or
// let myDiv = document.createElement('div');

// function paraStatus(e){
//     console.log('clicked para');
// }
// myDiv.addEventListener('click',paraStatus ); but thru this we lost thr individuality of each para,whenever we click on this div the count increases, thus will use event property to get target element

// for (i=1; i<=100; i++){
//     let newElement = document.createElement('p');
//     newElement.textContent="Para"+i;

//     newElement.addEventListener('click',paraStatus );

    
//     myDiv.appendChild(newElement);

// }
// document.body.appendChild(myDiv);

//or

// let myDiv = document.createElement('div');

// function paraStatus(e){
//     console.log('clicked para' + e.target.textContent ); //e.target gives the element on which the event is triggered
// }
// myDiv.addEventListener('click',paraStatus ); 
// for (i=1; i<=100; i++){
//     let newElement = document.createElement('p');
//     newElement.textContent="Para"+i;

//     newElement.addEventListener('click',paraStatus );

    
//     myDiv.appendChild(newElement);

// }
// document.body.appendChild(myDiv);

// let element = document.querySelector('#wrapper');
// element.addEventListener('click',function(e) {
    
//     console.log('span pr click kia h'+e.target.textContent);
// }
// )
 //OR 

let element = document.querySelector('#wrapper');
element.addEventListener('click',function(e) {
    if (e.target.nodeName === 'SPAN'){
        console.log('span pr click kia h'+e.target.textContent);
    }
    
}
)

const t1 = performance.now();
for (i=1; i<=100; i++){
    let newElement = document.createElement('p');
    newElement.textContent="Para"+i;

    document.body.appendChild(newElement);
}
const t2 = performance.now();
console.log("this took" + (t2-t1) +"ms");

//optimising bit
const t3 = performance.now();
let Div = document.createElement('div');
for (i=1; i<=100; i++){
    let element = document.createElement('p');
    element.textContent="Para"+i;
    Div.appendChild(element);
}
document.body.appendChild(Div);
const t4 =performance.now();
console.log("this took" + (t3-t4) +"ms");

let fragment = document.createDocumentFragment();
for(let i=1; i<=100;i++) {
    let element = document.createElement('p');
    element.textContent="Para"+i;

    fragment.appendChild(element);
}

document.body.appendChild(fragment); //1 reflow& repaint 


//call stack


function a () {
    console.log("hi");

    b();
}

function b () {
    console.log("hello");

}

a();

// sync , async

setTimeout(function(){  //async code
    console.log("3rd");
},3000)

function sync(){
    console.log("1st");
}
sync();

console.log("2nd");

//promise -- it is an object that may produce a single value some time in future, either a resolved value or a reason that it's not resolved

let meraPromise = new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log('I m in promise');
    },5000)
    resolve(44);

});

let meraPromise1 = new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log('I m in promise1');
    },3000)
    reject(88);
    //reject(new Error('im in error))

});

console.log('kjhghj');


meraPromise.then((value) => {console.log(value)},(error)=> {console.log("Recieved ab error!")}); // then --> after fullfiling the promise do u what to do anything if yes so write it in "then"
// meraPromise1.catch((error)=> {console.log("Recieved ab error!")});



let wadaa = new Promise(function(resolve,reject){
    setTimeout(()=>{
    console.log("settimeout1 started");
},2000);
resolve(true);
})

let output = wadaa.then(()=>{
    let wadaa2 = new Promise(function(resolve,reject){
        setTimeout(()=>{
            console.log("settimeout2 started")
        },3000);
        resolve("wadaa2 resloved");
    })
    return wadaa2;
})

output.then((value)=> console.log(value));



async function utility() { // async function always returns a promise 

    let delhiMausam = new Promise((resolve,reject)=> {
        setTimeout(()=> {
            resolve("Delhi me bhot garmi h");

        },5000);
    });
    let hydMausam = new Promise((resolve,reject)=> {
        setTimeout(()=> {
            resolve("Hyderabad is cool");

        },6000);
    });

    let dM = await delhiMausam; //await is used to wait for the promise to resolve until the previous promise is resloved , without await the promises are running parallely 
    let hM = await hydMausam;

    return[dM ,hM];


}

utility();