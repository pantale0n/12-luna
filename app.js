const card = '4561-2612-1234-5464';

function cardTest (cardNumber) {
    cardNumber = cardNumber.trim();
    let numCard = cardNumber.replaceAll('-', '');
    let onlyNumber = true;

    for (const char of numCard) {
        if (isNaN(Number(char))) {
                onlyNumber = false;
                break;
            } 
        } 
         return onlyNumber;
    }

console.log(cardTest(card));