// Made by make.mjs from components/phone-field-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/phone-field.js';
import '../../components/phone-field-docs.js';

const page = stories('phone-field');
export default {
  title: 'Typing/Phone field',
  ...page.meta,
  parameters: { docs: { description: { component: 'Asks for a mobile number. The country code is already there, so people type only their ten digits.' } }, actions: { handles: ["phone:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Filled = { name: 'Filled', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const Error = { name: 'Error', ...page.example('all', 4) };
export const Disabled = { name: 'Disabled', ...page.example('all', 5) };
