// Made by make.mjs from components/bottom-sheet-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/stepper.js';
import '../../components/counter.js';
import '../../components/filter.js';
import '../../components/overlay-docs.js';
import '../../components/bottom-sheet-docs.js';

const page = stories('bottom-sheet');
export default {
  title: 'On top of the page/Bottom sheet',
  ...page.meta,
  parameters: { docs: { description: { component: 'Slides up from the bottom with more to choose or read.' } } },
};
export const Playground = page.playground;
export const Customise = { name: 'Customise', ...page.example('all', 0) };
export const Filters = { name: 'Filters', ...page.example('all', 1) };
export const Details = { name: 'Details', ...page.example('all', 2) };
export const WithoutAHandle = { name: 'Without a handle', ...page.example('ways', 0) };
export const SomeFiltersAreOn = { name: 'Some filters are on', ...page.example('ways', 1) };
export const NoFilterIsOn = { name: 'No filter is on', ...page.example('ways', 2) };
