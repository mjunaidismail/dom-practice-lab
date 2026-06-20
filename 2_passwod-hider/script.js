//show/hide password


const checkBtn = document.querySelector('#btn')
const passCheck = document.querySelector('#password')
const password = () => {
    if (passCheck.type === 'password') {
        passCheck.type = 'text'
        checkBtn.innerText = 'Hide'
    }
    else {
        passCheck.type = 'password'
        checkBtn.innerText = 'Show'

    }

}

checkBtn.addEventListener('click', password)