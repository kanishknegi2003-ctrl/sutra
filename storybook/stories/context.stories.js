// Made by make.mjs from components/context-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/context-docs.js';

const page = stories('context');
export default {
  title: 'AI memory/Context',
  ...page.meta,
  parameters: { docs: { description: { component: 'How much still fits in its head.' } } },
};
export const Playground = page.playground;
export const RoomLeft = { name: 'Room left', ...page.example('all', 0) };
export const NearlyFull = { name: 'Nearly full', ...page.example('all', 1) };
export const Full = { name: 'Full', ...page.example('all', 2) };
export const OnlyTheBar = { name: 'Only the bar', ...page.example('ways', 0) };
