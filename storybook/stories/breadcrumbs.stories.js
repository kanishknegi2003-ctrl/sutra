// Made by make.mjs from components/breadcrumbs-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/breadcrumbs.js';
import '../../components/breadcrumbs-docs.js';

const page = stories('breadcrumbs');
export default {
  title: 'Finding the way/Breadcrumbs',
  ...page.meta,
  parameters: { docs: { description: { component: 'The way back up, one step at a time.' } } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Slashes = { name: 'Slashes', ...page.example('ways', 0) };
export const Shortened = { name: 'Shortened', ...page.example('ways', 1) };
