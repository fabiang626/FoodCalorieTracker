// Food form elements
const foodForm = document.getElementById("food-form");
const foodName = document.getElementById("food-name");
const foodCalories = document.getElementById("food-calories");
const foodList = document.getElementById("food-list");
const totalCalories = document.getElementById("total-calories");
const formMessage = document.getElementById("form-message");
const resetButton = document.getElementById("reset-button");

// Goal form elements
const goalForm = document.getElementById("goal-form");
const calorieGoalInput = document.getElementById("calorie-goal");
const dailyGoalDisplay = document.getElementById("daily-goal-display");
const goalMessage = document.getElementById("goal-message");

// Remaining Calories
const remainingCaloriesDisplay =
    document.getElementById("remaining-calories");

const remainingMessage =
    document.getElementById("remaining-message");

// Progress Bar
const progressBar =
    document.getElementById("progress-bar");

const progressPercentage =
    document.getElementById("progress-percentage");


// Dependency Inversion Principle
// Storage functions

function saveFoods()
{
    localStorage.setItem(
        "foods",
        JSON.stringify(foods)
    );
}

function loadFoods()
{
    return JSON.parse(
        localStorage.getItem("foods")
    ) || [];
}

function saveGoal()
{
    localStorage.setItem(
        "calorieGoal",
        calorieGoal
    );
}

function loadGoal()
{
    return Number(
        localStorage.getItem("calorieGoal")
    ) || 0;
}


// Load saved data
let foods = loadFoods();

let calorieGoal = loadGoal();


// US-04: Save Daily Calorie Goal
goalForm.addEventListener("submit", function(event)
{
    event.preventDefault();

    const goal =
        Number(calorieGoalInput.value);

    if (!Number.isFinite(goal) || goal <= 0)
    {
        goalMessage.textContent =
            "Calorie goal must be greater than 0.";

        return;
    }

    calorieGoal = goal;

    saveGoal();

    goalMessage.textContent =
        "Daily calorie goal saved successfully!";

    displayCalorieGoal();

    renderFoods();
});


// Display saved calorie goal
function displayCalorieGoal()
{
    if (calorieGoal > 0)
    {
        dailyGoalDisplay.textContent =
            calorieGoal + " calories per day";

        calorieGoalInput.value =
            calorieGoal;
    }
    else
    {
        dailyGoalDisplay.textContent =
            "No goal set";
    }
}


// Sprint 1: Add Food
foodForm.addEventListener("submit", function(event)
{
    event.preventDefault();

    const name =
        foodName.value.trim();

    const calories =
        Number(foodCalories.value);

    if (name === "")
    {
        formMessage.textContent =
            "Food name cannot be empty.";

        return;
    }

    if (!Number.isFinite(calories) ||
        calories <= 0)
    {
        formMessage.textContent =
            "Calories must be greater than 0.";

        return;
    }

    formMessage.textContent = "";

    foods.push(
    {
        name: name,
        calories: calories
    });

    saveFoods();

    renderFoods();

    foodForm.reset();
});


// Single Responsibility Principle

function calculateTotalCalories()
{
    let total = 0;

    foods.forEach(function(food)
    {
        total += food.calories;
    });

    return total;
}

function updateRemainingCalories(total)
{
    if (calorieGoal > 0)
    {
        const remainingCalories =
            calorieGoal - total;

        remainingCaloriesDisplay.textContent =
            remainingCalories;

        if (remainingCalories < 0)
        {
            remainingMessage.textContent =
                "⚠ Over Goal By " +
                Math.abs(remainingCalories) +
                " Calories";
        }
        else
        {
            remainingMessage.textContent =
                "";
        }
    }
    else
    {
        remainingCaloriesDisplay.textContent =
            "No goal set";

        remainingMessage.textContent =
            "";
    }
}

function updateProgressBar(total)
{
    if (calorieGoal > 0)
    {
        let progress =
            (total / calorieGoal) * 100;

        progressPercentage.textContent =
            progress.toFixed(0) + "%";

        progressBar.style.width =
            Math.min(progress, 100) + "%";

        if (progress > 100)
        {
            progressBar.style.backgroundColor =
                "red";
        }
        else
        {
            progressBar.style.backgroundColor =
                "#15966b";
        }
    }
    else
    {
        progressBar.style.width =
            "0%";

        progressPercentage.textContent =
            "0%";
    }
}


// Display food entries and dashboard data
function renderFoods()
{
    foodList.innerHTML = "";

    foods.forEach(function(food)
    {
        const item =
            document.createElement("li");

        item.textContent =
            food.name +
            " - " +
            food.calories +
            " calories";

        foodList.appendChild(item);
    });

    const total =
        calculateTotalCalories();

    totalCalories.textContent =
        total;

    updateRemainingCalories(total);

    updateProgressBar(total);
}

resetButton.addEventListener("click", function()
{
    foods = [];

    calorieGoal = 0;

    localStorage.removeItem("foods");

    localStorage.removeItem("calorieGoal");

    foodList.innerHTML = "";

    totalCalories.textContent = "0";

    dailyGoalDisplay.textContent =
        "No goal set";

    remainingCaloriesDisplay.textContent =
        "No goal set";

    remainingMessage.textContent = "";

    progressBar.style.width = "0%";

    progressPercentage.textContent = "0%";

    goalMessage.textContent =
        "Tracker reset successfully.";

    foodForm.reset();

    goalForm.reset();
});

// Load saved information when page opens
renderFoods();
displayCalorieGoal();