// Made by make.mjs from components/tabs-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/counter.js';
import '../../components/tabs.js';
import '../../components/tabs-docs.js';

const page = stories('tabs');
export default {
  title: 'Finding the way/Tabs',
  ...page.meta,
  parameters: { docs: { description: { component: 'Parts of one page that take turns.' } }, actions: { handles: ["tabs:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Disabled = { name: 'Disabled', ...page.example('all', 3) };
export const OneSwitchedOff = { name: 'One switched off', ...page.example('all', 4) };
export const Small = { name: 'Small', ...page.example('all', 5) };
export const MoneyInMoneyOut = { name: 'Money in, money out', ...page.example('ways', 0) };
export const WithIcons = { name: 'With icons', ...page.example('ways', 1) };
export const MoreThanFit = { name: 'More than fit', ...page.example('ways', 2) };
