// Built-in exercise library. Coaches can also type any custom name in the builder.

export const MUSCLES = ["Chest", "Back", "Shoulders", "Biceps", "Triceps", "Quads", "Hamstrings", "Glutes", "Calves", "Core", "Full body", "Cardio"] as const;
export type Muscle = (typeof MUSCLES)[number];

export type LibraryExercise = { name: string; muscle: Muscle; equipment: string };

const BB = "Barbell";
const DB = "Dumbbell";
const CB = "Cable";
const MC = "Machine";
const BW = "Bodyweight";
const KB = "Kettlebell";

const x = (muscle: Muscle, equipment: string, names: string[]): LibraryExercise[] => names.map((name) => ({ name, muscle, equipment }));

export const EXERCISES: LibraryExercise[] = [
  ...x("Chest", BB, ["Bench press", "Incline bench press", "Decline bench press"]),
  ...x("Chest", DB, ["Dumbbell bench press", "Incline dumbbell press", "Dumbbell fly", "Incline dumbbell fly"]),
  ...x("Chest", CB, ["Cable fly", "Low-to-high cable fly"]),
  ...x("Chest", MC, ["Chest press machine", "Pec deck"]),
  ...x("Chest", BW, ["Push-up", "Deficit push-up", "Chest dip"]),

  ...x("Back", BB, ["Deadlift", "Barbell row", "Pendlay row", "T-bar row"]),
  ...x("Back", DB, ["One-arm dumbbell row", "Chest-supported dumbbell row", "Dumbbell pullover"]),
  ...x("Back", CB, ["Lat pulldown", "Close-grip lat pulldown", "Seated cable row", "Straight-arm pulldown", "Face pull"]),
  ...x("Back", MC, ["Assisted pull-up", "Machine row"]),
  ...x("Back", BW, ["Pull-up", "Chin-up", "Inverted row", "Back extension"]),

  ...x("Shoulders", BB, ["Overhead press", "Push press"]),
  ...x("Shoulders", DB, ["Dumbbell shoulder press", "Arnold press", "Lateral raise", "Rear delt fly", "Front raise", "Dumbbell shrug"]),
  ...x("Shoulders", CB, ["Cable lateral raise", "Cable rear delt fly"]),
  ...x("Shoulders", MC, ["Shoulder press machine", "Reverse pec deck"]),

  ...x("Biceps", BB, ["Barbell curl", "EZ-bar curl"]),
  ...x("Biceps", DB, ["Dumbbell curl", "Hammer curl", "Incline dumbbell curl", "Concentration curl"]),
  ...x("Biceps", CB, ["Cable curl", "Rope hammer curl"]),

  ...x("Triceps", BB, ["Close-grip bench press", "Skull crusher"]),
  ...x("Triceps", DB, ["Overhead dumbbell extension", "Dumbbell kickback"]),
  ...x("Triceps", CB, ["Triceps pushdown", "Rope pushdown", "Overhead cable extension"]),
  ...x("Triceps", BW, ["Bench dip", "Diamond push-up"]),

  ...x("Quads", BB, ["Back squat", "Front squat", "Box squat"]),
  ...x("Quads", DB, ["Goblet squat", "Walking lunge", "Reverse lunge", "Bulgarian split squat", "Step-up"]),
  ...x("Quads", MC, ["Leg press", "Leg extension", "Hack squat"]),
  ...x("Quads", BW, ["Bodyweight squat", "Wall sit", "Jump squat"]),

  ...x("Hamstrings", BB, ["Romanian deadlift", "Stiff-leg deadlift", "Good morning"]),
  ...x("Hamstrings", DB, ["Dumbbell Romanian deadlift", "Single-leg Romanian deadlift"]),
  ...x("Hamstrings", MC, ["Seated leg curl", "Lying leg curl"]),
  ...x("Hamstrings", BW, ["Nordic curl", "Glute-ham raise"]),

  ...x("Glutes", BB, ["Hip thrust", "Sumo deadlift"]),
  ...x("Glutes", DB, ["Dumbbell hip thrust", "Dumbbell sumo squat"]),
  ...x("Glutes", CB, ["Cable kickback", "Cable pull-through"]),
  ...x("Glutes", MC, ["Hip abduction machine", "Glute kickback machine"]),
  ...x("Glutes", BW, ["Glute bridge", "Single-leg glute bridge", "Frog pump", "Banded lateral walk"]),

  ...x("Calves", MC, ["Standing calf raise", "Seated calf raise", "Leg press calf raise"]),
  ...x("Calves", BW, ["Bodyweight calf raise", "Single-leg calf raise"]),

  ...x("Core", BW, ["Plank", "Side plank", "Dead bug", "Bird dog", "Hanging knee raise", "Hanging leg raise", "Crunch", "Bicycle crunch", "Russian twist", "Mountain climber", "Ab wheel rollout"]),
  ...x("Core", CB, ["Cable crunch", "Pallof press", "Woodchop"]),

  ...x("Full body", KB, ["Kettlebell swing", "Kettlebell goblet squat", "Turkish get-up", "Kettlebell clean and press"]),
  ...x("Full body", BB, ["Power clean", "Barbell thruster"]),
  ...x("Full body", BW, ["Burpee", "Bear crawl", "Farmer's carry"]),

  ...x("Cardio", MC, ["Treadmill run", "Incline walk", "Stationary bike", "Rowing machine", "Stair climber", "Elliptical", "Ski erg"]),
  ...x("Cardio", BW, ["Jump rope", "Box jump", "Sprint intervals", "Shuttle run"]),
];

export function searchExercises(query: string, muscle: Muscle | "All", equipment: string = "All"): LibraryExercise[] {
  const q = query.trim().toLowerCase();
  return EXERCISES.filter(
    (e) => (muscle === "All" || e.muscle === muscle) && (equipment === "All" || e.equipment === equipment) && (!q || e.name.toLowerCase().includes(q) || e.equipment.toLowerCase().includes(q)),
  );
}

export const muscleOf = (name: string): Muscle | undefined => EXERCISES.find((e) => e.name.toLowerCase() === name.trim().toLowerCase())?.muscle;

/** "2:00" style label for a rest period in seconds. */
export const restLabel = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

export const REST_OPTIONS = [0, 30, 45, 60, 90, 120, 150, 180, 240, 300];

export const EQUIPMENT = Array.from(new Set(EXERCISES.map((e) => e.equipment)));

export const equipmentOf = (name: string): string | undefined => EXERCISES.find((e) => e.name.toLowerCase() === name.trim().toLowerCase())?.equipment;

/** Unique equipment a workout needs, taken from the library. Custom exercises add nothing. */
export const equipmentFor = (names: string[]): string[] => Array.from(new Set(names.map(equipmentOf).filter((e): e is string => !!e && e !== "Bodyweight")));

/** Rough session length: about 45s of work per set plus the rest period. */
export function estimateMinutes(ex: { sets: number; rest_sec?: number }[]): number {
  const secs = ex.reduce((t, e) => t + Math.max(1, e.sets) * (45 + (e.rest_sec ?? 0)), 0);
  return Math.max(5, Math.round(secs / 300) * 5);
}

/** Only http(s) links are shown to clients. */
export const safeUrl = (u?: string): string | null => (u && /^https?:\/\//i.test(u.trim()) ? u.trim() : null);
