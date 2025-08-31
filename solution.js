import promp from "./prompt.js";
import data from "./data.js";


const word = data[Math.floor(Math.random() * data.length)];
let attempts = 5; 

async function runGame () {
    if (attempts <= 0) {
        console.log(`💀 Game Over! The correct word was: ${word.word.toUpperCase()}`);
        return;
    }

    const answer = await promp(`${word.question} (Attempts left: ${attempts}) `);

    if (answer.toLowerCase() === word.word) {
        console.log("🎉 MAYYY TAMA KA, Congratulations! ");
        return;
    } else {
        attempts--;

        if (attempts === 1) {
            console.log("❌ MALIII PO GIHAPON, DARA OH HINT!");
            console.log(`💡 Hint: ${word.hint}`);
        } else if (attempts > 0) {
            console.log("❌ MALII PO ALEE! Try again.");
        }
    }

    return runGame();
}

runGame();
