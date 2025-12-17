const form = document.querySelector('.send')
const inputEmail = document.querySelector('.inputemail')
const span = document.querySelector('span')
const modalOverlay = document.querySelector('.modal-overlay')
const closeModalBtn = document.querySelector('.close-modal')
console.log(inputEmail)

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function validateEmail() {

    const emailValue = inputEmail.value.trim()

    if (!emailRegex.test(emailValue)) {
        span.style.display = 'flex'
        inputEmail.style.outline = '1px solid red'
    }
    else {
        span.style.display = 'none'
        inputEmail.style.outline = 'none'
        modalOverlay.style.display = 'flex';
        inputEmail.value = '';
    }
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
        modalOverlay.style.display = 'none';
    });
}

window.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
        modalOverlay.style.display = 'none';
    }
})

form.addEventListener('submit', (event) => {
    event.preventDefault()
    validateEmail()
})
