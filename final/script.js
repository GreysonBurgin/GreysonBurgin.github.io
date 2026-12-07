// : format the phone number while it is typed

const phoneInput = document.querySelector("#phone-number");

function formatPhone(text) {
  // keep only the digits, and no more than 10 of them
  let digits = "";

  for (const character of text) {
    if (character >= "0" && character <= "9" && digits.length < 10) {
      digits = digits + character;
    }
  }
  if (digits.length > 6) {
    return "(" + digits.slice(0, 3) + ") " + digits.slice(3, 6) + "-" + digits.slice(6);
  }
  if (digits.length > 3) {
    return "(" + digits.slice(0, 3) + ") " + digits.slice(3);
  }

  if (digits.length > 0) {
    return "(" + digits;
  }

  return "";
}
phoneInput.addEventListener("input", function () {
  phoneInput.value = formatPhone(phoneInput.value);
});

// save the number and show it on the Saved screen
//looked this up 

const saveButton = document.querySelector("#save-number");
const phoneMessage = document.querySelector("#phone-message");
const savedDisplay = document.querySelector("#saved-number");

let savedNumber = "";

saveButton.addEventListener("click", function () {
  if (phoneInput.value.length < 14) {
    phoneMessage.textContent = "Please enter all 10 digits.";
  } else {
    phoneMessage.textContent = "";
    savedNumber = phoneInput.value;
    savedDisplay.textContent = savedNumber;
    location.hash = "#saved";
    setTimeout(showGlitch, 3000);
  }
});

// after a few seconds, break the saved number apart on the Glitch screen

const scatteredPieces = document.querySelectorAll(".scattered");

function showGlitch() {
  scatteredPieces[0].textContent = savedNumber.slice(0, 5);
  scatteredPieces[1].textContent = savedNumber.slice(6, 9);
  scatteredPieces[2].textContent = savedNumber.slice(10, 11);
  scatteredPieces[3].textContent = savedNumber.slice(11, 12);
  scatteredPieces[4].textContent = savedNumber.slice(12, 13);
  scatteredPieces[5].textContent = savedNumber.slice(13, 14);
  location.hash = "#glitch";
}

// Reverse Wordle: the computer guesses the last 7 digits, the user grades each row

const startButton = document.querySelector("#start-recovery");
const submitButton = document.querySelector("#submit-grade");
const areaCodeDisplay = document.querySelector("#recovery-area-code");
const attemptDisplay = document.querySelector("#attempt-number");
const rows = document.querySelectorAll(".recovery-row");
const tiles = document.querySelectorAll(".tile");

let answer = "";         // the real 7 digits, like "5550142"
let currentRow = 0;      // which row is being graded (0 to 6)
let greenDigits = [];    // green: this digit stays in this spot
let yellowDigits = [];   // yellow: digits that can't go in this spot again
let grayDigits = "";     // gray: digits that are never used again
let mustUseDigits = "";  // yellow in the last row: these must be guessed again

function randomDigit() {
  return String(Math.floor(Math.random() * 10));
}

function makeGuess() {
  let guess = ["", "", "", "", "", "", ""];

  // 1. greens stay in their spot
  for (let i = 0; i < 7; i++) {
    guess[i] = greenDigits[i];
  }

  // 2. every yellow goes back in, in the first open spot where it hasn't been yellow
  for (const digit of mustUseDigits) {
    let placed = false;

    for (let i = 0; i < 7; i++) {
      if (placed === false && guess[i] === "" && !yellowDigits[i].includes(digit)) {
        guess[i] = digit;
        placed = true;
      }
    }
  }

  // 3. fill the open spots with random digits
  for (let i = 0; i < 7; i++) {
    if (guess[i] === "") {
      let digit = randomDigit();
      let tries = 0;

      // pick again if gray, or if it was yellow in this spot
      // (tries stops it from looping forever if the grading makes no sense)
      while ((grayDigits.includes(digit) || yellowDigits[i].includes(digit)) && tries < 50) {
        digit = randomDigit();
        tries = tries + 1;
      }
      guess[i] = digit;
    }
  }
  return guess;
}

function showGuess() {
  let guess = makeGuess();

  // the last row always gets it right
  if (currentRow === 6) {
    guess = answer;
  }

  const rowTiles = rows[currentRow].querySelectorAll(".tile");
  for (let i = 0; i < 7; i++) {
    rowTiles[i].textContent = guess[i];
    rowTiles[i].classList.add("gray");
  }
  rows[currentRow].classList.add("active");

  // always a wrong, random attempt number (100 to 999)
  attemptDisplay.textContent = "Attempt " + (Math.floor(Math.random() * 900) + 100);
}

function startRecovery() {
  answer = savedNumber.slice(6, 9) + savedNumber.slice(10, 14);
  areaCodeDisplay.textContent = savedNumber.slice(0, 5);
  currentRow = 0;
  greenDigits = ["", "", "", "", "", "", ""];
  yellowDigits = ["", "", "", "", "", "", ""];
  grayDigits = "";
  mustUseDigits = "";

  // clear the board
  for (const tile of tiles) {
    tile.textContent = "–";
    tile.classList.remove("gray", "yellow", "green");
  }
  for (const row of rows) {
    row.classList.remove("active");
  }

  showGuess();
  location.hash = "#recovery";
}

startButton.addEventListener("click", startRecovery);

// tapping a tile in the active row changes its grade: gray → yellow → green → gray

for (const tile of tiles) {
  tile.addEventListener("click", function () {
    if (!tile.parentElement.classList.contains("active")) {
      return;
    }

    if (tile.classList.contains("gray")) {
      tile.classList.remove("gray");
      tile.classList.add("yellow");
    } else if (tile.classList.contains("yellow")) {
      tile.classList.remove("yellow");
      tile.classList.add("green");
    } else if (tile.classList.contains("green")) {
      tile.classList.remove("green");
      tile.classList.add("gray");
    }
  });
}

// submitting reads the grades, remembers them, and makes the next guess

const confirmNumber = document.querySelector("#confirm-number");

submitButton.addEventListener("click", function () {
  const rowTiles = rows[currentRow].querySelectorAll(".tile");
  let greenCount = 0;
  mustUseDigits = "";

  for (let i = 0; i < 7; i++) {
    const digit = rowTiles[i].textContent;

    if (rowTiles[i].classList.contains("green")) {
      greenDigits[i] = digit;
      greenCount = greenCount + 1;
    } else if (rowTiles[i].classList.contains("yellow")) {
      yellowDigits[i] = yellowDigits[i] + digit;
      mustUseDigits = mustUseDigits + digit;
    } else {
      grayDigits = grayDigits + digit;
    }
  }

  // all green: the number is recovered
  if (greenCount === 7) {
    confirmNumber.textContent = savedNumber;
    location.hash = "#confirm";
    return;
  }

  // on the last row, nothing happens until it's all green
  if (currentRow === 6) {
    return;
  }

  rows[currentRow].classList.remove("active");
  currentRow = currentRow + 1;
  showGuess();
});

// Confirm: "Looks right" finishes, "Edit number" starts the recovery over

const confirmYes = document.querySelector("#confirm-yes");
const confirmEdit = document.querySelector("#confirm-edit");
const completeNumber = document.querySelector("#complete-number");

confirmYes.addEventListener("click", function () {
  completeNumber.textContent = savedNumber;
  location.hash = "#complete";
});

confirmEdit.addEventListener("click", startRecovery);
