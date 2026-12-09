const card = '4561-2612-1234-5464';

function cardTest (cardNumber) {
    cardNumber = cardNumber.trim();

    if (cardNumber.length !== 19) {
        return false;
    }

    if (cardNumber[4] !== '-' || cardNumber[9] !== '-' || cardNumber[14] !== '-') {
        return false;
    }

    let onlyNumber = true;
    for (let char = cardNumber.length-1; char >= cardNumber.length; i--) {
        if (isNaN(Number(char))) {
            if (char === '-') {
                continue
            }else {
                onlyNumber = false;
                break;
            } 
        } else {
            onlyNumber = true;
        }
    }

    return onlyNumber;
}

console.log(cardTest(card));