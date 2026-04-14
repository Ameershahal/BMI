const form = document.getElementById("bmiForm");
const result = document.getElementById("result");
const bmiLine = document.getElementById("bmiLine");
const calorieLine = document.getElementById("calorieLine");
const macroLine = document.getElementById("macroLine");
const dietPlan = document.getElementById("dietPlan");

const dietTemplates = {
  balanced: {
    breakfast: "Greek yogurt bowl with oats, berries, chia seeds",
    lunch: "Grilled chicken wrap, mixed salad, olive oil dressing",
    dinner: "Baked fish, roasted vegetables, quinoa",
    snack: "Apple with peanut butter",
    extra: "Hydration target: 2.5-3 liters of water daily."
  },
  vegetarian: {
    breakfast: "Overnight oats with milk, walnuts, banana",
    lunch: "Lentil and chickpea bowl with mixed greens",
    dinner: "Tofu stir-fry, brown rice, steamed broccoli",
    snack: "Cottage cheese or soy yogurt with fruit",
    extra: "Focus on iron + B12 sources and pair iron with vitamin C foods."
  },
  highprotein: {
    breakfast: "Egg-white omelet, whole-grain toast, avocado",
    lunch: "Turkey or paneer bowl with rice and greens",
    dinner: "Lean meat or tempeh, sweet potato, asparagus",
    snack: "Protein shake with banana",
    extra: "Spread protein intake evenly across all meals for recovery."
  }
};

function getBmiCategory(bmi) {
  if (bmi < 18.5) return { text: "Underweight", chip: "chip--warn" };
  if (bmi < 25) return { text: "Healthy range", chip: "chip--healthy" };
  if (bmi < 30) return { text: "Overweight", chip: "chip--warn" };
  return { text: "Obesity range", chip: "chip--danger" };
}

function getGoalAdjustment(goal) {
  if (goal === "cut") return -350;
  if (goal === "bulk") return 300;
  return 0;
}

function buildMealCards(template, meals) {
  const items = [
    ["Breakfast", template.breakfast],
    ["Lunch", template.lunch],
    ["Dinner", template.dinner]
  ];

  if (Number(meals) >= 4) items.splice(2, 0, ["Snack", template.snack]);
  if (Number(meals) === 5)
    items.push(["Mini meal", "Fruit + nuts + a protein source"]);

  return items
    .map(
      ([title, body]) => `
      <article class="meal">
        <h3>${title}</h3>
        <p>${body}</p>
      </article>
    `
    )
    .join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const age = Number(document.getElementById("age").value);
  const gender = document.getElementById("gender").value;
  const heightCm = Number(document.getElementById("height").value);
  const weightKg = Number(document.getElementById("weight").value);
  const activity = Number(document.getElementById("activity").value);
  const goal = document.getElementById("goal").value;
  const dietType = document.getElementById("dietType").value;
  const meals = document.getElementById("meals").value;

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const bmiCategory = getBmiCategory(bmi);

  const bmrBase = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const bmrGenderAdjust = gender === "Male" ? 5 : -161;
  const bmr = bmrBase + bmrGenderAdjust;
  const maintenance = bmr * activity;
  const targetCalories = Math.round(maintenance + getGoalAdjustment(goal));

  const proteinG = Math.round((targetCalories * 0.3) / 4);
  const carbsG = Math.round((targetCalories * 0.4) / 4);
  const fatsG = Math.round((targetCalories * 0.3) / 9);

  const template = dietTemplates[dietType];
  const cards = buildMealCards(template, meals);

  bmiLine.innerHTML = `BMI score: <strong>${bmi.toFixed(
    1
  )}</strong> <span class="chip ${bmiCategory.chip}">${bmiCategory.text}</span>`;
  calorieLine.innerHTML = `Daily calorie target: <strong>${targetCalories} kcal</strong> based on your activity and goal.`;
  macroLine.innerHTML = `Macro split: <strong>${proteinG}g protein</strong>, <strong>${carbsG}g carbs</strong>, <strong>${fatsG}g fats</strong>.`;
  dietPlan.innerHTML = `
    ${cards}
    <article class="meal">
      <h3>Implementation note</h3>
      <p>${template.extra}</p>
    </article>
  `;

  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "start" });
});
