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

  test("portions: diagnosis values are rounded half up to two decimals and never hit an answer", () => {
    // the factor 1 + 1e-12 lifts exact halves that binary numbers hold just below
    const runden = (x: number) => (Math.sign(x) * Math.round(Math.abs(x) * 100 * (1 + 1e-12))) / 100;
    for (const p of parse(portionen) as Record<string, number>[]) {
      const { n = 0, molar: M = 0, m = 0, teilchen = 0 } = p;
      const werte = {
        malNA: teilchen * 6.02,
        durchN: 6.02 / n,
        plusNA: n + 6.02,
        molarDurchN: M / n,
        nDurchM: n / M,
        nPlusM: n + M,
        mMalM: m * M,
        molarDurchM: M / m,
        mMinusM: m - M,
        mMalNA: m * 6.02,
      };
      for (const [feld, wert] of Object.entries(werte)) expect(p[feld], `${feld} ${n}`).toBe(runden(wert));
      // the pairs of answer and diagnosis values, as the exercises of chapter mol use them
      const paare: [number, string[]][] = [
        [teilchen, ["n", "durchN", "plusNA"]],
        [n, ["teilchen", "malNA", "mMalM", "m", "molarDurchM"]],
        [m, ["molarDurchN", "nPlusM", "molar"]],
        [teilchen, ["n", "mMalNA"]],
      ];
      for (const [antwort, felder] of paare)
        for (const feld of felder) expect(p[feld], `${feld} ${n}`).not.toBe(runden(antwort));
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

describe("text to mass", () => {
  test("diagnosis values never hit the answer or each other", () => {
    for (const r of parse(texte) as Record<string, number | string>[]) {
      const felder = ["m2", "m2Roh", "m2Ab", "massenVerh", "ohneVerh", "m2Gleich", "m2Kehr", "n2Statt"];
      const werte = felder.map((feld) => Number(r[feld])).filter((wert) => wert !== -1);
      expect(new Set(werte).size, String(r["gleichung"])).toBe(werte.length);
    }
  });
});
