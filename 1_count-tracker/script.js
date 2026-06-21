// create function to increase-decrease-reset values

let countElement = document.querySelector('#count');
let counter = 0;

// increase
let btnIncrease = document.querySelector('.btnIncrease')
 const increase = ()=>{
    counter++;
    countElement.innerText = counter;
}
btnIncrease.addEventListener('click', increase)
//Note💡 we can't use increase() here because it'll run the function during the execution and when we try to trigger it by clicking the button, nothing will appear cuz fn. already ran(output: 1 appears)

//decrease
let  btnDecrease = document.querySelector('.btnDecrease')
const decrease = () =>{
    counter--;
    countElement.innerText = counter;
}
btnDecrease.addEventListener('click', decrease)

//reset
let btnReset = document.querySelector('.btnReset')
const reset = () =>{
    counter = 0;
    countElement.innerText = counter;
}
btnReset.addEventListener('click', reset)
