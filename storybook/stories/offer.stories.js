// Made by make.mjs from components/offer-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/offer.js';
import '../../components/offer-docs.js';

const page = stories('offer');
export default {
  title: 'Food/Offer tag',
  ...page.meta,
  parameters: { docs: { description: { component: 'Tells people about a deal. A tag, a ribbon, a strip or a coupon to copy.' } }, actions: { handles: ["ticket:copy"] } },
};
export const Playground = page.playground;
export const Tag = { name: 'Tag', ...page.example('all', 0) };
export const Ribbon = { name: 'Ribbon', ...page.example('all', 1) };
export const Strip = { name: 'Strip', ...page.example('all', 2) };
export const Default = { name: 'Default', ...page.example('ways', 0) };
export const Hover = { name: 'Hover', ...page.example('ways', 1) };
export const Focused = { name: 'Focused', ...page.example('ways', 2) };
export const Copied = { name: 'Copied', ...page.example('ways', 3) };
export const OtherColours = { name: 'Other colours', ...page.example('ways', 4) };
