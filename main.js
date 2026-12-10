

 let array_1 = [
  ['un', 'per', 'incatenarli.'],
  ['Anello', 'trovarli,'],
  ['ghermirli', 'e'],
  ['gondor', 'mark'],
];

let array_2 = [
  [['trovarli,']],
  ['tu,', 'sciocchi'],
  ['tu,', 'sciocchi', ['padron', 'Sauron']],
  ['nel', ['fuggite', 'gandalf']],
  [['domarli,', 'passare'], 'buio']
];



console.log(
    array_1[0][0],
    array_1[1][0],
    array_1[0][1],
    array_2[4][0][0],
    array_1[0][0],
    array_1[1][0],
    array_1[0][1],
    array_1[1][1],
    array_1[0][0],
    array_1[1][0],
    array_1[0][1],
    array_1[2][0],
     array_1[2][1],
     array_2[3][0],
     array_2[4][1],
     array_1[0][2]


);
 

































/* function isPalindromo(letter) {
    letter = letter .replace(/\W/g, "");
    let kolbe = letter .split ('').reverse().join('')

    if (letter == kolbe){
        return true
    } else{
        return false
    }
    
}



console.log(isPalindromo('kayak'));
 */











/* function kolbe(n) {
    n = prompt(`inserisci il numero`)
    if (n < 9) {
        return`1 cifra`
        
    } else if (n<100){
        return`2 cifre`
    } else if ( n < 1000){
        return `3 cifre`
    } else if ( n < 20000){
        return `4 cifre`
    } else {
        return`numero troppo grande`
    }
    
}

n = 20;

console.log(kolbe(n));

 */









/* function kolbe(n) {
    for (let i = 0; i <= n; i++) {
        if (i % 15 == 0 ) {
            console.log(`fizzbuzz`);
            
            
        } else if( i % 5 == 0){
            console.log(`fitbuz`);
            
        } else if(i % 3 == 0){
            console.log(`fiamma`);
            
        } else{
            console.log(i);
            
        }
            
        
        
        
    
    
}

}

kolbe(200)

 */










/* function playGame(tiri) {
    let player1 =0;
    let player2 =0;

    for (let i = 0; i < tiri; i++) {
        let player1Roll = Math.floor(Math.random() *6) + 1;

         let player2Roll = Math.floor(Math.random() *6) + 1;

         player1 =player1 + player1Roll;
         player2 = player2 + player2Roll
        
    }

    if (player1 > player2) {
        return `player1 ha vinto con un punteggio pari a ${player1}`
        
    }else if (player2 > player1) {

          return `player2 ha vinto con un punteggio pari a ${player2}`


        
    }else{
        return `pareggio con un punteggio con un punteggio ${player1}`
    }
    
}




let tiri = Number(prompt(`quanti tiri devono effetuare i giocatori`))

let result = playGame(tiri);

console.log(result); */








































/* let scelta;


do{
    scelta = Number( prompt(`inserisci il numero corrispondente alla bevanda desiderata: 1 - acqua, 2 - coca cola , 3 - aranciata`));

    switch (scelta) {
        case 1:
            console.log(`è stata selezionata l'acqua`);
            break;

        case 2:
            console.log(`è stata selezionata coca cola`);
            break; 
            
            
        case 3:
            console.log(`è stata selezionata l'aranciata`);
            break;    
    
        default:
            console.log(`la scelta inserita non è valida, riprova`);
            
            break;
    }
}while (scelta < 1 || scelta > 3) */

































/*  let num = Number(prompt(`inserisci il tuo numero per ottenere la tabellina `))

 let accoumulator = 0;
 let counter = 0;



 for (let i = 1 ; i <= num; i++) {
    if (i % 2 == 0) {
        console.log(i);
        
        
    } else{
        accoumulator = accoumulator + i;
        counter ++
    }
    
    
 }


 console.log(`accoumulator = ${accoumulator}`);
  console.log(`counter = ${counter}`);
   console.log(`risultato = ${accoumulator / counter} `); */
 


/* 
if (temperatura <= -10) {

    console.log(`copriti, perche fa mplto freddo`);
    
    
}else if (temperatura <= 0) {

    console.log(`oggi non fa freddo`);
    
    
} else if (temperatura < 20) {

    console.log(`non ci sono piu le mezze stagioni`);
    
    
} else if (temperatura < 30) {

    console.log(`mi dia qualcosa da bere`);
    
    
} else {

    console.log(`lu sole lu mare lu ientu`);
    
    
}  */ 



   /*  let description;


    switch (true) {
        case temperatura <= -10:
            description = `copriti, fa molto freddo`
             break;


        case temperatura <= 0:
            description = `oggi non fa molto freddo`
            break;

        case temperatura < 20:
            description = `non ci stanno le mezze stagione`
            break;

        case temperatura < 30:
            description = `mi dia da bere`
            break;


        
    
    
    
        default:
              description = `lu mare , lu sole, lu ientu`


        
    }


    console.log(description); */
    


