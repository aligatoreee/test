
const safeh = document.getElementById('t1')
safeh.value = ''

function nmysh(input) {
    safeh.value += input;

}

function clearr() {
    safeh.value = "";
    console.log('ok')
}

function hesab() {
    safeh.value = eval(safeh.value)
}
