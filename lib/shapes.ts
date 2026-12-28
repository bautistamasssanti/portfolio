/** Forma de galleta de 12 lóbulos, como clip-path. Con `amp` 0 es un círculo con los mismos puntos, así se puede animar entre ambas. */
export const cookie = (amp: number) =>
  `polygon(${Array.from({ length: 120 }, (_, i) => {
    const a = (i / 60) * Math.PI;
    const r = 46 + amp * Math.cos(12 * a);
    return `${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`;
  }).join(',')})`;
