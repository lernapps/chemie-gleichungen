/// <reference types="vite-plus/client" />
import { describe, expect, test } from "vite-plus/test";
import { parse } from "yaml";
import type { Generated, Task } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/types.ts";
import { generate } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";
import { naivAtome, naivAufstellen, naivKoeffizient } from "./naiv.ts";

import formeln from "../src/data/formeln.yaml?raw";
import gleichungen from "../src/data/gleichungen.yaml?raw";
import schwer from "../src/data/gleichungen-schwer.yaml?raw";
import woerter from "../src/data/wortgleichungen.yaml?raw";
import seitenText from "../src/reaktionen/reaktionsgleichungen.yaml?raw";
import ausgleichenText from "../src/reaktionen/ausgleichen.yaml?raw";
import aufstellenText from "../src/reaktionen/aufstellen.yaml?raw";

const data = {
  gleichungen: parse(gleichungen),
  "gleichungen-schwer": parse(schwer),
  wortgleichungen: parse(woerter),
  formeln: parse(formeln),
};
const finde = (block: unknown, id: string): Generated | undefined => {
  if (typeof block !== "object" || block === null) return undefined;
  if ((block as { id?: string }).id === id) return block as Generated;
  return Object.values(block)
    .map((kind) => finde(kind, id))
    .find(Boolean);
};
const seite: unknown = [parse(seitenText), parse(ausgleichenText), parse(aufstellenText)];

describe.each([
  ["koeffizient-finden", naivKoeffizient],
  ["atome-zaehlen", naivAtome],
  ["koeffizient-methan", naivKoeffizient],
  ["gleichung-aufstellen", naivAufstellen],
] as [string, (task: Task) => number[]][])("%s", (id, naiv) => {
  const tasks = Array.from({ length: 67 }, (_, i) => generate(finde(seite, id) as Generated, i + 1, data));
  const loesungen = tasks.map((task) => Number(task.answer));

  test("every naive solver is wrong in at least 70 %", () => {
    naiv(tasks[0] as Task).forEach((_, k) => {
      const falsch = tasks.filter((task, i) => naiv(task)[k] !== loesungen[i]).length;
      expect(falsch / tasks.length).toBeGreaterThanOrEqual(0.7);
    });
  });

  test("no fixed answer is right in more than 30 %", () => {
    for (const wert of new Set(loesungen)) {
      expect(loesungen.filter((l) => l === wert).length / tasks.length).toBeLessThanOrEqual(0.3);
    }
  });
});
