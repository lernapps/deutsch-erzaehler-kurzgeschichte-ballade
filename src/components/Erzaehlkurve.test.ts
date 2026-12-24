// Für die Kopie in diesem Repo: prüft die Erweiterung „fehlt“ mit den Daten der App.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import erzaehlkurvenYaml from "../data/erzaehlkurven.yaml?raw";
import {
  check,
  generate,
  reason,
  solution,
  wrong,
  type Geschichte,
  type PlanAnswer,
  type Props,
} from "./Erzaehlkurve.ts";

const props = {
  modus: "legen",
  zonenFehlen: true,
  geschichten: parse(erzaehlkurvenYaml) as Geschichte[],
  texte: {
    zonen: [{ id: "einleitung", name: "Einleitung", frage: "Wer, wo, wann?" }],
    falschZone: "{abschnitt} {grund}",
    falschFolge: "{abschnitt}",
    leerFalsch: "{zone} {frage}",
    leerOffen: "offen",
    unbeantwortet: "u",
  },
} as unknown as Props;

test("die leeren Zonen gehören zur Lösung, mit vielen Startwerten", () => {
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, props);
    expect(task.leer).toEqual(["einleitung", "schluss"]);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    const ohne = { ...(solution(task) as PlanAnswer), fehlt: ["einleitung"] };
    expect(check(task, ohne)).toBe(false);
    expect(reason(task, ohne, props)).toBe("offen");
  }
});
