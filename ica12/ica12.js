// 1. select the new quote button
const newQuoteButton = document.querySelector('#js-new-quote');

// 2. run getQuote when the button is clicked
newQuoteButton.addEventListener('click', getQuote);

// 4. the API endpoint
const endpoint = 'https://trivia.cyberwisp.com/getrandomchristmasquestion';

// 3 + 5. fetch a random quote
function getQuote() {
  console.log('button clicked');

  fetch(endpoint)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      console.log(data.question);
      displayQuote(data.question);
    })
    .catch(function (error) {
      console.log('Something went wrong: ' + error);
      alert('Something went wrong: ' + error);
    });
}

// 6. put the quote text on the page
function displayQuote(quote) {
  const quoteText = document.querySelector('#js-quote-text');
  quoteText.textContent = quote;
}

// 8. load a quote when the page first opens
getQuote();
