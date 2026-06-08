const vocabulary = [

{
word:"Hello",
translation:"Vanakkam"
},

{
word:"Thank You",
translation:"Nandri"
},

{
word:"Good Morning",
translation:"Kaalai Vanakkam"
},

{
word:"Friend",
translation:"Nanban"
},

{
word:"Book",
translation:"Puthagam"
},

{
word:"Water",
translation:"Thanneer"
},

{
word:"Food",
translation:"Unavu"
},

{
word:"School",
translation:"Palli"
},

{
word:"Teacher",
translation:"Aasiriyar"
},

{
word:"Success",
translation:"Vetri"
}

];

let currentIndex = 0;
let score = 0;
let learnedWords = 0;

const word =
document.getElementById("word");

const translation =
document.getElementById("translation");

const showBtn =
document.getElementById("showBtn");

const nextBtn =
document.getElementById("nextBtn");

const prevBtn =
document.getElementById("prevBtn");

const quizQuestion =
document.getElementById("quizQuestion");

const quizAnswer =
document.getElementById("quizAnswer");

const checkBtn =
document.getElementById("checkBtn");

const quizResult =
document.getElementById("quizResult");

const scoreDisplay =
document.getElementById("score");

const wordCount =
document.getElementById("wordCount");

const progressBar =
document.getElementById("progressBar");

const progressPercent =
document.getElementById("progressPercent");

const progressText =
document.getElementById("progressText");

function loadCard() {

word.textContent =
vocabulary[currentIndex].word;

translation.textContent =
vocabulary[currentIndex].translation;

translation.classList.add("hidden");

quizQuestion.textContent =
`Translate: ${vocabulary[currentIndex].word}`;

updateProgress();

}

function updateProgress() {

let progress =
((currentIndex + 1) /
vocabulary.length) * 100;

progressBar.style.width =
progress + "%";

progressPercent.textContent =
Math.round(progress) + "%";

progressText.textContent =
`${currentIndex + 1} of ${vocabulary.length} words completed`;

}

showBtn.addEventListener(
"click",
function(){

translation.classList.remove(
"hidden"
);

}
);

nextBtn.addEventListener(
"click",
function(){

if(
currentIndex <
vocabulary.length - 1
){

currentIndex++;

learnedWords++;

wordCount.textContent =
learnedWords;

loadCard();

}

}
);

prevBtn.addEventListener(
"click",
function(){

if(
currentIndex > 0
){

currentIndex--;

loadCard();

}

}
);

checkBtn.addEventListener(
"click",
function(){

const answer =
quizAnswer.value
.trim()
.toLowerCase();

const correct =
vocabulary[currentIndex]
.translation
.toLowerCase();

if(answer === correct){

quizResult.innerHTML =
"✅ Correct!";

score++;

scoreDisplay.textContent =
score;

}
else{

quizResult.innerHTML =
`❌ Correct Answer:
${vocabulary[currentIndex].translation}`;

}

quizAnswer.value = "";

}
);

loadCard();