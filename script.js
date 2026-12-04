
const goal = document.getElementById("goal");
const income = document.getElementById("income");
const savings = document.getElementById("savings");
const current = document.getElementById("current");

const calculateButton = document.getElementById("calculate");

const result = document.getElementById("result");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");
const remaining = document.getElementById("remaining");

calculateButton.addEventListener("click", function() {

    // Check if fields are empty

    if (
        goal.value === "" ||
        income.value === "" ||
        savings.value === "" ||
        current.value === ""
    ) {
        result.textContent = "Please fill in all fields!";
        return;
    }

    // Convert values into numbers

    const goalAmount = Number(goal.value);
    const monthlyIncome = Number(income.value);
    const monthlySavings = Number(savings.value);
    const currentAmount = Number(current.value);

    // Validate numbers

    if (
        goalAmount <= 0 ||
        monthlyIncome <= 0 ||
        monthlySavings <= 0 ||
        currentAmount < 0
    ) {
        result.textContent = "Please enter valid amounts!";
        return;
    }

    if (monthlySavings > monthlyIncome) {
        result.textContent = "Savings cannot be higher than income!";
        return;
    }

    // Calculate remaining amount

    const remainingAmount = Math.max(goalAmount - currentAmount, 0);

    // Calculate time

    const totalMonths = Math.ceil(remainingAmount / monthlySavings);

    const years = Math.floor(totalMonths / 12);
    const remainingMonths = totalMonths % 12;

    // Calculate progress

    const progress = Math.min((currentAmount / goalAmount) * 100, 100);

    // Display result

    if (remainingAmount === 0) {
        result.textContent = "Congratulations! You reached your goal!";
    } else {
        result.textContent =
            "You need " + years + " years and " +
            remainingMonths + " months to reach your goal!";
    }

    // Display progress bar

    progressText.textContent =
        "Savings progress: " + progress.toFixed(1) + "%";

    progressBar.style.width = progress + "%";

    // Display remaining amount

    remaining.textContent =
        remainingAmount.toLocaleString("en-US") +
        " € left to reach your goal";

});
