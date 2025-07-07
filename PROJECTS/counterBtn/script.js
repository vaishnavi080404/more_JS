const countValue =document.querySelector('#counter'); //refering the html attribute (value nikal li jo counter me padi h) #- coz 'id' is used to select an element 

const increment =() =>{
    let value =parseInt(countValue.innerText);//get the value from UI , coz of innerText it will be in string from thus parseInt is used to convert it in INT 
    value=value+1;//increment it(update)
    countValue.innerText=value;//set the value back to UI 

};

const decrement=() =>{
    let value=parseInt(countValue.innerText);
    value=value-1;
    countValue.innerText=value;

};