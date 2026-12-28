// Made by make.mjs from components/progress-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/progress.js';
import '../../components/progress-docs.js';

const page = stories('progress');
export default {
  title: 'Messages/Progress',
  ...page.meta,
  parameters: { docs: { description: { component: 'How far along something is. Seven kinds, from a bar to an order tracker.' } } },
};
export const Playground = page.playground;
export const Bar = { name: 'Bar', ...page.example('all', 0) };
export const Steps = { name: 'Steps', ...page.example('all', 1) };
export const Ring = { name: 'Ring', ...page.example('all', 2) };
export const OrderTracker = { name: 'Order tracker', ...page.example('all', 3) };
export const Dots = { name: 'Dots', ...page.example('all', 4) };
export const LoadingNoEndInSight = { name: 'Loading, no end in sight', ...page.example('all', 5) };
export const Spinner = { name: 'Spinner', ...page.example('all', 6) };
export const BarDone = { name: 'Bar, done', ...page.example('ways', 0) };
export const BarError = { name: 'Bar, error', ...page.example('ways', 1) };
export const TrackerDelivered = { name: 'Tracker, delivered', ...page.example('ways', 2) };
export const TrackerCancelled = { name: 'Tracker, cancelled', ...page.example('ways', 3) };
export const RingDoneAndError = { name: 'Ring, done and error', ...page.example('ways', 4) };
export const StepsError = { name: 'Steps, error', ...page.example('ways', 5) };
