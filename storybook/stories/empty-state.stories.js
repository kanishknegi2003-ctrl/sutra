// Made by make.mjs from components/empty-state-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/empty-state-docs.js';

const page = stories('empty-state');
export default {
  title: 'Content/Empty state',
  ...page.meta,
  parameters: { docs: { description: { component: 'What people see when there is nothing: why, and what to do next.' } } },
};
export const Playground = page.playground;
export const Cart = { name: 'Cart', ...page.example('all', 0) };
export const Search = { name: 'Search', ...page.example('all', 1) };
export const Orders = { name: 'Orders', ...page.example('all', 2) };
export const Saved = { name: 'Saved', ...page.example('all', 3) };
export const Offline = { name: 'Offline', ...page.example('all', 4) };
export const Failed = { name: 'Failed', ...page.example('all', 5) };
export const SmallInsideAList = { name: 'Small, inside a list', ...page.example('ways', 0) };
export const WithAPicture = { name: 'With a picture', ...page.example('ways', 1) };
export const TwoButtons = { name: 'Two buttons', ...page.example('ways', 2) };
export const WordsOnly = { name: 'Words only', ...page.example('ways', 3) };
