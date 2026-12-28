// Made by make.mjs from components/veg-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/veg-docs.js';

const page = stories('veg');
export default {
  title: 'Food/Veg marker',
  ...page.meta,
  parameters: { docs: { description: { component: 'Veg, non-veg or has egg, at a glance. The square mark people know from Indian menus.' } } },
};
export const Playground = page.playground;
export const Medium = { name: 'Medium', ...page.example('all', 0) };
export const Small = { name: 'Small', ...page.example('all', 1) };
export const Large = { name: 'Large', ...page.example('all', 2) };
export const WithWords = { name: 'With words', ...page.example('all', 3) };
export const SoldOut = { name: 'Sold out', ...page.example('all', 4) };
export const InAMenu = { name: 'In a menu', ...page.example('ways', 0) };
