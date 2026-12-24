import { expect, test } from "vite-plus/test";
import { lage } from "./KameraBild.ts";

test("innen, fern und nah stehen an verschiedenen Stellen", () => {
  expect(new Set([lage("innen", "nah"), lage("aussen", "fern"), lage("aussen", "nah")]).size).toBe(3);
});
