// Tacos Sideways - final project

// Step 1: format the phone number while it is typed

const phoneInput = document.querySelector("#phone-number");

function formatPhone(text) {
  // keep only the digits, and no more than 10 of them
  const digits = text.replace(/\D/g, "").slice(0, 10);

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
