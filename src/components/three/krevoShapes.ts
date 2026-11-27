import * as THREE from 'three';

export interface SmoothKrevoPart {
  id: string;
  role: 'orange' | 'obsidian';
  zOffset: number;
  depth: number;
  geometry: THREE.ExtrudeGeometry;
}

/**
 * Constructs mathematically smooth Bezier THREE.Shape extrusions matching
 * Krevo Media's perspective aperture mark with zero jagged polygon artifacts.
 */
export function createSmoothKrevoParts(): SmoothKrevoPart[] {
  const s = 0.042;
  const pt = (x: number, y: number): [number, number] => [(x - 50) * s, -(y - 50) * s];

  const extrude = (shape: THREE.Shape, depth: number, bevelSize = 0.014): THREE.ExtrudeGeometry => {
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize,
      bevelSegments: 6,
      curveSegments: 36,
    });
    geo.translate(0, 0, -depth * 0.5);
    geo.computeVertexNormals();
    return geo;
  };

  // 1. Left Orange Perspective Crescent Rail (smooth Bezier arc)
  const rail = new THREE.Shape();
  rail.moveTo(...pt(21.5, 3.2));
  rail.bezierCurveTo(...pt(16.5, 5.2), ...pt(14.5, 9.5), ...pt(14.5, 16.0));
  rail.lineTo(...pt(14.5, 84.0));
  rail.bezierCurveTo(...pt(14.5, 90.5), ...pt(16.5, 94.8), ...pt(21.8, 96.8));
  rail.bezierCurveTo(...pt(14.0, 96.6), ...pt(9.8, 91.5), ...pt(9.8, 82.0));
  rail.lineTo(...pt(9.8, 18.0));
  rail.bezierCurveTo(...pt(9.8, 8.5), ...pt(14.0, 3.4), ...pt(21.5, 3.2));
  rail.closePath();

  // 2. Main Perspective Aperture Frame (smooth rounded outer & inner spine + tapered perspective arms)
  const frame = new THREE.Shape();
  frame.moveTo(...pt(28.5, 6.2));
  frame.quadraticCurveTo(...pt(33.5, 6.2), ...pt(42.0, 8.4));
  frame.lineTo(...pt(88.5, 21.2));
  frame.lineTo(...pt(41.5, 11.4));
  frame.bezierCurveTo(...pt(33.0, 9.6), ...pt(27.5, 11.5), ...pt(27.5, 19.5));
  frame.lineTo(...pt(27.5, 80.5));
  frame.bezierCurveTo(...pt(27.5, 88.5), ...pt(33.0, 90.4), ...pt(41.5, 88.6));
  frame.lineTo(...pt(82.0, 81.8));
  frame.lineTo(...pt(41.0, 91.8));
  frame.quadraticCurveTo(...pt(33.0, 93.6), ...pt(28.2, 93.4));
  frame.bezierCurveTo(...pt(21.5, 93.0), ...pt(19.2, 87.5), ...pt(19.2, 79.5));
  frame.lineTo(...pt(19.2, 20.5));
  frame.bezierCurveTo(...pt(19.2, 12.5), ...pt(21.5, 6.4), ...pt(28.5, 6.2));
  frame.closePath();

  // 3. Crisp K Chevron
  const chevron = new THREE.Shape();
  chevron.moveTo(...pt(65.8, 18.6));
  chevron.lineTo(...pt(71.2, 23.8));
  chevron.lineTo(...pt(45.6, 49.4));
  chevron.lineTo(...pt(71.6, 75.4));
  chevron.lineTo(...pt(66.0, 81.0));
  chevron.lineTo(...pt(34.4, 49.4));
  chevron.closePath();

  // 4. Top-Left Play Triangle (Orange)
  const triTop = new THREE.Shape();
  triTop.moveTo(...pt(34.2, 17.0));
  triTop.lineTo(...pt(44.2, 26.8));
  triTop.lineTo(...pt(34.2, 36.6));
  triTop.closePath();

  // 5. Bottom-Left Accent Triangle (Obsidian)
  const triBot = new THREE.Shape();
  triBot.moveTo(...pt(34.2, 61.2));
  triBot.lineTo(...pt(44.2, 71.0));
  triBot.lineTo(...pt(34.2, 81.2));
  triBot.closePath();

  // 6. Right Upward Arrow Hook (Orange)
  const arrowRight = new THREE.Shape();
  arrowRight.moveTo(...pt(75.5, 30.2));
  arrowRight.lineTo(...pt(75.5, 70.6));
  arrowRight.lineTo(...pt(68.8, 64.0));
  arrowRight.lineTo(...pt(68.8, 47.4));
  arrowRight.lineTo(...pt(60.2, 55.4));
  arrowRight.lineTo(...pt(55.2, 50.4));
  arrowRight.closePath();

  return [
    { id: 'rail', role: 'orange', zOffset: -0.1, depth: 0.14, geometry: extrude(rail, 0.14) },
    { id: 'frame', role: 'obsidian', zOffset: 0.0, depth: 0.2, geometry: extrude(frame, 0.2) },
    { id: 'chevron', role: 'obsidian', zOffset: 0.08, depth: 0.18, geometry: extrude(chevron, 0.18) },
    { id: 'triTop', role: 'orange', zOffset: 0.14, depth: 0.15, geometry: extrude(triTop, 0.15) },
    { id: 'triBot', role: 'obsidian', zOffset: 0.12, depth: 0.15, geometry: extrude(triBot, 0.15) },
    { id: 'arrowRight', role: 'orange', zOffset: 0.18, depth: 0.18, geometry: extrude(arrowRight, 0.18) },
  ];
}
