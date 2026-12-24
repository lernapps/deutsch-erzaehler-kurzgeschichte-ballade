// Für die Kopie in diesem Repo: prüft die Logik mit den Daten der App.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import handlungenYaml from "../data/handlungen.yaml?raw";
import { check, generate, solution, wrong, type Geschichte, type Props } from "./Handlungstreppe.ts";

const props = {
  modus: "ordnen",
  geschichten: parse(handlungenYaml) as Geschichte[],
  hoehepunktMarkieren: true,
  texte: {},
} as unknown as Props;

test("die Lösung gilt, vertauschte Schritte und ein falscher Wendepunkt nicht", () => {
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(check(task, { ...solution(task), hoehepunkt: "a" })).toBe(false);
  }
});
