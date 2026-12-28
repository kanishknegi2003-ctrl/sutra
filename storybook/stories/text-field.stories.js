// Made by make.mjs from components/text-field-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/text-field-docs.js';

const page = stories('text-field');
export default {
  title: 'Typing/Text field',
  ...page.meta,
  parameters: { docs: { description: { component: 'Asks for words: a name, an address, a note. One line for short answers, many lines for longer ones.' } }, actions: { handles: ["text:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Filled = { name: 'Filled', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const Error = { name: 'Error', ...page.example('all', 4) };
export const Disabled = { name: 'Disabled', ...page.example('all', 5) };
export const Empty = { name: 'Empty', ...page.example('lines', 0) };
export const ManyLinesFilled = { name: 'Many lines, filled', ...page.example('lines', 1) };
export const Grown = { name: 'Grown', ...page.example('lines', 2) };
export const LeftIcon = { name: 'Left icon', ...page.example('icons', 0) };
export const RightIcon = { name: 'Right icon', ...page.example('icons', 1) };
export const Both = { name: 'Both', ...page.example('icons', 2) };
