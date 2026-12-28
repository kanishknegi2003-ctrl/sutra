// Made by make.mjs from components/banner-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/banner-docs.js';

const page = stories('banner');
export default {
  title: 'Messages/Banner',
  ...page.meta,
  parameters: { docs: { description: { component: 'News for everyone, across the top of the page.' } }, actions: { handles: ["su:close"] } },
};
export const Playground = page.playground;
export const Brand = { name: 'Brand', ...page.example('all', 0) };
export const Info = { name: 'Info', ...page.example('all', 1) };
export const Success = { name: 'Success', ...page.example('all', 2) };
export const Warning = { name: 'Warning', ...page.example('all', 3) };
export const Error = { name: 'Error', ...page.example('all', 4) };
export const Neutral = { name: 'Neutral', ...page.example('all', 5) };
export const SolidWithAButton = { name: 'Solid, with a button', ...page.example('ways', 0) };
export const OnlyWordsInTheMiddle = { name: 'Only words, in the middle', ...page.example('ways', 1) };
export const EdgeToEdge = { name: 'Edge to edge', ...page.example('ways', 2) };
