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
