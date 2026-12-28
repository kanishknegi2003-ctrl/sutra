// Made by make.mjs from components/cart-bar-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/cart-bar-docs.js';

const page = stories('cart-bar');
export default {
  title: 'Paying and delivery/Cart bar',
  ...page.meta,
  parameters: { docs: { description: { component: 'What is in the cart, and the way to pay. It stays at the bottom while people shop.' } } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const WithPictures = { name: 'With pictures', ...page.example('ways', 0) };
export const MoneySaved = { name: 'Money saved', ...page.example('ways', 1) };
export const AlmostFreeDelivery = { name: 'Almost free delivery', ...page.example('ways', 2) };
export const FreeDelivery = { name: 'Free delivery', ...page.example('ways', 3) };
