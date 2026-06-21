//Live Character Counter

const characters = document.querySelector('#text')
const counter = document.querySelector("#counter")


characters.addEventListener( 'input', () =>{
       counter.innerText = characters.value.length
})