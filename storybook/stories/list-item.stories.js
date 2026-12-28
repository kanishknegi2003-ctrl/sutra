// Made by make.mjs from components/list-item-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/avatar.js';
import '../../components/list-item-docs.js';

const page = stories('list-item');
export default {
  title: 'Content/List item',
  ...page.meta,
  parameters: { docs: { description: { component: 'A row with something in front, words, and something at the end. For settings, dishes and people.' } } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Disabled = { name: 'Disabled', ...page.example('all', 3) };
export const WhereToGo = { name: 'Where to go', ...page.example('ways', 0) };
export const OneOfThem = { name: 'One of them', ...page.example('ways', 1) };
export const OnAndOff = { name: 'On and off', ...page.example('ways', 2) };
export const Dishes = { name: 'Dishes', ...page.example('ways', 3) };
export const People = { name: 'People', ...page.example('ways', 4) };
export const WithoutAFrame = { name: 'Without a frame', ...page.example('ways', 5) };
export const SomethingRisky = { name: 'Something risky', ...page.example('ways', 6) };
