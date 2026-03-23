const APP_KEY = "sameer_routine_tracker_static_v1";

const STORAGE_DEFAULT = {
  consentAccepted: false,
  auth: {
    passcode: "",
    displayName: "Sameer",
    rememberMe: true,
    loggedIn: false
  },
  profile: {
    startWeight: "76",
    targetProtein: "140-160g",
    targetCalories: "2100-2300",
    julyCalories: "1900-2100",
    targetWater: "3.0"
  },
  daily: {},
  weekly: {}
};

const monthPrograms = {
  April: {
    phase: "Form & Fat Loss",
    calories: "2100-2300",
    focus: "Learn form, build consistency, improve push-up and pull-up basics.",
    split: {
      "Push A": [
        "Barbell Bench Press — 4 x 8",
        "Incline Dumbbell Press — 3 x 10",
        "Seated Dumbbell Shoulder Press — 3 x 10",
        "Chest Press Machine — 3 x 12",
        "Lateral Raises — 3 x 15",
        "Bench/Incline Push-ups — 4 sets, stop 1 rep before failure"
      ],
      "Pull A": [
        "Lat Pulldown — 4 x 10",
        "Negative Pull-ups — 4 x 3, 5-second lowering",
        "Seated Cable Row — 3 x 10",
        "One-Arm Dumbbell Row — 3 x 10 each side",
        "Face Pulls — 3 x 15",
        "Dead Hangs — 3 x 20-30 sec"
      ],
      "Legs A": [
        "Goblet Squat — 4 x 12",
        "Romanian Deadlift — 3 x 10",
        "Leg Press — 3 x 12",
        "Walking Lunges — 3 x 10 each leg",
        "Leg Curl — 3 x 12",
        "Standing Calf Raises — 4 x 15"
      ],
      "Push B": [
        "Incline Bench / Incline DB Press — 4 x 8",
        "Flat Dumbbell Press — 3 x 10",
        "Machine Shoulder Press — 3 x 10",
        "Cable Flyes / Pec Deck — 3 x 12",
        "Tricep Pushdown — 3 x 12",
        "Knee Push-ups / Incline Push-ups — 3 sets close to failure"
      ],
      "Pull B": [
        "Wide-Grip Lat Pulldown — 4 x 10",
        "Assisted Pull-ups — 3 x 5-6",
        "Negative Pull-ups — 3 x 3",
        "Chest-Supported Row — 3 x 10",
        "Rear Delt Fly — 3 x 15",
        "Hammer Curls — 3 x 12"
      ],
      "Legs B + Core + Cardio": [
        "Barbell or Smith Squat — 4 x 10",
        "Romanian Deadlift — 3 x 10",
        "Bulgarian Split Squat — 3 x 8 each leg",
        "Leg Extension — 3 x 12",
        "Plank — 3 x 30-45 sec",
        "Hanging Knee Raises / Reverse Crunches — 3 x 12",
        "20-30 min brisk walk or incline treadmill"
      ],
      "OFF": [
        "Rest day",
        "Light walk",
        "Stretch",
        "Recover",
        "Meal prep"
      ]
    }
  },
  May: {
    phase: "Hypertrophy",
    calories: "2100-2300",
    focus: "Increase volume and build visible muscle while continuing fat loss.",
    split: {
      "Push A": [
        "Bench Press — 5 x 6-8",
        "Incline Dumbbell Press — 4 x 8-10",
        "Seated Shoulder Press — 4 x 8-10",
        "Chest Press Machine — 3 x 12",
        "Lateral Raises — 4 x 15",
        "Push-ups — 4 sets total, aim for 12-20 total reps"
      ],
      "Pull A": [
        "Lat Pulldown — 4 x 8-10",
        "Assisted Pull-ups — 4 x 5-6",
        "Negative Pull-ups — 4 x 3",
        "Cable Row — 4 x 10",
        "Face Pulls — 3 x 15",
        "Dead Hangs — 3 x 30 sec"
      ],
      "Legs A": [
        "Squat — 4 x 8-10",
        "Romanian Deadlift — 4 x 8-10",
        "Leg Press — 4 x 10",
        "Walking Lunges — 3 x 12 each leg",
        "Leg Curl — 3 x 12",
        "Calf Raises — 4 x 15-20"
      ],
      "Push B": [
        "Incline Bench — 4 x 8",
        "Flat Dumbbell Press — 4 x 8-10",
        "Arnold Press or Machine Press — 3 x 10",
        "Cable Flyes — 3 x 12-15",
        "Overhead Tricep Extension — 3 x 12",
        "Push-up Ladder — 1,2,3,4,3,2,1"
      ],
      "Pull B": [
        "Wide-Grip Pulldown — 4 x 8-10",
        "Assisted Pull-ups — 4 x 5",
        "Chest-Supported Row — 4 x 8-10",
        "Straight-Arm Pulldown — 3 x 12",
        "Rear Delt Fly — 3 x 15",
        "DB Curl or Hammer Curl — 3 x 12"
      ],
      "Legs B + Core + Cardio": [
        "Front Squat / Goblet Squat — 4 x 10",
        "RDL — 4 x 8",
        "Bulgarian Split Squat — 3 x 10 each leg",
        "Leg Extension — 3 x 15",
        "Plank — 3 x 45 sec",
        "Leg Raises — 3 x 12-15",
        "25-35 min brisk walk"
      ],
      "OFF": [
        "Rest day",
        "Light walk",
        "Stretch",
        "Recover",
        "Meal prep"
      ]
    }
  },
  June: {
    phase: "Strength",
    calories: "2100-2300",
    focus: "Build strength, especially bench press and pull-up ability.",
    split: {
      "Push A": [
        "Bench Press — 5 x 5",
        "Incline Dumbbell Press — 4 x 6-8",
        "Seated Shoulder Press — 4 x 6-8",
        "Machine Chest Press — 3 x 8-10",
        "Lateral Raises — 3 x 12",
        "Push-ups — 4 quality sets"
      ],
      "Pull A": [
        "Lat Pulldown — 4 x 8",
        "Assisted Pull-ups — 5 x 4-6",
        "Negative Pull-ups — 4 x 2-3 with 6-8 sec lowering",
        "Cable Row — 4 x 8",
        "Face Pulls — 3 x 12-15",
        "Dead Hangs — 4 x 30 sec"
      ],
      "Legs A": [
        "Back Squat — 5 x 5",
        "Romanian Deadlift — 4 x 6-8",
        "Leg Press — 3 x 8-10",
        "Walking Lunges — 3 x 10 each leg",
        "Leg Curl — 3 x 10",
        "Calf Raises — 4 x 15"
      ],
      "Push B": [
        "Paused Bench Press — 4 x 4-6",
        "Incline Press — 4 x 8",
        "Machine Shoulder Press — 3 x 8",
        "Cable Flyes — 3 x 12",
        "Tricep Pushdown — 3 x 10-12",
        "Push-up Volume Set — 3 sets"
      ],
      "Pull B": [
        "Lat Pulldown (heavy) — 4 x 8",
        "Pull-up Attempts — 3-5 singles before assisted work",
        "Assisted Pull-ups — 4 x 4-6",
        "Chest-Supported Row — 4 x 8",
        "Rear Delt Fly — 3 x 12-15",
        "Hammer Curl — 3 x 10-12"
      ],
      "Legs B + Core + Cardio": [
        "Front Squat / Hack Squat — 4 x 6-8",
        "RDL — 4 x 8",
        "Bulgarian Split Squat — 3 x 8 each leg",
        "Leg Extension — 3 x 12",
        "Plank — 3 x 60 sec",
        "Hanging Knee Raise — 3 x 12",
        "20-30 min brisk walk"
      ],
      "OFF": [
        "Rest day",
        "Light walk",
        "Stretch",
        "Recover",
        "Meal prep"
      ]
    }
  },
  July: {
    phase: "Final Cut",
    calories: "1900-2100",
    focus: "Reveal muscle, keep strength, improve conditioning, finish strong.",
    split: {
      "Push A": [
        "Bench Press — 4 x 4-6",
        "Incline Dumbbell Press — 3 x 8",
        "Seated Shoulder Press — 3 x 8",
        "Chest Press Machine — 3 x 10",
        "Lateral Raises — 3 x 15",
        "Push-ups — 1 max set + 2 back-off sets"
      ],
      "Pull A": [
        "Lat Pulldown — 4 x 8",
        "Pull-up Attempts — 4-5 sets",
        "Assisted Pull-ups — 3 x 5",
        "Cable Row — 3 x 10",
        "Face Pulls — 3 x 15",
        "Dead Hangs — 3 x 30-40 sec"
      ],
      "Legs A": [
        "Back Squat — 4 x 6",
        "Romanian Deadlift — 4 x 8",
        "Leg Press — 3 x 10",
        "Walking Lunges — 3 x 12 each leg",
        "Leg Curl — 3 x 12",
        "Calf Raises — 4 x 15-20"
      ],
      "Push B": [
        "Incline Bench Press — 4 x 6-8",
        "Flat Dumbbell Press — 3 x 8-10",
        "Machine Shoulder Press — 3 x 8-10",
        "Cable Flyes — 3 x 12",
        "Tricep Pushdown — 3 x 12",
        "Push-up EMOM — 8 minutes, 3-5 reps each minute"
      ],
      "Pull B": [
        "Wide-Grip Pulldown — 4 x 8-10",
        "Pull-up Attempts — 4 sets",
        "Assisted Pull-ups — 3 x 5",
        "Chest-Supported Row — 3 x 8-10",
        "Rear Delt Fly — 3 x 15",
        "DB Curls — 3 x 12"
      ],
      "Legs B + Core + Cardio": [
        "Goblet Squat or Front Squat — 4 x 10",
        "RDL — 3 x 10",
        "Bulgarian Split Squat — 3 x 10 each leg",
        "Leg Extension — 3 x 15",
        "Plank — 3 x 60 sec",
        "Leg Raises — 3 x 15",
        "30-40 min brisk walk / incline walk"
      ],
      "OFF": [
        "Rest day",
        "Light walk",
        "Stretch",
        "Recover",
        "Meal prep"
      ]
    }
  }
};

const nutritionTemplates = {
  breakfast: [
    "4 eggs + 2 slices wholegrain bread + fruit",
    "250g Greek yogurt + oats + banana + cinnamon",
    "3 boiled eggs + yogurt + apple",
    "Oats with milk + 2 boiled eggs"
  ],
  batchMeals: [
    "Halal Chicken Rice Tray",
    "Lean Ground Beef Pasta Pot",
    "Lentil & Chicken One-Pot Stew"
  ],
  snacks: [
    "2 boiled eggs + fruit",
    "Greek yogurt + banana",
    "Apple + peanut butter",
    "Almonds + yogurt",
    "Cottage cheese + fruit"
  ]
};

const fullSchedule = [
  ["2026-04-01","Push A"],["2026-04-02","Pull A"],["2026-04-03","Legs A"],["2026-04-04","Push B"],["2026-04-05","OFF"],
  ["2026-04-06","Pull B"],["2026-04-07","Legs B + Core + Cardio"],["2026-04-08","Push A"],["2026-04-09","Pull A"],["2026-04-10","Legs A"],["2026-04-11","Push B"],["2026-04-12","OFF"],
  ["2026-04-13","Pull B"],["2026-04-14","Legs B + Core + Cardio"],["2026-04-15","Push A"],["2026-04-16","Pull A"],["2026-04-17","Legs A"],["2026-04-18","Push B"],["2026-04-19","OFF"],
  ["2026-04-20","Pull B"],["2026-04-21","Legs B + Core + Cardio"],["2026-04-22","Push A"],["2026-04-23","Pull A"],["2026-04-24","Legs A"],["2026-04-25","Push B"],["2026-04-26","OFF"],
  ["2026-04-27","Pull B"],["2026-04-28","Legs B + Core + Cardio"],["2026-04-29","Push A"],["2026-04-30","Pull A"],

  ["2026-05-01","Legs A"],["2026-05-02","Push B"],["2026-05-03","OFF"],
  ["2026-05-04","Pull B"],["2026-05-05","Legs B + Core + Cardio"],["2026-05-06","Push A"],["2026-05-07","Pull A"],["2026-05-08","Legs A"],["2026-05-09","Push B"],["2026-05-10","OFF"],
  ["2026-05-11","Pull B"],["2026-05-12","Legs B + Core + Cardio"],["2026-05-13","Push A"],["2026-05-14","Pull A"],["2026-05-15","Legs A"],["2026-05-16","Push B"],["2026-05-17","OFF"],
  ["2026-05-18","Pull B"],["2026-05-19","Legs B + Core + Cardio"],["2026-05-20","Push A"],["2026-05-21","Pull A"],["2026-05-22","Legs A"],["2026-05-23","Push B"],["2026-05-24","OFF"],
  ["2026-05-25","Pull B"],["2026-05-26","Legs B + Core + Cardio"],["2026-05-27","Push A"],["2026-05-28","Pull A"],["2026-05-29","Legs A"],["2026-05-30","Push B"],["2026-05-31","OFF"],

  ["2026-06-01","Pull B"],["2026-06-02","Legs B + Core + Cardio"],["2026-06-03","Push A"],["2026-06-04","Pull A"],["2026-06-05","Legs A"],["2026-06-06","Push B"],["2026-06-07","OFF"],
  ["2026-06-08","Pull B"],["2026-06-09","Legs B + Core + Cardio"],["2026-06-10","Push A"],["2026-06-11","Pull A"],["2026-06-12","Legs A"],["2026-06-13","Push B"],["2026-06-14","OFF"],
  ["2026-06-15","Pull B"],["2026-06-16","Legs B + Core + Cardio"],["2026-06-17","Push A"],["2026-06-18","Pull A"],["2026-06-19","Legs A"],["2026-06-20","Push B"],["2026-06-21","OFF"],
  ["2026-06-22","Pull B"],["2026-06-23","Legs B + Core + Cardio"],["2026-06-24","Push A"],["2026-06-25","Pull A"],["2026-06-26","Legs A"],["2026-06-27","Push B"],["2026-06-28","OFF"],
  ["2026-06-29","Pull B"],["2026-06-30","Legs B + Core + Cardio"],

  ["2026-07-01","Push A"],["2026-07-02","Pull A"],["2026-07-03","Legs A"],["2026-07-04","Push B"],["2026-07-05","OFF"],
  ["2026-07-06","Pull B"],["2026-07-07","Legs B + Core + Cardio"],["2026-07-08","Push A"],["2026-07-09","Pull A"],["2026-07-10","Legs A"],["2026-07-11","Push B"],["2026-07-12","OFF"],
  ["2026-07-13","Pull B"],["2026-07-14","Legs B + Core + Cardio"],["2026-07-15","Push A"],["2026-07-16","Pull A"],["2026-07-17","Legs A"],["2026-07-18","Push B"],["2026-07-19","OFF"],
  ["2026-07-20","Pull B"],["2026-07-21","Legs B + Core + Cardio"],["2026-07-22","Push A"],["2026-07-23","Pull A"],["2026-07-24","Legs A"],["2026-07-25","Push B"],["2026-07-26","OFF"],
  ["2026-07-27","Pull B"],["2026-07-28","Legs B + Core + Cardio"],["2026-07-29","Push A"],["2026-07-30","Pull A"],["2026-07-31","Legs A"]
].map(([date, workout]) => ({ date, workout }));

function getStoredApp() {
  try {
    const raw = localStorage.getItem(APP_KEY);
    return raw ? deepMerge(STORAGE_DEFAULT, JSON.parse(raw)) : structuredClone(STORAGE_DEFAULT);
  } catch {
    return structuredClone(STORAGE_DEFAULT);
  }
}

function saveApp(app) {
  localStorage.setItem(APP_KEY, JSON.stringify(app));
}

function deepMerge(base, extra) {
  const out = structuredClone(base);
  for (const key in extra) {
    if (
      typeof out[key] === "object" &&
      out[key] !== null &&
      !Array.isArray(out[key]) &&
      typeof extra[key] === "object" &&
      extra[key] !== null &&
      !Array.isArray(extra[key])
    ) {
      out[key] = deepMerge(out[key], extra[key]);
    } else {
      out[key] = extra[key];
    }
  }
  return out;
}

function monthName(dateString) {
  return new Date(dateString + "T12:00:00").toLocaleDateString(undefined, { month: "long" });
}

function formatDate(dateString) {
  return new Date(dateString + "T12:00:00").toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function getWeekKey(dateString) {
  const date = new Date(dateString + "T12:00:00");
  const firstJan = new Date(date.getFullYear(), 0, 1);
  const diff = Math.floor((date - firstJan) / (24 * 60 * 60 * 1000)) + 1;
  const week = Math.ceil(diff / 7);
  return `${date.getFullYear()}-W${String(week).padStart(2, "0")}`;
}

function workoutTemplateFor(workout) {
  switch (workout) {
    case "Push A":
      return ["Bench Press","Incline DB Press","Shoulder Press","Chest Press Machine","Lateral Raises","Push-up Practice"];
    case "Pull A":
      return ["Lat Pulldown","Negative/Assisted Pull-ups","Cable/Seated Row","One-Arm DB Row","Face Pulls","Dead Hangs"];
    case "Legs A":
      return ["Squat or Goblet Squat","Romanian Deadlift","Leg Press","Walking Lunges","Leg Curl","Standing Calf Raises"];
    case "Push B":
      return ["Incline Bench / Incline DB Press","Flat DB Press","Machine Shoulder Press","Cable Fly / Pec Deck","Tricep Exercise","Push-up Finisher"];
    case "Pull B":
      return ["Wide-Grip Pulldown","Assisted Pull-ups / Pull-up Attempts","Chest-Supported Row","Rear Delt Fly","Hammer / DB Curls"];
    case "Legs B + Core + Cardio":
      return ["Front/Goblet/Smith Squat","Romanian Deadlift","Bulgarian Split Squat","Leg Extension","Plank","Leg Raises / Knee Raises","20-40 min brisk walk / incline walk"];
    default:
      return ["Recovery","Mobility","Easy walk","Meal prep","Hydrate well"];
  }
}

function getDefaultDaily(date, workout) {
  const exercises = {};
  workoutTemplateFor(workout).forEach(x => exercises[x] = false);
  return {
    date,
    workout,
    completedWorkout: false,
    workoutExercises: exercises,
    mealsOnPlan: false,
    breakfastText: "",
    lunchText: "",
    dinnerText: "",
    snacksText: "",
    breakfastCalories: "",
    lunchCalories: "",
    dinnerCalories: "",
    snacksCalories: "",
    waterLiters: "",
    sleepHours: "",
    notes: "",
    mood: "",
    bodyWeight: ""
  };
}

function getDefaultWeekly(weekKey) {
  return {
    weekKey,
    bodyWeight: "",
    waist: "",
    chest: "",
    arm: "",
    thigh: "",
    maxPushups: "",
    maxPullups: "",
    benchWeight: "",
    latPulldownWeight: "",
    squatWeight: "",
    workoutsCompleted: "",
    mealsStayedOnPlan: "",
    averageWater: "",
    averageSleep: "",
    energy: "",
    hunger: "",
    stress: "",
    frontPhoto: false,
    sidePhoto: false,
    mirrorCheck: "",
    improved: "",
    fixNextWeek: ""
  };
}

let state = {
  app: getStoredApp(),
  selectedDate: fullSchedule[0].date,
  activeTab: "today"
};

function getSelectedSchedule() {
  return fullSchedule.find(d => d.date === state.selectedDate) || fullSchedule[0];
}

function getCurrentMonthProgram() {
  return monthPrograms[monthName(state.selectedDate)];
}

function getDailyRecord() {
  const item = getSelectedSchedule();
  return state.app.daily[state.selectedDate] || getDefaultDaily(item.date, item.workout);
}

function getWeeklyRecord() {
  const key = getWeekKey(state.selectedDate);
  return state.app.weekly[key] || getDefaultWeekly(key);
}

function setApp(mutator) {
  const next = mutator(structuredClone(state.app));
  state.app = next;
  saveApp(state.app);
  render();
}

function dailyCalories(record) {
  return ["breakfastCalories","lunchCalories","dinnerCalories","snacksCalories"]
    .map(k => Number(record[k] || 0))
    .reduce((a,b) => a + b, 0);
}

function totalTrackedDays() {
  return Object.values(state.app.daily).filter(d => d.completedWorkout || d.mealsOnPlan).length;
}

function totalWorkoutDays() {
  return Object.values(state.app.daily).filter(d => d.completedWorkout).length;
}

function totalMealDays() {
  return Object.values(state.app.daily).filter(d => d.mealsOnPlan).length;
}

function progressPercent() {
  return Math.round((totalTrackedDays() / fullSchedule.length) * 100);
}

function exportData() {
  const blob = new Blob([JSON.stringify(state.app, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "sameer-routine-tracker-backup.json";
  a.click();
  URL.revokeObjectURL(url);
}

function clearEverything() {
  if (!confirm("Delete all saved progress, passcode, and local data from this browser?")) return;
  localStorage.removeItem(APP_KEY);
  state.app = structuredClone(STORAGE_DEFAULT);
  state.selectedDate = fullSchedule[0].date;
  state.activeTab = "today";
  render();
}

function updateDailyField(key, value) {
  setApp(app => {
    const sel = getSelectedSchedule();
    const current = app.daily[state.selectedDate] || getDefaultDaily(sel.date, sel.workout);
    app.daily[state.selectedDate] = { ...current, [key]: value };
    return app;
  });
}

function updateExercise(key, checked) {
  setApp(app => {
    const sel = getSelectedSchedule();
    const current = app.daily[state.selectedDate] || getDefaultDaily(sel.date, sel.workout);
    app.daily[state.selectedDate] = {
      ...current,
      workoutExercises: {
        ...current.workoutExercises,
        [key]: checked
      }
    };
    return app;
  });
}

function updateWeeklyField(key, value) {
  setApp(app => {
    const weekKey = getWeekKey(state.selectedDate);
    const current = app.weekly[weekKey] || getDefaultWeekly(weekKey);
    app.weekly[weekKey] = { ...current, [key]: value };
    return app;
  });
}

function setLoggedIn(loggedIn) {
  setApp(app => {
    app.auth.loggedIn = loggedIn;
    return app;
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function authView() {
  const app = state.app;

  if (!app.consentAccepted) {
    return `
      <div class="center-wrap">
        <div class="auth-card card card-pad">
          <h2 class="card-title">Routine Tracker Privacy Notice</h2>
          <p class="card-sub">This app stores your progress on this browser using local storage so your data stays saved until you clear site data or delete browser storage.</p>
          <div class="spacer"></div>
          <div class="notice">
            This is a browser-only website. Your passcode is private on this device, but it is not the same as a secure server-backed login.
          </div>
          <div class="spacer"></div>
          <button class="btn btn-primary" id="acceptConsentBtn">Accept cookies & local storage</button>
        </div>
      </div>
    `;
  }

  if (!app.auth.passcode) {
    return `
      <div class="center-wrap">
        <div class="auth-card card card-pad">
          <h2 class="card-title">Create your private login</h2>
          <p class="card-sub">Set your name and a passcode for this device. The app will remember your data unless you clear browser storage.</p>
          <div class="spacer"></div>

          <label class="label">Display name</label>
          <input class="input" id="registerName" value="${escapeHtml(app.auth.displayName || "Sameer")}" placeholder="Sameer" />

          <div class="spacer"></div>
          <label class="label">Passcode</label>
          <input class="input" id="registerPass" type="password" placeholder="Create passcode" />

          <div class="spacer"></div>
          <div class="list-box">
            <div class="row-between">
              <div>
                <strong>Remember me on this browser</strong>
                <div class="small">Your data still stays saved even if you log out.</div>
              </div>
              <input class="switch" id="registerRemember" type="checkbox" checked />
            </div>
          </div>

          <div class="spacer"></div>
          <button class="btn btn-primary" id="registerBtn">Create my tracker</button>
        </div>
      </div>
    `;
  }

  if (!app.auth.loggedIn) {
    return `
      <div class="center-wrap">
        <div class="auth-card card card-pad">
          <h2 class="card-title">Welcome back, ${escapeHtml(app.auth.displayName)}</h2>
          <p class="card-sub">Enter your passcode to open your saved 4-month routine tracker.</p>

          <div class="spacer"></div>
          <label class="label">Passcode</label>
          <input class="input" id="loginPass" type="password" placeholder="Enter passcode" />

          <div class="spacer"></div>
          <div class="list-box">
            <div class="row-between">
              <div>
                <strong>Remember me</strong>
                <div class="small">This keeps you signed in on this browser.</div>
              </div>
              <input class="switch" id="loginRemember" type="checkbox" ${app.auth.rememberMe ? "checked" : ""} />
            </div>
          </div>

          <div class="spacer"></div>
          <button class="btn btn-primary" id="loginBtn">Log in</button>
        </div>
      </div>
    `;
  }

  return mainView();
}

function mainView() {
  const app = state.app;
  const selected = getSelectedSchedule();
  const month = monthName(state.selectedDate);
  const program = getCurrentMonthProgram();
  const daily = getDailyRecord();
  const weekly = getWeeklyRecord();
  const totalCals = dailyCalories(daily);

  return `
    <div class="container">
      <div class="hero">
        <aside class="sidebar">
          <div class="card card-pad">
            <h2 class="card-title">${escapeHtml(app.auth.displayName)}'s Cut Tracker</h2>
            <p class="card-sub">April 1, 2026 → July 31, 2026</p>

            <div class="stat-grid">
              <div class="stat">
                <div class="stat-label">Days tracked</div>
                <div class="stat-value">${totalTrackedDays()}/${fullSchedule.length}</div>
              </div>
              <div class="stat">
                <div class="stat-label">Workouts done</div>
                <div class="stat-value">${totalWorkoutDays()}</div>
              </div>
              <div class="stat">
                <div class="stat-label">Meal days</div>
                <div class="stat-value">${totalMealDays()}</div>
              </div>
              <div class="stat">
                <div class="stat-label">Plan progress</div>
                <div class="stat-value">${progressPercent()}%</div>
              </div>
            </div>

            <div class="progress-wrap">
              <div class="progress-label">
                <span>Overall progress</span>
                <span>${progressPercent()}%</span>
              </div>
              <div class="progress"><div style="width:${progressPercent()}%"></div></div>
            </div>

            <div class="spacer"></div>
            <div class="small"><b style="color:white">Protein:</b> ${app.profile.targetProtein}</div>
            <div class="small"><b style="color:white">April–June calories:</b> ${app.profile.targetCalories}</div>
            <div class="small"><b style="color:white">July calories:</b> ${app.profile.julyCalories}</div>
            <div class="small"><b style="color:white">Water target:</b> ${app.profile.targetWater}L/day</div>

            <div class="btn-row">
              <button class="btn btn-secondary" id="exportBtn">Export backup</button>
              <button class="btn btn-secondary" id="logoutBtn">Log out</button>
              <button class="btn btn-danger" id="clearBtn">Delete all saved data</button>
            </div>
          </div>
        </aside>

        <main>
          <div class="card top-banner">
            <div>
              <div class="badges">
                <span class="badge">${month}</span>
                <span class="badge">${program.phase}</span>
              </div>
              <h1 class="banner-title">4-Month Routine Control Center</h1>
              <p class="banner-sub">Track workouts, meals, calories, water, sleep, weekly body measurements, and your full April to July transformation plan in one place.</p>
            </div>

            <div class="banner-pills">
              <div class="pill"><small>Start weight</small><strong>${app.profile.startWeight} kg</strong></div>
              <div class="pill"><small>Water</small><strong>${app.profile.targetWater}L</strong></div>
              <div class="pill"><small>Focus</small><strong>${program.phase}</strong></div>
              <div class="pill"><small>Today</small><strong>${selected.workout}</strong></div>
            </div>
          </div>

          <section class="tabs">
            <div class="tab-buttons card">
              ${tabBtn("today","Today")}
              ${tabBtn("calendar","Calendar")}
              ${tabBtn("nutrition","Nutrition")}
              ${tabBtn("weekly","Weekly Check")}
              ${tabBtn("plan","Full Plan")}
            </div>

            <div class="tab-panel ${state.activeTab === "today" ? "active" : ""}" id="tab-today">
              <div class="grid-2">
                <div class="card section">
                  <h3 class="card-title">${formatDate(selected.date)}</h3>
                  <p class="card-sub">Today's assigned workout: ${selected.workout}</p>

                  <div class="spacer"></div>
                  <div class="day-nav">
                    <button class="btn btn-secondary" id="prevDayBtn">Previous day</button>
                    <button class="btn btn-secondary" id="nextDayBtn">Next day</button>
                  </div>

                  <div class="spacer"></div>
                  <div class="list-box">
                    <div class="row-between">
                      <strong>Workout completed</strong>
                      <input class="switch" id="completedWorkout" type="checkbox" ${daily.completedWorkout ? "checked" : ""} />
                    </div>
                    <div class="spacer"></div>
                    <div class="stack-sm">
                      ${(program.split[selected.workout] || []).map(ex => {
                        const key = Object.keys(daily.workoutExercises || {}).find(k => ex.startsWith(k)) || ex;
                        return `
                          <label class="check-line">
                            <input type="checkbox" class="exercise-check" data-key="${escapeHtml(key)}" ${daily.workoutExercises?.[key] ? "checked" : ""}>
                            <span>${escapeHtml(ex)}</span>
                          </label>
                        `;
                      }).join("")}
                    </div>
                  </div>

                  <div class="spacer"></div>
                  <div class="grid-2">
                    <div class="list-box">
                      <div class="row-between">
                        <strong>Meals stayed on plan</strong>
                        <input class="switch" id="mealsOnPlan" type="checkbox" ${daily.mealsOnPlan ? "checked" : ""} />
                      </div>

                      <div class="spacer"></div>
                      <label class="label">Breakfast</label>
                      <input class="input daily-field" data-field="breakfastText" value="${escapeHtml(daily.breakfastText)}" placeholder="What you ate" />
                      <div class="spacer"></div>
                      <input class="input daily-field" data-field="breakfastCalories" type="number" value="${escapeHtml(daily.breakfastCalories)}" placeholder="Breakfast calories" />

                      <div class="spacer"></div>
                      <label class="label">Lunch</label>
                      <input class="input daily-field" data-field="lunchText" value="${escapeHtml(daily.lunchText)}" placeholder="What you ate" />
                      <div class="spacer"></div>
                      <input class="input daily-field" data-field="lunchCalories" type="number" value="${escapeHtml(daily.lunchCalories)}" placeholder="Lunch calories" />

                      <div class="spacer"></div>
                      <label class="label">Dinner</label>
                      <input class="input daily-field" data-field="dinnerText" value="${escapeHtml(daily.dinnerText)}" placeholder="What you ate" />
                      <div class="spacer"></div>
                      <input class="input daily-field" data-field="dinnerCalories" type="number" value="${escapeHtml(daily.dinnerCalories)}" placeholder="Dinner calories" />

                      <div class="spacer"></div>
                      <label class="label">Snacks</label>
                      <input class="input daily-field" data-field="snacksText" value="${escapeHtml(daily.snacksText)}" placeholder="What you ate" />
                      <div class="spacer"></div>
                      <input class="input daily-field" data-field="snacksCalories" type="number" value="${escapeHtml(daily.snacksCalories)}" placeholder="Snack calories" />
                    </div>

                    <div class="stack">
                      <div class="calorie-box">
                        <div class="small">Today's calorie total</div>
                        <div class="calorie-total">${totalCals} kcal</div>
                        <div class="calorie-meta">Target for ${month}: ${program.calories} kcal</div>
                      </div>

                      <div class="list-box stack-sm">
                        <input class="input daily-field" data-field="waterLiters" type="number" step="0.1" value="${escapeHtml(daily.waterLiters)}" placeholder="Water liters" />
                        <input class="input daily-field" data-field="sleepHours" type="number" step="0.1" value="${escapeHtml(daily.sleepHours)}" placeholder="Sleep hours" />
                        <input class="input daily-field" data-field="mood" value="${escapeHtml(daily.mood)}" placeholder="Mood / energy" />
                        <input class="input daily-field" data-field="bodyWeight" type="number" step="0.1" value="${escapeHtml(daily.bodyWeight)}" placeholder="Morning body weight (kg)" />
                        <textarea class="textarea daily-field" data-field="notes" placeholder="Daily notes, wins, misses, hunger, soreness...">${escapeHtml(daily.notes)}</textarea>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="card section">
                  <h3 class="card-title">${month} focus</h3>
                  <p class="card-sub">${program.focus}</p>

                  <div class="spacer"></div>
                  <div class="phase-list">
                    <div class="mini"><b>Phase</b>${program.phase}</div>
                    <div class="mini"><b>Calories</b>${program.calories}</div>
                    <div class="mini"><b>Protein</b>${app.profile.targetProtein}</div>
                    <div class="mini"><b>Assigned day</b>${selected.workout}</div>
                  </div>

                  <div class="spacer"></div>
                  <div class="mini">
                    <b>Bench progress target</b>
                    <div class="small">April: 22.5 → 27.5 kg working sets</div>
                    <div class="small">May: 27.5 → 35 kg</div>
                    <div class="small">June: 35 → 42.5 kg</div>
                    <div class="small">July: 42.5 → 50 kg+ test</div>
                  </div>

                  <div class="spacer"></div>
                  <div class="mini">
                    <b>Body recomposition rules</b>
                    <ul>
                      <li>Sunday always off</li>
                      <li>Protein in every meal</li>
                      <li>Water daily</li>
                      <li>Don’t ego lift on bench</li>
                      <li>Don’t skip pull-up practice</li>
                      <li>Stay consistent for all 4 months</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div class="tab-panel ${state.activeTab === "calendar" ? "active" : ""}" id="tab-calendar">
              <div class="card section">
                <h3 class="card-title">Full calendar tracker</h3>
                <p class="card-sub">Tap any date to open it and mark your progress.</p>
                <div class="spacer"></div>
                <div class="calendar-columns">
                  ${["April","May","June","July"].map(m => `
                    <div class="month-col">
                      <div class="month-title">
                        <strong>${m}</strong>
                        <span class="badge">${monthPrograms[m].phase}</span>
                      </div>
                      <div class="month-scroll">
                        ${fullSchedule.filter(d => monthName(d.date) === m).map(day => {
                          const rec = state.app.daily[day.date] || getDefaultDaily(day.date, day.workout);
                          const done = rec.completedWorkout || rec.mealsOnPlan;
                          const active = state.selectedDate === day.date;
                          return `
                            <button class="day-card ${done ? "done" : ""} ${active ? "active" : ""}" data-date="${day.date}">
                              <div>${formatDate(day.date)}</div>
                              <div class="day-small">${day.workout}</div>
                            </button>
                          `;
                        }).join("")}
                      </div>
                    </div>
                  `).join("")}
                </div>
              </div>
            </div>

            <div class="tab-panel ${state.activeTab === "nutrition" ? "active" : ""}" id="tab-nutrition">
              <div class="grid-3">
                <div class="card section">
                  <h3 class="card-title">Breakfast rotation</h3>
                  <div class="stack-sm">
                    ${nutritionTemplates.breakfast.map(x => `<div class="list-box">${x}</div>`).join("")}
                  </div>
                </div>

                <div class="card section">
                  <h3 class="card-title">Batch-prep meals</h3>
                  <div class="stack-sm">
                    ${nutritionTemplates.batchMeals.map(x => `<div class="list-box">${x}</div>`).join("")}
                    <div class="list-box small">Portion idea: 150-200g protein source + 150-200g cooked carbs + big serving vegetables.</div>
                  </div>
                </div>

                <div class="card section">
                  <h3 class="card-title">Smart snacks</h3>
                  <div class="stack-sm">
                    ${nutritionTemplates.snacks.map(x => `<div class="list-box">${x}</div>`).join("")}
                  </div>
                </div>
              </div>

              <div class="spacer"></div>

              <div class="card section">
                <h3 class="card-title">Simple grocery list</h3>
                <p class="card-sub">100% halal, no seafood, no supplements, easy solo cooking.</p>
                <div class="spacer"></div>
                <div class="grid-4">
                  ${listBlock("Protein", ["Halal chicken breast","Chicken thighs","Lean ground beef","Eggs","Greek yogurt","Cottage cheese","Lentils","Milk"])}
                  ${listBlock("Carbs", ["Oats","Rice","Potatoes","Pasta","Wholegrain bread","Wraps","Fruit"])}
                  ${listBlock("Fats", ["Olive oil","Peanut butter","Almonds","Walnuts"])}
                  ${listBlock("Vegetables & flavor", ["Frozen mixed vegetables","Spinach","Onions","Carrots","Peppers","Cucumber","Paprika","Garlic powder"])}
                </div>
              </div>
            </div>

            <div class="tab-panel ${state.activeTab === "weekly" ? "active" : ""}" id="tab-weekly">
              <div class="card section">
                <h3 class="card-title">Saturday progress check</h3>
                <p class="card-sub">Saved by week key: ${getWeekKey(state.selectedDate)}</p>

                <div class="spacer"></div>
                <div class="grid-4">
                  ${weeklyInput("Body weight (kg)","bodyWeight",weekly.bodyWeight)}
                  ${weeklyInput("Waist (cm)","waist",weekly.waist)}
                  ${weeklyInput("Chest (cm)","chest",weekly.chest)}
                  ${weeklyInput("Arm (cm)","arm",weekly.arm)}
                  ${weeklyInput("Thigh (cm)","thigh",weekly.thigh)}
                  ${weeklyInput("Max push-ups","maxPushups",weekly.maxPushups)}
                  ${weeklyInput("Max pull-ups","maxPullups",weekly.maxPullups)}
                  ${weeklyInput("Bench working weight","benchWeight",weekly.benchWeight)}
                  ${weeklyInput("Lat pulldown weight","latPulldownWeight",weekly.latPulldownWeight)}
                  ${weeklyInput("Squat working weight","squatWeight",weekly.squatWeight)}
                  ${weeklyInput("Workouts completed /6","workoutsCompleted",weekly.workoutsCompleted)}
                  ${weeklyInput("Meals on plan /7","mealsStayedOnPlan",weekly.mealsStayedOnPlan)}
                  ${weeklyInput("Average water","averageWater",weekly.averageWater)}
                  ${weeklyInput("Average sleep","averageSleep",weekly.averageSleep)}
                  ${weeklyInput("Energy 1-10","energy",weekly.energy)}
                  ${weeklyInput("Hunger 1-10","hunger",weekly.hunger)}
                </div>

                <div class="spacer"></div>
                <div class="grid-2">
                  <div class="list-box stack-sm">
                    ${weeklyInput("Stress 1-10","stress",weekly.stress)}
                    ${weeklyInput("Mirror check summary","mirrorCheck",weekly.mirrorCheck)}
                  </div>

                  <div class="list-box">
                    <div class="row-between">
                      <span>Front photo taken</span>
                      <input class="switch weekly-check" data-field="frontPhoto" type="checkbox" ${weekly.frontPhoto ? "checked" : ""}>
                    </div>
                    <div class="spacer"></div>
                    <div class="row-between">
                      <span>Side photo taken</span>
                      <input class="switch weekly-check" data-field="sidePhoto" type="checkbox" ${weekly.sidePhoto ? "checked" : ""}>
                    </div>
                    <div class="spacer"></div>
                    <div class="small">Use this every Saturday: waist smaller, chest fuller, shoulders rounder, arms firmer, face leaner.</div>
                  </div>
                </div>

                <div class="spacer"></div>
                <label class="label">What improved this week?</label>
                <textarea class="textarea weekly-field" data-field="improved">${escapeHtml(weekly.improved)}</textarea>

                <div class="spacer"></div>
                <label class="label">What needs fixing next week?</label>
                <textarea class="textarea weekly-field" data-field="fixNextWeek">${escapeHtml(weekly.fixNextWeek)}</textarea>
              </div>
            </div>

            <div class="tab-panel ${state.activeTab === "plan" ? "active" : ""}" id="tab-plan">
              <div class="plan-grid">
                ${["April","May","June","July"].map(m => `
                  <div class="card section">
                    <h3 class="card-title">${m}</h3>
                    <p class="card-sub">${monthPrograms[m].phase} — ${monthPrograms[m].focus}</p>
                    <div class="spacer"></div>
                    <div class="stack-sm">
                      ${Object.entries(monthPrograms[m].split).map(([dayName, items]) => `
                        <div class="plan-day">
                          <h4>${dayName}</h4>
                          <ul>${items.map(i => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
                        </div>
                      `).join("")}
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  `;
}

function tabBtn(id, label) {
  return `<button class="tab-btn ${state.activeTab === id ? "active" : ""}" data-tab="${id}">${label}</button>`;
}

function listBlock(title, items) {
  return `
    <div class="list-box">
      <strong>${title}</strong>
      <ul>${items.map(i => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
    </div>
  `;
}

function weeklyInput(label, field, value) {
  return `
    <div>
      <label class="label">${label}</label>
      <input class="input weekly-field" data-field="${field}" value="${escapeHtml(value)}" />
    </div>
  `;
}

function render() {
  document.getElementById("app").innerHTML = authView();
  bindEvents();
}

function bindEvents() {
  const app = state.app;

  const acceptBtn = document.getElementById("acceptConsentBtn");
  if (acceptBtn) {
    acceptBtn.onclick = () => {
      setApp(next => {
        next.consentAccepted = true;
        return next;
      });
    };
  }

  const registerBtn = document.getElementById("registerBtn");
  if (registerBtn) {
    registerBtn.onclick = () => {
      const name = document.getElementById("registerName").value.trim() || "Sameer";
      const pass = document.getElementById("registerPass").value.trim();
      const remember = document.getElementById("registerRemember").checked;
      if (!pass) {
        alert("Create a passcode first.");
        return;
      }
      setApp(next => {
        next.auth.displayName = name;
        next.auth.passcode = pass;
        next.auth.rememberMe = remember;
        next.auth.loggedIn = true;
        return next;
      });
    };
  }

  const loginBtn = document.getElementById("loginBtn");
  if (loginBtn) {
    const input = document.getElementById("loginPass");
    loginBtn.onclick = () => {
      const pass = input.value;
      const remember = document.getElementById("loginRemember").checked;
      if (pass !== state.app.auth.passcode) {
        alert("Wrong passcode.");
        return;
      }
      setApp(next => {
        next.auth.loggedIn = true;
        next.auth.rememberMe = remember;
        return next;
      });
    };
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") loginBtn.click();
    });
  }

  if (!app.auth.loggedIn) return;

  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.onclick = () => {
      state.activeTab = btn.dataset.tab;
      render();
    };
  });

  const exportBtn = document.getElementById("exportBtn");
  if (exportBtn) exportBtn.onclick = exportData;

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.onclick = () => setLoggedIn(false);

  const clearBtn = document.getElementById("clearBtn");
  if (clearBtn) clearBtn.onclick = clearEverything;

  const prevDayBtn = document.getElementById("prevDayBtn");
  const nextDayBtn = document.getElementById("nextDayBtn");
  if (prevDayBtn && nextDayBtn) {
    const idx = fullSchedule.findIndex(d => d.date === state.selectedDate);
    prevDayBtn.onclick = () => {
      state.selectedDate = fullSchedule[Math.max(0, idx - 1)].date;
      render();
    };
    nextDayBtn.onclick = () => {
      state.selectedDate = fullSchedule[Math.min(fullSchedule.length - 1, idx + 1)].date;
      render();
    };
  }

  const completedWorkout = document.getElementById("completedWorkout");
  if (completedWorkout) {
    completedWorkout.onchange = e => updateDailyField("completedWorkout", e.target.checked);
  }

  const mealsOnPlan = document.getElementById("mealsOnPlan");
  if (mealsOnPlan) {
    mealsOnPlan.onchange = e => updateDailyField("mealsOnPlan", e.target.checked);
  }

  document.querySelectorAll(".exercise-check").forEach(el => {
    el.onchange = e => updateExercise(el.dataset.key, e.target.checked);
  });

  document.querySelectorAll(".daily-field").forEach(el => {
    const handler = () => updateDailyField(el.dataset.field, el.value);
    el.addEventListener("input", handler);
    el.addEventListener("change", handler);
  });

  document.querySelectorAll(".weekly-field").forEach(el => {
    const handler = () => updateWeeklyField(el.dataset.field, el.value);
    el.addEventListener("input", handler);
    el.addEventListener("change", handler);
  });

  document.querySelectorAll(".weekly-check").forEach(el => {
    el.onchange = e => updateWeeklyField(el.dataset.field, e.target.checked);
  });

  document.querySelectorAll(".day-card[data-date]").forEach(el => {
    el.onclick = () => {
      state.selectedDate = el.dataset.date;
      state.activeTab = "today";
      render();
    };
  });
}

render();