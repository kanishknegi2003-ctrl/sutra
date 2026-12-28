// Made by make.mjs from components/price-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/price-docs.js';

const page = stories('price');
export default {
  title: 'Food/Price',
  ...page.meta,
  parameters: { docs: { description: { component: 'What it costs, and how good the deal is. Ten ways to show it.' } } },
};
export const Playground = page.playground;
export const PercentOff = { name: 'Percent off', ...page.example('all', 0) };
export const WasAndNow = { name: 'Was and now', ...page.example('all', 1) };
export const MoneySaved = { name: 'Money saved', ...page.example('all', 2) };
export const WithACoupon = { name: 'With a coupon', ...page.example('all', 3) };
export const ForMembers = { name: 'For members', ...page.example('all', 4) };
export const Free = { name: 'Free', ...page.example('all', 5) };
export const Plain = { name: 'Plain', ...page.example('all', 6) };
export const From = { name: 'From', ...page.example('all', 7) };
export const ForEach = { name: 'For each', ...page.example('all', 8) };
export const SoldOut = { name: 'Sold out', ...page.example('all', 9) };
export const SmallInAList = { name: 'Small, in a list', ...page.example('ways', 0) };
export const LargeOnItsOwnPage = { name: 'Large, on its own page', ...page.example('ways', 1) };
export const OneUnderTheOther = { name: 'One under the other', ...page.example('ways', 2) };
