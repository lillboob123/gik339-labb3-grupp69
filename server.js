/** Labb 3 - Startkod **/

/* ********************************************************* */
/* *** Uppsättning av variabler och hjälpfunktioner. *** */

/* Läs, men förändra inte nedanstående funktioner.
 * Uppgifter kan bero på dem och du behöver veta vad uppgifterna refererar till.
 * Ändra inget i koden förrän du ser texten "Uppsättning färdig" i kommentarerna.
 */

const PORT = process.env.PORT || 3000;

// Hjälpare för id-generering (använd den i Uppgift 3)
function nextId() {
  const n = tasks.length + 1;
  return String(n).padStart(3, '0');
}

//Fördefinierad array som simulerar lagring av uppgifter
const tasks = []; // ändra inte namnet på denna variabel

/* *** Uppsättning färdig *** */

/* ********************************************************* */
/* *** Labb 3 start *** */

/* **  Uppgift 0:
 * I terminalen, kör npm install för att installera allt som krävs för att utföra och testa labben.
 ** */

/* ** Uppgift 1:
 * Importera express-modulen, skapa och starta servern.
 * Servern ska köras på porten lagrad i den *befintliga* variabeln PORT
 * Konfigurera servern så att den kan ta emot data i JSON-format.
 * Skriv din kod här nedanför: ** */

// Importera expressmodulen
const express = require ("express");

//Skapa och starta server appen
const app = express ();

//För att servern ska förstå json data
app.use(express.json());

//Starta servern
app.listen(PORT, ()=> {
  console.log (`Servern körs på port ${PORT}`);
});

/* ** Uppgift 2:
 * Skapa endpointen GET /tasks.
 * Svaret ska bestå av hela tasks-arrayen, dvs. *alla* tasks.
 *
 * Skriv din kod här nedanför: ** */
//Skapar endpointen GET /tasks
app.get("/tasks", (req,res) =>{
    res.status(200).json(tasks);
});


/* ** Uppgift 3:
 * Skapa endpointen POST /tasks. Den ska simulera att en ny uppgift (task) skapas,
 * genom att lägga till den i tasks-arrayen.
 * En task ska ha:
 *  - id: unikt, genereras med hjälpfunktionen nextId()
 *  - title: skickas av användaren, obligatorisk
 *  - dueDate: skickas av användaren
 *  - done: om uppgiften är klar eller inte (en nyskapad uppgift är inte klar)
 * Om indata är ofullständig (t.ex. title saknas) ska servern svara med en lämplig felkod.
 * Annars ska servern svara med den skapade uppgiften och en statuskod som visar att något har skapats.
 *
 * Skriv din kod här nedanför: ** */





// Vi berättar för servern app att den hela tiden ska lyssna efter ett POSTanrop. 
//Den väntar hela tiden på att en användare ska skriva in en TASK 
//const {title, dueDate } = req.body; - skickar med det användaren angivit som titel och datum
app.post("/tasks", (req, res) => {
  const {title, dueDate } = req.body; 


  //OM titeln inte finns! Avbryts hela funktionen direkt, skickar
  // statuskod 422 och skriver ut ett felmeddelande. 
  if (!title) {
    return res.status(422). json({ error: `Titel (title) är obligatoriskt. `}); 

  }

  //Om en titel finns med - en ny variabel "newTask" skapas som ett objekt
  //Den nya uppgiften byggs ihoop och får ett eget ID med alla egenskaper användaren skrivit in
  const newTask = {

    id: nextId(), 
    title: title, 
    dueDate: dueDate || null,
    done: false 
  };

  //Tasks.push lägger den nyskapade task längst bak i vår array som skapades i början av denna kod
  //Sista raden skickar tillbaka en status på 201 - ny resurs har skapats
  tasks.push(newTask); 
  res.status(201). json(newTask); 

  }); 
  



/* ** Uppgift 4: 
 * Skapa en GET-endpoint för att hämta *en* task.
 * Id för önskad task ska tas emot som en url-parameter.
 * Servern ska svara med den task som hittas, eller med en lämplig felkod om ingen task med det id:t finns.
 *
 * Skriv din kod här nedanför: ** */
//skapar en GET-endpoint för att hämta en täsk med hjälp av id
app.get("/tasks/:id", (req, res) => {
    // kollar i listan efter tasken som användaren söker efter
    const task = tasks.find(task => task.id === req.params.id);
    // Kontrollerar så att tasken finns
    if (!task) {
      return res.status(404).json({
        error: "Task hittades inte."
      })
    }

    res.status(200).json(task);
    
  });
