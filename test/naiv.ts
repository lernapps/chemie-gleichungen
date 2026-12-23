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
