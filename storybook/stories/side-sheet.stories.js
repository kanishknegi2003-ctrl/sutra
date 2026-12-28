// Made by make.mjs from components/side-sheet-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/stepper.js';
import '../../components/overlay-docs.js';
import '../../components/side-sheet-docs.js';

const page = stories('side-sheet');
export default {
  title: 'On top of the page/Side sheet',
  ...page.meta,
  parameters: { docs: { description: { component: 'Slides in from the side, for a cart, news or filters.' } } },
};
export const Playground = page.playground;
export const FromTheRight = { name: 'From the right', ...page.example('all', 0) };
export const FromTheLeft = { name: 'From the left', ...page.example('all', 1) };
export const WithoutAButton = { name: 'Without a button', ...page.example('ways', 0) };
