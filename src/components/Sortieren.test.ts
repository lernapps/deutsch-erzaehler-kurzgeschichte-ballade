// Kopie-Test in lernapps/deutsch-erzaehler-kurzgeschichte-ballade für die aus E14 kopierte Komponente, mit eigenen Daten.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/sortieren.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Props } from "./Sortieren.ts";

const runden = parse(raw) as Props["runden"];
const texte = {
  karte: "Wähle.",
  falsch: "Bei „{karte}“ passt „{gewaehlt}“ nicht. {hinweis}",
  unbeantwortet: "Wähle zu jeder Karte.",
  grenzfall: "Grenzfälle",
};

test("viele Startwerte: jede Runde liefert Karten aus jedem Fach, die Lösung gilt, eine falsche nicht", () => {
  for (const runde of runden) {
    const props: Props = { runden, auswahl: runde.id, anzahl: 6, texte };
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(new Set(Object.values(task.richtig)).size).toBe(runde.faecher.length);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toContain("passt");
      expect(describe(task, props).solution).toContain("→");
    }
  }
});
