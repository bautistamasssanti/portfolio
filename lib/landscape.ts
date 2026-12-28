type Hill = [base: number, height: number, frequency: number, phase: number];

const WIDTH = 2400;
const wave = (x: number, frequency: number, phase: number) => Math.sin((x / WIDTH) * Math.PI * 2 * frequency + phase);
const hillY = (x: number, [base, height, f, phase]: Hill) => base - height * (wave(x, f, phase) * 0.62 + wave(x, f * 2.1, phase * 1.7) * 0.38);

const hillPath = (hill: Hill) => {
  const points = Array.from({ length: 121 }, (_, i) => `${i * 20} ${hillY(i * 20, hill).toFixed(1)}`);
  return `M${points.join('L')}L${WIDTH} 800L0 800Z`;
};

/** De atrás hacia adelante. `lag` es cuánto se queda la capa al hacer scroll: 1 no se mueve y 0 acompaña a la página. */
const hills: { hill: Hill; lag: number; trees: [x: number, height: number][] }[] = [
  { hill: [250, 95, 1.3, 0.4], lag: 0.82, trees: [] },
  { hill: [340, 85, 1.7, 2.1], lag: 0.66, trees: [] },
  { hill: [430, 70, 1.5, 4], lag: 0.48, trees: [[900, 70], [930, 92], [962, 64], [1480, 84], [1512, 60]] },
  { hill: [530, 60, 2.1, 1.2], lag: 0.28, trees: [[640, 130], [690, 170], [738, 120], [1300, 110], [1345, 150], [1710, 160], [1760, 120]] },
  { hill: [650, 45, 1.6, 3.2], lag: 0, trees: [[420, 190], [490, 240], [1590, 230], [1665, 180], [2000, 210]] },
];

export const layers = hills.map(({ hill, lag, trees }) => ({
  lag,
  path: hillPath(hill),
  trees: trees.map(([x, height]) => ({
    x: Math.round(x - height * 0.15),
    y: Math.round(hillY(x, hill) + 14 - height),
    width: Math.round(height * 0.3),
    height,
  })),
}));
