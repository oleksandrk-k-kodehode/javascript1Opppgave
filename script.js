/******************************************************************************
OPPGAVE 1

Din første oppgave er å koble denne JavaScript-filen til index.html-filen
ved å bruke en av metodene vi viste i første forelesning.

<-- Finn index.html-filen i filutforskeren og koble den til denne filen,
javascript.js
******************************************************************************/

// Løs denne oppgaven i index.html

/******************************************************************************
OPPGAVE 2

I forrige undervisning lærte vi hvordan man lager variabler som kan holde ulike
typer verdier. Lag noen variabler med følgende datatyper:
- String (tekst)
- Number (tall)
- Boolean (sann/usann)
- Array (liste)

Du kan velge hva innholdet i variablene skal være. Prøv å bruke både let og 
const når du definerer variablene.
******************************************************************************/

let txt = "text";
var integer = 2;
const bool = true;
let arr = [txt, integer, bool];
console.log(arr);

/******************************************************************************
OPPGAVE 3

Prøv ut noen av operatorene vi så på i forrige forelesning:
- Matematiske operatorer: +, -, /, *
- Forkortede operatorer: ++, --, +=, -=

Skriv noen eksempler der du tester disse operatorene.
******************************************************************************/

let playVar = Math.round(Math.random() * 10);

console.log(`default: ${playVar}, -->\n --: ${--playVar}, -->\n ++: ${++playVar}, -->\n 
    +=3: ${(playVar += 3)}, -->\n -=4: ${(playVar -= 4)}, -->\n +10: ${playVar + 10}, -->\n 
    -5: ${playVar - 5}, -->\n /0: ${playVar / 0}, -->\n *3: ${playVar * 3},\n`);

/******************************************************************************
OPPGAVE 4

Skriv en IF/ELSE-betingelse som sjekker følgende:
1. At userName ikke er tom ("").
2. At userAge er 18 eller eldre.
3. At userIsBlocked er false.

(TIPS: Bruk && (logisk OG) for å sjekke alle tre betingelsene i én IF-setning.)

- Hvis alle disse betingelsene er oppfylt, skal du sette variabelen
userIsLoggedIn til true og goToPage til "/home". Deretter skriver du ut en 
velkomstmelding med console.log.

- Hvis noen av betingelsene IKKE er oppfylt, skal du skrive ut en feilmelding
med console.log.

Prøv å endre verdiene på variablene for å sikre at IF/ELSE-setningen din 
håndterer alle tilfeller korrekt.
******************************************************************************/

let userName = "abobba";
let userAge = 18;
let userIsLoggedIn = false;
let userIsBlocked = false;
let goToPage = "";

if (userName && userAge >= 18 && !userIsBlocked) {
    userIsLoggedIn = true;
    goToPage = "uploading --> /home";
    console.log(goToPage);
} else if (userIsBlocked) {
    console.log("Get the f*ck out of here!");
} else if (userAge < 18) {
    userIsBlocked = true;
    console.log("Grow up.");
}
// else {} - i don't use else!

/******************************************************************************
OPPGAVE 5

Lag en variabel kalt userTitle og sett innholdet til å være:
- "Mr." hvis userMale er true, eller
- "Mrs." hvis userMale er false.

Bruk en ternary conditional for dette:

const variabel = betingelse ? "hvis sann" : "hvis usann";

Prøv å endre userMale til både true og false og bruk console.log for å sjekke
at betingelsen din fungerer som den skal.
******************************************************************************/

const userMale = false;
const hasRing = true;
const young = true;

let userTitle = userMale
    ? console.log("Mr.")
    : young
      ? console.log("Miss")
      : hasRing
        ? console.log("Mrs.")
        : console.log("Who are you?"); // And that's all?)))
