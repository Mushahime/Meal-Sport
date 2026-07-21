// ---------- PROGRAMME — 8 semaines, 27 juillet → 20 septembre 2026 ----------

const START_DATE = new Date(2026, 6, 27); // 27 juillet 2026 (mois 0-index)
const TOTAL_WEEKS = 8;
const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
const DAY_ABBR = { Lundi: "LUN", Mardi: "MAR", Mercredi: "MER", Jeudi: "JEU", Vendredi: "VEN", Samedi: "SAM", Dimanche: "DIM" };

const CAT = {
  VEG: "Fruits & Légumes",
  CARB: "Féculents & céréales",
  PROT: "Protéines",
  DAIRY: "Produits laitiers",
  OTHER: "Épicerie & autres",
};
const CAT_ORDER = [CAT.VEG, CAT.CARB, CAT.PROT, CAT.DAIRY, CAT.OTHER];

// ---------- Pools de repas (variés, recombinés chaque semaine) ----------

const BREAKFASTS = [
  { desc: "Flocons d'avoine + skyr nature + fruits rouges + 1 c. à café de miel", kcal: 400,
    items: [{ n: "Flocons d'avoine", q: 50, u: "g", c: CAT.CARB }, { n: "Skyr nature", q: 150, u: "g", c: CAT.DAIRY }, { n: "Fruits rouges", q: 100, u: "g", c: CAT.VEG }, { n: "Miel", q: 1, u: "c.à.c", c: CAT.OTHER }] },
  { desc: "Pain complet + fromage blanc 0% + banane", kcal: 380,
    items: [{ n: "Pain complet", q: 2, u: "tr", c: CAT.CARB }, { n: "Fromage blanc 0%", q: 150, u: "g", c: CAT.DAIRY }, { n: "Banane", q: 1, u: "pc", c: CAT.VEG }] },
  { desc: "Œufs + demi avocat + pain complet", kcal: 410,
    items: [{ n: "Œufs", q: 2, u: "pc", c: CAT.PROT }, { n: "Avocat", q: 0.5, u: "pc", c: CAT.VEG }, { n: "Pain complet", q: 1, u: "tr", c: CAT.CARB }] },
  { desc: "Skyr + granola maison (avoine + amandes) + fruits rouges", kcal: 400,
    items: [{ n: "Skyr nature", q: 150, u: "g", c: CAT.DAIRY }, { n: "Flocons d'avoine", q: 30, u: "g", c: CAT.CARB }, { n: "Amandes", q: 10, u: "g", c: CAT.OTHER }, { n: "Fruits rouges", q: 80, u: "g", c: CAT.VEG }] },
  { desc: "Porridge banane-cannelle", kcal: 420,
    items: [{ n: "Flocons d'avoine", q: 50, u: "g", c: CAT.CARB }, { n: "Lait (ou végétal)", q: 200, u: "ml", c: CAT.DAIRY }, { n: "Banane", q: 1, u: "pc", c: CAT.VEG }, { n: "Cannelle", q: 1, u: "pincée", c: CAT.OTHER }] },
  { desc: "Pancakes protéinés (avoine + œuf + banane)", kcal: 420,
    items: [{ n: "Flocons d'avoine", q: 40, u: "g", c: CAT.CARB }, { n: "Œufs", q: 1, u: "pc", c: CAT.PROT }, { n: "Banane", q: 1, u: "pc", c: CAT.VEG }] },
  { desc: "Pain complet + œufs + fruit", kcal: 380,
    items: [{ n: "Pain complet", q: 2, u: "tr", c: CAT.CARB }, { n: "Œufs", q: 2, u: "pc", c: CAT.PROT }, { n: "Pomme", q: 1, u: "pc", c: CAT.VEG }] },
  { desc: "Fromage blanc + flocons d'avoine + pomme râpée + cannelle", kcal: 360,
    items: [{ n: "Fromage blanc 0%", q: 150, u: "g", c: CAT.DAIRY }, { n: "Flocons d'avoine", q: 30, u: "g", c: CAT.CARB }, { n: "Pomme", q: 1, u: "pc", c: CAT.VEG }, { n: "Cannelle", q: 1, u: "pincée", c: CAT.OTHER }] },
];

const MAINS = [
  { desc: "Poulet grillé + riz complet + brocolis", kcal: 550,
    items: [{ n: "Blanc de poulet", q: 150, u: "g", c: CAT.PROT }, { n: "Riz complet (cru)", q: 60, u: "g", c: CAT.CARB }, { n: "Brocolis", q: 200, u: "g", c: CAT.VEG }, { n: "Huile d'olive", q: 1, u: "c.à.s", c: CAT.OTHER }] },
  { desc: "Thon + quinoa + tomates & concombre", kcal: 520,
    items: [{ n: "Thon au naturel", q: 1, u: "boîte", c: CAT.PROT }, { n: "Quinoa (cru)", q: 50, u: "g", c: CAT.CARB }, { n: "Tomate", q: 1, u: "pc", c: CAT.VEG }, { n: "Concombre", q: 0.5, u: "pc", c: CAT.VEG }] },
  { desc: "Poulet + pâtes complètes + poivrons sautés", kcal: 550,
    items: [{ n: "Blanc de poulet", q: 150, u: "g", c: CAT.PROT }, { n: "Pâtes complètes (crues)", q: 70, u: "g", c: CAT.CARB }, { n: "Poivron", q: 1, u: "pc", c: CAT.VEG }] },
  { desc: "Saumon + riz complet + brocolis", kcal: 560,
    items: [{ n: "Saumon", q: 150, u: "g", c: CAT.PROT }, { n: "Riz complet (cru)", q: 60, u: "g", c: CAT.CARB }, { n: "Brocolis", q: 200, u: "g", c: CAT.VEG }] },
  { desc: "Lentilles + jambon blanc + carottes râpées", kcal: 500,
    items: [{ n: "Lentilles (cuites)", q: 150, u: "g", c: CAT.PROT }, { n: "Jambon blanc", q: 2, u: "tr", c: CAT.PROT }, { n: "Carotte", q: 2, u: "pc", c: CAT.VEG }] },
  { desc: "Cabillaud + patate douce + courgettes", kcal: 480,
    items: [{ n: "Cabillaud", q: 150, u: "g", c: CAT.PROT }, { n: "Patate douce", q: 200, u: "g", c: CAT.CARB }, { n: "Courgette", q: 1, u: "pc", c: CAT.VEG }] },
  { desc: "Bœuf haché maigre + riz complet + haricots verts", kcal: 540,
    items: [{ n: "Bœuf haché 5%", q: 120, u: "g", c: CAT.PROT }, { n: "Riz complet (cru)", q: 60, u: "g", c: CAT.CARB }, { n: "Haricots verts", q: 200, u: "g", c: CAT.VEG }] },
  { desc: "Crevettes + quinoa + poivron & courgette", kcal: 480,
    items: [{ n: "Crevettes", q: 150, u: "g", c: CAT.PROT }, { n: "Quinoa (cru)", q: 50, u: "g", c: CAT.CARB }, { n: "Poivron", q: 0.5, u: "pc", c: CAT.VEG }, { n: "Courgette", q: 0.5, u: "pc", c: CAT.VEG }] },
  { desc: "Omelette (3 œufs) + salade verte + pain complet", kcal: 450,
    items: [{ n: "Œufs", q: 3, u: "pc", c: CAT.PROT }, { n: "Salade verte", q: 1, u: "portion", c: CAT.VEG }, { n: "Pain complet", q: 1, u: "tr", c: CAT.CARB }] },
  { desc: "Poulet + patate douce rôtie + courgettes", kcal: 500,
    items: [{ n: "Blanc de poulet", q: 150, u: "g", c: CAT.PROT }, { n: "Patate douce", q: 200, u: "g", c: CAT.CARB }, { n: "Courgette", q: 1, u: "pc", c: CAT.VEG }] },
  { desc: "Dinde + pâtes complètes + tomates cerises", kcal: 530,
    items: [{ n: "Escalope de dinde", q: 150, u: "g", c: CAT.PROT }, { n: "Pâtes complètes (crues)", q: 70, u: "g", c: CAT.CARB }, { n: "Tomates cerises", q: 150, u: "g", c: CAT.VEG }] },
  { desc: "Thon + riz complet + salade verte", kcal: 500,
    items: [{ n: "Thon au naturel", q: 1, u: "boîte", c: CAT.PROT }, { n: "Riz complet (cru)", q: 60, u: "g", c: CAT.CARB }, { n: "Salade verte", q: 1, u: "portion", c: CAT.VEG }] },
  { desc: "Lentilles + saumon fumé + betterave", kcal: 490,
    items: [{ n: "Lentilles (cuites)", q: 150, u: "g", c: CAT.PROT }, { n: "Saumon fumé", q: 80, u: "g", c: CAT.PROT }, { n: "Betterave cuite", q: 100, u: "g", c: CAT.VEG }] },
  { desc: "Poulet + boulgour + poivrons grillés", kcal: 530,
    items: [{ n: "Blanc de poulet", q: 150, u: "g", c: CAT.PROT }, { n: "Boulgour (cru)", q: 60, u: "g", c: CAT.CARB }, { n: "Poivron", q: 1, u: "pc", c: CAT.VEG }] },
  { desc: "Steak haché 5% + riz complet + brocolis", kcal: 540,
    items: [{ n: "Steak haché 5%", q: 120, u: "g", c: CAT.PROT }, { n: "Riz complet (cru)", q: 60, u: "g", c: CAT.CARB }, { n: "Brocolis", q: 200, u: "g", c: CAT.VEG }] },
  { desc: "Cabillaud + quinoa + épinards", kcal: 480,
    items: [{ n: "Cabillaud", q: 150, u: "g", c: CAT.PROT }, { n: "Quinoa (cru)", q: 50, u: "g", c: CAT.CARB }, { n: "Épinards", q: 150, u: "g", c: CAT.VEG }] },
];

const COLLATIONS = [
  { desc: "2 œufs durs + 1 pomme", kcal: 220, items: [{ n: "Œufs", q: 2, u: "pc", c: CAT.PROT }, { n: "Pomme", q: 1, u: "pc", c: CAT.VEG }] },
  { desc: "Skyr + poignée d'amandes", kcal: 200, items: [{ n: "Skyr nature", q: 120, u: "g", c: CAT.DAIRY }, { n: "Amandes", q: 15, u: "g", c: CAT.OTHER }] },
  { desc: "Fromage blanc + 1 fruit", kcal: 150, items: [{ n: "Fromage blanc 0%", q: 120, u: "g", c: CAT.DAIRY }, { n: "Fruit de saison", q: 1, u: "pc", c: CAT.VEG }] },
  { desc: "1 pomme + poignée d'amandes", kcal: 180, items: [{ n: "Pomme", q: 1, u: "pc", c: CAT.VEG }, { n: "Amandes", q: 15, u: "g", c: CAT.OTHER }] },
  { desc: "Fruits secs + 1 fruit", kcal: 200, items: [{ n: "Fruits secs", q: 20, u: "g", c: CAT.VEG }, { n: "Fruit de saison", q: 1, u: "pc", c: CAT.VEG }] },
  { desc: "Skyr + fruits rouges", kcal: 170, items: [{ n: "Skyr nature", q: 120, u: "g", c: CAT.DAIRY }, { n: "Fruits rouges", q: 60, u: "g", c: CAT.VEG }] },
  { desc: "Banane + poignée d'amandes", kcal: 210, items: [{ n: "Banane", q: 1, u: "pc", c: CAT.VEG }, { n: "Amandes", q: 15, u: "g", c: CAT.OTHER }] },
  { desc: "Fromage blanc + 1 c. à café de miel + noix", kcal: 210, items: [{ n: "Fromage blanc 0%", q: 120, u: "g", c: CAT.DAIRY }, { n: "Miel", q: 1, u: "c.à.c", c: CAT.OTHER }, { n: "Noix", q: 15, u: "g", c: CAT.OTHER }] },
];

const TREATS = [
  { desc: "Pâtes bolognaise maison (viande maigre), portion contrôlée", kcal: 600, items: [{ n: "Pâtes complètes (crues)", q: 80, u: "g", c: CAT.CARB }, { n: "Bœuf haché 5%", q: 120, u: "g", c: CAT.PROT }, { n: "Sauce tomate", q: 200, u: "g", c: CAT.OTHER }] },
  { desc: "Curry de poulet léger maison + riz", kcal: 600, items: [{ n: "Blanc de poulet", q: 150, u: "g", c: CAT.PROT }, { n: "Riz complet (cru)", q: 70, u: "g", c: CAT.CARB }, { n: "Lait de coco light", q: 100, u: "ml", c: CAT.OTHER }] },
  { desc: "Pizza maison base fine, garniture légère", kcal: 650, items: [{ n: "Pâte à pizza fine", q: 1, u: "pc", c: CAT.CARB }, { n: "Jambon blanc", q: 2, u: "tr", c: CAT.PROT }, { n: "Fromage râpé allégé", q: 50, u: "g", c: CAT.DAIRY }] },
  { desc: "Burger maison (pain complet, steak haché 5%)", kcal: 620, items: [{ n: "Pain burger complet", q: 1, u: "pc", c: CAT.CARB }, { n: "Steak haché 5%", q: 130, u: "g", c: CAT.PROT }, { n: "Salade & tomate", q: 1, u: "portion", c: CAT.VEG }] },
];

function buildWeekMeals(weekIdx) {
  const week = [];
  for (let d = 0; d < 7; d++) {
    const petitDej = BREAKFASTS[(d + weekIdx * 3) % BREAKFASTS.length];
    const collation = COLLATIONS[(d + weekIdx * 3) % COLLATIONS.length];
    const lunchI = (d * 2 + weekIdx * 5) % MAINS.length;
    let dinnerI = (d * 2 + 1 + weekIdx * 5) % MAINS.length;
    if (dinnerI === lunchI) dinnerI = (dinnerI + 1) % MAINS.length;
    const dejeuner = MAINS[lunchI];
    const diner = d === 5 ? TREATS[weekIdx % TREATS.length] : MAINS[dinnerI];
    week.push({ day: DAYS[d], petitDej, dejeuner, collation, diner });
  }
  return week;
}

// ---------- Programme sportif — même créneau chaque semaine, volume progressif par bloc ----------
// bloc 0 = semaines 1-2, bloc 1 = semaines 3-4, bloc 2 = semaines 5-6, bloc 3 = semaines 7-8

function ex(name, kind, params) {
  return { name, kind, ...params };
}

// variants : le nom de l'exercice change à chaque bloc de 2 semaines (même créneau,
// même muscle ciblé) pour casser la routine — la progression numérique s'applique en plus.
function exVariant(names, kind, params) {
  return { variantNames: names, kind, ...params };
}

const SPORT_SKELETON = [
  {
    day: "Lundi",
    type: "Muscu maison — Full body",
    note: "Intensité moyenne. Repos 45-60s entre les séries.",
    duration: { range: [38, 45], inc: 3 },
    exercises: [
      ex("Échauffement (rotations, jumping jacks)", "fixed", { detail: "5 min" }),
      ex("Squats", "reps", { sets: 3, base: 18, inc: 2 }),
      ex("Pompes (genoux si besoin)", "repsRange", { sets: 3, range: [12, 15], inc: 2 }),
      exVariant(["Fentes avant alternées", "Fentes marchées", "Fentes bulgares (pied surélevé)", "Fentes avant en tempo lent"], "reps", { sets: 3, base: 14, inc: 1, suffix: "/jambe" }),
      ex("Gainage planche", "timeRange", { sets: 3, range: [40, 50], inc: 5 }),
      exVariant(["Superman (bas du dos)", "Bird-dog (gainage croisé)", "Superman avec tenue 2s", "Extensions dos + rotation"], "reps", { sets: 3, base: 14, inc: 1 }),
      exVariant(["Mountain climbers", "Jumping jacks", "Burpees sans saut", "Mountain climbers rapides"], "reps", { sets: 3, base: 24, inc: 3 }),
      ex("Étirements", "fixed", { detail: "5 min" }),
    ],
  },
  {
    day: "Mardi",
    type: "Course à pied — Footing léger",
    note: "Allure confortable, tu dois pouvoir parler en courant.",
    duration: { range: [32, 38], inc: 5 },
    exercises: [
      ex("Marche + échauffement dynamique", "fixed", { detail: "5 min" }),
      exVariant(["Footing allure facile, terrain plat", "Footing allure facile, terrain plat", "Footing + 4 accélérations douces de 20s à la fin", "Footing vallonné ou + 6 accélérations de 20s"], "durationRange", { range: [28, 32], inc: 4 }),
      ex("Retour au calme + étirements", "fixed", { detail: "5 min" }),
    ],
  },
  {
    day: "Mercredi",
    type: "Muscu maison — Haut du corps + gainage",
    note: "Séance plus courte, intensité moyenne.",
    duration: { range: [28, 33], inc: 3 },
    exercises: [
      ex("Échauffement épaules/bras", "fixed", { detail: "5 min" }),
      ex("Pompes", "reps", { sets: 3, base: 12, inc: 2 }),
      exVariant(["Dips sur chaise", "Extension triceps élastique/bouteilles", "Dips sur chaise, tempo lent 3s", "Pompes diamant (triceps)"], "reps", { sets: 3, base: 12, inc: 1 }),
      exVariant(["Rowing élastique ou serviette", "Rowing buste penché (bouteilles d'eau)", "Tirage élastique en porte", "Rowing unilatéral élastique"], "reps", { sets: 3, base: 14, inc: 1 }),
      ex("Planche latérale", "timeRange", { sets: 2, range: [25, 35], inc: 5, suffix: " / côté" }),
      ex("Crunchs", "reps", { sets: 3, base: 18, inc: 2 }),
    ],
  },
  {
    day: "Jeudi",
    type: "Course à pied — Fractionné",
    note: "On garde un effort raisonnable, mais le format évolue tous les 15 jours pour ne pas s'ennuyer.",
    duration: { range: [32, 35], inc: 2 },
    exercises: [
      ex("Footing lent (échauffement)", "fixed", { detail: "5 min" }),
      ex("Fractionné", "fractionne", {}),
      ex("Retour au calme", "fixed", { detail: "5 min" }),
    ],
  },
  {
    day: "Vendredi",
    type: "Muscu maison — Bas du corps & fessiers",
    note: "Intensité moyenne, bien sentir le muscle plutôt qu'aller vite.",
    duration: { range: [33, 40], inc: 3 },
    exercises: [
      ex("Échauffement (talons-fesses, montées de genoux)", "fixed", { detail: "5 min" }),
      ex("Squats sumo", "reps", { sets: 3, base: 18, inc: 2 }),
      exVariant(["Fentes arrière", "Fentes latérales", "Fentes bulgares (pied surélevé)", "Fentes arrière sautées, version douce"], "reps", { sets: 3, base: 14, inc: 1, suffix: "/jambe" }),
      ex("Pont fessier", "reps", { sets: 3, base: 18, inc: 2 }),
      ex("Gainage chaise (dos au mur)", "timeSingle", { sets: 3, base: 35, inc: 5 }),
      exVariant(["Montées sur pointe (mollets)", "Montées sur pointe unilatérales", "Montées sur pointe avec pause 2s", "Montées sur pointe rapides"], "reps", { sets: 3, base: 24, inc: 2 }),
    ],
  },
  {
    day: "Samedi",
    type: "Sortie tranquille (+ option salle)",
    note: "Course lente ou marche rapide, à ton rythme. Si tu as l'énergie et l'envie, tu peux ajouter une séance légère à la salle (Kley Asnières) : quelques machines guidées, charges modérées, sans chercher la performance.",
    duration: { range: [50, 65], inc: 8 },
    exercises: [
      ex("Course lente ou marche rapide", "durationRange", { range: [50, 65], inc: 8 }),
      ex("(Optionnel) Circuit machines guidées à la salle", "fixed", { detail: "20-30 min, charges légères" }),
      ex("Étirements généraux", "fixed", { detail: "5-10 min" }),
    ],
  },
  {
    day: "Dimanche",
    type: "Repos complet",
    note: "Jour de récupération. Un peu d'étirements ou une marche tranquille si tu en as envie, sinon repos total.",
    duration: { fixedText: "10-15 min (optionnel)" },
    exercises: [
      ex("Étirements généraux / mobilité douce", "fixed", { detail: "10-15 min" }),
    ],
  },
];

const BLOCK_LABELS = [
  "Bloc 1/4 — on pose les bases",
  "Bloc 2/4 — un peu plus de volume",
  "Bloc 3/4 — on continue à progresser",
  "Bloc 4/4 — dernière ligne droite",
];

function renderExerciseDetail(exercise, block) {
  switch (exercise.kind) {
    case "fixed":
      return exercise.detail;
    case "reps": {
      const v = exercise.base + block * exercise.inc;
      return `${exercise.sets} x ${v}${exercise.suffix || ""}`;
    }
    case "repsRange": {
      const a = exercise.range[0] + block * exercise.inc;
      const b = exercise.range[1] + block * exercise.inc;
      return `${exercise.sets} x ${a}-${b}${exercise.suffix || ""}`;
    }
    case "timeRange": {
      const a = exercise.range[0] + block * exercise.inc;
      const b = exercise.range[1] + block * exercise.inc;
      return `${exercise.sets} x ${a}-${b}s${exercise.suffix || ""}`;
    }
    case "timeSingle": {
      const v = exercise.base + block * exercise.inc;
      return `${exercise.sets} x ${v}s`;
    }
    case "durationRange": {
      const a = exercise.range[0] + block * exercise.inc;
      const b = exercise.range[1] + block * exercise.inc;
      return `${a}-${b} min`;
    }
    case "fractionne": {
      if (block < 2) {
        const n = 9 + block * 1;
        return `${n} x (1 min soutenu / 2 min lent)`;
      }
      const n = 7 + (block - 2) * 1;
      return `${n} x (1 min 30 soutenu / 2 min lent)`;
    }
    default:
      return "";
  }
}

function resolveExerciseName(exercise, block) {
  return exercise.variantNames ? exercise.variantNames[block] : exercise.name;
}

function renderSportDuration(duration, block) {
  if (duration.fixedText) return duration.fixedText;
  const a = duration.range[0] + block * duration.inc;
  const b = duration.range[1] + block * duration.inc;
  return `${a}-${b} min`;
}

function getWeekPlan(weekIdx) {
  const block = Math.floor(weekIdx / 2);
  const meals = buildWeekMeals(weekIdx);
  return SPORT_SKELETON.map((skeletonDay, i) => ({
    day: skeletonDay.day,
    sport: {
      type: skeletonDay.type,
      note: skeletonDay.note,
      duration: renderSportDuration(skeletonDay.duration, block),
      exercises: skeletonDay.exercises.map((exercise) => ({
        name: resolveExerciseName(exercise, block),
        detail: renderExerciseDetail(exercise, block),
      })),
    },
    meals: meals[i],
  }));
}

// ---------- Dates / semaine courante ----------

function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function addDays(d, n) {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

function fmtDate(d) {
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

function weekDateRange(weekIdx) {
  const start = addDays(START_DATE, weekIdx * 7);
  const end = addDays(start, 6);
  return `${fmtDate(start)} – ${fmtDate(end)}`;
}

const today = startOfDay(new Date());
const rawWeekIdx = Math.floor((today - START_DATE) / (7 * 86400000));
let currentWeekIndex = Math.min(Math.max(rawWeekIdx, 0), TOTAL_WEEKS - 1);
let todayDayIndex = -1;
if (rawWeekIdx >= 0 && rawWeekIdx < TOTAL_WEEKS) {
  todayDayIndex = Math.floor((today - START_DATE) / 86400000) % 7;
}
let currentDayIndex = todayDayIndex >= 0 ? todayDayIndex : 0;

// ---------- Icônes ----------

const ICONS = {
  sport: '<svg class="icon" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 10-12h-7l1-8z"/></svg>',
  meal: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 20c8 1 14-5 15-15-10 1-16 7-15 15z"/><path d="M5.5 18.5 17 7"/></svg>',
  chevronLeft: '<svg class="icon" viewBox="0 0 24 24"><path d="m15 4-8 8 8 8"/></svg>',
  chevronRight: '<svg class="icon" viewBox="0 0 24 24"><path d="m9 4 8 8-8 8"/></svg>',
};

// ---------- Stockage ----------

const STORAGE_KEYS = {
  groceries: "ms_groceries_checked_v2",
  workouts: "ms_workouts_done_v2",
  tdee: "ms_tdee_inputs",
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let checkedGroceries = loadJSON(STORAGE_KEYS.groceries, {});
let workoutsDone = loadJSON(STORAGE_KEYS.workouts, {});

function workoutKey(weekIdx, day) {
  return `S${weekIdx + 1}-${day}`;
}

// ---------- Tabs ----------

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// ---------- Sélecteur de semaine ----------

function renderWeekNav() {
  const container = document.getElementById("weekNav");
  const block = Math.floor(currentWeekIndex / 2);
  const isPast = today > addDays(START_DATE, TOTAL_WEEKS * 7 - 1);
  const isBeforeStart = today < START_DATE;
  let banner = "";
  if (isBeforeStart) banner = `Le programme démarre le ${fmtDate(START_DATE)} — tu peux déjà consulter la semaine 1.`;
  else if (isPast) banner = "Programme terminé — bravo pour ces 2 mois ! Relance un nouveau cycle si tu veux continuer.";

  container.innerHTML = `
    <div class="week-nav">
      <button class="week-arrow" id="weekPrev" ${currentWeekIndex === 0 ? "disabled" : ""}>${ICONS.chevronLeft}</button>
      <div class="week-info">
        <div class="week-title">Semaine ${currentWeekIndex + 1} / ${TOTAL_WEEKS}</div>
        <div class="week-dates">${weekDateRange(currentWeekIndex)} · ${BLOCK_LABELS[block]}</div>
      </div>
      <button class="week-arrow" id="weekNext" ${currentWeekIndex === TOTAL_WEEKS - 1 ? "disabled" : ""}>${ICONS.chevronRight}</button>
    </div>
    ${banner ? `<p class="hint week-banner">${banner}</p>` : ""}
  `;

  document.getElementById("weekPrev").addEventListener("click", () => {
    if (currentWeekIndex > 0) {
      currentWeekIndex--;
      currentDayIndex = 0;
      renderAll();
    }
  });
  document.getElementById("weekNext").addEventListener("click", () => {
    if (currentWeekIndex < TOTAL_WEEKS - 1) {
      currentWeekIndex++;
      currentDayIndex = 0;
      renderAll();
    }
  });
}

// ---------- Programme (jour) ----------

function renderDaySelector() {
  const container = document.getElementById("daySelector");
  container.innerHTML = "";
  DAYS.forEach((day, i) => {
    const done = !!workoutsDone[workoutKey(currentWeekIndex, day)];
    const isToday = currentWeekIndex === rawWeekIdx && i === todayDayIndex;
    const btn = document.createElement("button");
    btn.className = "day-stop" + (i === currentDayIndex ? " active" : "") + (done ? " done" : "") + (isToday ? " today" : "");
    btn.innerHTML = `<span class="dot">${DAY_ABBR[day]}</span><span class="label">${day}</span>`;
    btn.addEventListener("click", () => {
      currentDayIndex = i;
      renderDaySelector();
      renderDayContent();
    });
    container.appendChild(btn);
  });
}

function renderDayContent() {
  const weekPlan = getWeekPlan(currentWeekIndex);
  const day = weekPlan[currentDayIndex];
  const container = document.getElementById("dayContent");
  const kWorkout = workoutKey(currentWeekIndex, day.day);
  const isDone = !!workoutsDone[kWorkout];

  const exercisesHTML = day.sport.exercises
    .map((exercise) => `<li><span class="ex-name">${exercise.name}</span><span class="ex-detail">${exercise.detail}</span></li>`)
    .join("");

  const mealLabels = { petitDej: "Petit-déj", dejeuner: "Déjeuner", collation: "Collation", diner: "Dîner" };
  const mealsHTML = ["petitDej", "dejeuner", "collation", "diner"]
    .map((key) => {
      const m = day.meals[key];
      return `<div class="meal-row">
        <div class="meal-label">${mealLabels[key]}</div>
        <div class="meal-desc">${m.desc}</div>
        <div class="meal-kcal">~${m.kcal} kcal</div>
      </div>`;
    })
    .join("");

  container.innerHTML = `
    <div class="card">
      <div class="card-head">
        <span class="icon-badge">${ICONS.sport}</span>
        <h3>${day.sport.type}</h3>
        <span class="duration">${day.sport.duration}</span>
      </div>
      <p class="note">${day.sport.note}</p>
      <ul class="exercise-list">${exercisesHTML}</ul>
      <label class="workout-done-toggle">
        <input type="checkbox" id="workoutCheck" ${isDone ? "checked" : ""}>
        Séance faite aujourd'hui
      </label>
    </div>
    <div class="card">
      <div class="card-head meal">
        <span class="icon-badge">${ICONS.meal}</span>
        <h3>Repas du jour</h3>
      </div>
      ${mealsHTML}
    </div>
  `;

  document.getElementById("workoutCheck").addEventListener("change", (e) => {
    workoutsDone[kWorkout] = e.target.checked;
    saveJSON(STORAGE_KEYS.workouts, workoutsDone);
    renderDaySelector();
  });
}

// ---------- Liste de courses ----------

function formatQty(q) {
  if (Number.isInteger(q)) return String(q);
  return q.toFixed(1).replace(".", ",");
}

function aggregateGroceries(weekIdx) {
  const meals = buildWeekMeals(weekIdx);
  const map = new Map();
  const addItems = (items) => {
    items.forEach((item) => {
      const key = `${item.n}|${item.u}|${item.c}`;
      if (!map.has(key)) map.set(key, { ...item, q: 0 });
      map.get(key).q += item.q;
    });
  };
  meals.forEach((m) => {
    addItems(m.petitDej.items);
    addItems(m.dejeuner.items);
    addItems(m.collation.items);
    addItems(m.diner.items);
  });

  const grouped = {};
  CAT_ORDER.forEach((c) => (grouped[c] = []));
  [...map.values()].forEach((item) => {
    let qty = item.q;
    let unit = item.u;
    if (unit === "g" && qty >= 1000) { qty = qty / 1000; unit = "kg"; }
    if (unit === "ml" && qty >= 1000) { qty = qty / 1000; unit = "L"; }
    grouped[item.c].push({ name: item.n, qty: `${formatQty(qty)} ${unit}` });
  });
  Object.values(grouped).forEach((list) => list.sort((a, b) => a.name.localeCompare(b.name, "fr")));
  return grouped;
}

function itemKey(weekIdx, category, name) {
  return `S${weekIdx + 1}::${category}::${name}`;
}

function renderGroceries() {
  const container = document.getElementById("groceryList");
  const heading = document.getElementById("groceryWeekLabel");
  heading.textContent = `Semaine ${currentWeekIndex + 1} · ${weekDateRange(currentWeekIndex)}`;

  const grouped = aggregateGroceries(currentWeekIndex);
  container.innerHTML = "";

  CAT_ORDER.forEach((category) => {
    const items = grouped[category];
    if (!items.length) return;
    const catDiv = document.createElement("div");
    catDiv.className = "grocery-category";
    const title = document.createElement("h4");
    title.textContent = category;
    catDiv.appendChild(title);

    items.forEach((item) => {
      const key = itemKey(currentWeekIndex, category, item.name);
      const checked = !!checkedGroceries[key];

      const row = document.createElement("label");
      row.className = "grocery-item" + (checked ? " checked" : "");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = checked;
      checkbox.addEventListener("change", () => {
        checkedGroceries[key] = checkbox.checked;
        saveJSON(STORAGE_KEYS.groceries, checkedGroceries);
        row.classList.toggle("checked", checkbox.checked);
      });

      const span = document.createElement("span");
      span.textContent = item.name;

      const qty = document.createElement("span");
      qty.className = "qty";
      qty.textContent = item.qty;

      row.appendChild(checkbox);
      row.appendChild(span);
      row.appendChild(qty);
      catDiv.appendChild(row);
    });

    container.appendChild(catDiv);
  });
}

document.getElementById("resetCourses").addEventListener("click", () => {
  Object.keys(checkedGroceries).forEach((key) => {
    if (key.startsWith(`S${currentWeekIndex + 1}::`)) delete checkedGroceries[key];
  });
  saveJSON(STORAGE_KEYS.groceries, checkedGroceries);
  renderGroceries();
});

// ---------- Calculette TDEE ----------

const tdeeInputs = loadJSON(STORAGE_KEYS.tdee, null);
if (tdeeInputs) {
  document.getElementById("sexe").value = tdeeInputs.sexe;
  document.getElementById("age").value = tdeeInputs.age;
  document.getElementById("taille").value = tdeeInputs.taille;
  document.getElementById("poids").value = tdeeInputs.poids;
}

document.getElementById("tdeeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const sexe = document.getElementById("sexe").value;
  const age = parseFloat(document.getElementById("age").value);
  const taille = parseFloat(document.getElementById("taille").value);
  const poids = parseFloat(document.getElementById("poids").value);

  saveJSON(STORAGE_KEYS.tdee, { sexe, age, taille, poids });

  // Mifflin-St Jeor
  let bmr = 10 * poids + 6.25 * taille - 5 * age;
  bmr += sexe === "homme" ? 5 : -161;

  // Activité modérée : ~5 séances légères/semaine (course + muscu maison)
  const activityFactor = 1.45;
  const tdee = bmr * activityFactor;
  const target = tdee - 350; // déficit modéré, ~0.3-0.4 kg/semaine
  const protein = poids * 1.8;

  const resultDiv = document.getElementById("tdeeResult");
  resultDiv.innerHTML = `
    <div class="card">
      <div class="tdee-stat">
        <div class="value">${Math.round(bmr)}</div>
        <div class="label">Métabolisme de base (kcal)</div>
      </div>
      <div class="tdee-stat">
        <div class="value">${Math.round(tdee)}</div>
        <div class="label">Maintien avec activité (kcal)</div>
      </div>
      <div class="tdee-stat deficit">
        <div class="value">${Math.round(target)}</div>
        <div class="label">Cible sèche douce (kcal/j)</div>
      </div>
      <div class="tdee-stat">
        <div class="value">${Math.round(protein)} g</div>
        <div class="label">Protéines/jour conseillées</div>
      </div>
    </div>
    <p class="hint">Le programme fournit environ 1650-1800 kcal/jour en moyenne. Ajuste les portions (+ féculents si ta cible est plus haute, - si elle est plus basse) et pèse-toi une fois par semaine pour ajuster.</p>
  `;
});

document.getElementById("tdeeForm").dispatchEvent(new Event("submit"));

// ---------- Init ----------

function renderAll() {
  renderWeekNav();
  renderDaySelector();
  renderDayContent();
  renderGroceries();
}

renderAll();
