// Made by make.mjs from components/counter-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/counter.js';
import '../../components/counter-docs.js';

const page = stories('counter');
export default {
  title: 'Labels/Counter',
  ...page.meta,
  parameters: { docs: { description: { component: 'How many, as a small number on something. To let people choose how many, use a quantity stepper.' } } },
};
export const Playground = page.playground;
export const Colours = { name: 'Colours', ...page.example('all', 0) };
export const OneTwoAndManyDigits = { name: 'One, two and many digits', ...page.example('all', 1) };
export const Large = { name: 'Large', ...page.example('all', 2) };
export const OnAnIcon = { name: 'On an icon', ...page.example('ways', 0) };
export const IconsOf1620And24px = { name: 'Icons of 16, 20 and 24px', ...page.example('ways', 1) };
export const OnlyADot = { name: 'Only a dot', ...page.example('ways', 2) };
