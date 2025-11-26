/*-------------------------------- Constants --------------------------------*/
const displayElement = document.querySelector('.display');
const numberElements = document.querySelector('.number');
const buttonElements = document.querySelectorAll('.button');
const oporatorElelemts = document.querySelector('.operator');
const equalElelmts = document.querySelector('.equal');
/*-------------------------------- Variables --------------------------------*/
let num1 = '';
let num2 = '';
let operator = '';
let result = '';
/*----------------------------- Event Listeners -----------------------------*/

buttonElements.forEach(button => {
    button.addEventListener('click', () => {
        console.log(button.textContent)

        if (button.classList.contains('number')) {

            if (operator === '') {
                num1 = num1 + button.textContent;
                displayElement.textContent = num1
            }
            else {
                num2 = num2 = button.textContent;
                displayElement.textContent = num2;
            }
        }

        if (button.classList.contains('operator')) {
            operator = button.textContent;
            displayElement.textContent = operator;
        }

        if (button.classList.contains('equals')) {
            if (operator === '+') {
                result = Number(num1) + Number(num2);
            }
            else if (operator === '-') {
                result = Number(num1) - Number(num2);
            }
            else if (operator === '*') {
                result = Number(num1) * Number(num2);
            }
            else if (operator === '/') {
                result = Number(num1) / Number(num2);
            }

            displayElement.textContent = result;
            num1 = '';
            num2 = '';
            operator = '';
        }


        if (button.textContent === 'C') {
            num1 = '';
            num2 = '';
            operator = '';
            displayElement.textContent = '0';
        }

    })
})





/*-------------------------------- Functions --------------------------------*/
