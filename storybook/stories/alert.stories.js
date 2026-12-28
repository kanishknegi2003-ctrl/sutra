// Made by make.mjs from components/alert-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/alert-docs.js';

const page = stories('alert');
export default {
  title: 'Messages/Alert',
  ...page.meta,
  parameters: { docs: { description: { component: 'A message that stays on the page, next to what it is about.' } }, actions: { handles: ["su:close"] } },
};
export const Playground = page.playground;
export const Info = { name: 'Info', ...page.example('all', 0) };
export const Success = { name: 'Success', ...page.example('all', 1) };
export const Warning = { name: 'Warning', ...page.example('all', 2) };
export const Error = { name: 'Error', ...page.example('all', 3) };
export const Brand = { name: 'Brand', ...page.example('all', 4) };
export const Neutral = { name: 'Neutral', ...page.example('all', 5) };
export const OneLine = { name: 'One line', ...page.example('ways', 0) };
export const WithAButton = { name: 'With a button', ...page.example('ways', 1) };
export const Solid = { name: 'Solid', ...page.example('ways', 2) };
