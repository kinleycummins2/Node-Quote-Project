const axios = require("axios");

// Array of backup quotes
const backupQuotes = [
    { q: "The only way to do great work is to love what you do.", a: "Steve Jobs" },
    { q: "You miss 100% of the shots you don't take.", a: "Wayne Gretzky" },
    { q: "Do what you can, with what you have, where you are.", a: "Theodore Roosevelt" },
    { q: "Everything you've ever wanted is sitting on the other side of fear.", a: "George Addair" },
    { q: "Do the best you can until you know better. Then when you know better, do better.", a: "Maya Angelou" },
];

// Function for randomly selecting a quote from the array 
function getBackupQuote() {
    const randomBackup = Math.floor(Math.random() * backupQuotes.length);
    return backupQuotes[randomBackup]
}

// Function for getting a random quote from the API
function getQuote() {
    axios.get("https://zenquotes.io/api/random")
        .then(response => {
            //Getting response data from the API and assigning to variables
            const quote = response.data[0].q;
            const author = response.data[0].a;

            // Found out that ZenQuotes returns a 200 response if the error is not HTTP or network errors
            // Meaning my catch block was not triggering when testing my backup quote function
            // I added this if statement so it would manually trigger my catch block
            if (author.toLowerCase() === "zenquotes.io"){
                throw new Error("Invalid API response");
            }

            // Displaying the quote to the console
            console.log(`
*****************************************************************************************************************************
Here's a motivational quote for you:
\n💫 "${quote}" 💫\n\t\t- ${author}
*****************************************************************************************************************************`)
        })
        .catch(() => {
            console.error("Could not fetch a quote. Try again later.");

            // Getting a random back up quote from the array
            const backup = getBackupQuote();
            console.log(`
*****************************************************************************************************************************             
\nHere's a random backup motivational quote:
💫 "${backup.q}" 💫\n\t\t- ${backup.a}
*****************************************************************************************************************************`);
        })
}

getQuote()
