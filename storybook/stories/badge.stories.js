// Made by make.mjs from components/badge-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/badge-docs.js';

const page = stories('badge');
export default {
  title: 'Labels/Badge',
  ...page.meta,
  parameters: { docs: { description: { component: 'A word or two about something, such as new or sold out. It can’t be pressed.' } } },
};
export const Playground = page.playground;
export const Soft = { name: 'Soft', ...page.example('all', 0) };
export const Solid = { name: 'Solid', ...page.example('all', 1) };
export const Outline = { name: 'Outline', ...page.example('all', 2) };
export const WithIcons = { name: 'With icons', ...page.example('ways', 0) };
export const Small = { name: 'Small', ...page.example('ways', 1) };
export const Large = { name: 'Large', ...page.example('ways', 2) };
