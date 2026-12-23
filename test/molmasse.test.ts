/// <reference types="vite-plus/client" />
// The numbers of the data files of chapter mol, recomputed from the atomic masses in src/data/elemente.yaml.
import { describe, expect, test } from "vite-plus/test";
import { parse } from "yaml";

import elemente from "../src/data/elemente.yaml?raw";
import formeln from "../src/data/mol-formeln.yaml?raw";
import portionen from "../src/data/mol-portionen.yaml?raw";
import reaktionen from "../src/data/mol-reaktionen.yaml?raw";
import texte from "../src/data/mol-text.yaml?raw";

const masse = new Map(
  (parse(elemente) as { symbol: { de: string }; masse?: number }[]).map((e) => [
    e.symbol.de,
    Math.round((e.masse ?? NaN) * 10) / 10,
  ]),
);
const TIEF = "₀₁₂₃₄₅₆₇₈₉";
const molar = (formel: string): number =>
  Math.round(
    [...formel.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)].reduce((summe, [, symbol = "", zahl = ""]) => {
      const n =
        Number(
          zahl
            .split("")
            .map((c) => TIEF.indexOf(c))
            .join(""),
        ) || 1;
      return summe + n * (masse.get(symbol) ?? NaN);
    }, 0) * 10,
  ) / 10;

describe("mol data", () => {
  test("molar masses of formulas and portions", () => {
    for (const r of [...parse(formeln), ...parse(portionen)] as { formel: string; molar: number }[])
      expect(r.molar, r.formel).toBe(molar(r.formel));
  });

  test("portions: m = n · M and N = n · 6,02", () => {
    for (const p of parse(portionen) as Record<string, number>[]) {
      expect(p["m"]).toBeCloseTo(p["n"]! * p["molar"]!, 6);
      expect(p["teilchen"]).toBeCloseTo(p["n"]! * 6.02, 6);
    }
  });

  test("reactions: balanced, masses follow the three steps", () => {
    const atome = (seite: string, zaehlung: Map<string, number>, vz: number) => {
      for (const teil of seite.split(" + ")) {
        const [, zahl, formel = ""] = /^(\d*) ?(\S+)$/.exec(teil.trim()) ?? [];
        for (const [, s = "", z = ""] of formel.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)) {
          const n =
            Number(
              z
                .split("")
                .map((c) => TIEF.indexOf(c))
                .join(""),
            ) || 1;
          zaehlung.set(s, (zaehlung.get(s) ?? 0) + vz * n * (Number(zahl) || 1));
        }
      }
    };
    for (const r of [...parse(reaktionen), ...parse(texte)] as Record<string, number | string>[]) {
      const [links = "", rechts = ""] = String(r["gleichung"]).split(" → ");
      const z = new Map<string, number>();
      atome(links, z, 1);
      atome(rechts, z, -1);
      expect(
        [...z.values()].every((v) => v === 0),
        String(r["gleichung"]),
      ).toBe(true);
      expect(r["molarGeg"]).toBe(molar(String(r["fGeg"] ?? r["geg"])));
      expect(r["molarGes"]).toBe(molar(String(r["fGes"] ?? r["ges"])));
      expect(Number(r["n2"])).toBeCloseTo((Number(r["n1"]) * Number(r["b"])) / Number(r["a"]), 6);
      // rounded half up to one decimal: the exercise takes no other value (tolerance 0)
      expect(r["m2"]).toBe(Math.round(Number(r["n2"]) * Number(r["molarGes"]) * 10 + 1e-9) / 10);
    }
  });
});
