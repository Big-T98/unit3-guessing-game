/* =====================================================
   Guessing Game - Your Unit 3 Project
   =====================================================

   Follow the instructions below. Each step has a hint
   in the comments. Write YOUR code right below each hint.

   Don't forget: first open index.html and add ids to the
   two paragraph elements (result-text and stats-text) so
   your JS can find them!

   HEADS-UP: This project uses a while loop. If you make
   an infinite loop and your browser freezes, just close
   the tab and try again. It happens to everyone!
   ===================================================== */


// =====================================================
// STEP 1: Pick the secret number
// =====================================================
// Hint: Use Math.floor(Math.random() * 100) + 1 to pick
// a random whole number between 1 and 100.
// Store it in a variable called secret. Use const since
// the secret won't change during the game.
// Write your code here:
const secret = Math.floor(Math.random() * 100) + 1;


// =====================================================
// STEP 2: Set up tracking variables
// =====================================================
// Hint: Make a variable for the user's guess. Start it at 0
// (any number that can't be the secret works, since we haven't
// asked yet). Use let since it will change.
let guess = 0;

// Hint: Make a variable to count how many attempts it takes.
// Start it at 0. Use let.
let attempts = 0;


// =====================================================
// STEP 3: The main game loop
// =====================================================
// This is the heart of the game. We keep asking for guesses
// until the user gets it right.
//
// The while loop runs WHILE the guess is NOT equal to the secret.
// As soon as they match, the loop stops.
//
// Replace YOUR_GUESS and YOUR_SECRET with your actual variable names.

while (guess !== secret) {
  guess = Number(prompt("Guess a number between 1 and 100!"));
  attempts++;

  if (isNaN(guess)) {
    console.log("Please enter a valid number.")
    alert("Please enter a valid number.");
    continue;
  }

  if (guess === null) {
    break;
  }

  if (attempts === 10) {
    break;
  }

  if (guess < secret) {
    console.log("Too Low!")
    alert("Too Low!");
  } else if (guess > secret) {
    console.log("Too High!")
    alert("Too High!");
  } else {
   console.log(`You Win! The number was ${secret}`);
   console.log(`It took you ${attempts} tries.`);
  }
}



// Hint: Use prompt() to ask for a guess.
// Don't forget to convert it to a number with Number()!
// Save the result into your guess variable.


// Hint: Add 1 to your attempts counter.


// Hint: Now use if/else if/else to give feedback.
// - If the guess is LESS than the secret, log "Too low!"
// - If the guess is GREATER than the secret, log "Too high!"
// - Otherwise (they match!), log a win message with the
//   number of attempts using a template literal.
//   Example: `You got it in ${attempts} tries!`


// =====================================================
// STEP 4: Show the final result on the page
// =====================================================
// After the loop ends (which only happens when they win),
// update the page to show the result.

// Hint: Use a template literal to update the result paragraph.
// Something like: `You got it! The number was ${secret}.`
document.getElementById("result").textContent = `You got it! The number was ${secret}.`;

// Hint: Update the stats paragraph with the attempt count.
// Something like: `It took you ${attempts} attempts.`
document.getElementById("stats").textContent = `It took you ${attempts} attempts.`;


// =====================================================
// STEP 5: Console logs for checking your work
// =====================================================
// Hint: Log the secret number (helpful for debugging!)


// Hint: Log the final attempts count



// =====================================================
// BONUS CHALLENGES (Pick at least 2 for full credit!)
// =====================================================
// 
// BONUS 1: Limit attempts
// Add a check inside your loop: if attempts reaches 10,
// break out of the loop and reveal the answer.
// (Hint: use the break keyword)
//
//
// BONUS 2: Handle invalid input
// If the user enters something that's not a number (isNaN),
// tell them and use continue to skip to the next guess
// without counting it as an attempt.
// (Hint: isNaN(guess) returns true if it's not a number)
//
//
// BONUS 3: Win styling
// When they win, change the page background to lightgreen.
// (Hint: document.body.style.backgroundColor = "lightgreen")
//
//
// BONUS 4: Hot / Cold feedback
// Use logical operators to give extra hints. For example:
// If the guess is within 5 of the secret, log "You're HOT!"
// If the guess is within 15, log "Getting warmer..."
// Use Math.abs(guess - secret) to get the distance.



// =====================================================
// DONE! Save everything and open index.html in a browser.
// The game will start as soon as the page loads.
//
// Stuck? Check these first:
//   - Did you add ids to your HTML?
//   - Do the ids match in your JS?
//   - Did you remove the /* */ around the while loop?
//   - Is your while condition going to eventually be false?
// =====================================================
