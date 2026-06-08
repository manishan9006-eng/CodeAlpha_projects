const activityInput = document.getElementById("activity");
const durationInput = document.getElementById("duration");
const caloriesInput = document.getElementById("calories");

const addBtn = document.getElementById("addBtn");

const activityList = document.getElementById("activityList");

const totalCalories = document.getElementById("totalCalories");
const activityCount = document.getElementById("activityCount");

const progressBar = document.getElementById("progressBar");
const goalPercent = document.getElementById("goalPercent");

const motivation = document.getElementById("motivation");

const GOAL = 500;

let activities =
JSON.parse(localStorage.getItem("activities")) || [];

function saveData() {
localStorage.setItem(
"activities",
JSON.stringify(activities)
);
}

function updateDashboard() {

activityList.innerHTML = "";

let caloriesTotal = 0;

activities.forEach((item) => {

caloriesTotal += item.calories;

const li = document.createElement("li");

li.innerHTML =
`🏃 ${item.activity}
 | ⏱ ${item.duration} min
 | 🔥 ${item.calories} cal`;

activityList.appendChild(li);

});

activityCount.textContent =
activities.length;

totalCalories.textContent =
caloriesTotal;

let percentage =
(caloriesTotal / GOAL) * 100;

if (percentage > 100) {
percentage = 100;
}

progressBar.style.width =
percentage + "%";

goalPercent.textContent =
Math.round(percentage) + "%";

if (percentage < 30) {

motivation.textContent =
"🚀 Start strong! Keep moving.";

}
else if (percentage < 70) {

motivation.textContent =
"💪 Great progress! Keep going.";

}
else if (percentage < 100) {

motivation.textContent =
"🔥 Almost there! Finish strong.";

}
else {

motivation.textContent =
"🏆 Goal Achieved! Amazing work.";

}

saveData();
}

addBtn.addEventListener(
"click",
function () {

const activity =
activityInput.value.trim();

const duration =
durationInput.value;

const calories =
caloriesInput.value;

if (
activity === "" ||
duration === "" ||
calories === ""
) {

alert(
"Please fill all fields."
);

return;
}

activities.push({

activity: activity,
duration: Number(duration),
calories: Number(calories)

});

activityInput.value = "";
durationInput.value = "";
caloriesInput.value = "";

updateDashboard();

}
);

// BMI Calculator

document
.getElementById("bmiBtn")
.addEventListener("click", function () {

const height =
document.getElementById("height").value;

const weight =
document.getElementById("weight").value;

if (
height === "" ||
weight === ""
) {

alert(
"Enter height and weight."
);

return;
}

const bmi =
weight /
Math.pow(height / 100, 2);

const bmiResult =
document.getElementById("bmiResult");

const bmiStatus =
document.getElementById("bmiStatus");

bmiResult.textContent =
bmi.toFixed(1);

let status = "";

if (bmi < 18.5) {

status = "Underweight";

}
else if (bmi < 25) {

status = "Healthy";

}
else if (bmi < 30) {

status = "Overweight";

}
else {

status = "Obese";

}

bmiStatus.innerHTML =
`BMI: ${bmi.toFixed(1)}
<br>Status: ${status}`;

});

updateDashboard();