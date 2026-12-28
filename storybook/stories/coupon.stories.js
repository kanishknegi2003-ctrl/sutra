// Made by make.mjs from components/coupon-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/coupon.js';
import '../../components/coupon-docs.js';

const page = stories('coupon');
export default {
  title: 'Food/Coupon card',
  ...page.meta,
  parameters: { docs: { description: { component: 'A discount to use, with its rules folded away.' } }, actions: { handles: ["coupon:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Applied = { name: 'Applied', ...page.example('all', 1) };
export const Locked = { name: 'Locked', ...page.example('all', 2) };
export const Over = { name: 'Over', ...page.example('all', 3) };
export const SmallPrintOpen = { name: 'Small print open', ...page.example('ways', 0) };
export const FreeDelivery = { name: 'Free delivery', ...page.example('ways', 1) };
export const MoneyBack = { name: 'Money back', ...page.example('ways', 2) };
