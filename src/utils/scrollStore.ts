import { ServiceId } from '../data/brand';

export interface ScrollTelemetry {
  progress: number;
  velocity: number;
  mouseX: number;
  mouseY: number;
  activeService: ServiceId;
}

export const scrollTelemetry: ScrollTelemetry = {
  progress: 0,
  velocity: 0,
  mouseX: 0,
  mouseY: 0,
  activeService: 'smm',
};
