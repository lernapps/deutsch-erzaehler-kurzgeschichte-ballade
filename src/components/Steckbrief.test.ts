// Für die Kopie in diesem Repo: prüft die Logik mit den Daten der App.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import kartenYaml from "../data/steckbrief-karten.yaml?raw";
import steckbriefeYaml from "../data/steckbriefe.yaml?raw";
import { check, generate, reason, solution, wrong, type Gattung, type Karte, type Props } from "./Steckbrief.ts";

const basis = {
  gattungen: parse(steckbriefeYaml) as Gattung[],
  karten: parse(kartenYaml) as Karte[],
  anzahl: 6,
  texte: { falschMerkmal: "{karte} {grund}", falschGattung: "{karte} {unterschied}", unbeantwortet: "u" },
} as unknown as Props;

test("beide Modi: die Lösung gilt, eine falsche Antwort nicht, mit vielen Startwerten", () => {
  const faelle: Props[] = [
    { ...basis, modus: "stelle-merkmal", gattung: "kurzgeschichte" },
    { ...basis, modus: "merkmal-gattung", gattung: "maerchen,kurzgeschichte" },
  ];
  for (const props of faelle)
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(task.karten.length).toBeGreaterThanOrEqual(4);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toBeTruthy();
    }
});
