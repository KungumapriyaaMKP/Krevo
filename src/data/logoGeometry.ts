export type Point2D = [number, number];

export interface LogoPartSpec {
  id: string;
  role: 'orange' | 'primary';
  zDepth: number;
  extrudeDepth: number;
  points: Point2D[];
}

/**
 * Exact normalized 2D coordinates (0..100 square space) derived from Krevo Media's
 * perspective aperture logo mark. Used identically for crisp SVG rendering and
 * 3D extruded Three.js WebGL sculptures.
 */
export const KREVO_LOGO_PARTS: LogoPartSpec[] = [
  {
    id: 'orange-rail',
    role: 'orange',
    zDepth: -0.22,
    extrudeDepth: 0.16,
    points: [
      [19.47, 2.87],
      [22.66, 3.09],
      [19.89, 5.64],
      [18.4, 7.77],
      [17.34, 9.89],
      [16.06, 14.79],
      [16.06, 84.15],
      [17.13, 90.11],
      [18.4, 92.87],
      [20.74, 95.64],
      [23.09, 97.13],
      [20.96, 97.13],
      [17.34, 96.06],
      [14.15, 93.51],
      [12.23, 90.32],
      [10.53, 82.87],
      [10.53, 14.36],
      [11.6, 9.68],
      [13.72, 5.85],
      [15.43, 4.36],
    ],
  },
  {
    id: 'aperture-frame',
    role: 'primary',
    zDepth: 0.0,
    extrudeDepth: 0.24,
    points: [
      [27.34, 6.28],
      [29.89, 6.28],
      [35.43, 7.55],
      [89.68, 21.81],
      [36.91, 10.32],
      [34.15, 10.32],
      [31.38, 11.6],
      [29.04, 14.15],
      [27.55, 18.4],
      [27.34, 25.43],
      [29.04, 80.32],
      [29.68, 83.72],
      [30.96, 86.28],
      [33.72, 88.62],
      [38.4, 89.26],
      [79.26, 82.66],
      [31.6, 92.87],
      [28.19, 92.87],
      [26.06, 92.23],
      [23.94, 90.96],
      [22.23, 89.04],
      [20.32, 84.57],
      [19.89, 81.6],
      [19.68, 19.26],
      [20.32, 13.72],
      [21.81, 9.89],
      [24.36, 7.34],
    ],
  },
  {
    id: 'k-chevron',
    role: 'primary',
    zDepth: 0.16,
    extrudeDepth: 0.22,
    points: [
      [65.43, 18.4],
      [70.74, 23.3],
      [70.74, 24.36],
      [46.06, 48.83],
      [45.85, 50.11],
      [71.38, 75.64],
      [65.85, 81.17],
      [34.36, 49.89],
      [34.57, 49.04],
    ],
  },
  {
    id: 'orange-tri-top',
    role: 'orange',
    zDepth: 0.28,
    extrudeDepth: 0.18,
    points: [
      [34.15, 16.49],
      [44.15, 26.49],
      [34.36, 36.91],
      [33.94, 32.45],
    ],
  },
  {
    id: 'dark-tri-bottom',
    role: 'primary',
    zDepth: 0.24,
    extrudeDepth: 0.18,
    points: [
      [34.15, 60.74],
      [44.15, 70.74],
      [43.51, 72.02],
      [34.15, 81.81],
    ],
  },
  {
    id: 'orange-arrow-right',
    role: 'orange',
    zDepth: 0.34,
    extrudeDepth: 0.22,
    points: [
      [75.43, 30.11],
      [75.64, 70.53],
      [75.21, 70.74],
      [68.83, 64.15],
      [68.83, 47.98],
      [68.19, 47.34],
      [67.77, 47.55],
      [60.11, 55.21],
      [55.21, 50.32],
    ],
  },
];

export function pointsToSvgPolygon(points: Point2D[]): string {
  return points.map(([x, y]) => `${x},${y}`).join(' ');
}
