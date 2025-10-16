// scoring.ts: Fonctions de calcul des scores PHQ-9 / WHO-5 et détection critique
export function computePHQ9Score(answers: number[]): number {
  // PHQ-9: 9 items 0..3, total 0..27
  if (!answers || answers.length !== 9) return 0;
  return answers.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
}

export function computeWHO5Score(answers: number[]): number {
  // WHO-5: 5 items 0..5, raw 0..25, scaled 0..100 (x4)
  if (!answers || answers.length !== 5) return 0;
  const raw = answers.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
  return raw * 4;
}

export function isCriticalPHQ9(score: number): boolean {
  return score >= 20; // seuil MVP
}
