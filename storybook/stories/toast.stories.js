// Made by make.mjs from components/toast-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/toast.js';
import '../../components/toast-docs.js';

const page = stories('toast');
export default {
  title: 'Messages/Toast',
  ...page.meta,
  parameters: { docs: { description: { component: 'A short answer to something you just did. It comes, waits and leaves.' } }, actions: { handles: ["su:close"] } },
};
export const Playground = page.playground;
export const Success = { name: 'Success', ...page.example('all', 0) };
export const Neutral = { name: 'Neutral', ...page.example('all', 1) };
export const Brand = { name: 'Brand', ...page.example('all', 2) };
export const Info = { name: 'Info', ...page.example('all', 3) };
export const Warning = { name: 'Warning', ...page.example('all', 4) };
export const Error = { name: 'Error', ...page.example('all', 5) };
export const WithASecondLine = { name: 'With a second line', ...page.example('ways', 0) };
export const WithAButton = { name: 'With a button', ...page.example('ways', 1) };
export const WithBoth = { name: 'With both', ...page.example('ways', 2) };
