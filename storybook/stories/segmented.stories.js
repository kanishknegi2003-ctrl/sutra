// Made by make.mjs from components/segmented-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/segmented-docs.js';

const page = stories('segmented');
export default {
  title: 'Choosing/Segmented control',
  ...page.meta,
  parameters: { docs: { description: { component: 'Two to five short choices side by side, with one always chosen.' } } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Disabled = { name: 'Disabled', ...page.example('all', 3) };
export const OneSwitchedOff = { name: 'One switched off', ...page.example('all', 4) };
export const Small = { name: 'Small', ...page.example('all', 5) };
export const TwoChoices = { name: 'Two choices', ...page.example('ways', 0) };
export const WithIcons = { name: 'With icons', ...page.example('ways', 1) };
export const FullWidth = { name: 'Full width', ...page.example('ways', 2) };
