/// <reference types="vite-plus/client" />
// The last exercise of a chapter has new substances: none of its equations stands in an earlier exercise, figure or
// example, and none appears twice.
import { describe, expect, test } from "vite-plus/test";
import { parse } from "yaml";

const dateien = import.meta.glob("../src/**/*.yaml", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;
const SCHLUSS = ["../src/data/textgleichungen.yaml", "../src/data/mol-text.yaml"];

const TIEF = "₀₁₂₃₄₅₆₇₈₉";
const STOFF = String.raw`(?:\d+ ?)?(?:[A-Z][a-z]?[0-9₀-₉]*)+`;
const SEITE = `${STOFF}(?: \\+ ${STOFF})*`;
const GLEICHUNG = new RegExp(`(${SEITE}) (?:→|->) (${SEITE})`, "g");

// Without the numbers in front and in any order, so that the unbalanced form counts as the same equation.
const seite = (text: string) =>
  text
    .split(" + ")
    .map((stoff) => stoff.replace(/^\d+ ?/, "").replace(/\d/g, (z) => TIEF[Number(z)]!))
    .sort()
    .join(" + ");
const gleichungen = (text: string) =>
  [...text.matchAll(GLEICHUNG)].map(([, links = "", rechts = ""]) => `${seite(links)} → ${seite(rechts)}`);

// Every string of a file, and the equations that figures hold as lists of substances.
const alle = (wert: unknown): string[] => {
  if (typeof wert === "string") return gleichungen(wert);
  if (typeof wert !== "object" || wert === null) return [];
  const { links, rechts } = wert as { links?: unknown; rechts?: unknown };
  const stoffe = (liste: unknown[]) => liste.map((s) => (s as { formel: { de: string } }).formel.de).join(" + ");
  const bild = Array.isArray(links) && Array.isArray(rechts) ? gleichungen(`${stoffe(links)} → ${stoffe(rechts)}`) : [];
  return [...bild, ...Object.values(wert).flatMap(alle)];
};

const schluss = SCHLUSS.flatMap((datei) =>
  (parse(dateien[datei]!) as { loesung?: string; gleichung?: string }[]).map((e) => {
    const [gleichung] = gleichungen(e.loesung ?? e.gleichung ?? "");
    return gleichung!;
  }),
);
const frueher = new Set(
  Object.entries(dateien)
    .filter(([datei]) => !SCHLUSS.includes(datei))
    .flatMap(([, text]) => alle(parse(text))),
);

describe("final exercises", () => {
  test("the search finds the equations of exercises, figures and examples", () => {
    for (const bekannt of ["H₂ + O₂ → H₂O", "Mg + O₂ → MgO", "Fe + S → FeS", "C₅H₁₂ + O₂ → CO₂ + H₂O"])
      expect(frueher).toContain(gleichungen(bekannt)[0]);
  });

  test("no equation stands anywhere else", () => {
    expect(schluss.filter((g) => frueher.has(g))).toEqual([]);
  });

  test("no equation appears twice", () => {
    expect(schluss.filter((g, i) => schluss.indexOf(g) !== i)).toEqual([]);
  });
});
