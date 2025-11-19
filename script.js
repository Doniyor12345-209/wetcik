let vvodcisel =prompt('Введите несколько чисел через запятую!')

let doppermennaya = vvodcisel.split(',')

let numbers= []

for(let i=0; i < doppermennaya.length; i++){
    numbers[i] = Number(doppermennaya[i])
}


let chetniye =""
let nechetniye =""

for(let i=0; i<numbers.length; i++){
    let cifra = numbers[i].toString().slice(-1)

    if (cifra === '0' || cifra==='2' || cifra=== '4' || cifra === '6'|| cifra === '8' ||cifra === '10' || cifra === '12' ) {
        
        chetniye += numbers[i]+","
    }else{
        nechetniye += numbers[i] + ","
    }
}

console.log(chetniye);
console.log(nechetniye);
alert(`Четные числа: ${chetniye}`)
alert(`НеЧетные числа: ${nechetniye}`)  