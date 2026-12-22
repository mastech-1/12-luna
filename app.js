const numberCard = '4561-2612-1234-5464';

function luna(card) {
    const number = card.replaceAll('-', '').split('');
    const oddMassNumber = [];
    const evenMassNumber = [];
    number.forEach((element, index) => {
        if ((index + 1) % 2 === 0) {
            evenMassNumber.push(element);
        } else {
            oddMassNumber.push(element);
        }
    });
    const oddMassNumberL = oddMassNumber.map(element => {
        if (element * 2 > 9) {
           return element * 2 - 9;
        } else {
           return element * 2;
        }
    });
    let sum = 0;
    oddMassNumberL.forEach(element => sum += Number(element));
    evenMassNumber.forEach(element => sum += Number(element));
    if ((sum % 10) === 0) {
        return true;
    }
    return false;
}

console.log(luna(numberCard));