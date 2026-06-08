// CHANGE OR ADD YOUR OWN QUOTES HERE

const quotes = [

{
text:"The future depends on what you do today.",
author:"Mahatma Gandhi"
},

{
text:"Dream big and dare to fail.",
author:"Norman Vaughan"
},

{
text:"Stay hungry, stay foolish.",
author:"Steve Jobs"
},

{
text:"Success is the sum of small efforts repeated daily.",
author:"Robert Collier"
},

{
text:"Believe you can and you're halfway there.",
author:"Theodore Roosevelt"
},

{
text:"Do something today that your future self will thank you for.",
author:"Sean Patrick Flanery"
},

{
text:"Learning never exhausts the mind.",
author:"Leonardo da Vinci"
},

{
text:"Your only limit is your mind.",
author:"Unknown"
}

];

// CHANGE EMOJIS HERE

const emojis = [
"✨",
"🌟",
"🚀",
"🔥",
"💡",
"🎯",
"🏆"
];

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const emoji = document.getElementById("emoji");
const counter = document.getElementById("counter");

let count = 0;

function generateQuote(){

let randomQuote =
quotes[Math.floor(Math.random()*quotes.length)];

let randomEmoji =
emojis[Math.floor(Math.random()*emojis.length)];

quote.textContent =
`"${randomQuote.text}"`;

author.textContent =
`- ${randomQuote.author}`;

emoji.textContent =
randomEmoji;

count++;

counter.textContent =
`Quote #${count}`;
}

document
.getElementById("newQuoteBtn")
.addEventListener("click",generateQuote);

generateQuote();

// DARK MODE

document
.getElementById("themeBtn")
.addEventListener("click",function(){

document.body.classList.toggle("dark");

});
let favorites = [];

document
.getElementById("favBtn")
.addEventListener("click", function(){

favorites.push({
quote: quote.textContent,
author: author.textContent
});

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

alert("❤️ Added to Favorites!");
});