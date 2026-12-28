// Made by make.mjs from components/live-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/live-docs.js';

const page = stories('live');
export default {
  title: 'Labels/Live indicator',
  ...page.meta,
  parameters: { docs: { description: { component: 'Shows that something is happening this very moment.' } } },
};
export const Playground = page.playground;
export const Live = { name: 'Live', ...page.example('all', 0) };
export const Waiting = { name: 'Waiting', ...page.example('all', 1) };
export const Over = { name: 'Over', ...page.example('all', 2) };
export const HowManyAreWatching = { name: 'How many are watching', ...page.example('ways', 0) };
export const RiderOnTheWay = { name: 'Rider on the way', ...page.example('ways', 1) };
export const KitchenAtWork = { name: 'Kitchen at work', ...page.example('ways', 2) };
