// Made by make.mjs from components/chart-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/chart.js';
import '../../components/chart-docs.js';

const page = stories('chart');
export default {
  title: 'Content/Chart',
  ...page.meta,
  parameters: { docs: { description: { component: 'Numbers as bars, a line or a donut.' } }, actions: { handles: ["chart:point"] } },
};
export const Playground = page.playground;
export const Bars = { name: 'Bars', ...page.example('all', 0) };
export const BarsTwoSideBySide = { name: 'Bars, two side by side', ...page.example('all', 1) };
export const Line = { name: 'Line', ...page.example('all', 2) };
export const TwoLines = { name: 'Two lines', ...page.example('all', 3) };
export const Donut = { name: 'Donut', ...page.example('all', 4) };
export const Spark = { name: 'Spark', ...page.example('all', 5) };
export const StayingUnderABudget = { name: 'Staying under a budget', ...page.example('ways', 0) };
export const ReachingAGoal = { name: 'Reaching a goal', ...page.example('ways', 1) };
