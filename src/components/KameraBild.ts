// Wo die Kamera in der Zeichnung steht (K-08, E22): innen bei der Figur, sonst außen, nah oder fern.
export const lage = (sicht?: string, abstand?: string): string =>
  sicht === "innen" ? "translate(58 8)" : abstand === "fern" ? "translate(4 2)" : "translate(34 14)";
