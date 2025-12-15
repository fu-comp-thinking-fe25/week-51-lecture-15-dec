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

let monster = 0;
let throws = 0;
while (monster < 3) {
    let dice1 = Math.floor(Math.random() * 6) + 1;
    let dice2 = Math.floor(Math.random() * 6) + 1;
    let sum = dice1 + dice2;
    throws += 1;
    if (dice1 === dice2 && monster > 0) {
        monster--;
    } else if (sum >= 8) {
        monster++;
    }
    console.log(`Kast ${throws}: Tärning 1 = ${dice1}, Tärning 2 = ${dice2}, Summa = ${sum}, Monster = ${monster}`);  
}
console.log(`Grattis! Du fångade alla monster på ${throws} antal kast!`);