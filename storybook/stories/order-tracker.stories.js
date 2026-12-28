// Made by make.mjs from components/order-tracker-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/order-tracker-docs.js';

const page = stories('order-tracker');
export default {
  title: 'Paying and delivery/Order tracker',
  ...page.meta,
  parameters: { docs: { description: { component: 'Where the food is, when it comes and who brings it.' } } },
};
export const Playground = page.playground;
export const OnTime = { name: 'On time', ...page.example('all', 0) };
export const Late = { name: 'Late', ...page.example('all', 1) };
export const Delivered = { name: 'Delivered', ...page.example('all', 2) };
export const Cancelled = { name: 'Cancelled', ...page.example('all', 3) };
export const InARow = { name: 'In a row', ...page.example('ways', 0) };
export const InARowWithTheRider = { name: 'In a row, with the rider', ...page.example('ways', 1) };
export const OnlyTheSteps = { name: 'Only the steps', ...page.example('ways', 2) };
