// Made by make.mjs from components/card-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/stepper.js';
import '../../components/card-docs.js';

const page = stories('card');
export default {
  title: 'Content/Card',
  ...page.meta,
  parameters: { docs: { description: { component: 'One dish, place or order, with a picture, a few words and something to do.' } }, actions: { handles: ["stepper:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const SoldOut = { name: 'Sold out', ...page.example('all', 3) };
export const APlace = { name: 'A place', ...page.example('ways', 0) };
export const AnOldOrder = { name: 'An old order', ...page.example('ways', 1) };
export const PictureAtTheSide = { name: 'Picture at the side', ...page.example('ways', 2) };
export const WithoutAPicture = { name: 'Without a picture', ...page.example('ways', 3) };
