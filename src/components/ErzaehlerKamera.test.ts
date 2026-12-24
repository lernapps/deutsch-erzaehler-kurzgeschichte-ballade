import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import rohRegler from "../data/regler.yaml?raw";
import rohSzenen from "../data/szenen.yaml?raw";
import {
  check,
  describe,
  generate,
  nachbarn,
  paare,
  reason,
  solution,
  stufeVon,
  wrong,
  type Props,
  type Regler,
  type Szene,
} from "./ErzaehlerKamera.ts";

const regler = parse(rohRegler) as Regler[];
const szenen = parse(rohSzenen) as Szene[];
const texte = {
  bestimmen: "Stell die Kamera ein.",
  waehlen: "Wähle die Fassung.",
  fassung: "Fassung {n}",
  falschBestimmen: "{regler}: „{gewaehlt}“ passt nicht. {hinweis}",
  falschWaehlen: "Regler {regler}. {hinweis}",
  weitere: "{n} Regler.",
  unbeantwortet: "Stell ein.",
};
const props = (modus: "bestimmen" | "waehlen", fragen: string): Props => ({ regler, szenen, modus, fragen, texte });
const alle: Props[] = [
  props("bestimmen", "form"),
  props("bestimmen", "form,sicht"),
  props("bestimmen", "form,sicht,abstand"),
  props("waehlen", "form,sicht,abstand"),
];

test("Daten: jede gesetzte Stellung nennt einen Hinweis, jeder Regler und jede Stufe ist bekannt", () => {
  for (const szene of szenen)
    for (const f of szene.fassungen)
      for (const s of f.stellungen) {
        expect(s.hinweis, `${szene.id}/${f.id}/${s.regler}`).toBeTruthy();
        expect(regler.find((r) => r.id === s.regler)?.stufen.map((x) => x.id)).toContain(s.stufe);
      }
});

test("viele Startwerte: Lösung gilt, falsche Antwort gilt nicht und bekommt eine Begründung", () => {
  for (const p of alle)
    for (let seed = 1; seed <= 300; seed++) {
      const task = generate(seed, p);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), p)).toBeTruthy();
      expect(describe(task, p).task).toBeTruthy();
      expect(generate(seed, p)).toEqual(task);
    }
});

test("wählen: jede falsche Fassung unterscheidet sich in genau einem Regler, die Stellen der Lösung wechseln", () => {
  const p = props("waehlen", "form,sicht,abstand");
  const stellen = new Set<number>();
  for (let seed = 1; seed <= 300; seed++) {
    const task = generate(seed, p);
    const szene = szenen.find((s) => s.id === task.szene)!;
    const richtig = szene.fassungen.find((f) => f.id === task.fassung)!;
    expect(task.wahl.length).toBeGreaterThanOrEqual(2);
    for (const id of task.wahl.filter((x) => x !== task.fassung))
      expect(
        nachbarn(
          richtig,
          szene.fassungen.find((f) => f.id === id)!,
          regler,
        ),
      ).toHaveLength(1);
    stellen.add(task.wahl.indexOf(task.fassung));
  }
  expect(stellen.size).toBeGreaterThan(1);
});

test("bestimmen: beide Formen kommen etwa gleich oft vor, und jede Szene wird gestellt", () => {
  const p = props("bestimmen", "form");
  const zahl = { ich: 0, er: 0 };
  const gesehen = new Set<string>();
  for (let seed = 1; seed <= 400; seed++) {
    const task = generate(seed, p);
    zahl[task.einstellung["form"] as "ich" | "er"]++;
    gesehen.add(task.szene);
  }
  expect(Math.min(zahl.ich, zahl.er)).toBeGreaterThan(100);
  expect(gesehen.size).toBe(szenen.length);
});

test("die Szenen haben die Stellungen ihrer Sätze: außerhalb der wörtlichen Rede steht „ich“ nur in der Ich-Form", () => {
  for (const { szene, fassung } of paare(props("bestimmen", "form"))) {
    const erzaehlt = fassung.saetze.join(" ").replace(/„[^“]*“/g, "");
    const hatIch = /(?<![\p{L}])(ich|mich|mir|mein[a-z]*)(?![\p{L}])/iu.test(erzaehlt);
    expect(hatIch, `${szene.id}/${fassung.id}`).toBe(stufeVon(fassung, "form") === "ich");
  }
});
