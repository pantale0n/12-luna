const card = '4561-2612-1234-5467';

function cardTest (cardNumber) {
    cardNumber = cardNumber.trim();
    let numCard = cardNumber.replaceAll('-', '');
    let onlyNumber = true;
    let i = 1;
    let res = 0;
    let result =0;

    for (const char of numCard) {
        if (isNaN(Number(char))) {
                onlyNumber = false;
                break;
            } else {
                if (i % 2 !== 0) {
                    res = char * 2;
                    if (res > 9) {
                        res = res - 9;
                        result += res;
                    } else {
                        result += res;
                    }
                } else {
                    result += Number(char);
                }
        }
            i++;
    } 
    if (result % 10 > 0) {
      return onlyNumber = false;
    } else {
      return onlyNumber = true;
    }
}

console.log(cardTest(card));
