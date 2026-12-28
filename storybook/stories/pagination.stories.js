// Made by make.mjs from components/pagination-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/pagination.js';
import '../../components/pagination-docs.js';

const page = stories('pagination');
export default {
  title: 'Finding the way/Pagination',
  ...page.meta,
  parameters: { docs: { description: { component: 'Moves through a long list, one page at a time.' } }, actions: { handles: ["page:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const InTheMiddle = { name: 'In the middle', ...page.example('ways', 0) };
export const AtTheEnd = { name: 'At the end', ...page.example('ways', 1) };
export const Short = { name: 'Short', ...page.example('ways', 2) };
export const Small = { name: 'Small', ...page.example('ways', 3) };
