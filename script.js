// Sätt variabel dice till randomNumber(1, 6)

// FUNKTION randomNumber(start, slut)
//     Sätt variabel resultat till slumpat värde mellan start och slut
//     Returnera resultat

// FUNKTION helloWorld()
//     Skriv ut "Hello World"

/*
SET monster = 0
SET throws = 0
WHILE monster < 3
    SET dice1 = random number (1-6)
    SET dice2 = random number (1-6)
    SET sum = dice1 + dice2
    throws = throws + 1 (noobsättet) // throws++ (bra skit) // throws += 1 (proffssättet)
    IF(dice1 === dice2 && monster > 0)
        monster--
    ENDIF
    ELSE IF (sum >= 8)
        monster++
    ENDIF
ENDWHILE
PRINT "Grattis! Du fångade alla monster på X antal kast!"





    // ETT ANNAT SÄTT ATT STRUKTURERA SINA SELEKTIONER

    IF(dice1 === dice2 && monster > 0)
        monster--
    ENDIF
    ELSE
        IF(sum >= 8)
            monster ++
        ENDIF
    ENDELSE

*/

// JS-lösning på monsterspelet
// let monster = 0;
// let throws = 0;
// while (monster < 3) {
//     let dice1 = Math.floor(Math.random() * 6) + 1;
//     let dice2 = Math.floor(Math.random() * 6) + 1;
//     let sum = dice1 + dice2;
//     throws += 1;
//     if (dice1 === dice2 && monster > 0) {
//         monster--;
//     } else if (sum >= 8) {
//         monster++;
//     }
//     console.log(`Kast ${throws}: Tärning 1 = ${dice1}, Tärning 2 = ${dice2}, Summa = ${sum}, Monster = ${monster}`);  
// }
// console.log(`Grattis! Du fångade alla monster på ${throws} antal kast!`);









// Stegen
/*
Sätt variabel kast till 0
Sätt variabel mål till 1
Loopa tills mål är större än 6
    Sätt variabel tärning till slumpat tal mellan 1 och 6
    Räkna upp kast med 1
    Om tärning är lika med mål
        Räkna upp mål med 1
Skriv ut resultat med antalet kast

SET throws = 0
SET goal = 1
WHILE goal < 7
    SET dice = random number(1-6)
    throws++
    IF dice === goal
        goal++
    END
ENDWHILE
PRINT "Grattis du klarade det på X antal kast"
*/

// Fungerande version av stegen
// let throws = 0;
// let rounds = 0;
// while(throws !== 6) {
//     throws = 0;
//     let goal = 1;
//     while (goal < 7) {
//         let dice = Math.floor(Math.random() * 6) + 1;
//         throws++;
//         if (dice === goal) {
//             goal++;
//         }
//     }
//     rounds++;
//     console.log('Runda ' + rounds + ' klarades av på ' + throws + ' kast');
// }
// console.log(throws);
// console.log('Grattis du klarade det på ' + rounds + ' antal rundor');


// Söka efter likheter mellan två ord
/* 
SET firstWord tilldelas INPUT från användare
SET secondWord tilldelas INPUT från användare

IF längden på firstWord !== längden på secondWord
    Avbryt programmet
ENDIF

SET result till returen från countSimilarities(firstWord, secondWord)
PRINT 'Det fanns X antal likadana tecken'

FUNCTION countSimilarities
    FOR varje tecken i firstWord, index räknas med 'i'
        SET varabel matchCount till 0
        IF plats 'i' i firstWord är lika med plats 'i' i secondWord
            Räkna upp variabel matchCount
        ENDIF
    ENDFOR
    RETURN matchCount
ENDFUNCTION

*/

let firstWord = 'hejsan';
let secondWord = 'nejsan';

if (firstWord.length !== secondWord.length) {
    console.log('Orden måste vara lika långa!');
} else {
    let result = countSimilarities(firstWord, secondWord);
    console.log('Det fanns ' + result + ' antal likadana tecken');
}
function countSimilarities(firstWord, secondWord) {
    let matchCount = 0;
    for (let i = 0; i < firstWord.length; i++) {
        if (firstWord[i] === secondWord[i]) {
            matchCount++;
        }
    }
    return matchCount;
}
