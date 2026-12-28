// Made by make.mjs from components/response-comparison-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/response-comparison-docs.js';

const page = stories('response-comparison');
export default {
  title: 'AI output/Response comparison',
  ...page.meta,
  parameters: { docs: { description: { component: 'Two answers walk into a kitchen.' } } },
};
export const Playground = page.playground;
export const NotChosen = { name: 'Not chosen', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Chosen = { name: 'Chosen', ...page.example('all', 2) };
export const WithBoth = { name: 'With “both”', ...page.example('ways', 0) };
