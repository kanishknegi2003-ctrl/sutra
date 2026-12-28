// Made by make.mjs from components/action-bar-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/action-bar.js';
import '../../components/action-bar-docs.js';

const page = stories('action-bar');
export default {
  title: 'Actions/Bottom action bar',
  ...page.meta,
  parameters: { docs: { description: { component: 'What to do next, always in reach of your thumb.' } } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Loading = { name: 'Loading', ...page.example('all', 3) };
export const Disabled = { name: 'Disabled', ...page.example('all', 4) };
export const OneThingToDo = { name: 'One thing to do', ...page.example('ways', 0) };
export const Two = { name: 'Two', ...page.example('ways', 1) };
export const WithIcons = { name: 'With icons', ...page.example('ways', 2) };
export const GoodNewsAboveIt = { name: 'Good news above it', ...page.example('ways', 3) };
export const WhyItIsOff = { name: 'Why it is off', ...page.example('ways', 4) };
