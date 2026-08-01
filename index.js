let lengthEl = document.getElementById("length-el");
let VolumeEl = document.getElementById("volume-el")
let massEl = document.getElementById("mass-el")
let inputEl = document.getElementById("input-el")
let convertBtn = document.getElementById("convert-btn")

let value;
convertBtn.addEventListener('click', function () {
    value = Number(inputEl.value);
    if (value) {
        inputEl.value=""
        length(value);
        liters(value)
        mass(value)
    }

})



function length(value) {
    let feet = value * 3.28084
    let fixedFeet = feet.toFixed(3);
    let meters = value / 3.28084;
    let fixedMeters = meters.toFixed(3);
    lengthEl.innerText = `${value} meters = ${fixedFeet} feet | ${value} feet = ${fixedMeters} meters`;
}

function liters(value) {
    let gallons = value * 0.264172;
    let fixedGallons = gallons.toFixed(3)
    let litersValue = value / 0.264172;
    let littersFixed = litersValue.toFixed(3)
    VolumeEl.innerText = `${value} liters = ${fixedGallons} | ${value} gallons = ${littersFixed} liters `
}

function mass(value) {
    let pounds = value * 2.20462;
    let poundsFixed = pounds.toFixed(3)
    let kilograms = value / 2.20462;
    let kilogramsFixed = kilograms.toFixed(3)
    massEl.innerText = `${value} kilos = ${poundsFixed} pounds | ${value} pounds = ${kilogramsFixed} kilos`
}




