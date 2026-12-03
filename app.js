const STORAGE_KEY = "everyday-wellness-v1";

const workoutTemplates = [
  {
    id: "reformer",
    day: "Day 1",
    title: "Reformer full body",
    duration: "45 min",
    description: "Controlled, low-impact strength with an emphasis on posture and core.",
    exercises: [
      ["Footwork series", "8–10 min"], ["Bridging", "3 × 8"], ["Feet in straps", "8–10 min"], ["Kneeling arms", "3 × 8"], ["Mermaid stretch", "2 min each side"]
    ]
  },
  {
    id: "yoga",
    day: "Day 2",
    title: "Yoga flow & mobility",
    duration: "30 min",
    description: "A steady flow for mobility, balance, and a calm reset.",
    exercises: [
      ["Breath & cat-cow", "4 min"], ["Sun salutations", "6 rounds"], ["Warrior flow", "8 min"], ["Balance series", "5 min"], ["Floor stretch & rest", "7 min"]
    ]
  },
  {
    id: "spinning",
    day: "Day 3",
    title: "Spinning intervals",
    duration: "35 min",
    description: "An energizing ride with climbs, cadence work, and easy recovery.",
    exercises: [
      ["Easy warm-up", "6 min"], ["Cadence build", "4 × 45 sec"], ["Seated climbs", "3 × 2 min"], ["Easy recovery", "4 min"], ["Cool-down", "5 min"]
    ]
  },
  {
    id: "strength",
    day: "Day 4",
    title: "Simple strength support",
    duration: "25 min",
    description: "A short strength session that complements your classes.",
    exercises: [
      ["Goblet or chair squats", "3 × 10"], ["Incline push-ups", "3 × 8"], ["Hip hinges", "3 × 10"], ["Rows", "3 × 10"], ["Dead bug", "2 × 8 each side"]
    ]
  }
];

const mealRecommendationSets = [
  [
    { id: "breakfast", icon: "☀", label: "Breakfast", title: "Greek yogurt, berries & oats", detail: "Add seeds or nuts for staying power", calories: 380, protein: 24 },
    { id: "lunch", icon: "◒", label: "Lunch", title: "Chicken or tofu grain bowl", detail: "Rice, colorful vegetables, greens and tahini", calories: 560, protein: 35 },
    { id: "dinner", icon: "☾", label: "Dinner", title: "Salmon, potatoes & broccoli", detail: "Finish with lemon and olive oil", calories: 620, protein: 40 },
    { id: "snack", icon: "◇", label: "Snack", title: "Apple with peanut butter", detail: "Simple fiber, protein and healthy fat", calories: 210, protein: 7 }
  ],
  [
    { id: "breakfast", icon: "☀", label: "Breakfast", title: "Eggs, avocado & whole-grain toast", detail: "Add fruit or tomatoes on the side", calories: 430, protein: 22 },
    { id: "lunch", icon: "◒", label: "Lunch", title: "Lentil soup and crunchy salad", detail: "Whole-grain bread makes it more filling", calories: 510, protein: 24 },
    { id: "dinner", icon: "☾", label: "Dinner", title: "Chicken or tempeh stir-fry", detail: "Lots of vegetables with rice or noodles", calories: 590, protein: 38 },
    { id: "snack", icon: "◇", label: "Snack", title: "Yogurt and a banana", detail: "A useful option around a workout", calories: 220, protein: 14 }
  ],
  [
    { id: "breakfast", icon: "☀", label: "Breakfast", title: "Overnight oats with banana", detail: "Use milk or soy milk and add chia seeds", calories: 410, protein: 17 },
    { id: "lunch", icon: "◒", label: "Lunch", title: "Tuna or chickpea pita", detail: "Stuff with greens, cucumber and tomato", calories: 490, protein: 31 },
    { id: "dinner", icon: "☾", label: "Dinner", title: "Turkey or bean tacos", detail: "Add cabbage, salsa, avocado and lime", calories: 610, protein: 34 },
    { id: "snack", icon: "◇", label: "Snack", title: "Carrots, cucumber & hummus", detail: "Crunchy, fresh and easy to prep", calories: 190, protein: 7 }
  ],
  [
    { id: "breakfast", icon: "☀", label: "Breakfast", title: "Smoothie and eggs or tofu", detail: "Blend berries, banana and milk of choice", calories: 420, protein: 25 },
    { id: "lunch", icon: "◒", label: "Lunch", title: "Mediterranean quinoa bowl", detail: "Chickpeas, cucumber, tomato, feta and herbs", calories: 550, protein: 23 },
    { id: "dinner", icon: "☾", label: "Dinner", title: "Pasta with protein and greens", detail: "Try chicken, shrimp, beans or tofu", calories: 640, protein: 36 },
    { id: "snack", icon: "◇", label: "Snack", title: "Cottage cheese and berries", detail: "Or use soy yogurt for a plant-based swap", calories: 200, protein: 18 }
  ]
];

const foodReference = [
  { terms: ["chicken"], calories: 230, protein: 43, carbs: 0, fat: 5 },
  { terms: ["salmon"], calories: 280, protein: 34, carbs: 0, fat: 16 },
  { terms: ["tuna"], calories: 180, protein: 38, carbs: 0, fat: 2 },
  { terms: ["beef", "steak"], calories: 300, protein: 36, carbs: 0, fat: 17 },
  { terms: ["tofu"], calories: 180, protein: 20, carbs: 5, fat: 11 },
  { terms: ["beans", "lentils"], calories: 220, protein: 15, carbs: 40, fat: 1 },
  { terms: ["egg", "eggs"], calories: 145, protein: 13, carbs: 1, fat: 10 },
  { terms: ["yogurt", "greek yogurt"], calories: 140, protein: 17, carbs: 9, fat: 4 },
  { terms: ["rice"], calories: 205, protein: 4, carbs: 45, fat: 0 },
  { terms: ["pasta", "noodles"], calories: 260, protein: 9, carbs: 52, fat: 2 },
  { terms: ["potato", "potatoes"], calories: 160, protein: 4, carbs: 37, fat: 0 },
  { terms: ["bread", "toast"], calories: 160, protein: 6, carbs: 28, fat: 2 },
  { terms: ["oats", "oatmeal"], calories: 150, protein: 5, carbs: 27, fat: 3 },
  { terms: ["broccoli"], calories: 55, protein: 4, carbs: 11, fat: 1 },
  { terms: ["salad", "greens", "lettuce"], calories: 60, protein: 3, carbs: 10, fat: 1 },
  { terms: ["vegetables", "veggies"], calories: 90, protein: 4, carbs: 18, fat: 1 },
  { terms: ["avocado"], calories: 160, protein: 2, carbs: 9, fat: 15 },
  { terms: ["banana"], calories: 105, protein: 1, carbs: 27, fat: 0 },
  { terms: ["apple"], calories: 95, protein: 0, carbs: 25, fat: 0 },
  { terms: ["berries", "strawberries", "blueberries"], calories: 75, protein: 1, carbs: 18, fat: 0 },
  { terms: ["cheese"], calories: 115, protein: 7, carbs: 1, fat: 9 },
  { terms: ["nuts", "almonds", "walnuts"], calories: 175, protein: 6, carbs: 6, fat: 16 },
  { terms: ["peanut butter"], calories: 190, protein: 8, carbs: 7, fat: 16 },
  { terms: ["olive oil", "oil", "dressing"], calories: 120, protein: 0, carbs: 0, fat: 14 }
];

const defaultState = {
  profile: { name: "", workoutDays: 3, waterGoal: 2000 },
  waterByDate: {},
  habitsByDate: {},
  completedWorkouts: {},
  mealsByDate: {},
  mealLogsByDate: {},
  mealRecommendationsByDate: {},
  mood: "",
  reflection: "",
  lastActive: "",
  streak: 1,
  hydrationDays: 0,
  totalWorkouts: 0
};

let state = loadState();
let toastTimer;
let currentMealPhoto = "";

function loadState() {
  try {
    return { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"), profile: { ...defaultState.profile, ...(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}").profile || {}) } };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function dateKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function updateStreak() {
  const today = dateKey();
  if (state.lastActive === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  state.streak = state.lastActive === dateKey(yesterday) ? (state.streak || 0) + 1 : 1;
  state.lastActive = today;
}

function markActivity() {
  updateStreak();
  saveState();
  renderShared();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function getTodayWater() { return state.waterByDate[dateKey()] || 0; }
function getTodayHabits() { return state.habitsByDate[dateKey()] || {}; }

function renderShared() {
  const name = state.profile.name.trim();
  document.querySelectorAll("[data-name]").forEach(el => el.textContent = name || "Your plan");
  document.querySelectorAll("[data-first-name]").forEach(el => el.textContent = name ? name.split(/\s+/)[0] : "friend");
  document.querySelectorAll("[data-initial]").forEach(el => el.textContent = name ? name[0].toUpperCase() : "Y");
  document.querySelectorAll("[data-streak]").forEach(el => el.textContent = state.streak || 1);
  document.querySelectorAll("[data-workout-days]").forEach(el => el.textContent = state.profile.workoutDays);
  renderCompletion();
}

function renderDate() {
  const now = new Date();
  document.querySelector("#today-date").textContent = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }).toUpperCase();
  const hour = now.getHours();
  document.querySelector("#today-heading").firstChild.textContent = `${hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"}, `;
}

function renderWater() {
  const water = getTodayWater();
  const goal = state.profile.waterGoal;
  const percent = Math.min(100, Math.round((water / goal) * 100));
  document.querySelector("#water-total").textContent = water.toLocaleString();
  document.querySelector("#water-goal-label").textContent = goal.toLocaleString();
  document.querySelector("#water-percent").textContent = `${percent}%`;
  document.querySelector("#water-ring").style.setProperty("--percent", `${percent}%`);
  document.querySelector("#undo-water").disabled = water <= 0;
  const encouragement = percent === 0 ? "Your first glass is a great way to start." : percent < 50 ? "Nice start — keep your bottle nearby." : percent < 100 ? "You're over halfway there. Keep sipping." : "Hydration goal complete. Nicely done!";
  document.querySelector("#water-encouragement").textContent = encouragement;
}

function renderHabits() {
  const habits = getTodayHabits();
  document.querySelectorAll("[data-habit]").forEach(input => input.checked = Boolean(habits[input.dataset.habit]));
}

function dailyCompletedCount() {
  const habitsDone = Object.values(getTodayHabits()).filter(Boolean).length;
  const waterDone = getTodayWater() >= state.profile.waterGoal ? 1 : 0;
  const workoutDone = Object.values(state.completedWorkouts).some(item => item === dateKey()) ? 1 : 0;
  return { completed: habitsDone + waterDone + workoutDone, total: 5 };
}

function renderCompletion() {
  const { completed, total } = dailyCompletedCount();
  const percent = Math.round((completed / total) * 100);
  document.querySelector("#mini-ring").style.setProperty("--percent", `${percent}%`);
  document.querySelector("#completion-percent").textContent = `${percent}%`;
  document.querySelector("#completion-copy").textContent = completed === 0 ? "Start with one small win" : completed === total ? "You showed up beautifully" : `${completed} of ${total} daily wins`;
}

function renderWeek() {
  const container = document.querySelector("#week-days");
  container.innerHTML = "";
  const current = new Date();
  const mondayOffset = (current.getDay() + 6) % 7;
  const monday = new Date(current);
  monday.setDate(current.getDate() - mondayOffset);
  for (let i = 0; i < 7; i++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    const key = dateKey(date);
    const hasWin = (state.waterByDate[key] || 0) > 0 || Object.values(state.completedWorkouts).includes(key) || Object.values(state.habitsByDate[key] || {}).some(Boolean);
    const pill = document.createElement("div");
    pill.className = `day-pill${key === dateKey() ? " today" : ""}${hasWin ? " has-win" : ""}`;
    pill.innerHTML = `<span>${date.toLocaleDateString(undefined, { weekday: "short" }).toUpperCase()}</span><strong>${date.getDate()}</strong>`;
    container.appendChild(pill);
  }
}

function renderWorkouts() {
  const list = document.querySelector("#workout-list");
  list.innerHTML = "";
  const selected = workoutTemplates.slice(0, state.profile.workoutDays);
  selected.forEach((workout, index) => {
    const completed = Boolean(state.completedWorkouts[workout.id]);
    const row = document.createElement("article");
    row.className = `workout-row${completed ? " complete" : ""}`;
    row.innerHTML = `
      <span class="workout-number">${completed ? "✓" : index + 1}</span>
      <div><h3>${workout.title}</h3><p>${workout.duration} · ${workout.description}</p></div>
      <button data-open-workout="${workout.id}">${completed ? "View again" : "View workout"}</button>`;
    list.appendChild(row);
  });
  const completedCount = selected.filter(w => state.completedWorkouts[w.id]).length;
  document.querySelector("#workouts-complete-count").textContent = completedCount;
  document.querySelector("#plan-progress-fill").style.width = `${Math.round((completedCount / selected.length) * 100)}%`;
  document.querySelector("#all-time-workouts").textContent = state.totalWorkouts || 0;
  const firstIncomplete = selected.find(w => !state.completedWorkouts[w.id]) || selected[0];
  document.querySelector("#today-workout-title").textContent = firstIncomplete.title;
  document.querySelector("#today-workout-description").textContent = firstIncomplete.description;
  document.querySelector("#today-workout-duration").textContent = firstIncomplete.duration;
  document.querySelector("#start-today-workout").dataset.workoutId = firstIncomplete.id;
  document.querySelector("#workout-button-label").textContent = state.completedWorkouts[firstIncomplete.id] ? "View workout" : "Start workout";
}

function renderMeals() {
  const defaults = [
    { id: "breakfast", label: "Breakfast", icon: "☀", placeholder: "Greek yogurt, berries & oats" },
    { id: "lunch", label: "Lunch", icon: "◒", placeholder: "Grain bowl with chicken or beans" },
    { id: "dinner", label: "Dinner", icon: "☾", placeholder: "Salmon or tofu, rice & vegetables" },
    { id: "snack", label: "Snack", icon: "◇", placeholder: "Fruit, yogurt, nuts or hummus" }
  ];
  const key = dateKey();
  state.mealsByDate[key] ||= {};
  const planner = document.querySelector("#meal-planner");
  planner.innerHTML = "";
  defaults.forEach(meal => {
    const stored = state.mealsByDate[key][meal.id] || { text: "", done: false };
    const row = document.createElement("article");
    row.className = `meal-plan-row${stored.done ? " done" : ""}`;
    row.innerHTML = `<span class="meal-icon">${meal.icon}</span><div><h3>${meal.label}</h3><input data-meal-input="${meal.id}" value="${escapeHtml(stored.text)}" placeholder="${meal.placeholder}" aria-label="Plan for ${meal.label}" /></div><button data-meal-done="${meal.id}" aria-label="Mark ${meal.label} ${stored.done ? "not done" : "done"}">${stored.done ? "✓" : "○"}</button>`;
    planner.appendChild(row);
  });
  renderMealRecommendations();
  renderMealLog();
}

function currentMealRecommendations() {
  const key = dateKey();
  if (!Number.isInteger(state.mealRecommendationsByDate[key])) {
    const daySeed = Math.floor(new Date(`${key}T12:00:00`).getTime() / 86400000);
    state.mealRecommendationsByDate[key] = daySeed % mealRecommendationSets.length;
    saveState();
  }
  return mealRecommendationSets[state.mealRecommendationsByDate[key]];
}

function renderMealRecommendations() {
  const container = document.querySelector("#meal-recommendations");
  container.innerHTML = currentMealRecommendations().map(meal => `
    <article class="recommendation-card">
      <span class="recommendation-icon">${meal.icon}</span>
      <span class="recommendation-label">${meal.label.toUpperCase()}</span>
      <h3>${escapeHtml(meal.title)}</h3>
      <p>${escapeHtml(meal.detail)}</p>
      <div><small>≈ ${meal.calories} kcal · ${meal.protein}g protein</small><button type="button" data-use-meal-idea="${meal.id}">Use idea</button></div>
    </article>`).join("");
}

function renderMealLog() {
  const meals = state.mealLogsByDate[dateKey()] || [];
  const totals = meals.reduce((sum, meal) => ({
    calories: sum.calories + Number(meal.calories || 0),
    protein: sum.protein + Number(meal.protein || 0),
    carbs: sum.carbs + Number(meal.carbs || 0),
    fat: sum.fat + Number(meal.fat || 0)
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  document.querySelector("#daily-calories").textContent = Math.round(totals.calories).toLocaleString();
  document.querySelector("#daily-protein").textContent = `${Math.round(totals.protein)}g`;
  document.querySelector("#daily-carbs").textContent = `${Math.round(totals.carbs)}g`;
  document.querySelector("#daily-fat").textContent = `${Math.round(totals.fat)}g`;
  const container = document.querySelector("#logged-meals");
  if (!meals.length) {
    container.innerHTML = '<p class="empty-meals">Your saved meals will appear here.</p>';
    return;
  }
  container.innerHTML = meals.map(meal => `
    <article class="logged-meal">
      ${meal.photo ? `<img src="${meal.photo}" alt="Photo of ${escapeHtml(meal.description)}" />` : '<span class="meal-thumb-placeholder">◌</span>'}
      <div><strong>${escapeHtml(meal.description)}</strong><small>${Math.round(meal.calories)} kcal · ${Math.round(meal.protein)}g protein · ${Math.round(meal.carbs)}g carbs · ${Math.round(meal.fat)}g fat</small></div>
      <button type="button" data-delete-meal="${meal.id}" aria-label="Delete ${escapeHtml(meal.description)}">×</button>
    </article>`).join("");
}

function estimateMeal() {
  const description = document.querySelector("#meal-description").value.trim().toLowerCase();
  const note = document.querySelector("#estimate-note");
  if (!description) {
    note.textContent = "Describe the foods first so we have something to estimate.";
    document.querySelector("#meal-description").focus();
    return;
  }
  const matched = foodReference.filter(item => item.terms.some(term => description.includes(term)));
  if (!matched.length) {
    note.textContent = "We couldn’t match that meal yet. Enter the nutrition values manually, or use simpler food names.";
    return;
  }
  const portion = Number(document.querySelector("#meal-portion").value);
  const totals = matched.reduce((sum, food) => ({
    calories: sum.calories + food.calories,
    protein: sum.protein + food.protein,
    carbs: sum.carbs + food.carbs,
    fat: sum.fat + food.fat
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  ["calories", "protein", "carbs", "fat"].forEach(key => {
    document.querySelector(`#meal-${key}`).value = Math.round(totals[key] * portion);
  });
  note.textContent = `Approximate estimate from ${matched.length} matched food${matched.length === 1 ? "" : "s"}. Review the values before saving.`;
}

function setMealPhoto(dataUrl = "") {
  currentMealPhoto = dataUrl;
  const preview = document.querySelector("#meal-photo-preview");
  const remove = document.querySelector("#remove-meal-photo");
  if (dataUrl) {
    preview.innerHTML = `<img src="${dataUrl}" alt="Selected meal preview" />`;
    remove.hidden = false;
  } else {
    preview.innerHTML = '<span class="camera-icon" aria-hidden="true">⌾</span><strong>Take a meal photo</strong><small>Nothing leaves your device</small>';
    remove.hidden = true;
    document.querySelector("#meal-photo-input").value = "";
  }
}

function compressMealPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("Please choose an image file."));
    if (file.size > 15 * 1024 * 1024) return reject(new Error("That image is too large. Please choose one under 15 MB."));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("We couldn’t read that photo."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("We couldn’t open that photo."));
      image.onload = () => {
        const maxSize = 420;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.62));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
}

function renderProgress() {
  document.querySelector("#all-time-workouts").textContent = state.totalWorkouts || 0;
  document.querySelector("#hydration-days").textContent = state.hydrationDays || 0;
  document.querySelectorAll("[data-mood]").forEach(button => button.classList.toggle("active", button.dataset.mood === state.mood));
  document.querySelector("#reflection").value = state.reflection || "";
}

function renderAll() {
  renderDate(); renderShared(); renderWater(); renderHabits(); renderWeek(); renderWorkouts(); renderMeals(); renderProgress();
}

function navigate(view) {
  document.querySelectorAll(".view").forEach(section => section.classList.toggle("active", section.id === `${view}-view`));
  document.querySelectorAll("[data-view]").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  history.replaceState(null, "", `#${view}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openWorkout(id) {
  const workout = workoutTemplates.find(item => item.id === id);
  if (!workout) return;
  const complete = Boolean(state.completedWorkouts[id]);
  document.querySelector("#workout-dialog-content").innerHTML = `
    <span class="category coral">${workout.day.toUpperCase()} · ${workout.duration.toUpperCase()}</span>
    <h2>${workout.title}</h2>
    <p>${workout.description} Rest 45–75 seconds between sets and move at a comfortable pace.</p>
    <div class="exercise-list">${workout.exercises.map(([name, amount]) => `<div class="exercise"><strong>${name}</strong><span>${amount}</span></div>`).join("")}</div>
    <button class="primary-button ${complete ? "blue-button" : "coral-button"} complete-workout" data-complete-workout="${id}">${complete ? "Mark as not complete" : "Complete workout"}</button>`;
  document.querySelector("#workout-dialog").showModal();
}

document.addEventListener("click", event => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) navigate(viewButton.dataset.view);
  const jump = event.target.closest("[data-view-jump]");
  if (jump) navigate(jump.dataset.viewJump);
  const workoutButton = event.target.closest("[data-open-workout]");
  if (workoutButton) openWorkout(workoutButton.dataset.openWorkout);
  const todayButton = event.target.closest("#start-today-workout");
  if (todayButton) openWorkout(todayButton.dataset.workoutId);
  const completeButton = event.target.closest("[data-complete-workout]");
  if (completeButton) {
    const id = completeButton.dataset.completeWorkout;
    if (state.completedWorkouts[id]) {
      delete state.completedWorkouts[id];
      state.totalWorkouts = Math.max(0, (state.totalWorkouts || 0) - 1);
      showToast("Workout reopened");
    } else {
      state.completedWorkouts[id] = dateKey();
      state.totalWorkouts = (state.totalWorkouts || 0) + 1;
      markActivity();
      showToast("Workout complete — great work!");
    }
    saveState(); renderAll(); document.querySelector("#workout-dialog").close();
  }
  const mealDone = event.target.closest("[data-meal-done]");
  if (mealDone) {
    const key = dateKey(), id = mealDone.dataset.mealDone;
    state.mealsByDate[key][id] ||= { text: "", done: false };
    state.mealsByDate[key][id].done = !state.mealsByDate[key][id].done;
    markActivity(); renderMeals();
  }
  const deleteMeal = event.target.closest("[data-delete-meal]");
  if (deleteMeal) {
    const key = dateKey();
    state.mealLogsByDate[key] = (state.mealLogsByDate[key] || []).filter(meal => String(meal.id) !== deleteMeal.dataset.deleteMeal);
    saveState(); renderMealLog(); showToast("Meal removed");
  }
  const mealIdea = event.target.closest("[data-use-meal-idea]");
  if (mealIdea) {
    const idea = currentMealRecommendations().find(item => item.id === mealIdea.dataset.useMealIdea);
    const input = document.querySelector(`[data-meal-input="${mealIdea.dataset.useMealIdea}"]`);
    if (idea && input) {
      input.value = idea.title;
      const key = dateKey();
      state.mealsByDate[key][idea.id] ||= { text: "", done: false };
      state.mealsByDate[key][idea.id].text = idea.title;
      saveState(); showToast(`${idea.label} idea added to your plan`);
    }
  }
  if (event.target.closest("[data-close-dialog]")) event.target.closest("dialog").close();
});

document.querySelector("#add-water").addEventListener("click", () => {
  const key = dateKey();
  const before = state.waterByDate[key] || 0;
  state.waterByDate[key] = before + 250;
  if (before < state.profile.waterGoal && state.waterByDate[key] >= state.profile.waterGoal) {
    state.hydrationDays = (state.hydrationDays || 0) + 1;
    showToast("Water goal reached — well done!");
  }
  markActivity(); renderWater(); renderCompletion(); renderWeek(); renderProgress();
});

document.querySelector("#undo-water").addEventListener("click", () => {
  const key = dateKey();
  const before = state.waterByDate[key] || 0;
  state.waterByDate[key] = Math.max(0, before - 250);
  if (before >= state.profile.waterGoal && state.waterByDate[key] < state.profile.waterGoal) state.hydrationDays = Math.max(0, (state.hydrationDays || 0) - 1);
  saveState(); renderWater(); renderCompletion();
});

document.querySelectorAll("[data-habit]").forEach(input => input.addEventListener("change", () => {
  const key = dateKey();
  state.habitsByDate[key] ||= {};
  state.habitsByDate[key][input.dataset.habit] = input.checked;
  markActivity(); renderCompletion(); renderWeek();
  if (input.checked) showToast("Small win saved");
}));

document.querySelector("#meal-planner").addEventListener("input", event => {
  if (!event.target.matches("[data-meal-input]")) return;
  const key = dateKey(), id = event.target.dataset.mealInput;
  state.mealsByDate[key][id] ||= { text: "", done: false };
  state.mealsByDate[key][id].text = event.target.value;
  saveState();
});

document.querySelector("#refresh-meal-ideas").addEventListener("click", () => {
  const key = dateKey();
  state.mealRecommendationsByDate[key] = ((state.mealRecommendationsByDate[key] ?? 0) + 1) % mealRecommendationSets.length;
  saveState(); renderMealRecommendations(); showToast("Fresh meal ideas ready");
});

document.querySelector("#meal-photo-input").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    setMealPhoto(await compressMealPhoto(file));
    showToast("Meal photo added privately");
  } catch (error) {
    showToast(error.message);
    setMealPhoto();
  }
});

document.querySelector("#remove-meal-photo").addEventListener("click", () => setMealPhoto());
document.querySelector("#estimate-meal").addEventListener("click", estimateMeal);
document.querySelector("#meal-estimate-form").addEventListener("submit", event => {
  event.preventDefault();
  const description = document.querySelector("#meal-description").value.trim();
  const calories = Number(document.querySelector("#meal-calories").value);
  if (!description || !Number.isFinite(calories)) return;
  const key = dateKey();
  state.mealLogsByDate[key] ||= [];
  state.mealLogsByDate[key].unshift({
    id: String(Date.now()),
    description,
    calories,
    protein: Number(document.querySelector("#meal-protein").value || 0),
    carbs: Number(document.querySelector("#meal-carbs").value || 0),
    fat: Number(document.querySelector("#meal-fat").value || 0),
    portion: document.querySelector("#meal-portion").value,
    photo: currentMealPhoto,
    createdAt: new Date().toISOString()
  });
  try {
    markActivity();
  } catch {
    state.mealLogsByDate[key][0].photo = "";
    markActivity();
    showToast("Meal saved without its photo because device storage is full");
  }
  event.currentTarget.reset();
  document.querySelector("#meal-portion").value = "1";
  document.querySelector("#estimate-note").textContent = "Estimates are approximate. Oils, sauces, recipes, and portions can change the result.";
  setMealPhoto(); renderMealLog(); showToast("Meal added to today");
});

document.querySelectorAll("[data-mood]").forEach(button => button.addEventListener("click", () => {
  state.mood = button.dataset.mood;
  markActivity(); renderProgress();
}));

document.querySelector("#save-reflection").addEventListener("click", () => {
  state.reflection = document.querySelector("#reflection").value.trim();
  markActivity();
  const message = document.querySelector("#saved-message");
  message.textContent = state.reflection ? "Saved. That's a win worth noticing." : "Your reflection was cleared.";
});

document.querySelector("#reset-workouts").addEventListener("click", () => {
  state.completedWorkouts = {};
  saveState(); renderAll(); showToast("This week's plan has been reset");
});

function openSettings() {
  const form = document.querySelector("#settings-form");
  form.elements.name.value = state.profile.name;
  form.elements.workoutDays.value = String(state.profile.workoutDays);
  form.elements.waterGoal.value = String(state.profile.waterGoal);
  document.querySelector("#settings-dialog").showModal();
}

document.querySelector("#open-settings").addEventListener("click", openSettings);
document.querySelector("#mobile-settings").addEventListener("click", openSettings);
document.querySelector("#settings-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  state.profile = { name: String(data.get("name") || "").trim(), workoutDays: Number(data.get("workoutDays")), waterGoal: Number(data.get("waterGoal")) };
  saveState(); renderAll(); document.querySelector("#settings-dialog").close(); showToast("Your plan is updated");
});

document.querySelectorAll("dialog").forEach(dialog => dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
}));

const initialView = location.hash.replace("#", "");
renderAll();
if (["today", "workouts", "nutrition", "progress"].includes(initialView)) navigate(initialView);

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // The app still works normally if offline support is unavailable.
    });
  });
}
