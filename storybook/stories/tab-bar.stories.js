// Made by make.mjs from components/tab-bar-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/counter.js';
import '../../components/tab-bar-docs.js';

const page = stories('tab-bar');
export default {
  title: 'Finding the way/Tab bar',
  ...page.meta,
  parameters: { docs: { description: { component: 'The main places in an app, at the bottom of the screen. Three to five of them.' } } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const IconAndWord = { name: 'Icon and word', ...page.example('ways', 0) };
export const OnlyTheCurrentWord = { name: 'Only the current word', ...page.example('ways', 1) };
export const OnlyIcons = { name: 'Only icons', ...page.example('ways', 2) };
