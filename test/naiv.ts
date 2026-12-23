// The naive solvers of the generated exercises (regeln.md §4): answers a learner could give without the page.
import type { Task } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/types.ts";

type Felder = Record<string, unknown>;

const TIEF = "₀₁₂₃₄₅₆₇₈₉";
const indizes = (text: string): number[] =>
  (text.match(/[₀-₉]+/g) ?? []).map((z) =>
    Number(
      z
        .split("")
        .map((c) => TIEF.indexOf(c))
        .join(""),
    ),
  );

/** koeffizient-finden: the largest and the first small number of the equation, and that of the asked formula. */
export function naivKoeffizient(task: Task): number[] {
  const g = task.values["g"] as Felder;
  const alle = indizes(String(g["gleichung"]));
  return [Math.max(1, ...alle), alle[0] ?? 1, Math.max(1, ...indizes(String(g["vor"])))];
}

/** atome-zaehlen: the number of particles, the small number, their sum. */
export function naivAtome(task: Task): number[] {
  const n = Number(task.values["n"]);
  const index = Number((task.values["g"] as Felder)["index"]);
  return [n, index, n + index];
}

/** gleichung-aufstellen: the largest and the first small number of the product, and 1. */
export function naivAufstellen(task: Task): number[] {
  const g = task.values["g"] as Felder;
  const alle = indizes(String(g["produkt"]));
  return [Math.max(1, ...alle), alle[0] ?? 1, 1];
}

/** gleichung-aus-text: the largest and the first small number in the text, and 1. */
export function naivText(task: Task): number[] {
  const alle = indizes(
    String(((task.values["g"] as Felder)["text"] as Felder)["de"] ?? (task.values["g"] as Felder)["text"]),
  );
  return [Math.max(1, ...alle), alle[0] ?? 1, 1];
}

// Chapter mol. The naive answers: numbers that stand in the task, their sum, or a fixed number.
const zahlen = (task: Task, name: string, felder: string[]): number[] =>
  felder.map((feld) => Number((task.values[name] as Felder)[feld]));

export const naivMol: Record<string, (task: Task) => number[]> = {
  "teilchen-aus-mol": (t) => [...zahlen(t, "s", ["n", "plusNA"]), 6.02],
  "mol-aus-teilchen": (t) => [...zahlen(t, "s", ["teilchen"]), 6.02, 1],
  "atome-im-mol": (t) => zahlen(t, "a", ["n", "index", "summe"]),
  atomzahl: (t) => [...zahlen(t, "a", ["n", "index", "summe"]), 6.02],
  "molare-masse-bestimmen": (t) => zahlen(t, "s", ["atome", "ohneIndex"]),
  "masse-aus-mol": (t) => zahlen(t, "p", ["n", "molar", "nPlusM"]),
  "mol-aus-masse": (t) => [...zahlen(t, "p", ["m", "molar"]), 1],
  "teilchen-aus-masse": (t) => [...zahlen(t, "p", ["m", "mMalNA"]), 6.02],
  "schritt-stoffmenge": (t) => [...zahlen(t, "g", ["m1", "molarGeg"]), 1],
  "schritt-verhaeltnis": (t) => zahlen(t, "g", ["n1", "a", "b"]),
  "masse-berechnen": (t) => zahlen(t, "g", ["m1", "massenVerh", "molarGes"]),
  "text-masse": (t) => zahlen(t, "g", ["m1", "massenVerh", "molarGes"]),
};
