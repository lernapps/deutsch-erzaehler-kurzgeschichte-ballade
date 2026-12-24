// Für die Kopie in diesem Repo: prüft die Logik mit den Daten der App.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import figurenYaml from "../data/figuren.yaml?raw";
import { check, generate, solution, wrong, type Figur, type Props } from "./Figurenkarte.ts";

const props = { modus: "felder", figuren: parse(figurenYaml) as Figur[], anzahl: 5, texte: {} } as unknown as Props;

test("die Lösung gilt, eine falsche Zuordnung nicht", () => {
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
});
